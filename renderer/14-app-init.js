// ============================================================
// renderer/14-app-init.js — Инициализация приложения (DOMContentLoaded), кастомный звук
// Часть бывшего renderer.js (строки 6028–6256 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ (DOMContentLoaded)
//   • КАСТОМНЫЙ ЗВУК
// ============================================================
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

