// ============================================================
// renderer/19-home-page.js — Инициализация домашней страницы
// Часть бывшего renderer.js (строки 8283–8955 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ИНИЦИАЛИЗАЦИЯ ДОМАШНЕЙ СТРАНИЦЫ (В КОНЦЕ ФАЙЛА)
// ============================================================
// ========== ИНИЦИАЛИЗАЦИЯ ДОМАШНЕЙ СТРАНИЦЫ (В КОНЦЕ ФАЙЛА) ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен, инициализация домашней страницы');


    globalIsOnHomePage = false;
    globalUpdateStatsUI = updateStatsUI;
    globalSaveTrackToHistory = saveTrackToHistory;
    let lastActiveWebview = null;
    let bgWebview = null;
    let bgServiceActive = false;
    let mixActive = false;
    let currentPlayingService = null;
    let yandexWebview = null;
    let youtubeWebview = null;
    let lastTrackTitle = '';
    let trackChangeTimeout = null;
    let lastActiveBeforeTemp = null;
    let tempWebviewOpened = false;
    
    // ========== ФУНКЦИИ ДОМАШНЕЙ СТРАНИЦЫ ==========
    
function createHomePage() {
    if (document.getElementById('homePage')) return;

    const content = document.getElementById('content');
    if (!content) {
        console.error('❌ Контейнер content не найден');
        return;
    }

    const homePage = document.createElement('div');
    homePage.id = 'homePage';
    homePage.style.display = 'none';
    homePage.innerHTML = `
        <div class="home-container">

            <!-- Приветствие -->
            <div>
                <div class="home-greeting" id="homeGreeting">${_t('js.dobroe_utro')}</div>
                <div class="home-subtitle">${_t('js.tvoy_muzykalnyy_hab_v_odnom_okne')}</div>
            </div>

            <!-- СЕЙЧАС ИГРАЕТ -->
            <div class="glass-card">
                <div class="glass-card-title">
                    <span><i class="ic ic-headphones"></i></span> ${_t('js.seychas_igraet')}
                </div>
                <div class="now-playing-hero">
                    <img id="homeArtwork" class="home-artwork" src="" alt="">
                    <div class="home-track-info">
                        <div id="homeTrackTitle" class="home-track-title">—</div>
                        <div id="homeTrackArtist" class="home-track-artist">—</div>
                        <div id="homeService" class="home-track-badge">${_t('js.gotov_k_vosproizvedeniyu')}</div>

                        <!-- Контролы -->
                        <!-- Прогресс и перемотка -->
                        <div class="home-progress">
                            <span id="homeTimeCur" class="home-time">0:00</span>
                            <input type="range" id="homeSeekSlider" class="home-seek-slider"
                                   min="0" max="1000" step="1" value="0" disabled title="${_t('js.peremotka')}">
                            <span id="homeTimeTotal" class="home-time">--:--</span>
                        </div>

                        <!-- Контролы -->
                        <div class="home-controls">
                            <button class="ctrl-btn" id="mediaPrevBtn" title="${_t('js.predyduschiy_ctrl_shift')}"><i class="ic ic-prev"></i></button>
                            <button class="ctrl-btn seek-btn" id="mediaBackBtn" title="${_t('js.nazad_na_10_sekund')}" disabled>−10</button>
                            <button class="ctrl-btn primary" id="mediaPlayBtn" title="Play/Pause (Ctrl+Shift+Space)">
                                <span id="playIcon"><i class="ic ic-play"></i></span>
                            </button>
                            <button class="ctrl-btn seek-btn" id="mediaFwdBtn" title="${_t('js.vpered_na_10_sekund')}" disabled>+10</button>
                            <button class="ctrl-btn" id="mediaStopBtn" title="${_t('js.stop')}"><i class="ic ic-stop"></i></button>
                            <button class="ctrl-btn" id="mediaNextBtn" title="${_t('js.sleduyuschiy_ctrl_shift')}"><i class="ic ic-next"></i></button>
                        </div>

                        <!-- Громкость -->
                        <div class="home-volume-wrap">
                            <span class="vol-icon" id="homeVolumeIcon"><i class="ic ic-volume"></i></span>
                            <input type="range" id="homeVolumeSlider" class="home-volume-slider"
                                   min="1" max="100" value="100">
                            <span id="homeVolumeDisplay" class="home-volume-value">100%</span>
                        </div>
                    </div>
                </div>
            </div>


            <!-- ИСТОРИЯ ПРОСЛУШИВАНИЯ -->
            <div class="glass-card">
                <div class="glass-card-title" style="justify-content: space-between;">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        <span><i class="ic ic-clock"></i></span> ${_t('js.istoriya_proslushivaniya')}
                    </span>
                    <button id="clearHistoryBtn" class="clear-stats-btn">${_t('js.ochistit')}</button>
                </div>
                <div id="historyContainer" class="history-list">
                    <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0; text-align: center;">
                        ${_t('js.poka_pusto_vklyuchi_muzyku')}
                    </div>
                </div>
            </div>

            <!-- СТАТИСТИКА -->
            <div class="glass-card">
                <div class="glass-card-title" style="justify-content: space-between;">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        <span><i class="ic ic-chart"></i></span> ${_t('js.tvoya_statistika')}
                    </span>
                    <button id="clearStatsBtn" class="clear-stats-btn">${_t('js.ochistit')}</button>
                </div>

                <div class="home-stats-row">
                    <!-- Топ исполнители -->
                    <div>
                        <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${_t('js.top_ispolniteli')}
                        </div>
                        <div id="topArtistsContainer">
                            <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0;">
                                ${_t('js.slushay_muzyku_ot_30_sekund')}
                            </div>
                        </div>
                    </div>

                    <!-- AI комментарий -->
                    <div>
                        <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${_t('js.ai_o_tebe')}
                        </div>
                        <div id="aiCommentary" class="ai-commentary-box"></div>
                    </div>
                </div>

                <!-- Неделя -->
                <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06);">
                    <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;">
                        ${_t('js.aktivnost_za_nedelyu')}
                    </div>
                    <div id="statsContainer" class="week-bars"></div>
                    <div id="totalStatsContainer" class="home-total"></div>
                </div>
            </div>

        </div>
    `;

    content.appendChild(homePage);
    console.log('✅ homePage создана (v2, glassmorphism)');

    // Инициализируем управление после создания DOM
setTimeout(() => {
    initMediaControls();
    updateGreeting();
    
    // Кнопка очистки истории
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
        clearHistoryBtn.onclick = () => {
            if (confirm(_t('js.ochistit_istoriyu_proslushivaniya'))) {
                trackHistory = [];
                localStorage.setItem('trackHistory', JSON.stringify([]));
                renderTrackHistory();
                showToast(_t('js.istoriya_ochischena'), 'info');
            }
        };
    }
    
    renderTrackHistory(); // первичный рендер
}, 100);
}
    
