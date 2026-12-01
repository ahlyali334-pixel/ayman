const COLORS = ['#ff3d81', '#ffd23f', '#2ed9b8', '#6c8cff', '#ff7a00', '#b04dff', '#ffffff'];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = () => COLORS[(Math.random() * 6) | 0];
const $ = id => document.getElementById(id);

/* ---------- fireworks + confetti + sparkles ---------- */
const canvas = $('fx'), ctx = canvas.getContext('2d');
let parts = [], rockets = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resize); resize();
function explode(x, y, color) {
  for (let i = 0; i < 100; i++) {
    const a = (Math.PI * 2 * i) / 100 + rnd(0, .1), s = rnd(1.5, 6.5);
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .05, size: rnd(2.5, 5), c: Math.random() < .7 ? color : pick(), life: 0, max: rnd(60, 110), spark: true, rot: 0, vr: 0 });
  }
}
function firework() { rockets.push({ x: rnd(canvas.width * .12, canvas.width * .88), y: canvas.height + 10, vy: -rnd(8, 12), ty: rnd(canvas.height * .1, canvas.height * .45), c: pick() }); }
function confetti(n = 180) {
  for (let i = 0; i < n; i++) parts.push({ x: rnd(0, canvas.width), y: rnd(-canvas.height * .5, -10), vx: rnd(-1, 1), vy: rnd(1.5, 4), g: .015, size: rnd(6, 11), c: pick(), life: 0, max: rnd(300, 560), spark: false, rot: rnd(0, 6), vr: rnd(-.25, .25) });
}
function sparkles(x, y, n = 40) {
  for (let i = 0; i < n; i++) { const a = rnd(0, 7), s = rnd(1, 5); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, g: .03, size: rnd(2, 5), c: ['#ffd23f', '#fff', '#ff3d81'][(Math.random() * 3) | 0], life: 0, max: rnd(40, 80), spark: true, rot: 0, vr: 0 }); }
}
function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  rockets = rockets.filter(r => {
    r.y += r.vy; r.vy *= .985;
    ctx.globalAlpha = 1; ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 3.5, 0, 7); ctx.fill();
    ctx.globalAlpha = .4; ctx.fillRect(r.x - 1, r.y, 2, 18);
    if (r.y <= r.ty || r.vy > -1.5) { explode(r.x, r.y, r.c); return false; }
    return true;
  });
  parts = parts.filter(p => {
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
    const a = 1 - p.life / p.max;
    if (a <= 0 || p.y > canvas.height + 30) return false;
    ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.5); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
    if (p.spark) { ctx.beginPath(); ctx.arc(0, 0, p.size, 0, 7); ctx.fill(); } else ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .6);
    ctx.restore(); return true;
  });
  requestAnimationFrame(tick);
}
tick();
function show(n) { for (let i = 0; i < n; i++) setTimeout(firework, i * 350); }
show(4); confetti();
setInterval(() => { if (document.visibilityState === 'visible') firework(); }, 4000);
$('btnFireworks').onclick = () => show(5);
$('btnConfetti').onclick = () => confetti(260);

