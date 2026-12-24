using System;
using System.Collections.Concurrent;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Windows.Media.Control;
using Windows.Storage.Streams;
using System.Collections.Generic;

namespace MediaInfoWatcher
{
    class Program
    {
        // Паузы между попытками получить обложку (мс)
        static readonly int[] Delays = { 150, 300, 500, 800, 1200, 2000, 3000 };

        static GlobalSystemMediaTransportControlsSessionManager sessionManager;
        static GlobalSystemMediaTransportControlsSession currentSession;

        static readonly object sessionLock = new object();
        static readonly object pubLock = new object();
        static readonly CancellationTokenSource appCts = new CancellationTokenSource();

        static CancellationTokenSource runCts;

        // Что уже отправлено клиенту (меняется только под pubLock)
        static string publishedInfo = null;
        static string publishedTimeline = null;
        static string publishedHash = "";
        static string handledTrack = "";

        // ---------- Источник музыки (процесс) ----------
        // Кэш по AUMID: AUMID стабилен для приложения, поэтому при смене сессии/трека не сбрасываем.
        static readonly ConcurrentDictionary<string, (int pid, string name, string path)> sourceCache =
            new ConcurrentDictionary<string, (int pid, string name, string path)>();

        // Отрицательный результат кэшируем ненадолго: окно приложения может появиться чуть позже,
        // но перебирать все процессы на каждое событие тоже нельзя.
        static readonly ConcurrentDictionary<string, long> sourceMissUntil = new ConcurrentDictionary<string, long>();
        const long SourceMissTtlMs = 30000;

        static readonly (int pid, string name, string path) NoSource = (0, "", "");

        static Stream stdout;

        // Запуск: MediaInfoWatcher.exe [parentPid]
        static string ownAumid = "";

        static async Task Main(string[] args)
        {
            stdout = Console.OpenStandardOutput();

            try
            {
                sessionManager = await GlobalSystemMediaTransportControlsSessionManager.RequestAsync();
            }
            catch
            {
                return;
            }

            sessionManager.CurrentSessionChanged += (s, e) => OnSessionChanged();
            OnSessionChanged();

            if (args.Length > 0 && int.TryParse(args[0], out int pid))
                _ = WatchParentPidAsync(pid);
            if (args.Length > 1)
                ownAumid = args[1];   // ← AUMID из main
            _ = WatchStdinAsync();

            try { await Task.Delay(Timeout.Infinite, appCts.Token); }
            catch (OperationCanceledException) { }
            finally
            {
                runCts?.Cancel();
                lock (sessionLock) { UnsubscribeSession(); }
            }
        }

        // ---------- Завершение ----------

        static async Task WatchParentPidAsync(int pid)
        {
            try
            {
                using var p = Process.GetProcessById(pid);
                await p.WaitForExitAsync();
            }
            catch { }
            appCts.Cancel();
        }

        // Когда Electron закрывается, stdin у дочернего процесса закрывается -> EOF
        // stdin: построчные JSON-команды от Electron. Когда Electron закрывается,
        // stdin у дочернего процесса закрывается -> EOF -> завершаем работу.
        static async Task WatchStdinAsync()
        {
            try
            {
                using var reader = new StreamReader(Console.OpenStandardInput(), new UTF8Encoding(false));
                string line;
                while ((line = await reader.ReadLineAsync()) != null)
                {
                    if (line.Length == 0) continue;
                    HandleCommand(line);
                }
            }
            catch { }
            appCts.Cancel();
        }

        // Команды: seek, hotkeys, hotkeys_pause, media.
        // Формат seek: {"cmd":"seek","position":<тики 100 нс от начала трека>}
        static void HandleCommand(string line)
        {
            try
            {
                using var doc = JsonDocument.Parse(line);
                var root = doc.RootElement;
                if (!root.TryGetProperty("cmd", out var cmdEl)) return;

                switch (cmdEl.GetString())
                {
                    case "seek":
                        if (root.TryGetProperty("position", out var posEl) && posEl.TryGetInt64(out long ticks) && ticks >= 0)
                            _ = SeekAsync(ticks);
                        break;
                    case "hotkeys":
                        ConfigureHotkeys(root);
                        break;
                    case "hotkeys_pause":
                        HotkeyEngine.SetPaused(root.TryGetProperty("paused", out var pausedEl) && pausedEl.ValueKind == JsonValueKind.True);
                        break;
                    case "media":
                    {
                        string mediaAction = root.TryGetProperty("action", out var actEl) ? actEl.GetString() : "";
                        long mediaId = root.TryGetProperty("id", out var idEl) && idEl.TryGetInt64(out long idVal) ? idVal : 0;
                        _ = RunMediaCommandAsync(mediaAction, mediaId);
                        break;
                    }
                }
            }
            catch (Exception ex) { Console.Error.WriteLine($"HandleCommand error: {ex.Message}"); }
        }

