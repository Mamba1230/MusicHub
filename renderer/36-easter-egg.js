// ============================================================
// renderer/36-easter-egg.js — Пасхалка (клик по версии)
// Часть бывшего renderer.js (строки 15034–15357 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПАСХАЛКА — клик по версии
// ============================================================
// ============================================================
// ПАСХАЛКА — клик по версии
// ============================================================
(function initEasterEgg() {
    const REQUIRED_CLICKS = 10;
    const COOLDOWN_MS = 2 * 60 * 60 * 1000; // 2 часа
    const LOCK_MS = 3000;
    const COOLDOWN_KEY = 'easterEggLastOpened';
    const TIME_API = 'https://young-tooth-0eb6.mawba-1230.workers.dev/';

    let clickCount = 0;
    let clickResetTimer = null;
    let eggOpen = false;
    let serverTimeOffset = 0;
    let serverTimeReady = false;

    // --- СЕРВЕРНОЕ ВРЕМЯ ---
    async function fetchServerTime() {
        try {
            const t0 = Date.now();
            const resp = await fetch(TIME_API, { cache: 'no-store' });
            if (!resp.ok) throw new Error();
            const data = await resp.json();
            const t1 = Date.now();
            if (!data || typeof data.time !== 'number') throw new Error();
            serverTimeOffset = data.time - (t0 + (t1 - t0) / 2);
            serverTimeReady = true;
        } catch (e) {
            serverTimeReady = false;
        }
    }
    fetchServerTime();
    setInterval(() => { if (!document.hidden) fetchServerTime(); }, 10 * 60 * 1000);

    function getNow() { return serverTimeReady ? Date.now() + serverTimeOffset : Date.now(); }

    // --- КУЛДАУН ---
    function isOnCooldown() {
        const last = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0');
        return (getNow() - last) < COOLDOWN_MS;
    }
    function setCooldown() { localStorage.setItem(COOLDOWN_KEY, getNow().toString()); }

    // --- 1 МАРТА ---
    function isFirstOfMarch() {
        const d = new Date(getNow());
        return d.getMonth() === 2 && d.getDate() === 1;
    }

    // --- 3D ТОРТ SVG ---
    const CAKE_SVG = `
        <svg class="cake-svg" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="cakeGlow" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stop-color="#ffd8e8" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#ffd8e8" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="layerBottom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffb3c6"/><stop offset="100%" stop-color="#a8405a"/>
                </linearGradient>
                <linearGradient id="layerMiddle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffd8a8"/><stop offset="100%" stop-color="#c98a3a"/>
                </linearGradient>
                <linearGradient id="layerTop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#c9a0ff"/><stop offset="100%" stop-color="#6a3fb8"/>
                </linearGradient>
                <linearGradient id="icing" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fff6fa"/><stop offset="100%" stop-color="#e0b8c8"/>
                </linearGradient>
                <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7a4e2b"/><stop offset="100%" stop-color="#3a220e"/>
                </linearGradient>
                <radialGradient id="flameGlow">
                    <stop offset="0%" stop-color="#ffcc00" stop-opacity="0.8"/><stop offset="100%" stop-color="#ffcc00" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="160" cy="170" r="140" fill="url(#cakeGlow)"/>
            <ellipse cx="160" cy="282" rx="130" ry="20" fill="rgba(0,0,0,0.5)"/>
            <ellipse cx="160" cy="272" rx="125" ry="20" fill="url(#plate)"/>
            <ellipse cx="160" cy="265" rx="125" ry="20" fill="#9a6a44"/>
            <path d="M55 265 L55 210 Q55 200 65 200 L255 200 Q265 200 265 210 L265 265 Q265 275 255 275 L65 275 Q55 275 55 265 Z" fill="url(#layerBottom)"/>
            <path d="M60 210 Q60 205 65 205 L70 205 L70 270 Q60 270 60 265 Z" fill="rgba(255,255,255,0.18)"/>
            <path d="M55 220 Q90 235 130 220 Q160 210 190 220 Q230 235 265 220 L265 235 Q230 250 190 235 Q160 225 130 235 Q90 250 55 235 Z" fill="rgba(0,0,0,0.15)"/>
            <path d="M55 210 Q70 240 90 210 T125 210 T160 210 T195 210 T230 210 T265 210 L265 225 Q230 250 195 225 Q160 205 125 225 Q90 250 55 225 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="200" rx="105" ry="16" fill="#ffd8e8"/>
            <ellipse cx="160" cy="198" rx="100" ry="13" fill="#fff0f6"/>
            <path d="M90 200 L90 155 Q90 145 100 145 L220 145 Q230 145 230 155 L230 200 Z" fill="url(#layerMiddle)"/>
            <path d="M95 155 Q95 150 100 150 L105 150 L105 198 Q95 198 95 195 Z" fill="rgba(255,255,255,0.18)"/>
            <path d="M90 165 Q120 178 155 165 Q190 152 230 165 L230 178 Q190 190 155 178 Q120 190 90 178 Z" fill="rgba(0,0,0,0.15)"/>
            <path d="M90 155 Q110 180 130 155 T170 155 T210 155 T230 155 L230 168 Q210 192 190 168 Q170 148 150 168 Q130 192 110 168 Q90 155 90 168 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="145" rx="70" ry="11" fill="#ffe6c7"/>
            <ellipse cx="160" cy="143" rx="65" ry="9" fill="#fff5e0"/>
            <path d="M125 145 L125 105 Q125 98 132 98 L188 98 Q195 98 195 105 L195 145 Z" fill="url(#layerTop)"/>
            <path d="M128 105 Q128 102 132 102 L136 102 L136 143 Q128 143 128 140 Z" fill="rgba(255,255,255,0.22)"/>
            <path d="M125 115 Q145 124 165 115 Q185 106 195 115 L195 125 Q185 133 165 125 Q145 133 125 125 Z" fill="rgba(0,0,0,0.18)"/>
            <path d="M125 105 Q138 125 152 105 Q165 125 178 105 Q190 125 195 105 L195 115 Q185 135 170 115 Q160 105 150 115 Q138 135 125 115 Z" fill="url(#icing)"/>
            <ellipse cx="160" cy="98" rx="35" ry="7" fill="#e0c8ff"/>
            <ellipse cx="160" cy="96" rx="31" ry="5" fill="#f0e5ff"/>
            <ellipse cx="160" cy="97" rx="10" ry="3" fill="rgba(0,0,0,0.3)"/>
            <rect x="156" y="52" width="9" height="46" rx="3" fill="#ffe066"/>
            <rect x="156" y="52" width="3" height="46" rx="2" fill="#fff5b0"/>
            <rect x="162" y="52" width="3" height="46" rx="2" fill="#d4a800"/>
            <rect x="156" y="60" width="9" height="2" fill="#d4a800"/>
            <rect x="156" y="70" width="9" height="2" fill="#d4a800"/>
            <rect x="156" y="80" width="9" height="2" fill="#d4a800"/>
            <line x1="160.5" y1="52" x2="160.5" y2="44" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <circle cx="160.5" cy="38" r="30" fill="url(#flameGlow)"/>
            <g class="candle-flame" id="candleFlame">
                <path d="M160.5 20 Q168 30 168 38 Q168 46 160.5 48 Q153 46 153 38 Q153 30 160.5 20 Z" fill="#ff8800" opacity="0.9"/>
                <path d="M160.5 26 Q165 34 165 40 Q165 46 160.5 47 Q156 46 156 40 Q156 34 160.5 26 Z" fill="#ffcc00"/>
                <ellipse cx="160.5" cy="40" rx="3" ry="6" fill="#fff5b0"/>
            </g>
            <circle cx="95" cy="230" r="2.5" fill="#fff" opacity="0.8"/>
            <circle cx="220" cy="245" r="2" fill="#fff" opacity="0.7"/>
            <circle cx="130" cy="175" r="2" fill="#fff" opacity="0.8"/>
            <circle cx="190" cy="125" r="2" fill="#fff" opacity="0.7"/>
        </svg>
    `;

    // --- КОНФЕТИ ---
    function spawnConfetti(container, cx, cy, count = 150) {
        if (!container) return;
        const colors = ['#ff2a2a', '#ffcc00', '#1DB954', '#4ecdc4', '#ffb3c6', '#c9a0ff', '#ffffff'];
        for (let i = 0; i < count; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = cx + 'px';
            piece.style.top = cy + 'px';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            if (Math.random() > 0.6) piece.style.borderRadius = '50%';
            if (Math.random() > 0.7) piece.style.width = '6px';
            if (Math.random() > 0.7) piece.style.height = '20px';

            // Разлетаемся в стороны (dx) и ВВЕРХ (dy отрицательный)
            const dx = (Math.random() - 0.5) * window.innerWidth * 1.5;
            const dy = -(Math.random() * 0.6 + 0.4) * window.innerHeight; // от 40% до 100% высоты экрана ВВЕРХ
            
            const rot = (Math.random() - 0.5) * 1440;
            const dur = 1.5 + Math.random() * 1.5;

            piece.style.setProperty('--dx', dx + 'px');
            piece.style.setProperty('--dy', dy + 'px');
            piece.style.setProperty('--rot', rot + 'deg');
            piece.style.animationDuration = dur + 's';

            container.appendChild(piece);
            setTimeout(() => piece.remove(), dur * 1000 + 100);
        }
    }

    // --- КРАСНАЯ КНОПКА ---
    function openRedButtonEgg() {
        if (eggOpen) return;
        eggOpen = true;

        const overlay = document.createElement('div');
        overlay.id = 'easterEggOverlay';
        overlay.innerHTML = `
            <div id="easterEggConfettiBox"></div>
            <button id="easterEggButton"><div class="ring-inner"></div></button>
        `;
        document.body.appendChild(overlay);

        const btn = overlay.querySelector('#easterEggButton');
        const confettiBox = overlay.querySelector('#easterEggConfettiBox');
        let locked = false; // Больше нет блокировки

        requestAnimationFrame(() => {
            overlay.classList.add('open');
            setTimeout(() => btn.classList.add('shown'), 50);
        });

        // Клик по кнопке
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            setTimeout(() => spawnConfetti(confettiBox, cx, cy, 200), 80);

            setTimeout(() => {
                btn.classList.remove('shown');
                overlay.classList.remove('open');
                setTimeout(() => {
                    overlay.remove();
                    eggOpen = false;
                    setCooldown();
                }, 500);
            }, 1500);
        });
    }

    // --- ТОРТ ---
    function openCakeEgg() {
        if (eggOpen) return;
        eggOpen = true;

        const overlay = document.createElement('div');
        overlay.id = 'easterEggOverlay';
        document.body.appendChild(overlay);

        const cake = document.createElement('div');
        cake.id = 'easterEggCake';
        cake.innerHTML = CAKE_SVG;
        document.body.appendChild(cake);

        requestAnimationFrame(() => {
            overlay.classList.add('open');
            setTimeout(() => cake.classList.add('shown'), 50);
        });

        const flame = cake.querySelector('#candleFlame');

        setTimeout(() => {
            if (flame) flame.classList.add('dying');
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const smoke = document.createElement('div');
                    smoke.className = 'cake-smoke';
                    cake.appendChild(smoke);
                    setTimeout(() => smoke.remove(), 1500);
                }, i * 150);
            }
        }, 2000);

        setTimeout(() => {
            cake.classList.add('exploding');
            setTimeout(() => {
                const shard = document.createElement('div');
                shard.id = 'cakeShard';
                shard.innerHTML = `
                    <div style="width: 240px; height: 200px; background: radial-gradient(circle at 40% 35%, #ffd8e8, #c97090 60%, #8a3050 100%); border-radius: 30% 60% 50% 40%; box-shadow: 0 20px 60px rgba(255,100,150,0.7), inset 0 -20px 40px rgba(80,20,40,0.5), inset 0 20px 40px rgba(255,230,240,0.5); transform: rotate(25deg); position: relative; overflow: hidden;">
                        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 40%; background: linear-gradient(180deg, #fff6fa, #e0b8c8); border-radius: 30% 60% 0 0;"></div>
                        <div style="position: absolute; top: 40%; left: 0; width: 100%; height: 18%; background: linear-gradient(180deg, #ffd8a8, #c98a3a);"></div>
                        <div style="position: absolute; top: 6%; left: 20%; width: 50%; height: 8%; background: rgba(255,255,255,0.7); border-radius: 50%; filter: blur(3px);"></div>
                        <div style="position: absolute; bottom: 15%; right: 15%; width: 30px; height: 30px; background: #c9a0ff; border-radius: 50%;"></div>
                    </div>
                `;
                document.body.appendChild(shard);

                setTimeout(() => shard.classList.add('flying'), 30);
                setTimeout(() => shard.classList.add('covering'), 700);
                setTimeout(() => shard.classList.add('fading'), 1400);

                setTimeout(() => {
                    shard.remove();
                    cake.remove();
                    overlay.remove();
                    eggOpen = false;
                    setCooldown();
                }, 4200);
            }, 400);
        }, 2800);

        // !!! БОЛЬШЕ НЕТ КЛИКА ПО ФОНУ ДЛЯ ЗАКРЫТИЯ !!!
    }

    // --- КЛИК ПО ВЕРСИИ ---
    function onVersionClick() {
        if (eggOpen) return; // если уже открыто - не реагируем
        if (isOnCooldown()) return;

        const versionEl = document.getElementById('easterEggVersion');
        if (!versionEl) return;

        clickCount++;

        if (clickCount >= 7) versionEl.classList.add('warming');

        if (clickResetTimer) clearTimeout(clickResetTimer);
        clickResetTimer = setTimeout(() => {
            clickCount = 0;
            versionEl.classList.remove('warming');
        }, 3000);

        if (clickCount >= REQUIRED_CLICKS) {
            clickCount = 0;
            versionEl.classList.remove('warming');

            if (isFirstOfMarch()) openCakeEgg();
            else openRedButtonEgg();
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.body.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'easterEggVersion') onVersionClick();
        });
            document.getElementById('resetSettingsBtn')?.addEventListener('click', resetSettingsToDefaults);
    });

    window.easterEgg = {
        reset: () => { localStorage.removeItem(COOLDOWN_KEY); clickCount = 0; },
        forceRed: () => openRedButtonEgg(),
        forceCake: () => openCakeEgg(),
        status: () => ({ clicks: clickCount, onCooldown: isOnCooldown(), isMarchFirst: isFirstOfMarch() })
    };
})();
























