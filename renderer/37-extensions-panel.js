// ============================================================
// renderer/37-extensions-panel.js — Панель расширений
// Часть бывшего renderer.js (строки 15358–15810 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПАНЕЛЬ РАСШИРЕНИЙ — ЕДИНАЯ ИНИЦИАЛИЗАЦИЯ
// ============================================================
// ============================================================
// ПАНЕЛЬ РАСШИРЕНИЙ — ЕДИНАЯ ИНИЦИАЛИЗАЦИЯ
// ============================================================

// Флаг защиты от закрытия при внутренних кликах
window.ignoreOutsideClick = false;
window.markInternalClick = function() {
    window.ignoreOutsideClick = true;
    setTimeout(() => { window.ignoreOutsideClick = false; }, 400);
};

// Перетаскивание панели
function initDraggableArtworkPanel() {
    const panel = document.getElementById('extensionsPanel');
    if (!panel) return;
    
    // Если уже инициализировано — не дублируем
    if (panel._dragInitialized) return;
    panel._dragInitialized = true;
    
    let isDragging = false;
    let dragStartX, dragStartY;
    let panelStartLeft, panelStartTop;
    
    function getBounds() {
        const titlebar = document.getElementById('titlebar');
        const sidebar = document.getElementById('sidebar');
        const minX = sidebar ? sidebar.offsetWidth + 10 : 80;
        const minY = titlebar ? titlebar.offsetHeight + 10 : 40;
        const maxX = window.innerWidth - panel.offsetWidth - 10;
        const maxY = window.innerHeight - panel.offsetHeight - 10;
        return { minX, minY, maxX, maxY };
    }
    
    const header = panel.querySelector('.ext-panel-header');
    if (!header) return;
    
    header.style.cursor = 'grab';
    header.style.userSelect = 'none';
    
    header.addEventListener('mousedown', (e) => {
        if (e.target.closest('#closeExtensionsPanelBtn')) return;
        
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        
        const rect = panel.getBoundingClientRect();
        panelStartLeft = rect.left;
        panelStartTop = rect.top;
        
        panel.style.position = 'fixed';
        panel.style.margin = '0';
        panel.style.left = panelStartLeft + 'px';
        panel.style.top = panelStartTop + 'px';
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        
        header.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;
        
        let newLeft = panelStartLeft + deltaX;
        let newTop = panelStartTop + deltaY;
        
        const bounds = getBounds();
        newLeft = Math.max(bounds.minX, Math.min(bounds.maxX, newLeft));
        newTop = Math.max(bounds.minY, Math.min(bounds.maxY, newTop));
        
        panel.style.left = newLeft + 'px';
        panel.style.top = newTop + 'px';
    });
    
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            localStorage.setItem('artworkPanelLeft', panel.style.left);
            localStorage.setItem('artworkPanelTop', panel.style.top);
            isDragging = false;
            header.style.cursor = 'grab';
        }
    });
    
    // Восстановление позиции
    const savedLeft = localStorage.getItem('artworkPanelLeft');
    const savedTop = localStorage.getItem('artworkPanelTop');
    if (savedLeft && savedTop) {
        panel.style.position = 'fixed';
        panel.style.left = savedLeft;
        panel.style.top = savedTop;
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        
        setTimeout(() => {
            const bounds = getBounds();
            let left = parseFloat(panel.style.left);
            let top = parseFloat(panel.style.top);
            if (left < bounds.minX) panel.style.left = bounds.minX + 'px';
            if (left > bounds.maxX) panel.style.left = bounds.maxX + 'px';
            if (top < bounds.minY) panel.style.top = bounds.minY + 'px';
            if (top > bounds.maxY) panel.style.top = bounds.maxY + 'px';
        }, 100);
    }
}

