// ============================================================
// renderer/15-webview-loading.js — Загрузка webview (loadURL, индикатор, диалог), пользовательские сайты: кнопки
// Часть бывшего renderer.js (строки 6257–6730 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЗАГРУЗКА WEBVIEW: БЕЗОПАСНЫЙ loadURL, ИНДИКАТОР ЗАГРУЗКИ, ДИАЛОГ «ПРОДОЛЖИТЬ»
//   • ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: КНОПКИ СЕРВИСОВ И WEBVIEW
// ============================================================
// ============================================================
// ЗАГРУЗКА WEBVIEW: БЕЗОПАСНЫЙ loadURL, ИНДИКАТОР ЗАГРУЗКИ, ДИАЛОГ «ПРОДОЛЖИТЬ»
// ============================================================

// loadURL() возвращает Promise. Если во время загрузки начать новую навигацию
// (например, двойной клик по сервису), старая отменяется с ERR_ABORTED (-3) —
// это нормальная ситуация, поэтому такую ошибку просто гасим.
function safeLoadURL(wv, url) {
    try {
        const p = wv.loadURL(url);
        if (p && typeof p.catch === 'function') {
            return p.catch(err => {
                const msg = String((err && err.message) || err);
                if (msg.includes('ERR_ABORTED') || msg.includes('(-3)')) return;
                console.warn('[loadURL]', url, msg);
            });
        }
        return Promise.resolve();
    } catch (e) {
        console.warn('[loadURL] ошибка:', url, e && e.message ? e.message : e);
        return Promise.resolve();
    }
}

// Общие стили для индикатора загрузки и диалога (добавляются из JS, style.css не трогаем)
function ensureMhStyles() {
    if (document.getElementById('mhInjectedStyles')) return;
    const st = document.createElement('style');
    st.id = 'mhInjectedStyles';
    st.textContent = `
        #mhLoadingOverlay {
            position: fixed; z-index: 20; display: none;
            align-items: center; justify-content: center; flex-direction: column; gap: 14px;
            background: rgba(15, 15, 18, 0.96); color: #fff; pointer-events: none;
            font-size: 15px; letter-spacing: .2px;
        }
        #mhLoadingOverlay .mh-spinner {
            width: 38px; height: 38px; border-radius: 50%;
            border: 3px solid rgba(255,255,255,0.15);
            border-top-color: var(--accent-color, #1DB954);
            animation: mhSpin .8s linear infinite;
        }
        @keyframes mhSpin { to { transform: rotate(360deg); } }
        #mhLoadingOverlay .mh-icon-slot { display: none; width: 130px; height: 130px; }
        #mhLoadingOverlay .mh-icon-slot svg { width: 100%; height: 100%; }
        #mhLoadingOverlay.mh-long .mh-spinner { display: none; }
        #mhLoadingOverlay.mh-long .mh-icon-slot { display: block; }
        #mhContinueDialog {
            position: fixed; inset: 0; z-index: 100000; display: flex;
            align-items: center; justify-content: center; background: rgba(0,0,0,0.55);
        }
        #mhContinueDialog .mh-box {
            width: min(420px, 90vw); padding: 22px 24px; border-radius: 14px;
            background: #1b1b21; color: #fff; box-shadow: 0 12px 40px rgba(0,0,0,.5);
            border: 1px solid rgba(255,255,255,0.08);
        }
        #mhContinueDialog h3 { margin: 0 0 10px; font-size: 17px; }
        #mhContinueDialog p { margin: 0 0 18px; font-size: 14px; line-height: 1.45; opacity: .85; }
        #mhContinueDialog .mh-actions { display: flex; gap: 10px; justify-content: flex-end; }
        #mhContinueDialog button {
            padding: 8px 18px; border-radius: 8px; border: none; cursor: pointer;
            font-size: 14px; color: #fff; background: rgba(255,255,255,0.12);
        }
        #mhContinueDialog button.mh-primary { background: var(--accent-color, #1DB954); color: #000; font-weight: 600; }
        #mhContinueDialog button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    `;
    document.head.appendChild(st);
}