        // Перемотка текущей сессии. Не все плееры поддерживают (вернут false) - это нормально,
        // клиент увидит реальную позицию из следующего timeline.
        static async Task SeekAsync(long ticks)
        {
            try
            {
                GlobalSystemMediaTransportControlsSession s;
                lock (sessionLock) { s = currentSession; }
                if (s == null) return;

                bool ok = await s.TryChangePlaybackPositionAsync(ticks);

                // Логируем РЕАЛЬНЫЙ ответ Windows (виден в консоли npm start как "⚠️ Watcher stderr: [SEEK] ...")
                Console.Error.WriteLine($"[SEEK] ticks={ticks} ok={ok}");

                // Не каждый плеер шлёт TimelinePropertiesChanged после перемотки - публикуем сами.
                // Дедупликацию сбрасываем: клиент двигает позицию заранее, и если плеер перемотку
                // отклонил, ему нужно получить реальную позицию, даже если она не изменилась.
                await Task.Delay(600, appCts.Token);
                lock (pubLock) { publishedTimeline = null; }
                PublishTimeline(s, appCts.Token);
            }
            catch (OperationCanceledException) { }
            catch (Exception ex) { Console.Error.WriteLine($"SeekAsync error: {ex.Message}"); }
        }

        // ---------- Горячие клавиши и прямые медиа-команды ----------
        // BEGIN-HK

        // Команды плееру отправляются напрямую в системный медиа-API Windows (SMTC),
        // без эмуляции нажатия медиа-клавиш.
        static async Task<bool> ExecuteMediaAsync(string action)
        {
            GlobalSystemMediaTransportControlsSession s;
            lock (sessionLock) { s = currentSession; }
            if (s == null)
            {
                try { s = sessionManager?.GetCurrentSession(); } catch { s = null; }
            }
            if (s == null) return false;

            try
            {
                switch (action)
                {
                    case "playpause":
                    {
                        if (await s.TryTogglePlayPauseAsync()) return true;
                        // Не все плееры понимают "переключить" - пробуем явные Play/Pause
                        var status = s.GetPlaybackInfo()?.PlaybackStatus;
                        if (status == GlobalSystemMediaTransportControlsSessionPlaybackStatus.Playing)
                            return await s.TryPauseAsync();
                        return await s.TryPlayAsync();
                    }
                    case "next":
                        return await s.TrySkipNextAsync();
                    case "prev":
                    case "previous":
                        return await s.TrySkipPreviousAsync();
                    case "stop":
                        // Stop поддерживают не все плееры - тогда хотя бы пауза
                        if (await s.TryStopAsync()) return true;
                        return await s.TryPauseAsync();
                }
            }
            catch (Exception ex) { Console.Error.WriteLine($"ExecuteMediaAsync({action}) error: {ex.Message}"); }
            return false;
        }

        static bool IsMediaAction(string action)
        {
            return action == "playpause" || action == "next" || action == "prev" || action == "previous" || action == "stop";
        }

        // Нажата зарегистрированная комбинация. Медиа-действия выполняем здесь же,
        // громкость отдаём приложению (она двигает ползунок внутри UI).
        static async Task OnHotkeyAsync(string action)
        {
            try
            {
                if (IsMediaAction(action))
                {
                    bool ok = await ExecuteMediaAsync(action);
                    WriteLine(JsonSerializer.Serialize(new { type = "hotkey", action, handled = true, ok }));
                }
                else
                {
                    WriteLine(JsonSerializer.Serialize(new { type = "hotkey", action, handled = false }));
                }
            }
            catch (Exception ex) { Console.Error.WriteLine($"OnHotkeyAsync error: {ex.Message}"); }
        }

        // Формат: {"cmd":"hotkeys","bindings":{"playpause":{"key":"Control+Shift+Space","enabled":true},...}}
        static void ConfigureHotkeys(JsonElement root)
        {
            HotkeyEngine.OnTrigger = action => { _ = OnHotkeyAsync(action); };

            JsonElement bindingsEl = default;
            if (root.TryGetProperty("bindings", out var b)) bindingsEl = b;

            List<string> registered;
            List<KeyValuePair<string, string>> failed;
            HotkeyEngine.Configure(bindingsEl, out registered, out failed);

            var failedList = new List<object>();
            foreach (var f in failed) failedList.Add(new { action = f.Key, reason = f.Value });

            // hook=true: клавиши ведёт C#, Electron свои globalShortcut не регистрирует.
            // Если включённых биндов нет, хук не нужен, но и запасной путь Electron тоже ни к чему.
            bool hook = registered.Count == 0 || HotkeyEngine.HookInstalled;
            WriteLine(JsonSerializer.Serialize(new { type = "hotkeys-status", hook, registered, failed = failedList }));
        }