function updateGreeting() {
    const el = document.getElementById('homeGreeting');
    if (!el) return;
    const hour = new Date().getHours();
    let greeting, emoji;
    if (hour < 6)       { greeting = _t('js.dobroy_nochi'); emoji = '🌙'; }
    else if (hour < 12) { greeting = _t('js.dobroe_utro_2'); emoji = '🌅'; }
    else if (hour < 18) { greeting = _t('js.dobryy_den'); emoji = '☀️'; }
    else                { greeting = _t('js.dobryy_vecher'); emoji = '🌆'; }
    el.textContent = `${greeting} ${emoji}`;
}

function showHomePage() {
    console.log('🏠 showHomePage вызвана');

    if (!document.getElementById('homePage')) {
        createHomePage();
    }

    if (tempWebviewOpened) closeTempWebview();

    const homePage = document.getElementById('homePage');
    const webviews = document.querySelectorAll('webview');

    if (!homePage) return;

    homePage.style.display = 'block';
    globalIsOnHomePage = true;

    // Неактивные — на паузу, активный — не трогаем (пусть играет)
    const activeWv = document.querySelector('webview.active');
    webviews.forEach(wv => {
        wv.style.opacity = '1';
        wv.style.pointerEvents = 'none';

        if (wv !== activeWv) {
            freezeWebview(wv);   // ← вот этого не хватало
        }
    });

    // ← блок с .nav-btn НЕ трогаем (ты его уже убрал)

    updateHomeContent();
    updateUrlBarForHomePage();
    if (typeof updateStatsUI === 'function') updateStatsUI();

    if (window.homeUpdateInterval) clearInterval(window.homeUpdateInterval);
    window.homeUpdateInterval = setInterval(updateHomeContent, 5000);
}

