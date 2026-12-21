// ============================================================
// renderer/28-mobile-sync.js — Определение play/pause по аудио от C#, статус в мобильный сервер, перемотка с мобильного
// Часть бывшего renderer.js (строки 12380–12691 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ОПРЕДЕЛЕНИЕ PLAY/PAUSE ПО АУДИОДАННЫМ ОТ C#
//   • ОТПРАВКА СТАТУСА В МОБИЛЬНЫЙ СЕРВЕР
//   • ПЕРЕМОТКА С МОБИЛЬНОГО
// ============================================================
// ============================================================
// ОПРЕДЕЛЕНИЕ PLAY/PAUSE ПО АУДИОДАННЫМ ОТ C#
// ============================================================

function getPacketPeak(buffer) {
    if (buffer.byteLength <= 4) return 0;
    const pcmLen = new DataView(buffer).getInt32(0, true);
    if (pcmLen <= 4) return 0;
    const count = Math.min(pcmLen >> 1, (buffer.byteLength - 4) >> 1);
    const samples = new Int16Array(buffer, 4, count);
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
        const v = samples[i] < 0 ? -samples[i] : samples[i];
        if (v > peak) peak = v;
    }
    return peak;
}

function connectToAudioStream() {
    try {
        audioWs = new WebSocket('ws://localhost:9876/audio-stream');
        audioWs.binaryType = 'arraybuffer';

        audioWs.onopen = () => {
            console.log('✅ Подключен к аудиопотоку C#');
            audioConnected = true;
            audioGotPackets = false;
            audioSince = Date.now();
        };

        audioWs.onmessage = (event) => {
            if (!(event.data instanceof ArrayBuffer)) return;
            audioGotPackets = true;
            if (getPacketPeak(event.data) > AUDIO_SOUND_PEAK) {
                lastSoundAt = Date.now();
                if (!audioPlaying) {
                    audioPlaying = true;
                    recheckPlayState();   // звук вернулся — снимаем «паузу по тишине»
                }
            }
        };

        audioWs.onclose = () => {
            console.log('❌ Отключен от аудиопотока C#');
            audioConnected = false;
            audioGotPackets = false;
            audioPlaying = false;
            recheckPlayState();           // потока нет — верим системной сессии
            setTimeout(connectToAudioStream, 3000);
        };

        audioWs.onerror = () => { /* за ошибкой всегда идёт onclose, он и переподключит */ };
    } catch (e) {
        console.log('⚠️ Ошибка подключения к аудиопотоку:', e);
        setTimeout(connectToAudioStream, 5000);
    }
}

// Тишина приходит не пакетом, а его отсутствием/нулями — поэтому проверяем по таймеру
setInterval(() => {
    if (audioPlaying && Date.now() - lastSoundAt > AUDIO_SILENCE_MS) audioPlaying = false;
    recheckPlayState();
}, 500);
setTimeout(connectToAudioStream, 2500);

// Индикатор звука в UI
function updateSoundIndicator(isPlaying) {
    const indicator = document.getElementById('soundIndicator');
    const status = document.getElementById('soundStatus');
    
    if (indicator) {
        indicator.style.width = isPlaying ? '100%' : '0%';
        indicator.style.background = isPlaying ? 'var(--accent-color, #1DB954)' : '#444';
        indicator.style.transition = 'width 0.3s';
    }
    
    if (status) {
        status.innerHTML = isPlaying ? ic('play') : ic('pause');
        status.style.color = isPlaying ? 'var(--accent-color, #1DB954)' : '#888';
    }
}




// Остановка при закрытии
window.addEventListener('beforeunload', () => {
    if (audioWs) {
        try { audioWs.close(); } catch(e) {}
    }
});

// Для отладки
window.audioDebug = {
    connected: () => audioConnected,
    playing: () => audioPlaying,
    reconnect: connectToAudioStream
};

console.log('🎤 Audio stream listener готов');

// ============================================================
// ОТПРАВКА СТАТУСА В МОБИЛЬНЫЙ СЕРВЕР
// ============================================================

let mobileStatusInterval = null;
let lastSentStatus = '';




function sendMobileStatusUpdate() {
    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
        // Отправляем ТОЛЬКО обновления, а не всё
        const status = {
            // Только если есть название
            ...(currentTrackTitle && currentTrackTitle !== _t('js.ne_igraet') && { title: currentTrackTitle }),
            ...(currentTrackArtist && currentTrackArtist !== '—' && { artist: currentTrackArtist }),
            ...(currentArtwork && { artwork: currentArtwork }),
            duration: trackDurationSeconds || 0,
            isPlaying: isMediaPlaying || false,
            volume: currentMediaVolume / 100 || 0.5,
            progress: trackProgressSeconds || 0,
            service: document.querySelector('webview.active')?.id || 'unknown',
            accentColor: getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#1DB954'
        };
        
        window.electronAPI.sendMobileStatus(status);
    }
}

