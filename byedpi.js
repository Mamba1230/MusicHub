'use strict';
// ============================================================
// byedpi.js — интеграция ByeDPI (https://github.com/hufrea/byedpi, лицензия MIT)
//
// Как это работает:
//   1) MusicHub запускает ciadpi.exe как локальный SOCKS5-прокси на 127.0.0.1:<порт>.
//   2) К сессиям webview (persist:music / persist:custom / persist:temp) применяется
//      PAC-скрипт: домены из списка пользователя идут через ByeDPI, всё остальное — DIRECT.
//   3) Системный трафик, другие программы и собственные запросы приложения
//      (обновления, AI, Discord) НЕ затрагиваются. Драйверы и права администратора не нужны.
//
// Никакого стороннего кода с копилефт-лицензией здесь нет: ciadpi.exe — отдельный
// процесс под MIT, всё остальное — наш код.
// ============================================================

const fs = require('fs');
const path = require('path');
const net = require('net');
const tls = require('tls');
const { spawn } = require('child_process');

const PARTITIONS = ['persist:music', 'persist:custom', 'persist:temp'];
const DEFAULT_PORT = 10801;
const MAX_LOG_LINES = 30;

// Стартовые стратегии — примеры из README ByeDPI. Подбор зависит от провайдера,
// поэтому есть режим «свои аргументы».
const PRESETS = {
    auto:    '--disorder 1 --auto=torst --tlsrec 1+s',
    fake:    '--fake -1 --ttl 8',
    windows: '--disorder 1 --fake -1'
};

// Быстрые наборы доменов для кнопок в настройках.
const DOMAIN_GROUPS = {
    youtube: ['youtube.com', 'youtu.be', 'youtube-nocookie.com', 'googlevideo.com',
              'ytimg.com', 'ggpht.com', 'youtubei.googleapis.com'],
    soundcloud: ['soundcloud.com', 'sndcdn.com']
};

// ---------- подбор стратегии: пулы по умолчанию ----------
const TUNE_POOL = [
    '--disorder 1 --tlsrec 1+s',
    '--disorder 1 --auto=torst --tlsrec 1+s',
    '--split 1+s --tlsrec 1+s',
    '--split 1+s --disorder 3+s',
    '--oob 1 --tlsrec 1+s',
    '--disoob 1 --tlsrec 1+s',
    '--disorder 1 --fake -1',
    // варианты смещений: DPI часто «собирает» имя только при определённом разрезе
    '--oob 2 --tlsrec 1+s',
    '--oob 3 --tlsrec 1+s',
    '--oob 1 --tlsrec 2+s',
    '--oob 1 --tlsrec 3+s',
    '--oob 1 --tlsrec 5+s',
    '--oob 1+s --tlsrec 1+s',
    '--oob 1+s --tlsrec 3+s',
    '--disoob 2 --tlsrec 3+s',
    '--disoob 1+s --tlsrec 1+s',
    '--split 2+s --tlsrec 2+s',
    '--split 3+s --tlsrec 3+s',
    '--disorder 2 --tlsrec 2+s',
    '--disorder 3+s --tlsrec 1+s',
    // цепочки: разрез + поддельный пакет
    '--oob 1 --fake -1 --ttl 3 --tlsrec 1+s',
    '--oob 1 --fake -1 --ttl 5 --tlsrec 1+s',
    '--disoob 1 --fake -1 --ttl 4 --tlsrec 1+s'
]
    .concat([3, 4, 5, 6, 7, 8, 9, 10].map((n) => '--fake -1 --ttl ' + n))
    .concat([3, 4, 5, 6, 7, 8, 9, 10].map((n) => '--fake -1 --ttl ' + n + ' --tlsrec 1+s'))
    .concat([4, 6, 8].map((n) => '--disorder 1 --fake -1 --ttl ' + n))
    // поддельный SNI в fake-пакете (-n)
    .concat(['www.google.com', 'vk.com', 'yandex.ru'].reduce((acc, h) => acc.concat(
        [3, 5, 8].map((n) => '--fake -1 --ttl ' + n + ' -n ' + h + ' --tlsrec 1+s')), []));

