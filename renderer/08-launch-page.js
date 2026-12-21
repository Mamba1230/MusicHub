// ============================================================
// renderer/08-launch-page.js — Временный webview, нормализация URL, страница запуска
// Часть бывшего renderer.js (строки 3699–3976 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ВРЕМЕННЫЙ WEBVIEW И НОРМАЛИЗАЦИЯ URL
//   • СТРАНИЦА ЗАПУСКА
// ============================================================
// ============================================================
// ВРЕМЕННЫЙ WEBVIEW И НОРМАЛИЗАЦИЯ URL
// ============================================================

function closeTempWebview() {
    if (currentTempWebview && !currentTempWebview.isDestroyed) {
        currentTempWebview.remove();
        currentTempWebview = null;
    }
    
    const closeBtn = document.getElementById('tempCloseBtn');
    if (closeBtn) closeBtn.remove();
    
    tempWebviewOpened = false;
    
    // Восстанавливаем URL бар
    if (globalIsOnHomePage) {
        updateUrlBarForHomePage();
    } else {
        updateUrlBar();
    }
    
    // Возвращаем основные webview
    const webviews = document.querySelectorAll('webview:not(#tempWebview)');
    webviews.forEach(wv => {
        wv.style.opacity = '1';
        wv.style.pointerEvents = 'auto';
    });
}


// Обработчик открытия home page извне
if (window.electronAPI.onOpenHomePage) {
    window.electronAPI.onOpenHomePage(() => {
        console.log('🏠 Получена команда open-home-page');
        if (globalShowHomePage) {
            globalShowHomePage();
        }
    });
}

// Обработчик внешних URL (один, правильный)
// Самый первый обработчик для musichub://
if (window.electronAPI.onOpenExternalUrl) {
    window.electronAPI.onOpenExternalUrl((event, url) => {
        console.log('🔗 RENDERER получил RAW URL:', url);
        
        // Нормализуем URL
        let cleanUrl = normalizeUrl(url);
        
        // Игнорируем пустые
        if (!cleanUrl || cleanUrl === 'home' || cleanUrl === 'home/') {
            if (cleanUrl === 'home' || cleanUrl === 'home/') {
                if (globalShowHomePage) globalShowHomePage();
            }
            return;
        }
        
        // Проверяем, что URL валидный
        if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
            console.log('🚫 Невалидный URL после нормализации:', cleanUrl);
            showToast(_t('js.nekorrektnaya_ssylka'), 'error');
            return;
        }
        
        console.log('✅ Открываю URL:', cleanUrl);
        openExternalUrl(cleanUrl);
    });
}

function normalizeUrl(inputUrl) {
    if (!inputUrl) return '';
    
    let url = inputUrl;
    
    // Удаляем musichub:// префикс
    if (url.startsWith('musichub://')) {
        url = url.replace('musichub://', '');
    }
    
    // Исправляем двойные протоколы
    if (url.startsWith('https://https://')) {
        url = url.replace('https://https://', 'https://');
    }
    if (url.startsWith('http://http://')) {
        url = url.replace('http://http://', 'http://');
    }
    if (url.startsWith('https://http://')) {
        url = url.replace('https://http://', 'http://');
    }
    if (url.startsWith('http://https://')) {
        url = url.replace('http://https://', 'https://');
    }
    
    // Исправляем https// (без двоеточия)
    if (url.startsWith('https//')) {
        url = url.replace('https//', 'https://');
    }
    if (url.startsWith('http//')) {
        url = url.replace('http//', 'http://');
    }
    
    // Удаляем лишние слеши после протокола
    url = url.replace(/(https?:\/)[\/]+/g, '$1/');
    
    // Если нет протокола, добавляем https://
    if (url && !url.startsWith('http://') && !url.startsWith('https://') && url.includes('.')) {
        url = 'https://' + url;
    }
    
    console.log('🔄 Нормализация URL:', inputUrl, '→', url);
    return url;
}









// ============================================================
// СТРАНИЦА ЗАПУСКА
// ============================================================

// Функция применения страницы запуска
function applyStartupPage(page) {
    startupPage = page;
    localStorage.setItem('startupPage', page);
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    console.log(`📌 Страница запуска: ${page === 'last' ? 'Последний сервис' : 'Домашняя страница'}`);
}

