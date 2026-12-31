// main.js

// ============================================================
// ОГЛАВЛЕНИЕ (номера строк — в этом файле)
// ============================================================
//    1. ИМПОРТЫ И ЗАВИСИМОСТИ  [стр. 62]
//    2. КОНСТАНТЫ, ВЕРСИЯ И ГЛОБАЛЬНОЕ СОСТОЯНИЕ  [стр. 84]
//    3. ЛОКАЛЬНЫЙ API-КЛЮЧ, IP И ОСТАНОВКА МОБИЛЬНОГО СЕРВЕРА  [стр. 132]
//    4. ХЕЛПЕРЫ: ОБЛОЖКА И ТРЕК ИЗ ФАЙЛОВ  [стр. 245]
//    5. AUTH-ПРОЦЕСС И AI-ЗАПРОСЫ (GIGACHAT)  [стр. 273]
//    6. КОНФИГ ПРИЛОЖЕНИЯ  [стр. 512]
//    7. DISCORD RPC  [стр. 579]
//    8. ГИБКИЕ ГОРЯЧИЕ КЛАВИШИ (MAIN.JS) - ИСПРАВЛЕННАЯ ВЕРСИЯ  [стр. 781]
//    9. ОСНОВНЫЕ ФУНКЦИИ  [стр. 789]
//   10. ЗАГРУЗКА ИЗ ФАЙЛА  [стр. 983]
//   11. ИНИЦИАЛИЗАЦИЯ  [стр. 1028]
//   12. ОБРАБОТЧИКИ IPC  [стр. 1054]
//   13. МЕДИА-КОМАНДЫ  [стр. 1080]
//   14. ЗАПУСК ПРИ СТАРТЕ  [стр. 1112]
//   15. МОБИЛЬНЫЙ СЕРВЕР (WebSocket + HTTP)  [стр. 1139]
//   16. ЗАПУСК МОБИЛЬНОГО СЕРВЕРА  [стр. 1199]
//   17. ОТПРАВКА СТАТУСА ВСЕМ КЛИЕНТАМ (WebSocket)  [стр. 1362]
//   18. ОТПРАВКА ТОЛЬКО ПРОГРЕССА (отдельное сообщение)  [стр. 1420]
//   19. ОБРАБОТКА КОМАНД С МОБИЛЬНОГО  [стр. 1440]
//   20. ОБНОВЛЕНИЕ СТАТУСА ИЗ RENDERER (через IPC)  [стр. 1463]
//   21. ОБНОВЛЕНИЕ СТАТУСА ИЗ RENDERER (через другой канал)  [стр. 1537]
//   22. КОМАНДЫ С МОБИЛЬНОГО (через WebSocket)  [стр. 1616]
//   23. ЗАПУСК СЕРВЕРА ПРИ СТАРТЕ  [стр. 1638]
//   24. СИСТЕМА ПЛАГИНОВ (main.js) — ИСПРАВЛЕННАЯ  [стр. 1737]
//   25. МАГАЗИН ПЛАГИНОВ (main.js)  [стр. 2106]
//   26. ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ (ПРОСТОЙ МОСТ)  [стр. 2298]
//   27. TRAY CONTROLS  [стр. 2655]
//   28. ВНЕШНИЕ ССЫЛКИ  [стр. 2780]
//   29. УПРАВЛЕНИЕ МЕДИА-КНОПКАМИ ЧЕРЕЗ VOLUMECONTROLLER  [стр. 2806]
//   30. ОБРАБОТЧИКИ МЕДИА-КНОПОК  [стр. 2826]
//   31. AI-КОМАНДЫ (РАЗБОР И ВЫПОЛНЕНИЕ)  [стр. 2856]
//   32. VOLUME CONTROLLER (ВНЕШНИЙ ПРОЦЕСС ГРОМКОСТИ)  [стр. 2926]
//   33. ОКНО: createWindow (ПЕРВОЕ ОБЪЯВЛЕНИЕ)  [стр. 2997]
//   34. ТРЕЙ: ОБЛОЖКА  [стр. 3016]
//   35. MEDIA WATCHER (media_watcher.exe -> stdout, JSON по строкам)  [стр. 3108]
//   36. OBS-ОВЕРЛЕЙ (тот же порт 3456, SSE)  [стр. 3169]
//   37. МЕДИА-ФАЙЛЫ, ПРОТОКОЛ, ГРОМКОСТЬ WEBVIEW И IPC МЕДИА  [стр. 3379]
//   38. ЛОКАЛЬНЫЕ СЕРВЕРЫ: ОБЛОЖКА, HTTP API, SSE  [стр. 3518]
//   39. /api/status  [стр. 3587]
//   40. /api/control  [стр. 3614]
//   41. /api/devices  [стр. 3662]
//   42. /api/events (SSE)  [стр. 3680]
//   43. ОКНО ОБЛОЖКИ  [стр. 3727]
//   44. IPC HANDLERS  [стр. 3761]
//   45. РАСШИРЕНИЯ  [стр. 3831]
//   46. СОЗДАНИЕ ОКНА  [стр. 3866]
//   47. ПОЛУЧЕНИЕ УСТРОЙСТВ ДЛЯ C#  [стр. 3983]
//   48. СОХРАНЕНИЕ НАСТРОЕК АУДИО  [стр. 4018]
//   49. ПОЛУЧЕНИЕ НАСТРОЕК АУДИО  [стр. 4038]
//   50. ПОЗИЦИИ СКРОЛЛА WEBVIEW  [стр. 4086]
//   51. ЗАПУСК  [стр. 4102]
//   52. СТРАНИЦА ЗАПУСКА (IPC)  [стр. 4126]
//   53. ФИНАЛЬНЫЙ ЗАПУСК ПРИЛОЖЕНИЯ  [стр. 4147]
// ============================================================


// ============================================================
// ИМПОРТЫ И ЗАВИСИМОСТИ
// ============================================================

const { app, BrowserWindow, session, ipcMain, Tray, Menu, globalShortcut, shell, nativeImage, screen } = require('electron');

// ============================================================
// ФЛАГИ CHROMIUM И USER-AGENT — только здесь, ДО app.ready,
// иначе Chromium их игнорирует.
// ============================================================
// Единый UA для всех сессий и webview: без "Electron/..." и "musichub/...",
// версия Chrome совпадает с реальной (иначе YouTube видит рассинхрон с Client Hints).
const MH_USER_AGENT = `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${process.versions.chrome} Safari/537.36`;
app.userAgentFallback = MH_USER_AGENT;

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

// ---- Сетевые настройки: по умолчанию как в обычном Chrome ----
// Если у провайдера рвутся соединения к Google (ERR_CONNECTION_RESET /
// ERR_CONNECTION_TIMED_OUT на googlevideo.com), пробуйте менять эти флаги
// по одному и перезапускать приложение ПОЛНОСТЬЮ.
const MH_NET = {
    disableQuic: false,      // true = только TCP (HTTP/2). Попробуйте true, если false не помогает
    disableKyber: false,     // true = меньший TLS ClientHello (помогает при кривом DPI)
    systemDnsOnly: false,    // true = отключить встроенный резолвер Chromium (ломает DoH/ECH)
    dohMode: 'automatic',    // 'off' | 'automatic' | 'secure'
    dohServers: ['https://cloudflare-dns.com/dns-query', 'https://dns.google/dns-query']
};

// (настройка DNS вынесена ниже, после require('path')/require('fs') —
// иначе path.join на строке dnsSettingsPath падал с TDZ-ошибкой)
if (MH_NET.disableQuic) app.commandLine.appendSwitch('disable-quic');
if (MH_NET.systemDnsOnly) app.commandLine.appendSwitch('disable-async-dns');
// один вызов: повторный appendSwitch('disable-features') затирает предыдущий
app.commandLine.appendSwitch('disable-features',
    ['AutoplayIgnoreWebAudio'].concat(MH_NET.disableKyber ? ['PostQuantumKyber', 'TLS13Kyber'] : []).join(','));

const path = require('path');
const fs = require('fs');
const i18n = require('./i18n-main');
i18n.init();                       // язык выбирается из locales/*.cfg
const _t = i18n.t, _tn = i18n.tn;
const { exec, spawn } = require('child_process');
const crypto = require('crypto');
const http = require('http');
const { URL } = require('url');
const url = require('url');
const AdmZip = require('adm-zip');
const https = require('https');
const { promises: fsPromises } = require('fs');
const { pipeline } = require('stream/promises');
const { setVolume, getVolume } = require('easy-volume');
const nircmdPath = path.join(__dirname, 'nircmd.exe');
const DiscordRPC = require('discord-rpc');
const net = require('net');
const McpCatalog = require('./mcp-catalog');
const { createMcpHandler } = require('./mcp-core');

// ============================================================
// НАСТРОЙКА DNS (Настройки -> Сервисы)
// Выбор пользователя хранится в dns_settings.json рядом с config.json.
// Пресеты: auto | cloudflare | google | quad9 | custom.
// Смена применяется при следующем старте приложения (host resolver
// настраивается один раз в app.ready) — renderer показывает тост.
// ============================================================
const DNS_PRESETS = {
    auto: ['https://cloudflare-dns.com/dns-query', 'https://dns.google/dns-query'],
    cloudflare: ['https://cloudflare-dns.com/dns-query', 'https://one.one.one.one/dns-query'],
    google: ['https://dns.google/dns-query'],
    quad9: ['https://dns.quad9.net/dns-query']
};
const dnsSettingsPath = path.join(app.getPath('userData'), 'dns_settings.json');

function loadDnsSettings() {
    try {
        if (fs.existsSync(dnsSettingsPath)) {
            const data = JSON.parse(fs.readFileSync(dnsSettingsPath, 'utf8'));
            return {
                preset: data.preset || 'auto',
                customServer: data.customServer || ''
            };
        }
    } catch (e) {
        console.log('Ошибка загрузки dns_settings.json:', e);
    }
    return { preset: 'auto', customServer: '' };
}

function saveDnsSettings(settings) {
    try {
        fs.writeFileSync(dnsSettingsPath, JSON.stringify(settings, null, 2));
        return true;
    } catch (e) {
        console.log('Ошибка сохранения dns_settings.json:', e);
        return false;
    }
}

// Нормализация пользовательского ввода: IP, hostname или полный DoH URL.
// 1.1.1.1                      -> https://1.1.1.1/dns-query
// dns.google                   -> https://dns.google/dns-query
// https://dns.google/dns-query -> как есть
function normalizeDohServer(input) {
    const v = String(input || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v.replace(/\/+$/, '');
    const clean = v.replace(/\/+$/, '');
    // голый IP или один hostname без пути
    if (!clean.includes('/')) return `https://${clean}/dns-query`;
    return `https://${clean}`;
}

function resolveDohServers(settings) {
    if (settings.preset === 'custom') {
        const c = normalizeDohServer(settings.customServer);
        return c ? [c] : DNS_PRESETS.auto.slice();
    }
    return (DNS_PRESETS[settings.preset] || DNS_PRESETS.auto).slice();
}

ipcMain.handle('get-dns-settings', () => loadDnsSettings());
ipcMain.handle('set-dns-settings', (event, settings) => {
    const preset = ['auto', 'cloudflare', 'google', 'quad9', 'custom'].includes(settings && settings.preset)
        ? settings.preset : 'auto';
    const customServer = String((settings && settings.customServer) || '').trim().slice(0, 300);
    const saved = saveDnsSettings({ preset, customServer });
    return { success: saved, preset, customServer, servers: resolveDohServers({ preset, customServer }) };
});

// ============================================================
// BYEDPI (Настройки -> Сервисы) — обход DPI только для выбранных сайтов внутри MusicHub.
// ciadpi.exe (MIT) работает как локальный SOCKS5 на 127.0.0.1, а PAC-скрипт на сессиях
// webview отправляет через него только домены из списка. См. byedpi.js.
// ============================================================
const byedpi = require('./byedpi').create({ app, ipcMain, session });

// ============================================================
// КОНСТАНТЫ, ВЕРСИЯ И ГЛОБАЛЬНОЕ СОСТОЯНИЕ
// ============================================================

const PIPE_NAME = '\\\\.\\pipe\\musichub-auth';
let authProcess = null;
let authRestartCount = 0;
const MAX_RESTARTS = 5;

// Единый источник версии: package.json (меняется только там)
const APP_VERSION = require('./package.json').version;

// Константы
const CHROME_STORE_API = 'https://clients2.google.com/service/update2/crx';
const EXTENSIONS_DB = path.join(app.getPath('userData'), 'extensions_db.json');
const sessionKey = crypto.randomBytes(32).toString('hex');
const EXTENSIONS_PATH = path.join(app.getPath('userData'), 'extensions');

function loadOrCreateApiKey() {
    const keyPath = path.join(app.getPath('userData'), 'api_key.txt');
    try {
        if (fs.existsSync(keyPath)) {
            const key = fs.readFileSync(keyPath, 'utf8').trim();
            if (key && key.length >= 16) return key;
        }
    } catch (e) {}
    const newKey = crypto.randomBytes(24).toString('hex');
    try { fs.writeFileSync(keyPath, newKey); } catch (e) {}
    return newKey;
}

const API_TOKEN = loadOrCreateApiKey();
console.log('🔑 Local API token (persisted):', API_TOKEN);

// ============================================================
// MCP-СЕРВЕР ДЛЯ ВНЕШНИХ НЕЙРОНОК (POST http://127.0.0.1:3456/mcp)
// Токен, права и журнал хранятся в userData. Токен шифруется через
// safeStorage (DPAPI на Windows); если шифрование недоступно —
// помечается префиксом plain: и пишется как есть (локальный файл).
// Сброса настроек в MCP нет в принципе.
// ============================================================
const MCP_STORE_PATH = path.join(app.getPath('userData'), 'mcp_settings.json');
const { safeStorage } = require('electron');

function mcpEncryptToken(plain) {
    try {
        if (safeStorage && safeStorage.isEncryptionAvailable()) {
            return 'enc:' + safeStorage.encryptString(plain).toString('base64');
        }
    } catch (e) { console.log('MCP safeStorage encrypt failed:', e.message); }
    return 'plain:' + plain;
}
function mcpDecryptToken(stored) {
    if (!stored || typeof stored !== 'string') return '';
    try {
        if (stored.startsWith('enc:')) {
            return safeStorage.decryptString(Buffer.from(stored.slice(4), 'base64'));
        }
        if (stored.startsWith('plain:')) return stored.slice(6);
    } catch (e) { console.log('MCP token decrypt failed:', e.message); }
    return '';
}
function mcpNewToken() { return 'mh_' + crypto.randomBytes(24).toString('hex'); }

let mcpState = null; // { enabled, confirmExternal, tokenEnc, permissions: [], log: [] }

function loadMcpState() {
    try {
        if (fs.existsSync(MCP_STORE_PATH)) {
            const data = JSON.parse(fs.readFileSync(MCP_STORE_PATH, 'utf8'));
            if (data && typeof data === 'object') {
                return {
                    enabled: !!data.enabled,
                    confirmExternal: data.confirmExternal !== false,
                    tokenEnc: data.tokenEnc || '',
                    permissions: Array.isArray(data.permissions) ? data.permissions.filter(p =>
                        McpCatalog.allPermissions().includes(p)) : [],
                    log: Array.isArray(data.log) ? data.log.slice(0, 200) : []
                };
            }
        }
    } catch (e) { console.log('Ошибка загрузки mcp_settings.json:', e); }
    return { enabled: false, confirmExternal: true, tokenEnc: mcpEncryptToken(mcpNewToken()), permissions: [], log: [] };
}
function saveMcpState() {
    try { fs.writeFileSync(MCP_STORE_PATH, JSON.stringify(mcpState, null, 2)); }
    catch (e) { console.log('Ошибка сохранения mcp_settings.json:', e); }
}
mcpState = loadMcpState();
if (!mcpState.tokenEnc) { mcpState.tokenEnc = mcpEncryptToken(mcpNewToken()); saveMcpState(); }

function mcpToken() { return mcpDecryptToken(mcpState.tokenEnc); }
function mcpIsAllowed(perm) { return mcpState.enabled && mcpState.permissions.includes(perm); }
function mcpLog(entry) {
    mcpState.log.unshift({ ...entry, at: entry.at || new Date().toISOString() });
    mcpState.log = mcpState.log.slice(0, 200);
    saveMcpState();
    sendToRenderer('mcp-log-updated', mcpState.log);
}

// Глобальные переменные
let win;
let tray = null;
let isQuitting = false;
i18n.register({ relaunch: () => { isQuitting = true; app.relaunch(); app.quit(); } });
let activeTab = 'yandex';
let theme = 'dark';
let startMinimizedFlag = false;
let ext;
let httpServer = null;
let currentArtworkBase64 = null;
let currentTrackInfo = { title: '', artist: '' };
let currentAccentColor = '#1DB954';



// ============================================================
// ЛОКАЛЬНЫЙ API-КЛЮЧ, IP И ОСТАНОВКА МОБИЛЬНОГО СЕРВЕРА
// ============================================================

const express = require('express');
const WebSocket = require('ws');
const os = require('os');


let mainWindow = null;
let mobileServer = null;
let mobileWs = null;
let currentMobileStatus = {
    title: _t('main.ne_igraet'),
    artist: '—',
    album: '—',
    artwork: '',
    isPlaying: false,
    volume: 0.5,
    progress: 0,
    duration: 0,
    service: '',
    accentColor: '#1DB954'
};


// Функция отправки статуса всем подключённым клиентам
ipcMain.handle('get-local-api-key', () => API_TOKEN);

// ========== MCP: IPC ДЛЯ UI НАСТРОЕК ==========
ipcMain.handle('mcp-get-settings', () => ({
    enabled: mcpState.enabled,
    confirmExternal: mcpState.confirmExternal,
    hasToken: !!mcpToken(),
    permissions: [...mcpState.permissions],
    log: mcpState.log.slice(0, 50)
}));
ipcMain.handle('mcp-get-token', () => mcpToken());
ipcMain.handle('mcp-regenerate-token', () => {
    mcpState.tokenEnc = mcpEncryptToken(mcpNewToken());
    saveMcpState();
    return { success: true, token: mcpToken() };
});
ipcMain.handle('mcp-set-settings', (event, patch) => {
    if (!patch || typeof patch !== 'object') return { success: false, error: 'bad patch' };
    if (patch.enabled !== undefined) mcpState.enabled = !!patch.enabled;
    if (patch.confirmExternal !== undefined) mcpState.confirmExternal = !!patch.confirmExternal;
    if (Array.isArray(patch.permissions)) {
        const allowed = new Set(McpCatalog.allPermissions());
        mcpState.permissions = patch.permissions.filter(p => allowed.has(p));
    }
    saveMcpState();
    return { success: true, enabled: mcpState.enabled, confirmExternal: mcpState.confirmExternal, permissions: [...mcpState.permissions] };
});
ipcMain.handle('mcp-clear-log', () => { mcpState.log = []; saveMcpState(); return { success: true }; });
ipcMain.handle('mcp-get-bridge-path', () => app.isPackaged
    ? path.join(process.resourcesPath, 'mcp-bridge.js')
    : path.join(__dirname, 'mcp-bridge.js'));

// Если хочешь, чтобы ключ можно было менять (для этого нужны функции loadOrCreateApiKey и saveCustomApiKey)
ipcMain.handle('set-local-api-key', (event, customKey) => {
    try {
        // Если у тебя есть функция saveCustomApiKey, вызывай её
        // return { success: true, key: saveCustomApiKey(customKey) };
        // Пока просто заглушка:
        return { success: false, error: _t('main.smena_klyucha_ne_realizovana') };
    } catch (e) {
        return { success: false, error: e.message };
    }
});

ipcMain.handle('get-local-ip', () => {
    const interfaces = os.networkInterfaces();
    
    // Приоритет: 192.168.x.x > 10.x.x.x > 172.16.x.x
    const priorities = [
        (ip) => ip.startsWith('192.168.'),  // Домашние сети
        (ip) => ip.startsWith('10.'),        // Корпоративные сети
        (ip) => ip.startsWith('172.16.') || ip.startsWith('172.17.') || 
                ip.startsWith('172.18.') || ip.startsWith('172.19.') ||
                ip.startsWith('172.20.') || ip.startsWith('172.21.') ||
                ip.startsWith('172.22.') || ip.startsWith('172.23.') ||
                ip.startsWith('172.24.') || ip.startsWith('172.25.') ||
                ip.startsWith('172.26.') || ip.startsWith('172.27.') ||
                ip.startsWith('172.28.') || ip.startsWith('172.29.') ||
                ip.startsWith('172.30.') || ip.startsWith('172.31.')   // Диапазон 172.16.0.0 - 172.31.255.255
    ];
    
    let foundIP = null;
    
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // Пропускаем IPv6 и внутренние
            if (iface.family !== 'IPv4' || iface.internal) continue;
            
            const ip = iface.address;
            
            // Проверяем приоритеты
            for (let i = 0; i < priorities.length; i++) {
                if (priorities[i](ip)) {
                    // Если нашли IP с более высоким приоритетом - сразу возвращаем
                    if (i === 0) {
                        return ip; // 192.168.x.x — сразу возвращаем
                    }
                    // Запоминаем, но продолжаем искать 192.168
                    if (!foundIP) {
                        foundIP = ip;
                    }
                }
            }
        }
    }
    
    // Если нашли 10.x.x.x или 172.16.x.x — возвращаем
    if (foundIP) return foundIP;
    
    // Если ничего не нашли — возвращаем localhost
    return 'localhost';
});


