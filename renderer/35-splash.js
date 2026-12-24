// ============================================================
// renderer/35-splash.js — Сплеш-экран
// Часть бывшего renderer.js (строки 14617–15033 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СПЛЕШ-ЭКРАН
//   • ПРОСТОЙ ПОЛЗУНОК ГРОМКОСТИ (ТОЛЬКО ЧЕРЕЗ VolumeController)
// ============================================================
// ============================================================
// СПЛЕШ-ЭКРАН
// ============================================================

let splashInterval;
let splashProgress = 0;

const WORKER_URL_SMS = 'https://tips-proxy.170610maksim.workers.dev';

async function loadSplashContent() {
    try {

        const leftRes = await fetch(`${WORKER_URL_SMS}/left?lang=${encodeURIComponent(I18N.tag)}`);
        const leftData = await leftRes.json();
        
        const leftDiv = document.getElementById('splashLeftContent');
        leftDiv.innerHTML = `
            <div style="background: rgba(var(--accent-rgb, 29, 185, 84), 0.1); border-radius: 16px; padding: 20px; border-left: 3px solid ${leftData.bgColor || '#1DB954'};">
                <div style="font-size: 48px; margin-bottom: 10px;">${leftData.icon || '🎵'}</div>
                <h3 style="color: var(--accent-color); margin-bottom: 10px;">${leftData.title}</h3>
                <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 15px;">${leftData.content}</p>
                <a href="#" onclick="window.electronAPI.openExternal('${leftData.link}'); return false;" style="color: var(--accent-color); text-decoration: none; font-size: 12px;">${leftData.button} →</a>
            </div>
        `;
        

        const rightRes = await fetch(`${WORKER_URL_SMS}/right?lang=${encodeURIComponent(I18N.tag)}`);
        const rightData = await rightRes.json();
        
        const rightDiv = document.getElementById('splashRightContent');
        rightDiv.innerHTML = `
            <div style="background: rgba(29,185,84,0.1); border-radius: 16px; padding: 20px; border-right: 3px solid var(--accent-color);">
                <div style="font-size: 48px; margin-bottom: 10px;">${rightData.icon || '👥'}</div>
                <h3 style="color: var(--accent-color); margin-bottom: 10px;">${rightData.title}</h3>
                <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 15px;">${rightData.content}</p>
            </div>
        `;
        
         
        const tipRes = await fetch(`${WORKER_URL_SMS}/tip?lang=${encodeURIComponent(I18N.tag)}`);
        const tipData = await tipRes.json();
        document.getElementById('splashTip').textContent = tipData.tip;
        
    } catch (err) {
        console.log('Ошибка загрузки контента:', err);
        document.getElementById('splashTip').textContent = _t('js.dobro_pozhalovat_v_musichub');
    }
}

async function showSplash() {
    const splash = document.getElementById('splashScreen');
    const progressBar = document.querySelector('.splash-progress-bar');
    const logo = document.getElementById('splashLetter');

    // Вход: иконка проигрывает анимацию, пока грузится контент сплэша
    MHIcon.enter(logo);
    // Если контент грузится дольше 2.5 с, переходим в состояние «долгой загрузки»
    const slowTimer = setTimeout(() => MHIcon.setState(logo, 'loading'), 2500);
    await loadSplashContent();
    clearTimeout(slowTimer);
    MHIcon.setState(logo, 'idle');
    
    splashProgress = 0;
    splashInterval = setInterval(() => {
        splashProgress += 2;
        if (progressBar) progressBar.style.width = splashProgress + '%';
        if (splashProgress >= 100) {
            clearInterval(splashInterval);
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => splash.remove(), 500);
            }, 200);
        }
    }, 100);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(showSplash, 100);
});