globalShowHomePage = showHomePage;
    
function hideHomePage() {
    console.log('🏠 hideHomePage вызвана');

    const homePage = document.getElementById('homePage');
    const webviews = document.querySelectorAll('webview');

    if (!homePage) return;

    homePage.style.display = 'none';

    // Размораживаем ТОЛЬКО активный webview
    const activeWv = document.querySelector('webview.active');
    webviews.forEach(wv => {
        if (wv === activeWv) {
            unfreezeWebview(wv);
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
        } else {
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
            // неактивные НЕ размораживаем — они и так должны быть на паузе
        }
    });

    // Восстанавливаем активную кнопку
    if (activeWv) {
        const activeBtn = document.getElementById(`btn-${activeWv.id}`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            const effectLayer = activeBtn.querySelector('.effect-layer');
            if (effectLayer) effectLayer.className = `effect-layer ${currentBtnEffect}`;
        }
    }

    globalIsOnHomePage = false;
    setTimeout(updateUrlBar, 200);

    if (window.homeUpdateInterval) {
        clearInterval(window.homeUpdateInterval);
        window.homeUpdateInterval = null;
    }
}

// Делаем функцию глобальной
globalHideHomePage = hideHomePage;
    

    


async function updateHomeContent() {
    try {
        const mediaInfo = await window.electronAPI.getMediaFromFiles();

        if (mediaInfo && mediaInfo.title) {
            const titleEl = document.getElementById('homeTrackTitle');
            const artistEl = document.getElementById('homeTrackArtist');
            const artworkEl = document.getElementById('homeArtwork');
            const serviceEl = document.getElementById('homeService');

            if (titleEl) titleEl.textContent = mediaInfo.title;
            if (artistEl) artistEl.textContent = mediaInfo.artist || _t('js.neizvesten');

            if (artworkEl && mediaInfo.artwork_base64) {
                artworkEl.src = `data:image/jpeg;base64,${mediaInfo.artwork_base64}`;
                artworkEl.style.display = 'block';
            }

            if (serviceEl) {
                const activeWv = document.querySelector('webview.active');
                const serviceName = activeWv?.id || '';
                const service = services.find(s => s.id === serviceName);
                if (service) {
                    serviceEl.textContent = _t('js.igraet_v_0', service.name);
                } else {
                    serviceEl.textContent = _t('js.gotov_k_vosproizvedeniyu');
                }
            }
        }
    } catch (e) {
        console.log('Ошибка получения трека:', e);
    }
    renderTrackHistory();
}
    
    // Функции фонового плеера
