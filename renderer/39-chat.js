// ============================================================
// renderer/39-chat.js — Чат: UI, история, отправка в AI, WebSocket-соединение и команды
// Часть бывшего renderer.js (строки 16330–17144 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЧАТ: UI, ИСТОРИЯ И ОТПРАВКА
//   • ОСНОВНАЯ ФУНКЦИЯ ОТПРАВКИ СООБЩЕНИЯ В AI
//   • ДЕЛАЕМ ФУНКЦИИ ГЛОБАЛЬНЫМИ
//   • ЧАТ: WEBSOCKET-СОЕДИНЕНИЕ И КОМАНДЫ
// ============================================================
// ============================================================
// ЧАТ: UI, ИСТОРИЯ И ОТПРАВКА
// ============================================================

const CHAT_SERVER_URL = 'wss://withered-limit-f1e2.170610maksim.workers.dev/chat';
const CHAT_ROOM_ID = 'musichub';

 
function toggleChat() {
    const panel = document.getElementById('chat-panel');
    const settings = document.getElementById('settings-panel');
    
    if (settings && settings.classList.contains('visible')) {
        settings.classList.remove('visible');
    }
    
    panel.classList.toggle('open');   // было .visible
    
    if (panel.classList.contains('open') && unreadCount > 0) {
        unreadCount = 0;
        updateChatBadge();
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendChatMessage();
    }
     
}

function closeChat() {
    document.getElementById('chat-panel').classList.remove('open');
}

function updateChatBadge() {
    let badge = document.getElementById('chat-badge');
    const chatBtn = document.getElementById('chatBtn');
    
    if (!badge && chatBtn) {
        badge = document.createElement('div');
        badge.id = 'chat-badge';
        badge.className = 'notification-badge';
        chatBtn.style.position = 'relative';
        chatBtn.appendChild(badge);
    }
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function addToHistory(role, content) {
    chatHistory.push({ role, content });
    if (chatHistory.length > MAX_HISTORY) {
        chatHistory = chatHistory.slice(-MAX_HISTORY);
    }
    console.log(`📝 В историю: ${role} → ${String(content).slice(0, 60)}`);
    console.log(`📝 История (${chatHistory.length}/${MAX_HISTORY})`);
}

// Функция получения истории для контекста
function getHistoryContext() {
    if (chatHistory.length === 0) return '';
    
    let context = _t('js.istoriya_dialoga');
    for (const msg of chatHistory) {
        const sender = msg.role === 'user' ? _t('js.polzovatel') : _t('js.ty_ai');
        context += `${sender}: ${msg.content}\n`;
    }
    context += _t('js.konec_istorii');
    return context;
}
 
function addChatMessage(message, isOutgoing = false, sender = null) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isOutgoing ? 'outgoing' : 'incoming'}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const role = isOutgoing ? 'user' : 'assistant';
    // Для системных сообщений не добавляем в историю
    if (sender !== 'system') {
        const cleanContent = sender === 'AI'
            ? String(message).replace(/^🤖\s*/, '')
            : String(message);

        // === НЕ ПИШЕМ В ИСТОРИЮ ОТВЕТЫ AI ПРО ТЕКУЩИЙ ТРЕК ===
        // Иначе модель в следующий раз видит свой старый ответ и повторяет его,
        // игнорируя актуальный контекст.
        const isTrackAnswer = sender === 'AI' && /(сейчас\s+играет|текущий\s+трек|прямо\s+сейчас\s+играет)/i.test(cleanContent);

        if (!isTrackAnswer) {
            addToHistory(role, cleanContent);
        } else {
            console.log('⏭️ Не пишу в историю track-ответ AI:', cleanContent.slice(0, 60));
        }
    }
    
    let senderName = sender || (isOutgoing ? _t('js.vy') : _t('js.polzovatel'));
    if (sender === 'system') {
        senderName = '🎵 System';
        messageDiv.style.opacity = '0.7';
        messageDiv.style.fontStyle = 'italic';
    }
    
    const formattedMessage = formatMessageWithLinks ? formatMessageWithLinks(message) : escapeHtml(message);
    
    let html = `
        <div class="message-sender">${escapeHtml(senderName)}</div>
        <div class="message-text">${formattedMessage}</div>
        <div class="message-time">${time}</div>
    `;
    
    messageDiv.innerHTML = html;
    
    if (!isOutgoing && sender !== 'system') {
        const messageId = 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        messageDiv.setAttribute('data-message-id', messageId);
        
        const reactionsDiv = document.createElement('div');
        reactionsDiv.className = 'message-reactions';
        reactionsDiv.innerHTML = `
            <span class="reaction-btn" onclick="addReaction('${messageId}', '👍')">👍</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '❤️')">❤️</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '😂')">😂</span>
            <span class="reaction-btn" onclick="addReaction('${messageId}', '🎵')">🎵</span>
        `;
        messageDiv.appendChild(reactionsDiv);
    }
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
    
    return messageDiv;
}

 
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

 
function formatMessageWithLinks(text) {
    if (!text) return '';
     
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => {
         
        const safeUrl = url.replace(/'/g, "\\'");
        return `<a href="#" onclick="window.electronAPI.openExternal('${safeUrl}'); return false;" class="message-link">${url}</a>`;
    });
}

 
function openLink(url) {
    console.log('🔗 Открываю ссылку:', url);
    if (window.electronAPI && window.electronAPI.openExternal) {
        window.electronAPI.openExternal(url);
    } else if (require && require('electron')) {
        require('electron').shell.openExternal(url);
    } else {
        window.open(url, '_blank');
    }
}

 
function addReaction(messageId, emoji) {
    console.log(`Реакция ${emoji} на сообщение ${messageId}`);
     
    addChatMessage(`✨ ${emoji}`, false, 'system');
}

 

