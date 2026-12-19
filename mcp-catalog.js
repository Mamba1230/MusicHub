// ============================================================
// mcp-catalog.js — единый каталог MCP-инструментов и разрешений
// Используется и main-процессом (сервер), и renderer (UI настроек).
// ВАЖНО: сброса всех настроек здесь НЕТ и быть не может.
// ============================================================

const CATEGORIES = {
    read:      { title: 'Чтение и справки',     icon: '📖' },
    playback:  { title: 'Управление плеером',   icon: '🎵' },
    page:      { title: 'Страница активного сервиса', icon: '🧩' },
    external:  { title: 'Внешние действия',     icon: '🌐' },
    appearance:{ title: 'Внешний вид окна',     icon: '🎨' },
    settings:  { title: 'Настройки приложения', icon: '⚙️' }
};

// ============================================================
// Инструкция для внешней нейронки (поле instructions в initialize).
// Ключевое правило: конкретный трек включается ТОЛЬКО кликом по
// кнопке Play внутри найденной карточки трека. Голый
// page_click {action:"play"} без selector/aria_label/text запрещён
// программно (см. guard в mcp-page-script.js и mcp-core.js).
// ============================================================
const INSTRUCTIONS = `ИНСТРУКЦИЯ ДЛЯ НЕЙРОСЕТИ (MusicHub MCP)

КАК ПРАВИЛЬНО ВКЛЮЧИТЬ КОНКРЕТНЫЙ ТРЕК:
1. switch_service на нужный сервис (yandex / youtube / soundcloud / vk).
2. open_url_in_app — открыть поиск сервиса по запросу «Исполнитель Название»
   (yandex: https://music.yandex.ru/search?text=<запрос>;
    youtube: https://music.youtube.com/search?q=<запрос>).
3. page_find по названию трека — найти КАРТОЧКУ трека (не кнопку вообще).
4. page_click ТОЛЬКО по selector кнопки Play ВНУТРИ этой карточки.
   Запрещено: page_click с action="play" без selector — он нажмёт
   ПЕРВУЮ попавшуюся кнопку Play на странице и включит чужой трек.
   Сервер возвращает ошибку на такой вызов: нужен selector (или aria_label/text трека).
5. Проверка: get_now_playing — title и artist совпали с запрошенными
   и is_playing=true. Не совпало — повтори поиск, не жми вслепую ещё раз.

ЯНДЕКС МУЗЫКА (music.yandex.ru) — точный путь:
Карточка трека: div.HorizontalCardContainer_root__YoAAP.CommonTrack_root__i6shE
  с aria-label="Исполнитель Название трека" (напр. "Монеточка Папина любовница").
Внутри неё, на обложке:
  div.PlayButtonWithCover_control__iZy3t
    > div.PlayingAnimation_root__YrWz7.PlayingAnimation_root_stopAnimation__qOw_g
Нажимать надо кнопку Play внутри PlayButtonWithCover_control этой карточки
(кнопка с aria-label="Воспроизведение" в блоке
div.SearchBestResultsTrackBlock_cover__aCixO).
CSS для поиска: css:.SearchBestResultsTrackBlock_root__Qsh_f button

YOUTUBE MUSIC (music.youtube.com) — точный путь:
Кнопка трека: ytmusic-play-button-renderer с aria-label вида
"Название трека - Исполнитель – воспроизвести".
Нажимать первую кнопку, чей aria-label ТОЧНО совпадает с запросом
(или передай точный aria_label в page_click).
Внимание: у всех кнопок одинаковый selector ytmusic-play-button-renderer#play-button —
ориентируйся на aria-label и порядок в списке page_find (index), а не на уникальность селектора.

PLAY / PAUSE — ПРАВИЛА:
- playback_set action="play" — только если трек уже загружен на странице
  и ты точно знаешь, что именно он сейчас в плеере.
- playback_toggle — НЕ для включения. Использовать только для паузы/
  возобновления уже играющего и проверенного трека.
- Если состояние неизвестно — сначала get_now_playing / page_snapshot
  (поле player.mediaPlaying), потом решай, что нажимать.
- Никогда не жми Play дважды подряд вслепую: второй клик может
  поставить трек на паузу.

ЕСЛИ ТРЕК НЕ НАШЁЛСЯ / НЕ ИГРАЕТ:
- Не включай первый попавшийся результат.
- Сделай page_snapshot с query по названию трека, посмотри карточки,
  кликни Play именно в нужной.
- Сообщи пользователю, что именно не нашлось, а не включай молча другое.`;

