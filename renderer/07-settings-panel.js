// ============================================================
// renderer/07-settings-panel.js — Акцентный цвет, режим визуализации, мини-режим, панель настроек, статистика
// Часть бывшего renderer.js (строки 2996–3698 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • АКЦЕНТНЫЙ ЦВЕТ, РЕЖИМ ВИЗУАЛИЗАЦИИ, МИНИ-РЕЖИМ
//   • ПАНЕЛЬ НАСТРОЕК И ПРЕМИУМ-МОДАЛКА
//   • УМНАЯ СТАТИСТИКА
//   • СТАТИСТИКА И ИСТОРИЯ
// ============================================================
// ============================================================
// АКЦЕНТНЫЙ ЦВЕТ, РЕЖИМ ВИЗУАЛИЗАЦИИ, МИНИ-РЕЖИМ
// ============================================================

let isAnimating = false;
let pendingColor = null;

function changeAccentColor(color, animate = true) {
    const currentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954';
    
    if (!animate || currentColor === color) {
        document.documentElement.style.setProperty('--accent-color', color);
        localStorage.setItem('hubC', color);
        return;
    }
    
    if (isAnimating) {
        pendingColor = color;
        return;
    }
    
    isAnimating = true;
    animateColorChange(currentColor, color, 400).then(() => {
        isAnimating = false;
        localStorage.setItem('hubC', color);
        
        if (pendingColor) {
            const nextColor = pendingColor;
            pendingColor = null;
            changeAccentColor(nextColor, true);
        }
    });
}

        function setZoom(value) {
            document.querySelectorAll('webview').forEach(w => { try { w.setZoomFactor(parseFloat(value)); } catch(e) {} });
            localStorage.setItem('hubZoom', value);
        }

function changeVizMode(mode) {
    const premiumModes = ['galaxy', 'aurora', 'vortex', 'starburst']; // премиум-режимы
    if (premiumModes.includes(mode) && !hasFeature('full_viz')) {
        showToast(_t('js.etot_rezhim_vizualizacii_dostupen_v'), 'info');
        if (premiumModes.includes(currentVizMode)) {
            currentVizMode = 'bars';
            document.getElementById('viz-mode').value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
        return;
    }
    currentVizMode = mode;
    localStorage.setItem('vizMode', mode);
}

        function changeBtnEffect(effect) {
            currentBtnEffect = effect;
            localStorage.setItem('btnEffect', effect);
            document.querySelectorAll('.effect-layer').forEach(el => {
                el.classList.remove('pulse', 'glow', 'none');
                el.classList.add(effect);
            });
        }

        function setSensitivity(value) {
            vizSensitivity = parseFloat(value);
            localStorage.setItem('vizSensitivity', value);
        }

function toggleMini(btn) {
    const isActive = btn.classList.toggle('active-util');
    console.log('📌 Always-on-top:', isActive);

    // Вызываем новый метод (см. шаг 2)
    if (window.electronAPI && window.electronAPI.setAlwaysOnTop) {
        window.electronAPI.setAlwaysOnTop(isActive);
    } else {
        // Fallback: если main ещё не обновлён
        window.electronAPI.toggleMini(isActive);
    }

    // Меняем иконку/тултип
    btn.innerHTML = ic('pin');
    btn.title = isActive ? _t('js.okno_poverh_vseh_vkl') : _t('js.zakrepit_poverh_okon');

    localStorage.setItem('alwaysOnTop', isActive ? 'true' : 'false');

    showToast(
        isActive ? _t('js.okno_zakrepleno_poverh_drugih') : _t('js.obychnyy_rezhim'),
        'info'
    );
}

// Восстановление состояния при старте
function initAlwaysOnTop() {
    const btn = document.getElementById('miniBtn');
    if (!btn) return;

    const saved = localStorage.getItem('alwaysOnTop') === 'true';
    if (saved) {
        btn.classList.add('active-util');
        btn.innerHTML = ic('pin');
        btn.title = _t('js.okno_poverh_vseh_vkl');
        window.electronAPI?.setAlwaysOnTop?.(true);
    }
}

// ============================================================
// ПАНЕЛЬ НАСТРОЕК И ПРЕМИУМ-МОДАЛКА
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initAlwaysOnTop, 800);
});

