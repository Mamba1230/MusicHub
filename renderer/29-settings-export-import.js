// ============================================================
// renderer/29-settings-export-import.js — Экспорт / импорт настроек
// Часть бывшего renderer.js (строки 12692–13023 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ЭКСПОРТ / ИМПОРТ НАСТРОЕК
// ============================================================
// ============================================================
// ЭКСПОРТ / ИМПОРТ НАСТРОЕК
// ============================================================

// Список всех ключей настроек (что имеет смысл бэкапить)
// Всё, что НЕ в этом списке — считается «данными» (история, статистика, id)
const SETTINGS_KEYS = [
    // Внешний вид
    'theme', 'hubC', 'manualAccentColor', 'userAccentColor',
    'autoColorFromArtwork', 'simpleGradientEnabled',
    'bgCustomEnabled', 'bgColorA', 'bgColorB', 'bgAnimated', 'bgPeriod',
    'fsVizMode', 'fsVizScale', 'fsVizSens', 'fsVizBg', 'fsVizChroma', 'fsVizColor',
    'hubZoom', 'btnEffect', 'windowButtonsStyle', 'windowButtonsPosition',
    // Звук
    'switchSound', 'notifySound', 'showNotifications', 'showTrayControls',
    // Запуск
    'startWithSystem', 'startMinimized', 'startupPage',
    // Аудио
    'audioCaptureMode', 'audioCaptureDeviceId', 'selectedMicDeviceId',
    'adaptiveEnabled', 'adaptiveMicId', 'adaptiveThreshold',
    'adaptiveReducePercent', 'adaptiveRestoreDelaySec',
    // Визуализация
    'vizMode', 'vizSensitivity', 'gifVisualizerUrl',
    // Сервисы
    'activeServices', 'customSites', 'tabOrder',
    // Плагины
    'customPluginStores',
    // Интеграции
    'discordRPCEnabled',
    // Горячие клавиши
    'hotkeys', 'hotkeysEnabled', 'tabBinding', 'tabBindingEnabled',
    // Прочее
    'alwaysOnTop', 'ignoredUpdateVersion',
    'sidebarWidth',
    'globalVolume', 'globalVolumePercent', 'mediaVolume',
    'notificationsEnabled'
];

// Ключи, которые НЕ экспортируем (личное/большое)
const EXCLUDED_PREFIXES = [
    'customSound',          // base64 звук
    'chat_user',            // id/имя пользователя
    'device_id',            // уникальный id устройства
    'premium_status',       // статус премиума
];

function shouldExportKey(key) {
    if (EXCLUDED_PREFIXES.some(p => key.startsWith(p))) return false;
    return true;
}

// ---------- ЭКСПОРТ ----------

