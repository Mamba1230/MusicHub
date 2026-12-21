// ============================================================
// renderer/38-onboarding-feedback.js — Онбординг, телеметрия, обратная связь, помощь по локальному API
// Часть бывшего renderer.js (строки 15811–16329 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ONBOARDING — приветствие при первом запуске (UPDATED)
//   • ТЕЛЕМЕТРИЯ (СБОР АНОНИМНОЙ СТАТИСТИКИ)
//   • Твой воркер. Убедись, что там есть роут /telemetry и /feedback
//   • ОБРАТНАЯ СВЯЗЬ (ФОРМА ОТЗЫВА)
//   • ПОМОЩЬ ПО ЛОКАЛЬНОМУ API
// ============================================================
// ============================================================
// ONBOARDING — приветствие при первом запуске (UPDATED)
// ============================================================
(function initOnboarding() {
    const STORAGE_KEY = 'onboardingCompleted';
    const TOTAL_STEPS = 4;

    let currentStep = 0;
    let selectedServices = ['yandex', 'youtube'];
    let selectedColor = '#1DB954';
    let lightTheme = false;

    function $all(sel) { return Array.from(document.querySelectorAll(sel)); }

    function showOnboarding() {
        const onb = document.getElementById('onboarding');
        if (!onb) return;

        selectedColor = localStorage.getItem('hubC') || '#1DB954';
        lightTheme = localStorage.getItem('theme') === 'light';

        $all('.onb-color-swatch').forEach(sw => sw.classList.toggle('selected', sw.dataset.color === selectedColor));
        document.getElementById('onbLightTheme').checked = lightTheme;
        $all('.onb-service').forEach(btn => btn.classList.toggle('selected', selectedServices.includes(btn.dataset.service)));

        onb.classList.add('visible');
        currentStep = 0;
        renderStep();
        
        // --- Дублируем элементы карусели для бесконечности ---
        const track = document.querySelector('.onb-carousel-track');
        if (track && track.children.length < 10) {
            const items = Array.from(track.children);
            items.forEach(item => {
                const clone = item.cloneNode(true);
                track.appendChild(clone);
            });
        }
    }

    function hideOnboarding(save = true) {
        const onb = document.getElementById('onboarding');
        if (!onb) return;

        if (save) {
            localStorage.setItem('activeServices', JSON.stringify(selectedServices));
            if (typeof activeServices !== 'undefined') activeServices = [...selectedServices];
            localStorage.setItem('hubC', selectedColor);
            if (typeof changeAccentColor === 'function') changeAccentColor(selectedColor);
            if (document.getElementById('cp')) document.getElementById('cp').value = selectedColor;
            
            const themeStr = lightTheme ? 'light' : 'dark';
            if (typeof changeTheme === 'function') changeTheme(themeStr);
            if (document.getElementById('theme-select')) document.getElementById('theme-select').value = themeStr;

            localStorage.setItem(STORAGE_KEY, 'true');
            
            // Отправляем телеметрию, что онбординг пройден
            if (typeof trackEvent === 'function') {
                trackEvent('onboarding_completed', { services: selectedServices, theme: themeStr });
            }
        }

        onb.classList.add('closing');
        setTimeout(() => onb.classList.remove('visible', 'closing'), 400);

        if (save && typeof showToast === 'function') showToast(_t('js.dobro_pozhalovat_v_musichub'), 'success');
        if (save) {
            setTimeout(() => {
                if (typeof renderServices === 'function') renderServices();
                if (typeof renderServicesList === 'function') renderServicesList();
                if (typeof createWebviews === 'function') createWebviews();
            }, 300);
        }
    }

    function renderStep() {
        $all('.onb-card').forEach(card => card.classList.toggle('active', parseInt(card.dataset.step) === currentStep));
        $all('.onb-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentStep);
            dot.classList.toggle('done', i < currentStep);
        });

        const backBtn = document.getElementById('onbBack');
        const nextBtn = document.getElementById('onbNext');
        const finishBtn = document.getElementById('onbFinish');
        const agreeCheck = document.getElementById('onbAgree');
        const skipBtn = document.getElementById('onbSkip'); // ← Добавили

        backBtn.disabled = currentStep === 0;

        // Блокируем кнопку "Далее", если не согласились (только на 1 шаге)
        if (currentStep === 0) {
            nextBtn.disabled = !agreeCheck.checked;
            skipBtn.style.display = 'none'; // ← Скрываем "Пропустить" на 1 шаге
        } else {
            nextBtn.disabled = false;
            skipBtn.style.display = 'block'; // ← Показываем на остальных
        }

        if (currentStep === TOTAL_STEPS - 1) {
            nextBtn.style.display = 'none';
            finishBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            finishBtn.style.display = 'none';
        }
    }

    function bindEvents() {
        document.getElementById('onbAgree')?.addEventListener('change', renderStep);
        
        document.getElementById('onbNext')?.addEventListener('click', () => {
            if (currentStep < TOTAL_STEPS - 1) { currentStep++; renderStep(); }
        });
        document.getElementById('onbBack')?.addEventListener('click', () => {
            if (currentStep > 0) { currentStep--; renderStep(); }
        });
        document.getElementById('onbFinish')?.addEventListener('click', () => hideOnboarding(true));
        document.getElementById('onbSkip')?.addEventListener('click', () => hideOnboarding(true));

        $all('.onb-service').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.service;
                const idx = selectedServices.indexOf(id);
                if (idx !== -1) {
                    if (selectedServices.length <= 1) return;
                    selectedServices.splice(idx, 1);
                } else {
                    if (selectedServices.length >= 2) selectedServices.shift();
                    selectedServices.push(id);
                }
                $all('.onb-service').forEach(b => b.classList.toggle('selected', selectedServices.includes(b.dataset.service)));
            });
        });

        $all('.onb-color-swatch').forEach(sw => {
            sw.addEventListener('click', () => {
                selectedColor = sw.dataset.color;
                $all('.onb-color-swatch').forEach(s => s.classList.toggle('selected', s.dataset.color === selectedColor));
                if (typeof changeAccentColor === 'function') changeAccentColor(selectedColor);
            });
        });

        document.getElementById('onbLightTheme')?.addEventListener('change', (e) => {
            lightTheme = e.target.checked;
            if (typeof changeTheme === 'function') changeTheme(lightTheme ? 'light' : 'dark');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        bindEvents();
        if (localStorage.getItem(STORAGE_KEY) !== 'true') {
            setTimeout(showOnboarding, 6000);
        }
    });

    window.resetOnboarding = () => { localStorage.removeItem(STORAGE_KEY); console.log('🔄 Сброшено'); };
    window.showOnboardingTest = showOnboarding;
})();



