// ============================================================
// renderer/06-services-webview.js — Сервисы, webview и навигация
// Часть бывшего renderer.js (строки 2624–2995 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СЕРВИСЫ, WEBVIEW И НАВИГАЦИЯ
// ============================================================
// ============================================================
// СЕРВИСЫ, WEBVIEW И НАВИГАЦИЯ
// ============================================================

function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;
    container.innerHTML = '';
    
    activeServices.forEach(serviceId => {
        if (serviceId.startsWith('custom_')) {
            const customIndex = parseInt(serviceId.split('_')[1]);
            const site = customSites[customIndex];
            if (site && site.name) {
                addServiceButton(serviceId, '<i class="ic ic-globe"></i>', site.name);
            }
        } else {
            const service = services.find(s => s.id === serviceId);
            if (service) {
                addServiceButton(serviceId, service.icon, service.name);
            }
        }
    });
    
    createWebviews();
}

// MH_RAM_PATCH_V1
const mhSavedPages = new Map();
let mhEco = localStorage.getItem('mhRamSaver') === 'true';

function mhSite(id) {
    if (typeof id !== 'string') return null;
    return id.startsWith('custom_')
        ? customSites[Number(id.slice(7))]
        : services.find(s => s.id === id);
}

function mhOwnedViews() {
    // Только обычные сервисы. Не трогаем bgWebview, tempWebview и плагины.
    return [...document.querySelectorAll('#content > webview')].filter(w =>
        services.some(s => s.id === w.id) || /^custom_\d+$/.test(w.id));
}

function mhDrop(w, remember) {
    if (remember && !w.id.startsWith('custom_')) {
        try {
            const u = new URL(w.getURL());
            if (u.origin === new URL(mhSite(w.id).url).origin &&
                !u.username && !u.password) {
                mhSavedPages.set(w.id, u.href);
            } else {
                mhSavedPages.delete(w.id);
            }
        } catch { mhSavedPages.delete(w.id); }
    } else {
        mhSavedPages.delete(w.id);
    }
    w.remove();
}

function mhEnsure(id) {
    const site = mhSite(id);
    const host = document.getElementById('content');
    if (!host || !site?.url || !activeServices.includes(id)) return null;

    let w = document.getElementById(id);
    if (w && w.tagName !== 'WEBVIEW') return null;
    if (w && w.dataset.mhHome && w.dataset.mhHome !== site.url) {
        mhDrop(w, false);  // изменился адрес пользовательского сайта
        w = null;
    }
    if (w) return w;

    w = document.createElement('webview');
    w.id = id;
    w.dataset.mhHome = site.url;
    w.partition = id.startsWith('custom_') ? 'persist:custom' : 'persist:music';
    w.addEventListener('dom-ready', () => {
        if (!w.isConnected) return;
        const zoom = Number(document.getElementById('zoom-select')?.value);
        if (zoom > 0) w.setZoomFactor(zoom);
        if (!w.classList.contains('active')) freezeWebview(w);
    });
    w.src = mhSavedPages.get(id) || site.url;
    host.appendChild(w);
    return w;
}

function createWebviews() {
    const old = mhOwnedViews();
    const current = old.find(w => w.classList.contains('active'))?.id;
    const saved = localStorage.getItem('lastActiveService');
    const chosen = [current, saved, ...activeServices].find(id =>
        activeServices.includes(id) && mhSite(id)?.url);

    for (const w of old) {
        if (!activeServices.includes(w.id)) mhDrop(w, false);
        else if (mhEco && w.id !== chosen) mhDrop(w, true);
    }
    for (const id of activeServices) {
        if (mhEco && id !== chosen) continue;
        const w = mhEnsure(id);
        if (w) w.classList.toggle('active', id === chosen);
        const b = document.getElementById('btn-' + id);
        if (b) b.classList.toggle('active', id === chosen);
    }
    // Кнопки есть даже у выгруженных вкладок.
    for (const id of activeServices) {
        const b = document.getElementById('btn-' + id);
        b?.classList.toggle('active', id === chosen);
        const layer = b?.querySelector('.effect-layer');
        if (layer) layer.className = 'effect-layer ' +
            (id === chosen ? currentBtnEffect : 'none');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const tab = document.querySelector('.settings-tab[data-tab="startup"]');
    if (!tab) return;
    const card = document.createElement('div');
    card.className = 'settings-card';
    card.innerHTML = `
      <div class="card-title">${_t('js.pamyat')}</div>
      <label class="checkbox-label">
        <input type="checkbox"> ${_t('js.ekonomit_pamyat_vkladok_eksperimenta')}
      </label>
      <div class="setting-hint">
        ${_t('js.pri_pereklyuchenii_predyduschiy_serv')}
      </div>`;
    const box = card.querySelector('input');
    box.checked = mhEco;
    box.addEventListener('change', () => {
        mhEco = box.checked;
        localStorage.setItem('mhRamSaver', String(mhEco));
        createWebviews();
    });
    tab.appendChild(card);
});

async function forceSetVolume(volume) {
    const clampedVolume = Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, volume));
    const webviews = document.querySelectorAll('webview');
    
    console.log(`🔊 Устанавливаю громкость ${Math.round(clampedVolume * 100)}% на ${webviews.length} webview`);
    
    for (const webview of webviews) {
        try {
            // Проверяем, активен ли webview (не скрыт)
            const isVisible = webview.classList.contains('active') || 
                             window.getComputedStyle(webview).display !== 'none';
            
            // Применяем ко всем, но лог только для активных
            await webview.executeJavaScript(`
                (function() {
                    let changed = 0;
                    document.querySelectorAll('audio, video').forEach(media => {
                        if (Math.abs(media.volume - ${clampedVolume}) > 0.01) {
                            media.volume = ${clampedVolume};
                            changed++;
                        }
                    });
                    return changed;
                })();
            `).catch(e => console.log('JS error:', e));
            
            try { webview.setAudioVolume(clampedVolume); } catch(e) {}
            
        } catch(e) {
            console.log('Webview error:', e);
        }
    }
    
    currentVolume = clampedVolume;
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(clampedVolume * 100);
}

