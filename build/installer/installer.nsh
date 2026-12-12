; ============================================================
;  MusicHub — кастомный установщик (electron-builder NSIS)
;  Файл подключается через nsis.include в package.json.
;  Переопределяет страницы приветствия/завершения стандартным
;  wizard'ом, но с фирменной шапкой и сайдбаром (BMP выше),
;  своим текстом приветствия и автозапуском после установки.
; ============================================================

!include "MUI2.nsh"
!include "nsDialogs.nsh"

; --- Тёмная тема мастера установки ---
!define MUI_BGCOLOR "202020"
!define MUI_TEXTCOLOR "F2F2F2"

; --- Картинки (шапка 150x57, сайдбар 164x314) задаются опциями
;     nsis.installerHeader / installerSidebar в package.json —
;     electron-builder сам добавляет MUI_HEADERIMAGE и прочие define,
;     дублировать их здесь нельзя (NSIS падает с "already defined"). ---
!define MUI_WELCOMEPAGE_TITLE_3LINES
!define MUI_FINISHPAGE_TITLE_3LINES

; --- Свои тексты приветствия ---
!define MUI_WELCOMEPAGE_TEXT "Нажмите «Далее», чтобы установить MusicHub на ваш компьютер.$\r$\n$\r$\nMusicHub — десктопный музыкальный плеер-агрегатор: ваши сервисы, очередь и прослушивание в одном окне."
!define MUI_WELCOMEPAGE_TITLE "Добро пожаловать в установку MusicHub"

; --- Свои тексты финальной страницы ---
!define MUI_FINISHPAGE_TEXT "MusicHub успешно установлен.$\r$\n$\r$\nНажмите «Готово», чтобы запустить приложение."
!define MUI_FINISHPAGE_TITLE "Установка MusicHub завершена"
; Примечание: кастомный RUN-функшн нельзя делать через $launchLink —
; эта переменная объявляется только в installer-скрипте, а uninstaller
; компилируется первым и падает с warning 6000. Поэтому запуск после
; установки не форсим: на финальной странице остаётся стандартный
; чекбокс electron-builder (runAfterFinish включён в package.json).

; --- Кастомные страницы welcome/finish (стандартный wizard с нашими текстами) ---
!macro customWelcomePage
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customFinishPage
  !insertmacro MUI_PAGE_FINISH
!macroend

; --- Деинсталлятор: тоже с фирменной картинкой, без лишних страниц ---
!macro customUnWelcomePage
  !insertmacro MUI_UNPAGE_WELCOME
!macroend

; ============================================================
;  ТЁМНЫЙ ТАЙТЛБАР ОКНА УСТАНОВЩИКА
;  MUI_BGCOLOR/MUI_TEXTCOLOR красят только внутренности страниц.
;  Саму рамку окна рисует Windows DWM — её нужно отдельно
;  попросить стать тёмной через DwmSetWindowAttribute:
;    19 = DWMWA_USE_IMMERSIVE_DARK_MODE (Win11 22000+ / Win10 1909+ частично)
;    20 = тот же атрибут, фолбэк для билдов Win10 1903-1909
;    34 = DWMWA_CAPTION_COLOR, 35 = DWMWA_TEXT_COLOR (Win10 1909+):
;         красим заголовок и текст в тёмную тему, чтобы на светлой
;         теме Windows не остался чёрный текст на тёмном фоне.
;  Хуки MUI_CUSTOMFUNCTION_GUIINIT / _UNGUIINIT вызываются в
;  .onGUIInit / un.onGUIInit, когда окно уже создано, $HWNDPARENT
;  доступен, и атрибут применяется один раз ко всему мастеру.
; ============================================================
!include "WinMessages.nsh"
!include "LogicLib.nsh"

!define MH_DARK_TITLEBAR_CAPTION 0x202020
!define MH_DARK_TITLEBAR_TEXT    0xF2F2F2

Function MH_SetDarkTitleBar
  ; $HWNDPARENT — окно мастера; на момент .onGUIInit оно уже создано.
  ;
  ; ВАЖНО: DwmSetWindowAttribute читает значение по указателю pvAttribute.
  ; Синтаксис System::Call "pi 1" передаёт адрес литерала 1 (0x1), а не
  ; указатель на переменную — DWM читает память по адресу 0x1 и процесс
  ; падает с 0xc0000005 в dwmapi.dll ещё до появления окна.
  ; Правильно: выделяем 4 байта System::Alloc, кладём значение через
  ; System::Call "*$pointer = i value", передаём указатель, освобождаем.
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 19, pi 1, i 4) i .r0'
  ${If} $0 != 0
    System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 20, pi 1, i 4) i .r0'
  ${EndIf}
  ; DWMWA_CAPTION_COLOR (34): COLORREF вида 0x00BBGGRR
  System::Alloc 4
  Pop $R0
  System::Call '*$R0 = i ${MH_DARK_TITLEBAR_CAPTION}'
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 34, p $R0, i 4) i .r0'
  System::Free $R0
  ; DWMWA_TEXT_COLOR (35)
  System::Alloc 4
  Pop $R0
  System::Call '*$R0 = i ${MH_DARK_TITLEBAR_TEXT}'
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 35, p $R0, i 4) i .r0'
  System::Free $R0
  ; Перерисовка рамки, чтобы DWM применил новые атрибуты сразу.
  System::Call 'user32::SetWindowPos(p $HWNDPARENT, p 0, i 0, i 0, i 0, i 0, i 0x27) i .r0'
FunctionEnd

Function MH_GUIInit_DarkTitleBar
  Call MH_SetDarkTitleBar
FunctionEnd

; В uninstall-секции NSIS разрешены только вызовы un.* функций,
; поэтому у деинсталлятора своя копия логики с префиксом un.
; Весь un.* код обёрнут в !ifdef BUILD_UNINSTALLER: иначе в installer-сборке
; NSIS ругается warning 6020 (uninstaller code without WriteUninstaller).
!ifdef BUILD_UNINSTALLER
Function un.MH_SetDarkTitleBar
  ; Та же логика, что и в MH_SetDarkTitleBar: указатель на значение
  ; выделяем через System::Alloc, а не литерал pi (иначе крэш в dwmapi).
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 19, pi 1, i 4) i .r0'
  ${If} $0 != 0
    System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 20, pi 1, i 4) i .r0'
  ${EndIf}
  System::Alloc 4
  Pop $R0
  System::Call '*$R0 = i ${MH_DARK_TITLEBAR_CAPTION}'
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 34, p $R0, i 4) i .r0'
  System::Free $R0
  System::Alloc 4
  Pop $R0
  System::Call '*$R0 = i ${MH_DARK_TITLEBAR_TEXT}'
  System::Call 'dwmapi::DwmSetWindowAttribute(p $HWNDPARENT, i 35, p $R0, i 4) i .r0'
  System::Free $R0
  System::Call 'user32::SetWindowPos(p $HWNDPARENT, p 0, i 0, i 0, i 0, i 0, i 0x27) i .r0'
FunctionEnd

Function un.MH_GUIInit_DarkTitleBar
  Call un.MH_SetDarkTitleBar
FunctionEnd
!endif

!define MUI_CUSTOMFUNCTION_GUIINIT MH_GUIInit_DarkTitleBar
; Определяем ОБЕИМИ сборками: MUI в uninstaller-сборке ищет
; un.MH_GUIInit_DarkTitleBar по этому define, без него функция
; считается неиспользуемой (warning 6010).
!define MUI_CUSTOMFUNCTION_UNGUIINIT un.MH_GUIInit_DarkTitleBar
