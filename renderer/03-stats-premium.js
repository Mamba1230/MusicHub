// ============================================================
// renderer/03-stats-premium.js — Хелперы статистики прослушивания, премиум (устройство, статус, функции)
// Часть бывшего renderer.js (строки 1005–1208 исходника).
// Классический <script>: общий глобальный скоуп с остальными файлами,
// порядок подключения важен — см. index.html.
// Секции:
//   • СТАТИСТИКА ПРОСЛУШИВАНИЯ: ХЕЛПЕРЫ
//   • ПРЕМИУМ: УСТРОЙСТВО, СТАТУС И ФУНКЦИИ
// ============================================================
// ============================================================
// СТАТИСТИКА ПРОСЛУШИВАНИЯ: ХЕЛПЕРЫ
// ============================================================

function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return _t('js.0_ch_1_min', hours, minutes);
    return _t('js.0_min', minutes);
}

function getTopArtistsByTime(limit = 5) {
    const artistStats = JSON.parse(localStorage.getItem('artistListenTimeSeconds') || '{}');
    return Object.entries(artistStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([name, seconds]) => ({ 
            name, 
            seconds,
            minutes: Math.floor(seconds / 60),
            formatted: formatTime(seconds)
        }));
}

function getDetailedStatsForLastDays(days = 7) {
    const dailyTime = JSON.parse(localStorage.getItem('dailyListenTimeSeconds') || '{}');
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = getLocalDateStr(date);
        const dayName = date.toLocaleDateString(I18N.tag, { weekday: 'short' });
        const seconds = dailyTime[dateStr] || 0;
        result.push({
            date: dateStr,
            dayName: dayName,
            seconds: seconds,
            formatted: formatTime(seconds)
        });
    }
    return result;
}

function getTotalListenTime() {
    const seconds = parseInt(localStorage.getItem('totalListenTimeSeconds') || '0');
    return {
        seconds: seconds,
        minutes: Math.floor(seconds / 60),
        hours: Math.floor(seconds / 3600),
        formatted: formatTime(seconds)
    };
}

function addListenTimeToArtist(artist, seconds) {
    if (!artist || artist === _t('js.neizvesten')) return;
    if (seconds < 30) return;
    
    let artistStats = JSON.parse(localStorage.getItem('artistListenTimeSeconds') || '{}');
    artistStats[artist] = (artistStats[artist] || 0) + seconds;
    
    // Ограничиваем топ-50
    const sorted = Object.entries(artistStats).sort((a, b) => b[1] - a[1]);
    if (sorted.length > 50) {
        const toKeep = Object.fromEntries(sorted.slice(0, 50));
        localStorage.setItem('artistListenTimeSeconds', JSON.stringify(toKeep));
    } else {
        localStorage.setItem('artistListenTimeSeconds', JSON.stringify(artistStats));
    }
    
    console.log(`📊 +${seconds} сек для ${artist}`);
}

function addTotalListenTime(seconds) {
    if (seconds < 30) return;
    const total = parseInt(localStorage.getItem('totalListenTimeSeconds') || '0');
    localStorage.setItem('totalListenTimeSeconds', total + seconds);
}

function getLocalDateStr(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function updateDailyStats(seconds) {
    const today = getLocalDateStr();
    const dailyTime = JSON.parse(localStorage.getItem('dailyListenTimeSeconds') || '{}');
    dailyTime[today] = (dailyTime[today] || 0) + seconds;
    localStorage.setItem('dailyListenTimeSeconds', JSON.stringify(dailyTime));
}



// ============================================================
// ПРЕМИУМ: УСТРОЙСТВО, СТАТУС И ФУНКЦИИ
// ============================================================

async function getDeviceId() {
    let deviceId = localStorage.getItem('device_id');
    if (!deviceId) {
        deviceId = crypto.randomUUID ? crypto.randomUUID() : 'device_' + Math.random().toString(36).substr(2, 16);
        localStorage.setItem('device_id', deviceId);
    }
    return deviceId;
}

async function checkPremiumStatus() {
    premiumStatus = { isPremium: true, daysLeft: 999 }; // Всегда Премиум
    return premiumStatus;
}

function hasFeature(feature) {
    return true; // Все функции доступны
}


function closePremiumModal() {
    document.getElementById('premiumModal').style.display = 'none';
}



        
         
        class ParticleBackground {
            constructor() {
                this.canvas = document.createElement('canvas');
                this.canvas.id = 'particle-bg';
                this.ctx = this.canvas.getContext('2d');
                document.body.insertBefore(this.canvas, document.body.firstChild);
                this.particles = [];
                this.colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9'];
                this.init();
                this.animate();
                window.addEventListener('resize', () => this.resize());
            }
            
            init() {
                this.resize();
                for(let i = 0; i < 150; i++) {
                    this.particles.push({
                        x: Math.random() * this.width,
                        y: Math.random() * this.height,
                        radius: Math.random() * 4 + 1,
                        alpha: Math.random() * 0.5,
                        speedX: (Math.random() - 0.5) * 0.3,
                        speedY: (Math.random() - 0.5) * 0.2,
                        color: this.colors[Math.floor(Math.random() * this.colors.length)]
                    });
                }
            }
            
            resize() {
                this.width = window.innerWidth;
                this.height = window.innerHeight;
                this.canvas.width = this.width;
                this.canvas.height = this.height;
            }
            
            animate() {
                // Режим ожидания: частицы не рисуем, проверяем раз в полсекунды
                if (document.hidden ||
                    document.documentElement.classList.contains('mh-light-graphics') ||
                    document.body.classList.contains('standby')) {
                    setTimeout(() => this.animate(), 500);
                    return;
                }
                this.ctx.clearRect(0, 0, this.width, this.height);
                this.particles.forEach(p => {
                    p.x += p.speedX;
                    p.y += p.speedY;
                    if(p.x < -50) p.x = this.width + 50;
                    if(p.x > this.width + 50) p.x = -50;
                    if(p.y < -50) p.y = this.height + 50;
                    if(p.y > this.height + 50) p.y = -50;
                    
                    this.ctx.beginPath();
                    this.ctx.fillStyle = p.color;
                    this.ctx.globalAlpha = p.alpha * 0.4;
                    this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                     
                    this.particles.forEach(p2 => {
                        const dx = p.x - p2.x;
                        const dy = p.y - p2.y;
                        const dist = Math.sqrt(dx*dx + dy*dy);
                        if(dist < 100) {
                            this.ctx.beginPath();
                            this.ctx.strokeStyle = p.color;
                            this.ctx.globalAlpha = 0.1 * (1 - dist/100);
                            this.ctx.lineWidth = 0.5;
                            this.ctx.moveTo(p.x, p.y);
                            this.ctx.lineTo(p2.x, p2.y);
                            this.ctx.stroke();
                        }
                    });
                });
                requestAnimationFrame(() => this.animate());
            }
        }

         
