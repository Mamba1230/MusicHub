// ============================================================
// renderer/20-history.js — История прослушивания
// Часть бывшего renderer.js (строки 8956–9104 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ИСТОРИЯ ПРОСЛУШИВАНИЯ
// ============================================================
// ============================================================
// ИСТОРИЯ ПРОСЛУШИВАНИЯ
// ============================================================
function renderTrackHistory(limit = 15) {
    const container = document.getElementById('historyContainer');
    if (!container) return;

    // trackHistory — глобальный массив { title, artist, timestamp, service, url }
    if (!Array.isArray(trackHistory) || trackHistory.length === 0) {
        container.innerHTML = `
            <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0; text-align: center;">
                ${_t('js.poka_pusto_vklyuchi_muzyku')}
            </div>
        `;
        return;
    }

    container.innerHTML = trackHistory
        .slice(0, limit)
        .map((item, idx) => {
            const time = new Date(item.timestamp);
            const now = new Date();
            const diffMs = now - time;
            const diffMin = Math.floor(diffMs / 60000);
            const diffHour = Math.floor(diffMs / 3600000);
            const diffDay = Math.floor(diffMs / 86400000);

            let timeLabel;
            if (diffMin < 1) timeLabel = _t('js.tolko_chto');
            else if (diffMin < 60) timeLabel = _t('js.0_min_nazad', diffMin);
            else if (diffHour < 24) timeLabel = _t('js.0_ch_nazad', diffHour);
            else if (diffDay === 1) timeLabel = _t('js.vchera');
            else if (diffDay < 7) timeLabel = _t('js.0_dn_nazad', diffDay);
            else timeLabel = time.toLocaleDateString(I18N.tag);

            // 🆕 Кнопка "Поделиться" / переход
            // Яндекс Музыка: ссылка всегда строится поиском по «автор+название» (в т.ч. для старых записей)
            const itemUrl = item.service === 'yandex'
                ? buildYandexSearchUrl(item.artist, item.title)
                : item.url;
            const shareBtn = itemUrl
                ? `<button class="history-share-btn" data-idx="${idx}" data-url="${escapeHtml(itemUrl)}" title="${_t('js.otkryt_trek')}"><i class="ic ic-link"></i></button>`
                : '';

            return `
                <div class="history-item">
                    <div class="history-item-icon"><i class="ic ic-music"></i></div>
                    <div class="history-item-info">
                        <div class="history-item-title">${escapeHtml(item.title || _t('js.bez_nazvaniya'))}</div>
                        <div class="history-item-artist">${escapeHtml(item.artist || _t('js.neizvesten'))}</div>
                    </div>
                    <div class="history-item-time">${timeLabel}</div>
                    ${shareBtn}
                </div>
            `;
        })
        .join('');

    // 🆕 Обработчик клика по "Поделиться"
container.querySelectorAll('.history-share-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = btn.dataset.url;
        if (!url) return;
        
        // Добавляем префикс и открываем внутри MusicHub
        const musichubUrl = url.startsWith('musichub://') ? url : `musichub://${url}`;
        window.electronAPI.openMusichubUrl(musichubUrl);
    });
});

}

// Обновляем историю при открытии домашней страницы
// (внутри updateHomeContent в конце функции добавь вызов)

async function updateStatsUI() {
    if (typeof getTopArtistsByTime !== 'function') return;

    const topArtistsContainer = document.getElementById('topArtistsContainer');
    const statsContainer = document.getElementById('statsContainer');
    const totalContainer = document.getElementById('totalStatsContainer');
    const commentaryContainer = document.getElementById('aiCommentary');

    const topArtists = getTopArtistsByTime(3);
    const total = getTotalListenTime();

    // Топ-исполнители
    if (topArtistsContainer) {
        if (topArtists.length > 0) {
            topArtistsContainer.innerHTML = topArtists.map((a, i) => `
                <div class="top-artist-item">
                    <div class="top-artist-rank">${i + 1}</div>
                    <div class="top-artist-name">${escapeHtml(a.name)}</div>
                    <div class="top-artist-time">${a.formatted}</div>
                </div>
            `).join('');
        } else {
            topArtistsContainer.innerHTML = `
                <div style="font-size: 12px; color: var(--text-secondary); opacity: 0.6; padding: 10px 0;">
                    ${_t('js.slushay_muzyku_ot_30_sekund_2')}
                </div>
            `;
        }
    }

    // Неделя
    if (statsContainer) {
        const weekStats = getDetailedStatsForLastDays(7);
        const maxMinutes = Math.max(...weekStats.map(s => Math.floor(s.seconds / 60)), 1);

        statsContainer.innerHTML = weekStats.map(day => {
            const minutes = Math.floor(day.seconds / 60);
            const height = Math.max(4, (minutes / maxMinutes) * 60);
            return `
                <div class="week-bar" title="${_t('js.min_n', minutes)}">
                    <div class="week-bar-fill" style="height: ${height}px;"></div>
                    <div class="week-bar-label">${day.dayName}</div>
                    <div class="week-bar-value">${minutes}${_t('js.m')}</div>
                </div>
            `;
        }).join('');
    }

    // Итого
    if (totalContainer) {
        totalContainer.innerHTML = `${_t('js.vsego_proslushano')} <strong>${total.formatted}</strong>`;
    }

    // AI-комментарий
    if (commentaryContainer && globalIsOnHomePage) {
        try {
            const commentary = await getAICommentary();
            commentaryContainer.innerHTML = `${ic('chat')}${commentary}`;
        } catch (e) {
            commentaryContainer.innerHTML = _t('js.muzyka_eto_zhizn');
        }
    }
}










