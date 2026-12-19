// ============================================================
// mcp-page-script.js — скрипты действий на странице активного
// сервиса для MCP (page_snapshot / page_find / page_click /
// page_type / page_scroll). renderer.js берёт отсюда строку
// через buildMcpPageScript(mode, opts) и выполняет её в
// webview.active через executeJavaScript. Файл самодостаточен:
// внутри страницы нет ссылок на MusicHub.
// ============================================================

function buildMcpPageScript(mode, opts) {
    const payload = JSON.stringify(opts || {});
    return `(function () {
        const opts = ${payload};
        const mode = ${JSON.stringify(mode)};
        const clip = (s, n) => { s = String(s == null ? '' : s).replace(/\\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };
        const isVisible = (el) => {
            try {
                const r = el.getBoundingClientRect();
                if (!r || r.width <= 0 || r.height <= 0) return false;
                const st = window.getComputedStyle(el);
                return st.display !== 'none' && st.visibility !== 'hidden' && parseFloat(st.opacity || '1') > 0;
            } catch (e) { return false; }
        };
        const cssEsc = (s) => { try { return window.CSS && CSS.escape ? CSS.escape(String(s)) : String(s).replace(/[^a-zA-Z0-9_-]/g, '\\\\$&'); } catch (e) { return String(s); } };
        function selectorFor(el) {
            try {
                if (el.id && document.querySelectorAll('#' + cssEsc(el.id)).length === 1) return '#' + cssEsc(el.id);
                const parts = [];
                let node = el;
                for (let depth = 0; node && node.nodeType === 1 && depth < 6; depth++) {
                    let part = node.tagName.toLowerCase();
                    if (node.id) { part += '#' + cssEsc(node.id); parts.unshift(part); break; }
                    const cls = String(node.className || '').trim().split(/\\s+/).filter(Boolean).slice(0, 2);
                    if (cls.length) part += '.' + cls.map(cssEsc).join('.');
                    const parent = node.parentElement;
                    if (parent) {
                        const sibs = Array.prototype.filter.call(parent.children, c => c.tagName === node.tagName);
                        if (sibs.length > 1) part += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
                    }
                    parts.unshift(part);
                    node = node.parentElement;
                }
                return parts.join(' > ');
            } catch (e) { return el.tagName.toLowerCase(); }
        }
        const INTERACTIVE_SEL = 'button, a[href], [role="button"], input, textarea, select, [tabindex]:not([tabindex="-1"])';
        function describe(el, index, score) {
            const r = el.getBoundingClientRect();
            const tag = el.tagName.toLowerCase();
            return {
                index: index,
                ref: 'e' + index,
                tag: tag,
                role: el.getAttribute('role') || (tag === 'button' ? 'button' : (tag === 'a' ? 'link' : '')),
                text: clip(el.innerText || el.textContent || '', 120),
                aria_label: clip(el.getAttribute('aria-label') || '', 160),
                title: clip(el.getAttribute('title') || '', 120),
                placeholder: clip(el.getAttribute('placeholder') || '', 120),
                name: clip(el.getAttribute('name') || '', 80),
                type: el.getAttribute('type') || '',
                href: tag === 'a' ? clip(el.getAttribute('href') || '', 200) : '',
                disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true'),
                visible: isVisible(el),
                checked: typeof el.checked === 'boolean' ? el.checked : undefined,
                value: (tag === 'input' || tag === 'textarea') ? clip(el.value || '', 80) : undefined,
                selector: selectorFor(el),
                score: typeof score === 'number' ? Math.round(score) : undefined,
                rect: { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }
            };
        }
        function collect(maxCount) {
            const all = Array.prototype.slice.call(document.querySelectorAll(INTERACTIVE_SEL));
            const seen = new Set();
            const out = [];
            for (const el of all) {
                if (!el || seen.has(el)) continue;
                seen.add(el);
                if (!isVisible(el)) continue;
                out.push(el);
                if (out.length >= maxCount) break;
            }
            return out;
        }
        function ancestorText(el) {
            try {
                let p = el;
                for (let i = 0; i < 4 && p; i++) {
                    const t = clip(p.getAttribute('aria-label') || p.getAttribute('title') || p.innerText || '', 200).toLowerCase();
                    if (t) return t;
                    p = p.parentElement;
                }
            } catch (e) {}
            return '';
        }
        function haystack(el) {
            return ((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('title') || '') + ' ' +
                (el.getAttribute('data-testid') || '') + ' ' + (el.getAttribute('data-action') || '') + ' ' +
                (el.getAttribute('placeholder') || '') + ' ' + (el.id || '') + ' ' + (el.className || '') + ' ' +
                clip(el.innerText || el.textContent || '', 120) + ' ' + ancestorText(el)).toLowerCase();
        }
        function playerState() {
            let hasPlay = false, hasPause = false, hasNext = false, hasPrev = false;
            const media = document.querySelector('audio, video');
            const playingMedia = media ? !media.paused : null;
            const btns = Array.prototype.slice.call(document.querySelectorAll('button, [role="button"], a'));
            for (const b of btns) {
                if (!isVisible(b)) continue;
                const hay = haystack(b);
                if (/pause|пауз/.test(hay)) hasPause = true;
                else if (/\\bplay\\b|воспроиз|включить|слушать|запустить/.test(hay)) hasPlay = true;
                if (/next|следующ/.test(hay)) hasNext = true;
                if (/prev|предыдущ/.test(hay)) hasPrev = true;
            }
            return { hasPlayButton: hasPlay, hasPauseButton: hasPause, hasNextButton: hasNext, hasPrevButton: hasPrev, mediaPlaying: playingMedia };
        }
        const ACTION_PATTERNS = {
            play:  [/\\bplay\\b/, /воспроиз/, /включить/, /слушать/, /запустить/],
            pause: [/pause/, /пауз/, /приостанов/],
            next:  [/next/, /следующ/],
            prev:  [/prev/, /предыдущ/]
        };
        function scoreForAction(el, action) {
            const patterns = ACTION_PATTERNS[action] || [];
            const hay = haystack(el);
            let score = 0;
            patterns.forEach(p => { if (p.test(hay)) score += 10; });
            // Кнопка, которая СЕЙЧАС может выполнить действие, важнее:
            // напр. при паузе на странице видна кнопка Play, при игре — Pause.
            if (action === 'play' && /pause|пауз/.test(hay)) score -= 25;
            if (action === 'pause' && /\\bplay\\b|воспроиз/.test(hay) && !/pause|пауз/.test(hay)) score -= 25;
            const r = el.getBoundingClientRect();
            if (r.top >= 0 && r.bottom <= window.innerHeight) score += 2;
            if ((el.getAttribute('aria-label') || '').length) score += 1;
            return score;
        }
        function fireClick(el) {
            try { el.scrollIntoView({ block: 'center', inline: 'center' }); } catch (e) {}
            try { el.focus({ preventScroll: true }); } catch (e) {}
            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
            ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(type => {
                try {
                    const evt = type.indexOf('pointer') === 0
                        ? new PointerEvent(type, { bubbles: true, cancelable: true, clientX: cx, clientY: cy, pointerId: 1, isPrimary: true })
                        : new MouseEvent(type, { bubbles: true, cancelable: true, clientX: cx, clientY: cy, view: window });
                    el.dispatchEvent(evt);
                } catch (e) {}
            });
            try { el.click(); } catch (e) {}
        }
        function findByQuery(query, maxResults) {
            const q = String(query || '').trim();
            if (!q) return [];
            let css = null, text = q;
            if (/^css:/i.test(q)) { css = q.slice(4); text = ''; }
            if (/^text:/i.test(q)) { text = q.slice(5); }
            const els = collect(2000);
            const scored = [];
            const ql = text.toLowerCase();
            for (const el of els) {
                let score = 0;
                const hay = haystack(el);
                if (css) {
                    try { if (el.matches(css)) score += 50; } catch (e) {}
                }
                if (text) {
                    if (hay === ql) score += 50;
                    if (hay.indexOf(ql) >= 0) score += 20;
                    if ((el.getAttribute('aria-label') || '').toLowerCase().indexOf(ql) >= 0) score += 15;
                    const t = clip(el.innerText || el.textContent || '', 120).toLowerCase();
                    if (t.indexOf(ql) >= 0) score += 10;
                }
                if (score > 0) scored.push({ el: el, score: score });
            }
            scored.sort((a, b) => b.score - a.score);
            return scored.slice(0, maxResults).map((s, i) => describe(s.el, i, s.score));
        }
        function doSnapshot() {
            const maxElements = Math.max(1, Math.min(300, Number(opts.max_elements || opts.maxElements || 120)));
            const filter = String(opts.query || '').toLowerCase();
            const els = collect(2000);
            let list = els;
            if (filter) list = els.filter(el => haystack(el).indexOf(filter) >= 0);
            const elements = list.slice(0, maxElements).map((el, i) => describe(el, i));
            return {
                ok: true, url: location.href, title: document.title || '', readyState: document.readyState,
                scrollY: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
                player: playerState(), elements: elements,
                elements_total: list.length, elements_returned: elements.length
            };
        }
        function doFind() {
            const maxResults = Math.max(1, Math.min(100, Number(opts.max_results || opts.maxResults || 30)));
            const results = findByQuery(opts.query || '', maxResults);
            return { ok: true, query: opts.query || '', url: location.href, count: results.length, results: results };
        }
        function pickForClick() {
            const action = String(opts.action || '').toLowerCase();
            const els = collect(2000);
            const hasAim = !!(String(opts.selector || '').trim() || String(opts.aria_label || '').trim() || String(opts.text || '').trim());
            // Если задан прицел (selector/aria/text) — кликаем ИМЕННО его,
            // даже если одновременно передан action (напр. action:"play" +
            // selector кнопки внутри карточки найденного трека).
            if (hasAim) {
                let pool = els;
                if (opts.selector) pool = els.filter(el => { try { return el.matches(opts.selector); } catch (e) { return false; } });
                const needle = String(opts.aria_label || opts.text || '').trim().toLowerCase();
                if (needle && pool.length) {
                    const byNeedle = pool.filter(el => haystack(el).indexOf(needle) >= 0);
                    if (byNeedle.length) pool = byNeedle;
                }
                if (!pool.length) return { el: null, byAction: action || null, candidates: 0 };
                const idx = Math.max(0, Math.min(pool.length - 1, Number(opts.index || 0) || 0));
                const chosen = pool[idx];
                const score = ['play','pause','next','prev'].indexOf(action) >= 0 ? scoreForAction(chosen, action) : undefined;
                return { el: chosen, score: score, byAction: action || null, candidates: pool.length, aimed: true };
            }
            if (['play','pause','next','prev'].indexOf(action) >= 0) {
                const scored = els.map(el => ({ el: el, score: scoreForAction(el, action) }))
                    .filter(s => s.score > 0).sort((a, b) => b.score - a.score);
                if (scored.length) {
                    const idx = Math.max(0, Math.min(scored.length - 1, Number(opts.index || 0) || 0));
                    return { el: scored[idx].el, score: scored[idx].score, byAction: action, candidates: scored.length };
                }
                return { el: null, byAction: action, candidates: 0 };
            }
            return { el: null, candidates: 0 };
        }
        function doClick() {
            const action = String(opts.action || '').toLowerCase();
            // Guard: голый play без прицела запрещён (иначе кликнет первую кнопку Play на странице).
            if (action === 'play' && !String(opts.selector || '').trim() && !String(opts.aria_label || '').trim() && !String(opts.text || '').trim()) {
                return {
                    ok: false, clicked: false, action: 'play', reason: 'play requires a precise target',
                    hint: 'Сначала page_find по названию трека, затем page_click с selector кнопки Play внутри найденной карточки (или точный aria_label). Голый action="play" запрещён.',
                    player: playerState(), url: location.href
                };
            }
            const picked = pickForClick();
            if (!picked.el) {
                return {
                    ok: false, clicked: false, action: action || null, reason: 'element not found',
                    hint: 'Сначала вызови page_find или page_snapshot, затем кликни по найденному элементу (selector/text/aria_label).',
                    player: playerState(), url: location.href
                };
            }
            const desc = describe(picked.el, 0, picked.score);
            const before = playerState();
            if (action === 'play' && before.mediaPlaying === true) {
                return { ok: true, clicked: false, alreadyPlaying: true, action: 'play', element: desc, playerBefore: before, playerAfter: before, url: location.href };
            }
            if (action === 'pause' && before.mediaPlaying === false) {
                return { ok: true, clicked: false, alreadyPaused: true, action: 'pause', element: desc, playerBefore: before, playerAfter: before, url: location.href };
            }
            fireClick(picked.el);
            return {
                ok: true, clicked: true, action: action || null, byAction: picked.byAction || null,
                candidates: picked.candidates, element: desc, playerBefore: before, url: location.href
            };
        }
        function doType() {
            const text = String(opts.text == null ? '' : opts.text);
            const els = Array.prototype.slice.call(document.querySelectorAll('input, textarea, [contenteditable="true"]')).filter(isVisible);
            let target = null;
            if (opts.selector) { try { target = document.querySelector(opts.selector); } catch (e) {} }
            if (!target) {
                const needle = String(opts.aria_label || opts.placeholder || '').trim().toLowerCase();
                if (needle) target = els.find(el => haystack(el).indexOf(needle) >= 0) || null;
            }
            if (!target) target = els.find(el => /search|поиск/i.test(haystack(el))) || els[0] || null;
            if (!target) return { ok: false, typed: false, reason: 'input not found', url: location.href };
            try { target.scrollIntoView({ block: 'center' }); } catch (e) {}
            try { target.focus(); } catch (e) {}
            const tag = target.tagName.toLowerCase();
            if (tag === 'input' || tag === 'textarea') {
                const proto = tag === 'input' ? window.HTMLInputElement.prototype : window.HTMLTextAreaElement.prototype;
                const setter = Object.getOwnPropertyDescriptor(proto, 'value');
                if (setter && setter.set) setter.set.call(target, text); else target.value = text;
            } else {
                target.textContent = text;
            }
            try {
                target.dispatchEvent(new Event('input', { bubbles: true }));
                target.dispatchEvent(new Event('change', { bubbles: true }));
            } catch (e) {}
            const desc = describe(target, 0);
            let submitted = false;
            if (opts.submit) {
                try {
                    ['keydown','keypress','keyup'].forEach(type => {
                        target.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                    });
                    submitted = true;
                } catch (e) {}
            }
            return { ok: true, typed: true, submitted: submitted, element: desc, url: location.href };
        }
        function doScroll() {
            const amount = Number(opts.amount || 600);
            const dir = String(opts.direction || '').toLowerCase();
            let y;
            if (typeof opts.y === 'number' && Number.isFinite(opts.y)) y = Math.max(0, opts.y);
            else if (dir === 'top') y = 0;
            else if (dir === 'bottom') y = document.documentElement.scrollHeight;
            else if (dir === 'up') y = Math.max(0, (window.scrollY || 0) - Math.abs(amount || 600));
            else y = (window.scrollY || 0) + Math.abs(amount || 600);
            window.scrollTo({ top: y, behavior: 'auto' });
            return { ok: true, scrollY: Math.round(window.scrollY || 0), url: location.href };
        }
        switch (mode) {
            case 'snapshot': return doSnapshot();
            case 'find': return doFind();
            case 'click': return doClick();
            case 'type': return doType();
            case 'scroll': return doScroll();
            default: return { ok: false, error: 'unknown mode: ' + mode };
        }


    })();`;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { buildMcpPageScript };
if (typeof window !== 'undefined') window.buildMcpPageScript = buildMcpPageScript;