const TUNE_DOMAINS = [
    'music.youtube.com', 'www.youtube.com', 'm.youtube.com', 'redirector.googlevideo.com',
    'youtube.com', 'youtu.be', 'i.ytimg.com', 's.ytimg.com', 'yt3.ggpht.com',
    'youtubei.googleapis.com', 'soundcloud.com', 'api-v2.soundcloud.com', 'a-v2.sndcdn.com',
    'i1.sndcdn.com', 'discord.com', 'cdn.discordapp.com'
];

// ---------- чистые функции (проверяются тестами без Electron) ----------

function normalizeDomain(input) {
    let v = String(input || '').trim().toLowerCase();
    if (!v) return '';
    v = v.replace(/^[a-z][a-z0-9+.-]*:\/\//, '');   // схема
    v = v.split(/[\/?#]/)[0];                        // путь/query
    v = v.replace(/^.*@/, '').replace(/:\d+$/, '');  // user@ и :порт
    v = v.replace(/^\*\./, '').replace(/^\./, '').replace(/\.$/, '');
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(v)) return '';
    return v.length <= 253 ? v : '';
}

function normalizeDomains(list) {
    const raw = Array.isArray(list) ? list : String(list || '').split(/[\s,;]+/);
    const out = [];
    for (const item of raw) {
        const d = normalizeDomain(item);
        if (d && !out.includes(d)) out.push(d);
        if (out.length >= 300) break;
    }
    return out;
}

function tokenizeArgs(str) {
    const tokens = [];
    const re = /"([^"]*)"|(\S+)/g;
    let m;
    while ((m = re.exec(String(str || '').slice(0, 600))) !== null) tokens.push(m[1] !== undefined ? m[1] : m[2]);
    return tokens;
}

// Адрес/порт/демонизацию задаёт MusicHub: прокси должен слушать только 127.0.0.1,
// иначе его сможет использовать любой в локальной сети.
function sanitizeUserArgs(str) {
    const out = [];
    const toks = tokenizeArgs(str);
    for (let i = 0; i < toks.length; i++) {
        const t = toks[i];
        if (/^(-i|--ip|-p|--port)$/.test(t)) { i++; continue; }          // флаг + значение
        if (/^(--ip|--port)=/.test(t)) continue;                          // --ip=...
        if (/^-[ip][^-\s].*/.test(t)) continue;                           // -p1080 / -i1.2.3.4
        if (/^(-D|--daemon|-w|--pidfile)$/.test(t)) { if (t === '-w' || t === '--pidfile') i++; continue; }
        out.push(t);
    }
    return out;
}

function buildPac(domains, port) {
    const list = JSON.stringify(domains);
    return 'function FindProxyForURL(url, host) {\n' +
        '  host = String(host).toLowerCase();\n' +
        '  var d = ' + list + ';\n' +
        '  for (var i = 0; i < d.length; i++) {\n' +
        '    var x = d[i];\n' +
        '    if (host === x || (host.length > x.length && host.charAt(host.length - x.length - 1) === "." && host.substr(host.length - x.length) === x))\n' +
        '      return "SOCKS5 127.0.0.1:' + (port | 0) + '; DIRECT";\n' +
        '  }\n' +
        '  return "DIRECT";\n' +
        '}\n';
}

function pacDataUrl(pac) {
    return 'data:application/x-ns-proxy-autoconfig;base64,' + Buffer.from(pac, 'utf8').toString('base64');
}

function normalizeSettings(raw, prev) {
    const base = prev || { enabled: false, preset: 'auto', customArgs: '', port: DEFAULT_PORT, domains: [] };
    const s = Object.assign({}, base, raw || {});
    const preset = (PRESETS[s.preset] || s.preset === 'custom') ? s.preset : 'auto';
    let port = parseInt(s.port, 10);
    if (!(port >= 1024 && port <= 65500)) port = DEFAULT_PORT;
    return {
        enabled: s.enabled === true,
        preset,
        customArgs: String(s.customArgs || '').slice(0, 500),
        port,
        domains: normalizeDomains(s.domains)
    };
}

function effectiveArgs(settings) {
    const userPart = settings.preset === 'custom' ? settings.customArgs : PRESETS[settings.preset];
    return sanitizeUserArgs(userPart);
}

function isPortFree(port) {
    return new Promise((resolve) => {
        const srv = net.createServer();
        srv.once('error', () => resolve(false));
        srv.once('listening', () => srv.close(() => resolve(true)));
        srv.listen(port, '127.0.0.1');
    });
}

