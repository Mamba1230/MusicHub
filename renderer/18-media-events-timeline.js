// ============================================================
// renderer/18-media-events-timeline.js — Push-события от MediaInfoWatcher, ссылка на текущий трек, таймлайн, источник, перемотка (GSMTC)
// Часть бывшего renderer.js (строки 7686–8282 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СИСТЕМА ОБЛОЖЕК: PUSH-СОБЫТИЯ ОТ MediaInfoWatcher
//   • ПОЛУЧЕНИЕ ССЫЛКИ НА ТЕКУЩИЙ ТРЕК
//   • ТАЙМЛАЙН, ИСТОЧНИК И ПЕРЕМОТКА (данные GSMTC через media_watcher)
// ============================================================
// ========== СИСТЕМА ОБЛОЖЕК: PUSH-СОБЫТИЯ ОТ MediaInfoWatcher ==========
// Название и обложка приходят НЕЗАВИСИМО друг от друга.
let lastTrackKey = '';
let lastCoverHash = '';
let currentMedia = { title: '', artist: '' };

async function handleMediaInfo(info) {
    if (!info || !info.title) return;
    if (isIgnoredMediaTitle(info.title)) return;   // заголовок страницы Яндекс Музыки — это не трек
    currentMedia = { title: info.title, artist: info.artist || '' };
    mediaSource = {
        pid: info.source_pid || 0,
        name: info.source_name || '',
        path: info.source_path || '',
        isOwn: !!info.is_own_source          // решает main: electron (dev) / musichub (сборка)
    };
    applySystemPlayState(!!info.is_playing);   // play/pause — из системной сессии, а не по звуку

    // Признак «свой источник» входит в ключ: если источник определился позже или трек
    // переключился с чужого плеера на наш, запись в статистику не пропадёт
    const trackKey = `${info.artist}|${info.title}|${mediaSource.isOwn ? 'own' : 'ext'}`;
    if (trackKey === lastTrackKey) return;
    lastTrackKey = trackKey;
    console.log('🎵 Трек:', info.artist, '-', info.title);

    const activeService = document.querySelector('webview.active')?.id || 'unknown';
    saveTrackToHistory(info.title, info.artist || _t('js.neizvesten'), activeService);

    if (typeof globalIsOnHomePage !== 'undefined' && globalIsOnHomePage && typeof updateStatsUI === 'function') {
        updateStatsUI();
    }
}

async function handleMediaCover(c) {
    if (!c) return;
    const hash = c.hash || '';
    if (hash && hash === lastCoverHash) return;   // та же картинка
    lastCoverHash = hash;
    if (!c.data) return;                          // обложки нет

    const artworkUrl = `data:${c.mime || 'image/jpeg'};base64,${c.data}`;
    updateNowPlayingArtwork(artworkUrl);
    updatePanelArtwork(artworkUrl, currentMedia.title, currentMedia.artist);

    if (window.electronAPI.updateArtworkForTray) {
        window.electronAPI.updateArtworkForTray(artworkUrl);
    }

    const needAccent = autoColorEnabled;
    const needBg = simpleGradientEnabled && !(typeof bgCustomActive === 'function' && bgCustomActive());
    if (!needAccent && !needBg) return;

    // Извлекаем оба цвета из новой обложки (null = не удалось: сеть/битая картинка)
    let accent = null, bg = null;
    try { if (needAccent) accent = await getDominantColorFromImage(artworkUrl); } catch (e) {}
    try { if (needBg) bg = await getColorFromArtworkSimple(artworkUrl); } catch (e) {}

    if (accent || bg) {
        // Успешна хотя бы одна ветка — записываем ТОЛЬКО успешные значения,
        // недостающие добираем из старого кэша, чтобы не затирать их null-ом.
        const prev = getCachedArtworkColors() || {};
        putCachedArtworkColors(accent || prev.accent || null, bg || prev.bg || null);
    } else {
        // Обложка не загрузилась/не прочиталась — применяем кэш, запись не трогаем
        const cached = getCachedArtworkColors();
        if (cached) { accent = cached.accent; bg = cached.bg; }
    }

    if (needBg && bg) {
        const bgEl = document.body;
        bgEl.style.transition = 'background 0.8s ease-in-out';
        bgEl.style.background = `radial-gradient(circle at 30% 40%, ${bg}, #0a0a0a)`;
        setTimeout(() => { bgEl.style.transition = ''; }, 800);
    }
    if (needAccent && accent && accent !== '#000000') {
        changeAccentColor(accent, true);
    }
}

