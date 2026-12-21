// ============================================================
// renderer/13-plugin-store.js — Магазин плагинов: кастомные магазины, загрузка, установка, статус для плагинов
// Часть бывшего renderer.js (строки 5228–6027 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • МАГАЗИН ПЛАГИНОВ (RENDERER) — ИСПРАВЛЕННАЯ ВЕРСИЯ
//   • КАСТОМНЫЕ МАГАЗИНЫ
//   • ЗАГРУЗКА ПЛАГИНОВ ИЗ ВСЕХ МАГАЗИНОВ
//   • ОСНОВНЫЕ ФУНКЦИИ МАГАЗИНА
//   • ЗАГРУЗКА СПИСКА УСТАНОВЛЕННЫХ ПЛАГИНОВ
//   • ОТКРЫТИЕ МАГАЗИНА ПЛАГИНОВ
//   • ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ
//   • ИНИЦИАЛИЗАЦИЯ
//   • ЗАПУСК ОТПРАВКИ СТАТУСА
//   • ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ
// ============================================================
// ============================================================
// МАГАЗИН ПЛАГИНОВ (RENDERER) — ИСПРАВЛЕННАЯ ВЕРСИЯ
// ============================================================

let pluginsList = [];
let pluginStoreModal = null;
let pluginStoreData = null;

// ============================================================
// КАСТОМНЫЕ МАГАЗИНЫ
// ============================================================

const DEFAULT_PLUGIN_STORE = 'https://raw.githubusercontent.com/Mamba1230/musichub-plugins/refs/heads/main/plugins.json';

function loadCustomPluginStores() {
    try {
        const saved = localStorage.getItem('customPluginStores');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {}
    return [];
}

function saveCustomPluginStores(stores) {
    localStorage.setItem('customPluginStores', JSON.stringify(stores));
}

function getAllPluginStores() {
    const custom = loadCustomPluginStores();
    // ВАЖНО: официальный магазин ДОЛЖЕН быть первым
    return [DEFAULT_PLUGIN_STORE, ...custom];
}

function renderCustomPluginStores() {
    const container = document.getElementById('customPluginStoresList');
    if (!container) return;
    
    const stores = loadCustomPluginStores();
    
    if (stores.length === 0) {
        container.innerHTML = `
            <div style="padding: 8px 12px; color: var(--text-secondary); font-size: 13px; opacity: 0.6;">
                ${_t('js.net_dobavlennyh_magazinov')}
            </div>
        `;
        return;
    }
    
    container.innerHTML = stores.map((url, index) => `
        <div class="custom-store-item" style="
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 10px;
            background: rgba(255,255,255,0.03);
            border-radius: 6px;
            margin-bottom: 4px;
        ">
            <span style="font-size: 12px; color: #666;">${index + 1}.</span>
            <span style="font-size: 12px; color: var(--text-secondary); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                ${url}
            </span>
            <button class="remove-store-btn" data-index="${index}" style="
                background: none;
                border: none;
                color: #666;
                cursor: pointer;
                font-size: 14px;
                padding: 2px 6px;
                border-radius: 4px;
                transition: all 0.2s;
            " onmouseover="this.style.color='#ff4444'" onmouseout="this.style.color='#666'">
                <i class="ic ic-close"></i>
            </button>
        </div>
    `).join('');
    
    container.querySelectorAll('.remove-store-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            const stores = loadCustomPluginStores();
            stores.splice(index, 1);
            saveCustomPluginStores(stores);
            renderCustomPluginStores();
            showToast(_t('js.magazin_udalen'), 'info');
        });
    });
}

function addCustomPluginStore() {
    const input = document.getElementById('newStoreUrl');
    const url = input.value.trim();
    
    if (!url) {
        showToast(_t('js.vvedite_ssylku'), 'error');
        return;
    }
    
    if (!url.includes('raw.githubusercontent.com') && !url.includes('raw.')) {
        showToast(_t('js.ispolzuyte_raw_ssylku_na_github'), 'error');
        return;
    }
    
    if (!url.endsWith('.json')) {
        showToast(_t('js.ssylka_dolzhna_zakanchivatsya_na_jso'), 'error');
        return;
    }
    
    const stores = loadCustomPluginStores();
    if (stores.includes(url)) {
        showToast(_t('js.takoy_magazin_uzhe_dobavlen'), 'warning');
        return;
    }
    
    stores.push(url);
    saveCustomPluginStores(stores);
    renderCustomPluginStores();
    input.value = '';
    showToast(_t('js.magazin_dobavlen'), 'success');
}