// Остановка сервера
function stopMobileServer() {
    if (mobileWs) {
        mobileWs.clients.forEach(client => client.close());
        mobileWs.close();
        mobileWs = null;
    }
    if (mobileServer) {
        mobileServer.close();
        mobileServer = null;
    }
}

// Обработчики из renderer для обновления статуса


// Запускаем сервер при старте
setTimeout(() => {
    startMobileServer();
}, 2000);


// ============================================================
// ХЕЛПЕРЫ: ОБЛОЖКА И ТРЕК ИЗ ФАЙЛОВ
// ============================================================

function getArtworkFromFile() {
    return mediaState.coverBase64
        ? `data:${mediaState.coverMime};base64,${mediaState.coverBase64}`
        : '';
}

function getTrackInfoFromFile() {
    if (!mediaState.title) return null;
    return {
        title: mediaState.title || _t('main.ne_igraet'),
        artist: mediaState.artist || '—',
        album: mediaState.album || '—'
    };
}










// ============================================================
// AUTH-ПРОЦЕСС И AI-ЗАПРОСЫ (GIGACHAT)
// ============================================================

function startAuthProcess() {
    const isDev = !app.isPackaged;
    const exePath = isDev
        ? path.join(__dirname, 'auth', 'bundle-win-x64.exe')
        : path.join(process.resourcesPath, 'auth', 'bundle-win-x64.exe');
    console.log('[AUTH] Starting auth process...');
    
    authProcess = spawn(exePath, [], {
        stdio: ['ignore', 'pipe', 'pipe'],
        detached: false,
        windowsHide: true
    });

    authProcess.stdout.on('data', (data) => {
        console.log('[AUTH]', data.toString().trim());
    });

    authProcess.stderr.on('data', (data) => {
        console.error('[AUTH ERROR]', data.toString().trim());
    });

    authProcess.on('exit', (code, signal) => {
        console.log(`[AUTH] Process exited. Code: ${code}, Signal: ${signal}`);
        authProcess = null;
        
        // Перезапускаем, если не штатное завершение
        if (code !== 0 && authRestartCount < MAX_RESTARTS) {
            authRestartCount++;
            console.log(`[AUTH] Restarting... (${authRestartCount}/${MAX_RESTARTS})`);
            setTimeout(startAuthProcess, 2000); // через 2 секунды
        } else if (authRestartCount >= MAX_RESTARTS) {
            console.error('[AUTH] Max restarts reached. Giving up.');
        }
    });

    authProcess.on('error', (err) => {
        console.error('[AUTH] Failed to start:', err.message);
    });
}

// Запрос к exe через Named Pipe
function requestAuthKey() {
    return new Promise((resolve, reject) => {
        const client = net.connect(PIPE_NAME, () => {
            client.write(JSON.stringify({ type: 'get-key' }) + '\n');
        });

        let buffer = '';
        client.on('data', (data) => {
            buffer += data.toString();
        });

        client.on('end', () => {
            try {
                const response = JSON.parse(buffer.trim());
                resolve(response);
            } catch (e) {
                reject(new Error('Invalid JSON: ' + buffer));
            }
        });

        client.on('error', (err) => reject(err));

        setTimeout(() => {
            client.destroy();
            reject(new Error('Auth request timeout'));
        }, 5000);
    });
}

// Универсальный запрос к exe через Named Pipe
function requestAI(payload) {
    return new Promise((resolve, reject) => {
        const client = net.connect(PIPE_NAME, () => {
            client.write(JSON.stringify(payload) + '\n');
        });

        let buffer = '';
        client.on('data', (data) => {
            buffer += data.toString();
        });

        client.on('end', () => {
            try {
                const response = JSON.parse(buffer.trim());
                resolve(response);
            } catch (e) {
                reject(new Error('Invalid JSON: ' + buffer));
            }
        });

        client.on('error', (err) => reject(err));

        setTimeout(() => {
            client.destroy();
            reject(new Error('AI request timeout'));
        }, 30000);
    });
}


// IPC-обработчик для renderer
ipcMain.handle('get-giga-auth-key', async () => {
    try {
        const response = await requestAuthKey();
        if (!response.ok) throw new Error(response.error || 'Auth failed');
        return response.authKey;
    } catch (err) {
        console.error('[IPC] get-giga-auth-key error:', err.message);
        throw err;
    }
});


// Запрос к AI (чат)
ipcMain.handle('ask-ai', async (event, question, history, context) => {
    try {
        const response = await requestAI({
            type: 'ai-request',
            question,
            history: Array.isArray(history) ? history : [],  // ← массив
            context: context || {},
            lang: i18n.getLocale()
        });
        return response;
    } catch (err) {
        console.error('[IPC] ask-ai error:', err.message);
        return { ok: false, error: err.message };
    }
});

// AI-комментарий (статистика)
ipcMain.handle('ask-ai-commentary', async (event, prompt) => {
    try {
        const response = await requestAI({
            type: 'ai-commentary',
            prompt,
            lang: i18n.getLocale()
        });
        return response;
    } catch (err) {
        console.error('[IPC] ask-ai-commentary error:', err.message);
        return { ok: false, error: err.message };
    }
});

// Статус лимитов
ipcMain.handle('ai-limit-status', async () => {
    try {
        const response = await requestAI({ type: 'limit-status' });
        return response;
    } catch (err) {
        console.error('[IPC] ai-limit-status error:', err.message);
        return { ok: false, error: err.message };
    }
});











// Запуск при старте приложения
app.on('ready', () => {
    startAuthProcess();
});

app.on('will-quit', () => {
    if (authProcess && authProcess.pid) {
        console.log('[AUTH] Killing auth process PID:', authProcess.pid);
        try {
            // На Windows используем taskkill для надёжности
            exec(`taskkill /F /PID ${authProcess.pid}`, (err) => {
                if (err) console.error('[AUTH] Kill error:', err.message);
                else console.log('[AUTH] Process killed');
            });
        } catch (e) {
            console.error('[AUTH] Kill exception:', e);
        }
        authProcess = null;
    }
    destroyTrayControls();
});

















































// ============================================================
// КОНФИГ ПРИЛОЖЕНИЯ
// ============================================================

// Конфиг
const configPath = path.join(app.getPath('userData'), 'config.json');

const loadConfig = () => {
    try { 
        const config = JSON.parse(fs.readFileSync(configPath));
        return {
            width: config.width || 1300,
            height: config.height || 850,
            x: config.x,
            y: config.y,
            activeTab: config.activeTab || 'yandex',
            theme: config.theme || 'dark',
            startMinimized: config.startMinimized || false,
            startupPage: config.startupPage || 'last'  // ✅ Добавлено
        };
    } 
    catch (e) { 
        return { 
            width: 1300, 
            height: 850, 
            activeTab: 'yandex', 
            theme: 'dark', 
            startMinimized: false,
            startupPage: 'last'  // ✅ Добавлено
        }; 
    }
};

const saveConfig = () => {
    try {
        if (win && !win.isDestroyed()) {
            const bounds = win.getBounds();
            const config = {
                width: bounds.width,
                height: bounds.height,
                x: bounds.x,
                y: bounds.y,
                activeTab: activeTab,
                theme: theme,
                startMinimized: startMinimizedFlag,
                startupPage: startupPage || 'last'  // ✅ Убедитесь, что это поле есть
            };
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            console.log('💾 Config saved:', config);
        } else {
            // Если окна нет, сохраняем без bounds
            const config = {
                width: 1300,
                height: 850,
                activeTab: activeTab,
                theme: theme,
                startMinimized: startMinimizedFlag,
                startupPage: startupPage || 'last'
            };
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            console.log('💾 Config saved (no window):', config);
        }
    } catch (e) {
        console.log('❌ Ошибка сохранения конфига:', e.message);
    }
};

// ========== DISCORD RPC ==========

const clientId = '1518602342331842570';
let rpc = null;
let rpcEnabled = false;
let rpcUpdateInterval = null;
const discordSettingsPath = path.join(app.getPath('userData'), 'discord_settings.json');

// Загрузка настроек Discord из файла
function loadDiscordSettings() {
    try {
        if (fs.existsSync(discordSettingsPath)) {
            const data = fs.readFileSync(discordSettingsPath, 'utf8');
            return JSON.parse(data);
        }
    } catch (e) {
        console.log('Ошибка загрузки настроек Discord:', e);
    }
    return {};
}

// Сохранение настроек Discord в файл
function saveDiscordSettings(settings) {
    try {
        const current = loadDiscordSettings();
        const updated = { ...current, ...settings };
        fs.writeFileSync(discordSettingsPath, JSON.stringify(updated, null, 2));
    } catch (e) {
        console.log('Ошибка сохранения настроек Discord:', e);
    }
}

// Функция для обновления статуса
function updateDiscordPresence(trackInfo) {
    console.log('🎵 updateDiscordPresence ВЫЗВАН');
    console.log('📌 rpc:', !!rpc);
    console.log('📌 rpcEnabled:', rpcEnabled);
    console.log('📌 trackInfo:', trackInfo);

    if (!rpc) {
        console.log('❌ RPC не инициализирован');
        return;
    }

    if (!rpcEnabled) {
        console.log('❌ RPC выключен');
        return;
    }

    const title = trackInfo?.title || _t('main.ne_igraet');
    const artist = trackInfo?.artist || '';

    const presence = {
        details: title,
        state: artist || _t('main.ozhidanie'),
        // startTimestamp сюда больше НЕ кладём — он считается ниже из реальной позиции
        largeImageKey: 'musichub_icon',
        largeImageText: `MusicHub v${APP_VERSION}`,
        buttons: [
            {
                label: '🎵 MusicHub',
                url: 'https://github.com/Mamba1230/MusicHub'
            }
        ]
    };

    // Реальный прогресс из системной медиа-сессии (вместо Date.now(), который сбрасывался каждые 15 с).
    // На паузе таймстемпов нет - Discord не показывает бегущее время.
    const tl = mediaState.timeline;
    let startMs = 0;
    if (mediaState.is_playing && tl && mediaState.title) {
        startMs = Date.now() - (getMediaPositionMs() - tl.start_ms);
        presence.startTimestamp = Math.round(startMs);
        if (tl.end_ms > tl.start_ms) presence.endTimestamp = Math.round(startMs + (tl.end_ms - tl.start_ms));
    }
    lastDiscordStartMs = startMs;
    lastDiscordPlaying = mediaState.is_playing;

    console.log('📤 Отправляем в Discord:', JSON.stringify(presence, null, 2));

    rpc.setActivity(presence)
        .then(() => {
            console.log('✅ RPC УСПЕШНО УСТАНОВЛЕН!');
        })
        .catch(err => {
            console.log('❌ ОШИБКА RPC:', err.message);
            console.log('❌ Полная ошибка:', err);
        });
}

// Инициализация RPC
function initRPC() {
    if (rpc) {
        console.log('ℹ️ RPC уже инициализирован');
        return;
    }
    
    console.log('🔧 Начинаем инициализацию RPC...');
    
    try {
        const DiscordRPC = require('discord-rpc');
        console.log('✅ discord-rpc загружен');
        
        DiscordRPC.register(clientId);
        console.log('✅ DiscordRPC.register() выполнен');
        
        rpc = new DiscordRPC.Client({ transport: 'ipc' });
        console.log('✅ Клиент RPC создан');
        
        rpc.on('ready', () => {
            console.log('✅ Discord RPC ГОТОВ!');
            if (rpcEnabled) {
                console.log('🔄 RPC включён, отправляем статус...');
                updateDiscordPresence(global.currentTrackInfo);
            }
        });
        
        rpc.on('error', (err) => {
            console.log('❌ RPC ошибка:', err);
        });
        
        console.log('🔑 Логинимся в Discord...');
        rpc.login({ clientId }).then(() => {
            console.log('✅ RPC login успешен');
        }).catch(err => {
            console.log('❌ Ошибка входа:', err);
            rpc = null;
        });
        
    } catch (err) {
        console.log('❌ Ошибка инициализации RPC:', err);
    }
}

// Включение/выключение RPC
function toggleDiscordRPC(enabled) {
    console.log(`🔄 toggleDiscordRPC(${enabled})`);
    rpcEnabled = enabled;
    saveDiscordSettings({ discordRPCEnabled: enabled });
    
    if (enabled) {
        if (!rpc) {
            console.log('🔧 Инициализируем RPC...');
            initRPC();
        } else {
            console.log('🔄 Обновляем RPC...');
            updateDiscordPresence(global.currentTrackInfo);
        }
        if (rpcUpdateInterval) clearInterval(rpcUpdateInterval);
        rpcUpdateInterval = setInterval(() => {
            if (rpc && rpcEnabled) {
                updateDiscordPresence(global.currentTrackInfo);
            }
        }, 15000);
        console.log('✅ Discord RPC включён');
    } else {
        if (rpcUpdateInterval) {
            clearInterval(rpcUpdateInterval);
            rpcUpdateInterval = null;
        }
        if (rpc) {
            try {
                rpc.clearActivity();
                rpc.destroy();
            } catch (e) {}
            rpc = null;
        }
        console.log('🔇 Discord RPC выключён');
    }
}

// Делаем функции глобальными
global.toggleDiscordRPC = toggleDiscordRPC;
global.updateDiscordPresence = updateDiscordPresence;
global.rpc = rpc;
global.rpcEnabled = rpcEnabled;
global.currentTrackInfo = { title: _t('main.ne_igraet'), artist: '' };

// Обработчики IPC
ipcMain.on('toggle-discord-rpc', (event, enabled) => {
    console.log('📨 Получен toggle-discord-rpc:', enabled);
    toggleDiscordRPC(enabled);
});

ipcMain.handle('get-discord-rpc-status', () => {
    return rpcEnabled;
});

ipcMain.on('update-track-info', (event, trackInfo) => {
    console.log('📨 Получен update-track-info:', trackInfo);
    global.currentTrackInfo = trackInfo;
    if (rpc && rpcEnabled) {
        updateDiscordPresence(trackInfo);
    }
});







// ============================================================
// ГИБКИЕ ГОРЯЧИЕ КЛАВИШИ (MAIN.JS) - ИСПРАВЛЕННАЯ ВЕРСИЯ
// ============================================================

// Глобальные переменные для клавиш
let registeredHotkeys = {};

// ---------- Горячие клавиши слушает media_watcher.exe (C#) ----------
// Electron (globalShortcut + before-input-event) остаётся запасным путём на случай,
// если watcher не запущен или не смог поставить хук.
let watcherHotkeysActive = false;   // true - клавиши ведёт C#
let currentHotkeysMap = null;       // последние привязки {action: 'Control+Shift+Space'}
let hotkeyEnabled = {};             // {action: false} - выключенные бинды; нет записи = включён

function sanitizeHotkeyEnabled(obj) {
    const out = {};
    if (obj && typeof obj === 'object') {
        for (const [k, v] of Object.entries(obj)) {
            if (typeof k === 'string' && k.length < 40) out[k] = v !== false;
        }
    }
    return out;
}

function hotkeyEnabledPath() {
    return path.join(app.getPath('userData'), 'hotkeys-enabled.json');
}

function loadHotkeyEnabled() {
    try {
        const p = hotkeyEnabledPath();
        if (fs.existsSync(p)) hotkeyEnabled = sanitizeHotkeyEnabled(JSON.parse(fs.readFileSync(p, 'utf8')));
    } catch (err) {
        console.error('❌ Ошибка загрузки hotkeys-enabled:', err);
    }
}

function saveHotkeyEnabled() {
    try {
        fs.writeFileSync(hotkeyEnabledPath(), JSON.stringify(hotkeyEnabled, null, 2));
    } catch (err) {
        console.error('❌ Ошибка сохранения hotkeys-enabled:', err);
    }
}

function isHotkeyOn(action) {
    return hotkeyEnabled[action] !== false;
}

// Команда в stdin media_watcher.exe. false - watcher сейчас недоступен.
function watcherSend(obj) {
    const child = mediaWatcherProcess;
    if (!child || !child.stdin || child.stdin.destroyed) return false;
    try {
        child.stdin.write(JSON.stringify(obj) + '\n');
        return true;
    } catch (e) {
        return false;
    }
}

// Отправляем в C# все привязки вместе с флагами "включён"
function syncWatcherHotkeys() {
    if (!currentHotkeysMap) return;
    const bindings = {};
    for (const [action, key] of Object.entries(currentHotkeysMap)) {
        if (typeof key === 'string' && key) bindings[action] = { key, enabled: isHotkeyOn(action) };
    }
    watcherSend({ cmd: 'hotkeys', bindings });
}
let hotkeyListeners = {};

// ============================================================
// ОСНОВНЫЕ ФУНКЦИИ
// ============================================================


// ОБРАБОТКА КЛАВИШ ВНУТРИ ОКНА (РАБОТАЕТ СО ВСЕМИ КЛАВИШАМИ)
function setupWindowHotkeys() {
    if (!win || win.isDestroyed()) return;
    
    // Получаем webContents окна
    const webContents = win.webContents;
    
    // Слушаем все клавиши в окне
    webContents.on('before-input-event', (event, input) => {
        // Игнорируем если ввод в поле
        if (input.type === 'keyDown') {
            // Собираем комбинацию
            const keys = [];
            if (input.control) keys.push('Control');
            if (input.alt) keys.push('Alt');
            if (input.shift) keys.push('Shift');
            if (input.meta) keys.push('Meta');
            
            // Определяем основную клавишу
            let mainKey = input.key;
            
            // Преобразуем специальные клавиши
            if (mainKey === ' ') mainKey = 'Space';
            if (mainKey === 'ArrowUp') mainKey = 'ArrowUp';
            if (mainKey === 'ArrowDown') mainKey = 'ArrowDown';
            if (mainKey === 'ArrowLeft') mainKey = 'ArrowLeft';
            if (mainKey === 'ArrowRight') mainKey = 'ArrowRight';
            if (mainKey === 'MediaPlayPause') mainKey = 'MediaPlayPause';
            if (mainKey === 'MediaNextTrack') mainKey = 'MediaNextTrack';
            if (mainKey === 'MediaPreviousTrack') mainKey = 'MediaPreviousTrack';
            if (mainKey === 'VolumeUp') mainKey = 'VolumeUp';
            if (mainKey === 'VolumeDown') mainKey = 'VolumeDown';
            if (mainKey === 'VolumeMute') mainKey = 'VolumeMute';
            
            // Добавляем основную клавишу (если это не модификатор)
            if (!['Control', 'Alt', 'Shift', 'Meta'].includes(mainKey)) {
                keys.push(mainKey);
            }
            
            // Если только модификаторы - пропускаем
            if (keys.length <= 1 && ['Control', 'Alt', 'Shift', 'Meta'].includes(keys[0])) {
                return;
            }
            
            // Сортируем модификаторы
            const order = { 'Control': 0, 'Alt': 1, 'Shift': 2, 'Meta': 3 };
            keys.sort((a, b) => {
                const aIsMod = order[a] !== undefined;
                const bIsMod = order[b] !== undefined;
                if (aIsMod && bIsMod) return order[a] - order[b];
                if (aIsMod) return -1;
                if (bIsMod) return 1;
                return 0;
            });
            
            const binding = keys.join('+');
            
            // Проверяем, есть ли такая комбинация в наших hotkeys
            if (binding && registeredHotkeys) {
                for (const [action, hotkeyBinding] of Object.entries(registeredHotkeys)) {
                    if (hotkeyBinding === binding) {
                        console.log(`🔔 Клавиша в окне: ${action} (${binding})`);
                        event.preventDefault();
                        
                        // Отправляем в renderer
                        webContents.send('hotkey-pressed', action);
                        break;
                    }
                }
            }
        }
    });
    
    console.log('✅ Обработка клавиш в окне настроена');
}