function handleMediaClear() {
    lastTrackKey = ''; lastCoverHash = '';
    currentMedia = { title: '', artist: '' };
    applySystemPlayState(false);
    mediaSource = { pid: 0, name: '', path: '', isOwn: false };
    mediaTimeline = null;
    refreshProgressUI();
    sendProgressToMain();
}

window.electronAPI.onMediaInfo(handleMediaInfo);
window.electronAPI.onMediaCover(handleMediaCover);
window.electronAPI.onMediaClear(handleMediaClear);
window.electronAPI.onMediaTimeline(handleMediaTimeline);










// ============================================================
// ПОЛУЧЕНИЕ ССЫЛКИ НА ТЕКУЩИЙ ТРЕК
// ============================================================

/**
 * Возвращает прямую ссылку на трек в активном сервисе.
 * Для YouTube — из URL. Для Яндекс.Музыки — через перехват кнопки "Скопировать ссылку".
 */
async function getCurrentTrackUrl() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) return null;

    const serviceId = activeWv.id;

    // === YouTube Music / SoundCloud / VK / Apple — ссылка в URL ===
    if (serviceId === 'youtube' || serviceId === 'soundcloud' || 
        serviceId === 'vk' || serviceId === 'apple music') {
        try {
            const url = await activeWv.executeJavaScript('window.location.href');
            // Для YouTube Music отбрасываем мусорные параметры
            if (serviceId === 'youtube' && url.includes('watch?v=')) {
                const videoId = new URL(url).searchParams.get('v');
                return `https://music.youtube.com/watch?v=${videoId}`;
            }
            return url;
        } catch (e) {
            console.warn('[getCurrentTrackUrl] ошибка получения URL:', e);
            return null;
        }
    }

    // === Яндекс.Музыка — перехватываем клик по "Скопировать ссылку" ===
    if (serviceId === 'yandex') {
        return await getYandexTrackUrl(activeWv);
    }

    // === Кастомные сайты — просто URL ===
    if (serviceId.startsWith('custom_')) {
        try {
            return await activeWv.executeJavaScript('window.location.href');
        } catch (e) {
            return null;
        }
    }

    return null;
}

/**
 * Яндекс.Музыка: эмулируем клик по "Скопировать ссылку" и читаем буфер обмена.
 * 
 * Стратегия:
 * 1. Найти кнопку "Скопировать ссылку" в меню трека (aria-label = "Скопировать ссылку")
 * 2. Открыть меню трека (обычно уже открыто, если пользователь нажал "..." )
 * 3. Кликнуть кнопку
 * 4. Прочитать navigator.clipboard.readText() в webview
 * 
 * Если меню закрыто — сначала открываем его кликом по кнопке "Ещё" / "..." у текущего трека.
 */