function toggleSettings() {
    const settings = document.getElementById('settings-panel');
    const chatPanel = document.getElementById('chat-panel');
    
    if (chatPanel && chatPanel.classList.contains('visible')) {
        chatPanel.classList.remove('visible');
    }
    
    settings.classList.toggle('visible');
    
    // Обновляем UI аудио при открытии
    if (settings.classList.contains('visible')) {
        setupAudioUI();
        loadModernDevices(); // Перезагружаем устройства
    }
}




        function changeSound(value) {
    const wasEnabled = soundEnabled;
    const oldType = soundType;
    
    soundType = value;
    soundEnabled = value !== 'off';
    localStorage.setItem('switchSound', value);
    
     
    if (soundEnabled && (!wasEnabled || oldType !== value)) {
        setTimeout(() => playSwitchSound(), 50);
    }
}

document.getElementById('resetServicesBtn')?.addEventListener('click', () => {
     
    const defaultServices = ['yandex', 'youtube'];
    
     
    activeServices = [...defaultServices];
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    

    customSites = [];
localStorage.setItem('customSites', JSON.stringify(customSites));
renderCustomSites();

     
    renderServicesList();   
    renderServices();        
    createWebviews();        
    resetServicesToDefault();
    
     
    document.querySelectorAll('webview[id^="custom_"]').forEach(wv => wv.remove());
    
    showToast(_t('js.servisy_sbrosheny_do_standartnyh_yan'), 'success');
});

async function testPremiumExpired() {
    const deviceId = await getDeviceId();
    const response = await fetch('https://premium-api.170610maksim.workers.dev/test-expire', {
        method: 'POST',
        headers: { 'X-Device-Id': deviceId }
    });
    const data = await response.json();
    if (data.success) {
        premiumStatus = { isPremium: false, daysLeft: 0 };
        localStorage.setItem('premium_status', JSON.stringify(premiumStatus));
        updatePremiumUI();
        
         
        if (!hasFeature('full_viz') && currentVizMode !== 'bars') {
            currentVizMode = 'bars';
            document.getElementById('viz-mode').value = 'bars';
            localStorage.setItem('vizMode', 'bars');
        }
        
         
        if (!hasFeature('custom_sites')) {
            customSites = [];
            localStorage.setItem('customSites', JSON.stringify(customSites));
            renderCustomSites();
            renderServices();
        }
        
        showToast(_t('js.premium_otklyuchen_testovyy_rezhim'), 'info');
    }
}

function resetServicesToDefault() {
    const defaultServices = ['yandex', 'youtube'];
    
    activeServices = [...defaultServices];
    localStorage.setItem('activeServices', JSON.stringify(activeServices));
    
    customSites = [];
    localStorage.setItem('customSites', JSON.stringify(customSites));
    renderCustomSites();
    
    renderServicesList();
    renderServices();
    createWebviews();
    
    document.querySelectorAll('webview[id^="custom_"]').forEach(wv => wv.remove());
    
    showToast(_t('js.servisy_sbrosheny_do_standartnyh_yan'), 'success');
}

document.getElementById('premiumInfoBtn')?.addEventListener('click', () => {
    const modal = document.getElementById('premiumModal');
    if (modal) modal.style.display = 'flex';
});

document.getElementById('premiumModalClose')?.addEventListener('click', () => {
    const modal = document.getElementById('premiumModal');
    if (modal) modal.style.display = 'none';
});

 


