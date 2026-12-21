// ============================================================
// renderer/40-cover-panel.js — Панель обложки
// Часть бывшего renderer.js (строки 17145–17179 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПАНЕЛЬ ОБЛОЖКИ
// ============================================================
// ============================================================
// ПАНЕЛЬ ОБЛОЖКИ
// ============================================================

function updatePanelArtwork(artworkUrl, trackTitle, trackArtist) {
    const panelArtwork = document.getElementById('panelArtwork');
    const panelTitle = document.getElementById('panelTrackTitle');
    const panelArtist = document.getElementById('panelTrackArtist');
    
    // Обложка
    if (panelArtwork) {
        if (artworkUrl && artworkUrl !== 'null' && artworkUrl !== 'undefined' && artworkUrl !== '') {
            panelArtwork.src = artworkUrl;
            panelArtwork.style.display = 'block';
        } else {
            panelArtwork.src = '';
            panelArtwork.style.display = 'none';
        }
    }
    
    // Название трека
    if (panelTitle) {
        panelTitle.textContent = trackTitle || '—';
    }
    
    // Исполнитель
    if (panelArtist) {
        panelArtist.textContent = trackArtist || '—';
    }
}

setTimeout(() => {
    initChat();
}, 1000);