async function getYandexTrackUrl(webview) {
    try {
        // Выполняем весь сценарий внутри webview
        const result = await webview.executeJavaScript(`
            (async () => {
                // 1. Проверяем, открыто ли меню трека (ищем кнопку "Скопировать ссылку")
                let copyBtn = document.querySelector(
                    'button[aria-label="Скопировать ссылку"], ' +
                    'button[role="menuitem"]:has(svg use[href*="chain"])'
                );

                // 2. Если меню закрыто — открываем
                if (!copyBtn) {
                    // Кнопка "Ещё" (три точки) у текущего трека в плеере
                    const moreBtn = document.querySelector(
                        '[data-testid="track-context-menu-button"], ' +
                        'button[aria-label="Ещё"], ' +
                        'button[aria-label="Дополнительно"], ' +
                        '.player-controls__btn_more, ' +
                        '.track__info__more'
                    );
                    if (moreBtn) {
                        moreBtn.click();
                        // Ждём рендер меню
                        await new Promise(r => setTimeout(r, 400));
                        copyBtn = document.querySelector(
                            'button[aria-label="Скопировать ссылку"], ' +
                            'button[role="menuitem"]:has(svg use[href*="chain"])'
                        );
                    }
                }

                if (!copyBtn) {
                    return { ok: false, reason: 'copy-button-not-found' };
                }

                // 3. Сохраняем текущее содержимое буфера, чтобы не испортить
                let previousClipboard = '';
                try {
                    previousClipboard = await navigator.clipboard.readText();
                } catch (e) {
                    // нет доступа — не страшно
                }

                // 4. Кликаем
                copyBtn.click();

                // 5. Ждём, пока Яндекс положит ссылку в буфер
                let url = '';
                for (let i = 0; i < 10; i++) {
                    await new Promise(r => setTimeout(r, 100));
                    try {
                        const txt = await navigator.clipboard.readText();
                        if (txt && txt.includes('music.yandex.ru') && txt !== previousClipboard) {
                            url = txt;
                            break;
                        }
                    } catch (e) {}
                }

                // 6. Восстанавливаем буфер (опционально)
                if (previousClipboard && url) {
                    try {
                        await navigator.clipboard.writeText(previousClipboard);
                    } catch (e) {}
                }

                // 7. Если через буфер не получилось — пробуем найти data-атрибуты в DOM
                if (!url) {
                    // Меню может содержать ссылку в data-атрибуте кнопки
                    const trackId = copyBtn.dataset.trackId ||
                                    copyBtn.dataset.id ||
                                    copyBtn.closest('[data-track-id]')?.dataset.trackId;
                    if (trackId) {
                        url = 'https://music.yandex.ru/track/' + trackId;
                    }
                }

                // 8. Fallback — если в DOM есть ссылка на трек (например, в breadcrumbs)
                if (!url) {
                    const link = document.querySelector('a[href*="/album/"][href*="/track/"]');
                    if (link) url = link.href;
                }

                return url ? { ok: true, url } : { ok: false, reason: 'url-not-found' };
            })();
        `, true); // true = userGesture, чтобы clipboard API работал

        console.log('[Yandex] Результат получения ссылки:', result);

        if (result && result.ok && result.url) {
            return result.url;
        }
        return null;
    } catch (e) {
        console.warn('[getYandexTrackUrl] ошибка:', e);
        return null;
    }
}









// Начальное состояние (если окно открылось позже, чем пришли события)
(async () => {
    try {
        const m = await window.electronAPI.getMediaFromFiles();
        if (m && m.title) {
            await handleMediaInfo(m);
            if (m.timeline) handleMediaTimeline(m.timeline);
            if (m.artwork_base64) await handleMediaCover({ hash: m.cover_hash, data: m.artwork_base64 });
        }
    } catch (err) {
        console.log('Ошибка начальной загрузки медиа:', err);
    }
})();

// Новая функция получения обложки через сервер
async function getArtworkFromServer() {
    try {
        const response = await fetch('http://127.0.0.1:3456/artwork');
        const blob = await response.blob();
        return URL.createObjectURL(blob);
    } catch(err) {
        console.log('Server artwork error:', err);
        return null;
    }
}

function isSoundPlayingFromAnalyser() {
    if (!analyser || useFakeVisualizer) return false;
    
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(dataArray);
    
    // Проверяем, есть ли хоть какой-то уровень громкости
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
    }
    const avg = sum / dataArray.length;
    
    // Если средний уровень выше порога - звук есть
    return avg > 5; // порог можно настроить
}