// Функция регистрации с поддержкой Numpad и специальных клавиш
function registerHotkeyWithFallback(action, binding) {
    console.log(`🔧 Регистрация: ${action} → ${binding}`);
    
    // Если binding пустой - пропускаем
    if (!binding || binding === '' || binding === 'null' || binding === 'undefined') {
        console.log(`⚠️ Пропуск ${action}: пустое значение`);
        return false;
    }
    
    // Пробуем зарегистрировать через globalShortcut
    try {
        const success = globalShortcut.register(binding, () => {
            console.log(`🔔 КЛАВИША СРАБОТАЛА: ${action} (${binding})`);
            if (win && !win.isDestroyed()) {
                win.webContents.send('hotkey-pressed', action);
            }
        });
        
        if (success) {
            console.log(`✅ Зарегистрирована (globalShortcut): ${action} → ${binding}`);
            return true;
        }
    } catch (err) {
        console.log(`❌ Ошибка регистрации ${action}:`, err.message);
    }
    
    // === FALLBACK: ЧЕРЕЗ RENDERER ===
    console.log(`🔄 Использую fallback для ${action} → ${binding}`);
    
    // Сохраняем для отправки в renderer
    hotkeyListeners[action] = binding;
    
    // Регистрируем через renderer (отправляем событие)
    if (win && !win.isDestroyed()) {
        win.webContents.send('register-fallback-hotkey', { action, binding });
    }
    
    return true;
}

// Основная функция регистрации всех клавиш
function registerAllHotkeys(hotkeys) {
    console.log('🔄 Регистрация горячих клавиш:', hotkeys);
    currentHotkeysMap = hotkeys;
    
    // Отключаем все старые globalShortcut
    try {
        globalShortcut.unregisterAll();
    } catch (e) {
        console.log('Ошибка отключения клавиш:', e);
    }
    
    registeredHotkeys = {};
    
    if (!hotkeys) {
        console.log('ℹ️ Нет клавиш для регистрации');
        return 0;
    }
    
    let registeredCount = 0;
    
    for (const [action, binding] of Object.entries(hotkeys)) {
        if (!binding || binding === '' || binding === 'null' || binding === 'undefined') {
            console.log(`⚠️ Пропуск ${action}: пустое значение`);
            continue;
        }
        
        // Выключенный бинд нигде не регистрируем
        if (!isHotkeyOn(action)) {
            console.log(`⏸ Выключена: ${action} → ${binding}`);
            continue;
        }

        // Клавиши ведёт media_watcher.exe, запасной путь Electron не нужен
        if (watcherHotkeysActive) {
            registeredCount++;
            continue;
        }

        // === СОХРАНЯЕМ ВСЕ КЛАВИШИ В registeredHotkeys ===
        // Они будут обрабатываться через before-input-event
        registeredHotkeys[action] = binding;
        registeredCount++;
        console.log(`✅ Сохранена: ${action} → ${binding}`);
        
        // === ДЛЯ ПРОСТЫХ КЛАВИШ (буквы, цифры) ПРОБУЕМ globalShortcut ===
        // Это нужно чтобы клавиши работали даже когда окно не в фокусе
        const simpleKeys = ['A','B','C','D','E','F','G','H','I','J','K','L','M',
                           'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
                           '0','1','2','3','4','5','6','7','8','9',
                           'Space','Tab','Escape','Enter','Backspace',
                           'F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'];
        
        const parts = binding.split('+');
        let isSimple = true;
        for (const part of parts) {
            if (!simpleKeys.includes(part) && !['Control','Alt','Shift','Meta'].includes(part)) {
                isSimple = false;
                break;
            }
        }
        
        if (isSimple) {
            try {
                const success = globalShortcut.register(binding, () => {
                    console.log(`🔔 globalShortcut: ${action} (${binding})`);
                    if (win && !win.isDestroyed()) {
                        win.webContents.send('hotkey-pressed', action);
                    }
                });
                if (success) {
                    console.log(`✅ globalShortcut: ${action} → ${binding}`);
                }
            } catch (err) {
                console.log(`❌ globalShortcut ошибка ${action}:`, err.message);
            }
        } else {
            console.log(`🔄 Только внутри окна: ${action} → ${binding}`);
        }
    }
    
    console.log(`✅ Зарегистрировано ${registeredCount} горячих клавиш`);
    syncWatcherHotkeys();
    return registeredCount;
}

// ============================================================
// ЗАГРУЗКА ИЗ ФАЙЛА
// ============================================================

function loadHotkeysFromFile() {
    try {
        const fs = require('fs');
        const path = require('path');
        const hotkeysPath = path.join(app.getPath('userData'), 'hotkeys.json');
        
        if (fs.existsSync(hotkeysPath)) {
            const data = fs.readFileSync(hotkeysPath, 'utf8');
            const hotkeys = JSON.parse(data);
            console.log('📥 Загружены hotkeys из файла:', hotkeys);
            return hotkeys;
        }
    } catch (err) {
        console.error('❌ Ошибка загрузки hotkeys:', err);
    }
    return null;
}

function saveHotkeysToFile(hotkeys) {
    try {
        const fs = require('fs');
        const path = require('path');
        const hotkeysPath = path.join(app.getPath('userData'), 'hotkeys.json');
        fs.writeFileSync(hotkeysPath, JSON.stringify(hotkeys, null, 2));
        console.log('💾 Hotkeys сохранены в файл');
    } catch (err) {
        console.error('❌ Ошибка сохранения hotkeys:', err);
    }
}

function getDefaultHotkeys() {
    return {
        playpause: 'Control+Shift+Space',
        next: 'Control+Shift+Right',
        prev: 'Control+Shift+Left',
        stop: 'Control+Shift+.',
        volumeup: 'Control+Shift+Up',
        volumedown: 'Control+Shift+Down'
    };
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================

function initHotkeys() {
    loadHotkeyEnabled();

    // Пробуем загрузить из файла
    let hotkeys = loadHotkeysFromFile();
    
    // Если нет - создаём дефолтные
    if (!hotkeys) {
        hotkeys = getDefaultHotkeys();
        saveHotkeysToFile(hotkeys);
        console.log('📝 Созданы дефолтные hotkeys');
    }
    
    // Регистрируем
    registerAllHotkeys(hotkeys);
    
    // Отправляем в renderer
    if (win && !win.isDestroyed()) {
        win.webContents.send('load-hotkeys', hotkeys);
    }
    
    return hotkeys;
}

// ============================================================
// ОБРАБОТЧИКИ IPC
// ============================================================

ipcMain.on('update-hotkeys', (event, hotkeys) => {
    console.log('📥 MAIN получил hotkeys:', hotkeys);
    
    // Сохраняем в файл
    saveHotkeysToFile(hotkeys);
    
    // Регистрируем
    registerAllHotkeys(hotkeys);
});

ipcMain.handle('get-hotkey-enabled', () => hotkeyEnabled);

// Синхронно отдаём версию в preload (нужна для интерфейса)
ipcMain.on('app:get-version', (event) => { event.returnValue = APP_VERSION; });

ipcMain.on('update-hotkey-enabled', (event, map) => {
    hotkeyEnabled = sanitizeHotkeyEnabled(map);
    saveHotkeyEnabled();
    console.log('📥 MAIN получил hotkeys-enabled:', hotkeyEnabled);
    if (currentHotkeysMap) registerAllHotkeys(currentHotkeysMap);
});

// Пока в настройках записывают новый бинд, хук C# не должен его перехватывать
ipcMain.on('hotkeys-capture', (event, on) => {
    watcherSend({ cmd: 'hotkeys_pause', paused: !!on });
});

ipcMain.handle('get-hotkeys-from-storage', () => {
    return loadHotkeysFromFile() || getDefaultHotkeys();
});

// Обработчик из renderer для fallback клавиш
ipcMain.on('fallback-hotkey-pressed', (event, action) => {
    console.log(`🔔 Fallback клавиша из renderer: ${action}`);
    if (win && !win.isDestroyed()) {
        win.webContents.send('hotkey-pressed', action);
    }
});

// ============================================================
// МЕДИА-КОМАНДЫ
// ============================================================

ipcMain.on('media-playpause', () => {
    console.log('📨 media-playpause из renderer');
    sendMediaCommand('playpause');
});

ipcMain.on('media-next', () => {
    console.log('📨 media-next из renderer');
    sendMediaCommand('next');
});

ipcMain.on('media-prev', () => {
    console.log('📨 media-prev из renderer');
    sendMediaCommand('previous');
});

ipcMain.on('media-stop', () => {
    console.log('📨 media-stop из renderer');
    sendMediaCommand('stop');
});

ipcMain.on('volume-up', () => {
    console.log('📨 volume-up из renderer');
});

ipcMain.on('volume-down', () => {
    console.log('📨 volume-down из renderer');
});

// ============================================================
// ЗАПУСК ПРИ СТАРТЕ
// ============================================================

// Экспортируем для использования в других частях
module.exports = { 
    registerAllHotkeys, 
    registerHotkeyWithFallback,
    initHotkeys,
    loadHotkeysFromFile,
    saveHotkeysToFile
};

// Загружаем при старте (будет вызвано из app.whenReady)
console.log('🎮 Модуль горячих клавиш загружен');












// ============================================================
// МОБИЛЬНЫЙ СЕРВЕР (WebSocket + HTTP)
// ============================================================

// Текущий статус для мобильного интерфейса


// Получение локального IP
function getLocalIP() {
    const os = require('os');
    const interfaces = os.networkInterfaces();
    const candidates = [];
    
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                const match = iface.address.match(/^192\.168\.(\d+)\.(\d+)$/);
                if (match) {
                    candidates.push({
                        address: iface.address,
                        third: parseInt(match[1], 10),
                        fourth: parseInt(match[2], 10)
                    });
                }
            }
        }
    }
    
    if (candidates.length === 0) return 'localhost';
    
    // Кастомный приоритет:
    // 1. 192.168.1.X — приоритет 1 (наивысший)
    // 2. 192.168.0.X — приоритет 2
    // 3. остальные — по возрастанию третьего октета
    
    function getPriority(third) {
        if (third === 1) return 1;      // 192.168.1.X
        if (third === 0) return 2;      // 192.168.0.X
        return 100 + third;              // остальные: 2 → 102, 80 → 180
    }
    
    candidates.sort((a, b) => {
        const pa = getPriority(a.third);
        const pb = getPriority(b.third);
        if (pa !== pb) return pa - pb;
        return a.fourth - b.fourth; // если одинаковый приоритет — по 4-му октету
    });
    
    const winner = candidates[0];
    
    console.log('🌐 IP candidates:', candidates.map(c => c.address));
    console.log('📊 Приоритеты:', candidates.map(c => ({
        ip: c.address,
        priority: getPriority(c.third)
    })));
    console.log('✅ Выбран IP:', winner.address);
    
    return winner.address;
}

// ============================================================
// ЗАПУСК МОБИЛЬНОГО СЕРВЕРА
// ============================================================

let isMobilePortBusy = false;

// А это — исправленная функция startMobileServer
function startMobileServer() {
    // Если сервер уже запущен в этом процессе — выходим
    if (mobileServer) {
        console.log('📱 Мобильный сервер уже запущен');
        return mobileServer;
    }

    // Проверяем, занят ли порт 3457
    const tester = net.createServer()
        .once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.log('📱 Порт 3457 уже занят (другой экземпляр MusicHub). Сервер не запускается.');
                // Ничего не делаем, просто выходим
            } else {
                console.error('Ошибка проверки порта:', err);
            }
        })
        .once('listening', () => {
            tester.close();
            // Порт свободен — запускаем сервер
            startMobileServerInternal();
        })
        .listen(3457, '0.0.0.0');
}

// В этой функции — весь твой оригинальный код (без try/catch, потому что порт гарантированно свободен)
function startMobileServerInternal() {
    const app = express();
    const server = http.createServer(app);
    const ws = new WebSocket.Server({ server });
    mobileWs = ws;

        // ЗАПРЕТ КЭШИРОВАНИЯ
    app.use((req, res, next) => {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        next();
    });


    app.use(express.static(path.join(__dirname, 'mobile'), {
    setHeaders: (res, path) => {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
    }
    }));

    app.get('/artwork', (req, res) => {
        if (!mediaState.cover) return res.status(404).end();
        res.setHeader('Content-Type', mediaState.coverMime);
        res.send(mediaState.cover);
    });

    app.get('/api/status', (req, res) => {
        res.json(currentMobileStatus);
    });

    app.post('/api/play', (req, res) => {
        if (win && !win.isDestroyed()) {
            win.webContents.send('mobile-command', 'playpause');
            console.log('📱 Команда play/pause отправлена в renderer');
        } else {
            console.log('⚠️ Окно не активно, команда не отправлена');
        }
        res.json({ success: true });
    });

    app.post('/api/next', (req, res) => {
        if (win && !win.isDestroyed()) {
            win.webContents.send('mobile-command', 'next');
            console.log('📱 Команда next отправлена в renderer');
        }
        res.json({ success: true });
    });

    app.post('/api/prev', (req, res) => {
        if (win && !win.isDestroyed()) {
            win.webContents.send('mobile-command', 'prev');
            console.log('📱 Команда prev отправлена в renderer');
        }
        res.json({ success: true });
    });

    app.post('/api/volume', express.json(), (req, res) => {
        const { volume } = req.body;
        if (win && !win.isDestroyed()) {
            win.webContents.send('mobile-volume', volume);
            console.log(`📱 Громкость ${volume} отправлена в renderer`);
        }
        res.json({ success: true });
    });
    
        app.post('/api/seek', express.json(), (req, res) => {
        const { position } = req.body;   // позиция в секундах
        const sec = Number(position);
        if (!Number.isFinite(sec) || sec < 0) {
            return res.status(400).json({ success: false, error: 'bad position' });
        }
        if (win && !win.isDestroyed()) {
            // Отправляем в renderer: он владеет mediaTimeline и умеет перематывать
            win.webContents.send('mobile-seek', sec);
            console.log(`📱 Перемотка на ${sec.toFixed(1)} сек отправлена в renderer`);
        }
        res.json({ success: true });
    });

ws.on('connection', (client) => {
    console.log('📱 Мобильный клиент подключён');

    client.send(JSON.stringify({ type: 'status', data: currentMobileStatus }));
    client.send(JSON.stringify({ type: 'accent_color', color: currentMobileStatus.accentColor || '#1DB954' }));

    client.on('message', (message) => {
        try {
            const data = JSON.parse(message);
            if (data.command === 'seek') {
                const sec = Number(data.position);
                if (Number.isFinite(sec) && sec >= 0 && win && !win.isDestroyed()) {
                    win.webContents.send('mobile-seek', sec);
                    console.log(`📱 WS seek: ${sec.toFixed(1)} сек`);
                }
            } else if (data.command === 'seek_by') {
                const delta = Number(data.delta);
                if (Number.isFinite(delta) && win && !win.isDestroyed()) {
                    win.webContents.send('mobile-seek-by', delta);
                    console.log(`📱 WS seek_by: ${delta} сек`);
                }
            } else if (data.command === 'get_accent_color') {
                client.send(JSON.stringify({
                    type: 'accent_color',
                    color: currentMobileStatus.accentColor || '#1DB954'
                }));
            }
        } catch (e) {
            console.error('Ошибка обработки сообщения от мобильного клиента:', e);
        }
    });

    client.on('close', () => {
        console.log('📱 Мобильный клиент отключён');
    });
});

    const PORT = 3457;
    server.listen(PORT, '0.0.0.0', () => {
        const ip = getLocalIP();
        console.log(`📱 Мобильный сервер: http://${ip}:${PORT}`);
        console.log(`📱 Локально: http://localhost:${PORT}`);
    });

    mobileServer = server;
    return server;
}

// ============================================================
// ОТПРАВКА СТАТУСА ВСЕМ КЛИЕНТАМ (WebSocket)
// ============================================================

function broadcastMobileStatus() {
    if (!mobileWs) return;

    if (!currentMobileStatus.title || currentMobileStatus.title === _t('main.ne_igraet') || currentMobileStatus.title === 'null') {
        return;
    }

    const data = JSON.stringify({
        type: 'status',
        data: currentMobileStatus
    });

    mobileWs.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            // Логируем, с какого IP пришёл клиент
            const clientIp = client._socket?.remoteAddress || 'unknown';
            console.log(`📤 [WebSocket] Отправка статуса клиенту ${clientIp}. Цвет: ${currentMobileStatus.accentColor}`);
            client.send(data);
        }
    });
}

function broadcastTrackChanged(status) {
    if (!mobileWs) return;

    // === НЕ ОТПРАВЛЯЕМ ПУСТЫЕ ДАННЫЕ ===
    const data = {
        type: 'track_changed',
        data: {
            title: status.title || _t('main.ne_igraet'),
            artist: status.artist || '—',
            artwork: status.artwork || '',
            service: status.service || '',
            accentColor: status.accentColor || '#1DB954',
            isPlaying: status.isPlaying || false
        }
    };

    // === ПРОВЕРКА: ЕСЛИ НЕТ НАЗВАНИЯ — НЕ ОТПРАВЛЯЕМ ===
    if (!data.data.title || data.data.title === _t('main.ne_igraet') || data.data.title === 'null') {
        // Если нет названия — не отправляем, чтобы не затереть
        return;
    }

    const json = JSON.stringify(data);
    mobileWs.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(json);
        }
    });
    
    console.log(`📤 Отправлено обновление трека: ${status.title} - ${status.artist}`);
}

// ============================================================
// ОТПРАВКА ТОЛЬКО ПРОГРЕССА (отдельное сообщение)
// ============================================================

function broadcastProgressToMobile(progress) {
    if (!mobileWs) return;

    const data = JSON.stringify({
        type: 'track_progress',
        progress: progress || 0,
        duration: currentMobileStatus.duration || 180,
        isPlaying: currentMobileStatus.isPlaying || false
    });

    mobileWs.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    });
}
// ============================================================
// ОБРАБОТКА КОМАНД С МОБИЛЬНОГО
// ============================================================

ipcMain.on('mobile-command', (event, command) => {
    console.log(`📱 Команда с мобильного: ${command}`);
    
    if (!win || win.isDestroyed()) return;
    
    // Отправляем команду в renderer как горячую клавишу
    win.webContents.send('hotkey-pressed', command);
    console.log(`📤 Отправлено в renderer: ${command}`);
});

ipcMain.on('mobile-volume', (event, volume) => {
    console.log(`📱 Громкость с мобильного: ${volume}`);
    
    if (!win || win.isDestroyed()) return;
    
    // Отправляем в renderer для установки громкости
    win.webContents.send('mobile-volume-set', volume);
});

// ============================================================
// ОБНОВЛЕНИЕ СТАТУСА ИЗ RENDERER (через IPC)
// ============================================================

ipcMain.on('mobile-update-status', (event, status) => {
    let trackChanged = false;
    
    // === СОХРАНЯЕМ ВСЕ ДАННЫЕ, НЕ ЗАТИРАЯ ДРУГ ДРУГА ===
    
    // Название
    if (status.title !== undefined && status.title !== 'null' && status.title !== '') {
        if (currentMobileStatus.title !== status.title) trackChanged = true;
        currentMobileStatus.title = status.title;
    }
    
    // Исполнитель
    if (status.artist !== undefined && status.artist !== 'null' && status.artist !== '') {
        if (currentMobileStatus.artist !== status.artist) trackChanged = true;
        currentMobileStatus.artist = status.artist;
    }
    
    // Обложка (НЕ ЗАТИРАЕТ НАЗВАНИЕ И АВТОРА)
    // Если есть обложка от watcher — она главнее (renderer шлёт то, что было в DOM в момент смены трека, т.е. старую)
    if (status.artwork !== undefined && !mediaState.cover) {
        currentMobileStatus.artwork = status.artwork;
    }
    
    // Play/Pause
    if (status.isPlaying !== undefined) {
        currentMobileStatus.isPlaying = status.isPlaying;
    }
    
    // Громкость
    if (status.volume !== undefined) {
        currentMobileStatus.volume = status.volume;
    }
    
    // Прогресс
    if (status.progress !== undefined) {
        currentMobileStatus.progress = status.progress;
    }
    
    // Длительность
    if (status.duration !== undefined) {
        currentMobileStatus.duration = status.duration;
    }
    
    // Сервис
    if (status.service !== undefined) {
        currentMobileStatus.service = status.service;
    }
    
    // Акцентный цвет
    if (status.accentColor !== undefined && status.accentColor !== 'null' && status.accentColor !== '') {
        currentMobileStatus.accentColor = status.accentColor;
    }

    // === ОТПРАВЛЯЕМ ПОЛНЫЙ СТАТУС ===
    broadcastMobileStatus();

    // Если сменился трек — отправляем отдельное сообщение
    if (trackChanged) {
        broadcastTrackChanged(currentMobileStatus);
        setTimeout(() => {
            broadcastMobileStatus();
        }, 100);
    }

    // Если обновился прогресс — отправляем отдельное сообщение
    if (status.progress !== undefined) {
        broadcastProgressToMobile(status.progress);
    }
});