function sendMobileStatus() {
    // Получаем информацию из DOM домашней страницы
    const titleEl = document.getElementById('homeTrackTitle');
    const artistEl = document.getElementById('homeTrackArtist');
    const artworkEl = document.getElementById('homeArtwork');
    const serviceEl = document.getElementById('homeService');
    
    // Получаем акцентный цвет
    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-color').trim() || '#1DB954';
    
    // Получаем информацию о текущем треке из медиа-инфо
    let trackTitle = titleEl?.textContent || _t('js.ne_igraet');
    let trackArtist = artistEl?.textContent || '—';
    let artworkUrl = artworkEl?.src || '';
    
    // Если на домашней странице нет информации — пробуем из panelArtwork
    if (trackTitle === _t('js.ne_igraet') || trackTitle === '-') {
        const panelTitle = document.getElementById('panelTrackTitle');
        const panelArtwork = document.getElementById('panelArtwork');
        if (panelTitle && panelTitle.textContent !== '—') {
            trackTitle = panelTitle.textContent;
        }
        if (panelArtwork && panelArtwork.src && panelArtwork.src !== '') {
            artworkUrl = panelArtwork.src;
        }
    }
    

    
    // Если всё ещё нет — пробуем из mediaInfo
    if (trackTitle === _t('js.ne_igraet') || trackTitle === '-') {
        // Используем данные из последнего трека
        if (window.lastTrackInfo) {
            trackTitle = window.lastTrackInfo.title || _t('js.ne_igraet');
            trackArtist = window.lastTrackInfo.artist || '—';
        }
    }
    
    // Формируем статус
    const status = {
        title: trackTitle,
        artist: trackArtist,
        artwork: artworkUrl,
        isPlaying: isMediaPlaying || false,
        volume: currentMediaVolume / 100,
        service: document.querySelector('webview.active')?.id || 'unknown',
        accentColor: accentColor // ← Добавляем акцентный цвет
    };
    
    // Отправляем только если изменилось
    const statusStr = JSON.stringify(status);
    if (statusStr !== lastSentStatus) {
        lastSentStatus = statusStr;
        if (window.electronAPI && window.electronAPI.sendMobileStatus) {
            window.electronAPI.sendMobileStatus(status);
        }
    }
}

// Запускаем отправку статуса каждые 2 секунды
function initMobileStatus() {
    if (mobileStatusInterval) clearInterval(mobileStatusInterval);
    mobileStatusInterval = setInterval(sendMobileStatus, 1000);
}

// Запускаем при загрузке
setTimeout(initMobileStatus, 3000);

// Обработчики команд с мобильного
if (window.electronAPI && window.electronAPI.onMobileCommand) {
    window.electronAPI.onMobileCommand((event, command) => {
        console.log('📱 Команда с телефона:', command);
        switch(command) {
            case 'playpause':
                handlePlayPause();
                break;
            case 'next':
                handleNext();
                break;
            case 'prev':
                handlePrevious();
                break;
        }
    });
}

if (window.electronAPI && window.electronAPI.onApiControl) {
    window.electronAPI.onApiControl((data) => {
        console.log('🔌 API control:', data);
        switch (data?.action) {
            case 'playpause': handlePlayPause(); break;
            case 'next': handleNext(); break;
            case 'previous': handlePrevious(); break;
            case 'stop': handleStop(); break;
        }
    });
}

// ========== ПЕРЕМОТКА С МОБИЛЬНОГО ==========
if (window.electronAPI && window.electronAPI.onMobileSeek) {
    window.electronAPI.onMobileSeek((sec) => {
        if (!mediaTimeline) return;
        const targetMs = mediaTimeline.start_ms + sec * 1000;
        console.log(`📱 Мобильная перемотка на ${sec.toFixed(1)} сек → ${Math.round(targetMs)} мс`);
        seekToMs(targetMs);
    });
}

if (window.electronAPI && window.electronAPI.onMobileSeekBy) {
    window.electronAPI.onMobileSeekBy((deltaSec) => {
        if (!mediaTimeline) return;
        console.log(`📱 Мобильная перемотка на ${deltaSec} сек`);
        seekByMs(deltaSec * 1000);
    });
}

if (window.electronAPI && window.electronAPI.onMobileVolume) {
    window.electronAPI.onMobileVolume((event, volume) => {
        console.log('📱 Громкость с телефона:', volume);
        setMediaVolume(volume * 100);
        syncVolumeUI(volume * 100);
    });
}

























