        // Формат: {"cmd":"media","action":"next","id":12} -> {"type":"media-result","id":12,"ok":true}
        static async Task RunMediaCommandAsync(string action, long id)
        {
            bool ok = false;
            try { ok = await ExecuteMediaAsync(action); }
            catch (Exception ex) { Console.Error.WriteLine($"RunMediaCommandAsync error: {ex.Message}"); }
            WriteLine(JsonSerializer.Serialize(new { type = "media-result", id, ok }));
        }
        // END-HK

        // ---------- Сессии и события ----------

        static void OnSessionChanged()
        {
            lock (sessionLock)
            {
                UnsubscribeSession();
                try { currentSession = sessionManager.GetCurrentSession(); }
                catch { currentSession = null; }

                if (currentSession != null)
                {
                    currentSession.MediaPropertiesChanged += OnSessionEvent;
                    currentSession.PlaybackInfoChanged += OnSessionEvent;
                    currentSession.TimelinePropertiesChanged += OnSessionEvent;
                }
            }
            Schedule();
        }

        static void UnsubscribeSession()
        {
            if (currentSession != null)
            {
                currentSession.MediaPropertiesChanged -= OnSessionEvent;
                currentSession.PlaybackInfoChanged -= OnSessionEvent;
                currentSession.TimelinePropertiesChanged -= OnSessionEvent;
                currentSession = null;
            }
        }

        // Общий обработчик для всех событий сессии.
        // Таймлайн обрабатываем отдельно, БЕЗ Schedule(): события таймлайна идут часто,
        // и каждый Schedule() отменял бы текущий прогон RunAsync (ретраи обложки сбрасывались бы).
        static void OnSessionEvent(GlobalSystemMediaTransportControlsSession s, object args)
        {
            if (args is TimelinePropertiesChangedEventArgs)
            {
                OnTimelineChanged(s);
                return;
            }
            Schedule();
        }

        // Публикация таймлайна по событию. Событие приходит НЕ на каждый тик (плеер сам решает,
        // когда обновлять Position/LastUpdatedTime) - это нормально: клиент интерполирует позицию
        // сам по формуле position + (now - updated), пока is_playing = true.
        static void OnTimelineChanged(GlobalSystemMediaTransportControlsSession s)
        {
            try
            {
                GlobalSystemMediaTransportControlsSession cur;
                lock (sessionLock) { cur = currentSession; }

                // Событие от уже неактуальной сессии - игнорируем
                if (cur == null || !ReferenceEquals(cur, s)) return;

                PublishTimeline(cur, appCts.Token);
            }
            catch (OperationCanceledException) { }
            catch (Exception ex) { Debug.WriteLine($"OnTimelineChanged error: {ex}"); }
        }

        // Новое событие отменяет предыдущий прогон: одновременно живёт только один
        static void Schedule()
        {
            CancellationTokenSource cts;
            lock (sessionLock)
            {
                runCts?.Cancel();
                runCts = cts = CancellationTokenSource.CreateLinkedTokenSource(appCts.Token);
            }
            _ = RunAsync(cts.Token);
        }

        // ---------- Основная логика ----------