/* ---------- themes ---------- */
const THEMES = {
  pink:   { n: 'وردي',    bg: ['#ffd86b','#ff9ec4','#ffb46b','#7fe0d0'], p: '#e5367a', s: '#7b3fe4', a: '#ff7a00', ink: '#4a1d6b', cols: ['#ff3d81','#ffd23f','#2ed9b8','#6c8cff','#ff7a00','#b04dff'] },
  blue:   { n: 'أزرق',    bg: ['#9fe3ff','#8fb4ff','#c7b6ff','#7ff0e0'], p: '#1f7ae0', s: '#5b3fe4', a: '#00a89a', ink: '#12305e', cols: ['#2d8cff','#00d4c8','#8a6cff','#ffd23f','#ff6fa8','#5be0ff'] },
  green:  { n: 'أخضر',    bg: ['#d4f58a','#7fe3a5','#b4f0ff','#ffe98a'], p: '#16a34a', s: '#0e8f8a', a: '#f59e0b', ink: '#0f4a2c', cols: ['#22c55e','#facc15','#06b6d4','#84cc16','#fb923c','#14b8a6'] },
  orange: { n: 'برتقالي', bg: ['#ffd36b','#ff9f5a','#ff7f7f','#ffe9a0'], p: '#f05a00', s: '#d9226a', a: '#e8a100', ink: '#5a2200', cols: ['#ff7a00','#ffc400','#ff4d6d','#ff9e40','#e63946','#ffd966'] },
  purple: { n: 'بنفسجي',  bg: ['#d9b8ff','#ff9fe0','#9fb0ff','#ffd6f5'], p: '#8b2fe0', s: '#d6249f', a: '#4d6cff', ink: '#3a1470', cols: ['#a64dff','#ff4fc3','#6c8cff','#ffd23f','#2ed9b8','#d36bff'] },
  gold:   { n: 'دهبي',    bg: ['#fff1a8','#ffd166','#ffb347','#fff7cf'], p: '#c98200', s: '#a8541a', a: '#e0a800', ink: '#5a3a00', cols: ['#ffc400','#ff9f1c','#e8b100','#ffe066','#d98324','#fff0a0'] }
};
function applyTheme(k) {
  const t = THEMES[k] || THEMES.pink;
  const r = document.documentElement.style;
  t.bg.forEach((c, i) => r.setProperty('--bg' + (i + 1), c));
  r.setProperty('--p', t.p); r.setProperty('--s', t.s); r.setProperty('--a', t.a); r.setProperty('--ink', t.ink);
  COLORS.splice(0, 6, ...t.cols);
  document.querySelectorAll('.sw').forEach(x => x.classList.toggle('on', x.dataset.k === k));
  document.querySelectorAll('.shape').forEach((d, i) => d.style.background = COLORS[i % 6]);
  document.querySelectorAll('.balloon').forEach((d, i) => { d.style.background = COLORS[i % 6]; d.style.borderBottomColor = COLORS[i % 6]; });
  try { localStorage.setItem('theme', k); } catch (e) {}
}
const bar = $('themes');
Object.keys(THEMES).forEach(k => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.dataset.k = k; b.title = THEMES[k].n;
  b.setAttribute('aria-label', THEMES[k].n);
  b.style.background = `linear-gradient(135deg, ${THEMES[k].p}, ${THEMES[k].cols[1]})`;
  b.onclick = () => { applyTheme(k); confetti(60); };
  bar.appendChild(b);
});

/* ---------- background shapes ---------- */
const sh = $('shapes');
const SHAPES = [
  'border-radius:50%;',
  'border-radius:8px;',
  'clip-path:polygon(50% 0,100% 100%,0 100%);',
  'clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);',
  'clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);',
  'border-radius:50%;background:transparent !important;border:6px solid var(--c);',
  'clip-path:polygon(35% 0,65% 0,65% 35%,100% 35%,100% 65%,65% 65%,65% 100%,35% 100%,35% 65%,0 65%,0 35%,35% 35%);',
  'clip-path:polygon(0 60%,12% 30%,25% 60%,37% 30%,50% 60%,62% 30%,75% 60%,87% 30%,100% 60%,100% 75%,87% 45%,75% 75%,62% 45%,50% 75%,37% 45%,25% 75%,12% 45%,0 75%);height:.6em;'
];
function makeShapes() {
  sh.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const d = document.createElement('i'); d.className = 'shape';
    const s = rnd(18, 54), c = COLORS[i % 6];
    d.style.cssText = `--c:${c};left:${rnd(0, 96)}%;top:${rnd(0, 96)}%;width:${s}px;height:${s}px;background:${c};animation-duration:${rnd(7, 16)}s;animation-delay:${-rnd(0, 12)}s;` + SHAPES[(Math.random() * SHAPES.length) | 0];
    sh.appendChild(d);
  }
}
makeShapes();
$('btnShuffle').onclick = () => { makeShapes(); confetti(120); };
try { applyTheme(localStorage.getItem('theme') || 'pink'); } catch (e) { applyTheme('pink'); }