// Инициализация кнопки 🔌 (открытие/закрытие)
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('extensionsPanelBtn');
    if (!btn) {
        console.warn('Кнопка #extensionsPanelBtn не найдена');
        return;
    }
    
    if (btn._initialized) return;
    btn._initialized = true;
    
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const panel = document.getElementById('extensionsPanel');
        if (!panel) return;
        
        // Защита от дребезга
        if (panel.dataset.animating === 'true') return;
        panel.dataset.animating = 'true';
        setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
        
        if (window.markInternalClick) window.markInternalClick();
        
        const isOpen = panel.classList.contains('show');
        if (isOpen) {
            // Закрываем
            panel.dataset.closing = 'true';
            panel.classList.remove('show');
            setTimeout(() => {
                if (!panel.classList.contains('show')) {
                    panel.style.display = 'none';
                }
                panel.dataset.closing = 'false';
            }, 200);
        } else {
            // Открываем
            panel.dataset.closing = 'false';
            panel.style.display = 'flex';
            
            // ✅ Форсируем reflow — браузер применит display: flex
            // до добавления класса show, и transition сработает
            void panel.offsetWidth;
            
            panel.classList.add('show');
            
            if (typeof loadPluginsList === 'function') loadPluginsList();
            setTimeout(initDraggableArtworkPanel, 50);
        }
    });
});

// Кнопка закрытия (крестик)
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeExtensionsPanelBtn');
    if (!closeBtn || closeBtn._initialized) return;
    closeBtn._initialized = true;
    
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        if (window.markInternalClick) window.markInternalClick();
        
        const panel = document.getElementById('extensionsPanel');
        if (!panel) return;
        
        // Защита от повторного клика
        if (panel.dataset.animating === 'true') return;
        panel.dataset.animating = 'true';
        setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
        
        panel.dataset.closing = 'true';
        panel.classList.remove('show');
        setTimeout(() => {
            if (!panel.classList.contains('show')) {
                panel.style.display = 'none';
            }
            panel.dataset.closing = 'false';
        }, 200);
    });
});

// Панель закрывается только кнопкой (крестик или кнопка расширений), клик по фону её не закрывает.
// Чтобы вернуть старое поведение (закрытие по клику мимо) — поставьте true.
const EXT_PANEL_CLOSE_ON_OUTSIDE_CLICK = false;

document.addEventListener('mousedown', (e) => {
    const panel = document.getElementById('extensionsPanel');
    const extBtn = document.getElementById('extensionsPanelBtn');
    if (!panel || !extBtn) return;
    if (!EXT_PANEL_CLOSE_ON_OUTSIDE_CLICK) return;
    if (!panel.classList.contains('show')) return;
    
    if (panel.contains(e.target)) return;
    if (e.target === extBtn || extBtn.contains(e.target)) return;
    if (window.ignoreOutsideClick) return;
    if (panel.dataset.animating === 'true') return;
    
    panel.dataset.animating = 'true';
    setTimeout(() => { panel.dataset.animating = 'false'; }, 250);
    
    panel.dataset.closing = 'true';
    panel.classList.remove('show');
    setTimeout(() => {
        if (!panel.classList.contains('show')) {
            panel.style.display = 'none';
        }
        panel.dataset.closing = 'false';
    }, 200);
});

console.log('🔌 Панель расширений инициализирована');



