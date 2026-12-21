// ============================================================
// renderer/05-audio-visualizer.js — Аудио-устройство и визуализация
// Часть бывшего renderer.js (строки 1672–2623 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • АУДИО-УСТРОЙСТВО И ВИЗУАЛИЗАЦИЯ
// ============================================================
// ============================================================
// АУДИО-УСТРОЙСТВО И ВИЗУАЛИЗАЦИЯ
// ============================================================

async function selectAudioDevice(deviceId) {
    // Если мы в Modern-режиме – полностью игнорируем выбор микрофона
    if (audioMode !== 0) return;

    try {
        if (!deviceId) {
            useFakeVisualizer = true;
            if (analyser) analyser = null;
            startVisualizer();
            updateAudioStatus();
            return;
        }

        // Сохраняем только в localStorage
        localStorage.setItem('selectedMicDeviceId', deviceId);

        // НЕ отправляем fetch – конфиг обновляется только при смене режима

        // Создаём поток из микрофона
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                deviceId: { exact: deviceId },
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });

        if (!modernAudioCtx) {
            modernAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        const micAnalyser = modernAudioCtx.createAnalyser();
        micAnalyser.fftSize = 1024;
        micAnalyser.smoothingTimeConstant = 0.4;
        const source = modernAudioCtx.createMediaStreamSource(stream);
        source.connect(micAnalyser);

        analyser = micAnalyser;
        useFakeVisualizer = false;
        startVisualizer();
        updateAudioStatus();

    } catch (err) {
        console.error('❌ Ошибка выбора микрофона:', err);
        useFakeVisualizer = true;
        analyser = null;
        startVisualizer();
    }
}

         
        function initTitlebarEqualizer() {
            const eqBars = document.querySelectorAll('.eq-bar');
            function updateEq() {
                // Режим ожидания: эквалайзер скрыт, не тратим кадры
                if (document.body.classList.contains('standby')) {
                    setTimeout(updateEq, 400);
                    return;
                }
                if(analyser && !useFakeVisualizer && eqBars.length) {
                    const data = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(data);
                    for(let i = 0; i < eqBars.length; i++) {
                        const height = (data[i * 4] / 255) * 20;
                        eqBars[i].style.height = Math.max(3, height) + 'px';
                    }
                } else {
                    for(let i = 0; i < eqBars.length; i++) {
                        const height = Math.sin(Date.now() * 0.005 + i) * 10 + 12;
                        eqBars[i].style.height = Math.max(3, height) + 'px';
                    }
                }
                requestAnimationFrame(updateEq);
            }
            updateEq();
        }

         