/* ---------- balloons ---------- */
const bl = $('balloons');
function balloon(spread) {
  const b = document.createElement('div'); b.className = 'balloon';
  const c = COLORS[(Math.random() * 6) | 0];
  b.style.background = c; b.style.borderBottomColor = c; b.style.left = rnd(2, 94) + '%';
  const s = rnd(.8, 1.5); b.style.width = 54 * s + 'px'; b.style.height = 68 * s + 'px';
  const dur = rnd(11, 20); b.style.animationDuration = dur + 's';
  if (spread) b.style.animationDelay = -rnd(0, dur * .8) + 's';
  b.onclick = () => { b.classList.add('pop'); confetti(30); setTimeout(() => b.remove(), 250); };
  b.addEventListener('animationend', e => { if (e.animationName === 'rise') b.remove(); });
  bl.appendChild(b);
}
function balloons(n) { for (let i = 0; i < n; i++) setTimeout(balloon, i * 400); }
for (let i = 0; i < 9; i++) balloon(true);
setInterval(() => { if (bl.children.length < 14) balloon(); }, 2500);
$('btnBalloons').onclick = () => balloons(10);

/* ---------- make a wish ---------- */
const WISHES = ['أمنيتك اتسجلت، وربنا يحققها لك!', 'أمنيتك في السما دلوقتي، ابتسم!', 'السنة دي كل أمنياتك هتتحقق بإذن الله', 'الأمنية دي هتتحقق أسرع مما تتخيل'];
$('btnWish').onclick = e => {
  const r = e.target.getBoundingClientRect();
  sparkles(r.left + r.width / 2, r.top + r.height / 2, 80); show(2);
  const m = $('wishmsg'); m.hidden = false; m.textContent = WISHES[(Math.random() * WISHES.length) | 0];
};

/* ---------- music (synthesized, no files) ---------- */
let audio, musicOn = false, musicTimer, noteIdx = 0;
const MEL = [[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
function playNote() {
  if (!musicOn) return;
  const [f, d] = MEL[noteIdx % MEL.length]; noteIdx++;
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = 'triangle'; o.frequency.value = f; o.connect(g); g.connect(audio.destination);
  const t = audio.currentTime, len = d * .42;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.start(t); o.stop(t + len + .05);
  musicTimer = setTimeout(playNote, d * 420 + (noteIdx % MEL.length === 0 ? 700 : 0));
}
function setMusic(on) {
  musicOn = on;
  const b = $('btnMusic'); b.classList.toggle('on', on); b.textContent = on ? '🔇 وقّف الموسيقى' : '🎵 شغّل الموسيقى';
  if (on) { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); noteIdx = 0; playNote(); } else clearTimeout(musicTimer);
}
$('btnMusic').onclick = () => setMusic(!musicOn);

/* ---------- blow out candles ---------- */
const candles = [...document.querySelectorAll('.candle')];
let micStream = null;
function lit() { return candles.filter(c => !c.classList.contains('out')); }
function outOne(c) {
  if (!c || c.classList.contains('out')) return;
  c.classList.add('out');
  if (!lit().length) {
    const m = $('blowmsg'); m.hidden = false; m.textContent = 'برافو! اعمل أمنية بقى، وكل سنة وأنت طيب يا خالي أيمن';
    confetti(220); show(4);
    if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
  }
}
candles.forEach(c => c.onclick = () => outOne(c));
$('btnBlow').onclick = () => { lit().forEach((c, i) => setTimeout(() => outOne(c), i * 160)); };
$('btnRelight').onclick = () => { candles.forEach(c => c.classList.remove('out')); $('blowmsg').hidden = true; };
$('btnMic').onclick = async () => {
  const m = $('blowmsg');
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new (window.AudioContext || window.webkitAudioContext)(), src = ac.createMediaStreamSource(micStream), an = ac.createAnalyser();
    an.fftSize = 512; src.connect(an); const data = new Uint8Array(an.fftSize);
    m.hidden = false; m.textContent = 'المايك شغال، انفخ دلوقتي!';
    (function listen() {
      if (!micStream) { ac.close(); return; }
      an.getByteTimeDomainData(data);
      let peak = 0; for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
      if (peak > 60) { const l = lit(); if (l.length) outOne(l[0]); }
      requestAnimationFrame(listen);
    })();
  } catch (e) { m.hidden = false; m.textContent = 'المايك مش متاح، دوس على "انفخ" أو على الشموع.'; }
};