// Функция перехода на стартовую страницу
function goToStartupPage() {
    const page = localStorage.getItem('startupPage') || 'last';
    console.log(`🚀 Переход на страницу запуска: ${page}`);
    
    // Если выбрана домашняя страница
    if (page === 'home') {
        // Проверяем, существует ли homePage в DOM
        let homePage = document.getElementById('homePage');
        
        // Если нет - создаём
        if (!homePage) {
            console.log('🏠 Создаю homePage...');
            createHomePage();
            homePage = document.getElementById('homePage');
        }
        
        // Показываем домашнюю страницу
        if (homePage) {
            // Скрываем все webview
            document.querySelectorAll('webview').forEach(wv => {
                wv.style.opacity = '0';
                wv.style.pointerEvents = 'none';
            });
            
            homePage.style.display = 'block';
            globalIsOnHomePage = true;
            
            // Убираем активные классы с кнопок
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                const effectLayer = btn.querySelector('.effect-layer');
                if (effectLayer) effectLayer.className = 'effect-layer none';
            });
            
            // Обновляем контент (с проверкой на существование функции)
            if (typeof updateHomeContent === 'function') {
                updateHomeContent();
            } else {
                console.warn('⚠️ updateHomeContent не определена');
            }
            
            updateUrlBarForHomePage();
            
            if (typeof updateStatsUI === 'function') {
                updateStatsUI();
            }
            
            // Инициализируем медиа-управление
            setTimeout(() => {
                initMediaControls();
            }, 100);
            
            console.log('✅ Открыта домашняя страница');
        } else {
            console.error('❌ Не удалось создать homePage');
        }
    } else {
        // Открываем последний активный сервис
        const lastService = localStorage.getItem('lastActiveService') || activeServices[0] || 'yandex';
        console.log(`📱 Открываю последний сервис: ${lastService}`);
        
        // Сначала скрываем homePage если она видна
        const homePage = document.getElementById('homePage');
        if (homePage) {
            homePage.style.display = 'none';
            globalIsOnHomePage = false;
        }
        
        // Показываем webview
        document.querySelectorAll('webview').forEach(wv => {
            wv.style.opacity = '1';
            wv.style.pointerEvents = 'auto';
        });
        
        const btn = document.getElementById(`btn-${lastService}`);
        if (btn && typeof sw === 'function') {
            sw(lastService, btn);
        } else {
            // Если кнопка не найдена, открываем первый сервис
            const firstService = activeServices[0] || 'yandex';
            const firstBtn = document.getElementById(`btn-${firstService}`);
            if (firstBtn && typeof sw === 'function') {
                sw(firstService, firstBtn);
            } else {
                console.warn('⚠️ Не найден ни один сервис');
            }
        }
    }
}

function forceSaveStartupPage(page) {
    // Сохраняем в localStorage
    localStorage.setItem('startupPage', page);
    startupPage = page;
    
    // Обновляем UI
    const select = document.getElementById('startupPage');
    if (select) select.value = page;
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.setStartupPage) {
        window.electronAPI.setStartupPage(page);
    }
    
    // Дополнительная проверка - сохраняем в sessionStorage как резерв
    sessionStorage.setItem('startupPage', page);
    
    console.log(`💾 Принудительно сохранена страница запуска: ${page}`);
    console.log(`📋 localStorage: ${localStorage.getItem('startupPage')}`);
    console.log(`📋 sessionStorage: ${sessionStorage.getItem('startupPage')}`);
    
    // Показываем уведомление
    showToast(_t('js.stranica_zapuska_0', page === 'last' ? _t('js.posledniy_servis') : _t('js.domashnyaya_stranica')), 'success');
}

// Переопределяем функцию saveStartupPageSetting
function saveStartupPageSetting(page) {
    forceSaveStartupPage(page);
}

// Переопределяем testStartupPage
window.testStartupPage = function(page) {
    console.log(`🧪 Тест: устанавливаю startupPage = ${page}`);
    forceSaveStartupPage(page);
    
    // Проверяем сохранение
    setTimeout(() => {
        const saved = localStorage.getItem('startupPage');
        console.log(`📋 В localStorage: ${saved}`);
        console.log(`📋 В sessionStorage: ${sessionStorage.getItem('startupPage')}`);
        
        // Проверяем select
        const select = document.getElementById('startupPage');
        if (select) {
            console.log(`📋 В select: ${select.value}`);
        }
    }, 500);
};