        static async Task RunAsync(CancellationToken ct)
        {
            try
            {
                for (int i = 0; i < Delays.Length; i++)
                {
                    await Task.Delay(Delays[i], ct);

                    // Все обращения к currentSession - под sessionLock
                    GlobalSystemMediaTransportControlsSession s;
                    string aumid = "";
                    lock (sessionLock)
                    {
                        s = currentSession;
                        try { aumid = s?.SourceAppUserModelId ?? ""; }
                        catch { }
                    }
                    if (s == null) { PublishClear(ct); return; }

                    GlobalSystemMediaTransportControlsSessionMediaProperties props;
                    try { props = await s.TryGetMediaPropertiesAsync(); }
                    catch { PublishClear(ct); return; }

                    if (props == null || string.IsNullOrEmpty(props.Title))
                    {
                        PublishClear(ct);
                        return;
                    }

                    // 1) INFO: независимо от обложки, сразу
                    bool playing = false;
                    try
                    {
                        playing = s.GetPlaybackInfo()?.PlaybackStatus ==
                                  GlobalSystemMediaTransportControlsSessionPlaybackStatus.Playing;
                    }
                    catch { }

                    var source = ResolveSource(aumid);

                    PublishInfo(props.Title ?? "", props.Artist ?? "", props.AlbumTitle ?? "", playing, source, ct);
                    PublishTimeline(s, ct);

                    // 2) COVER: по хешу, название нужно только чтобы понять "это новый трек?"
                    string trackKey = $"{props.Artist}|{props.Title}|{props.AlbumTitle}";
                    bool newTrack = trackKey != handledTrack;
                    bool last = i == Delays.Length - 1;

                    byte[] cover = await ReadThumbAsync(props.Thumbnail);
                    string hash = cover == null ? "" : Convert.ToHexString(SHA256.HashData(cover));

                    // Обложка реально изменилась -> публикуем, что бы там ни было с названием
                    if (cover != null && hash != publishedHash)
                    {
                        PublishCover(hash, cover, trackKey, ct);
                        return;
                    }

                    // Событие не про смену трека (например, пауза/плей) -> делать нечего
                    if (!newTrack) return;

                    // Новый трек, но обложка та же самая или её нет:
                    // возможно, плеер ещё не обновил её -> ждём
                    if (!last) continue;

                    // Последняя попытка: принимаем как есть
                    if (cover == null && publishedHash != "")
                        PublishCover("", null, trackKey, ct);   // обложки нет, сбрасываем старую
                    else
                        MarkHandled(trackKey, ct);              // тот же альбом, обложка совпала
                    return;
                }
            }
            catch (OperationCanceledException) { }
            catch (Exception ex) { Debug.WriteLine($"RunAsync error: {ex}"); }
        }

        // ---------- Источник музыки ----------

        // Определяет процесс-источник по AUMID сессии.
        // ОГРАНИЧЕНИЕ: для браузеров (Chrome/Edge/Firefox) результат - сам браузер, а не вкладка.
        // Штатно (через GSMTC) узнать вкладку нельзя.
        // Также: у UWP-приложений окно может принадлежать ApplicationFrameHost - тогда источник не найдётся (0/""/"").
        static (int pid, string name, string path) ResolveSource(string aumid)
        {
            if (string.IsNullOrEmpty(aumid)) return NoSource;

            if (sourceCache.TryGetValue(aumid, out var cached))
            {
                if (IsProcessAlive(cached)) return cached;
                // Приложение перезапустили: AUMID тот же, а pid уже другой -> ищем заново
                sourceCache.TryRemove(aumid, out _);
            }

            if (sourceMissUntil.TryGetValue(aumid, out long until) && Environment.TickCount64 < until)
                return NoSource;

            var found = FindSourceProcess(aumid);
            if (found.pid != 0)
            {
                sourceCache[aumid] = found;
                sourceMissUntil.TryRemove(aumid, out _);
            }
            else
            {
                sourceMissUntil[aumid] = Environment.TickCount64 + SourceMissTtlMs;
            }
            return found;
        }

        static bool IsProcessAlive((int pid, string name, string path) src)
        {
            try
            {
                using var p = Process.GetProcessById(src.pid);
                return !p.HasExited && p.ProcessName == src.name;
            }
            catch { return false; }
        }