// ---------- Индикатор «идёт загрузка» поверх активного webview ----------
// Плашка НЕ должна мигать на каждую мелкую загрузку: показываем её только
// если сайт грузится дольше MH_LOAD_SHOW_DELAY_MS, и прячем на dom-ready
// (страница фактически готова ~на 80%, остальное догружается в фоне).
const MH_LOAD_TIMEOUT_MS = 20000;       // страховка: если событие окончания не пришло
const MH_LOAD_SHOW_DELAY_MS = 900;      // плашку показываем только после этой задержки
const MH_LOAD_LONG_MS = 3000;           // дольше этого показываем анимированную иконку вместо спиннера
const MH_LOAD_HIDE_EARLY_MS = 1200;     // после dom-ready ещё подержим максимум столько
let mhLoadingTicker = null;

function ensureLoadingOverlay() {
    let ov = document.getElementById('mhLoadingOverlay');
    if (ov) return ov;
    ensureMhStyles();
    ov = document.createElement('div');
    ov.id = 'mhLoadingOverlay';
    ov.innerHTML = `<div class="mh-spinner"></div><div class="mh-icon-slot"></div><div class="mh-load-text">${_t('js.zagruzka')}</div>`;
    document.body.appendChild(ov);
    return ov;
}

function mhServiceName(id) {
    const b = document.getElementById('btn-' + id);
    return (b && b.title) ? b.title : _t('js.servisa');
}

function updateLoadingOverlay() {
    const ov = ensureLoadingOverlay();
    const content = document.getElementById('content');
    const active = document.querySelector('#content webview.active');
    let show = false;

    if (active && active._mhLoading) {
        const elapsed = Date.now() - (active._mhLoadStart || 0);
        if (elapsed > MH_LOAD_TIMEOUT_MS) active._mhLoading = false;
        else if (elapsed >= MH_LOAD_SHOW_DELAY_MS) show = true; // раньше порога плашку не показываем
    }
    // Музыка уже играет — значит, сервис загружен: плашку убираем и больше не показываем
    if (show && typeof isMediaPlaying !== 'undefined' && isMediaPlaying) { active._mhLoading = false; show = false; }
    if (show && typeof globalIsOnHomePage !== 'undefined' && globalIsOnHomePage) show = false;
    if (show && typeof tempWebviewOpened !== 'undefined' && tempWebviewOpened) show = false;

    if (!show || !content) { ov.style.display = 'none'; return; }

    const r = content.getBoundingClientRect();
    ov.style.left = r.left + 'px';
    ov.style.top = r.top + 'px';
    ov.style.width = r.width + 'px';
    ov.style.height = r.height + 'px';
    // Долгая загрузка: вместо спиннера — иконка MusicHub в состоянии loading
    const long = !!active && (Date.now() - (active._mhLoadStart || 0)) > MH_LOAD_LONG_MS;
    ov.classList.toggle('mh-long', long);
    const slot = ov.querySelector('.mh-icon-slot');
    if (long && slot && !slot.firstChild && typeof MHIcon !== 'undefined') MHIcon.mount(slot, 'loading');
    const txt = ov.querySelector('.mh-load-text');
    if (txt) txt.textContent = _t('js.zagruzka_2') + mhServiceName(active.id) + '…';
    ov.style.display = 'flex';
}

function mhAnyWebviewLoading() {
    return Array.from(document.querySelectorAll('#content webview')).some(w =>
        w._mhLoading && (Date.now() - (w._mhLoadStart || 0) <= MH_LOAD_TIMEOUT_MS));
}

function mhEnsureTicker() {
    if (mhLoadingTicker) return;
    mhLoadingTicker = setInterval(() => {
        updateLoadingOverlay();
        if (!mhAnyWebviewLoading()) {
            clearInterval(mhLoadingTicker);
            mhLoadingTicker = null;
            updateLoadingOverlay();
        }
    }, 250);
}

