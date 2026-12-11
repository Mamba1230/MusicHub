// i18n-main.js — локализация MusicHub (главный процесс)
//
// Языковые файлы:  locales/<код>.cfg      (поставляются с приложением)
//                  <userData>/locales/<код>.cfg   (ваши; одноимённые файлы ДОПОЛНЯЮТ/переопределяют встроенные)
// Код файла: ru_RU, en_US, en_GB, cv-RU, pt_BR ... (_ и - равнозначны, регистр не важен)
'use strict';
const { app, ipcMain, shell } = require('electron');
const fs = require('fs');
const path = require('path');

const DEFAULT_LOCALE = 'ru_RU';           // эталон: должен содержать все ключи
const ID_RE = /^[A-Za-z]{2,3}(?:[_-][A-Za-z0-9]{2,8})*$/;
const norm = id => String(id || '').toLowerCase().replace(/-/g, '_');

const bundledDir = () => app.isPackaged ? path.join(process.resourcesPath, 'locales') : path.join(__dirname, 'locales');
const userDir = () => path.join(app.getPath('userData'), 'locales');
const prefFile = () => path.join(app.getPath('userData'), 'language.json');

// ---------- парсер .cfg ----------
// key = value        строки, начинающиеся с # или ; — комментарии
// [section]          необязательно: добавляет префикс "section." к ключам ниже
// @name = Русский    метаданные (@name, @english, @region, @author, @fallback, @dir)
// В значениях: \n перевод строки, \t табуляция, \\ обратная косая; строка, оканчивающаяся на \, продолжается ниже
function parseCfg(text) {
    const out = {};
    let section = '', pending = null;
    const unesc = s => s.replace(/\\(n|t|s|\\)/g, (_, c) => c === 'n' ? '\n' : c === 't' ? '\t' : c === 's' ? ' ' : '\\');
    const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/);
    for (const raw of lines) {
        if (pending) {
            const cont = raw.replace(/^\s+/, '');
            const more = /(?<!\\)\\$/.test(cont);
            pending.val += more ? cont.slice(0, -1) : cont;
            if (!more) { out[pending.key] = unesc(pending.val); pending = null; }
            continue;
        }
        const line = raw.trim();
        if (!line || line[0] === '#' || line[0] === ';') continue;
        const sec = line.match(/^\[([^\]]+)\]$/);
        if (sec) { section = sec[1].trim(); continue; }
        const eq = line.indexOf('=');
        if (eq < 1) continue;
        let key = line.slice(0, eq).trim();
        let val = line.slice(eq + 1).trim();
        if (key[0] !== '@' && section) key = section + '.' + key;
        if (/(?<!\\)\\$/.test(val)) { pending = { key, val: val.slice(0, -1) }; continue; }
        out[key] = unesc(val);
    }
    if (pending) out[pending.key] = unesc(pending.val);
    return out;
}

// ---------- загрузка ----------
let locales = new Map();     // norm(id) -> { id, file(s), meta, dict, source }
function scanDir(dir, source) {
    let names = [];
    try { names = fs.readdirSync(dir); } catch { return; }
    for (const n of names) {
        if (!/\.cfg$/i.test(n)) continue;
        const id = n.replace(/\.cfg$/i, '');
        if (!ID_RE.test(id)) continue;                  // _template.cfg и прочее игнорируем
        let data;
        try { data = parseCfg(fs.readFileSync(path.join(dir, n), 'utf8')); }
        catch (e) { console.warn('[i18n] не удалось прочитать', n, e.message); continue; }
        const k = norm(id);
        const meta = {}, dict = {};
        for (const [key, v] of Object.entries(data)) (key[0] === '@' ? meta : dict)[key.slice(key[0] === '@' ? 1 : 0)] = v;
        const prev = locales.get(k);
        if (prev) {   // пользовательский файл поверх встроенного
            prev.meta = Object.assign(prev.meta, meta);
            prev.dict = Object.assign(prev.dict, dict);
            prev.source = 'bundled+user';
        } else locales.set(k, { id, meta, dict, source });
    }
}
function loadAll() {
    locales = new Map();
    scanDir(bundledDir(), 'bundled');
    scanDir(userDir(), 'user');
}

// ---------- выбор языка ----------
function detectSystem() {
    let tag = '';
    try { tag = app.getLocale() || ''; } catch {}
    if (!tag) { try { tag = Intl.DateTimeFormat().resolvedOptions().locale; } catch {} }
    return tag || 'en-US';
}
function pickBest(tag) {
    const k = norm(tag);
    if (locales.has(k)) return locales.get(k).id;
    const lang = k.split('_')[0];
    const same = [...locales.values()].filter(l => norm(l.id).split('_')[0] === lang);
    if (same.length) {
        const pref = same.find(l => norm(l.id) === `${lang}_${lang}`) || same[0];
        return pref.id;
    }
    return null;
}
let current = DEFAULT_LOCALE;
let dictCache = {};

