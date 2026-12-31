// renderer/43-byedpi.js — ByeDPI: Настройки -> Сервисы
// Вся логика (процесс ciadpi, PAC, проверка) живёт в main (byedpi.js), здесь только UI.
(function () {
    const $ = (id) => document.getElementById(id);
    const enabled = $('byedpiEnabled');
    const preset = $('byedpiPreset');
    const customRow = $('byedpiCustomRow');
    const customArgs = $('byedpiCustomArgs');
    const domains = $('byedpiDomains');
    const statusEl = $('byedpiStatus');
    const testBtn = $('byedpiTestBtn');
    const testResult = $('byedpiTestResult');
    if (!enabled || !preset || !domains || !window.electronAPI || !window.electronAPI.getByedpi) return;

    let groups = {};
    let tuneDefaults = { strategies: '', domains: '' };

    function renderStatus(st) {
        if (!st) { statusEl.textContent = ''; return; }
        let text = '';
        if (st.error === 'no_binary') text = _t('js.byedpi_err_no_binary');
        else if (st.error === 'port') text = _t('js.byedpi_err_port');
        else if (st.error === 'exited') text = _t('js.byedpi_err_exited', st.exitCode === null ? '?' : st.exitCode);
        else if (st.error === 'timeout') text = _t('js.byedpi_err_timeout');
        else if (st.error) text = _t('js.byedpi_err_spawn');
        else if (st.running) text = _t('js.byedpi_status_running', st.port);
        else text = _t('js.byedpi_status_off');
        statusEl.textContent = text;
        statusEl.style.color = st.error ? '#ff6b6b' : '';
    }

    function applyToForm(data) {
        const s = data.settings;
        enabled.checked = !!s.enabled;
        preset.value = s.preset;
        customArgs.value = s.customArgs || '';
        domains.value = (s.domains || []).join('\n');
        customRow.style.display = s.preset === 'custom' ? '' : 'none';
        groups = data.groups || {};
        tuneDefaults = data.tuneDefaults || tuneDefaults;
        renderStatus(data.status);
    }

    function currentPatch() {
        return {
            enabled: enabled.checked,
            preset: preset.value,
            customArgs: customArgs.value.trim(),
            domains: domains.value
        };
    }

    async function save(showHint) {
        try {
            const r = await window.electronAPI.setByedpi(currentPatch());
            if (!r || !r.success) throw new Error('save');
            domains.value = r.settings.domains.join('\n');   // нормализованный список
            renderStatus(r.status);
            if (showHint && r.status.running) showToast(_t('js.byedpi_reload_hint'), 'success');
        } catch (e) {
            showToast(_t('js.byedpi_save_error'), 'error');
        }
    }

    function debounced(fn, ms) {
        let t = null;
        return () => { clearTimeout(t); t = setTimeout(fn, ms); };
    }

    enabled.addEventListener('change', () => save(true));
    preset.addEventListener('change', () => {
        customRow.style.display = preset.value === 'custom' ? '' : 'none';
        save(true);
    });
    customArgs.addEventListener('input', debounced(() => save(false), 900));
    domains.addEventListener('input', debounced(() => save(false), 900));

    document.querySelectorAll('[data-byedpi-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const list = groups[btn.getAttribute('data-byedpi-group')] || [];
            const have = new Set(domains.value.split(/[\s,;]+/).filter(Boolean));
            list.forEach((d) => have.add(d));
            domains.value = Array.from(have).join('\n');
            save(true);
        });
    });

    testBtn.addEventListener('click', async () => {
        testBtn.disabled = true;
        testResult.textContent = '…';
        try {
            await save(false);
            const first = domains.value.split(/[\s,;]+/).filter(Boolean)[0];
            const r = await window.electronAPI.testByedpi(first);
            if (r.error === 'no_domains') { testResult.textContent = _t('js.byedpi_test_no_domains'); return; }
            const fmt = (x, via) => x.ok ? _t('js.byedpi_test_ok', x.ms)
                : (x.error === 'not_running' ? _t('js.byedpi_test_not_running') : _t('js.byedpi_test_fail'));
            testResult.textContent = _t('js.byedpi_test_result', r.host, fmt(r.via), fmt(r.direct));
        } catch (e) {
            testResult.textContent = _t('js.byedpi_test_fail');
        } finally {
            testBtn.disabled = false;
        }
    });

    async function refresh() {
        try { applyToForm(await window.electronAPI.getByedpi()); } catch (e) { /* main недоступен */ }
    }
    refresh();

    // =========================================================
    // Окно подбора стратегии
    // =========================================================
    const modal = $('byedpiTuneModal');
    if (modal) {
        const poolEl = $('byedpiTunePool'), domEl = $('byedpiTuneDomains');
        const attemptsEl = $('byedpiTuneAttempts'), timeoutEl = $('byedpiTuneTimeout');
        const startBtn = $('byedpiTuneStart'), progressEl = $('byedpiTuneProgress');
        const statsEl = $('byedpiTuneStats'), logEl = $('byedpiTuneLog');
        const LS = 'byedpiTune.';
        const lsGet = (k, d) => { try { const v = localStorage.getItem(LS + k); return v === null ? d : v; } catch (e) { return d; } };
        const lsSet = (k, v) => { try { localStorage.setItem(LS + k, v); } catch (e) { /* ignore */ } };

        let running = false;
        let stats = new Map();     // args -> {ok,total,avgMs,skipped,error}
        let logLines = [];
        let renderTimer = null;
        let total = 0;

        const copyText = async (text) => {
            try { await navigator.clipboard.writeText(text); }
            catch (e) {
                const ta = document.createElement('textarea');
                ta.value = text; document.body.appendChild(ta); ta.select();
                try { document.execCommand('copy'); } catch (e2) { /* ignore */ }
                ta.remove();
            }
            showToast(_t('js.byedpi_tune_copied'), 'success');
        };
        const stamp = () => new Date().toTimeString().slice(0, 8);

        function scheduleRender() {
            if (renderTimer) return;
            renderTimer = setTimeout(() => {
                renderTimer = null;
                const stick = logEl.scrollTop + logEl.clientHeight >= logEl.scrollHeight - 30;
                logEl.textContent = logLines.join('\n');
                if (stick) logEl.scrollTop = logEl.scrollHeight;
                renderStats();
            }, 200);
        }
        function addLog(line) {
            logLines.push('[' + stamp() + '] ' + line);
            if (logLines.length > 6000) logLines.splice(0, logLines.length - 6000);
            scheduleRender();
        }

        function sortedStats() {
            return Array.from(stats.entries())
                .map(([args, v]) => Object.assign({ args }, v))
                .sort((a, b) => (b.ok - a.ok) || ((a.avgMs === null ? 1e9 : a.avgMs) - (b.avgMs === null ? 1e9 : b.avgMs)));
        }
        function renderStats() {
            const list = sortedStats();
            statsEl.textContent = '';
            if (!list.length) { statsEl.textContent = _t('js.byedpi_tune_no_stats'); return; }
            list.slice(0, 40).forEach((r) => {
                const row = document.createElement('div');
                row.className = 'byedpi-stat-row';
                const score = document.createElement('span');
                score.className = 'byedpi-stat-score' + (r.ok ? '' : ' zero');
                score.textContent = r.ok + '/' + r.total;
                const args = document.createElement('span');
                args.className = 'byedpi-stat-args';
                args.textContent = r.args;
                args.title = r.args + (r.avgMs !== null ? '  (' + r.avgMs + ' ms)' : '');
                const apply = document.createElement('button');
                apply.type = 'button'; apply.className = 'btn-primary';
                apply.textContent = _t('js.byedpi_tune_apply');
                apply.addEventListener('click', () => applyStrategy(r.args));
                const copy = document.createElement('button');
                copy.type = 'button'; copy.className = 'btn-primary';
                copy.textContent = _t('js.byedpi_tune_copy_one');
                copy.addEventListener('click', () => copyText(r.args));
                row.append(score, args, apply, copy);
                statsEl.appendChild(row);
            });
        }
        function statsAsText() {
            return sortedStats().map((r) => r.ok + '/' + r.total + '  ' + r.args + (r.avgMs !== null ? '  (' + r.avgMs + ' ms)' : '')).join('\n');
        }

        async function applyStrategy(args) {
            try {
                const r = await window.electronAPI.setByedpi({ enabled: true, preset: 'custom', customArgs: args });
                if (!r || !r.success) throw new Error('save');
                await refresh();
                showToast(_t('js.byedpi_tune_applied', args), 'success');
            } catch (e) { showToast(_t('js.byedpi_save_error'), 'error'); }
        }

        function setRunning(v) {
            running = v;
            startBtn.querySelector('span').textContent = _t(v ? 'ui.byedpi_tune_stop' : 'ui.byedpi_tune_start');
            startBtn.className = v ? 'btn-danger' : 'btn-primary';
        }

        function onEvent(e) {
            switch (e.type) {
                case 'strategy-start':
                    total = e.total;
                    progressEl.textContent = _t('js.byedpi_tune_progress', e.index, e.total);
                    addLog(_t('js.byedpi_tune_l_start', e.index, e.total, e.args));
                    break;
                case 'attempt': {
                    const tries = e.attempts > 1 ? ' ' + _t('js.byedpi_tune_l_try', e.attempt, e.attempts) : '';
                    addLog('   ' + (e.ok ? _t('js.byedpi_tune_l_ok', e.domain, e.ms, tries)
                                          : _t('js.byedpi_tune_l_fail', e.domain, e.error || '?', tries)));
                    break;
                }
                case 'strategy-error':
                    addLog(_t('js.byedpi_tune_l_err', e.error, e.detail ? ' — ' + e.detail : ''));
                    break;
                case 'strategy-done':
                    stats.set(e.args, { ok: e.ok, total: e.total, avgMs: e.avgMs, skipped: e.skipped, error: e.error });
                    addLog(_t('js.byedpi_tune_l_done', e.ok, e.total,
                        e.avgMs !== null ? _t('js.byedpi_tune_l_avg', e.avgMs) : '',
                        e.skipped ? _t('js.byedpi_tune_l_skip') : ''));
                    break;
                case 'fatal':
                    addLog(_t('js.byedpi_tune_l_fatal', e.error));
                    break;
                case 'done': {
                    setRunning(false);
                    addLog(_t(e.cancelled ? 'js.byedpi_tune_l_cancel' : 'js.byedpi_tune_l_end'));
                    const best = sortedStats()[0];
                    progressEl.textContent = e.cancelled ? _t('js.byedpi_tune_stopped')
                        : (best && best.ok ? _t('js.byedpi_tune_finished', best.ok + '/' + best.total + ' — ' + best.args)
                                           : _t('js.byedpi_tune_finished_none'));
                    break;
                }
            }
            scheduleRender();
        }

        let unsubscribe = null;
        function open() {
            poolEl.value = lsGet('pool', '') || tuneDefaults.strategies;
            domEl.value = lsGet('domains', '') || tuneDefaults.domains;
            attemptsEl.value = lsGet('attempts', '1');
            timeoutEl.value = lsGet('timeout', '6');
            modal.hidden = false;
            if (!unsubscribe) unsubscribe = window.electronAPI.onByedpiTune(onEvent);
            window.electronAPI.getByedpiTuneState().then((s) => { setRunning(!!(s && s.running)); }).catch(() => {});
            scheduleRender();
        }

        $('byedpiTuneOpen').addEventListener('click', async () => {
            if (!tuneDefaults.strategies) await refresh();
            open();
        });
        $('byedpiTuneClose').addEventListener('click', () => { modal.hidden = true; });
        $('byedpiTunePoolReset').addEventListener('click', () => { poolEl.value = tuneDefaults.strategies; lsSet('pool', ''); });
        $('byedpiTuneDomainsReset').addEventListener('click', () => { domEl.value = tuneDefaults.domains; lsSet('domains', ''); });
        $('byedpiTuneCopyStats').addEventListener('click', () => copyText(statsAsText()));
        $('byedpiTuneCopyLog').addEventListener('click', () => copyText(logLines.join('\n')));
        $('byedpiTuneClearLog').addEventListener('click', () => { logLines = []; logEl.textContent = ''; });

        startBtn.addEventListener('click', async () => {
            if (running) { try { await window.electronAPI.stopByedpiTune(); } catch (e) { /* ignore */ } return; }
            const strategies = poolEl.value, domains = domEl.value;
            if (!strategies.trim() || !domains.trim()) { showToast(_t('js.byedpi_tune_empty'), 'error'); return; }
            lsSet('pool', strategies); lsSet('domains', domains);
            lsSet('attempts', attemptsEl.value); lsSet('timeout', timeoutEl.value);
            stats = new Map();
            renderStats();
            try {
                const r = await window.electronAPI.startByedpiTune({
                    strategies, domains,
                    attempts: parseInt(attemptsEl.value, 10),
                    timeoutSec: parseInt(timeoutEl.value, 10)
                });
                if (r.error === 'busy') { showToast(_t('js.byedpi_tune_busy'), 'error'); setRunning(true); return; }
                if (r.error === 'no_binary') { showToast(_t('js.byedpi_tune_no_binary'), 'error'); return; }
                if (r.error) { showToast(_t('js.byedpi_tune_empty'), 'error'); return; }
                setRunning(true);
                addLog('=== ' + r.strategies + ' × ' + r.domains + ' ===');
            } catch (e) { showToast(_t('js.byedpi_save_error'), 'error'); }
        });
    }

    // Лёгкий опрос статуса, пока вкладка настроек видна (процесс мог упасть).
    setInterval(async () => {
        if (!statusEl.offsetParent) return;
        try { renderStatus((await window.electronAPI.getByedpi()).status); } catch (e) { /* ignore */ }
    }, 4000);
})();