function attachWebviewLoadingTracking(wv) {
    if (!wv || wv._mhTracked) return;
    wv._mhTracked = true;
    const start = () => {
        // YouTube Music и другие SPA постоянно подгружают данные и шлют did-start-loading снова и снова.
        // Отсчёт начинаем только с первой загрузки, иначе страховочный таймаут никогда не сработает.
        if (!wv._mhLoading) wv._mhLoadStart = Date.now();
        wv._mhLoading = true;
        updateLoadingOverlay();
        mhEnsureTicker();
    };
    const stop = () => {
        wv._mhLoading = false;
        updateLoadingOverlay();
    };
    // dom-ready ≈ страница готова (~80%): остаток догружается в фоне,
    // плашку больше не держим. Оганичение — только если она уже видна дольше порога.
    const earlyStop = () => {
        if (!wv._mhLoading) return;
        const elapsed = Date.now() - (wv._mhLoadStart || 0);
        if (elapsed >= MH_LOAD_HIDE_EARLY_MS) stop();
        // иначе обычная загрузка всё ещё в рамках did-stop-loading
    };
    wv.addEventListener('did-start-loading', start);
    wv.addEventListener('dom-ready', earlyStop);
    wv.addEventListener('media-started-playing', stop);   // музыка заиграла — страница точно готова
    wv.addEventListener('did-stop-loading', stop);
    wv.addEventListener('did-fail-load', (e) => {
        if (e && e.errorCode === -3) return;          // ERR_ABORTED: сразу идёт новая загрузка
        if (e && e.isMainFrame === false) return;     // сбой подресурса — не повод скрывать
        stop();
    });
    wv.addEventListener('crashed', stop);
    // Только что добавленный webview с адресом начинает загружаться сразу
    if (wv.getAttribute('src')) start();
}

function initWebviewLoadingTracking() {
    const content = document.getElementById('content');
    if (!content) return;
    ensureLoadingOverlay();
    content.querySelectorAll('webview').forEach(attachWebviewLoadingTracking);

    // Новые webview (сервисы, кастомные сайты) подхватываем автоматически
    new MutationObserver((muts) => {
        for (const m of muts) {
            m.addedNodes.forEach(n => {
                if (n.nodeType !== 1) return;
                if (n.tagName === 'WEBVIEW') attachWebviewLoadingTracking(n);
                else if (n.querySelectorAll) n.querySelectorAll('webview').forEach(attachWebviewLoadingTracking);
            });
        }
        updateLoadingOverlay();
    }).observe(content, { childList: true, subtree: true });

    // Смена активного webview (класс .active) — переключаем индикатор
    new MutationObserver(() => updateLoadingOverlay())
        .observe(content, { attributes: true, attributeFilter: ['class'], subtree: true });

    window.addEventListener('resize', updateLoadingOverlay);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWebviewLoadingTracking);
} else {
    initWebviewLoadingTracking();
}

// ---------- Диалог «Продолжить / Отмена» ----------
function showContinueDialog(opts) {
    const o = Object.assign({
        title: _t('js.prodolzhit'), text: '', confirmText: _t('js.prodolzhit_2'), cancelText: _t('js.otmena')
    }, opts || {});
    return new Promise((resolve) => {
        ensureMhStyles();
        const old = document.getElementById('mhContinueDialog');
        if (old) old.remove();

        const overlay = document.createElement('div');
        overlay.id = 'mhContinueDialog';
        const box = document.createElement('div');
        box.className = 'mh-box';
        const h = document.createElement('h3'); h.textContent = o.title;
        const p = document.createElement('p'); p.textContent = o.text;
        const actions = document.createElement('div'); actions.className = 'mh-actions';
        const cancel = document.createElement('button'); cancel.textContent = o.cancelText;
        const ok = document.createElement('button'); ok.textContent = o.confirmText; ok.className = 'mh-primary';
        actions.appendChild(cancel); actions.appendChild(ok);
        box.appendChild(h); box.appendChild(p); box.appendChild(actions);
        overlay.appendChild(box);

        const close = (value) => {
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
            resolve(value);
        };
        const onKey = (e) => {
            if (e.key === 'Escape') { e.preventDefault(); close(false); }
            else if (e.key === 'Enter') { e.preventDefault(); close(true); }
        };
        cancel.addEventListener('click', () => close(false));
        ok.addEventListener('click', () => close(true));
        overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(false); });
        document.addEventListener('keydown', onKey, true);

        document.body.appendChild(overlay);
        ok.focus();
    });
}

