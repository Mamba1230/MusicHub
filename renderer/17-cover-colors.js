// ============================================================
// renderer/17-cover-colors.js — Обложка трека, цветовые утилиты, OBS-оверлей, кэш цветов, свой цвет фона
// Часть бывшего renderer.js (строки 7050–7685 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ОБЛОЖКА ТЕКУЩЕГО ТРЕКА И ЦВЕТОВЫЕ УТИЛИТЫ
//   • OBS Оверлей
//   • ОБЛОЖКА В MAIN И АВТО-ЦВЕТ
//   • КЭШ ЦВЕТОВ ОБЛОЖЕК
//   • ПРОСТОЙ ГРАДИЕНТ
//   • СВОЙ ЦВЕТ ФОНА (этап 4): два цвета, можно плавно переливать
// ============================================================
// ============================================================
// ОБЛОЖКА ТЕКУЩЕГО ТРЕКА И ЦВЕТОВЫЕ УТИЛИТЫ
// ============================================================

async function updateNowPlayingArtwork(url) {
    let container = document.getElementById('nowPlayingArtwork');
    if (!container) {
        container = document.createElement('div');
        container.id = 'nowPlayingArtwork';
        container.style.cssText = `
            position: fixed;
            bottom: 0px;
            right: 0px;
            width: 0px;
            height: 0px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            cursor: pointer;
            z-index: 1000;
            transition: transform 0.2s;
        `;
        container.onclick = () => {
            const img = container.querySelector('img');
            if (img && img.src) {
                const win = window.open();
                win.document.write(`<img src="${img.src}" style="max-width: 100%; background: #000;">`);
            }
        };
        document.body.appendChild(container);
    }
    
    container.innerHTML = `<img src="${url}" style="width: 100%; height: 100%; object-fit: cover;">`;
    container.style.display = 'block';
    container.style.transform = 'scale(0.9)';
    setTimeout(() => { container.style.transform = 'scale(1)'; }, 50);
    
    clearTimeout(window.artworkTimeout);
    window.artworkTimeout = setTimeout(() => {
        if (container) container.style.display = 'none';
    }, 5000);
}

let lastWindowsTrackKey = '';

function animateColorChange(fromColor, toColor, duration = 500) {
    return new Promise((resolve) => {
        // Парсим цвета
        const from = hexToRgb(fromColor);
        const to = hexToRgb(toColor);
        
        if (!from || !to) {
            document.documentElement.style.setProperty('--accent-color', toColor);
            resolve();
            return;
        }
        
        const startTime = performance.now();
        
        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(1, elapsed / duration);
            
            // Интерполяция
            const r = Math.floor(from.r + (to.r - from.r) * progress);
            const g = Math.floor(from.g + (to.g - from.g) * progress);
            const b = Math.floor(from.b + (to.b - from.b) * progress);
            const currentColor = `rgb(${r}, ${g}, ${b})`;
            
            document.documentElement.style.setProperty('--accent-color', currentColor);
            
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                document.documentElement.style.setProperty('--accent-color', toColor);
                resolve();
            }
        }
        
        requestAnimationFrame(step);
    });
}

// Конвертер HEX в RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// ===== OBS Оверлей =====
(function initOverlayCard() {
    const baseInput = document.getElementById('overlayUrlInput');
    const scaleSel  = document.getElementById('overlayScale');
    const posSel    = document.getElementById('overlayPos');
    const showInput = document.getElementById('overlayShow');
    const copyBtn   = document.getElementById('overlayCopyBtn');
    const openBtn   = document.getElementById('overlayOpenBtn');

    if (!baseInput) return; // секция не в DOM

    const BASE = 'http://127.0.0.1:3456/overlay';

    function buildUrl() {
        const params = new URLSearchParams();
        if (scaleSel.value) params.set('scale', scaleSel.value);
        if (posSel.value)   params.set('pos', posSel.value);
        if (showInput.value !== '' && Number(showInput.value) > 0) {
            params.set('show', showInput.value);
        }
        const qs = params.toString();
        return qs ? `${BASE}?${qs}` : BASE;
    }

    function refresh() {
        baseInput.value = buildUrl();
    }

    [scaleSel, posSel, showInput].forEach(el => {
        if (el) el.addEventListener('change', refresh);
    });
    if (showInput) showInput.addEventListener('input', refresh);

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            refresh();
            try {
                await navigator.clipboard.writeText(baseInput.value);
                const old = copyBtn.innerHTML;
                copyBtn.innerHTML = ic('check') + '<span>' + _t('js.skopirovano') + '</span>';
                setTimeout(() => { copyBtn.innerHTML = old; }, 1500);
            } catch (e) {
                // fallback
                baseInput.select();
                document.execCommand && document.execCommand('copy');
            }
        });
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            refresh();
            if (window.electronAPI && window.electronAPI.openExternal) {
                window.electronAPI.openExternal(baseInput.value);
            } else {
                window.open(baseInput.value, '_blank');
            }
        });
    }

    refresh();
})();