// ============================================================
// ОБНОВЛЕНИЕ СТАТУСА ИЗ RENDERER (через другой канал)
// ============================================================

ipcMain.on('send-mobile-status', (event, status) => {
    // Если пришёл цвет — сохраняем в объект и шлём всем
    if (status.accentColor && status.accentColor !== 'null' && status.accentColor !== 'undefined') {
        
        // Обновляем цвет в объекте статуса
        if (currentMobileStatus.accentColor !== status.accentColor) {
            currentMobileStatus.accentColor = status.accentColor;
            
            if (mobileWs) {
                const colorMsg = JSON.stringify({ 
                    type: 'accent_color', 
                    color: currentMobileStatus.accentColor 
                });
                mobileWs.clients.forEach(client => {
                    if (client.readyState === WebSocket.OPEN) {
                        client.send(colorMsg);
                    }
                });
            }
        }
    }
    
    // То же самое, что и mobile-update-status
    if (status.title !== undefined && status.title !== 'null' && status.title !== '') {
        currentMobileStatus.title = status.title;
    }
    if (status.artist !== undefined && status.artist !== 'null' && status.artist !== '') {
        currentMobileStatus.artist = status.artist;
    }
    if (status.artwork !== undefined) {
        currentMobileStatus.artwork = status.artwork;
    }
    if (status.isPlaying !== undefined) {
        currentMobileStatus.isPlaying = status.isPlaying;
    }
    if (status.volume !== undefined) {
        currentMobileStatus.volume = status.volume;
    }
    if (status.progress !== undefined) {
        currentMobileStatus.progress = status.progress;
    }
    if (status.duration !== undefined) {
        currentMobileStatus.duration = status.duration;
    }
    if (status.service !== undefined) {
        currentMobileStatus.service = status.service;
    }
    if (status.accentColor !== undefined && status.accentColor !== 'null' && status.accentColor !== '') {
        currentMobileStatus.accentColor = status.accentColor;
    }
    
    broadcastMobileStatus();
    
    if (status.progress !== undefined) {
        broadcastProgressToMobile(status.progress);
    }
    if (status.accentColor && status.accentColor !== currentAccentColor) {
        currentAccentColor = status.accentColor;
        
        // Шлём всем WebSocket-клиентам
        if (mobileWs) {
            const colorMsg = JSON.stringify({ 
                type: 'accent_color', 
                color: currentAccentColor 
            });
            mobileWs.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(colorMsg);
                }
            });
            console.log(`🎨 Отправлен accentColor: ${currentAccentColor}`);
        }
    }
});

// ============================================================
// КОМАНДЫ С МОБИЛЬНОГО (через WebSocket)
// ============================================================

if (mobileWs) {
    mobileWs.on('connection', (client) => {
    client.on('message', (message) => {
        try {
            const data = JSON.parse(message);
            if (data.command === 'get_accent_color') {
                client.send(JSON.stringify({
                    type: 'accent_color',
                    color: currentAccentColor
                }));
            }
            } catch (e) {
                console.error('Ошибка обработки сообщения от мобильного клиента:', e);
            }
        });
    });
}

// ============================================================
// ЗАПУСК СЕРВЕРА ПРИ СТАРТЕ
// ============================================================

// Вызови эту функцию при старте приложения
startMobileServer();





























































































// ============================================================
// СИСТЕМА ПЛАГИНОВ (main.js) — ИСПРАВЛЕННАЯ
// ============================================================

// === ПЕРЕМЕННЫЕ ===
const PLUGINS_PATH = path.join(__dirname, 'plugins');
const USER_PLUGINS_PATH = path.join(app.getPath('userData'), 'plugins');

let loadedPlugins = [];
let pluginWindows = []; // ← ОБЪЯВЛЯЕМ ПЕРЕМЕННУЮ!
// MH_RAM_PATCH_V2: get-plugins вызывает loadPlugins() при каждом открытии списка.
// Раньше это заново вызывало activate() у каждого плагина (дубли слушателей/таймеров)
// и заново слало код плагина в renderer. Теперь активируем и отправляем один раз.
const activatedPlugins = new Map();     // id -> { script, rendererCode }

// === ЗАГРУЗКА ПЛАГИНОВ ===
function loadPlugins() {
    loadedPlugins = [];
    
    const pluginPaths = [PLUGINS_PATH, USER_PLUGINS_PATH];
    
    for (const basePath of pluginPaths) {
        if (!fs.existsSync(basePath)) {
            console.log(`⚠️ Папка плагинов не найдена: ${basePath}`);
            continue;
        }
        
        const folders = fs.readdirSync(basePath).filter(f => {
            return fs.statSync(path.join(basePath, f)).isDirectory();
        });
        
        for (const folder of folders) {
            const pluginPath = path.join(basePath, folder);
            const manifestPath = path.join(pluginPath, 'manifest.json');
            
            if (!fs.existsSync(manifestPath)) {
                console.log(`⚠️ Нет manifest.json в ${folder}`);
                continue;
            }
            
            try {
                const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
                
                if (!manifest.id || !manifest.name) {
                    console.log(`⚠️ В манифесте ${folder} нет id или name`);
                    continue;
                }
                
                const plugin = {
                    id: manifest.id,
                    name: manifest.name,
                    version: manifest.version || '1.0.0',
                    description: manifest.description || _t('main.net_opisaniya'),
                    author: manifest.author || _t('main.neizvesten'),
                    path: pluginPath,
                    manifest: manifest,
                    icon: manifest.icon ? path.join(pluginPath, manifest.icon) : null,
                    loaded: false,
                    script: null,
                    rendererCode: null
                };
                
                // Загружаем main.js
                if (manifest.main) {
                    const mainPath = path.join(pluginPath, manifest.main);
                    if (fs.existsSync(mainPath)) {
                        try {
                            const prev = activatedPlugins.get(plugin.id);
                            if (prev && prev.mainPath === mainPath) {
                                plugin.script = prev.script;          // уже активирован
                            } else {
                                const script = require(mainPath);
                                if (typeof script.activate === 'function') {
                                    script.activate(plugin);
                                }
                                plugin.script = script;
                                activatedPlugins.set(plugin.id, { mainPath, script });
                            }
                        } catch (err) {
                            console.error(`❌ Ошибка загрузки main.js плагина ${plugin.id}:`, err);
                        }
                    }
                }
                
                // Загружаем renderer.js
                if (manifest.renderer) {
                    const rendererPath = path.join(pluginPath, manifest.renderer);
                    if (fs.existsSync(rendererPath)) {
                        plugin.rendererCode = fs.readFileSync(rendererPath, 'utf8');
                        
                        const sent = activatedPlugins.get(plugin.id) || {};
                        if (win && !win.isDestroyed() && !sent.rendererSent) {
                            win.webContents.send('load-plugin-renderer', {
                                id: plugin.id,
                                code: plugin.rendererCode
                            });
                            activatedPlugins.set(plugin.id, Object.assign(sent, { rendererSent: true }));
                        }
                    }
                }
                
                plugin.loaded = true;
                loadedPlugins.push(plugin);
                console.log(`✅ Плагин загружен: ${plugin.name} (${plugin.id})`);
                
            } catch (err) {
                console.error(`❌ Ошибка загрузки плагина ${folder}:`, err);
            }
        }
    }
    
    console.log(`📦 Всего загружено плагинов: ${loadedPlugins.length}`);
    return loadedPlugins;
}

// === УСТАНОВКА ПЛАГИНА ===
async function installPlugin(pluginPath) {
    const manifestPath = path.join(pluginPath, 'manifest.json');
    if (!fs.existsSync(manifestPath)) {
        throw new Error(_t('main.manifest_ne_nayden'));
    }
    
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (!manifest.id) {
        throw new Error(_t('main.v_manifeste_net_id'));
    }
    
    const targetPath = path.join(USER_PLUGINS_PATH, manifest.id);
    
    // Проверяем, не установлен ли уже
    if (fs.existsSync(targetPath)) {
        throw new Error(_t('main.plagin_0_uzhe_ustanovlen', manifest.name));
    }
    
    // Создаём папку если нет
    if (!fs.existsSync(USER_PLUGINS_PATH)) {
        fs.mkdirSync(USER_PLUGINS_PATH, { recursive: true });
    }
    
    // Копируем плагин
    await fs.promises.cp(pluginPath, targetPath, { recursive: true });
    
    console.log(`✅ Плагин "${manifest.name}" установлен`);
    return manifest;
}

// === УДАЛЕНИЕ ПЛАГИНА ===
async function uninstallPlugin(pluginId) {
    const pluginPath = path.join(USER_PLUGINS_PATH, pluginId);
    if (!fs.existsSync(pluginPath)) {
        throw new Error(_t('main.plagin_ne_nayden'));
    }
    
    await fs.promises.rm(pluginPath, { recursive: true, force: true });
    try {
        const prev = activatedPlugins.get(pluginId);
        if (prev && prev.script && typeof prev.script.deactivate === 'function') prev.script.deactivate();
        if (prev && prev.mainPath) delete require.cache[require.resolve(prev.mainPath)];
    } catch (e) {}
    activatedPlugins.delete(pluginId);
    console.log(`🗑️ Плагин "${pluginId}" удалён`);
}

let activePluginPopups = new Map(); // pluginId → BrowserWindow