document.addEventListener('DOMContentLoaded', () => {
    const settingsNav = document.querySelector('.settings-nav');
    if (settingsNav) {
        settingsNav.addEventListener('wheel', (e) => {
            if (e.deltaY === 0) return;
            // Мини-режим (горизонтальная лента): вертикальное колесо -> горизонтальный скролл.
            // Обычный режим: панель вертикальная — даём браузеру скроллить её саму
            // (иначе preventDefault + scrollLeft съедали колесо, и панель не листалась).
            const isHorizontal = getComputedStyle(settingsNav).flexDirection === 'row';
            if (isHorizontal) {
                e.preventDefault();
                settingsNav.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }
});











function initDraggableTabs() {
    const container = document.getElementById('services-container');
    if (!container) {
        console.log('❌ services-container не найден');
        return;
    }
    
    let draggedItem = null;
    
    // Добавляем CSS
    if (!document.getElementById('drag-tabs-style')) {
        const style = document.createElement('style');
        style.id = 'drag-tabs-style';
        style.textContent = `
            .nav-btn.drag-over {
                border: 2px solid var(--accent-color) !important;
                background: rgba(var(--accent-rgb, 29, 185, 84), 0.1) !important;
            }
            .nav-btn[draggable="true"] {
                cursor: grab !important;
                user-select: none !important;
            }
            .nav-btn[draggable="true"]:active {
                cursor: grabbing !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    function makeDraggable(btn) {
        if (btn.hasAttribute('draggable')) return;
        
        btn.setAttribute('draggable', 'true');
        
        btn.addEventListener('dragstart', (e) => {
            draggedItem = btn;
            e.dataTransfer.setData('text/plain', btn.id);
            e.dataTransfer.effectAllowed = 'move';
            btn.style.opacity = '0.4';
        });
        
        btn.addEventListener('dragend', (e) => {
            if (draggedItem) draggedItem.style.opacity = '';
            draggedItem = null;
            document.querySelectorAll('.nav-btn').forEach(b => {
                b.classList.remove('drag-over');
            });
        });
        
        btn.addEventListener('dragover', (e) => {
            e.preventDefault();
            const target = e.currentTarget;
            if (draggedItem === target) return;
            target.classList.add('drag-over');
            e.dataTransfer.dropEffect = 'move';
        });
        
        btn.addEventListener('dragleave', (e) => {
            e.currentTarget.classList.remove('drag-over');
        });
        
        btn.addEventListener('drop', (e) => {
            e.preventDefault();
            const target = e.currentTarget;
            target.classList.remove('drag-over');
            
            if (!draggedItem || draggedItem === target) return;
            
            // Перемещаем в DOM
            const parent = container;
            const children = Array.from(parent.children);
            const fromIndex = children.indexOf(draggedItem);
            const toIndex = children.indexOf(target);
            
            if (fromIndex < toIndex) {
                target.insertAdjacentElement('afterend', draggedItem);
            } else {
                target.insertAdjacentElement('beforebegin', draggedItem);
            }
            
            // Сохраняем порядок
            const newOrder = Array.from(parent.children).map(child => {
                const match = child.id.match(/btn-(.+)/);
                return match ? match[1] : null;
            }).filter(id => id !== null);
            
            localStorage.setItem('tabOrder', JSON.stringify(newOrder));
            
            // Обновляем activeServices
            activeServices = [...newOrder];
            localStorage.setItem('activeServices', JSON.stringify(activeServices));
            
            draggedItem = null;
        });
    }
    
    // Наблюдаем за появлением новых кнопок
    const observer = new MutationObserver(() => {
        const btns = document.querySelectorAll('#services-container .nav-btn');
        btns.forEach(btn => makeDraggable(btn));
        
        // Применяем сохранённый порядок один раз
        if (!window._orderApplied) {
            const savedOrder = localStorage.getItem('tabOrder');
            if (savedOrder) {
                try {
                    const order = JSON.parse(savedOrder);
                    order.forEach(serviceId => {
                        const btn = document.getElementById(`btn-${serviceId}`);
                        if (btn && btn.parentNode === container) {
                            container.appendChild(btn);
                        }
                    });
                } catch(e) {}
            }
            window._orderApplied = true;
        }
    });
    
    observer.observe(container, { childList: true, subtree: true });
    
    // Запускаем для уже существующих кнопок
    document.querySelectorAll('#services-container .nav-btn').forEach(btn => makeDraggable(btn));
}

// Вызываем через 2 секунды после загрузки
setTimeout(initDraggableTabs, 2000);















































































