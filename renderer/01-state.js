// ============================================================
// renderer/01-state.js — Состояние приложения, версия, настройки по умолчанию, отладочные флаги
// Часть бывшего renderer.js (строки 132–423 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СОСТОЯНИЕ ПРИЛОЖЕНИЯ: ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
//   • ЕДИНАЯ ВЕРСИЯ ПРИЛОЖЕНИЯ
//   • НАСТРОЙКИ ПО УМОЛЧАНИЮ И СБРОС
//   • ОТЛАДКА И СЛУЖЕБНЫЕ ФЛАГИ
// ============================================================
// ============================================================
// СОСТОЯНИЕ ПРИЛОЖЕНИЯ: ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ============================================================

 // renderer.js
        let audioContext = null;
        let analyser = null;
        let source = null;
        let animationFrame = null;
        let mediaStream = null;
        let vizSensitivity = 1;
        let currentDeviceId = '';
        let useFakeVisualizer = true;
        let currentVizMode = 'bars';
        let currentBtnEffect = 'pulse';

        let audioMode = 0;

        let soundEnabled = true;
        let soundType = 'beep1';
        
        // Иконка-SVG: ic('play') → <i class="ic ic-play"></i>
        function ic(name) { return '<i class="ic ic-' + name + '"></i>'; }
        let isFullscreen = false;
        let fullscreenAnimationFrame = null;
        
        let particleBackground = null;

        let globalUpdateStatsUI = null;
        globalUpdateStatsUI = function () { return updateStatsUI.apply(this, arguments); }; // lazy: updateStatsUI объявлен в 20-history.js

        let lastActiveBeforeTemp = null;
        
        let tempWebviewOpened = false;

        let globalSaveTrackToHistory = null;
        let globalShowHomePage = null;

        let scriptProcessorNode = null;
        let audioQueue = [];
        let queueProcessorActive = false;
        let sharedSampleRate = 48000;
        let sharedChannels = 2;

        let isMediaPlaying = false;
        let currentMediaVolume = 100;
        let mediaStatusInterval = null;


        let lastMentionedArtist = null; // Хранит последнего упомянутого исполнителя
let chatHistory = []; // История диалога для контекста
const MAX_HISTORY = 40; // Сколько последних сообщений хранить

        const services = [
            { id: 'yandex', name: _t('js.yandeks_muzyka'), url: 'https://music.yandex.ru', icon: 'Y' },
            { id: 'youtube', name: 'YouTube Music', url: 'https://music.youtube.com', icon: 'YT' },
            { id: 'soundcloud', name: 'SoundCloud', url: 'https://soundcloud.com/stream', icon: 'SC' },
            { id: 'apple music', name: 'Apple Music', url: 'https://music.apple.com', icon: 'AM' },
            { id: 'vk', name: 'VK Music', url: 'https://vk.com/audio', icon: 'VK' }
        ];
        
        let activeServices = ['yandex', 'youtube'];

        let premiumStatus = null;

        let globalHideHomePage = null;

        let globalIsOnHomePage = false;

let aiRequestCount = 0;
const PREMIUM_WORKER = 'https://premium-api.170610maksim.workers.dev';

openExternal: (url) => ipcRenderer.invoke('open-external', url)

// В renderer.js, добавляем глобальную функцию для тестирования
window.testStartupPage = function(page) {
    console.log(`🧪 Тест: устанавливаю startupPage = ${page}`);
    saveStartupPageSetting(page);
    showToast(_t('js.ustanovleno_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'info');
    
    // Проверяем сохранение
    setTimeout(() => {
        const saved = localStorage.getItem('startupPage');
        console.log(`📋 В localStorage: ${saved}`);
    }, 500);
};


// ============================================================
// ЕДИНАЯ ВЕРСИЯ ПРИЛОЖЕНИЯ
// ============================================================
// Версия берётся из package.json через preload; нигде больше её не задаём
const APP_VERSION = (window.electronAPI && window.electronAPI.appVersion) || '';
// Подставляем версию во все элементы с data-app-version
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-app-version]').forEach(el => {
        el.textContent = (el.dataset.appVersionPrefix || '') + APP_VERSION;
    });
});

// ============================================================
// НАСТРОЙКИ ПО УМОЛЧАНИЮ И СБРОС
// ============================================================