        static (int pid, string name, string path) FindSourceProcess(string aumid)
        {
            if (string.IsNullOrEmpty(aumid)) return NoSource;

            // AUMID у UWP: "PackageFamily!App"
            string key = aumid;
            int bang = aumid.IndexOf('!');
            if (bang > 0) key = aumid.Substring(0, bang);

            // Достаём «человеческое» имя из AUMID:
            //   "com.musichub.app" → ["com.musichub.app", "musichub", "app"]
            //   "electron"         → ["electron"]
            //   "MusicHub.exe"     → ["musichub", "musichub.exe"]
            string lower = key.ToLowerInvariant();
            var candidates = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            candidates.Add(lower);
            candidates.Add(lower.Replace(".exe", ""));

            // Части через точку — берём те, что длиннее 3 символов (отсекает "com", "app")
            foreach (var part in lower.Split('.', '_', '-'))
            {
                if (part.Length > 3) candidates.Add(part);
            }

            Process[] all;
            try { all = Process.GetProcesses(); }
            catch { return NoSource; }

            var result = NoSource;

            foreach (var p in all)
            {
                try
                {
                    if (result.pid != 0) break;

                    string procName = "";
                    try { procName = p.ProcessName ?? ""; } catch { }

                    string path = null;
                    try { path = p.MainModule?.FileName; } catch { }

                    // УБРАНО: p.MainWindowHandle != IntPtr.Zero
                    // Иначе свёрнутое в трей окно (MainWindowHandle = 0) отбрасывается

                    string combined = (procName + " " + (path ?? "")).ToLowerInvariant();

                    foreach (var candidate in candidates)
                    {
                        if (combined.IndexOf(candidate, StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            result = (p.Id, procName, path ?? "");
                            break;
                        }
                    }
                }
                catch { }
                finally { p.Dispose(); }
            }
            return result;
        }

        // ---------- Публикация (все проверки отмены под pubLock) ----------

        static void PublishInfo(string title, string artist, string album, bool playing,
                                (int pid, string name, string path) source, CancellationToken ct)
        {
            var msg = new
            {
                type = "info",
                title,
                artist,
                album,
                is_playing = playing,
                source_pid = source.pid,
                source_name = source.name,
                source_path = source.path
            };
            string json = JsonSerializer.Serialize(msg);

            lock (pubLock)
            {
                ct.ThrowIfCancellationRequested();
                if (json == publishedInfo) return;
                WriteLine(json);
                publishedInfo = json;
            }
        }

        // Все значения - в тиках (100 нс): position/start/end/min_seek/max_seek - длительности,
        // updated - UtcTicks момента, когда плеер обновил position.
        static void PublishTimeline(GlobalSystemMediaTransportControlsSession s, CancellationToken ct)
        {
            string json;
            try
            {
                var tl = s.GetTimelineProperties();
                if (tl == null) return;

                var msg = new
                {
                    type = "timeline",
                    position = tl.Position.Ticks,
                    start = tl.StartTime.Ticks,
                    end = tl.EndTime.Ticks,
                    min_seek = tl.MinSeekTime.Ticks,
                    max_seek = tl.MaxSeekTime.Ticks,
                    updated = tl.LastUpdatedTime.UtcTicks
                };
                json = JsonSerializer.Serialize(msg);
            }
            catch (Exception ex)
            {
                // Сессия могла умереть между событием и вызовом - не критично
                Debug.WriteLine($"PublishTimeline error: {ex.Message}");
                return;
            }

            lock (pubLock)
            {
                ct.ThrowIfCancellationRequested();
                if (json == publishedTimeline) return;
                WriteLine(json);
                publishedTimeline = json;
            }
        }

        static void PublishCover(string hash, byte[] data, string trackKey, CancellationToken ct)
        {
            var msg = new
            {
                type = "cover",
                hash,
                data = data == null ? null : Convert.ToBase64String(data)
            };
            string json = JsonSerializer.Serialize(msg);

            lock (pubLock)
            {
                ct.ThrowIfCancellationRequested();
                WriteLine(json);
                publishedHash = hash;
                handledTrack = trackKey;
            }
        }

        static void MarkHandled(string trackKey, CancellationToken ct)
        {
            lock (pubLock)
            {
                ct.ThrowIfCancellationRequested();
                handledTrack = trackKey;
            }
        }

        static void PublishClear(CancellationToken ct)
        {
            lock (pubLock)
            {
                ct.ThrowIfCancellationRequested();
                if (publishedInfo == null && publishedTimeline == null && publishedHash == "" && handledTrack == "") return;
                WriteLine("{\"type\":\"clear\"}");
                publishedInfo = null;
                publishedTimeline = null;
                publishedHash = "";
                handledTrack = "";
            }
        }

        static void WriteLine(string json)
        {
            try
            {
                var bytes = Encoding.UTF8.GetBytes(json + "\n");
                stdout.Write(bytes, 0, bytes.Length);
                stdout.Flush();
            }
            catch
            {
                // stdout закрыт -> родителя больше нет
                appCts.Cancel();
            }
        }

        // ---------- Чтение картинки ----------

        static async Task<byte[]> ReadThumbAsync(IRandomAccessStreamReference thumb)
        {
            if (thumb == null) return null;
            try
            {
                using var stream = await thumb.OpenReadAsync();
                if (stream == null || stream.Size == 0) return null;

                var buf = new byte[stream.Size];
                using var reader = new DataReader(stream);
                uint loaded = await reader.LoadAsync((uint)stream.Size);
                if (loaded != stream.Size) return null;
                reader.ReadBytes(buf);

                return IsValidImageHeader(buf) ? buf : null;
            }
            catch
            {
                return null;
            }
        }

        static bool IsValidImageHeader(byte[] d)
        {
            if (d.Length < 4) return false;
            if (d[0] == 0xFF && d[1] == 0xD8 && d[2] == 0xFF) return true;                          // JPEG
            if (d[0] == 0x89 && d[1] == 0x50 && d[2] == 0x4E && d[3] == 0x47) return true;          // PNG
            return false;
        }
    }