function waitListening(port, timeoutMs, isAlive) {
    const deadline = Date.now() + timeoutMs;
    return new Promise((resolve) => {
        (function attempt() {
            if (!isAlive()) return resolve(false);
            const sock = net.connect({ port, host: '127.0.0.1' });
            sock.once('connect', () => { sock.destroy(); resolve(true); });
            sock.once('error', () => {
                sock.destroy();
                if (Date.now() > deadline) resolve(false); else setTimeout(attempt, 120);
            });
        })();
    });
}

// ---------- подбор стратегии: SOCKS5-клиент + проверка TLS на чистом Node ----------

// Открывает туннель через SOCKS5 (без авторизации) к host:443; имя сайта передаётся прокси как есть.
function socks5Connect(proxyPort, host, ctx) {
    return new Promise((resolve, reject) => {
        const sock = net.connect({ port: proxyPort, host: '127.0.0.1' });
        ctx.sockets.add(sock);
        sock.once('close', () => ctx.sockets.delete(sock));
        let buf = Buffer.alloc(0);
        let stage = 0;
        const fail = (e) => { sock.destroy(); reject(e instanceof Error ? e : new Error(String(e))); };
        const onData = (d) => {
            buf = Buffer.concat([buf, d]);
            if (stage === 0) {
                if (buf.length < 2) return;
                if (buf[0] !== 5 || buf[1] !== 0) return fail('socks_auth');
                buf = buf.slice(2);
                stage = 1;
                const h = Buffer.from(host, 'utf8');
                sock.write(Buffer.concat([Buffer.from([5, 1, 0, 3, h.length]), h, Buffer.from([1, 187])])); // порт 443
            }
            if (stage === 1) {
                if (buf.length < 5) return;
                const atyp = buf[3];
                const need = atyp === 1 ? 10 : (atyp === 4 ? 22 : 7 + buf[4]);
                if (buf.length < need) return;
                if (buf[1] !== 0) return fail('socks_' + buf[1]);   // 4 = хост недоступен (часто DNS), 5 = отказ
                stage = 2;
                sock.removeListener('data', onData);
                sock.removeListener('error', fail);
                sock.on('error', () => {});
                resolve(sock);
            }
        };
        sock.on('error', fail);
        sock.once('close', () => { if (stage < 2) reject(new Error('closed')); });
        sock.once('connect', () => sock.write(Buffer.from([5, 1, 0])));
        sock.on('data', onData);
    });
}

// Успех = дошли до сервера через ByeDPI, прошёл TLS-handshake с проверкой сертификата и пришёл HTTP-ответ.
async function probeDomain(proxyPort, host, timeoutMs, ctx, tlsOpts) {
    const t0 = Date.now();
    let sock = null, tsock = null;
    const timer = setTimeout(() => {
        try { if (sock) sock.destroy(); if (tsock) tsock.destroy(); } catch (e) { /* ignore */ }
    }, timeoutMs);
    try {
        sock = await socks5Connect(proxyPort, host, ctx);
        tsock = await new Promise((res, rej) => {
            const t = tls.connect(Object.assign({ socket: sock, servername: host, ALPNProtocols: ['http/1.1'] }, tlsOpts || {}));
            ctx.sockets.add(t);
            t.once('close', () => ctx.sockets.delete(t));
            t.once('secureConnect', () => res(t));
            t.once('error', rej);
            t.once('close', () => rej(new Error('closed')));
        });
        await new Promise((res, rej) => {
            tsock.once('data', (d) => (/^HTTP\/\d/.test(d.slice(0, 12).toString('latin1')) ? res() : rej(new Error('bad_response'))));
            tsock.once('error', rej);
            tsock.once('close', () => rej(new Error('closed')));
            tsock.write('HEAD / HTTP/1.1\r\nHost: ' + host + '\r\nConnection: close\r\nUser-Agent: MusicHub\r\n\r\n');
        });
        return { ok: true, ms: Date.now() - t0 };
    } catch (e) {
        const timedOut = Date.now() - t0 >= timeoutMs - 50;
        return { ok: false, ms: Date.now() - t0, error: timedOut ? 'timeout' : String((e && (e.code || e.message)) || e).slice(0, 60) };
    } finally {
        clearTimeout(timer);
        try { if (tsock) tsock.destroy(); if (sock) sock.destroy(); } catch (e) { /* ignore */ }
    }
}

