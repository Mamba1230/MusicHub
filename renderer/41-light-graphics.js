// ============================================================
// renderer/41-light-graphics.js — Облегчённая графика (переключатель в настройках)
// Часть бывшего renderer.js (строки 17180–17228 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// ============================================================
// MH_LIGHT_GRAPHICS_V1
(function () {
    const KEY = 'mhLightGraphics';

    function apply(enabled) {
        document.documentElement.classList.toggle(
            'mh-light-graphics', enabled
        );
    }

    // Включается пользователем, существующее оформление не меняем молча.
    apply(localStorage.getItem(KEY) === 'true');

    function init() {
        const tab = document.querySelector(
            '.settings-tab[data-tab="startup"]'
        );
        if (!tab || document.getElementById('mhLightGraphics')) return;

        const card = document.createElement('div');
        card.className = 'settings-card';
        card.innerHTML = `
            <div class="card-title">${_t('js.proizvoditelnost_grafiki')}</div>
            <label class="checkbox-label">
                <input type="checkbox" id="mhLightGraphics">
                ${_t('js.oblegchennaya_grafika')}
            </label>
            <div class="setting-hint">
                ${_t('js.bez_chastic_fonovyh_svecheniy_i_tyaz')}
            </div>
        `;

        const input = card.querySelector('input');
        input.checked = localStorage.getItem(KEY) === 'true';
        input.addEventListener('change', () => {
            localStorage.setItem(KEY, String(input.checked));
            apply(input.checked);
        });

        tab.appendChild(card);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

