// ============================================================
// renderer/33-chat-knowledge.js — Чат: состояние, онлайн, уведомления; база знаний и GigaChat
// Часть бывшего renderer.js (строки 14156–14428 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЧАТ: СОСТОЯНИЕ, ОНЛАЙН И УВЕДОМЛЕНИЯ
//   • БАЗА ЗНАНИЙ И GIGACHAT
// ============================================================
// ============================================================
// ЧАТ: СОСТОЯНИЕ, ОНЛАЙН И УВЕДОМЛЕНИЯ
// ============================================================

let chatWebSocket = null;
let chatConnected = false;
let currentChatUser = null;
let unreadCount = 0;
let lastNotification = null;

 
let currentOnlineCount = 0;

 
function updateTitlebarOnline(count) {
    const counterEl = document.getElementById('titlebarOnlineCount');
    if (counterEl) {
         
        counterEl.textContent = '1';
    }
}

document.getElementById('titlebarOnline')?.addEventListener('click', () => {
    toggleChat();   
});

let notificationsEnabled = true;

function initNotificationToggle() {
    const toggle = document.getElementById('notificationToggle');
    if (toggle) {
         
        notificationsEnabled = localStorage.getItem('notificationsEnabled') !== 'false';
        toggle.checked = notificationsEnabled;
        
        toggle.addEventListener('change', (e) => {
            notificationsEnabled = e.target.checked;
            localStorage.setItem('notificationsEnabled', notificationsEnabled);
        });
    }
}

let typingTimeout = null;

function sendTyping() {
    if (chatWebSocket && chatWebSocket.readyState === WebSocket.OPEN) {
        chatWebSocket.send(JSON.stringify({ type: 'typing' }));
    }
}

// ============================================================
// БАЗА ЗНАНИЙ И GIGACHAT
// ============================================================

const KNOWLEDGE_URL = 'https://gigachattips.170610maksim.workers.dev/knowledge.txt';
let knowledgeCache = null;

async function loadKnowledge() {
    if (knowledgeCache) return knowledgeCache;
    
    try {
        console.log('📚 Загружаю базу знаний...');
        const response = await fetch(KNOWLEDGE_URL);
        knowledgeCache = await response.text();
        console.log('✅ База знаний загружена');
        return knowledgeCache;
    } catch (err) {
        console.error('❌ Ошибка загрузки базы:', err);
        return null;
    }
}

async function searchKnowledge(query) {
    const knowledge = await loadKnowledge();
    if (!knowledge) return null;
    
    console.log('🔍 Ищем в базе:', query);  // ← Добавь для отладки
    
    const lines = knowledge.split('\n').filter(line => 
        line.trim() && 
        !line.startsWith('===') && 
        !line.startsWith('🎵') &&
        !line.startsWith('---')
    );
    
    // Поиск с транслитерацией
    const lowerQuery = query.toLowerCase().trim();
    
    // Транслитерация
    const translitMap = {
        'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd',
        'е': 'e', 'ё': 'e', 'ж': 'zh', 'з': 'z', 'и': 'i',
        'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
        'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
        'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch',
        'ш': 'sh', 'щ': 'sch', 'ъ': '', 'ы': 'y', 'ь': '',
        'э': 'e', 'ю': 'yu', 'я': 'ya'
    };
    
    let translitQuery = lowerQuery;
    for (const [rus, lat] of Object.entries(translitMap)) {
        translitQuery = translitQuery.replace(new RegExp(rus, 'g'), lat);
    }
    
    console.log('🔍 Транслитерация:', translitQuery);  // ← Добавь для отладки
    
    // Ищем
    let results = lines.filter(line => 
        line.toLowerCase().includes(translitQuery) ||
        line.toLowerCase().includes(lowerQuery)
    );
    
    if (results.length === 0) {
        // Поиск по словам
        const words = translitQuery.split(' ');
        for (const word of words) {
            if (word.length > 2) {
                const found = lines.filter(line => line.toLowerCase().includes(word));
                if (found.length > 0) {
                    results = found;
                    break;
                }
            }
        }
    }
    
    if (results.length === 0) {
        console.log('❌ Ничего не найдено');
        return null;
    }
    
    console.log('✅ Найдено:', results[0]);  // ← Добавь для отладки
    return results.slice(0, 3).join('\n');
}

// Функция получения случайного факта
async function getRandomFact() {
    const knowledge = await loadKnowledge();
    if (!knowledge) return _t('js.muzyka_eto_zhizn_2');
    
    const lines = knowledge.split('\n').filter(line => 
        line.trim() && 
        !line.startsWith('=') && 
        !line.startsWith('🎵') &&
        !line.startsWith('===')
    );
    
    return lines[Math.floor(Math.random() * lines.length)] || _t('js.muzyka_eto_zhizn_2');
}

 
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
if (processed && processed.trim()) {
    addChatMessage(`🤖 ${processed}`, false, 'AI');
}
    } catch (err) {
        console.error('AI error:', err);
        if (statusMsgEl) statusMsgEl.remove();
        addChatMessage(_t('js.ne_udalos_poluchit_otvet_ot_ai_popro'), false, 'system');
    }
}


     
     
    


