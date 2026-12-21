// ============================================================
// renderer/11-accent-links.js — Акцентный цвет и градиент, внешние ссылки, временные webview
// Часть бывшего renderer.js (строки 4642–5013 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • АКЦЕНТНЫЙ ЦВЕТ И ГРАДИЕНТ
//   • ВНЕШНИЕ ССЫЛКИ И ВРЕМЕННЫЕ WEBVIEW
// ============================================================
// ============================================================
// АКЦЕНТНЫЙ ЦВЕТ И ГРАДИЕНТ
// ============================================================

// Сохраняем ручной цвет пользователя
let manualAccentColor = localStorage.getItem('manualAccentColor') || '#1DB954';

// Функция применения цвета (универсальная)
function applyAccentColor(color, saveAsManual = false) {
    document.documentElement.style.setProperty('--accent-color', color);
    
    if (saveAsManual) {
        manualAccentColor = color;
        localStorage.setItem('manualAccentColor', color);
        localStorage.setItem('hubC', color);
    }
}

// Обработчик ручного выбора цвета
document.getElementById('manualAccentColor')?.addEventListener('input', (e) => {
    const color = e.target.value;
    autoColorEnabled = false;
    localStorage.setItem('autoColorFromArtwork', 'false');
    document.getElementById('autoColorFromArtwork').checked = false;
    applyAccentColor(color, true);
});

// Обновленный обработчик авто-цвета
document.getElementById('autoColorFromArtwork')?.addEventListener('change', async (e) => {
    const isEnabled = e.target.checked;
    localStorage.setItem('autoColorFromArtwork', isEnabled);
    
    if (!isEnabled) {
        // Возвращаем цвет из палитры (cp)
        const manualColor = document.getElementById('cp').value;
        changeAccentColor(manualColor);
    } else {
        // Применяем цвет из обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            const color = await getDominantColorFromImage(artwork);
            if (color && color !== '#000000') {
                changeAccentColor(color);
            }
        }
    }
});


let currentGradientColors = ['#1DB954', '#0a0a0a'];

function animateGradient(colors, duration = 1000) {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    if (gradientAnimation) {
        cancelAnimationFrame(gradientAnimation);
    }
    
    const startColors = [...currentGradientColors];
    const endColors = colors;
    const startTime = performance.now();
    
    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        
        // Интерполируем каждый цвет
        const r1 = hexToRgb(startColors[0]);
        const g1 = hexToRgb(startColors[1]);
        const r2 = hexToRgb(endColors[0]);
        const g2 = hexToRgb(endColors[1]);
        
        if (r1 && r2 && g1 && g2) {
            const r = Math.floor(r1.r + (r2.r - r1.r) * progress);
            const gr = Math.floor(r1.g + (r2.g - r1.g) * progress);
            const b = Math.floor(r1.b + (r2.b - r1.b) * progress);
            
            const r2c = Math.floor(g1.r + (g2.r - g1.r) * progress);
            const g2c = Math.floor(g1.g + (g2.g - g1.g) * progress);
            const b2c = Math.floor(g1.b + (g2.b - g1.b) * progress);
            
            const color1 = `rgb(${r}, ${gr}, ${b})`;
            const color2 = `rgb(${r2c}, ${g2c}, ${b2c})`;
            
            document.body.style.background = `radial-gradient(circle at 30% 40%, ${color1}, ${color2})`;
        }
        
        if (progress < 1) {
            gradientAnimation = requestAnimationFrame(step);
        } else {
            document.body.style.background = `radial-gradient(circle at 30% 40%, ${endColors[0]}, ${endColors[1]})`;
            currentGradientColors = [...endColors];
            gradientAnimation = null;
        }
    }
    
    gradientAnimation = requestAnimationFrame(step);
}