function chainFor(id) {
    const chain = [], seen = new Set();
    const push = i => { const k = norm(i); if (!seen.has(k) && locales.has(k)) { seen.add(k); chain.push(locales.get(k)); } };
    push(id);
    for (let i = 0; i < chain.length && i < 6; i++) if (chain[i].meta.fallback) push(chain[i].meta.fallback);
    const lang = norm(id).split('_')[0];
    [...locales.values()].filter(l => norm(l.id).split('_')[0] === lang).forEach(l => push(l.id));
    push(DEFAULT_LOCALE);
    return chain;
}
function buildDict() {
    dictCache = {};
    for (const l of chainFor(current).reverse()) Object.assign(dictCache, l.dict);
}
function readPref() { try { return JSON.parse(fs.readFileSync(prefFile(), 'utf8')).locale; } catch { return null; } }

function init() {
    loadAll();
    let id = readPref();
    if (!id || !locales.has(norm(id))) id = pickBest(detectSystem()) || (locales.has('en_us') ? 'en_US' : DEFAULT_LOCALE);
    current = locales.has(norm(id)) ? locales.get(norm(id)).id : DEFAULT_LOCALE;
    buildDict();
}

// ---------- перевод ----------
function format(str, args) {
    if (!args || !args.length) return str;
    const named = args.length === 1 && args[0] && typeof args[0] === 'object' ? args[0] : null;
    return str.replace(/\{(\w+)\}/g, (m, k) => {
        const v = named ? named[k] : args[k];
        return v === undefined ? m : String(v);
    });
}
function t(key, ...args) { return format(dictCache[key] ?? key, args); }
// склонения: ключи key.one / key.few / key.many / key.other (категории Intl.PluralRules)
function tn(key, n, ...args) {
    let cat = 'other';
    try { cat = new Intl.PluralRules(localeTag()).select(n); } catch {}
    const s = dictCache[`${key}.${cat}`] ?? dictCache[`${key}.other`] ?? dictCache[key] ?? key;
    return format(s, [n, ...args]);
}
const localeTag = () => current.replace(/_/g, '-');

function listLocales() {
    const total = Object.keys((locales.get(norm(DEFAULT_LOCALE)) || { dict: {} }).dict).length || 1;
    return [...locales.values()].map(l => ({
        id: l.id,
        name: l.meta.name || l.id,
        english: l.meta.english || '',
        region: l.meta.region || '',
        author: l.meta.author || '',
        source: l.source,
        coverage: Math.min(100, Math.round(new Set(chainFor(l.id).filter(c => c === l || norm(c.id) !== norm(DEFAULT_LOCALE) || norm(l.id) === norm(DEFAULT_LOCALE)).flatMap(c => Object.keys(c.dict))).size / total * 100)),
    })).sort((a, b) => a.id.localeCompare(b.id));
}

function ensureUserDir() {
    const d = userDir();
    fs.mkdirSync(d, { recursive: true });
    // свежий шаблон со всеми ключами из эталона
    const base = locales.get(norm(DEFAULT_LOCALE));
    if (base) {
        const lines = ['# Шаблон нового языка / Template for a new language.',
            '# Скопируйте в <код>.cfg (например cv-RU.cfg, pt_BR.cfg), переведите значения справа от "=".',
            '# Copy to <code>.cfg, translate the values on the right of "=". Missing keys fall back to @fallback, then ru_RU.',
            '', '@name = Название на самом языке', '@english = English name', '@region = Region', '@author = You', '@fallback = en_US', ''];
        for (const [k, v] of Object.entries(base.dict)) lines.push(`${k} = ${v.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t')}`);
        fs.writeFileSync(path.join(d, '_template.cfg'), lines.join('\n'), 'utf8');
    }
    return d;
}

// ---------- IPC ----------
function register({ relaunch }) {
    ipcMain.on('i18n:get-sync', e => { e.returnValue = { locale: current, tag: localeTag(), dict: dictCache, dir: (locales.get(norm(current)) || {}).meta?.dir || 'ltr' }; });
    ipcMain.handle('i18n:list', () => ({ current, locales: listLocales() }));
    ipcMain.handle('i18n:open-folder', async () => { const d = ensureUserDir(); await shell.openPath(d); return d; });
    ipcMain.handle('i18n:set', (_e, id) => {
        if (!locales.has(norm(id))) return { ok: false };
        try { fs.writeFileSync(prefFile(), JSON.stringify({ locale: locales.get(norm(id)).id })); } catch (e) { return { ok: false, error: e.message }; }
        setTimeout(relaunch, 150);
        return { ok: true };
    });
    ipcMain.handle('i18n:reload', () => { setTimeout(relaunch, 150); return { ok: true }; });
}

module.exports = { init, register, t, tn, format, parseCfg, getLocale: () => current, localeTag, DEFAULT_LOCALE };
