/* ═══════════════════════════════════════════════════════════════
   BIRTHDAY WEBSITE — script.js
   All interactivity: cursor, stars, gallery, envelope, reasons,
   countdown, confetti, fireworks, secret hearts, animations
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── 1. LOADING SCREEN ─────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
    initStarCanvas();
    initFireflies();
    initLanterns();
  }, 1800);
});

/* ── 2. CUSTOM CURSOR ──────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');
let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
  spawnSparkle(mouseX, mouseY);
});

(function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trail.style.left = trailX + 'px';
  trail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
})();

/* ── 3. MOUSE-FOLLOWING SPARKLES ───────────────────────────── */
let sparkleTimer = 0;
function spawnSparkle(x, y) {
  sparkleTimer++;
  if (sparkleTimer % 3 !== 0) return; // throttle
  const s = document.createElement('div');
  s.textContent = ['✨','💫','⭐','🌸','💕'][Math.floor(Math.random()*5)];
  s.style.cssText = `
    position:fixed;left:${x}px;top:${y}px;
    pointer-events:none;z-index:9990;
    font-size:${10+Math.random()*12}px;
    transform:translate(-50%,-50%);
    --sx:${-30+Math.random()*60}px;
    --sy:${-40-Math.random()*40}px;
    animation:sparkleFloat ${0.8+Math.random()*0.8}s ease forwards;
  `;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1600);
}