// ===== ТАЙМЛАЙН, ИСТОЧНИК И ПЕРЕМОТКА (данные GSMTC через media_watcher) =====
// Play/pause и позиция берутся из системной медиа-сессии, а не из звука и не из таймеров.
// Watcher шлёт таймлайн не на каждый тик, а когда плеер его обновил (play/pause/перемотка/смена трека),
// между событиями позицию интерполируем сами: position + (now - updated).
let mediaSource = { pid: 0, name: '', path: '', isOwn: false };   // isOwn: electron (dev) / musichub (сборка)
let mediaTimeline = null;      // { position_ms, start_ms, end_ms, min_seek_ms, max_seek_ms, updated_ms }
let mediaAnchorMs = 0;         // Date.now(), к которому относится position_ms
let mediaIsPlaying = false;

// --- Доп. проверка по звуку (страховка, когда системная сессия врёт) ---
const AUDIO_SOUND_PEAK  = 3;      // пик int16, выше которого считаем, что звук есть (при 1% громкости музыка ~30-300)
const AUDIO_SILENCE_MS  = 4000;   // столько тишины подряд при «играет» => считаем паузой
let systemReportedPlaying = false; // что сказала системная медиа-сессия
let playingSince = 0;              // когда система последний раз сказала «играет» (льготный период)
let audioWs = null;
let audioConnected = false;
let audioGotPackets = false;       // на этом соединении реально приходили аудиопакеты
let audioSince = 0;                // момент подключения (льготный период)
let audioPlaying = false;          // в потоке сейчас есть звук
let lastSoundAt = 0;

// Тишина считается только если поток живой. Нет потока / пакетов — не вмешиваемся (fail-open).
function isAudioSilentTooLong() {
    if (!audioConnected || !audioGotPackets) return false;
    const since = Math.max(lastSoundAt, playingSince, audioSince);
    return Date.now() - since > AUDIO_SILENCE_MS;
}

// Пересчитать итоговое состояние (вызывать, когда изменилась тишина/звук)
function recheckPlayState() {
    const effective = systemReportedPlaying && !isAudioSilentTooLong();
    if (effective !== mediaIsPlaying) applySystemPlayState(systemReportedPlaying);
}
let lastSystemPlaying = null;  // чтобы реагировать (трей, мобильный) только на реальную смену
let seekDragging = false;      // пользователь тащит ползунок — не перезаписываем его позицию
const SEEK_STEP_MS = 10000;    // шаг кнопок «−10 / +10»

function getMediaPositionMs() {
    if (!mediaTimeline) return 0;
    let pos = mediaTimeline.position_ms;
    if (mediaIsPlaying) pos += Date.now() - mediaAnchorMs;
    const { start_ms, end_ms } = mediaTimeline;
    if (end_ms > start_ms) pos = Math.min(Math.max(pos, start_ms), end_ms);
    return pos;
}

function getMediaDurationMs() {
    if (!mediaTimeline) return 0;
    return Math.max(0, mediaTimeline.end_ms - mediaTimeline.start_ms);
}

// Перематывать можно, только если плеер сообщил длительность и диапазон перемотки
function isMediaSeekable() {
    return !!mediaTimeline && getMediaDurationMs() > 0 && mediaTimeline.max_seek_ms > mediaTimeline.min_seek_ms;
}

function setMediaPlaying(next) {
    if (next === mediaIsPlaying) return;
    if (mediaTimeline) {
        if (!next) mediaTimeline.position_ms = getMediaPositionMs();  // пауза: фиксируем позицию
        mediaAnchorMs = Date.now();                                    // play: отсчёт заново
    }
    mediaIsPlaying = next;
}

