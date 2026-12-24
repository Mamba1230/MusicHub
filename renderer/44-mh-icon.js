// ============================================================
// renderer/44-mh-icon.js — анимированная иконка MusicHub
// Генерируется из build/gen_icon.py: правьте генератор, а не этот файл.
// Состояния (data-state у <svg class="mhi">):
//   enter   — вход: планета появляется, кольцо дорисовывается и плавно
//             перекрашивается из золотого в акцент приложения
//   idle    — покой: парение, мерцание звёзд, блик по кольцу
//   loading — долгая загрузка: пульс и спутник, бегущий по кольцу
// Использование:
//   MHIcon.enter(el)              — запустить вход (дальше сам перейдёт в idle)
//   MHIcon.mount(el, 'loading')   — вставить иконку сразу в нужном состоянии
//   MHIcon.setState(el, 'idle' | 'loading')
// ============================================================
const MHIcon = (() => {
    const SVG = "<svg class=\"mhi\" viewBox=\"0 0 1254 1254\" xmlns=\"http://www.w3.org/2000/svg\" data-state=\"enter\">\n<defs>\n<radialGradient id=\"__ID__moon\" cx=\"0.36\" cy=\"0.3\" r=\"0.8\" fx=\"0.36\" fy=\"0.3\"><stop offset=\"0\" stop-color=\"#eeeef2\"/><stop offset=\".42\" stop-color=\"#b3b3bc\"/><stop offset=\".78\" stop-color=\"#63636c\"/><stop offset=\"1\" stop-color=\"#3b3b43\"/></radialGradient>\n<radialGradient id=\"__ID__edge\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\".78\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".38\"/></radialGradient>\n<path id=\"__ID__orbit\" d=\"M -505 0 A 505 128 0 1 1 505 0 A 505 128 0 1 1 -505 0\"/>\n</defs>\n<g class=\"mhi-in\"><g class=\"mhi-float\">\n<g transform=\"translate(635 640) rotate(-22)\"><path class=\"mhi-ring mhi-ring-back\" stroke=\"#FFC530\" pathLength=\"1\" d=\"M -505 0 A 505 128 0 0 1 505 0\"/></g>\n<g class=\"mhi-moon\"><circle cx=\"621\" cy=\"622\" r=\"306\" fill=\"url(#__ID__moon)\"/><g transform=\"translate(645 415) rotate(-10)\"><ellipse rx=\"57\" ry=\"44\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"57\" ry=\"44\" transform=\"translate(-2.9 -3.1)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"4.0\"/></g><g transform=\"translate(518 385) rotate(-20)\"><ellipse rx=\"24\" ry=\"17\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"24\" ry=\"17\" transform=\"translate(-1.2 -1.2)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(475 428) rotate(0)\"><ellipse rx=\"9\" ry=\"8\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"9\" ry=\"8\" transform=\"translate(-0.5 -0.6)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(415 537) rotate(25)\"><ellipse rx=\"44\" ry=\"52\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"44\" ry=\"52\" transform=\"translate(-2.2 -3.6)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"4.0\"/></g><g transform=\"translate(713 625) rotate(-5)\"><ellipse rx=\"88\" ry=\"80\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"88\" ry=\"80\" transform=\"translate(-4.4 -5.6)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"7.2\"/></g><g transform=\"translate(790 468) rotate(0)\"><ellipse rx=\"44\" ry=\"36\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"44\" ry=\"36\" transform=\"translate(-2.2 -2.5)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"3.2\"/></g><g transform=\"translate(833 570) rotate(0)\"><ellipse rx=\"15\" ry=\"18\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"15\" ry=\"18\" transform=\"translate(-0.8 -1.3)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(862 515) rotate(0)\"><ellipse rx=\"9\" ry=\"9\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"9\" ry=\"9\" transform=\"translate(-0.5 -0.6)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(360 650) rotate(0)\"><ellipse rx=\"10\" ry=\"12\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"10\" ry=\"12\" transform=\"translate(-0.5 -0.8)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(441 660) rotate(0)\"><ellipse rx=\"28\" ry=\"30\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"28\" ry=\"30\" transform=\"translate(-1.4 -2.1)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2.5\"/></g><g transform=\"translate(525 782) rotate(10)\"><ellipse rx=\"57\" ry=\"63\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"57\" ry=\"63\" transform=\"translate(-2.9 -4.4)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"5.1\"/></g><g transform=\"translate(396 756) rotate(0)\"><ellipse rx=\"20\" ry=\"25\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"20\" ry=\"25\" transform=\"translate(-1.0 -1.8)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(726 840) rotate(0)\"><ellipse rx=\"43\" ry=\"31\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"43\" ry=\"31\" transform=\"translate(-2.1 -2.2)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2.8\"/></g><g transform=\"translate(655 878) rotate(0)\"><ellipse rx=\"12\" ry=\"8\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"12\" ry=\"8\" transform=\"translate(-0.6 -0.6)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><g transform=\"translate(800 790) rotate(0)\"><ellipse rx=\"12\" ry=\"12\" fill=\"#44444d\" fill-opacity=\".6\"/><ellipse rx=\"12\" ry=\"12\" transform=\"translate(-0.6 -0.8)\" fill=\"none\" stroke=\"#fafafc\" stroke-opacity=\".35\" stroke-width=\"2\"/></g><circle cx=\"621\" cy=\"622\" r=\"306\" fill=\"url(#__ID__edge)\"/></g>\n<g transform=\"translate(635 640) rotate(-22)\">\n<path class=\"mhi-ring mhi-ring-front\" stroke=\"#FFC530\" pathLength=\"1\" d=\"M -505 0 A 505 128 0 0 0 505 0\"/>\n<path class=\"mhi-shine\" pathLength=\"1\" d=\"M -505 0 A 505 128 0 0 0 505 0\"/>\n<circle class=\"mhi-orbiter\" fill=\"#FFC530\" r=\"15\" cx=\"0\" cy=\"0\"><animateMotion dur=\"2.4s\" repeatCount=\"indefinite\"><mpath href=\"#__ID__orbit\"/></animateMotion></circle>\n</g>\n</g></g>\n<g class=\"mhi-sparkles\">\n<g transform=\"translate(928 295)\"><g class=\"mhi-spark\" style=\"--d:.9s\"><path transform=\"scale(88 98)\" d=\"M0,-1 C0.1,-0.35 0.35,-0.1 1,0 C0.35,0.1 0.1,0.35 0,1 C-0.1,0.35 -0.35,0.1 -1,0 C-0.35,-0.1 -0.1,-0.35 0,-1 Z\" fill=\"#FFC933\"/></g></g>\n<g transform=\"translate(980 850)\"><g class=\"mhi-spark\" style=\"--d:1.05s\"><path transform=\"scale(58 64)\" d=\"M0,-1 C0.1,-0.35 0.35,-0.1 1,0 C0.35,0.1 0.1,0.35 0,1 C-0.1,0.35 -0.35,0.1 -1,0 C-0.35,-0.1 -0.1,-0.35 0,-1 Z\" fill=\"#FFC933\"/></g></g>\n</g>\n<g class=\"mhi-dots\"><circle class=\"mhi-dot\" cx=\"410\" cy=\"240\" r=\"5\"/><circle class=\"mhi-dot\" cx=\"720\" cy=\"235\" r=\"9\"/><circle class=\"mhi-dot\" cx=\"302\" cy=\"340\" r=\"10\"/><circle class=\"mhi-dot\" cx=\"206\" cy=\"477\" r=\"6\"/><circle class=\"mhi-dot\" cx=\"190\" cy=\"627\" r=\"6\"/><circle class=\"mhi-dot\" cx=\"1054\" cy=\"692\" r=\"7\"/><circle class=\"mhi-dot\" cx=\"363\" cy=\"955\" r=\"9\"/><circle class=\"mhi-dot\" cx=\"832\" cy=\"983\" r=\"6\"/></g>\n</svg>";
    const CSS = "\n.mhi{display:block;width:100%;height:100%;overflow:visible;--mhi-ring:#FFC530}\n.mhi-ring{fill:none;stroke:var(--mhi-ring);stroke-linecap:round;stroke-dasharray:1 1;stroke-dashoffset:0;transition:stroke .9s ease}\n.mhi-ring-front{stroke-width:40}\n.mhi-ring-back{stroke-width:16}\n.mhi-in,.mhi-float,.mhi-moon,.mhi-spark{transform-box:fill-box;transform-origin:center}\n.mhi-shine{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-dasharray:.12 .88;stroke-dashoffset:0;opacity:0}\n.mhi-orbiter{fill:var(--mhi-ring);opacity:0;transition:opacity .4s ease}\n.mhi-sparkles{filter:drop-shadow(0 0 10px rgba(255,200,60,.45))}\n.mhi-dot{fill:#6d6d76}\n.mhi[data-state=\"enter\"] .mhi-in{animation:mhi-in .8s cubic-bezier(.2,.9,.25,1.15) both}\n.mhi[data-state=\"enter\"] .mhi-ring-back{animation:mhi-draw .7s .2s ease-out both}\n.mhi[data-state=\"enter\"] .mhi-ring-front{animation:mhi-draw .9s .4s ease-in-out both}\n.mhi[data-state=\"enter\"] .mhi-spark{animation:mhi-pop .7s var(--d,0s) cubic-bezier(.3,1.4,.6,1) both}\n.mhi[data-state=\"enter\"] .mhi-dot{animation:mhi-fade .6s 1s both}\n.mhi[data-state=\"idle\"] .mhi-float,.mhi[data-state=\"loading\"] .mhi-float{animation:mhi-float 5s ease-in-out infinite}\n.mhi[data-state=\"idle\"] .mhi-spark,.mhi[data-state=\"loading\"] .mhi-spark{animation:mhi-twinkle 3.4s ease-in-out var(--d,0s) infinite}\n.mhi[data-state=\"idle\"] .mhi-shine,.mhi[data-state=\"loading\"] .mhi-shine{opacity:.5;animation:mhi-shine 4.2s linear infinite}\n.mhi[data-state=\"loading\"] .mhi-moon{animation:mhi-pulse 1.6s ease-in-out infinite}\n.mhi[data-state=\"loading\"] .mhi-orbiter{opacity:1}\n.mhi[data-state=\"loading\"] .mhi-spark{animation-duration:1.4s}\n@keyframes mhi-in{from{opacity:0;transform:scale(.55) rotate(-30deg)}to{opacity:1;transform:none}}\n@keyframes mhi-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes mhi-pop{0%{opacity:0;transform:scale(0) rotate(-90deg)}60%{opacity:1;transform:scale(1.18) rotate(8deg)}100%{opacity:1;transform:scale(1) rotate(0)}}\n@keyframes mhi-fade{from{opacity:0}to{opacity:1}}\n@keyframes mhi-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px)}}\n@keyframes mhi-twinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.72)}}\n@keyframes mhi-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}\n@keyframes mhi-shine{to{stroke-dashoffset:-1}}\n@media (prefers-reduced-motion: reduce){.mhi *{animation:none!important;transition:none!important}}\n";
    const ACCENT_RING = 'var(--accent-color, #1DB954)';
    let seq = 0;

    function injectStyle() {
        if (document.getElementById('mhIconStyles')) return;
        const st = document.createElement('style');
        st.id = 'mhIconStyles';
        st.textContent = CSS;
        document.head.appendChild(st);
    }

    function build(state) {
        injectStyle();
        const uid = 'mhi' + (++seq);   // уникальные id, если иконок на странице несколько
        const tpl = document.createElement('template');
        tpl.innerHTML = SVG.split('__ID__').join(uid + '-');
        const svg = tpl.content.firstElementChild;
        svg.dataset.state = state;
        return svg;
    }

    function mount(container, state = 'idle') {
        if (!container) return null;
        const svg = build(state);
        // Вне входа кольцо сразу в цвете акцента; при входе оно стартует золотым
        if (state !== 'enter') svg.style.setProperty('--mhi-ring', ACCENT_RING);
        container.replaceChildren(svg);
        return svg;
    }

    function enter(container, { recolorAt = 1100, idleAt = 1800 } = {}) {
        const svg = mount(container, 'enter');
        if (!svg) return null;
        // Через recolorAt мс кольцо начинает плавно переходить на акцент (transition в CSS)
        setTimeout(() => svg.style.setProperty('--mhi-ring', ACCENT_RING), recolorAt);
        // Когда вход доигран, переходим в idle, если за это время не выбрали другое состояние
        setTimeout(() => { if (svg.dataset.state === 'enter') svg.dataset.state = 'idle'; }, idleAt);
        return svg;
    }

    function setState(container, state) {
        const svg = container && container.querySelector('svg.mhi');
        if (!svg) return;
        // Пока идёт вход, переход в idle не прерываем: вход сам перейдёт в idle
        if (state === 'idle' && svg.dataset.state === 'enter') return;
        svg.dataset.state = state;
    }

    return { mount, enter, setState };
})();