document.getElementById('premiumRequestCodeBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('premiumEmail').value;
    if (!email || !email.includes('@')) {
        showToast(_t('js.vvedite_korrektnyy_email'), 'error');
        return;
    }
    
    const deviceId = await getDeviceId();
    
    try {
        const response = await fetch(`${PREMIUM_WORKER}/request-activation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, deviceId })
        });
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.kod_otpravlen_na_pochtu'), 'success');
            document.getElementById('premiumStep1').style.display = 'none';
            document.getElementById('premiumStep2').style.display = 'block';
        } else {
            showToast(data.error || _t('js.oshibka'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_2') + err.message, 'error');
    }
});

document.getElementById('premiumActivateBtn')?.addEventListener('click', async () => {
    const code = document.getElementById('premiumCode').value;
    const email = document.getElementById('premiumEmail').value;
    const deviceId = await getDeviceId();
    
    if (!code || code.length !== 6) {
        showToast(_t('js.vvedite_6_znachnyy_kod'), 'error');
        return;
    }
    
    try {
        const response = await fetch(`${PREMIUM_WORKER}/activate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, email, deviceId })
        });
        const data = await response.json();
        
        if (data.success) {
            showToast(_t('js.premium_aktivirovan_perezagruzhaem'), 'success');
            localStorage.removeItem('premium_status');
            await checkPremiumStatus();
            document.getElementById('premiumModal').style.display = 'none';
            location.reload();
        } else {
            showToast(data.error || _t('js.oshibka_aktivacii'), 'error');
        }
    } catch (err) {
        showToast(_t('js.oshibka_2') + err.message, 'error');
    }
});

const premiumInfoBtn = document.getElementById('premiumInfoBtn');
if (premiumInfoBtn) {
    premiumInfoBtn.addEventListener('click', () => {
        const modal = document.getElementById('premiumModal');
        if (modal) {
            modal.style.display = 'flex';
            document.getElementById('premiumStep1').style.display = 'block';
            document.getElementById('premiumStep2').style.display = 'none';
            document.getElementById('premiumEmail').value = '';
            document.getElementById('premiumCode').value = '';
        }
    });
}

 
const premiumModalClose = document.getElementById('premiumModalClose');
if (premiumModalClose) {
    premiumModalClose.addEventListener('click', () => {
        document.getElementById('premiumModal').style.display = 'none';
    });
}

 
const premiumModal = document.getElementById('premiumModal');
if (premiumModal) {
    premiumModal.addEventListener('click', (e) => {
        if (e.target === premiumModal) premiumModal.style.display = 'none';
    });
}

 


