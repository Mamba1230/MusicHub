// ============================================================
// renderer/42-late-wrappers.js — Обёртки над changeAccentColor / handleAIResponse / addReaction (должны грузиться после финальных версий функций)
// Часть бывшего renderer.js (строки 17229–17272 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// ============================================================
// MH_LATE_WRAPPERS
// Обёртки над функциями, чья ФИНАЛЬНАЯ версия объявлена в более поздних файлах.
// В единой версии renderer.js function-объявления всплывали (hoisting), поэтому обёртка
// всегда ложилась поверх последней версии. В раздельных <script> последний файл
// переобъявил бы функцию и затёр обёртку, поэтому обёртки ставятся здесь, после всех.

// Перехват изменения цвета
const originalChangeAccentColor = window.changeAccentColor;
if (originalChangeAccentColor) {
    window.changeAccentColor = function(color) {
        originalChangeAccentColor(color);
        setTimeout(broadcastStatusToPlugins, 100);
    };
}

// Модифицируем обработчик AI ответа
const originalHandleAIResponse = handleAIResponse;
handleAIResponse = function(text) {
    // Проверяем поисковую команду
    const searchQuery = parseSearchCommand(text);
    if (searchQuery) {
        // Выполняем поиск
        searchYoutubeMusic(searchQuery);
        
        // Возвращаем красивый ответ
        return _t('js.ischu_0_v_youtube_music', searchQuery);
    }
    
    // Если нет поиска - используем старую логику
    if (originalHandleAIResponse) {
        return originalHandleAIResponse(text);
    }
    
    return text;
};

// Перехватываем реакции в чате
const originalAddReaction = window.addReaction;
if (originalAddReaction) {
    window.addReaction = function(messageId, emoji) {
        originalAddReaction(messageId, emoji);
        trackEvent('chat_reaction', { emoji: emoji });
    };
}