/* ── 4. STAR CANVAS (Hero) ─────────────────────────────────── */
function initStarCanvas() {
  const canvas = document.getElementById('star-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    stars = Array.from({length:130}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*2+0.4,
      a: Math.random(),
      speed: 0.003+Math.random()*0.01,
      phase: Math.random()*Math.PI*2
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  (function draw(t=0) {
    ctx.clearRect(0,0,W,H);
    stars.forEach(s => {
      const alpha = 0.3 + 0.7*Math.abs(Math.sin(s.phase + t*s.speed));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(200,160,220,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

/* ── 5. SCROLL REVEAL ──────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .journey-item').forEach(el => revealObserver.observe(el));

/* ── 6. BEGIN JOURNEY BUTTON ───────────────────────────────── */
document.getElementById('begin-btn').addEventListener('click', () => {
  document.getElementById('journey').scrollIntoView({ behavior:'smooth' });
});

/* ── 7. MUSIC PLAYER ───────────────────────────────────────── */
const musicBtn  = document.getElementById('music-btn');
const bgMusic   = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicIcon.textContent = '🎵';
    isPlaying = false;
  } else {
    bgMusic.play().catch(()=>{});
    musicIcon.textContent = '🔇';
    isPlaying = true;
  }
});

/* ── 11. FLOATING HEARTS GENERATOR ────────────────────────── */
function spawnFloatingHearts(n=1) {
  for (let i=0;i<n;i++) {
    const h = document.createElement('div');
    h.textContent = ['❤️','💕','💗','💓','💞'][Math.floor(Math.random()*5)];
    const x = Math.random()*100;
    h.style.cssText = `
      position:fixed;left:${x}vw;bottom:20px;
      font-size:${1+Math.random()}rem;
      pointer-events:none;z-index:800;
      animation:sparkleFloat ${1.5+Math.random()}s ease forwards;
      --sx:${-20+Math.random()*40}px;--sy:${-80-Math.random()*120}px;
    `;
    document.body.appendChild(h);
    setTimeout(()=>h.remove(), 2500);
  }
}

/* ── 12. COUNTDOWN ─────────────────────────────────────────── */
// ▼ CHANGE this date to the day you two met
const MET_DATE = new Date('2024-08-26T19:30:00');

function updateCountdown() {
  const now  = new Date();
  const diff = now - MET_DATE;

  const totalSeconds = Math.floor(diff / 1000);
  const secs    = totalSeconds % 60;
  const totalMin= Math.floor(totalSeconds / 60);
  const mins    = totalMin % 60;
  const totalHr = Math.floor(totalMin / 60);
  const hrs     = totalHr % 24;
  const totalDays = Math.floor(totalHr / 24);
  const days    = totalDays % 30;
  const months  = Math.floor(totalDays / 30) % 12;
  const years   = Math.floor(totalDays / 365);

  document.getElementById('cd-years').textContent   = years;
  document.getElementById('cd-months').textContent  = months;
  document.getElementById('cd-days').textContent    = days;
  document.getElementById('cd-hours').textContent   = hrs;
  document.getElementById('cd-minutes').textContent = mins;
  document.getElementById('cd-seconds').textContent = secs;
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ── 13. SECRET HEARTS ─────────────────────────────────────── */
let heartsFound = new Set();
document.querySelectorAll('.secret-heart').forEach(heart => {
  heart.addEventListener('click', () => {
    const id = heart.dataset.id;
    if (heartsFound.has(id)) return;
    heartsFound.add(id);
    heart.classList.add('found');
    spawnFloatingHearts(5);
    if (heartsFound.size === 5) {
      setTimeout(() => {
        document.getElementById('secret-modal').classList.add('active');
        launchConfetti();
      }, 600);
    }
  });
});
document.getElementById('close-secret').addEventListener('click', () => {
  document.getElementById('secret-modal').classList.remove('active');
});

/* ── 14. GRAND FINALE ──────────────────────────────────────── */
document.getElementById('grand-btn').addEventListener('click', () => {
  document.getElementById('grand-modal').classList.add('active');
  launchConfetti();
  launchFireworks();
});
document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('grand-modal').classList.remove('active');
});

/* ── 15. CONFETTI ──────────────────────────────────────────── */
const confCanvas = document.getElementById('confetti-canvas');
const confCtx    = confCanvas.getContext('2d');
let confettiParticles = [];
let confettiRunning = false;

function launchConfetti() {
  confCanvas.width  = window.innerWidth;
  confCanvas.height = window.innerHeight;
  confettiParticles = Array.from({length:220}, () => ({
    x: Math.random()*confCanvas.width,
    y: -10,
    w: 8+Math.random()*8,
    h: 4+Math.random()*4,
    color: ['#f7b8c8','#c9b8f0','#b8d8f0','#ffd5b8','#f9d976','#ff9ab0'][Math.floor(Math.random()*6)],
    vx: -2+Math.random()*4,
    vy: 2+Math.random()*4,
    rotation: Math.random()*360,
    rotSpeed: -3+Math.random()*6
  }));
  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  confCtx.clearRect(0,0,confCanvas.width,confCanvas.height);
  confettiParticles = confettiParticles.filter(p => p.y < confCanvas.height+20);
  confettiParticles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    p.rotation += p.rotSpeed;
    confCtx.save();
    confCtx.translate(p.x, p.y);
    confCtx.rotate(p.rotation * Math.PI/180);
    confCtx.fillStyle = p.color;
    confCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    confCtx.restore();
  });
  if (confettiParticles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    confCtx.clearRect(0,0,confCanvas.width,confCanvas.height);
  }
}

/* ── 16. FIREWORKS ─────────────────────────────────────────── */
let fwCanvas, fwCtx, fwParticles = [], fwRunning = false;

function launchFireworks() {
  if (!fwCanvas) {
    fwCanvas = document.createElement('canvas');
    fwCanvas.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5500;width:100%;height:100%;';
    document.body.appendChild(fwCanvas);
  }
  fwCanvas.width  = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  fwCtx = fwCanvas.getContext('2d');
  
  let count = 0;
  const burst = setInterval(() => {
    createBurst(Math.random()*fwCanvas.width, Math.random()*fwCanvas.height*0.6);
    count++;
    if (count >= 12) clearInterval(burst);
  }, 350);

  if (!fwRunning) { fwRunning=true; animateFW(); }
}

function createBurst(x,y) {
  const colors = ['#f7b8c8','#c9b8f0','#f9d976','#b8f0e8','#ffd5b8','#ff9ab0','#ffffff'];
  for (let i=0;i<60;i++) {
    const angle = (Math.PI*2/60)*i;
    const speed = 1+Math.random()*5;
    fwParticles.push({
      x,y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed,
      color: colors[Math.floor(Math.random()*colors.length)],
      alpha: 1,
      r: 2+Math.random()*3
    });
  }
}

function animateFW() {
  fwCtx.fillStyle='rgba(0,0,0,0.15)';
  fwCtx.fillRect(0,0,fwCanvas.width,fwCanvas.height);
  fwParticles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.08;
    p.alpha -= 0.018;
    fwCtx.globalAlpha = Math.max(0,p.alpha);
    fwCtx.beginPath();
    fwCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
    fwCtx.fillStyle=p.color;
    fwCtx.fill();
  });
  fwCtx.globalAlpha=1;
  fwParticles = fwParticles.filter(p=>p.alpha>0);
  if (fwParticles.length>0) requestAnimationFrame(animateFW);
  else {
    fwRunning=false;
    fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
  }
}

