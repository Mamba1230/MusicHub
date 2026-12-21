// ============================================================
// renderer/23-system-integration.js — Горячие клавиши при старте, tray, DNS (DoH), прогресс трека для мобильного, перехват событий
// Часть бывшего renderer.js (строки 9983–10366 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЗАГРУЗКА ГОРЯЧИХ КЛАВИШ ПРИ СТАРТЕ (RENDERER)
//   • TRAY CONTROLS
//   • DNS (DoH) — Настройки -> Сервисы
//   • ПРОГРЕСС ТРЕКА ДЛЯ МОБИЛЬНОГО (реальная позиция из GSMTC, без накрутки таймером)
//   • ПЕРЕХВАТ СОБЫТИЙ
// ============================================================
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
























