document.getElementById('openArtworkLinkBtn')?.addEventListener('click', () => {
    // Открываем страницу с обложкой (не картинку напрямую)
    const url = 'http://127.0.0.1:3456/';
    window.electronAPI.openExternal(url);
    showToast(_t('js.otkryto_v_brauzere'), 'info');
});

// Обновляем отображение ссылки
document.getElementById('artworkUrlDisplay').textContent = 'http://127.0.0.1:3456/';

// ============================================================
// ОБЛОЖКА В MAIN И АВТО-ЦВЕТ
// ============================================================

async function updateCurrentArtworkInMain() {
    const mediaInfo = await window.electronAPI.getMediaFromFiles();
    if (mediaInfo && mediaInfo.artwork_base64) {
        // Отправляем свежую обложку в main
        window.electronAPI.updateArtworkForTray(`data:image/jpeg;base64,${mediaInfo.artwork_base64}`);
    }
}

// ============================================================
// КЭШ ЦВЕТОВ ОБЛОЖЕК
// Ключ: артист|трек|сервис. Пишем ТОЛЬКО успешные извлечения:
// если обложка не загрузилась (сеть/CORS/битая картинка) — запись
// не создаём и не затираем существующую. Применение — только если
// включён «Авто-цвет из обложки» и/или «Цветной фон под обложку»
// (хотя бы один из них), как и задумано.
// ============================================================
const ARTWORK_COLOR_CACHE_KEY = 'artworkColorCache';
let _artworkColorCache = null;

function loadArtworkColorCache() {
    if (_artworkColorCache) return _artworkColorCache;
    try { _artworkColorCache = JSON.parse(localStorage.getItem(ARTWORK_COLOR_CACHE_KEY) || '{}') || {}; }
    catch (e) { _artworkColorCache = {}; }
    return _artworkColorCache;
}
function saveArtworkColorCache(cache) {
    try { localStorage.setItem(ARTWORK_COLOR_CACHE_KEY, JSON.stringify(cache)); } catch (e) {}
}
function currentCoverCacheKey() {
    const t = (currentMedia && currentMedia.title || '').trim().toLowerCase();
    const a = (currentMedia && currentMedia.artist || '').trim().toLowerCase();
    const svc = (document.querySelector('webview.active')?.id || '').toLowerCase();
    if (!t && !a) return '';
    return `${a}|${t}|${svc}`;
}
function getCachedArtworkColors() {
    const k = currentCoverCacheKey();
    return k ? (loadArtworkColorCache()[k] || null) : null;
}
function putCachedArtworkColors(accent, bg) {
    const k = currentCoverCacheKey();
    if (!k) return;
    const cache = loadArtworkColorCache();
    cache[k] = { accent: accent || null, bg: bg || null, ts: Date.now() };
    // Не даём кэшу разрастаться бесконечно: храним последние 500 треков
    const keys = Object.keys(cache);
    if (keys.length > 500) {
        keys.sort((x, y) => (cache[y].ts || 0) - (cache[x].ts || 0));
        keys.slice(500).forEach(x => delete cache[x]);
    }
    saveArtworkColorCache(cache);
}