/* ── 17. FIREFLIES ─────────────────────────────────────────── */
function initFireflies() {
  const container = document.getElementById('fireflies');
  for (let i=0;i<40;i++) {
    const f = document.createElement('div');
    f.className='firefly';
    f.style.cssText=`
      left:${Math.random()*100}%;top:${20+Math.random()*80}%;
      --dur:${4+Math.random()*6}s;
      --delay:${Math.random()*5}s;
      --tx:${-40+Math.random()*80}px;
      --ty:${-60-Math.random()*60}px;
    `;
    container.appendChild(f);
  }
}

/* ── 18. LANTERNS ──────────────────────────────────────────── */
function initLanterns() {
  const container = document.getElementById('lanterns');
  for (let i=0;i<12;i++) {
    const l = document.createElement('div');
    l.className='lantern';
    l.style.cssText=`
      left:${5+Math.random()*90}%;
      --lx:${-30+Math.random()*60}px;
      --sway:${-20+Math.random()*40}px;
      --dur:${10+Math.random()*8}s;
      --delay:${Math.random()*8}s;
    `;
    container.appendChild(l);
  }
}

/* ── 19. PARALLAX ──────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const hero = document.querySelector('.hero-content');
  if (hero) hero.style.transform = `translateY(${scrollY*0.3}px)`;

  // Floating hearts on scroll
  if (Math.random() < 0.05) spawnFloatingHearts(1);
});

/* ── 20. ANIMATED BG GRADIENT ──────────────────────────────── */
let gradAngle = 135;
(function animateGrad() {
  gradAngle = (gradAngle + 0.05) % 360;
  document.body.style.background =
    `linear-gradient(${gradAngle}deg, #fce4ec 0%, #e8d5f5 30%, #d5e8ff 60%, #ffecd2 100%)`;
  requestAnimationFrame(animateGrad);
})();

/* ── 21. FINALE CANVAS (Shooting stars + petals) ───────────── */
window.addEventListener('load', () => {
  const canvas = document.getElementById('finale-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W,H,shootingStars=[];

  function resizeF() {
    W=canvas.width=canvas.offsetWidth;
    H=canvas.height=canvas.offsetHeight;
  }
  resizeF();
  window.addEventListener('resize',resizeF);

  function spawnStar() {
    shootingStars.push({
      x: Math.random()*W, y: 0,
      vx: -2-Math.random()*3,
      vy: 2+Math.random()*3,
      len: 60+Math.random()*80,
      alpha: 1
    });
  }
  setInterval(spawnStar, 1200);

  (function drawF() {
    ctx.clearRect(0,0,W,H);
    shootingStars.forEach((s,i) => {
      ctx.beginPath();
      ctx.moveTo(s.x,s.y);
      ctx.lineTo(s.x-s.vx*s.len/5, s.y-s.vy*s.len/5);
      ctx.strokeStyle=`rgba(255,240,200,${s.alpha})`;
      ctx.lineWidth=2;
      ctx.stroke();
      s.x+=s.vx; s.y+=s.vy; s.alpha-=0.012;
    });
    shootingStars=shootingStars.filter(s=>s.alpha>0);
    requestAnimationFrame(drawF);
  })();
});

/* ── 22. RESIZE HANDLER ────────────────────────────────────── */
window.addEventListener('resize', () => {
  confCanvas.width  = window.innerWidth;
  confCanvas.height = window.innerHeight;
});
