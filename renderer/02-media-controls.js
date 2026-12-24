// ============================================================
// renderer/02-media-controls.js — Медиа-команды, громкость (UI), парсинг команд, автозапуск медиа-управления
// Часть бывшего renderer.js (строки 424–1004 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • МЕДИА-КОМАНДЫ И ГРОМКОСТЬ (UI)
//   • ОСНОВНЫЕ ДЕЙСТВИЯ
//   • ПАРСИНГ КОМАНД
//   • ИНИЦИАЛИЗАЦИЯ МЕДИА-УПРАВЛЕНИЯ
//   • ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ
//   • АВТОЗАПУСК МЕДИА-УПРАВЛЕНИЯ
// ============================================================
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

// Медиа-команду по биндy уже выполнил C# (media_watcher.exe) напрямую через Windows.
// Здесь только то, что раньше делали handlePlayPause/handleNext/...: тосты и состояние кнопки.
function onMediaHotkeyHandled(action, ok) {
    const toast = (key, type) => { if (typeof showToast === 'function') showToast(_t(key), type); };

    if (!ok) {
        if (action === 'playpause') toast('js.ne_udalos_pereklyuchit_vosproizveden', 'error');
        else if (action === 'stop') toast('js.ne_udalos_ostanovit', 'error');
        else toast('js.ne_udalos_pereklyuchit', 'error');
        return;
    }

    switch (action) {
        case 'playpause': {
            const before = isMediaPlaying;
            updatePlayButton(!before);
            toast(!before ? 'js.vosproizvedenie' : 'js.pauza', 'success');
            // Через 700 мс сверяемся с реальным состоянием плеера
            setTimeout(async () => {
                try {
                    const st = await window.electronAPI.mediaGetState();
                    if (typeof st?.is_playing === 'boolean' && st.is_playing !== isMediaPlaying) {
                        applySystemPlayState(st.is_playing);
                    }
                } catch (e) {}
            }, 700);
            break;
        }
        case 'next': toast('js.sleduyuschiy_trek', 'success'); break;
        case 'prev': toast('js.predyduschiy_trek', 'success'); break;
        case 'stop': {
            updatePlayButton(false);
            const statusEl = document.getElementById('mediaStatus');
            if (statusEl) {
                statusEl.textContent = _t('js.ostanovleno');
                statusEl.className = 'media-status-stopped';
            }
            toast('js.vosproizvedenie_polnostyu_ostanovlen', 'info');
            break;
        }
    }
}

if (window.electronAPI && window.electronAPI.onHotkeyHandled) {
    window.electronAPI.onHotkeyHandled((event, data) => onMediaHotkeyHandled(data.action, data.ok));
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
    parseCommand: function () { return parseAICommand.apply(this, arguments); } // lazy: финальная версия в 31-ai-commands.js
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