// ============================================================
// ЗАГРУЗКА ПЛАГИНОВ ИЗ ВСЕХ МАГАЗИНОВ
// ============================================================

async function loadAllPluginStores() {
    const stores = getAllPluginStores(); // ← ТУТ ВСЕ МАГАЗИНЫ + ОФИЦИАЛЬНЫЙ
    const allPlugins = [];
    const errors = [];
    
    for (const storeUrl of stores) {
        try {
            console.log(`📥 Загрузка магазина: ${storeUrl}`);
            const response = await fetch(storeUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
                }
            });
            if (!response.ok) {
                errors.push(`❌ ${storeUrl}: ${response.status}`);
                continue;
            }
            const data = await response.json();
            if (data.plugins && Array.isArray(data.plugins)) {
                data.plugins.forEach(p => {
                    p.source = storeUrl;
                });
                allPlugins.push(...data.plugins);
                console.log(`✅ Загружено ${data.plugins.length} плагинов из ${storeUrl}`);
            }
        } catch (err) {
            errors.push(`❌ ${storeUrl}: ${err.message}`);
            console.error(`Ошибка загрузки ${storeUrl}:`, err);
        }
    }
    
    if (errors.length > 0) {
        console.warn('Ошибки загрузки магазинов:', errors);
    }
    
    // Убираем дубликаты по id (оставляем первый попавшийся)
    const uniquePlugins = [];
    const seenIds = new Set();
    for (const p of allPlugins) {
        if (!seenIds.has(p.id)) {
            seenIds.add(p.id);
            uniquePlugins.push(p);
        }
    }
    
    console.log(`📦 Всего уникальных плагинов: ${uniquePlugins.length}`);
    return { plugins: uniquePlugins, errors };
}

// ============================================================
// ОСНОВНЫЕ ФУНКЦИИ МАГАЗИНА
// ============================================================

async function loadPluginStore(forceRefresh = false) {
    try {
        showToast(forceRefresh ? _t('js.obnovlenie_magazinov') : _t('js.zagruzka_magazinov'), 'info');
        
        if (forceRefresh) {
            localStorage.removeItem('pluginStoreCache');
            localStorage.removeItem('pluginStoreCacheTime');
        }
        
        const data = await loadAllPluginStores();
        
        if (data.errors.length > 0 && data.plugins.length === 0) {
            showToast(_t('js.ne_udalos_zagruzit_plaginy'), 'error');
            return { plugins: [], error: data.errors.join('\n') };
        }
        
        // Добавляем кеш-бастер для иконок
        if (data.plugins) {
            data.plugins.forEach(p => {
                if (p.icon && p.icon.includes('raw.githubusercontent.com')) {
                    p.icon = p.icon + '?t=' + Date.now();
                }
            });
        }
        
        pluginStoreData = data;
        renderPluginStore(data);
        
        if (forceRefresh) {
            showToast(_t('js.magaziny_obnovleny_0_plaginov', data.plugins?.length || 0), 'success');
        }
        
        return data;
    } catch (err) {
        console.error('❌ Ошибка загрузки магазинов:', err);
        showToast(_t('js.ne_udalos_zagruzit_magaziny'), 'error');
        return { plugins: [], error: err.message };
    }
}

