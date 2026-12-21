// ============================================================
// renderer/16-window-urlbar.js — Звук уведомлений, премиум-тесты, кнопки окна, URL-бар
// Часть бывшего renderer.js (строки 6731–7049 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЗВУК И ПОКАЗ УВЕДОМЛЕНИЙ
//   • ПРЕМИУМ: ТЕСТОВЫЕ ФУНКЦИИ И ГЕНЕРАЦИЯ КЛЮЧА
//   • КНОПКИ ОКНА: ПОЗИЦИЯ И СТИЛЬ
//   • URL-БАР: ОТСЛЕЖИВАНИЕ
// ============================================================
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
// Адрес берём из событий webview и getURL(). executeJavaScript тут нельзя:
// пока страница грузится, его ответ приходит только после конца загрузки.

function webviewUrl(wv) {
    if (wv._pendingUrl) return wv._pendingUrl;      // переход уже начался
    try {
        return wv.getURL() || wv.src;
    } catch (e) {
        return wv.src;                              // webview ещё не готов
    }
}

function updateUrlBar() {
    const urlText = document.getElementById('urlText');
    const img = document.getElementById('urlFavicon');

    // Если открыта домашняя страница - показываем специальный URL
    if (globalIsOnHomePage) {
        if (urlText) {
            urlText.innerHTML = '<span class="url-domain"><i class="ic ic-home"></i>Home</span><span class="url-path"></span>';
        }
        if (img) img.style.display = 'none';
        window.currentUrl = 'musichub://home';
        return;
    }

    // Временный webview обновляет бар сам (11-accent-links.js)
    const wv = document.querySelector('webview.active');
    if (!wv || wv.id === 'tempWebview') return;

    const url = webviewUrl(wv);
    if (!url) return;
    window.currentUrl = url;  // Сохраняем реальный URL

    let domain = url, path = '';
    try {
        const u = new URL(url);
        domain = u.hostname;
        path = u.pathname + u.search + u.hash;
    } catch (e) {}
    if (urlText) urlText.innerHTML = `<span class="url-domain">${domain}</span><span class="url-path">${path}</span>`;

    // Иконка только от этого же сайта, чтобы не висела чужая
    if (img) {
        const fav = wv._favicon && wv._faviconHost === domain ? wv._favicon : '';
        if (fav) img.src = fav;
        img.style.display = fav ? 'inline' : 'none';
    }
}

function attachUrlTracking(wv) {
    if (wv._urlTrackingInitialized || wv.id === 'tempWebview') return;
    wv._urlTrackingInitialized = true;

    const refresh = () => {
        if (wv.classList.contains('active')) updateUrlBar();
    };
    const onStart = (e) => {
        if (!e.isMainFrame || e.isInPlace) return;  // iframe и #якоря пропускаем
        wv._pendingUrl = e.url;
        refresh();
    };
    const onDone = () => {
        wv._pendingUrl = null;
        refresh();
    };

    wv.addEventListener('did-start-navigation', onStart);
    wv.addEventListener('did-redirect-navigation', onStart);
    wv.addEventListener('did-navigate', onDone);
    wv.addEventListener('did-navigate-in-page', (e) => {
        if (e.isMainFrame) refresh();
    });
    wv.addEventListener('did-stop-loading', onDone);  // переход отменён или не удался
    wv.addEventListener('dom-ready', refresh);
    wv.addEventListener('page-favicon-updated', (e) => {
        wv._favicon = e.favicons[0];
        try { wv._faviconHost = new URL(wv.getURL()).hostname; } catch (err) {}
        refresh();
    });
}

function initUrlTracking() {
    const content = document.getElementById('content');
    if (!content) return;
    content.querySelectorAll('webview').forEach(attachUrlTracking);

    // Новые webview подхватываем сразу, смену вкладки видим по классу active
    new MutationObserver((mutations) => {
        content.querySelectorAll('webview').forEach(attachUrlTracking);
        if (mutations.some(m => m.target.tagName === 'WEBVIEW' || m.target === content)) {
            updateUrlBar();
        }
    }).observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    updateUrlBar();
}

initUrlTracking();



window.changeWindowButtonsStyle = function(style) {
    localStorage.setItem('windowButtonsStyle', style);
    if (typeof renderWindowButtons === 'function') renderWindowButtons();
    if (typeof applyButtonsPosition === 'function') applyButtonsPosition();
};
window.changeWindowButtonsPosition = function(pos) {
    localStorage.setItem('windowButtonsPosition', pos);
    if (typeof applyButtonsPosition === 'function') applyButtonsPosition();
};