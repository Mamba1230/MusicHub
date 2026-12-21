// ============================================================
// renderer/12-qr-code.js — QR-код (мобильное подключение)
// Часть бывшего renderer.js (строки 5014–5227 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • QR-КОД (МОБИЛЬНОЕ ПОДКЛЮЧЕНИЕ)
//   • ОБРАБОТЧИК КНОПКИ
//   • КОМАНДА ДЛЯ КОНСОЛИ
// ============================================================
// ============================================================
// QR-КОД (МОБИЛЬНОЕ ПОДКЛЮЧЕНИЕ)
// ============================================================

let qrCodeInstance = null;

// Получение локального IP (только 192.168.x.x)
async function getLocalIP() {
    if (window.electronAPI && window.electronAPI.getLocalIP) {
        return await window.electronAPI.getLocalIP();
    }
    
    return new Promise((resolve) => {
        const pc = new RTCPeerConnection({ iceServers: [] });
        pc.createDataChannel('');
        pc.createOffer().then(offer => pc.setLocalDescription(offer));
        
        let foundIP = null;
        pc.onicecandidate = (e) => {
            if (!e.candidate) {
                resolve(foundIP || 'localhost');
                pc.close();
                return;
            }
            const ip = e.candidate.candidate.match(/(\d+\.\d+\.\d+\.\d+)/)?.[1];
            if (!ip) return;
            
            if (ip.startsWith('192.168.')) {
                foundIP = ip;
                resolve(ip);
                pc.close();
                return;
            }
            if (!foundIP && !ip.startsWith('127.')) {
                foundIP = ip;
            }
        };
        setTimeout(() => {
            pc.close();
            resolve(foundIP || 'localhost');
        }, 3000);
    });
}

// Показать QR-код
async function showQRCode() {
    const ip = await getLocalIP();
    const url = `http://${ip}:3457`;
    
    if (document.getElementById('qrModal')) {
        document.getElementById('qrModal').style.display = 'flex';
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'qrModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        z-index: 99998;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-secondary, #1a1a1a);
            border-radius: 24px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            border: 1px solid var(--border-color, #333);
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h2 style="font-size: 20px; font-weight: 700; color: var(--text-primary, #fff);">
                    ${ic('phone')}${_t('js.podklyuchi_telefon')}
                </h2>
                <button id="qrCloseBtn" style="
                    background: none;
                    border: none;
                    color: #666;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 8px;
                    transition: color 0.2s;
                " onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#666'"><i class="ic ic-close"></i></button>
            </div>
            
            <div style="
                background: #fff;
                border-radius: 16px;
                padding: 16px;
                margin: 12px 0;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 220px;
            ">
                <div id="qrContainer" style="width: 200px; height: 200px;"></div>
            </div>
            
            <div style="
                background: rgba(255,255,255,0.05);
                border-radius: 10px;
                padding: 12px;
                margin: 12px 0;
            ">
                <p style="font-size: 13px; color: var(--text-secondary, #999);">
                    ${_t('js.ili_vvedite_v_brauzere_telefona')}
                </p>
                <p style="font-size: 16px; font-weight: 600; color: var(--accent-color); word-break: break-all;">
                    ${url}
                </p>
            </div>
            
            <button id="copyUrlBtn" style="
                background: rgba(255,255,255,0.08);
                border: 1px solid var(--border-color, #333);
                color: var(--text-secondary, #999);
                padding: 10px 20px;
                border-radius: 10px;
                cursor: pointer;
                font-size: 13px;
                transition: all 0.2s;
                width: 100%;
                margin-top: 4px;
            " onmouseover="this.style.background='rgba(255,255,255,0.15)'" onmouseout="this.style.background='rgba(255,255,255,0.08)'">
                ${ic('clipboard')}${_t('js.skopirovat_ssylku')}
            </button>
            
            <p style="font-size: 11px; color: #555; margin-top: 12px;">
                ${_t('js.ubedites_chto_telefon_i_kompyuter_v')}
            </p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Генерируем QR-код
    try {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
        script.onload = () => {
            const container = document.getElementById('qrContainer');
            if (container && typeof QRCode !== 'undefined') {
                qrCodeInstance = new QRCode(container, {
                    text: url,
                    width: 200,
                    height: 200,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
            }
        };
        document.head.appendChild(script);
    } catch (e) {
        const container = document.getElementById('qrContainer');
        if (container) {
            container.innerHTML = `
                <div style="display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;color:#000;">
                    <div style="font-size:48px;margin-bottom:8px;"><i class="ic ic-phone"></i></div>
                    <div style="font-size:14px;word-break:break-all;max-width:180px;">${url}</div>
                </div>
            `;
        }
    }
    
    // Обработчики
    document.getElementById('qrCloseBtn').addEventListener('click', () => modal.remove());
    document.getElementById('copyUrlBtn').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url);
            showToast(_t('js.ssylka_skopirovana_2'), 'success');
        } catch (e) {
            const textarea = document.createElement('textarea');
            textarea.value = url;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
            showToast(_t('js.ssylka_skopirovana_2'), 'success');
        }
    });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

// === ОБРАБОТЧИК КНОПКИ ===
document.addEventListener('DOMContentLoaded', () => {
    const qrBtn = document.getElementById('qrSettingsBtn');
    if (qrBtn) {
        qrBtn.addEventListener('click', showQRCode);
    }
});

// === КОМАНДА ДЛЯ КОНСОЛИ ===
window.showQR = showQRCode;

console.log('📱 QR-код: showQR()');