function exportSettings() {
    try {
        const data = {
            _meta: {
                app: 'MusicHub',
                version: localStorage.getItem('appVersion') || '${APP_VERSION}',
                exportedAt: new Date().toISOString(),
                keyCount: 0
            },
            settings: {}
        };

        // Собираем только ключи из SETTINGS_KEYS + всё, что выглядит как настройка
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!shouldExportKey(key)) continue;

            const value = localStorage.getItem(key);
            // Пропускаем слишком большие значения (base64 и т.п.)
            if (value && value.length > 100_000) {
                console.warn(`⏭️ Пропущен ключ ${key} (слишком большой: ${value.length} байт)`);
                continue;
            }

            data.settings[key] = value;
        }

        data._meta.keyCount = Object.keys(data.settings).length;

        // Скачиваем
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const date = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `musichub-settings-${date}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);

        showToast(_t('js.eksportirovano_0_nastroek', data._meta.keyCount), 'success');
        console.log('📦 Экспорт завершён:', data);

        if (typeof addChatMessage === 'function') {
            addChatMessage(_t('js.nastroyki_eksportirovany_0_sht', data._meta.keyCount), false, 'system');
        }
    } catch (err) {
        console.error('Ошибка экспорта:', err);
        showToast(_t('js.oshibka_eksporta') + err.message, 'error');
    }
}

// ---------- ИМПОРТ ----------

let _pendingImport = null;

function openImportFileDialog() {
    const fileInput = document.getElementById('importSettingsFile');
    if (!fileInput) return;
    fileInput.value = '';
    fileInput.click();
}

async function handleImportFile(file) {
    if (!file) return;

    try {
        const text = await file.text();
        const data = JSON.parse(text);

        // Валидация
        if (!data || typeof data !== 'object') {
            throw new Error(_t('js.nekorrektnyy_format_fayla'));
        }
        if (!data.settings || typeof data.settings !== 'object') {
            throw new Error(_t('js.v_fayle_net_bloka_settings'));
        }

        const keys = Object.keys(data.settings);
        if (keys.length === 0) {
            throw new Error(_t('js.fayl_ne_soderzhit_nastroek'));
        }

        // Проверяем, что это действительно MusicHub-файл
        const meta = data._meta || {};
        const isMusicHub = meta.app === 'MusicHub' ||
                          keys.some(k => SETTINGS_KEYS.includes(k));

        if (!isMusicHub) {
            if (!confirm(_t('js.fayl_ne_pohozh_na_nastroyki_musichub'))) {
                return;
            }
        }

        // Показываем превью
        _pendingImport = data;
        showImportPreview(data);
    } catch (err) {
        console.error('Ошибка чтения файла:', err);
        showToast('❌ ' + err.message, 'error');
    }
}

function showImportPreview(data) {
    // Удаляем старую модалку
    document.getElementById('importPreviewModal')?.remove();

    const meta = data._meta || {};
    const keys = Object.keys(data.settings);

    // Формируем список изменений (только те, что реально отличаются)
    const changes = [];
    for (const key of keys) {
        const current = localStorage.getItem(key);
        const incoming = data.settings[key];
        if (current !== incoming) {
            let label = key;
            if (key === 'theme') label = _t('js.tema');
            else if (key === 'hubC') label = _t('js.akcentnyy_cvet');
            else if (key === 'vizMode') label = _t('js.vizualizaciya');
            else if (key === 'hotkeys') label = _t('js.goryachie_klavishi');
            else if (key === 'customSites') label = _t('js.kastomnye_sayty');
            else if (key === 'activeServices') label = _t('js.aktivnye_servisy');

            let preview = String(incoming || _t('js.pusto'));
            if (preview.length > 40) preview = preview.slice(0, 37) + '...';

            changes.push({ key: label, value: preview });
        }
    }

    const modal = document.createElement('div');
    modal.id = 'importPreviewModal';
    modal.innerHTML = `
        <div class="import-preview-box">
            <div class="import-preview-header">
                <h3>${_t('js.import_nastroek')}</h3>
                <button class="close-btn" onclick="document.getElementById('importPreviewModal').remove()" style="background:none;border:none;color:var(--text-secondary);font-size:20px;cursor:pointer;"><i class="ic ic-close"></i></button>
            </div>
            <div class="import-preview-body">
                <div class="import-preview-meta">
                    ${meta.app ? `<div><b>${_t('js.prilozhenie')}</b> ${meta.app}</div>` : ''}
                    ${meta.version ? `<div><b>${_t('js.versiya')}</b> ${meta.version}</div>` : ''}
                    ${meta.exportedAt ? `<div><b>${_t('js.data_eksporta')}</b> ${new Date(meta.exportedAt).toLocaleString(I18N.tag)}</div>` : ''}
                    <div><b>${_t('js.nastroek_v_fayle')}</b> ${keys.length}</div>
                    <div><b>${_t('js.izmeneniy_budet_primeneno')}</b> ${changes.length}</div>
                </div>

                ${changes.length > 0 ? `
                    <div style="font-weight: 600; margin-bottom: 8px; font-size: 12px; color: var(--text-secondary);">
                        ${_t('js.budet_izmeneno')}
                    </div>
                    <div class="import-preview-list">
                        ${changes.slice(0, 30).map(c => `
                            <div class="import-preview-item">
                                <span class="key">${escapeHtml(c.key)}</span>
                                <span class="value">${escapeHtml(c.value)}</span>
                            </div>
                        `).join('')}
                        ${changes.length > 30 ? `<div style="text-align:center;padding:6px;color:var(--text-secondary);font-size:11px;">${_t('js.i_esche')} ${changes.length - 30}</div>` : ''}
                    </div>
                ` : `
                    <div style="text-align: center; padding: 20px; color: var(--text-secondary);">
                        ${_t('js.vse_nastroyki_v_fayle_sovpadayut_s_t')}
                    </div>
                `}

                <div class="import-preview-warning">
                    ${_t('js.tekuschie_nastroyki_budut')} <b>${_t('js.perezapisany')}</b>${_t('js.prilozhenie_perezagruzitsya_2')}
                </div>
            </div>
            <div class="import-preview-footer">
                <button class="cancel" onclick="document.getElementById('importPreviewModal').remove(); _pendingImport=null;">
                    ${_t('js.otmena')}
                </button>
                <button class="confirm" onclick="applyImportSettings()">
                    ${_t('js.importirovat')}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Клик по фону — закрыть
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            _pendingImport = null;
        }
    });
}

function applyImportSettings() {
    if (!_pendingImport || !_pendingImport.settings) {
        showToast(_t('js.net_dannyh_dlya_importa'), 'error');
        return;
    }

    try {
        const settings = _pendingImport.settings;
        let applied = 0;

        for (const [key, value] of Object.entries(settings)) {
            if (!shouldExportKey(key)) continue; // не импортируем запрещённые
            if (value === null || value === undefined) continue;

            localStorage.setItem(key, value);
            applied++;
        }

        document.getElementById('importPreviewModal')?.remove();
        _pendingImport = null;

        showToast(_t('js.importirovano_0_nastroek_perezagruzk', applied), 'success');
        console.log(`📥 Импортировано ${applied} настроек, перезагрузка через 1с`);

        setTimeout(() => {
            location.reload();
        }, 1000);
    } catch (err) {
        console.error('Ошибка импорта:', err);
        showToast(_t('js.oshibka_importa') + err.message, 'error');
    }
}

// ---------- ПРИВЯЗКА К UI ----------

document.addEventListener('DOMContentLoaded', () => {
    // Ждём появления кнопок (они внутри таба, но в DOM они сразу)
    const exportBtn = document.getElementById('exportSettingsBtn');
    const importBtn = document.getElementById('importSettingsBtn');
    const fileInput = document.getElementById('importSettingsFile');

    if (exportBtn) {
        exportBtn.addEventListener('click', exportSettings);
    }

    if (importBtn && fileInput) {
        importBtn.addEventListener('click', openImportFileDialog);
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) handleImportFile(file);
        });
    }

    // Горячие клавиши для консоли
    window.exportSettings = exportSettings;
    window.openImportFileDialog = openImportFileDialog;

    console.log('💾 Экспорт/импорт настроек готов');
    console.log('📌 Команды: exportSettings(), openImportFileDialog()');
});

