// ============================================================
// ТЕЛЕМЕТРИЯ (СБОР АНОНИМНОЙ СТАТИСТИКИ)
// ============================================================
// Твой воркер. Убедись, что там есть роут /telemetry и /feedback
const ANALYTICS_WORKER = 'https://musichub.mawba-1230.workers.dev'; 

async function trackEvent(action, payload = {}) {
    try {
        const deviceId = await getDeviceId(); // Берем из твоего кода
        await fetch(`${ANALYTICS_WORKER}/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action,
                payload,
                deviceId,
                version: APP_VERSION,
                timestamp: new Date().toISOString()
            })
        });
        console.log(`📊 Телеметрия: ${action}`, payload);
    } catch (e) {
        console.log('Ошибка телеметрии', e);
    }
}
window.trackEvent = trackEvent;

// [обёртка над addReaction перенесена в 42-late-wrappers.js]


// Перехватываем кнопки в окне обновления
const originalShowUpdateModal = window.showUpdateModal;
if (originalShowUpdateModal) {
    window.showUpdateModal = function(data) {
        originalShowUpdateModal(data);
        
        // Вешаем трекеры на кнопки обновления
        setTimeout(() => {
            const dlBtn = document.getElementById('updateDownloadBtn');
            const ignoreBtn = document.getElementById('updateDontShowBtn');
            
            if (dlBtn && !dlBtn.dataset.tracked) {
                dlBtn.dataset.tracked = 'true';
                dlBtn.addEventListener('click', () => trackEvent('update_download', { version: data.latestVersion }));
            }
            if (ignoreBtn && !ignoreBtn.dataset.tracked) {
                ignoreBtn.dataset.tracked = 'true';
                ignoreBtn.addEventListener('click', () => trackEvent('update_ignore', { version: data.latestVersion }));
            }
        }, 100);
    };
}

// Модалка с условиями использования
window.showTermsModal = function() {
    if (document.getElementById('termsModal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'termsModal';
    modal.className = 'mh-modal'; 
    modal.style.zIndex = '2147483647'; // Максимальный приоритет
    
    modal.innerHTML = `
        <div class="mh-modal-backdrop" onclick="document.getElementById('termsModal').remove()"></div>
        <div class="mh-modal-box md" style="text-align: left; margin: auto;">
            <div class="mh-modal-header">
                <h3 class="mh-modal-title"><span class="emoji">📜</span> ${_t('js.usloviya_i_konfidencialnost')}</h3>
                <button class="mh-modal-close" onclick="document.getElementById('termsModal').remove()"><i class="ic ic-close"></i></button>
            </div>
            <div class="mh-modal-body" style="font-size: 13px; line-height: 1.6; color: var(--text-secondary);">
                <p style="margin-bottom: 12px;"><b>${_t('js.1_sbor_dannyh')}</b><br>${_t('js.musichub_sobiraet_anonimnuyu_statist')}</p>
                <p style="margin-bottom: 12px;"><b>${_t('js.2_obratnaya_svyaz')}</b><br>${_t('js.otpravlyaya_otzyv_vy_soglashaetes_s')}</p>
                <p><b>${_t('js.3_bezopasnost')}</b><br>${_t('js.my_ne_sobiraem_vashi_paroli_istoriyu')}</p>
            </div>
            <div class="mh-modal-footer">
                <button class="mh-btn mh-btn-primary" onclick="document.getElementById('termsModal').remove()">${_t('js.ponyatno')}</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Форсируем reflow, чтобы анимация сработала
    void modal.offsetWidth;
    modal.classList.add('open');
};


// ============================================================
// ОБРАТНАЯ СВЯЗЬ (ФОРМА ОТЗЫВА)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const ratingInput = document.getElementById('feedbackRating');
    const ratingStars = document.getElementById('feedbackStars');
    const ratingValue = document.getElementById('feedbackRatingValue');
    const submitBtn = document.getElementById('submitFeedbackBtn');

    if (ratingInput) {
        // Рендер звезд при движении ползунка
        ratingInput.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            ratingValue.textContent = val.toFixed(1);
            
            let starsHtml = '';
            for (let i = 1; i <= 5; i++) {
                if (val >= i) starsHtml += '⭐';
                else if (val >= i - 0.5) starsHtml += '✨'; // Половинка
                else starsHtml += '☆';
            }
            ratingStars.innerHTML = starsHtml;
        });

        // Отправка
        submitBtn.addEventListener('click', async () => {
            const rating = parseFloat(ratingInput.value);
            const text = document.getElementById('feedbackText').value.trim();
            const links = document.getElementById('feedbackLinks').value.trim();

            if (!text && !links && rating === 5) {
                showToast(_t('js.pozhaluysta_napishite_tekst_ili_ukaz'), 'info');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = _t('js.otpravka');

            try {
                const deviceId = await getDeviceId();
                const resp = await fetch(`${ANALYTICS_WORKER}/feedback`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        rating,
                        text,
                        links,
                        deviceId,
                        version: APP_VERSION
                    })
                });

                if (resp.ok) {
                    showToast(_t('js.spasibo_za_otzyv_eto_ochen_pomogaet'), 'success');
                    document.getElementById('feedbackText').value = '';
                    document.getElementById('feedbackLinks').value = '';
                    ratingInput.value = 5;
                    ratingInput.dispatchEvent(new Event('input')); // Сброс звезд
                } else {
                    throw new Error(_t('js.oshibka_servera'));
                }
            } catch (err) {
                console.error(err);
                showToast(_t('js.ne_udalos_otpravit_proverte_internet'), 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = _t('js.otpravit_otzyv');
            }
        });
    }
});











