function drawVisualization(ctx, width, height, accentColor, dataArray, isFullscreenMode = false) {
    const sensitivity = vizSensitivity * (isFullscreenMode ? 1.5 : 1);
    const time = Date.now() * 0.005;
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 2 - 20;

    if (currentVizMode !== 'gif') {
        const gifOverlay = document.getElementById('gifOverlay');
        if (gifOverlay) gifOverlay.style.display = 'none';
    }

    let avgVolume = 0.5;
    if (dataArray) {
        let sum = 0;
        for (let i = 0; i < Math.min(dataArray.length, 64); i++) sum += dataArray[i];
        avgVolume = (sum / 64 / 255) * sensitivity;
        avgVolume = Math.min(1, Math.max(0.1, avgVolume));
    } else {
        avgVolume = (Math.sin(time) * 0.5 + 0.5) * sensitivity;
    }

    // Функция для получения hue из акцентного цвета (приблизительно)
    function getHueFromAccent() {
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else if (accentColor.startsWith('rgb')) {
            const match = accentColor.match(/\d+/g);
            r = parseInt(match[0]); g = parseInt(match[1]); b = parseInt(match[2]);
        } else {
            return 120;
        }
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let hue = 0;
        if (max === min) hue = 0;
        else if (max === r) hue = 60 * ((g - b) / (max - min));
        else if (max === g) hue = 60 * (2 + (b - r) / (max - min));
        else hue = 60 * (4 + (r - g) / (max - min));
        if (hue < 0) hue += 360;
        return hue;
    }
    const baseHue = getHueFromAccent();

    switch(currentVizMode) {
        case 'gif':
            const gifOverlay = document.getElementById('gifOverlay');
            if (!currentGifUrl || !gifOverlay.src || currentGifUrl === 'undefined') {
                ctx.fillStyle = accentColor;
                ctx.font = '12px monospace';
                ctx.fillText(_t('js.vyberite_gif_v_nastroykah'), 10, 30);
                if (gifOverlay) gifOverlay.style.display = 'none';
                break;
            }
            gifOverlay.style.display = 'block';
            let gifIntensity = 0.5;
            if (dataArray) {
                let sum = 0;
                for (let i = 0; i < Math.min(dataArray.length, 32); i++) sum += dataArray[i];
                gifIntensity = Math.min(1, Math.max(0.05, (sum / 32 / 255) * sensitivity));
            } else {
                gifIntensity = (Math.sin(time) * 0.5 + 0.5) * sensitivity;
            }
            let scale, rotation, opacity;
            if (gifIntensity < 0.05) { scale = 0.02; opacity = 0.02; rotation = 0; }
            else {
                let t = (gifIntensity - 0.05) / 0.95;
                scale = 0.02 + Math.pow(t, 0.6) * 0.98; // максимум ~1.0
                rotation = (gifIntensity - 0.5) * 2.5;
                opacity = 0.05 + Math.pow(t, 0.7) * 0.9;
            }
            gifOverlay.style.transform = `scale(${scale}) rotate(${rotation}rad)`;
            gifOverlay.style.filter = `drop-shadow(0 0 ${gifIntensity * 30}px ${accentColor})`;
            gifOverlay.style.opacity = opacity;
            ctx.clearRect(0, 0, width, height);
            break;

case 'galaxy':
    const galaxyStars = isFullscreenMode ? 200 : 100;
    for (let i = 0; i < galaxyStars; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
        const angle = i * 137.5 * Math.PI / 180;
        const radius = (maxRadius * 0.3) + intensity * maxRadius * 0.7;
        const x = centerX + Math.cos(angle + time) * radius;
        const y = centerY + Math.sin(angle + time) * radius;
        const size = 1 + intensity * 3;
        ctx.beginPath();
        // Просто используем accentColor как в других визуализациях
        ctx.fillStyle = accentColor;
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    break;

case 'aurora':
    for (let i = 0; i < width; i += 3) {
        let intensity;
        if (dataArray) {
            const dataIndex = Math.floor((i / width) * dataArray.length);
            intensity = (dataArray[dataIndex] / 255) * sensitivity;
        } else {
            intensity = (Math.sin(time + i * 0.03) * 0.5 + 0.5) * sensitivity;
        }
        const waveY = centerY - (intensity * height * 0.4) + Math.sin(i * 0.03 + time * 2) * 20;
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(0, waveY - 20, 0, waveY + 20);
        // Просто используем accentColor с разной прозрачностью
        gradient.addColorStop(0, accentColor);
        gradient.addColorStop(1, `rgba(0, 0, 0, 0.3)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(i, waveY - 15, 2, 30);
    }
    break;

case 'vortex':
    const vortexPoints = isFullscreenMode ? 360 : 180;
    for (let i = 0; i < vortexPoints; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 2 + i * 0.05) * 0.5 + 0.5) * sensitivity;
        const angle = (i / vortexPoints) * Math.PI * 2 + time * 2;
        const radius = maxRadius * (0.2 + intensity * 0.8);
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        // Смешиваем акцентный цвет с чёрным в зависимости от радиуса
        const t = radius / maxRadius; // от 0 до 1
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else {
            r = 29; g = 185; b = 84;
        }
        const gradR = Math.floor(r * (1 - t) + 0 * t);
        const gradG = Math.floor(g * (1 - t) + 0 * t);
        const gradB = Math.floor(b * (1 - t) + 0 * t);
        ctx.beginPath();
        ctx.fillStyle = `rgb(${gradR}, ${gradG}, ${gradB})`;
        ctx.arc(x, y, 2 + intensity * 5, 0, Math.PI * 2);
        ctx.fill();
    }
    break;

case 'starburst':
    const rays = isFullscreenMode ? 48 : 32;
    for (let i = 0; i < rays; i++) {
        let intensity;
        if (dataArray) intensity = (dataArray[i % dataArray.length] / 255) * sensitivity;
        else intensity = (Math.sin(time * 3 + i) * 0.5 + 0.5) * sensitivity;
        const angle = (i / rays) * Math.PI * 2;
        const rayLength = maxRadius * (0.3 + intensity * 0.7);
        const x2 = centerX + Math.cos(angle) * rayLength;
        const y2 = centerY + Math.sin(angle) * rayLength;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x2, y2);
        
        // Создаём тёмный оттенок акцентного цвета
        let r, g, b;
        if (accentColor.startsWith('#')) {
            r = parseInt(accentColor.slice(1,3), 16);
            g = parseInt(accentColor.slice(3,5), 16);
            b = parseInt(accentColor.slice(5,7), 16);
        } else if (accentColor.startsWith('rgb')) {
            const match = accentColor.match(/\d+/g);
            r = parseInt(match[0]); g = parseInt(match[1]); b = parseInt(match[2]);
        } else {
            r = 29; g = 185; b = 84;
        }
        const darkAccent = `rgba(${Math.floor(r * 0.3)}, ${Math.floor(g * 0.3)}, ${Math.floor(b * 0.3)}, 0.9)`;
        
        const grad = ctx.createLinearGradient(centerX, centerY, x2, y2);
        grad.addColorStop(0, accentColor);
        grad.addColorStop(1, darkAccent);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2 + intensity * 8;
        ctx.stroke();
    }
    break;

        case 'bars':
            const barCount = isFullscreenMode ? 48 : 16;
            const barWidth = width / barCount;
            for (let i = 0; i < barCount; i++) {
                let value;
                if (dataArray) {
                    const dataIndex = Math.floor((i / barCount) * dataArray.length);
                    value = (dataArray[dataIndex] / 255) * height * sensitivity;
                } else {
                    value = (Math.sin(time + i * 0.3) * 0.5 + 0.5) * height * sensitivity;
                }
                const barHeight = Math.min(height - 10, Math.max(3, value));
                const x = i * barWidth;
                const y = height - barHeight;
                ctx.fillStyle = accentColor;
                ctx.shadowBlur = isFullscreenMode ? 15 : 5;
                ctx.fillRect(x, y, barWidth - 1, barHeight);
            }
            break;

        case 'wave':
            ctx.beginPath();
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = isFullscreenMode ? 3 : 2;
            if (dataArray) {
                for (let i = 0; i < dataArray.length; i += 2) {
                    const x = (i / dataArray.length) * width;
                    const y = height / 2 + (dataArray[i] / 255 - 0.5) * height * sensitivity;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
            } else {
                for (let i = 0; i < width; i += 5) {
                    const y = height/2 + Math.sin(i * 0.05 + time) * (height * 0.3) * sensitivity;
                    if (i === 0) ctx.moveTo(i, y);
                    else ctx.lineTo(i, y);
                }
            }
            ctx.stroke();
            break;

        case 'circle':
            ctx.beginPath();
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = isFullscreenMode ? 4 : 2;
            for (let i = 0; i < 32; i++) {
                let value;
                if (dataArray) value = dataArray[i * 2] / 255;
                else value = (Math.sin(time + i * 0.2) + 1) / 2;
                const angle = (i / 32) * Math.PI * 2;
                const radius = maxRadius * (0.3 + value * 0.7 * sensitivity);
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
            break;

        case 'dots':
            const dotCount = isFullscreenMode ? 16 : 8;
            for (let i = 0; i < dotCount; i++) {
                let value;
                if (dataArray) value = dataArray[i * 8] / 255;
                else value = (Math.sin(time + i) * 0.5 + 0.5);
                const x = isFullscreenMode ? 30 + (i * (width - 60) / dotCount) : 20 + (i * 15);
                const y = height / 2 + (dataArray ? 0 : Math.sin(time * 2 + i) * 10);
                ctx.beginPath();
                ctx.fillStyle = accentColor;
                ctx.arc(x, y, (isFullscreenMode ? 6 : 3) + value * (isFullscreenMode ? 15 : 8), 0, Math.PI * 2);
                ctx.fill();
            }
            break;

        case 'particles':
            const particleCount = isFullscreenMode ? 50 : 25;
            for (let i = 0; i < particleCount; i++) {
                let intensity;
                if (dataArray) {
                    const dataIndex = Math.floor((i / particleCount) * dataArray.length);
                    intensity = (dataArray[dataIndex] / 255) * sensitivity;
                } else {
                    intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
                }
                if (intensity > 0.1) {
                    const angle = (i / particleCount) * Math.PI * 2 + time;
                    const radius = 20 + intensity * 40;
                    const x = centerX + Math.cos(angle) * radius;
                    const y = centerY + Math.sin(angle) * radius;
                    ctx.beginPath();
                    ctx.fillStyle = accentColor;
                    ctx.arc(x, y, 2 + intensity * 6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            break;

        case 'radial':
            let avg = avgVolume;
            const pulseRadius = maxRadius * (0.3 + avg * 0.7);
            ctx.beginPath();
            ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(centerX, centerY, pulseRadius * 0.6, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 12; i++) {
                let intensity;
                if (dataArray) intensity = (dataArray[i * 4] / 255) * sensitivity;
                else intensity = (Math.sin(time * 2 + i) * 0.5 + 0.5) * sensitivity;
                const angle = (i / 12) * Math.PI * 2;
                const spokeLength = intensity * maxRadius * 0.5;
                const x1 = centerX + Math.cos(angle) * pulseRadius * 0.8;
                const y1 = centerY + Math.sin(angle) * pulseRadius * 0.8;
                const x2 = centerX + Math.cos(angle) * (pulseRadius + spokeLength);
                const y2 = centerY + Math.sin(angle) * (pulseRadius + spokeLength);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }
            break;

        default:
            // fallback на bars
            const fallbackBars = isFullscreenMode ? 32 : 12;
            const fw = width / fallbackBars;
            for (let i = 0; i < fallbackBars; i++) {
                let val = dataArray ? (dataArray[i*2] / 255) * height * sensitivity : (Math.sin(time + i) * 0.5 + 0.5) * height * sensitivity;
                ctx.fillStyle = accentColor;
                ctx.fillRect(i * fw, height - val, fw - 1, val);
            }
    }
    ctx.shadowBlur = 0;
}

        function startVisualizer() {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            
            const canvas = document.getElementById('visualizer');
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            function draw() {
                if (isFullscreen) return;
                ctx.clearRect(0, 0, width, height);
                const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
                
                if (analyser && !useFakeVisualizer) {
                    const dataArray = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(dataArray);
                    drawVisualization(ctx, width, height, accentColor, dataArray, false);
                } else {
                    drawVisualization(ctx, width, height, accentColor, null, false);
                }
                animationFrame = requestAnimationFrame(draw);
            }
            draw();
        }

        function stopAudioCapture() {
            if (mediaStream) {
                mediaStream.getTracks().forEach(t => t.stop());
                mediaStream = null;
            }
            if (source) {
                source.disconnect();
                source = null;
            }
            if (audioContext) {
                audioContext.close();
                audioContext = null;
            }
            analyser = null;
        }

         
        // ============================================================
        // ПОЛНОЭКРАННАЯ ВИЗУАЛИЗАЦИЯ (этап 3)
        // Все настройки здесь (масштаб, чувствительность, режим, фон)
        // хранятся отдельно (ключи fsViz*) и не влияют на малое окно.
        // ============================================================
        const FS_SVG = {
            settings: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.4" fill="currentColor"/><circle cx="15" cy="17" r="2.4" fill="currentColor"/></svg>',
            close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
            upload: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
            trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>'
        };

        function fsStore(key, fallback) {
            try {
                const v = localStorage.getItem('fsViz' + key);
                return (v === null || v === undefined) ? fallback : v;
            } catch (e) { return fallback; }
        }
        function fsSave(key, value) {
            try {
                if (value === null || value === undefined) localStorage.removeItem('fsViz' + key);
                else localStorage.setItem('fsViz' + key, String(value));
            } catch (e) {}
        }

        function expandVisualizer() {
            if (isFullscreen) return;

            const FS_PREMIUM = ['galaxy', 'aurora', 'vortex', 'starburst'];
            const st = {
                mode: fsStore('Mode', null) || currentVizMode,
                scale: parseFloat(fsStore('Scale', '1')) || 1,
                sens: fsStore('Sens', null) !== null ? parseFloat(fsStore('Sens', '1')) : vizSensitivity,
                bg: fsStore('Bg', 'blur'),
                chroma: fsStore('Chroma', '#00ff00'),
                color: fsStore('Color', '#141414')
            };
            if (FS_PREMIUM.includes(st.mode) && !hasFeature('full_viz')) st.mode = 'bars';
            if (!['blur', 'chroma', 'color'].includes(st.bg)) st.bg = 'blur';

            const overlay = document.createElement('div');
            overlay.className = 'viz-fullscreen-overlay';

            const dragStrip = document.createElement('div');
            dragStrip.className = 'vfs-drag';

            const canvas = document.createElement('canvas');
            canvas.className = 'viz-fullscreen-canvas';
            canvas.id = 'viz-fullscreen-canvas';

            const gifImg = document.createElement('img');
            gifImg.className = 'vfs-gif';
            gifImg.style.display = 'none';

            const gifHint = document.createElement('div');
            gifHint.className = 'vfs-gif-hint';
            gifHint.textContent = _t('js.fs_no_gif');
            gifHint.style.display = 'none';

            // --- кнопки сверху справа ---
            const controls = document.createElement('div');
            controls.className = 'vfs-controls';
            const settingsBtn = document.createElement('button');
            settingsBtn.className = 'vfs-btn';
            settingsBtn.innerHTML = FS_SVG.settings;
            settingsBtn.title = _t('js.fs_settings');
            const closeBtn = document.createElement('button');
            closeBtn.className = 'vfs-btn vfs-btn-close';
            closeBtn.innerHTML = FS_SVG.close;
            closeBtn.title = _t('js.fs_close');
            controls.appendChild(settingsBtn);
            controls.appendChild(closeBtn);

            // --- панель настроек ---
            const panel = document.createElement('div');
            panel.className = 'vfs-panel';

            function row(labelText) {
                const r = document.createElement('div');
                r.className = 'vfs-row';
                const l = document.createElement('div');
                l.className = 'vfs-label';
                l.textContent = labelText;
                r.appendChild(l);
                panel.appendChild(r);
                return r;
            }
            function rangeRow(labelText, min, max, step, value, fmt, onInput) {
                const r = row(labelText);
                const wrap = document.createElement('div');
                wrap.className = 'vfs-range';
                const inp = document.createElement('input');
                inp.type = 'range';
                inp.min = min; inp.max = max; inp.step = step; inp.value = value;
                const val = document.createElement('span');
                val.className = 'vfs-val';
                val.textContent = fmt(value);
                inp.addEventListener('input', () => {
                    val.textContent = fmt(inp.value);
                    onInput(parseFloat(inp.value));
                });
                wrap.appendChild(inp);
                wrap.appendChild(val);
                r.appendChild(wrap);
                return inp;
            }

            // Режим визуализации
            const modeRow = row(_t('js.fs_mode'));
            const modeSel = document.createElement('select');
            modeSel.className = 'vfs-select';
            const srcSel = document.getElementById('viz-mode');
            if (srcSel) {
                Array.from(srcSel.options).forEach(o => {
                    const opt = document.createElement('option');
                    opt.value = o.value;
                    opt.textContent = o.textContent.replace(/^[^\p{L}\p{N}]+/u, '').trim();
                    modeSel.appendChild(opt);
                });
            }
            modeSel.value = st.mode;
            modeRow.appendChild(modeSel);

            // Масштаб и чувствительность
            const scaleInp = rangeRow(_t('js.fs_scale'), 0.3, 2, 0.05, st.scale,
                v => Math.round(v * 100) + '%',
                v => { st.scale = v; fsSave('Scale', v); applyLayout(); });
            const sensInp = rangeRow(_t('js.fs_sens'), 0.1, 3, 0.1, st.sens,
                v => parseFloat(v).toFixed(1),
                v => { st.sens = v; fsSave('Sens', v); });

            // GIF
            const gifRow = row('GIF');
            const gifBtns = document.createElement('div');
            gifBtns.className = 'vfs-btnrow';
            const gifInput = document.createElement('input');
            gifInput.type = 'file';
            gifInput.accept = 'image/gif';
            gifInput.style.display = 'none';
            const gifLoadBtn = document.createElement('button');
            gifLoadBtn.className = 'vfs-chip';
            gifLoadBtn.innerHTML = FS_SVG.upload + '<span>' + _t('js.fs_gif_load') + '</span>';
            const gifClearBtn = document.createElement('button');
            gifClearBtn.className = 'vfs-chip';
            gifClearBtn.innerHTML = FS_SVG.trash + '<span>' + _t('js.fs_gif_clear') + '</span>';
            gifBtns.appendChild(gifLoadBtn);
            gifBtns.appendChild(gifClearBtn);
            gifBtns.appendChild(gifInput);
            gifRow.appendChild(gifBtns);

            // Фон
            const bgRow = row(_t('js.fs_bg'));
            const seg = document.createElement('div');
            seg.className = 'vfs-seg';
            const bgButtons = {};
            [['blur', 'js.fs_bg_blur'], ['chroma', 'js.fs_bg_chroma'], ['color', 'js.fs_bg_color']].forEach(([id, key]) => {
                const b = document.createElement('button');
                b.textContent = _t(key);
                b.addEventListener('click', () => { st.bg = id; fsSave('Bg', id); applyBackground(); });
                bgButtons[id] = b;
                seg.appendChild(b);
            });
            bgRow.appendChild(seg);

            const colorWrap = document.createElement('div');
            colorWrap.className = 'vfs-colorwrap';
            const swatches = document.createElement('div');
            swatches.className = 'vfs-swatches';
            const colorInput = document.createElement('input');
            colorInput.type = 'color';
            colorInput.className = 'vfs-color';
            colorWrap.appendChild(swatches);
            colorWrap.appendChild(colorInput);
            bgRow.appendChild(colorWrap);

            const CHROMA_PRESETS = ['#00ff00', '#0000ff', '#ff00ff', '#000000'];
            function buildSwatches() {
                swatches.innerHTML = '';
                if (st.bg !== 'chroma') return;
                CHROMA_PRESETS.forEach(c => {
                    const s = document.createElement('button');
                    s.className = 'vfs-swatch' + (st.chroma.toLowerCase() === c ? ' active' : '');
                    s.style.background = c;
                    s.addEventListener('click', () => {
                        st.chroma = c; fsSave('Chroma', c); colorInput.value = c;
                        applyBackground();
                    });
                    swatches.appendChild(s);
                });
            }
            colorInput.addEventListener('input', () => {
                if (st.bg === 'chroma') { st.chroma = colorInput.value; fsSave('Chroma', st.chroma); }
                else { st.color = colorInput.value; fsSave('Color', st.color); }
                applyBackground();
            });

            const resetBtn = document.createElement('button');
            resetBtn.className = 'vfs-chip vfs-reset';
            resetBtn.textContent = _t('js.fs_reset');
            const note = document.createElement('div');
            note.className = 'vfs-note';
            note.textContent = _t('js.fs_hint_only');
            panel.appendChild(resetBtn);
            panel.appendChild(note);

            overlay.appendChild(dragStrip);
            overlay.appendChild(canvas);
            overlay.appendChild(gifImg);
            overlay.appendChild(gifHint);
            overlay.appendChild(controls);
            overlay.appendChild(panel);
            document.body.appendChild(overlay);

            // ---------- применение настроек ----------
            function baseSize() {
                return Math.min(window.innerWidth, window.innerHeight) * 0.8 * st.scale;
            }
            function applyLayout() {
                const size = Math.max(60, Math.min(4096, Math.round(baseSize())));
                if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
                canvas.style.setProperty('width', size + 'px', 'important');
                canvas.style.setProperty('height', size + 'px', 'important');
                gifImg.style.width = size + 'px';
                gifImg.style.height = size + 'px';
            }
            function applyBackground() {
                Object.keys(bgButtons).forEach(k => bgButtons[k].classList.toggle('active', k === st.bg));
                overlay.classList.toggle('vfs-flat', st.bg !== 'blur');
                if (st.bg === 'blur') {
                    overlay.style.removeProperty('background');
                    overlay.style.removeProperty('backdrop-filter');
                    overlay.style.removeProperty('-webkit-backdrop-filter');
                } else {
                    const c = st.bg === 'chroma' ? st.chroma : st.color;
                    overlay.style.setProperty('background', c, 'important');
                    overlay.style.setProperty('backdrop-filter', 'none', 'important');
                    overlay.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
                    colorInput.value = c;
                }
                colorWrap.style.display = st.bg === 'blur' ? 'none' : 'flex';
                buildSwatches();
            }
            function applyMode() {
                const isGif = st.mode === 'gif';
                canvas.style.visibility = isGif ? 'hidden' : 'visible';
                if (isGif && currentGifUrl && currentGifUrl !== 'undefined') {
                    if (gifImg.getAttribute('src') !== currentGifUrl) gifImg.src = currentGifUrl;
                    gifImg.style.display = 'block';
                    gifHint.style.display = 'none';
                } else {
                    gifImg.style.display = 'none';
                    gifHint.style.display = isGif ? 'block' : 'none';
                }
            }

            modeSel.addEventListener('change', () => {
                const m = modeSel.value;
                if (FS_PREMIUM.includes(m) && !hasFeature('full_viz')) {
                    showToast(_t('js.etot_rezhim_vizualizacii_dostupen_v'), 'info');
                    modeSel.value = st.mode;
                    return;
                }
                st.mode = m; fsSave('Mode', m); applyMode();
            });

            gifLoadBtn.addEventListener('click', () => gifInput.click());
            gifInput.addEventListener('change', () => {
                const file = gifInput.files[0];
                gifInput.value = '';
                if (!file) return;
                if (!file.type.includes('gif')) { showToast(_t('js.fs_gif_bad'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const data = ev.target.result;
                    currentGifUrl = data;
                    try {
                        localStorage.setItem('gifVisualizerUrl', data);
                    } catch (e) {
                        showToast(_t('js.fs_gif_big'), 'info');
                    }
                    const small = document.getElementById('gifOverlay');
                    if (small) { small.src = data; small.style.display = 'none'; }
                    try { showGifPreview(data); } catch (e) {}
                    st.mode = 'gif'; fsSave('Mode', 'gif');
                    modeSel.value = 'gif';
                    applyMode();
                    showToast(_t('js.fs_gif_loaded'), 'success');
                };
                reader.readAsDataURL(file);
            });
            gifClearBtn.addEventListener('click', () => {
                currentGifUrl = null;
                try { localStorage.removeItem('gifVisualizerUrl'); } catch (e) {}
                const small = document.getElementById('gifOverlay');
                if (small) { small.removeAttribute('src'); small.style.display = 'none'; }
                try { document.getElementById('gifPreview').style.display = 'none'; } catch (e) {}
                gifImg.removeAttribute('src');
                applyMode();
            });

            resetBtn.addEventListener('click', () => {
                ['Mode', 'Scale', 'Sens', 'Bg', 'Chroma', 'Color'].forEach(k => fsSave(k, null));
                st.mode = FS_PREMIUM.includes(currentVizMode) && !hasFeature('full_viz') ? 'bars' : currentVizMode;
                st.scale = 1; st.sens = vizSensitivity; st.bg = 'blur';
                st.chroma = '#00ff00'; st.color = '#141414';
                modeSel.value = st.mode;
                scaleInp.value = 1; scaleInp.dispatchEvent(new Event('input'));
                sensInp.value = st.sens; sensInp.dispatchEvent(new Event('input'));
                fsSave('Scale', null); fsSave('Sens', null);
                applyMode(); applyBackground(); applyLayout();
            });

            // ---------- автоскрытие кнопок ----------
            let hideTimer = null, panelOpen = false, uiHover = false, lastY = 9999;
            function showUI() {
                overlay.classList.remove('vfs-idle');
                clearTimeout(hideTimer);
                hideTimer = setTimeout(maybeHide, 2500);
            }
            function maybeHide() {
                if (panelOpen || uiHover || lastY < 70) { hideTimer = setTimeout(maybeHide, 1000); return; }
                overlay.classList.add('vfs-idle');
            }
            function setPanel(open) {
                panelOpen = open;
                panel.classList.toggle('open', open);
                settingsBtn.classList.toggle('active', open);
                showUI();
            }
            settingsBtn.addEventListener('click', () => setPanel(!panelOpen));
            closeBtn.addEventListener('click', () => closeFullscreen());
            [controls, panel].forEach(el => {
                el.addEventListener('mouseenter', () => { uiHover = true; showUI(); });
                el.addEventListener('mouseleave', () => { uiHover = false; showUI(); });
            });
            const onMove = (e) => {
                lastY = e.clientY;
                if (e.clientY < 110) showUI();
            };
            const onKey = (e) => {
                if (e.key !== 'Escape') return;
                if (panelOpen) setPanel(false); else closeFullscreen();
            };
            const onResize = () => applyLayout();
            overlay.addEventListener('mousemove', onMove);
            overlay.addEventListener('mouseleave', () => { lastY = 9999; });
            document.addEventListener('keydown', onKey);
            window.addEventListener('resize', onResize);
            overlay._vfsCleanup = () => {
                clearTimeout(hideTimer);
                document.removeEventListener('keydown', onKey);
                window.removeEventListener('resize', onResize);
            };

            applyLayout();
            applyBackground();
            applyMode();
            showUI();

            isFullscreen = true;
            startFullscreenVisualizer(canvas, st, gifImg, overlay);
        }

        function closeFullscreen() {
            if (!isFullscreen) return;
            if (fullscreenAnimationFrame) cancelAnimationFrame(fullscreenAnimationFrame);
            const overlay = document.querySelector('.viz-fullscreen-overlay');
            if (overlay) {
                if (overlay._vfsCleanup) overlay._vfsCleanup();
                overlay.remove();
            }
            isFullscreen = false;
            startVisualizer();
        }

        function startFullscreenVisualizer(canvas, st, gifImg, overlay) {
            const ctx = canvas.getContext('2d');

            const mainGifOverlay = document.getElementById('gifOverlay');
            if (mainGifOverlay) mainGifOverlay.style.display = 'none';

            function draw() {
                if (!isFullscreen) return;
                const width = canvas.width;
                const height = canvas.height;
                ctx.clearRect(0, 0, width, height);
                const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
                const flat = overlay.classList.contains('vfs-flat');

                let dataArray = null;
                if (analyser && !useFakeVisualizer) {
                    dataArray = new Uint8Array(analyser.frequencyBinCount);
                    analyser.getByteFrequencyData(dataArray);
                }

                if (st.mode === 'gif') {
                    if (gifImg.style.display !== 'none') {
                        let gifIntensity = 0.5;
                        if (dataArray) {
                            let sum = 0;
                            for (let i = 0; i < Math.min(dataArray.length, 32); i++) sum += dataArray[i];
                            gifIntensity = Math.min(1, Math.max(0.05, (sum / 32 / 255) * st.sens));
                        }
                        const scale = gifIntensity < 0.05 ? 0.5 : 0.6 + gifIntensity * 0.6;
                        const rotation = gifIntensity < 0.05 ? 0 : (gifIntensity - 0.5) * 0.4;
                        const opacity = gifIntensity < 0.05 ? 0 : 0.8 + gifIntensity * 0.2;
                        gifImg.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rotation}rad)`;
                        gifImg.style.filter = flat ? 'none' : `drop-shadow(0 0 ${gifIntensity * 25}px ${accentColor})`;
                        gifImg.style.opacity = opacity;
                    }
                } else {
                    // Режим и чувствительность полноэкранного окна подставляются
                    // на время одной отрисовки, затем возвращаются как были.
                    const prevMode = currentVizMode, prevSens = vizSensitivity;
                    currentVizMode = st.mode;
                    vizSensitivity = st.sens;
                    try {
                        drawVisualization(ctx, width, height, accentColor, dataArray, true);
                    } finally {
                        currentVizMode = prevMode;
                        vizSensitivity = prevSens;
                    }
                }

                fullscreenAnimationFrame = requestAnimationFrame(draw);
            }
            draw();
        }

        function renderServicesList() {
    const list = document.getElementById('services-list');
    if (!list) return;
    list.innerHTML = '';
    
     
    services.forEach(service => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = service.id;
        checkbox.checked = activeServices.includes(service.id);
        checkbox.addEventListener('change', (e) => toggleService(service.id, e.target));
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(' ' + service.name));
        list.appendChild(label);
    });
    
     
    customSites.forEach((site, i) => {
        const customId = `custom_${i}`;
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = customId;
        checkbox.checked = activeServices.includes(customId);
        checkbox.addEventListener('change', (e) => toggleService(customId, e.target));
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(` ${site.name || _t('js.novyy_sayt')}`));
        list.appendChild(label);
    });
}

        function toggleService(serviceId, checkboxEl) {
    const isCustom = serviceId.startsWith('custom_');
    
    if (activeServices.includes(serviceId)) {
        if (activeServices.length <= 1) {
            alert(_t('js.dolzhen_ostatsya_hotya_by_odin_servi'));
            checkboxEl.checked = true;
            return;
        }
        activeServices = activeServices.filter(id => id !== serviceId);
    } else {
        if (activeServices.length >= 2) {
            alert(_t('js.mozhno_vybrat_tolko_2_servisa'));
            checkboxEl.checked = false;
            return;
        }
        activeServices.push(serviceId);
    }
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    
    renderServices();
    
     
    if (!mhEco && isCustom && activeServices.includes(serviceId)) {
        const customIndex = parseInt(serviceId.split('_')[1]);
        const customSite = customSites[customIndex];
        if (customSite && !document.getElementById(serviceId)) {
            const wv = document.createElement('webview');
            wv.id = serviceId;
            wv.src = customSite.url;
            wv.partition = 'persist:custom';
            document.getElementById('content').appendChild(wv);
        }
    }
    
    showToast(_t('js.servisy_obnovleny'), 'info');
}

