// ============================================================
// renderer/25-hotkeys.js — Полная система горячих клавиш
// Часть бывшего renderer.js (строки 11317–11763 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПОЛНАЯ СИСТЕМА ГОРЯЧИХ КЛАВИШ (РАБОТАЕТ СО ВСЕМИ КЛАВИШАМИ)
//   • НОРМАЛИЗАЦИЯ КЛАВИШ
//   • ПРОВЕРКА КОМБИНАЦИИ
//   • ОБРАБОТЧИКИ СОБЫТИЙ
//   • РЕГИСТРАЦИЯ КЛАВИШ
//   • UI
//   • ИНИЦИАЛИЗАЦИЯ
//   • ОБРАБОТЧИК ИЗ MAIN ДЛЯ RENDERER КЛАВИШ
//   • ЗАПУСК
// ============================================================
// ============================================================
// ПОЛНАЯ СИСТЕМА ГОРЯЧИХ КЛАВИШ (РАБОТАЕТ СО ВСЕМИ КЛАВИШАМИ)
// ============================================================

// Хранилище
let hotkeys = {};
let rendererHotkeys = {}; // Клавиши, обрабатываемые в renderer
let pressedKeys = new Set();
let hotkeyEnabled = {}; // {action: false} - выключенные бинды, нет записи = включён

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
    
    // Буквы и цифры берём по физической клавише: так бинд не зависит от раскладки (ф/a)
    const letter = /^Key([A-Z])$/.exec(code);
    if (letter) return letter[1];
    const digit = /^Digit([0-9])$/.exec(code);
    if (digit) return digit[1];

    // Знаки: без этого Shift+. превращается в '>' и C# такую клавишу не найдёт
    const punct = {
        Period: '.', Comma: ',', Minus: '-', Equal: '=', Semicolon: ';', Slash: '/',
        Backquote: '`', BracketLeft: '[', Backslash: '\\', BracketRight: ']', Quote: "'"
    };
    if (punct[code]) return punct[code];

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
    if (hotkeyEnabled[action] === false) {
        delete window._rendererHotkeys[action];
        return;
    }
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

    document.querySelectorAll('.hotkey-enable-cb').forEach(cb => {
        const on = hotkeyEnabled[cb.dataset.action] !== false;
        cb.checked = on;
        cb.closest('.hotkey-controls')?.classList.toggle('hotkey-disabled', !on);
    });
}

// ============================================================
// ВКЛЮЧЕНИЕ / ВЫКЛЮЧЕНИЕ БИНДОВ
// ============================================================

async function loadHotkeyEnabled() {
    let saved = null;
    try {
        const raw = localStorage.getItem('hotkeysEnabled');
        if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    // Нет в localStorage (первый запуск после обновления) - берём файл из main
    if (!saved && window.electronAPI && window.electronAPI.getHotkeyEnabled) {
        try { saved = await window.electronAPI.getHotkeyEnabled(); } catch (e) {}
    }

    hotkeyEnabled = saved && typeof saved === 'object' ? saved : {};
    localStorage.setItem('hotkeysEnabled', JSON.stringify(hotkeyEnabled));

    // main и C# должны знать актуальный список
    if (window.electronAPI && window.electronAPI.setHotkeyEnabled) {
        window.electronAPI.setHotkeyEnabled(hotkeyEnabled);
    }
}

function setHotkeyEnabled(action, on) {
    hotkeyEnabled[action] = !!on;
    localStorage.setItem('hotkeysEnabled', JSON.stringify(hotkeyEnabled));

    registerRendererHotkey(action, hotkeys[action]);   // выключенный уберётся из renderer

    if (window.electronAPI && window.electronAPI.setHotkeyEnabled) {
        window.electronAPI.setHotkeyEnabled(hotkeyEnabled);
    }
    updateHotkeysUI();
}

async function startKeyCapture(action, inputElement) {
    if (window.electronAPI && window.electronAPI.setHotkeyCapture) window.electronAPI.setHotkeyCapture(true);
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
            if (window.electronAPI && window.electronAPI.setHotkeyCapture) window.electronAPI.setHotkeyCapture(false);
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

async function initHotkeysUI() {
    console.log('🎮 Инициализация горячих клавиш...');
    
    await loadHotkeyEnabled();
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
    
    // Переключатели "Вкл"
    document.querySelectorAll('.hotkey-enable-cb').forEach(cb => {
        cb.addEventListener('change', function() {
            setHotkeyEnabled(this.dataset.action, this.checked);
        });
    });

    // Кнопка сброса
    document.getElementById('resetHotkeysBtn')?.addEventListener('click', () => {
        hotkeyEnabled = {};
        localStorage.setItem('hotkeysEnabled', '{}');
        if (window.electronAPI && window.electronAPI.setHotkeyEnabled) window.electronAPI.setHotkeyEnabled(hotkeyEnabled);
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

// C# не смог зарегистрировать бинд (неизвестная клавиша, нужен модификатор, дубликат)
if (window.electronAPI && window.electronAPI.onHotkeysFailed) {
    window.electronAPI.onHotkeysFailed((event, failed) => {
        const reasons = {
            'needs-modifier': 'нужен Ctrl, Alt, Shift или Win',
            'bad-key': 'такую клавишу система не распознаёт',
            'duplicate': 'эта комбинация уже занята другим действием'
        };
        for (const f of failed || []) {
            if (typeof showToast === 'function') {
                showToast(`Бинд «${f.action}» не работает: ${reasons[f.reason] || f.reason}`, 'error');
            }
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


























