// ============================================================
// renderer/09-settings-premium-ui.js — Обработчики настроек, премиум: обновление UI
// Часть бывшего renderer.js (строки 3977–4385 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ОБРАБОТЧИКИ НАСТРОЕК
//   • ПРЕМИУМ: ОБНОВЛЕНИЕ UI
// ============================================================
// ========== ОБРАБОТЧИКИ НАСТРОЕК ==========

// Обработчик изменения страницы запуска
document.getElementById('startupPage')?.addEventListener('change', (e) => {
    const page = e.target.value;
    applyStartupPage(page);
    
    // Отправляем в main для сохранения
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
    }
    
    showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'info');
});

let startupPageFromMain = null;

// Обработчик из main для инициализации
if (window.electronAPI && window.electronAPI.onInitStartupPage) {
    window.electronAPI.onInitStartupPage((event, page) => {
        console.log(`📥 Получена startupPage из main: ${page}`);
        if (page) {
            startupPageFromMain = page;
            localStorage.setItem('startupPage', page);
            startupPage = page;
            const select = document.getElementById('startupPage');
            if (select) select.value = page;
        }
    });
}
document.addEventListener('DOMContentLoaded', function() {
    // Если еще не пришло из main, берем из localStorage
    if (startupPageFromMain === null) {
        loadStartupPageSetting();
    }

});



let startupPage = 'last';
let isFirstStart = true;

// Загрузка настройки из localStorage
function loadStartupPageSetting() {
    const saved = localStorage.getItem('startupPage');
    if (saved) {
        startupPage = saved;
    } else {
        startupPage = 'last';
        localStorage.setItem('startupPage', 'last');
    }
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) {
        select.value = startupPage;
    }
    
    console.log(`📌 Загружена настройка startupPage: ${startupPage}`);
    return startupPage;
}

// Принудительное сохранение (с синхронизацией с main)
function forceSaveStartupPage(page) {
    // Сохраняем в localStorage
    localStorage.setItem('startupPage', page);
    startupPage = page;
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    // Отправляем в main для сохранения в config.json
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
        console.log(`📤 Отправлено в main: ${page}`);
    }
    
    // Дополнительная проверка - сохраняем в sessionStorage как резерв
    sessionStorage.setItem('startupPage', page);
    
    console.log(`💾 Принудительно сохранена страница запуска: ${page}`);
    console.log(`📋 localStorage: ${localStorage.getItem('startupPage')}`);
    
    // Показываем уведомление
    if (typeof showToast === 'function') {
        showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'success');
    }
}

// Загружаем настройку при старте
loadStartupPageSetting();

// Обработчик изменения select (гарантированно один)
document.addEventListener('DOMContentLoaded', function() {
    const startupSelect = document.getElementById('startupPage');
    if (startupSelect) {
        // Удаляем старые обработчики, чтобы избежать дублирования
        const newSelect = startupSelect.cloneNode(true);
        startupSelect.parentNode.replaceChild(newSelect, startupSelect);
        
        // Устанавливаем значение из localStorage
        const savedPage = localStorage.getItem('startupPage') || 'last';
        newSelect.value = savedPage;
        console.log(`📌 Select установлен на: ${savedPage}`);
        
        // Обработчик изменения
        newSelect.addEventListener('change', function(e) {
            const page = e.target.value;
            console.log(`🔄 Изменён select на: ${page}`);
            forceSaveStartupPage(page);
        });
    }
});

// Обработчик из main для инициализации (при старте)
if (window.electronAPI && window.electronAPI.onInitStartupPage) {
    window.electronAPI.onInitStartupPage((event, page) => {
        console.log(`📥 Получена startupPage из main: ${page}`);
        if (page) {
            localStorage.setItem('startupPage', page);
            startupPage = page;
            const select = document.getElementById('startupPage');
            if (select) select.value = page;
        }
    });
}

// Тестовая функция для консоли
window.testStartupPage = function(page) {
    console.log(`🧪 Тест: устанавливаю startupPage = ${page}`);
    forceSaveStartupPage(page);
    
    setTimeout(() => {
        const saved = localStorage.getItem('startupPage');
        console.log(`📋 В localStorage: ${saved}`);
        // Проверяем select
        const select = document.getElementById('startupPage');
        if (select) {
            console.log(`📋 В select: ${select.value}`);
        }
    }, 500);
};







































// Обработчики форм
document.getElementById('loginBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    await login(email, password);
});

document.getElementById('registerBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('regEmail').value;
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    
    if (password !== confirm) {
        showToast(_t('js.paroli_ne_sovpadayut'), 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast(_t('js.parol_dolzhen_byt_minimum_6_simvolov'), 'error');
        return;
    }
    
    await register(email, password, username);
});

document.getElementById('guestBtn')?.addEventListener('click', async () => {
    await guestLogin();
});

document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await logout();
});

// ============================================================
// ПРЕМИУМ: ОБНОВЛЕНИЕ UI
// ============================================================

