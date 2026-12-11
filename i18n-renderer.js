// i18n-renderer.js — локализация MusicHub (окно интерфейса). Подключать ПЕРЕД renderer.js
(function () {
    'use strict';
    var api = (window.electronAPI && window.electronAPI.i18n) || { locale: 'ru_RU', tag: 'ru-RU', dict: {}, dir: 'ltr' };
    var dict = api.dict || {};

    function format(str, args) {
        if (!args || !args.length) return str;
        var named = args.length === 1 && args[0] && typeof args[0] === 'object' ? args[0] : null;
        return str.replace(/\{(\w+)\}/g, function (m, k) {
            var v = named ? named[k] : args[k];
            return v === undefined ? m : String(v);
        });
    }
    // _t('ключ', a, b)   →  строка из locales/*.cfg, {0} {1} подставляются
    window._t = function (key) {
        var v = dict[key];
        return format(v === undefined ? key : v, Array.prototype.slice.call(arguments, 1));
    };
    // _tn('ключ', n)  → ключ.one / .few / .many / .other  (по правилам языка)
    window._tn = function (key, n) {
        var cat = 'other';
        try { cat = new Intl.PluralRules(api.tag).select(n); } catch (e) {}
        var v = dict[key + '.' + cat];
        if (v === undefined) v = dict[key + '.other'];
        if (v === undefined) v = dict[key];
        return format(v === undefined ? key : v, [n].concat(Array.prototype.slice.call(arguments, 2)));
    };

    var ATTRS = ['title', 'placeholder', 'alt', 'aria-label', 'value'];
    function apply(root) {
        root = root || document;
        var list = root.querySelectorAll ? root.querySelectorAll('[data-i18n],[data-i18n-title],[data-i18n-placeholder],[data-i18n-alt],[data-i18n-aria-label],[data-i18n-value]') : [];
        var all = root.nodeType === 1 && root.hasAttribute && /data-i18n/.test(root.outerHTML.slice(0, 400)) ? [root].concat([].slice.call(list)) : list;
        for (var i = 0; i < all.length; i++) {
            var el = all[i], k = el.getAttribute && el.getAttribute('data-i18n');
            if (k && dict[k] !== undefined) el.textContent = dict[k];
            for (var j = 0; j < ATTRS.length; j++) {
                var ak = el.getAttribute && el.getAttribute('data-i18n-' + ATTRS[j]);
                if (ak && dict[ak] !== undefined) el.setAttribute(ATTRS[j], dict[ak]);
            }
        }
    }

    document.documentElement.lang = api.tag;
    document.documentElement.dir = api.dir || 'ltr';
    apply(document);
    document.addEventListener('DOMContentLoaded', function () {
        apply(document);
        initPicker();
        // элементы, которые добавляются в DOM позже (модалки, шаблоны)
        new MutationObserver(function (muts) {
            for (var i = 0; i < muts.length; i++) for (var j = 0; j < muts[i].addedNodes.length; j++) {
                var n = muts[i].addedNodes[j];
                if (n.nodeType === 1) apply(n);
            }
        }).observe(document.body, { childList: true, subtree: true });
    });

    // ---- выбор языка в настройках ----
    function initPicker() {
        var sel = document.getElementById('language-select');
        if (!sel || !api.list) return;
        api.list().then(function (r) {
            sel.innerHTML = '';
            r.locales.forEach(function (l) {
                var o = document.createElement('option');
                o.value = l.id;
                var extra = [l.english && l.english !== l.name ? l.english : '', l.region].filter(Boolean).join(', ');
                o.textContent = l.name + ' — ' + l.id + (extra ? ' (' + extra + ')' : '') + (l.coverage < 100 ? ' · ' + l.coverage + '%' : '');
                sel.appendChild(o);
            });
            sel.value = r.current;
        });
        sel.addEventListener('change', function () {
            if (!confirm(window._t('ui.language_restart_confirm'))) { sel.value = api.locale; return; }
            api.set(sel.value);
        });
        var b1 = document.getElementById('openLocalesBtn'), b2 = document.getElementById('reloadLocalesBtn');
        if (b1) b1.addEventListener('click', function () { api.openFolder(); });
        if (b2) b2.addEventListener('click', function () { api.reload(); });
    }

    window.I18N = { locale: api.locale, tag: api.tag, t: window._t, tn: window._tn, apply: apply };
})();