async function openPluginPopup(pluginId) {
    const plugin = loadedPlugins.find(p => p.id === pluginId);
    if (!plugin) {
        throw new Error(_t('main.plagin_ne_nayden'));
    }
    
    // === ПРОВЕРКА: УЖЕ ОТКРЫТ ===
    if (activePluginPopups.has(pluginId)) {
        const existingPopup = activePluginPopups.get(pluginId);
        if (existingPopup && !existingPopup.isDestroyed()) {
            // Фокусируем существующее окно
            existingPopup.focus();
            existingPopup.show();
            console.log(`🔁 Плагин "${plugin.name}" уже открыт, фокусирую`);
            return existingPopup;
        } else {
            // Окно уничтожено, удаляем из Map
            activePluginPopups.delete(pluginId);
        }
    }
    
    const popupPath = path.join(plugin.path, 'popup.html');
    
    const popup = new BrowserWindow({
        width: 400,
        height: 500,
        // без parent: окно плагина независимо от главного
        // (раньше сворачивалось/скрывалось вместе с ним)
        modal: false,
        show: false,
        frame: false,
        resizable: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
            spellcheck: false,
            backgroundThrottling: true
        }
    });
    
    // === СОХРАНЯЕМ В MAP ===
    activePluginPopups.set(pluginId, popup);
    
    // Иконка плагина
    if (plugin.icon && fs.existsSync(plugin.icon)) {
        try {
            const icon = require('electron').nativeImage.createFromPath(plugin.icon);
            popup.setIcon(icon);
        } catch (e) {}
    }
    
    // Загружаем popup.html
    if (fs.existsSync(popupPath)) {
        await popup.loadFile(popupPath);
    } else {
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>${plugin.name}</title>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body {
                        background: #1a1a1a;
                        color: #fff;
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                        padding: 0;
                        overflow: hidden;
                    }
                    .custom-titlebar {
                        position: fixed; top: 0; left: 0; right: 0; height: 38px;
                        background: #141414; display: flex; align-items: center;
                        padding: 0 12px; -webkit-app-region: drag;
                        border-bottom: 1px solid #2a2a2a; z-index: 1000;
                    }
                    .custom-titlebar .icon {
                        width: 20px; height: 20px; border-radius: 4px;
                        margin-right: 10px; display: flex; align-items: center;
                        justify-content: center; font-size: 14px;
                        background: rgba(255,255,255,0.05); overflow: hidden;
                    }
                    .custom-titlebar .title {
                        flex: 1; font-size: 13px; font-weight: 600; color: #ddd;
                        -webkit-app-region: drag;
                    }
                    .custom-titlebar .controls {
                        display: flex; gap: 8px; -webkit-app-region: no-drag;
                    }
                    .custom-titlebar .controls button {
                        background: none; border: none; color: #666; font-size: 14px;
                        cursor: pointer; padding: 2px 6px; border-radius: 4px;
                        transition: all 0.2s; line-height: 1;
                    }
                    .custom-titlebar .controls .close-btn:hover {
                        background: #ff4444; color: #fff;
                    }
                    .content {
                        margin-top: 38px;
                        width: 100%;
                        height: calc(100% - 38px);
                        overflow: auto;
                        padding: 20px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        flex-direction: column;
                    }
                    .placeholder-icon { font-size: 48px; margin-bottom: 12px; }
                    .placeholder-name { font-size: 20px; font-weight: 700; margin-bottom: 4px; color: #fff; }
                    .placeholder-version { font-size: 12px; color: #666; margin-bottom: 8px; }
                    .placeholder-desc { font-size: 14px; color: #999; text-align: center; max-width: 280px; }
                </style>
            </head>
            <body>
                <div class="custom-titlebar">
                    <div class="icon">${plugin.icon ? `<img src="file://${plugin.icon}" style="width:100%;height:100%;object-fit:cover;border-radius:4px;">` : '🔌'}</div>
                    <span class="title">${plugin.name}</span>
                    <div class="controls">
                        <button class="close-btn" onclick="window.close()">✕</button>
                    </div>
                </div>
                <div class="content">
                    <div class="placeholder-icon">🎛️</div>
                    <div class="placeholder-name">${plugin.name}</div>
                    <div class="placeholder-version">v${plugin.version}</div>
                    <div class="placeholder-desc">${plugin.description || _t('main.net_opisaniya')}</div>
                </div>
            </body>
            </html>
        `;
        await popup.loadURL(`data:text/html,${encodeURIComponent(html)}`);
    }
    
    popup.once('ready-to-show', () => {
        if (win && !win.isDestroyed()) {
            const parentBounds = win.getBounds();
            const x = parentBounds.x + (parentBounds.width - 400) / 2;
            const y = parentBounds.y + (parentBounds.height - 500) / 2;
            popup.setPosition(Math.round(x), Math.round(y));
        }
        popup.show();
    });
    
    // === ПРИ ЗАКРЫТИИ УДАЛЯЕМ ИЗ MAP ===
    popup.on('closed', () => {
        activePluginPopups.delete(pluginId);
        const index = pluginWindows.indexOf(popup);
        if (index !== -1) {
            pluginWindows.splice(index, 1);
        }
    });
    
    pluginWindows.push(popup);
    return popup;
}

// === IPC ОБРАБОТЧИКИ ===
ipcMain.handle('get-plugins', async () => {
    loadPlugins();
    return loadedPlugins.map(p => ({
        id: p.id,
        name: p.name,
        version: p.version,
        description: p.description,
        author: p.author,
        icon: p.icon,
        loaded: p.loaded
    }));
});

ipcMain.handle('install-plugin', async (event, pluginPath) => {
    return await installPlugin(pluginPath);
});

ipcMain.handle('uninstall-plugin', async (event, pluginId) => {
    return await uninstallPlugin(pluginId);
});

ipcMain.handle('open-plugin-popup', async (event, pluginId) => {
    try {
        await openPluginPopup(pluginId);
        return { success: true }; // 👈 Возвращаем простой объект вместо окна
    } catch (err) {
        return { success: false, error: err.message };
    }
});

// === СОБЫТИЕ ДЛЯ ЗАГРУЗКИ В RENDERER ===
ipcMain.on('load-plugin-renderer', (event, data) => {
    // Пересылаем в renderer
    if (win && !win.isDestroyed()) {
        win.webContents.send('load-plugin-renderer', data);
    }
});

// === ИНИЦИАЛИЗАЦИЯ ===
function initPlugins() {
    // Создаём папку для плагинов если нет
    if (!fs.existsSync(USER_PLUGINS_PATH)) {
        fs.mkdirSync(USER_PLUGINS_PATH, { recursive: true });
    }
    
    loadPlugins();
    console.log('🔌 Система плагинов инициализирована');
}

// Вызываем при старте
setTimeout(initPlugins, 1000);










// ============================================================
// МАГАЗИН ПЛАГИНОВ (main.js)
// ============================================================

// === КОНСТАНТЫ ===
const PLUGIN_STORE_URL = 'https://raw.githubusercontent.com/Mamba1230/musichub-plugins/refs/heads/main/plugins.json';
const DEFAULT_PLUGIN_STORE = 'https://raw.githubusercontent.com/Mamba1230/musichub-plugins/refs/heads/main/plugins.json';

// Загрузка кастомных магазинов из localStorage
function loadCustomPluginStores() {
    try {
        const saved = localStorage.getItem('customPluginStores');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {}
    return [];
}

function getCustomPluginStores() {
    try {
        const userDataPath = app.getPath('userData');
        const storesPath = path.join(userDataPath, 'custom_plugin_stores.json');
        if (fs.existsSync(storesPath)) {
            const data = fs.readFileSync(storesPath, 'utf8');
            return JSON.parse(data);
        }
    } catch (e) {
        console.error('Ошибка загрузки кастомных магазинов:', e);
    }
    return [];
}

function saveCustomPluginStores(stores) {
    localStorage.setItem('customPluginStores', JSON.stringify(stores));
}

function getAllPluginStores() {
    const custom = loadCustomPluginStores();
    return [DEFAULT_PLUGIN_STORE, ...custom];
}



async function fetchAllPluginStores(forceRefresh = false) {
    const stores = [DEFAULT_PLUGIN_STORE, ...getCustomPluginStores()];
    const allPlugins = [];
    const errors = [];
    
    for (const storeUrl of stores) {
        try {
            console.log(`📥 Загрузка магазина: ${storeUrl}`);
            const response = await fetchWithUserAgent(storeUrl);
            const data = JSON.parse(response);
            
            if (data.plugins && Array.isArray(data.plugins)) {
                // Добавляем источник к каждому плагину
                data.plugins.forEach(p => {
                    p.source = storeUrl;
                });
                allPlugins.push(...data.plugins);
                console.log(`✅ Загружено ${data.plugins.length} плагинов из ${storeUrl}`);
            }
        } catch (err) {
            errors.push(`❌ ${storeUrl}: ${err.message}`);
            console.error(`Ошибка загрузки ${storeUrl}:`, err);
        }
    }
    
    // Убираем дубликаты по id
    const uniquePlugins = [];
    const seenIds = new Set();
    for (const p of allPlugins) {
        if (!seenIds.has(p.id)) {
            seenIds.add(p.id);
            uniquePlugins.push(p);
        }
    }
    
    return { plugins: uniquePlugins, errors };
}

async function fetchWithUserAgent(url) {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept': 'application/json'
            }
        };
        
        https.get(url, options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

// === IPC ОБРАБОТЧИКИ ===
ipcMain.handle('get-plugin-store', async (event, forceRefresh = false) => {
    try {
        const result = await fetchAllPluginStores(forceRefresh);
        return result;
    } catch (err) {
        console.error('❌ Ошибка загрузки магазинов:', err);
        return { plugins: [], error: err.message };
    }
});

ipcMain.handle('get-custom-stores', () => {
    return getCustomPluginStores();
});

ipcMain.handle('add-custom-store', (event, url) => {
    const stores = getCustomPluginStores();
    if (!stores.includes(url)) {
        stores.push(url);
        saveCustomPluginStores(stores);
    }
    return stores;
});

ipcMain.handle('remove-custom-store', (event, index) => {
    const stores = getCustomPluginStores();
    if (index >= 0 && index < stores.length) {
        stores.splice(index, 1);
        saveCustomPluginStores(stores);
    }
    return stores;
});


// === ПОЛУЧЕНИЕ СПИСКА ПЛАГИНОВ ===
async function fetchPluginStore() {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept': 'application/json'
            }
        };
        
        https.get(PLUGIN_STORE_URL, options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    resolve(json);
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
}

async function fetchPluginStoreWithCache(forceRefresh = false) {
    const cacheKey = 'plugin_store_cache';
    const cacheTimeKey = 'plugin_store_cache_time';
    const CACHE_DURATION = 5 * 60 * 1000; // 5 минут
    
    // Если не принудительное обновление — проверяем кэш
    if (!forceRefresh) {
        try {
            const cached = localStorage.getItem(cacheKey);
            const cachedTime = localStorage.getItem(cacheTimeKey);
            
            if (cached && cachedTime) {
                const age = Date.now() - parseInt(cachedTime);
                if (age < CACHE_DURATION) {
                    console.log('📦 Использую кэш магазина');
                    return JSON.parse(cached);
                }
            }
        } catch (e) {}
    }
    
    // Загружаем свежие данные
    console.log('🔄 Загрузка свежих данных магазина...');
    const data = await fetchPluginStore();
    
    // Сохраняем в кэш
    try {
        localStorage.setItem(cacheKey, JSON.stringify(data));
        localStorage.setItem(cacheTimeKey, String(Date.now()));
    } catch (e) {}
    
    return data;
}

// ============================================================
// ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ (ПРОСТОЙ МОСТ)
// ============================================================

let pluginStatus = {};

ipcMain.on('send-plugin-status', (event, status) => {
    pluginStatus = status;
    
    // Отправляем всем открытым попапам
    for (const popup of pluginWindows) {
        if (popup && !popup.isDestroyed()) {
            popup.webContents.send('plugin-status', pluginStatus);
        }
    }
});

function downloadAndInstallPlugin(pluginId, downloadUrl) {
    return new Promise((resolve, reject) => {
        const extractPath = path.join(USER_PLUGINS_PATH, pluginId);
        const tempDir = os.tmpdir();
        const tempZipPath = path.join(tempDir, `musichub_${pluginId}_${Date.now()}.zip`);

        console.log(`📥 Установка плагина: ${pluginId}`);
        console.log(`📥 URL: ${downloadUrl}`);
        console.log(`📥 Сохраняем в: ${tempZipPath}`);

        const downloadWin = new BrowserWindow({
            width: 1,
            height: 1,
            show: false,
            webPreferences: {
                nodeIntegration: false,
                contextIsolation: true,
                webSecurity: false
            }
        });

        const ses = downloadWin.webContents.session;

        // Флаг, чтобы гарантировать однократную очистку
        let settled = false;

        // Функция очистки: удаляем свой обработчик и закрываем окно
        const cleanup = () => {
            if (settled) return;
            settled = true;
            // Удаляем именно этот обработчик (по ссылке)
            ses.removeListener('will-download', onWillDownload);
            if (!downloadWin.isDestroyed()) {
                downloadWin.close();
            }
        };

        // Именованная функция-обработчик (НЕ стрелочная, иначе removeListener не сработает)
        function onWillDownload(event, item) {
            console.log(`⬇️ Начинается скачивание: ${item.getFilename()}`);
            item.setSavePath(tempZipPath);

            item.on('updated', (event, state) => {
                if (state === 'progressing') {
                    const progress = item.getReceivedBytes() / item.getTotalBytes();
                    console.log(`📊 Прогресс: ${Math.round(progress * 100)}%`);
                }
            });

            item.once('done', (event, state) => {
                console.log(`✅ Скачивание завершено: ${state}`);

                if (state === 'completed') {
                    cleanup(); // убираем обработчик и окно
                    // Запускаем распаковку
                    installPluginFromZip(pluginId, tempZipPath, extractPath)
                        .then(resolve)
                        .catch(reject);
                } else {
                    cleanup();
                    reject(new Error(_t('main.skachivanie_ne_udalos_0', state)));
                }
            });
        }

        // Вешаем обработчик на сессию
        ses.on('will-download', onWillDownload);

        // Загружаем URL
        downloadWin.loadURL(downloadUrl);

        // Таймаут
        setTimeout(() => {
            if (!settled) {
                cleanup();
                reject(new Error(_t('main.taymaut_skachivaniya')));
            }
        }, 60000);
    });
}


async function installPluginFromZip(pluginId, zipPath, extractPath) {
    try {
        console.log(`📦 Распаковка архива: ${zipPath}`);
        
        // Проверяем что файл существует
        if (!fs.existsSync(zipPath)) {
            throw new Error(_t('main.zip_fayl_ne_nayden'));
        }
        
        const stats = fs.statSync(zipPath);
        if (stats.size === 0) {
            throw new Error(_t('main.zip_fayl_pustoy'));
        }
        console.log(`📦 Размер ZIP: ${stats.size} байт`);
        
        // Создаём папку для плагинов если нет
        if (!fs.existsSync(USER_PLUGINS_PATH)) {
            fs.mkdirSync(USER_PLUGINS_PATH, { recursive: true });
        }
        
        // Если папка плагина уже существует - удаляем
        if (fs.existsSync(extractPath)) {
            console.log(`🗑️ Удаляем старую версию...`);
            fs.rmSync(extractPath, { recursive: true, force: true });
        }
        
        // Распаковываем
        const zip = new AdmZip(zipPath);
        zip.extractAllTo(extractPath, true);
        console.log(`✅ Архив распакован в: ${extractPath}`);
        
        // Удаляем ZIP
        try {
            fs.unlinkSync(zipPath);
            console.log(`🗑️ ZIP файл удалён`);
        } catch (err) {
            console.log(`⚠️ Не удалось удалить ZIP: ${err.message}`);
        }
        
        // Проверяем манифест
        let manifestPath = path.join(extractPath, 'manifest.json');
        
        // Если манифеста нет в корне, ищем во вложенных папках
        if (!fs.existsSync(manifestPath)) {
            console.log('🔍 Ищем манифест во вложенных папках...');
            const entries = fs.readdirSync(extractPath, { withFileTypes: true });
            const subFolders = entries.filter(e => e.isDirectory());
            
            let foundManifest = false;
            for (const folder of subFolders) {
                const subManifestPath = path.join(extractPath, folder.name, 'manifest.json');
                if (fs.existsSync(subManifestPath)) {
                    console.log(`✅ Найден манифест в: ${folder.name}`);
                    // Перемещаем содержимое в корень
                    const subPath = path.join(extractPath, folder.name);
                    const files = fs.readdirSync(subPath);
                    for (const file of files) {
                        const src = path.join(subPath, file);
                        const dest = path.join(extractPath, file);
                        fs.renameSync(src, dest);
                    }
                    fs.rmdirSync(subPath);
                    manifestPath = subManifestPath;
                    foundManifest = true;
                    break;
                }
            }
            
            if (!foundManifest) {
                throw new Error(_t('main.manifest_manifest_json_ne_nayden'));
            }
        }
        
        // Читаем манифест
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        console.log(`✅ Плагин "${manifest.name}" установлен!`);
        
        // Перезагружаем плагины
        loadPlugins();
        
        return manifest;
        
    } catch (error) {
        console.error('❌ Ошибка установки:', error);
        // Очистка при ошибке
        try {
            if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
        } catch (e) {}
        try {
            if (fs.existsSync(extractPath)) fs.rmSync(extractPath, { recursive: true, force: true });
        } catch (e) {}
        throw error;
    }
}

async function downloadFileWithRetry(url, filePath, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        console.log(`🔄 Попытка ${attempt}/${maxRetries} скачать: ${url}`);
        
        try {
            await new Promise((resolve, reject) => {
                const file = createWriteStream(filePath);
                let finished = false;
                
                const request = https.get(url, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                        'Accept': 'application/zip, application/octet-stream, */*',
                        'Accept-Encoding': 'gzip, deflate, br',
                        'Connection': 'keep-alive'
                    },
                    timeout: 30000 // 30 секунд таймаут
                }, (response) => {
                    // Обработка редиректов
                    if (response.statusCode === 301 || response.statusCode === 302) {
                        const redirectUrl = response.headers.location;
                        console.log(`🔄 Редирект на: ${redirectUrl}`);
                        // Закрываем старый запрос и создаём новый
                        request.destroy();
                        https.get(redirectUrl, {
                            headers: {
                                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                            },
                            timeout: 30000
                        }, (redirectResponse) => {
                            redirectResponse.pipe(file);
                            redirectResponse.on('end', () => {
                                if (!finished) {
                                    finished = true;
                                    resolve();
                                }
                            });
                            redirectResponse.on('error', reject);
                        }).on('error', reject);
                        return;
                    }
                    
                    if (response.statusCode !== 200) {
                        reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
                        return;
                    }
                    
                    const contentLength = response.headers['content-length'];
                    if (contentLength) {
                        console.log(`📦 Размер: ${(parseInt(contentLength) / 1024).toFixed(1)} KB`);
                    }
                    
                    response.pipe(file);
                    
                    response.on('end', () => {
                        if (!finished) {
                            finished = true;
                            resolve();
                        }
                    });
                    
                    response.on('error', (err) => {
                        if (!finished) {
                            finished = true;
                            reject(err);
                        }
                    });
                });
                
                request.on('timeout', () => {
                    request.destroy();
                    if (!finished) {
                        finished = true;
                        reject(new Error(_t('main.taymaut_zagruzki_0', url)));
                    }
                });
                
                request.on('error', (err) => {
                    if (!finished) {
                        finished = true;
                        reject(err);
                    }
                });
                
                file.on('error', (err) => {
                    if (!finished) {
                        finished = true;
                        reject(err);
                    }
                });
            });
            
            // Проверяем, что файл создался
            const stats = await fsPromises.stat(filePath);
            if (stats.size === 0) {
                throw new Error(_t('main.skachan_pustoy_fayl'));
            }
            console.log(`✅ Файл сохранён: ${filePath} (${stats.size} байт)`);
            return true;
            
        } catch (error) {
            console.log(`❌ Попытка ${attempt} не удалась: ${error.message}`);
            
            // Удаляем битый файл
            try {
                if (fs.existsSync(filePath)) {
                    await fsPromises.unlink(filePath);
                }
            } catch (e) {}
            
            if (attempt === maxRetries) {
                throw error;
            }
            
            // Ждём перед следующей попыткой (экспоненциальная задержка)
            const delay = Math.min(1000 * Math.pow(2, attempt - 1), 5000);
            console.log(`⏳ Ожидание ${delay}ms перед повторной попыткой...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

// === IPC ОБРАБОТЧИКИ ===


ipcMain.handle('install-plugin-from-store', async (event, pluginId, downloadUrl) => {
    console.log(`📥 Запрос на установку: ${pluginId}`);
    console.log(`📥 URL: ${downloadUrl}`);
    
    try {
        const manifest = await downloadAndInstallPlugin(pluginId, downloadUrl);
        
        // Отправляем событие в renderer
        if (win && !win.isDestroyed()) {
            win.webContents.send('plugin-installed', { 
                id: pluginId, 
                manifest,
                success: true 
            });
        }
        
        return { success: true, manifest };
        
    } catch (error) {
        console.error('❌ Ошибка установки:', error);
        return { 
            success: false, 
            error: error.message || _t('main.neizvestnaya_oshibka') 
        };
    }
});












// ========== TRAY CONTROLS ==========
let prevTray = null;
let playPauseTray = null;
let nextTray = null;
let currentIsPlaying = false;

const isDev = !app.isPackaged;
const ICONS_DIR = isDev
    ? path.join(__dirname, 'icons')
    : path.join(process.resourcesPath, 'icons');

console.log('[TRAY] ICONS_DIR:', ICONS_DIR);
console.log('[TRAY] isDev:', isDev);

function createTrayControls() {
    // Назад
    if (!prevTray) {
        const prevIcon = nativeImage.createFromPath(path.join(ICONS_DIR, 'tray-prev.png'));
        prevTray = new Tray(prevIcon);
        prevTray.setToolTip(_t('main.musichub_nazad'));
        prevTray.on('click', () => {
            console.log('[TRAY] Previous clicked');
            sendMediaCommand('previous');
        });
    }
    
    // Play/Pause
    if (!playPauseTray) {
        const iconName = currentIsPlaying ? 'tray-pause.png' : 'tray-play.png';
        const playIcon = nativeImage.createFromPath(path.join(ICONS_DIR, iconName));
        playPauseTray = new Tray(playIcon);
        playPauseTray.setToolTip('MusicHub: Play/Pause');
        playPauseTray.on('click', () => {
            console.log('[TRAY] PlayPause clicked');
            sendMediaCommand('playpause');
        });
    }
    
    // Вперёд
    if (!nextTray) {
        const nextIcon = nativeImage.createFromPath(path.join(ICONS_DIR, 'tray-next.png'));
        nextTray = new Tray(nextIcon);
        nextTray.setToolTip(_t('main.musichub_vpered'));
        nextTray.on('click', () => {
            console.log('[TRAY] Next clicked');
            sendMediaCommand('next');
        });
    }
    
    console.log('[TRAY] Controls created');
}

function destroyTrayControls() {
    if (prevTray) { prevTray.destroy(); prevTray = null; }
    if (playPauseTray) { playPauseTray.destroy(); playPauseTray = null; }
    if (nextTray) { nextTray.destroy(); nextTray = null; }
    console.log('[TRAY] Controls destroyed');
}

ipcMain.on('player-state-changed', (event, isPlaying) => {
    currentIsPlaying = isPlaying;
    if (playPauseTray) {
        const iconName = isPlaying ? 'tray-pause.png' : 'tray-play.png';
        const icon = nativeImage.createFromPath(path.join(ICONS_DIR, iconName));
        playPauseTray.setImage(icon);
    }
});

ipcMain.on('toggle-tray-controls', (event, enabled) => {
    console.log('[TRAY] Toggle:', enabled);
    if (enabled) {
        createTrayControls();
    } else {
        destroyTrayControls();
    }
});

















































// ============================================================
// ВНЕШНИЕ ССЫЛКИ
// ============================================================

ipcMain.on('open-external-url', (event, url) => {
    console.log(`🔗 Открываем musichub:// URL: ${url}`);
    
    // Нормализуем URL
    let cleanUrl = url.replace('musichub://', '');
    
    // Если это поиск YouTube Music
    if (cleanUrl.includes('music.youtube.com/search')) {
        console.log(`🎵 Поиск в YouTube Music: ${cleanUrl}`);
    }
    
    // Отправляем в renderer
    if (win && !win.isDestroyed()) {
        win.webContents.send('open-external-url', cleanUrl);
    }
});






// ========== УПРАВЛЕНИЕ МЕДИА: НАПРЯМУЮ ЧЕРЕЗ WINDOWS (SMTC) ==========
// Команда уходит в media_watcher.exe, тот шлёт её сессии плеера через системный медиа-API.
// Результат: true/false от плеера, null - watcher недоступен или не ответил.
const pendingMediaCmds = new Map();
let mediaCmdSeq = 0;

function watcherMediaCommand(action) {
    return new Promise((resolve) => {
        const id = ++mediaCmdSeq;
        const timer = setTimeout(() => { pendingMediaCmds.delete(id); resolve(null); }, 1500);
        pendingMediaCmds.set(id, (ok) => {
            clearTimeout(timer);
            pendingMediaCmds.delete(id);
            resolve(ok);
        });
        if (!watcherSend({ cmd: 'media', action, id })) {
            clearTimeout(timer);
            pendingMediaCmds.delete(id);
            resolve(null);
        }
    });
}

async function sendMediaCommand(command) {
    // command: 'playpause', 'stop', 'next', 'previous'
    const direct = await watcherMediaCommand(command === 'previous' ? 'prev' : command);
    if (direct === true) return true;
    // Запасной путь: watcher не отвечает или плеер отказал - эмулируем медиа-клавишу
    return await sendMediaCommandViaKeys(command);
}

// ========== ЗАПАСНОЙ ПУТЬ: ЭМУЛЯЦИЯ МЕДИА-КЛАВИШ ЧЕРЕЗ VOLUMECONTROLLER ==========
async function sendMediaCommandViaKeys(command) {
    // command: 'playpause', 'stop', 'next', 'previous'
    const port = 9876;
    const url = `http://localhost:${port}/media-${command}`;
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({})
        });
        const result = await response.json();
        return result.success === true;
    } catch (error) {
        console.error('Ошибка отправки медиа-команды:', error);
        return false;
    }
}

// ========== ОБРАБОТЧИКИ МЕДИА-КНОПОК ==========
ipcMain.handle('media-playpause', async () => {
    return await sendMediaCommand('playpause');
});

ipcMain.handle('media-stop', async () => {
    return await sendMediaCommand('stop');
});

ipcMain.handle('media-next', async () => {
    return await sendMediaCommand('next');
});

ipcMain.handle('media-previous', async () => {
    return await sendMediaCommand('previous');
});

// Проверка доступности VolumeController
ipcMain.handle('media-ping', async () => {
    try {
        const response = await fetch('http://localhost:9876/media-ping', {
            method: 'POST',
            signal: AbortSignal.timeout(1000)
        });
        return response.ok;
    } catch {
        return false;
    }
});

// ============================================================
// AI-КОМАНДЫ (РАЗБОР И ВЫПОЛНЕНИЕ)
// ============================================================

ipcMain.handle('parse-ai-command', (event, text) => {
    // Парсим команды из текста
    const commands = [];
    
    const patterns = {
        '🎵\\[CMD:PLAY\\]': 'play',
        '🎵\\[CMD:PAUSE\\]': 'pause',
        '🎵\\[CMD:STOP\\]': 'stop',
        '🎵\\[CMD:NEXT\\]': 'next',
        '🎵\\[CMD:PREV\\]': 'prev',
        '🎵\\[CMD:VOLUP\\]': 'volume_up',
        '🎵\\[CMD:VOLDOWN\\]': 'volume_down',
        '🎵\\[CMD:MUTE\\]': 'mute',
        '🎵\\[CMD:UNMUTE\\]': 'unmute',
        '🎵\\[CMD:TOGGLE\\]': 'toggle',
        '🎵\\[CMD:VOLSET:(\\d+)\\]': 'volume_set'
    };
    
    for (const [pattern, command] of Object.entries(patterns)) {
        const regex = new RegExp(pattern, 'g');
        let match;
        while ((match = regex.exec(text)) !== null) {
            if (command === 'volume_set' && match[1]) {
                commands.push({ command, value: parseInt(match[1]) });
            } else {
                commands.push({ command });
            }
        }
    }
    
    return commands;
});

ipcMain.handle('execute-ai-command', async (event, commandData) => {
    // Выполняем команду через VolumeController
    const { command, value } = commandData;
    
    switch(command) {
        case 'play':
        case 'pause':
        case 'toggle':
            return await sendMediaCommand('playpause');
        case 'stop':
            return await sendMediaCommand('stop');
        case 'next':
            return await sendMediaCommand('next');
        case 'prev':
            return await sendMediaCommand('previous');
        case 'volume_up':
        case 'volume_down':
        case 'volume_set':
            // Получаем текущую громкость и меняем
            // ...
            return true;
        case 'mute':
            // Выключаем звук
            return true;
        case 'unmute':
            // Включаем звук
            return true;
        default:
            return false;
    }
});


// ============================================================
// VOLUME CONTROLLER (ВНЕШНИЙ ПРОЦЕСС ГРОМКОСТИ)
// ============================================================

let volumeControllerProcess = null;
let volumeControllerRestartTimer = null;

function getVolumeControllerPath() {
    if (app.isPackaged) {
        // В собранном приложении
        return path.join(process.resourcesPath, 'VolumeController.exe');
    } else {
        // В разработке
        return path.join(__dirname, 'VolumeController.exe');
    }
}

function startVolumeController() {
    const exePath = getVolumeControllerPath();
    console.log('🔍 Looking for VolumeController at:', exePath);
    
    if (!fs.existsSync(exePath)) {
        console.error('❌ VolumeController.exe не найден в:', exePath);
        return;
    }
    
    console.log('✅ Starting VolumeController...');
    
    volumeControllerProcess = spawn(exePath, [], {
        cwd: app.getPath('userData'),
        detached: false,
        stdio: 'pipe'
    });
    
    volumeControllerProcess.stdout.on('data', (data) => {
        console.log('📦 VolumeController:', data.toString().trim());
    });
    
    volumeControllerProcess.stderr.on('data', (data) => {
        console.error('⚠️ VolumeController error:', data.toString());
    });
    
    volumeControllerProcess.on('close', (code) => {
        console.log('💀 VolumeController exited with code:', code);
        // Планируем перезапуск через 5 секунд
        if (volumeControllerRestartTimer) clearTimeout(volumeControllerRestartTimer);
        volumeControllerRestartTimer = setTimeout(() => {
            console.log('🔄 Перезапуск VolumeController...');
            startVolumeController();
        }, 5000);
    });
    
    volumeControllerProcess.on('error', (err) => {
        console.error('❌ VolumeController error:', err);
    });
}

// Функция остановки VolumeController (для корректного завершения)
function stopVolumeController() {
    if (volumeControllerRestartTimer) {
        clearTimeout(volumeControllerRestartTimer);
        volumeControllerRestartTimer = null;
    }
    
    if (volumeControllerProcess && !volumeControllerProcess.killed) {
        console.log('🛑 Останавливаем VolumeController...');
        volumeControllerProcess.kill();
        volumeControllerProcess = null;
    }
}

// ============================================================
// ОКНО: createWindow (ПЕРВОЕ ОБЪЯВЛЕНИЕ)
// ============================================================

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')  // ← важно!
        }
    });
    
    mainWindow.loadFile('index.html');
}


