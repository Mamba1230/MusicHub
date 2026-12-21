// ============================================================
// renderer/26-updates.js — Проверка обновлений
// Часть бывшего renderer.js (строки 11764–12063 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПРОВЕРКА ОБНОВЛЕНИЙ (С УМНЫМ ИГНОРИРОВАНИЕМ)
//   • МОДАЛЬНОЕ ОКНО (ИСПРАВЛЕННОЕ)
//   • ЗАПУСК ПРОВЕРКИ
// ============================================================
// ============================================================
// ПРОВЕРКА ОБНОВЛЕНИЙ (С УМНЫМ ИГНОРИРОВАНИЕМ)
// ============================================================

const WORKER_URL_1 = 'https://tips-proxy.170610maksim.workers.dev';

// Функция получения игнорируемой версии
function getIgnoredUpdateVersion() {
    return localStorage.getItem('ignoredUpdateVersion') || null;
}

// Функция сохранения игнорируемой версии
function setIgnoredUpdateVersion(version) {
    if (version) {
        localStorage.setItem('ignoredUpdateVersion', version);
    } else {
        localStorage.removeItem('ignoredUpdateVersion');
    }
}

// Функция проверки, нужно ли игнорировать это обновление
function shouldIgnoreUpdate(latestVersion) {
    const ignoredVersion = getIgnoredUpdateVersion();
    if (!ignoredVersion) return false;
    
    // Игнорируем ТОЛЬКО если версия совпадает с той, которую пользователь проигнорировал
    return ignoredVersion === latestVersion;
}

async function checkForUpdates(manual = false) {
    const ignoredVersion = getIgnoredUpdateVersion();
    
    try {
        const response = await fetch(`${WORKER_URL_1}/check-update?version=${APP_VERSION}&lang=${encodeURIComponent(I18N.tag)}`);
        const data = await response.json();
        
        if (data.updateAvailable) {
            const latestVersion = data.latestVersion;
            
            // Если версия проигнорирована — не показываем модалку при АВТО-проверке
            if (shouldIgnoreUpdate(latestVersion) && !manual) {
                console.log(`🔇 Версия ${latestVersion} проигнорирована пользователем`);
                return;
            }
            
            console.log(`🆕 Доступна новая версия: ${latestVersion} (текущая: ${APP_VERSION})`);
            showUpdateModal(data);
        } else {
            console.log(`✅ У вас актуальная версия (${APP_VERSION})`);
            
            // Показываем тост только при ручной проверке (не при автопроверке при старте)
            if (manual) {
                showToast(_t('js.u_vas_poslednyaya_versiya_v_0', APP_VERSION), 'success');
            }
        }
    } catch (err) {
        console.log('⚠️ Ошибка проверки обновлений:', err);
        
        if (manual) {
            showToast(_t('js.ne_udalos_proverit_obnovleniya_prove'), 'error');
        }
    }
}

