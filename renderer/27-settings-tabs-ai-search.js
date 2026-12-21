// ============================================================
// renderer/27-settings-tabs-ai-search.js — Вкладки/поиск в настройках, поиск в YouTube Music через нейросеть
// Часть бывшего renderer.js (строки 12064–12379 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • НАСТРОЙКИ — ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК + ПОИСК
//   • ПОИСК В YOUTUBE MUSIC ЧЕРЕЗ NEUROСЕТЬ
// ============================================================
// ============================================================
// НАСТРОЙКИ — ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК + ПОИСК
// ============================================================
(function initSettingsTabs() {
    function activateTab(tabId) {
        document.querySelectorAll('.settings-nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabId);
        });
        // Прокручиваем контент наверх
        const content = document.getElementById('settingsContent');
        if (content) content.scrollTop = 0;
    }

    document.querySelectorAll('.settings-nav-item').forEach(btn => {
        btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    // Поиск
    const searchInput = document.getElementById('settingsSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();

            if (!q) {
                // Показать только активный таб, вернуть все карточки
                document.querySelectorAll('.settings-tab').forEach(tab => {
                    tab.style.display = '';
                    tab.querySelectorAll('.settings-card').forEach(c => c.style.display = '');
                });
                // Вернуть активную вкладку
                const active = document.querySelector('.settings-nav-item.active');
                if (active) activateTab(active.dataset.tab);
                return;
            }

            // Показываем ВСЕ табы, но прячем карточки, где нет совпадений
            document.querySelectorAll('.settings-tab').forEach(tab => {
                let anyVisible = false;
                tab.querySelectorAll('.settings-card').forEach(card => {
                    const match = card.textContent.toLowerCase().includes(q);
                    card.style.display = match ? '' : 'none';
                    if (match) anyVisible = true;
                });
                tab.style.display = anyVisible ? 'flex' : 'none';
                tab.classList.toggle('active', anyVisible);
            });
        });

        // Enter — сброс поиска
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
            }
        });
    }
})();































// ============================================================
// ПОИСК В YOUTUBE MUSIC ЧЕРЕЗ NEUROСЕТЬ
// ============================================================

// Функция поиска (может вызываться из AI или вручную)
/**
 * Поиск трека/исполнителя в музыкальном сервисе.
 * Приоритет:
 *   1. YouTube Music (если активен) — основной
 *   2. Текущий активный сервис (soundcloud / vk / yandex / custom)
 *   3. Если ничего не активно — временный webview с YouTube Music
 */
function searchYoutubeMusic(query) {
    if (!query || query.trim() === '') {
        showToast(_t('js.vvedite_zapros_dlya_poiska'), 'error');
        return;
    }

    const q = query.trim();
    const encoded = encodeURIComponent(q);
    const doubleEncoded = encodeURIComponent(encoded); // для VK

    console.log(`🔍 Поиск: "${q}"`);

    // === 1. Проверяем YouTube Music ===
    const ytBtn = document.getElementById('btn-youtube');
    const activeWv = document.querySelector('webview.active');

    if (activeWv && activeWv.id === 'youtube') {
        // Уже на YouTube — просто грузим поиск
        safeLoadURL(activeWv, `https://music.youtube.com/search?q=${encoded}`);
        showToast(_t('js.poisk_0', q), 'success');
        return;
    }

    if (ytBtn && activeServices.includes('youtube')) {
        // YouTube активен в сервисах — переключаемся и грузим
        sw('youtube', ytBtn);
        setTimeout(() => {
            const wv = document.querySelector('webview.active');
            if (wv && wv.id === 'youtube') {
                safeLoadURL(wv, `https://music.youtube.com/search?q=${encoded}`);
                showToast(_t('js.poisk_0', q), 'success');
            }
        }, 500);
        return;
    }

    // === 2. YouTube нет — используем текущий активный сервис ===
    if (activeWv && activeWv.id) {
        const serviceId = activeWv.id;

        // Карта URL-шаблонов для каждого сервиса
        const searchUrls = {
            'soundcloud':    `https://soundcloud.com/search?q=${encoded}`,
            'vk':            `https://vk.ru/audio?q=${doubleEncoded}`,       // двойное кодирование
            'yandex':        `https://music.yandex.ru/search?text=${encoded}`,
            'apple music':   `https://music.apple.com/search?term=${encoded}`,
        };

        // Кастомные сайты (custom_N)
        if (serviceId.startsWith('custom_')) {
            const idx = parseInt(serviceId.split('_')[1]);
            const site = customSites[idx];
            if (site && site.url) {
                try {
                    const base = new URL(site.url);
                    // Пытаемся угадать поиск: /search?q=
                    const searchUrl = `${base.origin}/search?q=${encoded}`;
                    safeLoadURL(activeWv, searchUrl);
                    showToast(_t('js.poisk_0_na_1', q, base.hostname), 'success');
                    return;
                } catch (e) {}
            }
        }

        if (searchUrls[serviceId]) {
            safeLoadURL(activeWv, searchUrls[serviceId]);
            const svc = services.find(s => s.id === serviceId);
            showToast(_t('js.poisk_0_v_1', q, svc?.name || serviceId), 'success');
            return;
        }
    }

    // === 3. Fallback: ничего не активно — временный webview с YouTube Music ===
    console.log('🔍 Нет активного сервиса — открываю temp webview');
    openInTempWebview(`https://music.youtube.com/search?q=${encoded}`);
    showToast(_t('js.poisk_0', q), 'success');
}