// Единая точка применения play/pause из системной сессии
function applySystemPlayState(isPlaying) {
    // Итог = система говорит «играет» И звук в потоке есть (или поток недоступен)
    const was = systemReportedPlaying;
    systemReportedPlaying = !!isPlaying;
    if (systemReportedPlaying && !was) playingSince = Date.now();
    isPlaying = systemReportedPlaying && !isAudioSilentTooLong();

    setMediaPlaying(isPlaying);
    isMediaPlaying = isPlaying;
    updatePlayButton(isPlaying);

    // Не выходим по одинаковому состоянию: UI мог разойтись с реальностью
    // (например, после handleStop + повторного Play). Синхронизируем всегда.
    if (lastSystemPlaying === isPlaying) {
        refreshProgressUI();
        return;
    }
    lastSystemPlaying = isPlaying;
    console.log(`🎵 ${isPlaying ? '▶️ PLAY' : '⏸️ PAUSE'} (системная медиа-сессия)`);

    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
        window.electronAPI.sendMobileStatus({ isPlaying });
    }
    if (window.electronAPI && window.electronAPI.playerStateChanged) {
        window.electronAPI.playerStateChanged(isPlaying);
    }
    updateSoundIndicator(isPlaying);
    refreshProgressUI();
}

function handleMediaTimeline(tl) {
    if (!tl) return;
    mediaTimeline = tl;
    // updated_ms main заполняет всегда; на всякий случай — момент получения
    mediaAnchorMs = tl.updated_ms > 0 ? tl.updated_ms : Date.now();
    refreshProgressUI();
    sendProgressToMain();
}

// Универсальный поиск «позиции» внутри webview. Возвращает { ok, reason, now, dur }
// Порядок: <audio>/<video> → элементы плеера по aria-label/role=slider → переменные плеера.
const WEBVIEW_SEEK_SCRIPT = (targetSec) => `
(function() {
    var target = ${targetSec};
    // 1) HTMLMediaElement (audio/video)
    var m = document.querySelector('audio, video');
    if (m && isFinite(m.duration) && m.duration > 0) {
        var t1 = Math.min(Math.max(target, 0), m.duration);
        try { m.currentTime = t1; return { ok: true, via: 'media', now: m.currentTime, dur: m.duration }; }
        catch (e) { /* пробуем дальше */ }
    }
    // 2) role=slider (многие плееры делают прогресс-бар как slider с aria-valuenow)
    var slider = document.querySelector('[role="slider"][aria-valuemax]');
    if (slider) {
        var max = parseFloat(slider.getAttribute('aria-valuemax'));
        if (isFinite(max) && max > 0) {
            // клик по slider в позицию target
            var r = slider.getBoundingClientRect();
            var frac = Math.min(1, Math.max(0, target / max));
            var x = r.left + r.width * frac;
            var y = r.top + r.height / 2;
            ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){
                slider.dispatchEvent(new MouseEvent(ev, { clientX: x, clientY: y, bubbles: true, cancelable: true, view: window, button: 0 }));
            });
            return { ok: true, via: 'slider', frac: frac, max: max };
        }
    }
    // 3) Яндекс.Музыка и похожие: ищем по aria-label "Перемотка"/"Seek"/"Progress"
    var seekBtn = document.querySelector('input[type="range"][class*="progress"], .progress__bar, [class*="player-progress"]');
    if (seekBtn && seekBtn.setAttribute) {
        try {
            if (seekBtn.tagName === 'INPUT') {
                seekBtn.value = String(target);
                seekBtn.dispatchEvent(new Event('input', { bubbles: true }));
                seekBtn.dispatchEvent(new Event('change', { bubbles: true }));
                return { ok: true, via: 'input-range' };
            }
        } catch (e) {}
    }
    return { ok: false, reason: 'no supported seek element' };
})();
`;