    // ==========================================================
    // ГЛОБАЛЬНЫЕ ГОРЯЧИЕ КЛАВИШИ
    // Низкоуровневый хук клавиатуры (WH_KEYBOARD_LL) в своём потоке с циклом сообщений.
    // Нажатая комбинация из списка "съедается" (приложение в фокусе её не увидит),
    // действие выполняется в пуле потоков, чтобы хук отвечал мгновенно.
    // ==========================================================
    static class HotkeyEngine
    {
        const int WH_KEYBOARD_LL = 13;
        const int WM_KEYDOWN = 0x0100, WM_KEYUP = 0x0101, WM_SYSKEYDOWN = 0x0104, WM_SYSKEYUP = 0x0105;
        const uint MOD_CTRL = 1, MOD_ALT = 2, MOD_SHIFT = 4, MOD_WIN = 8;

        [StructLayout(LayoutKind.Sequential)]
        struct KBDLLHOOKSTRUCT { public uint vkCode; public uint scanCode; public uint flags; public uint time; public IntPtr dwExtraInfo; }

        [StructLayout(LayoutKind.Sequential)]
        struct MSG { public IntPtr hwnd; public uint message; public IntPtr wParam; public IntPtr lParam; public uint time; public int ptX; public int ptY; }

        delegate IntPtr LowLevelKeyboardProc(int nCode, IntPtr wParam, IntPtr lParam);

        [DllImport("user32.dll", SetLastError = true)]
        static extern IntPtr SetWindowsHookEx(int idHook, LowLevelKeyboardProc lpfn, IntPtr hMod, uint dwThreadId);
        [DllImport("user32.dll")]
        static extern IntPtr CallNextHookEx(IntPtr hhk, int nCode, IntPtr wParam, IntPtr lParam);
        [DllImport("user32.dll")]
        static extern int GetMessage(out MSG lpMsg, IntPtr hWnd, uint wMsgFilterMin, uint wMsgFilterMax);
        [DllImport("user32.dll")]
        static extern short GetAsyncKeyState(int vKey);
        [DllImport("kernel32.dll", CharSet = CharSet.Unicode)]
        static extern IntPtr GetModuleHandle(string lpModuleName);

        sealed class Binding { public string Action; public uint Mods; public int Vk; }

        // Снимок привязок: заменяется целиком, поэтому хуку не нужны блокировки
        static volatile Binding[] bindings = new Binding[0];
        static long pausedUntilTicks = 0;                       // пауза на время записи нового бинда
        static readonly HashSet<int> swallowed = new HashSet<int>();   // трогает только поток хука
        static LowLevelKeyboardProc proc;                       // ссылка нужна, чтобы GC не убрал делегат
        static IntPtr hookHandle = IntPtr.Zero;
        static readonly object startLock = new object();
        static bool started = false;

        // (action, isRepeat) - вызывается в пуле потоков
        public static Action<string> OnTrigger;

        public static bool HookInstalled { get { return hookHandle != IntPtr.Zero; } }

        // Пока человек в настройках нажимает новую комбинацию, хук не должен её перехватывать.
        // Пауза сама заканчивается через 10 с, если окно не прислало "снять паузу".
        public static void SetPaused(bool paused)
        {
            Interlocked.Exchange(ref pausedUntilTicks, paused ? Environment.TickCount64 + 10000 : 0);
        }

        static bool IsPaused()
        {
            long until = Interlocked.Read(ref pausedUntilTicks);
            return until != 0 && Environment.TickCount64 < until;
        }