async function startBackgroundPlayer(service, url, clickSelector) {
    const bgStatus = document.getElementById('bgStatus');
    if (!bgStatus) return;
    
    if (bgWebview && !bgWebview.isDestroyed) {
        bgWebview.remove();
        bgWebview = null;
    }
    
    bgStatus.innerHTML = _t('js.zapusk_fonovogo_pleera');
    bgStatus.style.color = 'orange';
    
    let loadAttempts = 0;
    let isPlayingStarted = false;
    
    bgWebview = document.createElement('webview');
    bgWebview.id = 'bgWebview';
    bgWebview.style.cssText = 'position: absolute; top: -9999px; left: -9999px; width: 1px; height: 1px; visibility: hidden;';
    bgWebview.partition = 'persist:music';
    
    document.getElementById('content').appendChild(bgWebview);
    
bgWebview.addEventListener('dom-ready', () => {
    try {
        bgWebview.setAudioMuted(false);
        
        // Специально для YouTube - пытаемся запустить видео
        if (service === 'YouTube Музыка') {
            bgWebview.executeJavaScript(`
                // Ждём загрузки плеера
                setTimeout(() => {
                    const video = document.querySelector('video');
                    if (video) {
                        video.volume = 1;
                        video.play().catch(e => console.log('Автоплей заблокирован'));
                    }
                    const playBtn = document.querySelector('ytmusic-player-bar #play-pause-button');
                    if (playBtn && playBtn.getAttribute('play-button-state') === 'paused') {
                        playBtn.click();
                    }
                }, 3000);
            `);
        }
        
    } catch(e) {}
});
    
    // Функция для поиска кнопки Play на Яндекс Музыке
    const findYandexPlayButton = async () => {
        const jsCode = `
            (function() {
                // Все возможные варианты кнопки Play на Яндекс Музыке
                const possibleButtons = [
                    '.player-controls__btn_play',
                    '[data-testid="play-button"]',
                    'button[aria-label="Воспроизвести"]',
                    '.play-button',
                    'div.player-controls__btn_play',
                    'button[class*="play"]',
                    '.track__play-button',
                    '[class*="play_btn"]'
                ];
                
                for (const selector of possibleButtons) {
                    const btn = document.querySelector(selector);
                    if (btn && btn.offsetParent !== null) {
                        return selector;
                    }
                }
                
                // Поиск по тексту или aria-label
                const allButtons = document.querySelectorAll('button');
                for (const btn of allButtons) {
                    const label = (btn.getAttribute('aria-label') || '').toLowerCase();
                    const title = (btn.getAttribute('title') || '').toLowerCase();
                    if (label.includes('play') || label.includes('воспроиз') || title.includes('play')) {
                        return 'button[aria-label*="play"], button[title*="play"]';
                    }
                }
                
                return null;
            })();
        `;
        
        try {
            const selector = await bgWebview.executeJavaScript(jsCode);
            if (selector) {
                await bgWebview.executeJavaScript(`
                    const btn = document.querySelector('${selector}');
                    if (btn) btn.click();
                `);
                return true;
            }
        } catch(e) {
            console.log('Ошибка поиска кнопки:', e);
        }
        return false;
    };
    
    // Функция для YouTube
const findYoutubePlayButton = async () => {
    const jsCode = `
        (function() {
            // Все возможные селекторы для кнопки воспроизведения
            const selectors = [
                '#action-buttons ytmusic-play-button-renderer',
                '#action-buttons > ytmusic-play-button-renderer',
                'ytmusic-responsive-header-renderer #action-buttons ytmusic-play-button-renderer',
                'ytmusic-play-button-renderer[aria-label*="воспроизвести" i]',
                'ytmusic-play-button-renderer[aria-label*="Play" i]',
                '#action-buttons ytmusic-play-button-renderer[state="default"]',
                'ytmusic-responsive-header-renderer #action-buttons ytmusic-play-button-renderer[state="default"]'
            ];
            
            let clicked = false;
            
            for (const selector of selectors) {
                const btn = document.querySelector(selector);
                if (btn) {
                    // Серия событий для гарантии клика
                    btn.focus();
                    
                    // Отправляем разные типы событий
                    const events = ['click', 'mousedown', 'mouseup'];
                    events.forEach(eventType => {
                        btn.dispatchEvent(new MouseEvent(eventType, {
                            view: window,
                            bubbles: true,
                            cancelable: true
                        }));
                    });
                    
                    // Обычный клик
                    btn.click();
                    
                    console.log('✅ Клик по селектору:', selector);
                    clicked = true;
                    break;
                }
            }
            
            // Если не нашли по селекторам, ищем любую кнопку play
            if (!clicked) {
                const allPlayButtons = document.querySelectorAll('[class*="play-button"], [class*="PlayButton"], ytmusic-play-button-renderer');
                for (const btn of allPlayButtons) {
                    const label = (btn.getAttribute('aria-label') || '').toLowerCase();
                    if (label.includes('воспроизвести') || label.includes('play')) {
                        btn.click();
                        console.log('✅ Клик по найденной кнопке, label:', label);
                        clicked = true;
                        break;
                    }
                }
            }
            
            return { clicked: clicked, url: window.location.href };
        })();
    `;
    
    try {
        const result = await bgWebview.executeJavaScript(jsCode);
        console.log('📊 Результат клика:', result);
        
        if (result && result.clicked) {
            bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
            bgStatus.style.color = '#1DB954';
            bgServiceActive = true;
            return true;
        }
    } catch(e) {
        console.log('Ошибка YouTube:', e);
    }
    return false;
};
    
bgWebview.addEventListener('did-finish-load', async () => {
    loadAttempts++;
    
    // Получаем текущий URL для отладки
    const currentUrl = await bgWebview.executeJavaScript('window.location.href');
    console.log(`✅ Фоновый ${service} загружен (попытка ${loadAttempts})`);
    console.log(`📍 Текущий URL: ${currentUrl}`);
    console.log(`✅ Фоновый ${service} загружен (попытка ${loadAttempts})`);
    
    if (isPlayingStarted) return;
    
    // Увеличиваем задержку до 5 секунд для полной загрузки плейлиста
    setTimeout(async () => {
        let success = false;
        
        if (service === 'Яндекс Музыка') {
            success = await findYandexPlayButton();
        } else if (service === 'YouTube Музыка') {
            success = await findYoutubePlayButton();
            // Если не нашли, пробуем ещё раз через 3 секунды
            if (!success) {
                setTimeout(async () => {
                    const retry = await findYoutubePlayButton();
                    if (retry) {
                        isPlayingStarted = true;
                        bgServiceActive = true;
                        bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
                        bgStatus.style.color = '#1DB954';
                    }
                }, 3000);
            }
        }
        
        if (success) {
            isPlayingStarted = true;
            bgServiceActive = true;
            bgStatus.innerHTML = _t('js.0_vosproizvedenie_zapuscheno', service);
            bgStatus.style.color = '#1DB954';
            console.log(`✅ ${service} успешно запущен`);
        } else if (loadAttempts < 3) {
            bgStatus.innerHTML = _t('js.0_povtornaya_popytka', service);
        } else {
            bgStatus.innerHTML = _t('js.0_ne_udalos_zapustit_vozmozhno_nuzhn', service);
        }
    }, 5000); // 5 секунд
});
    
    bgWebview.addEventListener('did-fail-load', (e) => {
        if (e.errorCode === -3) return;
        console.log('❌ Ошибка:', e.errorCode);
        if (!isPlayingStarted && loadAttempts < 3) {
            setTimeout(() => {
                if (bgWebview && !bgWebview.isDestroyed) {
                    safeLoadURL(bgWebview, url);
                }
            }, 2000);
        }
    });
    
    // Для Яндекс Музыки сразу грузим радио
    if (service === 'Яндекс Музыка') {
        bgWebview.src = 'https://music.yandex.ru/radio';
    } else {
        bgWebview.src = url;
    }
    
    setTimeout(() => {
        if (!isPlayingStarted) {
            bgStatus.innerHTML = _t('js.0_avtozapusk_ne_udalsya_voydite_v_ak', service);
        }
    }, 20000);
}
    