// ============================================================
// ТРЕЙ: ОБЛОЖКА
// ============================================================

let currentTrayRequest = null; // для отмены предыдущего запроса

// Последняя обложка, присланная из renderer. Иконка-обложка показывается ТОЛЬКО пока музыка играет:
// при паузе/остановке возвращается стандартная, при возобновлении — снова обложка.
let lastTrayArtwork = null;

function setTrayDefaultIcon() {
    if (!tray) return;
    if (currentTrayRequest) { try { currentTrayRequest.destroy(); } catch (e) {} currentTrayRequest = null; }
    const iconPath = path.join(__dirname, 'icon.png');
    if (fs.existsSync(iconPath)) tray.setImage(nativeImage.createFromPath(iconPath));
}

function syncTrayIconWithPlayback() {
    if (!tray) return;
    if (!mediaState.is_playing) setTrayDefaultIcon();
    else if (lastTrayArtwork) updateTrayWithArtwork(lastTrayArtwork);
}

function updateTrayWithArtwork(imageData) {
    if (!tray) return;
    lastTrayArtwork = (imageData && imageData !== 'null') ? imageData : null;
    if (!mediaState.is_playing) { setTrayDefaultIcon(); return; }   // на паузе обложку не показываем
    
    const { nativeImage } = require('electron');
    const iconPath = path.join(__dirname, 'icon.png');
    const defaultIcon = fs.existsSync(iconPath) ? nativeImage.createFromPath(iconPath) : null;
    
    // Отменяем предыдущий запрос, если он был
    if (currentTrayRequest) {
        currentTrayRequest.destroy();
        currentTrayRequest = null;
    }
    
    // Если нет данных - ставим стандартную иконку
    if (!imageData || imageData === 'null') {
        if (defaultIcon) tray.setImage(defaultIcon);
        return;
    }
    
    try {
        let image;
        
        // Если это base64
        if (imageData.startsWith('data:image')) {
            const base64Data = imageData.split(',')[1];
            const buffer = Buffer.from(base64Data, 'base64');
            image = nativeImage.createFromBuffer(buffer);
            const resized = image.resize({ width: 16, height: 16 });
            tray.setImage(resized);
            return;
        }
        
        // Если это HTTP URL
        if (imageData.startsWith('http')) {
            const protocol = imageData.startsWith('https') ? https : http;
            const request = protocol.get(imageData, (response) => {
                let chunks = [];
                response.on('data', (chunk) => chunks.push(chunk));
                response.on('end', () => {
                    try {
                        const buffer = Buffer.concat(chunks);
                        const img = nativeImage.createFromBuffer(buffer);
                        const resized = img.resize({ width: 16, height: 16 });
                        // Устанавливаем иконку только если этот запрос актуален
                        if (currentTrayRequest === request) {
                            tray.setImage(resized);
                            currentTrayRequest = null;
                        }
                    } catch (err) {
                        console.log('Ошибка обработки картинки:', err);
                        if (defaultIcon) tray.setImage(defaultIcon);
                        currentTrayRequest = null;
                    }
                });
                response.on('error', () => {
                    if (currentTrayRequest === request) {
                        if (defaultIcon) tray.setImage(defaultIcon);
                        currentTrayRequest = null;
                    }
                });
            });
            request.on('error', () => {
                if (currentTrayRequest === request) {
                    if (defaultIcon) tray.setImage(defaultIcon);
                    currentTrayRequest = null;
                }
            });
            currentTrayRequest = request;
            return;
        }
        
        // Неизвестный формат
        if (defaultIcon) tray.setImage(defaultIcon);
        
    } catch (err) {
        console.log('Ошибка установки иконки трея:', err);
        if (defaultIcon) tray.setImage(defaultIcon);
    }
}

// IPC для получения обложки из renderer
ipcMain.on('update-artwork-for-tray', (event, imageData) => {
    updateTrayWithArtwork(imageData);
});


// ========== MEDIA WATCHER (media_watcher.exe -> stdout, JSON по строкам) ==========
let mediaWatcherProcess = null;
let mediaWatcherStopping = false;

// Последнее известное состояние (хранится в памяти, файлов больше нет)
const mediaState = {
    title: '', artist: '', album: '', is_playing: false,
    source_pid: 0, source_name: '', source_path: '',
    is_own_source: false,   // true — играет само приложение (electron в dev / musichub в сборке)
    timeline: null,         // { position_ms, start_ms, end_ms, min_seek_ms, max_seek_ms, updated_ms }
    cover: null, coverBase64: null, coverHash: '', coverMime: 'image/jpeg'
};

// Источник — это само приложение? В dev это electron.exe, в сборке — MusicHub.exe.
// Сначала точные признаки (pid / путь к exe), потом имя процесса.
function isOwnMediaSource() {
    if (!mediaState.source_pid) return false;
    if (mediaState.source_pid === process.pid) return true;
    const srcPath = (mediaState.source_path || '').toLowerCase();
    if (srcPath && srcPath === (process.execPath || '').toLowerCase()) return true;
    const expectedName = app.isPackaged ? 'musichub' : 'electron';
    return (mediaState.source_name || '').toLowerCase() === expectedName;
}

// Текущая позиция трека (мс) с экстраполяцией между событиями watcher'а
function getMediaPositionMs() {
    const tl = mediaState.timeline;
    if (!tl) return 0;
    let pos = tl.position_ms;
    if (mediaState.is_playing) pos += Date.now() - tl.updated_ms;
    if (tl.end_ms > tl.start_ms) pos = Math.min(Math.max(pos, tl.start_ms), tl.end_ms);
    return pos;
}

// Discord: обновляем статус после паузы/перемотки, но не чаще раза в ~1.5 с
// и только если таймстемпы реально разошлись (иначе упрёмся в лимит Discord)
let discordRefreshTimer = null;
let lastDiscordStartMs = 0;
let lastDiscordPlaying = null;
function scheduleDiscordRefresh() {
    if (!rpc || !rpcEnabled) return;
    clearTimeout(discordRefreshTimer);
    discordRefreshTimer = setTimeout(() => {
        const start = mediaState.is_playing && mediaState.timeline ? Date.now() - getMediaPositionMs() : 0;
        if (mediaState.is_playing === lastDiscordPlaying && Math.abs(start - lastDiscordStartMs) < 2000) return;
        updateDiscordPresence(global.currentTrackInfo);
    }, 1500);
}

let lastSourceWarnKey = '';

function resetMediaState() {
    mediaState.title = ''; mediaState.artist = ''; mediaState.album = '';
    mediaState.is_playing = false;
    mediaState.source_pid = 0; mediaState.source_name = ''; mediaState.source_path = '';
    mediaState.is_own_source = false;
    mediaState.timeline = null;
    mediaState.cover = null; mediaState.coverBase64 = null;
    mediaState.coverHash = ''; mediaState.coverMime = 'image/jpeg';
    syncTrayIconWithPlayback();   // сессии нет — иконка трея снова стандартная
}

// ========== OBS-ОВЕРЛЕЙ (тот же порт 3456, SSE) ==========
const overlayClients = new Set();
const apiClients = new Set();

function overlayState() {
    return {
        title: mediaState.title,
        artist: mediaState.artist,
        album: mediaState.album,
        is_playing: mediaState.is_playing,
        cover: mediaState.cover && mediaState.coverHash ? `/artwork?v=${mediaState.coverHash}` : '',
        progress_ms: mediaState.timeline ? getMediaPositionMs() : 0,
        duration_ms: mediaState.timeline ? Math.max(0, mediaState.timeline.end_ms - mediaState.timeline.start_ms) : 0
    };
}

function overlaySend(res, state) {
    try { res.write(`event: state\ndata: ${JSON.stringify(state)}\n\n`); }
    catch (e) { overlayClients.delete(res); }
}

function overlayBroadcast() {
    if (overlayClients.size === 0) return;
    const state = overlayState();
    for (const res of overlayClients) overlaySend(res, state);
}

function apiBroadcast(event, payload) {
    if (apiClients.size === 0) return;
    const msg = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const res of apiClients) {
        try { res.write(msg); } catch { apiClients.delete(res); }
    }
}

// Пинг, чтобы соединение не считалось мёртвым
setInterval(() => {
    for (const res of overlayClients) {
        try { res.write(': ping\n\n'); } catch (e) { overlayClients.delete(res); }
    }
}, 25000).unref();

setInterval(() => {
    if (overlayClients.size === 0) return;
    if (!mediaState.is_playing || !mediaState.timeline) return;
    overlayBroadcast();
}, 1000).unref();


function sendToRenderer(channel, payload) {
    try {
        if (win && !win.isDestroyed() && !win.webContents.isDestroyed()) {
            win.webContents.send(channel, payload);
        }
    } catch (e) { /* окно закрывается */ }
}

// Названия, которые не считаются треком (не засоряем Discord, API, оверлей и мобильный интерфейс).
// Яндекс Музыка при открытии отдаёт системе заголовок страницы как «трек».
const IGNORED_MEDIA_TITLES = [
    _t('main.poisk_muzyki_podkastov_i_audioknig')
];
function isIgnoredMediaTitle(title) {
    const t = String(title || '').toLowerCase();
    return IGNORED_MEDIA_TITLES.some(x => t.includes(x.toLowerCase()));
}

function handleWatcherMessage(msg) {
    switch (msg.type) {
        case 'info': {
            if (isIgnoredMediaTitle(msg.title)) return;   // это заголовок страницы, а не трек
            // Позицию при смене play/pause фиксируем, пока состояние ещё старое
            const frozenPos = getMediaPositionMs();
            const wasPlaying = mediaState.is_playing;

            mediaState.title = msg.title || '';
            mediaState.artist = msg.artist || '';
            mediaState.album = msg.album || '';
            mediaState.is_playing = !!msg.is_playing;
            mediaState.source_pid = msg.source_pid || 0;
            mediaState.source_name = msg.source_name || '';
            mediaState.source_path = msg.source_path || '';
            mediaState.is_own_source = isOwnMediaSource();

            apiBroadcast('info', {
                title: mediaState.title, artist: mediaState.artist, album: mediaState.album,
                is_playing: mediaState.is_playing, is_own_source: mediaState.is_own_source
            });

            if (wasPlaying !== mediaState.is_playing) syncTrayIconWithPlayback();
            if (wasPlaying !== mediaState.is_playing && mediaState.timeline) {
                if (!mediaState.is_playing) mediaState.timeline.position_ms = frozenPos;  // пауза: замораживаем
                mediaState.timeline.updated_ms = Date.now();                              // play: отсчёт заново
                scheduleDiscordRefresh();
            }

            // Если источник не определился — статистика для него писаться не будет
            const warnKey = `${mediaState.source_pid}|${mediaState.title}`;
            if (!mediaState.source_pid && mediaState.title && warnKey !== lastSourceWarnKey) {
                lastSourceWarnKey = warnKey;
                console.log('⚠️ Источник музыки не определён (source_pid=0): статистика не засчитывается');
            }

            sendToRenderer('media-info', {
                title: mediaState.title, artist: mediaState.artist,
                album: mediaState.album, is_playing: mediaState.is_playing,
                source_pid: mediaState.source_pid,
                source_name: mediaState.source_name,
                source_path: mediaState.source_path,
                is_own_source: mediaState.is_own_source
            });
            break;
        }

        case 'timeline': {
            // Тики .NET (100 нс) -> миллисекунды. updated — UtcTicks, переводим в Unix ms.
            const T = 10000, UNIX_EPOCH_TICKS = 621355968000000000;
            mediaState.timeline = {
                position_ms: msg.position / T,
                start_ms: msg.start / T,
                end_ms: msg.end / T,
                min_seek_ms: msg.min_seek / T,
                max_seek_ms: msg.max_seek / T,
                // Плеер не сообщил время обновления -> считаем, что позиция актуальна сейчас
                updated_ms: msg.updated > UNIX_EPOCH_TICKS ? (msg.updated - UNIX_EPOCH_TICKS) / T : Date.now()
            };
            sendToRenderer('media-timeline', mediaState.timeline);
            scheduleDiscordRefresh();
            apiBroadcast('timeline', mediaState.timeline);
            return;   // частые события: overlayBroadcast() ниже не дёргаем
        }

        case 'cover': {
            if (msg.data) {
                mediaState.cover = Buffer.from(msg.data, 'base64');
                mediaState.coverBase64 = msg.data;
                mediaState.coverMime = (mediaState.cover[0] === 0x89) ? 'image/png' : 'image/jpeg';
            } else {
                mediaState.cover = null;
                mediaState.coverBase64 = null;
            }
            mediaState.coverHash = msg.hash || '';
            updateCurrentArtwork();
            // Мобильный интерфейс: лёгкая ссылка вместо base64, версия = хеш (кеш не мешает)
            currentMobileStatus.artwork = mediaState.coverHash && mediaState.cover
                ? `/artwork?v=${mediaState.coverHash}` : '';
            try { broadcastMobileStatus(); } catch (e) {}
            sendToRenderer('media-cover', {
                hash: mediaState.coverHash,
                data: mediaState.coverBase64,
                mime: mediaState.coverMime
            });
            break;
        }

        case 'hotkeys-status': {
            const wasActive = watcherHotkeysActive;
            watcherHotkeysActive = !!msg.hook;
            console.log(`⌨️ Горячие клавиши в C#: ${watcherHotkeysActive ? 'работают' : 'недоступны, запасной путь Electron'}`,
                msg.registered || [], msg.failed || []);
            if (Array.isArray(msg.failed) && msg.failed.length) sendToRenderer('hotkeys-failed', msg.failed);
            if (wasActive !== watcherHotkeysActive && currentHotkeysMap) registerAllHotkeys(currentHotkeysMap);
            return;
        }

        case 'hotkey': {
            if (!isHotkeyOn(msg.action)) return;
            if (msg.handled) {
                // Медиа-команду C# уже выполнил сам, интерфейсу нужна только обратная связь
                sendToRenderer('hotkey-handled', { action: msg.action, ok: !!msg.ok });
            } else {
                // Громкость двигает ползунок в самом приложении
                sendToRenderer('hotkey-pressed', msg.action);
            }
            return;
        }

        case 'media-result': {
            const done = pendingMediaCmds.get(msg.id);
            if (done) done(!!msg.ok);
            return;
        }

        case 'clear':
            resetMediaState();
            updateCurrentArtwork();
            sendToRenderer('media-clear', null);
            break;
    }
    overlayBroadcast();
}

function getWatcherPath() {
    return app.isPackaged
        ? path.join(process.resourcesPath, 'media_watcher.exe')
        : path.join(__dirname, 'media_watcher.exe');
}

function startMediaWatcher() {
    if (mediaWatcherStopping || mediaWatcherProcess) return;

    const exePath = getWatcherPath();
    if (!fs.existsSync(exePath)) {
        console.log('❌ MediaInfoWatcher не найден:', exePath);
        return;
    }
    console.log('✅ Starting MediaInfoWatcher:', exePath);

    const appAumid = app.isPackaged ? 'com.musichub.app' : 'electron';
    
    const child = spawn(exePath, [String(process.pid)], { windowsHide: true });
    mediaWatcherProcess = child;

    const rl = require('readline').createInterface({ input: child.stdout });
    rl.on('line', (line) => {
        let msg;
        try { msg = JSON.parse(line); } catch { return; }
        try { handleWatcherMessage(msg); } catch (e) { console.error('Watcher msg error:', e); }
    });

    child.stderr.on('data', (d) => console.error('⚠️ Watcher stderr:', d.toString()));
    child.stdin.on('error', () => {});
    syncWatcherHotkeys();   // watcher (пере)запущен - отдаём ему привязки

    child.on('close', (code) => {
        console.log('💀 Watcher exited with code:', code);
        if (mediaWatcherProcess === child) mediaWatcherProcess = null;
        for (const done of [...pendingMediaCmds.values()]) done(null);   // ждущие команды уходят на запасной путь
        if (watcherHotkeysActive) {
            watcherHotkeysActive = false;
            if (currentHotkeysMap) registerAllHotkeys(currentHotkeysMap);   // возвращаем клавиши Electron
        }
        resetMediaState();
        sendToRenderer('media-clear', null);
        overlayBroadcast();
        if (!mediaWatcherStopping) setTimeout(startMediaWatcher, 3000);
    });
}

function stopMediaWatcher() {
    mediaWatcherStopping = true;
    try { mediaWatcherProcess?.kill(); } catch {}
    mediaWatcherProcess = null;
}

// ============================================================
// МЕДИА-ФАЙЛЫ, ПРОТОКОЛ, ГРОМКОСТЬ WEBVIEW И IPC МЕДИА
// ============================================================

function getMediaFilesPath() {
    if (app.isPackaged) {
        return app.getPath('userData');  // %APPDATA%/MusicHub
    } else {
        return __dirname;  // Папка с проектом
    }
}

function registerProtocol() {
    // Определяем путь к исполняемому файлу
    let exePath;
    if (app.isPackaged) {
        // В собранном приложении
        exePath = process.execPath;
    } else {
        // В разработке
        exePath = process.execPath;
    }
    
    // Регистрируем протокол musichub://
    const succeeded = app.setAsDefaultProtocolClient('musichub', exePath);
    console.log(`📌 Регистрация протокола musichub: ${succeeded ? 'успешно' : 'ошибка'}`);
}

function setAllWebviewsVolume(volume) {
    if (!win || win.isDestroyed()) return;
    
    // Получаем все webview через mainWindow
    const webContents = win.webContents;
    
    // Отправляем команду в renderer
    if (webContents && !webContents.isDestroyed()) {
        webContents.send('global-set-volume', volume);
    }
}

// IPC обработчик
ipcMain.on('set-all-webviews-volume', (event, volume) => {
    setAllWebviewsVolume(volume);
});

ipcMain.on('open-musichub-url', (event, url) => {
    if (win && !win.isDestroyed()) {
        win.webContents.send('open-external-url', url);
    }
});

function getMediaFromFiles() {
    if (!mediaState.title) return null;
    const info = {
        title: mediaState.title, artist: mediaState.artist, album: mediaState.album,
        is_playing: mediaState.is_playing, cover_hash: mediaState.coverHash,
        source_pid: mediaState.source_pid, source_name: mediaState.source_name,
        source_path: mediaState.source_path,
        is_own_source: mediaState.is_own_source,
        timeline: mediaState.timeline
    };
    if (mediaState.coverBase64) info.artwork_base64 = mediaState.coverBase64;
    return info;
}

ipcMain.on('set-master-volume', (event, volume) => {
    // Пересылаем во все webview
    const webviews = win.webContents;
    // Отправляем команду во все webview
    win.webContents.send('global-volume-change', volume);
});

ipcMain.handle('set-system-volume', async (event, volumePercent) => {
    if (require('fs').existsSync(nircmdPath)) {
        const safePercent = Math.max(1, Math.min(100, Number(volumePercent) || 1)); // не ниже 1%
        const value = Math.round(safePercent * 655.35); // 0-65535
        exec(`"${nircmdPath}" changesysvolume ${value}`, (err, stdout, stderr) => {
            if (err) console.log('Ошибка nircmd:', err);
        });
        return { success: true };
    }
    return { success: false };
});

ipcMain.handle('get-system-volume', async () => {
    try {
        const volume = await getVolume();
        return { success: true, volume };
    } catch (err) {
        return { success: false, error: err.message };
    }
});


ipcMain.handle('get-artwork-from-server', async () => mediaState.coverBase64 || null);
// IPC для renderer
ipcMain.handle('get-media-from-files', async () => {
    console.log('📥 Запрос из renderer в', new Date().toLocaleTimeString());
    const result = getMediaFromFiles();
    
    // ПРОВЕРЯЕМ, ЧТО ВОЗВРАЩАЕТСЯ
    if (result && result.artwork_base64) {
        console.log('✅ artwork_base64 есть, длина:', result.artwork_base64.length);
    } else {
        console.log('❌ artwork_base64 ОТСУТСТВУЕТ');
    }
    
    return result;
});

// Совместимость: то же самое, что get-media-from-files
ipcMain.handle('get-windows-media-info', async () => getMediaFromFiles());

ipcMain.handle('media-seek', async (event, positionMs) => {
    const child = mediaWatcherProcess;
    const ms = Number(positionMs);
    if (!child || !child.stdin || child.stdin.destroyed || !Number.isFinite(ms) || ms < 0) {
        console.log('❌ media-seek: watcher недоступен');
        return false;
    }
    try {
        child.stdin.write(JSON.stringify({ cmd: 'seek', position: Math.round(ms * 10000) }) + '\n');
        console.log(`📤 media-seek отправлен: ${Math.round(ms)} мс`);
        // Возвращаем null: «команда отправлена, результат неизвестен».
        // Renderer решит по следующему timeline, сработало ли.
        return null;
    } catch (e) {
        console.error('media-seek error:', e);
        return false;
    }
});