        // Принимает объект вида {"playpause":{"key":"Control+Shift+Space","enabled":true}, ...}
        public static void Configure(System.Text.Json.JsonElement root, out List<string> registered, out List<KeyValuePair<string, string>> failed)
        {
            registered = new List<string>();
            failed = new List<KeyValuePair<string, string>>();
            var list = new List<Binding>();
            var used = new Dictionary<long, string>();

            if (root.ValueKind == System.Text.Json.JsonValueKind.Object)
            {
                foreach (var prop in root.EnumerateObject())
                {
                    string action = prop.Name;
                    var v = prop.Value;
                    if (v.ValueKind != System.Text.Json.JsonValueKind.Object) continue;

                    bool enabled = true;
                    if (v.TryGetProperty("enabled", out var en) && (en.ValueKind == System.Text.Json.JsonValueKind.False)) enabled = false;
                    if (!enabled) continue;   // выключенный бинд просто не регистрируется

                    string key = v.TryGetProperty("key", out var kEl) && kEl.ValueKind == System.Text.Json.JsonValueKind.String ? kEl.GetString() : "";
                    if (string.IsNullOrWhiteSpace(key)) continue;

                    string reason;
                    if (!TryParse(key, out uint mods, out int vk, out reason)) { failed.Add(new KeyValuePair<string, string>(action, reason)); continue; }

                    long id = ((long)mods << 32) | (uint)vk;
                    if (used.ContainsKey(id)) { failed.Add(new KeyValuePair<string, string>(action, "duplicate")); continue; }
                    used[id] = action;

                    list.Add(new Binding { Action = action, Mods = mods, Vk = vk });
                    registered.Add(action);
                }
            }

            bindings = list.ToArray();
            if (list.Count > 0) EnsureStarted();
        }

        static bool EnsureStarted()
        {
            lock (startLock)
            {
                if (started && HookInstalled) return true;
                started = true;
            }

            var ready = new ManualResetEventSlim(false);
            var t = new Thread(() =>
            {
                proc = HookProc;
                hookHandle = SetWindowsHookEx(WH_KEYBOARD_LL, proc, GetModuleHandle(null), 0);
                ready.Set();
                if (hookHandle == IntPtr.Zero) return;
                MSG m;
                while (GetMessage(out m, IntPtr.Zero, 0, 0) > 0) { }
            });
            t.IsBackground = true;
            t.Name = "HotkeyHook";
            t.Start();
            ready.Wait(3000);

            if (!HookInstalled) lock (startLock) { started = false; }
            return HookInstalled;
        }

        static uint CurrentMods()
        {
            uint m = 0;
            if ((GetAsyncKeyState(0x11) & 0x8000) != 0) m |= MOD_CTRL;
            if ((GetAsyncKeyState(0x12) & 0x8000) != 0) m |= MOD_ALT;
            if ((GetAsyncKeyState(0x10) & 0x8000) != 0) m |= MOD_SHIFT;
            if ((GetAsyncKeyState(0x5B) & 0x8000) != 0 || (GetAsyncKeyState(0x5C) & 0x8000) != 0) m |= MOD_WIN;
            return m;
        }

        static IntPtr HookProc(int nCode, IntPtr wParam, IntPtr lParam)
        {
            try
            {
                if (nCode == 0)   // HC_ACTION
                {
                    int msg = wParam.ToInt32();
                    int vk = (int)Marshal.PtrToStructure<KBDLLHOOKSTRUCT>(lParam).vkCode;

                    if (msg == WM_KEYDOWN || msg == WM_SYSKEYDOWN)
                    {
                        var list = bindings;
                        if (list.Length > 0 && !IsPaused())
                        {
                            uint mods = CurrentMods();
                            for (int i = 0; i < list.Length; i++)
                            {
                                var b = list[i];
                                if (b.Vk != vk || b.Mods != mods) continue;

                                bool firstPress = swallowed.Add(vk);
                                // Автоповтор удержанной клавиши: только для громкости, остальное - один раз
                                if (firstPress || b.Action.StartsWith("volume", StringComparison.Ordinal))
                                {
                                    string action = b.Action;
                                    ThreadPool.QueueUserWorkItem(_ =>
                                    {
                                        try { OnTrigger?.Invoke(action); } catch { }
                                    });
                                }
                                return (IntPtr)1;   // клавишу дальше не пускаем
                            }
                        }
                    }
                    else if ((msg == WM_KEYUP || msg == WM_SYSKEYUP) && swallowed.Remove(vk))
                    {
                        return (IntPtr)1;   // отпускание "съеденной" клавиши тоже скрываем
                    }
                }
            }
            catch { }
            return CallNextHookEx(hookHandle, nCode, wParam, lParam);
        }

        // ---------- Разбор строки вида "Control+Shift+ArrowRight" ----------

