# Языки MusicHub / MusicHub languages

**RU.** Каждый язык — один файл `<код>.cfg`: `ru_RU.cfg`, `en_US.cfg`, `en_GB.cfg`, `cv-RU.cfg`, `pt_BR.cfg`…
Код — любой вида `яз` или `яз_РЕГИОН` (`_` и `-` равнозначны, регистр не важен).

Где лежат файлы:
1. `locales/` рядом с приложением — встроенные языки (в установленной версии: `resources/locales`).
2. `%APPDATA%\MusicHub\locales\` — **ваши** языки. Просто положите туда файл и перезапустите приложение.
   Файл с тем же кодом, что у встроенного, *дополняет и переопределяет* его (можно править отдельные фразы).

Быстрый путь: *Настройки → Внешний вид → «📂 Папка языков»*. Откроется папка и создастся `_template.cfg` со всеми ключами.
Скопируйте его в `<код>.cfg`, поменяйте `@name`, переведите значения справа от `=`.

Формат: `ключ = значение`; `#` или `;` в начале строки — комментарий; `{0}`, `{1}` — подстановки; `\n` — перенос;
`\s` — пробел по краям значения; необязательные `[секции]` добавляют префикс к ключам. Ключи слева от `=` не менять.
Метаданные: `@name` (название на самом языке), `@english`, `@region`, `@author`, `@fallback` (откуда брать недостающее; затем всегда `ru_RU`), `@dir = rtl` для письма справа налево.
Склонения: `plural.hours.one / .few / .many / .other` — формы выбираются по правилам языка (Intl.PluralRules).

Проверка: `node check-locales.js`.

**EN.** One file per language, named by locale code (`en_GB.cfg`, `cv-RU.cfg`, …). Drop your file into
`%APPDATA%\MusicHub\locales\` and restart. Missing keys fall back to `@fallback`, then `ru_RU`.
See the comments at the top of `en_US.cfg` for the format.