const premiumRequestCodeBtn = document.getElementById('premiumRequestCodeBtn');
if (premiumRequestCodeBtn) {
    premiumRequestCodeBtn.addEventListener('click', async () => {
        const email = document.getElementById('premiumEmail').value;
        if (!email || !email.includes('@') || !email.includes('.')) {
            showToast(_t('js.vvedite_korrektnyy_email_2'), 'error');
            return;
        }
        
        const deviceId = await getDeviceId();
        showToast(_t('js.otpravlyaem_kod'), 'info');
        
        try {
            const response = await fetch(`${PREMIUM_WORKER}/request-activation`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, deviceId })
            });
            const data = await response.json();
            
            if (data.success) {
                showToast(_t('js.kod_otpravlen_na_pochtu_2'), 'success');
                document.getElementById('premiumEmailDisplay').textContent = email;
                document.getElementById('premiumStep1').style.display = 'none';
                document.getElementById('premiumStep2').style.display = 'block';
            } else {
                showToast(data.error || _t('js.oshibka_3'), 'error');
            }
        } catch (err) {
            showToast(_t('js.oshibka_soedineniya_s_serverom'), 'error');
        }
    });
}

 
const premiumActivateBtn = document.getElementById('premiumActivateBtn');
if (premiumActivateBtn) {
    premiumActivateBtn.addEventListener('click', async () => {
        const code = document.getElementById('premiumCode').value;
        const email = document.getElementById('premiumEmail').value;
        const deviceId = await getDeviceId();
        
        if (!code || code.length !== 6) {
            showToast(_t('js.vvedite_6_znachnyy_kod_iz_pisma'), 'error');
            return;
        }
        
        showToast(_t('js.proveryaem_kod'), 'info');
        
        try {
            const response = await fetch(`${PREMIUM_WORKER}/activate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, email, deviceId })
            });
            const data = await response.json();
            
            if (data.success) {
                showToast(_t('js.premium_aktivirovan_perezagruzhaem_2'), 'success');
                localStorage.removeItem('premium_status');
                await checkPremiumStatus();
                document.getElementById('premiumModal').style.display = 'none';
                location.reload();
            } else {
                showToast(data.error || _t('js.nevernyy_kod_ili_kod_istek'), 'error');
            }
        } catch (err) {
            showToast(_t('js.oshibka_soedineniya_s_serverom'), 'error');
        }
    });
}










// ========== УМНАЯ СТАТИСТИКА ==========
let currentTrackStartTime = null;
let currentTrackInfo = null;
let isSoundPlaying = false;
let accumulatedTime = 0;
let soundCheckInterval = null;
let totalListenTime = 0;
let lastSoundCheckTime = null;

// Проверка, играет ли звук
async function isSoundActuallyPlaying() {
    return !!(mediaIsPlaying && mediaSource && mediaSource.isOwn);
}

function isValidArtist(artist) {
    if (!artist) return false;
    if (typeof artist !== 'string') return false;
    const trimmed = artist.trim();
    if (trimmed === '') return false;
    if (trimmed === _t('js.neizvesten')) return false;
    if (trimmed === 'Unknown') return false;
    if (trimmed.includes('Яндекс Музыка')) return false;
    if (trimmed.includes('YouTube Music')) return false;
    if (trimmed.includes('собираем музыку')) return false;
    if (trimmed.length > 100) return false; // защита от мусора
    return true;
}


function saveAccumulatedTime() {
    // Если трек играет — добавляем незавершённый интервал
    if (isSoundPlaying && currentTrackStartTime) {
        const elapsed = Math.floor((Date.now() - currentTrackStartTime) / 1000);
        if (elapsed > 0) {
            accumulatedTime += elapsed;
            console.log(`➕ Добавлен незавершённый интервал: ${elapsed} сек (всего ${accumulatedTime})`);
        }
        currentTrackStartTime = null;
    }
    
    if (accumulatedTime >= 30 && currentTrackInfo && isValidArtist(currentTrackInfo.artist)) {
        addListenTimeToArtist(currentTrackInfo.artist, accumulatedTime);
        addTotalListenTime(accumulatedTime);
        updateDailyStats(accumulatedTime);
        console.log(`✅ +${accumulatedTime} сек для "${currentTrackInfo.artist}"`);
    } else if (accumulatedTime > 0 && currentTrackInfo) {
        console.log(`⏭️ Не засчитано ${accumulatedTime} сек (меньше 30) для "${currentTrackInfo.artist}"`);
    }
    
    accumulatedTime = 0;
}

// Обновление статистики при смене трека
async function onTrackChanged(title, artist, service) {
    // Сохраняем накопленное время предыдущего трека
    saveAccumulatedTime();
    
    // Начинаем новый трек
    currentTrackInfo = { title, artist, service };
    currentTrackStartTime = Date.now();
    isSoundPlaying = false;
    accumulatedTime = 0;
    
    // Проверяем звук через 2 секунды
    setTimeout(async () => {
        if (currentTrackInfo?.title === title) {
            isSoundPlaying = await isSoundActuallyPlaying();
            if (isSoundPlaying) {
                console.log(`🎵 Реально играет: ${artist} - ${title}`);
                currentTrackStartTime = Date.now();
            } else {
                console.log(`⚠️ Трек не играет (тихо): ${artist} - ${title}`);
            }
        }
    }, 2000);
}

function checkArtistMilestone(artist) {
    const artistStats = JSON.parse(localStorage.getItem('artistListenTime') || '{}');
    const time = artistStats[artist] || 0;
    const hours = Math.floor(time / 3600);
    
    if (hours === 1 || hours === 5 || hours === 10 || hours === 25 || hours === 50 || hours === 100) {
        showToast(_t('js.dostizhenie_ty_proslushal_0_1_2', artist, hours, getHoursWord(hours)), 'success', true);
        if (typeof addChatMessage === 'function') {
            addChatMessage(_t('js.dostizhenie_ty_proslushal_0_1_2', artist, hours, getHoursWord(hours)), false, 'system');
        }
    }
}

function getHoursWord(hours) {
    return _tn('plural.hours', hours);
}










function startSoundMonitoring() {
    if (soundCheckInterval) clearInterval(soundCheckInterval);
    
    soundCheckInterval = setInterval(async () => {
        if (!currentTrackInfo) return;
        
        const nowPlaying = await isSoundActuallyPlaying();
        const now = Date.now();
        
        // Звук был, а теперь пропал - пауза (сохраняем накопленное время)
        if (isSoundPlaying && !nowPlaying) {
            const elapsed = Math.floor((now - currentTrackStartTime) / 1000);
            if (elapsed > 0) {
                accumulatedTime += elapsed;
                console.log(`⏸️ Пауза. Накоплено ${accumulatedTime} сек (добавлено ${elapsed} сек)`);
            }
            currentTrackStartTime = null;
        }
        
        // Звука не было, а теперь появился - продолжение того же трека
        if (!isSoundPlaying && nowPlaying && currentTrackStartTime === null && currentTrackInfo) {
            console.log(`▶️ Продолжение: ${currentTrackInfo.artist} - ${currentTrackInfo.title}`);
            currentTrackStartTime = now;
        }
        
        // Звук есть и таймер идёт - просто обновляем (ничего не делаем)
        
        isSoundPlaying = nowPlaying;
    }, 1000);
}

// Инициализация статистики при загрузке
function initSmartStats() {
    startSoundMonitoring();
    loadTrackHistory();
}

function isValidTrack(title, artist) {
    if (!artist || !title) return false;
    const a = artist.trim().toLowerCase();
    const t = title.trim().toLowerCase();
    if (a === 'неизвестен' || a === 'unknown') return false;
    if (t.includes('собираем музыку')) return false;
    if (t.includes('яндекс музыка')) return false;
    if (t.includes('youtube music')) return false;
    return true;
}

async function saveTrackToHistory(title, artist, service) {
    if (!(mediaSource && mediaSource.isOwn)) {
        console.log(`⏭️ Чужой источник (${mediaSource?.name || 'не определён'}): "${artist}" - "${title}" в статистику не пишем`);
        return;
    }

    // Ссылка на трек. Яндекс Музыка: прямой ссылки нет — ведём на поиск «автор+название»
    let trackUrl = null;
    if (service === 'yandex') {
        trackUrl = buildYandexSearchUrl(artist, title);
    } else {
        try {
            trackUrl = await Promise.race([
                getCurrentTrackUrl(),
                new Promise(r => setTimeout(() => r(null), 3000)) // таймаут 3с
            ]);
        } catch (e) {
            console.warn('[saveTrackToHistory] не удалось получить URL:', e);
        }
    }

    const now = new Date();
    trackHistory.unshift({ 
        title, 
        artist, 
        timestamp: now.toISOString(), 
        service,
        url: trackUrl  // 🆕
    });
    if (trackHistory.length > 200) trackHistory.pop();
    localStorage.setItem('trackHistory', JSON.stringify(trackHistory));

    onTrackChanged(title, artist, service);
}

// При закрытии приложения сохраняем всё
window.addEventListener('beforeunload', () => {
    if (currentTrackInfo && currentTrackStartTime && isSoundPlaying) {
        const elapsed = Math.floor((Date.now() - currentTrackStartTime) / 1000);
        if (elapsed > 0) {
            accumulatedTime += elapsed;
        }
    }
    saveAccumulatedTime();
    console.log('💾 Статистика сохранена при закрытии');
});















// ========== СТАТИСТИКА И ИСТОРИЯ ==========
let trackHistory = []; // Массив { title, artist, timestamp, service }

// Загрузка истории из localStorage
function loadTrackHistory() {
    const saved = localStorage.getItem('trackHistory');
    if (saved) trackHistory = JSON.parse(saved);
}


// Получить топ исполнителей
function getTopArtists(limit = 5) {
    const artistCount = {};
    trackHistory.forEach(track => {
        if (track.artist && track.artist !== _t('js.neizvesten')) {
            artistCount[track.artist] = (artistCount[track.artist] || 0) + 1;
        }
    });
    return Object.entries(artistCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([name, count]) => ({ name, count }));
}

// Получить статистику за последние N дней
function getStatsForLastDays(days = 7) {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString(I18N.tag, { weekday: 'short' });
        result.push({
            date: dateStr,
            dayName: dayName,
            count: dailyStats[dateStr] || 0
        });
    }
    return result;
}

// Получить AI-комментарий к статистике
async function getAICommentary() {
    const weekStats = getDetailedStatsForLastDays(7);
    const totalMinutes = weekStats.reduce((sum, d) => sum + Math.floor(d.seconds / 60), 0);
    const avgMinutes = Math.round(totalMinutes / 7);
    const topArtists = getTopArtistsByTime(3);
    
    const todayMinutes = Math.floor(weekStats[weekStats.length - 1]?.seconds / 60) || 0;
    const yesterdayMinutes = Math.floor(weekStats[weekStats.length - 2]?.seconds / 60) || 0;
    const trend = todayMinutes > yesterdayMinutes ? _t('js.segodnya_slushaesh_bolshe') : todayMinutes < yesterdayMinutes ? _t('js.segodnya_nemnogo_menshe') : _t('js.derzhish_ritm');
    
    const prompt = _t('js.ty_kreativnyy_muzykalnyy_ekspert_nap', totalMinutes, avgMinutes, topArtists.map(a => _t('js.0_1_min', a.name, a.minutes)).join(', ') || _t('js.poka_ne_opredelilis'), trend);
    
    try {
        const result = await window.electronAPI.askAICommentary(prompt);
        
        if (!result.ok) {
            return getFallbackCommentary(totalMinutes, topArtists, trend);
        }
        
        return result.text;
    } catch (err) {
        console.log('AI commentary error:', err);
        return getFallbackCommentary(totalMinutes, topArtists, trend);
    }
}

function getFallbackCommentary(total, topArtists, trend) {
    const funnyMessages = [
        _t('js.0_trekov_za_nedelyu_1_2', total, topArtists[0]?.name ? _t('js.ty_i_0_ne_razley_voda', topArtists[0].name) : _t('js.muzykalnoe_serdce_betsya_v_ritme'), trend),
        _t('js.0_trekov_eto_moschno_1', total, topArtists[0]?.name ? _t('js.0_uzhe_v_tvoem_serdechke', topArtists[0].name) : _t('js.otkryvaesh_chto_to_novoe')),
        _t('js.vau_0_trekov_za_7_dney_1', total, topArtists[0]?.name ? _t('js.0_tvoy_muzykalnyy_narkotik', topArtists[0].name) : _t('js.novyy_muzykalnyy_rekord')),
        _t('js.0_trekov_1_2', total, trend, topArtists[1]?.name ? _t('js.i_0_tozhe_v_tvoem_pleyliste', topArtists[1].name) : ''),
        _t('js.krutoy_vkus_0', topArtists[0]?.name ? _t('js.0_yavno_tvoy_favorit_1_raz', topArtists[0].name, topArtists[0].count) : _t('js.0_trekov_za_nedelyu_ty_muzykalnyy_ma', total))
    ];
    return funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
}