// risk: low (чтение) | medium (плеер/внешние/вид) | high (настройки)
// requiresConfirm: действие попадает под «спрашивать подтверждение»,
// если эта галочка включена в настройках.
const TOOLS = [
    // ---------- ЧТЕНИЕ ----------
    { name: 'get_now_playing', category: 'read', risk: 'low',
      title: 'Текущий трек', desc: 'Сейчас играет: трек, артист, сервис, позиция и длительность.' },
    { name: 'get_history', category: 'read', risk: 'low',
      title: 'История прослушивания', desc: 'Последние треки из истории (title/artist/service/время).',
      inputSchema: { type: 'object', properties: { limit: { type: 'number', description: '1–100, по умолчанию 15' } } } },
    { name: 'get_stats', category: 'read', risk: 'low',
      title: 'Статистика', desc: 'Сводная статистика прослушивания (топ треков/артистов, минуты, по сервисам).' },
    { name: 'get_services', category: 'read', risk: 'low',
      title: 'Список сервисов', desc: 'Все сервисы MusicHub (yandex, youtube, soundcloud, vk, кастомные) и активный.' },
    { name: 'get_audio_devices', category: 'read', risk: 'low',
      title: 'Аудиоустройства', desc: 'Список устройств вывода/захвата аудио через VolumeController.' },

    // ---------- ПЛЕЕР ----------
    { name: 'playback_toggle', category: 'playback', risk: 'medium',
      title: 'Play / Пауза (toggle)', desc: 'Системный toggle: если музыка уже играет — поставит на паузу. НЕ для включения конкретного трека. Использовать только для паузы/возобновления уже играющего и проверенного трека. Чтобы включить КОНКРЕТНЫЙ трек: switch_service → open_url_in_app (поиск) → page_find (карточка трека) → page_click по selector кнопки Play ВНУТРИ этой карточки → проверка get_now_playing.' },
    { name: 'playback_next', category: 'playback', risk: 'medium',
      title: 'Следующий трек', desc: 'Следующий трек в активном сервисе.' },
    { name: 'playback_prev', category: 'playback', risk: 'medium',
      title: 'Предыдущий трек', desc: 'Предыдущий трек в активном сервисе.' },
    { name: 'playback_stop', category: 'playback', risk: 'medium',
      title: 'Стоп', desc: 'Остановить воспроизведение.' },
    { name: 'playback_volume', category: 'playback', risk: 'medium',
      title: 'Громкость', desc: 'Установить/изменить громкость, mute.',
      inputSchema: { type: 'object', properties: {
          mode: { type: 'string', enum: ['set', 'up', 'down', 'mute', 'unmute'] },
          value: { type: 'number', description: 'Целевое значение 0–100 для mode=set; шаг в % для up/down' }
      }, required: ['mode'] } },
    { name: 'playback_seek', category: 'playback', risk: 'medium',
      title: 'Перемотка', desc: 'Перемотать трек на позицию (секунды) или на относительный сдвиг.',
      inputSchema: { type: 'object', properties: {
          position_sec: { type: 'number', description: 'Абсолютная позиция, сек' },
          delta_sec: { type: 'number', description: 'Относительный сдвиг, сек (может быть отрицательным)' }
      } } },
    { name: 'switch_service', category: 'playback', risk: 'medium',
      title: 'Сменить сервис', desc: 'Переключиться на другой сервис (yandex/youtube/soundcloud/vk или custom_...).',
      inputSchema: { type: 'object', properties: { service: { type: 'string' } }, required: ['service'] } },
    { name: 'window_always_on_top', category: 'playback', risk: 'medium',
      title: 'Поверх всех окон', desc: 'Включить/выключить режим «поверх всех окон».',
      inputSchema: { type: 'object', properties: { enabled: { type: 'boolean' } }, required: ['enabled'] } },
    { name: 'playback_set', category: 'playback', risk: 'medium',
      title: 'Включить или поставить на паузу явно', desc: 'Явно включить (play) или поставить на паузу (pause) воспроизведение активного сервиса. В отличие от playback_toggle, ищет кнопку именно нужного действия на странице сервиса и не меняет состояние, если оно уже такое. action="play" — ТОЛЬКО если трек уже загружен на странице и точно известно, что именно он сейчас в плеере. Для включения конкретного трека сначала найди его карточку (page_find) и кликни Play внутри неё.',
      inputSchema: { type: 'object', properties: {
          action: { type: 'string', enum: ['play', 'pause'] },
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис (yandex/youtube/soundcloud/vk/custom_...)' }
      }, required: ['action'] } },
    // ---------- СТРАНИЦА АКТИВНОГО СЕРВИСА (DOM) ----------
    { name: 'page_snapshot', category: 'page', risk: 'low',
      title: 'Снимок страницы сервиса', desc: 'Прочитать активную страницу сервиса: URL, заголовок, видимые кнопки/ссылки/поля ввода с aria-label, текстом, ролью, состоянием; также текущее состояние плеера на странице (есть ли кнопка Play, Pause, Next). Ограниченный по размеру список элементов.',
      inputSchema: { type: 'object', properties: {
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис' },
          max_elements: { type: 'number', description: 'Максимум элементов, по умолчанию 120, предел 300' },
          query: { type: 'string', description: 'Необязательно: подстрока для фильтра (aria-label/title/текст/tag/class)' }
      } } },
    { name: 'page_find', category: 'page', risk: 'low',
      title: 'Найти элемент на странице', desc: 'Найти элементы на активной странице сервиса по запросу (текст, aria-label, title, роль, класс, data-атрибуты, селектор). Возвращает стабильные описания элементов для последующего клика.',
      inputSchema: { type: 'object', properties: {
          query: { type: 'string', description: 'Поисковый запрос: напр. "play", "следующий", "Поиск", селектор вида css:... или text:...' },
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис' },
          max_results: { type: 'number', description: 'Максимум результатов, по умолчанию 30, предел 100' }
      }, required: ['query'] } },
    { name: 'page_click', category: 'page', risk: 'medium',
      title: 'Нажать элемент на странице', desc: 'Нажать элемент на активной странице сервиса. ВАЖНО: page_click с action="play" БЕЗ selector/aria_label/text ЗАПРЕЩЁН сервером (нажмёт первую попавшуюся кнопку Play и включит чужой трек). Правильно: page_find находит карточку трека, затем page_click по selector кнопки Play внутри этой карточки. Яндекс Музыка: css:.SearchBestResultsTrackBlock_root__Qsh_f button или кнопка по aria-label карточки трека. YouTube Music: точный aria_label вида "Название - Исполнитель – воспроизвести" (+index при дублях селектора ytmusic-play-button-renderer#play-button). После клика проверь get_now_playing.',
      inputSchema: { type: 'object', properties: {
          action: { type: 'string', enum: ['play', 'pause', 'next', 'prev'] },
          selector: { type: 'string', description: 'CSS-селектор элемента' },
          text: { type: 'string', description: 'Точный или частичный текст элемента/aria-label/title' },
          aria_label: { type: 'string', description: 'aria-label элемента' },
          index: { type: 'number', description: 'Если совпадений несколько — номер совпадения (с 0)' },
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис' }
      } } },
    { name: 'page_type', category: 'page', risk: 'medium',
      title: 'Ввести текст в поле страницы', desc: 'Ввести текст в поле ввода на активной странице (например, поиск). Находит поле по selector/text/placeholder/aria-label, ставит значение и при submit=true нажимает Enter.',
      inputSchema: { type: 'object', properties: {
          text: { type: 'string' },
          selector: { type: 'string' },
          placeholder: { type: 'string' },
          aria_label: { type: 'string' },
          submit: { type: 'boolean', description: 'Нажать Enter после ввода' },
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис' }
      }, required: ['text'] } },
    { name: 'page_scroll', category: 'page', risk: 'low',
      title: 'Прокрутить страницу сервиса', desc: 'Прокрутить активную страницу сервиса: down/up/top/bottom или на y пикселей.',
      inputSchema: { type: 'object', properties: {
          direction: { type: 'string', enum: ['down', 'up', 'top', 'bottom'] },
          y: { type: 'number', description: 'Абсолютная позиция scrollY, px' },
          amount: { type: 'number', description: 'Сколько прокрутить, px (по умолчанию 600)' },
          service: { type: 'string', description: 'Необязательно: сначала переключиться на сервис' }
      } } },
    // ---------- ВНЕШНИЕ ДЕЙСТВИЯ ----------
    { name: 'open_url_in_app', category: 'external', risk: 'medium', requiresConfirm: true,
      title: 'Открыть URL в приложении', desc: 'Открыть ссылку внутри MusicHub. Только http/https.',
      inputSchema: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] } },
    { name: 'open_url_in_browser', category: 'external', risk: 'medium', requiresConfirm: true,
      title: 'Открыть URL в браузере', desc: 'Открыть ссылку во внешнем браузере по умолчанию. Только http/https.',
      inputSchema: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] } },

    // ---------- ВНЕШНИЙ ВИД ----------
    { name: 'set_theme', category: 'appearance', risk: 'medium',
      title: 'Тема оформления', desc: 'Сменить тему (dark/light/purple/blue/pink/... как в селекте тем).',
      inputSchema: { type: 'object', properties: { theme: { type: 'string' } }, required: ['theme'] } },
    { name: 'set_zoom', category: 'appearance', risk: 'medium',
      title: 'Масштаб интерфейса', desc: 'Установить zoom webview-сервисов (0.5–2.0).',
      inputSchema: { type: 'object', properties: { zoom: { type: 'number' } }, required: ['zoom'] } },
    { name: 'set_visualization', category: 'appearance', risk: 'medium',
      title: 'Режим визуализации', desc: 'Режим визуализатора (bars/wave/circle/...) и чувствительность.',
      inputSchema: { type: 'object', properties: {
          mode: { type: 'string' }, sensitivity: { type: 'number' } } } },

    // ---------- НАСТРОЙКИ (по ключам, см. SETTING_KEYS ниже) ----------
    { name: 'settings_get', category: 'settings', risk: 'low',
      title: 'Прочитать настройку', desc: 'Прочитать значение одной настройки по ключу (только разрешённой галочкой).',
      inputSchema: { type: 'object', properties: { key: { type: 'string' } }, required: ['key'] } },
    { name: 'settings_set', category: 'settings', risk: 'high', requiresConfirm: true,
      title: 'Изменить настройку', desc: 'Записать значение настройки по ключу. Разрешается только если для этого ключа включена отдельная галочка. Сброс всех настроек недоступен.',
      inputSchema: { type: 'object', properties: {
          key: { type: 'string' },
          value: { type: 'string', description: 'Значение как строка (как localStorage)' }
      }, required: ['key', 'value'] } }
];