function renderPluginStore(data) {
    const container = document.getElementById('pluginStoreList');
    if (!container) return;
    
    if (!data.plugins || data.plugins.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <div style="font-size: 48px; margin-bottom: 12px;"><i class="ic ic-box"></i></div>
                <div style="font-size: 16px; font-weight: 600;">${_t('js.net_dostupnyh_plaginov')}</div>
                <div style="font-size: 13px; color: #888; margin-top: 4px;">${_t('js.zaglyanite_pozzhe_novye_plaginy_poya')}</div>
            </div>
        `;
        return;
    }
    
    const categories = {};
    data.plugins.forEach(plugin => {
        const cat = plugin.category || 'other';
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push(plugin);
    });
    
    const categoryNames = {
        'utils': _t('js.utility'),
        'visualization': _t('js.vizualizacii'),
        'music': _t('js.muzyka'),
        'other': _t('js.drugoe')
    };
    
    let html = '';
    
    for (const [cat, plugins] of Object.entries(categories)) {
        html += `
            <div style="margin-bottom: 16px;">
                <div style="font-size: 13px; font-weight: 600; color: var(--text-secondary, #999); margin-bottom: 8px; padding-left: 4px;">
                    ${categoryNames[cat] || cat}
                </div>
        `;
        
        plugins.forEach(plugin => {
            const isInstalled = checkPluginInstalled(plugin.id);
            
            html += `
                <div class="plugin-store-item" style="
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 10px 14px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 10px;
                    margin-bottom: 6px;
                    border: 1px solid ${isInstalled ? 'var(--accent-color, #1DB954)' : 'rgba(255,255,255,0.05)'};
                    transition: all 0.2s;
                    cursor: ${isInstalled ? 'default' : 'pointer'};
                ">
                    
                    <!-- Иконка с обработкой ошибок -->
                    <div style="
                        width: 40px;
                        height: 40px;
                        border-radius: 8px;
                        overflow: hidden;
                        flex-shrink: 0;
                        background: rgba(255,255,255,0.05);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 20px;
                    ">
                        ${plugin.icon ? 
                            `<img src="${plugin.icon}" style="width:100%;height:100%;object-fit:cover;" 
                                 onerror="this.style.display='none';this.parentElement.innerHTML='<i class=&quot;ic ic-plug&quot;></i>'">` 
                            : '<i class="ic ic-plug"></i>'}
                    </div>
                    
                    <!-- Информация -->
                    <div style="flex: 1; min-width: 0;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span style="font-size: 14px; font-weight: 600; color: var(--text-primary, #fff);">
                                ${plugin.name}
                            </span>
                            <span style="font-size: 10px; color: #666;">v${plugin.version}</span>
                            ${isInstalled ? `<span style="font-size: 10px; color: var(--accent-color, #1DB954); font-weight: 600;">${_t('js.ustanovlen')}</span>` : ''}
                            ${plugin.source ? `<span style="font-size: 9px; color: #444;">${plugin.source.replace(/^https?:\/\/[^\/]+/, '')}</span>` : ''}
                        </div>
                        <div style="font-size: 12px; color: var(--text-secondary, #999); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${plugin.description || _t('js.net_opisaniya')} 
                            ${plugin.author ? `• ${plugin.author}` : ''}
                        </div>
                    </div>
                    
                    <!-- Кнопка установки -->
                    ${!isInstalled ? `
                        <button class="install-plugin-btn" data-id="${plugin.id}" data-url="${plugin.download}" style="
                            background: var(--accent-color, #1DB954);
                            color: #000;
                            border: none;
                            border-radius: 8px;
                            padding: 6px 14px;
                            cursor: pointer;
                            font-size: 12px;
                            font-weight: 600;
                            transition: all 0.2s;
                            flex-shrink: 0;
                        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform='scale(1)'">
                            ${_t('js.ustanovit')}
                        </button>
                    ` : `
                        <button style="
                            background: rgba(255,255,255,0.05);
                            color: #666;
                            border: 1px solid rgba(255,255,255,0.05);
                            border-radius: 8px;
                            padding: 6px 14px;
                            cursor: default;
                            font-size: 12px;
                            font-weight: 600;
                            flex-shrink: 0;
                        ">
                            ${_t('js.ustanovlen')}
                        </button>
                    `}
                </div>
            `;
        });
        
        html += `</div>`;
    }
    
    container.innerHTML = html;
    
    container.querySelectorAll('.install-plugin-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const url = btn.dataset.url;
            
            btn.textContent = _t('js.ustanovka');
            btn.disabled = true;
            btn.style.opacity = '0.6';
            
            try {
                const result = await window.electronAPI.installPluginFromStore(id, url);
                if (result.success) {
                    showToast(_t('js.plagin_0_ustanovlen', result.manifest.name), 'success');
                    await loadPluginStore(true);
                    await loadPluginsList();
                } else {
                    showToast('❌ ' + result.error, 'error');
                    btn.textContent = _t('js.ustanovit');
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }
            } catch (err) {
                showToast('❌ ' + err.message, 'error');
                btn.textContent = _t('js.ustanovit');
                btn.disabled = false;
                btn.style.opacity = '1';
            }
        });
    });
}

function checkPluginInstalled(pluginId) {
    if (!pluginsList || pluginsList.length === 0) return false;
    return pluginsList.some(p => p.id === pluginId);
}

// ============================================================
// ЗАГРУЗКА СПИСКА УСТАНОВЛЕННЫХ ПЛАГИНОВ
// ============================================================

async function loadPluginsList() {
    const container = document.getElementById('extensionsList');
    const badge = document.getElementById('pluginCountBadge');
    if (!container) return;
    
    try {
        const plugins = await window.electronAPI.getPlugins();
        pluginsList = plugins || [];
        
        // Обновляем счётчик
        if (badge) {
            badge.textContent = pluginsList.length;
            badge.style.display = pluginsList.length > 0 ? 'inline-block' : 'none';
        }
        
        if (!plugins || plugins.length === 0) {
            container.innerHTML = `
                <div class="ext-empty">
                    <div class="ext-empty-icon"><i class="ic ic-box"></i></div>
                    <div class="ext-empty-text">${_t('js.net_ustanovlennyh_plaginov')}</div>
                    <div class="ext-empty-hint">${_t('js.otkroyte_magazin_chtoby_ustanovit')}</div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = plugins.map(p => {
            const iconHtml = p.icon
                ? `<img src="file://${p.icon}" onerror="this.parentElement.innerHTML='<i class=&quot;ic ic-plug&quot;></i>'">`
                : '<i class="ic ic-plug"></i>';
            
            return `
                <div class="extension-item" data-id="${p.id}" title="${p.description || p.name}">
                    <div class="extension-icon">${iconHtml}</div>
                    <div class="extension-info">
                        <div class="extension-name">
                            ${escapeHtml(p.name)}
                            <span class="extension-version">v${p.version}</span>
                        </div>
                        ${p.description ? `<div class="extension-desc">${escapeHtml(p.description)}</div>` : ''}
                    </div>
                    <div class="extension-actions">
                        <button class="extension-btn delete" data-delete-id="${p.id}" title="${_t('js.udalit')}"><i class="ic ic-trash"></i></button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Обработчик удаления
        container.querySelectorAll('[data-delete-id]').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const id = btn.dataset.deleteId;
                const plugin = pluginsList.find(p => p.id === id);
                if (!confirm(_t('js.udalit_plagin_0', plugin?.name || id))) return;
                
                try {
                    await window.electronAPI.uninstallPlugin(id);
                    showToast(_t('js.plagin_0_udalen', plugin?.name || id), 'info');
                    loadPluginsList();
                } catch (err) {
                    showToast('❌ ' + err.message, 'error');
                }
            });
        });
        
        // Клик по плагину — открыть попап
        container.querySelectorAll('.extension-item').forEach(item => {
            item.addEventListener('click', async (e) => {
                if (e.target.closest('.extension-actions')) return;
                const id = item.dataset.id;
                try {
                    await window.electronAPI.openPluginPopup(id);
                } catch (err) {
                    showToast('❌ ' + err.message, 'error');
                }
            });
        });
        
    } catch (err) {
        console.error('Ошибка загрузки плагинов:', err);
        container.innerHTML = `
            <div class="ext-empty">
                <div class="ext-empty-icon"><i class="ic ic-warning"></i></div>
                <div class="ext-empty-text">${_t('js.oshibka_zagruzki')}</div>
                <div class="ext-empty-hint">${escapeHtml(err.message)}</div>
            </div>
        `;
    }
}

// ============================================================
// ОТКРЫТИЕ МАГАЗИНА ПЛАГИНОВ
// ============================================================

function openPluginStore() {
    if (document.getElementById('pluginStoreModal')) {
        const modal = document.getElementById('pluginStoreModal');
        modal.style.display = 'flex';
        loadPluginStore(true);
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'pluginStoreModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        z-index: 99997;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 20px;
            padding: 24px;
            max-width: 560px;
            width: 90%;
            max-height: 80vh;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
            display: flex;
            flex-direction: column;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-shrink: 0;">
                <h2 style="font-size: 20px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${_t('js.magazin_plaginov')}
                </h2>
                <button id="pluginStoreClose" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            </div>
            
            <div id="pluginStoreList" style="flex: 1; overflow-y: auto; padding-right: 4px;">
                <div style="text-align: center; padding: 20px; color: #666;">
                    ${_t('js.zagruzka_magazina')}
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 16px; flex-shrink: 0;">
                <button id="refreshStoreBtn" style="
                    background: rgba(255,255,255,0.05);
                    border: 1px solid #333;
                    color: #888;
                    border-radius: 10px;
                    padding: 10px 16px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.2s;
                    flex: 1;
                " onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                    ${_t('js.obnovit')}
                </button>
                <button id="pluginStoreCloseBtn" style="
                    background: var(--accent-color, #1DB954);
                    color: #000;
                    border: none;
                    border-radius: 10px;
                    padding: 10px 20px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                    transition: all 0.2s;
                " onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                    ${_t('js.zakryt')}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    pluginStoreModal = modal;
    
    document.getElementById('pluginStoreClose').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    document.getElementById('pluginStoreCloseBtn').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    document.getElementById('refreshStoreBtn').addEventListener('click', async () => {
        const btn = document.getElementById('refreshStoreBtn');
        const originalText = btn.textContent;
        btn.innerHTML = ic('clock') + ' ...';
        btn.disabled = true;
        btn.style.opacity = '0.6';
        
        await loadPluginStore(true);
        if (typeof loadPluginsList === 'function') {
            await loadPluginsList();
        }
        
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    loadPluginStore(true);
}

// ============================================================
// ПЕРЕДАЧА СТАТУСА В ПЛАГИНЫ
// ============================================================

let lastSentStatusToPlugins = '';

function broadcastStatusToPlugins() {
    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-color').trim() || '#1DB954';
    
    const titleEl = document.getElementById('homeTrackTitle');
    const artistEl = document.getElementById('homeTrackArtist');
    const artworkEl = document.getElementById('homeArtwork');
    
    const status = {
        isPlaying: isMediaPlaying || false,
        volume: currentMediaVolume || 0,
        title: titleEl?.textContent || _t('js.ne_igraet'),
        artist: artistEl?.textContent || '—',
        artwork: artworkEl?.src || '',
        accentColor: accentColor
    };
    
    const statusStr = JSON.stringify(status);
    if (statusStr !== lastSentStatusToPlugins) {
        lastSentStatusToPlugins = statusStr;
        if (window.electronAPI && window.electronAPI.sendPluginStatus) {
            window.electronAPI.sendPluginStatus(status);
        }
    }
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // === КНОПКА МАГАЗИНА ===
    const storeBtn = document.getElementById('pluginStoreBtn');
    if (storeBtn) {
        storeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (window.markInternalClick) window.markInternalClick();
            
            const panel = document.getElementById('extensionsPanel');
            if (panel) {
                panel.classList.remove('show');
                panel.style.display = 'none';
            }
            openPluginStore();
        });
    }
    
    // === КАСТОМНЫЕ МАГАЗИНЫ ===
    renderCustomPluginStores();
    
    document.getElementById('addCustomStoreBtn')?.addEventListener('click', addCustomPluginStore);
    
    document.getElementById('newStoreUrl')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCustomPluginStore();
    });
    
    document.getElementById('refreshPluginStoresBtn')?.addEventListener('click', async () => {
        await loadPluginStore(true);
        if (typeof loadPluginsList === 'function') {
            await loadPluginsList();
        }
        showToast(_t('js.magaziny_obnovleny'), 'success');
    });

    document.getElementById('refreshPluginsBtn')?.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (window.markInternalClick) window.markInternalClick();
        showToast(_t('js.obnovlyayu_spisok'), 'info');
        await loadPluginsList();
    });

});

// === ЗАПУСК ОТПРАВКИ СТАТУСА ===
setInterval(broadcastStatusToPlugins, 1000);

// Перехват изменения Play/Pause
const originalUpdatePlayButton = window.updatePlayButton;
if (originalUpdatePlayButton) {
    window.updatePlayButton = function(isPlayingState) {
        originalUpdatePlayButton(isPlayingState);
        setTimeout(broadcastStatusToPlugins, 100);
    };
}

// [обёртка над changeAccentColor перенесена в 42-late-wrappers.js]


// === ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КОНСОЛИ ===
window.openPluginStore = openPluginStore;
window.loadPluginsList = loadPluginsList;
window.loadPluginStore = loadPluginStore;

console.log('🔌 Система плагинов готова!');
console.log('📋 Команды: loadPluginsList(), openPluginStore(), loadPluginStore(true)');
console.log('🛒 Магазин плагинов готов! Команда: openPluginStore()');

















































































        

         