// Функция получения доминирующего цвета из изображения
// Возвращает null при ошибке загрузки/чтения картинки (не подменяем
// результатом «сохранённый цвет», иначе кэш запишет мусор).
async function getDominantColorFromImage(imageUrl) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';

        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 32, 32);
            
            const imageData = ctx.getImageData(0, 0, 32, 32);
            const data = imageData.data;
            
            // Сначала проверяем, черно-белая ли обложка
            let isBlackWhite = true;
            let colorSamples = [];
            
            for (let i = 0; i < data.length; i += 40) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const diff = Math.abs(r - g) + Math.abs(g - b) + Math.abs(r - b);
                if (diff > 30) {
                    isBlackWhite = false;
                    break;
                }
                colorSamples.push((r + g + b) / 3);
            }
            
            // Если черно-белая обложка
            if (isBlackWhite) {
                // Находим среднюю яркость (не слишком темную)
                let avgBrightness = colorSamples.reduce((a, b) => a + b, 0) / colorSamples.length;
                // Берем яркость не ниже 100
                const targetBrightness = Math.max(avgBrightness, 120);
                // Возвращаем серый цвет
                const grayValue = Math.floor(targetBrightness);
                const hex = '#' + ((1 << 24) + (grayValue << 16) + (grayValue << 8) + grayValue).toString(16).slice(1);
                resolve(hex);
                return;
            }
            
            // Для цветных обложек - старая логика
            let bestColor = null;
            let bestScore = -1;
            
            for (let i = 0; i < data.length; i += 20) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                
                const brightness = (r + g + b) / 3;
                if (brightness < 30) continue;
                
                const avg = (r + g + b) / 3;
                const saturation = Math.abs(r - avg) + Math.abs(g - avg) + Math.abs(b - avg);
                
                let frequency = 1;
                for (let j = 0; j < data.length; j += 20) {
                    if (Math.abs(data[j] - r) < 30 && 
                        Math.abs(data[j+1] - g) < 30 && 
                        Math.abs(data[j+2] - b) < 30) {
                        frequency++;
                    }
                }
                
                let score = saturation * Math.sqrt(frequency) * (brightness / 100);
                
                if (r > g + 30 && r > b + 30) score *= 1.5;
                if (g > r + 30 && g > b + 30) score *= 1.5;
                if (b > r + 30 && b > g + 30) score *= 1.5;
                
                if (score > bestScore) {
                    bestScore = score;
                    bestColor = `rgb(${r}, ${g}, ${b})`;
                }
            }
            
            if (bestColor) {
                const rgb = bestColor.match(/\d+/g);
                const hex = '#' + ((1 << 24) + (parseInt(rgb[0]) << 16) + (parseInt(rgb[1]) << 8) + parseInt(rgb[2])).toString(16).slice(1);
                resolve(hex);
            } else {
                resolve(null); // картинка загрузилась, но цвет не определился
            }
        };

        img.onerror = () => resolve(null); // сеть/CORS/битая картинка — не успех
        img.src = imageUrl;
    });
}

// Авто-цвет из обложки
let autoColorEnabled = false;
let originalAccentColor = '#1DB954';

function loadAutoColorSetting() {
    autoColorEnabled = localStorage.getItem('autoColorFromArtwork') === 'true';
    const checkbox = document.getElementById('autoColorFromArtwork');
    if (checkbox) checkbox.checked = autoColorEnabled;
}

async function applyColorFromArtwork(artworkUrl) {
    if (!autoColorEnabled || !artworkUrl || artworkUrl === 'null') return;
    
    try {
        const color = await getDominantColorFromImage(artworkUrl);
        if (color && color !== '#000000') {
            changeAccentColor(color, true); // true = анимировать
        }
    } catch (err) {
        console.log('Ошибка получения цвета из обложки:', err);
    }
}

// Сохраняем оригинальный цвет при выключении
function resetToOriginalColor() {
    if (!autoColorEnabled) {
        // Возвращаем СОХРАНЕННЫЙ цвет пользователя
        const savedColor = localStorage.getItem('hubC') || '#1DB954';
        changeAccentColor(savedColor);
    }
}




document.getElementById('autoColorFromArtwork')?.addEventListener('change', async (e) => {
    autoColorEnabled = e.target.checked;
    localStorage.setItem('autoColorFromArtwork', autoColorEnabled);
    
    if (!autoColorEnabled) {
        // Возвращаем цвет пользователя
        const savedColor = localStorage.getItem('hubC') || '#1DB954';
        changeAccentColor(savedColor);
    } else {
        // Если включили - сразу применить цвет из текущей обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            const color = await getDominantColorFromImage(artwork);
            if (color) changeAccentColor(color);
        }
    }
});

function changeAccentColor(color) {
    document.documentElement.style.setProperty('--accent-color', color);
    localStorage.setItem('hubC', color);
    
    // Если авто-цвет выключен - сохраняем как пользовательский
    if (!autoColorEnabled) {
        localStorage.setItem('userAccentColor', color);
    }
    
}


// ========== ПРОСТОЙ ГРАДИЕНТ ==========
let simpleGradientEnabled = false;