// ---------- Двойной клик по сервису ----------
// mousedown приходит ДО click: запоминаем, играла ли музыка в этом сервисе
// до первого клика (первый клик уже переключает сервис и ставит остальные на паузу).
function captureServiceClickState(btn, id) {
    const now = Date.now();
    if (!btn._clickCapture || now - btn._clickCapture.t > 600) {
        const wv = document.getElementById(id);
        const playing = (typeof isMediaPlaying !== 'undefined') && isMediaPlaying;
        btn._clickCapture = { t: now, wasActivePlaying: !!(wv && wv.classList.contains('active') && playing) };
    } else {
        btn._clickCapture.t = now;
    }
}

async function handleServiceDoubleClick(id, name, btn) {
    const wv = document.getElementById(id);
    if (!wv) {
        showToast(_t('js.servis_0_ne_nayden', name), 'error');
        return;
    }

    // Переход на главную / перезагрузка прервёт текущее воспроизведение — спрашиваем
    if (btn && btn._clickCapture && btn._clickCapture.wasActivePlaying) {
        const ok = await showContinueDialog({
            title: _t('js.seychas_igraet_muzyka_0', name),
            text: _t('js.perehod_na_glavnuyu_stranicu_prervet'),
            confirmText: _t('js.prodolzhit_2'),
            cancelText: _t('js.otmena')
        });
        if (!ok) return;
    }

    const homeUrl = getServiceHomeUrl(id);
    if (homeUrl) {
        safeLoadURL(wv, homeUrl);
        showToast(_t('js.perehod_na_glavnuyu_0', name), 'info');
    } else {
        try { wv.reload(); } catch (e) { console.warn('[reload]', e && e.message ? e.message : e); }
        showToast(_t('js.0_perezagruzhen', name), 'info');
    }
}

// ---------- История треков: ссылка для Яндекс Музыки ----------
// У Яндекс Музыки нет надёжной прямой ссылки на трек, поэтому ведём на поиск:
// https://music.yandex.ru/search?text=автор+название
function buildYandexSearchUrl(artist, title) {
    const parts = [artist, title]
        .map(s => String(s || '').trim())
        .filter(s => s && !/^(неизвестен|unknown)$/i.test(s));
    if (!parts.length) return null;
    const q = encodeURIComponent(parts.join(' ')).replace(/%20/g, '+');
    return 'https://music.yandex.ru/search?text=' + q;
}

// ---------- Исключения: названия, которые не считаются треком ----------
// Яндекс Музыка при открытии отдаёт системе заголовок страницы как «трек».
const IGNORED_MEDIA_TITLES = [
    _t('js.poisk_muzyki_podkastov_i_audioknig')
];
function isIgnoredMediaTitle(title) {
    const t = String(title || '').toLowerCase();
    return IGNORED_MEDIA_TITLES.some(x => t.includes(x.toLowerCase()));
}


// ============================================================
// ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: КНОПКИ СЕРВИСОВ И WEBVIEW
// ============================================================

function addServiceButton(id, icon, name, url) {
    const container = document.getElementById('services-container');
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (id === activeServices[0] ? ' active' : '');
    btn.id = `btn-${id}`;
    btn.innerHTML = `<span>${icon}</span><div class="effect-layer ${id === activeServices[0] ? currentBtnEffect : 'none'}"></div>`;
    btn.title = name;
    
    btn.onclick = () => {
        if (typeof hideHomePage === 'function') hideHomePage();
        if (id.startsWith('custom_')) {
            const customSite = customSites[parseInt(id.split('_')[1])];
            if (customSite) {
                let wv = document.getElementById(id);
                if (!wv) {
                    wv = document.createElement('webview');
                    wv.id = id;
                    wv.src = customSite.url;
                    wv.partition = 'persist:custom';
                    document.getElementById('content').appendChild(wv);
                }
                sw(id, btn);
            }
        } else {
            sw(id, btn);
        }
    };
    
    // Запоминаем состояние до первого клика (нужно для диалога «Продолжить»)
    btn.addEventListener('mousedown', () => captureServiceClickState(btn, id));

    // Двойной клик — на домашнюю страницу сервиса (если играет музыка — спрашиваем)
    btn.ondblclick = () => handleServiceDoubleClick(id, name, btn);
    
    container.appendChild(btn);
}