// Обработчик открытия URL из внешней ссылки
if (window.electronAPI.onOpenUrl) {
    window.electronAPI.onOpenUrl((event, url) => {
        console.log('🔗 Открываем URL из musichub://', url);
        
        // Определяем, какой сервис подходит под URL
        let targetService = null;
        
        if (url.includes('music.yandex.ru')) targetService = 'yandex';
        else if (url.includes('music.youtube.com') || url.includes('youtube.com')) targetService = 'youtube';
        else if (url.includes('soundcloud.com')) targetService = 'soundcloud';
        else if (url.includes('music.apple.com')) targetService = 'Apple Music';
        else if (url.includes('vk.com')) targetService = 'vk';
        
        if (targetService && activeServices.includes(targetService)) {
            // Переключаемся на нужный сервис
            const btn = document.getElementById(`btn-${targetService}`);
            if (btn) {
                sw(targetService, btn);
                // Открываем URL
                setTimeout(() => {
                    const wv = document.querySelector('webview.active');
                    if (wv) safeLoadURL(wv, url);
                }, 500);
            }
        } else if (targetService && !activeServices.includes(targetService)) {
            showToast(_t('js.servis_0_ne_aktiven_vyberite_ego_v_n', targetService), 'error');
        } else {
            // Если не определили сервис, просто открываем в текущем
            const wv = document.querySelector('webview.active');
            if (wv) safeLoadURL(wv, url);
        }
    });
}


// ============================================================
// ВНЕШНИЕ ССЫЛКИ И ВРЕМЕННЫЕ WEBVIEW
// ============================================================

let tempWebviews = [];
let currentTempWebview = null;

// Открытие внешней ссылки (не из активных сервисов)
function openExternalUrl(url) {
    // Нормализуем URL
    let cleanUrl = normalizeUrl(url);
    
    console.log('🌐 openExternalUrl с:', cleanUrl);
    
    if (!cleanUrl || !cleanUrl.startsWith('http')) {
        console.log('🚫 Некорректный URL:', cleanUrl);
        showToast(_t('js.nekorrektnaya_ssylka'), 'error');
        return;
    }
    
    // Проверяем, соответствует ли URL одному из активных сервисов
    const matchedService = checkUrlMatchesService(cleanUrl);
    
    if (matchedService && activeServices.includes(matchedService.id)) {
        if (globalIsOnHomePage && typeof hideHomePage === 'function') hideHomePage();
        if (tempWebviewOpened) closeTempWebview();
        
        const btn = document.getElementById(`btn-${matchedService.id}`);
        if (btn) {
            sw(matchedService.id, btn);
            setTimeout(() => {
                const wv = document.querySelector('webview.active');
                if (wv) {
                    console.log('📄 Загружаю URL:', cleanUrl);
                    safeLoadURL(wv, cleanUrl).catch(e => console.log('Load error:', e));
                }
            }, 500);
        }
    } else {
        openInTempWebview(cleanUrl);
    }
}

// Проверка, соответствует ли URL какому-то сервису
function checkUrlMatchesService(url) {
    // Защита от пустых URL
    if (!url || url === 'home') return null;
    
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        
        const serviceDomains = {
            yandex: ['music.yandex.ru', 'yandex.ru'],
            youtube: ['music.youtube.com', 'youtube.com', 'youtu.be'],
            soundcloud: ['soundcloud.com'],
            apple: ['music.apple.com', 'apple.com'],
            vk: ['vk.com', 'vk.ru']
        };
        
        for (const service of services) {
            const domains = serviceDomains[service.id] || [];
            for (const domain of domains) {
                if (hostname.includes(domain) || url.includes(domain)) {
                    return service;
                }
            }
        }
        
        // Проверка кастомных сайтов
        for (let i = 0; i < customSites.length; i++) {
            const site = customSites[i];
            if (site.url) {
                try {
                    const siteHost = new URL(site.url).hostname;
                    if (hostname.includes(siteHost)) {
                        return { id: `custom_${i}`, name: site.name };
                    }
                } catch(e) {}
            }
        }
    } catch(e) {
        // Если не удалось распарсить URL, пробуем простое совпадение
        for (const service of services) {
            if (url.includes(service.id)) return service;
        }
    }
    
    return null;
}