const DEFAULT_SETTINGS = {
    // Внешний вид
    theme: 'dark',
    hubC: '#e5b5bd',
    manualAccentColor: '#ffc85b',
    userAccentColor: '#bc4240',
    autoColorFromArtwork: 'true',
    simpleGradientEnabled: 'true',
    gradientFromArtwork: 'true',
    hubZoom: '0.8',
    btnEffect: 'none',
    transitionEffect: 'rotate',
    windowButtonsStyle: 'win',
    windowButtonsPosition: 'right',
    artworkPanelLeft: '163px',
    artworkPanelTop: '52px',
    sidebarWidth: '153',

    // Звук
    switchSound: 'beep1',
    notifySound: 'beep1',
    showNotifications: 'true',
    showTrayControls: 'false',
    notificationsEnabled: 'true',

    // Запуск
    startWithSystem: 'false',
    startMinimized: 'false',
    startupPage: 'last',

    // Аудио
    audioCaptureMode: '1',
    audioCaptureDeviceId: '',
    selectedMicDeviceId: '',
    noiseMicDevice: '',
    adaptiveEnabled: 'false',
    adaptiveVolEnabled: 'false',
    adaptiveMicId: 'default',
    adaptiveThreshold: '18',
    adaptiveReducePercent: '10',
    adaptiveRestoreDelaySec: '1.5',
    noiseThreshold: '40',
    maxReducePercent: '95',
    restoreDelay: '10000',
    volumeSmoothing: '0.8',
    minVolumePercent: '0',

    // Визуализация
    vizMode: 'bars',
    vizSensitivity: '0.9',

    // Сервисы
    activeServices: '["yandex","youtube"]',
    tabOrder: '["yandex","youtube"]',
    customSites: '[]',
    customPluginStores: '[]',

    // Режим ожидания
    standbyEnabled: 'true',
    standbyOnlyPlaying: 'true',
    standbyDelay: '8',
    standbyIdleEnabled: 'false',
    standbyIdleDelay: '45',

    // Интеграции
    discordRPCEnabled: 'false',

    // Горячие клавиши
    hotkeys: '{"playpause":"Control+Shift+Space","next":"Control+Shift+ArrowRight","prev":"Control+Shift+ArrowLeft","stop":"Control+Shift+Backspace","volumeup":"Control+Shift+ArrowUp","volumedown":"Control+Shift+ArrowDown"}',
    tabBinding: 'Control+Tab',
    tabBindingEnabled: 'true',

    // Прочее
    alwaysOnTop: 'false',
    globalVolume: '1',
    globalVolumePercent: '100',
    mediaVolume: '100',
    language: 'en',
    dontShowUpdateAgain: 'false'
};

// Применяем только недостающие ключи (НЕ перезаписываем настройки пользователя)
(function applyDefaultSettings() {
    let applied = 0;
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
        if (localStorage.getItem(key) === null) {
            localStorage.setItem(key, value);
            applied++;
        }
    }
    if (applied > 0) {
        console.log(`✅ Применено дефолтных настроек: ${applied}`);
    }
})();

function resetSettingsToDefaults() {
    const confirmed = confirm(
        _t('js.sbrosit_vse_nastroyki_k_standartnym') +
        _t('js.sohranyatsya_statistika_istoriya_tre') +
        _t('js.sbrosyatsya_tema_cvet_zvuki_vizualiz') +
        _t('js.prilozhenie_perezagruzitsya')
    );

    if (!confirmed) return;

    // Ключи, которые НЕ трогаем (личное + данные + статистика)
    const KEEP_KEYS = [
        'premiumEmail', 'auth_token', 'device_id', 'steam_id', 'chat_user_id',
        'premium_status', 'appVersion',
        'trackHistory', 'dailyListenTimeSeconds', 'artistListenTimeSeconds',
        'totalListenTimeSeconds', 'artworkHistory', 'easterEggLastOpened'
    ];

    try {
        // 1. Удаляем ВСЕ ключи, которых нет в KEEP_KEYS
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!KEEP_KEYS.includes(key)) {
                keysToRemove.push(key);
            }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));

        // 2. Применяем DEFAULT_SETTINGS заново
        for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
            localStorage.setItem(key, value);
        }

        console.log(`✅ Сброшено ключей: ${keysToRemove.length}, применено дефолтов: ${Object.keys(DEFAULT_SETTINGS).length}`);

        // 3. Уведомление + перезагрузка
        if (typeof showToast === 'function') {
            showToast(_t('js.nastroyki_sbrosheny_perezagruzka'), 'success');
        }

        setTimeout(() => location.reload(), 1000);

    } catch (err) {
        console.error('Ошибка сброса настроек:', err);
        if (typeof showToast === 'function') {
            showToast(_t('js.oshibka_sbrosa') + err.message, 'error');
        }
    }
}

// Глобально для консоли
window.resetSettingsToDefaults = resetSettingsToDefaults;

// Пробрасываем глобально, чтобы любой скрипт мог взять
window.APP_VERSION = APP_VERSION;

// Записываем в localStorage — нужно для экспорта настроек и т.п.
localStorage.setItem('appVersion', APP_VERSION);

// Проверка при загрузке
console.log('📋 Текущая startupPage в localStorage:', localStorage.getItem('startupPage'));

// ============================================================
// ОТЛАДКА И СЛУЖЕБНЫЕ ФЛАГИ
// ============================================================

window.debugBindings = function() {
    console.log('=== ОТЛАДКА БИНДОВ ===');
    console.log('electronAPI:', window.electronAPI);
    console.log('updateTabBinding функция:', window.electronAPI?.updateTabBinding);
    
    const savedBinding = localStorage.getItem('tabBinding');
    const savedEnabled = localStorage.getItem('tabBindingEnabled');
    console.log('Сохраненное сочетание:', savedBinding);
    console.log('Сохраненное включение:', savedEnabled);
    
    // Отправляем принудительно
    if (window.electronAPI && window.electronAPI.updateTabBinding) {
        window.electronAPI.updateTabBinding({ 
            enabled: savedEnabled !== 'false', 
            binding: savedBinding || 'Control+Tab' 
        });
        console.log('✅ Отправлено в main');
    }
};

window.ignoreOutsideClick = false;

window.markInternalClick = function() {
    window.ignoreOutsideClick = true;
    setTimeout(() => { window.ignoreOutsideClick = false; }, 400);
};

// Вызов через 2 секунды после загрузки
setTimeout(() => {
    window.debugBindings();
}, 2000);


