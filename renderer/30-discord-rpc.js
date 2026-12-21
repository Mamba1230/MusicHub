// ============================================================
// renderer/30-discord-rpc.js — Discord RPC
// Часть бывшего renderer.js (строки 13024–13284 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • DISCORD RPC
// ============================================================
// ========== DISCORD RPC ==========

async function testDiscordRPC() {
    console.log('🧪 Тестируем Discord RPC из renderer...');
    
    try {
        // 1. Проверяем, доступен ли метод
        if (!window.electronAPI || !window.electronAPI.toggleDiscordRPC) {
            console.log('❌ electronAPI.toggleDiscordRPC не доступен');
            return;
        }
        
        console.log('✅ electronAPI.toggleDiscordRPC доступен');
        
        // 2. Включаем RPC
        console.log('📤 Включаем RPC...');
        await window.electronAPI.toggleDiscordRPC(true);
        console.log('✅ Команда отправлена в main');
        
        // 3. Ждём 2 секунды и отправляем тестовый трек
        setTimeout(() => {
            console.log('📤 Отправляем тестовый трек...');
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo({
                    title: _t('js.testovyy_trek_iz_brauzera'),
                    artist: 'MusicHub Test'
                });
                console.log('✅ Трек отправлен в main');
            }
        }, 2000);
        
        // 4. Проверяем статус через 3 секунды
        setTimeout(async () => {
            try {
                if (window.electronAPI && window.electronAPI.getDiscordRPCStatus) {
                    const status = await window.electronAPI.getDiscordRPCStatus();
                    console.log('📊 Статус RPC в main:', status);
                    if (status) {
                        console.log('✅ Discord RPC включён! Проверьте Discord');
                    } else {
                        console.log('❌ Discord RPC выключен или не инициализирован');
                    }
                }
            } catch (e) {
                console.log('❌ Ошибка получения статуса:', e);
            }
        }, 3000);
        
    } catch (err) {
        console.log('❌ Ошибка:', err);
    }
}

// Делаем функцию глобальной для вызова из консоли
window.testDiscordRPC = testDiscordRPC;

console.log('🎵 Введите testDiscordRPC() в консоль для проверки Discord RPC');

function loadDiscordRPCStatus() {
    const enabled = localStorage.getItem('discordRPCEnabled') === 'true';
    const checkbox = document.getElementById('discordRPCEnabled');
    const statusDiv = document.getElementById('discordRPCStatus');
    
    if (checkbox) {
        checkbox.checked = enabled;
        if (statusDiv) {
            statusDiv.style.display = enabled ? 'block' : 'none';
            statusDiv.innerHTML = enabled ? _t('js.discord_rpc_aktiven') : _t('js.discord_rpc_otklyuchen');
            statusDiv.style.color = enabled ? '#1DB954' : 'var(--text-secondary)';
        }
    }
    
    // Отправляем в main
    if (window.electronAPI && window.electronAPI.toggleDiscordRPC) {
        window.electronAPI.toggleDiscordRPC(enabled);
    }
}

// Обработчик переключения
document.addEventListener('DOMContentLoaded', () => {
    const discordCheckbox = document.getElementById('discordRPCEnabled');
    if (discordCheckbox) {
        discordCheckbox.addEventListener('change', function() {
            const enabled = this.checked;
            localStorage.setItem('discordRPCEnabled', enabled);
            loadDiscordRPCStatus();
            showToast(enabled ? _t('js.discord_rpc_vklyuchen') : _t('js.discord_rpc_vyklyuchen'), 'info');
        });
    }
    
    loadDiscordRPCStatus();
});

// Обновляем при смене трека
const originalSaveTrackToHistory = saveTrackToHistory;
saveTrackToHistory = function(title, artist, service) {
    originalSaveTrackToHistory(title, artist, service);
    if (window.electronAPI && window.electronAPI.updateTrackInfo) {
        window.electronAPI.updateTrackInfo({ title, artist });
    }
};