async function seekToMs(targetMs) {
    if (!isMediaSeekable()) return false;
    const tl = mediaTimeline;
    const before = getMediaPositionMs();
    const t = Math.min(Math.max(targetMs, tl.min_seek_ms), tl.max_seek_ms);
    const sec = (t - tl.start_ms) / 1000;

    // Оптимистично двигаем UI
    tl.position_ms = t;
    mediaAnchorMs = Date.now();
    refreshProgressUI();
    sendProgressToMain();

    let gsmtc = null, webview = null;

    // 1) webview — главный путь для own-источника (electron/musichub)
    if (mediaSource && mediaSource.isOwn) {
        const wv = document.querySelector('webview.active');
        if (wv) {
            try {
                webview = await wv.executeJavaScript(WEBVIEW_SEEK_SCRIPT(sec));
                console.log('🌐 webview seek:', webview);
            } catch (e) {
                console.log('❌ webview seek error:', e);
            }
        }
    }

    // 2) GSMTC через watcher (Spotify/Яндекс.десктоп; для webview почти всегда false)
    try {
        gsmtc = await window.electronAPI.mediaSeek(t);
        console.log(`🔧 mediaSeek(${Math.round(t)}): ${gsmtc}`);
    } catch (e) {
        console.log('❌ mediaSeek error:', e);
    }

    // 3) Проверка через 900 мс: реальная позиция сдвинулась?
    //    Если и webview, и GSMTC не сработали — откатываем UI, чтобы не было фантома.
    setTimeout(() => {
        const after = getMediaPositionMs();
        const moved = Math.abs(after - before) > 1500 || Math.abs(after - t) < 2000;
        if (!moved) {
            console.warn(`⚠️ Перемотка не применилась (было ${Math.round(before)}, ждали ${Math.round(t)}, стало ${Math.round(after)}) — откат UI`);
            if (mediaTimeline) {
                mediaTimeline.position_ms = before;
                mediaAnchorMs = Date.now();
            }
            refreshProgressUI();
        }
    }, 900);

    return !!(webview && webview.ok) || gsmtc === true;
}

function seekByMs(deltaMs) {
    if (!mediaTimeline) return Promise.resolve(false);
    return seekToMs(getMediaPositionMs() + deltaMs);
}

function formatClock(ms) {
    const total = Math.floor(Math.max(0, ms) / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const sec = String(total % 60).padStart(2, '0');
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

// Полоса прогресса на домашней странице (элементы создаются в createHomePage)
function refreshProgressUI() {
    const slider = document.getElementById('homeSeekSlider');
    if (!slider) return;

    const curEl = document.getElementById('homeTimeCur');
    const totalEl = document.getElementById('homeTimeTotal');
    const back = document.getElementById('mediaBackBtn');
    const fwd = document.getElementById('mediaFwdBtn');
    const seekable = isMediaSeekable();
    const dur = getMediaDurationMs();

    slider.disabled = !seekable;
    if (back) back.disabled = !seekable;
    if (fwd) fwd.disabled = !seekable;

    if (dur <= 0) {
        slider.value = 0;
        slider.style.setProperty('--seek-fill', '0%');
        if (curEl) curEl.textContent = '0:00';
        if (totalEl) totalEl.textContent = '--:--';
        return;
    }

    const frac = seekDragging
        ? Number(slider.value) / 1000
        : Math.min(1, Math.max(0, (getMediaPositionMs() - mediaTimeline.start_ms) / dur));
    if (!seekDragging) slider.value = Math.round(frac * 1000);
    slider.style.setProperty('--seek-fill', (frac * 100).toFixed(2) + '%');
    if (curEl) curEl.textContent = formatClock(frac * dur);
    if (totalEl) totalEl.textContent = formatClock(dur);
}

// Делегирование: не зависит от момента создания домашней страницы
document.addEventListener('click', (e) => {
    const btn = e.target.closest ? e.target.closest('#mediaBackBtn, #mediaFwdBtn') : null;
    if (!btn || btn.disabled) return;
    seekByMs(btn.id === 'mediaBackBtn' ? -SEEK_STEP_MS : SEEK_STEP_MS);
});

document.addEventListener('input', (e) => {
    if (e.target.id !== 'homeSeekSlider') return;
    seekDragging = true;          // пока пользователь двигает ползунок, показываем его позицию
    refreshProgressUI();
});

document.addEventListener('change', (e) => {
    if (e.target.id !== 'homeSeekSlider') return;
    const dur = getMediaDurationMs();
    seekDragging = false;
    if (dur > 0) seekToMs(mediaTimeline.start_ms + (Number(e.target.value) / 1000) * dur);
});

document.addEventListener('focusout', (e) => {
    if (e.target.id === 'homeSeekSlider') seekDragging = false;
});

setInterval(() => {
    if (!document.hidden) refreshProgressUI();
}, 250);