function createCustomWebview(siteId, url) {
    const existingWv = document.getElementById(siteId);
    if (existingWv) return existingWv;
    
    const wv = document.createElement('webview');
    wv.id = siteId;
    wv.src = url;
    wv.partition = 'persist:custom';
    wv.className = '';
    wv.addEventListener('dom-ready', () => {
        wv.setZoomFactor(parseFloat(document.getElementById('zoom-select').value));
        console.log(`✅ Загружен кастомный сайт: ${siteId}`);
    });
    wv.addEventListener('did-fail-load', (e) => {
        console.error(`❌ Ошибка загрузки ${siteId}:`, e);
        addChatMessage(_t('js.ne_udalos_zagruzit_sayt_0', url), false, 'system');
    });
    document.getElementById('content').appendChild(wv);
    return wv;
}

document.getElementById('addCustomSiteBtn')?.addEventListener('click', () => {
    const nameInput = document.getElementById('newSiteName');
    const urlInput = document.getElementById('newSiteUrl');
    const name = nameInput.value.trim();
    let url = urlInput.value.trim();
    
    if (!name || !url) {
        alert(_t('js.vvedite_nazvanie_i_url_sayta'));
        return;
    }
    
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    
        if (!hasFeature('custom_sites')) {
        showToast(_t('js.kastomnye_sayty_dostupny_v_premium_v'), 'info');
        return;
    }

    if (customSites.length >= 5) {
        alert(_t('js.maksimum_5_kastomnyh_saytov'));
        return;
    }
    
    customSites.push({ name: name, url: url });
    localStorage.setItem('customSites', JSON.stringify(customSites));
    
     
    nameInput.value = '';
    urlInput.value = '';
    
     
    renderCustomSites();
    renderServicesList();
    renderServices();
    showToast(_t('js.dobavlen_sayt_0', name), 'success');
});

function loadCustomSiteWebview(customId, url) {
    let wv = document.getElementById(customId);
    if (wv) return wv;
    
    wv = document.createElement('webview');
    wv.id = customId;
    wv.src = url;
    wv.partition = 'persist:custom';
    wv.style.width = '100%';
    wv.style.height = '100%';
    wv.style.position = 'absolute';
    
    wv.addEventListener('dom-ready', () => {
        wv.setZoomFactor(parseFloat(document.getElementById('zoom-select').value));
        console.log(`✅ Загружен: ${customId}`);
    });
    
    wv.addEventListener('did-fail-load', (e) => {
        console.error(`❌ Ошибка ${customId}:`, e);
        addChatMessage(_t('js.ne_udalos_zagruzit_sayt_0', url), false, 'system');
    });
    
    document.getElementById('content').appendChild(wv);
    return wv;
}

function addServiceButton(id, icon, name) {
    const container = document.getElementById('services-container');
    if (!container) return;
    
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (id === activeServices[0] ? ' active' : '');
    btn.id = `btn-${id}`;
    btn.innerHTML = `<span>${icon}</span><div class="effect-layer ${id === activeServices[0] ? currentBtnEffect : 'none'}"></div>`;
    btn.title = name;
    
    btn.onclick = () => sw(id, btn);

    // Запоминаем состояние до первого клика (нужно для диалога «Продолжить»)
    btn.addEventListener('mousedown', () => captureServiceClickState(btn, id));

    // Двойной клик — на домашнюю страницу сервиса (если играет музыка — спрашиваем)
    btn.ondblclick = () => handleServiceDoubleClick(id, name, btn);
    
    container.appendChild(btn);
}

function getServiceHomeUrl(serviceId) {
    const homeUrls = {
        'yandex': 'https://music.yandex.ru/home',
        'youtube': 'https://music.youtube.com',
        'soundcloud': 'https://soundcloud.com/stream',
        'Apple Music': 'https://music.apple.com',
        'vk': 'https://vk.com/audio'
    };
    
    // Если кастомный сайт - возвращаем его URL
    if (serviceId.startsWith('custom_')) {
        const customIndex = parseInt(serviceId.split('_')[1]);
        const site = customSites[customIndex];
        if (site && site.url) {
            return site.url;
        }
    }
    
    return homeUrls[serviceId] || null;
}