const TOOL_MAP = Object.fromEntries(TOOLS.map(t => [t.name, t]));

// Ключи настроек, которые нейронка вправе читать/писать (если включена галочка
// setting:<key>). Секреты сюда НЕ входят и войти не могут.
const SETTING_KEYS = [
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
// Человекочитаемые подписи ключей для UI.
const SETTING_LABELS = {
    theme: 'Тема оформления', hubC: 'Акцентный цвет', manualAccentColor: 'Ручной акцентный цвет',
    userAccentColor: 'Акцентный цвет пользователя', autoColorFromArtwork: 'Авто-цвет от обложки',
    simpleGradientEnabled: 'Простой градиент', bgCustomEnabled: 'Свой фон', bgColorA: 'Цвет фона A',
    bgColorB: 'Цвет фона B', bgAnimated: 'Анимированный фон', bgPeriod: 'Период анимации фона',
    fsVizMode: 'Режим полноэкранной визуализации', fsVizScale: 'Масштаб полноэкранной визуализации',
    fsVizSens: 'Чувствительность полноэкранной визуализации', fsVizBg: 'Фон полноэкранной визуализации',
    fsVizChroma: 'Хроматика фулскрин-визуализации', fsVizColor: 'Цвет фулскрин-визуализации',
    hubZoom: 'Масштаб (zoom)', btnEffect: 'Эффект кнопок', windowButtonsStyle: 'Стиль кнопок окна',
    windowButtonsPosition: 'Позиция кнопок окна', switchSound: 'Звук переключения', notifySound: 'Звук уведомлений',
    showNotifications: 'Показывать уведомления', showTrayControls: 'Управление в трее',
    startWithSystem: 'Запуск с системой', startMinimized: 'Старт свёрнутым', startupPage: 'Стартовая страница',
    audioCaptureMode: 'Режим захвата аудио', audioCaptureDeviceId: 'Устройство захвата аудио',
    selectedMicDeviceId: 'Выбранный микрофон', adaptiveEnabled: 'Адаптивная громкость',
    adaptiveMicId: 'Микрофон адаптивной громкости', adaptiveThreshold: 'Порог шума адаптивной громкости',
    adaptiveReducePercent: 'Снижение громкости при шуме (%)', adaptiveRestoreDelaySec: 'Задержка восстановления громкости',
    vizMode: 'Режим визуализации', vizSensitivity: 'Чувствительность визуализации', gifVisualizerUrl: 'GIF визуализатор',
    activeServices: 'Активные сервисы', customSites: 'Кастомные сайты', tabOrder: 'Порядок вкладок',
    customPluginStores: 'Магазины плагинов', discordRPCEnabled: 'Discord Rich Presence',
    hotkeys: 'Горячие клавиши', tabBinding: 'Привязка вкладок', tabBindingEnabled: 'Привязка вкладок включена',
    alwaysOnTop: 'Поверх всех окон', ignoredUpdateVersion: 'Игнорируемая версия обновления',
    sidebarWidth: 'Ширина сайдбара', globalVolume: 'Общая громкость', globalVolumePercent: 'Громкость (%)',
    mediaVolume: 'Громкость медиа', notificationsEnabled: 'Уведомления включены'
};

// Группировка ключей для UI «Расширенные настройки»
const SETTING_GROUPS = [
    { id: 'appearance', title: '🎨 Внешний вид', keys: SETTING_KEYS.slice(0, 21) },
    { id: 'startup',    title: '🚀 Запуск и звук', keys: ['switchSound', 'notifySound', 'showNotifications', 'showTrayControls', 'startWithSystem', 'startMinimized', 'startupPage'] },
    { id: 'audio',      title: '🎙️ Аудио и адаптивная громкость', keys: SETTING_KEYS.slice(28, 36) },
    { id: 'viz',        title: '📊 Визуализация', keys: ['vizMode', 'vizSensitivity', 'gifVisualizerUrl'] },
    { id: 'services',   title: '🧩 Сервисы и плагины', keys: ['activeServices', 'customSites', 'tabOrder', 'customPluginStores'] },
    { id: 'integrations', title: '🔗 Интеграции и горячие клавиши', keys: ['discordRPCEnabled', 'hotkeys', 'tabBinding', 'tabBindingEnabled'] },
    { id: 'other',      title: '📦 Прочее', keys: ['alwaysOnTop', 'ignoredUpdateVersion', 'sidebarWidth', 'globalVolume', 'globalVolumePercent', 'mediaVolume', 'notificationsEnabled'] }
];

function allPermissions() {
    const list = [];
    for (const t of TOOLS) list.push(`tool:${t.name}`);
    for (const k of SETTING_KEYS) list.push(`setting:${k}`);
    return list;
}

function presetPermissions(name) {
    switch (name) {
        case 'readonly':
            return TOOLS.filter(t => t.risk === 'low' && t.name !== 'settings_get')
                .map(t => `tool:${t.name}`);
        case 'player':
            return [
                ...presetPermissions('readonly'),
                ...TOOLS.filter(t => t.category === 'playback' || t.category === 'appearance' || t.category === 'page')
                    .map(t => `tool:${t.name}`)
            ];
        case 'full':
            return allPermissions();
        case 'none':
        default:
            return [];
    }
}

const PERMISSION_LABELS = {
    'tool:get_now_playing': 'Текущий трек (чтение)',
    'tool:get_history': 'История прослушивания',
    'tool:get_stats': 'Статистика',
    'tool:get_services': 'Список сервисов',
    'tool:get_audio_devices': 'Аудиоустройства',
    'tool:playback_toggle': 'Play / Пауза',
    'tool:playback_next': 'Следующий трек',
    'tool:playback_prev': 'Предыдущий трек',
    'tool:playback_stop': 'Стоп',
    'tool:playback_volume': 'Громкость и mute',
    'tool:playback_seek': 'Перемотка',
    'tool:switch_service': 'Смена сервиса',
    'tool:window_always_on_top': 'Поверх всех окон',
    'tool:playback_set': 'Явный Play / Pause по кнопке страницы',
    'tool:page_snapshot': 'Снимок страницы активного сервиса',
    'tool:page_find': 'Поиск элементов на странице сервиса',
    'tool:page_click': 'Нажатие элементов на странице сервиса',
    'tool:page_type': 'Ввод текста в поля страницы сервиса',
    'tool:page_scroll': 'Прокрутка страницы сервиса',
    'tool:open_url_in_app': 'Открыть URL в приложении',
    'tool:open_url_in_browser': 'Открыть URL в браузере',
    'tool:set_theme': 'Сменить тему',
    'tool:set_zoom': 'Масштаб интерфейса',
    'tool:set_visualization': 'Режим визуализации',
    'tool:settings_get': 'Чтение настроек (по ключам ниже)',
    'tool:settings_set': 'Запись настроек (по ключам ниже)'
};

function permissionLabel(perm) {
    if (PERMISSION_LABELS[perm]) return PERMISSION_LABELS[perm];
    if (perm.startsWith('setting:')) {
        const k = perm.slice('setting:'.length);
        return SETTING_LABELS[k] || k;
    }
    return perm;
}

function isSafeHttpUrl(u) {
    if (typeof u !== 'string' || !u.trim()) return false;
    try {
        const parsed = new URL(u.trim());
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch { return false; }
}

const api = {
    CATEGORIES, TOOLS, TOOL_MAP, INSTRUCTIONS,
    SETTING_KEYS, SETTING_LABELS, SETTING_GROUPS,
    allPermissions, presetPermissions,
    PERMISSION_LABELS, permissionLabel, isSafeHttpUrl
};

if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.McpCatalog = api;