function cancelTuneCtx(ctx) {
    if (!ctx) return;
    ctx.cancelled = true;
    ctx.sockets.forEach((s) => { try { s.destroy(); } catch (e) { /* ignore */ } });
    if (ctx.child) { try { ctx.child.kill(); } catch (e) { /* ignore */ } }
}

// Перебор стратегий: для каждой отдельный ciadpi на своём порту (рабочий прокси не затрагивается),
// затем проверка каждого домена (до `attempts` попыток). Если весь первый «залп» доменов
// не прошёл ни разу — стратегия считается нерабочей и остальные домены пропускаются.
async function tuneCore(o) {
    const { binary, strategies, domains, attempts, timeoutMs, emit, ctx, basePort, tlsOpts } = o;
    const concurrency = Math.min(10, domains.length);
    for (let i = 0; i < strategies.length && !ctx.cancelled; i++) {
        const strat = strategies[i];
        const index = i + 1;
        emit({ type: 'strategy-start', index, total: strategies.length, args: strat });

        const finish = (extra) => emit(Object.assign({ type: 'strategy-done', index, args: strat, ok: 0, total: domains.length, avgMs: null, skipped: false }, extra));

        let port = 0;
        for (let p = basePort; p < basePort + 50; p++) { if (await isPortFree(p)) { port = p; break; } }
        if (!port) { emit({ type: 'strategy-error', index, args: strat, error: 'port' }); finish({ error: 'port' }); continue; }

        const logs = [];
        let exited = null;
        let proc;
        try {
            proc = spawn(binary, ['-i', '127.0.0.1', '-p', String(port)].concat(sanitizeUserArgs(strat)),
                { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
        } catch (e) { emit({ type: 'strategy-error', index, args: strat, error: 'spawn' }); finish({ error: 'spawn' }); continue; }
        ctx.child = proc;
        const onData = (b) => String(b).split(/\r?\n/).filter(Boolean).forEach((l) => logs.push(l.slice(0, 200)));
        proc.stdout.on('data', onData);
        proc.stderr.on('data', onData);
        proc.on('exit', (c) => { exited = c === null ? -1 : c; });
        proc.on('error', () => { exited = -2; });

        const up = await waitListening(port, 3000, () => exited === null);
        if (!up) {
            try { proc.kill(); } catch (e) { /* ignore */ }
            const err = exited !== null ? 'exited' : 'timeout';
            emit({ type: 'strategy-error', index, args: strat, error: err, detail: logs.slice(0, 2).join(' | ') });
            finish({ error: err });
            continue;
        }

        let next = 0, done = 0, okCount = 0, msSum = 0, aborted = false;
        const worker = async () => {
            while (!ctx.cancelled && !aborted) {
                const j = next++;
                if (j >= domains.length) return;
                const d = domains[j];
                let res = null;
                for (let a = 1; a <= attempts && !ctx.cancelled; a++) {
                    res = await probeDomain(port, d, timeoutMs, ctx, tlsOpts);
                    if (ctx.cancelled) return;
                    emit({ type: 'attempt', index, domain: d, attempt: a, attempts, ok: res.ok, ms: res.ms, error: res.error });
                    if (res.ok) break;
                }
                done++;
                if (res && res.ok) { okCount++; msSum += res.ms; }
                if (done >= concurrency && okCount === 0 && domains.length > done) aborted = true;
            }
        };
        await Promise.all(Array.from({ length: concurrency }, worker));

        try { proc.kill(); } catch (e) { /* ignore */ }
        ctx.child = null;
        await new Promise((r) => setTimeout(r, 120));      // дать освободиться порту
        if (ctx.cancelled) break;
        finish({ ok: okCount, avgMs: okCount ? Math.round(msSum / okCount) : null, skipped: aborted });
    }
    emit({ type: 'done', cancelled: !!ctx.cancelled });
}

// ---------- интеграция с Electron ----------

function create(deps) {
    const { app, ipcMain, session } = deps;
    const settingsPath = path.join(app.getPath('userData'), 'byedpi_settings.json');

    let settings = load();
    let child = null;
    let stopping = false;
    let activePort = 0;
    let state = { error: null, exitCode: null };
    let logLines = [];
    let chain = Promise.resolve();   // сериализация start/stop

    function load() {
        try {
            if (fs.existsSync(settingsPath)) return normalizeSettings(JSON.parse(fs.readFileSync(settingsPath, 'utf8')));
        } catch (e) { console.log('[ByeDPI] ошибка чтения настроек:', e.message); }
        return normalizeSettings({});
    }
    function save() {
        try { fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2)); return true; }
        catch (e) { console.log('[ByeDPI] ошибка сохранения настроек:', e.message); return false; }
    }

    function binaryPath() {
        return app.isPackaged
            ? path.join(process.resourcesPath, 'byedpi', 'ciadpi.exe')
            : path.join(__dirname, 'byedpi', 'ciadpi.exe');
    }
    const binaryFound = () => { try { return fs.existsSync(binaryPath()); } catch (e) { return false; } };

    function status() {
        return {
            enabled: settings.enabled,
            running: !!child && !stopping,
            port: child ? activePort : 0,
            error: state.error,
            exitCode: state.exitCode,
            binaryFound: binaryFound(),
            log: logLines.slice(-8)
        };
    }

    async function applyProxy() {
        const pac = pacDataUrl(buildPac(settings.domains, activePort));
        for (const p of PARTITIONS) {
            try { await session.fromPartition(p).setProxy({ mode: 'pac_script', pacScript: pac }); }
            catch (e) { console.log('[ByeDPI] setProxy', p, e.message); }
        }
        await flushConnections();
    }
    async function clearProxy() {
        for (const p of PARTITIONS) {
            try { await session.fromPartition(p).setProxy({ mode: 'system' }); } catch (e) { /* сессия уже закрыта */ }
        }
        await flushConnections();
    }
    async function flushConnections() {
        for (const p of PARTITIONS) {
            try { await session.fromPartition(p).closeAllConnections(); } catch (e) { /* не критично */ }
        }
    }

    async function doStop() {
        if (!child) { await clearProxy(); return; }
        stopping = true;
        await clearProxy();
        const c = child;
        try { c.kill(); } catch (e) { /* уже завершился */ }
        child = null;
        stopping = false;
        activePort = 0;
    }

    async function doStart() {
        await doStop();
        state = { error: null, exitCode: null };
        logLines = [];
        if (!settings.enabled) return;
        if (!binaryFound()) { state.error = 'no_binary'; return; }

        // Свободный порт: начиная с выбранного (на случай «зависшего» ciadpi от прошлого запуска).
        let port = 0;
        for (let p = settings.port; p < settings.port + 20; p++) {
            if (await isPortFree(p)) { port = p; break; }
        }
        if (!port) { state.error = 'port'; return; }

        const args = ['-i', '127.0.0.1', '-p', String(port)].concat(effectiveArgs(settings));
        console.log('[ByeDPI] start: ciadpi', args.join(' '));
        let proc;
        try {
            proc = spawn(binaryPath(), args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, detached: false });
        } catch (e) { state.error = 'spawn'; return; }
        child = proc;
        activePort = port;

        const onData = (buf) => {
            String(buf).split(/\r?\n/).filter(Boolean).forEach((l) => {
                logLines.push(l.slice(0, 300));
                if (logLines.length > MAX_LOG_LINES) logLines.shift();
            });
        };
        proc.stdout.on('data', onData);
        proc.stderr.on('data', onData);
        proc.on('error', (e) => {
            if (child === proc) { state.error = 'spawn'; logLines.push(e.message); child = null; activePort = 0; clearProxy(); }
        });
        proc.on('exit', (code) => {
            if (child !== proc || stopping) return;        // штатная остановка
            console.log('[ByeDPI] процесс завершился, код', code);
            state.error = 'exited';
            state.exitCode = code;
            child = null;
            activePort = 0;
            clearProxy();                                   // без прокси — сайты работают напрямую
        });

        const ok = await waitListening(port, 4000, () => child === proc);
        if (!ok) {
            if (child === proc) { state.error = state.error || 'timeout'; await doStop(); }
            return;
        }
        await applyProxy();
    }

    const queue = (fn) => { chain = chain.then(fn, fn); return chain; };

    // ---------- IPC ----------
    ipcMain.handle('byedpi-get', () => ({
        settings,
        status: status(),
        presets: PRESETS,
        groups: DOMAIN_GROUPS,
        tuneDefaults: { strategies: TUNE_POOL.join('\n'), domains: TUNE_DOMAINS.join('\n') }
    }));

    ipcMain.handle('byedpi-set', async (event, patch) => {
        const prev = settings;
        settings = normalizeSettings(patch, prev);
        const saved = save();
        const procChanged = prev.preset !== settings.preset || prev.customArgs !== settings.customArgs ||
            prev.port !== settings.port || prev.enabled !== settings.enabled;
        await queue(async () => {
            if (!settings.enabled) { await doStop(); state.error = null; return; }
            if (procChanged || !child) { await doStart(); return; }
            await applyProxy();                              // изменились только домены
        });
        return { success: saved, settings, status: status() };
    });

    ipcMain.handle('byedpi-restart', async () => {
        await queue(doStart);
        return { status: status() };
    });

    // Проверка: HEAD-запрос к домену через сессию с ByeDPI и, для сравнения, напрямую.
    ipcMain.handle('byedpi-test', async (event, host) => {
        const target = normalizeDomain(host) || settings.domains[0];
        if (!target) return { error: 'no_domains' };
        const probe = async (ses) => {
            const t0 = Date.now();
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 8000);
            try {
                const r = await ses.fetch('https://' + target + '/', { method: 'HEAD', redirect: 'manual', signal: ctrl.signal });
                return { ok: true, status: r.status, ms: Date.now() - t0 };
            } catch (e) {
                return { ok: false, error: String((e && e.message) || e).slice(0, 120) };
            } finally { clearTimeout(timer); }
        };
        const direct = session.fromPartition('mh-byedpi-direct-test');
        try { await direct.setProxy({ mode: 'direct' }); } catch (e) { /* ignore */ }
        const [via, plain] = await Promise.all([
            status().running ? probe(session.fromPartition('persist:music')) : Promise.resolve({ ok: false, error: 'not_running' }),
            probe(direct)
        ]);
        return { host: target, via, direct: plain };
    });

    // ---------- подбор стратегии ----------
    let tuneCtx = null;

    ipcMain.handle('byedpi-tune-start', (event, opts) => {
        if (tuneCtx) return { error: 'busy' };
        if (!binaryFound()) return { error: 'no_binary' };
        opts = opts || {};
        const strategies = Array.from(new Set(String(opts.strategies || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean))).slice(0, 200);
        const domains = normalizeDomains(String(opts.domains || '').split(/[\s,;]+/)).slice(0, 100);
        if (!strategies.length || !domains.length) return { error: 'empty' };
        const attempts = Math.min(3, Math.max(1, parseInt(opts.attempts, 10) || 1));
        const timeoutMs = Math.min(20, Math.max(2, parseInt(opts.timeoutSec, 10) || 6)) * 1000;

        const ctx = { cancelled: false, sockets: new Set(), child: null };
        tuneCtx = ctx;
        const sender = event.sender;
        const emit = (e) => { try { if (!sender.isDestroyed()) sender.send('byedpi-tune-event', e); } catch (err) { /* окно закрыто */ } };
        tuneCore({ binary: binaryPath(), strategies, domains, attempts, timeoutMs, emit, ctx, basePort: 10900 })
            .catch((e) => emit({ type: 'fatal', error: String((e && e.message) || e) }))
            .finally(() => { if (tuneCtx === ctx) tuneCtx = null; });
        return { started: true, strategies: strategies.length, domains: domains.length };
    });

    ipcMain.handle('byedpi-tune-stop', () => { cancelTuneCtx(tuneCtx); return { stopped: true }; });
    ipcMain.handle('byedpi-tune-state', () => ({ running: !!tuneCtx }));

    return {
        autoStart() { if (settings.enabled) queue(doStart); },
        shutdown() { cancelTuneCtx(tuneCtx); stopping = true; if (child) { try { child.kill(); } catch (e) { /* ignore */ } child = null; } }
    };
}

module.exports = {
    create,
    // для тестов
    _internals: { tuneCore, probeDomain, cancelTuneCtx, TUNE_POOL, TUNE_DOMAINS, normalizeDomain, normalizeDomains, sanitizeUserArgs, buildPac, pacDataUrl, normalizeSettings, effectiveArgs, PRESETS, DOMAIN_GROUPS }
};