// Открытие во временном webview
function openInTempWebview(url) {
    let cleanUrl = normalizeUrl(url);
    
    if (!cleanUrl || !cleanUrl.startsWith('http')) {
        console.log('🚫 Невалидный URL для temp webview:', cleanUrl);
        showToast(_t('js.nekorrektnaya_ssylka'), 'error');
        return;
    }
    
    console.log('🌐 Открываем временный webview:', cleanUrl);
    
    if (globalIsOnHomePage && typeof hideHomePage === 'function') {
        hideHomePage();
    }
    
    const activeWv = document.querySelector('webview.active');
    if (activeWv && !tempWebviewOpened) {
        lastActiveBeforeTemp = activeWv.id;
    }
    
    const webviews = document.querySelectorAll('webview:not(#tempWebview)');
    webviews.forEach(wv => {
        wv.style.opacity = '0';
        wv.style.pointerEvents = 'none';
    });
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        const effectLayer = btn.querySelector('.effect-layer');
        if (effectLayer) effectLayer.className = 'effect-layer none';
    });
    
    if (currentTempWebview && !currentTempWebview.isDestroyed) {
        currentTempWebview.remove();
    }
    
    currentTempWebview = document.createElement('webview');
    currentTempWebview.id = 'tempWebview';
    currentTempWebview.src = cleanUrl;
    currentTempWebview.partition = 'persist:temp';
    currentTempWebview.style.cssText = 'width: 100%; height: 100%; opacity: 1; pointer-events: auto;';
    currentTempWebview.classList.add('active');
    
    currentTempWebview.addEventListener('did-fail-load', (e) => {
        console.error('❌ Ошибка загрузки:', e.errorDescription, 'URL:', cleanUrl);
        showToast(_t('js.ne_udalos_zagruzit_0', e.errorDescription), 'error');
    });
    
    updateUrlBarForTempWebview(cleanUrl);
    
    currentTempWebview.addEventListener('did-navigate', (e) => {
        updateUrlBarForTempWebview(e.url);
    });
    currentTempWebview.addEventListener('did-navigate-in-page', (e) => {
        updateUrlBarForTempWebview(e.url);
    });
    
    document.getElementById('content').appendChild(currentTempWebview);
    tempWebviewOpened = true;
    addTempWebviewCloseButton();
    
    try {
        const hostname = new URL(cleanUrl).hostname;
        showToast(_t('js.otkryto_0', hostname), 'info');
    } catch(e) {
        showToast(_t('js.otkryto'), 'info');
    }
}

// Добавление кнопки закрытия для временного webview
function addTempWebviewCloseButton() {
    const oldBtn = document.getElementById('tempCloseBtn');
    if (oldBtn) oldBtn.remove();
    
    const closeBtn = document.createElement('button');
    closeBtn.id = 'tempCloseBtn';
    closeBtn.innerHTML = _t('js.zakryt_vkladku');
    closeBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        border: none;
        border-radius: 20px;
        padding: 8px 16px;
        cursor: pointer;
        z-index: 1000;
        font-size: 12px;
        opacity: 0.9;
        transition: opacity 0.2s;
    `;
    closeBtn.onmouseover = () => closeBtn.style.opacity = '1';
    closeBtn.onmouseout = () => closeBtn.style.opacity = '0.9';
    closeBtn.onclick = () => {
        closeTempWebview();
        
        // Восстанавливаем последний активный сервис
        if (lastActiveBeforeTemp) {
            const lastWv = document.getElementById(lastActiveBeforeTemp);
            if (lastWv) {
                lastWv.classList.add('active');
            }
            const activeBtn = document.getElementById(`btn-${lastActiveBeforeTemp}`);
            if (activeBtn) {
                activeBtn.classList.add('active');
                const effectLayer = activeBtn.querySelector('.effect-layer');
                if (effectLayer) effectLayer.className = `effect-layer ${currentBtnEffect}`;
            }
            lastActiveBeforeTemp = null;
        } else if (activeServices[0]) {
            const btn = document.getElementById(`btn-${activeServices[0]}`);
            if (btn) sw(activeServices[0], btn);
        }
        
        showToast(_t('js.vozvrat_k_osnovnym_servisam'), 'info');
    };
    
    document.body.appendChild(closeBtn);
}


function updateUrlBarForTempWebview(url) {
    const urlText = document.getElementById('urlText');
    const urlFavicon = document.getElementById('urlFavicon');
    
    if (urlText) {
        try {
            const urlObj = new URL(url);
            const domain = urlObj.hostname;
            const path = urlObj.pathname + urlObj.search + urlObj.hash;
            urlText.innerHTML = `<span class="url-domain"><i class="ic ic-globe"></i>${domain}</span><span class="url-path">${path}</span>`;
        } catch(e) {
            urlText.innerHTML = `<span class="url-domain"><i class="ic ic-globe"></i>${url}</span><span class="url-path"></span>`;
        }
    }
    if (urlFavicon) {
        urlFavicon.style.display = 'none';
    }
    
    window.currentUrl = url;
}




