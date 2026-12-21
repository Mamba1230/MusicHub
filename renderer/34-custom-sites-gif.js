// ============================================================
// renderer/34-custom-sites-gif.js — Пользовательские сайты: список, GIF-фон
// Часть бывшего renderer.js (строки 14429–14616 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: СПИСОК
//   • GIF-ФОН
// ============================================================
// ============================================================
// ПОЛЬЗОВАТЕЛЬСКИЕ САЙТЫ: СПИСОК
// ============================================================

let customSites = [];

function loadCustomSites() {
    const saved = localStorage.getItem('customSites');
    if (saved) customSites = JSON.parse(saved);
    renderCustomSites();
    renderServices();  
}

function renderCustomSites() {
    const container = document.getElementById('customSitesList');
    if (!container) return;
    container.innerHTML = '';
    
    customSites.forEach((site, i) => {
        const div = document.createElement('div');
        div.className = 'custom-site-item';
        div.style.display = 'flex';
        div.style.gap = '8px';
        div.style.marginBottom = '8px';
        div.style.alignItems = 'center';
        
        div.innerHTML = `
            <input type="text" value="${escapeHtml(site.name)}" data-idx="${i}" data-field="name" style="flex: 1; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); padding: 6px; border-radius: 5px;">
            <input type="url" value="${escapeHtml(site.url)}" data-idx="${i}" data-field="url" style="flex: 2; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); padding: 6px; border-radius: 5px;">
            <button class="remove-site-btn" data-idx="${i}" style="background: #ff4444; border: none; border-radius: 20px; width: 28px; height: 28px; cursor: pointer; color: white; display: flex; align-items: center; justify-content: center;"><i class="ic ic-close"></i></button>
        `;
        container.appendChild(div);
    });
    
     
    document.querySelectorAll('.custom-site-item input').forEach(input => {
        input.addEventListener('change', (e) => {
            const idx = parseInt(e.target.dataset.idx);
            const field = e.target.dataset.field;
            customSites[idx][field] = e.target.value;
            localStorage.setItem('customSites', JSON.stringify(customSites));
            renderServicesList();
            renderServices();
        });
    });
    
    document.querySelectorAll('.remove-site-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.dataset.idx);
        const customId = `custom_${idx}`;
        
         
        const indexInActive = activeServices.indexOf(customId);
        if (indexInActive !== -1) {
            activeServices.splice(indexInActive, 1);
            localStorage.setItem('activeServices', JSON.stringify(activeServices));
        }
        
         
        customSites.splice(idx, 1);
        localStorage.setItem('customSites', JSON.stringify(customSites));
        
         
        const wv = document.getElementById(customId);
        if (wv) wv.remove();
        
         
        renderCustomSites();
        renderServicesList();
        renderServices();
        
        showToast(_t('js.sayt_udalen'), 'info');
    });
});
}

window.electronAPI.onMinimizeWindow(() => {
     
    setTimeout(() => {
        window.electronAPI.windowCtrl('min');
    }, 100);
});

 
// ============================================================
// GIF-ФОН
// ============================================================

let currentGifUrl = null;
let gifIntensityValue = 0;

 
function loadSavedGif() {
    const savedGif = localStorage.getItem('gifVisualizerUrl');
    if (savedGif && savedGif !== 'undefined' && savedGif !== 'null') {
        currentGifUrl = savedGif;
        const gifOverlay = document.getElementById('gifOverlay');
        gifOverlay.src = savedGif;
        gifOverlay.style.display = 'none';
        showGifPreview(savedGif);
        console.log('✅ GIF загружен из localStorage');
    }
}

 
function showGifPreview(url) {
    const previewDiv = document.getElementById('gifPreview');
    const previewImg = document.getElementById('gifPreviewImg');
    if (url && url !== 'undefined') {
        previewImg.src = url;
        previewDiv.style.display = 'block';
    } else {
        previewDiv.style.display = 'none';
    }
}

 
function pauseGifAnimation(pause) {
    const gifOverlay = document.getElementById('gifOverlay');
    if (!gifOverlay) return;
    
    if (pause) {
         
        if (gifOverlay.src && !gifOverlay.dataset.originalSrc) {
            gifOverlay.dataset.originalSrc = gifOverlay.src;
        }
         
        gifOverlay.style.animationPlayState = 'paused';
         
        if (gifOverlay.src) {
            const currentSrc = gifOverlay.src;
            gifOverlay.src = '';
            gifOverlay.src = currentSrc;
        }
    }
}

 
document.getElementById('gifFileInput')?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.includes('gif')) {
        showToast(_t('js.pozhaluysta_vyberite_gif_fayl'), 'error');
        return;
    }
    
     
    const reader = new FileReader();
    reader.onload = (event) => {
        const base64 = event.target.result;
        currentGifUrl = base64;
        const gifOverlay = document.getElementById('gifOverlay');
        gifOverlay.src = base64;
        gifOverlay.style.display = 'none';
        localStorage.setItem('gifVisualizerUrl', base64);
        showGifPreview(base64);
        showToast(_t('js.gif_zagruzhen_vyberite_rezhim_gif_an'), 'success');
    };
    reader.readAsDataURL(file);
});

 
document.getElementById('previewGifBtn')?.addEventListener('click', () => {
    if (currentGifUrl && currentGifUrl !== 'undefined') {
        const win = window.open();
        win.document.write(`<img src="${currentGifUrl}" style="max-width: 100%;">`);
    } else {
        showToast(_t('js.snachala_vyberite_gif_fayl'), 'error');
    }
});

 
document.getElementById('clearGifBtn')?.addEventListener('click', () => {
    currentGifUrl = null;
    localStorage.removeItem('gifVisualizerUrl');
    const gifOverlay = document.getElementById('gifOverlay');
    gifOverlay.src = '';
    gifOverlay.style.display = 'none';
    document.getElementById('gifFileInput').value = '';
    document.getElementById('gifPreview').style.display = 'none';
    showToast(_t('js.gif_udalen'), 'info');
});

 
loadSavedGif();