function initSimpleGradient() {
    simpleGradientEnabled = localStorage.getItem('simpleGradientEnabled') === 'true';
    const checkbox = document.getElementById('simpleGradientCheckbox');
    if (checkbox) checkbox.checked = simpleGradientEnabled;
    
    // НЕ ПРИМЕНЯЕМ ГРАДИЕНТ ПРИ ЗАГРУЗКЕ, ТОЛЬКО ЕСЛИ ВКЛЮЧЕН
    if (simpleGradientEnabled) {
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            updateSimpleGradient(artwork);
        }
    } else {
        removeSimpleGradient();
    }
}

function applySimpleGradient(color) {
    if (!window.originalBodyBg) {
        window.originalBodyBg = document.body.style.background;
    }
    
    const darkColor = '#0a0a0a';
    animateGradient([color, darkColor], 800);
}

function removeSimpleGradient() {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    // Возвращаем стандартный темный фон (не #000000, а #0a0a0a)
    const theme = document.body.classList.contains('dark-theme') ? '#0a0a0a' : '#f5f5f5';
    document.body.style.background = theme;
}

async function getColorFromArtworkSimple(artworkUrl) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 30;
            canvas.height = 30;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 30, 30);

            const pixel = ctx.getImageData(15, 15, 1, 1).data;
            const r = Math.floor(pixel[0] * 0.5);
            const g = Math.floor(pixel[1] * 0.5);
            const b = Math.floor(pixel[2] * 0.5);

            resolve(`rgb(${r}, ${g}, ${b})`);
        };
        img.onerror = () => resolve(null); // ошибка загрузки — не успех, в кэш не пишем
        img.src = artworkUrl;
    });
}

async function updateSimpleGradient(artworkUrl) {
    if (typeof bgCustomActive === 'function' && bgCustomActive()) return;
    if (!simpleGradientEnabled || !artworkUrl || artworkUrl === 'null') return;
    
    const color = await getColorFromArtworkSimple(artworkUrl);
    
    // Добавляем fade эффект
    const bg = document.body;
    bg.style.transition = 'background 0.8s ease-in-out';
    bg.style.background = `radial-gradient(circle at 30% 40%, ${color}, #0a0a0a)`;
    
    // Сбрасываем transition
    setTimeout(() => {
        bg.style.transition = '';
    }, 800);
}



// Обработчик
document.getElementById('simpleGradientCheckbox')?.addEventListener('change', (e) => {
    simpleGradientEnabled = e.target.checked;
    localStorage.setItem('simpleGradientEnabled', simpleGradientEnabled);
    
    if (simpleGradientEnabled) {
        // Берем цвет из текущей обложки
        const artwork = document.getElementById('panelArtwork')?.src;
        if (artwork && artwork !== '') {
            updateSimpleGradient(artwork);
        } else {
            applySimpleGradient('#1DB954');
        }
    } else {
        removeSimpleGradient();
    }
});


// --accent-rgb нужен CSS, чтобы полупрозрачные подсветки (rgba) тоже брали акцентный цвет
(function syncAccentRgb() {
    const root = document.documentElement;
    let last = '';
    let ctx = null;
    function toRgb(c) {
        const m = /^#?([0-9a-f]{6})$/i.exec(c);
        if (m) { const n = parseInt(m[1], 16); return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`; }
        try {
            ctx = ctx || document.createElement('canvas').getContext('2d');
            ctx.fillStyle = '#000'; ctx.fillStyle = c;
            const v = ctx.fillStyle;
            const h = /^#([0-9a-f]{6})$/i.exec(v);
            if (h) { const n = parseInt(h[1], 16); return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`; }
            const r = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v);
            if (r) return `${r[1]}, ${r[2]}, ${r[3]}`;
        } catch (e) {}
        return null;
    }
    function update() {
        const c = root.style.getPropertyValue('--accent-color').trim() || getComputedStyle(root).getPropertyValue('--accent-color').trim();
        if (!c || c === last) return;
        last = c;
        const rgb = toRgb(c);
        if (rgb) root.style.setProperty('--accent-rgb', rgb);
    }
    update();
    new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['style'] });
    document.addEventListener('DOMContentLoaded', update);
})();

// ============================================================
// СВОЙ ЦВЕТ ФОНА (этап 4): два цвета, можно плавно переливать
// ============================================================
let _bgCustomOn = false;
let _bgRaf = null;
let _bgLastDraw = 0;

function bgCustomActive() { return _bgCustomOn; }