// Функция изменения громкости во всех webview (РАБОЧАЯ)
function setAllWebviewVolume(volume) {
    forceSetVolume(volume);
    currentVolume = volume;
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(volume * 100);
}

// Обновляем applyVolumeToAllMedia
function applyVolumeToAllMedia(volume) {
    const clampedVolume = Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, volume));
    currentVolume = clampedVolume;
    setAllWebviewVolume(clampedVolume);
    
    const volDisplay = document.getElementById('currentVolumeDisplay');
    if (volDisplay) volDisplay.textContent = Math.round(clampedVolume * 100);
}


function sw(id, btn) {
    if (globalIsOnHomePage && typeof hideHomePage === 'function') hideHomePage();
    if (tempWebviewOpened) closeTempWebview();
    if (globalHideHomePage) globalHideHomePage();
    
    if (!mhEnsure(id)) return;
    lastActiveWebview = id; 
    
    // Закрываем временный webview если открыт
    if (tempWebviewOpened) {
        closeTempWebview();
    }

    localStorage.setItem('lastActiveService', id);
     
    if (id.startsWith('custom_')) {
        const customIndex = parseInt(id.split('_')[1]);
        const site = customSites[customIndex];
        if (site && !document.getElementById(id)) {
            createCustomWebview(id, site.url);
        }
    }
        if (globalHideHomePage) globalHideHomePage();
    


    
    mhOwnedViews().forEach(v => {
        if (v.classList.contains('active') && v.id !== id) {
            v.classList.add('exiting-left');
            setTimeout(() => v.classList.remove('exiting-left'), 400);
        }
    });
    mhOwnedViews().forEach(v => {
        if (v.id !== id) {
            if (mhEco && mhOwnedViews().includes(v)) {
                mhDrop(v, true);
            } else {
                freezeWebview(v);
                v.classList.remove('active');
            }
        } else {
            unfreezeWebview(v);
            v.classList.add('active');
        }
    });
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active');
        const effectLayer = b.querySelector('.effect-layer');
        if (effectLayer) effectLayer.className = 'effect-layer none';
    });
    btn.classList.add('active');
    const activeEffectLayer = btn.querySelector('.effect-layer');
    if (activeEffectLayer) activeEffectLayer.className = `effect-layer ${currentBtnEffect}`;
    if (soundEnabled) setTimeout(() => playSwitchSound(), 50);
    createRipple(btn);
    showToast(`🎵 ${services.find(s => s.id === id)?.name || btn.title || _t('js.kastomnyy_sayt')}`, 'success');
   
   
    setTimeout(() => {
        updateUrlBar();
    }, 500);
}

        function rs(id) {
    const wv = document.getElementById(id);
    if (wv) {
        wv.reload();
        showToast(_t('js.servis_obnovlen'), 'success');
    }
}

function goBack() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }
    
    if (activeWv.canGoBack()) {
        activeWv.goBack();
    } else {
        showToast(_t('js.nazad_nekuda'), 'info');
    }
}

function goForward() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }
    
    if (activeWv.canGoForward()) {
        activeWv.goForward();
    } else {
        showToast(_t('js.vpered_nekuda'), 'info');
    }
}

async function reloadPage() {
    const activeWv = document.querySelector('webview.active');
    if (!activeWv) {
        console.warn('Нет активного webview');
        return;
    }

    // При играющей музыке ставить воспроизведение на паузу нельзя: пользователь
    // нажал «обновить» явно, поэтому обновляем страницу и продолжаем звук,
    // как только сервис снова начнёт играть. Пауза нужна лишь чтобы вебвью
    // не заблокировал перезагрузку из-за активного медиа-сеанса.
    const wasPlaying = (typeof isMediaPlaying !== 'undefined') && isMediaPlaying;
    try {
        if (wasPlaying) {
            try { await activeWv.executeJavaScript('document.querySelectorAll("video,audio").forEach(m=>{try{m.pause()}catch(e){}});'); } catch (e) {}
        }
        await activeWv.executeJavaScript(`
            window.onbeforeunload = null;
            window.addEventListener('beforeunload', (e) => {
                delete e.returnValue;
            });
        `);
        try { activeWv.reloadIgnoringCache(); } catch (e) { activeWv.reload(); }
        showToast(_t('js.stranica_obnovlena'), 'success');
        if (wasPlaying) {
            setTimeout(() => {
                try { activeWv.executeJavaScript('document.querySelectorAll("video,audio").forEach(m=>{ if(m.paused){ const p=m.play(); if(p&&p.catch)p.catch(()=>{}); } });'); } catch (e) {}
            }, 2500);
        }
    } catch (err) {
        console.error('Reload error:', err);
        try {
            const url = activeWv.getURL();
            if (url) {
                safeLoadURL(activeWv, url);
                showToast(_t('js.stranica_obnovlena'), 'success');
            }
        } catch (e) {
            showToast(_t('js.oshibka_obnovleniya'), 'error');
        }
    }
}


        function createRipple(btn) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            btn.style.position = 'relative';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }

function freezeWebview(webview) {
    if (!webview) return;
    try {
        webview.setAudioMuted(true);
        webview.executeJavaScript(
            `document.querySelectorAll('audio, video').forEach(m => m.pause());`
        ).catch(() => {});
    } catch {}
}

function unfreezeWebview(webview) {
    if (!webview) return;
    try { webview.setAudioMuted(false); } catch {}
}

         
