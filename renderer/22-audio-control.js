// ============================================================
// renderer/22-audio-control.js — Глобальный аудио-контроль (GainNode), аудио-стриминг, микрофон, modern audio
// Часть бывшего renderer.js (строки 9314–9982 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ГЛОБАЛЬНЫЙ АУДИО-КОНТРОЛЬ (GainNode)
//   • АУДИО-СТРИМИНГ (ПРЯМОЕ УПРАВЛЕНИЕ)
//   • API ФУНКЦИИ
//   • ИНИЦИАЛИЗАЦИЯ
//   • ЗАГРУЗКА УСТРОЙСТВ (БЕЗ ИЗМЕНЕНИЙ)
//   • АКТИВАЦИЯ МИКРОФОНА (БЕЗ ИЗМЕНЕНИЙ)
//   • НАСТРОЙКА UI
//   • СТАТУС (БЕЗ ИЗМЕНЕНИЙ)
//   • MODERN AUDIO (БЕЗ ИЗМЕНЕНИЙ)
//   • СОХРАНЕНИЕ ПРИ ВЫХОДЕ
//   • ОТЛАДКА
// ============================================================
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