ipcMain.handle('media-get-state', async () => ({
    is_playing: !!mediaState.is_playing,
    is_own_source: !!mediaState.is_own_source,
    has_timeline: !!mediaState.timeline,
    position_ms: mediaState.timeline ? getMediaPositionMs() : 0
}));

// ============================================================
// ЛОКАЛЬНЫЕ СЕРВЕРЫ: ОБЛОЖКА, HTTP API, SSE
// ============================================================

// Запускаем при старте
app.whenReady().then(() => {
    loadHotkeyEnabled();
    startVolumeController();
    startMediaWatcher();
    registerProtocol();
        setTimeout(() => {
        initPlugins();
    }, 1500);
});



// В startArtworkServer() - сервер должен читать из папки musichub
// ============================================================
// MCP: мост к renderer (промисы с тайм-аутом) и сам обработчик
// ============================================================
const mcpPending = new Map();
let mcpReqCounter = 0;
ipcMain.on('mcp-renderer-result', (event, payload) => {
    if (!payload || !mcpPending.has(payload.id)) return;
    const { resolve } = mcpPending.get(payload.id);
    mcpPending.delete(payload.id);
    resolve(payload);
});
function mcpAskRenderer(type, data, timeoutMs) {
    return new Promise((resolve) => {
        if (!win || win.isDestroyed()) return resolve({ ok: false, error: 'Окно приложения недоступно' });
        const id = ++mcpReqCounter;
        const timer = setTimeout(() => { mcpPending.delete(id); resolve({ ok: false, error: 'Тайм-аут renderer' }); }, timeoutMs || 30000);
        mcpPending.set(id, { resolve: (p) => { clearTimeout(timer); resolve(p); } });
        win.webContents.send('mcp-request', { id, type, data });
    });
}

function execAsyncSafe(file, args) {
    return new Promise((resolve) => {
        try { exec(path.join(__dirname, file) + ' ' + args.join(' '), () => resolve(true)); }
        catch { resolve(false); }
    });
}

