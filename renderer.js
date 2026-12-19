// ============================================================
// ОГЛАВЛЕНИЕ (номера строк — в этом файле)
// ============================================================
//    1. СОСТОЯНИЕ ПРИЛОЖЕНИЯ: ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ  [стр. 134]
//    2. ЕДИНАЯ ВЕРСИЯ ПРИЛОЖЕНИЯ  [стр. 220]
//    3. НАСТРОЙКИ ПО УМОЛЧАНИЮ И СБРОС  [стр. 225]
//    4. ОТЛАДКА И СЛУЖЕБНЫЕ ФЛАГИ  [стр. 380]
//    5. МЕДИА-КОМАНДЫ И ГРОМКОСТЬ (UI)  [стр. 417]
//    6. ОСНОВНЫЕ ДЕЙСТВИЯ  [стр. 522]
//    7. ПАРСИНГ КОМАНД  [стр. 628]
//    8. ИНИЦИАЛИЗАЦИЯ МЕДИА-УПРАВЛЕНИЯ  [стр. 771]
//    9. ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ  [стр. 961]
//   10. АВТОЗАПУСК МЕДИА-УПРАВЛЕНИЯ  [стр. 987]
//   11. СТАТИСТИКА ПРОСЛУШИВАНИЯ: ХЕЛПЕРЫ  [стр. 998]
//   12. ПРЕМИУМ: УСТРОЙСТВО, СТАТУС И ФУНКЦИИ  [стр. 1092]
//   13. ТОСТЫ И МУЗЫКАЛЬНЫЕ ДЕЙСТВИЯ  [стр. 1195]
//   14. ЗВУКОВЫЕ ЭФФЕКТЫ  [стр. 1358]
//   15. САЙДБАР: РЕСАЙЗ  [стр. 1499]
//   16. АУДИО-УСТРОЙСТВО И ВИЗУАЛИЗАЦИЯ  [стр. 1643]
//   17. СЕРВИСЫ, WEBVIEW И НАВИГАЦИЯ  [стр. 2288]
//   18. АКЦЕНТНЫЙ ЦВЕТ, РЕЖИМ ВИЗУАЛИЗАЦИИ, МИНИ-РЕЖИМ  [стр. 2572]
//   19. ПАНЕЛЬ НАСТРОЕК И ПРЕМИУМ-МОДАЛКА  [стр. 2678]
//   20. УМНАЯ СТАТИСТИКА  [стр. 2983]
//   21. СТАТИСТИКА И ИСТОРИЯ  [стр. 3197]
//   22. ВРЕМЕННЫЙ WEBVIEW И НОРМАЛИЗАЦИЯ URL  [стр. 3282]
//   23. СТРАНИЦА ЗАПУСКА  [стр. 3404]
//   24. ОБРАБОТЧИКИ НАСТРОЕК  [стр. 3560]
//   25. ПРЕМИУМ: ОБНОВЛЕНИЕ UI  [стр. 3777]
//   26. ИНИЦИАЛИЗАЦИЯ ГОРЯЧИХ КЛАВИШ  [стр. 3966]
//   27. АКЦЕНТНЫЙ ЦВЕТ И ГРАДИЕНТ  [стр. 4222]
//   28. ВНЕШНИЕ ССЫЛКИ И ВРЕМЕННЫЕ WEBVIEW  [стр. 4355]
//   29. QR-КОД (МОБИЛЬНОЕ ПОДКЛЮЧЕНИЕ)  [стр. 4593]
//   30. МАГАЗИН ПЛАГИНОВ (RENDERER) — ИСПРАВЛЕННАЯ ВЕРСИЯ  [стр. 4807]
//   31. КАСТОМНЫЕ МАГАЗИНЫ  [стр. 4815]
//   32. ЗАГРУЗКА ПЛАГИНОВ ИЗ ВСЕХ МАГАЗИНОВ  [стр. 4929]
//   33. ОСНОВНЫЕ ФУНКЦИИ МАГАЗИНА  [стр. 4982]
//   34. ЗАГРУЗКА СПИСКА УСТАНОВЛЕННЫХ ПЛАГИНОВ  [стр. 5194]
//   35. ОТКРЫТИЕ МАГАЗИНА ПЛАГИНОВ  [стр. 5289]
//   36. ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ  [стр. 5421]
//   37. ИНИЦИАЛИЗАЦИЯ  [стр. 5453]
//   38. ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ (DOMContentLoaded)  [стр. 5613]
//   39. КАСТОМНЫЙ ЗВУК  [стр. 5748]
//   40. ЗАГРУЗКА WEBVIEW: БЕЗОПАСНЫЙ loadURL, ИНДИКАТОР ЗАГРУЗКИ, ДИАЛОГ «ПРОДОЛЖИТЬ»  [стр. 5842]
//   41. ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: КНОПКИ СЕРВИСОВ И WEBVIEW  [стр. 6132]
//   42. ЗВУК И ПОКАЗ УВЕДОМЛЕНИЙ  [стр. 6319]
//   43. ПРЕМИУМ: ТЕСТОВЫЕ ФУНКЦИИ И ГЕНЕРАЦИЯ КЛЮЧА  [стр. 6368]
//   44. КНОПКИ ОКНА: ПОЗИЦИЯ И СТИЛЬ  [стр. 6492]
//   45. URL-БАР: ОТСЛЕЖИВАНИЕ  [стр. 6528]
//   46. ОБЛОЖКА ТЕКУЩЕГО ТРЕКА И ЦВЕТОВЫЕ УТИЛИТЫ  [стр. 6638]
//   47. OBS Оверлей  [стр. 6731]
//   48. ОБЛОЖКА В MAIN И АВТО-ЦВЕТ  [стр. 6804]
//   49. ПРОСТОЙ ГРАДИЕНТ  [стр. 6980]
//   50. СИСТЕМА ОБЛОЖЕК: PUSH-СОБЫТИЯ ОТ MediaInfoWatcher  [стр. 7091]
//   51. ПОЛУЧЕНИЕ ССЫЛКИ НА ТЕКУЩИЙ ТРЕК  [стр. 7166]
//   52. ТАЙМЛАЙН, ИСТОЧНИК И ПЕРЕМОТКА (данные GSMTC через media_watcher)  [стр. 7377]
//   53. ИНИЦИАЛИЗАЦИЯ ДОМАШНЕЙ СТРАНИЦЫ (В КОНЦЕ ФАЙЛА)  [стр. 7660]
//   54. ИСТОРИЯ ПРОСЛУШИВАНИЯ  [стр. 8333]
//   55. ВСТРОЕННЫЙ (ВИРТУАЛЬНЫЙ) ПЛАГИН — Debug Tool  [стр. 8482]
//   56. ГЛОБАЛЬНЫЙ АУДИО-КОНТРОЛЬ (GainNode)  [стр. 8691]
//   57. АУДИО-СТРИМИНГ (ПРЯМОЕ УПРАВЛЕНИЕ)  [стр. 8842]
//   58. API ФУНКЦИИ  [стр. 8855]
//   59. ИНИЦИАЛИЗАЦИЯ  [стр. 8929]
//   60. ЗАГРУЗКА УСТРОЙСТВ (БЕЗ ИЗМЕНЕНИЙ)  [стр. 8991]
//   61. АКТИВАЦИЯ МИКРОФОНА (БЕЗ ИЗМЕНЕНИЙ)  [стр. 9038]
//   62. НАСТРОЙКА UI  [стр. 9086]
//   63. СТАТУС (БЕЗ ИЗМЕНЕНИЙ)  [стр. 9171]
//   64. MODERN AUDIO (БЕЗ ИЗМЕНЕНИЙ)  [стр. 9186]
//   65. СОХРАНЕНИЕ ПРИ ВЫХОДЕ  [стр. 9324]
//   66. ОТЛАДКА  [стр. 9330]
//   67. ЗАГРУЗКА ГОРЯЧИХ КЛАВИШ ПРИ СТАРТЕ (RENDERER)  [стр. 9353]
//   68. TRAY CONTROLS  [стр. 9447]
//   69. ПРОГРЕСС ТРЕКА ДЛЯ МОБИЛЬНОГО (реальная позиция из GSMTC, без накрутки таймером)  [стр. 9532]
//   70. ПЕРЕХВАТ СОБЫТИЙ  [стр. 9582]
//   71. HOVER CLICK — "Наведи и кликни" (ПОЛНАЯ ВЕРСИЯ)  [стр. 9696]
//   72. СОЗДАНИЕ И УПРАВЛЕНИЕ КОЛЬЦОМ  [стр. 9709]
//   73. ПРОВЕРКА КЛИКАБЕЛЬНОСТИ В ОСНОВНОМ ОКНЕ  [стр. 9779]
//   74. УПРАВЛЕНИЕ ОТСЧЁТОМ  [стр. 9813]
//   75. ИНЖЕКТ В WEBVIEW (С ПОДДЕРЖКОЙ ПОКАЗА КОЛЬЦА)  [стр. 9891]
//   76. ОБРАБОТЧИК СООБЩЕНИЙ ИЗ WEBVIEW  [стр. 10067]
//   77. ОБРАБОТЧИКИ МЫШИ В ОСНОВНОМ ОКНЕ  [стр. 10120]
//   78. ОТПРАВКА СТАТУСА ВО ВСЕ WEBVIEW  [стр. 10151]
//   79. ПЕРЕКЛЮЧЕНИЕ HOVER CLICK  [стр. 10165]
//   80. ИНИЦИАЛИЗАЦИЯ  [стр. 10189]
//   81. HOVER-АКТИВАЦИЯ САМОЙ КНОПКИ 🖱️ (задержка 1.5 сек)  [стр. 10193]
//   82. ПЕРЕХВАТ СОЗДАНИЯ WEBVIEW  [стр. 10319]
//   83. ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ  [стр. 10343]
//   84. ПОЛНАЯ СИСТЕМА ГОРЯЧИХ КЛАВИШ (РАБОТАЕТ СО ВСЕМИ КЛАВИШАМИ)  [стр. 10646]
//   85. НОРМАЛИЗАЦИЯ КЛАВИШ  [стр. 10665]
//   86. ПРОВЕРКА КОМБИНАЦИИ  [стр. 10730]
//   87. ОБРАБОТЧИКИ СОБЫТИЙ  [стр. 10760]
//   88. РЕГИСТРАЦИЯ КЛАВИШ  [стр. 10848]
//   89. UI  [стр. 10904]
//   90. ИНИЦИАЛИЗАЦИЯ  [стр. 10986]
//   91. ОБРАБОТЧИК ИЗ MAIN ДЛЯ RENDERER КЛАВИШ  [стр. 11039]
//   92. ЗАПУСК  [стр. 11057]
//   93. ПРОВЕРКА ОБНОВЛЕНИЙ (С УМНЫМ ИГНОРИРОВАНИЕМ)  [стр. 11093]
//   94. НАСТРОЙКИ — ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК + ПОИСК  [стр. 11332]
//   95. ПОИСК В YOUTUBE MUSIC ЧЕРЕЗ NEUROСЕТЬ  [стр. 11423]
//   96. ОПРЕДЕЛЕНИЕ PLAY/PAUSE ПО АУДИОДАННЫМ ОТ C#  [стр. 11666]
//   97. ОТПРАВКА СТАТУСА В МОБИЛЬНЫЙ СЕРВЕР  [стр. 11767]
//   98. ПЕРЕМОТКА С МОБИЛЬНОГО  [стр. 11896]
//   99. ЭКСПОРТ / ИМПОРТ НАСТРОЕК  [стр. 11978]
//  100. DISCORD RPC  [стр. 12308]
//  101. СИСТЕМА КОМАНДНЫХ КОДОВ ДЛЯ НЕЙРОСЕТИ  [стр. 12569]
//  102. ОБРАБОТЧИК ОТВЕТОВ НЕЙРОСЕТИ  [стр. 12679]
//  103. ФУНКЦИЯ ДЛЯ НЕЙРОСЕТИ (КАК ОНА БУДЕТ ОТПРАВЛЯТЬ КОМАНДЫ)  [стр. 12706]
//  104. МОДИФИЦИРОВАННАЯ ФУНКЦИЯ ДЛЯ ЧАТА  [стр. 12735]
//  105. ТЕСТОВЫЕ ФУНКЦИИ  [стр. 12756]
//  106. АДАПТИВНАЯ ГРОМКОСТЬ (РАБОТАЕТ ЧЕРЕЗ VolumeManager)  [стр. 12792]
//  107. УПРАВЛЕНИЕ ГРОМКОСТЬЮ С АВТО-СКРЫТИЕМ  [стр. 13247]
//  108. ИНИЦИАЛИЗАЦИЯ  [стр. 13392]
//  109. TRAY CONTROLS INIT  [стр. 13410]
//  110. ЧАТ: СОСТОЯНИЕ, ОНЛАЙН И УВЕДОМЛЕНИЯ  [стр. 13440]
//  111. БАЗА ЗНАНИЙ И GIGACHAT  [стр. 13490]
//  112. ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: СПИСОК  [стр. 13713]
//  113. GIF-ФОН  [стр. 13797]
//  114. СПЛЕШ-ЭКРАН  [стр. 13901]
//  115. ПРОСТОЙ ПОЛЗУНОК ГРОМКОСТИ (ТОЛЬКО ЧЕРЕЗ VolumeController)  [стр. 14009]
//  116. ПАСХАЛКА — клик по версии  [стр. 14318]
//  117. ПАНЕЛЬ РАСШИРЕНИЙ — ЕДИНАЯ ИНИЦИАЛИЗАЦИЯ  [стр. 14642]
//  118. ONBOARDING — приветствие при первом запуске (UPDATED)  [стр. 15090]
//  119. ТЕЛЕМЕТРИЯ (СБОР АНОНИМНОЙ СТАТИСТИКИ)  [стр. 15253]
//  120. ОБРАТНАЯ СВЯЗЬ (ФОРМА ОТЗЫВА)  [стр. 15347]
//  121. ПОМОЩЬ ПО ЛОКАЛЬНОМУ API  [стр. 15461]
//  122. ЧАТ: UI, ИСТОРИЯ И ОТПРАВКА  [стр. 15615]
//  123. ОСНОВНАЯ ФУНКЦИЯ ОТПРАВКИ СООБЩЕНИЯ В AI  [стр. 15881]
//  124. ДЕЛАЕМ ФУНКЦИИ ГЛОБАЛЬНЫМИ  [стр. 16086]
//  125. ЧАТ: WEBSOCKET-СОЕДИНЕНИЕ И КОМАНДЫ  [стр. 16107]
//  126. ПАНЕЛЬ ОБЛОЖКИ  [стр. 16442]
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
        globalUpdateStatsUI = updateStatsUI;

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
const APP_VERSION = '3.8.0';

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


// ============================================================
// МЕДИА-КОМАНДЫ И ГРОМКОСТЬ (UI)
// ============================================================

const COMMAND_CODES = {
    PLAY: '🎵[CMD:PLAY]',
    PAUSE: '🎵[CMD:PAUSE]',
    STOP: '🎵[CMD:STOP]',
    NEXT: '🎵[CMD:NEXT]',
    PREV: '🎵[CMD:PREV]',
    VOLUME_UP: '🎵[CMD:VOLUP]',
    VOLUME_DOWN: '🎵[CMD:VOLDOWN]',
    VOLUME_SET: '🎵[CMD:VOLSET:',
    MUTE: '🎵[CMD:MUTE]',
    UNMUTE: '🎵[CMD:UNMUTE]',
    TOGGLE: '🎵[CMD:TOGGLE]',
};

// Отправка команд в VolumeController
async function sendMediaCommand(command) {
    try {
        let result;
        switch(command) {
            case 'playpause': 
                result = await window.electronAPI.mediaPlayPause(); 
                break;
            case 'stop': 
                result = await window.electronAPI.mediaStop(); 
                break;
            case 'next': 
                result = await window.electronAPI.mediaNext(); 
                break;
            case 'previous': 
                result = await window.electronAPI.mediaPrevious(); 
                break;
            default: return false;
        }
        return result;
    } catch (err) {
        console.error('Ошибка отправки команды:', err);
        return false;
    }
}

// Минимальная громкость приложения: полный 0 ломает определение «играет / не играет» по звуку
const MIN_VOLUME_PERCENT = 1;
function clampVolumePercent(p) {
    p = Number(p);
    if (!Number.isFinite(p)) return MIN_VOLUME_PERCENT;
    return Math.max(MIN_VOLUME_PERCENT, Math.min(100, Math.round(p)));
}

// Установка громкости
async function setMediaVolume(percent) {
    const safePercent = clampVolumePercent(percent);
    const volume = safePercent / 100;
    currentMediaVolume = safePercent;
    
    try {
        const response = await fetch('http://localhost:9876/set-volume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ volume })
        });
        const data = await response.json();
        if (data.success) {
            syncVolumeUI(safePercent);
        }
        return data.success;
    } catch (err) {
        console.error('Ошибка установки громкости:', err);
        return false;
    }
}


// Обновление UI громкости
function updateVolumeUI(percent) {
    percent = clampVolumePercent(percent);
    const slider = document.getElementById('homeVolumeSlider');
    const display = document.getElementById('homeVolumeDisplay');
    if (slider) slider.value = percent;
    if (display) display.textContent = `${percent}%`;
    currentMediaVolume = percent;
}

// Обновление кнопки Play/Pause
function updatePlayButton(isPlayingState) {
    const playBtn = document.getElementById('mediaPlayBtn');
    const playIcon = document.getElementById('playIcon');
    const statusEl = document.getElementById('mediaStatus');

    isMediaPlaying = isPlayingState;

    if (!playBtn || !playIcon) return;

    if (isPlayingState) {
        playIcon.innerHTML = ic('pause');
        playBtn.classList.add('playing');
    } else {
        playIcon.innerHTML = ic('play');
        playBtn.classList.remove('playing');
    }
}

// ========== ОСНОВНЫЕ ДЕЙСТВИЯ ==========

async function handlePlayPause() {
    const before = isMediaPlaying;
    const success = await sendMediaCommand('playpause');
    if (!success) {
        if (typeof showToast === 'function') showToast(_t('js.ne_udalos_pereklyuchit_vosproizveden'), 'error');
        return false;
    }

    // Оптимистичный UI: мгновенно отражаем ожидаемое состояние
    updatePlayButton(!before);
    if (typeof showToast === 'function') {
        showToast(!before ? _t('js.vosproizvedenie') : _t('js.pauza'), 'success');
    }

    // Через 700 мс спрашиваем реальное состояние — если расходится, применяем его.
    // Это лечит баг «после стопа Play показывает играет, хотя плеер стоит».
    setTimeout(async () => {
        try {
            const st = await window.electronAPI.mediaGetState();
            if (typeof st?.is_playing === 'boolean' && st.is_playing !== isMediaPlaying) {
                applySystemPlayState(st.is_playing);
            }
        } catch (e) { /* нет IPC — не критично */ }
    }, 700);

    return success;
}

async function handleStop() {
    const success = await sendMediaCommand('stop');
    if (!success) {
        if (typeof showToast === 'function') showToast(_t('js.ne_udalos_ostanovit'), 'error');
        return false;
    }

    updatePlayButton(false);
    const statusEl = document.getElementById('mediaStatus');
    if (statusEl) {
        statusEl.textContent = _t('js.ostanovleno');
        statusEl.className = 'media-status-stopped';
    }
    if (typeof showToast === 'function') showToast(_t('js.vosproizvedenie_polnostyu_ostanovlen'), 'info');

    // После стопа тоже сверяемся: keybd_event асинхронный, watcher шлёт info с задержкой
    setTimeout(async () => {
        try {
            const st = await window.electronAPI.mediaGetState();
            if (typeof st?.is_playing === 'boolean' && st.is_playing !== isMediaPlaying) {
                applySystemPlayState(st.is_playing);
            }
        } catch (e) {}
    }, 700);

    return success;
}

async function handleStop() {
    const success = await sendMediaCommand('stop');
    if (success) {
        updatePlayButton(false);
        const statusEl = document.getElementById('mediaStatus');
        if (statusEl) {
            statusEl.textContent = _t('js.ostanovleno');
            statusEl.className = 'media-status-stopped';
        }
        if (typeof showToast === 'function') {
            showToast(_t('js.vosproizvedenie_polnostyu_ostanovlen'), 'info');
        }
    } else {
        if (typeof showToast === 'function') {
            showToast(_t('js.ne_udalos_ostanovit'), 'error');
        }
    }
    return success;
}

async function handleNext() {
    const success = await sendMediaCommand('next');
    if (success) {
        if (typeof showToast === 'function') {
            showToast(_t('js.sleduyuschiy_trek'), 'success');
        }
    } else {
        if (typeof showToast === 'function') {
            showToast(_t('js.ne_udalos_pereklyuchit'), 'error');
        }
    }
    return success;
}

async function handlePrevious() {
    const success = await sendMediaCommand('previous');
    if (success) {
        if (typeof showToast === 'function') {
            showToast(_t('js.predyduschiy_trek'), 'success');
        }
    } else {
        if (typeof showToast === 'function') {
            showToast(_t('js.ne_udalos_pereklyuchit'), 'error');
        }
    }
    return success;
}

// ========== ПАРСИНГ КОМАНД ==========

function parseAICommand(text) {
    if (!text) return [];

    // Снимаем markdown-обёртки и невидимые символы
    const clean = String(text)
        .replace(/\*\*/g, '')
        .replace(/`/g, '')
        .replace(/\u200B/g, '');

    const commands = [];

    if (clean.includes(COMMAND_CODES.PLAY))        commands.push({ command: 'play',        raw: COMMAND_CODES.PLAY });
    if (clean.includes(COMMAND_CODES.PAUSE))       commands.push({ command: 'pause',       raw: COMMAND_CODES.PAUSE });
    if (clean.includes(COMMAND_CODES.STOP))        commands.push({ command: 'stop',        raw: COMMAND_CODES.STOP });
    if (clean.includes(COMMAND_CODES.NEXT))        commands.push({ command: 'next',        raw: COMMAND_CODES.NEXT });
    if (clean.includes(COMMAND_CODES.PREV))        commands.push({ command: 'prev',        raw: COMMAND_CODES.PREV });
    if (clean.includes(COMMAND_CODES.VOLUME_UP))   commands.push({ command: 'volume_up',   raw: COMMAND_CODES.VOLUME_UP });
    if (clean.includes(COMMAND_CODES.VOLUME_DOWN)) commands.push({ command: 'volume_down', raw: COMMAND_CODES.VOLUME_DOWN });
    if (clean.includes(COMMAND_CODES.MUTE))        commands.push({ command: 'mute',        raw: COMMAND_CODES.MUTE });
    if (clean.includes(COMMAND_CODES.UNMUTE))      commands.push({ command: 'unmute',      raw: COMMAND_CODES.UNMUTE });
    if (clean.includes(COMMAND_CODES.TOGGLE))      commands.push({ command: 'toggle',      raw: COMMAND_CODES.TOGGLE });

    const volMatch = clean.match(/🎵\[CMD:VOLSET:(\d+)\]/);
    if (volMatch) {
        const vol = parseInt(volMatch[1], 10);
        if (!isNaN(vol) && vol >= 0 && vol <= 100) {
            commands.push({ command: 'volume_set', value: vol, raw: volMatch[0] });
        }
    }

    return commands;
}

// Выполнение команд из нейросети
async function executeAICommands(commands) {
    if (!commands || commands.length === 0) return [];
    
    const results = [];
    for (const cmd of commands) {
        try {
            let result = false;
            
            switch(cmd.command) {
                case 'play':
                    if (!isMediaPlaying) result = await handlePlayPause();
                    else result = true;
                    break;
                case 'pause':
                    if (isMediaPlaying) result = await handlePlayPause();
                    else result = true;
                    break;
                case 'stop':
                    result = await handleStop();
                    break;
                case 'next':
                    result = await handleNext();
                    break;
                case 'prev':
                    result = await handlePrevious();
                    break;
                case 'volume_up':
                    const volUp = Math.min(100, currentMediaVolume + 10);
                    result = await setMediaVolume(volUp);
                    updateVolumeUI(volUp);
                    break;
                case 'volume_down':
                    const volDown = Math.max(MIN_VOLUME_PERCENT, currentMediaVolume - 10);
                    result = await setMediaVolume(volDown);
                    updateVolumeUI(volDown);
                    break;
                case 'volume_set':
                    result = await setMediaVolume(cmd.value);
                    updateVolumeUI(cmd.value);
                    break;
                case 'mute':
                    result = await setMediaVolume(MIN_VOLUME_PERCENT);
                    updateVolumeUI(MIN_VOLUME_PERCENT);
                    break;
                case 'unmute':
                    const savedVol = parseInt(localStorage.getItem('mediaVolume')) || 50;
                    result = await setMediaVolume(savedVol);
                    updateVolumeUI(savedVol);
                    break;
                case 'toggle':
                    result = await handlePlayPause();
                    break;
                default:
                    console.log('Неизвестная команда:', cmd.command);
            }
            
            results.push({ command: cmd.command, success: result });
        } catch (err) {
            console.error('Ошибка выполнения команды:', cmd.command, err);
            results.push({ command: cmd.command, success: false, error: err.message });
        }
    }
    return results;
}

// Обработчик ответа нейросети
function handleAIResponse(responseText) {
    if (!responseText) return { text: '', commands: [] };
    
    const commands = parseAICommand(responseText);
    
    if (commands && commands.length > 0) {
        executeAICommands(commands).then(results => {
            console.log('📊 Результаты выполнения команд:', results);
        });
        
        let cleanText = responseText;
        for (const cmd of commands) {
            cleanText = cleanText.replace(cmd.raw, '');
        }
        cleanText = cleanText.replace(/\s+/g, ' ').trim();
        
        return {
            text: cleanText || _t('js.komanda_vypolnena'),
            commands: commands
        };
    }
    
    return { text: responseText, commands: [] };
}

// Обработчик команд из чата
async function handleChatAICommand(message) {
    const commands = parseAICommand(message);
    
    if (commands && commands.length > 0) {
        const results = await executeAICommands(commands);
        const cleanText = message.replace(/🎵\[CMD:[^\]]+\]/g, '').trim();
        return {
            text: cleanText || _t('js.komanda_vypolnena'),
            results: results
        };
    }
    
    return null;
}

// ========== ИНИЦИАЛИЗАЦИЯ МЕДИА-УПРАВЛЕНИЯ ==========

function initMediaControls() {
    const playBtn = document.getElementById('mediaPlayBtn');
    const stopBtn = document.getElementById('mediaStopBtn');
    const nextBtn = document.getElementById('mediaNextBtn');
    const prevBtn = document.getElementById('mediaPrevBtn');
    const volumeSlider = document.getElementById('homeVolumeSlider');
    const aiInput = document.getElementById('aiCommandInput');
    const aiBtn = document.getElementById('aiCommandBtn');

    if (playBtn) playBtn.onclick = handlePlayPause;
    if (stopBtn) stopBtn.onclick = handleStop;
    if (nextBtn) nextBtn.onclick = handleNext;
    if (prevBtn) prevBtn.onclick = handlePrevious;

if (volumeSlider) {
    volumeSlider.oninput = async (e) => {
        const val = parseInt(e.target.value);
        await setMediaVolume(val);
        syncVolumeUI(val);
    };
    const savedVol = parseInt(localStorage.getItem('mediaVolume')) || 100;
    volumeSlider.value = savedVol;
    const display = document.getElementById('homeVolumeDisplay');
    if (display) display.textContent = `${savedVol}%`;
}

    if (aiBtn && aiInput) {
        aiBtn.onclick = () => {
            const text = aiInput.value.trim();
            if (text) {
                const commands = parseAICommand(text);
                if (commands.length > 0) {
                    executeAICommands(commands);
                    const resultDiv = document.getElementById('aiCommandResult');
                    if (resultDiv) {
                        resultDiv.textContent = _t('js.vypolneno_0', commands.map(c => c.command).join(', '));
                    }
                } else {
                    if (typeof askGigaChat === 'function') {
                        askGigaChat(text);
                    }
                }
                aiInput.value = '';
            }
        };
        aiInput.onkeypress = (e) => {
            if (e.key === 'Enter') aiBtn.click();
        };
    }

    document.querySelectorAll('.quick-ai-btn').forEach(btn => {
        btn.onclick = async () => {
            const command = btn.dataset.command;
            const commands = [{ command: command, raw: '' }];
            await executeAICommands(commands);
            const resultDiv = document.getElementById('aiCommandResult');
            if (resultDiv) {
                resultDiv.textContent = _t('js.vypolneno_0_2', command);
            }
        };
    });

    console.log('🎵 Медиа-управление инициализировано');
    console.log('🎮 Горячие клавиши управляются через настройки');
}

// Обработчик горячих клавиш
if (window.electronAPI && window.electronAPI.onHotkeyPressed) {
    window.electronAPI.onHotkeyPressed((event, action) => {
        console.log(`🎯 Получена горячая клавиша из main: ${action}`);
        
        switch(action) {
            case 'playpause':
                handlePlayPause();
                break;
            case 'next':
                handleNext();
                break;
            case 'prev':
                handlePrevious();
                break;
            case 'stop':
                handleStop();
                break;
            case 'volumeup':
                const sliderUp = document.getElementById('homeVolumeSlider');
                if (sliderUp) {
                    const newVal = Math.min(100, parseInt(sliderUp.value) + 10);
                    sliderUp.value = newVal;
                    sliderUp.dispatchEvent(new Event('input'));
                    showToast(_t('js.gromkost_0', newVal), 'info');
                }
                break;
            case 'volumedown':
                const sliderDown = document.getElementById('homeVolumeSlider');
                if (sliderDown) {
                    const newVal = Math.max(0, parseInt(sliderDown.value) - 10);
                    sliderDown.value = newVal;
                    sliderDown.dispatchEvent(new Event('input'));
                    showToast(_t('js.gromkost_0_2', newVal), 'info');
                }
                break;
            default:
                console.log(`⚠️ Неизвестное действие: ${action}`);
        }
    });
}

console.log('🎮 Обработчик горячих клавиш из main зарегистрирован');

function getKeyName(key) {
    // === СПЕЦИАЛЬНЫЕ КЛАВИШИ ===
    const specialKeys = {
        ' ': 'Space',
        'Tab': 'Tab',
        'Escape': 'Escape',
        'Enter': 'Enter',
        'Backspace': 'Backspace',
        'Delete': 'Delete',
        'Insert': 'Insert',
        'Home': 'Home',
        'End': 'End',
        'PageUp': 'PageUp',
        'PageDown': 'PageDown',
        'ArrowUp': 'ArrowUp',
        'ArrowDown': 'ArrowDown',
        'ArrowLeft': 'ArrowLeft',
        'ArrowRight': 'ArrowRight',
        'F1': 'F1', 'F2': 'F2', 'F3': 'F3', 'F4': 'F4',
        'F5': 'F5', 'F6': 'F6', 'F7': 'F7', 'F8': 'F8',
        'F9': 'F9', 'F10': 'F10', 'F11': 'F11', 'F12': 'F12',
        'MediaTrackNext': 'MediaTrackNext',
        'MediaTrackPrevious': 'MediaTrackPrevious',
        'MediaPlayPause': 'MediaPlayPause',
        'MediaStop': 'MediaStop',
        'VolumeUp': 'VolumeUp',
        'VolumeDown': 'VolumeDown',
        'VolumeMute': 'VolumeMute',
        'NumLock': 'NumLock',
        'CapsLock': 'CapsLock',
        'ScrollLock': 'ScrollLock',
        'PrintScreen': 'PrintScreen',
        'Pause': 'Pause',
        'ContextMenu': 'ContextMenu',
    };
    
    // === NUMPAD КЛАВИШИ ===
    // Клавиши с Numpad имеют свойство key: "1", "2", "3" и т.д.
    // Но чтобы их отличить от верхнего ряда, нужно проверить location === 3 (DOM_KEY_LOCATION_NUMPAD)
    // Однако в событии keydown мы получаем просто "1", "2"... 
    // Поэтому определяем по коду клавиши (code)
    const numpadMap = {
        'Numpad0': 'Numpad0',
        'Numpad1': 'Numpad1',
        'Numpad2': 'Numpad2',
        'Numpad3': 'Numpad3',
        'Numpad4': 'Numpad4',
        'Numpad5': 'Numpad5',
        'Numpad6': 'Numpad6',
        'Numpad7': 'Numpad7',
        'Numpad8': 'Numpad8',
        'Numpad9': 'Numpad9',
        'NumpadAdd': 'NumpadAdd',
        'NumpadSubtract': 'NumpadSubtract',
        'NumpadMultiply': 'NumpadMultiply',
        'NumpadDivide': 'NumpadDivide',
        'NumpadDecimal': 'NumpadDecimal',
        'NumpadEnter': 'NumpadEnter',
    };
    
    // Проверяем специальные клавиши
    if (specialKeys[key]) return specialKeys[key];
    
    // Проверяем Numpad (по коду, а не по key)
    // В событии keydown можно получить code через event.code
    // Мы передаём key, но в коде ниже мы будем использовать event.code
    
    // Цифры и буквы (1 символ) — возвращаем в верхнем регистре
    if (key.length === 1) {
        // Проверяем, не является ли это цифрой с Numpad (через event.code)
        // Но мы не можем проверить code здесь, поэтому делаем отдельную обработку в событии
        return key.toUpperCase();
    }
    
    // Если ничего не подошло — возвращаем как есть
    return key;
}

// ========== ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ ==========

window.mediaControls = {
    play: handlePlayPause,
    stop: handleStop,
    next: handleNext,
    prev: handlePrevious,
    seekBy: (ms) => seekByMs(ms),     // например mediaControls.seekBy(10000)
    seekTo: (ms) => seekToMs(ms),     // абсолютная позиция в мс
    volume: (percent) => {
        setMediaVolume(percent);
        updateVolumeUI(percent);
    },
    ai: (command) => {
        const commands = parseAICommand(command);
        if (commands.length > 0) {
            executeAICommands(commands);
        } else if (typeof askGigaChat === 'function') {
            askGigaChat(command);
        }
    },
    parseCommand: parseAICommand
};

console.log('🎮 Доступно: mediaControls.play(), .stop(), .next(), .prev(), .volume(50), .ai("команда")');

// ========== АВТОЗАПУСК МЕДИА-УПРАВЛЕНИЯ ==========

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initMediaControls, 500);
    });
} else {
    setTimeout(initMediaControls, 500);
}


// ============================================================
// СТАТИСТИКА ПРОСЛУШИВАНИЯ: ХЕЛПЕРЫ
// ============================================================

function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return _t('js.0_ch_1_min', hours, minutes);
    return _t('js.0_min', minutes);
}

function getTopArtistsByTime(limit = 5) {
    const artistStats = JSON.parse(localStorage.getItem('artistListenTimeSeconds') || '{}');
    return Object.entries(artistStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([name, seconds]) => ({ 
            name, 
            seconds,
            minutes: Math.floor(seconds / 60),
            formatted: formatTime(seconds)
        }));
}

function getDetailedStatsForLastDays(days = 7) {
    const dailyTime = JSON.parse(localStorage.getItem('dailyListenTimeSeconds') || '{}');
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = getLocalDateStr(date);
        const dayName = date.toLocaleDateString(I18N.tag, { weekday: 'short' });
        const seconds = dailyTime[dateStr] || 0;
        result.push({
            date: dateStr,
            dayName: dayName,
            seconds: seconds,
            formatted: formatTime(seconds)
        });
    }
    return result;
}

function getTotalListenTime() {
    const seconds = parseInt(localStorage.getItem('totalListenTimeSeconds') || '0');
    return {
        seconds: seconds,
        minutes: Math.floor(seconds / 60),
        hours: Math.floor(seconds / 3600),
        formatted: formatTime(seconds)
    };
}

function addListenTimeToArtist(artist, seconds) {
    if (!artist || artist === _t('js.neizvesten')) return;
    if (seconds < 30) return;
    
    let artistStats = JSON.parse(localStorage.getItem('artistListenTimeSeconds') || '{}');
    artistStats[artist] = (artistStats[artist] || 0) + seconds;
    
    // Ограничиваем топ-50
    const sorted = Object.entries(artistStats).sort((a, b) => b[1] - a[1]);
    if (sorted.length > 50) {
        const toKeep = Object.fromEntries(sorted.slice(0, 50));
        localStorage.setItem('artistListenTimeSeconds', JSON.stringify(toKeep));
    } else {
        localStorage.setItem('artistListenTimeSeconds', JSON.stringify(artistStats));
    }
    
    console.log(`📊 +${seconds} сек для ${artist}`);
}

function addTotalListenTime(seconds) {
    if (seconds < 30) return;
    const total = parseInt(localStorage.getItem('totalListenTimeSeconds') || '0');
    localStorage.setItem('totalListenTimeSeconds', total + seconds);
}

function getLocalDateStr(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function updateDailyStats(seconds) {
    const today = getLocalDateStr();
    const dailyTime = JSON.parse(localStorage.getItem('dailyListenTimeSeconds') || '{}');
    dailyTime[today] = (dailyTime[today] || 0) + seconds;
    localStorage.setItem('dailyListenTimeSeconds', JSON.stringify(dailyTime));
}



// ============================================================
// ПРЕМИУМ: УСТРОЙСТВО, СТАТУС И ФУНКЦИИ
// ============================================================

async function getDeviceId() {
    let deviceId = localStorage.getItem('device_id');
    if (!deviceId) {
        deviceId = crypto.randomUUID ? crypto.randomUUID() : 'device_' + Math.random().toString(36).substr(2, 16);
        localStorage.setItem('device_id', deviceId);
    }
    return deviceId;
}

async function checkPremiumStatus() {
    premiumStatus = { isPremium: true, daysLeft: 999 }; // Всегда Премиум
    return premiumStatus;
}

function hasFeature(feature) {
    return true; // Все функции доступны
}


function closePremiumModal() {
    document.getElementById('premiumModal').style.display = 'none';
}



        
         
        class ParticleBackground {
            constructor() {
                this.canvas = document.createElement('canvas');
                this.canvas.id = 'particle-bg';
                this.ctx = this.canvas.getContext('2d');
                document.body.insertBefore(this.canvas, document.body.firstChild);
                this.particles = [];
                this.colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9'];
                this.init();
                this.animate();
                window.addEventListener('resize', () => this.resize());
            }
            
            init() {
                this.resize();
                for(let i = 0; i < 150; i++) {
                    this.particles.push({
                        x: Math.random() * this.width,
                        y: Math.random() * this.height,
                        radius: Math.random() * 4 + 1,
                        alpha: Math.random() * 0.5,
                        speedX: (Math.random() - 0.5) * 0.3,
                        speedY: (Math.random() - 0.5) * 0.2,
                        color: this.colors[Math.floor(Math.random() * this.colors.length)]
                    });
                }
            }
            
            resize() {
                this.width = window.innerWidth;
                this.height = window.innerHeight;
                this.canvas.width = this.width;
                this.canvas.height = this.height;
            }
            
            animate() {
                // Режим ожидания: частицы не рисуем, проверяем раз в полсекунды
                if (document.hidden ||
                    document.documentElement.classList.contains('mh-light-graphics') ||
                    document.body.classList.contains('standby')) {
                    setTimeout(() => this.animate(), 500);
                    return;
                }
                this.ctx.clearRect(0, 0, this.width, this.height);
                this.particles.forEach(p => {
                    p.x += p.speedX;
                    p.y += p.speedY;
                    if(p.x < -50) p.x = this.width + 50;
                    if(p.x > this.width + 50) p.x = -50;
                    if(p.y < -50) p.y = this.height + 50;
                    if(p.y > this.height + 50) p.y = -50;
                    
                    this.ctx.beginPath();
                    this.ctx.fillStyle = p.color;
                    this.ctx.globalAlpha = p.alpha * 0.4;
                    this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                     
                    this.particles.forEach(p2 => {
                        const dx = p.x - p2.x;
                        const dy = p.y - p2.y;
                        const dist = Math.sqrt(dx*dx + dy*dy);
                        if(dist < 100) {
                            this.ctx.beginPath();
                            this.ctx.strokeStyle = p.color;
                            this.ctx.globalAlpha = 0.1 * (1 - dist/100);
                            this.ctx.lineWidth = 0.5;
                            this.ctx.moveTo(p.x, p.y);
                            this.ctx.lineTo(p2.x, p2.y);
                            this.ctx.stroke();
                        }
                    });
                });
                requestAnimationFrame(() => this.animate());
            }
        }

         
// ============================================================
// ТОСТЫ И МУЗЫКАЛЬНЫЕ ДЕЙСТВИЯ
// ============================================================

function showToast(message, type = 'info', playSound = false) {
    if (playSound && notifySoundEnabled) {
        playNotificationSound();
    }
    
    if (!showNotifications) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    const icon = type === 'success' ? ic('check') : type === 'error' ? ic('close') : ic('info');
    // Эмодзи в начале текста не нужен: иконка уже показана SVG-значком
    message = String(message).replace(/^(?:[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2300-\u23FF\u2139\u2B00-\u2BFF\u2705\u274C\u2728][\uFE0F\u200D]*\s*)+/u, '');
    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-message">${message}</div>
        <div class="toast-progress"></div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }, 10);
}

         
        let isPlaying = false;
        
function doMusicAction(action) {
    const webview = document.querySelector('webview.active');
    if (!webview) {
        console.log('❌ Нет активного webview');
        showToast(_t('js.net_aktivnogo_servisa'), 'error');
        return;
    }
    
    console.log('🎮 Выполняем действие:', action, 'в', webview.id);
    
     

    
     
    let service = webview.id;
    if (!selectors[service]) {
         
        service = 'yandex';
    }
    
    const actionSelectors = selectors[service]?.[action];
    if (!actionSelectors || actionSelectors.length === 0) {
        console.log('❌ Нет селекторов для', action);
        return;
    }
    
     
    const jsCode = `
        (function() {
            const selectors = ${JSON.stringify(actionSelectors)};
            
             
            for (let selector of selectors) {
                const btn = document.querySelector(selector);
                if (btn && btn.offsetParent !== null) {
                    btn.click();
                    console.log('✅ Нажата кнопка:', selector);
                    return { success: true, selector: selector };
                }
            }
            
             
            const allButtons = document.querySelectorAll('button, [role="button"], .player-controls__btn, .ytp-button');
            for (let btn of allButtons) {
                const label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || '').toLowerCase();
                if (action === 'playpause' && (label.includes('play') || label.includes('пауз') || label.includes('воспроиз') || label === 'play' || label === 'pause')) {
                    btn.click();
                    return { success: true, method: 'label', label: label };
                }
                if (action === 'next' && (label.includes('next') || label.includes('след') || label === 'next')) {
                    btn.click();
                    return { success: true, method: 'label', label: label };
                }
                if (action === 'previous' && (label.includes('previous') || label.includes('пред') || label === 'previous')) {
                    btn.click();
                    return { success: true, method: 'label', label: label };
                }
            }
            
            return { success: false };
        })();
    `;
}  


         
        function captureVisualizer() {
    if (!hasFeature('screenshot')) {
        showToast(_t('js.skrinshoty_dostupny_v_premium_versii'), 'info');
        return;
    }
    
    const canvas = isFullscreen ? 
        document.getElementById('viz-fullscreen-canvas') : 
        document.getElementById('visualizer');
    
    if(canvas) {
        const link = document.createElement('a');
        link.download = `visualizer-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
        showToast(_t('js.skrinshot_sohranen'), 'success');
    }
}

         
        function changeThemeWithAnimation(theme) {
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: ${theme === 'dark' ? '#000' : '#fff'};
                z-index: 9999;
                pointer-events: none;
                animation: themeFlash 0.4s ease-out;
            `;
            document.body.appendChild(overlay);
            
            setTimeout(() => {
                changeTheme(theme);
                setTimeout(() => overlay.remove(), 400);
            }, 200);
            showToast(_t('js.tema_izmenena_na_0', theme === 'dark' ? _t('js.temnuyu') : _t('js.svetluyu')), 'info');
        }
        
        function changeTheme(theme) {
            document.body.className = theme + '-theme';
            localStorage.setItem('theme', theme);
        }

         
        function createGlobalRipple(e) {
             
            if(e.target.closest('button') || e.target.closest('.nav-btn') || e.target.closest('.util-btn')) {
                return;
            }
            const ripple = document.createElement('div');
            ripple.className = 'global-ripple';
            ripple.style.left = (e.clientX - 50) + 'px';
            ripple.style.top = (e.clientY - 50) + 'px';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }

         
// ============================================================
// ЗВУКОВЫЕ ЭФФЕКТЫ
// ============================================================

// MH_RAM_PATCH_V2: один общий AudioContext для звуков интерфейса.
// Раньше на каждый клик/переключение создавался новый контекст и не закрывался:
// у каждого свой аудиопоток и буферы, память росла и не возвращалась.
let _mhFxCtx = null;
function mhFxCtx() {
    if (!_mhFxCtx || _mhFxCtx.state === 'closed') {
        _mhFxCtx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' });
    }
    if (_mhFxCtx.state === 'suspended') { try { _mhFxCtx.resume(); } catch (e) {} }
    return _mhFxCtx;
}

function playTone(ctx, freq, duration) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration);
}

function playNoise(ctx, duration) {
    const bufferSize = 4096;
    const noise = ctx.createBufferSource();
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    noise.buffer = buffer;
    const gain = ctx.createGain();
    noise.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    noise.start();
    noise.stop(ctx.currentTime + duration);
}

function playSweep(ctx, startFreq, endFreq, duration) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration);
}

        let lastSoundTime = 0;
const SOUND_COOLDOWN = 200;

function playSwitchSound() {
    if (!soundEnabled) return;
    
    const now = Date.now();
    if (now - lastSoundTime < SOUND_COOLDOWN) return;
    lastSoundTime = now;
    
    try {
        const audioCtx = mhFxCtx();
        
        switch(soundType) {
            case 'beep1':
                playTone(audioCtx, 600, 0.05);
                break;
            case 'beep2':
                playTone(audioCtx, 800, 0.03);
                setTimeout(() => playTone(audioCtx, 1000, 0.03), 50);
                break;
            case 'click':
                playNoise(audioCtx, 0.02);
                break;
            case 'whoosh':
                playSweep(audioCtx, 200, 800, 0.1);
                break;
            default:
                playTone(audioCtx, 600, 0.05);
        }
    } catch (e) {
        console.log('Аудио эффекты не поддерживаются');
    }
}


         
        function loadSettings() {
            const savedColor = localStorage.getItem('hubC') || '#1DB954';
            const autoColorEnabled = localStorage.getItem('autoColorFromArtwork') === 'true';
            const savedZoom = localStorage.getItem('hubZoom') || '1.0';
            const savedSensitivity = localStorage.getItem('vizSensitivity') || '1';
            const savedVizMode = localStorage.getItem('vizMode') || 'bars';
            const savedBtnEffect = localStorage.getItem('btnEffect') || 'pulse';
            const savedTheme = localStorage.getItem('theme') || 'dark';
            const savedServices = localStorage.getItem('activeServices');
            const savedSound = localStorage.getItem('switchSound') || 'beep1';
            const savedNotifySound = localStorage.getItem('notifySound') || 'beep1';
            const savedShowNotifications = localStorage.getItem('showNotifications') !== 'false';
            
            if (savedServices) {
                activeServices = JSON.parse(savedServices);
            }
            
            changeAccentColor(savedColor);
            document.getElementById('autoColorFromArtwork').checked = autoColorEnabled;
            document.getElementById('cp').value = savedColor;
            document.getElementById('zoom-select').value = savedZoom;
            document.getElementById('viz-sensitivity').value = savedSensitivity;
            document.getElementById('viz-mode').value = savedVizMode;
            document.getElementById('btn-effect').value = savedBtnEffect;
            document.getElementById('theme-select').value = savedTheme;
            document.getElementById('sound-select').value = savedSound;
            document.getElementById('notify-sound-select').value = savedNotifySound;
            document.getElementById('showNotificationsCheckbox').checked = savedShowNotifications;
            
            vizSensitivity = parseFloat(savedSensitivity);
            currentVizMode = savedVizMode;
            currentBtnEffect = savedBtnEffect;

            notifySoundType = savedNotifySound;
            notifySoundEnabled = savedNotifySound !== 'off';
            showNotifications = savedShowNotifications;
            
            soundType = savedSound;
            soundEnabled = savedSound !== 'off';
        const savedUserColor = localStorage.getItem('hubC') || '#1DB954';
    originalAccentColor = savedUserColor;
    
    // Загружаем настройки градиента и авто-цвета
    initSimpleGradient();
    initCustomBackground();
    loadAutoColorSetting();
            
            changeTheme(savedTheme);
            
            setTimeout(() => {
                const activeBtn = document.querySelector('.nav-btn.active');
                if (activeBtn) {
                    activeBtn.setAttribute('data-effect', currentBtnEffect);
                }
            }, 100);
        }

         
// ============================================================
// САЙДБАР: РЕСАЙЗ
// ============================================================

function initSidebarResizer() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    
     
    const oldResizer = document.querySelector('.sidebar-resizer');
    if (oldResizer) oldResizer.remove();
    
     
    const resizer = document.createElement('div');
    resizer.className = 'sidebar-resizer';
    sidebar.appendChild(resizer);
    
    let isResizing = false;
    let startX = 0;
    let startWidth = 0;
    let overlay = null;
    
    function createOverlay() {
        overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.zIndex = '9999';
        overlay.style.cursor = 'ew-resize';
        overlay.style.backgroundColor = 'transparent';
        document.body.appendChild(overlay);
        return overlay;
    }
    
    function removeOverlay() {
        if (overlay) {
            overlay.remove();
            overlay = null;
        }
    }
    
    function onMouseDown(e) {
        isResizing = true;
        startX = e.clientX;
        startWidth = sidebar.offsetWidth;
        
        document.body.style.cursor = 'ew-resize';
        document.body.style.userSelect = 'none';
        sidebar.classList.add('resizing');
        
        createOverlay();
        overlay.addEventListener('mousemove', onMouseMove);
        overlay.addEventListener('mouseup', onMouseUp);
        
        e.preventDefault();
        e.stopPropagation();
    }
    
    function onMouseMove(e) {
        if (!isResizing) return;
        
        let delta = e.clientX - startX;
        let newWidth = startWidth + delta;
        
         
        newWidth = Math.min(280, Math.max(50, newWidth));
        
        sidebar.style.width = newWidth + 'px';
        
         
        localStorage.setItem('sidebarWidth', newWidth);
    }
    
    function onMouseUp(e) {
        if (!isResizing) return;
        
        isResizing = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        sidebar.classList.remove('resizing');
        
        removeOverlay();
        
         
        const finalWidth = sidebar.offsetWidth;
        localStorage.setItem('sidebarWidth', finalWidth);
        
        e.preventDefault();
    }
    
     
    resizer.addEventListener('mousedown', onMouseDown);
    
     
    const savedWidth = localStorage.getItem('sidebarWidth');
    if (savedWidth) {
        const width = parseInt(savedWidth);
        if (!isNaN(width) && width >= 50 && width <= 280) {
            sidebar.style.width = width + 'px';
        } else {
            sidebar.style.width = '60px';
        }
    } else {
        sidebar.style.width = '60px';
    }
}

         
        async function loadAudioDevices() {
            try {
                const tempStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                tempStream.getTracks().forEach(track => track.stop());
                
                const devices = await navigator.mediaDevices.enumerateDevices();
                const audioInputs = devices.filter(d => d.kind === 'audioinput');
                
                const select = document.getElementById('audio-device');
                select.innerHTML = `<option value="">${_t('js.vyklyucheno')}</option>`;
                
                audioInputs.forEach(device => {
                    const option = document.createElement('option');
                    option.value = device.deviceId;
                    let label = device.label || _t('js.mikrofon');
                    if (label.toLowerCase().includes('cable') || label.toLowerCase().includes('vb-audio')) {
                        label = '🎵 ' + label;
                    }
                    option.textContent = label;
                    select.appendChild(option);
                });
                
                const savedDevice = localStorage.getItem('audioDevice');
                if (savedDevice) {
                    select.value = savedDevice;
                    await selectAudioDevice(savedDevice);
                }
                
            } catch (error) {
                console.log('Нет доступа к микрофону');
            }
        }

         
// ============================================================
// АУДИО-УСТРОЙСТВО И ВИЗУАЛИЗАЦИЯ
// ============================================================

async function selectAudioDevice(deviceId) {
    // Если мы в Modern-режиме – полностью игнорируем выбор микрофона
    if (audioMode !== 0) return;

    try {
        if (!deviceId) {
            useFakeVisualizer = true;
            if (analyser) analyser = null;
            startVisualizer();
            updateAudioStatus();
            return;
        }

        // Сохраняем только в localStorage
        localStorage.setItem('selectedMicDeviceId', deviceId);

        // НЕ отправляем fetch – конфиг обновляется только при смене режима

        // Создаём поток из микрофона
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                deviceId: { exact: deviceId },
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });

        if (!modernAudioCtx) {
            modernAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        const micAnalyser = modernAudioCtx.createAnalyser();
        micAnalyser.fftSize = 1024;
        micAnalyser.smoothingTimeConstant = 0.4;
        const source = modernAudioCtx.createMediaStreamSource(stream);
        source.connect(micAnalyser);

        analyser = micAnalyser;
        useFakeVisualizer = false;
        startVisualizer();
        updateAudioStatus();

    } catch (err) {
        console.error('❌ Ошибка выбора микрофона:', err);
        useFakeVisualizer = true;
        analyser = null;
        startVisualizer();
    }
}

         
        function initTitlebarEqualizer() {
            const eqBars = document.querySelectorAll('.eq-bar');
            function updateEq() {
                // Режим ожидания: эквалайзер скрыт, не тратим кадры
                if (document.body.classList.contains('standby')) {
                    setTimeout(updateEq, 400);
                    return;
                }
                if(analyser && !useFakeVisualizer && eqBars.length) {
                    const data = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(data);
                    for(let i = 0; i < eqBars.length; i++) {
                        const height = (data[i * 4] / 255) * 20;
                        eqBars[i].style.height = Math.max(3, height) + 'px';
                    }
                } else {
                    for(let i = 0; i < eqBars.length; i++) {
                        const height = Math.sin(Date.now() * 0.005 + i) * 10 + 12;
                        eqBars[i].style.height = Math.max(3, height) + 'px';
                    }
                }
                requestAnimationFrame(updateEq);
            }
            updateEq();
        }

         
function drawVisualization(ctx, width, height, accentColor, dataArray, isFullscreenMode = false) {
    const sensitivity = vizSensitivity * (isFullscreenMode ? 1.5 : 1);
    const time = Date.now() * 0.005;
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 2 - 20;

    if (currentVizMode !== 'gif') {
        const gifOverlay = document.getElementById('gifOverlay');
        if (gifOverlay) gifOverlay.style.display = 'none';
    }

    let avgVolume = 0.5;
    if (dataArray) {
        let sum = 0;
        for (let i = 0; i < Math.min(dataArray.length, 64); i++) sum += dataArray[i];
        avgVolume = (sum / 64 / 255) * sensitivity;
        avgVolume = Math.min(1, Math.max(0.1, avgVolume));
    } else {
        avgVolume = (Math.sin(time) * 0.5 + 0.5) * sensitivity;
    }

    // Функция для получения hue из акцентного цвета (приблизительно)
    function getHueFromAccent() {
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else if (accentColor.startsWith('rgb')) {
            const match = accentColor.match(/\d+/g);
            r = parseInt(match[0]); g = parseInt(match[1]); b = parseInt(match[2]);
        } else {
            return 120;
        }
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let hue = 0;
        if (max === min) hue = 0;
        else if (max === r) hue = 60 * ((g - b) / (max - min));
        else if (max === g) hue = 60 * (2 + (b - r) / (max - min));
        else hue = 60 * (4 + (r - g) / (max - min));
        if (hue < 0) hue += 360;
        return hue;
    }
    const baseHue = getHueFromAccent();

    switch(currentVizMode) {
        case 'gif':
            const gifOverlay = document.getElementById('gifOverlay');
            if (!currentGifUrl || !gifOverlay.src || currentGifUrl === 'undefined') {
                ctx.fillStyle = accentColor;
                ctx.font = '12px monospace';
                ctx.fillText(_t('js.vyberite_gif_v_nastroykah'), 10, 30);
                if (gifOverlay) gifOverlay.style.display = 'none';
                break;
            }
            gifOverlay.style.display = 'block';
            let gifIntensity = 0.5;
            if (dataArray) {
                let sum = 0;
                for (let i = 0; i < Math.min(dataArray.length, 32); i++) sum += dataArray[i];
                gifIntensity = Math.min(1, Math.max(0.05, (sum / 32 / 255) * sensitivity));
            } else {
                gifIntensity = (Math.sin(time) * 0.5 + 0.5) * sensitivity;
            }
            let scale, rotation, opacity;
            if (gifIntensity < 0.05) { scale = 0.02; opacity = 0.02; rotation = 0; }
            else {
                let t = (gifIntensity - 0.05) / 0.95;
                scale = 0.02 + Math.pow(t, 0.6) * 0.98; // максимум ~1.0
                rotation = (gifIntensity - 0.5) * 2.5;
                opacity = 0.05 + Math.pow(t, 0.7) * 0.9;
            }
            gifOverlay.style.transform = `scale(${scale}) rotate(${rotation}rad)`;
            gifOverlay.style.filter = `drop-shadow(0 0 ${gifIntensity * 30}px ${accentColor})`;
            gifOverlay.style.opacity = opacity;
            ctx.clearRect(0, 0, width, height);
            break;

case 'galaxy':
    const galaxyStars = isFullscreenMode ? 200 : 100;
    for (let i = 0; i < galaxyStars; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
        const angle = i * 137.5 * Math.PI / 180;
        const radius = (maxRadius * 0.3) + intensity * maxRadius * 0.7;
        const x = centerX + Math.cos(angle + time) * radius;
        const y = centerY + Math.sin(angle + time) * radius;
        const size = 1 + intensity * 3;
        ctx.beginPath();
        // Просто используем accentColor как в других визуализациях
        ctx.fillStyle = accentColor;
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    break;

case 'aurora':
    for (let i = 0; i < width; i += 3) {
        let intensity;
        if (dataArray) {
            const dataIndex = Math.floor((i / width) * dataArray.length);
            intensity = (dataArray[dataIndex] / 255) * sensitivity;
        } else {
            intensity = (Math.sin(time + i * 0.03) * 0.5 + 0.5) * sensitivity;
        }
        const waveY = centerY - (intensity * height * 0.4) + Math.sin(i * 0.03 + time * 2) * 20;
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(0, waveY - 20, 0, waveY + 20);
        // Просто используем accentColor с разной прозрачностью
        gradient.addColorStop(0, accentColor);
        gradient.addColorStop(1, `rgba(0, 0, 0, 0.3)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(i, waveY - 15, 2, 30);
    }
    break;

case 'vortex':
    const vortexPoints = isFullscreenMode ? 360 : 180;
    for (let i = 0; i < vortexPoints; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 2 + i * 0.05) * 0.5 + 0.5) * sensitivity;
        const angle = (i / vortexPoints) * Math.PI * 2 + time * 2;
        const radius = maxRadius * (0.2 + intensity * 0.8);
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        // Смешиваем акцентный цвет с чёрным в зависимости от радиуса
        const t = radius / maxRadius; // от 0 до 1
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else {
            r = 29; g = 185; b = 84;
        }
        const gradR = Math.floor(r * (1 - t) + 0 * t);
        const gradG = Math.floor(g * (1 - t) + 0 * t);
        const gradB = Math.floor(b * (1 - t) + 0 * t);
        ctx.beginPath();
        ctx.fillStyle = `rgb(${gradR}, ${gradG}, ${gradB})`;
        ctx.arc(x, y, 2 + intensity * 5, 0, Math.PI * 2);
        ctx.fill();
    }
    break;

case 'starburst':
    const rays = isFullscreenMode ? 48 : 32;
    for (let i = 0; i < rays; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 3 + i) * 0.5 + 0.5) * sensitivity;
        const angle = (i / rays) * Math.PI * 2;
        const rayLength = maxRadius * (0.3 + intensity * 0.7);
        const x2 = centerX + Math.cos(angle) * rayLength;
        const y2 = centerY + Math.sin(angle) * rayLength;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x2, y2);
        
        // Создаём тёмный оттенок акцентного цвета
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else if (accentColor.startsWith('rgb')) {
            const match = accentColor.match(/\d+/g);
            r = parseInt(match[0]); g = parseInt(match[1]); b = parseInt(match[2]);
        } else {
            r = 29; g = 185; b = 84;
        }
        const darkAccent = `rgba(${Math.floor(r * 0.3)}, ${Math.floor(g * 0.3)}, ${Math.floor(b * 0.3)}, 0.9)`;
        
        const grad = ctx.createLinearGradient(centerX, centerY, x2, y2);
        grad.addColorStop(0, accentColor);
        grad.addColorStop(1, darkAccent);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2 + intensity * 8;
        ctx.stroke();
    }
    break;

        case 'bars':
            const barCount = isFullscreenMode ? 48 : 16;
            const barWidth = width / barCount;
            for (let i = 0; i < barCount; i++) {
                let value;
                if (dataArray) {
                    const dataIndex = Math.floor((i / barCount) * dataArray.length);
                    value = (dataArray[dataIndex] / 255) * height * sensitivity;
                } else {
                    value = (Math.sin(time + i * 0.3) * 0.5 + 0.5) * height * sensitivity;
                }
                const barHeight = Math.min(height - 10, Math.max(3, value));
                const x = i * barWidth;
                const y = height - barHeight;
                ctx.fillStyle = accentColor;
                ctx.shadowBlur = isFullscreenMode ? 15 : 5;
                ctx.fillRect(x, y, barWidth - 1, barHeight);
            }
            break;

        case 'wave':
            ctx.beginPath();
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = isFullscreenMode ? 3 : 2;
            if (dataArray) {
                for (let i = 0; i < dataArray.length; i += 2) {
                    const x = (i / dataArray.length) * width;
                    const y = height / 2 + (dataArray[i] / 255 - 0.5) * height * sensitivity;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
            } else {
                for (let i = 0; i < width; i += 5) {
                    const y = height/2 + Math.sin(i * 0.05 + time) * (height * 0.3) * sensitivity;
                    if (i === 0) ctx.moveTo(i, y);
                    else ctx.lineTo(i, y);
                }
            }
            ctx.stroke();
            break;

        case 'circle':
            ctx.beginPath();
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = isFullscreenMode ? 4 : 2;
            for (let i = 0; i < 32; i++) {
                let value;
                if (dataArray) value = dataArray[i * 2] / 255;
                else value = (Math.sin(time + i * 0.2) + 1) / 2;
                const angle = (i / 32) * Math.PI * 2;
                const radius = maxRadius * (0.3 + value * 0.7 * sensitivity);
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
            break;

        case 'dots':
            const dotCount = isFullscreenMode ? 16 : 8;
            for (let i = 0; i < dotCount; i++) {
                let value;
                if (dataArray) value = dataArray[i * 8] / 255;
                else value = (Math.sin(time + i) * 0.5 + 0.5);
                const x = isFullscreenMode ? 30 + (i * (width - 60) / dotCount) : 20 + (i * 15);
                const y = height / 2 + (dataArray ? 0 : Math.sin(time * 2 + i) * 10);
                ctx.beginPath();
                ctx.fillStyle = accentColor;
                ctx.arc(x, y, (isFullscreenMode ? 6 : 3) + value * (isFullscreenMode ? 15 : 8), 0, Math.PI * 2);
                ctx.fill();
            }
            break;

        case 'particles':
            const particleCount = isFullscreenMode ? 50 : 25;
            for (let i = 0; i < particleCount; i++) {
                let intensity;
                if (dataArray) {
                    const dataIndex = Math.floor((i / particleCount) * dataArray.length);
                    intensity = (dataArray[dataIndex] / 255) * sensitivity;
                } else {
                    intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
                }
                if (intensity > 0.1) {
                    const angle = (i / particleCount) * Math.PI * 2 + time;
                    const radius = 20 + intensity * 40;
                    const x = centerX + Math.cos(angle) * radius;
                    const y = centerY + Math.sin(angle) * radius;
                    ctx.beginPath();
                    ctx.fillStyle = accentColor;
                    ctx.arc(x, y, 2 + intensity * 6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            break;

        case 'radial':
            let avg = avgVolume;
            const pulseRadius = maxRadius * (0.3 + avg * 0.7);
            ctx.beginPath();
            ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(centerX, centerY, pulseRadius * 0.6, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 12; i++) {
                let intensity;
                if (dataArray) intensity = (dataArray[i * 4] / 255) * sensitivity;
                else intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
                const angle = (i / 12) * Math.PI * 2;
                const spokeLength = intensity * maxRadius * 0.5;
                const x1 = centerX + Math.cos(angle) * pulseRadius * 0.8;
                const y1 = centerY + Math.sin(angle) * pulseRadius * 0.8;
                const x2 = centerX + Math.cos(angle) * (pulseRadius + spokeLength);
                const y2 = centerY + Math.sin(angle) * (pulseRadius + spokeLength);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }
            break;

        default:
            // fallback на bars
            const fallbackBars = isFullscreenMode ? 32 : 12;
            const fw = width / fallbackBars;
            for (let i = 0; i < fallbackBars; i++) {
                let val = dataArray ? (dataArray[i*2] / 255) * height * sensitivity : (Math.sin(time + i) * 0.5 + 0.5) * height * sensitivity;
                ctx.fillStyle = accentColor;
                ctx.fillRect(i * fw, height - val, fw - 1, val);
            }
    }
    ctx.shadowBlur = 0;
}

        function startVisualizer() {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            
            const canvas = document.getElementById('visualizer');
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            function draw() {
                if (isFullscreen) return;
                ctx.clearRect(0, 0, width, height);
                const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
                
                if (analyser && !useFakeVisualizer) {
                    const dataArray = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(dataArray);
                    drawVisualization(ctx, width, height, accentColor, dataArray, false);
                } else {
                    drawVisualization(ctx, width, height, accentColor, null, false);
                }
                animationFrame = requestAnimationFrame(draw);
            }
            draw();
        }

        function stopAudioCapture() {
            if (mediaStream) {
                mediaStream.getTracks().forEach(t => t.stop());
                mediaStream = null;
            }
            if (source) {
                source.disconnect();
                source = null;
            }
            if (audioContext) {
                audioContext.close();
                audioContext = null;
            }
            analyser = null;
        }

         
        // ============================================================
        // ПОЛНОЭКРАННАЯ ВИЗУАЛИЗАЦИЯ (этап 3)
        // Все настройки здесь (масштаб, чувствительность, режим, фон)
        // хранятся отдельно (ключи fsViz*) и не влияют на малое окно.
        // ============================================================
        const FS_SVG = {
            settings: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.4" fill="currentColor"/><circle cx="15" cy="17" r="2.4" fill="currentColor"/></svg>',
            close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
            upload: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
            trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>'
        };

        function fsStore(key, fallback) {
            try {
                const v = localStorage.getItem('fsViz' + key);
                return (v === null || v === undefined) ? fallback : v;
            } catch (e) { return fallback; }
        }
        function fsSave(key, value) {
            try {
                if (value === null || value === undefined) localStorage.removeItem('fsViz' + key);
                else localStorage.setItem('fsViz' + key, String(value));
            } catch (e) {}
        }

        function expandVisualizer() {
            if (isFullscreen) return;

            const FS_PREMIUM = ['galaxy', 'aurora', 'vortex', 'starburst'];
            const st = {
                mode: fsStore('Mode', null) || currentVizMode,
                scale: parseFloat(fsStore('Scale', '1')) || 1,
                sens: fsStore('Sens', null) !== null ? parseFloat(fsStore('Sens', '1')) : vizSensitivity,
                bg: fsStore('Bg', 'blur'),
                chroma: fsStore('Chroma', '#00ff00'),
                color: fsStore('Color', '#141414')
            };
            if (FS_PREMIUM.includes(st.mode) && !hasFeature('full_viz')) st.mode = 'bars';
            if (!['blur', 'chroma', 'color'].includes(st.bg)) st.bg = 'blur';

            const overlay = document.createElement('div');
            overlay.className = 'viz-fullscreen-overlay';

            const dragStrip = document.createElement('div');
            dragStrip.className = 'vfs-drag';

            const canvas = document.createElement('canvas');
            canvas.className = 'viz-fullscreen-canvas';
            canvas.id = 'viz-fullscreen-canvas';

            const gifImg = document.createElement('img');
            gifImg.className = 'vfs-gif';
            gifImg.style.display = 'none';

            const gifHint = document.createElement('div');
            gifHint.className = 'vfs-gif-hint';
            gifHint.textContent = _t('js.fs_no_gif');
            gifHint.style.display = 'none';

            // --- кнопки сверху справа ---
            const controls = document.createElement('div');
            controls.className = 'vfs-controls';
            const settingsBtn = document.createElement('button');
            settingsBtn.className = 'vfs-btn';
            settingsBtn.innerHTML = FS_SVG.settings;
            settingsBtn.title = _t('js.fs_settings');
            const closeBtn = document.createElement('button');
            closeBtn.className = 'vfs-btn vfs-btn-close';
            closeBtn.innerHTML = FS_SVG.close;
            closeBtn.title = _t('js.fs_close');
            controls.appendChild(settingsBtn);
            controls.appendChild(closeBtn);

            // --- панель настроек ---
            const panel = document.createElement('div');
            panel.className = 'vfs-panel';

            function row(labelText) {
                const r = document.createElement('div');
                r.className = 'vfs-row';
                const l = document.createElement('div');
                l.className = 'vfs-label';
                l.textContent = labelText;
                r.appendChild(l);
                panel.appendChild(r);
                return r;
            }
            function rangeRow(labelText, min, max, step, value, fmt, onInput) {
                const r = row(labelText);
                const wrap = document.createElement('div');
                wrap.className = 'vfs-range';
                const inp = document.createElement('input');
                inp.type = 'range';
                inp.min = min; inp.max = max; inp.step = step; inp.value = value;
                const val = document.createElement('span');
                val.className = 'vfs-val';
                val.textContent = fmt(value);
                inp.addEventListener('input', () => {
                    val.textContent = fmt(inp.value);
                    onInput(parseFloat(inp.value));
                });
                wrap.appendChild(inp);
                wrap.appendChild(val);
                r.appendChild(wrap);
                return inp;
            }

            // Режим визуализации
            const modeRow = row(_t('js.fs_mode'));
            const modeSel = document.createElement('select');
            modeSel.className = 'vfs-select';
            const srcSel = document.getElementById('viz-mode');
            if (srcSel) {
                Array.from(srcSel.options).forEach(o => {
                    const opt = document.createElement('option');
                    opt.value = o.value;
                    opt.textContent = o.textContent.replace(/^[^\p{L}\p{N}]+/u, '').trim();
                    modeSel.appendChild(opt);
                });
            }
            modeSel.value = st.mode;
            modeRow.appendChild(modeSel);

            // Масштаб и чувствительность
            const scaleInp = rangeRow(_t('js.fs_scale'), 0.3, 2, 0.05, st.scale,
                v => Math.round(v * 100) + '%',
                v => { st.scale = v; fsSave('Scale', v); applyLayout(); });
            const sensInp = rangeRow(_t('js.fs_sens'), 0.1, 3, 0.1, st.sens,
                v => parseFloat(v).toFixed(1),
                v => { st.sens = v; fsSave('Sens', v); });

            // GIF
            const gifRow = row('GIF');
            const gifBtns = document.createElement('div');
            gifBtns.className = 'vfs-btnrow';
            const gifInput = document.createElement('input');
            gifInput.type = 'file';
            gifInput.accept = 'image/gif';
            gifInput.style.display = 'none';
            const gifLoadBtn = document.createElement('button');
            gifLoadBtn.className = 'vfs-chip';
            gifLoadBtn.innerHTML = FS_SVG.upload + '<span>' + _t('js.fs_gif_load') + '</span>';
            const gifClearBtn = document.createElement('button');
            gifClearBtn.className = 'vfs-chip';
            gifClearBtn.innerHTML = FS_SVG.trash + '<span>' + _t('js.fs_gif_clear') + '</span>';
            gifBtns.appendChild(gifLoadBtn);
            gifBtns.appendChild(gifClearBtn);
            gifBtns.appendChild(gifInput);
            gifRow.appendChild(gifBtns);

            // Фон
            const bgRow = row(_t('js.fs_bg'));
            const seg = document.createElement('div');
            seg.className = 'vfs-seg';
            const bgButtons = {};
            [['blur', 'js.fs_bg_blur'], ['chroma', 'js.fs_bg_chroma'], ['color', 'js.fs_bg_color']].forEach(([id, key]) => {
                const b = document.createElement('button');
                b.textContent = _t(key);
                b.addEventListener('click', () => { st.bg = id; fsSave('Bg', id); applyBackground(); });
                bgButtons[id] = b;
                seg.appendChild(b);
            });
            bgRow.appendChild(seg);

            const colorWrap = document.createElement('div');
            colorWrap.className = 'vfs-colorwrap';
            const swatches = document.createElement('div');
            swatches.className = 'vfs-swatches';
            const colorInput = document.createElement('input');
            colorInput.type = 'color';
            colorInput.className = 'vfs-color';
            colorWrap.appendChild(swatches);
            colorWrap.appendChild(colorInput);
            bgRow.appendChild(colorWrap);

            const CHROMA_PRESETS = ['#00ff00', '#0000ff', '#ff00ff', '#000000'];
            function buildSwatches() {
                swatches.innerHTML = '';
                if (st.bg !== 'chroma') return;
                CHROMA_PRESETS.forEach(c => {
                    const s = document.createElement('button');
                    s.className = 'vfs-swatch' + (st.chroma.toLowerCase() === c ? ' active' : '');
                    s.style.background = c;
                    s.addEventListener('click', () => {
                        st.chroma = c; fsSave('Chroma', c); colorInput.value = c;
                        applyBackground();
                    });
                    swatches.appendChild(s);
                });
            }
            colorInput.addEventListener('input', () => {
                if (st.bg === 'chroma') { st.chroma = colorInput.value; fsSave('Chroma', st.chroma); }
                else { st.color = colorInput.value; fsSave('Color', st.color); }
                applyBackground();
            });

            const resetBtn = document.createElement('button');
            resetBtn.className = 'vfs-chip vfs-reset';
            resetBtn.textContent = _t('js.fs_reset');
            const note = document.createElement('div');
            note.className = 'vfs-note';
            note.textContent = _t('js.fs_hint_only');
            panel.appendChild(resetBtn);
            panel.appendChild(note);

            overlay.appendChild(dragStrip);
            overlay.appendChild(canvas);
            overlay.appendChild(gifImg);
            overlay.appendChild(gifHint);
            overlay.appendChild(controls);
            overlay.appendChild(panel);
            document.body.appendChild(overlay);

            // ---------- применение настроек ----------
            function baseSize() {
                return Math.min(window.innerWidth, window.innerHeight) * 0.8 * st.scale;
            }
            function applyLayout() {
                const size = Math.max(60, Math.min(4096, Math.round(baseSize())));
                if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
                canvas.style.setProperty('width', size + 'px', 'important');
                canvas.style.setProperty('height', size + 'px', 'important');
                gifImg.style.width = size + 'px';
                gifImg.style.height = size + 'px';
            }
            function applyBackground() {
                Object.keys(bgButtons).forEach(k => bgButtons[k].classList.toggle('active', k === st.bg));
                overlay.classList.toggle('vfs-flat', st.bg !== 'blur');
                if (st.bg === 'blur') {
                    overlay.style.removeProperty('background');
                    overlay.style.removeProperty('backdrop-filter');
                    overlay.style.removeProperty('-webkit-backdrop-filter');
                } else {
                    const c = st.bg === 'chroma' ? st.chroma : st.color;
                    overlay.style.setProperty('background', c, 'important');
                    overlay.style.setProperty('backdrop-filter', 'none', 'important');
                    overlay.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
                    colorInput.value = c;
                }
                colorWrap.style.display = st.bg === 'blur' ? 'none' : 'flex';
                buildSwatches();
            }
            function applyMode() {
                const isGif = st.mode === 'gif';
                canvas.style.visibility = isGif ? 'hidden' : 'visible';
                if (isGif && currentGifUrl && currentGifUrl !== 'undefined') {
                    if (gifImg.getAttribute('src') !== currentGifUrl) gifImg.src = currentGifUrl;
                    gifImg.style.display = 'block';
                    gifHint.style.display = 'none';
                } else {
                    gifImg.style.display = 'none';
                    gifHint.style.display = isGif ? 'block' : 'none';
                }
            }

            modeSel.addEventListener('change', () => {
                const m = modeSel.value;
                if (FS_PREMIUM.includes(m) && !hasFeature('full_viz')) {
                    showToast(_t('js.etot_rezhim_vizualizacii_dostupen_v'), 'info');
                    modeSel.value = st.mode;
                    return;
                }
                st.mode = m; fsSave('Mode', m); applyMode();
            });

            gifLoadBtn.addEventListener('click', () => gifInput.click());
            gifInput.addEventListener('change', () => {
                const file = gifInput.files[0];
                gifInput.value = '';
                if (!file) return;
                if (!file.type.includes('gif')) { showToast(_t('js.fs_gif_bad'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const data = ev.target.result;
                    currentGifUrl = data;
                    try {
                        localStorage.setItem('gifVisualizerUrl', data);
                    } catch (e) {
                        showToast(_t('js.fs_gif_big'), 'info');
                    }
                    const small = document.getElementById('gifOverlay');
                    if (small) { small.src = data; small.style.display = 'none'; }
                    try { showGifPreview(data); } catch (e) {}
                    st.mode = 'gif'; fsSave('Mode', 'gif');
                    modeSel.value = 'gif';
                    applyMode();
                    showToast(_t('js.fs_gif_loaded'), 'success');
                };
                reader.readAsDataURL(file);
            });
            gifClearBtn.addEventListener('click', () => {
                currentGifUrl = null;
                try { localStorage.removeItem('gifVisualizerUrl'); } catch (e) {}
                const small = document.getElementById('gifOverlay');
                if (small) { small.removeAttribute('src'); small.style.display = 'none'; }
                try { document.getElementById('gifPreview').style.display = 'none'; } catch (e) {}
                gifImg.removeAttribute('src');
                applyMode();
            });

            resetBtn.addEventListener('click', () => {
                ['Mode', 'Scale', 'Sens', 'Bg', 'Chroma', 'Color'].forEach(k => fsSave(k, null));
                st.mode = FS_PREMIUM.includes(currentVizMode) && !hasFeature('full_viz') ? 'bars' : currentVizMode;
                st.scale = 1; st.sens = vizSensitivity; st.bg = 'blur';
                st.chroma = '#00ff00'; st.color = '#141414';
                modeSel.value = st.mode;
                scaleInp.value = 1; scaleInp.dispatchEvent(new Event('input'));
                sensInp.value = st.sens; sensInp.dispatchEvent(new Event('input'));
                fsSave('Scale', null); fsSave('Sens', null);
                applyMode(); applyBackground(); applyLayout();
            });

            // ---------- автоскрытие кнопок ----------
            let hideTimer = null, panelOpen = false, uiHover = false, lastY = 9999;
            function showUI() {
                overlay.classList.remove('vfs-idle');
                clearTimeout(hideTimer);
                hideTimer = setTimeout(maybeHide, 2500);
            }
            function maybeHide() {
                if (panelOpen || uiHover || lastY < 70) { hideTimer = setTimeout(maybeHide, 1000); return; }
                overlay.classList.add('vfs-idle');
            }
            function setPanel(open) {
                panelOpen = open;
                panel.classList.toggle('open', open);
                settingsBtn.classList.toggle('active', open);
                showUI();
            }
            settingsBtn.addEventListener('click', () => setPanel(!panelOpen));
            closeBtn.addEventListener('click', () => closeFullscreen());
            [controls, panel].forEach(el => {
                el.addEventListener('mouseenter', () => { uiHover = true; showUI(); });
                el.addEventListener('mouseleave', () => { uiHover = false; showUI(); });
            });
            const onMove = (e) => {
                lastY = e.clientY;
                if (e.clientY < 110) showUI();
            };
            const onKey = (e) => {
                if (e.key !== 'Escape') return;
                if (panelOpen) setPanel(false); else closeFullscreen();
            };
            const onResize = () => applyLayout();
            overlay.addEventListener('mousemove', onMove);
            overlay.addEventListener('mouseleave', () => { lastY = 9999; });
            document.addEventListener('keydown', onKey);
            window.addEventListener('resize', onResize);
            overlay._vfsCleanup = () => {
                clearTimeout(hideTimer);
                document.removeEventListener('keydown', onKey);
                window.removeEventListener('resize', onResize);
            };

            applyLayout();
            applyBackground();
            applyMode();
            showUI();

            isFullscreen = true;
            startFullscreenVisualizer(canvas, st, gifImg, overlay);
        }

        function closeFullscreen() {
            if (!isFullscreen) return;
            if (fullscreenAnimationFrame) cancelAnimationFrame(fullscreenAnimationFrame);
            const overlay = document.querySelector('.viz-fullscreen-overlay');
            if (overlay) {
                if (overlay._vfsCleanup) overlay._vfsCleanup();
                overlay.remove();
            }
            isFullscreen = false;
            startVisualizer();
        }

        function startFullscreenVisualizer(canvas, st, gifImg, overlay) {
            const ctx = canvas.getContext('2d');

            const mainGifOverlay = document.getElementById('gifOverlay');
            if (mainGifOverlay) mainGifOverlay.style.display = 'none';

            function draw() {
                if (!isFullscreen) return;
                const width = canvas.width;
                const height = canvas.height;
                ctx.clearRect(0, 0, width, height);
                const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
                const flat = overlay.classList.contains('vfs-flat');

                let dataArray = null;
                if (analyser && !useFakeVisualizer) {
                    dataArray = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(dataArray);
                }

                if (st.mode === 'gif') {
                    if (gifImg.style.display !== 'none') {
                        let gifIntensity = 0.5;
                        if (dataArray) {
                            let sum = 0;
                            for (let i = 0; i < Math.min(dataArray.length, 32); i++) sum += dataArray[i];
                            gifIntensity = Math.min(1, Math.max(0.05, (sum / 32 / 255) * st.sens));
                        }
                        const scale = gifIntensity < 0.05 ? 0.5 : 0.6 + gifIntensity * 0.6;
                        const rotation = gifIntensity < 0.05 ? 0 : (gifIntensity - 0.5) * 0.4;
                        const opacity = gifIntensity < 0.05 ? 0 : 0.8 + gifIntensity * 0.2;
                        gifImg.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rotation}rad)`;
                        gifImg.style.filter = flat ? 'none' : `drop-shadow(0 0 ${gifIntensity * 25}px ${accentColor})`;
                        gifImg.style.opacity = opacity;
                    }
                } else {
                    // Режим и чувствительность полноэкранного окна подставляются
                    // на время одной отрисовки, затем возвращаются как были.
                    const prevMode = currentVizMode, prevSens = vizSensitivity;
                    currentVizMode = st.mode;
                    vizSensitivity = st.sens;
                    try {
                        drawVisualization(ctx, width, height, accentColor, dataArray, true);
                    } finally {
                        currentVizMode = prevMode;
                        vizSensitivity = prevSens;
                    }
                }

                fullscreenAnimationFrame = requestAnimationFrame(draw);
            }
            draw();
        }

        function renderServicesList() {
    const list = document.getElementById('services-list');
    if (!list) return;
    list.innerHTML = '';
    
     
    services.forEach(service => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = service.id;
        checkbox.checked = activeServices.includes(service.id);
        checkbox.addEventListener('change', (e) => toggleService(service.id, e.target));
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(' ' + service.name));
        list.appendChild(label);
    });
    
     
    customSites.forEach((site, i) => {
        const customId = `custom_${i}`;
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = customId;
        checkbox.checked = activeServices.includes(customId);
        checkbox.addEventListener('change', (e) => toggleService(customId, e.target));
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(` ${site.name || _t('js.novyy_sayt')}`));
        list.appendChild(label);
    });
}

        function toggleService(serviceId, checkboxEl) {
    const isCustom = serviceId.startsWith('custom_');
    
    if (activeServices.includes(serviceId)) {
        if (activeServices.length <= 1) {
            alert(_t('js.dolzhen_ostatsya_hotya_by_odin_servi'));
            checkboxEl.checked = true;
            return;
        }
        activeServices = activeServices.filter(id => id !== serviceId);
    } else {
        if (activeServices.length >= 2) {
            alert(_t('js.mozhno_vybrat_tolko_2_servisa'));
            checkboxEl.checked = false;
            return;
        }
        activeServices.push(serviceId);
    }
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    
    renderServices();
    
     
    if (!mhEco && isCustom && activeServices.includes(serviceId)) {
        const customIndex = parseInt(serviceId.split('_')[1]);
        const customSite = customSites[customIndex];
        if (customSite && !document.getElementById(serviceId)) {
            const wv = document.createElement('webview');
            wv.id = serviceId;
            wv.src = customSite.url;
            wv.partition = 'persist:custom';
            document.getElementById('content').appendChild(wv);
        }
    }
    
    showToast(_t('js.servisy_obnovleny'), 'info');
}

// ============================================================
// СЕРВИСЫ, WEBVIEW И НАВИГАЦИЯ
// ============================================================

function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;
    container.innerHTML = '';
    
    activeServices.forEach(serviceId => {
        if (serviceId.startsWith('custom_')) {
            const customIndex = parseInt(serviceId.split('_')[1]);
            const site = customSites[customIndex];
            if (site && site.name) {
                addServiceButton(serviceId, '<i class="ic ic-globe"></i>', site.name);
            }
        } else {
            const service = services.find(s => s.id === serviceId);
            if (service) {
                addServiceButton(serviceId, service.icon, service.name);
            }
        }
    });
    
    createWebviews();
}

// MH_RAM_PATCH_V1
const mhSavedPages = new Map();
let mhEco = localStorage.getItem('mhRamSaver') === 'true';

function mhSite(id) {
    if (typeof id !== 'string') return null;
    return id.startsWith('custom_')
        ? customSites[Number(id.slice(7))]
        : services.find(s => s.id === id);
}

function mhOwnedViews() {
    // Только обычные сервисы. Не трогаем bgWebview, tempWebview и плагины.
    return [...document.querySelectorAll('#content > webview')].filter(w =>
        services.some(s => s.id === w.id) || /^custom_\d+$/.test(w.id));
}

function mhDrop(w, remember) {
    if (remember && !w.id.startsWith('custom_')) {
        try {
            const u = new URL(w.getURL());
            if (u.origin === new URL(mhSite(w.id).url).origin &&
                !u.username && !u.password) {
                mhSavedPages.set(w.id, u.href);
            } else {
                mhSavedPages.delete(w.id);
            }
        } catch { mhSavedPages.delete(w.id); }
    } else {
        mhSavedPages.delete(w.id);
    }
    w.remove();
}

function mhEnsure(id) {
    const site = mhSite(id);
    const host = document.getElementById('content');
    if (!host || !site?.url || !activeServices.includes(id)) return null;

    let w = document.getElementById(id);
    if (w && w.tagName !== 'WEBVIEW') return null;
    if (w && w.dataset.mhHome && w.dataset.mhHome !== site.url) {
        mhDrop(w, false);  // изменился адрес пользовательского сайта
        w = null;
    }
    if (w) return w;

    w = document.createElement('webview');
    w.id = id;
    w.dataset.mhHome = site.url;
    w.partition = id.startsWith('custom_') ? 'persist:custom' : 'persist:music';
    w.addEventListener('dom-ready', () => {
        if (!w.isConnected) return;
        const zoom = Number(document.getElementById('zoom-select')?.value);
        if (zoom > 0) w.setZoomFactor(zoom);
        if (!w.classList.contains('active')) freezeWebview(w);
    });
    w.src = mhSavedPages.get(id) || site.url;
    host.appendChild(w);
    return w;
}

function createWebviews() {
    const old = mhOwnedViews();
    const current = old.find(w => w.classList.contains('active'))?.id;
    const saved = localStorage.getItem('lastActiveService');
    const chosen = [current, saved, ...activeServices].find(id =>
        activeServices.includes(id) && mhSite(id)?.url);

    for (const w of old) {
        if (!activeServices.includes(w.id)) mhDrop(w, false);
        else if (mhEco && w.id !== chosen) mhDrop(w, true);
    }
    for (const id of activeServices) {
        if (mhEco && id !== chosen) continue;
        const w = mhEnsure(id);
        if (w) w.classList.toggle('active', id === chosen);
        const b = document.getElementById('btn-' + id);
        if (b) b.classList.toggle('active', id === chosen);
    }
    // Кнопки есть даже у выгруженных вкладок.
    for (const id of activeServices) {
        const b = document.getElementById('btn-' + id);
        b?.classList.toggle('active', id === chosen);
        const layer = b?.querySelector('.effect-layer');
        if (layer) layer.className = 'effect-layer ' +
            (id === chosen ? currentBtnEffect : 'none');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const tab = document.querySelector('.settings-tab[data-tab="startup"]');
    if (!tab) return;
    const card = document.createElement('div');
    card.className = 'settings-card';
    card.innerHTML = `
      <div class="card-title">${_t('js.pamyat')}</div>
      <label class="checkbox-label">
        <input type="checkbox"> ${_t('js.ekonomit_pamyat_vkladok_eksperimenta')}
      </label>
      <div class="setting-hint">
        ${_t('js.pri_pereklyuchenii_predyduschiy_serv')}
      </div>`;
    const box = card.querySelector('input');
    box.checked = mhEco;
    box.addEventListener('change', () => {
        mhEco = box.checked;
        localStorage.setItem('mhRamSaver', String(mhEco));
        createWebviews();
    });
    tab.appendChild(card);
});

async function forceSetVolume(volume) {
    const clampedVolume = Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, volume));
    const webviews = document.querySelectorAll('webview');
    
    console.log(`🔊 Устанавливаю громкость ${Math.round(clampedVolume * 100)}% на ${webviews.length} webview`);
    
    for (const webview of webviews) {
        try {
            // Проверяем, активен ли webview (не скрыт)
            const isVisible = webview.classList.contains('active') || 
                             window.getComputedStyle(webview).display !== 'none';
            
            // Применяем ко всем, но лог только для активных
            await webview.executeJavaScript(`
                (function() {
                    let changed = 0;
                    document.querySelectorAll('audio, video').forEach(media => {
                        if (Math.abs(media.volume - ${clampedVolume}) > 0.01) {
                            media.volume = ${clampedVolume};
                            changed++;
                        }
                    });
                    return changed;
                })();
            `).catch(e => console.log('JS error:', e));
            
            try { webview.setAudioVolume(clampedVolume); } catch(e) {}
            
        } catch(e) {
            console.log('Webview error:', e);
        }
    }
    
    currentVolume = clampedVolume;
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(clampedVolume * 100);
}

// Функция изменения громкости во всех webview (РАБОЧАЯ)
function setAllWebviewVolume(volume) {
    forceSetVolume(volume);
    currentVolume = volume;
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(volume * 100);
}

// Обновляем applyVolumeToAllMedia
function applyVolumeToAllMedia(volume) {
    const clampedVolume = Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, volume));
    currentVolume = clampedVolume;
    setAllWebviewVolume(clampedVolume);
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(clampedVolume * 100);
}


function sw(id, btn) {
    if (globalIsOnHomePage && typeof hideHomePage === 'function') hideHomePage();
    if (tempWebviewOpened) closeTempWebview();
    if (globalHideHomePage) globalHideHomePage();
    
    if (!mhEnsure(id)) return;
    lastActiveWebview = id; 
    
    // Закрываем временный webview если открыт
    if (tempWebviewOpened) {
        closeTempWebview();
    }

    localStorage.setItem('lastActiveService', id);
     
    if (id.startsWith('custom_')) {
        const customIndex = parseInt(id.split('_')[1]);
        const site = customSites[customIndex];
        if (site && !document.getElementById(id)) {
            createCustomWebview(id, site.url);
        }
    }
        if (globalHideHomePage) globalHideHomePage();
    


    
    mhOwnedViews().forEach(v => {
        if (v.classList.contains('active') && v.id !== id) {
            v.classList.add('exiting-left');
            setTimeout(() => v.classList.remove('exiting-left'), 400);
        }
    });
    mhOwnedViews().forEach(v => {
        if (v.id !== id) {
            if (mhEco && mhOwnedViews().includes(v)) {
                mhDrop(v, true);
            } else {
                freezeWebview(v);
                v.classList.remove('active');
            }
        } else {
            unfreezeWebview(v);
            v.classList.add('active');
        }
    });
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active');
        const effectLayer = b.querySelector('.effect-layer');
        if (effectLayer) effectLayer.className = 'effect-layer none';
    });
    btn.classList.add('active');
    const activeEffectLayer = btn.querySelector('.effect-layer');
    if (activeEffectLayer) activeEffectLayer.className = `effect-layer ${currentBtnEffect}`;
    if (soundEnabled) setTimeout(() => playSwitchSound(), 50);
    createRipple(btn);
    showToast(`🎵 ${services.find(s => s.id === id)?.name || btn.title || _t('js.kastomnyy_sayt')}`, 'success');
   
   
    setTimeout(() => {
        updateUrlBar();
    }, 500);
}

        function rs(id) {
    const wv = document.getElementById(id);
    if (wv) {
        wv.reload();
        showToast(_t('js.servis_obnovlen'), 'success');
    }
}

function goBack() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }
    
    if (activeWv.canGoBack()) {
        activeWv.goBack();
    } else {
        showToast(_t('js.nazad_nekuda'), 'info');
    }
}

function goForward() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }
    
    if (activeWv.canGoForward()) {
        activeWv.goForward();
    } else {
        showToast(_t('js.vpered_nekuda'), 'info');
    }
}

async function reloadPage() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }

    // При играющей музыке ставить воспроизведение на паузу нельзя: пользователь
    // нажал «обновить» явно, поэтому обновляем страницу и продолжаем звук,
    // как только сервис снова начнёт играть. Пауза нужна лишь чтобы вебвью
    // не заблокировал перезагрузку из-за активного медиа-сеанса.
    const wasPlaying = (typeof isMediaPlaying !== 'undefined') && isMediaPlaying;
    try {
        if (wasPlaying) {
            try { await activeWv.executeJavaScript('document.querySelectorAll("video,audio").forEach(m=>{try{m.pause()}catch(e){}});'); } catch (e) {}
        }
        await activeWv.executeJavaScript(`
            window.onbeforeunload = null;
            window.addEventListener('beforeunload', (e) => {
                delete e.returnValue;
            });
        `);
        try { activeWv.reloadIgnoringCache(); } catch (e) { activeWv.reload(); }
        showToast(_t('js.stranica_obnovlena'), 'success');
        if (wasPlaying) {
            setTimeout(() => {
                try { activeWv.executeJavaScript('document.querySelectorAll("video,audio").forEach(m=>{ if(m.paused){ const p=m.play(); if(p&&p.catch)p.catch(()=>{}); } });'); } catch (e) {}
            }, 2500);
        }
    } catch (err) {
        console.error('Reload error:', err);
        try {
            const url = activeWv.getURL();
            if (url) {
                safeLoadURL(activeWv, url);
                showToast(_t('js.stranica_obnovlena'), 'success');
            }
        } catch (e) {
            showToast(_t('js.oshibka_obnovleniya'), 'error');
        }
    }
}


        function createRipple(btn) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            btn.style.position = 'relative';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }

function freezeWebview(webview) {
    if (!webview) return;
    try {
        webview.setAudioMuted(true);
        webview.executeJavaScript(
            `document.querySelectorAll('audio, video').forEach(m => m.pause());`
        ).catch(() => {});
    } catch {}
}

function unfreezeWebview(webview) {
    if (!webview) return;
    try { webview.setAudioMuted(false); } catch {}
}

         
// ============================================================
// АКЦЕНТНЫЙ ЦВЕТ, РЕЖИМ ВИЗУАЛИЗАЦИИ, МИНИ-РЕЖИМ
// ============================================================

let isAnimating = false;
let pendingColor = null;

function changeAccentColor(color, animate = true) {
    const currentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
    
    if (!animate || currentColor === color) {
        document.documentElement.style.setProperty('--accent-color', color);
        localStorage.setItem('hubC', color);
        return;
    }
    
    if (isAnimating) {
        pendingColor = color;
        return;
    }
    
    isAnimating = true;
    animateColorChange(currentColor, color, 400).then(() => {
        isAnimating = false;
        localStorage.setItem('hubC', color);
        
        if (pendingColor) {
            const nextColor = pendingColor;
            pendingColor = null;
            changeAccentColor(nextColor, true);
        }
    });
}

        function setZoom(value) {
            document.querySelectorAll('webview').forEach(w => { try { w.setZoomFactor(parseFloat(value)); } catch(e) {} });
            localStorage.setItem('hubZoom', value);
        }

function changeVizMode(mode) {
    const premiumModes = ['galaxy', 'aurora', 'vortex', 'starburst']; // премиум-режимы
    if (premiumModes.includes(mode) && !hasFeature('full_viz')) {
        showToast(_t('js.etot_rezhim_vizualizacii_dostupen_v'), 'info');
        if (premiumModes.includes(currentVizMode)) {
            currentVizMode = 'bars';
            document.getElementById('viz-mode').value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
        return;
    }
    currentVizMode = mode;
    localStorage.setItem('vizMode', mode);
}

        function changeBtnEffect(effect) {
            currentBtnEffect = effect;
            localStorage.setItem('btnEffect', effect);
            document.querySelectorAll('.effect-layer').forEach(el => {
                el.classList.remove('pulse', 'glow', 'none');
                el.classList.add(effect);
            });
        }

        function setSensitivity(value) {
            vizSensitivity = parseFloat(value);
            localStorage.setItem('vizSensitivity', value);
        }

function toggleMini(btn) {
    const isActive = btn.classList.toggle('active-util');
    console.log('📌 Always-on-top:', isActive);

    // Вызываем новый метод (см. шаг 2)
    if (window.electronAPI && window.electronAPI.setAlwaysOnTop) {
        window.electronAPI.setAlwaysOnTop(isActive);
    } else {
        // Fallback: если main ещё не обновлён
        window.electronAPI.toggleMini(isActive);
    }

    // Меняем иконку/тултип
    btn.innerHTML = ic('pin');
    btn.title = isActive ? _t('js.okno_poverh_vseh_vkl') : _t('js.zakrepit_poverh_okon');

    localStorage.setItem('alwaysOnTop', isActive ? 'true' : 'false');

    showToast(
        isActive ? _t('js.okno_zakrepleno_poverh_drugih') : _t('js.obychnyy_rezhim'),
        'info'
    );
}

// Восстановление состояния при старте
function initAlwaysOnTop() {
    const btn = document.getElementById('miniBtn');
    if (!btn) return;

    const saved = localStorage.getItem('alwaysOnTop') === 'true';
    if (saved) {
        btn.classList.add('active-util');
        btn.innerHTML = ic('pin');
        btn.title = _t('js.okno_poverh_vseh_vkl');
        window.electronAPI?.setAlwaysOnTop?.(true);
    }
}

// ============================================================
// ПАНЕЛЬ НАСТРОЕК И ПРЕМИУМ-МОДАЛКА
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initAlwaysOnTop, 800);
});

function toggleSettings() {
    const settings = document.getElementById('settings-panel');
    const chatPanel = document.getElementById('chat-panel');
    
    if (chatPanel && chatPanel.classList.contains('visible')) {
        chatPanel.classList.remove('visible');
    }
    
    settings.classList.toggle('visible');
    
    // Обновляем UI аудио при открытии
    if (settings.classList.contains('visible')) {
        setupAudioUI();
        loadModernDevices(); // Перезагружаем устройства
    }
}




        function changeSound(value) {
    const wasEnabled = soundEnabled;
    const oldType = soundType;
    
    soundType = value;
    soundEnabled = value !== 'off';
    localStorage.setItem('switchSound', value);
    
     
    if (soundEnabled && (!wasEnabled || oldType !== value)) {
        setTimeout(() => playSwitchSound(), 50);
    }
}

document.getElementById('resetServicesBtn')?.addEventListener('click', () => {
     
    const defaultServices = ['yandex', 'youtube'];
    
     
    activeServices = [...defaultServices];
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    

    customSites = [];
localStorage.setItem('customSites', JSON.stringify(customSites));
renderCustomSites();

     
    renderServicesList();   
    renderServices();        
    createWebviews();        
    resetServicesToDefault();
    
     
    document.querySelectorAll('webview[id^="custom_"]').forEach(wv => wv.remove());
    
    showToast(_t('js.servisy_sbrosheny_do_standartnyh_yan'), 'success');
});

async function testPremiumExpired() {
    const deviceId = await getDeviceId();
    const response = await fetch('https://premium-api.170610maksim.workers.dev/test-expire', {
        method: 'POST',
        headers: { 'X-Device-Id': deviceId }
    });
    const data = await response.json();
    if (data.success) {
        premiumStatus = { isPremium: false, daysLeft: 0 };
        localStorage.setItem('premium_status', JSON.stringify(premiumStatus));
        updatePremiumUI();
        
         
        if (!hasFeature('full_viz') && currentVizMode !== 'bars') {
            currentVizMode = 'bars';
            document.getElementById('viz-mode').value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
        
         
        if (!hasFeature('custom_sites')) {
            customSites = [];
            localStorage.setItem('customSites', JSON.stringify(customSites));
            renderCustomSites();
            renderServices();
        }
        
        showToast(_t('js.premium_otklyuchen_testovyy_rezhim'), 'info');
    }
}

function resetServicesToDefault() {
    const defaultServices = ['yandex', 'youtube'];
    
    activeServices = [...defaultServices];
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    
    customSites = [];
    localStorage.setItem('customSites', JSON.stringify(customSites));
    renderCustomSites();
    
    renderServicesList();
    renderServices();
    createWebviews();
    
    document.querySelectorAll('webview[id^="custom_"]').forEach(wv => wv.remove());
    
    showToast(_t('js.servisy_sbrosheny_do_standartnyh_yan'), 'success');
}

document.getElementById('premiumInfoBtn')?.addEventListener('click', () => {
    const modal = document.getElementById('premiumModal');
    if (modal) modal.style.display = 'flex';
});

document.getElementById('premiumModalClose')?.addEventListener('click', () => {
    const modal = document.getElementById('premiumModal');
    if (modal) modal.style.display = 'none';
});

 


document.getElementById('premiumRequestCodeBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('premiumEmail').value;
    if (!email || !email.includes('@')) {
        showToast(_t('js.vvedite_korrektnyy_email'), 'error');
        return;
    }
    
    const deviceId = await getDeviceId();
    
    try {
        const response = await fetch(`${PREMIUM_WORKER}/request-activation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, deviceId })
        });
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.kod_otpravlen_na_pochtu'), 'success');
            document.getElementById('premiumStep1').style.display = 'none';
            document.getElementById('premiumStep2').style.display = 'block';
        } else {
            showToast(data.error || _t('js.oshibka'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_2') + err.message, 'error');
    }
});

document.getElementById('premiumActivateBtn')?.addEventListener('click', async () => {
    const code = document.getElementById('premiumCode').value;
    const email = document.getElementById('premiumEmail').value;
    const deviceId = await getDeviceId();
    
    if (!code || code.length !== 6) {
        showToast(_t('js.vvedite_6_znachnyy_kod'), 'error');
        return;
    }
    
    try {
        const response = await fetch(`${PREMIUM_WORKER}/activate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, email, deviceId })
        });
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.premium_aktivirovan_perezagruzhaem'), 'success');
            localStorage.removeItem('premium_status');
            await checkPremiumStatus();
            document.getElementById('premiumModal').style.display = 'none';
            location.reload();
        } else {
            showToast(data.error || _t('js.oshibka_aktivacii'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_2') + err.message, 'error');
    }
});

const premiumInfoBtn = document.getElementById('premiumInfoBtn');
if (premiumInfoBtn) {
    premiumInfoBtn.addEventListener('click', () => {
        const modal = document.getElementById('premiumModal');
        if (modal) {
            modal.style.display = 'flex';
            document.getElementById('premiumStep1').style.display = 'block';
            document.getElementById('premiumStep2').style.display = 'none';
            document.getElementById('premiumEmail').value = '';
            document.getElementById('premiumCode').value = '';
        }
    });
}

 
const premiumModalClose = document.getElementById('premiumModalClose');
if (premiumModalClose) {
    premiumModalClose.addEventListener('click', () => {
        document.getElementById('premiumModal').style.display = 'none';
    });
}

 
const premiumModal = document.getElementById('premiumModal');
if (premiumModal) {
    premiumModal.addEventListener('click', (e) => {
        if (e.target === premiumModal) premiumModal.style.display = 'none';
    });
}

 


const premiumRequestCodeBtn = document.getElementById('premiumRequestCodeBtn');
if (premiumRequestCodeBtn) {
    premiumRequestCodeBtn.addEventListener('click', async () => {
        const email = document.getElementById('premiumEmail').value;
        if (!email || !email.includes('@') || !email.includes('.')) {
            showToast(_t('js.vvedite_korrektnyy_email_2'), 'error');
            return;
        }
        
        const deviceId = await getDeviceId();
        showToast(_t('js.otpravlyaem_kod'), 'info');
        
        try {
            const response = await fetch(`${PREMIUM_WORKER}/request-activation`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, deviceId })
            });
            const data = await response.json();
            
            if (data.success) {
                showToast(_t('js.kod_otpravlen_na_pochtu_2'), 'success');
                document.getElementById('premiumEmailDisplay').textContent = email;
                document.getElementById('premiumStep1').style.display = 'none';
                document.getElementById('premiumStep2').style.display = 'block';
            } else {
                showToast(data.error || _t('js.oshibka_3'), 'error');
            }
        } catch (err) {
            showToast(_t('js.oshibka_soedineniya_s_serverom'), 'error');
        }
    });
}

 
const premiumActivateBtn = document.getElementById('premiumActivateBtn');
if (premiumActivateBtn) {
    premiumActivateBtn.addEventListener('click', async () => {
        const code = document.getElementById('premiumCode').value;
        const email = document.getElementById('premiumEmail').value;
        const deviceId = await getDeviceId();
        
        if (!code || code.length !== 6) {
            showToast(_t('js.vvedite_6_znachnyy_kod_iz_pisma'), 'error');
            return;
        }
        
        showToast(_t('js.proveryaem_kod'), 'info');
        
        try {
            const response = await fetch(`${PREMIUM_WORKER}/activate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, email, deviceId })
            });
            const data = await response.json();
            
            if (data.success) {
                showToast(_t('js.premium_aktivirovan_perezagruzhaem_2'), 'success');
                localStorage.removeItem('premium_status');
                await checkPremiumStatus();
                document.getElementById('premiumModal').style.display = 'none';
                location.reload();
            } else {
                showToast(data.error || _t('js.nevernyy_kod_ili_kod_istek'), 'error');
            }
        } catch (err) {
            showToast(_t('js.oshibka_soedineniya_s_serverom'), 'error');
        }
    });
}










// ========== УМНАЯ СТАТИСТИКА ==========
let currentTrackStartTime = null;
let currentTrackInfo = null;
let isSoundPlaying = false;
let accumulatedTime = 0;
let soundCheckInterval = null;
let totalListenTime = 0;
let lastSoundCheckTime = null;

// Проверка, играет ли звук
async function isSoundActuallyPlaying() {
    return !!(mediaIsPlaying && mediaSource && mediaSource.isOwn);
}

function isValidArtist(artist) {
    if (!artist) return false;
    if (typeof artist !== 'string') return false;
    const trimmed = artist.trim();
    if (trimmed === '') return false;
    if (trimmed === _t('js.neizvesten')) return false;
    if (trimmed === 'Unknown') return false;
    if (trimmed.includes('Яндекс Музыка')) return false;
    if (trimmed.includes('YouTube Music')) return false;
    if (trimmed.includes('собираем музыку')) return false;
    if (trimmed.length > 100) return false; // защита от мусора
    return true;
}


function saveAccumulatedTime() {
    // Если трек играет — добавляем незавершённый интервал
    if (isSoundPlaying && currentTrackStartTime) {
        const elapsed = Math.floor((Date.now() - currentTrackStartTime) / 1000);
        if (elapsed > 0) {
            accumulatedTime += elapsed;
            console.log(`➕ Добавлен незавершённый интервал: ${elapsed} сек (всего ${accumulatedTime})`);
        }
        currentTrackStartTime = null;
    }
    
    if (accumulatedTime >= 30 && currentTrackInfo && isValidArtist(currentTrackInfo.artist)) {
        addListenTimeToArtist(currentTrackInfo.artist, accumulatedTime);
        addTotalListenTime(accumulatedTime);
        updateDailyStats(accumulatedTime);
        console.log(`✅ +${accumulatedTime} сек для "${currentTrackInfo.artist}"`);
    } else if (accumulatedTime > 0 && currentTrackInfo) {
        console.log(`⏭️ Не засчитано ${accumulatedTime} сек (меньше 30) для "${currentTrackInfo.artist}"`);
    }
    
    accumulatedTime = 0;
}

// Обновление статистики при смене трека
async function onTrackChanged(title, artist, service) {
    // Сохраняем накопленное время предыдущего трека
    saveAccumulatedTime();
    
    // Начинаем новый трек
    currentTrackInfo = { title, artist, service };
    currentTrackStartTime = Date.now();
    isSoundPlaying = false;
    accumulatedTime = 0;
    
    // Проверяем звук через 2 секунды
    setTimeout(async () => {
        if (currentTrackInfo?.title === title) {
            isSoundPlaying = await isSoundActuallyPlaying();
            if (isSoundPlaying) {
                console.log(`🎵 Реально играет: ${artist} - ${title}`);
                currentTrackStartTime = Date.now();
            } else {
                console.log(`⚠️ Трек не играет (тихо): ${artist} - ${title}`);
            }
        }
    }, 2000);
}

function checkArtistMilestone(artist) {
    const artistStats = JSON.parse(localStorage.getItem('artistListenTime') || '{}');
    const time = artistStats[artist] || 0;
    const hours = Math.floor(time / 3600);
    
    if (hours === 1 || hours === 5 || hours === 10 || hours === 25 || hours === 50 || hours === 100) {
        showToast(_t('js.dostizhenie_ty_proslushal_0_1_2', artist, hours, getHoursWord(hours)), 'success', true);
        if (typeof addChatMessage === 'function') {
            addChatMessage(_t('js.dostizhenie_ty_proslushal_0_1_2', artist, hours, getHoursWord(hours)), false, 'system');
        }
    }
}

function getHoursWord(hours) {
    return _tn('plural.hours', hours);
}










function startSoundMonitoring() {
    if (soundCheckInterval) clearInterval(soundCheckInterval);
    
    soundCheckInterval = setInterval(async () => {
        if (!currentTrackInfo) return;
        
        const nowPlaying = await isSoundActuallyPlaying();
        const now = Date.now();
        
        // Звук был, а теперь пропал - пауза (сохраняем накопленное время)
        if (isSoundPlaying && !nowPlaying) {
            const elapsed = Math.floor((now - currentTrackStartTime) / 1000);
            if (elapsed > 0) {
                accumulatedTime += elapsed;
                console.log(`⏸️ Пауза. Накоплено ${accumulatedTime} сек (добавлено ${elapsed} сек)`);
            }
            currentTrackStartTime = null;
        }
        
        // Звука не было, а теперь появился - продолжение того же трека
        if (!isSoundPlaying && nowPlaying && currentTrackStartTime === null && currentTrackInfo) {
            console.log(`▶️ Продолжение: ${currentTrackInfo.artist} - ${currentTrackInfo.title}`);
            currentTrackStartTime = now;
        }
        
        // Звук есть и таймер идёт - просто обновляем (ничего не делаем)
        
        isSoundPlaying = nowPlaying;
    }, 1000);
}

// Инициализация статистики при загрузке
function initSmartStats() {
    startSoundMonitoring();
    loadTrackHistory();
}

function isValidTrack(title, artist) {
    if (!artist || !title) return false;
    const a = artist.trim().toLowerCase();
    const t = title.trim().toLowerCase();
    if (a === 'неизвестен' || a === 'unknown') return false;
    if (t.includes('собираем музыку')) return false;
    if (t.includes('яндекс музыка')) return false;
    if (t.includes('youtube music')) return false;
    return true;
}

async function saveTrackToHistory(title, artist, service) {
    if (!(mediaSource && mediaSource.isOwn)) {
        console.log(`⏭️ Чужой источник (${mediaSource?.name || 'не определён'}): "${artist}" - "${title}" в статистику не пишем`);
        return;
    }

    // Ссылка на трек. Яндекс Музыка: прямой ссылки нет — ведём на поиск «автор+название»
    let trackUrl = null;
    if (service === 'yandex') {
        trackUrl = buildYandexSearchUrl(artist, title);
    } else {
        try {
            trackUrl = await Promise.race([
                getCurrentTrackUrl(),
                new Promise(r => setTimeout(() => r(null), 3000)) // таймаут 3с
            ]);
        } catch (e) {
            console.warn('[saveTrackToHistory] не удалось получить URL:', e);
        }
    }

    const now = new Date();
    trackHistory.unshift({ 
        title, 
        artist, 
        timestamp: now.toISOString(), 
        service,
        url: trackUrl  // 🆕
    });
    if (trackHistory.length > 200) trackHistory.pop();
    localStorage.setItem('trackHistory', JSON.stringify(trackHistory));

    onTrackChanged(title, artist, service);
}

// При закрытии приложения сохраняем всё
window.addEventListener('beforeunload', () => {
    if (currentTrackInfo && currentTrackStartTime && isSoundPlaying) {
        const elapsed = Math.floor((Date.now() - currentTrackStartTime) / 1000);
        if (elapsed > 0) {
            accumulatedTime += elapsed;
        }
    }
    saveAccumulatedTime();
    console.log('💾 Статистика сохранена при закрытии');
});















// ========== СТАТИСТИКА И ИСТОРИЯ ==========
let trackHistory = []; // Массив { title, artist, timestamp, service }

// Загрузка истории из localStorage
function loadTrackHistory() {
    const saved = localStorage.getItem('trackHistory');
    if (saved) trackHistory = JSON.parse(saved);
}


// Получить топ исполнителей
function getTopArtists(limit = 5) {
    const artistCount = {};
    trackHistory.forEach(track => {
        if (track.artist && track.artist !== _t('js.neizvesten')) {
            artistCount[track.artist] = (artistCount[track.artist] || 0) + 1;
        }
    });
    return Object.entries(artistCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([name, count]) => ({ name, count }));
}

// Получить статистику за последние N дней
function getStatsForLastDays(days = 7) {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString(I18N.tag, { weekday: 'short' });
        result.push({
            date: dateStr,
            dayName: dayName,
            count: dailyStats[dateStr] || 0
        });
    }
    return result;
}

// Получить AI-комментарий к статистике
async function getAICommentary() {
    const weekStats = getDetailedStatsForLastDays(7);
    const totalMinutes = weekStats.reduce((sum, d) => sum + Math.floor(d.seconds / 60), 0);
    const avgMinutes = Math.round(totalMinutes / 7);
    const topArtists = getTopArtistsByTime(3);
    
    const todayMinutes = Math.floor(weekStats[weekStats.length - 1]?.seconds / 60) || 0;
    const yesterdayMinutes = Math.floor(weekStats[weekStats.length - 2]?.seconds / 60) || 0;
    const trend = todayMinutes > yesterdayMinutes ? _t('js.segodnya_slushaesh_bolshe') : todayMinutes < yesterdayMinutes ? _t('js.segodnya_nemnogo_menshe') : _t('js.derzhish_ritm');
    
    const prompt = _t('js.ty_kreativnyy_muzykalnyy_ekspert_nap', totalMinutes, avgMinutes, topArtists.map(a => _t('js.0_1_min', a.name, a.minutes)).join(', ') || _t('js.poka_ne_opredelilis'), trend);
    
    try {
        const result = await window.electronAPI.askAICommentary(prompt);
        
        if (!result.ok) {
            return getFallbackCommentary(totalMinutes, topArtists, trend);
        }
        
        return result.text;
    } catch (err) {
        console.log('AI commentary error:', err);
        return getFallbackCommentary(totalMinutes, topArtists, trend);
    }
}

function getFallbackCommentary(total, topArtists, trend) {
    const funnyMessages = [
        _t('js.0_trekov_za_nedelyu_1_2', total, topArtists[0]?.name ? _t('js.ty_i_0_ne_razley_voda', topArtists[0].name) : _t('js.muzykalnoe_serdce_betsya_v_ritme'), trend),
        _t('js.0_trekov_eto_moschno_1', total, topArtists[0]?.name ? _t('js.0_uzhe_v_tvoem_serdechke', topArtists[0].name) : _t('js.otkryvaesh_chto_to_novoe')),
        _t('js.vau_0_trekov_za_7_dney_1', total, topArtists[0]?.name ? _t('js.0_tvoy_muzykalnyy_narkotik', topArtists[0].name) : _t('js.novyy_muzykalnyy_rekord')),
        _t('js.0_trekov_1_2', total, trend, topArtists[1]?.name ? _t('js.i_0_tozhe_v_tvoem_pleyliste', topArtists[1].name) : ''),
        _t('js.krutoy_vkus_0', topArtists[0]?.name ? _t('js.0_yavno_tvoy_favorit_1_raz', topArtists[0].name, topArtists[0].count) : _t('js.0_trekov_za_nedelyu_ty_muzykalnyy_ma', total))
    ];
    return funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
}


// ============================================================
// ВРЕМЕННЫЙ WEBVIEW И НОРМАЛИЗАЦИЯ URL
// ============================================================

function closeTempWebview() {
    if (currentTempWebview && !currentTempWebview.isDestroyed) {
        currentTempWebview.remove();
        currentTempWebview = null;
    }
    
    const closeBtn = document.getElementById('tempCloseBtn');
    if (closeBtn) closeBtn.remove();
    
    tempWebviewOpened = false;
    
    // Восстанавливаем URL бар
    if (globalIsOnHomePage) {
        updateUrlBarForHomePage();
    } else {
        updateUrlBar();
    }
    
    // Возвращаем основные webview
    const webviews = document.querySelectorAll('webview:not(#tempWebview)');
    webviews.forEach(wv => {
        wv.style.opacity = '1';
        wv.style.pointerEvents = 'auto';
    });
}


// Обработчик открытия home page извне
if (window.electronAPI.onOpenHomePage) {
    window.electronAPI.onOpenHomePage(() => {
        console.log('🏠 Получена команда open-home-page');
        if (globalShowHomePage) {
            globalShowHomePage();
        }
    });
}

// Обработчик внешних URL (один, правильный)
// Самый первый обработчик для musichub://
if (window.electronAPI.onOpenExternalUrl) {
    window.electronAPI.onOpenExternalUrl((event, url) => {
        console.log('🔗 RENDERER получил RAW URL:', url);
        
        // Нормализуем URL
        let cleanUrl = normalizeUrl(url);
        
        // Игнорируем пустые
        if (!cleanUrl || cleanUrl === 'home' || cleanUrl === 'home/') {
            if (cleanUrl === 'home' || cleanUrl === 'home/') {
                if (globalShowHomePage) globalShowHomePage();
            }
            return;
        }
        
        // Проверяем, что URL валидный
        if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
            console.log('🚫 Невалидный URL после нормализации:', cleanUrl);
            showToast(_t('js.nekorrektnaya_ssylka'), 'error');
            return;
        }
        
        console.log('✅ Открываю URL:', cleanUrl);
        openExternalUrl(cleanUrl);
    });
}

function normalizeUrl(inputUrl) {
    if (!inputUrl) return '';
    
    let url = inputUrl;
    
    // Удаляем musichub:// префикс
    if (url.startsWith('musichub://')) {
        url = url.replace('musichub://', '');
    }
    
    // Исправляем двойные протоколы
    if (url.startsWith('https://https://')) {
        url = url.replace('https://https://', 'https://');
    }
    if (url.startsWith('http://http://')) {
        url = url.replace('http://http://', 'http://');
    }
    if (url.startsWith('https://http://')) {
        url = url.replace('https://http://', 'http://');
    }
    if (url.startsWith('http://https://')) {
        url = url.replace('http://https://', 'https://');
    }
    
    // Исправляем https// (без двоеточия)
    if (url.startsWith('https//')) {
        url = url.replace('https//', 'https://');
    }
    if (url.startsWith('http//')) {
        url = url.replace('http//', 'http://');
    }
    
    // Удаляем лишние слеши после протокола
    url = url.replace(/(https?:\/)[\/]+/g, '$1/');
    
    // Если нет протокола, добавляем https://
    if (url && !url.startsWith('http://') && !url.startsWith('https://') && url.includes('.')) {
        url = 'https://' + url;
    }
    
    console.log('🔄 Нормализация URL:', inputUrl, '→', url);
    return url;
}









// ============================================================
// СТРАНИЦА ЗАПУСКА
// ============================================================

// Функция применения страницы запуска
function applyStartupPage(page) {
    startupPage = page;
    localStorage.setItem('startupPage', page);
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    console.log(`📌 Страница запуска: ${page === 'last' ? 'Последний сервис' : 'Домашняя страница'}`);
}

// Функция перехода на стартовую страницу
function goToStartupPage() {
    const page = localStorage.getItem('startupPage') || 'last';
    console.log(`🚀 Переход на страницу запуска: ${page}`);
    
    // Если выбрана домашняя страница
    if (page === 'home') {
        // Проверяем, существует ли homePage в DOM
        let homePage = document.getElementById('homePage');
        
        // Если нет - создаём
        if (!homePage) {
            console.log('🏠 Создаю homePage...');
            createHomePage();
            homePage = document.getElementById('homePage');
        }
        
        // Показываем домашнюю страницу
        if (homePage) {
            // Скрываем все webview
            document.querySelectorAll('webview').forEach(wv => {
                wv.style.opacity = '0';
                wv.style.pointerEvents = 'none';
            });
            
            homePage.style.display = 'block';
            globalIsOnHomePage = true;
            
            // Убираем активные классы с кнопок
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                const effectLayer = btn.querySelector('.effect-layer');
                if (effectLayer) effectLayer.className = 'effect-layer none';
            });
            
            // Обновляем контент (с проверкой на существование функции)
            if (typeof updateHomeContent === 'function') {
                updateHomeContent();
            } else {
                console.warn('⚠️ updateHomeContent не определена');
            }
            
            updateUrlBarForHomePage();
            
            if (typeof updateStatsUI === 'function') {
                updateStatsUI();
            }
            
            // Инициализируем медиа-управление
            setTimeout(() => {
                initMediaControls();
            }, 100);
            
            console.log('✅ Открыта домашняя страница');
        } else {
            console.error('❌ Не удалось создать homePage');
        }
    } else {
        // Открываем последний активный сервис
        const lastService = localStorage.getItem('lastActiveService') || activeServices[0] || 'yandex';
        console.log(`📱 Открываю последний сервис: ${lastService}`);
        
        // Сначала скрываем homePage если она видна
        const homePage = document.getElementById('homePage');
        if (homePage) {
            homePage.style.display = 'none';
            globalIsOnHomePage = false;
        }
        
        // Показываем webview
        document.querySelectorAll('webview').forEach(wv => {
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
        });
        
        const btn = document.getElementById(`btn-${lastService}`);
        if (btn && typeof sw === 'function') {
            sw(lastService, btn);
        } else {
            // Если кнопка не найдена, открываем первый сервис
            const firstService = activeServices[0] || 'yandex';
            const firstBtn = document.getElementById(`btn-${firstService}`);
            if (firstBtn && typeof sw === 'function') {
                sw(firstService, firstBtn);
            } else {
                console.warn('⚠️ Не найден ни один сервис');
            }
        }
    }
}

function forceSaveStartupPage(page) {
    // Сохраняем в localStorage
    localStorage.setItem('startupPage', page);
    startupPage = page;
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
    }
    
    // Дополнительная проверка - сохраняем в sessionStorage как резерв
    sessionStorage.setItem('startupPage', page);
    
    console.log(`💾 Принудительно сохранена страница запуска: ${page}`);
    console.log(`📋 localStorage: ${localStorage.getItem('startupPage')}`);
    console.log(`📋 sessionStorage: ${sessionStorage.getItem('startupPage')}`);
    
    // Показываем уведомление
    showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'success');
}

// Переопределяем функцию saveStartupPageSetting
function saveStartupPageSetting(page) {
    forceSaveStartupPage(page);
}

// Переопределяем testStartupPage
window.testStartupPage = function(page) {
    console.log(`🧪 Тест: устанавливаю startupPage = ${page}`);
    forceSaveStartupPage(page);
    
    // Проверяем сохранение
    setTimeout(() => {
        const saved = localStorage.getItem('startupPage');
        console.log(`📋 В localStorage: ${saved}`);
        console.log(`📋 В sessionStorage: ${sessionStorage.getItem('startupPage')}`);
        
        // Проверяем select
        const select = document.getElementById('startupPage');
        if (select) {
            console.log(`📋 В select: ${select.value}`);
        }
    }, 500);
};

// ========== ОБРАБОТЧИКИ НАСТРОЕК ==========

// Обработчик изменения страницы запуска
document.getElementById('startupPage')?.addEventListener('change', (e) => {
    const page = e.target.value;
    applyStartupPage(page);
    
    // Отправляем в main для сохранения
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
    }
    
    showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'info');
});

let startupPageFromMain = null;

// Обработчик из main для инициализации
if (window.electronAPI && window.electronAPI.onInitStartupPage) {
    window.electronAPI.onInitStartupPage((event, page) => {
        console.log(`📥 Получена startupPage из main: ${page}`);
        if (page) {
            startupPageFromMain = page;
            localStorage.setItem('startupPage', page);
            startupPage = page;
            const select = document.getElementById('startupPage');
            if (select) select.value = page;
        }
    });
}
document.addEventListener('DOMContentLoaded', function() {
    // Если еще не пришло из main, берем из localStorage
    if (startupPageFromMain === null) {
        loadStartupPageSetting();
    }

});



let startupPage = 'last';
let isFirstStart = true;

// Загрузка настройки из localStorage
function loadStartupPageSetting() {
    const saved = localStorage.getItem('startupPage');
    if (saved) {
        startupPage = saved;
    } else {
        startupPage = 'last';
        localStorage.setItem('startupPage', 'last');
    }
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) {
        select.value = startupPage;
    }
    
    console.log(`📌 Загружена настройка startupPage: ${startupPage}`);
    return startupPage;
}

// Принудительное сохранение (с синхронизацией с main)
function forceSaveStartupPage(page) {
    // Сохраняем в localStorage
    localStorage.setItem('startupPage', page);
    startupPage = page;
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    // Отправляем в main для сохранения в config.json
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
        console.log(`📤 Отправлено в main: ${page}`);
    }
    
    // Дополнительная проверка - сохраняем в sessionStorage как резерв
    sessionStorage.setItem('startupPage', page);
    
    console.log(`💾 Принудительно сохранена страница запуска: ${page}`);
    console.log(`📋 localStorage: ${localStorage.getItem('startupPage')}`);
    
    // Показываем уведомление
    if (typeof showToast === 'function') {
        showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'success');
    }
}

// Загружаем настройку при старте
loadStartupPageSetting();

// Обработчик изменения select (гарантированно один)
document.addEventListener('DOMContentLoaded', function() {
    const startupSelect = document.getElementById('startupPage');
    if (startupSelect) {
        // Удаляем старые обработчики, чтобы избежать дублирования
        const newSelect = startupSelect.cloneNode(true);
        startupSelect.parentNode.replaceChild(newSelect, startupSelect);
        
        // Устанавливаем значение из localStorage
        const savedPage = localStorage.getItem('startupPage') || 'last';
        newSelect.value = savedPage;
        console.log(`📌 Select установлен на: ${savedPage}`);
        
        // Обработчик изменения
        newSelect.addEventListener('change', function(e) {
            const page = e.target.value;
            console.log(`🔄 Изменён select на: ${page}`);
            forceSaveStartupPage(page);
        });
    }
});

// Обработчик из main для инициализации (при старте)
if (window.electronAPI && window.electronAPI.onInitStartupPage) {
    window.electronAPI.onInitStartupPage((event, page) => {
        console.log(`📥 Получена startupPage из main: ${page}`);
        if (page) {
            localStorage.setItem('startupPage', page);
            startupPage = page;
            const select = document.getElementById('startupPage');
            if (select) select.value = page;
        }
    });
}

// Тестовая функция для консоли
window.testStartupPage = function(page) {
    console.log(`🧪 Тест: устанавливаю startupPage = ${page}`);
    forceSaveStartupPage(page);
    
    setTimeout(() => {
        const saved = localStorage.getItem('startupPage');
        console.log(`📋 В localStorage: ${saved}`);
        // Проверяем select
        const select = document.getElementById('startupPage');
        if (select) {
            console.log(`📋 В select: ${select.value}`);
        }
    }, 500);
};







































// Обработчики форм
document.getElementById('loginBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    await login(email, password);
});

document.getElementById('registerBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('regEmail').value;
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    
    if (password !== confirm) {
        showToast(_t('js.paroli_ne_sovpadayut'), 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast(_t('js.parol_dolzhen_byt_minimum_6_simvolov'), 'error');
        return;
    }
    
    await register(email, password, username);
});

document.getElementById('guestBtn')?.addEventListener('click', async () => {
    await guestLogin();
});

document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await logout();
});

// ============================================================
// ПРЕМИУМ: ОБНОВЛЕНИЕ UI
// ============================================================

// Обновление UI Premium
function updatePremiumUI() {
    const premiumStatusDiv = document.getElementById('premiumStatus');
    const premiumBuyBtn = document.getElementById('premiumBuyBtn');
    
    if (premiumStatusDiv) {
        if (currentUser?.isPremium) {
            premiumStatusDiv.innerHTML = _t('js.premium_aktiven_0', currentUser.isGuest ? _t('js.gostevoy_rezhim') : currentUser.username);
            premiumStatusDiv.style.color = 'gold';
        } else {
            premiumStatusDiv.innerHTML = _t('js.besplatnaya_versiya_zaregistriruytes');
            premiumStatusDiv.style.color = '#888';
        }
    }
    
    // Меняем кнопку "Купить Premium" на "Зарегистрироваться" для гостей
    if (premiumBuyBtn) {
        if (currentUser?.isGuest) {
            premiumBuyBtn.textContent = _t('js.zaregistrirovatsya');
            premiumBuyBtn.onclick = () => showAuthModal();
        } else if (currentUser) {
            premiumBuyBtn.textContent = _t('js.moy_akkaunt');
            premiumBuyBtn.onclick = () => showAuthModal();
        } else {
            premiumBuyBtn.textContent = _t('js.voyti');
            premiumBuyBtn.onclick = () => showAuthModal();
        }
    }
    
    // Показываем/скрываем кнопку выхода
    const logoutBtn = document.getElementById('logoutHeaderBtn');
    if (logoutBtn) {
        logoutBtn.style.display = currentUser && !currentUser.isGuest ? 'block' : 'none';
    }
}



// Инициализация
document.addEventListener('DOMContentLoaded', async () => {
    currentUser = { isGuest: true, username: _t('js.gost'), isPremium: true };
    updatePremiumUI();

    await initAudioSettings();
    
    // Добавляем кнопку выхода в настройки
    const settingsPanel = document.getElementById('settings-panel');
    if (settingsPanel && !document.getElementById('logoutHeaderBtn')) {
        const logoutBtn = document.createElement('button');
        logoutBtn.id = 'logoutHeaderBtn';
        logoutBtn.textContent = _t('js.vyyti_iz_akkaunta');
        logoutBtn.style.cssText = 'background: #ff4444; color: white; margin-top: 10px;';
        logoutBtn.onclick = async () => {
            await logout();
            closeAuthModal();
        };
        logoutBtn.style.display = 'none';
        settingsPanel.appendChild(logoutBtn);
    }

// Логотип M - ждём загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    const homeLogo = document.getElementById('homeLogo');
    if (homeLogo) {
        console.log('✅ Логотип M найден, добавляем обработчик');
        homeLogo.addEventListener('click', () => {
            console.log('🖱️ Клик по логотипу M, globalIsOnHomePage  =', globalIsOnHomePage );
            // По клику на M настройки скрываются; открыть их снова можно в любой момент, в том числе на домашней странице
            const sp = document.getElementById('settings-panel');
            if (sp) sp.classList.remove('visible');
            if (globalIsOnHomePage) {
                hideHomePage();
            } else {
                showHomePage();
            }
        });
    } else {
        console.error('❌ Логотип M не найден в DOM!');
    }
    
    // Также проверяем наличие homePage
    const homePage = document.getElementById('homePage');
    if (homePage) {
        console.log('✅ homePage найдена в DOM');
    } else {
        console.error('❌ homePage не найдена в DOM!');
    }
});


const urlBar = document.querySelector('.url-bar');
if (urlBar) {
    urlBar.style.cursor = 'pointer';
    
    let shiftPressed = false;
    
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Shift') shiftPressed = true;
    });
    window.addEventListener('keyup', (e) => {
        if (e.key === 'Shift') shiftPressed = false;
    });
    
    urlBar.addEventListener('click', async () => {
        let urlToCopy = window.currentUrl;
        
        // Если на домашней странице - копируем musichub://home
        if (globalIsOnHomePage) {
            urlToCopy = 'musichub://home';
        } 
        // Если нет сохранённого URL - пытаемся получить из активного webview
        else if (!urlToCopy || urlToCopy === 'musichub://home') {
            const activeWv = document.querySelector('webview.active');
            if (activeWv) {
                try {
                    urlToCopy = await activeWv.executeJavaScript('window.location.href');
                } catch(e) {
                    const urlText = document.getElementById('urlText')?.innerText;
                    if (urlText) urlToCopy = urlText;
                }
            }
        }
        
        if (urlToCopy && urlToCopy !== 'musichub://home') {
            if (shiftPressed) {
                const musichubUrl = `musichub://${urlToCopy}`;
                await navigator.clipboard.writeText(musichubUrl);
                showToast(_t('js.musichub_ssylka_skopirovana'), 'success');
            } else {
                await navigator.clipboard.writeText(urlToCopy);
                showToast(_t('js.ssylka_skopirovana'), 'success');
            }
        } else if (globalIsOnHomePage) {
            await navigator.clipboard.writeText('musichub://home');
            showToast(_t('js.ssylka_na_domashnyuyu_stranicu_skopi'), 'success');
        }
    });
}

});

window.electronAPI.onOpenHomePage(() => {
    if (typeof showHomePage === 'function') {
        showHomePage();
    } else if (typeof globalShowHomePage === 'function') {
        globalShowHomePage();
    }
});


document.getElementById('githubFooterLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    const url = 'https://github.com/Mamba1230/MusicHub';
    if (window.electronAPI?.openExternal) {
        window.electronAPI.openExternal(url);
    } else {
        window.open(url, '_blank');
    }
});

function playNotificationSound() {
    if (!notifySoundEnabled) return;
    
    try {
        const audioCtx = mhFxCtx();
        switch(notifySoundType) {
            case 'beep1':
                playTone(audioCtx, 880, 0.1);
                break;
            case 'beep2':
                playTone(audioCtx, 880, 0.08);
                setTimeout(() => playTone(audioCtx, 660, 0.08), 100);
                break;
            case 'click':
                playNoise(audioCtx, 0.03);
                break;
            case 'whoosh':
                playSweep(audioCtx, 400, 1200, 0.12);
                break;
            default:
                playTone(audioCtx, 880, 0.1);
        }
    } catch(e) {
        console.log('Звук уведомлений не поддерживается');
    }
}


// ========== ИНИЦИАЛИЗАЦИЯ ГОРЯЧИХ КЛАВИШ ==========
(function initHotkeys() {
    console.log('🎮 Инициализация горячих клавиш (renderer)...');
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHotkeys);
        return;
    }
    
    let savedBinding = localStorage.getItem('tabBinding');
    let savedEnabled = localStorage.getItem('tabBindingEnabled');
    
    if (!savedBinding || savedBinding === '1' || savedBinding === 'null' || savedBinding === 'undefined') {
        savedBinding = 'Control+Tab';
        localStorage.setItem('tabBinding', 'Control+Tab');
    }
    if (savedEnabled === null || savedEnabled === '1') {
        savedEnabled = 'true';
        localStorage.setItem('tabBindingEnabled', 'true');
    }
    
    const bindingInput = document.getElementById('tabBindingKey');
    const enableCheck = document.getElementById('enableTabBinding');
    
    if (bindingInput) bindingInput.value = savedBinding;
    if (enableCheck) enableCheck.checked = savedEnabled === 'true';
    
    if (window.electronAPI && window.electronAPI.updateTabBinding) {
        window.electronAPI.updateTabBinding({ 
            enabled: savedEnabled === 'true', 
            binding: savedBinding 
        });
    }
    
    // Обработчик смены
    const changeBtn = document.getElementById('changeTabBindingBtn');
if (changeBtn) {
    changeBtn.onclick = () => {
        const input = document.getElementById('tabBindingKey');
        if (!input) return;
        
        input.value = _t('js.nazhmi_i_otpusti');
        input.style.opacity = '0.6';
        
        // Храним нажатые клавиши
        let pressedKeys = new Set();
        
const onKeyDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Игнорируем одиночные модификаторы
    if (e.key === 'Control' || e.key === 'Alt' || e.key === 'Shift' || e.key === 'Meta') {
        return;
    }
    
    let keys = [];
    
    // Модификаторы
    if (e.ctrlKey) keys.push('Control');
    if (e.altKey) keys.push('Alt');
    if (e.shiftKey) keys.push('Shift');
    if (e.metaKey) keys.push('Meta');
    
    // === ОСНОВНАЯ КЛАВИША (используем e.code для Numpad) ===
    let mainKey = '';
    
    // Сначала проверяем Numpad по e.code
    const numpadCodes = [
        'Numpad0', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4',
        'Numpad5', 'Numpad6', 'Numpad7', 'Numpad8', 'Numpad9',
        'NumpadAdd', 'NumpadSubtract', 'NumpadMultiply', 
        'NumpadDivide', 'NumpadDecimal', 'NumpadEnter'
    ];
    
    if (numpadCodes.includes(e.code)) {
        mainKey = e.code; // Например: "Numpad1", "NumpadAdd"
    }
    // Стрелки и специальные клавиши
    else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        mainKey = e.code;
    }
    else if (['Space', 'Tab', 'Escape', 'Enter', 'Backspace', 'Delete', 'Insert',
              'Home', 'End', 'PageUp', 'PageDown', 'CapsLock', 'NumLock', 
              'ScrollLock', 'PrintScreen', 'Pause', 'ContextMenu'].includes(e.code)) {
        mainKey = e.code;
    }
    // F-клавиши
    else if (e.code.startsWith('F') && e.code.length <= 3) {
        mainKey = e.code; // F1-F12
    }
    // Медиа-клавиши
    else if (e.code.startsWith('Media')) {
        mainKey = e.code;
    }
    // Volume
    else if (e.code === 'VolumeUp' || e.code === 'VolumeDown' || e.code === 'VolumeMute') {
        mainKey = e.code;
    }
    // Буквы и цифры (обычные)
    else if (e.key.length === 1) {
        mainKey = e.key.toUpperCase();
    }
    // Если ничего не подошло
    else if (e.key && e.key !== 'Control' && e.key !== 'Alt' && e.key !== 'Shift' && e.key !== 'Meta') {
        mainKey = e.key;
    }
    
    if (mainKey) {
        keys.push(mainKey);
    }
    
    // Если только модификаторы — ничего не делаем
    if (keys.length <= 1 && (keys[0] === 'Control' || keys[0] === 'Alt' || keys[0] === 'Shift' || keys[0] === 'Meta')) {
        return;
    }
    
    // Сортируем модификаторы для консистентности
    const mods = [];
    const nonMods = [];
    for (const k of keys) {
        if (['Control', 'Alt', 'Shift', 'Meta'].includes(k)) {
            mods.push(k);
        } else {
            nonMods.push(k);
        }
    }
    // Сортируем модификаторы: Control > Alt > Shift > Meta
    mods.sort((a, b) => {
        const order = { 'Control': 0, 'Alt': 1, 'Shift': 2, 'Meta': 3 };
        return (order[a] || 99) - (order[b] || 99);
    });
    
    const binding = [...mods, ...nonMods].join('+');
    
    if (binding && binding !== 'Control' && binding !== 'Alt' && binding !== 'Shift' && binding !== 'Meta') {
        input.value = binding;
        console.log(`🎹 Текущая комбинация: ${binding}`);
    }
};

const onKeyUp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Собираем финальную комбинацию
    let keys = [];
    
    if (e.ctrlKey) keys.push('Control');
    if (e.altKey) keys.push('Alt');
    if (e.shiftKey) keys.push('Shift');
    if (e.metaKey) keys.push('Meta');
    
    // Основная клавиша (аналогично onKeyDown)
    let mainKey = '';
    const numpadCodes = ['Numpad0','Numpad1','Numpad2','Numpad3','Numpad4',
                         'Numpad5','Numpad6','Numpad7','Numpad8','Numpad9',
                         'NumpadAdd','NumpadSubtract','NumpadMultiply',
                         'NumpadDivide','NumpadDecimal','NumpadEnter'];
    
    if (numpadCodes.includes(e.code)) {
        mainKey = e.code;
    } else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab','Escape',
                'Enter','Backspace','Delete','Insert','Home','End','PageUp','PageDown'].includes(e.code)) {
        mainKey = e.code;
    } else if (e.code.startsWith('F') && e.code.length <= 3) {
        mainKey = e.code;
    } else if (e.key.length === 1) {
        mainKey = e.key.toUpperCase();
    } else if (e.key && !['Control','Alt','Shift','Meta'].includes(e.key)) {
        mainKey = e.key;
    }
    
    if (mainKey) keys.push(mainKey);
    
    // Сортируем модификаторы
    const mods = [];
    const nonMods = [];
    for (const k of keys) {
        if (['Control', 'Alt', 'Shift', 'Meta'].includes(k)) {
            mods.push(k);
        } else {
            nonMods.push(k);
        }
    }
    mods.sort((a, b) => {
        const order = { 'Control': 0, 'Alt': 1, 'Shift': 2, 'Meta': 3 };
        return (order[a] || 99) - (order[b] || 99);
    });
    
    let binding = [...mods, ...nonMods].join('+');
    
    // Если ничего не выбрано — ставим дефолтное значение
    if (!binding || binding === 'Control' || binding === 'Alt' || binding === 'Shift' || binding === 'Meta') {
        binding = DEFAULT_HOTKEYS[action] || 'Control+Tab';
    }
    
    input.value = binding;
    input.style.opacity = '1';
    input.style.color = '';
    
    // Сохраняем
    saveHotkey(action, binding);
    showToast(`✅ ${action}: ${binding}`, 'success');
    
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('keyup', onKeyUp);
};
        
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('keyup', onKeyUp);
        
        // Таймаут на случай, если пользователь передумал
        setTimeout(() => {
            if (input.style.opacity === '0.6') {
                input.value = localStorage.getItem('tabBinding') || 'Control+Tab';
                input.style.opacity = '1';
                document.removeEventListener('keydown', onKeyDown);
                document.removeEventListener('keyup', onKeyUp);
                pressedKeys.clear();
            }
        }, 5000);
    };
}
    
    // Кнопка сброса
    const resetBtn = document.getElementById('resetTabBindingBtn');
    if (resetBtn) {
        resetBtn.onclick = () => {
            localStorage.setItem('tabBinding', 'Control+Tab');
            localStorage.setItem('tabBindingEnabled', 'true');
            if (bindingInput) bindingInput.value = 'Control+Tab';
            if (enableCheck) enableCheck.checked = true;
            if (window.electronAPI && window.electronAPI.updateTabBinding) {
                window.electronAPI.updateTabBinding({ enabled: true, binding: 'Control+Tab' });
            }
            showToast(_t('js.sbrosheno_na_ctrl_tab'), 'info');
        };
    }
    
    // Чекбокс
    if (enableCheck) {
        enableCheck.onchange = () => {
            const enabled = enableCheck.checked;
            localStorage.setItem('tabBindingEnabled', enabled);
            const binding = localStorage.getItem('tabBinding') || 'Control+Tab';
            if (window.electronAPI && window.electronAPI.updateTabBinding) {
                window.electronAPI.updateTabBinding({ enabled: enabled, binding: binding });
            }
        };
    }
    
    console.log('✅ Горячие клавиши инициализированы');
})();


// ============================================================
// АКЦЕНТНЫЙ ЦВЕТ И ГРАДИЕНТ
// ============================================================

// Сохраняем ручной цвет пользователя
let manualAccentColor = localStorage.getItem('manualAccentColor') || '#1DB954';

// Функция применения цвета (универсальная)
function applyAccentColor(color, saveAsManual = false) {
    document.documentElement.style.setProperty('--accent-color', color);
    
    if (saveAsManual) {
        manualAccentColor = color;
        localStorage.setItem('manualAccentColor', color);
        localStorage.setItem('hubC', color);
    }
}

// Обработчик ручного выбора цвета
document.getElementById('manualAccentColor')?.addEventListener('input', (e) => {
    const color = e.target.value;
    autoColorEnabled = false;
    localStorage.setItem('autoColorFromArtwork', 'false');
    document.getElementById('autoColorFromArtwork').checked = false;
    applyAccentColor(color, true);
});

// Обновленный обработчик авто-цвета
document.getElementById('autoColorFromArtwork')?.addEventListener('change', async (e) => {
    const isEnabled = e.target.checked;
    localStorage.setItem('autoColorFromArtwork', isEnabled);
    
    if (!isEnabled) {
        // Возвращаем цвет из палитры (cp)
        const manualColor = document.getElementById('cp').value;
        changeAccentColor(manualColor);
    } else {
        // Применяем цвет из обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            const color = await getDominantColorFromImage(artwork);
            if (color && color !== '#000000') {
                changeAccentColor(color);
            }
        }
    }
});


let currentGradientColors = ['#1DB954', '#0a0a0a'];

function animateGradient(colors, duration = 1000) {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    if (gradientAnimation) {
        cancelAnimationFrame(gradientAnimation);
    }
    
    const startColors = [...currentGradientColors];
    const endColors = colors;
    const startTime = performance.now();
    
    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        
        // Интерполируем каждый цвет
        const r1 = hexToRgb(startColors[0]);
        const g1 = hexToRgb(startColors[1]);
        const r2 = hexToRgb(endColors[0]);
        const g2 = hexToRgb(endColors[1]);
        
        if (r1 && r2 && g1 && g2) {
            const r = Math.floor(r1.r + (r2.r - r1.r) * progress);
            const gr = Math.floor(r1.g + (r2.g - r1.g) * progress);
            const b = Math.floor(r1.b + (r2.b - r1.b) * progress);
            
            const r2c = Math.floor(g1.r + (g2.r - g1.r) * progress);
            const g2c = Math.floor(g1.g + (g2.g - g1.g) * progress);
            const b2c = Math.floor(g1.b + (g2.b - g1.b) * progress);
            
            const color1 = `rgb(${r}, ${gr}, ${b})`;
            const color2 = `rgb(${r2c}, ${g2c}, ${b2c})`;
            
            document.body.style.background = `radial-gradient(circle at 30% 40%, ${color1}, ${color2})`;
        }
        
        if (progress < 1) {
            gradientAnimation = requestAnimationFrame(step);
        } else {
            document.body.style.background = `radial-gradient(circle at 30% 40%, ${endColors[0]}, ${endColors[1]})`;
            currentGradientColors = [...endColors];
            gradientAnimation = null;
        }
    }
    
    gradientAnimation = requestAnimationFrame(step);
}

// Обработчик открытия URL из внешней ссылки
if (window.electronAPI.onOpenUrl) {
    window.electronAPI.onOpenUrl((event, url) => {
        console.log('🔗 Открываем URL из musichub://', url);
        
        // Определяем, какой сервис подходит под URL
        let targetService = null;
        
        if (url.includes('music.yandex.ru')) targetService = 'yandex';
        else if (url.includes('music.youtube.com') || url.includes('youtube.com')) targetService = 'youtube';
        else if (url.includes('soundcloud.com')) targetService = 'soundcloud';
        else if (url.includes('music.apple.com')) targetService = 'Apple Music';
        else if (url.includes('vk.com')) targetService = 'vk';
        
        if (targetService && activeServices.includes(targetService)) {
            // Переключаемся на нужный сервис
            const btn = document.getElementById(`btn-${targetService}`);
            if (btn) {
                sw(targetService, btn);
                // Открываем URL
                setTimeout(() => {
                    const wv = document.querySelector('webview.active');
                    if (wv) safeLoadURL(wv, url);
                }, 500);
            }
        } else if (targetService && !activeServices.includes(targetService)) {
            showToast(_t('js.servis_0_ne_aktiven_vyberite_ego_v_n', targetService), 'error');
        } else {
            // Если не определили сервис, просто открываем в текущем
            const wv = document.querySelector('webview.active');
            if (wv) safeLoadURL(wv, url);
        }
    });
}


// ============================================================
// ВНЕШНИЕ ССЫЛКИ И ВРЕМЕННЫЕ WEBVIEW
// ============================================================

let tempWebviews = [];
let currentTempWebview = null;

// Открытие внешней ссылки (не из активных сервисов)
function openExternalUrl(url) {
    // Нормализуем URL
    let cleanUrl = normalizeUrl(url);
    
    console.log('🌐 openExternalUrl с:', cleanUrl);
    
    if (!cleanUrl || !cleanUrl.startsWith('http')) {
        console.log('🚫 Некорректный URL:', cleanUrl);
        showToast(_t('js.nekorrektnaya_ssylka'), 'error');
        return;
    }
    
    // Проверяем, соответствует ли URL одному из активных сервисов
    const matchedService = checkUrlMatchesService(cleanUrl);
    
    if (matchedService && activeServices.includes(matchedService.id)) {
        if (globalIsOnHomePage && typeof hideHomePage === 'function') hideHomePage();
        if (tempWebviewOpened) closeTempWebview();
        
        const btn = document.getElementById(`btn-${matchedService.id}`);
        if (btn) {
            sw(matchedService.id, btn);
            setTimeout(() => {
                const wv = document.querySelector('webview.active');
                if (wv) {
                    console.log('📄 Загружаю URL:', cleanUrl);
                    safeLoadURL(wv, cleanUrl).catch(e => console.log('Load error:', e));
                }
            }, 500);
        }
    } else {
        openInTempWebview(cleanUrl);
    }
}

// Проверка, соответствует ли URL какому-то сервису
function checkUrlMatchesService(url) {
    // Защита от пустых URL
    if (!url || url === 'home') return null;
    
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        
        const serviceDomains = {
            yandex: ['music.yandex.ru', 'yandex.ru'],
            youtube: ['music.youtube.com', 'youtube.com', 'youtu.be'],
            soundcloud: ['soundcloud.com'],
            apple: ['music.apple.com', 'apple.com'],
            vk: ['vk.com', 'vk.ru']
        };
        
        for (const service of services) {
            const domains = serviceDomains[service.id] || [];
            for (const domain of domains) {
                if (hostname.includes(domain) || url.includes(domain)) {
                    return service;
                }
            }
        }
        
        // Проверка кастомных сайтов
        for (let i = 0; i < customSites.length; i++) {
            const site = customSites[i];
            if (site.url) {
                try {
                    const siteHost = new URL(site.url).hostname;
                    if (hostname.includes(siteHost)) {
                        return { id: `custom_${i}`, name: site.name };
                    }
                } catch(e) {}
            }
        }
    } catch(e) {
        // Если не удалось распарсить URL, пробуем простое совпадение
        for (const service of services) {
            if (url.includes(service.id)) return service;
        }
    }
    
    return null;
}

// Открытие во временном webview
function openInTempWebview(url) {
    let cleanUrl = normalizeUrl(url);
    
    if (!cleanUrl || !cleanUrl.startsWith('http')) {
        console.log('🚫 Невалидный URL для temp webview:', cleanUrl);
        showToast(_t('js.nekorrektnaya_ssylka'), 'error');
        return;
    }
    
    console.log('🌐 Открываем временный webview:', cleanUrl);
    
    if (globalIsOnHomePage && typeof hideHomePage === 'function') {
        hideHomePage();
    }
    
    const activeWv = document.querySelector('webview.active');
    if (activeWv && !tempWebviewOpened) {
        lastActiveBeforeTemp = activeWv.id;
    }
    
    const webviews = document.querySelectorAll('webview:not(#tempWebview)');
    webviews.forEach(wv => {
        wv.style.opacity = '0';
        wv.style.pointerEvents = 'none';
    });
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        const effectLayer = btn.querySelector('.effect-layer');
        if (effectLayer) effectLayer.className = 'effect-layer none';
    });
    
    if (currentTempWebview && !currentTempWebview.isDestroyed) {
        currentTempWebview.remove();
    }
    
    currentTempWebview = document.createElement('webview');
    currentTempWebview.id = 'tempWebview';
    currentTempWebview.src = cleanUrl;
    currentTempWebview.partition = 'persist:temp';
    currentTempWebview.style.cssText = 'width: 100%; height: 100%; opacity: 1; pointer-events: auto;';
    currentTempWebview.classList.add('active');
    
    currentTempWebview.addEventListener('did-fail-load', (e) => {
        console.error('❌ Ошибка загрузки:', e.errorDescription, 'URL:', cleanUrl);
        showToast(_t('js.ne_udalos_zagruzit_0', e.errorDescription), 'error');
    });
    
    updateUrlBarForTempWebview(cleanUrl);
    
    currentTempWebview.addEventListener('did-navigate', (e) => {
        updateUrlBarForTempWebview(e.url);
    });
    currentTempWebview.addEventListener('did-navigate-in-page', (e) => {
        updateUrlBarForTempWebview(e.url);
    });
    
    document.getElementById('content').appendChild(currentTempWebview);
    tempWebviewOpened = true;
    addTempWebviewCloseButton();
    
    try {
        const hostname = new URL(cleanUrl).hostname;
        showToast(_t('js.otkryto_0', hostname), 'info');
    } catch(e) {
        showToast(_t('js.otkryto'), 'info');
    }
}

// Добавление кнопки закрытия для временного webview
function addTempWebviewCloseButton() {
    const oldBtn = document.getElementById('tempCloseBtn');
    if (oldBtn) oldBtn.remove();
    
    const closeBtn = document.createElement('button');
    closeBtn.id = 'tempCloseBtn';
    closeBtn.innerHTML = _t('js.zakryt_vkladku');
    closeBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        border: none;
        border-radius: 20px;
        padding: 8px 16px;
        cursor: pointer;
        z-index: 1000;
        font-size: 12px;
        opacity: 0.9;
        transition: opacity 0.2s;
    `;
    closeBtn.onmouseover = () => closeBtn.style.opacity = '1';
    closeBtn.onmouseout = () => closeBtn.style.opacity = '0.9';
    closeBtn.onclick = () => {
        closeTempWebview();
        
        // Восстанавливаем последний активный сервис
        if (lastActiveBeforeTemp) {
            const lastWv = document.getElementById(lastActiveBeforeTemp);
            if (lastWv) {
                lastWv.classList.add('active');
            }
            const activeBtn = document.getElementById(`btn-${lastActiveBeforeTemp}`);
            if (activeBtn) {
                activeBtn.classList.add('active');
                const effectLayer = activeBtn.querySelector('.effect-layer');
                if (effectLayer) effectLayer.className = `effect-layer ${currentBtnEffect}`;
            }
            lastActiveBeforeTemp = null;
        } else if (activeServices[0]) {
            const btn = document.getElementById(`btn-${activeServices[0]}`);
            if (btn) sw(activeServices[0], btn);
        }
        
        showToast(_t('js.vozvrat_k_osnovnym_servisam'), 'info');
    };
    
    document.body.appendChild(closeBtn);
}


function updateUrlBarForTempWebview(url) {
    const urlText = document.getElementById('urlText');
    const urlFavicon = document.getElementById('urlFavicon');
    
    if (urlText) {
        try {
            const urlObj = new URL(url);
            const domain = urlObj.hostname;
            const path = urlObj.pathname + urlObj.search + urlObj.hash;
            urlText.innerHTML = `<span class="url-domain"><i class="ic ic-globe"></i>${domain}</span><span class="url-path">${path}</span>`;
        } catch(e) {
            urlText.innerHTML = `<span class="url-domain"><i class="ic ic-globe"></i>${url}</span><span class="url-path"></span>`;
        }
    }
    if (urlFavicon) {
        urlFavicon.style.display = 'none';
    }
    
    window.currentUrl = url;
}




// ============================================================
// QR-КОД (МОБИЛЬНОЕ ПОДКЛЮЧЕНИЕ)
// ============================================================

let qrCodeInstance = null;

// Получение локального IP (только 192.168.x.x)
async function getLocalIP() {
    if (window.electronAPI && window.electronAPI.getLocalIP) {
        return await window.electronAPI.getLocalIP();
    }
    
    return new Promise((resolve) => {
        const pc = new RTCPeerConnection({ iceServers: [] });
        pc.createDataChannel('');
        pc.createOffer().then(offer => pc.setLocalDescription(offer));
        
        let foundIP = null;
        pc.onicecandidate = (e) => {
            if (!e.candidate) {
                resolve(foundIP || 'localhost');
                pc.close();
                return;
            }
            const ip = e.candidate.candidate.match(/(\d+\.\d+\.\d+\.\d+)/)?.[1];
            if (!ip) return;
            
            if (ip.startsWith('192.168.')) {
                foundIP = ip;
                resolve(ip);
                pc.close();
                return;
            }
            if (!foundIP && !ip.startsWith('127.')) {
                foundIP = ip;
            }
        };
        setTimeout(() => {
            pc.close();
            resolve(foundIP || 'localhost');
        }, 3000);
    });
}

// Показать QR-код
async function showQRCode() {
    const ip = await getLocalIP();
    const url = `http://${ip}:3457`;
    
    if (document.getElementById('qrModal')) {
        document.getElementById('qrModal').style.display = 'flex';
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'qrModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        z-index: 99998;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 24px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h2 style="font-size: 20px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${ic('phone')}${_t('js.podklyuchi_telefon')}
                </h2>
                <button id="qrCloseBtn" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            </div>
            
            <div style="
                background: #fff;
                border-radius: 16px;
                padding: 16px;
                margin: 12px 0;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 220px;
            ">
                <div id="qrContainer" style="width: 200px; height: 200px;"></div>
            </div>
            
            <div style="
                background: rgba(255,255,255,0.05);
                border-radius: 10px;
                padding: 12px;
                margin: 12px 0;
            ">
                <p style="font-size: 13px; color: var(--text-secondary, #999);">
                    ${_t('js.ili_vvedite_v_brauzere_telefona')}
                </p>
                <p style="font-size: 16px; font-weight: 600; color: var(--accent-color); word-break: break-all;">
                    ${url}
                </p>
            </div>
            
            <button id="copyUrlBtn" style="
                background: rgba(255,255,255,0.08);
                border: 1px solid var(--border-color, #333);
                color: var(--text-secondary, #999);
                padding: 10px 20px;
                border-radius: 10px;
                cursor: pointer;
                font-size: 13px;
                transition: all 0.2s;
                width: 100%;
                margin-top: 4px;
            " onmouseover="this.style.background='rgba(255,255,255,0.15)'" onmouseout="this.style.background='rgba(255,255,255,0.08)'">
                ${ic('clipboard')}${_t('js.skopirovat_ssylku')}
            </button>
            
            <p style="font-size: 11px; color: #555; margin-top: 12px;">
                ${_t('js.ubedites_chto_telefon_i_kompyuter_v')}
            </p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Генерируем QR-код
    try {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
        script.onload = () => {
            const container = document.getElementById('qrContainer');
            if (container && typeof QRCode !== 'undefined') {
                qrCodeInstance = new QRCode(container, {
                    text: url,
                    width: 200,
                    height: 200,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
            }
        };
        document.head.appendChild(script);
    } catch (e) {
        const container = document.getElementById('qrContainer');
        if (container) {
            container.innerHTML = `
                <div style="display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;color:#000;">
                    <div style="font-size:48px;margin-bottom:8px;"><i class="ic ic-phone"></i></div>
                    <div style="font-size:14px;word-break:break-all;max-width:180px;">${url}</div>
                </div>
            `;
        }
    }
    
    // Обработчики
    document.getElementById('qrCloseBtn').addEventListener('click', () => modal.remove());
    document.getElementById('copyUrlBtn').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url);
            showToast(_t('js.ssylka_skopirovana_2'), 'success');
        } catch (e) {
            const textarea = document.createElement('textarea');
            textarea.value = url;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
            showToast(_t('js.ssylka_skopirovana_2'), 'success');
        }
    });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

// === ОБРАБОТЧИК КНОПКИ ===
document.addEventListener('DOMContentLoaded', () => {
    const qrBtn = document.getElementById('qrSettingsBtn');
    if (qrBtn) {
        qrBtn.addEventListener('click', showQRCode);
    }
});

// === КОМАНДА ДЛЯ КОНСОЛИ ===
window.showQR = showQRCode;

console.log('📱 QR-код: showQR()');





// ============================================================
// МАГАЗИН ПЛАГИНОВ (RENDERER) — ИСПРАВЛЕННАЯ ВЕРСИЯ
// ============================================================

let pluginsList = [];
let pluginStoreModal = null;
let pluginStoreData = null;

// ============================================================
// КАСТОМНЫЕ МАГАЗИНЫ
// ============================================================

const DEFAULT_PLUGIN_STORE = 'https://raw.githubusercontent.com/Mamba1230/musichub-plugins/refs/heads/main/plugins.json';

function loadCustomPluginStores() {
    try {
        const saved = localStorage.getItem('customPluginStores');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {}
    return [];
}

function saveCustomPluginStores(stores) {
    localStorage.setItem('customPluginStores', JSON.stringify(stores));
}

function getAllPluginStores() {
    const custom = loadCustomPluginStores();
    // ВАЖНО: официальный магазин ДОЛЖЕН быть первым
    return [DEFAULT_PLUGIN_STORE, ...custom];
}

function renderCustomPluginStores() {
    const container = document.getElementById('customPluginStoresList');
    if (!container) return;
    
    const stores = loadCustomPluginStores();
    
    if (stores.length === 0) {
        container.innerHTML = `
            <div style="padding: 8px 12px; color: var(--text-secondary); font-size: 13px; opacity: 0.6;">
                ${_t('js.net_dobavlennyh_magazinov')}
            </div>
        `;
        return;
    }
    
    container.innerHTML = stores.map((url, index) => `
        <div class="custom-store-item" style="
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 10px;
            background: rgba(255,255,255,0.03);
            border-radius: 6px;
            margin-bottom: 4px;
        ">
            <span style="font-size: 12px; color: #666;">${index + 1}.</span>
            <span style="font-size: 12px; color: var(--text-secondary); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                ${url}
            </span>
            <button class="remove-store-btn" data-index="${index}" style="
                background: none;
                border: none;
                color: #666;
                cursor: pointer;
                font-size: 14px;
                padding: 2px 6px;
                border-radius: 4px;
                transition: all 0.2s;
            " onmouseover="this.style.color='#ff4444'" onmouseout="this.style.color='#666'">
                <i class="ic ic-close"></i>
            </button>
        </div>
    `).join('');
    
    container.querySelectorAll('.remove-store-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            const stores = loadCustomPluginStores();
            stores.splice(index, 1);
            saveCustomPluginStores(stores);
            renderCustomPluginStores();
            showToast(_t('js.magazin_udalen'), 'info');
        });
    });
}

function addCustomPluginStore() {
    const input = document.getElementById('newStoreUrl');
    const url = input.value.trim();
    
    if (!url) {
        showToast(_t('js.vvedite_ssylku'), 'error');
        return;
    }
    
    if (!url.includes('raw.githubusercontent.com') && !url.includes('raw.')) {
        showToast(_t('js.ispolzuyte_raw_ssylku_na_github'), 'error');
        return;
    }
    
    if (!url.endsWith('.json')) {
        showToast(_t('js.ssylka_dolzhna_zakanchivatsya_na_jso'), 'error');
        return;
    }
    
    const stores = loadCustomPluginStores();
    if (stores.includes(url)) {
        showToast(_t('js.takoy_magazin_uzhe_dobavlen'), 'warning');
        return;
    }
    
    stores.push(url);
    saveCustomPluginStores(stores);
    renderCustomPluginStores();
    input.value = '';
    showToast(_t('js.magazin_dobavlen'), 'success');
}

// ============================================================
// ЗАГРУЗКА ПЛАГИНОВ ИЗ ВСЕХ МАГАЗИНОВ
// ============================================================

async function loadAllPluginStores() {
    const stores = getAllPluginStores(); // ← ТУТ ВСЕ МАГАЗИНЫ + ОФИЦИАЛЬНЫЙ
    const allPlugins = [];
    const errors = [];
    
    for (const storeUrl of stores) {
        try {
            console.log(`📥 Загрузка магазина: ${storeUrl}`);
            const response = await fetch(storeUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
                }
            });
            if (!response.ok) {
                errors.push(`❌ ${storeUrl}: ${response.status}`);
                continue;
            }
            const data = await response.json();
            if (data.plugins && Array.isArray(data.plugins)) {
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
    
    if (errors.length > 0) {
        console.warn('Ошибки загрузки магазинов:', errors);
    }
    
    // Убираем дубликаты по id (оставляем первый попавшийся)
    const uniquePlugins = [];
    const seenIds = new Set();
    for (const p of allPlugins) {
        if (!seenIds.has(p.id)) {
            seenIds.add(p.id);
            uniquePlugins.push(p);
        }
    }
    
    console.log(`📦 Всего уникальных плагинов: ${uniquePlugins.length}`);
    return { plugins: uniquePlugins, errors };
}

// ============================================================
// ОСНОВНЫЕ ФУНКЦИИ МАГАЗИНА
// ============================================================

async function loadPluginStore(forceRefresh = false) {
    try {
        showToast(forceRefresh ? _t('js.obnovlenie_magazinov') : _t('js.zagruzka_magazinov'), 'info');
        
        if (forceRefresh) {
            localStorage.removeItem('pluginStoreCache');
            localStorage.removeItem('pluginStoreCacheTime');
        }
        
        const data = await loadAllPluginStores();
        
        if (data.errors.length > 0 && data.plugins.length === 0) {
            showToast(_t('js.ne_udalos_zagruzit_plaginy'), 'error');
            return { plugins: [], error: data.errors.join('\n') };
        }
        
        // Добавляем кеш-бастер для иконок
        if (data.plugins) {
            data.plugins.forEach(p => {
                if (p.icon && p.icon.includes('raw.githubusercontent.com')) {
                    p.icon = p.icon + '?t=' + Date.now();
                }
            });
        }
        
        pluginStoreData = data;
        renderPluginStore(data);
        
        if (forceRefresh) {
            showToast(_t('js.magaziny_obnovleny_0_plaginov', data.plugins?.length || 0), 'success');
        }
        
        return data;
    } catch (err) {
        console.error('❌ Ошибка загрузки магазинов:', err);
        showToast(_t('js.ne_udalos_zagruzit_magaziny'), 'error');
        return { plugins: [], error: err.message };
    }
}

function renderPluginStore(data) {
    const container = document.getElementById('pluginStoreList');
    if (!container) return;
    
    if (!data.plugins || data.plugins.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <div style="font-size: 48px; margin-bottom: 12px;"><i class="ic ic-box"></i></div>
                <div style="font-size: 16px; font-weight: 600;">${_t('js.net_dostupnyh_plaginov')}</div>
                <div style="font-size: 13px; color: #888; margin-top: 4px;">${_t('js.zaglyanite_pozzhe_novye_plaginy_poya')}</div>
            </div>
        `;
        return;
    }
    
    const categories = {};
    data.plugins.forEach(plugin => {
        const cat = plugin.category || 'other';
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push(plugin);
    });
    
    const categoryNames = {
        'utils': _t('js.utility'),
        'visualization': _t('js.vizualizacii'),
        'music': _t('js.muzyka'),
        'other': _t('js.drugoe')
    };
    
    let html = '';
    
    for (const [cat, plugins] of Object.entries(categories)) {
        html += `
            <div style="margin-bottom: 16px;">
                <div style="font-size: 13px; font-weight: 600; color: var(--text-secondary, #999); margin-bottom: 8px; padding-left: 4px;">
                    ${categoryNames[cat] || cat}
                </div>
        `;
        
        plugins.forEach(plugin => {
            const isInstalled = checkPluginInstalled(plugin.id);
            
            html += `
                <div class="plugin-store-item" style="
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 10px 14px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 10px;
                    margin-bottom: 6px;
                    border: 1px solid ${isInstalled ? 'var(--accent-color, #1DB954)' : 'rgba(255,255,255,0.05)'};
                    transition: all 0.2s;
                    cursor: ${isInstalled ? 'default' : 'pointer'};
                ">
                    
                    <!-- Иконка с обработкой ошибок -->
                    <div style="
                        width: 40px;
                        height: 40px;
                        border-radius: 8px;
                        overflow: hidden;
                        flex-shrink: 0;
                        background: rgba(255,255,255,0.05);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 20px;
                    ">
                        ${plugin.icon ? 
                            `<img src="${plugin.icon}" style="width:100%;height:100%;object-fit:cover;" 
                                 onerror="this.style.display='none';this.parentElement.innerHTML='<i class=&quot;ic ic-plug&quot;></i>'">` 
                            : '<i class="ic ic-plug"></i>'}
                    </div>
                    
                    <!-- Информация -->
                    <div style="flex: 1; min-width: 0;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span style="font-size: 14px; font-weight: 600; color: var(--text-primary, #fff);">
                                ${plugin.name}
                            </span>
                            <span style="font-size: 10px; color: #666;">v${plugin.version}</span>
                            ${isInstalled ? `<span style="font-size: 10px; color: var(--accent-color, #1DB954); font-weight: 600;">${_t('js.ustanovlen')}</span>` : ''}
                            ${plugin.source ? `<span style="font-size: 9px; color: #444;">${plugin.source.replace(/^https?:\/\/[^\/]+/, '')}</span>` : ''}
                        </div>
                        <div style="font-size: 12px; color: var(--text-secondary, #999); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${plugin.description || _t('js.net_opisaniya')} 
                            ${plugin.author ? `• ${plugin.author}` : ''}
                        </div>
                    </div>
                    
                    <!-- Кнопка установки -->
                    ${!isInstalled ? `
                        <button class="install-plugin-btn" data-id="${plugin.id}" data-url="${plugin.download}" style="
                            background: var(--accent-color, #1DB954);
                            color: #000;
                            border: none;
                            border-radius: 8px;
                            padding: 6px 14px;
                            cursor: pointer;
                            font-size: 12px;
                            font-weight: 600;
                            transition: all 0.2s;
                            flex-shrink: 0;
                        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform='scale(1)'">
                            ${_t('js.ustanovit')}
                        </button>
                    ` : `
                        <button style="
                            background: rgba(255,255,255,0.05);
                            color: #666;
                            border: 1px solid rgba(255,255,255,0.05);
                            border-radius: 8px;
                            padding: 6px 14px;
                            cursor: default;
                            font-size: 12px;
                            font-weight: 600;
                            flex-shrink: 0;
                        ">
                            ${_t('js.ustanovlen')}
                        </button>
                    `}
                </div>
            `;
        });
        
        html += `</div>`;
    }
    
    container.innerHTML = html;
    
    container.querySelectorAll('.install-plugin-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const url = btn.dataset.url;
            
            btn.textContent = _t('js.ustanovka');
            btn.disabled = true;
            btn.style.opacity = '0.6';
            
            try {
                const result = await window.electronAPI.installPluginFromStore(id, url);
                if (result.success) {
                    showToast(_t('js.plagin_0_ustanovlen', result.manifest.name), 'success');
                    await loadPluginStore(true);
                    await loadPluginsList();
                } else {
                    showToast('❌ ' + result.error, 'error');
                    btn.textContent = _t('js.ustanovit');
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }
            } catch (err) {
                showToast('❌ ' + err.message, 'error');
                btn.textContent = _t('js.ustanovit');
                btn.disabled = false;
                btn.style.opacity = '1';
            }
        });
    });
}

function checkPluginInstalled(pluginId) {
    if (!pluginsList || pluginsList.length === 0) return false;
    return pluginsList.some(p => p.id === pluginId);
}

// ============================================================
// ЗАГРУЗКА СПИСКА УСТАНОВЛЕННЫХ ПЛАГИНОВ
// ============================================================

async function loadPluginsList() {
    const container = document.getElementById('extensionsList');
    const badge = document.getElementById('pluginCountBadge');
    if (!container) return;
    
    try {
        const plugins = await window.electronAPI.getPlugins();
        pluginsList = plugins || [];
        
        // Обновляем счётчик
        if (badge) {
            badge.textContent = pluginsList.length;
            badge.style.display = pluginsList.length > 0 ? 'inline-block' : 'none';
        }
        
        if (!plugins || plugins.length === 0) {
            container.innerHTML = `
                <div class="ext-empty">
                    <div class="ext-empty-icon"><i class="ic ic-box"></i></div>
                    <div class="ext-empty-text">${_t('js.net_ustanovlennyh_plaginov')}</div>
                    <div class="ext-empty-hint">${_t('js.otkroyte_magazin_chtoby_ustanovit')}</div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = plugins.map(p => {
            const iconHtml = p.icon
                ? `<img src="file://${p.icon}" onerror="this.parentElement.innerHTML='<i class=&quot;ic ic-plug&quot;></i>'">`
                : '<i class="ic ic-plug"></i>';
            
            return `
                <div class="extension-item" data-id="${p.id}" title="${p.description || p.name}">
                    <div class="extension-icon">${iconHtml}</div>
                    <div class="extension-info">
                        <div class="extension-name">
                            ${escapeHtml(p.name)}
                            <span class="extension-version">v${p.version}</span>
                        </div>
                        ${p.description ? `<div class="extension-desc">${escapeHtml(p.description)}</div>` : ''}
                    </div>
                    <div class="extension-actions">
                        <button class="extension-btn delete" data-delete-id="${p.id}" title="${_t('js.udalit')}"><i class="ic ic-trash"></i></button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Обработчик удаления
        container.querySelectorAll('[data-delete-id]').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const id = btn.dataset.deleteId;
                const plugin = pluginsList.find(p => p.id === id);
                if (!confirm(_t('js.udalit_plagin_0', plugin?.name || id))) return;
                
                try {
                    await window.electronAPI.uninstallPlugin(id);
                    showToast(_t('js.plagin_0_udalen', plugin?.name || id), 'info');
                    loadPluginsList();
                } catch (err) {
                    showToast('❌ ' + err.message, 'error');
                }
            });
        });
        
        // Клик по плагину — открыть попап
        container.querySelectorAll('.extension-item').forEach(item => {
            item.addEventListener('click', async (e) => {
                if (e.target.closest('.extension-actions')) return;
                const id = item.dataset.id;
                try {
                    await window.electronAPI.openPluginPopup(id);
                } catch (err) {
                    showToast('❌ ' + err.message, 'error');
                }
            });
        });
        
    } catch (err) {
        console.error('Ошибка загрузки плагинов:', err);
        container.innerHTML = `
            <div class="ext-empty">
                <div class="ext-empty-icon"><i class="ic ic-warning"></i></div>
                <div class="ext-empty-text">${_t('js.oshibka_zagruzki')}</div>
                <div class="ext-empty-hint">${escapeHtml(err.message)}</div>
            </div>
        `;
    }
}

// ============================================================
// ОТКРЫТИЕ МАГАЗИНА ПЛАГИНОВ
// ============================================================

function openPluginStore() {
    if (document.getElementById('pluginStoreModal')) {
        const modal = document.getElementById('pluginStoreModal');
        modal.style.display = 'flex';
        loadPluginStore(true);
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'pluginStoreModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        z-index: 99997;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 20px;
            padding: 24px;
            max-width: 560px;
            width: 90%;
            max-height: 80vh;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
            display: flex;
            flex-direction: column;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-shrink: 0;">
                <h2 style="font-size: 20px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${_t('js.magazin_plaginov')}
                </h2>
                <button id="pluginStoreClose" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            </div>
            
            <div id="pluginStoreList" style="flex: 1; overflow-y: auto; padding-right: 4px;">
                <div style="text-align: center; padding: 20px; color: #666;">
                    ${_t('js.zagruzka_magazina')}
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 16px; flex-shrink: 0;">
                <button id="refreshStoreBtn" style="
                    background: rgba(255,255,255,0.05);
                    border: 1px solid #333;
                    color: #888;
                    border-radius: 10px;
                    padding: 10px 16px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.2s;
                    flex: 1;
                " onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                    ${_t('js.obnovit')}
                </button>
                <button id="pluginStoreCloseBtn" style="
                    background: var(--accent-color, #1DB954);
                    color: #000;
                    border: none;
                    border-radius: 10px;
                    padding: 10px 20px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                    transition: all 0.2s;
                " onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                    ${_t('js.zakryt')}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    pluginStoreModal = modal;
    
    document.getElementById('pluginStoreClose').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    document.getElementById('pluginStoreCloseBtn').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    document.getElementById('refreshStoreBtn').addEventListener('click', async () => {
        const btn = document.getElementById('refreshStoreBtn');
        const originalText = btn.textContent;
        btn.innerHTML = ic('clock') + ' ...';
        btn.disabled = true;
        btn.style.opacity = '0.6';
        
        await loadPluginStore(true);
        if (typeof loadPluginsList === 'function') {
            await loadPluginsList();
        }
        
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    loadPluginStore(true);
}

// ============================================================
// ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ
// ============================================================

let lastSentStatusToPlugins = '';

function broadcastStatusToPlugins() {
    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-color').trim() || '#1DB954';
    
    const titleEl = document.getElementById('homeTrackTitle');
    const artistEl = document.getElementById('homeTrackArtist');
    const artworkEl = document.getElementById('homeArtwork');
    
    const status = {
        isPlaying: isMediaPlaying || false,
        volume: currentMediaVolume || 0,
        title: titleEl?.textContent || _t('js.ne_igraet'),
        artist: artistEl?.textContent || '—',
        artwork: artworkEl?.src || '',
        accentColor: accentColor
    };
    
    const statusStr = JSON.stringify(status);
    if (statusStr !== lastSentStatusToPlugins) {
        lastSentStatusToPlugins = statusStr;
        if (window.electronAPI && window.electronAPI.sendPluginStatus) {
            window.electronAPI.sendPluginStatus(status);
        }
    }
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // === КНОПКА МАГАЗИНА ===
    const storeBtn = document.getElementById('pluginStoreBtn');
    if (storeBtn) {
        storeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.markInternalClick) window.markInternalClick();
            
            const panel = document.getElementById('extensionsPanel');
            if (panel) {
                panel.classList.remove('show');
                panel.style.display = 'none';
            }
            openPluginStore();
        });
    }
    
    // === КАСТОМНЫЕ МАГАЗИНЫ ===
    renderCustomPluginStores();
    
    document.getElementById('addCustomStoreBtn')?.addEventListener('click', addCustomPluginStore);
    
    document.getElementById('newStoreUrl')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCustomPluginStore();
    });
    
    document.getElementById('refreshPluginStoresBtn')?.addEventListener('click', async () => {
        await loadPluginStore(true);
        if (typeof loadPluginsList === 'function') {
            await loadPluginsList();
        }
        showToast(_t('js.magaziny_obnovleny'), 'success');
    });

    document.getElementById('refreshPluginsBtn')?.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (window.markInternalClick) window.markInternalClick();
        showToast(_t('js.obnovlyayu_spisok'), 'info');
        await loadPluginsList();
    });

});

// === ЗАПУСК ОТПРАВКИ СТАТУСА ===
setInterval(broadcastStatusToPlugins, 1000);

// Перехват изменения Play/Pause
const originalUpdatePlayButton = window.updatePlayButton;
if (originalUpdatePlayButton) {
    window.updatePlayButton = function(isPlayingState) {
        originalUpdatePlayButton(isPlayingState);
        setTimeout(broadcastStatusToPlugins, 100);
    };
}

// Перехват изменения цвета
const originalChangeAccentColor = window.changeAccentColor;
if (originalChangeAccentColor) {
    window.changeAccentColor = function(color) {
        originalChangeAccentColor(color);
        setTimeout(broadcastStatusToPlugins, 100);
    };
}

// === ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ ===
window.openPluginStore = openPluginStore;
window.loadPluginsList = loadPluginsList;
window.loadPluginStore = loadPluginStore;

console.log('🔌 Система плагинов готова!');
console.log('📋 Команды: loadPluginsList(), openPluginStore(), loadPluginStore(true)');
console.log('🛒 Магазин плагинов готов! Команда: openPluginStore()');

















































































        

         
// ============================================================
// ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ (DOMContentLoaded)
// ============================================================

document.addEventListener('DOMContentLoaded', async () => {
    particleBackground = new ParticleBackground();
    loadSettings();
    loadCustomSites();  
    loadCustomSound();  
    renderServicesList();
    initSmartStats();
    loadTrackHistory();
    updateStatsUI();
    renderServices();
    await loadAudioDevices();
    initSidebarResizer();
    startVisualizer();
    initTitlebarEqualizer();
    await checkPremiumStatus();
    document.body.addEventListener('click', createGlobalRipple);
    showToast(_t('js.dobro_pozhalovat_v_musichub_0', APP_VERSION), 'success');
    
    const chatBtn = document.getElementById('chatBtn');
    if (chatBtn) {
        chatBtn.addEventListener('click', toggleChat);
    }
    
    const vizSelect = document.getElementById('viz-mode');
    if (vizSelect) {
        const allowedModes = ['bars', 'wave', 'circle', 'dots', 'particles', 'radial', 'galaxy', 'aurora', 'vortex', 'starburst', 'gif'];
        for (let opt of vizSelect.options) {
            if (!allowedModes.includes(opt.value)) opt.style.display = 'none';
        }
        if (!allowedModes.includes(currentVizMode)) {
            currentVizMode = 'bars';
            vizSelect.value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
    }

    const currentMinimized = await window.electronAPI.getStartMinimized();
    document.getElementById('startMinimized').checked = currentMinimized;
    localStorage.setItem('startMinimized', currentMinimized);

    const startMinimized = localStorage.getItem('startMinimized') === 'true';
    window.electronAPI.setStartMinimized(startMinimized);
    
    // ========== ЗАГРУЗКА НАСТРОЙКИ СТРАНИЦЫ ЗАПУСКА ==========
    loadStartupPageSetting();
    
    // Обработчик изменения select
const startupSelect = document.getElementById('startupPage');
if (startupSelect) {
    // Удаляем старые обработчики
    const newSelect = startupSelect.cloneNode(true);
    startupSelect.parentNode.replaceChild(newSelect, startupSelect);
    
    // Устанавливаем значение из localStorage
    const savedPage = localStorage.getItem('startupPage') || 'last';
    newSelect.value = savedPage;
    console.log(`📌 Select установлен на: ${savedPage}`);
    
    // Обработчик изменения
    newSelect.addEventListener('change', function(e) {
        const page = e.target.value;
        console.log(`🔄 Изменён select на: ${page}`);
        forceSaveStartupPage(page);
    });
}
    
    // ========== ПЕРЕХОД НА СТРАНИЦУ ЗАПУСКА ==========
    // Ждём загрузки всех сервисов
    setTimeout(() => {
        goToStartupPage();
    }, 1500);
     
    // Обработчики из main
    window.electronAPI.onInitActiveTab((event, tabId) => {
        const btn = document.getElementById(`btn-${tabId}`);
        if (btn) sw(tabId, btn);
    });

    window.electronAPI.onInitStartMinimized?.((event, minimized) => {
        if (minimized) {
            setTimeout(() => {
                window.electronAPI.windowCtrl('min');
            }, 500);
        }
    });
    
    window.electronAPI.onInitTheme((event, theme) => {
        changeTheme(theme);
        document.getElementById('theme-select').value = theme;
    });
    
    window.electronAPI.onOptimizeWebviews(() => {
        document.querySelectorAll('webview').forEach(wv => {
            wv.setZoomFactor(parseFloat(document.getElementById('zoom-select').value));
        });
    });
    
    window.electronAPI.onAppBlur(() => {});
    window.electronAPI.onAppFocus(() => {});
    window.electronAPI.onAppHidden(() => {});
    window.electronAPI.onAppShown(() => {});
});


 document.getElementById('settingsBtn')?.addEventListener('click', toggleSettings);

         
window.electronAPI.onGlobalSwitch(() => {
    if (activeServices.length === 0) return;
    const currentId = document.querySelector('webview.active')?.id || activeServices[0];
    const currentIndex = activeServices.indexOf(currentId);
    const nextIndex = (currentIndex + 1) % activeServices.length;
    const btn = document.getElementById(`btn-${activeServices[nextIndex]}`);
    if (btn) sw(activeServices[nextIndex], btn);
});

window.addEventListener('beforeunload', () => {
    if (currentTrackInfo && currentTrackStartTime && isSoundPlaying) {
        const listenTime = Math.floor((Date.now() - currentTrackStartTime) / 1000);
        if (listenTime >= 3) {
            addListenTimeToArtist(currentTrackInfo.artist, listenTime);
            addTotalListenTime(listenTime);
            updateDailyStats(listenTime);
            console.log(`💾 Сохранено ${listenTime} сек при закрытии`);
        }
    }
});



 
// ============================================================
// КАСТОМНЫЙ ЗВУК
// ============================================================

let customSoundBuffer = null;
let audioContextGlobal = null;

document.getElementById('customSoundFile')?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    console.log('📁 Выбран файл:', file.name, file.size, file.type);
    
    try {
        const arrayBuffer = await file.arrayBuffer();
        const audioCtx = mhFxCtx();
        customSoundBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        
         
        const reader = new FileReader();
        reader.onload = () => {
            localStorage.setItem('customSound', reader.result);
            document.getElementById('customSoundStatus').textContent = _t('js.zvuk_zagruzhen');
            console.log('💾 Звук сохранён в localStorage');
        };
        reader.readAsDataURL(file);
        
        console.log('✅ Звук успешно декодирован');
    } catch (err) {
        console.error('❌ Ошибка загрузки звука:', err);
        document.getElementById('customSoundStatus').textContent = _t('js.oshibka_nepodderzhivaemyy_format');
    }
});

document.getElementById('testCustomSoundBtn')?.addEventListener('click', () => {
    if (customSoundBuffer) {
        playCustomSound();
    } else {
        playSwitchSound();  
    }
});

function playCustomSound() {
    if (!customSoundBuffer) return;
    const ctx = mhFxCtx();
    const source = ctx.createBufferSource();
    source.buffer = customSoundBuffer;
    source.connect(ctx.destination);
    source.start();
}

 
function loadCustomSound() {
    const saved = localStorage.getItem('customSound');
    if (saved) {
        fetch(saved)
            .then(res => res.arrayBuffer())
            .then(buffer => {
                const ctx = mhFxCtx();
                ctx.decodeAudioData(buffer, (decoded) => {
                    customSoundBuffer = decoded;
                    document.getElementById('customSoundStatus').textContent = _t('js.zvuk_zagruzhen_2');
                });
            });
    }
}



const startWithSystem = localStorage.getItem('startWithSystem') === 'true';
const startMinimized = localStorage.getItem('startMinimized') === 'true';
document.getElementById('startWithSystem').checked = startWithSystem;
document.getElementById('startMinimized').checked = startMinimized;

 
document.getElementById('startWithSystem').addEventListener('change', (e) => {
    localStorage.setItem('startWithSystem', e.target.checked);
    window.electronAPI.setAutostart(e.target.checked);
});

document.getElementById('notify-sound-select')?.addEventListener('change', (e) => {
    changeNotifySound(e.target.value);
});

document.getElementById('showNotificationsCheckbox')?.addEventListener('change', (e) => {
    showNotifications = e.target.checked;
    localStorage.setItem('showNotifications', showNotifications);
});

document.getElementById('startMinimized').addEventListener('change', (e) => {
    localStorage.setItem('startMinimized', e.target.checked);
     
});

// ============================================================
// ЗАГРУЗКА WEBVIEW: БЕЗОПАСНЫЙ loadURL, ИНДИКАТОР ЗАГРУЗКИ, ДИАЛОГ «ПРОДОЛЖИТЬ»
// ============================================================

// loadURL() возвращает Promise. Если во время загрузки начать новую навигацию
// (например, двойной клик по сервису), старая отменяется с ERR_ABORTED (-3) —
// это нормальная ситуация, поэтому такую ошибку просто гасим.
function safeLoadURL(wv, url) {
    try {
        const p = wv.loadURL(url);
        if (p && typeof p.catch === 'function') {
            return p.catch(err => {
                const msg = String((err && err.message) || err);
                if (msg.includes('ERR_ABORTED') || msg.includes('(-3)')) return;
                console.warn('[loadURL]', url, msg);
            });
        }
        return Promise.resolve();
    } catch (e) {
        console.warn('[loadURL] ошибка:', url, e && e.message ? e.message : e);
        return Promise.resolve();
    }
}

// Общие стили для индикатора загрузки и диалога (добавляются из JS, style.css не трогаем)
function ensureMhStyles() {
    if (document.getElementById('mhInjectedStyles')) return;
    const st = document.createElement('style');
    st.id = 'mhInjectedStyles';
    st.textContent = `
        #mhLoadingOverlay {
            position: fixed; z-index: 20; display: none;
            align-items: center; justify-content: center; flex-direction: column; gap: 14px;
            background: rgba(15, 15, 18, 0.96); color: #fff; pointer-events: none;
            font-size: 15px; letter-spacing: .2px;
        }
        #mhLoadingOverlay .mh-spinner {
            width: 38px; height: 38px; border-radius: 50%;
            border: 3px solid rgba(255,255,255,0.15);
            border-top-color: var(--accent-color, #1DB954);
            animation: mhSpin .8s linear infinite;
        }
        @keyframes mhSpin { to { transform: rotate(360deg); } }
        #mhContinueDialog {
            position: fixed; inset: 0; z-index: 100000; display: flex;
            align-items: center; justify-content: center; background: rgba(0,0,0,0.55);
        }
        #mhContinueDialog .mh-box {
            width: min(420px, 90vw); padding: 22px 24px; border-radius: 14px;
            background: #1b1b21; color: #fff; box-shadow: 0 12px 40px rgba(0,0,0,.5);
            border: 1px solid rgba(255,255,255,0.08);
        }
        #mhContinueDialog h3 { margin: 0 0 10px; font-size: 17px; }
        #mhContinueDialog p { margin: 0 0 18px; font-size: 14px; line-height: 1.45; opacity: .85; }
        #mhContinueDialog .mh-actions { display: flex; gap: 10px; justify-content: flex-end; }
        #mhContinueDialog button {
            padding: 8px 18px; border-radius: 8px; border: none; cursor: pointer;
            font-size: 14px; color: #fff; background: rgba(255,255,255,0.12);
        }
        #mhContinueDialog button.mh-primary { background: var(--accent-color, #1DB954); color: #000; font-weight: 600; }
        #mhContinueDialog button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    `;
    document.head.appendChild(st);
}

// ---------- Индикатор «идёт загрузка» поверх активного webview ----------
// Плашка НЕ должна мигать на каждую мелкую загрузку: показываем её только
// если сайт грузится дольше MH_LOAD_SHOW_DELAY_MS, и прячем на dom-ready
// (страница фактически готова ~на 80%, остальное догружается в фоне).
const MH_LOAD_TIMEOUT_MS = 20000;       // страховка: если событие окончания не пришло
const MH_LOAD_SHOW_DELAY_MS = 900;      // плашку показываем только после этой задержки
const MH_LOAD_HIDE_EARLY_MS = 1200;     // после dom-ready ещё подержим максимум столько
let mhLoadingTicker = null;

function ensureLoadingOverlay() {
    let ov = document.getElementById('mhLoadingOverlay');
    if (ov) return ov;
    ensureMhStyles();
    ov = document.createElement('div');
    ov.id = 'mhLoadingOverlay';
    ov.innerHTML = `<div class="mh-spinner"></div><div class="mh-load-text">${_t('js.zagruzka')}</div>`;
    document.body.appendChild(ov);
    return ov;
}

function mhServiceName(id) {
    const b = document.getElementById('btn-' + id);
    return (b && b.title) ? b.title : _t('js.servisa');
}

function updateLoadingOverlay() {
    const ov = ensureLoadingOverlay();
    const content = document.getElementById('content');
    const active = document.querySelector('#content webview.active');
    let show = false;

    if (active && active._mhLoading) {
        const elapsed = Date.now() - (active._mhLoadStart || 0);
        if (elapsed > MH_LOAD_TIMEOUT_MS) active._mhLoading = false;
        else if (elapsed >= MH_LOAD_SHOW_DELAY_MS) show = true; // раньше порога плашку не показываем
    }
    if (show && typeof globalIsOnHomePage !== 'undefined' && globalIsOnHomePage) show = false;
    if (show && typeof tempWebviewOpened !== 'undefined' && tempWebviewOpened) show = false;

    if (!show || !content) { ov.style.display = 'none'; return; }

    const r = content.getBoundingClientRect();
    ov.style.left = r.left + 'px';
    ov.style.top = r.top + 'px';
    ov.style.width = r.width + 'px';
    ov.style.height = r.height + 'px';
    const txt = ov.querySelector('.mh-load-text');
    if (txt) txt.textContent = _t('js.zagruzka_2') + mhServiceName(active.id) + '…';
    ov.style.display = 'flex';
}

function mhAnyWebviewLoading() {
    return Array.from(document.querySelectorAll('#content webview')).some(w =>
        w._mhLoading && (Date.now() - (w._mhLoadStart || 0) <= MH_LOAD_TIMEOUT_MS));
}

function mhEnsureTicker() {
    if (mhLoadingTicker) return;
    mhLoadingTicker = setInterval(() => {
        updateLoadingOverlay();
        if (!mhAnyWebviewLoading()) {
            clearInterval(mhLoadingTicker);
            mhLoadingTicker = null;
            updateLoadingOverlay();
        }
    }, 250);
}

function attachWebviewLoadingTracking(wv) {
    if (!wv || wv._mhTracked) return;
    wv._mhTracked = true;
    const start = () => {
        wv._mhLoading = true;
        wv._mhLoadStart = Date.now();
        updateLoadingOverlay();
        mhEnsureTicker();
    };
    const stop = () => {
        wv._mhLoading = false;
        updateLoadingOverlay();
    };
    // dom-ready ≈ страница готова (~80%): остаток догружается в фоне,
    // плашку больше не держим. Оганичение — только если она уже видна дольше порога.
    const earlyStop = () => {
        if (!wv._mhLoading) return;
        const elapsed = Date.now() - (wv._mhLoadStart || 0);
        if (elapsed >= MH_LOAD_HIDE_EARLY_MS) stop();
        // иначе обычная загрузка всё ещё в рамках did-stop-loading
    };
    wv.addEventListener('did-start-loading', start);
    wv.addEventListener('dom-ready', earlyStop);
    wv.addEventListener('did-stop-loading', stop);
    wv.addEventListener('did-fail-load', (e) => {
        if (e && e.errorCode === -3) return;          // ERR_ABORTED: сразу идёт новая загрузка
        if (e && e.isMainFrame === false) return;     // сбой подресурса — не повод скрывать
        stop();
    });
    wv.addEventListener('crashed', stop);
    // Только что добавленный webview с адресом начинает загружаться сразу
    if (wv.getAttribute('src')) start();
}

function initWebviewLoadingTracking() {
    const content = document.getElementById('content');
    if (!content) return;
    ensureLoadingOverlay();
    content.querySelectorAll('webview').forEach(attachWebviewLoadingTracking);

    // Новые webview (сервисы, кастомные сайты) подхватываем автоматически
    new MutationObserver((muts) => {
        for (const m of muts) {
            m.addedNodes.forEach(n => {
                if (n.nodeType !== 1) return;
                if (n.tagName === 'WEBVIEW') attachWebviewLoadingTracking(n);
                else if (n.querySelectorAll) n.querySelectorAll('webview').forEach(attachWebviewLoadingTracking);
            });
        }
        updateLoadingOverlay();
    }).observe(content, { childList: true, subtree: true });

    // Смена активного webview (класс .active) — переключаем индикатор
    new MutationObserver(() => updateLoadingOverlay())
        .observe(content, { attributes: true, attributeFilter: ['class'], subtree: true });

    window.addEventListener('resize', updateLoadingOverlay);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWebviewLoadingTracking);
} else {
    initWebviewLoadingTracking();
}

// ---------- Диалог «Продолжить / Отмена» ----------
function showContinueDialog(opts) {
    const o = Object.assign({
        title: _t('js.prodolzhit'), text: '', confirmText: _t('js.prodolzhit_2'), cancelText: _t('js.otmena')
    }, opts || {});
    return new Promise((resolve) => {
        ensureMhStyles();
        const old = document.getElementById('mhContinueDialog');
        if (old) old.remove();

        const overlay = document.createElement('div');
        overlay.id = 'mhContinueDialog';
        const box = document.createElement('div');
        box.className = 'mh-box';
        const h = document.createElement('h3'); h.textContent = o.title;
        const p = document.createElement('p'); p.textContent = o.text;
        const actions = document.createElement('div'); actions.className = 'mh-actions';
        const cancel = document.createElement('button'); cancel.textContent = o.cancelText;
        const ok = document.createElement('button'); ok.textContent = o.confirmText; ok.className = 'mh-primary';
        actions.appendChild(cancel); actions.appendChild(ok);
        box.appendChild(h); box.appendChild(p); box.appendChild(actions);
        overlay.appendChild(box);

        const close = (value) => {
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
            resolve(value);
        };
        const onKey = (e) => {
            if (e.key === 'Escape') { e.preventDefault(); close(false); }
            else if (e.key === 'Enter') { e.preventDefault(); close(true); }
        };
        cancel.addEventListener('click', () => close(false));
        ok.addEventListener('click', () => close(true));
        overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(false); });
        document.addEventListener('keydown', onKey, true);

        document.body.appendChild(overlay);
        ok.focus();
    });
}

// ---------- Двойной клик по сервису ----------
// mousedown приходит ДО click: запоминаем, играла ли музыка в этом сервисе
// до первого клика (первый клик уже переключает сервис и ставит остальные на паузу).
function captureServiceClickState(btn, id) {
    const now = Date.now();
    if (!btn._clickCapture || now - btn._clickCapture.t > 600) {
        const wv = document.getElementById(id);
        const playing = (typeof isMediaPlaying !== 'undefined') && isMediaPlaying;
        btn._clickCapture = { t: now, wasActivePlaying: !!(wv && wv.classList.contains('active') && playing) };
    } else {
        btn._clickCapture.t = now;
    }
}

async function handleServiceDoubleClick(id, name, btn) {
    const wv = document.getElementById(id);
    if (!wv) {
        showToast(_t('js.servis_0_ne_nayden', name), 'error');
        return;
    }

    // Переход на главную / перезагрузка прервёт текущее воспроизведение — спрашиваем
    if (btn && btn._clickCapture && btn._clickCapture.wasActivePlaying) {
        const ok = await showContinueDialog({
            title: _t('js.seychas_igraet_muzyka_0', name),
            text: _t('js.perehod_na_glavnuyu_stranicu_prervet'),
            confirmText: _t('js.prodolzhit_2'),
            cancelText: _t('js.otmena')
        });
        if (!ok) return;
    }

    const homeUrl = getServiceHomeUrl(id);
    if (homeUrl) {
        safeLoadURL(wv, homeUrl);
        showToast(_t('js.perehod_na_glavnuyu_0', name), 'info');
    } else {
        try { wv.reload(); } catch (e) { console.warn('[reload]', e && e.message ? e.message : e); }
        showToast(_t('js.0_perezagruzhen', name), 'info');
    }
}

// ---------- История треков: ссылка для Яндекс Музыки ----------
// У Яндекс Музыки нет надёжной прямой ссылки на трек, поэтому ведём на поиск:
// https://music.yandex.ru/search?text=автор+название
function buildYandexSearchUrl(artist, title) {
    const parts = [artist, title]
        .map(s => String(s || '').trim())
        .filter(s => s && !/^(неизвестен|unknown)$/i.test(s));
    if (!parts.length) return null;
    const q = encodeURIComponent(parts.join(' ')).replace(/%20/g, '+');
    return 'https://music.yandex.ru/search?text=' + q;
}

// ---------- Исключения: названия, которые не считаются треком ----------
// Яндекс Музыка при открытии отдаёт системе заголовок страницы как «трек».
const IGNORED_MEDIA_TITLES = [
    _t('js.poisk_muzyki_podkastov_i_audioknig')
];
function isIgnoredMediaTitle(title) {
    const t = String(title || '').toLowerCase();
    return IGNORED_MEDIA_TITLES.some(x => t.includes(x.toLowerCase()));
}


// ============================================================
// ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: КНОПКИ СЕРВИСОВ И WEBVIEW
// ============================================================

function addServiceButton(id, icon, name, url) {
    const container = document.getElementById('services-container');
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (id === activeServices[0] ? ' active' : '');
    btn.id = `btn-${id}`;
    btn.innerHTML = `<span>${icon}</span><div class="effect-layer ${id === activeServices[0] ? currentBtnEffect : 'none'}"></div>`;
    btn.title = name;
    
    btn.onclick = () => {
        if (typeof hideHomePage === 'function') hideHomePage();
        if (id.startsWith('custom_')) {
            const customSite = customSites[parseInt(id.split('_')[1])];
            if (customSite) {
                let wv = document.getElementById(id);
                if (!wv) {
                    wv = document.createElement('webview');
                    wv.id = id;
                    wv.src = customSite.url;
                    wv.partition = 'persist:custom';
                    document.getElementById('content').appendChild(wv);
                }
                sw(id, btn);
            }
        } else {
            sw(id, btn);
        }
    };
    
    // Запоминаем состояние до первого клика (нужно для диалога «Продолжить»)
    btn.addEventListener('mousedown', () => captureServiceClickState(btn, id));

    // Двойной клик — на домашнюю страницу сервиса (если играет музыка — спрашиваем)
    btn.ondblclick = () => handleServiceDoubleClick(id, name, btn);
    
    container.appendChild(btn);
}

function createCustomWebview(siteId, url) {
    const existingWv = document.getElementById(siteId);
    if (existingWv) return existingWv;
    
    const wv = document.createElement('webview');
    wv.id = siteId;
    wv.src = url;
    wv.partition = 'persist:custom';
    wv.className = '';
    wv.addEventListener('dom-ready', () => {
        wv.setZoomFactor(parseFloat(document.getElementById('zoom-select').value));
        console.log(`✅ Загружен кастомный сайт: ${siteId}`);
    });
    wv.addEventListener('did-fail-load', (e) => {
        console.error(`❌ Ошибка загрузки ${siteId}:`, e);
        addChatMessage(_t('js.ne_udalos_zagruzit_sayt_0', url), false, 'system');
    });
    document.getElementById('content').appendChild(wv);
    return wv;
}

document.getElementById('addCustomSiteBtn')?.addEventListener('click', () => {
    const nameInput = document.getElementById('newSiteName');
    const urlInput = document.getElementById('newSiteUrl');
    const name = nameInput.value.trim();
    let url = urlInput.value.trim();
    
    if (!name || !url) {
        alert(_t('js.vvedite_nazvanie_i_url_sayta'));
        return;
    }
    
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    
        if (!hasFeature('custom_sites')) {
        showToast(_t('js.kastomnye_sayty_dostupny_v_premium_v'), 'info');
        return;
    }

    if (customSites.length >= 5) {
        alert(_t('js.maksimum_5_kastomnyh_saytov'));
        return;
    }
    
    customSites.push({ name: name, url: url });
    localStorage.setItem('customSites', JSON.stringify(customSites));
    
     
    nameInput.value = '';
    urlInput.value = '';
    
     
    renderCustomSites();
    renderServicesList();
    renderServices();
    showToast(_t('js.dobavlen_sayt_0', name), 'success');
});

function loadCustomSiteWebview(customId, url) {
    let wv = document.getElementById(customId);
    if (wv) return wv;
    
    wv = document.createElement('webview');
    wv.id = customId;
    wv.src = url;
    wv.partition = 'persist:custom';
    wv.style.width = '100%';
    wv.style.height = '100%';
    wv.style.position = 'absolute';
    
    wv.addEventListener('dom-ready', () => {
        wv.setZoomFactor(parseFloat(document.getElementById('zoom-select').value));
        console.log(`✅ Загружен: ${customId}`);
    });
    
    wv.addEventListener('did-fail-load', (e) => {
        console.error(`❌ Ошибка ${customId}:`, e);
        addChatMessage(_t('js.ne_udalos_zagruzit_sayt_0', url), false, 'system');
    });
    
    document.getElementById('content').appendChild(wv);
    return wv;
}

function addServiceButton(id, icon, name) {
    const container = document.getElementById('services-container');
    if (!container) return;
    
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (id === activeServices[0] ? ' active' : '');
    btn.id = `btn-${id}`;
    btn.innerHTML = `<span>${icon}</span><div class="effect-layer ${id === activeServices[0] ? currentBtnEffect : 'none'}"></div>`;
    btn.title = name;
    
    btn.onclick = () => sw(id, btn);

    // Запоминаем состояние до первого клика (нужно для диалога «Продолжить»)
    btn.addEventListener('mousedown', () => captureServiceClickState(btn, id));

    // Двойной клик — на домашнюю страницу сервиса (если играет музыка — спрашиваем)
    btn.ondblclick = () => handleServiceDoubleClick(id, name, btn);
    
    container.appendChild(btn);
}

function getServiceHomeUrl(serviceId) {
    const homeUrls = {
        'yandex': 'https://music.yandex.ru/home',
        'youtube': 'https://music.youtube.com',
        'soundcloud': 'https://soundcloud.com/stream',
        'Apple Music': 'https://music.apple.com',
        'vk': 'https://vk.com/audio'
    };
    
    // Если кастомный сайт - возвращаем его URL
    if (serviceId.startsWith('custom_')) {
        const customIndex = parseInt(serviceId.split('_')[1]);
        const site = customSites[customIndex];
        if (site && site.url) {
            return site.url;
        }
    }
    
    return homeUrls[serviceId] || null;
}

// ============================================================
// ЗВУК И ПОКАЗ УВЕДОМЛЕНИЙ
// ============================================================

// Глобальные переменные
let notifySoundEnabled = true;
let notifySoundType = 'beep1';
let showNotifications = true;

function changeNotifySound(value) {
    notifySoundType = value;
    notifySoundEnabled = value !== 'off';
    localStorage.setItem('notifySound', value);
    
    // Тестовый звук при смене (если включено)
    if (notifySoundEnabled) {
        playNotifySound();
    }
}

function playNotifySound() {
    if (!notifySoundEnabled) return;
    
    try {
        const audioCtx = mhFxCtx();
        switch(notifySoundType) {
            case 'beep1':
                playTone(audioCtx, 880, 0.1);
                break;
            case 'beep2':
                playTone(audioCtx, 880, 0.08);
                setTimeout(() => playTone(audioCtx, 660, 0.08), 100);
                break;
            case 'click':
                playNoise(audioCtx, 0.03);
                break;
            case 'whoosh':
                playSweep(audioCtx, 400, 1200, 0.12);
                break;
            default:
                playTone(audioCtx, 880, 0.1);
        }
    } catch(e) {
        console.log('Звук уведомлений не поддерживается');
    }
}



// ============================================================
// ПРЕМИУМ: ТЕСТОВЫЕ ФУНКЦИИ И ГЕНЕРАЦИЯ КЛЮЧА
// ============================================================

async function testPremiumExpire() {
    const deviceId = await getDeviceId();
    const response = await fetch('https://premium-api.170610maksim.workers.dev/test-expire', {
        method: 'POST',
        headers: { 'X-Device-Id': deviceId }
    });
    const data = await response.json();
    if (data.success) {
         
        localStorage.removeItem('premium_status');
         
        await checkPremiumStatus();
        
         
        updatePremiumUI();
        
         
        if (!hasFeature('full_viz') && currentVizMode !== 'bars') {
            currentVizMode = 'bars';
            document.getElementById('viz-mode').value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
        
         
        if (!hasFeature('custom_sites') && customSites.length > 0) {
            customSites = [];
            localStorage.setItem('customSites', JSON.stringify(customSites));
            renderCustomSites();
            renderServices();
        }
        
        addChatMessage(_t('js.premium_otklyuchen_testovyy_rezhim'), false, 'system');
    }
}

 
async function testPremiumRestore() {
    const deviceId = await getDeviceId();
    const response = await fetch('https://premium-api.170610maksim.workers.dev/test-restore', {
        method: 'POST',
        headers: { 'X-Device-Id': deviceId }
    });
    const data = await response.json();
    if (data.success) {
         
        localStorage.removeItem('premium_status');
         
        await checkPremiumStatus();
        updatePremiumUI();
        addChatMessage(_t('js.premium_vosstanovlen'), false, 'system');
    }
}

 
async function testPremiumReset() {
    const deviceId = await getDeviceId();
    const response = await fetch('https://premium-api.170610maksim.workers.dev/test-reset', {
        method: 'POST',
        headers: { 'X-Device-Id': deviceId }
    });
    const data = await response.json();
    if (data.success) {
        localStorage.removeItem('premium_status');
        await checkPremiumStatus();
        updatePremiumUI();
        addChatMessage(_t('js.premium_sbroshen_probnyy_period_nach'), false, 'system');
    }
}

async function generatePremiumKey(type) {
    const response = await fetch('https://premium-api.170610maksim.workers.dev/generate-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            secret: _t('js.tvoy_sekretnyy_klyuch_iz_wrangler'),
            type: type
        })
    });
    const data = await response.json();
    return data.key;
}





    // ---------- КНОПКИ ОКНА (WIN/MAC), URL, РАСШИРЕНИЯ ----------
   function renderWindowButtons() {
    const style = localStorage.getItem('windowButtonsStyle') || 'win';
    const container = document.getElementById('window-controls-dynamic');
    if (!container) return;
    
    if (style === 'mac') {
        container.innerHTML = `
            <div class="mac-buttons">
                <div class="mac-dot red" data-action="close"></div>
                <div class="mac-dot yellow" data-action="min"></div>
                <div class="mac-dot green" data-action="max"></div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="win-buttons">
                <div class="win-btn" data-action="min"><i class="ic ic-minus"></i></div>
                <div class="win-btn" data-action="max"><i class="ic ic-square"></i></div>
                <div class="win-btn close" data-action="close"><i class="ic ic-close"></i></div>
            </div>
        `;
    }
    
    // ПРОСТОЙ ОБРАБОТЧИК – через onclick
    const redBtn = container.querySelector('.mac-dot.red, .win-btn.close');
    const yellowBtn = container.querySelector('.mac-dot.yellow, .win-btn[data-action="min"]');
    const greenBtn = container.querySelector('.mac-dot.green, .win-btn[data-action="max"]');
    
    if (redBtn) redBtn.onclick = () => window.electronAPI.windowCtrl('close');
    if (yellowBtn) yellowBtn.onclick = () => window.electronAPI.windowCtrl('min');
    if (greenBtn) greenBtn.onclick = () => window.electronAPI.windowCtrl('max');
}

// ============================================================
// КНОПКИ ОКНА: ПОЗИЦИЯ И СТИЛЬ
// ============================================================

function applyButtonsPosition() {
    const position = localStorage.getItem('windowButtonsPosition') || 'right';
    const controls = document.getElementById('window-controls-dynamic');
    const dragRegion = document.getElementById('drag-region');
    if (!controls || !dragRegion) return;
    
    if (position === 'left') {
        controls.style.order = '-1';
        dragRegion.style.justifyContent = 'flex-start';
    } else {
        controls.style.order = '2';
        dragRegion.style.justifyContent = 'space-between';
    }
}

window.changeWindowButtonsStyle = function(style) {
    localStorage.setItem('windowButtonsStyle', style);
    renderWindowButtons();
    applyButtonsPosition();
};

window.changeWindowButtonsPosition = function(position) {
    localStorage.setItem('windowButtonsPosition', position);
    applyButtonsPosition();
};

// Инициализация кнопок при загрузке
setTimeout(() => {
    renderWindowButtons();
    applyButtonsPosition();
}, 500);

// ============================================================
// URL-БАР: ОТСЛЕЖИВАНИЕ
// ============================================================

    // динамический URL
let currentUrl = '';
let urlTrackingInterval = null;

function updateUrlBar() {
    // Если открыта домашняя страница - показываем специальный URL
    if (globalIsOnHomePage) {
        const urlText = document.getElementById('urlText');
        const urlFavicon = document.getElementById('urlFavicon');
        if (urlText) {
            urlText.innerHTML = '<span class="url-domain"><i class="ic ic-home"></i>Home</span><span class="url-path"></span>';
        }
        if (urlFavicon) urlFavicon.style.display = 'none';
        window.currentUrl = 'musichub://home';
        return;
    }
    
    // Иначе - нормальный URL из активного webview
    const wv = document.querySelector('webview.active');
    if (!wv) return;
    
    wv.executeJavaScript('window.location.href')
        .then(url => {
            if (!url) return;
            window.currentUrl = url;  // Сохраняем реальный URL
            let domain = '', path = '';
            try {
                const u = new URL(url);
                domain = u.hostname;
                path = u.pathname + u.search + u.hash;
            } catch(e) {
                domain = url;
            }
            const urlText = document.getElementById('urlText');
            if (urlText) urlText.innerHTML = `<span class="url-domain">${domain}</span><span class="url-path">${path}</span>`;
            
            // Обновляем favicon
            wv.executeJavaScript(`(function(){const l=document.querySelector("link[rel*='icon']");return l?l.href:null;})()`)
                .then(fav => {
                    const img = document.getElementById('urlFavicon');
                    if (img && fav) {
                        img.src = fav;
                        img.style.display = 'inline';
                    }
                })
                .catch(() => {});
        })
        .catch(() => {});
}

function initUrlTracking() {
    if (urlTrackingInterval) {
        clearInterval(urlTrackingInterval);
        urlTrackingInterval = null;
    }
    
    const wv = document.querySelector('webview.active');
    if (!wv) return;
    
    updateUrlBar();
    
    // Если слушатели уже добавлены — не добавляем снова
    if (!wv._urlTrackingInitialized) {
        const events = ['did-navigate', 'did-navigate-in-page', 'dom-ready', 'did-frame-finish-load'];
        events.forEach(ev => {
            wv.addEventListener(ev, updateUrlBar);
        });
        wv._urlTrackingInitialized = true;
        console.log('✅ URL tracking listeners added (once)');
    }
    
    urlTrackingInterval = setInterval(() => {
        const activeWv = document.querySelector('webview.active');
        if (activeWv && activeWv === wv) {
            updateUrlBar();
        }
    }, 2000);
}

// При переключении вкладок
const originalSw = window.sw;
if (originalSw) {
    window.sw = function(id, btn) {
        originalSw(id, btn);
        setTimeout(initUrlTracking, 500);
    };
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initUrlTracking, 1000);
});




window.changeWindowButtonsStyle = function(style) {
    localStorage.setItem('windowButtonsStyle', style);
    if (typeof renderWindowButtons === 'function') renderWindowButtons();
    if (typeof applyButtonsPosition === 'function') applyButtonsPosition();
};
window.changeWindowButtonsPosition = function(pos) {
    localStorage.setItem('windowButtonsPosition', pos);
    if (typeof applyButtonsPosition === 'function') applyButtonsPosition();
};

// ============================================================
// ОБЛОЖКА ТЕКУЩЕГО ТРЕКА И ЦВЕТОВЫЕ УТИЛИТЫ
// ============================================================

async function updateNowPlayingArtwork(url) {
    let container = document.getElementById('nowPlayingArtwork');
    if (!container) {
        container = document.createElement('div');
        container.id = 'nowPlayingArtwork';
        container.style.cssText = `
            position: fixed;
            bottom: 0px;
            right: 0px;
            width: 0px;
            height: 0px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            cursor: pointer;
            z-index: 1000;
            transition: transform 0.2s;
        `;
        container.onclick = () => {
            const img = container.querySelector('img');
            if (img && img.src) {
                const win = window.open();
                win.document.write(`<img src="${img.src}" style="max-width: 100%; background: #000;">`);
            }
        };
        document.body.appendChild(container);
    }
    
    container.innerHTML = `<img src="${url}" style="width: 100%; height: 100%; object-fit: cover;">`;
    container.style.display = 'block';
    container.style.transform = 'scale(0.9)';
    setTimeout(() => { container.style.transform = 'scale(1)'; }, 50);
    
    clearTimeout(window.artworkTimeout);
    window.artworkTimeout = setTimeout(() => {
        if (container) container.style.display = 'none';
    }, 5000);
}

let lastWindowsTrackKey = '';

function animateColorChange(fromColor, toColor, duration = 500) {
    return new Promise((resolve) => {
        // Парсим цвета
        const from = hexToRgb(fromColor);
        const to = hexToRgb(toColor);
        
        if (!from || !to) {
            document.documentElement.style.setProperty('--accent-color', toColor);
            resolve();
            return;
        }
        
        const startTime = performance.now();
        
        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(1, elapsed / duration);
            
            // Интерполяция
            const r = Math.floor(from.r + (to.r - from.r) * progress);
            const g = Math.floor(from.g + (to.g - from.g) * progress);
            const b = Math.floor(from.b + (to.b - from.b) * progress);
            const currentColor = `rgb(${r}, ${g}, ${b})`;
            
            document.documentElement.style.setProperty('--accent-color', currentColor);
            
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                document.documentElement.style.setProperty('--accent-color', toColor);
                resolve();
            }
        }
        
        requestAnimationFrame(step);
    });
}

// Конвертер HEX в RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// ===== OBS Оверлей =====
(function initOverlayCard() {
    const baseInput = document.getElementById('overlayUrlInput');
    const scaleSel  = document.getElementById('overlayScale');
    const posSel    = document.getElementById('overlayPos');
    const showInput = document.getElementById('overlayShow');
    const copyBtn   = document.getElementById('overlayCopyBtn');
    const openBtn   = document.getElementById('overlayOpenBtn');

    if (!baseInput) return; // секция не в DOM

    const BASE = 'http://127.0.0.1:3456/overlay';

    function buildUrl() {
        const params = new URLSearchParams();
        if (scaleSel.value) params.set('scale', scaleSel.value);
        if (posSel.value)   params.set('pos', posSel.value);
        if (showInput.value !== '' && Number(showInput.value) > 0) {
            params.set('show', showInput.value);
        }
        const qs = params.toString();
        return qs ? `${BASE}?${qs}` : BASE;
    }

    function refresh() {
        baseInput.value = buildUrl();
    }

    [scaleSel, posSel, showInput].forEach(el => {
        if (el) el.addEventListener('change', refresh);
    });
    if (showInput) showInput.addEventListener('input', refresh);

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            refresh();
            try {
                await navigator.clipboard.writeText(baseInput.value);
                const old = copyBtn.innerHTML;
                copyBtn.innerHTML = ic('check') + '<span>' + _t('js.skopirovano') + '</span>';
                setTimeout(() => { copyBtn.innerHTML = old; }, 1500);
            } catch (e) {
                // fallback
                baseInput.select();
                document.execCommand && document.execCommand('copy');
            }
        });
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            refresh();
            if (window.electronAPI && window.electronAPI.openExternal) {
                window.electronAPI.openExternal(baseInput.value);
            } else {
                window.open(baseInput.value, '_blank');
            }
        });
    }

    refresh();
})();

document.getElementById('openArtworkLinkBtn')?.addEventListener('click', () => {
    // Открываем страницу с обложкой (не картинку напрямую)
    const url = 'http://127.0.0.1:3456/';
    window.electronAPI.openExternal(url);
    showToast(_t('js.otkryto_v_brauzere'), 'info');
});

// Обновляем отображение ссылки
document.getElementById('artworkUrlDisplay').textContent = 'http://127.0.0.1:3456/';

// ============================================================
// ОБЛОЖКА В MAIN И АВТО-ЦВЕТ
// ============================================================

async function updateCurrentArtworkInMain() {
    const mediaInfo = await window.electronAPI.getMediaFromFiles();
    if (mediaInfo && mediaInfo.artwork_base64) {
        // Отправляем свежую обложку в main
        window.electronAPI.updateArtworkForTray(`data:image/jpeg;base64,${mediaInfo.artwork_base64}`);
    }
}

// ============================================================
// КЭШ ЦВЕТОВ ОБЛОЖЕК
// Ключ: артист|трек|сервис. Пишем ТОЛЬКО успешные извлечения:
// если обложка не загрузилась (сеть/CORS/битая картинка) — запись
// не создаём и не затираем существующую. Применение — только если
// включён «Авто-цвет из обложки» и/или «Цветной фон под обложку»
// (хотя бы один из них), как и задумано.
// ============================================================
const ARTWORK_COLOR_CACHE_KEY = 'artworkColorCache';
let _artworkColorCache = null;

function loadArtworkColorCache() {
    if (_artworkColorCache) return _artworkColorCache;
    try { _artworkColorCache = JSON.parse(localStorage.getItem(ARTWORK_COLOR_CACHE_KEY) || '{}') || {}; }
    catch (e) { _artworkColorCache = {}; }
    return _artworkColorCache;
}
function saveArtworkColorCache(cache) {
    try { localStorage.setItem(ARTWORK_COLOR_CACHE_KEY, JSON.stringify(cache)); } catch (e) {}
}
function currentCoverCacheKey() {
    const t = (currentMedia && currentMedia.title || '').trim().toLowerCase();
    const a = (currentMedia && currentMedia.artist || '').trim().toLowerCase();
    const svc = (document.querySelector('webview.active')?.id || '').toLowerCase();
    if (!t && !a) return '';
    return `${a}|${t}|${svc}`;
}
function getCachedArtworkColors() {
    const k = currentCoverCacheKey();
    return k ? (loadArtworkColorCache()[k] || null) : null;
}
function putCachedArtworkColors(accent, bg) {
    const k = currentCoverCacheKey();
    if (!k) return;
    const cache = loadArtworkColorCache();
    cache[k] = { accent: accent || null, bg: bg || null, ts: Date.now() };
    // Не даём кэшу разрастаться бесконечно: храним последние 500 треков
    const keys = Object.keys(cache);
    if (keys.length > 500) {
        keys.sort((x, y) => (cache[y].ts || 0) - (cache[x].ts || 0));
        keys.slice(500).forEach(x => delete cache[x]);
    }
    saveArtworkColorCache(cache);
}

// Функция получения доминирующего цвета из изображения
// Возвращает null при ошибке загрузки/чтения картинки (не подменяем
// результатом «сохранённый цвет», иначе кэш запишет мусор).
async function getDominantColorFromImage(imageUrl) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';

        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 32, 32);
            
            const imageData = ctx.getImageData(0, 0, 32, 32);
            const data = imageData.data;
            
            // Сначала проверяем, черно-белая ли обложка
            let isBlackWhite = true;
            let colorSamples = [];
            
            for (let i = 0; i < data.length; i += 40) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const diff = Math.abs(r - g) + Math.abs(g - b) + Math.abs(r - b);
                if (diff > 30) {
                    isBlackWhite = false;
                    break;
                }
                colorSamples.push((r + g + b) / 3);
            }
            
            // Если черно-белая обложка
            if (isBlackWhite) {
                // Находим среднюю яркость (не слишком темную)
                let avgBrightness = colorSamples.reduce((a, b) => a + b, 0) / colorSamples.length;
                // Берем яркость не ниже 100
                const targetBrightness = Math.max(avgBrightness, 120);
                // Возвращаем серый цвет
                const grayValue = Math.floor(targetBrightness);
                const hex = '#' + ((1 << 24) + (grayValue << 16) + (grayValue << 8) + grayValue).toString(16).slice(1);
                resolve(hex);
                return;
            }
            
            // Для цветных обложек - старая логика
            let bestColor = null;
            let bestScore = -1;
            
            for (let i = 0; i < data.length; i += 20) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                
                const brightness = (r + g + b) / 3;
                if (brightness < 30) continue;
                
                const avg = (r + g + b) / 3;
                const saturation = Math.abs(r - avg) + Math.abs(g - avg) + Math.abs(b - avg);
                
                let frequency = 1;
                for (let j = 0; j < data.length; j += 20) {
                    if (Math.abs(data[j] - r) < 30 && 
                        Math.abs(data[j+1] - g) < 30 && 
                        Math.abs(data[j+2] - b) < 30) {
                        frequency++;
                    }
                }
                
                let score = saturation * Math.sqrt(frequency) * (brightness / 100);
                
                if (r > g + 30 && r > b + 30) score *= 1.5;
                if (g > r + 30 && g > b + 30) score *= 1.5;
                if (b > r + 30 && b > g + 30) score *= 1.5;
                
                if (score > bestScore) {
                    bestScore = score;
                    bestColor = `rgb(${r}, ${g}, ${b})`;
                }
            }
            
            if (bestColor) {
                const rgb = bestColor.match(/\d+/g);
                const hex = '#' + ((1 << 24) + (parseInt(rgb[0]) << 16) + (parseInt(rgb[1]) << 8) + parseInt(rgb[2])).toString(16).slice(1);
                resolve(hex);
            } else {
                resolve(null); // картинка загрузилась, но цвет не определился
            }
        };

        img.onerror = () => resolve(null); // сеть/CORS/битая картинка — не успех
        img.src = imageUrl;
    });
}

// Авто-цвет из обложки
let autoColorEnabled = false;
let originalAccentColor = '#1DB954';

function loadAutoColorSetting() {
    autoColorEnabled = localStorage.getItem('autoColorFromArtwork') === 'true';
    const checkbox = document.getElementById('autoColorFromArtwork');
    if (checkbox) checkbox.checked = autoColorEnabled;
}

async function applyColorFromArtwork(artworkUrl) {
    if (!autoColorEnabled || !artworkUrl || artworkUrl === 'null') return;
    
    try {
        const color = await getDominantColorFromImage(artworkUrl);
        if (color && color !== '#000000') {
            changeAccentColor(color, true); // true = анимировать
        }
    } catch (err) {
        console.log('Ошибка получения цвета из обложки:', err);
    }
}

// Сохраняем оригинальный цвет при выключении
function resetToOriginalColor() {
    if (!autoColorEnabled) {
        // Возвращаем СОХРАНЕННЫЙ цвет пользователя
        const savedColor = localStorage.getItem('hubC') || '#1DB954';
        changeAccentColor(savedColor);
    }
}




document.getElementById('autoColorFromArtwork')?.addEventListener('change', async (e) => {
    autoColorEnabled = e.target.checked;
    localStorage.setItem('autoColorFromArtwork', autoColorEnabled);
    
    if (!autoColorEnabled) {
        // Возвращаем цвет пользователя
        const savedColor = localStorage.getItem('hubC') || '#1DB954';
        changeAccentColor(savedColor);
    } else {
        // Если включили - сразу применить цвет из текущей обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            const color = await getDominantColorFromImage(artwork);
            if (color) changeAccentColor(color);
        }
    }
});

function changeAccentColor(color) {
    document.documentElement.style.setProperty('--accent-color', color);
    localStorage.setItem('hubC', color);
    
    // Если авто-цвет выключен - сохраняем как пользовательский
    if (!autoColorEnabled) {
        localStorage.setItem('userAccentColor', color);
    }
    
}


// ========== ПРОСТОЙ ГРАДИЕНТ ==========
let simpleGradientEnabled = false;

function initSimpleGradient() {
    simpleGradientEnabled = localStorage.getItem('simpleGradientEnabled') === 'true';
    const checkbox = document.getElementById('simpleGradientCheckbox');
    if (checkbox) checkbox.checked = simpleGradientEnabled;
    
    // НЕ ПРИМЕНЯЕМ ГРАДИЕНТ ПРИ ЗАГРУЗКЕ, ТОЛЬКО ЕСЛИ ВКЛЮЧЕН
    if (simpleGradientEnabled) {
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            updateSimpleGradient(artwork);
        }
    } else {
        removeSimpleGradient();
    }
}

function applySimpleGradient(color) {
    if (!window.originalBodyBg) {
        window.originalBodyBg = document.body.style.background;
    }
    
    const darkColor = '#0a0a0a';
    animateGradient([color, darkColor], 800);
}

function removeSimpleGradient() {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    // Возвращаем стандартный темный фон (не #000000, а #0a0a0a)
    const theme = document.body.classList.contains('dark-theme') ? '#0a0a0a' : '#f5f5f5';
    document.body.style.background = theme;
}

async function getColorFromArtworkSimple(artworkUrl) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 30;
            canvas.height = 30;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 30, 30);

            const pixel = ctx.getImageData(15, 15, 1, 1).data;
            const r = Math.floor(pixel[0] * 0.5);
            const g = Math.floor(pixel[1] * 0.5);
            const b = Math.floor(pixel[2] * 0.5);

            resolve(`rgb(${r}, ${g}, ${b})`);
        };
        img.onerror = () => resolve(null); // ошибка загрузки — не успех, в кэш не пишем
        img.src = artworkUrl;
    });
}

async function updateSimpleGradient(artworkUrl) {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    if (!simpleGradientEnabled || !artworkUrl || artworkUrl === 'null') return;
    
    const color = await getColorFromArtworkSimple(artworkUrl);
    
    // Добавляем fade эффект
    const bg = document.body;
    bg.style.transition = 'background 0.8s ease-in-out';
    bg.style.background = `radial-gradient(circle at 30% 40%, ${color}, #0a0a0a)`;
    
    // Сбрасываем transition
    setTimeout(() => {
        bg.style.transition = '';
    }, 800);
}



// Обработчик
document.getElementById('simpleGradientCheckbox')?.addEventListener('change', (e) => {
    simpleGradientEnabled = e.target.checked;
    localStorage.setItem('simpleGradientEnabled', simpleGradientEnabled);
    
    if (simpleGradientEnabled) {
        // Берем цвет из текущей обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            updateSimpleGradient(artwork);
        } else {
            applySimpleGradient('#1DB954');
        }
    } else {
        removeSimpleGradient();
    }
});


// --accent-rgb нужен CSS, чтобы полупрозрачные подсветки (rgba) тоже брали акцентный цвет
(function syncAccentRgb() {
    const root = document.documentElement;
    let last = '';
    let ctx = null;
    function toRgb(c) {
        const m = /^#?([0-9a-f]{6})$/i.exec(c);
        if (m) { const n = parseInt(m[1], 16); return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`; }
        try {
            ctx = ctx || document.createElement('canvas').getContext('2d');
            ctx.fillStyle = '#000'; ctx.fillStyle = c;
            const v = ctx.fillStyle;
            const h = /^#([0-9a-f]{6})$/i.exec(v);
            if (h) { const n = parseInt(h[1], 16); return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`; }
            const r = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v);
            if (r) return `${r[1]}, ${r[2]}, ${r[3]}`;
        } catch (e) {}
        return null;
    }
    function update() {
        const c = root.style.getPropertyValue('--accent-color').trim() || getComputedStyle(root).getPropertyValue('--accent-color').trim();
        if (!c || c === last) return;
        last = c;
        const rgb = toRgb(c);
        if (rgb) root.style.setProperty('--accent-rgb', rgb);
    }
    update();
    new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['style'] });
    document.addEventListener('DOMContentLoaded', update);
})();

// ============================================================
// СВОЙ ЦВЕТ ФОНА (этап 4): два цвета, можно плавно переливать
// ============================================================
let _bgCustomOn = false;
let _bgRaf = null;
let _bgLastDraw = 0;

function bgCustomActive() { return _bgCustomOn; }

function _bgHex(c) {
    const m = /^#?([0-9a-f]{6})$/i.exec(c || '');
    if (!m) return [0, 0, 0];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function _bgMix(a, b, t) {
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)}, ${Math.round(a[1] + (b[1] - a[1]) * t)}, ${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}
function _bgSettings() {
    const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
    return {
        on: get('bgCustomEnabled', 'false') === 'true',
        a: get('bgColorA', '#1a1033'),
        b: get('bgColorB', '#0b2a3a'),
        anim: get('bgAnimated', 'true') === 'true',
        period: Math.min(60, Math.max(6, parseInt(get('bgPeriod', '14'), 10) || 14))
    };
}
function _bgPaint(cfg, t) {
    const A = _bgHex(cfg.a), B = _bgHex(cfg.b);
    // t 0..1: центр плавно идёт от A к B, край — от B к A
    document.body.style.background = `radial-gradient(circle at 30% 40%, ${_bgMix(A, B, t)}, ${_bgMix(B, A, t)})`;
}
function _bgStop() {
    if (_bgRaf) { cancelAnimationFrame(_bgRaf); _bgRaf = null; }
}
function applyCustomBackground() {
    _bgStop();
    const cfg = _bgSettings();
    _bgCustomOn = cfg.on;
    const opts = document.getElementById('bgCustomOptions');
    if (opts) opts.style.display = cfg.on ? '' : 'none';
    const periodRow = document.getElementById('bgPeriodRow');
    if (periodRow) periodRow.style.display = cfg.anim ? '' : 'none';

    if (!cfg.on) {
        document.body.style.transition = '';
        // Вернуть то, что было до включения (фон под обложку или обычный)
        if (typeof simpleGradientEnabled !== 'undefined' && simpleGradientEnabled) {
            const art = document.getElementById('panelArtwork')?.src;
            if (art && art !== '') { updateSimpleGradient(art); return; }
        }
        removeSimpleGradient();
        return;
    }

    document.body.style.transition = 'none';
    if (!cfg.anim) { _bgPaint(cfg, 0); return; }

    const lite = document.documentElement.classList.contains('mh-light-graphics');
    const start = performance.now();
    const frameGap = lite ? 120 : 40; // ~25 к/с, в облегчённом режиме реже
    function step(now) {
        if (!_bgCustomOn) return;
        if (!document.hidden && now - _bgLastDraw >= frameGap) {
            _bgLastDraw = now;
            // плавная синусоида 0..1 с заданным периодом
            const phase = ((now - start) / 1000) / cfg.period * Math.PI * 2;
            _bgPaint(cfg, (1 - Math.cos(phase)) / 2);
        }
        _bgRaf = requestAnimationFrame(step);
    }
    _bgRaf = requestAnimationFrame(step);
}

function initCustomBackground() {
    const cfg = _bgSettings();
    const chk = document.getElementById('bgCustomCheckbox');
    const ca = document.getElementById('bgColorA');
    const cb = document.getElementById('bgColorB');
    const an = document.getElementById('bgAnimCheckbox');
    const pr = document.getElementById('bgPeriod');
    const pv = document.getElementById('bgPeriodVal');
    if (chk) chk.checked = cfg.on;
    if (ca) ca.value = cfg.a;
    if (cb) cb.value = cfg.b;
    if (an) an.checked = cfg.anim;
    if (pr) pr.value = cfg.period;
    if (pv) pv.textContent = cfg.period + ' ' + _t('js.bg_sec');

    const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    if (!initCustomBackground._bound) {
        initCustomBackground._bound = true;
        chk?.addEventListener('change', () => { save('bgCustomEnabled', chk.checked); applyCustomBackground(); });
        ca?.addEventListener('input', () => { save('bgColorA', ca.value); applyCustomBackground(); });
        cb?.addEventListener('input', () => { save('bgColorB', cb.value); applyCustomBackground(); });
        an?.addEventListener('change', () => { save('bgAnimated', an.checked); applyCustomBackground(); });
        pr?.addEventListener('input', () => {
            if (pv) pv.textContent = pr.value + ' ' + _t('js.bg_sec');
            save('bgPeriod', pr.value);
            applyCustomBackground();
        });
    }
    applyCustomBackground();
}


function updateUrlBarForHomePage() {
    const urlText = document.getElementById('urlText');
    const urlFavicon = document.getElementById('urlFavicon');
    
    if (urlText) {
        urlText.innerHTML = '<span class="url-domain"><i class="ic ic-home"></i>Home</span><span class="url-path"></span>';
    }
    if (urlFavicon) {
        urlFavicon.style.display = 'none';
    }
    
    // Устанавливаем специальный URL для копирования
    window.currentUrl = 'musichub://home';
}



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







// ========== ИНИЦИАЛИЗАЦИЯ ДОМАШНЕЙ СТРАНИЦЫ (В КОНЦЕ ФАЙЛА) ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен, инициализация домашней страницы');


    globalIsOnHomePage = false;
    globalUpdateStatsUI = updateStatsUI;
    globalSaveTrackToHistory = saveTrackToHistory;
    let lastActiveWebview = null;
    let bgWebview = null;
    let bgServiceActive = false;
    let mixActive = false;
    let currentPlayingService = null;
    let yandexWebview = null;
    let youtubeWebview = null;
    let lastTrackTitle = '';
    let trackChangeTimeout = null;
    let lastActiveBeforeTemp = null;
    let tempWebviewOpened = false;
    
    // ========== ФУНКЦИИ ДОМАШНЕЙ СТРАНИЦЫ ==========
    
function createHomePage() {
    if (document.getElementById('homePage')) return;

    const content = document.getElementById('content');
    if (!content) {
        console.error('❌ Контейнер content не найден');
        return;
    }

    const homePage = document.createElement('div');
    homePage.id = 'homePage';
    homePage.style.display = 'none';
    homePage.innerHTML = `
        <div class="home-container">

            <!-- Приветствие -->
            <div>
                <div class="home-greeting" id="homeGreeting">${_t('js.dobroe_utro')}</div>
                <div class="home-subtitle">${_t('js.tvoy_muzykalnyy_hab_v_odnom_okne')}</div>
            </div>

            <!-- СЕЙЧАС ИГРАЕТ -->
            <div class="glass-card">
                <div class="glass-card-title">
                    <span><i class="ic ic-headphones"></i></span> ${_t('js.seychas_igraet')}
                </div>
                <div class="now-playing-hero">
                    <img id="homeArtwork" class="home-artwork" src="" alt="">
                    <div class="home-track-info">
                        <div id="homeTrackTitle" class="home-track-title">—</div>
                        <div id="homeTrackArtist" class="home-track-artist">—</div>
                        <div id="homeService" class="home-track-badge">${_t('js.gotov_k_vosproizvedeniyu')}</div>

                        <!-- Контролы -->
                        <!-- Прогресс и перемотка -->
                        <div class="home-progress">
                            <span id="homeTimeCur" class="home-time">0:00</span>
                            <input type="range" id="homeSeekSlider" class="home-seek-slider"
                                   min="0" max="1000" step="1" value="0" disabled title="${_t('js.peremotka')}">
                            <span id="homeTimeTotal" class="home-time">--:--</span>
                        </div>

                        <!-- Контролы -->
                        <div class="home-controls">
                            <button class="ctrl-btn" id="mediaPrevBtn" title="${_t('js.predyduschiy_ctrl_shift')}"><i class="ic ic-prev"></i></button>
                            <button class="ctrl-btn seek-btn" id="mediaBackBtn" title="${_t('js.nazad_na_10_sekund')}" disabled>−10</button>
                            <button class="ctrl-btn primary" id="mediaPlayBtn" title="Play/Pause (Ctrl+Shift+Space)">
                                <span id="playIcon"><i class="ic ic-play"></i></span>
                            </button>
                            <button class="ctrl-btn seek-btn" id="mediaFwdBtn" title="${_t('js.vpered_na_10_sekund')}" disabled>+10</button>
                            <button class="ctrl-btn" id="mediaStopBtn" title="${_t('js.stop')}"><i class="ic ic-stop"></i></button>
                            <button class="ctrl-btn" id="mediaNextBtn" title="${_t('js.sleduyuschiy_ctrl_shift')}"><i class="ic ic-next"></i></button>
                        </div>

                        <!-- Громкость -->
                        <div class="home-volume-wrap">
                            <span class="vol-icon" id="homeVolumeIcon"><i class="ic ic-volume"></i></span>
                            <input type="range" id="homeVolumeSlider" class="home-volume-slider"
                                   min="1" max="100" value="100">
                            <span id="homeVolumeDisplay" class="home-volume-value">100%</span>
                        </div>
                    </div>
                </div>
            </div>


            <!-- ИСТОРИЯ ПРОСЛУШИВАНИЯ -->
            <div class="glass-card">
                <div class="glass-card-title" style="justify-content: space-between;">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        <span><i class="ic ic-clock"></i></span> ${_t('js.istoriya_proslushivaniya')}
                    </span>
                    <button id="clearHistoryBtn" class="clear-stats-btn">${_t('js.ochistit')}</button>
                </div>
                <div id="historyContainer" class="history-list">
                    <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0; text-align: center;">
                        ${_t('js.poka_pusto_vklyuchi_muzyku')}
                    </div>
                </div>
            </div>

            <!-- СТАТИСТИКА -->
            <div class="glass-card">
                <div class="glass-card-title" style="justify-content: space-between;">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        <span><i class="ic ic-chart"></i></span> ${_t('js.tvoya_statistika')}
                    </span>
                    <button id="clearStatsBtn" class="clear-stats-btn">${_t('js.ochistit')}</button>
                </div>

                <div class="home-stats-row">
                    <!-- Топ исполнители -->
                    <div>
                        <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${_t('js.top_ispolniteli')}
                        </div>
                        <div id="topArtistsContainer">
                            <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0;">
                                ${_t('js.slushay_muzyku_ot_30_sekund')}
                            </div>
                        </div>
                    </div>

                    <!-- AI комментарий -->
                    <div>
                        <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${_t('js.ai_o_tebe')}
                        </div>
                        <div id="aiCommentary" class="ai-commentary-box"></div>
                    </div>
                </div>

                <!-- Неделя -->
                <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06);">
                    <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;">
                        ${_t('js.aktivnost_za_nedelyu')}
                    </div>
                    <div id="statsContainer" class="week-bars"></div>
                    <div id="totalStatsContainer" class="home-total"></div>
                </div>
            </div>

        </div>
    `;

    content.appendChild(homePage);
    console.log('✅ homePage создана (v2, glassmorphism)');

    // Инициализируем управление после создания DOM
setTimeout(() => {
    initMediaControls();
    updateGreeting();
    
    // Кнопка очистки истории
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
        clearHistoryBtn.onclick = () => {
            if (confirm(_t('js.ochistit_istoriyu_proslushivaniya'))) {
                trackHistory = [];
                localStorage.setItem('trackHistory', JSON.stringify([]));
                renderTrackHistory();
                showToast(_t('js.istoriya_ochischena'), 'info');
            }
        };
    }
    
    renderTrackHistory(); // первичный рендер
}, 100);
}
    
function updateGreeting() {
    const el = document.getElementById('homeGreeting');
    if (!el) return;
    const hour = new Date().getHours();
    let greeting, emoji;
    if (hour < 6)       { greeting = _t('js.dobroy_nochi'); emoji = '🌙'; }
    else if (hour < 12) { greeting = _t('js.dobroe_utro_2'); emoji = '🌅'; }
    else if (hour < 18) { greeting = _t('js.dobryy_den'); emoji = '☀️'; }
    else                { greeting = _t('js.dobryy_vecher'); emoji = '🌆'; }
    el.textContent = `${greeting} ${emoji}`;
}

function showHomePage() {
    console.log('🏠 showHomePage вызвана');

    if (!document.getElementById('homePage')) {
        createHomePage();
    }

    if (tempWebviewOpened) closeTempWebview();

    const homePage = document.getElementById('homePage');
    const webviews = document.querySelectorAll('webview');

    if (!homePage) return;

    homePage.style.display = 'block';
    globalIsOnHomePage = true;

    // Неактивные — на паузу, активный — не трогаем (пусть играет)
    const activeWv = document.querySelector('webview.active');
    webviews.forEach(wv => {
        wv.style.opacity = '1';
        wv.style.pointerEvents = 'none';

        if (wv !== activeWv) {
            freezeWebview(wv);   // ← вот этого не хватало
        }
    });

    // ← блок с .nav-btn НЕ трогаем (ты его уже убрал)

    updateHomeContent();
    updateUrlBarForHomePage();
    if (typeof updateStatsUI === 'function') updateStatsUI();

    if (window.homeUpdateInterval) clearInterval(window.homeUpdateInterval);
    window.homeUpdateInterval = setInterval(updateHomeContent, 5000);
}

globalShowHomePage = showHomePage;
    
function hideHomePage() {
    console.log('🏠 hideHomePage вызвана');

    const homePage = document.getElementById('homePage');
    const webviews = document.querySelectorAll('webview');

    if (!homePage) return;

    homePage.style.display = 'none';

    // Размораживаем ТОЛЬКО активный webview
    const activeWv = document.querySelector('webview.active');
    webviews.forEach(wv => {
        if (wv === activeWv) {
            unfreezeWebview(wv);
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
        } else {
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
            // неактивные НЕ размораживаем — они и так должны быть на паузе
        }
    });

    // Восстанавливаем активную кнопку
    if (activeWv) {
        const activeBtn = document.getElementById(`btn-${activeWv.id}`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            const effectLayer = activeBtn.querySelector('.effect-layer');
            if (effectLayer) effectLayer.className = `effect-layer ${currentBtnEffect}`;
        }
    }

    globalIsOnHomePage = false;
    setTimeout(updateUrlBar, 200);

    if (window.homeUpdateInterval) {
        clearInterval(window.homeUpdateInterval);
        window.homeUpdateInterval = null;
    }
}

// Делаем функцию глобальной
globalHideHomePage = hideHomePage;
    

    


async function updateHomeContent() {
    try {
        const mediaInfo = await window.electronAPI.getMediaFromFiles();

        if (mediaInfo && mediaInfo.title) {
            const titleEl = document.getElementById('homeTrackTitle');
            const artistEl = document.getElementById('homeTrackArtist');
            const artworkEl = document.getElementById('homeArtwork');
            const serviceEl = document.getElementById('homeService');

            if (titleEl) titleEl.textContent = mediaInfo.title;
            if (artistEl) artistEl.textContent = mediaInfo.artist || _t('js.neizvesten');

            if (artworkEl && mediaInfo.artwork_base64) {
                artworkEl.src = `data:image/jpeg;base64,${mediaInfo.artwork_base64}`;
                artworkEl.style.display = 'block';
            }

            if (serviceEl) {
                const activeWv = document.querySelector('webview.active');
                const serviceName = activeWv?.id || '';
                const service = services.find(s => s.id === serviceName);
                if (service) {
                    serviceEl.textContent = _t('js.igraet_v_0', service.name);
                } else {
                    serviceEl.textContent = _t('js.gotov_k_vosproizvedeniyu');
                }
            }
        }
    } catch (e) {
        console.log('Ошибка получения трека:', e);
    }
    renderTrackHistory();
}
    
    // Функции фонового плеера
async function startBackgroundPlayer(service, url, clickSelector) {
    const bgStatus = document.getElementById('bgStatus');
    if (!bgStatus) return;
    
    if (bgWebview && !bgWebview.isDestroyed) {
        bgWebview.remove();
        bgWebview = null;
    }
    
    bgStatus.innerHTML = _t('js.zapusk_fonovogo_pleera');
    bgStatus.style.color = 'orange';
    
    let loadAttempts = 0;
    let isPlayingStarted = false;
    
    bgWebview = document.createElement('webview');
    bgWebview.id = 'bgWebview';
    bgWebview.style.cssText = 'position: absolute; top: -9999px; left: -9999px; width: 1px; height: 1px; visibility: hidden;';
    bgWebview.partition = 'persist:music';
    
    document.getElementById('content').appendChild(bgWebview);
    
bgWebview.addEventListener('dom-ready', () => {
    try {
        bgWebview.setAudioMuted(false);
        
        // Специально для YouTube - пытаемся запустить видео
        if (service === 'YouTube Музыка') {
            bgWebview.executeJavaScript(`
                // Ждём загрузки плеера
                setTimeout(() => {
                    const video = document.querySelector('video');
                    if (video) {
                        video.volume = 1;
                        video.play().catch(e => console.log('Автоплей заблокирован'));
                    }
                    const playBtn = document.querySelector('ytmusic-player-bar #play-pause-button');
                    if (playBtn && playBtn.getAttribute('play-button-state') === 'paused') {
                        playBtn.click();
                    }
                }, 3000);
            `);
        }
        
    } catch(e) {}
});
    
    // Функция для поиска кнопки Play на Яндекс Музыке
    const findYandexPlayButton = async () => {
        const jsCode = `
            (function() {
                // Все возможные варианты кнопки Play на Яндекс Музыке
                const possibleButtons = [
                    '.player-controls__btn_play',
                    '[data-testid="play-button"]',
                    'button[aria-label="Воспроизвести"]',
                    '.play-button',
                    'div.player-controls__btn_play',
                    'button[class*="play"]',
                    '.track__play-button',
                    '[class*="play_btn"]'
                ];
                
                for (const selector of possibleButtons) {
                    const btn = document.querySelector(selector);
                    if (btn && btn.offsetParent !== null) {
                        return selector;
                    }
                }
                
                // Поиск по тексту или aria-label
                const allButtons = document.querySelectorAll('button');
                for (const btn of allButtons) {
                    const label = (btn.getAttribute('aria-label') || '').toLowerCase();
                    const title = (btn.getAttribute('title') || '').toLowerCase();
                    if (label.includes('play') || label.includes('воспроиз') || title.includes('play')) {
                        return 'button[aria-label*="play"], button[title*="play"]';
                    }
                }
                
                return null;
            })();
        `;
        
        try {
            const selector = await bgWebview.executeJavaScript(jsCode);
            if (selector) {
                await bgWebview.executeJavaScript(`
                    const btn = document.querySelector('${selector}');
                    if (btn) btn.click();
                `);
                return true;
            }
        } catch(e) {
            console.log('Ошибка поиска кнопки:', e);
        }
        return false;
    };
    
    // Функция для YouTube
const findYoutubePlayButton = async () => {
    const jsCode = `
        (function() {
            // Все возможные селекторы для кнопки воспроизведения
            const selectors = [
                '#action-buttons ytmusic-play-button-renderer',
                '#action-buttons > ytmusic-play-button-renderer',
                'ytmusic-responsive-header-renderer #action-buttons ytmusic-play-button-renderer',
                'ytmusic-play-button-renderer[aria-label*="воспроизвести" i]',
                'ytmusic-play-button-renderer[aria-label*="Play" i]',
                '#action-buttons ytmusic-play-button-renderer[state="default"]',
                'ytmusic-responsive-header-renderer #action-buttons ytmusic-play-button-renderer[state="default"]'
            ];
            
            let clicked = false;
            
            for (const selector of selectors) {
                const btn = document.querySelector(selector);
                if (btn) {
                    // Серия событий для гарантии клика
                    btn.focus();
                    
                    // Отправляем разные типы событий
                    const events = ['click', 'mousedown', 'mouseup'];
                    events.forEach(eventType => {
                        btn.dispatchEvent(new MouseEvent(eventType, {
                            view: window,
                            bubbles: true,
                            cancelable: true
                        }));
                    });
                    
                    // Обычный клик
                    btn.click();
                    
                    console.log('✅ Клик по селектору:', selector);
                    clicked = true;
                    break;
                }
            }
            
            // Если не нашли по селекторам, ищем любую кнопку play
            if (!clicked) {
                const allPlayButtons = document.querySelectorAll('[class*="play-button"], [class*="PlayButton"], ytmusic-play-button-renderer');
                for (const btn of allPlayButtons) {
                    const label = (btn.getAttribute('aria-label') || '').toLowerCase();
                    if (label.includes('воспроизвести') || label.includes('play')) {
                        btn.click();
                        console.log('✅ Клик по найденной кнопке, label:', label);
                        clicked = true;
                        break;
                    }
                }
            }
            
            return { clicked: clicked, url: window.location.href };
        })();
    `;
    
    try {
        const result = await bgWebview.executeJavaScript(jsCode);
        console.log('📊 Результат клика:', result);
        
        if (result && result.clicked) {
            bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
            bgStatus.style.color = '#1DB954';
            bgServiceActive = true;
            return true;
        }
    } catch(e) {
        console.log('Ошибка YouTube:', e);
    }
    return false;
};
    
bgWebview.addEventListener('did-finish-load', async () => {
    loadAttempts++;
    
    // Получаем текущий URL для отладки
    const currentUrl = await bgWebview.executeJavaScript('window.location.href');
    console.log(`✅ Фоновый ${service} загружен (попытка ${loadAttempts})`);
    console.log(`📍 Текущий URL: ${currentUrl}`);
    console.log(`✅ Фоновый ${service} загружен (попытка ${loadAttempts})`);
    
    if (isPlayingStarted) return;
    
    // Увеличиваем задержку до 5 секунд для полной загрузки плейлиста
    setTimeout(async () => {
        let success = false;
        
        if (service === 'Яндекс Музыка') {
            success = await findYandexPlayButton();
        } else if (service === 'YouTube Музыка') {
            success = await findYoutubePlayButton();
            // Если не нашли, пробуем ещё раз через 3 секунды
            if (!success) {
                setTimeout(async () => {
                    const retry = await findYoutubePlayButton();
                    if (retry) {
                        isPlayingStarted = true;
                        bgServiceActive = true;
                        bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
                        bgStatus.style.color = '#1DB954';
                    }
                }, 3000);
            }
        }
        
        if (success) {
            isPlayingStarted = true;
            bgServiceActive = true;
            bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
            bgStatus.style.color = '#1DB954';
            console.log(`✅ ${service} успешно запущен`);
        } else if (loadAttempts < 3) {
            bgStatus.innerHTML = _t('js.0_povtornaya_popytka', service);
        } else {
            bgStatus.innerHTML = _t('js.0_ne_udalos_zapustit_vozmozhno_nuzhn', service);
        }
    }, 5000); // 5 секунд
});
    
    bgWebview.addEventListener('did-fail-load', (e) => {
        if (e.errorCode === -3) return;
        console.log('❌ Ошибка:', e.errorCode);
        if (!isPlayingStarted && loadAttempts < 3) {
            setTimeout(() => {
                if (bgWebview && !bgWebview.isDestroyed) {
                    safeLoadURL(bgWebview, url);
                }
            }, 2000);
        }
    });
    
    // Для Яндекс Музыки сразу грузим радио
    if (service === 'Яндекс Музыка') {
        bgWebview.src = 'https://music.yandex.ru/radio';
    } else {
        bgWebview.src = url;
    }
    
    setTimeout(() => {
        if (!isPlayingStarted) {
            bgStatus.innerHTML = _t('js.0_avtozapusk_ne_udalsya_voydite_v_ak', service);
        }
    }, 20000);
}
    
function stopBackgroundPlayer() {
    // Если микс активен, останавливаем его
    if (mixActive) {
        mixActive = false;
        stopMixMonitoring();
        const mixBtn = document.getElementById('bgMixBtn');
        if (mixBtn) {
            mixBtn.style.background = '#9b59b6';
            mixBtn.textContent = _t('js.miks_yandeks_youtube');
        }
    }
    
    if (bgWebview && !bgWebview.isDestroyed) {
        try {
            bgWebview.executeJavaScript(`
                const audio = document.querySelector('audio');
                const video = document.querySelector('video');
                if (audio) audio.pause();
                if (video) video.pause();
            `);
        } catch(e) {}
        bgWebview.remove();
        bgWebview = null;
    }
    bgServiceActive = false;
    const bgStatus = document.getElementById('bgStatus');
    if (bgStatus) {
        bgStatus.innerHTML = _t('js.fonovyy_pleer_ostanovlen');
        bgStatus.style.color = 'var(--text-secondary)';
    }
}
    
    // Инициализация
    createHomePage();
    
    // Логотип M
    const homeLogo = document.getElementById('homeLogo');
    if (homeLogo) {
        homeLogo.addEventListener('click', () => {
            if (globalIsOnHomePage ) {
                hideHomePage();
            } else {
                showHomePage();
            }
        });
    }
    
    // Кнопки фонового плеера
setTimeout(() => {
    const yandexBtn = document.getElementById('bgYandexBtn');
    const youtubeBtn = document.getElementById('bgYoutubeBtn');
    const stopBtn = document.getElementById('stopBgBtn');
    const mixBtn = document.getElementById('bgMixBtn');

    const youtubeRecUrl = 'https://music.youtube.com/watch?v=4n7sCQvOV5Q&list=RDTMAK5uy_n_5IN6hzAOwdCnM8D8rzrs3vDl12UcZpA&autoplay=1';
    
    if (yandexBtn) {
        yandexBtn.onclick = () => startBackgroundPlayer(_t('js.yandeks_muzyka'), 'https://music.yandex.ru', 'yandex-play');
    }
    if (youtubeBtn) {
        youtubeBtn.onclick = () => {
            const playlistUrl = 'https://music.youtube.com/playlist?list=RDTMAK5uy_n_5IN6hzAOwdCnM8D8rzrs3vDl12UcZpA&nocache=' + Date.now();
            startBackgroundPlayer(_t('js.youtube_muzyka'), playlistUrl, 'ytmusic-play-button-renderer');
        };
    }
    if (stopBtn) {
        stopBtn.onclick = () => stopBackgroundPlayer();
    }

const clearStatsBtn = document.getElementById('clearStatsBtn');
if (clearStatsBtn) {
    clearStatsBtn.onclick = () => {
        if (confirm(_t('js.tochno_ochistit_vsyu_statistiku_eto'))) {
            // Очищаем всё!
            localStorage.removeItem('artistListenTime');
            localStorage.removeItem('totalListenTime');
            localStorage.removeItem('dailyListenTime');
            localStorage.removeItem('trackHistory');
            localStorage.removeItem('artistListenTimeSeconds');
            localStorage.removeItem('dailyListenTimeSeconds');
            localStorage.removeItem('totalListenTimeSeconds');
            
            // Очищаем глобальные переменные
            trackHistory = [];
            currentTrackInfo = null;
            currentTrackStartTime = null;
            
            // Сбрасываем накопленное время
            accumulatedTime = 0;
            
            // Сбрасываем счётчики AI
            window.lastAICommentaryTime = null;
            window.tracksSinceLastComment = 0;
            
            // Обновляем UI статистики
            if (typeof updateStatsUI === 'function') {
                updateStatsUI();
            }
            
            // Если home page открыта, обновляем её
            if (globalIsOnHomePage && typeof updateHomeContent === 'function') {
                updateHomeContent();
            }
            
            showToast(_t('js.vsya_statistika_ochischena'), 'success');
        }
    };
}
    
   


}, 500);
});

// ============================================================
// ИСТОРИЯ ПРОСЛУШИВАНИЯ
// ============================================================
function renderTrackHistory(limit = 15) {
    const container = document.getElementById('historyContainer');
    if (!container) return;

    // trackHistory — глобальный массив { title, artist, timestamp, service, url }
    if (!Array.isArray(trackHistory) || trackHistory.length === 0) {
        container.innerHTML = `
            <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0; text-align: center;">
                ${_t('js.poka_pusto_vklyuchi_muzyku')}
            </div>
        `;
        return;
    }

    container.innerHTML = trackHistory
        .slice(0, limit)
        .map((item, idx) => {
            const time = new Date(item.timestamp);
            const now = new Date();
            const diffMs = now - time;
            const diffMin = Math.floor(diffMs / 60000);
            const diffHour = Math.floor(diffMs / 3600000);
            const diffDay = Math.floor(diffMs / 86400000);

            let timeLabel;
            if (diffMin < 1) timeLabel = _t('js.tolko_chto');
            else if (diffMin < 60) timeLabel = _t('js.0_min_nazad', diffMin);
            else if (diffHour < 24) timeLabel = _t('js.0_ch_nazad', diffHour);
            else if (diffDay === 1) timeLabel = _t('js.vchera');
            else if (diffDay < 7) timeLabel = _t('js.0_dn_nazad', diffDay);
            else timeLabel = time.toLocaleDateString(I18N.tag);

            // 🆕 Кнопка "Поделиться" / переход
            // Яндекс Музыка: ссылка всегда строится поиском по «автор+название» (в т.ч. для старых записей)
            const itemUrl = item.service === 'yandex'
                ? buildYandexSearchUrl(item.artist, item.title)
                : item.url;
            const shareBtn = itemUrl
                ? `<button class="history-share-btn" data-idx="${idx}" data-url="${escapeHtml(itemUrl)}" title="${_t('js.otkryt_trek')}"><i class="ic ic-link"></i></button>`
                : '';

            return `
                <div class="history-item">
                    <div class="history-item-icon"><i class="ic ic-music"></i></div>
                    <div class="history-item-info">
                        <div class="history-item-title">${escapeHtml(item.title || _t('js.bez_nazvaniya'))}</div>
                        <div class="history-item-artist">${escapeHtml(item.artist || _t('js.neizvesten'))}</div>
                    </div>
                    <div class="history-item-time">${timeLabel}</div>
                    ${shareBtn}
                </div>
            `;
        })
        .join('');

    // 🆕 Обработчик клика по "Поделиться"
container.querySelectorAll('.history-share-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = btn.dataset.url;
        if (!url) return;
        
        // Добавляем префикс и открываем внутри MusicHub
        const musichubUrl = url.startsWith('musichub://') ? url : `musichub://${url}`;
        window.electronAPI.openMusichubUrl(musichubUrl);
    });
});

}

// Обновляем историю при открытии домашней страницы
// (внутри updateHomeContent в конце функции добавь вызов)

async function updateStatsUI() {
    if (typeof getTopArtistsByTime !== 'function') return;

    const topArtistsContainer = document.getElementById('topArtistsContainer');
    const statsContainer = document.getElementById('statsContainer');
    const totalContainer = document.getElementById('totalStatsContainer');
    const commentaryContainer = document.getElementById('aiCommentary');

    const topArtists = getTopArtistsByTime(3);
    const total = getTotalListenTime();

    // Топ-исполнители
    if (topArtistsContainer) {
        if (topArtists.length > 0) {
            topArtistsContainer.innerHTML = topArtists.map((a, i) => `
                <div class="top-artist-item">
                    <div class="top-artist-rank">${i + 1}</div>
                    <div class="top-artist-name">${escapeHtml(a.name)}</div>
                    <div class="top-artist-time">${a.formatted}</div>
                </div>
            `).join('');
        } else {
            topArtistsContainer.innerHTML = `
                <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0;">
                    ${_t('js.slushay_muzyku_ot_30_sekund_2')}
                </div>
            `;
        }
    }

    // Неделя
    if (statsContainer) {
        const weekStats = getDetailedStatsForLastDays(7);
        const maxMinutes = Math.max(...weekStats.map(s => Math.floor(s.seconds / 60)), 1);

        statsContainer.innerHTML = weekStats.map(day => {
            const minutes = Math.floor(day.seconds / 60);
            const height = Math.max(4, (minutes / maxMinutes) * 60);
            return `
                <div class="week-bar" title="${_t('js.min_n', minutes)}">
                    <div class="week-bar-fill" style="height: ${height}px;"></div>
                    <div class="week-bar-label">${day.dayName}</div>
                    <div class="week-bar-value">${minutes}${_t('js.m')}</div>
                </div>
            `;
        }).join('');
    }

    // Итого
    if (totalContainer) {
        totalContainer.innerHTML = `${_t('js.vsego_proslushano')} <strong>${total.formatted}</strong>`;
    }

    // AI-комментарий
    if (commentaryContainer && globalIsOnHomePage) {
        try {
            const commentary = await getAICommentary();
            commentaryContainer.innerHTML = `${ic('chat')}${commentary}`;
        } catch (e) {
            commentaryContainer.innerHTML = _t('js.muzyka_eto_zhizn');
        }
    }
}










// ============================================================
// ВСТРОЕННЫЙ (ВИРТУАЛЬНЫЙ) ПЛАГИН — Debug Tool
// ============================================================
(function injectVirtualDebugPlugin() {
    const VIRTUAL_PLUGIN = {
        id: '_debug_tool',
        name: '🔧 Debug Tool',
        version: '1.0.0',
        description: _t('js.vstroennaya_panel_razrabotchika'),
        author: 'MusicHub',
        icon: null,
        hidden: true,
        isVirtual: true   // ← флаг, что это встроенный
    };

    // Сохраняем оригинальные методы
    const originalGetPlugins = window.electronAPI.getPlugins;
    const originalOpenPopup = window.electronAPI.openPluginPopup;
    const originalUninstall = window.electronAPI.uninstallPlugin;

    // 1. getPlugins() — подмешиваем виртуальный плагин
    window.electronAPI.getPlugins = async function (...args) {
        const real = await originalGetPlugins.apply(this, args);
        const list = Array.isArray(real) ? real : [];

        // Не дублируем, если уже есть
        if (list.some(p => p.id === VIRTUAL_PLUGIN.id)) return list;

        return [...list, { ...VIRTUAL_PLUGIN }];
    };

    // 2. openPluginPopup() — перехватываем открытие дебаг-плагина
    window.electronAPI.openPluginPopup = async function (pluginId, ...args) {
        if (pluginId === VIRTUAL_PLUGIN.id) {
            openDebugToolWindow();
            return { success: true };
        }
        return originalOpenPopup.apply(this, [pluginId, ...args]);
    };

    // 3. uninstallPlugin() — запрещаем удалять
    window.electronAPI.uninstallPlugin = async function (pluginId, ...args) {
        if (pluginId === VIRTUAL_PLUGIN.id) {
            showToast(_t('js.vstroennyy_plagin_nelzya_udalit'), 'info');
            return { success: false, error: 'Cannot uninstall built-in plugin' };
        }
        return originalUninstall.apply(this, [pluginId, ...args]);
    };

    console.log('🔧 Виртуальный Debug Tool внедрён в список плагинов');
})();






























































































































































// ============================================================
// ГЛОБАЛЬНЫЙ АУДИО-КОНТРОЛЬ (GainNode)
// ============================================================

let globalAudioContext = null;
let globalGainNode = null;
let isVolumeControlled = false;
let currentGlobalVolume = 1.0;

// Создаём AudioContext и перехватываем все аудиопотоки
async function initGlobalAudioControl() {
    if (globalAudioContext) return;
    
    try {
        // Создаём контекст
        globalAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        await globalAudioContext.resume();
        
        // Создаём главный усилитель
        globalGainNode = globalAudioContext.createGain();
        globalGainNode.gain.value = currentGlobalVolume;
        globalGainNode.connect(globalAudioContext.destination);
        
        // Перехватываем создание новых аудиоконтекстов
        const OriginalAudioContext = window.AudioContext || window.webkitAudioContext;
        
        // Подменяем конструктор AudioContext
        window.AudioContext = function() {
            const ctx = new OriginalAudioContext();
            
            // Создаём свой узел для этого контекста
            const gainNode = ctx.createGain();
            gainNode.gain.value = currentGlobalVolume;
            gainNode.connect(ctx.destination);
            
            // Перехватываем connect
            const originalConnect = gainNode.connect.bind(gainNode);
            gainNode.connect = function(dest) {
                if (dest === ctx.destination) {
                    return originalConnect(gainNode);
                }
                return originalConnect(dest);
            };
            
            // Сохраняем оригинальный метод
            const originalCreateMediaElementSource = ctx.createMediaElementSource.bind(ctx);
            ctx.createMediaElementSource = function(element) {
                const source = originalCreateMediaElementSource(element);
                source.connect(gainNode);
                return source;
            };
            
            return ctx;
        };
        
        console.log('✅ AudioContext перехвачен, громкость под контролем');
        
        // Обработчик изменения громкости из main
        window.electronAPI?.onVolumeChange?.((event, volume) => {
            if (globalGainNode) {
                globalGainNode.gain.value = volume;
                console.log(`🔊 Громкость изменена на: ${Math.round(volume * 100)}%`);
            }
        });
        
        isVolumeControlled = true;
        
    } catch (err) {
        console.log('AudioContext контроль не удался:', err);
        // Fallback на старый метод
        fallbackVolumeControl();
    }
}

// Фолбэк через медиа-элементы
function fallbackVolumeControl() {
    console.log('🔄 Использую фолбэк контроль громкости');
    
    setInterval(() => {
        if (adaptiveVolumeEnabled) {
            document.querySelectorAll('webview').forEach(webview => {
                webview.executeJavaScript(`
                    document.querySelectorAll('audio, video').forEach(media => {
                        media.volume = ${currentGlobalVolume};
                    });
                `).catch(() => {});
            });
        }
    }, 200);
}

// Установка громкости
function setGlobalVolume(volume) {
    currentGlobalVolume = Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, volume));
    
    if (globalGainNode && isVolumeControlled) {
        globalGainNode.gain.value = currentGlobalVolume;
    }
    
    // Отправляем в main для синхронизации
    window.electronAPI?.setMasterVolume?.(currentGlobalVolume);
    
    // Обновляем UI
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(currentGlobalVolume * 100);
}

// Функция для адаптивной громкости
function adaptiveVolumeUpdate(targetVolume) {
    if (!adaptiveVolumeEnabled) return;
    
    const startVolume = currentGlobalVolume;
    const endVolume = targetVolume;
    const startTime = performance.now();
    const duration = volumeSmoothing * 1000;
    
    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const easeProgress = 1 - Math.pow(1 - progress, 2);
        const newVolume = startVolume + (endVolume - startVolume) * easeProgress;
        
        setGlobalVolume(newVolume);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

// Инициализация при загрузке приложения
setTimeout(() => {
    initGlobalAudioControl();
    
    // Включаем пользовательский жест для AudioContext
    document.body.addEventListener('click', () => {
        if (globalAudioContext && globalAudioContext.state === 'suspended') {
            globalAudioContext.resume();
        }
    }, { once: true });
}, 1000);








// ========== АУДИО-СТРИМИНГ (ПРЯМОЕ УПРАВЛЕНИЕ) ==========

let modernAudioCtx = null;
let modernAnalyser = null;
let modernWs = null;
let modernNextTime = 0;
let modernFirstBuffer = false;
let modernSampleRate = 48000;
let modernChannels = 2;
let audioStreamActive = false;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 5;

// ========== API ФУНКЦИИ ==========

// Запуск захвата на сервере
async function startServerCapture(deviceId = '') {
    try {
        console.log(`📤 Запуск захвата: DeviceId=${deviceId}`);
        const resp = await fetch('http://localhost:9876/start-capture', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ DeviceId: deviceId })  // <-- исправлено
        });
        const result = await resp.json();
        console.log('✅ Сервер ответил:', result);
        return result.success;
    } catch (e) {
        console.error('❌ Ошибка запуска захвата:', e);
        return false;
    }
}

// Остановка захвата
async function stopServerCapture() {
    try {
        const resp = await fetch('http://localhost:9876/stop-capture', {
            method: 'POST'
        });
        const result = await resp.json();
        return result.success;
    } catch (e) {
        console.error('❌ Ошибка остановки:', e);
        return false;
    }
}

// Проверка статуса захвата
async function checkCaptureStatus() {
    try {
        const resp = await fetch('http://localhost:9876/capture-status');
        if (!resp.ok) return null;
        return await resp.json();
    } catch (e) {
        return null;
    }
}

// Ожидание запуска захвата
async function waitForCaptureReady(timeout = 10000) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
        const status = await checkCaptureStatus();
        
        if (status && status.isActive) {
            console.log(`✅ Захват активен (${status.sampleRate}Hz, ${status.channels}ch)`);
            return true;
        }
        
        const elapsed = Math.round((Date.now() - startTime) / 1000);
        console.log(`⏳ Ожидание захвата... (${elapsed}с)`);
        await new Promise(r => setTimeout(r, 500));
    }
    
    console.error('❌ Таймаут ожидания захвата');
    return false;
}

// Сохранение настроек на сервере (вызывается только при выходе)
async function saveServerSettings() {
    try {
        await fetch('http://localhost:9876/save-settings', { method: 'POST' });
    } catch (e) {}
}


// ========== ИНИЦИАЛИЗАЦИЯ ==========

async function initAudioSettings() {
    try {
        console.log('🎵 Инициализация аудио-системы...');

        // 1. Режим из localStorage
        const savedMode = localStorage.getItem('audioCaptureMode');
        audioMode = savedMode !== null ? parseInt(savedMode) : 0;

        // 2. ID устройств
        const savedModernDeviceId = localStorage.getItem('audioCaptureDeviceId') || '';
        const savedMicDeviceId = localStorage.getItem('selectedMicDeviceId') || '';

        // 3. Загрузка списков
        await loadModernDevices();
        await loadMicrophoneDevices();

        // 4. UI
        setupAudioUI();

        // 5. Запуск нужного режима
        if (audioMode === 1) {
            console.log('🎤 Modern режим: запуск захвата...');
            
            // ПРЯМОЙ ЗАПУСК
            const started = await startServerCapture(savedModernDeviceId);
            if (!started) {
                console.error('❌ Не удалось запустить захват');
                showToast(_t('js.oshibka_zapuska_zahvata'), 'error');
                return;
            }
            
            // ЖДЁМ ГОТОВНОСТИ
            const ready = await waitForCaptureReady();
            if (!ready) {
                showToast(_t('js.zahvat_ne_zapustilsya'), 'error');
                return;
            }
            
            // ПОДКЛЮЧАЕМСЯ
            await initModernAudio();
            
        } else {
            // Классический режим
            if (savedMicDeviceId) {
                const micSelect = document.getElementById('audio-device');
                if (micSelect) micSelect.value = savedMicDeviceId;
                await activateMicrophone(savedMicDeviceId);
            } else {
                useFakeVisualizer = true;
                analyser = null;
                startVisualizer();
            }
        }

        console.log('✅ Аудио-система готова');
    } catch (err) {
        console.error('❌ initAudioSettings:', err);
    }
}

// ========== ЗАГРУЗКА УСТРОЙСТВ (БЕЗ ИЗМЕНЕНИЙ) ==========

async function loadModernDevices() {
    const select = document.getElementById('audioCaptureDevice');
    if (!select) return;
    select.innerHTML = `<option value="">${_t('js.zagruzka_3')}</option>`;
    try {
        const devices = await window.electronAPI.getAudioDevices();
        select.innerHTML = `<option value="">${_t('js.po_umolchaniyu')}</option>`;
        devices.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.Id;
            opt.textContent = d.Name + (d.IsDefault ? _t('js.po_umolchaniyu_2') : '');
            select.appendChild(opt);
        });
        const saved = localStorage.getItem('audioCaptureDeviceId');
        if (saved) select.value = saved;
    } catch (e) {
        console.error('Ошибка загрузки устройств:', e);
        select.innerHTML = `<option value="">${_t('js.oshibka')}</option>`;
    }
}

async function loadMicrophoneDevices() {
    const select = document.getElementById('audio-device');
    if (!select) return;
    select.innerHTML = `<option value="">${_t('js.vyklyucheno')}</option><option value="loading">${_t('js.zagruzka_3')}</option>`;
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const inputs = devices.filter(d => d.kind === 'audioinput');
        select.innerHTML = `<option value="">${_t('js.vyklyucheno')}</option>`;
        inputs.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.deviceId;
            opt.textContent = d.label || _t('js.mikrofon_2') + select.options.length;
            select.appendChild(opt);
        });
        const saved = localStorage.getItem('selectedMicDeviceId');
        if (saved && select.querySelector(`option[value="${saved}"]`)) {
            select.value = saved;
        }
    } catch (e) {
        console.error('Ошибка загрузки микрофонов:', e);
        select.innerHTML = `<option value="">${_t('js.oshibka')}</option>`;
    }
}

// ========== АКТИВАЦИЯ МИКРОФОНА (БЕЗ ИЗМЕНЕНИЙ) ==========

async function activateMicrophone(deviceId) {
    if (!deviceId) {
        useFakeVisualizer = true;
        analyser = null;
        startVisualizer();
        updateAudioStatus();
        return;
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                deviceId: { exact: deviceId },
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });
        if (!modernAudioCtx) {
            modernAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        const micAnalyser = modernAudioCtx.createAnalyser();
        micAnalyser.fftSize = 1024;
        micAnalyser.smoothingTimeConstant = 0.4;
        const source = modernAudioCtx.createMediaStreamSource(stream);
        source.connect(micAnalyser);

        analyser = micAnalyser;
        useFakeVisualizer = false;
        startVisualizer();
        console.log('✅ Микрофон активирован');
    } catch (e) {
        console.error('❌ Ошибка микрофона:', e);
        useFakeVisualizer = true;
        analyser = null;
        startVisualizer();
    }
    updateAudioStatus();
}

function selectAudioDevice(deviceId) {
    localStorage.setItem('selectedMicDeviceId', deviceId);
    if (audioMode === 0) {
        activateMicrophone(deviceId);
    }
}

// ========== НАСТРОЙКА UI ==========

function setupAudioUI() {
    const modeSelect = document.getElementById('audioCaptureMode');
    const classicCont = document.getElementById('classicDeviceContainer');
    const modernCont = document.getElementById('modernDeviceContainer');

    if (!modeSelect) return;

    modeSelect.value = audioMode;
    if (classicCont) classicCont.style.display = audioMode === 0 ? 'block' : 'none';
    if (modernCont) modernCont.style.display = audioMode === 1 ? 'block' : 'none';

    updateAudioStatus();

    // Обработчик смены режима
    modeSelect.removeEventListener('change', modeSelect._listener);
    const listener = async function() {
        const mode = parseInt(this.value);
        audioMode = mode;
        localStorage.setItem('audioCaptureMode', mode);

        if (classicCont) classicCont.style.display = mode === 0 ? 'block' : 'none';
        if (modernCont) modernCont.style.display = mode === 1 ? 'block' : 'none';

        console.log(`🔄 Смена режима на ${mode === 0 ? 'Классический' : 'Modern'}`);

        if (mode === 0) {
            // Останавливаем захват
            closeModernAudio();
            await stopServerCapture();
            
            // Активируем микрофон
            const micSelect = document.getElementById('audio-device');
            const micId = micSelect?.value || '';
            localStorage.setItem('selectedMicDeviceId', micId);
            await activateMicrophone(micId);
            
        } else {
            // Запускаем Modern
            const deviceId = document.getElementById('audioCaptureDevice')?.value ||
                           localStorage.getItem('audioCaptureDeviceId') || '';
            
            const started = await startServerCapture(deviceId);
            if (started) {
                const ready = await waitForCaptureReady();
                if (ready) {
                    await initModernAudio();
                } else {
                    showToast(_t('js.zahvat_ne_zapustilsya'), 'error');
                }
            }
        }
        updateAudioStatus();
    };
    modeSelect.addEventListener('change', listener);
    modeSelect._listener = listener;

    // Обработчик смены устройства Modern
    const modernDevice = document.getElementById('audioCaptureDevice');
if (modernDevice) {
    modernDevice.removeEventListener('change', modernDevice._listener);
    const devListener = async function() {
        const deviceId = this.value;
        localStorage.setItem('audioCaptureDeviceId', deviceId);
        console.log(`💾 Сохранено: ${deviceId}`);

        if (audioMode === 1) {
            console.log('🔄 Переключение устройства...');
            closeModernAudio();
            
            const started = await startServerCapture(deviceId);
            if (started) {
                const ready = await waitForCaptureReady();
                if (ready) {
                    await initModernAudio();
                }
            }
        }
    };
    modernDevice.addEventListener('change', devListener);
    modernDevice._listener = devListener;
}
}

// ========== СТАТУС (БЕЗ ИЗМЕНЕНИЙ) ==========

function updateAudioStatus() {
    const div = document.getElementById('audioStatus');
    if (!div) return;

    if (audioMode === 0) {
        div.textContent = useFakeVisualizer ? _t('js.klassicheskiy_vykl') : _t('js.mikrofon_3');
        div.style.color = useFakeVisualizer ? 'var(--text-secondary)' : '#1DB954';
    } else {
        div.textContent = audioStreamActive ? _t('js.zahvat_aktiven') : _t('js.podklyuchenie');
        div.style.color = audioStreamActive ? '#1DB954' : '#ffaa00';
    }
}

// ========== MODERN AUDIO (БЕЗ ИЗМЕНЕНИЙ) ==========

async function initModernAudio() {
    console.log('🟢 initModernAudio');

    if (modernWs) {
        try { modernWs.close(); } catch(e) {}
        modernWs = null;
    }

    audioStreamActive = false;
    modernFirstBuffer = false;
    reconnectAttempts = 0;
    updateAudioStatus();

    if (!modernAudioCtx) {
        modernAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        await modernAudioCtx.resume();
    }
    if (!modernAnalyser) {
        modernAnalyser = modernAudioCtx.createAnalyser();
        modernAnalyser.fftSize = 1024;
        modernAnalyser.smoothingTimeConstant = 0.4;
        modernAnalyser.minDecibels = -90;
        modernAnalyser.maxDecibels = -10;
    }

    modernWs = new WebSocket('ws://localhost:9876/audio-stream');
    modernWs.binaryType = 'arraybuffer';

    let timeout = setTimeout(() => {
        if (modernWs && modernWs.readyState !== WebSocket.OPEN) {
            console.error('❌ Таймаут WebSocket');
            try { modernWs.close(); } catch(e) {}
            modernWs = null;
            audioStreamActive = false;
            updateAudioStatus();
        }
    }, 5000);

    modernWs.onopen = () => {
        clearTimeout(timeout);
        console.log('✅ WebSocket подключен');
        audioStreamActive = true;
        modernFirstBuffer = false;
        modernNextTime = modernAudioCtx.currentTime + 0.1;
        updateAudioStatus();
        analyser = modernAnalyser;
        useFakeVisualizer = false;
        if (typeof startVisualizer === 'function') startVisualizer();
    };

    modernWs.onmessage = (event) => {
        if (typeof event.data === 'string') {
            if (event.data.startsWith('FORMAT:')) {
                try {
                    const fmt = JSON.parse(event.data.substring(7));
                    modernSampleRate = fmt.sampleRate || 48000;
                    modernChannels = fmt.channels || 2;
                    console.log(`🎵 Формат: ${modernSampleRate}Hz, ${modernChannels}ch`);
                } catch (e) {}
            } else if (event.data.startsWith('INFO:Capture not active')) {
                console.warn('⚠️ Захват не активен (не должно быть!)');
                audioStreamActive = false;
                updateAudioStatus();
            }
            return;
        }

        if (mhEco && document.hidden) {
            modernFirstBuffer = false;
            return;
        }
        const buffer = event.data;
        if (!buffer || buffer.byteLength <= 4) return;
        try {
            const dataView = new DataView(buffer);
            const pcmLen = dataView.getInt32(0, true);
            if (pcmLen <= 0 || pcmLen > buffer.byteLength - 4) return;

            const floatData = new Float32Array(buffer, 4, pcmLen / 4);
            const samplesPerChannel = (pcmLen / 4) / modernChannels;
            if (samplesPerChannel <= 0) return;
            const duration = samplesPerChannel / modernSampleRate;

            if (!modernFirstBuffer) {
                modernFirstBuffer = true;
                modernNextTime = modernAudioCtx.currentTime + 0.1;
                console.log('🎵 Первый буфер');
            }

            const now = modernAudioCtx.currentTime;
            if (modernNextTime > now + 0.35) return;
            if (modernNextTime < now) modernNextTime = now + 0.02;
            const audioBuffer = modernAudioCtx.createBuffer(modernChannels, samplesPerChannel, modernSampleRate);
            for (let ch = 0; ch < modernChannels; ch++) {
                const chData = audioBuffer.getChannelData(ch);
                for (let i = 0; i < samplesPerChannel; i++) {
                    chData[i] = floatData[i * modernChannels + ch];
                }
            }
            const source = modernAudioCtx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(modernAnalyser);
            source.start(modernNextTime);
            source.onended = () => source.disconnect();
            modernNextTime += duration;
        } catch (e) {
            console.error('Ошибка обработки аудио:', e);
        }
    };

    modernWs.onerror = (err) => {
        clearTimeout(timeout);
        console.error('❌ WebSocket ошибка:', err);
        audioStreamActive = false;
        updateAudioStatus();
    };

    modernWs.onclose = (event) => {
        clearTimeout(timeout);
        console.log(`🔌 WebSocket закрыт (${event.code})`);
        audioStreamActive = false;
        updateAudioStatus();

        if (audioMode === 1 && !window._manualClose && reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
            reconnectAttempts++;
            console.log(`🔄 Переподключение ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}...`);
            setTimeout(() => { if (audioMode === 1) initModernAudio(); }, 3000);
        }
        window._manualClose = false;
    };
}

function closeModernAudio() {
    window._manualClose = true;
    if (modernWs) {
        try { modernWs.close(); } catch(e) {}
        modernWs = null;
    }
    audioStreamActive = false;
    modernFirstBuffer = false;
    updateAudioStatus();
}

// ========== СОХРАНЕНИЕ ПРИ ВЫХОДЕ ==========

window.addEventListener('beforeunload', () => {
    saveServerSettings();
});

// ========== ОТЛАДКА ==========

window.audioDebug = {
    mode: () => audioMode,
    active: () => audioStreamActive,
    status: async () => {
        const s = await checkCaptureStatus();
        return { mode: audioMode, active: audioStreamActive, server: s };
    },
    restart: async () => {
        closeModernAudio();
        const deviceId = localStorage.getItem('audioCaptureDeviceId') || '';
        await startServerCapture(deviceId);
        const ready = await waitForCaptureReady();
        if (ready) await initModernAudio();
    }
};

console.log('🎵 Аудио-система готова (прямое управление)');




// ============================================================
// ЗАГРУЗКА ГОРЯЧИХ КЛАВИШ ПРИ СТАРТЕ (RENDERER)
// ============================================================

async function loadHotkeysFromMain() {
    try {
        // Запрашиваем сохранённые клавиши из main
        if (window.electronAPI && window.electronAPI.getHotkeysFromStorage) {
            const saved = await window.electronAPI.getHotkeysFromStorage();
            if (saved) {
                console.log('📥 Получены горячие клавиши из main:', saved);
                
                // Обновляем локальные hotkeys
                hotkeys = saved;
                localStorage.setItem('hotkeys', JSON.stringify(hotkeys));
                
                // Обновляем UI
                const mapping = {
                    playpause: 'hotkeyPlayPause',
                    next: 'hotkeyNext',
                    prev: 'hotkeyPrev',
                    stop: 'hotkeyStop',
                    volumeup: 'hotkeyVolumeup',
                    volumedown: 'hotkeyVolumedown'
                };
                
                for (const [action, inputId] of Object.entries(mapping)) {
                    const input = document.getElementById(inputId);
                    if (input && hotkeys[action]) {
                        input.value = hotkeys[action];
                    }
                }
                
                return hotkeys;
            }
        }
        
        // Если не получили из main - загружаем из localStorage
        return loadHotkeys();
    } catch (err) {
        console.error('❌ Ошибка загрузки hotkeys из main:', err);
        return loadHotkeys();
    }
}

// Обработчик из main для загрузки клавиш
if (window.electronAPI && window.electronAPI.on) {
    window.electronAPI.on('load-hotkeys', (event, hotkeysData) => {
        console.log('📥 Получены hotkeys из main (событие):', hotkeysData);
        if (hotkeysData) {
            hotkeys = hotkeysData;
            localStorage.setItem('hotkeys', JSON.stringify(hotkeys));
            
            // Обновляем UI
            const mapping = {
                playpause: 'hotkeyPlayPause',
                next: 'hotkeyNext',
                prev: 'hotkeyPrev',
                stop: 'hotkeyStop',
                volumeup: 'hotkeyVolumeup',
                volumedown: 'hotkeyVolumedown'
            };
            
            for (const [action, inputId] of Object.entries(mapping)) {
                const input = document.getElementById(inputId);
                if (input && hotkeys[action]) {
                    input.value = hotkeys[action];
                }
            }
        }
    });
}






















// ========== TRAY CONTROLS ==========
const showTrayControlsCheckbox = document.getElementById('showTrayControls');

// Загрузка состояния при старте
function loadTrayControlsSetting() {
    const enabled = localStorage.getItem('showTrayControls') === 'true';
    if (showTrayControlsCheckbox) {
        showTrayControlsCheckbox.checked = enabled;
        
        // Отправляем в main при старте (если включено)
        if (enabled && window.electronAPI && window.electronAPI.toggleTrayControls) {
            window.electronAPI.toggleTrayControls(true);
        }
    }
}

if (showTrayControlsCheckbox) {
    showTrayControlsCheckbox.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        localStorage.setItem('showTrayControls', enabled ? 'true' : 'false');
        if (window.electronAPI && window.electronAPI.toggleTrayControls) {
            window.electronAPI.toggleTrayControls(enabled);
        }
    });
}

// Обработчик изменения
if (showTrayControlsCheckbox) {
    showTrayControlsCheckbox.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        localStorage.setItem('showTrayControls', enabled ? 'true' : 'false');
        
        if (window.electronAPI && window.electronAPI.toggleTrayControls) {
            window.electronAPI.toggleTrayControls(enabled);
        }
        
        showToast(
            enabled ? _t('js.knopki_v_tree_vklyucheny') : _t('js.knopki_v_tree_vyklyucheny'),
            'success'
        );
    });
}

// Вызываем при загрузке
loadTrayControlsSetting();

// ============================================================
// DNS (DoH) — Настройки -> Сервисы
// Значения хранятся в main (dns_settings.json), renderer только UI.
// Смена применяется со следующего запуска приложения.
// ============================================================
async function initDnsSettingsUI() {
    const select = document.getElementById('dnsPresetSelect');
    const customRow = document.getElementById('dnsCustomRow');
    const customInput = document.getElementById('dnsCustomInput');
    if (!select || !customRow || !customInput) return;

    const showCustom = () => { customRow.style.display = select.value === 'custom' ? '' : 'none'; };

    try {
        const s = await window.electronAPI.getDnsSettings();
        select.value = s.preset || 'auto';
        customInput.value = s.customServer || '';
    } catch (e) { /* main недоступен — оставляем дефолты */ }
    showCustom();

    const save = async () => {
        try {
            await window.electronAPI.setDnsSettings({
                preset: select.value,
                customServer: customInput.value.trim()
            });
            showToast(_t('js.dns_saved'), 'success');
        } catch (e) {
            showToast(_t('js.dns_save_error'), 'error');
        }
    };

    select.addEventListener('change', () => { showCustom(); save(); });
    let customDebounce = null;
    customInput.addEventListener('input', () => {
        clearTimeout(customDebounce);
        customDebounce = setTimeout(save, 700);
    });
}
initDnsSettingsUI();








































// ============================================================
// ПРОГРЕСС ТРЕКА ДЛЯ МОБИЛЬНОГО (реальная позиция из GSMTC, без накрутки таймером)
// ============================================================

let trackProgressSeconds = 0;
let trackDurationSeconds = 0;
let trackProgressTimer = null;
let currentTrackTitle = '';
let currentTrackArtist = '';

// Пересчёт секунд из реального таймлайна
function syncTrackProgress() {
    if (mediaTimeline) {
        trackProgressSeconds = Math.floor(Math.max(0, getMediaPositionMs() - mediaTimeline.start_ms) / 1000);
        trackDurationSeconds = Math.floor(getMediaDurationMs() / 1000);
    } else {
        trackProgressSeconds = 0;
        trackDurationSeconds = 0;
    }
}

// Раз в секунду отдаём позицию на мобильный, пока трек играет
// (имя сохранено для совместимости с перехватом updatePlayButton ниже)
function updateTrackTimer(isPlaying) {
    if (isPlaying) {
        if (!trackProgressTimer) trackProgressTimer = setInterval(sendProgressToMain, 1000);
    } else if (trackProgressTimer) {
        clearInterval(trackProgressTimer);
        trackProgressTimer = null;
    }
    sendProgressToMain();   // сразу актуальная позиция (старт/пауза)
}

// При смене трека новая позиция придёт из таймлайна — просто отдаём текущую
function resetTrackProgress() {
    sendProgressToMain();
}

// Отправка прогресса в main
function sendProgressToMain() {
    syncTrackProgress();
    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
        window.electronAPI.sendMobileStatus({
            progress: trackProgressSeconds,
            duration: trackDurationSeconds,
            isPlaying: isMediaPlaying || false
        });
    }
}

// ============================================================
// ПЕРЕХВАТ СОБЫТИЙ
// ============================================================

// Перехват смены трека
const originalSaveTrack = window.saveTrackToHistory;
if (originalSaveTrack) {
    window.saveTrackToHistory = function(title, artist, service) {
        originalSaveTrack(title, artist, service);

        // Позицию сбрасывать не надо: она придёт из таймлайна нового трека
        currentTrackTitle = title || _t('js.ne_igraet');
        currentTrackArtist = artist || '—';

        // === ОТПРАВЛЯЕМ ПОЛНЫЙ СТАТУС ===
        if (window.electronAPI && window.electronAPI.sendMobileStatus) {
            const accentColor = getComputedStyle(document.documentElement)
                .getPropertyValue('--accent-color').trim() || '#1DB954';
            const artworkEl = document.getElementById('homeArtwork') || document.getElementById('panelArtwork');
            const artwork = artworkEl?.src || '';

            window.electronAPI.sendMobileStatus({
                title: title || _t('js.ne_igraet'),
                artist: artist || '—',
                artwork: artwork,
                service: service || 'unknown',
                accentColor: accentColor,
                isPlaying: isMediaPlaying || false,
                progress: trackProgressSeconds,
                duration: trackDurationSeconds
            });
        }

        if (isMediaPlaying) updateTrackTimer(true);
    };
}

// Перехват Play/Pause
const originalUpdatePlay = window.updatePlayButton;
if (originalUpdatePlay) {
    window.updatePlayButton = function(isPlayingState) {
        originalUpdatePlay(isPlayingState);
        updateTrackTimer(isPlayingState);
    };
}

// Получение прогресса из вне (для отладки)
window.getTrackProgress = function() {
    return {
        seconds: trackProgressSeconds,
        duration: trackDurationSeconds,
        isPlaying: mediaIsPlaying || false,
        title: currentTrackTitle,
        artist: currentTrackArtist
    };
};

console.log('⏱️ Прогресс трека берётся из системной медиа-сессии');
























































// ============================================================
// HOVER CLICK — "Наведи и кликни" (ПОЛНАЯ ВЕРСИЯ)
// ============================================================

let hoverClickEnabled = false; // ← ПО УМОЛЧАНИЮ ВЫКЛЮЧЕН
let hoverClickTimer = null;
let hoverClickProgress = 0;
let hoverClickTarget = null;
let hoverClickRing = null;
let hoverClickInterval = null;
let isHoverClickActive = false;
const HOVER_CLICK_DELAY = 1500; // 1.5 секунды

// ============================================================
// СОЗДАНИЕ И УПРАВЛЕНИЕ КОЛЬЦОМ
// ============================================================

function createHoverRing() {
    if (document.getElementById('hoverRing')) return;
    
    const ring = document.createElement('div');
    ring.id = 'hoverRing';
    ring.className = 'hover-progress-ring';
    ring.innerHTML = `<div class="ring-bg"></div>`;
    document.body.appendChild(ring);
    hoverClickRing = ring;
    console.log('🖱️ Кольцо Hover Click создано');
}

function updateHoverRingPosition(x, y) {
    if (!hoverClickRing) return;
    const size = 50;
    const maxX = window.innerWidth - size / 2;
    const maxY = window.innerHeight - size / 2;
    const clampedX = Math.min(maxX, Math.max(size / 2, x));
    const clampedY = Math.min(maxY, Math.max(size / 2, y));
    hoverClickRing.style.left = clampedX + 'px';
    hoverClickRing.style.top = clampedY + 'px';
}

function updateHoverRingProgress(progress) {
    if (!hoverClickRing) return;
    const degrees = (progress / 100) * 360;
    hoverClickRing.style.transform = `translate(-50%, -50%) rotate(${degrees - 90}deg)`;
    
    if (progress > 80) {
        hoverClickRing.style.borderColor = '#ff4444';
        hoverClickRing.style.borderTopColor = '#ff4444';
        hoverClickRing.style.boxShadow = '0 0 40px rgba(255, 68, 68, 0.5)';
        hoverClickRing.style.borderWidth = '4px';
    } else if (progress > 0) {
        hoverClickRing.style.borderColor = 'var(--accent-color)';
        hoverClickRing.style.borderTopColor = 'var(--accent-color)';
        hoverClickRing.style.boxShadow = '0 0 30px rgba(var(--accent-rgb, 29, 185, 84), 0.3)';
        hoverClickRing.style.borderWidth = '3px';
    }
}

function showHoverRing(show) {
    if (!hoverClickRing) return;
    if (show) {
        hoverClickRing.classList.add('visible');
        updateHoverRingProgress(0);
    } else {
        hoverClickRing.classList.remove('visible');
        updateHoverRingProgress(0);
        hoverClickRing.style.borderWidth = '3px';
        hoverClickRing.style.borderColor = 'transparent';
        hoverClickRing.style.borderTopColor = 'var(--accent-color)';
        hoverClickRing.style.boxShadow = '0 0 30px rgba(var(--accent-rgb, 29, 185, 84), 0.3)';
    }
}

function showClickFlash(x, y) {
    const flash = document.createElement('div');
    flash.className = 'hover-click-flash';
    flash.textContent = _t('js.klik');
    flash.style.left = x + 'px';
    flash.style.top = y + 'px';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 700);
}

// ============================================================
// ПРОВЕРКА КЛИКАБЕЛЬНОСТИ В ОСНОВНОМ ОКНЕ
// ============================================================

function isClickableElement(el) {
    if (!el) return false;
    if (el.id === 'hoverClickBtn' || el.id === 'hoverRing') return false;
    if (el.closest('#hoverRing')) return false;
    
    const tags = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA', 'LABEL'];
    if (tags.includes(el.tagName)) return true;
    
    if (el.getAttribute('role') === 'button') return true;
    if (el.onclick) return true;
    if (el.getAttribute('onclick') !== null) return true;
    if (el.getAttribute('data-action') !== null) return true;
    
    const clickableClasses = [
        'nav-btn', 'util-btn', 'btn', 'button', 'clickable',
        'ext-btn', 'close-btn', 'settings-btn', 'chat-btn',
        'media-control-btn', 'quick-ai-btn', 'home-service-btn'
    ];
    for (const cls of clickableClasses) {
        if (el.classList.contains(cls)) return true;
    }
    
    if (el.closest('.nav-btn')) return true;
    if (el.closest('.util-btn')) return true;
    if (el.closest('button')) return true;
    if (el.closest('[role="button"]')) return true;
    
    return false;
}

// ============================================================
// УПРАВЛЕНИЕ ОТСЧЁТОМ
// ============================================================

function startHoverClick(element, x, y) {
    if (!hoverClickEnabled) return;
    if (!isClickableElement(element)) return;
    if (element === hoverClickTarget) return;
    
    stopHoverClick();
    
    hoverClickTarget = element;
    hoverClickProgress = 0;
    
    showHoverRing(true);
    updateHoverRingPosition(x, y);
    updateHoverRingProgress(0);
    
    const step = 100 / (HOVER_CLICK_DELAY / 16);
    hoverClickInterval = setInterval(() => {
        hoverClickProgress += step;
        
        if (hoverClickProgress >= 100) {
            clearInterval(hoverClickInterval);
            hoverClickInterval = null;
            
            updateHoverRingProgress(100);
            
            setTimeout(() => {
                showHoverRing(false);
            }, 150);
            
            showClickFlash(x, y);
            
            try {
                const clickEvent = new MouseEvent('click', {
                    view: window,
                    bubbles: true,
                    cancelable: true,
                    clientX: x,
                    clientY: y
                });
                hoverClickTarget.dispatchEvent(clickEvent);
                
                if (typeof hoverClickTarget.onclick === 'function') {
                    hoverClickTarget.onclick.call(hoverClickTarget, clickEvent);
                }
                
                const action = hoverClickTarget.getAttribute('data-action');
                if (action && typeof window[action] === 'function') {
                    window[action]();
                }
                
                console.log('🖱️ Hover Click на:', hoverClickTarget);
            } catch (err) {
                console.log('Hover Click ошибка:', err);
            }
            
            setTimeout(() => {
                hoverClickTarget = null;
                hoverClickProgress = 0;
            }, 200);
        } else {
            updateHoverRingProgress(hoverClickProgress);
        }
    }, 16);
}

function stopHoverClick() {
    if (hoverClickInterval) {
        clearInterval(hoverClickInterval);
        hoverClickInterval = null;
    }
    showHoverRing(false);
    hoverClickTarget = null;
    hoverClickProgress = 0;
}

// ============================================================
// ИНЖЕКТ В WEBVIEW (С ПОДДЕРЖКОЙ ПОКАЗА КОЛЬЦА)
// ============================================================

function injectHoverClickIntoWebview(webview, enabled = false) {
    if (!webview) return;
    
    // Ждём загрузки webview
    if (!webview.src || webview.src === '') {
        webview.addEventListener('dom-ready', () => {
            injectHoverClickIntoWebview(webview, enabled);
        });
        return;
    }
    
    const script = `
        (function() {
            if (window.__hoverClickInjected) return;
            window.__hoverClickInjected = true;
            
            let hoverTarget = null;
            let hoverProgress = 0;
            let hoverInterval = null;
            const HOVER_DELAY = 1500;
            let isEnabled = ${enabled}; // ← НАЧАЛЬНОЕ СОСТОЯНИЕ
            
            // Получаем статус из parent
            window.addEventListener('message', (e) => {
                if (e.data && e.data.type === 'hover-status') {
                    isEnabled = e.data.enabled;
                    if (!isEnabled && hoverInterval) {
                        clearInterval(hoverInterval);
                        hoverInterval = null;
                        hoverTarget = null;
                        hoverProgress = 0;
                        window.parent.postMessage({ type: 'hover-cancel' }, '*');
                    }
                }
            });
            
            function isClickable(el) {
                if (!el) return false;
                if (el.tagName === 'BUTTON' || el.tagName === 'A') return true;
                if (el.getAttribute('role') === 'button') return true;
                if (el.onclick) return true;
                if (el.getAttribute('onclick') !== null) return true;
                if (el.closest('button')) return true;
                if (el.closest('[role="button"]')) return true;
                
                // YouTube Music
                if (el.closest('ytmusic-play-button-renderer')) return true;
                if (el.closest('ytmusic-player-bar #play-pause-button')) return true;
                if (el.closest('.ytp-play-button')) return true;
                if (el.closest('.ytp-next-button')) return true;
                if (el.closest('.ytp-prev-button')) return true;
                
                // Яндекс Музыка
                if (el.closest('.player-controls__btn')) return true;
                if (el.closest('[data-testid="play-button"]')) return true;
                if (el.closest('[data-testid="pause-button"]')) return true;
                
                // Общие
                if (el.closest('.play-button')) return true;
                if (el.closest('.control-button')) return true;
                if (el.closest('.player-button')) return true;
                if (el.closest('[class*="play"]')) return true;
                if (el.closest('[class*="Play"]')) return true;
                
                return false;
            }
            
            document.addEventListener('mousemove', (e) => {
                if (!isEnabled) return;
                
                const x = e.clientX;
                const y = e.clientY;
                const el = document.elementFromPoint(x, y);
                const clickable = isClickable(el);
                
                window.parent.postMessage({
                    type: 'hover-position',
                    x: x,
                    y: y,
                    element: clickable
                }, '*');
                
                if (clickable && el !== hoverTarget) {
                    if (hoverInterval) {
                        clearInterval(hoverInterval);
                        hoverInterval = null;
                    }
                    
                    hoverTarget = el;
                    hoverProgress = 0;
                    
                    window.parent.postMessage({
                        type: 'hover-show',
                        x: x,
                        y: y
                    }, '*');
                    
                    const step = 100 / (HOVER_DELAY / 16);
                    hoverInterval = setInterval(() => {
                        hoverProgress += step;
                        
                        window.parent.postMessage({
                            type: 'hover-progress',
                            progress: Math.min(100, hoverProgress)
                        }, '*');
                        
                        if (hoverProgress >= 100) {
                            clearInterval(hoverInterval);
                            hoverInterval = null;
                            
                            window.parent.postMessage({
                                type: 'hover-click',
                                x: x,
                                y: y
                            }, '*');
                            
                            try {
                                const clickEvent = new MouseEvent('click', {
                                    view: window,
                                    bubbles: true,
                                    cancelable: true,
                                    clientX: x,
                                    clientY: y
                                });
                                hoverTarget.dispatchEvent(clickEvent);
                                if (typeof hoverTarget.onclick === 'function') {
                                    hoverTarget.onclick.call(hoverTarget, clickEvent);
                                }
                            } catch (err) {
                                console.log('Hover Click error:', err);
                            }
                            
                            hoverTarget = null;
                            hoverProgress = 0;
                            
                            setTimeout(() => {
                                window.parent.postMessage({ type: 'hover-done' }, '*');
                            }, 100);
                        }
                    }, 16);
                } else if (!clickable && hoverTarget) {
                    if (hoverInterval) {
                        clearInterval(hoverInterval);
                        hoverInterval = null;
                    }
                    hoverTarget = null;
                    hoverProgress = 0;
                    window.parent.postMessage({ type: 'hover-cancel' }, '*');
                }
            });
            
            document.addEventListener('mouseleave', () => {
                if (hoverInterval) {
                    clearInterval(hoverInterval);
                    hoverInterval = null;
                }
                hoverTarget = null;
                hoverProgress = 0;
                window.parent.postMessage({ type: 'hover-cancel' }, '*');
            });
            
            console.log('🖱️ Hover Click инжектирован в webview (включён: ${enabled})');
        })();
    `;
    
    try {
        webview.executeJavaScript(script).catch(() => {});
    } catch (err) {
        console.log('Hover Click инжект ошибка:', err);
    }
}

// ============================================================
// ОБРАБОТЧИК СООБЩЕНИЙ ИЗ WEBVIEW
// ============================================================

window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data) return;
    
    switch(data.type) {
        case 'hover-position':
            if (hoverClickRing) {
                updateHoverRingPosition(data.x, data.y);
                if (data.element && !hoverClickRing.classList.contains('visible')) {
                    showHoverRing(true);
                } else if (!data.element) {
                    showHoverRing(false);
                }
            }
            break;
            
        case 'hover-show':
            if (hoverClickRing) {
                updateHoverRingPosition(data.x, data.y);
                showHoverRing(true);
                updateHoverRingProgress(0);
            }
            break;
            
        case 'hover-progress':
            if (hoverClickRing) {
                updateHoverRingProgress(data.progress || 0);
            }
            break;
            
        case 'hover-click':
            showClickFlash(data.x, data.y);
            setTimeout(() => {
                showHoverRing(false);
            }, 300);
            break;
            
        case 'hover-cancel':
            showHoverRing(false);
            break;
            
        case 'hover-done':
            setTimeout(() => {
                showHoverRing(false);
            }, 300);
            break;
    }
});

// ============================================================
// ОБРАБОТЧИКИ МЫШИ В ОСНОВНОМ ОКНЕ
// ============================================================

document.addEventListener('mousemove', (e) => {
    if (!hoverClickEnabled) return;
    
    const x = e.clientX;
    const y = e.clientY;
    
    if (hoverClickRing) {
        updateHoverRingPosition(x, y);
    }
    
    const element = document.elementFromPoint(x, y);
    
    if (element !== hoverClickTarget) {
        stopHoverClick();
        
        if (isClickableElement(element)) {
            startHoverClick(element, x, y);
        }
    }
});

document.addEventListener('mouseleave', () => {
    if (hoverClickEnabled) {
        stopHoverClick();
    }
});

// ============================================================
// ОТПРАВКА СТАТУСА ВО ВСЕ WEBVIEW
// ============================================================

function sendHoverStatusToAllWebviews(enabled) {
    document.querySelectorAll('webview').forEach(wv => {
        try {
            wv.executeJavaScript(`
                window.postMessage({ type: 'hover-status', enabled: ${enabled} }, '*');
            `).catch(() => {});
        } catch(e) {}
    });
}

// ============================================================
// ПЕРЕКЛЮЧЕНИЕ HOVER CLICK
// ============================================================

function toggleHoverClick() {
    hoverClickEnabled = !hoverClickEnabled;
    const btn = document.getElementById('hoverClickBtn');
    
    if (hoverClickEnabled) {
        btn.classList.add('active');
        btn.title = _t('js.hover_click_vkl');
        createHoverRing();
        showToast(_t('js.hover_click_vklyuchen_navedi_i_klikn'), 'success');
        sendHoverStatusToAllWebviews(true);
    } else {
        btn.classList.remove('active');
        btn.title = _t('js.navedi_i_klikni');
        stopHoverClick();
        showHoverRing(false);
        showToast(_t('js.hover_click_vyklyuchen'), 'info');
        sendHoverStatusToAllWebviews(false);
    }
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================

// ============================================================
// HOVER-АКТИВАЦИЯ САМОЙ КНОПКИ 🖱️ (задержка 1.5 сек)
// ============================================================

const HOVER_BTN_DELAY = 1500; // мс удержания на кнопке
let hoverBtnTimer = null;
let hoverBtnProgress = 0;
let hoverBtnInterval = null;
let hoverBtnRing = null;
let hoverBtnIsArmed = false; // уже сработало при текущем наведении

function createHoverBtnRing() {
    if (document.getElementById('hoverBtnRing')) {
        hoverBtnRing = document.getElementById('hoverBtnRing');
        return;
    }
    const ring = document.createElement('div');
    ring.id = 'hoverBtnRing';
    ring.className = 'hover-btn-ring';
    ring.innerHTML = `<svg viewBox="0 0 60 60">
        <circle class="hover-btn-ring-bg" cx="30" cy="30" r="26"></circle>
        <circle class="hover-btn-ring-fg" cx="30" cy="30" r="26"></circle>
    </svg>`;
    document.body.appendChild(ring);
    hoverBtnRing = ring;
}

function showHoverBtnRing(show) {
    if (!hoverBtnRing) return;
    if (show) hoverBtnRing.classList.add('visible');
    else hoverBtnRing.classList.remove('visible');
}

function updateHoverBtnRing(progress) {
    if (!hoverBtnRing) return;
    const fg = hoverBtnRing.querySelector('.hover-btn-ring-fg');
    if (!fg) return;
    const circumference = 2 * Math.PI * 26; // r=26
    const offset = circumference * (1 - progress / 100);
    fg.style.strokeDashoffset = offset;
}

function startHoverBtnActivation() {
    if (hoverBtnIsArmed) return; // уже сработало за это наведение
    if (hoverBtnInterval) return; // уже идёт отсчёт

    const btn = document.getElementById('hoverClickBtn');
    if (!btn) return;

    createHoverBtnRing();
    const rect = btn.getBoundingClientRect();
    hoverBtnRing.style.left = (rect.left + rect.width / 2) + 'px';
    hoverBtnRing.style.top  = (rect.top  + rect.height / 2) + 'px';
    // масштаб под размер кнопки
    const size = Math.max(rect.width, rect.height) + 14;
    hoverBtnRing.style.width = size + 'px';
    hoverBtnRing.style.height = size + 'px';

    hoverBtnProgress = 0;
    updateHoverBtnRing(0);
    showHoverBtnRing(true);

    const step = 100 / (HOVER_BTN_DELAY / 16);
    hoverBtnInterval = setInterval(() => {
        hoverBtnProgress += step;
        updateHoverBtnRing(Math.min(100, hoverBtnProgress));

        if (hoverBtnProgress >= 100) {
            clearInterval(hoverBtnInterval);
            hoverBtnInterval = null;

            hoverBtnIsArmed = true;

            // Вспышка
            hoverBtnRing.classList.add('fired');
            setTimeout(() => hoverBtnRing && hoverBtnRing.classList.remove('fired'), 400);

            // Вызываем активацию
            toggleHoverClick();

            // Прячем кольцо через маленькую паузу
            setTimeout(() => showHoverBtnRing(false), 350);
        }
    }, 16);
}

function cancelHoverBtnActivation() {
    if (hoverBtnInterval) {
        clearInterval(hoverBtnInterval);
        hoverBtnInterval = null;
    }
    hoverBtnProgress = 0;
    updateHoverBtnRing(0);
    showHoverBtnRing(false);
    hoverBtnIsArmed = false;
}

document.addEventListener('DOMContentLoaded', () => {
    const hoverBtn = document.getElementById('hoverClickBtn');
    if (hoverBtn) {
        hoverBtn.addEventListener('mouseenter', startHoverBtnActivation);
        hoverBtn.addEventListener('mouseleave', cancelHoverBtnActivation);

        // Клик — только для ВЫКЛЮЧЕНИЯ (если включено), чтобы не ждать 1.5 сек
        hoverBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hoverClickEnabled) {
                toggleHoverClick();
                cancelHoverBtnActivation();
            }
        });
    }

    // ... остальной код инициализации без изменений
    setTimeout(() => {
        document.querySelectorAll('webview').forEach(wv => {
            injectHoverClickIntoWebview(wv, false);
        });
    }, 500);
    
    setTimeout(() => {
        sendHoverStatusToAllWebviews(false);
        console.log('🖱️ Hover Click принудительно выключен во всех webview');
    }, 1000);
});

// ============================================================
// ПЕРЕХВАТ СОЗДАНИЯ WEBVIEW
// ============================================================

const originalCreateElement = document.createElement.bind(document);
document.createElement = function(tagName) {
    const element = originalCreateElement(tagName);
    if (tagName === 'webview') {
        setTimeout(() => {
            injectHoverClickIntoWebview(element, false); // ← false = выключен
        }, 200);
        element.addEventListener('dom-ready', () => {
            injectHoverClickIntoWebview(element, false);
            // Отправляем статус выключения
            try {
                element.executeJavaScript(`
                    window.postMessage({ type: 'hover-status', enabled: false }, '*');
                `).catch(() => {});
            } catch(e) {}
        });
    }
    return element;
};

// ============================================================
// ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ
// ============================================================

window.toggleHoverClick = toggleHoverClick;

console.log('🖱️ Hover Click загружен! (по умолчанию ВЫКЛЮЧЕН)');
console.log('📌 Включи: toggleHoverClick()');
console.log('📌 Или наведи на кнопку 🖱️ в сайдбаре');






































































































































































































































































































// ============================================================
// ПОЛНАЯ СИСТЕМА ГОРЯЧИХ КЛАВИШ (РАБОТАЕТ СО ВСЕМИ КЛАВИШАМИ)
// ============================================================

// Хранилище
let hotkeys = {};
let rendererHotkeys = {}; // Клавиши, обрабатываемые в renderer
let pressedKeys = new Set();

// Дефолтные клавиши
const DEFAULT_HOTKEYS = {
    playpause: 'Control+Shift+Space',
    next: 'Control+Shift+ArrowRight',
    prev: 'Control+Shift+ArrowLeft',
    stop: 'Control+Shift+Backspace',
    volumeup: 'Control+Shift+ArrowUp',
    volumedown: 'Control+Shift+ArrowDown'
};

// ============================================================
// НОРМАЛИЗАЦИЯ КЛАВИШ
// ============================================================

function normalizeKeyForBinding(event) {
    const code = event.code;
    const key = event.key;
    
    // Numpad
    if (code.startsWith('Numpad')) return code;
    
    // Стрелки и специальные
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
         'Space', 'Tab', 'Escape', 'Enter', 'Backspace',
         'Delete', 'Insert', 'Home', 'End', 'PageUp', 'PageDown',
         'CapsLock', 'NumLock', 'ScrollLock', 'PrintScreen',
         'Pause', 'ContextMenu'].includes(code)) {
        return code;
    }
    
    // F-клавиши
    if (code.startsWith('F') && code.length <= 3) return code;
    
    // Медиа-клавиши
    if (code.startsWith('Media')) return code;
    
    // Volume
    if (['VolumeUp', 'VolumeDown', 'VolumeMute'].includes(code)) return code;
    
    // Буквы и цифры
    if (key && key.length === 1) {
        if (/[a-zA-Z0-9]/.test(key)) return key.toUpperCase();
        return key;
    }
    
    return key || code;
}

function getBindingFromEvent(event) {
    const keys = [];
    
    if (event.ctrlKey) keys.push('Control');
    if (event.altKey) keys.push('Alt');
    if (event.shiftKey) keys.push('Shift');
    if (event.metaKey) keys.push('Meta');
    
    const mainKey = normalizeKeyForBinding(event);
    if (mainKey && !['Control', 'Alt', 'Shift', 'Meta'].includes(mainKey)) {
        keys.push(mainKey);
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
    
    return keys.join('+');
}

// ============================================================
// ПРОВЕРКА КОМБИНАЦИИ
// ============================================================

function checkBinding(binding) {
    if (!binding) return false;
    
    const parts = binding.split('+');
    const currentKeys = Array.from(pressedKeys);
    
    // Проверяем модификаторы
    const mods = ['Control', 'Alt', 'Shift', 'Meta'];
    for (const mod of mods) {
        const hasMod = parts.includes(mod);
        const isPressed = currentKeys.includes(mod);
        if (hasMod !== isPressed) return false;
    }
    
    // Проверяем основную клавишу
    const mainKeys = parts.filter(p => !mods.includes(p));
    if (mainKeys.length === 0) return false;
    
    // Проверяем все основные клавиши
    for (const mainKey of mainKeys) {
        if (!currentKeys.includes(mainKey)) return false;
    }
    
    return true;
}

// ============================================================
// ОБРАБОТЧИКИ СОБЫТИЙ
// ============================================================

document.addEventListener('keydown', (e) => {
    // Игнорируем если ввод в поле
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
        return;
    }
    
    // Получаем комбинацию
    const keys = [];
    if (e.ctrlKey) keys.push('Control');
    if (e.altKey) keys.push('Alt');
    if (e.shiftKey) keys.push('Shift');
    if (e.metaKey) keys.push('Meta');
    
    let mainKey = e.key;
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
    if (mainKey.length === 1 && /[a-zA-Z0-9]/.test(mainKey)) {
        mainKey = mainKey.toUpperCase();
    }
    
    if (!['Control', 'Alt', 'Shift', 'Meta'].includes(mainKey)) {
        keys.push(mainKey);
    }
    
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
    
    // Проверяем наши hotkeys
    if (window._rendererHotkeys) {
        for (const [action, hotkeyBinding] of Object.entries(window._rendererHotkeys)) {
            if (hotkeyBinding === binding) {
                console.log(`🔔 Renderer клавиша: ${action} (${binding})`);
                e.preventDefault();
                e.stopPropagation();
                
                // Вызываем обработчик
                if (window._hotkeyActions && window._hotkeyActions[action]) {
                    window._hotkeyActions[action]();
                }
                
                // Отправляем в main
                if (window.electronAPI && window.electronAPI.sendHotkeyAction) {
                    window.electronAPI.sendHotkeyAction(action);
                }
                break;
            }
        }
    }
});

window._rendererHotkeys = {};

document.addEventListener('keyup', (e) => {
    const keyName = normalizeKeyForBinding(e);
    pressedKeys.delete(keyName);
    if (!e.ctrlKey) pressedKeys.delete('Control');
    if (!e.altKey) pressedKeys.delete('Alt');
    if (!e.shiftKey) pressedKeys.delete('Shift');
    if (!e.metaKey) pressedKeys.delete('Meta');
});

// ============================================================
// РЕГИСТРАЦИЯ КЛАВИШ
// ============================================================

function registerRendererHotkey(action, binding) {
    if (!binding || binding === '') return;
    console.log(`📥 Регистрация в renderer: ${action} → ${binding}`);
    window._rendererHotkeys[action] = binding;
}


function loadHotkeys() {
    const saved = localStorage.getItem('hotkeys');
    if (saved) {
        try {
            hotkeys = JSON.parse(saved);
            for (const [key, value] of Object.entries(DEFAULT_HOTKEYS)) {
                if (!hotkeys[key]) hotkeys[key] = value;
            }
        } catch (e) {
            hotkeys = { ...DEFAULT_HOTKEYS };
        }
    } else {
        hotkeys = { ...DEFAULT_HOTKEYS };
    }
    localStorage.setItem('hotkeys', JSON.stringify(hotkeys));
    
    // Регистрируем ВСЕ клавиши в renderer (включая поддерживаемые)
    for (const [action, binding] of Object.entries(hotkeys)) {
        registerRendererHotkey(action, binding);
    }
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.updateHotkeys) {
        window.electronAPI.updateHotkeys(hotkeys);
    }
    
    return hotkeys;
}

function saveHotkey(action, binding) {
    hotkeys[action] = binding;
    localStorage.setItem('hotkeys', JSON.stringify(hotkeys));
    
    // Регистрируем в renderer
    registerRendererHotkey(action, binding);
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.updateHotkeys) {
        window.electronAPI.updateHotkeys(hotkeys);
    }
    
    // Обновляем UI
    updateHotkeysUI();
}

// ============================================================
// UI
// ============================================================

function updateHotkeysUI() {
    const mapping = {
        playpause: 'hotkeyPlayPause',
        next: 'hotkeyNext',
        prev: 'hotkeyPrev',
        stop: 'hotkeyStop',
        volumeup: 'hotkeyVolumeup',
        volumedown: 'hotkeyVolumedown'
    };
    
    for (const [action, inputId] of Object.entries(mapping)) {
        const input = document.getElementById(inputId);
        if (input && hotkeys[action]) {
            input.value = hotkeys[action];
            input.readOnly = true;
        }
    }
}

async function startKeyCapture(action, inputElement) {
    inputElement.value = _t('js.nazhmi');
    inputElement.style.opacity = '0.6';
    inputElement.style.color = 'var(--accent-color)';
    inputElement.focus();
    
    return new Promise((resolve) => {
        let captured = false;
        let timer = null;
        let lastBinding = '';
        
        const onKeyDown = (e) => {
            if (e.key === 'Control' || e.key === 'Alt' || e.key === 'Shift' || e.key === 'Meta') {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            
            const binding = getBindingFromEvent(e);
            if (binding) {
                lastBinding = binding;
                inputElement.value = binding;
            }
        };
        
        const onKeyUp = (e) => {
            if (e.key === 'Control' || e.key === 'Alt' || e.key === 'Shift' || e.key === 'Meta') {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            
            let binding = getBindingFromEvent(e);
            if (!binding) binding = lastBinding;
            if (!binding) binding = 'Control+Space';
            
            cleanup();
            resolve(binding);
        };
        
        const cleanup = () => {
            if (timer) clearTimeout(timer);
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('keyup', onKeyUp);
            captured = true;
        };
        
        timer = setTimeout(() => {
            if (!captured) {
                cleanup();
                resolve(lastBinding || hotkeys[action] || DEFAULT_HOTKEYS[action]);
            }
        }, 5000);
        
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('keyup', onKeyUp);
    });
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================

function initHotkeysUI() {
    console.log('🎮 Инициализация горячих клавиш...');
    
    loadHotkeys();
    updateHotkeysUI();
    
    // Обработчики кнопок
    document.querySelectorAll('.hotkey-change-btn').forEach(btn => {
        btn.addEventListener('click', async function() {
            const action = this.dataset.action;
            const mapping = {
                playpause: 'hotkeyPlayPause',
                next: 'hotkeyNext',
                prev: 'hotkeyPrev',
                stop: 'hotkeyStop',
                volumeup: 'hotkeyVolumeup',
                volumedown: 'hotkeyVolumedown'
            };
            
            const input = document.getElementById(mapping[action]);
            if (!input) return;
            
            const binding = await startKeyCapture(action, input);
            input.value = binding;
            input.style.opacity = '1';
            input.style.color = '';
            
            saveHotkey(action, binding);
            showToast(`✅ ${action}: ${binding}`, 'success');
        });
    });
    
    // Кнопка сброса
    document.getElementById('resetHotkeysBtn')?.addEventListener('click', () => {
        for (const [action, value] of Object.entries(DEFAULT_HOTKEYS)) {
            hotkeys[action] = value;
            registerRendererHotkey(action, value);
        }
        localStorage.setItem('hotkeys', JSON.stringify(hotkeys));
        updateHotkeysUI();
        
        if (window.electronAPI && window.electronAPI.updateHotkeys) {
            window.electronAPI.updateHotkeys(hotkeys);
        }
        
        showToast(_t('js.goryachie_klavishi_sbrosheny'), 'success');
    });
}

// ============================================================
// ОБРАБОТЧИК ИЗ MAIN ДЛЯ RENDERER КЛАВИШ
// ============================================================

if (window.electronAPI && window.electronAPI.on) {
    window.electronAPI.on('register-fallback-hotkey', (event, data) => {
        console.log(`📥 Получена fallback клавиша: ${data.action} → ${data.binding}`);
        registerRendererHotkey(data.action, data.binding);
    });
    
    window.electronAPI.on('load-hotkeys', (event, hotkeys) => {
        console.log('📥 Загружены hotkeys из main:', hotkeys);
        for (const [action, binding] of Object.entries(hotkeys)) {
            registerRendererHotkey(action, binding);
        }
    });
}

// ============================================================
// ЗАПУСК
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initHotkeysUI, 500);
});

console.log('🎮 Система горячих клавиш (renderer) инициализирована');
console.log('🎮 Поддерживаются: стрелки, Numpad, медиа-клавиши, Volume');


























// ============================================================
// ПРОВЕРКА ОБНОВЛЕНИЙ (С УМНЫМ ИГНОРИРОВАНИЕМ)
// ============================================================

const WORKER_URL_1 = 'https://tips-proxy.170610maksim.workers.dev';

// Функция получения игнорируемой версии
function getIgnoredUpdateVersion() {
    return localStorage.getItem('ignoredUpdateVersion') || null;
}

// Функция сохранения игнорируемой версии
function setIgnoredUpdateVersion(version) {
    if (version) {
        localStorage.setItem('ignoredUpdateVersion', version);
    } else {
        localStorage.removeItem('ignoredUpdateVersion');
    }
}

// Функция проверки, нужно ли игнорировать это обновление
function shouldIgnoreUpdate(latestVersion) {
    const ignoredVersion = getIgnoredUpdateVersion();
    if (!ignoredVersion) return false;
    
    // Игнорируем ТОЛЬКО если версия совпадает с той, которую пользователь проигнорировал
    return ignoredVersion === latestVersion;
}

async function checkForUpdates(manual = false) {
    const ignoredVersion = getIgnoredUpdateVersion();
    
    try {
        const response = await fetch(`${WORKER_URL_1}/check-update?version=${APP_VERSION}&lang=${encodeURIComponent(I18N.tag)}`);
        const data = await response.json();
        
        if (data.updateAvailable) {
            const latestVersion = data.latestVersion;
            
            // Если версия проигнорирована — не показываем модалку при АВТО-проверке
            if (shouldIgnoreUpdate(latestVersion) && !manual) {
                console.log(`🔇 Версия ${latestVersion} проигнорирована пользователем`);
                return;
            }
            
            console.log(`🆕 Доступна новая версия: ${latestVersion} (текущая: ${APP_VERSION})`);
            showUpdateModal(data);
        } else {
            console.log(`✅ У вас актуальная версия (${APP_VERSION})`);
            
            // Показываем тост только при ручной проверке (не при автопроверке при старте)
            if (manual) {
                showToast(_t('js.u_vas_poslednyaya_versiya_v_0', APP_VERSION), 'success');
            }
        }
    } catch (err) {
        console.log('⚠️ Ошибка проверки обновлений:', err);
        
        if (manual) {
            showToast(_t('js.ne_udalos_proverit_obnovleniya_prove'), 'error');
        }
    }
}

// === МОДАЛЬНОЕ ОКНО (ИСПРАВЛЕННОЕ) ===
function showUpdateModal(data) {
    if (document.getElementById('updateModal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'updateModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 20px;
            padding: 30px;
            max-width: 420px;
            width: 90%;
            position: relative;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
        ">
            <button id="updateModalClose" style="
                position: absolute;
                top: 12px;
                right: 16px;
                background: none;
                border: none;
                color: #666;
                font-size: 24px;
                cursor: pointer;
                transition: color 0.2s;
                padding: 4px 8px;
                border-radius: 8px;
            " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 48px; margin-bottom: 8px;"><i class="ic ic-sparkles"></i></div>
                <h2 style="font-size: 24px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${_t('js.dostupno_obnovlenie')}
                </h2>
                <p style="color: var(--text-secondary, #999); font-size: 14px; margin-top: 4px;">
                    MusicHub v${data.latestVersion}
                </p>
                <p style="color: #666; font-size: 12px; margin-top: 2px;">
                    ${_t('js.vypuscheno')} ${data.releaseDate}
                </p>
            </div>
            
            <div style="
                background: rgba(255,255,255,0.03);
                border-radius: 12px;
                padding: 16px;
                margin-bottom: 20px;
                max-height: 200px;
                overflow-y: auto;
            ">
                <p style="font-size: 13px; font-weight: 600; color: var(--text-secondary, #999); margin-bottom: 8px;">
                    ${_t('js.chto_novogo')}
                </p>
                ${data.releaseNotes.map(note => `
                    <div style="
                        display: flex;
                        align-items: flex-start;
                        gap: 8px;
                        padding: 4px 0;
                        font-size: 13px;
                        color: var(--text-primary, #fff);
                    ">
                        <span style="color: var(--accent-color, #1DB954);">•</span>
                        <span>${note}</span>
                    </div>
                `).join('')}
            </div>
            
            <div id="updateProgressWrap" style="display:none; margin-bottom:16px;">
                <div id="updateProgressLabel" style="font-size:13px; color:var(--text-secondary,#999); margin-bottom:8px; text-align:center;"></div>
                <div style="height:8px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden;">
                    <div id="updateProgressBar" style="height:100%; width:0%; background:var(--accent-color,#1DB954); border-radius:99px; transition:width .2s ease;"></div>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px;">
                <button id="updateDownloadBtn" style="
                    display: block;
                    width: 100%;
                    text-align: center;
                    background: var(--accent-color, #1DB954);
                    color: #000;
                    padding: 14px;
                    border-radius: 12px;
                    border: none;
                    font-weight: 600;
                    font-size: 16px;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                " onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                    ${_t('js.skachat_obnovlenie')}
                </button>
                
                <button id="updateDontShowBtn" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 13px;
                    cursor: pointer;
                    padding: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#999'" onmouseout="this.style.color='#666'">
                    ${_t('js.ne_napominat_ob_etoy_versii')}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Обработчики
    document.getElementById('updateModalClose').addEventListener('click', () => {
        if (modal._downloading) return;
        modal.remove();
    });
    
    document.getElementById('updateDownloadBtn').addEventListener('click', async () => {
        const btn = document.getElementById('updateDownloadBtn');
        const wrap = document.getElementById('updateProgressWrap');
        const bar = document.getElementById('updateProgressBar');
        const label = document.getElementById('updateProgressLabel');
        const api = window.electronAPI;
        if (!api || !api.downloadAndInstallUpdate) {
            // Старый preload без IPC: прежнее поведение
            if (api && api.openExternal) api.openExternal(data.downloadUrl);
            else window.open(data.downloadUrl, '_blank');
            modal.remove();
            return;
        }
        modal._downloading = true;
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.style.pointerEvents = 'none';
        if (wrap) wrap.style.display = 'block';
        if (label) label.textContent = _t('js.zagruzka_obnovleniya');
        const fmtMB = (b) => (b / 1048576).toFixed(1);
        let offProgress = null;
        if (typeof api.onUpdateProgress === 'function') {
            api.onUpdateProgress((p) => {
                if (!p) return;
                if (p.type === 'downloading') {
                    if (bar) bar.style.width = (p.percent || 0) + '%';
                    if (label) label.textContent = p.total > 0
                        ? _t('js.obnovlenie_zagruzheno', fmtMB(p.received || 0), fmtMB(p.total))
                        : _t('js.zagruzka_obnovleniya') + ' ' + fmtMB(p.received || 0) + ' MB';
                } else if (p.type === 'installing') {
                    if (bar) bar.style.width = '100%';
                    if (label) label.textContent = _t('js.ustanovka_obnovleniya');
                }
            });
        }
        try {
            const res = await api.downloadAndInstallUpdate(data.downloadUrl, data.latestVersion);
            if (res && res.success) {
                if (label) label.textContent = _t('js.obnovlenie_gotovo_ustanovka');
                if (bar) bar.style.width = '100%';
                // main запустил установщик и сам закроет приложение
                return;
            }
            if (res && res.fallbackOpened) {
                showToast(_t('js.ne_udalos_obnovlenie'), 'info');
                modal.remove();
                return;
            }
            throw new Error((res && res.error) || 'update-failed');
        } catch (e) {
            console.warn('[UPDATE] auto-update failed, fallback to browser:', e);
            modal._downloading = false;
            if (wrap) wrap.style.display = 'none';
            btn.disabled = false;
            btn.style.opacity = '';
            btn.style.pointerEvents = '';
            if (api.openExternal) api.openExternal(data.downloadUrl);
            else window.open(data.downloadUrl, '_blank');
            modal.remove();
        }
    });
    
    // === ИСПРАВЛЕННАЯ КНОПКА "НЕ НАПОМИНАТЬ" ===
    document.getElementById('updateDontShowBtn').addEventListener('click', () => {
        // Сохраняем КОНКРЕТНУЮ версию, которую пользователь проигнорировал
        setIgnoredUpdateVersion(data.latestVersion);
        modal.remove();
        showToast(_t('js.uvedomleniya_o_versii_0_otklyucheny', data.latestVersion), 'info');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// === ЗАПУСК ПРОВЕРКИ ===
setTimeout(() => {
    checkForUpdates();
}, 3000);

// Для консоли
window.checkForUpdates = checkForUpdates;

console.log(`🔄 MusicHub v${APP_VERSION}`);
console.log('📱 Для проверки обновлений: checkForUpdates()');



// Принудительная проверка (сбрасываем игнор, если пользователь хочет проверить вручную)
window.forceCheckUpdates = function() {
    setIgnoredUpdateVersion(null);  // сбрасываем "не напоминать"
    checkForUpdates(true);           // true = ручная проверка (тосты включены)
};










// ============================================================
// НАСТРОЙКИ — ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК + ПОИСК
// ============================================================
(function initSettingsTabs() {
    function activateTab(tabId) {
        document.querySelectorAll('.settings-nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabId);
        });
        // Прокручиваем контент наверх
        const content = document.getElementById('settingsContent');
        if (content) content.scrollTop = 0;
    }

    document.querySelectorAll('.settings-nav-item').forEach(btn => {
        btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    // Поиск
    const searchInput = document.getElementById('settingsSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();

            if (!q) {
                // Показать только активный таб, вернуть все карточки
                document.querySelectorAll('.settings-tab').forEach(tab => {
                    tab.style.display = '';
                    tab.querySelectorAll('.settings-card').forEach(c => c.style.display = '');
                });
                // Вернуть активную вкладку
                const active = document.querySelector('.settings-nav-item.active');
                if (active) activateTab(active.dataset.tab);
                return;
            }

            // Показываем ВСЕ табы, но прячем карточки, где нет совпадений
            document.querySelectorAll('.settings-tab').forEach(tab => {
                let anyVisible = false;
                tab.querySelectorAll('.settings-card').forEach(card => {
                    const match = card.textContent.toLowerCase().includes(q);
                    card.style.display = match ? '' : 'none';
                    if (match) anyVisible = true;
                });
                tab.style.display = anyVisible ? 'flex' : 'none';
                tab.classList.toggle('active', anyVisible);
            });
        });

        // Enter — сброс поиска
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
            }
        });
    }
})();































// ============================================================
// ПОИСК В YOUTUBE MUSIC ЧЕРЕЗ NEUROСЕТЬ
// ============================================================

// Функция поиска (может вызываться из AI или вручную)
/**
 * Поиск трека/исполнителя в музыкальном сервисе.
 * Приоритет:
 *   1. YouTube Music (если активен) — основной
 *   2. Текущий активный сервис (soundcloud / vk / yandex / custom)
 *   3. Если ничего не активно — временный webview с YouTube Music
 */
function searchYoutubeMusic(query) {
    if (!query || query.trim() === '') {
        showToast(_t('js.vvedite_zapros_dlya_poiska'), 'error');
        return;
    }

    const q = query.trim();
    const encoded = encodeURIComponent(q);
    const doubleEncoded = encodeURIComponent(encoded); // для VK

    console.log(`🔍 Поиск: "${q}"`);

    // === 1. Проверяем YouTube Music ===
    const ytBtn = document.getElementById('btn-youtube');
    const activeWv = document.querySelector('webview.active');

    if (activeWv && activeWv.id === 'youtube') {
        // Уже на YouTube — просто грузим поиск
        safeLoadURL(activeWv, `https://music.youtube.com/search?q=${encoded}`);
        showToast(_t('js.poisk_0', q), 'success');
        return;
    }

    if (ytBtn && activeServices.includes('youtube')) {
        // YouTube активен в сервисах — переключаемся и грузим
        sw('youtube', ytBtn);
        setTimeout(() => {
            const wv = document.querySelector('webview.active');
            if (wv && wv.id === 'youtube') {
                safeLoadURL(wv, `https://music.youtube.com/search?q=${encoded}`);
                showToast(_t('js.poisk_0', q), 'success');
            }
        }, 500);
        return;
    }

    // === 2. YouTube нет — используем текущий активный сервис ===
    if (activeWv && activeWv.id) {
        const serviceId = activeWv.id;

        // Карта URL-шаблонов для каждого сервиса
        const searchUrls = {
            'soundcloud':    `https://soundcloud.com/search?q=${encoded}`,
            'vk':            `https://vk.ru/audio?q=${doubleEncoded}`,       // двойное кодирование
            'yandex':        `https://music.yandex.ru/search?text=${encoded}`,
            'apple music':   `https://music.apple.com/search?term=${encoded}`,
        };

        // Кастомные сайты (custom_N)
        if (serviceId.startsWith('custom_')) {
            const idx = parseInt(serviceId.split('_')[1]);
            const site = customSites[idx];
            if (site && site.url) {
                try {
                    const base = new URL(site.url);
                    // Пытаемся угадать поиск: /search?q=
                    const searchUrl = `${base.origin}/search?q=${encoded}`;
                    safeLoadURL(activeWv, searchUrl);
                    showToast(_t('js.poisk_0_na_1', q, base.hostname), 'success');
                    return;
                } catch (e) {}
            }
        }

        if (searchUrls[serviceId]) {
            safeLoadURL(activeWv, searchUrls[serviceId]);
            const svc = services.find(s => s.id === serviceId);
            showToast(_t('js.poisk_0_v_1', q, svc?.name || serviceId), 'success');
            return;
        }
    }

    // === 3. Fallback: ничего не активно — временный webview с YouTube Music ===
    console.log('🔍 Нет активного сервиса — открываю temp webview');
    openInTempWebview(`https://music.youtube.com/search?q=${encoded}`);
    showToast(_t('js.poisk_0', q), 'success');
}

// Обработка команд от AI
function parseSearchCommand(text) {
    // Проверяем разные форматы
    const patterns = [
        /🔍\[SEARCH:(.+?)\]/,           // 🔍[SEARCH:запрос]
        /🔍\[SEARCH:(.+?)\]/i,           // 🔍[search:запрос]
        /поищи?\s+["']?(.+?)["']?/i,     // "поищи Shape of You"
        /найди\s+["']?(.+?)["']?/i,      // "найди Shape of You"
        /ищи\s+["']?(.+?)["']?/i,        // "ищи Shape of You"
    ];
    
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const query = match[1].trim();
            if (query) {
                return query;
            }
        }
    }
    
    return null;
}

// Модифицируем обработчик AI ответа
const originalHandleAIResponse = handleAIResponse;
handleAIResponse = function(text) {
    // Проверяем поисковую команду
    const searchQuery = parseSearchCommand(text);
    if (searchQuery) {
        // Выполняем поиск
        searchYoutubeMusic(searchQuery);
        
        // Возвращаем красивый ответ
        return _t('js.ischu_0_v_youtube_music', searchQuery);
    }
    
    // Если нет поиска - используем старую логику
    if (originalHandleAIResponse) {
        return originalHandleAIResponse(text);
    }
    
    return text;
};



// Глобальная функция для консоли
window.searchYoutubeMusic = searchYoutubeMusic;

console.log('🎵 Поиск в YouTube Music через нейросеть готов!');
console.log('📝 Используйте: searchYoutubeMusic("Shape of You")');
console.log('🧠 В чате: "найди Shape of You" или "🔍[SEARCH:Shape of You]"');
































let mediaWs = null;
let mediaStatusConnected = false;

function connectMediaStatus() {
    try {
        mediaWs = new WebSocket('ws://localhost:9876/audio-stream');
        
        mediaWs.onopen = () => {
            console.log('✅ Подключен к статусу плеера (C#)');
            mediaStatusConnected = true;
            
            // Запрашиваем текущий статус
            mediaWs.send(JSON.stringify({ command: 'sync_status' }));
        };
        
        mediaWs.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                
                if (data.type === 'media_status') {
                    // Обновляем UI
                    const titleEl = document.getElementById('homeTrackTitle');
                    const artistEl = document.getElementById('homeTrackArtist');
                    const playBtn = document.getElementById('mediaPlayBtn');
                    
                    if (titleEl) titleEl.textContent = data.data.title || _t('js.ne_igraet');
                    if (artistEl) artistEl.textContent = data.data.artist || '—';
                    
                    // Обновляем состояние Play/Pause
                    if (data.data.isPlaying !== undefined) {
                        isMediaPlaying = data.data.isPlaying;
                        updatePlayButton(data.data.isPlaying);
                    }
                    
                    // Отправляем статус на мобильный сервер
                    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
                        window.electronAPI.sendMobileStatus({
                            title: data.data.title || _t('js.ne_igraet'),
                            artist: data.data.artist || '—',
                            isPlaying: data.data.isPlaying || false,
                            progress: data.data.progress || 0,
                            duration: data.data.duration || 0
                        });
                    }
                }
            } catch (e) {
                // Игнорируем ошибки парсинга
            }
        };
        
        mediaWs.onclose = () => {
            console.log('❌ Отключен от статуса плеера');
            mediaStatusConnected = false;
            setTimeout(connectMediaStatus, 3000);
        };
        
        mediaWs.onerror = () => {
            // Ошибка соединения
        };
    } catch (e) {
        console.log('⚠️ Ошибка подключения к статусу плеера:', e);
    }
}

// Запускаем подключение
// GSMTC watcher already supplies metadata; this endpoint sends PCM, not media_status.


// ============================================================
// ОПРЕДЕЛЕНИЕ PLAY/PAUSE ПО АУДИОДАННЫМ ОТ C#
// ============================================================

function getPacketPeak(buffer) {
    if (buffer.byteLength <= 4) return 0;
    const pcmLen = new DataView(buffer).getInt32(0, true);
    if (pcmLen <= 4) return 0;
    const count = Math.min(pcmLen >> 1, (buffer.byteLength - 4) >> 1);
    const samples = new Int16Array(buffer, 4, count);
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
        const v = samples[i] < 0 ? -samples[i] : samples[i];
        if (v > peak) peak = v;
    }
    return peak;
}

function connectToAudioStream() {
    try {
        audioWs = new WebSocket('ws://localhost:9876/audio-stream');
        audioWs.binaryType = 'arraybuffer';

        audioWs.onopen = () => {
            console.log('✅ Подключен к аудиопотоку C#');
            audioConnected = true;
            audioGotPackets = false;
            audioSince = Date.now();
        };

        audioWs.onmessage = (event) => {
            if (!(event.data instanceof ArrayBuffer)) return;
            audioGotPackets = true;
            if (getPacketPeak(event.data) > AUDIO_SOUND_PEAK) {
                lastSoundAt = Date.now();
                if (!audioPlaying) {
                    audioPlaying = true;
                    recheckPlayState();   // звук вернулся — снимаем «паузу по тишине»
                }
            }
        };

        audioWs.onclose = () => {
            console.log('❌ Отключен от аудиопотока C#');
            audioConnected = false;
            audioGotPackets = false;
            audioPlaying = false;
            recheckPlayState();           // потока нет — верим системной сессии
            setTimeout(connectToAudioStream, 3000);
        };

        audioWs.onerror = () => { /* за ошибкой всегда идёт onclose, он и переподключит */ };
    } catch (e) {
        console.log('⚠️ Ошибка подключения к аудиопотоку:', e);
        setTimeout(connectToAudioStream, 5000);
    }
}

// Тишина приходит не пакетом, а его отсутствием/нулями — поэтому проверяем по таймеру
setInterval(() => {
    if (audioPlaying && Date.now() - lastSoundAt > AUDIO_SILENCE_MS) audioPlaying = false;
    recheckPlayState();
}, 500);
setTimeout(connectToAudioStream, 2500);

// Индикатор звука в UI
function updateSoundIndicator(isPlaying) {
    const indicator = document.getElementById('soundIndicator');
    const status = document.getElementById('soundStatus');
    
    if (indicator) {
        indicator.style.width = isPlaying ? '100%' : '0%';
        indicator.style.background = isPlaying ? 'var(--accent-color, #1DB954)' : '#444';
        indicator.style.transition = 'width 0.3s';
    }
    
    if (status) {
        status.innerHTML = isPlaying ? ic('play') : ic('pause');
        status.style.color = isPlaying ? 'var(--accent-color, #1DB954)' : '#888';
    }
}




// Остановка при закрытии
window.addEventListener('beforeunload', () => {
    if (audioWs) {
        try { audioWs.close(); } catch(e) {}
    }
});

// Для отладки
window.audioDebug = {
    connected: () => audioConnected,
    playing: () => audioPlaying,
    reconnect: connectToAudioStream
};

console.log('🎤 Audio stream listener готов');

// ============================================================
// ОТПРАВКА СТАТУСА В МОБИЛЬНЫЙ СЕРВЕР
// ============================================================

let mobileStatusInterval = null;
let lastSentStatus = '';




function sendMobileStatusUpdate() {
    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
        // Отправляем ТОЛЬКО обновления, а не всё
        const status = {
            // Только если есть название
            ...(currentTrackTitle && currentTrackTitle !== _t('js.ne_igraet') && { title: currentTrackTitle }),
            ...(currentTrackArtist && currentTrackArtist !== '—' && { artist: currentTrackArtist }),
            ...(currentArtwork && { artwork: currentArtwork }),
            duration: trackDurationSeconds || 0,
            isPlaying: isMediaPlaying || false,
            volume: currentMediaVolume / 100 || 0.5,
            progress: trackProgressSeconds || 0,
            service: document.querySelector('webview.active')?.id || 'unknown',
            accentColor: getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954'
        };
        
        window.electronAPI.sendMobileStatus(status);
    }
}

function sendMobileStatus() {
    // Получаем информацию из DOM домашней страницы
    const titleEl = document.getElementById('homeTrackTitle');
    const artistEl = document.getElementById('homeTrackArtist');
    const artworkEl = document.getElementById('homeArtwork');
    const serviceEl = document.getElementById('homeService');
    
    // Получаем акцентный цвет
    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-color').trim() || '#1DB954';
    
    // Получаем информацию о текущем треке из медиа-инфо
    let trackTitle = titleEl?.textContent || _t('js.ne_igraet');
    let trackArtist = artistEl?.textContent || '—';
    let artworkUrl = artworkEl?.src || '';
    
    // Если на домашней странице нет информации — пробуем из panelArtwork
    if (trackTitle === _t('js.ne_igraet') || trackTitle === '-') {
        const panelTitle = document.getElementById('panelTrackTitle');
        const panelArtwork = document.getElementById('panelArtwork');
        if (panelTitle && panelTitle.textContent !== '—') {
            trackTitle = panelTitle.textContent;
        }
        if (panelArtwork && panelArtwork.src && panelArtwork.src !== '') {
            artworkUrl = panelArtwork.src;
        }
    }
    

    
    // Если всё ещё нет — пробуем из mediaInfo
    if (trackTitle === _t('js.ne_igraet') || trackTitle === '-') {
        // Используем данные из последнего трека
        if (window.lastTrackInfo) {
            trackTitle = window.lastTrackInfo.title || _t('js.ne_igraet');
            trackArtist = window.lastTrackInfo.artist || '—';
        }
    }
    
    // Формируем статус
    const status = {
        title: trackTitle,
        artist: trackArtist,
        artwork: artworkUrl,
        isPlaying: isMediaPlaying || false,
        volume: currentMediaVolume / 100,
        service: document.querySelector('webview.active')?.id || 'unknown',
        accentColor: accentColor // ← Добавляем акцентный цвет
    };
    
    // Отправляем только если изменилось
    const statusStr = JSON.stringify(status);
    if (statusStr !== lastSentStatus) {
        lastSentStatus = statusStr;
        if (window.electronAPI && window.electronAPI.sendMobileStatus) {
            window.electronAPI.sendMobileStatus(status);
        }
    }
}

// Запускаем отправку статуса каждые 2 секунды
function initMobileStatus() {
    if (mobileStatusInterval) clearInterval(mobileStatusInterval);
    mobileStatusInterval = setInterval(sendMobileStatus, 1000);
}

// Запускаем при загрузке
setTimeout(initMobileStatus, 3000);

// Обработчики команд с мобильного
if (window.electronAPI && window.electronAPI.onMobileCommand) {
    window.electronAPI.onMobileCommand((event, command) => {
        console.log('📱 Команда с телефона:', command);
        switch(command) {
            case 'playpause':
                handlePlayPause();
                break;
            case 'next':
                handleNext();
                break;
            case 'prev':
                handlePrevious();
                break;
        }
    });
}

if (window.electronAPI && window.electronAPI.onApiControl) {
    window.electronAPI.onApiControl((data) => {
        console.log('🔌 API control:', data);
        switch (data?.action) {
            case 'playpause': handlePlayPause(); break;
            case 'next': handleNext(); break;
            case 'previous': handlePrevious(); break;
            case 'stop': handleStop(); break;
        }
    });
}

// ========== ПЕРЕМОТКА С МОБИЛЬНОГО ==========
if (window.electronAPI && window.electronAPI.onMobileSeek) {
    window.electronAPI.onMobileSeek((sec) => {
        if (!mediaTimeline) return;
        const targetMs = mediaTimeline.start_ms + sec * 1000;
        console.log(`📱 Мобильная перемотка на ${sec.toFixed(1)} сек → ${Math.round(targetMs)} мс`);
        seekToMs(targetMs);
    });
}

if (window.electronAPI && window.electronAPI.onMobileSeekBy) {
    window.electronAPI.onMobileSeekBy((deltaSec) => {
        if (!mediaTimeline) return;
        console.log(`📱 Мобильная перемотка на ${deltaSec} сек`);
        seekByMs(deltaSec * 1000);
    });
}

if (window.electronAPI && window.electronAPI.onMobileVolume) {
    window.electronAPI.onMobileVolume((event, volume) => {
        console.log('📱 Громкость с телефона:', volume);
        setMediaVolume(volume * 100);
        syncVolumeUI(volume * 100);
    });
}

























































// ============================================================
// ЭКСПОРТ / ИМПОРТ НАСТРОЕК
// ============================================================

// Список всех ключей настроек (что имеет смысл бэкапить)
// Всё, что НЕ в этом списке — считается «данными» (история, статистика, id)
const SETTINGS_KEYS = [
    // Внешний вид
    'theme', 'hubC', 'manualAccentColor', 'userAccentColor',
    'autoColorFromArtwork', 'simpleGradientEnabled',
    'bgCustomEnabled', 'bgColorA', 'bgColorB', 'bgAnimated', 'bgPeriod',
    'fsVizMode', 'fsVizScale', 'fsVizSens', 'fsVizBg', 'fsVizChroma', 'fsVizColor',
    'hubZoom', 'btnEffect', 'windowButtonsStyle', 'windowButtonsPosition',
    // Звук
    'switchSound', 'notifySound', 'showNotifications', 'showTrayControls',
    // Запуск
    'startWithSystem', 'startMinimized', 'startupPage',
    // Аудио
    'audioCaptureMode', 'audioCaptureDeviceId', 'selectedMicDeviceId',
    'adaptiveEnabled', 'adaptiveMicId', 'adaptiveThreshold',
    'adaptiveReducePercent', 'adaptiveRestoreDelaySec',
    // Визуализация
    'vizMode', 'vizSensitivity', 'gifVisualizerUrl',
    // Сервисы
    'activeServices', 'customSites', 'tabOrder',
    // Плагины
    'customPluginStores',
    // Интеграции
    'discordRPCEnabled',
    // Горячие клавиши
    'hotkeys', 'tabBinding', 'tabBindingEnabled',
    // Прочее
    'alwaysOnTop', 'ignoredUpdateVersion',
    'sidebarWidth',
    'globalVolume', 'globalVolumePercent', 'mediaVolume',
    'notificationsEnabled'
];

// Ключи, которые НЕ экспортируем (личное/большое)
const EXCLUDED_PREFIXES = [
    'customSound',          // base64 звук
    'chat_user',            // id/имя пользователя
    'device_id',            // уникальный id устройства
    'premium_status',       // статус премиума
];

function shouldExportKey(key) {
    if (EXCLUDED_PREFIXES.some(p => key.startsWith(p))) return false;
    return true;
}

// ---------- ЭКСПОРТ ----------

function exportSettings() {
    try {
        const data = {
            _meta: {
                app: 'MusicHub',
                version: localStorage.getItem('appVersion') || '${APP_VERSION}',
                exportedAt: new Date().toISOString(),
                keyCount: 0
            },
            settings: {}
        };

        // Собираем только ключи из SETTINGS_KEYS + всё, что выглядит как настройка
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!shouldExportKey(key)) continue;

            const value = localStorage.getItem(key);
            // Пропускаем слишком большие значения (base64 и т.п.)
            if (value && value.length > 100_000) {
                console.warn(`⏭️ Пропущен ключ ${key} (слишком большой: ${value.length} байт)`);
                continue;
            }

            data.settings[key] = value;
        }

        data._meta.keyCount = Object.keys(data.settings).length;

        // Скачиваем
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const date = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `musichub-settings-${date}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);

        showToast(_t('js.eksportirovano_0_nastroek', data._meta.keyCount), 'success');
        console.log('📦 Экспорт завершён:', data);

        if (typeof addChatMessage === 'function') {
            addChatMessage(_t('js.nastroyki_eksportirovany_0_sht', data._meta.keyCount), false, 'system');
        }
    } catch (err) {
        console.error('Ошибка экспорта:', err);
        showToast(_t('js.oshibka_eksporta') + err.message, 'error');
    }
}

// ---------- ИМПОРТ ----------

let _pendingImport = null;

function openImportFileDialog() {
    const fileInput = document.getElementById('importSettingsFile');
    if (!fileInput) return;
    fileInput.value = '';
    fileInput.click();
}

async function handleImportFile(file) {
    if (!file) return;

    try {
        const text = await file.text();
        const data = JSON.parse(text);

        // Валидация
        if (!data || typeof data !== 'object') {
            throw new Error(_t('js.nekorrektnyy_format_fayla'));
        }
        if (!data.settings || typeof data.settings !== 'object') {
            throw new Error(_t('js.v_fayle_net_bloka_settings'));
        }

        const keys = Object.keys(data.settings);
        if (keys.length === 0) {
            throw new Error(_t('js.fayl_ne_soderzhit_nastroek'));
        }

        // Проверяем, что это действительно MusicHub-файл
        const meta = data._meta || {};
        const isMusicHub = meta.app === 'MusicHub' ||
                          keys.some(k => SETTINGS_KEYS.includes(k));

        if (!isMusicHub) {
            if (!confirm(_t('js.fayl_ne_pohozh_na_nastroyki_musichub'))) {
                return;
            }
        }

        // Показываем превью
        _pendingImport = data;
        showImportPreview(data);
    } catch (err) {
        console.error('Ошибка чтения файла:', err);
        showToast('❌ ' + err.message, 'error');
    }
}

function showImportPreview(data) {
    // Удаляем старую модалку
    document.getElementById('importPreviewModal')?.remove();

    const meta = data._meta || {};
    const keys = Object.keys(data.settings);

    // Формируем список изменений (только те, что реально отличаются)
    const changes = [];
    for (const key of keys) {
        const current = localStorage.getItem(key);
        const incoming = data.settings[key];
        if (current !== incoming) {
            let label = key;
            if (key === 'theme') label = _t('js.tema');
            else if (key === 'hubC') label = _t('js.akcentnyy_cvet');
            else if (key === 'vizMode') label = _t('js.vizualizaciya');
            else if (key === 'hotkeys') label = _t('js.goryachie_klavishi');
            else if (key === 'customSites') label = _t('js.kastomnye_sayty');
            else if (key === 'activeServices') label = _t('js.aktivnye_servisy');

            let preview = String(incoming || _t('js.pusto'));
            if (preview.length > 40) preview = preview.slice(0, 37) + '...';

            changes.push({ key: label, value: preview });
        }
    }

    const modal = document.createElement('div');
    modal.id = 'importPreviewModal';
    modal.innerHTML = `
        <div class="import-preview-box">
            <div class="import-preview-header">
                <h3>${_t('js.import_nastroek')}</h3>
                <button class="close-btn" onclick="document.getElementById('importPreviewModal').remove()" style="background:none;border:none;color:var(--text-secondary);font-size:20px;cursor:pointer;"><i class="ic ic-close"></i></button>
            </div>
            <div class="import-preview-body">
                <div class="import-preview-meta">
                    ${meta.app ? `<div><b>${_t('js.prilozhenie')}</b> ${meta.app}</div>` : ''}
                    ${meta.version ? `<div><b>${_t('js.versiya')}</b> ${meta.version}</div>` : ''}
                    ${meta.exportedAt ? `<div><b>${_t('js.data_eksporta')}</b> ${new Date(meta.exportedAt).toLocaleString(I18N.tag)}</div>` : ''}
                    <div><b>${_t('js.nastroek_v_fayle')}</b> ${keys.length}</div>
                    <div><b>${_t('js.izmeneniy_budet_primeneno')}</b> ${changes.length}</div>
                </div>

                ${changes.length > 0 ? `
                    <div style="font-weight: 600; margin-bottom: 8px; font-size: 12px; color: var(--text-secondary);">
                        ${_t('js.budet_izmeneno')}
                    </div>
                    <div class="import-preview-list">
                        ${changes.slice(0, 30).map(c => `
                            <div class="import-preview-item">
                                <span class="key">${escapeHtml(c.key)}</span>
                                <span class="value">${escapeHtml(c.value)}</span>
                            </div>
                        `).join('')}
                        ${changes.length > 30 ? `<div style="text-align:center;padding:6px;color:var(--text-secondary);font-size:11px;">${_t('js.i_esche')} ${changes.length - 30}</div>` : ''}
                    </div>
                ` : `
                    <div style="text-align: center; padding: 20px; color: var(--text-secondary);">
                        ${_t('js.vse_nastroyki_v_fayle_sovpadayut_s_t')}
                    </div>
                `}

                <div class="import-preview-warning">
                    ${_t('js.tekuschie_nastroyki_budut')} <b>${_t('js.perezapisany')}</b>${_t('js.prilozhenie_perezagruzitsya_2')}
                </div>
            </div>
            <div class="import-preview-footer">
                <button class="cancel" onclick="document.getElementById('importPreviewModal').remove(); _pendingImport=null;">
                    ${_t('js.otmena')}
                </button>
                <button class="confirm" onclick="applyImportSettings()">
                    ${_t('js.importirovat')}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Клик по фону — закрыть
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            _pendingImport = null;
        }
    });
}

function applyImportSettings() {
    if (!_pendingImport || !_pendingImport.settings) {
        showToast(_t('js.net_dannyh_dlya_importa'), 'error');
        return;
    }

    try {
        const settings = _pendingImport.settings;
        let applied = 0;

        for (const [key, value] of Object.entries(settings)) {
            if (!shouldExportKey(key)) continue; // не импортируем запрещённые
            if (value === null || value === undefined) continue;

            localStorage.setItem(key, value);
            applied++;
        }

        document.getElementById('importPreviewModal')?.remove();
        _pendingImport = null;

        showToast(_t('js.importirovano_0_nastroek_perezagruzk', applied), 'success');
        console.log(`📥 Импортировано ${applied} настроек, перезагрузка через 1с`);

        setTimeout(() => {
            location.reload();
        }, 1000);
    } catch (err) {
        console.error('Ошибка импорта:', err);
        showToast(_t('js.oshibka_importa') + err.message, 'error');
    }
}

// ---------- ПРИВЯЗКА К UI ----------

document.addEventListener('DOMContentLoaded', () => {
    // Ждём появления кнопок (они внутри таба, но в DOM они сразу)
    const exportBtn = document.getElementById('exportSettingsBtn');
    const importBtn = document.getElementById('importSettingsBtn');
    const fileInput = document.getElementById('importSettingsFile');

    if (exportBtn) {
        exportBtn.addEventListener('click', exportSettings);
    }

    if (importBtn && fileInput) {
        importBtn.addEventListener('click', openImportFileDialog);
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) handleImportFile(file);
        });
    }

    // Горячие клавиши для консоли
    window.exportSettings = exportSettings;
    window.openImportFileDialog = openImportFileDialog;

    console.log('💾 Экспорт/импорт настроек готов');
    console.log('📌 Команды: exportSettings(), openImportFileDialog()');
});

























// ========== DISCORD RPC ==========

async function testDiscordRPC() {
    console.log('🧪 Тестируем Discord RPC из renderer...');
    
    try {
        // 1. Проверяем, доступен ли метод
        if (!window.electronAPI || !window.electronAPI.toggleDiscordRPC) {
            console.log('❌ electronAPI.toggleDiscordRPC не доступен');
            return;
        }
        
        console.log('✅ electronAPI.toggleDiscordRPC доступен');
        
        // 2. Включаем RPC
        console.log('📤 Включаем RPC...');
        await window.electronAPI.toggleDiscordRPC(true);
        console.log('✅ Команда отправлена в main');
        
        // 3. Ждём 2 секунды и отправляем тестовый трек
        setTimeout(() => {
            console.log('📤 Отправляем тестовый трек...');
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo({
                    title: _t('js.testovyy_trek_iz_brauzera'),
                    artist: 'MusicHub Test'
                });
                console.log('✅ Трек отправлен в main');
            }
        }, 2000);
        
        // 4. Проверяем статус через 3 секунды
        setTimeout(async () => {
            try {
                if (window.electronAPI && window.electronAPI.getDiscordRPCStatus) {
                    const status = await window.electronAPI.getDiscordRPCStatus();
                    console.log('📊 Статус RPC в main:', status);
                    if (status) {
                        console.log('✅ Discord RPC включён! Проверьте Discord');
                    } else {
                        console.log('❌ Discord RPC выключен или не инициализирован');
                    }
                }
            } catch (e) {
                console.log('❌ Ошибка получения статуса:', e);
            }
        }, 3000);
        
    } catch (err) {
        console.log('❌ Ошибка:', err);
    }
}

// Делаем функцию глобальной для вызова из консоли
window.testDiscordRPC = testDiscordRPC;

console.log('🎵 Введите testDiscordRPC() в консоль для проверки Discord RPC');

function loadDiscordRPCStatus() {
    const enabled = localStorage.getItem('discordRPCEnabled') === 'true';
    const checkbox = document.getElementById('discordRPCEnabled');
    const statusDiv = document.getElementById('discordRPCStatus');
    
    if (checkbox) {
        checkbox.checked = enabled;
        if (statusDiv) {
            statusDiv.style.display = enabled ? 'block' : 'none';
            statusDiv.innerHTML = enabled ? _t('js.discord_rpc_aktiven') : _t('js.discord_rpc_otklyuchen');
            statusDiv.style.color = enabled ? '#1DB954' : 'var(--text-secondary)';
        }
    }
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.toggleDiscordRPC) {
        window.electronAPI.toggleDiscordRPC(enabled);
    }
}

// Обработчик переключения
document.addEventListener('DOMContentLoaded', () => {
    const discordCheckbox = document.getElementById('discordRPCEnabled');
    if (discordCheckbox) {
        discordCheckbox.addEventListener('change', function() {
            const enabled = this.checked;
            localStorage.setItem('discordRPCEnabled', enabled);
            loadDiscordRPCStatus();
            showToast(enabled ? _t('js.discord_rpc_vklyuchen') : _t('js.discord_rpc_vyklyuchen'), 'info');
        });
    }
    
    loadDiscordRPCStatus();
});

// Обновляем при смене трека
const originalSaveTrackToHistory = saveTrackToHistory;
saveTrackToHistory = function(title, artist, service) {
    originalSaveTrackToHistory(title, artist, service);
    if (window.electronAPI && window.electronAPI.updateTrackInfo) {
        window.electronAPI.updateTrackInfo({ title, artist });
    }
};

async function forceTestRPC() {
    console.log('🔴 ПРИНУДИТЕЛЬНЫЙ ТЕСТ RPC');
    
    try {
        // 1. Включаем RPC
        console.log('📤 Включаем RPC...');
        await window.electronAPI.toggleDiscordRPC(true);
        
        // 2. Ждём 2 секунды
        await new Promise(r => setTimeout(r, 2000));
        
        // 3. Отправляем тестовый трек с эмодзи
        console.log('📤 Отправляем тестовый трек...');
        window.electronAPI.updateTrackInfo({
            title: _t('js.testovyy_trek'),
            artist: _t('js.discord_rpc_proverka')
        });
        
        // 4. Ждём ещё 2 секунды
        await new Promise(r => setTimeout(r, 2000));
        
        // 5. Получаем статус
        const status = await window.electronAPI.getDiscordRPCStatus();
        console.log('📊 Статус RPC:', status);
        
        if (status) {
            console.log('✅ RPC ВКЛЮЧЁН! Статус должен появиться в Discord');
            console.log('📌 Проверьте Discord: нажмите на свою аватарку');
            console.log('🎵 Должен быть статус: "🔴 ТЕСТОВЫЙ ТРЕК - Discord RPC Проверка"');
        } else {
            console.log('❌ RPC ВЫКЛЮЧЕН');
        }
        
        // 6. Ещё раз через 5 секунд отправляем статус с эмодзи
        setTimeout(async () => {
            console.log('🔄 Повторная отправка статуса...');
            window.electronAPI.updateTrackInfo({
                title: `🎵 MusicHub v${APP_VERSION}`,
                artist: _t('js.slushayu_muzyku')
            });
        }, 5000);
        
    } catch (err) {
        console.log('❌ Ошибка:', err);
    }
}

// Делаем глобальным
window.forceTestRPC = forceTestRPC;

console.log('🎵 Введите forceTestRPC() в консоль для теста RPC');
console.log('📌 После этого проверьте Discord -> нажмите на аватарку');

async function sendInitialRPCStatus() {
    console.log('🎵 Отправка начального статуса RPC...');
    
    try {
        // Получаем текущий трек
        const mediaInfo = await window.electronAPI.getMediaFromFiles();
        
        if (mediaInfo && mediaInfo.title) {
            // Если есть трек — отправляем его
            const trackInfo = {
                title: mediaInfo.title,
                artist: mediaInfo.artist || _t('js.neizvesten')
            };
            
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo(trackInfo);
            }
            console.log('✅ Отправлен статус с текущим треком:', trackInfo);
        } else {
            // Если нет трека — отправляем тестовый статус
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo({
                    title: '🎵 MusicHub',
                    artist: _t('js.gotov_k_proslushivaniyu')
                });
            }
            console.log('✅ Отправлен тестовый статус');
        }
    } catch (err) {
        console.log('❌ Ошибка отправки статуса:', err);
    }
}

// Перехватываем включение RPC
const originalToggleRPC = window.electronAPI?.toggleDiscordRPC;
if (window.electronAPI && window.electronAPI.toggleDiscordRPC) {
    // Сохраняем оригинальный метод
    const originalMethod = window.electronAPI.toggleDiscordRPC;
    
    // Переопределяем
    window.electronAPI.toggleDiscordRPC = function(enabled) {
        console.log(`🔄 toggleDiscordRPC(${enabled}) через renderer`);
        
        // Вызываем оригинальный метод
        const result = originalMethod(enabled);
        
        // Если включаем RPC — отправляем статус
        if (enabled) {
            setTimeout(() => {
                sendInitialRPCStatus();
            }, 2000); // Ждём 2 секунды, чтобы RPC инициализировался
        }
        
        return result;
    };
}

// Также добавляем обработчик для кнопки в настройках
document.addEventListener('DOMContentLoaded', () => {
    const discordCheckbox = document.getElementById('discordRPCEnabled');
    if (discordCheckbox) {
        // Сохраняем оригинальный обработчик
        const originalChange = discordCheckbox.onchange;
        
        discordCheckbox.addEventListener('change', function() {
            const enabled = this.checked;
            
            if (enabled) {
                // Если включили RPC — отправляем статус через 2 секунды
                setTimeout(() => {
                    sendInitialRPCStatus();
                }, 2000);
            }
        });
    }
});






























// ========== СИСТЕМА КОМАНДНЫХ КОДОВ ДЛЯ НЕЙРОСЕТИ ==========

// Командные коды - нейросеть отправляет их в тексте



// Парсинг команд из текста нейросети
function parseAICommand(text) {
    if (!text) return [];
    
    const commands = [];
    
    if (text.includes(COMMAND_CODES.PLAY)) commands.push({ command: 'play', raw: COMMAND_CODES.PLAY });
    if (text.includes(COMMAND_CODES.PAUSE)) commands.push({ command: 'pause', raw: COMMAND_CODES.PAUSE });
    if (text.includes(COMMAND_CODES.STOP)) commands.push({ command: 'stop', raw: COMMAND_CODES.STOP });
    if (text.includes(COMMAND_CODES.NEXT)) commands.push({ command: 'next', raw: COMMAND_CODES.NEXT });
    if (text.includes(COMMAND_CODES.PREV)) commands.push({ command: 'prev', raw: COMMAND_CODES.PREV });
    if (text.includes(COMMAND_CODES.VOLUME_UP)) commands.push({ command: 'volume_up', raw: COMMAND_CODES.VOLUME_UP });
    if (text.includes(COMMAND_CODES.VOLUME_DOWN)) commands.push({ command: 'volume_down', raw: COMMAND_CODES.VOLUME_DOWN });
    if (text.includes(COMMAND_CODES.MUTE)) commands.push({ command: 'mute', raw: COMMAND_CODES.MUTE });
    if (text.includes(COMMAND_CODES.UNMUTE)) commands.push({ command: 'unmute', raw: COMMAND_CODES.UNMUTE });
    if (text.includes(COMMAND_CODES.TOGGLE)) commands.push({ command: 'toggle', raw: COMMAND_CODES.TOGGLE });
    
    const volMatch = text.match(/🎵\[CMD:VOLSET:(\d+)\]/);
    if (volMatch) {
        const vol = parseInt(volMatch[1]);
        if (!isNaN(vol) && vol >= 0 && vol <= 100) {
            commands.push({ command: 'volume_set', value: vol, raw: volMatch[0] });
        }
    }
    
    return commands;
}

// Выполнение команд из нейросети
async function executeAICommands(commands) {
    if (!commands || commands.length === 0) return [];
    
    const results = [];
    for (const cmd of commands) {
        try {
            let result = false;
            
            switch(cmd.command) {
                case 'play':
                    if (!isMediaPlaying) result = await handlePlayPause();
                    else result = true;
                    break;
                case 'pause':
                    if (isMediaPlaying) result = await handlePlayPause();
                    else result = true;
                    break;
                case 'stop':
                    result = await handleStop();
                    break;
                case 'next':
                    result = await handleNext();
                    break;
                case 'prev':
                    result = await handlePrevious();
                    break;
                case 'volume_up':
                    const volUp = Math.min(100, currentMediaVolume + 10);
                    result = await setMediaVolume(volUp);
                    updateVolumeUI(volUp);
                    break;
                case 'volume_down':
                    const volDown = Math.max(MIN_VOLUME_PERCENT, currentMediaVolume - 10);
                    result = await setMediaVolume(volDown);
                    updateVolumeUI(volDown);
                    break;
                case 'volume_set':
                    result = await setMediaVolume(cmd.value);
                    updateVolumeUI(cmd.value);
                    break;
                case 'mute':
                    result = await setMediaVolume(MIN_VOLUME_PERCENT);
                    updateVolumeUI(MIN_VOLUME_PERCENT);
                    break;
                case 'unmute':
                    const savedVol = parseInt(localStorage.getItem('mediaVolume')) || 50;
                    result = await setMediaVolume(savedVol);
                    updateVolumeUI(savedVol);
                    break;
                case 'toggle':
                    result = await handlePlayPause();
                    break;
                default:
                    console.log('Неизвестная команда:', cmd.command);
            }
            
            results.push({ command: cmd.command, success: result });
        } catch (err) {
            console.error('Ошибка выполнения команды:', cmd.command, err);
            results.push({ command: cmd.command, success: false, error: err.message });
        }
    }
    return results;
}


function updateVolumeUI(percent) {
    percent = clampVolumePercent(percent);
    const slider = document.getElementById('homeVolumeSlider');
    const display = document.getElementById('homeVolumeDisplay');
    if (slider) slider.value = percent;
    if (display) display.textContent = `${percent}%`;
    currentMediaVolume = percent;
}

// ========== ОБРАБОТЧИК ОТВЕТОВ НЕЙРОСЕТИ ==========

function handleAIResponse(responseText) {
    if (!responseText) return { text: '', commands: [] };
    
    const commands = parseAICommand(responseText);
    
    if (commands && commands.length > 0) {
        executeAICommands(commands).then(results => {
            console.log('📊 Результаты выполнения команд:', results);
        });
        
        let cleanText = responseText;
        for (const cmd of commands) {
            cleanText = cleanText.replace(cmd.raw, '');
        }
        cleanText = cleanText.replace(/\s+/g, ' ').trim();
        
        return {
            text: cleanText || _t('js.komanda_vypolnena'),
            commands: commands
        };
    }
    
    return { text: responseText, commands: [] };
}

// ========== ФУНКЦИЯ ДЛЯ НЕЙРОСЕТИ (КАК ОНА БУДЕТ ОТПРАВЛЯТЬ КОМАНДЫ) ==========

// Пример того, как нейросеть должна формировать ответ
function generateAICommandResponse(userRequest) {
    // Это пример - реальная нейросеть будет генерировать это сама
    const responses = {
        'включи музыку': _t('js.vklyuchayu_muzyku_cmd_play'),
        'выключи музыку': _t('js.vyklyuchayu_muzyku_cmd_stop'),
        'следующий трек': _t('js.pereklyuchayu_na_sleduyuschiy_cmd_ne'),
        'предыдущий трек': _t('js.vozvraschayu_nazad_cmd_prev'),
        'сделай погромче': _t('js.uvelichivayu_gromkost_cmd_volup'),
        'сделай потише': _t('js.umenshayu_gromkost_cmd_voldown'),
        'установи громкость 50': _t('js.ustanavlivayu_50_cmd_volset_50'),
        'пауза': _t('js.pauza_cmd_pause'),
        'продолжить': _t('js.prodolzhayu_cmd_play'),
        'переключи на предыдущий': _t('js.nazad_cmd_prev'),
    };
    
    // Ищем похожую команду
    for (const [key, value] of Object.entries(responses)) {
        if (userRequest.toLowerCase().includes(key)) {
            return value;
        }
    }
    
    // Если не нашли - возвращаем обычный ответ
    return _t('js.ya_ne_sovsem_ponyal_komandu_poprobuy');
}

// ========== МОДИФИЦИРОВАННАЯ ФУНКЦИЯ ДЛЯ ЧАТА ==========

// Обновляем функцию обработки сообщений в чате
async function handleChatAICommand(message) {
    // Проверяем, есть ли командный код
    const commands = parseAICommand(message);
    
    if (commands && commands.length > 0) {
        // Это команда от нейросети - выполняем
        const results = await executeAICommands(commands);
        const cleanText = message.replace(/🎵\[CMD:[^\]]+\]/g, '').trim();
        return {
            text: cleanText || _t('js.komanda_vypolnena'),
            results: results
        };
    }
    
    // Если нет команд - обрабатываем как обычный запрос к AI
    return null;
}

// ========== ТЕСТОВЫЕ ФУНКЦИИ ==========

// Для тестирования в консоли
window.testAICommand = function(command) {
    const response = generateAICommandResponse(command);
    console.log('📤 Ответ AI:', response);
    const result = handleAIResponse(response);
    console.log('📥 Результат:', result);
    return result;
};

// Список доступных команд для нейросети
window.getAvailableCommands = function() {
    return {
        '🎵[CMD:PLAY]': _t('js.vklyuchit_vosproizvedenie'),
        '🎵[CMD:PAUSE]': _t('js.postavit_na_pauzu'),
        '🎵[CMD:STOP]': _t('js.polnostyu_ostanovit'),
        '🎵[CMD:NEXT]': _t('js.sleduyuschiy_trek_2'),
        '🎵[CMD:PREV]': _t('js.predyduschiy_trek_2'),
        '🎵[CMD:VOLUP]': _t('js.uvelichit_gromkost_na_10'),
        '🎵[CMD:VOLDOWN]': _t('js.umenshit_gromkost_na_10'),
        '🎵[CMD:VOLSET:X]': _t('js.ustanovit_gromkost_x_gde_x_ot_0_do_1'),
        '🎵[CMD:MUTE]': _t('js.vyklyuchit_zvuk'),
        '🎵[CMD:UNMUTE]': _t('js.vklyuchit_zvuk'),
        '🎵[CMD:TOGGLE]': _t('js.pereklyuchit_play_pause')
    };
};

console.log('🎵 Система командных кодов загружена!');
console.log('📋 Доступные команды: window.getAvailableCommands()');
console.log('🧪 Тест: window.testAICommand("включи музыку")');





// ========== АДАПТИВНАЯ ГРОМКОСТЬ (РАБОТАЕТ ЧЕРЕЗ VolumeManager) ==========

let adaptiveOriginalVolume = 1.0;
let adaptiveEnabled = false;
let adaptiveMicStream = null;
let adaptiveAnalyser = null;
let adaptiveAudioCtx = null;
let adaptiveAnimFrame = null;
let adaptiveNoiseLevel = 0;
let adaptiveThreshold = 60;
let adaptiveReducePercent = 30;
let adaptiveRestoreDelay = 3000;
let adaptiveMicId = '';
let adaptiveIsReduced = false;
let adaptiveRestoreTimer = null;
let adaptiveCurrentVol = 1.0;
let adaptiveLastUiUpdate = 0;

// Глобальный экземпляр VolumeManager (будет создан при инициализации)
let volumeManager = null;

// ОСНОВНАЯ ФУНКЦИЯ ИЗМЕНЕНИЯ ГРОМКОСТИ (через VolumeManager)
function adaptiveSetVolume(volume) {
    const vol = Math.max(0, Math.min(1, volume));
    adaptiveCurrentVol = vol;
    
    // ТОЛЬКО ОТПРАВКА, БЕЗ СОХРАНЕНИЯ В localStorage
    if (volumeManager) {
        volumeManager.setVolume(vol * 100).catch(e => console.log('Ошибка:', e));
    }
    
    // Обновляем UI
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(vol * 100);
    
    const statusDiv = document.getElementById('volumeStatus');
    if (statusDiv) {
        if (adaptiveIsReduced) {
            statusDiv.innerHTML = _t('js.shum_gromkost_snizhena_do_0', Math.round(vol * 100));
        } else {
            statusDiv.innerHTML = _t('js.normalnaya_gromkost_0', Math.round(vol * 100));
        }
    }
    
    console.log(`🎚️ Адаптивная громкость: ${Math.round(vol * 100)}%`);
}

// ПЛАВНОЕ ИЗМЕНЕНИЕ
function adaptiveSmoothChange(targetVol) {
    const startVol = adaptiveCurrentVol;
    const endVol = targetVol;
    const startTime = performance.now();
    const duration = 500;
    
    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - progress, 2);
        const newVol = startVol + (endVol - startVol) * ease;
        adaptiveSetVolume(newVol);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            adaptiveSetVolume(endVol);
        }
    }
    requestAnimationFrame(animate);
}

// ЛОГИКА: ШУМ -> ТИХО, ТИШИНА -> ЖДЁМ -> ГРОМКО
function adaptiveUpdateLogic() {
    const isNoisy = adaptiveNoiseLevel > adaptiveThreshold;
    
    if (isNoisy) {
        if (adaptiveRestoreTimer) {
            clearTimeout(adaptiveRestoreTimer);
            adaptiveRestoreTimer = null;
        }
        
        if (!adaptiveIsReduced) {
            adaptiveIsReduced = true;
            const newVol = adaptiveReducePercent / 100;
            console.log(`🔊 ШУМ! -> громкость ${adaptiveReducePercent}%`);
            adaptiveSetVolume(newVol);
        }
        
        const statusDiv = document.getElementById('volumeStatus');
        if (statusDiv) statusDiv.innerHTML = _t('js.shum_gromkost_snizhena');
        
    } else {
        if (adaptiveIsReduced && !adaptiveRestoreTimer) {
            console.log(`🔇 ТИШИНА, жду ${adaptiveRestoreDelay/1000} сек...`);
            const statusDiv = document.getElementById('volumeStatus');
            if (statusDiv) statusDiv.innerHTML = _t('js.tiho_vosstanovlenie_cherez_0_sek', adaptiveRestoreDelay/1000);
            
            adaptiveRestoreTimer = setTimeout(() => {
                console.log(`🔊 Восстанавливаю громкость до ${Math.round(adaptiveOriginalVolume * 100)}%`);
                adaptiveIsReduced = false;
                adaptiveSetVolume(adaptiveOriginalVolume);
                adaptiveRestoreTimer = null;
                if (statusDiv) statusDiv.innerHTML = _t('js.normalnaya_gromkost');
            }, adaptiveRestoreDelay);
        }
    }
}

// ИЗМЕРЕНИЕ ШУМА
function adaptiveNoiseLoop() {
    if (!adaptiveAnalyser || !adaptiveEnabled) {
        if (adaptiveAnimFrame) cancelAnimationFrame(adaptiveAnimFrame);
        return;
    }
    
    const data = new Uint8Array(adaptiveAnalyser.frequencyBinCount);
    adaptiveAnalyser.getByteFrequencyData(data);
    
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i];
    const avg = sum / data.length;
    adaptiveNoiseLevel = Math.round(avg * (200 / 255));
    
    const now = Date.now();
    if (now - adaptiveLastUiUpdate >= 100) {
        const noiseSpan = document.getElementById('currentNoiseLevel');
        if (noiseSpan) noiseSpan.textContent = adaptiveNoiseLevel;
        
        const meter = document.getElementById('noiseMeterBar');
        if (meter) {
            const percent = Math.min(100, (adaptiveNoiseLevel / adaptiveThreshold) * 100);
            meter.style.width = percent + '%';
            meter.style.background = adaptiveNoiseLevel > adaptiveThreshold ? '#ff4444' : '#1DB954';
        }
        
        const thresholdSpan = document.getElementById('thresholdDisplay');
        if (thresholdSpan) thresholdSpan.textContent = adaptiveThreshold;
        
        adaptiveLastUiUpdate = now;
    }
    
    adaptiveUpdateLogic();
    adaptiveAnimFrame = requestAnimationFrame(adaptiveNoiseLoop);
}

// ЗАПУСК МОНИТОРИНГА
async function adaptiveStartMonitor() {
    adaptiveStopMonitor();
    
    if (!adaptiveMicId) {
        console.log('❌ Микрофон не выбран');
        return;
    }
    
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: { deviceId: { exact: adaptiveMicId } }
        });
        
        adaptiveAudioCtx = new AudioContext();
        await adaptiveAudioCtx.resume();
        
        const source = adaptiveAudioCtx.createMediaStreamSource(stream);
        adaptiveAnalyser = adaptiveAudioCtx.createAnalyser();
        adaptiveAnalyser.fftSize = 256;
        source.connect(adaptiveAnalyser);
        adaptiveMicStream = stream;
        
        adaptiveNoiseLoop();
        console.log('✅ Мониторинг шума запущен');
        
    } catch(err) {
        console.error('❌ Ошибка:', err);
        if (typeof showToast === 'function') showToast(_t('js.net_dostupa_k_mikrofonu'), 'error');
    }
}

// ОСТАНОВКА
function adaptiveStopMonitor() {
    if (adaptiveAnimFrame) cancelAnimationFrame(adaptiveAnimFrame);
    if (adaptiveMicStream) adaptiveMicStream.getTracks().forEach(t => t.stop());
    if (adaptiveAudioCtx) adaptiveAudioCtx.close();
    if (adaptiveRestoreTimer) clearTimeout(adaptiveRestoreTimer);
    
    adaptiveAnalyser = null;
    adaptiveMicStream = null;
    adaptiveAudioCtx = null;
    adaptiveIsReduced = false;
    adaptiveAnimFrame = null;
    
    console.log('⏹️ Мониторинг остановлен');
}

// ЗАГРУЗКА МИКРОФОНОВ
async function adaptiveLoadMics() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(t => t.stop());
        
        const devices = await navigator.mediaDevices.enumerateDevices();
        const inputs = devices.filter(d => d.kind === 'audioinput');
        
        const select = document.getElementById('noiseMicDevice');
        if (!select) return;
        
        select.innerHTML = `<option value="">${_t('js.vyberite_mikrofon')}</option>`;
        
        inputs.forEach(device => {
            const isVirtual = device.label.toLowerCase().includes('cable') || 
                             device.label.toLowerCase().includes('vb-audio');
            const option = document.createElement('option');
            option.value = device.deviceId;
            option.textContent = (device.label || _t('js.mikrofon')) + (isVirtual ? _t('js.virt') : '');
            if (adaptiveMicId === device.deviceId) option.selected = true;
            select.appendChild(option);
        });
        
        if (!adaptiveMicId && inputs.length) {
            const realMic = inputs.find(d => !d.label.toLowerCase().includes('cable'));
            if (realMic) {
                adaptiveMicId = realMic.deviceId;
                localStorage.setItem('adaptiveMicId', adaptiveMicId);
                select.value = adaptiveMicId;
            }
        }
    } catch(err) {
        console.log('Ошибка загрузки микрофонов:', err);
    }
}

// Единая синхронизация UI адаптивной громкости: чекбокс в настройках,
// панель настроек и кнопка 🎤 в сайдбаре всегда показывают одно состояние.
function updateAdaptiveUI() {
    const on = !!adaptiveEnabled;
    const checkbox = document.getElementById('adaptiveVolumeEnabled');
    const settingsDiv = document.getElementById('adaptiveVolumeSettings');
    const btn = document.getElementById('adaptiveVolumeBtn');
    if (checkbox && checkbox.checked !== on) checkbox.checked = on;
    if (settingsDiv) settingsDiv.style.display = on ? 'block' : 'none';
    if (btn) {
        if (on) {
            btn.style.background = 'var(--accent-color)';
            btn.style.boxShadow = '0 0 8px var(--accent-color)';
            btn.style.transition = 'all 0.2s';
        } else {
            btn.style.background = '';
            btn.style.boxShadow = '';
        }
    }
}

// ИНИЦИАЛИЗАЦИЯ
function adaptiveInit() {
    // Создаём VolumeManager (как в ползунке)
    if (typeof VolumeManager !== 'undefined') {
        volumeManager = new VolumeManager();
    }
    
    adaptiveEnabled = localStorage.getItem('adaptiveEnabled') === 'true';
    adaptiveThreshold = parseInt(localStorage.getItem('adaptiveThreshold')) || 60;
    adaptiveReducePercent = parseInt(localStorage.getItem('adaptiveReducePercent')) || 30;
    adaptiveRestoreDelay = (parseFloat(localStorage.getItem('adaptiveRestoreDelaySec')) || 3) * 1000;
    adaptiveMicId = localStorage.getItem('adaptiveMicId') || '';
    
    // Загружаем сохранённую пользователем громкость (оригинальный уровень)
    const savedVolume = localStorage.getItem('globalVolume');
    if (savedVolume !== null) {
        adaptiveOriginalVolume = parseFloat(savedVolume);
    } else {
        adaptiveOriginalVolume = 1.0;
    }
    
    // Получаем элементы DOM
    const checkbox = document.getElementById('adaptiveVolumeEnabled');
    const thresholdInput = document.getElementById('noiseThreshold');
    const reduceInput = document.getElementById('reducedVolumePercent');
    const restoreInput = document.getElementById('restoreDelaySec');
    const settingsDiv = document.getElementById('adaptiveVolumeSettings');
    
    // Устанавливаем значения из localStorage
    if (checkbox) checkbox.checked = adaptiveEnabled;
    if (thresholdInput) thresholdInput.value = adaptiveThreshold;
    if (reduceInput) reduceInput.value = adaptiveReducePercent;
    if (restoreInput) restoreInput.value = adaptiveRestoreDelay / 1000;
    if (settingsDiv) settingsDiv.style.display = adaptiveEnabled ? 'block' : 'none';
    updateAdaptiveUI();
    
    // Загружаем список микрофонов
    adaptiveLoadMics();
    
    // Если адаптивная громкость включена и есть микрофон - запускаем мониторинг
    if (adaptiveEnabled && adaptiveMicId) adaptiveStartMonitor();
    
    // Обработчик чекбокса
    checkbox?.addEventListener('change', (e) => {
        adaptiveEnabled = e.target.checked;
        localStorage.setItem('adaptiveEnabled', adaptiveEnabled);
        if (settingsDiv) settingsDiv.style.display = adaptiveEnabled ? 'block' : 'none';
        updateAdaptiveUI();   // синхронизируем кнопку в сайдбаре и чекбокс в настройках
        
        if (adaptiveEnabled && adaptiveMicId) {
            adaptiveStartMonitor();
        } else {
            adaptiveStopMonitor();
            // Восстанавливаем оригинальную громкость при выключении
            adaptiveSetVolume(adaptiveOriginalVolume);
            adaptiveIsReduced = false;
        }
    });
    
    // Обработчик порога шума
    thresholdInput?.addEventListener('change', (e) => {
        adaptiveThreshold = parseInt(e.target.value);
        localStorage.setItem('adaptiveThreshold', adaptiveThreshold);
    });
    
    // Обработчик процента снижения
    reduceInput?.addEventListener('change', (e) => {
        adaptiveReducePercent = parseInt(e.target.value);
        localStorage.setItem('adaptiveReducePercent', adaptiveReducePercent);
    });
    
    // Обработчик задержки восстановления
    restoreInput?.addEventListener('change', (e) => {
        adaptiveRestoreDelay = parseFloat(e.target.value) * 1000;
        localStorage.setItem('adaptiveRestoreDelaySec', e.target.value);
    });
    
    // Обработчик выбора микрофона
    const micSelect = document.getElementById('noiseMicDevice');
    micSelect?.addEventListener('change', (e) => {
        adaptiveMicId = e.target.value;
        localStorage.setItem('adaptiveMicId', adaptiveMicId);
        if (adaptiveEnabled && adaptiveMicId) {
            adaptiveStartMonitor();
        }
    });
}

// КНОПКА
window.adaptiveToggle = function() {
    const checkbox = document.getElementById('adaptiveVolumeEnabled');
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
        
        const btn = document.getElementById('adaptiveVolumeBtn');
        if (btn) {
            btn.style.background = checkbox.checked ? 'var(--accent-color)' : '';
            if (typeof showToast === 'function') {
                showToast(checkbox.checked ? _t('js.adaptivnaya_gromkost_vklyuchena') : _t('js.adaptivnaya_gromkost_vyklyuchena'), 'info');
            }
        }
    }
};

// ТЕСТОВАЯ ФУНКЦИЯ
window.testNoise = function(level) {
    adaptiveNoiseLevel = level;
    adaptiveUpdateLogic();
    console.log(`📊 Тестовый шум: ${level}`);
};

// ЗАПУСК
setTimeout(adaptiveInit, 1000);

function syncAdaptiveButton() {
    const adaptiveEnabled = localStorage.getItem('adaptiveEnabled') === 'true';
    const btn = document.getElementById('adaptiveVolumeBtn');
    if (btn) {
        if (adaptiveEnabled) {
            btn.style.background = 'var(--accent-color)';
            btn.style.boxShadow = '0 0 8px var(--accent-color)';
            btn.style.transition = 'all 0.2s';
        } else {
            btn.style.background = '';
            btn.style.boxShadow = '';
        }
        console.log(`🎤 Кнопка адаптивной громкости: ${adaptiveEnabled ? 'ВКЛ' : 'ВЫКЛ'}`);
    } else {
        console.log('❌ Кнопка adaptiveVolumeBtn не найдена в DOM');
    }
}

// Вызываем после загрузки DOM и после adaptiveInit
setTimeout(() => {
    syncAdaptiveButton();
}, 1500);


function adaptiveToggle() {
    const checkbox = document.getElementById('adaptiveVolumeEnabled');
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
        
        const btn = document.getElementById('adaptiveVolumeBtn');
        if (btn) {
            if (checkbox.checked) {
                btn.style.background = 'var(--accent-color)';
                btn.style.boxShadow = '0 0 8px var(--accent-color)';
                if (typeof showToast === 'function') {
                    showToast(_t('js.adaptivnaya_gromkost_vklyuchena'), 'success');
                }
            } else {
                btn.style.background = '';
                btn.style.boxShadow = '';
                if (typeof showToast === 'function') {
                    showToast(_t('js.adaptivnaya_gromkost_vyklyuchena'), 'info');
                }
            }
        }
    }
}

window.adaptiveToggle = function() {
    const checkbox = document.getElementById('adaptiveVolumeEnabled');
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
        
        // Сохраняем состояние
        localStorage.setItem('adaptiveEnabled', checkbox.checked);
        
        // Меняем стиль кнопки
        const btn = document.getElementById('adaptiveVolumeBtn');
        if (btn) {
            if (checkbox.checked) {
                btn.style.background = 'var(--accent-color)';
                btn.style.boxShadow = '0 0 8px var(--accent-color)';
                if (typeof showToast === 'function') {
                    showToast(_t('js.adaptivnaya_gromkost_vklyuchena'), 'success');
                }
            } else {
                btn.style.background = '';
                btn.style.boxShadow = '';
                if (typeof showToast === 'function') {
                    showToast(_t('js.adaptivnaya_gromkost_vyklyuchena'), 'info');
                }
            }
        }
    }
};

// Делаем функцию глобальной
window.adaptiveToggle = adaptiveToggle;

// Также добавляем обработчик на кнопку (на случай если onclick не сработает)
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('adaptiveVolumeBtn');
    if (btn) {
        btn.addEventListener('click', adaptiveToggle);
    }
});


// ========== УПРАВЛЕНИЕ ГРОМКОСТЬЮ С АВТО-СКРЫТИЕМ ==========

let volumeHideTimeout = null;
let volumeSliderVisible = false;

// Функция синхронизации громкости между всеми элементами
function syncVolumeUI(percent) {
    percent = clampVolumePercent(percent);
    // Обновляем слайдер в тайтлбаре
    const titlebarSlider = document.getElementById('volumeSlider');
    const titlebarPercent = document.getElementById('volumePercent');
    const titlebarIcon = document.getElementById('volumeIcon');
    
    if (titlebarSlider) titlebarSlider.value = percent;
    if (titlebarPercent) titlebarPercent.textContent = `${percent}%`;
    
    // Обновляем слайдер на домашней странице
    const homeSlider = document.getElementById('homeVolumeSlider');
    const homeDisplay = document.getElementById('homeVolumeDisplay');
    
    if (homeSlider) homeSlider.value = percent;
    if (homeDisplay) homeDisplay.textContent = `${percent}%`;
    
    // Обновляем иконку
    if (titlebarIcon) {
        if (percent === 0) titlebarIcon.innerHTML = ic('mute');
        else if (percent < 30) titlebarIcon.innerHTML = ic('volume-low');
        else if (percent < 70) titlebarIcon.innerHTML = ic('volume-low');
        else titlebarIcon.innerHTML = ic('volume');
    }
    
    currentMediaVolume = percent;
    localStorage.setItem('mediaVolume', percent);
}

// Показать ползунок громкости
function showVolumeSlider() {
    const container = document.getElementById('volumeSliderContainer');
    const icon = document.getElementById('volumeIcon');
    if (!container) return;

    // ← вот этого не хватало: позиционируем от иконки каждый раз
    if (icon) {
        const r = icon.getBoundingClientRect();
        container.style.left = (r.left - 50) + 'px';      // −30 = левее, крути
        container.style.top  = (r.bottom + 10) + 'px';    // +10 = ниже, крути
    }

    container.style.display = 'block';
    volumeSliderVisible = true;

    if (volumeHideTimeout) {
        clearTimeout(volumeHideTimeout);
        volumeHideTimeout = null;
    }
}

// Скрыть ползунок громкости
function hideVolumeSlider() {
    const container = document.getElementById('volumeSliderContainer');
    if (container) {
        container.style.display = 'none';
        volumeSliderVisible = false;
    }
}

// Запланировать скрытие ползунка
function scheduleVolumeHide(delay = 2000) {
    if (volumeHideTimeout) {
        clearTimeout(volumeHideTimeout);
        volumeHideTimeout = null;
    }
    
    volumeHideTimeout = setTimeout(() => {
        hideVolumeSlider();
        volumeHideTimeout = null;
    }, delay);
}

// Инициализация громкости в тайтлбаре
function initTitlebarVolume() {
    const container = document.getElementById('volumeSliderContainer');
    const icon = document.getElementById('volumeIcon');
    const slider = document.getElementById('volumeSlider');
    
    if (!container || !icon || !slider) return;
    
    // Показываем при наведении на иконку
    icon.onmouseenter = () => {
        showVolumeSlider();
        // Если мышка на иконке - отменяем скрытие
        if (volumeHideTimeout) {
            clearTimeout(volumeHideTimeout);
            volumeHideTimeout = null;
        }
    };
    
    // Показываем при наведении на сам ползунок
    container.onmouseenter = () => {
        showVolumeSlider();
        if (volumeHideTimeout) {
            clearTimeout(volumeHideTimeout);
            volumeHideTimeout = null;
        }
    };
    
    // Скрываем когда мышка уходит с ползунка
    container.onmouseleave = () => {
        scheduleVolumeHide(1500);
    };
    
    // Скрываем когда мышка уходит с иконки (если не на ползунке)
    icon.onmouseleave = () => {
        // Проверяем, не наведена ли мышка на ползунок
        if (!container.matches(':hover')) {
            scheduleVolumeHide(1500);
        }
    };
    
    // Слайдер - синхронизация
    slider.oninput = async (e) => {
        const val = parseInt(e.target.value);
        await setMediaVolume(val);
        syncVolumeUI(val);
        
        // Показываем ползунок при взаимодействии
        showVolumeSlider();
        
        // Запланировать скрытие через 2 секунды после последнего движения
        scheduleVolumeHide(2000);
    };
    
    // Загружаем сохраненную громкость
    const savedVol = parseInt(localStorage.getItem('mediaVolume')) || 100;
    slider.value = savedVol;
    syncVolumeUI(savedVol);
    
    // Скрываем через 3 секунды после загрузки
    setTimeout(() => {
        if (!container.matches(':hover') && !icon.matches(':hover')) {
            hideVolumeSlider();
        }
    }, 3000);
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========

// Вызываем после загрузки DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initTitlebarVolume, 500);
    });
} else {
    setTimeout(initTitlebarVolume, 500);
}








// ========== TRAY CONTROLS INIT ==========
setTimeout(() => {
    let enabled = localStorage.getItem('showTrayControls') !== 'false';
    console.log('[TRAY] Initial state:', enabled);
    
    if (window.electronAPI && window.electronAPI.toggleTrayControls) {
        window.electronAPI.toggleTrayControls(enabled);
    }
    
    const checkbox = document.getElementById('showTrayControls');
    if (checkbox) {
        checkbox.checked = enabled;
    }
}, 2000);








        






         
// ============================================================
// ЧАТ: СОСТОЯНИЕ, ОНЛАЙН И УВЕДОМЛЕНИЯ
// ============================================================

let chatWebSocket = null;
let chatConnected = false;
let currentChatUser = null;
let unreadCount = 0;
let lastNotification = null;

 
let currentOnlineCount = 0;

 
function updateTitlebarOnline(count) {
    const counterEl = document.getElementById('titlebarOnlineCount');
    if (counterEl) {
         
        counterEl.textContent = '1';
    }
}

document.getElementById('titlebarOnline')?.addEventListener('click', () => {
    toggleChat();   
});

let notificationsEnabled = true;

function initNotificationToggle() {
    const toggle = document.getElementById('notificationToggle');
    if (toggle) {
         
        notificationsEnabled = localStorage.getItem('notificationsEnabled') !== 'false';
        toggle.checked = notificationsEnabled;
        
        toggle.addEventListener('change', (e) => {
            notificationsEnabled = e.target.checked;
            localStorage.setItem('notificationsEnabled', notificationsEnabled);
        });
    }
}

let typingTimeout = null;

function sendTyping() {
    if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
        chatWebSocket.send(JSON.stringify({ type: 'typing' }));
    }
}

// ============================================================
// БАЗА ЗНАНИЙ И GIGACHAT
// ============================================================

const KNOWLEDGE_URL = 'https://gigachattips.170610maksim.workers.dev/knowledge.txt';
let knowledgeCache = null;

async function loadKnowledge() {
    if (knowledgeCache) return knowledgeCache;
    
    try {
        console.log('📚 Загружаю базу знаний...');
        const response = await fetch(KNOWLEDGE_URL);
        knowledgeCache = await response.text();
        console.log('✅ База знаний загружена');
        return knowledgeCache;
    } catch (err) {
        console.error('❌ Ошибка загрузки базы:', err);
        return null;
    }
}

async function searchKnowledge(query) {
    const knowledge = await loadKnowledge();
    if (!knowledge) return null;
    
    console.log('🔍 Ищем в базе:', query);  // ← Добавь для отладки
    
    const lines = knowledge.split('\n').filter(line => 
        line.trim() && 
        !line.startsWith('===') && 
        !line.startsWith('🎵') &&
        !line.startsWith('---')
    );
    
    // Поиск с транслитерацией
    const lowerQuery = query.toLowerCase().trim();
    
    // Транслитерация
    const translitMap = {
        'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd',
        'е': 'e', 'ё': 'e', 'ж': 'zh', 'з': 'z', 'и': 'i',
        'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
        'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
        'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch',
        'ш': 'sh', 'щ': 'sch', 'ъ': '', 'ы': 'y', 'ь': '',
        'э': 'e', 'ю': 'yu', 'я': 'ya'
    };
    
    let translitQuery = lowerQuery;
    for (const [rus, lat] of Object.entries(translitMap)) {
        translitQuery = translitQuery.replace(new RegExp(rus, 'g'), lat);
    }
    
    console.log('🔍 Транслитерация:', translitQuery);  // ← Добавь для отладки
    
    // Ищем
    let results = lines.filter(line => 
        line.toLowerCase().includes(translitQuery) ||
        line.toLowerCase().includes(lowerQuery)
    );
    
    if (results.length === 0) {
        // Поиск по словам
        const words = translitQuery.split(' ');
        for (const word of words) {
            if (word.length > 2) {
                const found = lines.filter(line => line.toLowerCase().includes(word));
                if (found.length > 0) {
                    results = found;
                    break;
                }
            }
        }
    }
    
    if (results.length === 0) {
        console.log('❌ Ничего не найдено');
        return null;
    }
    
    console.log('✅ Найдено:', results[0]);  // ← Добавь для отладки
    return results.slice(0, 3).join('\n');
}

// Функция получения случайного факта
async function getRandomFact() {
    const knowledge = await loadKnowledge();
    if (!knowledge) return _t('js.muzyka_eto_zhizn_2');
    
    const lines = knowledge.split('\n').filter(line => 
        line.trim() && 
        !line.startsWith('=') && 
        !line.startsWith('🎵') &&
        !line.startsWith('===')
    );
    
    return lines[Math.floor(Math.random() * lines.length)] || _t('js.muzyka_eto_zhizn_2');
}

 
async function askGigaChat(question) {
    // === 1. ИСТОРИЯ КАК МАССИВ ===
    const recentHistory = chatHistory
        .filter(m => m && m.content && (m.role === 'user' || m.role === 'assistant'))
        .slice(-12)
        .map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: String(msg.content)
        }));

    // === 2. ТРЕК ИЗ МЕДИАФАЙЛОВ ===
    let trackText = null;
    try {
        if (window.electronAPI && window.electronAPI.getMediaFromFiles) {
            const media = await window.electronAPI.getMediaFromFiles();
            if (media && media.title && media.title !== _t('js.ne_igraet') && media.title !== 'null') {
                trackText = media.artist
                    ? `${media.title} — ${media.artist}`
                    : media.title;
            }
        }
    } catch (e) {
        console.warn('[AI] getMediaFromFiles error:', e);
    }
    // Fallback: DOM home
    if (!trackText) {
        const titleEl = document.getElementById('homeTrackTitle');
        const artistEl = document.getElementById('homeTrackArtist');
        if (titleEl && titleEl.textContent && titleEl.textContent !== '—' && titleEl.textContent !== _t('js.ne_igraet')) {
            trackText = artistEl?.textContent && artistEl.textContent !== '—'
                ? `${titleEl.textContent} — ${artistEl.textContent}`
                : titleEl.textContent;
        }
    }

    // === 3. АКТУАЛЬНАЯ ВЕРСИЯ + TIP из воркера ===
    let latestVersionInfo = null;
    let tip = null;
    try {
        const [u, t] = await Promise.allSettled([
            fetch('https://tips-proxy.170610maksim.workers.dev/check-update?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' }),
            fetch('https://tips-proxy.170610maksim.workers.dev/tip?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' })
        ]);

        if (u.status === 'fulfilled' && u.value.ok) {
            const d = await u.value.json();
            console.log('[AI] /check-update raw:', d);
            if (d && d.latestVersion) {
                latestVersionInfo = {
                    latestVersion: d.latestVersion,
                    releaseDate: d.releaseDate || null,
                    releaseNotes: Array.isArray(d.releaseNotes) ? d.releaseNotes : []
                };
            }
        } else {
            console.warn('[AI] /check-update fetch failed:', u.status === 'rejected' ? u.reason : u.value?.status);
        }

        if (t.status === 'fulfilled' && t.value.ok) {
            const d = await t.value.json();
            if (d && d.tip) tip = d.tip;
        }
    } catch (e) {
        console.warn('[AI] context fetch error:', e.message);
    }
    
    // Топ-3 исполнителя пользователя по времени
let userTopArtists = [];
try {
    if (typeof getTopArtistsByTime === 'function') {
        userTopArtists = getTopArtistsByTime(3).map(a => a.name);
    }
} catch (e) {}



    // === 4. СОБИРАЕМ CONTEXT ===
const context = {
    track: trackText,
    appVersion: APP_VERSION,
    latestVersionInfo,
    tip,
    userTopArtists
};

    console.log('🎯 [AI] context:', context);

    // === 5. Временное сообщение «Думаю...» ===
    const statusMsgEl = addChatMessage(
        _t('js.dumayu_nad_0', question.slice(0, 50)),
        false,
        'system'
    );

    // === 6. Запрос ===
    try {
        const result = await window.electronAPI.askAI(question, recentHistory, context);
        if (statusMsgEl) statusMsgEl.remove();

        if (!result.ok) {
            addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
            console.error('AI error:', result.error);
            return;
        }

const processed = await processAIResponse(result.text);
if (processed && processed.trim()) {
    addChatMessage(`🤖 ${processed}`, false, 'AI');
}
    } catch (err) {
        console.error('AI error:', err);
        if (statusMsgEl) statusMsgEl.remove();
        addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
    }
}


     
     
    


// ============================================================
// ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: СПИСОК
// ============================================================

let customSites = [];

function loadCustomSites() {
    const saved = localStorage.getItem('customSites');
    if (saved) customSites = JSON.parse(saved);
    renderCustomSites();
    renderServices();  
}

function renderCustomSites() {
    const container = document.getElementById('customSitesList');
    if (!container) return;
    container.innerHTML = '';
    
    customSites.forEach((site, i) => {
        const div = document.createElement('div');
        div.className = 'custom-site-item';
        div.style.display = 'flex';
        div.style.gap = '8px';
        div.style.marginBottom = '8px';
        div.style.alignItems = 'center';
        
        div.innerHTML = `
            <input type="text" value="${escapeHtml(site.name)}" data-idx="${i}" data-field="name" style="flex: 1; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); padding: 6px; border-radius: 5px;">
            <input type="url" value="${escapeHtml(site.url)}" data-idx="${i}" data-field="url" style="flex: 2; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); padding: 6px; border-radius: 5px;">
            <button class="remove-site-btn" data-idx="${i}" style="background: #ff4444; border: none; border-radius: 20px; width: 28px; height: 28px; cursor: pointer; color: white; display: flex; align-items: center; justify-content: center;"><i class="ic ic-close"></i></button>
        `;
        container.appendChild(div);
    });
    
     
    document.querySelectorAll('.custom-site-item input').forEach(input => {
        input.addEventListener('change', (e) => {
            const idx = parseInt(e.target.dataset.idx);
            const field = e.target.dataset.field;
            customSites[idx][field] = e.target.value;
            localStorage.setItem('customSites', JSON.stringify(customSites));
            renderServicesList();
            renderServices();
        });
    });
    
    document.querySelectorAll('.remove-site-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.dataset.idx);
        const customId = `custom_${idx}`;
        
         
        const indexInActive = activeServices.indexOf(customId);
        if (indexInActive !== -1) {
            activeServices.splice(indexInActive, 1);
            localStorage.setItem('activeServices', JSON.stringify(activeServices));
        }
        
         
        customSites.splice(idx, 1);
        localStorage.setItem('customSites', JSON.stringify(customSites));
        
         
        const wv = document.getElementById(customId);
        if (wv) wv.remove();
        
         
        renderCustomSites();
        renderServicesList();
        renderServices();
        
        showToast(_t('js.sayt_udalen'), 'info');
    });
});
}

window.electronAPI.onMinimizeWindow(() => {
     
    setTimeout(() => {
        window.electronAPI.windowCtrl('min');
    }, 100);
});

 
// ============================================================
// GIF-ФОН
// ============================================================

let currentGifUrl = null;
let gifIntensityValue = 0;

 
function loadSavedGif() {
    const savedGif = localStorage.getItem('gifVisualizerUrl');
    if (savedGif && savedGif !== 'undefined' && savedGif !== 'null') {
        currentGifUrl = savedGif;
        const gifOverlay = document.getElementById('gifOverlay');
        gifOverlay.src = savedGif;
        gifOverlay.style.display = 'none';
        showGifPreview(savedGif);
        console.log('✅ GIF загружен из localStorage');
    }
}

 
function showGifPreview(url) {
    const previewDiv = document.getElementById('gifPreview');
    const previewImg = document.getElementById('gifPreviewImg');
    if (url && url !== 'undefined') {
        previewImg.src = url;
        previewDiv.style.display = 'block';
    } else {
        previewDiv.style.display = 'none';
    }
}

 
function pauseGifAnimation(pause) {
    const gifOverlay = document.getElementById('gifOverlay');
    if (!gifOverlay) return;
    
    if (pause) {
         
        if (gifOverlay.src && !gifOverlay.dataset.originalSrc) {
            gifOverlay.dataset.originalSrc = gifOverlay.src;
        }
         
        gifOverlay.style.animationPlayState = 'paused';
         
        if (gifOverlay.src) {
            const currentSrc = gifOverlay.src;
            gifOverlay.src = '';
            gifOverlay.src = currentSrc;
        }
    }
}

 
document.getElementById('gifFileInput')?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.includes('gif')) {
        showToast(_t('js.pozhaluysta_vyberite_gif_fayl'), 'error');
        return;
    }
    
     
    const reader = new FileReader();
    reader.onload = (event) => {
        const base64 = event.target.result;
        currentGifUrl = base64;
        const gifOverlay = document.getElementById('gifOverlay');
        gifOverlay.src = base64;
        gifOverlay.style.display = 'none';
        localStorage.setItem('gifVisualizerUrl', base64);
        showGifPreview(base64);
        showToast(_t('js.gif_zagruzhen_vyberite_rezhim_gif_an'), 'success');
    };
    reader.readAsDataURL(file);
});

 
document.getElementById('previewGifBtn')?.addEventListener('click', () => {
    if (currentGifUrl && currentGifUrl !== 'undefined') {
        const win = window.open();
        win.document.write(`<img src="${currentGifUrl}" style="max-width: 100%;">`);
    } else {
        showToast(_t('js.snachala_vyberite_gif_fayl'), 'error');
    }
});

 
document.getElementById('clearGifBtn')?.addEventListener('click', () => {
    currentGifUrl = null;
    localStorage.removeItem('gifVisualizerUrl');
    const gifOverlay = document.getElementById('gifOverlay');
    gifOverlay.src = '';
    gifOverlay.style.display = 'none';
    document.getElementById('gifFileInput').value = '';
    document.getElementById('gifPreview').style.display = 'none';
    showToast(_t('js.gif_udalen'), 'info');
});

 
loadSavedGif();


// ============================================================
// СПЛЕШ-ЭКРАН
// ============================================================

let splashInterval;
let splashProgress = 0;

const WORKER_URL_SMS = 'https://tips-proxy.170610maksim.workers.dev';

async function loadSplashContent() {
    try {

        const leftRes = await fetch(`${WORKER_URL_SMS}/left?lang=${encodeURIComponent(I18N.tag)}`);
        const leftData = await leftRes.json();
        
        const leftDiv = document.getElementById('splashLeftContent');
        leftDiv.innerHTML = `
            <div style="background: rgba(var(--accent-rgb, 29, 185, 84), 0.1); border-radius: 16px; padding: 20px; border-left: 3px solid ${leftData.bgColor || '#1DB954'};">
                <div style="font-size: 48px; margin-bottom: 10px;">${leftData.icon || '🎵'}</div>
                <h3 style="color: var(--accent-color); margin-bottom: 10px;">${leftData.title}</h3>
                <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 15px;">${leftData.content}</p>
                <a href="#" onclick="window.electronAPI.openExternal('${leftData.link}'); return false;" style="color: var(--accent-color); text-decoration: none; font-size: 12px;">${leftData.button} →</a>
            </div>
        `;
        

        const rightRes = await fetch(`${WORKER_URL_SMS}/right?lang=${encodeURIComponent(I18N.tag)}`);
        const rightData = await rightRes.json();
        
        const rightDiv = document.getElementById('splashRightContent');
        rightDiv.innerHTML = `
            <div style="background: rgba(29,185,84,0.1); border-radius: 16px; padding: 20px; border-right: 3px solid var(--accent-color);">
                <div style="font-size: 48px; margin-bottom: 10px;">${rightData.icon || '👥'}</div>
                <h3 style="color: var(--accent-color); margin-bottom: 10px;">${rightData.title}</h3>
                <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 15px;">${rightData.content}</p>
            </div>
        `;
        
         
        const tipRes = await fetch(`${WORKER_URL_SMS}/tip?lang=${encodeURIComponent(I18N.tag)}`);
        const tipData = await tipRes.json();
        document.getElementById('splashTip').textContent = tipData.tip;
        
    } catch (err) {
        console.log('Ошибка загрузки контента:', err);
        document.getElementById('splashTip').textContent = _t('js.dobro_pozhalovat_v_musichub');
    }
}

async function showSplash() {
    const splash = document.getElementById('splashScreen');
    const progressBar = document.querySelector('.splash-progress-bar');
    
    await loadSplashContent();
    
    splashProgress = 0;
    splashInterval = setInterval(() => {
        splashProgress += 2;
        if (progressBar) progressBar.style.width = splashProgress + '%';
        if (splashProgress >= 100) {
            clearInterval(splashInterval);
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => splash.remove(), 500);
            }, 200);
        }
    }, 100);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(showSplash, 100);
});

document.getElementById('activatePremiumBtn')?.addEventListener('click', async () => {
    const key = document.getElementById('premiumKey').value.trim().toUpperCase();
    if (!key) {
        showToast(_t('js.vvedite_klyuch'), 'error');
        return;
    }

    const deviceId = await getDeviceId();
    
    try {
        const response = await fetch('https://premium-api.170610maksim.workers.dev/activate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, deviceId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.premium_aktivirovan'), 'success');
            localStorage.removeItem('premium_status');
            await checkPremiumStatus();
            location.reload();
        } else {
            showToast(data.error || _t('js.nevernyy_klyuch'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_aktivacii_2'), 'error');
    }
});





// ========== ПРОСТОЙ ПОЛЗУНОК ГРОМКОСТИ (ТОЛЬКО ЧЕРЕЗ VolumeController) ==========
(function() {
    let currentVolumePercent = 100;
    let volumeManager = null;
    
    async function initVolumeManager() {
        volumeManager = new VolumeManager();
        
        // Загружаем сохранённую громкость
        const saved = localStorage.getItem('globalVolume');
        let startVolume = 1.0; // по умолчанию 100%
        
        if (saved !== null) {
            startVolume = parseFloat(saved);
            currentVolumePercent = startVolume * 100;
        }
        
        // ОТПРАВЛЯЕМ В MICROSOFT MIXER ПРИ ЗАПУСКЕ
        await volumeManager.setVolume(startVolume * 100);
        
        // Обновляем adaptiveOriginalVolume
        if (typeof adaptiveOriginalVolume !== 'undefined') {
            adaptiveOriginalVolume = startVolume;
            adaptiveCurrentVol = startVolume;
        }
        
        updateIcon(currentVolumePercent);
        
        console.log(`🔊 Установлена громкость при запуске: ${Math.round(startVolume * 100)}%`);
        return currentVolumePercent;
    }
    
    function updateIcon(percent) {
        const icon = document.getElementById('volumeIcon');
        const percentSpan = document.getElementById('volumePercent');
        if (icon) {
            if (percent === 0) icon.innerHTML = ic('mute');
            else if (percent < 30) icon.innerHTML = ic('volume-low');
            else if (percent < 70) icon.innerHTML = ic('volume-low');
            else icon.innerHTML = ic('volume');
        }
        if (percentSpan) {
            percentSpan.textContent = `${percent}%`;
        }
    }
    
    async function setVolume(percent) {
        currentVolumePercent = Math.max(1, Math.min(100, percent));
        localStorage.setItem('globalVolumePercent', currentVolumePercent);
        localStorage.setItem('globalVolume', currentVolumePercent / 100);
        
        // Обновляем adaptiveOriginalVolume
        if (typeof adaptiveOriginalVolume !== 'undefined') {
            adaptiveOriginalVolume = currentVolumePercent / 100;
        }
        
        updateIcon(currentVolumePercent);
        
        if (volumeManager) {
            await volumeManager.setVolume(currentVolumePercent);
        }
    }
    
    function createUI() {
        if (document.getElementById('volumeControl')) return;
        const urlBar = document.querySelector('.url-bar-container');
        if (!urlBar) return;
        
        const html = `
            <div id="volumeControl" style="position: relative; display: inline-flex; align-items: center; margin-left: 8px;">
                <div id="volumeIcon" style="font-size: 16px; padding: 4px 8px; cursor: pointer;"><i class="ic ic-volume"></i></div>
                <div id="volumeSliderContainer" style="position: absolute; top: 100%; left: 0; margin-top: 8px; background: #1e1e1e; border-radius: 8px; padding: 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10000; display: none; min-width: 130px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <input type="range" id="volumeSlider" min="0" max="100" value="100" style="flex: 1; height: 4px; -webkit-appearance: none; background: #555; border-radius: 2px;">
                        <span id="volumePercent" style="font-size: 11px; min-width: 35px; text-align: right; color: var(--text-secondary);">100%</span>
                    </div>
                </div>
            </div>
        `;
        urlBar.insertAdjacentHTML('afterend', html);
        
        const style = document.createElement('style');
        style.textContent = `#volumeSlider::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: var(--accent-color, #1DB954); cursor: pointer; }`;
        document.head.appendChild(style);
    }
    
    function init() {
        createUI();
        
        const container = document.getElementById('volumeSliderContainer');
        const icon = document.getElementById('volumeIcon');
        const slider = document.getElementById('volumeSlider');
        if (!container || !icon || !slider) return;
        
        const parent = container.parentElement;
        if (parent && getComputedStyle(parent).position !== 'relative') {
            parent.style.position = 'relative';
        }
        
        let hideTimeout;
        icon.onmouseenter = () => {
            if (hideTimeout) clearTimeout(hideTimeout);
            container.style.display = 'block';
        };
        container.onmouseenter = () => {
            if (hideTimeout) clearTimeout(hideTimeout);
            container.style.display = 'block';
        };
        container.onmouseleave = () => {
            hideTimeout = setTimeout(() => {
                container.style.display = 'none';
            }, 500);
        };
        
        slider.oninput = (e) => {
            const val = parseInt(e.target.value);
            setVolume(val);
        };
        
        // Загружаем и устанавливаем положение слайдера
        initVolumeManager().then((savedPercent) => {
            slider.value = savedPercent;
            updateIcon(savedPercent);
        });
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();




class VolumeManager {
    constructor(port = 9876) {
        this.baseUrl = `http://localhost:${port}`;
        this.isServerRunning = false;
        this.startPromise = null;
    }
    
    async checkServer() {
        try {
            const response = await fetch(`${this.baseUrl}/ping`, {
                method: 'GET',
                signal: AbortSignal.timeout(500)
            });
            this.isServerRunning = response.ok;
            return this.isServerRunning;
        } catch (error) {
            this.isServerRunning = false;
            return false;
        }
    }
    
    async waitForServer(maxAttempts = 20) {
        for (let i = 0; i < maxAttempts; i++) {
            if (await this.checkServer()) return true;
            await new Promise(r => setTimeout(r, 200));
        }
        return false;
    }
    
    async setVolume(volumePercent) {
        // Ждём или запускаем сервер
        if (!this.isServerRunning) {
            const started = await this.startServer();
            if (started) {
                const ready = await this.waitForServer();
                if (!ready) {
                    console.log('Сервер не ответил');
                    return false;
                }
            }
        }
        
        try {
            const response = await fetch(`${this.baseUrl}/set-volume`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ volume: volumePercent / 100 })
            });
            const result = await response.json();
            return result.success === true;
        } catch (error) {
            console.error('Ошибка:', error);
            this.isServerRunning = false;
            return false;
        }
    }
    
    async startServer() {
        if (this.startPromise) return this.startPromise;
        
        this.startPromise = (async () => {
            try {
                if (window.require) {
                    const { exec } = window.require('child_process');
                    const path = window.require('path');
                    const exePath = path.join(process.cwd(), 'VolumeController.exe');
                    
                    exec(`"${exePath}"`, { detached: true }, (error) => {
                        if (error) console.error('Ошибка запуска:', error);
                    });
                    
                    await new Promise(r => setTimeout(r, 500));
                    return true;
                }
                return false;
            } catch (error) {
                console.error('Ошибка:', error);
                return false;
            }
        })();
        
        return this.startPromise;
    }
}

// Создаём глобальный экземпляр
const volumeControl = new VolumeManager();

// Функция для удобного вызова
async function setMusicHubVolume(volume) {
    // volume от 0 до 1 (0.5 = 50%)
    const success = await window.electronAPI.setMusicHubVolume(Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, Number(volume) || 0)));
    

}

// Сделаем функцию глобальной для вызова из консоли и кнопок
window.setMusicHubVolume = setMusicHubVolume;

// Пример: привязываем к существующему ползунку громкости (если есть)
setTimeout(() => {
    const volumeSlider = document.getElementById('volumeSlider');
    if (volumeSlider) {
        // Добавляем обработчик, который будет менять громкость musichub и electron
        volumeSlider.addEventListener('input', (e) => {
            const vol = parseInt(e.target.value, 10) / 100;
            setMusicHubVolume(vol);
        });
    }
}, 1000);


// Примеры использования:
// (примеры отключены: они реально выполнялись при старте, а последний ставил громкость в 0)
// setMusicHubVolume(0.5); // 50%
// setMusicHubVolume(0.3); // 30%

// Можно привязать к кнопкам
document.getElementById('musicVolumeUp')?.addEventListener('click', () => {
    setMusicHubVolume(0.7);
});

document.getElementById('musicVolumeDown')?.addEventListener('click', () => {
    setMusicHubVolume(0.3);
});
















































// ============================================================
// ПАСХАЛКА — клик по версии
// ============================================================
(function initEasterEgg() {
    const REQUIRED_CLICKS = 10;
    const COOLDOWN_MS = 2 * 60 * 60 * 1000; // 2 часа
    const LOCK_MS = 3000;
    const COOLDOWN_KEY = 'easterEggLastOpened';
    const TIME_API = 'https://young-tooth-0eb6.mawba-1230.workers.dev/';

    let clickCount = 0;
    let clickResetTimer = null;
    let eggOpen = false;
    let serverTimeOffset = 0;
    let serverTimeReady = false;

    // --- СЕРВЕРНОЕ ВРЕМЯ ---
    async function fetchServerTime() {
        try {
            const t0 = Date.now();
            const resp = await fetch(TIME_API, { cache: 'no-store' });
            if (!resp.ok) throw new Error();
            const data = await resp.json();
            const t1 = Date.now();
            if (!data || typeof data.time !== 'number') throw new Error();
            serverTimeOffset = data.time - (t0 + (t1 - t0) / 2);
            serverTimeReady = true;
        } catch (e) {
            serverTimeReady = false;
        }
    }
    fetchServerTime();
    setInterval(() => { if (!document.hidden) fetchServerTime(); }, 10 * 60 * 1000);

    function getNow() { return serverTimeReady ? Date.now() + serverTimeOffset : Date.now(); }

    // --- КУЛДАУН ---
    function isOnCooldown() {
        const last = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0');
        return (getNow() - last) < COOLDOWN_MS;
    }
    function setCooldown() { localStorage.setItem(COOLDOWN_KEY, getNow().toString()); }

    // --- 1 МАРТА ---
    function isFirstOfMarch() {
        const d = new Date(getNow());
        return d.getMonth() === 2 && d.getDate() === 1;
    }

    // --- 3D ТОРТ SVG ---
    const CAKE_SVG = `
        <svg class="cake-svg" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="cakeGlow" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stop-color="#ffd8e8" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#ffd8e8" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="layerBottom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffb3c6"/><stop offset="100%" stop-color="#a8405a"/>
                </linearGradient>
                <linearGradient id="layerMiddle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffd8a8"/><stop offset="100%" stop-color="#c98a3a"/>
                </linearGradient>
                <linearGradient id="layerTop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#c9a0ff"/><stop offset="100%" stop-color="#6a3fb8"/>
                </linearGradient>
                <linearGradient id="icing" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fff6fa"/><stop offset="100%" stop-color="#e0b8c8"/>
                </linearGradient>
                <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7a4e2b"/><stop offset="100%" stop-color="#3a220e"/>
                </linearGradient>
                <radialGradient id="flameGlow">
                    <stop offset="0%" stop-color="#ffcc00" stop-opacity="0.8"/><stop offset="100%" stop-color="#ffcc00" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="160" cy="170" r="140" fill="url(#cakeGlow)"/>
            <ellipse cx="160" cy="282" rx="130" ry="20" fill="rgba(0,0,0,0.5)"/>
            <ellipse cx="160" cy="272" rx="125" ry="20" fill="url(#plate)"/>
            <ellipse cx="160" cy="265" rx="125" ry="20" fill="#9a6a44"/>
            <path d="M55 265 L55 210 Q55 200 65 200 L255 200 Q265 200 265 210 L265 265 Q265 275 255 275 L65 275 Q55 275 55 265 Z" fill="url(#layerBottom)"/>
            <path d="M60 210 Q60 205 65 205 L70 205 L70 270 Q60 270 60 265 Z" fill="rgba(255,255,255,0.18)"/>
            <path d="M55 220 Q90 235 130 220 Q160 210 190 220 Q230 235 265 220 L265 235 Q230 250 190 235 Q160 225 130 235 Q90 250 55 235 Z" fill="rgba(0,0,0,0.15)"/>
            <path d="M55 210 Q70 240 90 210 T125 210 T160 210 T195 210 T230 210 T265 210 L265 225 Q230 250 195 225 Q160 205 125 225 Q90 250 55 225 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="200" rx="105" ry="16" fill="#ffd8e8"/>
            <ellipse cx="160" cy="198" rx="100" ry="13" fill="#fff0f6"/>
            <path d="M90 200 L90 155 Q90 145 100 145 L220 145 Q230 145 230 155 L230 200 Z" fill="url(#layerMiddle)"/>
            <path d="M95 155 Q95 150 100 150 L105 150 L105 198 Q95 198 95 195 Z" fill="rgba(255,255,255,0.18)"/>
            <path d="M90 165 Q120 178 155 165 Q190 152 230 165 L230 178 Q190 190 155 178 Q120 190 90 178 Z" fill="rgba(0,0,0,0.15)"/>
            <path d="M90 155 Q110 180 130 155 T170 155 T210 155 T230 155 L230 168 Q210 192 190 168 Q170 148 150 168 Q130 192 110 168 Q90 155 90 168 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="145" rx="70" ry="11" fill="#ffe6c7"/>
            <ellipse cx="160" cy="143" rx="65" ry="9" fill="#fff5e0"/>
            <path d="M125 145 L125 105 Q125 98 132 98 L188 98 Q195 98 195 105 L195 145 Z" fill="url(#layerTop)"/>
            <path d="M128 105 Q128 102 132 102 L136 102 L136 143 Q128 143 128 140 Z" fill="rgba(255,255,255,0.22)"/>
            <path d="M125 115 Q145 124 165 115 Q185 106 195 115 L195 125 Q185 133 165 125 Q145 133 125 125 Z" fill="rgba(0,0,0,0.18)"/>
            <path d="M125 105 Q138 125 152 105 Q165 125 178 105 Q190 125 195 105 L195 115 Q185 135 170 115 Q160 105 150 115 Q138 135 125 115 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="98" rx="35" ry="7" fill="#e0c8ff"/>
            <ellipse cx="160" cy="96" rx="31" ry="5" fill="#f0e5ff"/>
            <ellipse cx="160" cy="97" rx="10" ry="3" fill="rgba(0,0,0,0.3)"/>
            <rect x="156" y="52" width="9" height="46" rx="3" fill="#ffe066"/>
            <rect x="156" y="52" width="3" height="46" rx="2" fill="#fff5b0"/>
            <rect x="162" y="52" width="3" height="46" rx="2" fill="#d4a800"/>
            <rect x="156" y="60" width="9" height="2" fill="#d4a800"/>
            <rect x="156" y="70" width="9" height="2" fill="#d4a800"/>
            <rect x="156" y="80" width="9" height="2" fill="#d4a800"/>
            <line x1="160.5" y1="52" x2="160.5" y2="44" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <circle cx="160.5" cy="38" r="30" fill="url(#flameGlow)"/>
            <g class="candle-flame" id="candleFlame">
                <path d="M160.5 20 Q168 30 168 38 Q168 46 160.5 48 Q153 46 153 38 Q153 30 160.5 20 Z" fill="#ff8800" opacity="0.9"/>
                <path d="M160.5 26 Q165 34 165 40 Q165 46 160.5 47 Q156 46 156 40 Q156 34 160.5 26 Z" fill="#ffcc00"/>
                <ellipse cx="160.5" cy="40" rx="3" ry="6" fill="#fff5b0"/>
            </g>
            <circle cx="95" cy="230" r="2.5" fill="#fff" opacity="0.8"/>
            <circle cx="220" cy="245" r="2" fill="#fff" opacity="0.7"/>
            <circle cx="130" cy="175" r="2" fill="#fff" opacity="0.8"/>
            <circle cx="190" cy="125" r="2" fill="#fff" opacity="0.7"/>
        </svg>
    `;

    // --- КОНФЕТИ ---
    function spawnConfetti(container, cx, cy, count = 150) {
        if (!container) return;
        const colors = ['#ff2a2a', '#ffcc00', '#1DB954', '#4ecdc4', '#ffb3c6', '#c9a0ff', '#ffffff'];
        for (let i = 0; i < count; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = cx + 'px';
            piece.style.top = cy + 'px';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            if (Math.random() > 0.6) piece.style.borderRadius = '50%';
            if (Math.random() > 0.7) piece.style.width = '6px';
            if (Math.random() > 0.7) piece.style.height = '20px';

            // Разлетаемся в стороны (dx) и ВВЕРХ (dy отрицательный)
            const dx = (Math.random() - 0.5) * window.innerWidth * 1.5;
            const dy = -(Math.random() * 0.6 + 0.4) * window.innerHeight; // от 40% до 100% высоты экрана ВВЕРХ
            
            const rot = (Math.random() - 0.5) * 1440;
            const dur = 1.5 + Math.random() * 1.5;

            piece.style.setProperty('--dx', dx + 'px');
            piece.style.setProperty('--dy', dy + 'px');
            piece.style.setProperty('--rot', rot + 'deg');
            piece.style.animationDuration = dur + 's';

            container.appendChild(piece);
            setTimeout(() => piece.remove(), dur * 1000 + 100);
        }
    }

    // --- КРАСНАЯ КНОПКА ---
    function openRedButtonEgg() {
        if (eggOpen) return;
        eggOpen = true;

        const overlay = document.createElement('div');
        overlay.id = 'easterEggOverlay';
        overlay.innerHTML = `
            <div id="easterEggConfettiBox"></div>
            <button id="easterEggButton"><div class="ring-inner"></div></button>
        `;
        document.body.appendChild(overlay);

        const btn = overlay.querySelector('#easterEggButton');
        const confettiBox = overlay.querySelector('#easterEggConfettiBox');
        let locked = false; // Больше нет блокировки

        requestAnimationFrame(() => {
            overlay.classList.add('open');
            setTimeout(() => btn.classList.add('shown'), 50);
        });

        // Клик по кнопке
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            setTimeout(() => spawnConfetti(confettiBox, cx, cy, 200), 80);

            setTimeout(() => {
                btn.classList.remove('shown');
                overlay.classList.remove('open');
                setTimeout(() => {
                    overlay.remove();
                    eggOpen = false;
                    setCooldown();
                }, 500);
            }, 1500);
        });
    }

    // --- ТОРТ ---
    function openCakeEgg() {
        if (eggOpen) return;
        eggOpen = true;

        const overlay = document.createElement('div');
        overlay.id = 'easterEggOverlay';
        document.body.appendChild(overlay);

        const cake = document.createElement('div');
        cake.id = 'easterEggCake';
        cake.innerHTML = CAKE_SVG;
        document.body.appendChild(cake);

        requestAnimationFrame(() => {
            overlay.classList.add('open');
            setTimeout(() => cake.classList.add('shown'), 50);
        });

        const flame = cake.querySelector('#candleFlame');

        setTimeout(() => {
            if (flame) flame.classList.add('dying');
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const smoke = document.createElement('div');
                    smoke.className = 'cake-smoke';
                    cake.appendChild(smoke);
                    setTimeout(() => smoke.remove(), 1500);
                }, i * 150);
            }
        }, 2000);

        setTimeout(() => {
            cake.classList.add('exploding');
            setTimeout(() => {
                const shard = document.createElement('div');
                shard.id = 'cakeShard';
                shard.innerHTML = `
                    <div style="width: 240px; height: 200px; background: radial-gradient(circle at 40% 35%, #ffd8e8, #c97090 60%, #8a3050 100%); border-radius: 30% 60% 50% 40%; box-shadow: 0 20px 60px rgba(255,100,150,0.7), inset 0 -20px 40px rgba(80,20,40,0.5), inset 0 20px 40px rgba(255,230,240,0.5); transform: rotate(25deg); position: relative; overflow: hidden;">
                        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 40%; background: linear-gradient(180deg, #fff6fa, #e0b8c8); border-radius: 30% 60% 0 0;"></div>
                        <div style="position: absolute; top: 40%; left: 0; width: 100%; height: 18%; background: linear-gradient(180deg, #ffd8a8, #c98a3a);"></div>
                        <div style="position: absolute; top: 6%; left: 20%; width: 50%; height: 8%; background: rgba(255,255,255,0.7); border-radius: 50%; filter: blur(3px);"></div>
                        <div style="position: absolute; bottom: 15%; right: 15%; width: 30px; height: 30px; background: #c9a0ff; border-radius: 50%;"></div>
                    </div>
                `;
                document.body.appendChild(shard);

                setTimeout(() => shard.classList.add('flying'), 30);
                setTimeout(() => shard.classList.add('covering'), 700);
                setTimeout(() => shard.classList.add('fading'), 1400);

                setTimeout(() => {
                    shard.remove();
                    cake.remove();
                    overlay.remove();
                    eggOpen = false;
                    setCooldown();
                }, 4200);
            }, 400);
        }, 2800);

        // !!! БОЛЬШЕ НЕТ КЛИКА ПО ФОНУ ДЛЯ ЗАКРЫТИЯ !!!
    }

    // --- КЛИК ПО ВЕРСИИ ---
    function onVersionClick() {
        if (eggOpen) return; // если уже открыто - не реагируем
        if (isOnCooldown()) return;

        const versionEl = document.getElementById('easterEggVersion');
        if (!versionEl) return;

        clickCount++;

        if (clickCount >= 7) versionEl.classList.add('warming');

        if (clickResetTimer) clearTimeout(clickResetTimer);
        clickResetTimer = setTimeout(() => {
            clickCount = 0;
            versionEl.classList.remove('warming');
        }, 3000);

        if (clickCount >= REQUIRED_CLICKS) {
            clickCount = 0;
            versionEl.classList.remove('warming');

            if (isFirstOfMarch()) openCakeEgg();
            else openRedButtonEgg();
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.body.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'easterEggVersion') onVersionClick();
        });
            document.getElementById('resetSettingsBtn')?.addEventListener('click', resetSettingsToDefaults);
    });

    window.easterEgg = {
        reset: () => { localStorage.removeItem(COOLDOWN_KEY); clickCount = 0; },
        forceRed: () => openRedButtonEgg(),
        forceCake: () => openCakeEgg(),
        status: () => ({ clicks: clickCount, onCooldown: isOnCooldown(), isMarchFirst: isFirstOfMarch() })
    };
})();
























// ============================================================
// ПАНЕЛЬ РАСШИРЕНИЙ — ЕДИНАЯ ИНИЦИАЛИЗАЦИЯ
// ============================================================

// Флаг защиты от закрытия при внутренних кликах
window.ignoreOutsideClick = false;
window.markInternalClick = function() {
    window.ignoreOutsideClick = true;
    setTimeout(() => { window.ignoreOutsideClick = false; }, 400);
};

// Перетаскивание панели
function initDraggableArtworkPanel() {
    const panel = document.getElementById('extensionsPanel');
    if (!panel) return;
    
    // Если уже инициализировано — не дублируем
    if (panel._dragInitialized) return;
    panel._dragInitialized = true;
    
    let isDragging = false;
    let dragStartX, dragStartY;
    let panelStartLeft, panelStartTop;
    
    function getBounds() {
        const titlebar = document.getElementById('titlebar');
        const sidebar = document.getElementById('sidebar');
        const minX = sidebar ? sidebar.offsetWidth + 10 : 80;
        const minY = titlebar ? titlebar.offsetHeight + 10 : 40;
        const maxX = window.innerWidth - panel.offsetWidth - 10;
        const maxY = window.innerHeight - panel.offsetHeight - 10;
        return { minX, minY, maxX, maxY };
    }
    
    const header = panel.querySelector('.ext-panel-header');
    if (!header) return;
    
    header.style.cursor = 'grab';
    header.style.userSelect = 'none';
    
    header.addEventListener('mousedown', (e) => {
        if (e.target.closest('#closeExtensionsPanelBtn')) return;
        
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        
        const rect = panel.getBoundingClientRect();
        panelStartLeft = rect.left;
        panelStartTop = rect.top;
        
        panel.style.position = 'fixed';
        panel.style.margin = '0';
        panel.style.left = panelStartLeft + 'px';
        panel.style.top = panelStartTop + 'px';
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        
        header.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;
        
        let newLeft = panelStartLeft + deltaX;
        let newTop = panelStartTop + deltaY;
        
        const bounds = getBounds();
        newLeft = Math.max(bounds.minX, Math.min(bounds.maxX, newLeft));
        newTop = Math.max(bounds.minY, Math.min(bounds.maxY, newTop));
        
        panel.style.left = newLeft + 'px';
        panel.style.top = newTop + 'px';
    });
    
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            localStorage.setItem('artworkPanelLeft', panel.style.left);
            localStorage.setItem('artworkPanelTop', panel.style.top);
            isDragging = false;
            header.style.cursor = 'grab';
        }
    });
    
    // Восстановление позиции
    const savedLeft = localStorage.getItem('artworkPanelLeft');
    const savedTop = localStorage.getItem('artworkPanelTop');
    if (savedLeft && savedTop) {
        panel.style.position = 'fixed';
        panel.style.left = savedLeft;
        panel.style.top = savedTop;
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        
        setTimeout(() => {
            const bounds = getBounds();
            let left = parseFloat(panel.style.left);
            let top = parseFloat(panel.style.top);
            if (left < bounds.minX) panel.style.left = bounds.minX + 'px';
            if (left > bounds.maxX) panel.style.left = bounds.maxX + 'px';
            if (top < bounds.minY) panel.style.top = bounds.minY + 'px';
            if (top > bounds.maxY) panel.style.top = bounds.maxY + 'px';
        }, 100);
    }
}

// Инициализация кнопки 🔌 (открытие/закрытие)
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('extensionsPanelBtn');
    if (!btn) {
        console.warn('Кнопка #extensionsPanelBtn не найдена');
        return;
    }
    
    if (btn._initialized) return;
    btn._initialized = true;
    
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const panel = document.getElementById('extensionsPanel');
        if (!panel) return;
        
        // Защита от дребезга
        if (panel.dataset.animating === 'true') return;
        panel.dataset.animating = 'true';
        setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
        
        if (window.markInternalClick) window.markInternalClick();
        
        const isOpen = panel.classList.contains('show');
        if (isOpen) {
            // Закрываем
            panel.dataset.closing = 'true';
            panel.classList.remove('show');
            setTimeout(() => {
                if (!panel.classList.contains('show')) {
                    panel.style.display = 'none';
                }
                panel.dataset.closing = 'false';
            }, 200);
        } else {
            // Открываем
            panel.dataset.closing = 'false';
            panel.style.display = 'flex';
            
            // ✅ Форсируем reflow — браузер применит display: flex
            // до добавления класса show, и transition сработает
            void panel.offsetWidth;
            
            panel.classList.add('show');
            
            if (typeof loadPluginsList === 'function') loadPluginsList();
            setTimeout(initDraggableArtworkPanel, 50);
        }
    });
});

// Кнопка закрытия (крестик)
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeExtensionsPanelBtn');
    if (!closeBtn || closeBtn._initialized) return;
    closeBtn._initialized = true;
    
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        if (window.markInternalClick) window.markInternalClick();
        
        const panel = document.getElementById('extensionsPanel');
        if (!panel) return;
        
        // Защита от повторного клика
        if (panel.dataset.animating === 'true') return;
        panel.dataset.animating = 'true';
        setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
        
        panel.dataset.closing = 'true';
        panel.classList.remove('show');
        setTimeout(() => {
            if (!panel.classList.contains('show')) {
                panel.style.display = 'none';
            }
            panel.dataset.closing = 'false';
        }, 200);
    });
});

document.addEventListener('mousedown', (e) => {
    const panel = document.getElementById('extensionsPanel');
    const extBtn = document.getElementById('extensionsPanelBtn');
    if (!panel || !extBtn) return;
    if (!panel.classList.contains('show')) return;
    
    if (panel.contains(e.target)) return;
    if (e.target === extBtn || extBtn.contains(e.target)) return;
    if (window.ignoreOutsideClick) return;
    if (panel.dataset.animating === 'true') return;
    
    panel.dataset.animating = 'true';
    setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
    
    panel.dataset.closing = 'true';
    panel.classList.remove('show');
    setTimeout(() => {
        if (!panel.classList.contains('show')) {
            panel.style.display = 'none';
        }
        panel.dataset.closing = 'false';
    }, 200);
});

console.log('🔌 Панель расширений инициализирована');



document.addEventListener('DOMContentLoaded', () => {
    const settingsNav = document.querySelector('.settings-nav');
    if (settingsNav) {
        settingsNav.addEventListener('wheel', (e) => {
            if (e.deltaY === 0) return;
            // Мини-режим (горизонтальная лента): вертикальное колесо -> горизонтальный скролл.
            // Обычный режим: панель вертикальная — даём браузеру скроллить её саму
            // (иначе preventDefault + scrollLeft съедали колесо, и панель не листалась).
            const isHorizontal = getComputedStyle(settingsNav).flexDirection === 'row';
            if (isHorizontal) {
                e.preventDefault();
                settingsNav.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }
});











function initDraggableTabs() {
    const container = document.getElementById('services-container');
    if (!container) {
        console.log('❌ services-container не найден');
        return;
    }
    
    let draggedItem = null;
    
    // Добавляем CSS
    if (!document.getElementById('drag-tabs-style')) {
        const style = document.createElement('style');
        style.id = 'drag-tabs-style';
        style.textContent = `
            .nav-btn.drag-over {
                border: 2px solid var(--accent-color) !important;
                background: rgba(var(--accent-rgb, 29, 185, 84), 0.1) !important;
            }
            .nav-btn[draggable="true"] {
                cursor: grab !important;
                user-select: none !important;
            }
            .nav-btn[draggable="true"]:active {
                cursor: grabbing !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    function makeDraggable(btn) {
        if (btn.hasAttribute('draggable')) return;
        
        btn.setAttribute('draggable', 'true');
        
        btn.addEventListener('dragstart', (e) => {
            draggedItem = btn;
            e.dataTransfer.setData('text/plain', btn.id);
            e.dataTransfer.effectAllowed = 'move';
            btn.style.opacity = '0.4';
        });
        
        btn.addEventListener('dragend', (e) => {
            if (draggedItem) draggedItem.style.opacity = '';
            draggedItem = null;
            document.querySelectorAll('.nav-btn').forEach(b => {
                b.classList.remove('drag-over');
            });
        });
        
        btn.addEventListener('dragover', (e) => {
            e.preventDefault();
            const target = e.currentTarget;
            if (draggedItem === target) return;
            target.classList.add('drag-over');
            e.dataTransfer.dropEffect = 'move';
        });
        
        btn.addEventListener('dragleave', (e) => {
            e.currentTarget.classList.remove('drag-over');
        });
        
        btn.addEventListener('drop', (e) => {
            e.preventDefault();
            const target = e.currentTarget;
            target.classList.remove('drag-over');
            
            if (!draggedItem || draggedItem === target) return;
            
            // Перемещаем в DOM
            const parent = container;
            const children = Array.from(parent.children);
            const fromIndex = children.indexOf(draggedItem);
            const toIndex = children.indexOf(target);
            
            if (fromIndex < toIndex) {
                target.insertAdjacentElement('afterend', draggedItem);
            } else {
                target.insertAdjacentElement('beforebegin', draggedItem);
            }
            
            // Сохраняем порядок
            const newOrder = Array.from(parent.children).map(child => {
                const match = child.id.match(/btn-(.+)/);
                return match ? match[1] : null;
            }).filter(id => id !== null);
            
            localStorage.setItem('tabOrder', JSON.stringify(newOrder));
            
            // Обновляем activeServices
            activeServices = [...newOrder];
            localStorage.setItem('activeServices', JSON.stringify(activeServices));
            
            draggedItem = null;
        });
    }
    
    // Наблюдаем за появлением новых кнопок
    const observer = new MutationObserver(() => {
        const btns = document.querySelectorAll('#services-container .nav-btn');
        btns.forEach(btn => makeDraggable(btn));
        
        // Применяем сохранённый порядок один раз
        if (!window._orderApplied) {
            const savedOrder = localStorage.getItem('tabOrder');
            if (savedOrder) {
                try {
                    const order = JSON.parse(savedOrder);
                    order.forEach(serviceId => {
                        const btn = document.getElementById(`btn-${serviceId}`);
                        if (btn && btn.parentNode === container) {
                            container.appendChild(btn);
                        }
                    });
                } catch(e) {}
            }
            window._orderApplied = true;
        }
    });
    
    observer.observe(container, { childList: true, subtree: true });
    
    // Запускаем для уже существующих кнопок
    document.querySelectorAll('#services-container .nav-btn').forEach(btn => makeDraggable(btn));
}

// Вызываем через 2 секунды после загрузки
setTimeout(initDraggableTabs, 2000);















































































// ============================================================
// ONBOARDING — приветствие при первом запуске (UPDATED)
// ============================================================
(function initOnboarding() {
    const STORAGE_KEY = 'onboardingCompleted';
    const TOTAL_STEPS = 4;

    let currentStep = 0;
    let selectedServices = ['yandex', 'youtube'];
    let selectedColor = '#1DB954';
    let lightTheme = false;

    function $all(sel) { return Array.from(document.querySelectorAll(sel)); }

    function showOnboarding() {
        const onb = document.getElementById('onboarding');
        if (!onb) return;

        selectedColor = localStorage.getItem('hubC') || '#1DB954';
        lightTheme = localStorage.getItem('theme') === 'light';

        $all('.onb-color-swatch').forEach(sw => sw.classList.toggle('selected', sw.dataset.color === selectedColor));
        document.getElementById('onbLightTheme').checked = lightTheme;
        $all('.onb-service').forEach(btn => btn.classList.toggle('selected', selectedServices.includes(btn.dataset.service)));

        onb.classList.add('visible');
        currentStep = 0;
        renderStep();
        
        // --- Дублируем элементы карусели для бесконечности ---
        const track = document.querySelector('.onb-carousel-track');
        if (track && track.children.length < 10) {
            const items = Array.from(track.children);
            items.forEach(item => {
                const clone = item.cloneNode(true);
                track.appendChild(clone);
            });
        }
    }

    function hideOnboarding(save = true) {
        const onb = document.getElementById('onboarding');
        if (!onb) return;

        if (save) {
            localStorage.setItem('activeServices', JSON.stringify(selectedServices));
            if (typeof activeServices !== 'undefined') activeServices = [...selectedServices];
            localStorage.setItem('hubC', selectedColor);
            if (typeof changeAccentColor === 'function') changeAccentColor(selectedColor);
            if (document.getElementById('cp')) document.getElementById('cp').value = selectedColor;
            
            const themeStr = lightTheme ? 'light' : 'dark';
            if (typeof changeTheme === 'function') changeTheme(themeStr);
            if (document.getElementById('theme-select')) document.getElementById('theme-select').value = themeStr;

            localStorage.setItem(STORAGE_KEY, 'true');
            
            // Отправляем телеметрию, что онбординг пройден
            if (typeof trackEvent === 'function') {
                trackEvent('onboarding_completed', { services: selectedServices, theme: themeStr });
            }
        }

        onb.classList.add('closing');
        setTimeout(() => onb.classList.remove('visible', 'closing'), 400);

        if (save && typeof showToast === 'function') showToast(_t('js.dobro_pozhalovat_v_musichub'), 'success');
        if (save) {
            setTimeout(() => {
                if (typeof renderServices === 'function') renderServices();
                if (typeof renderServicesList === 'function') renderServicesList();
                if (typeof createWebviews === 'function') createWebviews();
            }, 300);
        }
    }

    function renderStep() {
        $all('.onb-card').forEach(card => card.classList.toggle('active', parseInt(card.dataset.step) === currentStep));
        $all('.onb-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentStep);
            dot.classList.toggle('done', i < currentStep);
        });

        const backBtn = document.getElementById('onbBack');
        const nextBtn = document.getElementById('onbNext');
        const finishBtn = document.getElementById('onbFinish');
        const agreeCheck = document.getElementById('onbAgree');
        const skipBtn = document.getElementById('onbSkip'); // ← Добавили

        backBtn.disabled = currentStep === 0;

        // Блокируем кнопку "Далее", если не согласились (только на 1 шаге)
        if (currentStep === 0) {
            nextBtn.disabled = !agreeCheck.checked;
            skipBtn.style.display = 'none'; // ← Скрываем "Пропустить" на 1 шаге
        } else {
            nextBtn.disabled = false;
            skipBtn.style.display = 'block'; // ← Показываем на остальных
        }

        if (currentStep === TOTAL_STEPS - 1) {
            nextBtn.style.display = 'none';
            finishBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            finishBtn.style.display = 'none';
        }
    }

    function bindEvents() {
        document.getElementById('onbAgree')?.addEventListener('change', renderStep);
        
        document.getElementById('onbNext')?.addEventListener('click', () => {
            if (currentStep < TOTAL_STEPS - 1) { currentStep++; renderStep(); }
        });
        document.getElementById('onbBack')?.addEventListener('click', () => {
            if (currentStep > 0) { currentStep--; renderStep(); }
        });
        document.getElementById('onbFinish')?.addEventListener('click', () => hideOnboarding(true));
        document.getElementById('onbSkip')?.addEventListener('click', () => hideOnboarding(true));

        $all('.onb-service').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.service;
                const idx = selectedServices.indexOf(id);
                if (idx !== -1) {
                    if (selectedServices.length <= 1) return;
                    selectedServices.splice(idx, 1);
                } else {
                    if (selectedServices.length >= 2) selectedServices.shift();
                    selectedServices.push(id);
                }
                $all('.onb-service').forEach(b => b.classList.toggle('selected', selectedServices.includes(b.dataset.service)));
            });
        });

        $all('.onb-color-swatch').forEach(sw => {
            sw.addEventListener('click', () => {
                selectedColor = sw.dataset.color;
                $all('.onb-color-swatch').forEach(s => s.classList.toggle('selected', s.dataset.color === selectedColor));
                if (typeof changeAccentColor === 'function') changeAccentColor(selectedColor);
            });
        });

        document.getElementById('onbLightTheme')?.addEventListener('change', (e) => {
            lightTheme = e.target.checked;
            if (typeof changeTheme === 'function') changeTheme(lightTheme ? 'light' : 'dark');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        bindEvents();
        if (localStorage.getItem(STORAGE_KEY) !== 'true') {
            setTimeout(showOnboarding, 6000);
        }
    });

    window.resetOnboarding = () => { localStorage.removeItem(STORAGE_KEY); console.log('🔄 Сброшено'); };
    window.showOnboardingTest = showOnboarding;
})();



// ============================================================
// ТЕЛЕМЕТРИЯ (СБОР АНОНИМНОЙ СТАТИСТИКИ)
// ============================================================
// Твой воркер. Убедись, что там есть роут /telemetry и /feedback
const ANALYTICS_WORKER = 'https://musichub.mawba-1230.workers.dev'; 

async function trackEvent(action, payload = {}) {
    try {
        const deviceId = await getDeviceId(); // Берем из твоего кода
        await fetch(`${ANALYTICS_WORKER}/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action,
                payload,
                deviceId,
                version: APP_VERSION,
                timestamp: new Date().toISOString()
            })
        });
        console.log(`📊 Телеметрия: ${action}`, payload);
    } catch (e) {
        console.log('Ошибка телеметрии', e);
    }
}
window.trackEvent = trackEvent;

// Перехватываем реакции в чате
const originalAddReaction = window.addReaction;
if (originalAddReaction) {
    window.addReaction = function(messageId, emoji) {
        originalAddReaction(messageId, emoji);
        trackEvent('chat_reaction', { emoji: emoji });
    };
}

// Перехватываем кнопки в окне обновления
const originalShowUpdateModal = window.showUpdateModal;
if (originalShowUpdateModal) {
    window.showUpdateModal = function(data) {
        originalShowUpdateModal(data);
        
        // Вешаем трекеры на кнопки обновления
        setTimeout(() => {
            const dlBtn = document.getElementById('updateDownloadBtn');
            const ignoreBtn = document.getElementById('updateDontShowBtn');
            
            if (dlBtn && !dlBtn.dataset.tracked) {
                dlBtn.dataset.tracked = 'true';
                dlBtn.addEventListener('click', () => trackEvent('update_download', { version: data.latestVersion }));
            }
            if (ignoreBtn && !ignoreBtn.dataset.tracked) {
                ignoreBtn.dataset.tracked = 'true';
                ignoreBtn.addEventListener('click', () => trackEvent('update_ignore', { version: data.latestVersion }));
            }
        }, 100);
    };
}

// Модалка с условиями использования
window.showTermsModal = function() {
    if (document.getElementById('termsModal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'termsModal';
    modal.className = 'mh-modal'; 
    modal.style.zIndex = '2147483647'; // Максимальный приоритет
    
    modal.innerHTML = `
        <div class="mh-modal-backdrop" onclick="document.getElementById('termsModal').remove()"></div>
        <div class="mh-modal-box md" style="text-align: left; margin: auto;">
            <div class="mh-modal-header">
                <h3 class="mh-modal-title"><span class="emoji">📜</span> ${_t('js.usloviya_i_konfidencialnost')}</h3>
                <button class="mh-modal-close" onclick="document.getElementById('termsModal').remove()"><i class="ic ic-close"></i></button>
            </div>
            <div class="mh-modal-body" style="font-size: 13px; line-height: 1.6; color: var(--text-secondary);">
                <p style="margin-bottom: 12px;"><b>${_t('js.1_sbor_dannyh')}</b><br>${_t('js.musichub_sobiraet_anonimnuyu_statist')}</p>
                <p style="margin-bottom: 12px;"><b>${_t('js.2_obratnaya_svyaz')}</b><br>${_t('js.otpravlyaya_otzyv_vy_soglashaetes_s')}</p>
                <p><b>${_t('js.3_bezopasnost')}</b><br>${_t('js.my_ne_sobiraem_vashi_paroli_istoriyu')}</p>
            </div>
            <div class="mh-modal-footer">
                <button class="mh-btn mh-btn-primary" onclick="document.getElementById('termsModal').remove()">${_t('js.ponyatno')}</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Форсируем reflow, чтобы анимация сработала
    void modal.offsetWidth;
    modal.classList.add('open');
};


// ============================================================
// ОБРАТНАЯ СВЯЗЬ (ФОРМА ОТЗЫВА)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const ratingInput = document.getElementById('feedbackRating');
    const ratingStars = document.getElementById('feedbackStars');
    const ratingValue = document.getElementById('feedbackRatingValue');
    const submitBtn = document.getElementById('submitFeedbackBtn');

    if (ratingInput) {
        // Рендер звезд при движении ползунка
        ratingInput.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            ratingValue.textContent = val.toFixed(1);
            
            let starsHtml = '';
            for (let i = 1; i <= 5; i++) {
                if (val >= i) starsHtml += '⭐';
                else if (val >= i - 0.5) starsHtml += '✨'; // Половинка
                else starsHtml += '☆';
            }
            ratingStars.innerHTML = starsHtml;
        });

        // Отправка
        submitBtn.addEventListener('click', async () => {
            const rating = parseFloat(ratingInput.value);
            const text = document.getElementById('feedbackText').value.trim();
            const links = document.getElementById('feedbackLinks').value.trim();

            if (!text && !links && rating === 5) {
                showToast(_t('js.pozhaluysta_napishite_tekst_ili_ukaz'), 'info');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = _t('js.otpravka');

            try {
                const deviceId = await getDeviceId();
                const resp = await fetch(`${ANALYTICS_WORKER}/feedback`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        rating,
                        text,
                        links,
                        deviceId,
                        version: APP_VERSION
                    })
                });

                if (resp.ok) {
                    showToast(_t('js.spasibo_za_otzyv_eto_ochen_pomogaet'), 'success');
                    document.getElementById('feedbackText').value = '';
                    document.getElementById('feedbackLinks').value = '';
                    ratingInput.value = 5;
                    ratingInput.dispatchEvent(new Event('input')); // Сброс звезд
                } else {
                    throw new Error(_t('js.oshibka_servera'));
                }
            } catch (err) {
                console.error(err);
                showToast(_t('js.ne_udalos_otpravit_proverte_internet'), 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = _t('js.otpravit_otzyv');
            }
        });
    }
});











































// ============================================================
// ПОМОЩЬ ПО ЛОКАЛЬНОМУ API
// ============================================================
document.addEventListener('DOMContentLoaded', function initApiHelp() {
    const openBtn = document.getElementById('apiHelpBtn');
    const modal = document.getElementById('apiHelpModal');
    const closeBtn = document.getElementById('apiHelpClose');
    const closeBtn2 = document.getElementById('apiHelpCloseBtn');
    const insertKeyBtn = document.getElementById('apiHelpInsertKey');

    if (!openBtn || !modal) return;

    let currentKey = '';

    // Загружаем ключ один раз (чтобы подставлять в примеры)
    (async () => {
        try {
            if (window.electronAPI && window.electronAPI.getLocalApiKey) {
                currentKey = await window.electronAPI.getLocalApiKey() || '';
            }
        } catch (e) {
            console.warn('Не удалось получить API-ключ:', e);
        }
    })();

    function openModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    closeBtn2?.addEventListener('click', closeModal);

    // Клик по фону — закрыть
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Esc — закрыть
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });

    // Подставить ключ в примеры
    insertKeyBtn?.addEventListener('click', () => {
        if (!currentKey) {
            if (typeof showToast === 'function') showToast(_t('js.klyuch_esche_ne_zagruzhen'), 'error');
            return;
        }

        // Меняем KEY и <key> на реальный ключ в примерах
        modal.querySelectorAll('pre').forEach(pre => {
            pre.textContent = pre.textContent
                .replace(/<key>/g, currentKey)
                .replace(/KEY/g, currentKey);
        });

        // Подставляем в data-copy
        modal.querySelectorAll('.api-copy-example').forEach(btn => {
            const original = btn.dataset.copy || '';
            btn.dataset.copy = original
                .replace(/<key>/g, currentKey)
                .replace(/KEY/g, currentKey);
        });

        if (typeof showToast === 'function') showToast(_t('js.klyuch_podstavlen_v_primery'), 'success');
    });

    // Копирование примеров
    modal.querySelectorAll('.api-copy-example').forEach(btn => {
        btn.addEventListener('click', async () => {
            const text = btn.dataset.copy || '';
            if (!text) return;

            try {
                await navigator.clipboard.writeText(text);
                const original = btn.innerHTML;
                btn.innerHTML = ic('check') + '<span>' + _t('js.skopirovano') + '</span>';
                setTimeout(() => { btn.innerHTML = original; }, 1500);
                if (typeof showToast === 'function') showToast(_t('js.primer_skopirovan'), 'success');
            } catch (e) {
                // Fallback
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                if (typeof showToast === 'function') showToast(_t('js.primer_skopirovan'), 'success');
            }
        });
    });

    console.log('🧭 Помощь по API готова (кнопка ❓ рядом с ключом)');
});




















































 
// ============================================================
// ЧАТ: UI, ИСТОРИЯ И ОТПРАВКА
// ============================================================

const CHAT_SERVER_URL = 'wss://withered-limit-f1e2.170610maksim.workers.dev/chat';
const CHAT_ROOM_ID = 'musichub';

 
function toggleChat() {
    const panel = document.getElementById('chat-panel');
    const settings = document.getElementById('settings-panel');
    
    if (settings && settings.classList.contains('visible')) {
        settings.classList.remove('visible');
    }
    
    panel.classList.toggle('open');   // было .visible
    
    if (panel.classList.contains('open') && unreadCount > 0) {
        unreadCount = 0;
        updateChatBadge();
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendChatMessage();
    }
     
}

function closeChat() {
    document.getElementById('chat-panel').classList.remove('open');
}

function updateChatBadge() {
    let badge = document.getElementById('chat-badge');
    const chatBtn = document.getElementById('chatBtn');
    
    if (!badge && chatBtn) {
        badge = document.createElement('div');
        badge.id = 'chat-badge';
        badge.className = 'notification-badge';
        chatBtn.style.position = 'relative';
        chatBtn.appendChild(badge);
    }
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function addToHistory(role, content) {
    chatHistory.push({ role, content });
    if (chatHistory.length > MAX_HISTORY) {
        chatHistory = chatHistory.slice(-MAX_HISTORY);
    }
    console.log(`📝 В историю: ${role} → ${String(content).slice(0, 60)}`);
    console.log(`📝 История (${chatHistory.length}/${MAX_HISTORY})`);
}

// Функция получения истории для контекста
function getHistoryContext() {
    if (chatHistory.length === 0) return '';
    
    let context = _t('js.istoriya_dialoga');
    for (const msg of chatHistory) {
        const sender = msg.role === 'user' ? _t('js.polzovatel') : _t('js.ty_ai');
        context += `${sender}: ${msg.content}\n`;
    }
    context += _t('js.konec_istorii');
    return context;
}
 
function addChatMessage(message, isOutgoing = false, sender = null) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isOutgoing ? 'outgoing' : 'incoming'}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const role = isOutgoing ? 'user' : 'assistant';
    // Для системных сообщений не добавляем в историю
    if (sender !== 'system') {
        const cleanContent = sender === 'AI'
            ? String(message).replace(/^🤖\s*/, '')
            : String(message);

        // === НЕ ПИШЕМ В ИСТОРИЮ ОТВЕТЫ AI ПРО ТЕКУЩИЙ ТРЕК ===
        // Иначе модель в следующий раз видит свой старый ответ и повторяет его,
        // игнорируя актуальный контекст.
        const isTrackAnswer = sender === 'AI' && /(сейчас\s+играет|текущий\s+трек|прямо\s+сейчас\s+играет)/i.test(cleanContent);

        if (!isTrackAnswer) {
            addToHistory(role, cleanContent);
        } else {
            console.log('⏭️ Не пишу в историю track-ответ AI:', cleanContent.slice(0, 60));
        }
    }
    
    let senderName = sender || (isOutgoing ? _t('js.vy') : _t('js.polzovatel'));
    if (sender === 'system') {
        senderName = '🎵 System';
        messageDiv.style.opacity = '0.7';
        messageDiv.style.fontStyle = 'italic';
    }
    
    const formattedMessage = formatMessageWithLinks ? formatMessageWithLinks(message) : escapeHtml(message);
    
    let html = `
        <div class="message-sender">${escapeHtml(senderName)}</div>
        <div class="message-text">${formattedMessage}</div>
        <div class="message-time">${time}</div>
    `;
    
    messageDiv.innerHTML = html;
    
    if (!isOutgoing && sender !== 'system') {
        const messageId = 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        messageDiv.setAttribute('data-message-id', messageId);
        
        const reactionsDiv = document.createElement('div');
        reactionsDiv.className = 'message-reactions';
        reactionsDiv.innerHTML = `
            <span class="reaction-btn" onclick="addReaction('${messageId}', '👍')">👍</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '❤️')">❤️</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '😂')">😂</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '🎵')">🎵</span>
        `;
        messageDiv.appendChild(reactionsDiv);
    }
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
    
    return messageDiv;
}

 
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

 
function formatMessageWithLinks(text) {
    if (!text) return '';
     
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => {
         
        const safeUrl = url.replace(/'/g, "\\'");
        return `<a href="#" onclick="window.electronAPI.openExternal('${safeUrl}'); return false;" class="message-link">${url}</a>`;
    });
}

 
function openLink(url) {
    console.log('🔗 Открываю ссылку:', url);
    if (window.electronAPI && window.electronAPI.openExternal) {
        window.electronAPI.openExternal(url);
    } else if (require && require('electron')) {
        require('electron').shell.openExternal(url);
    } else {
        window.open(url, '_blank');
    }
}

 
function addReaction(messageId, emoji) {
    console.log(`Реакция ${emoji} на сообщение ${messageId}`);
     
    addChatMessage(`✨ ${emoji}`, false, 'system');
}

 

function showChatNotification(message, sender) {
    // Звук всегда играем, если он включен (независимо от уведомлений)
    if (notifySoundEnabled) {
        playNotifySound();
    }
    
    // Если уведомления выключены в настройках — не показываем попап
    if (!showNotifications) return;
    
    if (!notificationsEnabled) return;
    
    const notification = document.createElement('div');
    notification.className = 'chat-notification';
    notification.innerHTML = `
        <div class="notification-icon">💬</div>
        <div class="notification-text">
            <strong>${escapeHtml(sender)}</strong><br>
            ${escapeHtml(message.length > 30 ? message.slice(0, 30) + '...' : message)}
        </div>
        <div class="notification-close"><i class="ic ic-close"></i></div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    notification.addEventListener('click', (e) => {
        if (!e.target.classList.contains('notification-close')) {
            toggleChat();
            notification.remove();
        }
    });
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

 
async function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Проверяем команды
    if (message.startsWith('/')) {
        handleCommand(message);
        input.value = '';
        return;
    }
    
    input.value = '';
    
    // Добавляем сообщение пользователя
    addChatMessage(message, true);
    
    // Проверяем, не является ли это командой для нейросети
    const aiResult = await handleChatAICommand(message);
    if (aiResult) {
        // Это была команда
        addChatMessage(aiResult.text, false, 'AI');
        return;
    }
    
    // Обычный запрос к нейросети
    askGigaChat(message);
}

// ============================================================
// ОСНОВНАЯ ФУНКЦИЯ ОТПРАВКИ СООБЩЕНИЯ В AI
// ============================================================
async function askGigaChat(question) {
    // === 1. ИСТОРИЯ КАК МАССИВ ===
    const recentHistory = chatHistory
        .filter(m => m && m.content && (m.role === 'user' || m.role === 'assistant'))
        .slice(-12)
        .map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: String(msg.content)
        }));

    // === 2. ТРЕК ИЗ МЕДИАФАЙЛОВ ===
    let trackText = null;
    try {
        if (window.electronAPI && window.electronAPI.getMediaFromFiles) {
            const media = await window.electronAPI.getMediaFromFiles();
            if (media && media.title && media.title !== _t('js.ne_igraet') && media.title !== 'null') {
                trackText = media.artist
                    ? `${media.title} — ${media.artist}`
                    : media.title;
            }
        }
    } catch (e) {
        console.warn('[AI] getMediaFromFiles error:', e);
    }
    // Fallback: DOM home
    if (!trackText) {
        const titleEl = document.getElementById('homeTrackTitle');
        const artistEl = document.getElementById('homeTrackArtist');
        if (titleEl && titleEl.textContent && titleEl.textContent !== '—' && titleEl.textContent !== _t('js.ne_igraet')) {
            trackText = artistEl?.textContent && artistEl.textContent !== '—'
                ? `${titleEl.textContent} — ${artistEl.textContent}`
                : titleEl.textContent;
        }
    }

    // === 3. АКТУАЛЬНАЯ ВЕРСИЯ + TIP из воркера ===
    let latestVersionInfo = null;
    let tip = null;
    try {
        const [u, t] = await Promise.allSettled([
            fetch('https://tips-proxy.170610maksim.workers.dev/check-update?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' }),
            fetch('https://tips-proxy.170610maksim.workers.dev/tip?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' })
        ]);

        if (u.status === 'fulfilled' && u.value.ok) {
            const d = await u.value.json();
            console.log('[AI] /check-update raw:', d);
            if (d && d.latestVersion) {
                latestVersionInfo = {
                    latestVersion: d.latestVersion,
                    releaseDate: d.releaseDate || null,
                    releaseNotes: Array.isArray(d.releaseNotes) ? d.releaseNotes : []
                };
            }
        } else {
            console.warn('[AI] /check-update fetch failed:', u.status === 'rejected' ? u.reason : u.value?.status);
        }

        if (t.status === 'fulfilled' && t.value.ok) {
            const d = await t.value.json();
            if (d && d.tip) tip = d.tip;
        }
    } catch (e) {
        console.warn('[AI] context fetch error:', e.message);
    }
    
    // Топ-3 исполнителя пользователя по времени
let userTopArtists = [];
try {
    if (typeof getTopArtistsByTime === 'function') {
        userTopArtists = getTopArtistsByTime(3).map(a => a.name);
    }
} catch (e) {}



    // === 4. СОБИРАЕМ CONTEXT ===
const context = {
    track: trackText,
    appVersion: APP_VERSION,
    latestVersionInfo,
    tip,
    userTopArtists
};

    console.log('🎯 [AI] context:', context);

    // === 5. Временное сообщение «Думаю...» ===
    const statusMsgEl = addChatMessage(
        _t('js.dumayu_nad_0', question.slice(0, 50)),
        false,
        'system'
    );

    // === 6. Запрос ===
    try {
        const result = await window.electronAPI.askAI(question, recentHistory, context);
        if (statusMsgEl) statusMsgEl.remove();

        if (!result.ok) {
            addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
            console.error('AI error:', result.error);
            return;
        }

        const processed = await processAIResponse(result.text);
        addChatMessage(`🤖 ${processed}`, false, 'AI');
    } catch (err) {
        console.error('AI error:', err);
        if (statusMsgEl) statusMsgEl.remove();
        addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
    }
}

function clearContext() {
    lastMentionedArtist = null;
    chatHistory = [];
    console.log('🧠 Контекст очищен');
}

async function processAIResponse(text) {
    if (!text) return _t('js.ne_ponyal_zapros');

    // === 1. ПОИСК (SEARCH) ===
    const searchMatch = text.match(/🔍\[SEARCH:(.+?)\]/);
    if (searchMatch) {
        let query = searchMatch[1].trim();
        console.log(`🔍 AI запросил поиск: "${query}"`);

        // «этого исполнителя» / «его» / «из топа моего» — берём из контекста
        const lowQuery = query.toLowerCase();
        const needsContext = (
            lowQuery.includes('этого исполнителя') ||
            lowQuery.includes('из топа') ||
            lowQuery.includes('моего топа') ||
            lowQuery.includes('моих любимых') ||
            query === 'его' || query === 'него' || query === ''
        );

        if (needsContext) {
            if (lastMentionedArtist) {
                query = lastMentionedArtist;
            } else {
                // Пытаемся взять из userTopArtists
                let topArtists = [];
                try {
                    if (typeof getTopArtistsByTime === 'function') {
                        topArtists = getTopArtistsByTime(5).map(a => a.name);
                    }
                } catch (e) {}

                if (topArtists.length > 0) {
                    query = topArtists[0];
                    console.log(`🧠 Беру из топа: "${query}"`);
                } else {
                    // Пробуем из истории
                    for (let i = chatHistory.length - 1; i >= 0; i--) {
                        const msg = chatHistory[i];
                        if (msg.role === 'user') {
                            const m = msg.content.match(/кто такой\s+([^\s?]+)/i);
                            if (m) { query = m[1]; lastMentionedArtist = query; break; }
                        }
                    }
                    if (!query) {
                        return _t('js.ne_ponyal_kogo_iskat_skazhi_imya_isp');
                    }
                }
            }
        }

        lastMentionedArtist = query;
        searchYoutubeMusic(query);

        // Текст от AI (без команды)
        let cleanText = text.replace(/🔍\[SEARCH:.+?\]/g, '').replace(/\s+/g, ' ').trim();

        // Если AI ничего не написал — подставляем шаблон
        if (!cleanText) {
            cleanText = _t('js.ischu_0', query);
        }

        return cleanText;
    }

    // === 2. КОМАНДЫ УПРАВЛЕНИЯ ===
    const cmdMatch = text.match(/🎵\[CMD:[^\]]+\]/);
    if (cmdMatch) {
        if (text.includes('включи') && lastMentionedArtist) {
            searchYoutubeMusic(lastMentionedArtist);
            return _t('js.vklyuchayu_0', lastMentionedArtist);
        }
        const result = handleAIResponse(text);
        return result.text || _t('js.komanda_vypolnena');
    }

    // === 3. ОБЫЧНЫЙ ОТВЕТ ===
    return text;
}




// ============================================================
// ДЕЛАЕМ ФУНКЦИИ ГЛОБАЛЬНЫМИ
// ============================================================

window.searchYoutubeMusic = searchYoutubeMusic;
window.processAIResponse = processAIResponse;

console.log('🎵 Поиск в YouTube Music через AI готов!');
console.log('📝 Используйте: searchYoutubeMusic("Shape of You")');
console.log('🧠 В чате: "найди Shape of You"');


document.getElementById('startMinimized')?.addEventListener('change', (e) => {
    const value = e.target.checked;
    localStorage.setItem('startMinimized', value);
    window.electronAPI.setStartMinimized(value);
});




// ============================================================
// ЧАТ: WEBSOCKET-СОЕДИНЕНИЕ И КОМАНДЫ
// ============================================================

function safeChatSend(data) {
    if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
        try {
            chatWebSocket.send(JSON.stringify(data));
            return true;
        } catch (e) {
            console.log('Ошибка отправки в чат:', e);
            return false;
        }
    }
    return false;
}

// Исправленная функция sendTyping
function sendTyping() {
    safeChatSend({ type: 'typing' });
}


// Исправленный обработчик ввода в чате
document.getElementById('chat-input')?.addEventListener('input', () => {
    if (typingTimeout) clearTimeout(typingTimeout);
    safeChatSend({ type: 'typing' });
    typingTimeout = setTimeout(() => {
        safeChatSend({ type: 'typing_stop' });
    }, 1000);
});

async function handleCommand(command) {
    const parts = command.split(' ');
    const cmd = parts[0].toLowerCase();
    
    // Проверяем, не является ли это кодом
    const aiResult = await handleChatAICommand(command);
    if (aiResult) {
        addChatMessage(aiResult.text, false, 'AI');
        return;
    }
    
    switch(cmd) {
        case '/ai':
            const query = parts.slice(1).join(' ');
            if (query) {
                askGigaChat(query);
            } else {
                addChatMessage(_t('js.ispolzovanie_ai_vopros'), false, 'system');
            }
            break;

            case '/clear_context':
    clearContext();
    addChatMessage(_t('js.kontekst_ochischen'), false, 'system');
    break;
            
        case '/play':
            await handlePlayPause();
            addChatMessage('▶️ Play/Pause', false, 'system');
            break;
            
        case '/stop':
            await handleStop();
            addChatMessage(_t('js.stop_2'), false, 'system');
            break;
            
        case '/next':
            await handleNext();
            addChatMessage(_t('js.sleduyuschiy_trek_3'), false, 'system');
            break;
            
        case '/prev':
            await handlePrevious();
            addChatMessage(_t('js.predyduschiy_trek_3'), false, 'system');
            break;
            
        case '/vol':
            const vol = parseInt(parts[1]);
            if (!isNaN(vol) && vol >= 0 && vol <= 100) {
                await setMediaVolume(vol);
                updateVolumeUI(vol);
                addChatMessage(_t('js.gromkost_0', vol), false, 'system');
            } else {
                addChatMessage(_t('js.ispolzovanie_vol_0_100'), false, 'system');
            }
            break;
            
        case '/help':
            addChatMessage(_t('js.dostupnye_komandy_play_play_pause_st'), false, 'system');
            break;
            
        case '/clear':
            document.getElementById('chat-messages').innerHTML = '';
            addChatMessage(_t('js.chat_ochischen'), false, 'system');
            break;
            
        case '/coin':
            const result = Math.random() < 0.5 ? _t('js.orel') : _t('js.reshka');
            addChatMessage(_t('js.monetka_podbroshena_0', result), false, 'system');
            break;
            
        default:
            addChatMessage(_t('js.neizvestnaya_komanda_0_vvedite_help', cmd), false, 'system');
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

 
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

 
function connectChat(roomId, userId) {
    const wsUrl = `${CHAT_SERVER_URL}/${roomId}?userId=${encodeURIComponent(userId)}`;
    
    chatWebSocket = new WebSocket(wsUrl);
    const statusEl = document.getElementById('chat-status');
    
chatWebSocket.onopen = () => {
     
    chatWebSocket.send(JSON.stringify({
        type: 'ai_only',
        userId: currentChatUser,
        userName: getUserName()
    }));
};
    
    chatWebSocket.onmessage = (event) => {
    try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'message') {
            const isOwn = data.userId === currentChatUser;
            if (!isOwn) {
                addChatMessage(data.text, false, data.userName || _t('js.polzovatel'));
                
                const chatPanel = document.getElementById('chat-panel');
                if (!chatPanel.classList.contains('visible')) {
                    unreadCount++;
                    updateChatBadge();
                    showChatNotification(data.text, data.userName || _t('js.polzovatel'));
                }
            }
        }

        else if (data.type === 'typing') {
    const typingEl = document.getElementById('chatTyping');
    document.getElementById('typingUser').textContent = data.userName;
    typingEl.style.display = 'block';
    setTimeout(() => typingEl.style.display = 'none', 2000);
}
        
         
        else if (data.type === 'online_list') {
            updateTitlebarOnline(data.count);   
            if (data.users && data.users.length) {
                console.log('👥 Онлайн:', data.users.map(u => u.userName).join(', '));
            }
        }
        

        else if (data.type === 'user_joined') {
            addChatMessage(_t('js.0_prisoedinilsya_k_chatu_1_onlayn', data.userName, data.onlineCount), false, 'system');
            updateTitlebarOnline(data.onlineCount);
        }
        
        else if (data.type === 'user_left') {
            addChatMessage(_t('js.0_pokinul_chat_1_onlayn', data.userName, data.onlineCount), false, 'system');
            updateTitlebarOnline(data.onlineCount);
        }
        
        else if (data.type === 'user_renamed') {
            addChatMessage(`${data.oldName} → ${data.newName}`, false, 'system');
        }
        
    } catch (e) {
        console.error('Ошибка обработки сообщения:', e);
    }
};
    
    chatWebSocket.onclose = () => {
        console.log('❌ Чат отключен');
        chatConnected = false;
        statusEl.innerHTML = _t('js.oflayn_perepodklyuchenie');
        statusEl.style.color = '#ff4444';
        

        setTimeout(() => {
            if (!chatConnected) {
                connectChat(roomId, userId);
            }
        }, 5000);
    };
    
    chatWebSocket.onerror = (error) => {
        console.error('WebSocket ошибка:', error);
        statusEl.innerHTML = _t('js.oshibka_podklyucheniya');
    };
}


function getOrCreateUserId() {
    let userId = localStorage.getItem('chat_user_id');
    if (!userId) {
        userId = 'user_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
        localStorage.setItem('chat_user_id', userId);
    }
    return userId;
}


// Заполняем API-ключ в настройках
(async () => {
    try {
        if (!window.electronAPI || !window.electronAPI.getLocalApiKey) return;
        const key = await window.electronAPI.getLocalApiKey();
        const input = document.getElementById('localApiKey');
        const toggleBtn = document.getElementById('toggleApiKeyBtn');
        const copyBtn = document.getElementById('copyApiKeyBtn');
        if (!input || !key) return;

        let fullKey = key;
        let revealed = false;

        function render() {
            if (!fullKey) {
                input.value = '';
                return;
            }
            if (revealed) {
                input.value = fullKey;
            } else {
                // первые 5 символов + звёздочки
                input.value = fullKey.slice(0, 5) + '•'.repeat(Math.max(0, fullKey.length - 5));
            }
        }

        render();

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                revealed = !revealed;
                toggleBtn.innerHTML = revealed ? ic('eye-off') : ic('eye');
                render();
                // Автоскрытие через 10 сек
                if (revealed) {
                    clearTimeout(toggleBtn._hideTimer);
                    toggleBtn._hideTimer = setTimeout(() => {
                        revealed = false;
                        toggleBtn.innerHTML = ic('eye');
                        render();
                    }, 10000);
                }
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(fullKey);
                    copyBtn.innerHTML = ic('check');
                    setTimeout(() => { copyBtn.innerHTML = ic('clipboard'); }, 1500);
                    if (typeof showToast === 'function') showToast(_t('js.api_klyuch_skopirovan'), 'success');
                } catch (e) {
                    // fallback
                    const ta = document.createElement('textarea');
                    ta.value = fullKey;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    ta.remove();
                }
            });
        }
    } catch (e) {
        console.warn('Не удалось получить API-ключ:', e);
    }
})();


function initChat() {
    currentChatUser = getOrCreateUserId();
    
     
     
    
     
    const statusEl = document.getElementById('chat-status');
    if (statusEl) {
        statusEl.innerHTML = _t('js.ai_rezhim_komandy_help');
        statusEl.style.color = '#1DB954';
    }
    
     
    updateTitlebarOnline(1);
}


function setChatUserName(newName) {
    if (newName && newName.trim()) {
        localStorage.setItem('chat_user_name', newName.trim());
        addChatMessage(_t('js.vy_izmenili_imya_na_0', newName), false, 'system');
        
       
        if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
            chatWebSocket.send(JSON.stringify({
                type: 'set_name',
                name: newName.trim()
            }));
        }
    }
}

// ============================================================
// ПАНЕЛЬ ОБЛОЖКИ
// ============================================================

function updatePanelArtwork(artworkUrl, trackTitle, trackArtist) {
    const panelArtwork = document.getElementById('panelArtwork');
    const panelTitle = document.getElementById('panelTrackTitle');
    const panelArtist = document.getElementById('panelTrackArtist');
    
    // Обложка
    if (panelArtwork) {
        if (artworkUrl && artworkUrl !== 'null' && artworkUrl !== 'undefined' && artworkUrl !== '') {
            panelArtwork.src = artworkUrl;
            panelArtwork.style.display = 'block';
        } else {
            panelArtwork.src = '';
            panelArtwork.style.display = 'none';
        }
    }
    
    // Название трека
    if (panelTitle) {
        panelTitle.textContent = trackTitle || '—';
    }
    
    // Исполнитель
    if (panelArtist) {
        panelArtist.textContent = trackArtist || '—';
    }
}

setTimeout(() => {
    initChat();
}, 1000);

// MH_LIGHT_GRAPHICS_V1
(function () {
    const KEY = 'mhLightGraphics';

    function apply(enabled) {
        document.documentElement.classList.toggle(
            'mh-light-graphics', enabled
        );
    }

    // Включается пользователем, существующее оформление не меняем молча.
    apply(localStorage.getItem(KEY) === 'true');

    function init() {
        const tab = document.querySelector(
            '.settings-tab[data-tab="startup"]'
        );
        if (!tab || document.getElementById('mhLightGraphics')) return;

        const card = document.createElement('div');
        card.className = 'settings-card';
        card.innerHTML = `
            <div class="card-title">${_t('js.proizvoditelnost_grafiki')}</div>
            <label class="checkbox-label">
                <input type="checkbox" id="mhLightGraphics">
                ${_t('js.oblegchennaya_grafika')}
            </label>
            <div class="setting-hint">
                ${_t('js.bez_chastic_fonovyh_svecheniy_i_tyaz')}
            </div>
        `;

        const input = card.querySelector('input');
        input.checked = localStorage.getItem(KEY) === 'true';
        input.addEventListener('change', () => {
            localStorage.setItem(KEY, String(input.checked));
            apply(input.checked);
        });

        tab.appendChild(card);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();