// ============================================================
// ПОМОЩЬ ПО ЛОКАЛЬНОМУ API
// ============================================================
document.addEventListener('DOMContentLoaded', function initApiHelp() {
    const openBtn = document.getElementById('apiHelpBtn');
    const modal = document.getElementById('apiHelpModal');
    const closeBtn = document.getElementById('apiHelpClose');
    const closeBtn2 = document.getElementById('apiHelpCloseBtn');
    const insertKeyBtn = document.getElementById('apiHelpInsertKey');

    if (!openBtn || !modal) return;

    let currentKey = '';

    // Загружаем ключ один раз (чтобы подставлять в примеры)
    (async () => {
        try {
            if (window.electronAPI && window.electronAPI.getLocalApiKey) {
                currentKey = await window.electronAPI.getLocalApiKey() || '';
            }
        } catch (e) {
            console.warn('Не удалось получить API-ключ:', e);
        }
    })();

    function openModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    closeBtn2?.addEventListener('click', closeModal);

    // Клик по фону — закрыть
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Esc — закрыть
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });

    // Подставить ключ в примеры
    insertKeyBtn?.addEventListener('click', () => {
        if (!currentKey) {
            if (typeof showToast === 'function') showToast(_t('js.klyuch_esche_ne_zagruzhen'), 'error');
            return;
        }

        // Меняем KEY и <key> на реальный ключ в примерах
        modal.querySelectorAll('pre').forEach(pre => {
            pre.textContent = pre.textContent
                .replace(/<key>/g, currentKey)
                .replace(/KEY/g, currentKey);
        });

        // Подставляем в data-copy
        modal.querySelectorAll('.api-copy-example').forEach(btn => {
            const original = btn.dataset.copy || '';
            btn.dataset.copy = original
                .replace(/<key>/g, currentKey)
                .replace(/KEY/g, currentKey);
        });

        if (typeof showToast === 'function') showToast(_t('js.klyuch_podstavlen_v_primery'), 'success');
    });

    // Копирование примеров
    modal.querySelectorAll('.api-copy-example').forEach(btn => {
        btn.addEventListener('click', async () => {
            const text = btn.dataset.copy || '';
            if (!text) return;

            try {
                await navigator.clipboard.writeText(text);
                const original = btn.innerHTML;
                btn.innerHTML = ic('check') + '<span>' + _t('js.skopirovano') + '</span>';
                setTimeout(() => { btn.innerHTML = original; }, 1500);
                if (typeof showToast === 'function') showToast(_t('js.primer_skopirovan'), 'success');
            } catch (e) {
                // Fallback
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                if (typeof showToast === 'function') showToast(_t('js.primer_skopirovan'), 'success');
            }
        });
    });

    console.log('🧭 Помощь по API готова (кнопка ❓ рядом с ключом)');
});




















































 