const mcpHandler = createMcpHandler({
    serverName: 'musichub',
    serverVersion: APP_VERSION,
    isAllowed: mcpIsAllowed,
    log: mcpLog,
    confirm: async (info) => {
        if (!mcpState.confirmExternal) return true;
        const answer = await mcpAskRenderer('confirm', info, 120000);
        return !!(answer && answer.ok && answer.result === true);
    },
    getSetting: async (key) => {
        const peer = await mcpAskRenderer('get-setting', { key });
        if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
        return peer.result;
    },
    setSetting: async (key, value) => {
        const peer = await mcpAskRenderer('set-setting', { key, value });
        if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
        return peer.result;
    },
    actions: {
        get_now_playing: async () => ({
            title: mediaState.title, artist: mediaState.artist, album: mediaState.album,
            is_playing: mediaState.is_playing,
            source_name: mediaState.source_name, source_pid: mediaState.source_pid,
            position_ms: mediaState.timeline ? getMediaPositionMs() : 0,
            duration_ms: mediaState.timeline ? Math.max(0, mediaState.timeline.end_ms - mediaState.timeline.start_ms) : 0,
            active_tab: activeTab, service: currentMobileStatus.service || activeTab
        }),
        get_history: async (args) => {
            const peer = await mcpAskRenderer('get-history', { limit: args.limit });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        get_stats: async () => {
            const peer = await mcpAskRenderer('get-stats', {});
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        get_services: async () => {
            const peer = await mcpAskRenderer('get-services', {});
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        get_audio_devices: async () => {
            try {
                const devices = await (await fetch('http://localhost:9876/audio-devices')).json();
                return { devices };
            } catch (e) { throw new Error('VolumeController недоступен: ' + e.message); }
        },
        playback_toggle: async () => { await sendMediaCommand('playpause'); return { ok: true, action: 'toggle' }; },
        playback_set: async (args) => {
            const action = String(args.action || '').toLowerCase();
            if (action !== 'play' && action !== 'pause') throw new Error('playback_set: нужен action "play" или "pause"');
            const peer = await mcpAskRenderer('page-click', { action: action, service: args.service });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        page_snapshot: async (args) => {
            const peer = await mcpAskRenderer('page-snapshot', {
                service: args.service, max_elements: args.max_elements, query: args.query
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        page_find: async (args) => {
            const peer = await mcpAskRenderer('page-find', {
                query: args.query, service: args.service, max_results: args.max_results
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        page_click: async (args) => {
            const peer = await mcpAskRenderer('page-click', {
                action: args.action, selector: args.selector, text: args.text,
                aria_label: args.aria_label, index: args.index, service: args.service
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        page_type: async (args) => {
            const peer = await mcpAskRenderer('page-type', {
                text: args.text, selector: args.selector, placeholder: args.placeholder,
                aria_label: args.aria_label, submit: args.submit, service: args.service
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        page_scroll: async (args) => {
            const peer = await mcpAskRenderer('page-scroll', {
                direction: args.direction, y: args.y, amount: args.amount, service: args.service
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        playback_next: async () => { await sendMediaCommand('next'); return { ok: true, action: 'next' }; },
        playback_prev: async () => { await sendMediaCommand('previous'); return { ok: true, action: 'prev' }; },
        playback_stop: async () => { await sendMediaCommand('stop'); return { ok: true, action: 'stop' }; },
        playback_volume: async (args) => {
            const mode = String(args.mode || 'set');
            if (mode === 'mute') { await execAsyncSafe('nircmd.exe', ['mute', 'master']); return { ok: true, muted: true }; }
            if (mode === 'unmute') { await execAsyncSafe('nircmd.exe', ['unmute', 'master']); return { ok: true, muted: false }; }
            if (mode === 'set') {
                const v = Math.max(0, Math.min(100, Number(args.value) || 0));
                const peer = await mcpAskRenderer('set-volume', { percent: v });
                if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
                return peer.result;
            }
            if (mode === 'up' || mode === 'down') {
                const delta = Number(args.value) || 10;
                let cur = null;
                try { const r = await getVolume(); if (typeof r === 'number') cur = r; } catch {}
                if (cur === null) throw new Error('Не удалось прочитать текущую громкость');
                const next = Math.max(0, Math.min(100, cur + (mode === 'up' ? Math.abs(delta) : -Math.abs(delta))));
                const peer = await mcpAskRenderer('set-volume', { percent: next });
                if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
                return peer.result;
            }
            throw new Error('Неизвестный mode громкости: ' + mode);
        },
        playback_seek: async (args) => {
            if (args.position_sec !== undefined && Number.isFinite(Number(args.position_sec))) {
                const sec = Math.max(0, Number(args.position_sec));
                sendToRenderer('mobile-seek', sec);
                return { ok: true, position_sec: sec };
            }
            if (args.delta_sec !== undefined && Number.isFinite(Number(args.delta_sec))) {
                const delta = Number(args.delta_sec);
                sendToRenderer('mobile-seek-by', delta);
                return { ok: true, delta_sec: delta };
            }
            throw new Error('Нужен position_sec или delta_sec');
        },
        switch_service: async (args) => {
            const service = String(args.service || '').trim();
            if (!service) throw new Error('Не указан service');
            const peer = await mcpAskRenderer('switch-service', { service });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        window_always_on_top: async (args) => {
            const enabled = !!args.enabled;
            if (!win || win.isDestroyed()) throw new Error('Окно недоступно');
            if (enabled) { win.setAlwaysOnTop(true, 'screen-saver'); win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true }); }
            else { win.setAlwaysOnTop(false); win.setVisibleOnAllWorkspaces(false); }
            sendToRenderer('mcp-always-on-top-changed', enabled);
            return { ok: true, alwaysOnTop: enabled };
        },
        open_url_in_app: async ({ url }) => {
            sendToRenderer('open-external-url', url);
            return { ok: true, openedInApp: url };
        },
        open_url_in_browser: async ({ url }) => {
            await shell.openExternal(url);
            return { ok: true, openedInBrowser: url };
        },
        set_theme: async (args) => {
            const peer = await mcpAskRenderer('set-theme', { theme: String(args.theme || '') });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        set_zoom: async (args) => {
            const zoom = Math.max(0.5, Math.min(2, Number(args.zoom) || 1));
            const peer = await mcpAskRenderer('set-zoom', { zoom });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        },
        set_visualization: async (args) => {
            const peer = await mcpAskRenderer('set-visualization', {
                mode: args.mode !== undefined ? String(args.mode) : undefined,
                sensitivity: args.sensitivity !== undefined ? Number(args.sensitivity) : undefined
            });
            if (!peer.ok) throw new Error(peer.error || 'renderer недоступен');
            return peer.result;
        }

    }
});

function startArtworkServer() {
    const PORT = 3456;
    
    httpServer = http.createServer((req, res) => {
        const url = req.url.split('?')[0];
        
        if (url === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="2">
    <style>body{margin:0;background:#000}img{width:100%;height:100%;object-fit:contain}</style>
</head>
<body>
    <img id="artwork" src="/artwork">
    <script>
        setInterval(() => {
            document.getElementById('artwork').src = '/artwork?t=' + Date.now();
        }, 2000);
    </script>
</body>
</html>`);
        }
        else if (url === '/artwork') {
            // Обложка берётся из памяти
            if (mediaState.cover) {
                res.writeHead(200, {
                    'Content-Type': mediaState.coverMime,
                    'Cache-Control': 'no-store',
                    'ETag': mediaState.coverHash
                });
                res.end(mediaState.cover);
            } else {
                // Заглушка
                const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1"><path d="M3 10H21M7 15H11M7 4V20M17 4V20"/></svg>';
                res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
                res.end(svg);
            }
        }
        else if (url === '/overlay') {
            try {
                const html = fs.readFileSync(path.join(__dirname, 'overlay.html'));
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
                res.end(html);
            } catch (e) {
                res.writeHead(500);
                res.end('overlay.html not found');
            }
        }

// ========== MCP ENDPOINT ==========
else if (url === '/mcp') {
    if (!mcpState.enabled) {
        res.writeHead(503, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'MCP выключен в настройках MusicHub' } }));
    }
    const auth = String(req.headers.authorization || '');
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    const xKey = String(req.headers['x-api-key'] || '');
    if (token !== mcpToken() && xKey !== mcpToken()) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Unauthorized' } }));
    }
    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ name: 'musichub-mcp', status: 'ok', enabled: true }));
    }
    if (req.method !== 'POST') {
        res.writeHead(405);
        return res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Method Not Allowed' } }));
    }
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1e6) req.destroy(); });
    req.on('end', async () => {
        let payload;
        try { payload = JSON.parse(body || '{}'); } catch {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }));
        }
        const result = await mcpHandler.handle(payload);
        if (result === null) { res.writeHead(202); return res.end(); }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        return res.end(JSON.stringify(result));
    });
}
// ========== /api/status ==========
else if (url === '/api/status') {
    if (req.headers['x-api-key'] !== API_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Unauthorized' }));
    }
    if (req.method !== 'GET') {
        res.writeHead(405);
        return res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    }
    const payload = {
        title: mediaState.title,
        artist: mediaState.artist,
        album: mediaState.album,
        is_playing: mediaState.is_playing,
        is_own_source: mediaState.is_own_source,
        source_pid: mediaState.source_pid,
        source_name: mediaState.source_name,
        timeline: mediaState.timeline,
        position_ms: mediaState.timeline ? getMediaPositionMs() : 0,
        duration_ms: mediaState.timeline ? Math.max(0, mediaState.timeline.end_ms - mediaState.timeline.start_ms) : 0,
        cover: mediaState.coverHash ? `/artwork?v=${mediaState.coverHash}` : ''
    };
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify(payload));
}

// ========== /api/control ==========
else if (url === '/api/control') {
    if (req.headers['x-api-key'] !== API_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Unauthorized' }));
    }
    if (req.method !== 'POST') {
        res.writeHead(405);
        return res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    }
    
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1e6) req.destroy(); });
    req.on('end', async () => {
        let data = {};
        try { data = JSON.parse(body || '{}'); } catch { /* пусто */ }
        
        const action = String(data.action || '').toLowerCase();
        try {
            const actionMap = {
                play: 'playpause', pause: 'playpause', toggle: 'playpause',
                next: 'next', prev: 'previous', previous: 'previous', stop: 'stop'
            };
            
            if (actionMap[action]) {
                if (win && !win.isDestroyed()) {
                    win.webContents.send('api-control', { action: actionMap[action] });
                }
            } else if (action === 'seek') {
                const ms = Number(data.position);
                if (!Number.isFinite(ms) || ms < 0) throw new Error('bad position');
                if (win && !win.isDestroyed()) {
                    win.webContents.send('mobile-seek', ms / 1000);
                }
            } else {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: 'unknown action', action }));
            }
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ success: true, action }));
        } catch (e) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ success: false, error: e.message }));
        }
    });
}

// ========== /api/devices ==========
else if (url === '/api/devices') {
    if (req.headers['x-api-key'] !== API_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Unauthorized' }));
    }
    fetch('http://localhost:9876/audio-devices')
        .then(r => r.json())
        .then(data => {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(data));
        })
        .catch(e => {
            res.writeHead(502, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: _t('main.volumecontroller_nedostupen'), detail: e.message }));
        });
}

// ========== /api/events (SSE) ==========
else if (url === '/api/events') {
    if (req.headers['x-api-key'] !== API_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Unauthorized' }));
    }
    res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-store',
        'Connection': 'keep-alive',
        'X-Accel-Buffering': 'no'
    });
    res.write('retry: 2000\n\n');
    const client = res;
    apiClients.add(client);
    client.write(`event: status\ndata: ${JSON.stringify({
        title: mediaState.title, artist: mediaState.artist, is_playing: mediaState.is_playing
    })}\n\n`);
    req.on('close', () => apiClients.delete(client));
}


        else if (url === '/overlay/events') {
            res.writeHead(200, {
                'Content-Type': 'text/event-stream; charset=utf-8',
                'Cache-Control': 'no-store',
                'Connection': 'keep-alive',
                'X-Accel-Buffering': 'no'
            });
            res.write('retry: 2000\n\n');
            overlayClients.add(res);
            overlaySend(res, overlayState());          // сразу текущее состояние
            req.on('close', () => overlayClients.delete(res));
        }
        else {
            res.writeHead(404);
            res.end();
        }
    });
    
    httpServer.listen(PORT, '127.0.0.1', () => {
        console.log(`✅ Artwork server: http://127.0.0.1:${PORT}/`);
    });
}



// ============================================================
// ОКНО ОБЛОЖКИ
// ============================================================

function updateCurrentArtwork() {
    if (mediaState.coverBase64) {
        currentArtworkBase64 = mediaState.coverBase64;
        currentArtworkUrl = `data:${mediaState.coverMime};base64,${mediaState.coverBase64}`;
    } else {
        currentArtworkBase64 = null;
        currentArtworkUrl = null;
    }
}

let artworkWindow = null;

function getOrCreateArtworkWindow() {
    if (artworkWindow && !artworkWindow.isDestroyed()) return artworkWindow;
    artworkWindow = new BrowserWindow({
        width: 400,
        height: 400,
        show: false,
        webPreferences: { nodeIntegration: false, contextIsolation: true }
    });
    artworkWindow.loadURL('http://127.0.0.1:3456/');
    artworkWindow.on('closed', () => { artworkWindow = null; });
    return artworkWindow;
}

ipcMain.on('reload-artwork-page', () => {
    const win = getOrCreateArtworkWindow();
    win.reload();
});

// ========== IPC HANDLERS ==========


ipcMain.on('window-ctrl', (e, cmd) => {
    if (!win || win.isDestroyed()) return;
    if (cmd === 'min') win.minimize();
    if (cmd === 'max') win.isMaximized() ? win.unmaximize() : win.maximize();
    if (cmd === 'close') win.hide();
});

ipcMain.handle('get-start-minimized', () => startMinimizedFlag);

ipcMain.on('set-start-minimized', (e, value) => {
    startMinimizedFlag = value;
    try {
        let config;
        if (win && !win.isDestroyed()) {
            const bounds = win.getBounds();
            config = {
                width: bounds.width,
                height: bounds.height,
                x: bounds.x,
                y: bounds.y,
                activeTab: activeTab,
                theme: theme,
                startMinimized: startMinimizedFlag
            };
        } else {
            config = {
                width: 1300,
                height: 850,
                activeTab: 'yandex',
                theme: 'dark',
                startMinimized: startMinimizedFlag
            };
        }
        fs.writeFileSync(configPath, JSON.stringify(config));
    } catch (err) {}
});

ipcMain.on('toggle-mini', (e, isMini) => {
    if (!win || win.isDestroyed()) return;
    const config = loadConfig();
    if (isMini) {
        const bounds = win.getBounds();
        global.savedNormalBounds = bounds;
        win.setBounds({ width: 420, height: 550, x: bounds.x, y: bounds.y });
        win.setAlwaysOnTop(true);
        win.setResizable(false);
    } else {
        const bounds = global.savedNormalBounds || config;
        win.setBounds({ width: bounds.width, height: bounds.height, x: bounds.x, y: bounds.y });
        win.setAlwaysOnTop(false);
        win.setResizable(true);
    }
});

ipcMain.handle('open-external', async (event, url) => {
    shell.openExternal(url);
});

// ============================================================
// ОБНОВЛЕНИЕ ПРИЛОЖЕНИЯ: скачивание последнего .exe и установка
// ============================================================
let updateDownloadInProgress = false;

// Прямой URL на установщик MusicHub.Setup.{version}.exe.
// Воркер отдаёт страницу releases/latest, а GitHub API может быть
// недоступен (приватный репозиторий) — поэтому пробуем цепочку вариантов.
function resolveInstallerUrl(preferredUrl, version) {
    const candidates = [];
    const seen = new Set();
    const push = (u) => {
        if (u && !seen.has(u)) { seen.add(u); candidates.push(u); }
    };
    const addDerived = (base) => {
        if (!base || !version) return;
        const clean = String(base).replace(/\/+$/, '');
        if (clean.endsWith('.exe')) { push(clean); return; }
        if (clean.includes('/releases/latest')) {
            push(clean.replace('/releases/latest', `/download/v${version}/MusicHub.Setup.${version}.exe`));
            push(clean.replace('/releases/latest', `/download/${version}/MusicHub.Setup.${version}.exe`));
        }
        push(`https://github.com/Mamba1230/MusicHub/releases/download/v${version}/MusicHub.Setup.${version}.exe`);
        push(`https://github.com/Mamba1230/MusicHub/releases/download/${version}/MusicHub.Setup.${version}.exe`);
    };
    addDerived(preferredUrl);
    // последний шанс — страница релизов (откроется в браузере, см. fallback ниже)
    push(preferredUrl && String(preferredUrl).includes('github.com') ? String(preferredUrl) : 'https://github.com/Mamba1230/MusicHub/releases/latest');
    return candidates;
}

function probeUrl(url) {
    return new Promise((resolve) => {
        try {
            const req = https.request(url, { method: 'GET', headers: { 'User-Agent': 'MusicHub-Updater' } }, (res) => {
                const ok = res.statusCode >= 200 && res.statusCode < 400;
                res.resume();
                resolve(ok);
                req.destroy();
            });
            req.on('error', () => resolve(false));
            req.setTimeout(15000, () => { req.destroy(); resolve(false); });
            req.end();
        } catch (e) { resolve(false); }
    });
}

function downloadToFile(url, destPath, onProgress) {
    return new Promise((resolve, reject) => {
        const doGet = (currentUrl, redirects) => {
            const req = https.get(currentUrl, { headers: { 'User-Agent': 'MusicHub-Updater' } }, (res) => {
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    res.resume();
                    if (redirects > 10) return reject(new Error('Too many redirects'));
                    const next = new URL(res.headers.location, currentUrl).toString();
                    return doGet(next, redirects + 1);
                }
                if (res.statusCode !== 200) {
                    res.resume();
                    return reject(new Error('HTTP ' + res.statusCode));
                }
                const total = parseInt(res.headers['content-length'] || '0', 10);
                let received = 0;
                let lastSent = 0;
                const file = fs.createWriteStream(destPath);
                res.on('data', (chunk) => {
                    received += chunk.length;
                    const now = Date.now();
                    if (now - lastSent > 100) {
                        lastSent = now;
                        if (onProgress) onProgress(received, total);
                    }
                });
                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    resolve({ received, total });
                });
                file.on('error', reject);
                res.on('error', reject);
            });
            req.on('error', reject);
            req.setTimeout(60000, () => req.destroy(new Error('Download timeout')));
        };
        doGet(url, 0);
    });
}

ipcMain.handle('download-and-install-update', async (event, preferredUrl, version) => {
    const send = (payload) => {
        try { event.sender.send('update-progress', payload); } catch (e) {}
    };
    if (updateDownloadInProgress) {
        return { success: false, error: 'already-downloading' };
    }
    updateDownloadInProgress = true;
    try {
        const candidates = resolveInstallerUrl(preferredUrl, version);
        // Последний кандидат — страница релизов: её нельзя качать как .exe (придёт HTML).
        // Пробуем только прямые ссылки на установщик, страницу используем как фолбэк.
        const pageUrl = candidates[candidates.length - 1];
        const exeCandidates = candidates.slice(0, -1).filter(u => /\.exe(\?.*)?$/i.test(u));
        let installerUrl = null;
        for (const cand of exeCandidates) {
            if (await probeUrl(cand)) { installerUrl = cand; break; }
        }
        if (!installerUrl) {
            // Не смогли достать прямой .exe — открываем страницу релизов как раньше
            const fallback = pageUrl || 'https://github.com/Mamba1230/MusicHub/releases/latest';
            try { await shell.openExternal(fallback); } catch (e) {}
            return { success: false, fallbackOpened: true, url: fallback };
        }

        const fileName = `MusicHub.Setup.${version || 'latest'}.exe`;
        const destPath = path.join(app.getPath('temp'), 'musichub-update', fileName);
        fs.mkdirSync(path.dirname(destPath), { recursive: true });

        const { received, total } = await downloadToFile(installerUrl, destPath, (done, all) => {
            send({ type: 'downloading', received: done, total: all, percent: all > 0 ? Math.round((done / all) * 100) : 0 });
        });
        if (received < 1024 * 100) {
            return { success: false, error: 'file-too-small' };
        }
        // Проверка сигнатуры PE: настоящий .exe начинается с "MZ".
        // Защита от того, что вместо установщика скачалась HTML-страница.
        try {
            const head = Buffer.alloc(2);
            const fh = fs.openSync(destPath, 'r');
            fs.readSync(fh, head, 0, 2, 0);
            fs.closeSync(fh);
            if (head[0] !== 0x4d || head[1] !== 0x5a) {
                return { success: false, error: 'not-an-executable' };
            }
        } catch (e) {
            return { success: false, error: 'verify-failed' };
        }

        send({ type: 'installing' });
        const child = spawn(destPath, [], { detached: true, stdio: 'ignore', windowsHide: false });
        child.on('error', (err) => console.error('[UPDATE] installer launch error:', err));
        child.unref();
        // Даём установщику стартовать, затем корректно завершаем приложение —
        // NSIS сам закроет остатки при установке поверх.
        setTimeout(() => { try { app.quit(); } catch (e) {} }, 1200);
        return { success: true, path: destPath, bytes: received };
    } catch (err) {
        console.error('[UPDATE] download-and-install-update failed:', err);
        return { success: false, error: String(err && err.message || err) };
    } finally {
        updateDownloadInProgress = false;
    }
});

ipcMain.on('set-autostart', (e, s) => app.setLoginItemSettings({ openAtLogin: s }));

ipcMain.on('update-artwork-url', (event, url, trackInfo) => {
    currentArtworkUrl = url;  // храним URL, не base64
    if (trackInfo) currentTrackInfo = trackInfo;
});

let currentArtworkUrl = null;

// ========== РАСШИРЕНИЯ ==========
async function loadExtensions() {
    if (!fs.existsSync(EXTENSIONS_PATH)) {
        fs.mkdirSync(EXTENSIONS_PATH, { recursive: true });
    }
    const extensions = fs.readdirSync(EXTENSIONS_PATH).filter(f => {
        return fs.statSync(path.join(EXTENSIONS_PATH, f)).isDirectory();
    });
}

ipcMain.handle('open-extension-popup', async (event, extId) => {
    const extensionPath = path.join(EXTENSIONS_PATH, extId);
    const manifestPath = path.join(extensionPath, 'manifest.json');
    if (!fs.existsSync(manifestPath)) throw new Error(_t('main.manifest_ne_nayden'));
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    
    const infoWin = new BrowserWindow({
        width: 400,
        height: 320,
        parent: win,
        modal: false,
        show: false,
        webPreferences: { nodeIntegration: false, contextIsolation: true }
    });
    const infoHtml = `<html><body><h1>${manifest.name}</h1><p>${_t('main.versiya')} ${manifest.version}</p></body></html>`;
    infoWin.loadURL(`data:text/html,${encodeURIComponent(infoHtml)}`);
    infoWin.once('ready-to-show', () => infoWin.show());
    return { success: true };
});

ipcMain.handle('get-extensions', async () => []);
ipcMain.handle('install-extension', async () => ({ success: false, error: _t('main.v_razrabotke') }));
ipcMain.handle('uninstall-extension', async () => false);
ipcMain.handle('install-from-chrome', async () => ({ success: false, error: _t('main.v_razrabotke') }));

// ========== СОЗДАНИЕ ОКНА ==========
function createWindow() {
    const config = loadConfig();
    startMinimizedFlag = config.startMinimized || false;
    
    win = new BrowserWindow({
        width: config.width, 
        height: config.height,
        x: config.x, 
        y: config.y,
        minWidth: 360, 
        minHeight: 420,
        backgroundColor: '#000000',
        frame: false,
        show: false,
        webPreferences: { 
            webviewTag: true, 
            nodeIntegration: false, 
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
            backgroundThrottling: true,
            offscreen: false,
            enableRemoteModule: false,
            devTools: true,
            webSecurity: false,
            spellcheck: false
        }
    });
    
        setTimeout(() => {
        setupWindowHotkeys();
    }, 500);

    // UA задаётся глобально через app.userAgentFallback (см. начало файла).
    // Явно дублируем на сессиях webview на случай, если они созданы раньше.
    ['persist:music', 'persist:custom', 'persist:temp'].forEach(function (part) {
        try { session.fromPartition(part).setUserAgent(MH_USER_AGENT); } catch (e) {}
    });

    win.loadFile('index.html');

    win.webContents.on('will-attach-webview', (event, webPreferences, params) => {
    // Разрешаем автовоспроизведение
    webPreferences.autoplayPolicy = 'no-user-gesture-required';
});
    
    win.webContents.on('will-attach-webview', (event, webPreferences, params) => {
    // Убираем ограничения для webview
    delete webPreferences.preload;
    webPreferences.nodeIntegration = false;
    webPreferences.contextIsolation = true;
    webPreferences.webSecurity = true;
    webPreferences.allowRunningInsecureContent = false;
});

// Глобальный обработчик ошибок
app.on('web-contents-created', (event, contents) => {
    if (contents.getType() === 'webview') {
        contents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
            // Игнорируем ERR_ABORTED (-3) - это обычно редиректы
            if (errorCode === -3) {
                console.log('ℹ️ Webview редирект, игнорируем');
                return;
            }
            console.log('Webview error:', errorCode, errorDescription, validatedURL);
            // Не перезагружаем автоматически, чтобы избежать циклов
        });
    }
});

    win.once('ready-to-show', () => {
        // Показываем или скрываем окно
        if (startMinimizedFlag) {
            win.hide();
        } else {
            win.show();
        }
        
        // Отправляем настройки в renderer
        if (win && !win.isDestroyed()) {
            win.webContents.send('init-active-tab', config.activeTab || 'yandex');
            win.webContents.send('init-theme', config.theme || 'dark');

        }
    });


win.on('close', (e) => {
    // Сохраняем размер и позицию ПЕРЕД скрытием
    const bounds = win.getBounds();
    const config = {
        width: bounds.width,
        height: bounds.height,
        x: bounds.x,
        y: bounds.y,
        activeTab: activeTab,
        theme: theme,
        startMinimized: startMinimizedFlag
    };
    fs.writeFileSync(configPath, JSON.stringify(config));
    
    if (!isQuitting) {
        e.preventDefault();
        win.hide();
        saveConfig();
    }
});


// ========== ПОЛУЧЕНИЕ УСТРОЙСТВ ДЛЯ C# ==========
ipcMain.handle('set-always-on-top', (event, flag) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return { success: false };

    if (flag) {
        // 'screen-saver' — самый высокий уровень, поверх полноэкранных приложений
        win.setAlwaysOnTop(true, 'screen-saver');
        win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    } else {
        win.setAlwaysOnTop(false);
        win.setVisibleOnAllWorkspaces(false);
    }

    console.log(`📌 Always-on-top: ${flag}`);
    return { success: true };
});

ipcMain.handle('get-audio-devices', async () => {
    try {
        // Если у вас есть внешний exe/сервер, который отдаёт устройства — используем его.
        // Пример: HTTP-запрос к локальному серверу VolumeController/CaptureServer
        const response = await fetch('http://localhost:9876/audio-devices');
        if (!response.ok) {
            console.warn('⚠️ Сервер устройств ответил:', response.status);
            return [];
        }
        const devices = await response.json();
        return devices || [];
    } catch (err) {
        console.error('❌ get-audio-devices:', err.message);
        return [];
    }
});

// ========== СОХРАНЕНИЕ НАСТРОЕК АУДИО ==========
ipcMain.handle('set-audio-config', async (event, config) => {
    try {
        const response = await fetch('http://localhost:9876/audio-config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(config),
            signal: AbortSignal.timeout(2000)
        });
        if (response.ok) {
            const result = await response.json();
            return result.success || false;
        }
        return false;
    } catch (error) {
        console.error('Ошибка сохранения настроек:', error);
        return false;
    }
});

// ========== ПОЛУЧЕНИЕ НАСТРОЕК АУДИО ==========
ipcMain.handle('get-audio-config', async () => {
    try {
        const response = await fetch('http://localhost:9876/audio-config', {
            method: 'GET',
            signal: AbortSignal.timeout(2000)
        });
        if (response.ok) {
            return await response.json();
        }
        return { mode: 0, deviceId: '' };
    } catch (error) {
        return { mode: 0, deviceId: '' };
    }
});



function loadConfig() {
    try {
        const config = JSON.parse(fs.readFileSync(configPath));
        return {
            width: config.width || 1300,
            height: config.height || 850,
            x: config.x,
            y: config.y,
            activeTab: config.activeTab || 'yandex',
            theme: config.theme || 'dark',
            startMinimized: config.startMinimized || false
        };
    } catch (e) {
        return { width: 1300, height: 850, activeTab: 'yandex', theme: 'dark', startMinimized: false };
    }
}

    // Трей
    const iconPath = path.join(__dirname, 'icon.png');
    if (fs.existsSync(iconPath)) {
        tray = new Tray(iconPath);
        tray.setContextMenu(Menu.buildFromTemplate([
            { label: _t('main.razvernut'), click: () => { if (win && !win.isDestroyed()) { win.show(); win.focus(); } } },
            { label: _t('main.vyhod'), click: () => { isQuitting = true; app.quit(); } }
        ]));
        tray.on('double-click', () => { if (win && !win.isDestroyed()) { win.show(); win.focus(); } });
    }
}


// ============================================================
// ПОЗИЦИИ СКРОЛЛА WEBVIEW
// ============================================================

let scrollPositions = new Map();

ipcMain.on('save-scroll-position', (event, webviewId, scrollY) => {
    scrollPositions.set(webviewId, scrollY);
    console.log(`Saved scroll for ${webviewId}: ${scrollY}`);
});

ipcMain.handle('get-scroll-position', (event, webviewId) => {
    return scrollPositions.get(webviewId) || 0;
});


// ========== ЗАПУСК ==========
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = true;

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
    return;
}

app.on('second-instance', (event, commandLine, workingDirectory) => {
    if (win) {
        if (win.isMinimized()) win.restore();
        win.focus();
        
        const musichubUrl = commandLine.find(arg => arg.startsWith('musichub://'));
        if (musichubUrl) {
            console.log('🔗 MAIN отправляет:', musichubUrl);
            win.webContents.send('open-external-url', musichubUrl);
        }
    }
});


// ============================================================
// СТРАНИЦА ЗАПУСКА (IPC)
// ============================================================

ipcMain.on('set-startup-page', (event, page) => {
    startupPage = page;
    console.log(`💾 Сохранение startupPage в main: ${page}`);
    saveConfig(); // <- эта функция должна перезаписывать файл
    // Дополнительно можно отправить подтверждение обратно
    event.reply('startup-page-saved', { success: true, page });
});

// Получение страницы запуска
ipcMain.handle('get-startup-page', () => {
    const saved = startupPage || 'last';
    console.log(`📤 Возвращаю startupPage: ${saved}`);
    return saved;
});



// ============================================================
// РЕЖИМ ОЖИДАНИЯ: СЛЕЖЕНИЕ ЗА КУРСОРОМ
// ============================================================
// Страница приложения не получает события мыши, когда курсор над webview
// или вне окна, поэтому позицию курсора опрашиваем здесь и шлём в renderer.
// Опрос работает только пока режим ожидания включён в настройках.

let standbyWatchTimer = null;
const standbyPrev = { inside: null, active: null, x: 0, y: 0 };

function pollStandbyCursor() {
    if (!win || win.isDestroyed()) return;

    const active = win.isVisible() && !win.isMinimized();
    const p = screen.getCursorScreenPoint();
    let inside = false;
    if (active) {
        const b = win.getBounds();
        inside = p.x >= b.x && p.x < b.x + b.width && p.y >= b.y && p.y < b.y + b.height;
    }

    // координаты внутри окна нужны renderer'у: над webview он мышь не видит
    const c = win.getContentBounds();
    let dist = Math.hypot(p.x - standbyPrev.x, p.y - standbyPrev.y);
    const changed = inside !== standbyPrev.inside || active !== standbyPrev.active;
    // Курсор только что вернулся в окно — считаем это движением
    if (inside && standbyPrev.inside === false) dist = Math.max(dist, 4);

    standbyPrev.x = p.x;
    standbyPrev.y = p.y;
    standbyPrev.inside = inside;
    standbyPrev.active = active;

    if (changed || (inside && dist >= 2)) {
        sendToRenderer('standby-cursor', { inside, active, dist: Math.round(dist), x: p.x - c.x, y: p.y - c.y });
    }
}

function setStandbyWatch(enabled) {
    if (enabled && !standbyWatchTimer) {
        standbyPrev.inside = null;
        standbyPrev.active = null;
        standbyWatchTimer = setInterval(pollStandbyCursor, 50);   // чаще, чтобы ловить «встряску»
    } else if (!enabled && standbyWatchTimer) {
        clearInterval(standbyWatchTimer);
        standbyWatchTimer = null;
    }
}

ipcMain.on('standby-watch', (event, enabled) => setStandbyWatch(!!enabled));

// Клики и колесо в webview: режим ожидания пропускает их и не просыпается
app.on('web-contents-created', (_event, contents) => {
    contents.on('input-event', (_e, input) => {
        if (!standbyWatchTimer || contents.getType() !== 'webview') return;
        if (input.type === 'mouseDown' || input.type === 'mouseWheel') sendToRenderer('standby-webview-input');
    });
});
app.on('will-quit', () => setStandbyWatch(false));


// ============================================================
// ФИНАЛЬНЫЙ ЗАПУСК ПРИЛОЖЕНИЯ
// ============================================================

app.whenReady().then(() => {
    globalShortcut.unregisterAll();

    // DNS-over-HTTPS как в браузере: обходит подмену/блокировку DNS у провайдера.
    // Сервер берётся из настроек (Настройки -> Сервисы -> DNS), дефолт — auto-пресет.
    if (MH_NET.dohMode !== 'off') {
        try {
            const dnsSettings = loadDnsSettings();
            const dohServers = resolveDohServers(dnsSettings);
            app.configureHostResolver({
                secureDnsMode: MH_NET.dohMode,
                secureDnsServers: dohServers
            });
            console.log('[DNS] preset=%s servers=%o', dnsSettings.preset, dohServers);
        } catch (e) { console.log('DoH не настроен:', e.message); }
    }
    byedpi.autoStart();   // если включён: поднимет ciadpi и применит PAC к webview-сессиям
    startArtworkServer();
    createWindow();
    
    // ========== ЗАПУСК DISCORD RPC (если включено в настройках) ==========
    try {
        const discordSettings = loadDiscordSettings();
        if (discordSettings.discordRPCEnabled === true) {
            console.log('🔄 Discord RPC включён по настройкам, запускаем...');
            setTimeout(() => {
                toggleDiscordRPC(true);
                setTimeout(() => {
                    if (rpc) {
                        rpc.setActivity({
                            details: `MusicHub v${APP_VERSION}`,
                            state: _t('main.slushayu_muzyku'),
                            largeImageKey: 'spotify',
                            largeImageText: 'MusicHub'
                        }).then(() => {
                            console.log('✅ Discord RPC активен!');
                        }).catch(err => {
                            console.log('❌ Ошибка RPC:', err);
                        });
                    }
                }, 3000);
            }, 3000);
        } else {
            console.log('ℹ️ Discord RPC отключён в настройках');
        }
    } catch (e) {
        console.log('⚠️ Ошибка загрузки настроек Discord:', e);
        // Если ошибка — запускаем принудительно для теста
        console.log('🔄 Принудительный запуск RPC для теста...');
        setTimeout(() => {
            toggleDiscordRPC(true);
        }, 5000);
    }
    
    // ========== ГЛОБАЛЬНЫЕ КЛАВИШИ ==========
    let currentBinding = null;
    let isEnabled = false;
    
    function registerShortcut() {
        try {
            globalShortcut.unregisterAll();
            
            if (isEnabled && currentBinding && currentBinding !== '' && currentBinding !== 'null') {
                const success = globalShortcut.register(currentBinding, () => {
                    console.log('🔔 КЛАВИША СРАБОТАЛА:', currentBinding);
                    if (win && !win.isDestroyed()) {
                        win.webContents.send('global-switch');
                    }
                });
                if (success) {
                    console.log(`✅ Зарегистрирована: ${currentBinding}`);
                } else {
                    console.log(`❌ Не удалось: ${currentBinding}`);
                }
            } else {
                console.log(`ℹ️ Клавиши выключены (isEnabled=${isEnabled}, binding=${currentBinding})`);
            }
        } catch (err) {
            console.log('Ошибка:', err);
        }
    }
    
    ipcMain.on('update-tab-binding', (event, data) => {
        console.log('📥 MAIN получил:', data);
        currentBinding = data.binding;
        isEnabled = data.enabled;
        registerShortcut();
    });
    
    registerShortcut();
});


app.on('will-quit', () => {
    byedpi.shutdown();
    stopMediaWatcher();
        if (volumeControllerProcess) {
        volumeControllerProcess.kill();
        console.log('❌ VolumeController.exe остановлен');
    }
    globalShortcut.unregisterAll();
    if (httpServer) httpServer.close();
});

app.whenReady().then(() => { const { webContents } = require('electron'); const reportPath = path.join(app.getPath('userData'), 'memory-report.json'); const samples = []; let writing = false;
const timer = setInterval(async () => {
    if (writing) return;
    writing = true;

    try {
        const pages = webContents.getAllWebContents().flatMap(wc => {
            try {
                if (wc.isDestroyed()) return [];
                return [{
                    id: wc.id,
                    pid: wc.getOSProcessId(),
                    type: wc.getType(),
                    // Не сохраняем URL, query-параметры и токены.
                    audible: wc.isCurrentlyAudible()
                }];
            } catch {
                return [];
            }
        });

        samples.push({
            time: new Date().toISOString(),
            windowVisible: !!win && !win.isDestroyed()
                && win.isVisible() && !win.isMinimized(),
            mainMemory: process.memoryUsage(),
            electronProcesses: app.getAppMetrics().map(m => ({
                pid: m.pid,
                type: m.type,
                name: m.name || '',
                cpuPercent: m.cpu.percentCPUUsage,
                workingSetMB: +(m.memory.workingSetSize / 1024).toFixed(1),
                privateMB: Number.isFinite(m.memory.privateBytes)
                    ? +(m.memory.privateBytes / 1024).toFixed(1)
                    : null
            })),
            pages
        });

        if (samples.length > 40) samples.shift();

        await fs.promises.writeFile(
            reportPath,
            JSON.stringify(samples, null, 2),
            'utf8'
        );
    } catch (e) {
        console.warn('[Memory diagnostic]', e.message);
    } finally {
        writing = false;
    }
}, 15000);

timer.unref();
app.once('before-quit', () => clearInterval(timer));
console.log('[Memory diagnostic] Отчёт:', reportPath);
});