        static readonly Dictionary<string, int> NamedKeys = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
        {
            {"Space",0x20},{"Tab",0x09},{"Escape",0x1B},{"Esc",0x1B},{"Enter",0x0D},{"Return",0x0D},{"Backspace",0x08},
            {"Delete",0x2E},{"Insert",0x2D},{"Home",0x24},{"End",0x23},{"PageUp",0x21},{"PageDown",0x22},
            {"ArrowLeft",0x25},{"ArrowUp",0x26},{"ArrowRight",0x27},{"ArrowDown",0x28},
            {"Left",0x25},{"Up",0x26},{"Right",0x27},{"Down",0x28},
            {"CapsLock",0x14},{"NumLock",0x90},{"ScrollLock",0x91},{"PrintScreen",0x2C},{"Pause",0x13},{"ContextMenu",0x5D},
            {"NumpadAdd",0x6B},{"NumpadSubtract",0x6D},{"NumpadMultiply",0x6A},{"NumpadDivide",0x6F},{"NumpadDecimal",0x6E},{"NumpadEnter",0x0D},
            {"MediaPlayPause",0xB3},{"MediaStop",0xB2},
            {"MediaNextTrack",0xB0},{"MediaTrackNext",0xB0},{"MediaPreviousTrack",0xB1},{"MediaTrackPrevious",0xB1},
            {"VolumeUp",0xAF},{"VolumeDown",0xAE},{"VolumeMute",0xAD},
            {"Plus",0xBB},{"Minus",0xBD},{"Period",0xBE},{"Comma",0xBC},
        };

        static int PunctuationVk(char c)
        {
            switch (c)
            {
                case '.': return 0xBE;  case ',': return 0xBC;  case '-': return 0xBD;  case '=': return 0xBB;
                case '+': return 0xBB;  case ';': return 0xBA;  case '/': return 0xBF;  case '`': return 0xC0;
                case '[': return 0xDB;  case '\\': return 0xDC; case ']': return 0xDD;  case '\'': return 0xDE;
                default: return 0;
            }
        }

        static int KeyToVk(string k, out bool needsModifier)
        {
            needsModifier = true;
            if (string.IsNullOrEmpty(k)) return 0;

            if (k.Length == 1)
            {
                char c = char.ToUpperInvariant(k[0]);
                if ((c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) return c;
                return PunctuationVk(c);
            }

            // F1..F24 и Numpad0..9 можно вешать без модификаторов, остальное печатное - нельзя
            if ((k[0] == 'F' || k[0] == 'f') && int.TryParse(k.Substring(1), out int f) && f >= 1 && f <= 24)
            { needsModifier = false; return 0x70 + f - 1; }

            if (k.StartsWith("Numpad", StringComparison.OrdinalIgnoreCase) && k.Length == 7 && char.IsDigit(k[6]))
            { needsModifier = false; return 0x60 + (k[6] - '0'); }

            if (NamedKeys.TryGetValue(k, out int vk))
            {
                if (k.StartsWith("Media", StringComparison.OrdinalIgnoreCase) || k.StartsWith("Volume", StringComparison.OrdinalIgnoreCase) ||
                    k.StartsWith("Numpad", StringComparison.OrdinalIgnoreCase) || k.Equals("Pause", StringComparison.OrdinalIgnoreCase) ||
                    k.Equals("PrintScreen", StringComparison.OrdinalIgnoreCase) || k.Equals("ScrollLock", StringComparison.OrdinalIgnoreCase))
                    needsModifier = false;
                return vk;
            }
            return 0;
        }

        public static bool TryParse(string binding, out uint mods, out int vk, out string reason)
        {
            mods = 0; vk = 0; reason = "";
            if (string.IsNullOrWhiteSpace(binding)) { reason = "bad-key"; return false; }

            // Клавиша "+" сама по себе: "Control+Shift++"
            string work = binding.Trim();
            string plainKey = null;
            if (work.EndsWith("++", StringComparison.Ordinal)) { plainKey = "+"; work = work.Substring(0, work.Length - 1); }
            else if (work == "+") { plainKey = "+"; work = ""; }

            string[] parts = work.Split('+');
            string mainKey = plainKey;
            foreach (var raw in parts)
            {
                string p = raw.Trim();
                if (p.Length == 0) continue;
                switch (p.ToLowerInvariant())
                {
                    case "control": case "ctrl": mods |= MOD_CTRL; break;
                    case "alt": mods |= MOD_ALT; break;
                    case "shift": mods |= MOD_SHIFT; break;
                    case "meta": case "win": case "super": case "cmd": case "command": mods |= MOD_WIN; break;
                    default:
                        if (mainKey != null) { reason = "bad-key"; return false; }   // две основные клавиши
                        mainKey = p;
                        break;
                }
            }

            if (mainKey == null) { reason = "bad-key"; return false; }
            vk = KeyToVk(mainKey, out bool needsModifier);
            if (vk == 0) { reason = "bad-key"; return false; }

            // Одинокая буква или стрелка на всю систему сделала бы невозможной обычную работу
            if (needsModifier && mods == 0) { reason = "needs-modifier"; vk = 0; return false; }
            return true;
        }
    }
}