function _bgHex(c) {
    const m = /^#?([0-9a-f]{6})$/i.exec(c || '');
    if (!m) return [0, 0, 0];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function _bgMix(a, b, t) {
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)}, ${Math.round(a[1] + (b[1] - a[1]) * t)}, ${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}
function _bgSettings() {
    const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
    return {
        on: get('bgCustomEnabled', 'false') === 'true',
        a: get('bgColorA', '#1a1033'),
        b: get('bgColorB', '#0b2a3a'),
        anim: get('bgAnimated', 'true') === 'true',
        period: Math.min(60, Math.max(6, parseInt(get('bgPeriod', '14'), 10) || 14))
    };
}
function _bgPaint(cfg, t) {
    const A = _bgHex(cfg.a), B = _bgHex(cfg.b);
    // t 0..1: центр плавно идёт от A к B, край — от B к A
    document.body.style.background = `radial-gradient(circle at 30% 40%, ${_bgMix(A, B, t)}, ${_bgMix(B, A, t)})`;
}
function _bgStop() {
    if (_bgRaf) { cancelAnimationFrame(_bgRaf); _bgRaf = null; }
}
function applyCustomBackground() {
    _bgStop();
    const cfg = _bgSettings();
    _bgCustomOn = cfg.on;
    const opts = document.getElementById('bgCustomOptions');
    if (opts) opts.style.display = cfg.on ? '' : 'none';
    const periodRow = document.getElementById('bgPeriodRow');
    if (periodRow) periodRow.style.display = cfg.anim ? '' : 'none';

    if (!cfg.on) {
        document.body.style.transition = '';
        // Вернуть то, что было до включения (фон под обложку или обычный)
        if (typeof simpleGradientEnabled !== 'undefined' && simpleGradientEnabled) {
            const art = document.getElementById('panelArtwork')?.src;
            if (art && art !== '') { updateSimpleGradient(art); return; }
        }
        removeSimpleGradient();
        return;
    }

    document.body.style.transition = 'none';
    if (!cfg.anim) { _bgPaint(cfg, 0); return; }

    const lite = document.documentElement.classList.contains('mh-light-graphics');
    const start = performance.now();
    const frameGap = lite ? 120 : 40; // ~25 к/с, в облегчённом режиме реже
    function step(now) {
        if (!_bgCustomOn) return;
        if (!document.hidden && now - _bgLastDraw >= frameGap) {
            _bgLastDraw = now;
            // плавная синусоида 0..1 с заданным периодом
            const phase = ((now - start) / 1000) / cfg.period * Math.PI * 2;
            _bgPaint(cfg, (1 - Math.cos(phase)) / 2);
        }
        _bgRaf = requestAnimationFrame(step);
    }
    _bgRaf = requestAnimationFrame(step);
}

function initCustomBackground() {
    const cfg = _bgSettings();
    const chk = document.getElementById('bgCustomCheckbox');
    const ca = document.getElementById('bgColorA');
    const cb = document.getElementById('bgColorB');
    const an = document.getElementById('bgAnimCheckbox');
    const pr = document.getElementById('bgPeriod');
    const pv = document.getElementById('bgPeriodVal');
    if (chk) chk.checked = cfg.on;
    if (ca) ca.value = cfg.a;
    if (cb) cb.value = cfg.b;
    if (an) an.checked = cfg.anim;
    if (pr) pr.value = cfg.period;
    if (pv) pv.textContent = cfg.period + ' ' + _t('js.bg_sec');

    const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    if (!initCustomBackground._bound) {
        initCustomBackground._bound = true;
        chk?.addEventListener('change', () => { save('bgCustomEnabled', chk.checked); applyCustomBackground(); });
        ca?.addEventListener('input', () => { save('bgColorA', ca.value); applyCustomBackground(); });
        cb?.addEventListener('input', () => { save('bgColorB', cb.value); applyCustomBackground(); });
        an?.addEventListener('change', () => { save('bgAnimated', an.checked); applyCustomBackground(); });
        pr?.addEventListener('input', () => {
            if (pv) pv.textContent = pr.value + ' ' + _t('js.bg_sec');
            save('bgPeriod', pr.value);
            applyCustomBackground();
        });
    }
    applyCustomBackground();
}


function updateUrlBarForHomePage() {
    const urlText = document.getElementById('urlText');
    const urlFavicon = document.getElementById('urlFavicon');
    
    if (urlText) {
        urlText.innerHTML = '<span class="url-domain"><i class="ic ic-home"></i>Home</span><span class="url-path"></span>';
    }
    if (urlFavicon) {
        urlFavicon.style.display = 'none';
    }
    
    // Устанавливаем специальный URL для копирования
    window.currentUrl = 'musichub://home';
}



