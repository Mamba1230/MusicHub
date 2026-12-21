// ============================================================
// renderer/21-debug-plugin.js — Встроенный (виртуальный) плагин Debug Tool
// Часть бывшего renderer.js (строки 9105–9313 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ВСТРОЕННЫЙ (ВИРТУАЛЬНЫЙ) ПЛАГИН — Debug Tool
// ============================================================
// ============================================================
// ВСТРОЕННЫЙ (ВИРТУАЛЬНЫЙ) ПЛАГИН — Debug Tool
// ============================================================
(function injectVirtualDebugPlugin() {
    const VIRTUAL_PLUGIN = {
        id: '_debug_tool',
        name: '🔧 Debug Tool',
        version: '1.0.0',
        description: _t('js.vstroennaya_panel_razrabotchika'),
        author: 'MusicHub',
        icon: null,
        hidden: true,
        isVirtual: true   // ← флаг, что это встроенный
    };

    // Сохраняем оригинальные методы
    const originalGetPlugins = window.electronAPI.getPlugins;
    const originalOpenPopup = window.electronAPI.openPluginPopup;
    const originalUninstall = window.electronAPI.uninstallPlugin;

    // 1. getPlugins() — подмешиваем виртуальный плагин
    window.electronAPI.getPlugins = async function (...args) {
        const real = await originalGetPlugins.apply(this, args);
        const list = Array.isArray(real) ? real : [];

        // Не дублируем, если уже есть
        if (list.some(p => p.id === VIRTUAL_PLUGIN.id)) return list;

        return [...list, { ...VIRTUAL_PLUGIN }];
    };

    // 2. openPluginPopup() — перехватываем открытие дебаг-плагина
    window.electronAPI.openPluginPopup = async function (pluginId, ...args) {
        if (pluginId === VIRTUAL_PLUGIN.id) {
            openDebugToolWindow();
            return { success: true };
        }
        return originalOpenPopup.apply(this, [pluginId, ...args]);
    };

    // 3. uninstallPlugin() — запрещаем удалять
    window.electronAPI.uninstallPlugin = async function (pluginId, ...args) {
        if (pluginId === VIRTUAL_PLUGIN.id) {
            showToast(_t('js.vstroennyy_plagin_nelzya_udalit'), 'info');
            return { success: false, error: 'Cannot uninstall built-in plugin' };
        }
        return originalUninstall.apply(this, [pluginId, ...args]);
    };

    console.log('🔧 Виртуальный Debug Tool внедрён в список плагинов');
})();






























































































































