/* ---------- spin the wheel ---------- */
const SEG = [['أحلى خال', 'إنت أحلى خال في الدنيا كلها'], ['قلب كبير', 'قلبك أكبر من أي حد'], ['سند', 'إنت السند الحقيقي لينا'], ['ضحكة حلوة', 'ضحكتك بتفرّح أي مكان'], ['حنين', 'حنيتك مالهاش مثيل'], ['كريم', 'كرمك معروف عند الكل'], ['قدوة', 'إنت قدوة لينا في كل حاجة'], ['خفيف الدم', 'خفة دمك بتنوّر أي قعدة']];
const wheel = $('wheel');
SEG.forEach((s, i) => { const l = document.createElement('div'); l.className = 'wl'; l.textContent = s[0]; l.style.transform = `rotate(${i * 45 + 22.5 - 90}deg)`; wheel.appendChild(l); });
let rot = 0, spinning = false;
$('btnSpin').onclick = () => {
  if (spinning) return; spinning = true;
  const i = (Math.random() * SEG.length) | 0;
  rot += 360 * 5 + ((360 - (i * 45 + 22.5) - (rot % 360)) + 720) % 360 + rnd(-14, 14);
  wheel.style.transform = `rotate(${rot}deg)`; $('wheelmsg').textContent = '...';
  setTimeout(() => { spinning = false; $('wheelmsg').textContent = SEG[i][1]; confetti(70); }, 4300);
};

/* ---------- flip cards ---------- */
document.querySelectorAll('.flip').forEach(c => c.onclick = () => { c.classList.toggle('on'); if (c.classList.contains('on')) confetti(40); });

/* ---------- wishes carousel ---------- */
const slides = [...document.querySelectorAll('.slide')], dots = $('dots');
let cur = 0;
slides.forEach((_, i) => { const d = document.createElement('button'); d.className = 'dot' + (i ? '' : ' on'); d.type = 'button'; d.onclick = () => go(i); dots.appendChild(d); });
function go(i) { cur = i; slides.forEach((s, k) => s.classList.toggle('on', k === i)); [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i)); }
setInterval(() => go((cur + 1) % slides.length), 4000);

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.hero .reveal').forEach((el, i) => el.style.transitionDelay = i * 150 + 'ms');

/* ---------- cake game ---------- */
const gcake = $('gcake'), startBtn = $('start'), scoreEl = $('score'), timeEl = $('time'), bestWrap = $('bestWrap'), bestEl = $('best'), resultEl = $('result');
let running = false, score = 0, best = 0, left = 20, hop, clock;
function move() { gcake.style.top = (4 + Math.random() * 74) + '%'; gcake.style.left = (4 + Math.random() * 84) + '%'; }
function end() {
  running = false; clearInterval(hop); clearInterval(clock);
  gcake.hidden = true; startBtn.hidden = false; startBtn.textContent = 'العب تاني';
  if (score > best) { best = score; bestEl.textContent = best; bestWrap.hidden = false; }
  resultEl.hidden = false;
  resultEl.textContent = score >= 12 ? 'إيدك سريعة يا خالي، التورتة مقدرتش تهرب!' : score >= 6 ? 'نتيجة حلوة، بس التورتة لسه بتهرب منك' : 'التورتة كسبت الجولة دي، حاول تاني';
  confetti(80); show(2);
}
startBtn.onclick = () => {
  score = 0; left = 20; scoreEl.textContent = 0; timeEl.textContent = 20; resultEl.hidden = true; startBtn.hidden = true; gcake.hidden = false; move(); running = true;
  hop = setInterval(move, 700);
  clock = setInterval(() => { left--; timeEl.textContent = left; if (left <= 0) end(); }, 1000);
};
gcake.onclick = () => { if (!running) return; scoreEl.textContent = ++score; move(); };

/* preview helper: #shot shows everything instantly */
if (location.hash === '#shot') { document.querySelectorAll('.reveal').forEach(e => { e.style.transition = 'none'; e.classList.add('in'); }); show(5); }
/* preview helper: #theme-blue etc */
if (location.hash.startsWith('#theme-')) { applyTheme(location.hash.slice(7)); document.querySelectorAll('.reveal').forEach(e => { e.style.transition = 'none'; e.classList.add('in'); }); }
