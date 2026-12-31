# Сторонние компоненты / Third-party components

## ByeDPI (`byedpi/ciadpi.exe`)

- Проект / Project: https://github.com/hufrea/byedpi
- Лицензия / License: **MIT** (полный текст — `byedpi/LICENSE`, подтягивается при сборке; the full text ships next to the binary)
- Как используется / How it is used: MusicHub запускает `ciadpi.exe` как **отдельный процесс** — локальный SOCKS5-прокси на `127.0.0.1`.
  Код ByeDPI не копируется в MusicHub и не линкуется с ним.