// Обновление UI Premium
function updatePremiumUI() {
    const premiumStatusDiv = document.getElementById('premiumStatus');
    const premiumBuyBtn = document.getElementById('premiumBuyBtn');
    
    if (premiumStatusDiv) {
        if (currentUser?.isPremium) {
            premiumStatusDiv.innerHTML = _t('js.premium_aktiven_0', currentUser.isGuest ? _t('js.gostevoy_rezhim') : currentUser.username);
            premiumStatusDiv.style.color = 'gold';
        } else {
            premiumStatusDiv.innerHTML = _t('js.besplatnaya_versiya_zaregistriruytes');
            premiumStatusDiv.style.color = '#888';
        }
    }
    
    // Меняем кнопку "Купить Premium" на "Зарегистрироваться" для гостей
    if (premiumBuyBtn) {
        if (currentUser?.isGuest) {
            premiumBuyBtn.textContent = _t('js.zaregistrirovatsya');
            premiumBuyBtn.onclick = () => showAuthModal();
        } else if (currentUser) {
            premiumBuyBtn.textContent = _t('js.moy_akkaunt');
            premiumBuyBtn.onclick = () => showAuthModal();
        } else {
            premiumBuyBtn.textContent = _t('js.voyti');
            premiumBuyBtn.onclick = () => showAuthModal();
        }
    }
    
    // Показываем/скрываем кнопку выхода
    const logoutBtn = document.getElementById('logoutHeaderBtn');
    if (logoutBtn) {
        logoutBtn.style.display = currentUser && !currentUser.isGuest ? 'block' : 'none';
    }
}



// Инициализация
document.addEventListener('DOMContentLoaded', async () => {
    currentUser = { isGuest: true, username: _t('js.gost'), isPremium: true };
    updatePremiumUI();

    await initAudioSettings();
    
    // Добавляем кнопку выхода в настройки
    const settingsPanel = document.getElementById('settings-panel');
    if (settingsPanel && !document.getElementById('logoutHeaderBtn')) {
        const logoutBtn = document.createElement('button');
        logoutBtn.id = 'logoutHeaderBtn';
        logoutBtn.textContent = _t('js.vyyti_iz_akkaunta');
        logoutBtn.style.cssText = 'background: #ff4444; color: white; margin-top: 10px;';
        logoutBtn.onclick = async () => {
            await logout();
            closeAuthModal();
        };
        logoutBtn.style.display = 'none';
        settingsPanel.appendChild(logoutBtn);
    }

// Логотип M - ждём загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    const homeLogo = document.getElementById('homeLogo');
    if (homeLogo) {
        console.log('✅ Логотип M найден, добавляем обработчик');
        homeLogo.addEventListener('click', () => {
            console.log('🖱️ Клик по логотипу M, globalIsOnHomePage  =', globalIsOnHomePage );
            // По клику на M настройки скрываются; открыть их снова можно в любой момент, в том числе на домашней странице
            const sp = document.getElementById('settings-panel');
            if (sp) sp.classList.remove('visible');
            if (globalIsOnHomePage) {
                hideHomePage();
            } else {
                showHomePage();
            }
        });
    } else {
        console.error('❌ Логотип M не найден в DOM!');
    }
    
    // Также проверяем наличие homePage
    const homePage = document.getElementById('homePage');
    if (homePage) {
        console.log('✅ homePage найдена в DOM');
    } else {
        console.error('❌ homePage не найдена в DOM!');
    }
});


const urlBar = document.querySelector('.url-bar');
if (urlBar) {
    urlBar.style.cursor = 'pointer';
    
    let shiftPressed = false;
    
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Shift') shiftPressed = true;
    });
    window.addEventListener('keyup', (e) => {
        if (e.key === 'Shift') shiftPressed = false;
    });
    
    urlBar.addEventListener('click', async () => {
        let urlToCopy = window.currentUrl;
        
        // Если на домашней странице - копируем musichub://home
        if (globalIsOnHomePage) {
            urlToCopy = 'musichub://home';
        } 
        // Если нет сохранённого URL - пытаемся получить из активного webview
        else if (!urlToCopy || urlToCopy === 'musichub://home') {
            const activeWv = document.querySelector('webview.active');
            if (activeWv) {
                try {
                    urlToCopy = await activeWv.executeJavaScript('window.location.href');
                } catch(e) {
                    const urlText = document.getElementById('urlText')?.innerText;
                    if (urlText) urlToCopy = urlText;
                }
            }
        }
        
        if (urlToCopy && urlToCopy !== 'musichub://home') {
            if (shiftPressed) {
                const musichubUrl = `musichub://${urlToCopy}`;
                await navigator.clipboard.writeText(musichubUrl);
                showToast(_t('js.musichub_ssylka_skopirovana'), 'success');
            } else {
                await navigator.clipboard.writeText(urlToCopy);
                showToast(_t('js.ssylka_skopirovana'), 'success');
            }
        } else if (globalIsOnHomePage) {
            await navigator.clipboard.writeText('musichub://home');
            showToast(_t('js.ssylka_na_domashnyuyu_stranicu_skopi'), 'success');
        }
    });
}

});

window.electronAPI.onOpenHomePage(() => {
    if (typeof showHomePage === 'function') {
        showHomePage();
    } else if (typeof globalShowHomePage === 'function') {
        globalShowHomePage();
    }
});


document.getElementById('githubFooterLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    const url = 'https://github.com/Mamba1230/MusicHub';
    if (window.electronAPI?.openExternal) {
        window.electronAPI.openExternal(url);
    } else {
        window.open(url, '_blank');
    }
});

function playNotificationSound() {
    if (!notifySoundEnabled) return;
    
    try {
        const audioCtx = mhFxCtx();
        switch(notifySoundType) {
            case 'beep1':
                playTone(audioCtx, 880, 0.1);
                break;
            case 'beep2':
                playTone(audioCtx, 880, 0.08);
                setTimeout(() => playTone(audioCtx, 660, 0.08), 100);
                break;
            case 'click':
                playNoise(audioCtx, 0.03);
                break;
            case 'whoosh':
                playSweep(audioCtx, 400, 1200, 0.12);
                break;
            default:
                playTone(audioCtx, 880, 0.1);
        }
    } catch(e) {
        console.log('Звук уведомлений не поддерживается');
    }
}