function stopBackgroundPlayer() {
    // Если микс активен, останавливаем его
    if (mixActive) {
        mixActive = false;
        stopMixMonitoring();
        const mixBtn = document.getElementById('bgMixBtn');
        if (mixBtn) {
            mixBtn.style.background = '#9b59b6';
            mixBtn.textContent = _t('js.miks_yandeks_youtube');
        }
    }
    
    if (bgWebview && !bgWebview.isDestroyed) {
        try {
            bgWebview.executeJavaScript(`
                const audio = document.querySelector('audio');
                const video = document.querySelector('video');
                if (audio) audio.pause();
                if (video) video.pause();
            `);
        } catch(e) {}
        bgWebview.remove();
        bgWebview = null;
    }
    bgServiceActive = false;
    const bgStatus = document.getElementById('bgStatus');
    if (bgStatus) {
        bgStatus.innerHTML = _t('js.fonovyy_pleer_ostanovlen');
        bgStatus.style.color = 'var(--text-secondary)';
    }
}
    
    // Инициализация
    createHomePage();
    
    // Логотип M
    const homeLogo = document.getElementById('homeLogo');
    if (homeLogo) {
        homeLogo.addEventListener('click', () => {
            if (globalIsOnHomePage ) {
                hideHomePage();
            } else {
                showHomePage();
            }
        });
    }
    
    // Кнопки фонового плеера
