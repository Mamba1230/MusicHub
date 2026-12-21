// standby.js — РЕЖИМ ОЖИДАНИЯ
// Подключается в index.html ПОСЛЕ скриптов renderer/*.js (использует его глобальные
// переменные: isMediaPlaying, isFullscreen, startVisualizer).
//
// Как работает:
//  • Вход: автоматически (курсор вне окна дольше N сек / бездействие мыши),
//    либо вручную из настроек или консоли: MusicHubStandby.toggle().
//  • Курсор вернулся в окно -> приложение НЕ просыпается сразу, а открывает
//    «зону раскрытия» вокруг мыши. Ушла из окна -> зона закрывается.
//  • Проснуться: подержать мышь в окне дольше N сек, потрясти ею
//    (влево-вправо / вверх-вниз) или кликнуть.
//  • Звук пропал (пауза, смена трека) — визуализация и строка названия сразу
//    исчезают; звук вернулся — проявляются с небольшой задержкой (опция).
//  • Клики по сервису (webview) проходят сквозь режим ожидания и не будят.
//    Клик по самому приложению (сайдбар и т.п.) — будит.
//  • Мышь над webview и вне окна страница не видит, поэтому main.js
//    опрашивает курсор (IPC standby-watch / standby-cursor).

(function () {
    'use strict';

    // ---------- Настройки ----------
    const LS_KEYS = {
        enabled: 'standbyEnabled',
        onlyPlaying: 'standbyOnlyPlaying',
        delay: 'standbyDelay',
        idleEnabled: 'standbyIdleEnabled',
        idleDelay: 'standbyIdleDelay',
        peek: 'standbyPeek',
        wakeDelay: 'standbyWakeDelay',
        shake: 'standbyShake',
        ticker: 'standbyTicker',
        fog: 'standbyFog'
    };

    const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
    const lsSet = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const num = (v, def) => { const n = parseFloat(v); return Number.isFinite(n) ? n : def; };

    const cfg = {
        enabled: lsGet(LS_KEYS.enabled, 'true') !== 'false',
        onlyPlaying: lsGet(LS_KEYS.onlyPlaying, 'true') !== 'false',
        delay: clamp(num(lsGet(LS_KEYS.delay, '8'), 8), 2, 600),
        idleEnabled: lsGet(LS_KEYS.idleEnabled, 'false') === 'true',
        idleDelay: clamp(num(lsGet(LS_KEYS.idleDelay, '45'), 45), 5, 3600),
        peek: lsGet(LS_KEYS.peek, 'true') !== 'false',
        wakeDelay: clamp(num(lsGet(LS_KEYS.wakeDelay, '5'), 5), 0, 600),   // 0 = не просыпаться по времени
        shake: lsGet(LS_KEYS.shake, 'true') !== 'false',
        ticker: lsGet(LS_KEYS.ticker, 'true') !== 'false',
        fog: lsGet(LS_KEYS.fog, 'true') !== 'false'
    };

    // ---------- Состояние ----------
    const body = document.body;
    let active = false;          // режим ожидания включён
    let manual = false;          // включён вручную (дольше «не будим» от движения)
    let enteredAt = 0;
    let movedSum = 0;            // для режима без зоны раскрытия
    let lastMoveAt = Date.now(); // последняя активность пользователя
    let outsideSince = null;     // когда курсор вышел за окно (null — внутри)
    let lastInside = true;
    let leaveTimer = null;
    let resizeTimer = null;
    let veil = null, vignette = null, ticker = null, tickerTrack = null;

    const EXIT_MS = 2400;        // сколько живёт класс standby-leaving

    // Зона раскрытия
    let peek = false;            // зона сейчас открыта
    let peekSince = null;
    let webviewUsed = false;     // кликали / крутили колесо в webview — по времени не будим
    let peekRadius = 0;          // текущий радиус (плавно меняется)
    let peekRadiusTarget = 0;
    let peekRaf = null;
    const cursor = { x: 0, y: 0 };       // куда смотрит мышь
    const zone = { x: 0, y: 0 };         // где сейчас центр зоны (догоняет мышь)
    let zoneItems = [];                  // [{ el, cx, cy }]
    let veilRect = null;
    const shake = { lx: null, ly: null, x: { dir: 0, run: 0 }, y: { dir: 0, run: 0 }, hits: [] };

    // Трек и «тишина»
    let trackKey = null;
    let track = { artist: '', title: '' };
    let mediaPlaying = false;
    let fogged = false;          // визуализация и строка сейчас спрятаны
    let fogTimer = null;
    let soundSince = null;       // с какого момента звук идёт без перерыва
    let quietAt = 0;             // когда последний раз было тихо
    let tickerDirty = false;     // трек сменился — перед показом пустить строку заново
    const SILENCE_HIDE_MS = 350;      // столько тишины — прячем
    const SOUND_SHOW_MS = 700;        // столько звук играет — показываем
    const STREAM_GIVE_UP_MS = 10000;  // «играет», а в потоке тишина так долго — потоку не верим

    // ---------- Слои поверх webview ----------
    function ensureLayers() {
        if (veil) return;
        const host = document.querySelector('.app-container');
        if (!host) return;

        veil = document.createElement('div');
        veil.id = 'standbyVeil';
        vignette = document.createElement('div');
        vignette.id = 'standbyVeil-vignette';
        ticker = document.createElement('div');
        ticker.id = 'standbyTicker';
        tickerTrack = document.createElement('div');
        tickerTrack.className = 'st-track';
        ticker.appendChild(tickerTrack);

        host.appendChild(veil);
        host.appendChild(vignette);
        host.appendChild(ticker);
        syncLeft();
    }

    // Слои начинаются сразу справа от сайдбара (его ширина настраивается)
    function syncLeft() {
        const sb = document.querySelector('.sidebar');
        if (sb) body.style.setProperty('--standby-left', sb.offsetWidth + 'px');
    }

    // ---------- Элементы, которые уходят / приходят по очереди ----------
    // URL-бар НЕ тегируем: в standby он должен оставаться скрытым
    // и не раскрываться курсором вместе с остальными элементами тайтлбара.
    function tagItems() {
        const groups = [
            ['top',  '#drag-region > *'],
            ['side', '.sidebar > .logo'],
            ['side', '#services-container > *'],
            ['side', '.sidebar > .util-btn']
        ];
        let i = 0;
        groups.forEach(([kind, sel]) => {
            document.querySelectorAll(sel).forEach(el => {
                if (el.classList && el.classList.contains('url-bar-container')) return;
                if (el.querySelector && el.querySelector('.url-bar-container')) return;
                el.dataset.sb = kind;
                el.style.setProperty('--i', i++);
            });
        });
    }

    function untagItems() {
        document.querySelectorAll('[data-sb]').forEach(el => {
            delete el.dataset.sb;
            el.style.removeProperty('--i');
            el.style.removeProperty('--peek');
        });
    }

    // ---------- Визуализатор ----------
    function vizElements() {
        return ['visualizer', 'gifOverlay']
            .map(id => document.getElementById(id))
            .filter(Boolean);
    }

    function restartViz() {
        try { if (typeof startVisualizer === 'function') startVisualizer(); } catch (e) { console.warn('standby: startVisualizer', e); }
    }

    // Подгоняем разрешение canvas под новую форму.
    // Вызывается при входе в standby, при resize окна и на rAF после FLIP —
    // поэтому визуализация всегда в масштабе текущего окна, без растянутого растра.
    function fitVizCanvas() {
        const c = document.getElementById('visualizer');
        if (!c) return;
        // offsetWidth/Height — размер из layout, без учёта transform анимации
        const w = Math.max(60, Math.round(c.offsetWidth || 150));
        const h = Math.max(60, Math.round(c.offsetHeight || 100));
        if (c.width !== w || c.height !== h) {
            c.width = w;
            c.height = h;
            restartViz();
        }
    }

    function resetVizCanvas() {
        const c = document.getElementById('visualizer');
        if (!c) return;
        c.width = 150;   // исходные значения из index.html
        c.height = 100;
        restartViz();
    }

    // FLIP: запоминаем где элемент был, меняем раскладку, плавно «переезжаем»
    function flip(els, mutate) {
        const first = els.map(el => el.getBoundingClientRect());
        mutate();
        els.forEach((el, i) => {
            const f = first[i];
            const l = el.getBoundingClientRect();
            if (!f.width || !f.height || !l.width || !l.height) return;
            if (el.animate) {
                el.animate(
                    [
                        { transformOrigin: '0 0', transform: `translate(${f.left - l.left}px, ${f.top - l.top}px) scale(${f.width / l.width}, ${f.height / l.height})` },
                        { transformOrigin: '0 0', transform: 'none' }
                    ],
                    { duration: 900, easing: 'cubic-bezier(.22, 1, .36, 1)' }
                );
            }
        });
    }

    // ---------- Когда авто-режим нельзя включать ----------
    function isShown(id) {
        const el = document.getElementById(id);
        return !!el && getComputedStyle(el).display !== 'none';
    }

    function autoBlocked() {
        if (cfg.onlyPlaying) {
            const playing = (typeof isMediaPlaying !== 'undefined') && isMediaPlaying;
            if (!playing) return true;
        }
        if (typeof isFullscreen !== 'undefined' && isFullscreen) return true;

        const settings = document.getElementById('settings-panel');
        if (settings && settings.classList.contains('visible')) return true;
        const chat = document.getElementById('chat-panel');
        if (chat && chat.classList.contains('open')) return true;
        const onb = document.getElementById('onboarding');
        if (onb && onb.classList.contains('visible')) return true;
        if (document.getElementById('splashScreen')) return true;
        if (isShown('premiumModal') || isShown('apiHelpModal') || isShown('authModal')) return true;

        const ae = document.activeElement;
        if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable)) return true;

        return false;
    }

    // ============================================================
    // ЗОНА РАСКРЫТИЯ
    // ============================================================
    function zoneRadius() {
        return clamp(Math.min(window.innerWidth, window.innerHeight) * 0.34, 150, 260);
    }

    function cacheZoneItems() {
        veilRect = veil ? veil.getBoundingClientRect() : null;
        zoneItems = Array.from(document.querySelectorAll('[data-sb]')).map(el => {
            const r = el.getBoundingClientRect();
            return { el, cx: r.left + r.width / 2, cy: r.top + r.height / 2, v: 0 };
        });
    }

    function startPeek(x, y) {
        peek = true;
        peekSince = Date.now();
        webviewUsed = false;
        cursor.x = zone.x = x;
        cursor.y = zone.y = y;
        resetShake();
        cacheZoneItems();
        peekRadiusTarget = zoneRadius();
        body.classList.add('standby-peeked', 'standby-peeking');
        runPeekLoop();
    }

    function endPeek() {
        if (!peek) return;
        peek = false;
        peekSince = null;
        resetShake();
        peekRadiusTarget = 0;
        body.classList.remove('standby-peeking');
        runPeekLoop();
    }

    function runPeekLoop() {
        if (peekRaf) return;
        peekRaf = requestAnimationFrame(peekFrame);
    }

    function peekFrame() {
        peekRaf = null;

        // Центр зоны плавно догоняет курсор, радиус плавно растёт/сжимается
        zone.x += (cursor.x - zone.x) * 0.22;
        zone.y += (cursor.y - zone.y) * 0.22;
        peekRadius += (peekRadiusTarget - peekRadius) * 0.1;
        if (Math.abs(peekRadiusTarget - peekRadius) < 0.6) peekRadius = peekRadiusTarget;

        if (veilRect) {
            const vx = (zone.x - veilRect.left) + 'px';
            const vy = (zone.y - veilRect.top) + 'px';
            const pr = peekRadius + 'px';
            [veil, vignette].forEach(el => {
                if (!el) return;
                el.style.setProperty('--vx', vx);
                el.style.setProperty('--vy', vy);
                el.style.setProperty('--pr', pr);
            });
        }

        // Элементы интерфейса проявляются, когда зона их касается
        const R = peekRadius;
        for (const it of zoneItems) {
            const d = Math.hypot(it.cx - zone.x, it.cy - zone.y);
            let v = R > 1 ? 1 - (d - R * 0.62) / (R * 0.38) : 0;
            v = clamp(v, 0, 1);
            if (Math.abs(v - it.v) > 0.02) {
                it.v = v;
                it.el.style.setProperty('--peek', v.toFixed(2));
            }
        }

        const moving = peek || peekRadius !== peekRadiusTarget;
        if (moving) runPeekLoop();
    }

    function resetPeekVisuals() {
        peekRadius = 0;
        peekRadiusTarget = 0;
        [veil, vignette].forEach(el => {
            if (!el) return;
            el.style.setProperty('--pr', '0px');
            el.style.setProperty('--vx', '-999px');
            el.style.setProperty('--vy', '-999px');
        });
        zoneItems = [];
    }

    // «Встряска»: несколько резких разворотов мыши подряд
    function resetShake() {
        shake.lx = shake.ly = null;
        shake.x.dir = shake.y.dir = 0;
        shake.x.run = shake.y.run = 0;
        shake.hits.length = 0;
    }

    function trackShake(x, y) {
        if (!cfg.shake) return;
        if (shake.lx === null) { shake.lx = x; shake.ly = y; return; }
        const now = Date.now();
        const axes = [[shake.x, x - shake.lx], [shake.y, y - shake.ly]];
        shake.lx = x;
        shake.ly = y;

        for (const [st, d] of axes) {
            if (Math.abs(d) < 1) continue;
            const dir = d > 0 ? 1 : -1;
            if (st.dir === 0 || st.dir === dir) {
                st.dir = dir;
                st.run += Math.abs(d);
            } else {
                if (st.run >= 45) shake.hits.push(now);   // развернулись после размаха >=45px
                st.dir = dir;
                st.run = Math.abs(d);
            }
        }
        while (shake.hits.length && now - shake.hits[0] > 1300) shake.hits.shift();
        if (shake.hits.length >= 4) wakeUp();
    }

    // ============================================================
    // ВХОД / ВЫХОД
    // ============================================================
    function enter(reason) {
        if (active) return;
        ensureLayers();

        manual = reason === 'manual';
        if (manual) {
            // Ручной вход: убираем панели, чтобы не висели над «окошком»
            document.getElementById('settings-panel')?.classList.remove('visible');
            document.getElementById('chat-panel')?.classList.remove('open');
        }

        active = true;
        enteredAt = Date.now();
        movedSum = 0;
        clearTimeout(leaveTimer);
        body.classList.remove('standby-leaving');
        resetPeekVisuals();
        peek = false;
        peekSince = null;

        applyWatch();                // курсор нужен и при ручном входе
        syncLeft();
        tagItems();
        updateTickerLayout();
        body.classList.toggle('standby-ticker', cfg.ticker && !!track.title);
        restartTicker();

        flip(vizElements(), () => {
            body.classList.add('standby');
            fitVizCanvas();
        });
        startSoundWatch();
        document.dispatchEvent(new CustomEvent('standby:enter', { detail: { reason } }));
    }

    function wakeUp() { exit(); }

    function exit() {
        if (!active) return;
        active = false;
        applyWatch();

        // Зона раскрытия «разливается» на всё окно, пока приложение собирается
        peek = false;
        peekSince = null;
        resetShake();
        peekRadiusTarget = Math.hypot(window.innerWidth, window.innerHeight) * 1.1;
        if (veilRect === null && veil) veilRect = veil.getBoundingClientRect();
        if (!peekRadius) { zone.x = cursor.x; zone.y = cursor.y; }
        runPeekLoop();

        clearFog();
        tagItems(); // переиндексируем: сервисы могли перерисоваться
        body.classList.add('standby-leaving');
        flip(vizElements(), () => {
            body.classList.remove('standby', 'standby-peeking', 'standby-peeked', 'standby-ticker');
            resetVizCanvas();
        });

        // Сбрасываем счётчики, чтобы сразу не уйти обратно в ожидание
        lastMoveAt = Date.now();
        outsideSince = lastInside ? null : Date.now();

        clearTimeout(leaveTimer);
        leaveTimer = setTimeout(() => {
            body.classList.remove('standby-leaving');
            untagItems();
            tickerTrack && ticker.classList.remove('run');
            if (!active) resetPeekVisuals();
        }, EXIT_MS);

        document.dispatchEvent(new CustomEvent('standby:exit'));
    }

    function toggle() { active ? exit() : enter('manual'); }

    // ============================================================
    // РЕАКЦИЯ НА МЫШЬ
    // ============================================================
    function graceMs() { return manual ? 1500 : 600; }

    function onHostMouseMove(e) {
        if (Math.hypot(e.movementX || 0, e.movementY || 0) >= 1) lastMoveAt = Date.now();
    }

    // Движение внутри окна. Координаты шлёт main.js, поэтому работает и над webview.
    function onMoveInside(x, y, d) {
        if (!active || d <= 0) return;
        if (Date.now() - enteredAt < graceMs()) return;

        if (!cfg.peek) {                 // старое поведение: сразу просыпаемся
            movedSum += d;
            if (movedSum >= (manual ? 30 : 4)) exit();
            return;
        }

        cursor.x = x;
        cursor.y = y;
        if (!peek) startPeek(x, y);
        trackShake(x, y);
        runPeekLoop();
    }

    // Сюда доходят только клики по самому приложению: webview получает свои напрямую
    function onHostPointerDown() {
        lastMoveAt = Date.now();
        if (active && Date.now() - enteredAt > graceMs()) wakeUp();
    }

    function onWebviewInput() {
        lastMoveAt = Date.now();
        webviewUsed = true;
    }

    // События от main.js: курсор вообще (в т.ч. над webview и вне окна)
    function onCursor(d) {
        if (!d) return;
        lastInside = !!d.inside;

        if (!d.active) {            // окно скрыто / свёрнуто
            outsideSince = null;
            lastMoveAt = Date.now();
            endPeek();
            return;
        }
        if (d.inside) {
            outsideSince = null;
            if (d.dist >= 2) {
                lastMoveAt = Date.now();
                onMoveInside(d.x, d.y, d.dist);
            }
        } else {
            if (outsideSince === null) outsideSince = Date.now();
            webviewUsed = false;
            endPeek();              // курсор вышел из окна -> зона закрывается
        }
    }

    // Раз в секунду: условия авто-входа и «долгого удержания» мыши
    setInterval(() => {
        const now = Date.now();

        if (active) {
            if (peek && !webviewUsed && cfg.wakeDelay > 0 && peekSince && now - peekSince >= cfg.wakeDelay * 1000) wakeUp();
            return;
        }
        if (!cfg.enabled || autoBlocked()) return;

        if (outsideSince !== null) {
            if (now - outsideSince >= cfg.delay * 1000) enter('auto-outside');
        } else if (cfg.idleEnabled && now - lastMoveAt >= cfg.idleDelay * 1000) {
            enter('auto-idle');
        }
    }, 1000);

    // ============================================================
    // НАЗВАНИЕ ТРЕКА (бегущая строка)
    // ============================================================
    function buildItem() {
        const item = document.createElement('span');
        item.className = 'st-item';
        if (track.artist) {
            const a = document.createElement('span');
            a.className = 'st-artist';
            a.textContent = track.artist;
            item.appendChild(a);
            const s = document.createElement('span');
            s.className = 'st-sep';
            s.textContent = '—';
            item.appendChild(s);
        }
        const t = document.createElement('span');
        t.className = 'st-title';
        t.textContent = track.title;
        item.appendChild(t);
        return item;
    }

    // Считаем размеры и заполняем ленту так, чтобы круг был бесшовным
    function updateTickerLayout() {
        if (!ticker || !tickerTrack) return;
        tickerTrack.textContent = '';
        if (!track.title) return;

        const first = buildItem();
        tickerTrack.appendChild(first);
        const cycle = first.getBoundingClientRect().width || 400;
        const W = ticker.clientWidth || 800;
        const count = Math.ceil(W / cycle) + 2;
        for (let i = 1; i < count; i++) tickerTrack.appendChild(buildItem());

        const speed = 55; // px/сек
        ticker.style.setProperty('--st-w', W + 'px');
        ticker.style.setProperty('--st-cycle', cycle + 'px');
        ticker.style.setProperty('--st-intro', (W / speed).toFixed(2) + 's');
        ticker.style.setProperty('--st-loop', (cycle / speed).toFixed(2) + 's');
    }

    // Запуск строки заново. filled = false: выезжает справа и идёт по кругу,
    // filled = true: появляется уже заполненной (после тишины)
    function restartTicker(filled) {
        if (!ticker) return;
        ticker.classList.remove('run');
        ticker.classList.toggle('filled', !!filled);
        if (!cfg.ticker || !track.title) return;
        void ticker.offsetWidth;   // сброс анимации
        ticker.classList.add('run');
    }

    // ============================================================
    // ВИЗУАЛИЗАЦИЯ И СТРОКА СЛЕДУЮТ ЗА ЗВУКОМ
    // ============================================================
    // Главный признак — системный аудиопоток VolumeController (renderer/18-media-events-timeline.js: lastSoundAt).
    // Если потока нет (классический режим с микрофоном) — смотрим на play/pause системы.
    function soundNow() {
        const streamOk = typeof audioConnected !== 'undefined' && audioConnected && audioGotPackets;
        if (!streamOk) return mediaPlaying;
        const quiet = Date.now() - lastSoundAt;
        if (quiet < SILENCE_HIDE_MS) return true;
        return mediaPlaying && quiet > STREAM_GIVE_UP_MS;
    }

    function hideNow() {
        soundSince = null;
        if (fogged) return;
        fogged = true;
        body.classList.add('standby-fog');
    }

    function showNow() {
        if (!fogged) return;
        fogged = false;
        if (tickerDirty) {               // название новое — пересчитать и пустить справа
            tickerDirty = false;
            updateTickerLayout();
            restartTicker(true);
        }
        body.classList.remove('standby-fog');
    }

    function checkSound() {
        if (!cfg.fog) { showNow(); return; }
        const now = Date.now();
        if (!soundNow()) {
            quietAt = now;
            hideNow();
            return;
        }
        if (soundSince === null) soundSince = now;
        if (fogged && now - soundSince >= SOUND_SHOW_MS) showNow();
    }

    function startSoundWatch() {
        clearInterval(fogTimer);
        soundSince = null;
        tickerDirty = false;
        if (cfg.fog && !soundNow()) { hideNow(); tickerDirty = true; }
        else { fogged = false; body.classList.remove('standby-fog'); }
        fogTimer = setInterval(checkSound, 80);
    }

    function clearFog() {
        clearInterval(fogTimer);
        fogTimer = null;
        fogged = false;
        soundSince = null;
        body.classList.remove('standby-fog');
    }

    function onTrackChanged() {
        if (!active) return;
        body.classList.toggle('standby-ticker', cfg.ticker && !!track.title);
        // Треки без паузы между ними: всё равно коротко прячем, чтобы сменить название.
        // Если тишина только что была, второй раз не мигаем.
        if (cfg.fog && !fogged && Date.now() - quietAt > 3000) hideNow();
        if (fogged) {
            tickerDirty = true;
        } else {
            updateTickerLayout();
            restartTicker(true);
        }
    }

    function onMediaInfo(m) {
        if (!m) return;
        mediaPlaying = !!m.is_playing;
        const title = String(m.title || '').trim();
        const artist = String(m.artist || '').trim();
        if (!title) return;

        const key = artist + '\u0001' + title;
        if (key === trackKey) return;

        const first = trackKey === null;
        trackKey = key;
        track = { artist, title };
        if (first) { updateTickerLayout(); return; }
        onTrackChanged();
    }

    function onMediaClear() {
        mediaPlaying = false;
    }

    // ---------- Опрос курсора в main (включаем только когда нужен) ----------
    function applyWatch() {
        try { window.electronAPI?.standbyWatch?.(cfg.enabled || active); } catch (e) {}
        if (!cfg.enabled) outsideSince = null;
    }

    // ---------- Настройки в UI ----------
    function bindSettings() {
        const $ = id => document.getElementById(id);

        const bindCheck = (id, key, after) => {
            const el = $(id);
            if (!el) return;
            el.checked = cfg[key];
            el.addEventListener('change', () => {
                cfg[key] = el.checked;
                lsSet(LS_KEYS[key], cfg[key]);
                if (after) after();
            });
        };
        const bindNumber = (id, key, min, max, def) => {
            const el = $(id);
            if (!el) return;
            el.value = cfg[key];
            el.addEventListener('change', () => {
                cfg[key] = clamp(num(el.value, def), min, max);
                el.value = cfg[key];
                lsSet(LS_KEYS[key], cfg[key]);
            });
        };

        bindCheck('standbyEnabled', 'enabled', applyWatch);
        bindCheck('standbyOnlyPlaying', 'onlyPlaying');
        bindCheck('standbyIdleEnabled', 'idleEnabled', () => { lastMoveAt = Date.now(); });
        bindCheck('standbyPeek', 'peek');
        bindCheck('standbyShake', 'shake');
        bindCheck('standbyTicker', 'ticker', () => {
            if (active) body.classList.toggle('standby-ticker', cfg.ticker && !!track.title);
            restartTicker();
        });
        bindCheck('standbyFog', 'fog', () => { if (!cfg.fog) clearFog(); });

        bindNumber('standbyDelay', 'delay', 2, 600, 8);
        bindNumber('standbyIdleDelay', 'idleDelay', 5, 3600, 45);
        bindNumber('standbyWakeDelay', 'wakeDelay', 0, 600, 5);

        $('standbyTestBtn')?.addEventListener('click', () => {
            document.getElementById('settings-panel')?.classList.remove('visible');
            setTimeout(() => enter('manual'), 350);
        });
    }

    // ---------- Инициализация ----------
    function init() {
        ensureLayers();
        bindSettings();

        document.addEventListener('mousemove', onHostMouseMove, true);
        document.addEventListener('mousedown', onHostPointerDown, true);
        document.addEventListener('wheel', onHostPointerDown, { capture: true, passive: true });
        document.addEventListener('touchstart', onHostPointerDown, { capture: true, passive: true });
        document.addEventListener('keydown', () => { lastMoveAt = Date.now(); }, true);

        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (!active) return;
                syncLeft();
                fitVizCanvas();
                updateTickerLayout();
                if (peek) { cacheZoneItems(); peekRadiusTarget = zoneRadius(); }
            }, 200);
        });

        const api = window.electronAPI;
        if (api?.onStandbyCursor) api.onStandbyCursor(onCursor);
        if (api?.onStandbyWebviewInput) api.onStandbyWebviewInput(onWebviewInput);
        if (api?.onMediaInfo) api.onMediaInfo(onMediaInfo);
        if (api?.onMediaClear) api.onMediaClear(onMediaClear);
        // текущий трек на момент запуска
        api?.getMediaFromFiles?.().then(m => { if (m) onMediaInfo(m); }).catch(() => {});

        applyWatch();

        // Для консоли / плагинов
        window.MusicHubStandby = {
            enter: () => enter('manual'),
            exit,
            toggle,
            isActive: () => active,
            isPeeking: () => peek,
            isFogged: () => fogged,
            config: cfg
        };
        console.log('💤 Режим ожидания готов');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();