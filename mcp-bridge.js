#!/usr/bin/env node
// ============================================================
// mcp-bridge.js — stdio-мост для MCP-клиентов без HTTP.
// Клиент запускает: node mcp-bridge.js
// Переменные окружения:
//   MUSICHUB_MCP_URL   (по умолчанию http://127.0.0.1:3456/mcp)
//   MUSICHUB_MCP_TOKEN (Bearer-токен из Настройки → Интеграции → MCP)
// ============================================================
'use strict';

const http = require('http');

const MCP_URL = process.env.MUSICHUB_MCP_URL || 'http://127.0.0.1:3456/mcp';
const TOKEN = process.env.MUSICHUB_MCP_TOKEN || '';

const pending = new Map(); // id -> {resolve}
let buf = '';

function postToMusicHub(message) {
    return new Promise((resolve, reject) => {
        let u;
        try { u = new URL(MCP_URL); } catch (e) { return reject(e); }
        const body = JSON.stringify(message);
        const req = http.request({
            hostname: u.hostname,
            port: u.port || 80,
            path: u.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body),
                ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {})
            }
        }, (res) => {
            let data = '';
            res.on('data', c => { data += c; });
            res.on('end', () => {
                if (res.statusCode >= 400) {
                    return reject(new Error(`MusicHub HTTP ${res.statusCode}: ${data.slice(0, 300)}`));
                }
                if (!data.trim()) return resolve(null);
                try { resolve(JSON.parse(data)); }
                catch (e) { reject(new Error(`MusicHub вернул не-JSON: ${data.slice(0, 200)}`)); }
            });
        });
        req.on('error', reject);
        req.setTimeout(120000, () => req.destroy(new Error('Таймаут запроса к MusicHub')));
        req.end(body);
    });
}

async function handleLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return;
    let msg;
    try { msg = JSON.parse(trimmed); }
    catch { return; }
    const id = msg.id;
    try {
        const resp = await postToMusicHub(msg);
        if (resp && id !== undefined && id !== null) {
            process.stdout.write(JSON.stringify(resp) + '\n');
        }
    } catch (e) {
        if (id !== undefined && id !== null) {
            process.stdout.write(JSON.stringify({
                jsonrpc: '2.0', id,
                error: { code: -32000, message: `Мост не достучался до MusicHub: ${e.message}` }
            }) + '\n');
        }
    }
}

process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
    buf += chunk;
    let idx;
    while ((idx = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, idx);
        buf = buf.slice(idx + 1);
        handleLine(line);
    }
});
process.stdin.on('end', () => { if (buf.trim()) handleLine(buf); });
