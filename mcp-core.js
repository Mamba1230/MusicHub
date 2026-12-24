// ============================================================
// mcp-core.js — чистый (без Electron) обработчик MCP JSON-RPC.
// main.js подключает сюда реальные действия приложения;
// тесты могут подавать фейковые зависимости.
// Протокол: Model Context Protocol (initialize/ping/tools/list/tools/call),
// транспорт — POST /mcp (Streamable HTTP без сессий) и stdio-мост.
// ============================================================

const catalog = require('./mcp-catalog');

const PROTOCOL_VERSION = '2025-03-26';

function textResult(text, isError) {
    return { content: [{ type: 'text', text: String(text) }], ...(isError ? { isError: true } : {}) };
}
function jsonResult(obj) { return textResult(JSON.stringify(obj, null, 2)); }
function rpcError(id, code, message) {
    return { jsonrpc: '2.0', id: id === undefined ? null : id, error: { code, message } };
}
function rpcOk(id, result) { return { jsonrpc: '2.0', id, result }; }

function toolSchema(t) {
    return {
        name: t.name,
        title: t.title,
        description: t.desc,
        inputSchema: t.inputSchema || { type: 'object', properties: {} }
    };
}

/**
 * deps:
 *  - isAllowed(perm) -> bool
 *  - confirm?(info) -> Promise<bool>   (подтверждение пользователя)
 *  - log?(entry)                      (журнал вызовов)
 *  - actions: { [toolName]: async (args) => resultObject|string }
 *  - getSetting(key) / setSetting(key, value)
 *  - serverName/serverVersion
 */
function createMcpHandler(deps) {
    const serverInfo = {
        name: deps.serverName || 'musichub',
        version: deps.serverVersion || require('./package.json').version
    };

    function allowedTools() {
        return catalog.TOOLS.filter(t => deps.isAllowed(`tool:${t.name}`));
    }

    async function handleMessage(msg) {
        if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
            return rpcError(null, -32600, 'Invalid Request');
        }
        const id = msg.id;
        const method = msg.method;
        const params = msg.params || {};
        const isNotification = id === undefined || id === null;

        try {
            switch (method) {
                case 'initialize': {
                    return rpcOk(id, {
                        protocolVersion: params.protocolVersion || PROTOCOL_VERSION,
                        capabilities: { tools: { listChanged: false } },
                        serverInfo,
                        instructions: catalog.INSTRUCTIONS || undefined
                    });
                }
                case 'notifications/initialized':
                case 'notifications/cancelled':
                    return null;
                case 'ping':
                    return rpcOk(id, {});
                case 'tools/list':
                    return rpcOk(id, { tools: allowedTools().map(toolSchema) });
                case 'tools/call':
                    return await callTool(id, params);
                default:
                    if (isNotification) return null;
                    return rpcError(id, -32601, `Method not found: ${method}`);
            }
        } catch (e) {
            return rpcError(id, -32603, `Internal error: ${e && e.message}`);
        }
    }
    async function callTool(id, params) {
        const name = params && params.name;
        const args = (params && params.arguments) || {};
        const tool = catalog.TOOL_MAP[name];
        const startedAt = Date.now();
        const entry = {
            tool: name || '(нет имени)', args, ok: false, allowed: false,
            confirmed: null, error: null, at: new Date(startedAt).toISOString()
        };
        const finish = (result) => {
            entry.durationMs = Date.now() - startedAt;
            try { deps.log && deps.log(entry); } catch {}
            return rpcOk(id, result);
        };

        if (!tool) {
            entry.error = 'unknown tool';
            return finish(textResult(`Неизвестный инструмент: ${name}.`, true));
        }
        if (!deps.isAllowed(`tool:${name}`)) {
            entry.error = 'not allowed by user settings';
            return finish(textResult(
                `Инструмент «${tool.title}» запрещён в настройках MusicHub (Интеграции → MCP). Включить можно галочкой.`, true));
        }
        entry.allowed = true;

        // Подтверждение для внешних/рисковых действий (если включён режим)
        if (tool.requiresConfirm && deps.confirm) {
            let ok = false;
            try { ok = await deps.confirm({ tool: name, title: tool.title, args }); } catch {}
            entry.confirmed = !!ok;
            if (!ok) {
                entry.error = 'denied by user confirmation';
                return finish(textResult(`Пользователь отклонил действие «${tool.title}».`, true));
            }
        }

        try {
            const result = await dispatch(name, args, tool);
            entry.ok = true;
            return finish(typeof result === 'string' ? textResult(result) : jsonResult(result));
        } catch (e) {
            entry.ok = false;
            entry.error = String(e && e.message || e);
            return finish(textResult(`Ошибка: ${entry.error}`, true));
        }
    }

    async function dispatch(name, args, tool) {
        // Настройки — особая ветка с проверкой по ключам
        if (name === 'settings_get' || name === 'settings_set') {
            const key = String(args.key || '');
            if (!catalog.SETTING_KEYS.includes(key)) {
                throw new Error(`Ключ «${key}» не входит в белый список настроек MCP.`);
            }
            if (!deps.isAllowed(`setting:${key}`)) {
                throw new Error(`Для ключа «${key}» нет отдельной галочки в настройках MCP.`);
            }
            if (name === 'settings_get') {
                return { key, value: await deps.getSetting(key) };
            }
            return await deps.setSetting(key, String(args.value ?? ''));
        }

        // Guard: конкретный трек нельзя включать «голым» action без прицела —
        // такая кнопка Play на странице первая попавшаяся, включит чужой трек.
        if (name === 'page_click' && String(args.action || '').toLowerCase() === 'play') {
            const hasAim = !!(String(args.selector || '').trim() || String(args.aria_label || '').trim() || String(args.text || '').trim());
            if (!hasAim) {
                throw new Error('page_click action="play" без selector/aria_label/text запрещён: сначала page_find найди карточку нужного трека, затем кликни Play внутри неё по её selector. Проверка после клика — get_now_playing.');
            }
        }

        if (name === 'open_url_in_app' || name === 'open_url_in_browser') {
            const u = String(args.url || '').trim();
            if (!catalog.isSafeHttpUrl(u)) throw new Error('Недопустимый URL: разрешены только http:// и https://');
            return await deps.actions[name]({ url: u });
        }

        const fn = deps.actions && deps.actions[name];
        if (!fn) throw new Error(`Инструмент «${name}» не подключён в приложении.`);
        return await fn(args || {});
    }

    // Принимает одиночное сообщение или JSON-RPC batch (массив)
    async function handle(payload) {
        if (Array.isArray(payload)) {
            const out = [];
            for (const m of payload) {
                const r = await handleMessage(m);
                if (r) out.push(r);
            }
            return out.length ? out : null;
        }
        return await handleMessage(payload);
    }

    return { handle, serverInfo };
}

module.exports = { createMcpHandler, PROTOCOL_VERSION };