// Обработка команд от AI
function parseSearchCommand(text) {
    // Проверяем разные форматы
    const patterns = [
        /🔍\[SEARCH:(.+?)\]/,           // 🔍[SEARCH:запрос]
        /🔍\[SEARCH:(.+?)\]/i,           // 🔍[search:запрос]
        /поищи?\s+["']?(.+?)["']?/i,     // "поищи Shape of You"
        /найди\s+["']?(.+?)["']?/i,      // "найди Shape of You"
        /ищи\s+["']?(.+?)["']?/i,        // "ищи Shape of You"
    ];
    
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const query = match[1].trim();
            if (query) {
                return query;
            }
        }
    }
    
    return null;
}

// [обёртка над handleAIResponse перенесена в 42-late-wrappers.js]




// Глобальная функция для консоли
window.searchYoutubeMusic = searchYoutubeMusic;

console.log('🎵 Поиск в YouTube Music через нейросеть готов!');
console.log('📝 Используйте: searchYoutubeMusic("Shape of You")');
console.log('🧠 В чате: "найди Shape of You" или "🔍[SEARCH:Shape of You]"');
































let mediaWs = null;
let mediaStatusConnected = false;

function connectMediaStatus() {
    try {
        mediaWs = new WebSocket('ws://localhost:9876/audio-stream');
        
        mediaWs.onopen = () => {
            console.log('✅ Подключен к статусу плеера (C#)');
            mediaStatusConnected = true;
            
            // Запрашиваем текущий статус
            mediaWs.send(JSON.stringify({ command: 'sync_status' }));
        };
        
        mediaWs.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                
                if (data.type === 'media_status') {
                    // Обновляем UI
                    const titleEl = document.getElementById('homeTrackTitle');
                    const artistEl = document.getElementById('homeTrackArtist');
                    const playBtn = document.getElementById('mediaPlayBtn');
                    
                    if (titleEl) titleEl.textContent = data.data.title || _t('js.ne_igraet');
                    if (artistEl) artistEl.textContent = data.data.artist || '—';
                    
                    // Обновляем состояние Play/Pause
                    if (data.data.isPlaying !== undefined) {
                        isMediaPlaying = data.data.isPlaying;
                        updatePlayButton(data.data.isPlaying);
                    }
                    
                    // Отправляем статус на мобильный сервер
                    if (window.electronAPI && window.electronAPI.sendMobileStatus) {
                        window.electronAPI.sendMobileStatus({
                            title: data.data.title || _t('js.ne_igraet'),
                            artist: data.data.artist || '—',
                            isPlaying: data.data.isPlaying || false,
                            progress: data.data.progress || 0,
                            duration: data.data.duration || 0
                        });
                    }
                }
            } catch (e) {
                // Игнорируем ошибки парсинга
            }
        };
        
        mediaWs.onclose = () => {
            console.log('❌ Отключен от статуса плеера');
            mediaStatusConnected = false;
            setTimeout(connectMediaStatus, 3000);
        };
        
        mediaWs.onerror = () => {
            // Ошибка соединения
        };
    } catch (e) {
        console.log('⚠️ Ошибка подключения к статусу плеера:', e);
    }
}

// Запускаем подключение
// GSMTC watcher already supplies metadata; this endpoint sends PCM, not media_status.


