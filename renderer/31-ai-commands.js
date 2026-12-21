// ============================================================
// renderer/31-ai-commands.js — Командные коды для нейросети, обработчик ответов, тесты
// Часть бывшего renderer.js (строки 13285–13507 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СИСТЕМА КОМАНДНЫХ КОДОВ ДЛЯ НЕЙРОСЕТИ
//   • ОБРАБОТЧИК ОТВЕТОВ НЕЙРОСЕТИ
//   • ФУНКЦИЯ ДЛЯ НЕЙРОСЕТИ (КАК ОНА БУДЕТ ОТПРАВЛЯТЬ КОМАНДЫ)
//   • МОДИФИЦИРОВАННАЯ ФУНКЦИЯ ДЛЯ ЧАТА
//   • ТЕСТОВЫЕ ФУНКЦИИ
// ============================================================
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