setTimeout(() => {
    const yandexBtn = document.getElementById('bgYandexBtn');
    const youtubeBtn = document.getElementById('bgYoutubeBtn');
    const stopBtn = document.getElementById('stopBgBtn');
    const mixBtn = document.getElementById('bgMixBtn');

    const youtubeRecUrl = 'https://music.youtube.com/watch?v=4n7sCQvOV5Q&list=RDTMAK5uy_n_5IN6hzAOwdCnM8D8rzrs3vDl12UcZpA&autoplay=1';
    
    if (yandexBtn) {
        yandexBtn.onclick = () => startBackgroundPlayer(_t('js.yandeks_muzyka'), 'https://music.yandex.ru', 'yandex-play');
    }
    if (youtubeBtn) {
        youtubeBtn.onclick = () => {
            const playlistUrl = 'https://music.youtube.com/playlist?list=RDTMAK5uy_n_5IN6hzAOwdCnM8D8rzrs3vDl12UcZpA&nocache=' + Date.now();
            startBackgroundPlayer(_t('js.youtube_muzyka'), playlistUrl, 'ytmusic-play-button-renderer');
        };
    }
    if (stopBtn) {
        stopBtn.onclick = () => stopBackgroundPlayer();
    }

const clearStatsBtn = document.getElementById('clearStatsBtn');
if (clearStatsBtn) {
    clearStatsBtn.onclick = () => {
        if (confirm(_t('js.tochno_ochistit_vsyu_statistiku_eto'))) {
            // Очищаем всё!
            localStorage.removeItem('artistListenTime');
            localStorage.removeItem('totalListenTime');
            localStorage.removeItem('dailyListenTime');
            localStorage.removeItem('trackHistory');
            localStorage.removeItem('artistListenTimeSeconds');
            localStorage.removeItem('dailyListenTimeSeconds');
            localStorage.removeItem('totalListenTimeSeconds');
            
            // Очищаем глобальные переменные
            trackHistory = [];
            currentTrackInfo = null;
            currentTrackStartTime = null;
            
            // Сбрасываем накопленное время
            accumulatedTime = 0;
            
            // Сбрасываем счётчики AI
            window.lastAICommentaryTime = null;
            window.tracksSinceLastComment = 0;
            
            // Обновляем UI статистики
            if (typeof updateStatsUI === 'function') {
                updateStatsUI();
            }
            
            // Если home page открыта, обновляем её
            if (globalIsOnHomePage && typeof updateHomeContent === 'function') {
                updateHomeContent();
            }
            
            showToast(_t('js.vsya_statistika_ochischena'), 'success');
        }
    };
}
    
   


}, 500);
});

