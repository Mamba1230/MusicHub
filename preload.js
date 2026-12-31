// preload.js
const { contextBridge, ipcRenderer } = require('electron');

// Локализация: словарь приходит синхронно, до выполнения скриптов страницы
let __i18n = { locale: 'ru_RU', tag: 'ru-RU', dict: {}, dir: 'ltr' };
try { __i18n = ipcRenderer.sendSync('i18n:get-sync') || __i18n; } catch (e) {}
let __appVersion = '';
try { __appVersion = ipcRenderer.sendSync('app:get-version') || ''; } catch (e) {}

// Единый объект API
const api = {
    appVersion: __appVersion,

    // ==========================================================
    // ЛОКАЛИЗАЦИЯ
    // ==========================================================
    i18n: {
        locale: __i18n.locale,
        tag: __i18n.tag,
        dir: __i18n.dir,
        dict: __i18n.dict,
        list: () => ipcRenderer.invoke('i18n:list'),
        set: (id) => ipcRenderer.invoke('i18n:set', id),
        reload: () => ipcRenderer.invoke('i18n:reload'),
        openFolder: () => ipcRenderer.invoke('i18n:open-folder')
    },


    // ==========================================================
    // ОКНО И ПРИЛОЖЕНИЕ
    // ==========================================================
    windowCtrl: (cmd) => ipcRenderer.send('window-ctrl', cmd),
    setAlwaysOnTop: (flag) => ipcRenderer.invoke('set-always-on-top', flag),
    restoreWindow: (bounds) => ipcRenderer.send('restore-window', bounds),
    onMinimizeWindow: (callback) => ipcRenderer.on('minimize-window', callback),

    // Состояние окна (фокус / скрытие)
    onAppBlur: (callback) => ipcRenderer.on('app-blur', callback),
    onAppFocus: (callback) => ipcRenderer.on('app-focus', callback),
    onAppHidden: (callback) => ipcRenderer.on('app-hidden', callback),
    onAppShown: (callback) => ipcRenderer.on('app-shown', callback),


    // ==========================================================
    // ЗАПУСК И НАСТРОЙКИ СТАРТА
    // ==========================================================
    setAutostart: (enabled) => ipcRenderer.send('set-autostart', enabled),
    setStartMinimized: (value) => ipcRenderer.send('set-start-minimized', value),
    getStartMinimized: () => ipcRenderer.invoke('get-start-minimized'),
    onInitStartMinimized: (callback) => ipcRenderer.on('init-start-minimized', callback),

    // Страница запуска
    setStartupPage: (page) => ipcRenderer.send('set-startup-page', page),
    getStartupPage: () => ipcRenderer.invoke('get-startup-page'),
    onInitStartupPage: (callback) => ipcRenderer.on('init-startup-page', callback),

    // Инициализация интерфейса
    onInitActiveTab: (callback) => ipcRenderer.on('init-active-tab', callback),
    onInitTheme: (callback) => ipcRenderer.on('init-theme', callback),
    onOptimizeWebviews: (callback) => ipcRenderer.on('optimize-webviews', callback),


    // ==========================================================
    // РЕЖИМ ОЖИДАНИЯ (слежение за курсором из main)
    // ==========================================================
    standbyWatch: (enabled) => ipcRenderer.send('standby-watch', !!enabled),
    onStandbyCursor: (cb) => ipcRenderer.on('standby-cursor', (_e, d) => cb(d)),
    onStandbyWebviewInput: (cb) => ipcRenderer.on('standby-webview-input', () => cb()),


    // ==========================================================
    // ССЫЛКИ И НАВИГАЦИЯ
    // ==========================================================
    openExternal: (url) => ipcRenderer.invoke('open-external', url),
    // Обновление: скачать последний .exe в приложение и запустить установщик
    downloadAndInstallUpdate: (url, version) => ipcRenderer.invoke('download-and-install-update', url, version),
    onUpdateProgress: (callback) => ipcRenderer.on('update-progress', (_e, data) => callback(data)),
    openMusichubUrl: (url) => ipcRenderer.send('open-musichub-url', url),
    onOpenUrl: (callback) => ipcRenderer.on('open-url', callback),
    onOpenHomePage: (callback) => ipcRenderer.on('open-home-page', callback),
    onOpenExternalUrl: (callback) => ipcRenderer.on('open-external-url', callback),


    // ==========================================================
    // ТРЕК: ИНФОРМАЦИЯ И ОБЛОЖКА
    // ==========================================================
    updateTrackInfo: (info) => ipcRenderer.send('update-track-info', info),
    updateTabBinding: (data) => ipcRenderer.send('update-tab-binding', data),

    // Обложка
    updateArtwork: (url) => ipcRenderer.send('update-artwork', url),
    updateArtworkForTray: (url) => ipcRenderer.send('update-artwork-for-tray', url),
    updateArtworkBase64: (base64, trackInfo) => ipcRenderer.send('update-artwork-base64', base64, trackInfo),
    updateArtworkUrl: (url, trackInfo) => ipcRenderer.send('update-artwork-url', url, trackInfo),
    reloadArtworkPage: () => ipcRenderer.send('reload-artwork-page'),
    getArtworkFromServer: () => ipcRenderer.invoke('get-artwork-from-server'),


    // ==========================================================
    // МЕДИА: СИСТЕМНАЯ ИНФОРМАЦИЯ И УПРАВЛЕНИЕ ВОСПРОИЗВЕДЕНИЕМ
    // ==========================================================
    getWindowsMediaInfo: () => ipcRenderer.invoke('get-windows-media-info'),
    getMediaFromFiles: () => ipcRenderer.invoke('get-media-from-files'),

    // Push-события от MediaInfoWatcher (колбэк получает уже готовый объект, без event)
    onMediaInfo: (cb) => ipcRenderer.on('media-info', (_e, m) => cb(m)),
    onMediaTimeline: (cb) => ipcRenderer.on('media-timeline', (_e, t) => cb(t)),
    onMediaCover: (cb) => ipcRenderer.on('media-cover', (_e, c) => cb(c)),
    onMediaClear: (cb) => ipcRenderer.on('media-clear', () => cb()),

    // Управление воспроизведением
    mediaSeek: (positionMs) => ipcRenderer.invoke('media-seek', positionMs),
    mediaPlayPause: () => ipcRenderer.invoke('media-playpause'),
    mediaStop: () => ipcRenderer.invoke('media-stop'),
    mediaNext: () => ipcRenderer.invoke('media-next'),
    mediaPrevious: () => ipcRenderer.invoke('media-previous'),
    mediaPing: () => ipcRenderer.invoke('media-ping'),
    mediaGetState: () => ipcRenderer.invoke('media-get-state'),


    // ==========================================================
    // ГРОМКОСТЬ
    // ==========================================================
    // Системная
    setSystemVolume: (volume) => ipcRenderer.invoke('set-system-volume', volume),
    getSystemVolume: () => ipcRenderer.invoke('get-system-volume'),
    getSystemMuted: () => ipcRenderer.invoke('get-system-muted'),
    setSystemMute: (muted) => ipcRenderer.invoke('set-system-mute', muted),

    // Мастер / webview / события
    setMasterVolume: (volume) => ipcRenderer.send('set-master-volume', volume),
    setAllWebviewsVolume: (volume) => ipcRenderer.send('set-all-webviews-volume', volume),
    onVolumeChange: (callback) => ipcRenderer.on('volume-changed', callback),
    onGlobalSetVolume: (callback) => ipcRenderer.on('global-set-volume', callback),

    // Отдельные сервисы
    setYandexVolume: (volumePercent) => ipcRenderer.send('set-yandex-volume', volumePercent),

    // Громкость MusicHub
    setMusicHubVolume: (volume) => {
        return fetch('http://localhost:9876/set-volume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ volume: Math.max(0.01, Math.min(1, Number(volume) || 0)) })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log(`✅ Громкость MusicHub изменена на ${volume * 100}%`);
            }
            return data.success;
        })
        .catch(error => {
            console.error('❌ Ошибка при изменении громкости:', error);
            return false;
        });
    },


    // ==========================================================
    // АУДИО-УСТРОЙСТВА
    // ==========================================================
    getAudioDevices: () => ipcRenderer.invoke('get-audio-devices'),
    setAudioConfig: (config) => ipcRenderer.invoke('set-audio-config', config),
    getAudioConfig: () => ipcRenderer.invoke('get-audio-config'),


    // ==========================================================
    // DISCORD RPC
    // ==========================================================
    toggleDiscordRPC: (enabled) => ipcRenderer.send('toggle-discord-rpc', enabled),
    getDiscordRPCStatus: () => ipcRenderer.invoke('get-discord-rpc-status'),

    // ==========================================================
    // DNS (DoH) — Настройки -> Сервисы
    // ==========================================================
    getDnsSettings: () => ipcRenderer.invoke('get-dns-settings'),
    setDnsSettings: (settings) => ipcRenderer.invoke('set-dns-settings', settings),

    // ==========================================================
    // ByeDPI — Настройки -> Сервисы
    // ==========================================================
    getByedpi: () => ipcRenderer.invoke('byedpi-get'),
    setByedpi: (patch) => ipcRenderer.invoke('byedpi-set', patch),
    restartByedpi: () => ipcRenderer.invoke('byedpi-restart'),
    testByedpi: (host) => ipcRenderer.invoke('byedpi-test', host),
    startByedpiTune: (opts) => ipcRenderer.invoke('byedpi-tune-start', opts),
    stopByedpiTune: () => ipcRenderer.invoke('byedpi-tune-stop'),
    getByedpiTuneState: () => ipcRenderer.invoke('byedpi-tune-state'),
    onByedpiTune: (cb) => {
        const h = (event, data) => cb(data);
        ipcRenderer.on('byedpi-tune-event', h);
        return () => ipcRenderer.removeListener('byedpi-tune-event', h);
    },


    // ==========================================================
    // ТРЕЙ
    // ==========================================================
    toggleTrayControls: (enabled) => ipcRenderer.send('toggle-tray-controls', enabled),
    playerStateChanged: (isPlaying) => ipcRenderer.send('player-state-changed', isPlaying),


    // ==========================================================
    // ГОРЯЧИЕ КЛАВИШИ
    // ==========================================================
    updateHotkeys: (hotkeys) => ipcRenderer.send('update-hotkeys', hotkeys),
    getHotkeysFromStorage: () => ipcRenderer.invoke('get-hotkeys-from-storage'),
    onHotkeyPressed: (callback) => ipcRenderer.on('hotkey-pressed', callback),
    // Бинды слушает C# (media_watcher.exe): включение/выключение, запись нового бинда, обратная связь
    getHotkeyEnabled: () => ipcRenderer.invoke('get-hotkey-enabled'),
    setHotkeyEnabled: (map) => ipcRenderer.send('update-hotkey-enabled', map),
    setHotkeyCapture: (on) => ipcRenderer.send('hotkeys-capture', !!on),
    onHotkeyHandled: (callback) => ipcRenderer.on('hotkey-handled', callback),
    onHotkeysFailed: (callback) => ipcRenderer.on('hotkeys-failed', callback),
    onGlobalSwitch: (callback) => ipcRenderer.on('global-switch', callback),

    // Fallback для горячих клавиш
    on: (channel, callback) => {
        const validChannels = ['register-fallback-hotkey'];
        if (validChannels.includes(channel)) {
            ipcRenderer.on(channel, (event, ...args) => callback(event, ...args));
        }
    },

    send: (channel, ...args) => {
        const validChannels = ['fallback-hotkey-pressed'];
        if (validChannels.includes(channel)) {
            ipcRenderer.send(channel, ...args);
        }
    },

    fallbackHotkeyPressed: (action) => {
        ipcRenderer.send('fallback-hotkey-pressed', action);
    },


    // ==========================================================
    // МОБИЛЬНОЕ УПРАВЛЕНИЕ
    // ==========================================================
    sendMobileStatus: (status) => ipcRenderer.send('mobile-update-status', status),
    onMobileCommand: (callback) => ipcRenderer.on('mobile-command', callback),
    onMobileSeek: (callback) => ipcRenderer.on('mobile-seek', (_e, sec) => callback(sec)),
    onMobileSeekBy: (callback) => ipcRenderer.on('mobile-seek-by', (_e, delta) => callback(delta)),
    onMobileVolume: (callback) => ipcRenderer.on('mobile-volume', callback),
    onMobileServerStarted: (callback) => ipcRenderer.on('mobile-server-started', callback),
    getLocalIP: () => ipcRenderer.invoke('get-local-ip'),


    // ==========================================================
    // РАСШИРЕНИЯ
    // ==========================================================
    getExtensions: () => ipcRenderer.invoke('get-extensions'),
    installExtension: (path) => ipcRenderer.invoke('install-extension', path),
    uninstallExtension: (extId) => ipcRenderer.invoke('uninstall-extension', extId),
    installFromChrome: (extId) => ipcRenderer.invoke('install-from-chrome', extId),
    openExtensionPopup: (extId) => ipcRenderer.invoke('open-extension-popup', extId),


    // ==========================================================
    // ПЛАГИНЫ
    // ==========================================================
    getPlugins: () => ipcRenderer.invoke('get-plugins'),
    togglePlugin: (id, enabled) => ipcRenderer.invoke('toggle-plugin', id, enabled),
    installPlugin: (path) => ipcRenderer.invoke('install-plugin', path),
    uninstallPlugin: (id) => ipcRenderer.invoke('uninstall-plugin', id),
    openPluginPopup: (id) => ipcRenderer.invoke('open-plugin-popup', id),
    onLoadPluginRenderer: (callback) => ipcRenderer.on('load-plugin-renderer', callback),
    sendPluginStatus: (status) => ipcRenderer.send('send-plugin-status', status),
    onPluginStatus: (callback) => ipcRenderer.on('plugin-status', callback),

    // Магазин плагинов
    installPluginFromStore: (id, url) => ipcRenderer.invoke('install-plugin-from-store', id, url),
    getPluginStore: (forceRefresh) => ipcRenderer.invoke('get-plugin-store', forceRefresh),
    getCustomStores: () => ipcRenderer.invoke('get-custom-stores'),
    addCustomStore: (url) => ipcRenderer.invoke('add-custom-store', url),
    removeCustomStore: (index) => ipcRenderer.invoke('remove-custom-store', index),


    // ==========================================================
    // ЛОКАЛЬНЫЙ API
    // ==========================================================
    getLocalApiKey: () => ipcRenderer.invoke('get-local-api-key'),
    setLocalApiKey: (key) => ipcRenderer.invoke('set-local-api-key', key),
    regenerateLocalApiKey: () => ipcRenderer.invoke('regenerate-local-api-key'),
    onApiControl: (callback) => ipcRenderer.on('api-control', (_e, data) => callback(data)),

    // MCP-сервер для внешних нейронок
    getMcpSettings: () => ipcRenderer.invoke('mcp-get-settings'),
    getMcpToken: () => ipcRenderer.invoke('mcp-get-token'),
    regenerateMcpToken: () => ipcRenderer.invoke('mcp-regenerate-token'),
    setMcpSettings: (patch) => ipcRenderer.invoke('mcp-set-settings', patch),
    clearMcpLog: () => ipcRenderer.invoke('mcp-clear-log'),
    getMcpBridgePath: () => ipcRenderer.invoke('mcp-get-bridge-path'),
    onMcpRequest: (callback) => ipcRenderer.on('mcp-request', (_e, data) => callback(data)),
    sendMcpResult: (payload) => ipcRenderer.send('mcp-renderer-result', payload),
    onMcpLogUpdated: (callback) => ipcRenderer.on('mcp-log-updated', (_e, data) => callback(data)),
    onMcpAlwaysOnTopChanged: (callback) => ipcRenderer.on('mcp-always-on-top-changed', (_e, data) => callback(data)),


    // ==========================================================
    // AI
    // ==========================================================
    // AI команды
    parseAICommand: (text) => ipcRenderer.invoke('parse-ai-command', text),
    executeAICommand: (command) => ipcRenderer.invoke('execute-ai-command', command),
    getGigaAuthKey: () => ipcRenderer.invoke('get-giga-auth-key'),

    // AI чат
    askAI: (question, history, context) => ipcRenderer.invoke('ask-ai', question, history, context),
    askAICommentary: (prompt) => ipcRenderer.invoke('ask-ai-commentary', prompt),
    getAILimitStatus: () => ipcRenderer.invoke('ai-limit-status')
};


// ОДИН РАЗ экспортируем API
contextBridge.exposeInMainWorld('electronAPI', api);