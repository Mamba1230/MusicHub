// ============================================================
// mcp-ui.js — UI «Интеграции → MCP» + обработчик mcp-request
// от main-процесса. Подключается ПОСЛЕ скриптов renderer/*.js.
// ============================================================
(function initMcpUI() {
    const Cat = window.McpCatalog;
    if (!Cat || !window.electronAPI) return;
    const api = window.electronAPI;
    const MCP_URL = 'http://127.0.0.1:3456/mcp';

    let currentPerms = new Set();
    let bridgePath = 'mcp-bridge.js';
    let tokenLoaded = '';

    function tr(key, fallback) {
        try { const v = _t(key); return v && v !== key ? v : fallback; } catch { return fallback; }
    }
    function toastOk(text) { if (typeof showToast === 'function') showToast(text, 'success'); }
    function toastErr(text) { if (typeof showToast === 'function') showToast(text, 'error'); }

    async function saveSettings(patch) {
        try {
            const res = await api.setMcpSettings(patch);
            if (res && Array.isArray(res.permissions)) {
                currentPerms = new Set(res.permissions);
                syncCheckboxes();
            }
            return res;
        } catch (e) { toastErr(String(e && e.message || e)); }
    }

    function permCheckbox(perm, label, sublabel) {
        const wrap = document.createElement('label');
        wrap.className = 'mcp-perm-tile' + (currentPerms.has(perm) ? ' is-on' : '');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = currentPerms.has(perm);
        cb.dataset.perm = perm;
        const syncTile = () => wrap.classList.toggle('is-on', cb.checked);
        cb.addEventListener('change', () => {
            if (cb.checked) currentPerms.add(perm); else currentPerms.delete(perm);
            syncTile();
            saveSettings({ permissions: [...currentPerms] });
        });
        const text = document.createElement('span');
        text.textContent = label;
        if (sublabel) {
            const small = document.createElement('span');
            small.className = 'mcp-perm-sub';
            small.textContent = sublabel;
            text.appendChild(small);
        }
        wrap.appendChild(cb);
        wrap.appendChild(text);
        return wrap;
    }

    function groupBlock(title, perms) {
        const box = document.createElement('div');
        box.className = 'mcp-perm-group';
        const head = document.createElement('label');
        head.className = 'mcp-perm-group-head';
        const all = document.createElement('input');
        all.type = 'checkbox';
        const caption = document.createElement('span');
        caption.className = 'mcp-perm-group-title';
        caption.textContent = title;
        const count = document.createElement('span');
        count.className = 'mcp-perm-count';
        const syncHead = () => {
            const n = perms.filter(p => currentPerms.has(p)).length;
            all.checked = n === perms.length && perms.length > 0;
            all.indeterminate = n > 0 && n < perms.length;
            count.textContent = n + '/' + perms.length;
        };
        all.addEventListener('change', () => {
            perms.forEach(p => { if (all.checked) currentPerms.add(p); else currentPerms.delete(p); });
            saveSettings({ permissions: [...currentPerms] });
            renderPermissions();
        });
        head.appendChild(all);
        head.appendChild(caption);
        head.appendChild(count);
        box.appendChild(head);
        const list = document.createElement('div');
        list.className = 'mcp-perm-grid';
        perms.forEach(p => list.appendChild(permCheckbox(p, Cat.permissionLabel(p))));
        box.appendChild(list);
        box._syncHead = syncHead;
        return box;
    }

    let groupBoxes = [];
    function renderPermissions() {
        const root = document.getElementById('mcpPermissionsTree');
        if (!root) return;
        root.innerHTML = '';
        groupBoxes = [];
        for (const [catId, cat] of Object.entries(Cat.CATEGORIES)) {
            const perms = Cat.TOOLS.filter(t => t.category === catId).map(t => `tool:${t.name}`);
            if (!perms.length) continue;
            const box = groupBlock(`${cat.icon || ''} ${cat.title}`, perms);
            root.appendChild(box);
            groupBoxes.push(box);
        }
        for (const g of Cat.SETTING_GROUPS) {
            const perms = g.keys.map(k => `setting:${k}`);
            const box = groupBlock(g.title, perms);
            root.appendChild(box);
            groupBoxes.push(box);
        }
        syncCheckboxes();
    }

    function syncCheckboxes() {
        document.querySelectorAll('#mcpPermissionsTree input[data-perm]').forEach(cb => {
            cb.checked = currentPerms.has(cb.dataset.perm);
            const tile = cb.closest('.mcp-perm-tile');
            if (tile) tile.classList.toggle('is-on', cb.checked);
        });
        groupBoxes.forEach(b => b._syncHead && b._syncHead());
        syncPresetButtons();
    }

    function presetMatches(name) {
        const want = Cat.presetPermissions(name);
        if (want.length !== currentPerms.size) return false;
        return want.every(p => currentPerms.has(p));
    }

    function syncPresetButtons() {
        document.querySelectorAll('[data-mcp-preset]').forEach(btn => {
            btn.classList.toggle('active', presetMatches(btn.dataset.mcpPreset));
        });
    }
    async function loadToken() {
        try { tokenLoaded = await api.getMcpToken(); } catch { tokenLoaded = ''; }
        const input = document.getElementById('mcpTokenInput');
        if (input) input.value = tokenLoaded;
    }

    function renderLog(entries) {
        const box = document.getElementById('mcpCallLog');
        if (!box) return;
        if (!Array.isArray(entries) || !entries.length) {
            box.innerHTML = `<div class="mcp-log-empty">${tr('ui.mcp_log', 'Журнал вызовов нейронки пуст')}</div>`;
            return;
        }
        box.innerHTML = entries.map(e => {
            const time = e.at ? new Date(e.at).toLocaleTimeString() : '';
            const status = e.ok ? '✅' : (e.allowed ? '❌' : '🚫');
            const confirm = e.confirmed === true ? ' (подтверждено)' : (e.confirmed === false ? ' (отклонено)' : '');
            const argStr = (() => { try { return JSON.stringify(e.args || {}); } catch { return ''; } })();
            return `<div class="mcp-log-item">` +
                `<span class="mcp-log-time">${time}</span> ${status} <span class="mcp-log-tool">${escapeHtml(String(e.tool || ''))}</span>` +
                `<span class="mcp-log-args"> ${escapeHtml(argStr)}${confirm}</span>` +
                (e.error ? `<div class="mcp-log-error">${escapeHtml(String(e.error))}</div>` : '') + `</div>`;
        }).join('');
    }

    async function applySettings() {
        const settings = await api.getMcpSettings();
        currentPerms = new Set(settings.permissions || []);
        const en = document.getElementById('mcpEnabled');
        if (en) en.checked = !!settings.enabled;
        const cf = document.getElementById('mcpConfirmExternal');
        if (cf) cf.checked = settings.confirmExternal !== false;
        renderPermissions();
        renderLog(settings.log || []);
        await loadToken();
        try { bridgePath = await api.getMcpBridgePath(); } catch {}
    }

    function copyText(text, what) {
        navigator.clipboard.writeText(text).then(() => toastOk(what || tr('js.mcp_nastroyki_syoh', 'Скопировано'))).catch(() => toastErr('Clipboard недоступен'));
    }

    async function bindUI() {
        await applySettings();

        const en = document.getElementById('mcpEnabled');
        en && en.addEventListener('change', () => saveSettings({ enabled: en.checked }));
        const cf = document.getElementById('mcpConfirmExternal');
        cf && cf.addEventListener('change', () => saveSettings({ confirmExternal: cf.checked }));

        document.querySelectorAll('[data-mcp-preset]').forEach(btn => {
            btn.addEventListener('click', () => {
                currentPerms = new Set(Cat.presetPermissions(btn.dataset.mcpPreset));
                saveSettings({ permissions: [...currentPerms] });
                renderPermissions();
            });
        });

        const tokenInput = document.getElementById('mcpTokenInput');
        const toggleBtn = document.getElementById('mcpToggleTokenBtn');
        toggleBtn && toggleBtn.addEventListener('click', () => {
            if (tokenInput) tokenInput.type = tokenInput.type === 'password' ? 'text' : 'password';
        });
        const copyBtn = document.getElementById('mcpCopyTokenBtn');
        copyBtn && copyBtn.addEventListener('click', () => copyText(tokenLoaded, 'Токен скопирован'));
        const regenBtn = document.getElementById('mcpRegenTokenBtn');
        regenBtn && regenBtn.addEventListener('click', async () => {
            const res = await api.regenerateMcpToken();
            if (res && res.token) { tokenLoaded = res.token; if (tokenInput) tokenInput.value = res.token; }
        });

        const clearBtn = document.getElementById('mcpClearLogBtn');
        clearBtn && clearBtn.addEventListener('click', async () => {
            await api.clearMcpLog();
            renderLog([]);
        });

        const httpBtn = document.getElementById('copyMcpConfigHttpBtn');
        httpBtn && httpBtn.addEventListener('click', () => {
            copyText(JSON.stringify({
                mcpServers: {
                    musichub: {
                        url: MCP_URL,
                        transport: 'http',
                        headers: { Authorization: `Bearer ${tokenLoaded}` }
                    }
                }
            }, null, 2), 'HTTP-конфиг скопирован');
        });
        const stdioBtn = document.getElementById('copyMcpConfigStdioBtn');
        stdioBtn && stdioBtn.addEventListener('click', () => {
            copyText(JSON.stringify({
                mcpServers: {
                    musichub: {
                        command: 'node',
                        args: [bridgePath],
                        env: { MUSICHUB_MCP_URL: MCP_URL, MUSICHUB_MCP_TOKEN: tokenLoaded }
                    }
                }
            }, null, 2), 'stdio-конфиг скопирован');
        });
    }

    if (document.getElementById('mcpEnabled')) {
        bindUI();
    } else {
        document.addEventListener('DOMContentLoaded', bindUI);
    }
    if (api.onMcpLogUpdated) api.onMcpLogUpdated(renderLog);
    // ---------- ОБРАБОТЧИК ЗАПРОСОВ ОТ MCP (main → renderer) ----------
    function reply(id, ok, result, error) {
        try { api.sendMcpResult({ id, ok, result, error }); } catch {}
    }
    function callFn(name) {
        const fn = window[name];
        if (typeof fn !== 'function') throw new Error(`Функция ${name} недоступна в интерфейсе`);
        return fn.apply(null, Array.prototype.slice.call(arguments, 1));
    }
    function confirmDialog(info) {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:20005;display:flex;align-items:center;justify-content:center;';
            const argStr = (() => { try { return JSON.stringify(info.args || {}); } catch { return ''; } })();
            modal.innerHTML =
                `<div style="background:var(--bg-primary);border-radius:16px;padding:22px;max-width:480px;width:92%;">` +
                `<h3 style="margin:0 0 10px;">🤖 ${tr('js.mcp_deystvie_nuzhdaetsya_v_podtverzhdenii', 'Действие нейронки требует подтверждения')}</h3>` +
                `<div style="font-size:13px;margin-bottom:6px;"><b>${escapeHtml(String(info.title || info.tool || ''))}</b></div>` +
                `<div style="font-size:12px;opacity:.75;word-break:break-all;margin-bottom:18px;">${escapeHtml(argStr)}</div>` +
                `<div style="display:flex;gap:10px;justify-content:flex-end;">` +
                `<button type="button" data-act="deny" style="padding:9px 18px;border-radius:10px;">${tr('js.mcp_zapretit', 'Запретить')}</button>` +
                `<button type="button" data-act="allow" style="padding:9px 18px;border-radius:10px;background:#1DB954;color:#000;font-weight:700;">${tr('js.mcp_razreshit', 'Разрешить')}</button>` +
                `</div></div>`;
            const done = (v) => { modal.remove(); resolve(v); };
            modal.querySelector('[data-act="allow"]').addEventListener('click', () => done(true));
            modal.querySelector('[data-act="deny"]').addEventListener('click', () => done(false));
            modal.addEventListener('click', (e) => { if (e.target === modal) done(false); });
            document.body.appendChild(modal);
        });
    }

    function setControlValue(id, value) {
        const el = document.getElementById(id);
        if (!el) return false;
        if (el.type === 'checkbox') {
            const v = value === 'true';
            if (el.checked !== v) { el.checked = v; el.dispatchEvent(new Event('change', { bubbles: true })); }
            return true;
        }
        if ('value' in el && String(el.value) !== String(value)) {
            el.value = value;
            el.dispatchEvent(new Event('change', { bubbles: true }));
            el.dispatchEvent(new Event('input', { bubbles: true }));
            return true;
        }
        return false;
    }
    function getSettingValue(key) {
        if (key === 'theme') return localStorage.getItem('theme') || document.body.className.replace('-theme', '') || 'dark';
        return localStorage.getItem(key);
    }

    function applySettingSideEffects(key, v) {
        try {
            switch (key) {
                case 'theme':
                    if (typeof changeTheme === 'function') { changeTheme(v); setControlValue('theme-select', v); return true; }
                    break;
                case 'hubC':
                case 'manualAccentColor':
                case 'userAccentColor':
                    if (typeof changeAccentColor === 'function') { changeAccentColor(v); const cp = document.getElementById('cp'); if (cp) cp.value = v; return true; }
                    break;
                case 'hubZoom':
                    if (typeof setZoom === 'function') { setZoom(v); setControlValue('zoom-select', v); return true; }
                    break;
                case 'vizMode':
                    if (typeof changeVizMode === 'function') { changeVizMode(v); setControlValue('viz-mode', v); return true; }
                    break;
                case 'vizSensitivity':
                    if (typeof setSensitivity === 'function') { setSensitivity(v); setControlValue('viz-sensitivity', v); return true; }
                    break;
                case 'btnEffect':
                    if (typeof changeBtnEffect === 'function') { changeBtnEffect(v); setControlValue('btn-effect', v); return true; }
                    break;
                case 'alwaysOnTop':
                    if (api.setAlwaysOnTop) { api.setAlwaysOnTop(v === 'true'); return true; }
                    break;
                case 'discordRPCEnabled':
                    if (api.toggleDiscordRPC) { api.toggleDiscordRPC(v === 'true'); setControlValue('discordRPCEnabled', v); return true; }
                    break;
                case 'startMinimized':
                    if (api.setStartMinimized) { api.setStartMinimized(v === 'true'); return true; }
                    break;
                case 'startupPage':
                    if (api.setStartupPage) { api.setStartupPage(v); setControlValue('startupPage', v); return true; }
                    break;
                case 'globalVolumePercent':
                case 'mediaVolume': {
                    const pct = parseFloat(v);
                    if (Number.isFinite(pct) && typeof setMediaVolume === 'function') { callFn('setMediaVolume', pct); return true; }
                    break;
                }
            }
        } catch (e) { console.warn('MCP applySettingSideEffects', key, e); }
        return false;
    }

    function setSettingValue(key, value) {
        const v = String(value);
        if (key === 'startWithSystem') {
            localStorage.setItem(key, v);
            if (api.setAutostart) api.setAutostart(v === 'true');
            toastOk(`${tr('js.mcp_nastroyka_izmenena', 'Настройка изменена нейронкой')}: ${Cat.permissionLabel('setting:' + key)}`);
            return { key: key, value: v };
        }
        localStorage.setItem(key, v);
        if (!applySettingSideEffects(key, v)) {
            const idByKey = {
                vizMode: 'viz-mode', hubZoom: 'zoom-select', theme: 'theme-select',
                btnEffect: 'btn-effect', switchSound: 'sound-select', notifySound: 'notify-sound-select',
                windowButtonsStyle: 'windowButtonsStyle', windowButtonsPosition: 'windowButtonsPosition',
                showTrayControls: 'showTrayControls', showNotifications: 'showNotificationsCheckbox',
                autoColorFromArtwork: 'autoColorFromArtwork', discordRPCEnabled: 'discordRPCEnabled'
            };
            const id = idByKey[key];
            if (id) setControlValue(id, v);
        }
        toastOk(`${tr('js.mcp_nastroyka_izmenena', 'Настройка изменена нейронкой')}: ${Cat.permissionLabel('setting:' + key)}`);
        return { key: key, value: v };
    }
    // ---------- СТРАНИЦА АКТИВНОГО СЕРВИСА (webview.active) ----------
    function getActiveWebview() {
        return document.querySelector('webview.active') || document.querySelector('#content webview.active');
    }

    async function ensureService(service) {
        const wanted = String(service || '').trim();
        if (!wanted) return getActiveWebview();
        const current = getActiveWebview();
        if (current && current.id === wanted) return current;
        const btn = document.getElementById('btn-' + wanted);
        if (typeof sw !== 'function') throw new Error('Функция переключения сервисов недоступна');
        sw(wanted, btn);
        for (let i = 0; i < 12; i++) {
            await new Promise(r => setTimeout(r, 150));
            const wv = getActiveWebview();
            if (wv && wv.id === wanted) return wv;
        }
        throw new Error('Активный webview сервиса «' + wanted + '» не найден. Возможно, сервис не добавлен в активные.');
    }

    async function runPageScript(mode, data) {
        if (typeof window.buildMcpPageScript !== 'function') {
            throw new Error('mcp-page-script.js не загружен (buildMcpPageScript недоступен)');
        }
        const wv = await ensureService(data && data.service);
        if (!wv) throw new Error('Нет активного webview сервиса. Открой какой-нибудь сервис (Яндекс Музыка, YouTube Music и т.д.) и повтори.');
        const script = window.buildMcpPageScript(mode, data || {});
        const result = await wv.executeJavaScript(script);
        return {
            service: wv.id || '',
            url: (result && result.url) || '',
            result: result
        };
    }

    function parseLsJson(k, fb) {
        try { return JSON.parse(localStorage.getItem(k) || JSON.stringify(fb)); } catch { return fb; }
    }

    async function handleMcpRequest(req) {
        const id = req && req.id;
        const type = req && req.type;
        const data = (req && req.data) || {};
        try {
            switch (type) {
                case 'confirm':
                    return reply(id, true, await confirmDialog(data));
                case 'get-setting':
                    return reply(id, true, getSettingValue(String(data.key || '')));
                case 'set-setting':
                    return reply(id, true, setSettingValue(String(data.key || ''), String(data.value ?? '')));
                case 'get-history': {
                    const limit = Math.max(1, Math.min(100, Number(data.limit) || 15));
                    let items = parseLsJson('trackHistory', []);
                    if (!Array.isArray(items) && typeof trackHistory !== 'undefined') items = trackHistory;
                    return reply(id, true, (items || []).slice(0, limit).map(h => ({
                        title: h.title, artist: h.artist, service: h.service,
                        timestamp: h.timestamp, url: h.url
                    })));
                }
                case 'get-stats': {
                    const artistStats = parseLsJson('artistListenTimeSeconds', {});
                    const daily = parseLsJson('dailyListenTimeSeconds', {});
                    const topArtists = Object.entries(artistStats).sort((a, b) => b[1] - a[1]).slice(0, 10)
                        .map(([artist, seconds]) => ({ artist: artist, seconds: seconds }));
                    const last7 = [];
                    for (let i = 6; i >= 0; i--) {
                        const d = new Date(); d.setDate(d.getDate() - i);
                        const key = d.toISOString().slice(0, 10);
                        last7.push({ date: key, seconds: daily[key] || 0 });
                    }
                    return reply(id, true, {
                        totalListenTimeSeconds: parseLsJson('totalListenTimeSeconds', 0),
                        topArtists: topArtists, last7Days: last7
                    });
                }
                case 'get-services': {
                    let list = [];
                    if (typeof services !== 'undefined' && Array.isArray(services)) {
                        list = services.map(s => ({ id: s.id, name: s.name, url: s.url }));
                    }
                    if (!list.length) {
                        list = [
                            { id: 'yandex', name: 'Яндекс Музыка', url: 'https://music.yandex.ru' },
                            { id: 'youtube', name: 'YouTube Music', url: 'https://music.youtube.com' },
                            { id: 'soundcloud', name: 'SoundCloud', url: 'https://soundcloud.com/stream' },
                            { id: 'vk', name: 'VK Music', url: 'https://vk.com/audio' }
                        ];
                    }
                    const active = (typeof activeServices !== 'undefined' && Array.isArray(activeServices))
                        ? activeServices : parseLsJson('activeServices', []);
                    return reply(id, true, { services: list, activeServices: active });
                }
                case 'switch-service': {
                    const service = String(data.service || '');
                    const btn = document.getElementById('btn-' + service);
                    if (typeof sw !== 'function') throw new Error('Функция переключения сервисов недоступна');
                    sw(service, btn);
                    return reply(id, true, { ok: true, service: service });
                }
                case 'page-snapshot':
                    return reply(id, true, await runPageScript('snapshot', data));
                case 'page-find':
                    return reply(id, true, await runPageScript('find', data));
                case 'page-click':
                    return reply(id, true, await runPageScript('click', data));
                case 'page-type':
                    return reply(id, true, await runPageScript('type', data));
                case 'page-scroll':
                    return reply(id, true, await runPageScript('scroll', data));
                case 'set-volume': {
                    const pct = Math.max(0, Math.min(100, Number(data.percent) || 0));
                    await callFn('setMediaVolume', pct);
                    try { if (typeof updateVolumeUI === 'function') updateVolumeUI(pct); } catch {}
                    try { if (typeof syncVolumeUI === 'function') syncVolumeUI(pct); } catch {}
                    return reply(id, true, { ok: true, percent: pct });
                }
                case 'set-theme': {
                    const theme = String(data.theme || '');
                    if (!theme) throw new Error('Не указана тема');
                    if (typeof changeTheme === 'function') changeTheme(theme);
                    else { document.body.className = theme + '-theme'; localStorage.setItem('theme', theme); }
                    setControlValue('theme-select', theme);
                    return reply(id, true, { ok: true, theme: theme });
                }
                case 'set-zoom': {
                    const zoom = Math.max(0.5, Math.min(2, Number(data.zoom) || 1));
                    if (typeof setZoom === 'function') setZoom(zoom);
                    else localStorage.setItem('hubZoom', String(zoom));
                    setControlValue('zoom-select', String(zoom));
                    return reply(id, true, { ok: true, zoom: zoom });
                }
                case 'set-visualization': {
                    const out = { ok: true };
                    if (data.mode !== undefined) {
                        if (typeof changeVizMode === 'function') changeVizMode(String(data.mode));
                        else localStorage.setItem('vizMode', String(data.mode));
                        setControlValue('viz-mode', String(data.mode));
                        out.mode = String(data.mode);
                    }
                    if (data.sensitivity !== undefined && Number.isFinite(Number(data.sensitivity))) {
                        const s = Number(data.sensitivity);
                        if (typeof setSensitivity === 'function') setSensitivity(s);
                        else localStorage.setItem('vizSensitivity', String(s));
                        setControlValue('viz-sensitivity', String(s));
                        out.sensitivity = s;
                    }
                    return reply(id, true, out);
                }
                default:
                    return reply(id, false, null, 'Неизвестный тип MCP-запроса: ' + type);

            }
        } catch (e) {
            return reply(id, false, null, String(e && e.message || e));
        }
    }

    if (api.onMcpRequest) api.onMcpRequest(handleMcpRequest);
    document.addEventListener('DOMContentLoaded', () => { applySettings().catch(() => {}); });




})();