function showChatNotification(message, sender) {
    // Звук всегда играем, если он включен (независимо от уведомлений)
    if (notifySoundEnabled) {
        playNotifySound();
    }
    
    // Если уведомления выключены в настройках — не показываем попап
    if (!showNotifications) return;
    
    if (!notificationsEnabled) return;
    
    const notification = document.createElement('div');
    notification.className = 'chat-notification';
    notification.innerHTML = `
        <div class="notification-icon">💬</div>
        <div class="notification-text">
            <strong>${escapeHtml(sender)}</strong><br>
            ${escapeHtml(message.length > 30 ? message.slice(0, 30) + '...' : message)}
        </div>
        <div class="notification-close"><i class="ic ic-close"></i></div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    notification.addEventListener('click', (e) => {
        if (!e.target.classList.contains('notification-close')) {
            toggleChat();
            notification.remove();
        }
    });
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

 
async function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Проверяем команды
    if (message.startsWith('/')) {
        handleCommand(message);
        input.value = '';
        return;
    }
    
    input.value = '';
    
    // Добавляем сообщение пользователя
    addChatMessage(message, true);
    
    // Проверяем, не является ли это командой для нейросети
    const aiResult = await handleChatAICommand(message);
    if (aiResult) {
        // Это была команда
        addChatMessage(aiResult.text, false, 'AI');
        return;
    }
    
    // Обычный запрос к нейросети
    askGigaChat(message);
}

// ============================================================
// ОСНОВНАЯ ФУНКЦИЯ ОТПРАВКИ СООБЩЕНИЯ В AI
// ============================================================
async function askGigaChat(question) {
    // === 1. ИСТОРИЯ КАК МАССИВ ===
    const recentHistory = chatHistory
        .filter(m => m && m.content && (m.role === 'user' || m.role === 'assistant'))
        .slice(-12)
        .map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: String(msg.content)
        }));

    // === 2. ТРЕК ИЗ МЕДИАФАЙЛОВ ===
    let trackText = null;
    try {
        if (window.electronAPI && window.electronAPI.getMediaFromFiles) {
            const media = await window.electronAPI.getMediaFromFiles();
            if (media && media.title && media.title !== _t('js.ne_igraet') && media.title !== 'null') {
                trackText = media.artist
                    ? `${media.title} — ${media.artist}`
                    : media.title;
            }
        }
    } catch (e) {
        console.warn('[AI] getMediaFromFiles error:', e);
    }
    // Fallback: DOM home
    if (!trackText) {
        const titleEl = document.getElementById('homeTrackTitle');
        const artistEl = document.getElementById('homeTrackArtist');
        if (titleEl && titleEl.textContent && titleEl.textContent !== '—' && titleEl.textContent !== _t('js.ne_igraet')) {
            trackText = artistEl?.textContent && artistEl.textContent !== '—'
                ? `${titleEl.textContent} — ${artistEl.textContent}`
                : titleEl.textContent;
        }
    }

    // === 3. АКТУАЛЬНАЯ ВЕРСИЯ + TIP из воркера ===
    let latestVersionInfo = null;
    let tip = null;
    try {
        const [u, t] = await Promise.allSettled([
            fetch('https://tips-proxy.170610maksim.workers.dev/check-update?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' }),
            fetch('https://tips-proxy.170610maksim.workers.dev/tip?lang=' + encodeURIComponent(I18N.tag), { cache: 'no-store' })
        ]);

        if (u.status === 'fulfilled' && u.value.ok) {
            const d = await u.value.json();
            console.log('[AI] /check-update raw:', d);
            if (d && d.latestVersion) {
                latestVersionInfo = {
                    latestVersion: d.latestVersion,
                    releaseDate: d.releaseDate || null,
                    releaseNotes: Array.isArray(d.releaseNotes) ? d.releaseNotes : []
                };
            }
        } else {
            console.warn('[AI] /check-update fetch failed:', u.status === 'rejected' ? u.reason : u.value?.status);
        }

        if (t.status === 'fulfilled' && t.value.ok) {
            const d = await t.value.json();
            if (d && d.tip) tip = d.tip;
        }
    } catch (e) {
        console.warn('[AI] context fetch error:', e.message);
    }
    
    // Топ-3 исполнителя пользователя по времени
let userTopArtists = [];
try {
    if (typeof getTopArtistsByTime === 'function') {
        userTopArtists = getTopArtistsByTime(3).map(a => a.name);
    }
} catch (e) {}



    // === 4. СОБИРАЕМ CONTEXT ===
const context = {
    track: trackText,
    appVersion: APP_VERSION,
    latestVersionInfo,
    tip,
    userTopArtists
};

    console.log('🎯 [AI] context:', context);

    // === 5. Временное сообщение «Думаю...» ===
    const statusMsgEl = addChatMessage(
        _t('js.dumayu_nad_0', question.slice(0, 50)),
        false,
        'system'
    );

    // === 6. Запрос ===
    try {
        const result = await window.electronAPI.askAI(question, recentHistory, context);
        if (statusMsgEl) statusMsgEl.remove();

        if (!result.ok) {
            addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
            console.error('AI error:', result.error);
            return;
        }

        const processed = await processAIResponse(result.text);
        addChatMessage(`🤖 ${processed}`, false, 'AI');
    } catch (err) {
        console.error('AI error:', err);
        if (statusMsgEl) statusMsgEl.remove();
        addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
    }
}

function clearContext() {
    lastMentionedArtist = null;
    chatHistory = [];
    console.log('🧠 Контекст очищен');
}

async function processAIResponse(text) {
    if (!text) return _t('js.ne_ponyal_zapros');

    // === 1. ПОИСК (SEARCH) ===
    const searchMatch = text.match(/🔍\[SEARCH:(.+?)\]/);
    if (searchMatch) {
        let query = searchMatch[1].trim();
        console.log(`🔍 AI запросил поиск: "${query}"`);

        // «этого исполнителя» / «его» / «из топа моего» — берём из контекста
        const lowQuery = query.toLowerCase();
        const needsContext = (
            lowQuery.includes('этого исполнителя') ||
            lowQuery.includes('из топа') ||
            lowQuery.includes('моего топа') ||
            lowQuery.includes('моих любимых') ||
            query === 'его' || query === 'него' || query === ''
        );

        if (needsContext) {
            if (lastMentionedArtist) {
                query = lastMentionedArtist;
            } else {
                // Пытаемся взять из userTopArtists
                let topArtists = [];
                try {
                    if (typeof getTopArtistsByTime === 'function') {
                        topArtists = getTopArtistsByTime(5).map(a => a.name);
                    }
                } catch (e) {}

                if (topArtists.length > 0) {
                    query = topArtists[0];
                    console.log(`🧠 Беру из топа: "${query}"`);
                } else {
                    // Пробуем из истории
                    for (let i = chatHistory.length - 1; i >= 0; i--) {
                        const msg = chatHistory[i];
                        if (msg.role === 'user') {
                            const m = msg.content.match(/кто такой\s+([^\s?]+)/i);
                            if (m) { query = m[1]; lastMentionedArtist = query; break; }
                        }
                    }
                    if (!query) {
                        return _t('js.ne_ponyal_kogo_iskat_skazhi_imya_isp');
                    }
                }
            }
        }

        lastMentionedArtist = query;
        searchYoutubeMusic(query);

        // Текст от AI (без команды)
        let cleanText = text.replace(/🔍\[SEARCH:.+?\]/g, '').replace(/\s+/g, ' ').trim();

        // Если AI ничего не написал — подставляем шаблон
        if (!cleanText) {
            cleanText = _t('js.ischu_0', query);
        }

        return cleanText;
    }

    // === 2. КОМАНДЫ УПРАВЛЕНИЯ ===
    const cmdMatch = text.match(/🎵\[CMD:[^\]]+\]/);
    if (cmdMatch) {
        if (text.includes('включи') && lastMentionedArtist) {
            searchYoutubeMusic(lastMentionedArtist);
            return _t('js.vklyuchayu_0', lastMentionedArtist);
        }
        const result = handleAIResponse(text);
        return result.text || _t('js.komanda_vypolnena');
    }

    // === 3. ОБЫЧНЫЙ ОТВЕТ ===
    return text;
}




// ============================================================
// ДЕЛАЕМ ФУНКЦИИ ГЛОБАЛЬНЫМИ
// ============================================================

window.searchYoutubeMusic = searchYoutubeMusic;
window.processAIResponse = processAIResponse;

console.log('🎵 Поиск в YouTube Music через AI готов!');
console.log('📝 Используйте: searchYoutubeMusic("Shape of You")');
console.log('🧠 В чате: "найди Shape of You"');


document.getElementById('startMinimized')?.addEventListener('change', (e) => {
    const value = e.target.checked;
    localStorage.setItem('startMinimized', value);
    window.electronAPI.setStartMinimized(value);
});




// ============================================================
// ЧАТ: WEBSOCKET-СОЕДИНЕНИЕ И КОМАНДЫ
// ============================================================

function safeChatSend(data) {
    if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
        try {
            chatWebSocket.send(JSON.stringify(data));
            return true;
        } catch (e) {
            console.log('Ошибка отправки в чат:', e);
            return false;
        }
    }
    return false;
}

// Исправленная функция sendTyping
function sendTyping() {
    safeChatSend({ type: 'typing' });
}


// Исправленный обработчик ввода в чате
document.getElementById('chat-input')?.addEventListener('input', () => {
    if (typingTimeout) clearTimeout(typingTimeout);
    safeChatSend({ type: 'typing' });
    typingTimeout = setTimeout(() => {
        safeChatSend({ type: 'typing_stop' });
    }, 1000);
});

async function handleCommand(command) {
    const parts = command.split(' ');
    const cmd = parts[0].toLowerCase();
    
    // Проверяем, не является ли это кодом
    const aiResult = await handleChatAICommand(command);
    if (aiResult) {
        addChatMessage(aiResult.text, false, 'AI');
        return;
    }
    
    switch(cmd) {
        case '/ai':
            const query = parts.slice(1).join(' ');
            if (query) {
                askGigaChat(query);
            } else {
                addChatMessage(_t('js.ispolzovanie_ai_vopros'), false, 'system');
            }
            break;

            case '/clear_context':
    clearContext();
    addChatMessage(_t('js.kontekst_ochischen'), false, 'system');
    break;
            
        case '/play':
            await handlePlayPause();
            addChatMessage('▶️ Play/Pause', false, 'system');
            break;
            
        case '/stop':
            await handleStop();
            addChatMessage(_t('js.stop_2'), false, 'system');
            break;
            
        case '/next':
            await handleNext();
            addChatMessage(_t('js.sleduyuschiy_trek_3'), false, 'system');
            break;
            
        case '/prev':
            await handlePrevious();
            addChatMessage(_t('js.predyduschiy_trek_3'), false, 'system');
            break;
            
        case '/vol':
            const vol = parseInt(parts[1]);
            if (!isNaN(vol) && vol >= 0 && vol <= 100) {
                await setMediaVolume(vol);
                updateVolumeUI(vol);
                addChatMessage(_t('js.gromkost_0', vol), false, 'system');
            } else {
                addChatMessage(_t('js.ispolzovanie_vol_0_100'), false, 'system');
            }
            break;
            
        case '/help':
            addChatMessage(_t('js.dostupnye_komandy_play_play_pause_st'), false, 'system');
            break;
            
        case '/clear':
            document.getElementById('chat-messages').innerHTML = '';
            addChatMessage(_t('js.chat_ochischen'), false, 'system');
            break;
            
        case '/coin':
            const result = Math.random() < 0.5 ? _t('js.orel') : _t('js.reshka');
            addChatMessage(_t('js.monetka_podbroshena_0', result), false, 'system');
            break;
            
        default:
            addChatMessage(_t('js.neizvestnaya_komanda_0_vvedite_help', cmd), false, 'system');
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

 
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

 
function connectChat(roomId, userId) {
    const wsUrl = `${CHAT_SERVER_URL}/${roomId}?userId=${encodeURIComponent(userId)}`;
    
    chatWebSocket = new WebSocket(wsUrl);
    const statusEl = document.getElementById('chat-status');
    
chatWebSocket.onopen = () => {
     
    chatWebSocket.send(JSON.stringify({
        type: 'ai_only',
        userId: currentChatUser,
        userName: getUserName()
    }));
};
    
    chatWebSocket.onmessage = (event) => {
    try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'message') {
            const isOwn = data.userId === currentChatUser;
            if (!isOwn) {
                addChatMessage(data.text, false, data.userName || _t('js.polzovatel'));
                
                const chatPanel = document.getElementById('chat-panel');
                if (!chatPanel.classList.contains('visible')) {
                    unreadCount++;
                    updateChatBadge();
                    showChatNotification(data.text, data.userName || _t('js.polzovatel'));
                }
            }
        }

        else if (data.type === 'typing') {
    const typingEl = document.getElementById('chatTyping');
    document.getElementById('typingUser').textContent = data.userName;
    typingEl.style.display = 'block';
    setTimeout(() => typingEl.style.display = 'none', 2000);
}
        
         
        else if (data.type === 'online_list') {
            updateTitlebarOnline(data.count);   
            if (data.users && data.users.length) {
                console.log('👥 Онлайн:', data.users.map(u => u.userName).join(', '));
            }
        }
        

        else if (data.type === 'user_joined') {
            addChatMessage(_t('js.0_prisoedinilsya_k_chatu_1_onlayn', data.userName, data.onlineCount), false, 'system');
            updateTitlebarOnline(data.onlineCount);
        }
        
        else if (data.type === 'user_left') {
            addChatMessage(_t('js.0_pokinul_chat_1_onlayn', data.userName, data.onlineCount), false, 'system');
            updateTitlebarOnline(data.onlineCount);
        }
        
        else if (data.type === 'user_renamed') {
            addChatMessage(`${data.oldName} → ${data.newName}`, false, 'system');
        }
        
    } catch (e) {
        console.error('Ошибка обработки сообщения:', e);
    }
};
    
    chatWebSocket.onclose = () => {
        console.log('❌ Чат отключен');
        chatConnected = false;
        statusEl.innerHTML = _t('js.oflayn_perepodklyuchenie');
        statusEl.style.color = '#ff4444';
        

        setTimeout(() => {
            if (!chatConnected) {
                connectChat(roomId, userId);
            }
        }, 5000);
    };
    
    chatWebSocket.onerror = (error) => {
        console.error('WebSocket ошибка:', error);
        statusEl.innerHTML = _t('js.oshibka_podklyucheniya');
    };
}


function getOrCreateUserId() {
    let userId = localStorage.getItem('chat_user_id');
    if (!userId) {
        userId = 'user_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
        localStorage.setItem('chat_user_id', userId);
    }
    return userId;
}


// Заполняем API-ключ в настройках
(async () => {
    try {
        if (!window.electronAPI || !window.electronAPI.getLocalApiKey) return;
        const key = await window.electronAPI.getLocalApiKey();
        const input = document.getElementById('localApiKey');
        const toggleBtn = document.getElementById('toggleApiKeyBtn');
        const copyBtn = document.getElementById('copyApiKeyBtn');
        if (!input || !key) return;

        let fullKey = key;
        let revealed = false;

        function render() {
            if (!fullKey) {
                input.value = '';
                return;
            }
            if (revealed) {
                input.value = fullKey;
            } else {
                // первые 5 символов + звёздочки
                input.value = fullKey.slice(0, 5) + '•'.repeat(Math.max(0, fullKey.length - 5));
            }
        }

        render();

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                revealed = !revealed;
                toggleBtn.innerHTML = revealed ? ic('eye-off') : ic('eye');
                render();
                // Автоскрытие через 10 сек
                if (revealed) {
                    clearTimeout(toggleBtn._hideTimer);
                    toggleBtn._hideTimer = setTimeout(() => {
                        revealed = false;
                        toggleBtn.innerHTML = ic('eye');
                        render();
                    }, 10000);
                }
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(fullKey);
                    copyBtn.innerHTML = ic('check');
                    setTimeout(() => { copyBtn.innerHTML = ic('clipboard'); }, 1500);
                    if (typeof showToast === 'function') showToast(_t('js.api_klyuch_skopirovan'), 'success');
                } catch (e) {
                    // fallback
                    const ta = document.createElement('textarea');
                    ta.value = fullKey;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    ta.remove();
                }
            });
        }
    } catch (e) {
        console.warn('Не удалось получить API-ключ:', e);
    }
})();


function initChat() {
    currentChatUser = getOrCreateUserId();
    
     
     
    
     
    const statusEl = document.getElementById('chat-status');
    if (statusEl) {
        statusEl.innerHTML = _t('js.ai_rezhim_komandy_help');
        statusEl.style.color = '#1DB954';
    }
    
     
    updateTitlebarOnline(1);
}


function setChatUserName(newName) {
    if (newName && newName.trim()) {
        localStorage.setItem('chat_user_name', newName.trim());
        addChatMessage(_t('js.vy_izmenili_imya_na_0', newName), false, 'system');
        
       
        if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
            chatWebSocket.send(JSON.stringify({
                type: 'set_name',
                name: newName.trim()
            }));
        }
    }
}