async function forceTestRPC() {
    console.log('🔴 ПРИНУДИТЕЛЬНЫЙ ТЕСТ RPC');
    
    try {
        // 1. Включаем RPC
        console.log('📤 Включаем RPC...');
        await window.electronAPI.toggleDiscordRPC(true);
        
        // 2. Ждём 2 секунды
        await new Promise(r => setTimeout(r, 2000));
        
        // 3. Отправляем тестовый трек с эмодзи
        console.log('📤 Отправляем тестовый трек...');
        window.electronAPI.updateTrackInfo({
            title: _t('js.testovyy_trek'),
            artist: _t('js.discord_rpc_proverka')
        });
        
        // 4. Ждём ещё 2 секунды
        await new Promise(r => setTimeout(r, 2000));
        
        // 5. Получаем статус
        const status = await window.electronAPI.getDiscordRPCStatus();
        console.log('📊 Статус RPC:', status);
        
        if (status) {
            console.log('✅ RPC ВКЛЮЧЁН! Статус должен появиться в Discord');
            console.log('📌 Проверьте Discord: нажмите на свою аватарку');
            console.log('🎵 Должен быть статус: "🔴 ТЕСТОВЫЙ ТРЕК - Discord RPC Проверка"');
        } else {
            console.log('❌ RPC ВЫКЛЮЧЕН');
        }
        
        // 6. Ещё раз через 5 секунд отправляем статус с эмодзи
        setTimeout(async () => {
            console.log('🔄 Повторная отправка статуса...');
            window.electronAPI.updateTrackInfo({
                title: `🎵 MusicHub v${APP_VERSION}`,
                artist: _t('js.slushayu_muzyku')
            });
        }, 5000);
        
    } catch (err) {
        console.log('❌ Ошибка:', err);
    }
}

// Делаем глобальным
window.forceTestRPC = forceTestRPC;

console.log('🎵 Введите forceTestRPC() в консоль для теста RPC');
console.log('📌 После этого проверьте Discord -> нажмите на аватарку');

async function sendInitialRPCStatus() {
    console.log('🎵 Отправка начального статуса RPC...');
    
    try {
        // Получаем текущий трек
        const mediaInfo = await window.electronAPI.getMediaFromFiles();
        
        if (mediaInfo && mediaInfo.title) {
            // Если есть трек — отправляем его
            const trackInfo = {
                title: mediaInfo.title,
                artist: mediaInfo.artist || _t('js.neizvesten')
            };
            
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo(trackInfo);
            }
            console.log('✅ Отправлен статус с текущим треком:', trackInfo);
        } else {
            // Если нет трека — отправляем тестовый статус
            if (window.electronAPI && window.electronAPI.updateTrackInfo) {
                window.electronAPI.updateTrackInfo({
                    title: '🎵 MusicHub',
                    artist: _t('js.gotov_k_proslushivaniyu')
                });
            }
            console.log('✅ Отправлен тестовый статус');
        }
    } catch (err) {
        console.log('❌ Ошибка отправки статуса:', err);
    }
}

// Перехватываем включение RPC
const originalToggleRPC = window.electronAPI?.toggleDiscordRPC;
if (window.electronAPI && window.electronAPI.toggleDiscordRPC) {
    // Сохраняем оригинальный метод
    const originalMethod = window.electronAPI.toggleDiscordRPC;
    
    // Переопределяем
    window.electronAPI.toggleDiscordRPC = function(enabled) {
        console.log(`🔄 toggleDiscordRPC(${enabled}) через renderer`);
        
        // Вызываем оригинальный метод
        const result = originalMethod(enabled);
        
        // Если включаем RPC — отправляем статус
        if (enabled) {
            setTimeout(() => {
                sendInitialRPCStatus();
            }, 2000); // Ждём 2 секунды, чтобы RPC инициализировался
        }
        
        return result;
    };
}

// Также добавляем обработчик для кнопки в настройках
document.addEventListener('DOMContentLoaded', () => {
    const discordCheckbox = document.getElementById('discordRPCEnabled');
    if (discordCheckbox) {
        // Сохраняем оригинальный обработчик
        const originalChange = discordCheckbox.onchange;
        
        discordCheckbox.addEventListener('change', function() {
            const enabled = this.checked;
            
            if (enabled) {
                // Если включили RPC — отправляем статус через 2 секунды
                setTimeout(() => {
                    sendInitialRPCStatus();
                }, 2000);
            }
        });
    }
});






























