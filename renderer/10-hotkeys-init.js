// ============================================================
// renderer/10-hotkeys-init.js — Инициализация горячих клавиш (renderer IIFE)
// Часть бывшего renderer.js (строки 4386–4641 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ИНИЦИАЛИЗАЦИЯ ГОРЯЧИХ КЛАВИШ
// ============================================================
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


