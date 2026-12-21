// ============================================================
// renderer/32-adaptive-volume.js — Адаптивная громкость, авто-скрытие громкости, tray init
// Часть бывшего renderer.js (строки 13508–14155 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • АДАПТИВНАЯ ГРОМКОСТЬ (РАБОТАЕТ ЧЕРЕЗ VolumeManager)
//   • УПРАВЛЕНИЕ ГРОМКОСТЬЮ С АВТО-СКРЫТИЕМ
//   • ИНИЦИАЛИЗАЦИЯ
//   • TRAY CONTROLS INIT
// ============================================================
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








        






         