// === МОДАЛЬНОЕ ОКНО (ИСПРАВЛЕННОЕ) ===
function showUpdateModal(data) {
    if (document.getElementById('updateModal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'updateModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 20px;
            padding: 30px;
            max-width: 420px;
            width: 90%;
            position: relative;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
        ">
            <button id="updateModalClose" style="
                position: absolute;
                top: 12px;
                right: 16px;
                background: none;
                border: none;
                color: #666;
                font-size: 24px;
                cursor: pointer;
                transition: color 0.2s;
                padding: 4px 8px;
                border-radius: 8px;
            " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 48px; margin-bottom: 8px;"><i class="ic ic-sparkles"></i></div>
                <h2 style="font-size: 24px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${_t('js.dostupno_obnovlenie')}
                </h2>
                <p style="color: var(--text-secondary, #999); font-size: 14px; margin-top: 4px;">
                    MusicHub v${data.latestVersion}
                </p>
                <p style="color: #666; font-size: 12px; margin-top: 2px;">
                    ${_t('js.vypuscheno')} ${data.releaseDate}
                </p>
            </div>
            
            <div style="
                background: rgba(255,255,255,0.03);
                border-radius: 12px;
                padding: 16px;
                margin-bottom: 20px;
                max-height: 200px;
                overflow-y: auto;
            ">
                <p style="font-size: 13px; font-weight: 600; color: var(--text-secondary, #999); margin-bottom: 8px;">
                    ${_t('js.chto_novogo')}
                </p>
                ${data.releaseNotes.map(note => `
                    <div style="
                        display: flex;
                        align-items: flex-start;
                        gap: 8px;
                        padding: 4px 0;
                        font-size: 13px;
                        color: var(--text-primary, #fff);
                    ">
                        <span style="color: var(--accent-color, #1DB954);">•</span>
                        <span>${note}</span>
                    </div>
                `).join('')}
            </div>
            
            <div id="updateProgressWrap" style="display:none; margin-bottom:16px;">
                <div id="updateProgressLabel" style="font-size:13px; color:var(--text-secondary,#999); margin-bottom:8px; text-align:center;"></div>
                <div style="height:8px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden;">
                    <div id="updateProgressBar" style="height:100%; width:0%; background:var(--accent-color,#1DB954); border-radius:99px; transition:width .2s ease;"></div>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px;">
                <button id="updateDownloadBtn" style="
                    display: block;
                    width: 100%;
                    text-align: center;
                    background: var(--accent-color, #1DB954);
                    color: #000;
                    padding: 14px;
                    border-radius: 12px;
                    border: none;
                    font-weight: 600;
                    font-size: 16px;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                " onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                    ${_t('js.skachat_obnovlenie')}
                </button>
                
                <button id="updateDontShowBtn" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 13px;
                    cursor: pointer;
                    padding: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#999'" onmouseout="this.style.color='#666'">
                    ${_t('js.ne_napominat_ob_etoy_versii')}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Обработчики
    document.getElementById('updateModalClose').addEventListener('click', () => {
        if (modal._downloading) return;
        modal.remove();
    });
    
    document.getElementById('updateDownloadBtn').addEventListener('click', async () => {
        const btn = document.getElementById('updateDownloadBtn');
        const wrap = document.getElementById('updateProgressWrap');
        const bar = document.getElementById('updateProgressBar');
        const label = document.getElementById('updateProgressLabel');
        const api = window.electronAPI;
        if (!api || !api.downloadAndInstallUpdate) {
            // Старый preload без IPC: прежнее поведение
            if (api && api.openExternal) api.openExternal(data.downloadUrl);
            else window.open(data.downloadUrl, '_blank');
            modal.remove();
            return;
        }
        modal._downloading = true;
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.style.pointerEvents = 'none';
        if (wrap) wrap.style.display = 'block';
        if (label) label.textContent = _t('js.zagruzka_obnovleniya');
        const fmtMB = (b) => (b / 1048576).toFixed(1);
        let offProgress = null;
        if (typeof api.onUpdateProgress === 'function') {
            api.onUpdateProgress((p) => {
                if (!p) return;
                if (p.type === 'downloading') {
                    if (bar) bar.style.width = (p.percent || 0) + '%';
                    if (label) label.textContent = p.total > 0
                        ? _t('js.obnovlenie_zagruzheno', fmtMB(p.received || 0), fmtMB(p.total))
                        : _t('js.zagruzka_obnovleniya') + ' ' + fmtMB(p.received || 0) + ' MB';
                } else if (p.type === 'installing') {
                    if (bar) bar.style.width = '100%';
                    if (label) label.textContent = _t('js.ustanovka_obnovleniya');
                }
            });
        }
        try {
            const res = await api.downloadAndInstallUpdate(data.downloadUrl, data.latestVersion);
            if (res && res.success) {
                if (label) label.textContent = _t('js.obnovlenie_gotovo_ustanovka');
                if (bar) bar.style.width = '100%';
                // main запустил установщик и сам закроет приложение
                return;
            }
            if (res && res.fallbackOpened) {
                showToast(_t('js.ne_udalos_obnovlenie'), 'info');
                modal.remove();
                return;
            }
            throw new Error((res && res.error) || 'update-failed');
        } catch (e) {
            console.warn('[UPDATE] auto-update failed, fallback to browser:', e);
            modal._downloading = false;
            if (wrap) wrap.style.display = 'none';
            btn.disabled = false;
            btn.style.opacity = '';
            btn.style.pointerEvents = '';
            if (api.openExternal) api.openExternal(data.downloadUrl);
            else window.open(data.downloadUrl, '_blank');
            modal.remove();
        }
    });
    
    // === ИСПРАВЛЕННАЯ КНОПКА "НЕ НАПОМИНАТЬ" ===
    document.getElementById('updateDontShowBtn').addEventListener('click', () => {
        // Сохраняем КОНКРЕТНУЮ версию, которую пользователь проигнорировал
        setIgnoredUpdateVersion(data.latestVersion);
        modal.remove();
        showToast(_t('js.uvedomleniya_o_versii_0_otklyucheny', data.latestVersion), 'info');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// === ЗАПУСК ПРОВЕРКИ ===
setTimeout(() => {
    checkForUpdates();
}, 3000);

// Для консоли
window.checkForUpdates = checkForUpdates;

console.log(`🔄 MusicHub v${APP_VERSION}`);
console.log('📱 Для проверки обновлений: checkForUpdates()');



// Принудительная проверка (сбрасываем игнор, если пользователь хочет проверить вручную)
window.forceCheckUpdates = function() {
    setIgnoredUpdateVersion(null);  // сбрасываем "не напоминать"
    checkForUpdates(true);           // true = ручная проверка (тосты включены)
};










