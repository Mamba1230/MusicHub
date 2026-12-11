// node check-locales.js  — проверка языковых файлов: недостающие/лишние ключи, расхождение {0}-подстановок
// node check-locales.js  — checks locale files: missing/extra keys, mismatched {0} placeholders
const fs = require('fs'), path = require('path'), Module = require('module');
const orig = Module._load;
Module._load = function (r, ...a) { return r === 'electron' ? { app: {}, ipcMain: {}, shell: {} } : orig.call(this, r, ...a); };
const { parseCfg } = require('./i18n-main.js');
const dir = path.join(__dirname, 'locales');
const load = f => parseCfg(fs.readFileSync(path.join(dir, f), 'utf8'));
const base = load('ru_RU.cfg');
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
let bad = 0;
for (const f of fs.readdirSync(dir).filter(f => /^[A-Za-z]{2,3}([_-][A-Za-z0-9]{2,8})*\.cfg$/.test(f))) {
    const d = load(f), keys = Object.keys(d).filter(k => k[0] !== '@');
    const bk = Object.keys(base).filter(k => k[0] !== '@');
    const missing = bk.filter(k => !(k in d)), extra = keys.filter(k => !(k in base));
    const phBad = keys.filter(k => k in base && ph(base[k]) !== ph(d[k]));
    console.log(`${f}: ${keys.length}/${bk.length} (${Math.round(keys.length / bk.length * 100)}%)  missing ${missing.length}, unknown ${extra.length}, placeholder mismatch ${phBad.length}`);
    if (extra.length) console.log('   unknown keys:', extra.slice(0, 10).join(', '));
    if (phBad.length) { bad++; console.log('   placeholders differ:', phBad.slice(0, 10).join(', ')); }
}
process.exit(bad ? 1 : 0);