document.getElementById('activatePremiumBtn')?.addEventListener('click', async () => {
    const key = document.getElementById('premiumKey').value.trim().toUpperCase();
    if (!key) {
        showToast(_t('js.vvedite_klyuch'), 'error');
        return;
    }

    const deviceId = await getDeviceId();
    
    try {
        const response = await fetch('https://premium-api.170610maksim.workers.dev/activate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, deviceId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.premium_aktivirovan'), 'success');
            localStorage.removeItem('premium_status');
            await checkPremiumStatus();
            location.reload();
        } else {
            showToast(data.error || _t('js.nevernyy_klyuch'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_aktivacii_2'), 'error');
    }
});





// ========== ПРОСТОЙ ПОЛЗУНОК ГРОМКОСТИ (ТОЛЬКО ЧЕРЕЗ VolumeController) ==========
(function() {
    let currentVolumePercent = 100;
    let volumeManager = null;
    
    async function initVolumeManager() {
        volumeManager = new VolumeManager();
        
        // Загружаем сохранённую громкость
        const saved = localStorage.getItem('globalVolume');
        let startVolume = 1.0; // по умолчанию 100%
        
        if (saved !== null) {
            startVolume = parseFloat(saved);
            currentVolumePercent = startVolume * 100;
        }
        
        // ОТПРАВЛЯЕМ В MICROSOFT MIXER ПРИ ЗАПУСКЕ
        await volumeManager.setVolume(startVolume * 100);
        
        // Обновляем adaptiveOriginalVolume
        if (typeof adaptiveOriginalVolume !== 'undefined') {
            adaptiveOriginalVolume = startVolume;
            adaptiveCurrentVol = startVolume;
        }
        
        updateIcon(currentVolumePercent);
        
        console.log(`🔊 Установлена громкость при запуске: ${Math.round(startVolume * 100)}%`);
        return currentVolumePercent;
    }
    
    function updateIcon(percent) {
        const icon = document.getElementById('volumeIcon');
        const percentSpan = document.getElementById('volumePercent');
        if (icon) {
            if (percent === 0) icon.innerHTML = ic('mute');
            else if (percent < 30) icon.innerHTML = ic('volume-low');
            else if (percent < 70) icon.innerHTML = ic('volume-low');
            else icon.innerHTML = ic('volume');
        }
        if (percentSpan) {
            percentSpan.textContent = `${percent}%`;
        }
    }
    
    async function setVolume(percent) {
        currentVolumePercent = Math.max(1, Math.min(100, percent));
        localStorage.setItem('globalVolumePercent', currentVolumePercent);
        localStorage.setItem('globalVolume', currentVolumePercent / 100);
        
        // Обновляем adaptiveOriginalVolume
        if (typeof adaptiveOriginalVolume !== 'undefined') {
            adaptiveOriginalVolume = currentVolumePercent / 100;
        }
        
        updateIcon(currentVolumePercent);
        
        if (volumeManager) {
            await volumeManager.setVolume(currentVolumePercent);
        }
    }
    
    function createUI() {
        if (document.getElementById('volumeControl')) return;
        const urlBar = document.querySelector('.url-bar-container');
        if (!urlBar) return;
        
        const html = `
            <div id="volumeControl" style="position: relative; display: inline-flex; align-items: center; margin-left: 8px;">
                <div id="volumeIcon" style="font-size: 16px; padding: 4px 8px; cursor: pointer;"><i class="ic ic-volume"></i></div>
                <div id="volumeSliderContainer" style="position: absolute; top: 100%; left: 0; margin-top: 8px; background: #1e1e1e; border-radius: 8px; padding: 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10000; display: none; min-width: 130px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <input type="range" id="volumeSlider" min="0" max="100" value="100" style="flex: 1; height: 4px; -webkit-appearance: none; background: #555; border-radius: 2px;">
                        <span id="volumePercent" style="font-size: 11px; min-width: 35px; text-align: right; color: var(--text-secondary);">100%</span>
                    </div>
                </div>
            </div>
        `;
        urlBar.insertAdjacentHTML('afterend', html);
        
        const style = document.createElement('style');
        style.textContent = `#volumeSlider::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: var(--accent-color, #1DB954); cursor: pointer; }`;
        document.head.appendChild(style);
    }
    
    function init() {
        createUI();
        
        const container = document.getElementById('volumeSliderContainer');
        const icon = document.getElementById('volumeIcon');
        const slider = document.getElementById('volumeSlider');
        if (!container || !icon || !slider) return;
        
        const parent = container.parentElement;
        if (parent && getComputedStyle(parent).position !== 'relative') {
            parent.style.position = 'relative';
        }
        
        let hideTimeout;
        icon.onmouseenter = () => {
            if (hideTimeout) clearTimeout(hideTimeout);
            container.style.display = 'block';
        };
        container.onmouseenter = () => {
            if (hideTimeout) clearTimeout(hideTimeout);
            container.style.display = 'block';
        };
        container.onmouseleave = () => {
            hideTimeout = setTimeout(() => {
                container.style.display = 'none';
            }, 500);
        };
        
        slider.oninput = (e) => {
            const val = parseInt(e.target.value);
            setVolume(val);
        };
        
        // Загружаем и устанавливаем положение слайдера
        initVolumeManager().then((savedPercent) => {
            slider.value = savedPercent;
            updateIcon(savedPercent);
        });
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();




class VolumeManager {
    constructor(port = 9876) {
        this.baseUrl = `http://localhost:${port}`;
        this.isServerRunning = false;
        this.startPromise = null;
    }
    
    async checkServer() {
        try {
            const response = await fetch(`${this.baseUrl}/ping`, {
                method: 'GET',
                signal: AbortSignal.timeout(500)
            });
            this.isServerRunning = response.ok;
            return this.isServerRunning;
        } catch (error) {
            this.isServerRunning = false;
            return false;
        }
    }
    
    async waitForServer(maxAttempts = 20) {
        for (let i = 0; i < maxAttempts; i++) {
            if (await this.checkServer()) return true;
            await new Promise(r => setTimeout(r, 200));
        }
        return false;
    }
    
    async setVolume(volumePercent) {
        // Ждём или запускаем сервер
        if (!this.isServerRunning) {
            const started = await this.startServer();
            if (started) {
                const ready = await this.waitForServer();
                if (!ready) {
                    console.log('Сервер не ответил');
                    return false;
                }
            }
        }
        
        try {
            const response = await fetch(`${this.baseUrl}/set-volume`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ volume: volumePercent / 100 })
            });
            const result = await response.json();
            return result.success === true;
        } catch (error) {
            console.error('Ошибка:', error);
            this.isServerRunning = false;
            return false;
        }
    }
    
    async startServer() {
        if (this.startPromise) return this.startPromise;
        
        this.startPromise = (async () => {
            try {
                if (window.require) {
                    const { exec } = window.require('child_process');
                    const path = window.require('path');
                    const exePath = path.join(process.cwd(), 'VolumeController.exe');
                    
                    exec(`"${exePath}"`, { detached: true }, (error) => {
                        if (error) console.error('Ошибка запуска:', error);
                    });
                    
                    await new Promise(r => setTimeout(r, 500));
                    return true;
                }
                return false;
            } catch (error) {
                console.error('Ошибка:', error);
                return false;
            }
        })();
        
        return this.startPromise;
    }
}

// Создаём глобальный экземпляр
const volumeControl = new VolumeManager();

// Функция для удобного вызова
async function setMusicHubVolume(volume) {
    // volume от 0 до 1 (0.5 = 50%)
    const success = await window.electronAPI.setMusicHubVolume(Math.max(MIN_VOLUME_PERCENT / 100, Math.min(1, Number(volume) || 0)));
    

}

// Сделаем функцию глобальной для вызова из консоли и кнопок
window.setMusicHubVolume = setMusicHubVolume;

// Пример: привязываем к существующему ползунку громкости (если есть)
setTimeout(() => {
    const volumeSlider = document.getElementById('volumeSlider');
    if (volumeSlider) {
        // Добавляем обработчик, который будет менять громкость musichub и electron
        volumeSlider.addEventListener('input', (e) => {
            const vol = parseInt(e.target.value, 10) / 100;
            setMusicHubVolume(vol);
        });
    }
}, 1000);


// Примеры использования:
// (примеры отключены: они реально выполнялись при старте, а последний ставил громкость в 0)
// setMusicHubVolume(0.5); // 50%
// setMusicHubVolume(0.3); // 30%

// Можно привязать к кнопкам
document.getElementById('musicVolumeUp')?.addEventListener('click', () => {
    setMusicHubVolume(0.7);
});

document.getElementById('musicVolumeDown')?.addEventListener('click', () => {
    setMusicHubVolume(0.3);
});
















































