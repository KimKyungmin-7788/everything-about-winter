/* 포근이의 첫눈 오는 날 — 1차시 동적 슬라이드
   그림: ../assets/img/<ID>.png (없으면 임시 카드 표시)
   나레이션: audio/s04.mp3 … (없으면 브라우저 TTS) */
(() => {
'use strict';
const W = 1920, H = 1080;
const IMG = '../assets/img/';
const $ = (s, el = document) => el.querySelector(s);
const stage = $('#stage'), slidesEl = $('#slides');

const LABELS = {
  C01:'포근이', C02:'포근이\n덜덜', C03:'포근이\n겨울옷', C04:'포근이\n목도리', C05:'송이', C06:'하양이', C07:'꽥꽥 형제',
  B01:'B01 표지 배경', B02:'B02 창가 배경', B03:'B03 눈밭 배경', B04:'B04 방 배경',
  I01:'장갑', I02:'목도리', I03:'털모자', I04:'패딩', I05:'부츠', I06:'반팔 티셔츠', I07:'샌들', I08:'밀짚모자',
  I09:'붕어빵', I10:'군고구마', I11:'썰매', I12:'코코아', I13:'수박', I14:'부채',
  I15:'큰 눈덩이', I16:'작은 눈덩이', I17:'당근 코', I18:'나뭇가지', I19:'양동이 모자', I20:'바구니'
};

/* ---------- helpers ---------- */
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function place(e, x, y, w, h) { Object.assign(e.style, { position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); return e; }
function pic(id, x, y, w, h, cls = '') {
  const d = el('div', 'pic ' + cls);
  const im = new Image(); im.alt = LABELS[id] || id; im.draggable = false;
  im.onerror = () => { d.classList.add('ph'); d.dataset.label = LABELS[id] || id; d.insertAdjacentText('beforeend', (LABELS[id] || id)); d.style.whiteSpace = 'pre-line'; };
  im.src = IMG + id + '.png';
  d.appendChild(im);
  if (x != null) place(d, x, y, w, h);
  return d;
}
function bg(id, kind = '') {
  const d = el('div', 'bg');
  const im = new Image(); im.alt = '';
  im.onerror = () => { d.classList.add('ph'); if (kind) d.classList.add(kind); d.dataset.label = LABELS[id] + ' (그림 준비 중)'; im.remove(); };
  im.src = IMG + id + '.png';
  d.appendChild(im);
  return d;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
function retrigger(e, cls) { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); }

/* ---------- scale ---------- */
let scale = 1;
function fit() {
  scale = Math.min(innerWidth / W, innerHeight / H);
  stage.style.transform = `translate(${-W * scale / 2}px,${-H * scale / 2}px) scale(${scale})`;
}
addEventListener('resize', fit); fit();
function toStage(ev) { const r = stage.getBoundingClientRect(); return { x: (ev.clientX - r.left) / scale, y: (ev.clientY - r.top) / scale }; }

/* ---------- sound ---------- */
let muted = false, actx = null;
function ac() { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); return actx; }
function tone(freq, t0, dur, type = 'sine', vol = .18, f2) {
  const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, a.currentTime + t0); g.gain.linearRampToValueAtTime(vol, a.currentTime + t0 + .02);
  g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + .05);
}
function noise(dur, vol = .12, lp = 1200) {
  const a = ac(), n = a.sampleRate * dur, buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  f.type = 'lowpass'; f.frequency.value = lp; g.gain.value = vol; s.buffer = buf; s.connect(f).connect(g).connect(a.destination); s.start();
}
const sfx = {
  chime() { if (muted) return; [784, 988, 1319].forEach((f, i) => tone(f, i * .09, .5, 'sine', .16)); },
  win() { if (muted) return; [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, .6, 'triangle', .14)); },
  pop() { if (muted) return; tone(500, 0, .15, 'sine', .2, 1100); },
  retry() { if (muted) return; tone(330, 0, .35, 'triangle', .14, 220); },
  page() { if (muted) return; noise(.35, .06, 2500); },
  sparkle() { if (muted) return; for (let i = 0; i < 6; i++) tone(1400 + Math.random() * 1400, i * .06, .3, 'sine', .07); },
  roll() { if (muted) return; noise(.5, .15, 400); },
  achoo() { if (muted) return; noise(.25, .2, 3000); },
  star() { if (muted) return; tone(880, 0, .2, 'sine', .15); tone(1760, .12, .4, 'sine', .12); }
};

/* ---------- speech ---------- */
let koVoice = null;
function pickVoice() { const v = speechSynthesis.getVoices(); koVoice = v.find(x => /ko/i.test(x.lang) && /Google|Yuna|Heami|SunHi|Neural/i.test(x.name)) || v.find(x => /ko/i.test(x.lang)) || null; }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, opt = {}) {
  return new Promise(res => {
    if (muted || !('speechSynthesis' in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR'; if (koVoice) u.voice = koVoice;
    u.rate = opt.rate || .92; u.pitch = opt.pitch || 1.1;
    u.onend = u.onerror = () => res();
    speechSynthesis.speak(u);
  });
}
let narr = null;
function stopVoice() { if ('speechSynthesis' in window) speechSynthesis.cancel(); if (narr) { narr.pause(); narr = null; } }
/* 녹음 파일이 있으면 녹음 파일, 없으면 TTS */
function narrate(key, text, btn) {
  stopVoice();
  const done = () => btn && btn.classList.remove('playing');
  btn && btn.classList.add('playing');
  if (muted) return done();
  const a = new Audio('audio/' + key + '.mp3'); narr = a;
  let fell = false;
  const fallback = () => { if (fell || narr !== a) return; fell = true; narr = null; speak(text).then(done); };
  a.onended = done; a.onerror = fallback;
  a.play().catch(fallback);
}

/* ---------- snow / rain canvas ---------- */
const cv = $('#snow'), cx = cv.getContext('2d');
let flakes = [], target = 60, mode = 'snow';
function mk(top) { return { x: Math.random() * W, y: top ? -20 : Math.random() * H, r: 2 + Math.random() * 5, s: .6 + Math.random() * 1.4, w: Math.random() * 6.28, d: Math.random() * .02 + .005 }; }
function setSnow(n, m = 'snow') { target = n; mode = m; }
function burst(n) { for (let i = 0; i < n; i++) flakes.push(mk(true)); }
(function loop() {
  while (flakes.length < target) flakes.push(mk(false));
  cx.clearRect(0, 0, W, H);
  for (let i = flakes.length - 1; i >= 0; i--) {
    const f = flakes[i];
    if (mode === 'rain') {
      f.y += f.s * 14; f.x -= 1.5;
      cx.strokeStyle = 'rgba(120,150,200,.55)'; cx.lineWidth = 2;
      cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - 4, f.y + 26); cx.stroke();
    } else {
      f.w += f.d; f.y += f.s; f.x += Math.sin(f.w) * .8;
      cx.fillStyle = 'rgba(255,255,255,.9)'; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.29); cx.fill();
    }
    if (f.y > H + 30) { if (flakes.length > target) flakes.splice(i, 1); else Object.assign(f, mk(true)); }
  }
  requestAnimationFrame(loop);
})();

/* ---------- stars & toast ---------- */
let stars = 0;
const starEl = $('#stars');
function addStar(n = 1) { stars += n; $('#starN').textContent = stars; retrigger(starEl, 'bump'); sfx.star(); }
let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 1800); }

/* ---------- weather icons ---------- */
const ICON = {
  hot: '<svg viewBox="0 0 100 100"><g stroke="#F2B544" stroke-width="5" stroke-linecap="round">' + [0,45,90,135,180,225,270,315].map(a => `<line x1="42" y1="6" x2="42" y2="16" transform="rotate(${a} 42 42)"/>`).join('') + '</g><circle cx="42" cy="42" r="19" fill="#FFB86B"/><path d="M78 52c-6 10-9 15-9 20a9 9 0 0 0 18 0c0-5-3-10-9-20z" fill="#8EC5F0"/></svg>',
  cold: '<svg viewBox="0 0 100 100"><rect x="40" y="10" width="20" height="60" rx="10" fill="#fff" stroke="#B8C7E6" stroke-width="4"/><circle cx="50" cy="76" r="15" fill="#8EB8E6" stroke="#B8C7E6" stroke-width="4"/><rect x="45" y="50" width="10" height="24" fill="#8EB8E6"/><g stroke="#8FB8E8" stroke-width="4" stroke-linecap="round"><line x1="80" y1="20" x2="80" y2="44"/><line x1="69.6" y1="26" x2="90.4" y2="38"/><line x1="69.6" y1="38" x2="90.4" y2="26"/></g></svg>',
  ice: '<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="12" rx="6" fill="#C9B79C"/><g fill="#BFE0F7" stroke="#8FB8E8" stroke-width="2.5" stroke-linejoin="round"><path d="M16 26l6 44l6-44z"/><path d="M34 26l5 30l5-30z"/><path d="M50 26l7 58l7-58z"/><path d="M70 26l5 34l5-34z"/></g></svg>',
  wind: '<svg viewBox="0 0 100 100"><g fill="none" stroke="#8FB0D9" stroke-width="6" stroke-linecap="round"><path d="M10 35h52a10 10 0 1 0-10-10"/><path d="M10 55h70a10 10 0 1 1-10 10"/><path d="M10 75h36"/></g></svg>',
  breath: '<svg viewBox="0 0 100 100"><circle cx="30" cy="62" r="20" fill="#F6D2B5"/><circle cx="24" cy="56" r="2.5" fill="#4B3F4E"/><circle cx="38" cy="56" r="2.5" fill="#4B3F4E"/><ellipse cx="34" cy="70" rx="4" ry="5" fill="#C9574B"/><g fill="#E6EEF8" stroke="#B8C7E6" stroke-width="2"><circle cx="58" cy="58" r="8"/><circle cx="72" cy="48" r="11"/><circle cx="86" cy="34" r="9"/></g></svg>',
  sun: '<svg viewBox="0 0 100 100"><g stroke="#F2B544" stroke-width="6" stroke-linecap="round">' + [0,45,90,135,180,225,270,315].map(a => `<line x1="50" y1="8" x2="50" y2="20" transform="rotate(${a} 50 50)"/>`).join('') + '</g><circle cx="50" cy="50" r="22" fill="#FFD36E"/></svg>',
  cloud: '<svg viewBox="0 0 100 100"><path d="M25 70a16 16 0 0 1 2-32a22 22 0 0 1 42-6a17 17 0 0 1 8 38z" fill="#C7CCDD"/></svg>',
  rain: '<svg viewBox="0 0 100 100"><path d="M25 55a16 16 0 0 1 2-32a22 22 0 0 1 42-6a17 17 0 0 1 8 38z" fill="#AEB7CF"/><g stroke="#7FA6D9" stroke-width="5" stroke-linecap="round"><line x1="35" y1="65" x2="30" y2="80"/><line x1="52" y1="65" x2="47" y2="80"/><line x1="69" y1="65" x2="64" y2="80"/></g></svg>',
  snow: '<svg viewBox="0 0 100 100"><g stroke="#8FB8E8" stroke-width="5" stroke-linecap="round">' + [0,60,120].map(a => `<line x1="50" y1="14" x2="50" y2="86" transform="rotate(${a} 50 50)"/>`).join('') + [0,60,120,180,240,300].map(a => `<path d="M42 24l8 8l8-8" fill="none" transform="rotate(${a} 50 50)"/>`).join('') + '</g></svg>',
  winter: '<svg viewBox="0 0 100 100"><g stroke="#6F9FD8" stroke-width="6" stroke-linecap="round">' + [0,60,120].map(a => `<line x1="50" y1="14" x2="50" y2="86" transform="rotate(${a} 50 50)"/>`).join('') + '</g></svg>'
};

/* ---------- slides ---------- */
const PHASES = [
  { name: '열기', min: 5 }, { name: '이야기', min: 10 }, { name: '함께 해요', min: 17 }, { name: '정리', min: 5 }, { name: '닫기', min: 3 }
];
const S = [];
function slide(def) { S.push(def); }

/* S1 표지 */
slide({ phase: 0, snow: 90,
  notes: { say: ['(표지를 보여 주며) 창밖을 보세요. 하늘에서 무엇이 내리고 있나요?', '오늘은 아기곰 포근이의 겨울 이야기를 함께 볼 거예요.', '"눌러서 시작해요" 버튼을 친구가 나와서 눌러 볼까요?'],
    expect: '눈, 하얀 거, 겨울', lv: { 가: '"눈이 와요"처럼 문장으로 말하기', 나: '"눈" 낱말로 말하기', 다: '화면 속 눈을 손가락으로 가리키기 / 시작 버튼 누르기' } },
  build(s) {
    s.append(bg('B01'));
    s.append(el('div', 'cover-title', '<div class="a">아기곰</div><div class="b">포근이의<br>첫눈 오는 날</div><div class="c">❄ 겨울 이야기 1차시</div>'));
    const b = el('button', 'bigbtn pulse', '눌러서 시작해요 ❄'); place(b, 760, 860, 400, 110); b.style.width = 'auto';
    b.onclick = () => { sfx.sparkle(); burst(80); go(1); };
    s.append(b);
  }
});

/* S2 겨울 날씨는 어때요? (날씨 특징) */
slide({ phase: 0, snow: 0,
  notes: { say: ['겨울 날씨는 어떨까요? 더울까요, 추울까요?', '(추워요를 고른 뒤) 맞아요! 겨울은 추워요. 추우면 어떤 일이 생길까요? 카드를 하나씩 눌러 봐요.', '눈이 와요 / 물이 꽁꽁 얼어요 / 바람이 차가워요 / 입김이 나와요', '(덧붙여) 오늘 우리 동네 날씨는 어때요? 창밖을 볼까요? 눈이 안 와도 겨울은 추워요.'],
    expect: '추워요, 눈이 와요, 얼음, 바람', lv: { 가: '"겨울은 추워요", "눈이 와요" 문장으로 말하기', 나: '카드를 누르고 낱말(눈·얼음·바람·입김) 따라 말하기', 다: '더워요/추워요 중 하나 누르기, 몸을 떠는 동작 따라 하기' } },
  build(s) {
    s.append(bg('B03'));
    const title = el('div', 'title', '겨울 날씨는 어때요?'); s.append(title);
    const fxl = el('div', 'wfx on'); s.append(fxl);
    /* 1단계: 더워요 / 추워요 */
    const q = el('div', 'wcards');
    const hot = el('button', 'wcard', ICON.hot + '<div>더워요</div>'), cold = el('button', 'wcard', ICON.cold + '<div>추워요</div>');
    q.append(hot, cold); s.append(q);
    hot.onclick = () => { sfx.retry(); retrigger(hot, 'shake'); speak('음, 겨울에도 더울까? 다시 생각해 볼까?'); };
    cold.onclick = () => {
      cold.classList.add('sel'); sfx.win(); addStar(); burst(40);
      speak('맞아요! 겨울은 추워요. 추우면 어떤 일이 생길까요?');
      setTimeout(() => { q.remove(); title.textContent = '겨울은 추워요! 그래서…'; stage2(); }, 1600);
    };
    setTimeout(() => { if (s.classList.contains('on')) speak('겨울 날씨는 더울까요, 추울까요?'); }, 900);
    /* 2단계: 겨울 날씨의 특징 4가지 */
    function stage2() {
      const row = el('div', 'wcards'); s.append(row);
      const F = [
        ['snow', '눈이 와요', '하늘에서 하얀 눈이 펄펄 내려요.', () => { setSnow(170); burst(80); }],
        ['ice', '꽁꽁 얼어요', '너무 추워서 물이 꽁꽁 얼어요. 지붕에 고드름도 생겨요.', icicles],
        ['wind', '바람이 차가워요', '쌩쌩! 차가운 바람이 불어요.', wind],
        ['breath', '입김이 나와요', '호— 하고 불면 하얀 입김이 나와요.', breath]
      ];
      const seen = new Set();
      F.forEach(([k, n, line, fx], i) => {
        const c = el('button', 'wcard popin', ICON[k] + `<div>${n}</div>`); c.style.animationDelay = i * .15 + 's';
        c.style.width = '360px'; c.style.fontSize = '50px';
        c.onclick = () => {
          c.classList.add('sel'); sfx.chime(); fx(); speak(line); seen.add(k);
          if (seen.size === 4 && !s.dataset.done) { s.dataset.done = 1; setTimeout(() => { addStar(); toast('겨울 날씨 박사! ❄'); }, 2600); }
        };
        row.append(c);
      });
    }
    function icicles() {
      if (fxl.querySelector('.icicle')) return;
      for (let i = 0; i < 22; i++) { const d = el('div', 'icicle'); const h = 60 + Math.random() * 120; place(d, i * 90 + Math.random() * 30, 0, 34, h); d.style.animationDelay = Math.random() * .6 + 's'; fxl.append(d); }
    }
    function wind() {
      if (!muted) noise(1.2, .12, 900);
      for (let i = 0; i < 7; i++) { const w = el('div', 'gust'); place(w, -600, 180 + i * 110, 520, 12); w.style.animationDelay = i * .12 + 's'; fxl.append(w); setTimeout(() => w.remove(), 2600); }
    }
    function breath() {
      for (let i = 0; i < 5; i++) { const b = el('div', 'puff'); place(b, 880 + (i % 2) * 60, 880 - i * 40, 160, 110); b.style.animationDelay = i * .25 + 's'; fxl.append(b); setTimeout(() => b.remove(), 3500); }
    }
  },
  leave() { setSnow(0, 'snow'); }
});

/* S3 서리 닦기 */
slide({ phase: 0, snow: 30,
  notes: { say: ['어머, 창문에 하얀 서리가 꼈어요. 창문 뒤에 누가 숨어 있을까요?', '한 명씩 나와서 손으로 쓱쓱 닦아 볼까요?', '(공개 후) 누구예요? 맞아요, 눈사람이에요! 눈사람은 무엇으로 만들까요? — 눈!'],
    expect: '눈사람! 하얀 거!', lv: { 가: '"눈사람이에요", "눈으로 만들어요" 말하기', 나: '닦으면서 "눈사람" 따라 말하기', 다: '교사와 손을 잡고 함께 문지르기' } },
  build(s, st) {
    s.append(bg('B03'));
    s.append(pic('C06', 660, 200, 600, 600));
    const c = el('canvas'); c.id = 'frost'; c.width = W; c.height = H; s.append(c);
    const g = c.getContext('2d');
    function paint() {
      g.globalCompositeOperation = 'source-over';
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#E9F1FB'); gr.addColorStop(1, '#DCD8F0');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .5})`; g.beginPath(); g.arc(Math.random() * W, Math.random() * H, Math.random() * 14, 0, 6.29); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3;
      for (let i = 0; i < 40; i++) { const x = Math.random() * W, y = Math.random() * H; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x, y); const a = k * Math.PI / 3; g.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); g.stroke(); } }
      g.fillStyle = '#7B73AE'; g.font = '64px Jua'; g.textAlign = 'center'; g.fillText('✋ 손으로 쓱쓱 닦아 보세요', W / 2, 140);
    }
    paint();
    let down = false, last = null, revealed = false, n = 0;
    function rub(p) {
      g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineWidth = 170;
      g.beginPath(); g.moveTo((last || p).x, (last || p).y); g.lineTo(p.x, p.y); g.stroke(); last = p;
      if (++n % 8 === 0) check();
    }
    function check() {
      if (revealed) return;
      const d = g.getImageData(560, 150, 800, 700).data; let clear = 0, tot = 0;
      for (let i = 3; i < d.length; i += 4 * 40) { tot++; if (d[i] < 40) clear++; }
      if (clear / tot > .45) { revealed = true; c.style.opacity = 0; c.style.pointerEvents = 'none'; sfx.win(); burst(60); addStar(); speak('짠! 눈사람이에요! 눈사람은 눈으로 만들어요.'); }
    }
    c.addEventListener('pointerdown', e => { down = true; last = null; c.setPointerCapture(e.pointerId); rub(toStage(e)); if (!muted && n % 3 === 0) noise(.2, .04, 3000); });
    c.addEventListener('pointermove', e => { if (down) rub(toStage(e)); });
    c.addEventListener('pointerup', () => { down = false; last = null; check(); });
  }
});

/* 동화 장면 공통 */
const STORY = [
  { key: 's04', bg: 'B02', kind: 'window', line: '어? 하얀 게 내려요!',
    text: '어느 날 아침, 포근이가 창문을 열었어요. 어머나! 하늘에서 하얀 게 펄펄 내려요. 이게 뭘까요? 맞아요, 눈이에요!',
    ask: ['하늘에서 무엇이 내리고 있나요?', '눈은 무슨 색이에요? — 하얀색'], expect: '눈, 하얀색',
    lv: { 가: '"하얀 눈이 내려요" 말하기', 나: '"눈" 말하기', 다: '화면을 눌러 눈 내리게 하기' } },
  { key: 's05', bg: 'B03', line: '으으, 추워!',
    text: '포근이는 신나서 그냥 밖으로 뛰어나갔어요. 그런데… 덜덜덜! 포근이 몸이 왜 떨릴까요? 겨울은 날씨가 아주 추워요.',
    ask: ['포근이가 왜 덜덜 떨까요?', '포근이 옷을 보세요. 겨울 옷이에요, 여름 옷이에요?'], expect: '추워서, 반팔이라서',
    lv: { 가: '"반팔을 입어서 추워요" 이유 말하기', 나: '"추워요" 따라 말하며 몸 떨기 흉내', 다: '포근이를 눌러 떨게 하기' } },
  { key: 's06', bg: 'B03', line: '송이가 도와줄게!',
    text: '그때 친구 송이가 달려왔어요. "포근아, 겨울에는 따뜻한 옷을 입어야 해!" 송이 바구니에는 무엇이 들어 있을까요?',
    ask: ['송이 바구니에 무엇이 들어 있을까요? 눌러서 꺼내 봐요.', '(하나씩 나올 때) 이건 이름이 뭐예요? 어디에 해요?'], expect: '장갑, 목도리, 모자',
    lv: { 가: '물건 이름과 쓰는 곳 말하기 ("장갑은 손에")', 나: '물건 이름 따라 말하기', 다: '바구니를 눌러 물건 꺼내기' } },
  { key: 's07', bg: 'B03', line: '데굴데굴, 눈을 굴려요',
    text: '따뜻한 옷을 입은 포근이는 이제 하나도 안 추워요. 친구들과 눈을 데굴데굴 굴렸어요. 무엇을 만들까요?',
    ask: ['눈덩이를 굴리면 어떻게 될까요? 눌러서 굴려 봐요.', '눈으로 무엇을 만들 수 있을까요?'], expect: '커져요, 눈사람',
    lv: { 가: '"눈사람을 만들어요" 말하기', 나: '"데굴데굴" 따라 말하기', 다: '눈덩이를 눌러 크게 만들기' } },
  { key: 's08', bg: 'B04', kind: 'room', line: '호호, 따뜻해',
    text: '실컷 놀고 집에 왔어요. 따끈한 코코아와 붕어빵! 호호 불어 먹어요. 여러분은 겨울에 무엇을 먹고 싶어요?',
    ask: ['포근이가 무엇을 먹고 있나요?', '여러분은 겨울에 무엇을 먹고 싶어요? (붕어빵, 군고구마, 호빵…)'], expect: '코코아, 붕어빵, 군고구마',
    lv: { 가: '"나는 붕어빵을 먹고 싶어요" 말하기', 나: '먹고 싶은 음식 이름 말하기', 다: '코코아를 눌러 김 나게 하기 / 그림 가리키기' } }
];
function storyBase(s, i) {
  const d = STORY[i];
  s.append(bg(d.bg, d.kind));
  const cap = el('div', 'caption');
  const spk = el('button', 'spk', '🔊'); spk.title = '나레이션 듣기';
  spk.onclick = e => { e.stopPropagation(); narrate(d.key, d.text, spk); };
  cap.append(spk, el('div', 'txt', d.line), el('div', 'pg', `${i + 1} / 5`));
  s.append(cap);
  return d;
}
function storyNotes(i) { const d = STORY[i]; return { say: ['🔊 나레이션: ' + d.text, ...d.ask], expect: d.expect, lv: d.lv }; }
function hint(s, t, x, y) { const h = el('div', 'hint', '👆 ' + t); h.style.left = x + 'px'; h.style.top = y + 'px'; s.append(h); return h; }

/* S4 창가 */
slide({ phase: 1, snow: 40, notes: storyNotes(0),
  build(s) {
    storyBase(s, 0);
    const h = hint(s, '창문을 눌러 보세요', 1250, 160);
    const hit = el('div'); place(hit, 0, 70, W, 760); hit.className = 'tap'; s.append(hit);
    let starred = false;
    hit.onclick = () => { h.remove(); burst(70); sfx.sparkle(); if (!starred) { starred = true; speak('펄펄, 눈이 내려요!'); } };
  }
});
/* S5 추워요 */
slide({ phase: 1, snow: 70, notes: storyNotes(1),
  build(s) {
    storyBase(s, 1);
    const bear = pic('C02', 660, 230, 600, 600, 'tap'); s.append(bear);
    const h = hint(s, '포근이를 눌러 보세요', 1180, 300);
    bear.onclick = () => { h.remove(); retrigger(bear, 'shiver'); sfx.achoo(); speak('덜덜덜… 에취!', { pitch: 1.4 }); };
  }
});
/* S6 송이와 바구니 */
slide({ phase: 1, snow: 50, notes: storyNotes(2),
  build(s) {
    storyBase(s, 2);
    s.append(pic('C02', 220, 250, 560, 560));
    s.append(pic('C05', 1180, 210, 560, 600));
    const basket = pic('I20', 1060, 560, 300, 300, 'tap'); s.append(basket);
    const h = hint(s, '바구니를 눌러 보세요', 980, 500);
    const items = [['I01', '장갑'], ['I02', '목도리'], ['I03', '털모자'], ['I04', '패딩'], ['I05', '부츠']];
    const spots = [[760, 150], [960, 110], [1160, 130], [860, 330], [1360, 280]];
    let k = 0;
    basket.onclick = () => {
      h.remove(); retrigger(basket, 'wiggle');
      if (k >= items.length) { speak('겨울옷이 다 나왔어요!'); return; }
      const [id, nm] = items[k], [x, y] = spots[k];
      const p = pic(id, x, y, 200, 200, 'popin'); s.append(p);
      sfx.pop(); speak(nm); k++;
    };
  }
});
/* S7 눈 굴리기 */
slide({ phase: 1, snow: 50, notes: storyNotes(3),
  build(s) {
    storyBase(s, 3);
    s.append(pic('C03', 130, 230, 540, 560));
    s.append(pic('C05', 1300, 220, 500, 560));
    s.append(pic('C07', 1460, 560, 300, 300));
    const ball = pic('I15', 820, 520, 260, 260, 'tap'); ball.style.transition = 'transform .5s cubic-bezier(.3,1.5,.5,1)'; ball.style.transformOrigin = '50% 100%'; s.append(ball);
    const h = hint(s, '눈덩이를 눌러 굴려 보세요', 760, 430);
    let sc = 1, r = 0;
    ball.onclick = () => {
      h.remove(); sc = Math.min(sc + .2, 1.8); r += 120;
      ball.style.transform = `scale(${sc}) rotate(${r}deg)`; sfx.roll();
      if (sc >= 1.8) speak('와, 눈덩이가 아주 커졌어요!'); else speak('데굴데굴');
    };
  }
});
/* S8 코코아 */
slide({ phase: 1, snow: 0, notes: storyNotes(4),
  build(s) {
    storyBase(s, 4);
    s.append(pic('C03', 300, 200, 560, 600));
    const cup = pic('I12', 1000, 470, 230, 230, 'tap'); s.append(cup);
    s.append(pic('I09', 1250, 520, 240, 200));
    const steams = [0, 1, 2].map(i => { const t = el('div', 'steam'); place(t, 1065 + i * 40, 360, 26, 120); t.style.animationDelay = i * .5 + 's'; s.append(t); return t; });
    const h = hint(s, '코코아를 눌러 보세요', 980, 380);
    cup.onclick = () => { h.remove(); steams.forEach(t => t.classList.add('on')); retrigger(cup, 'wiggle'); sfx.sparkle(); speak('호호, 따뜻해!'); };
  }
});

/* S9 포근이 옷 입혀주기 */
slide({ phase: 2, snow: 60,
  notes: { say: ['포근이가 다시 놀러 나가려고 해요. 그런데 아직 반팔이네요!', '겨울옷을 골라서 포근이에게 끌어다 주세요. 눌러도 돼요.', '(여름 옷을 고르면) 이건 여름에 입는 옷이에요. 겨울에는 따뜻한 옷!', '온도계를 보세요. 옷을 입을수록 따뜻해져요.'],
    expect: '장갑, 목도리, 털모자, 패딩, 부츠 고르기', lv: { 가: '옷 이름과 입는 곳을 말하며 끌어 놓기', 나: '교사가 "장갑 주세요" 하면 찾아서 끌어 놓기', 다: '옷을 누르기만 해도 포근이에게 날아감 (끌기 어려우면 누르기)' } },
  build(s) {
    s.append(bg('B03'));
    s.append(el('div', 'title', '포근이에게 겨울옷을 입혀 주세요'));
    const th = el('div', 'thermo', '<div class="tube"></div><div class="lvl"></div><div class="bulb"><i></i></div><div class="lab" style="top:-6px">🔥 따뜻해요</div><div class="lab" style="bottom:30px">🧊 추워요</div>');
    s.append(th);
    const lvl = $('.lvl', th), bulb = $('.bulb i', th);
    const BX = 560, BY = 270, BS = 600;
    let bear = pic('C02', BX, BY, BS, BS); s.append(bear);
    const tray = el('div', 'tray'); for (let i = 0; i < 5; i++) tray.append(el('div', 'slot')); s.append(tray);
    const all = shuffle([['I01', '장갑', 1], ['I02', '목도리', 1], ['I03', '털모자', 1], ['I04', '패딩', 1], ['I05', '부츠', 1], ['I06', '반팔 티셔츠', 0], ['I07', '샌들', 0], ['I08', '밀짚모자', 0]]);
    const pos = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) pos.push([1300 + c * 250, 190 + r * 185]);
    let worn = 0;
    function setLevel() {
      lvl.style.height = 60 + worn * 76 + 'px';
      bulb.style.background = worn >= 5 ? '#F29A7E' : worn >= 2 ? '#C9A9D8' : '#8EB8E6';
      const id = worn >= 5 ? 'C03' : worn >= 2 ? 'C04' : 'C02';
      if (bear.dataset.id !== id) { const nb = pic(id, BX, BY, BS, BS, 'popin'); nb.dataset.id = id; bear.replaceWith(nb); bear = nb; }
    }
    bear.dataset.id = 'C02'; setLevel();
    all.forEach(([id, nm, win], i) => {
      const [x, y] = pos[i];
      const box = el('div', 'itembox drag'); box.dataset.win = win; place(box, x, y, 210, 170);
      const ip = pic(id); ip.style.cssText = 'left:45px;top:8px;width:120px;height:120px'; box.append(ip, el('div', 'nm', nm));
      s.append(box);
      let start = null, off = null, moved = false;
      box.addEventListener('pointerdown', e => {
        if (box.dataset.done) return;
        const p = toStage(e); start = p; off = { x: p.x - x, y: p.y - y }; moved = false;
        box.setPointerCapture(e.pointerId); box.classList.add('dragging');
      });
      box.addEventListener('pointermove', e => {
        if (!start) return; const p = toStage(e);
        if (Math.hypot(p.x - start.x, p.y - start.y) > 14) moved = true;
        if (moved) { box.style.left = p.x - off.x + 'px'; box.style.top = p.y - off.y + 'px'; }
      });
      box.addEventListener('pointerup', e => {
        if (!start) return; const p = toStage(e); start = null; box.classList.remove('dragging');
        const near = Math.hypot(p.x - (BX + BS / 2), p.y - (BY + BS / 2)) < 400;
        if (!moved || near) attempt(); else back();
      });
      function back() { box.style.left = x + 'px'; box.style.top = y + 'px'; }
      function attempt() {
        if (win) {
          box.dataset.done = 1;
          const slot = tray.children[worn];
          box.style.left = BX + BS / 2 - 105 + 'px'; box.style.top = BY + BS / 2 - 85 + 'px'; box.style.transform = 'scale(.4)'; box.style.opacity = '0';
          setTimeout(() => { box.remove(); slot.append(pic(id, null, null, null, null, 'popin')); }, 450);
          worn++; setLevel(); sfx.chime(); toast(nm + ' 좋아요! 👍');
          if (worn === 5) { setTimeout(() => { sfx.win(); burst(80); addStar(); speak('우와! 포근이가 이제 따뜻해졌어요! 고마워요!'); }, 600); }
          else speak(nm + '! 좋아요!');
        } else {
          back(); retrigger(box, 'shake'); sfx.retry(); speak(nm + '은 여름에 입어요. 다시 해 볼까?');
        }
      }
    });
  }
});

/* S10 겨울일까? 여름일까? */
slide({ phase: 2, snow: 30,
  notes: { say: ['이 그림은 겨울에 볼 수 있을까요, 여름에 볼 수 있을까요?', '겨울이면 눈 바구니, 여름이면 해 바구니를 눌러 주세요. 그림을 끌어다 넣어도 돼요.', '시간이 부족하면 아래 "4장" 버튼으로 줄이세요.'],
    expect: '붕어빵·군고구마·썰매·코코아 = 겨울 / 수박·부채·샌들·밀짚모자 = 여름', lv: { 가: '"붕어빵은 겨울에 먹어요" 이유와 함께 말하기', 나: '바구니를 고르고 "겨울!" 말하기', 다: '교사가 바구니 두 개를 가리키면 하나 누르기' } },
  build(s) {
    s.append(bg('B03'));
    s.append(el('div', 'title', '겨울일까? 여름일까?'));
    const bw = el('div', 'basket w tap', `<div class="ico">${ICON.winter}</div><div>겨울</div><div class="got"></div>`);
    const bs = el('div', 'basket s tap', `<div class="ico">${ICON.sun}</div><div>여름</div><div class="got"></div>`);
    s.append(bw, bs);
    const modes = el('div', 'modebtns'); s.append(modes);
    const DECK = [['I09', '붕어빵', 1], ['I13', '수박', 0], ['I11', '썰매', 1], ['I14', '부채', 0], ['I12', '코코아', 1], ['I07', '샌들', 0], ['I10', '군고구마', 1], ['I08', '밀짚모자', 0]];
    let deck = [], card = null, cur = null, size = 8;
    [4, 8].forEach(n => { const b = el('button', n === 8 ? 'sel' : '', n + '장'); b.onclick = () => { size = n; modes.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b)); start(); }; modes.append(b); });
    const CX = 750, CY = 330;
    function start() {
      bw.querySelector('.got').innerHTML = ''; bs.querySelector('.got').innerHTML = '';
      deck = DECK.slice(0, size); next();
    }
    function next() {
      if (card) card.remove();
      cur = deck.shift();
      if (!cur) { card = null; sfx.win(); burst(60); addStar(); speak('다 나누었어요! 참 잘했어요!'); return; }
      card = el('div', 'card popin'); place(card, CX, CY, 420, 420);
      card.append(pic(cur[0], 30, 30, 360, 360), el('div', 'nm', cur[1]));
      card.querySelector('.pic').style.inset = '30px';
      s.append(card); speak(cur[1] + '. 겨울일까요? 여름일까요?');
      // drag
      let st = null, off;
      card.addEventListener('pointerdown', e => { const p = toStage(e); st = p; off = { x: p.x - CX, y: p.y - CY }; card.setPointerCapture(e.pointerId); card.classList.remove('popin'); });
      card.addEventListener('pointermove', e => { if (!st) return; const p = toStage(e); card.style.left = p.x - off.x + 'px'; card.style.top = p.y - off.y + 'px'; });
      card.addEventListener('pointerup', e => { if (!st) return; st = null; const p = toStage(e); if (p.x < 600) choose(1); else if (p.x > 1320) choose(0); else { card.style.left = CX + 'px'; card.style.top = CY + 'px'; } });
    }
    function choose(isWinter) {
      if (!cur) return;
      const b = isWinter ? bw : bs;
      if (cur[2] === isWinter) {
        sfx.chime(); retrigger(b, 'glow'); setTimeout(() => b.classList.remove('glow'), 600);
        b.querySelector('.got').append(pic(cur[0], null, null, null, null, 'popin'));
        speak(cur[1] + '은 ' + (isWinter ? '겨울!' : '여름!')); toast('딩동댕! ' + (isWinter ? '❄ 겨울' : '☀ 여름'));
        setTimeout(next, 1300); cur = null;
      } else {
        sfx.retry(); retrigger(card, 'shake'); card.style.left = CX + 'px'; card.style.top = CY + 'px';
        speak('음, 다시 생각해 볼까?');
      }
    }
    bw.onclick = () => choose(1); bs.onclick = () => choose(0);
    start();
  },
  enter(s) { }
});

/* S11 하양이 만들기 */
slide({ phase: 2, snow: 50,
  notes: { say: ['우리도 포근이처럼 눈사람을 만들어 볼까요?', '반짝이는 칸이 지금 할 차례예요. 한 명씩 나와서 눌러 주세요.', '먼저 무엇을 놓을까요? 큰 눈덩이! 그다음은?', '(완성 후) 눈사람 이름은 하양이래요. 하양이에게 인사해 볼까요?'],
    expect: '큰 눈덩이 → 작은 눈덩이 → 눈·입 → 코 → 팔 → 모자·목도리', lv: { 가: '다음 순서를 먼저 말하고 누르기', 나: '반짝이는 칸 누르고 부품 이름 따라 말하기', 다: '반짝이는 칸 누르기 (화면 아무 곳이나 눌러도 다음 단계 진행)' } },
  build(s) {
    s.append(bg('B03'));
    s.append(el('div', 'title', '하양이를 만들어요'));
    const area = el('div', 'tap'); place(area, 460, 160, 1000, 720); s.append(area);
    const BUILD = [
      ['I15', '큰 눈덩이', () => pic('I15', 780, 500, 360, 360, 'part drop')],
      ['I16', '작은 눈덩이', () => pic('I16', 840, 290, 240, 240, 'part drop')],
      ['face', '눈과 입', () => { const f = el('div', 'part face drop'); place(f, 840, 290, 240, 240); [[85, 92], [135, 92], [80, 152], [96, 164], [113, 170], [130, 166], [146, 155]].forEach(([x, y], i) => { const d = el('i'); d.style.left = x + 'px'; d.style.top = y + 'px'; if (i > 1) { d.style.width = d.style.height = '14px'; } f.append(d); }); return f; }],
      ['I17', '당근 코', () => pic('I17', 940, 380, 100, 64, 'part drop')],
      ['I18', '나뭇가지 팔', () => { const g = el('div', 'part drop'); place(g, 0, 0, 0, 0); const a = pic('I18', 1090, 450, 220, 220); const b = pic('I18', 610, 450, 220, 220); b.style.transform = 'scaleX(-1)'; g.append(a, b); return g; }],
      ['I19', '모자와 목도리', () => { const g = el('div', 'part drop'); place(g, 0, 0, 0, 0); g.append(pic('I19', 865, 190, 190, 150), pic('I02', 830, 480, 260, 130)); return g; }]
    ];
    const steps = el('div', 'steps'); s.append(steps);
    const stepEls = BUILD.map(([id, nm], i) => {
      const b = el('button', 'step'); const ic = el('div', 'ic');
      if (id === 'face') ic.innerHTML = '<div style="font-size:70px;line-height:96px">👀</div>'; else ic.append(pic(id));
      b.append(ic, el('div', '', `${i + 1}. ${nm}`)); b.onclick = e => { e.stopPropagation(); if (i === k) doStep(); else { sfx.retry(); retrigger(stepEls[k], 'shake'); } };
      steps.append(b); return b;
    });
    let k = 0, bubble = null;
    const layer = el('div'); s.append(layer);
    function mark() { stepEls.forEach((b, i) => { b.classList.toggle('now', i === k); b.classList.toggle('done', i < k); }); }
    function doStep() {
      if (k >= BUILD.length) { const all = layer; retrigger(all, 'wiggle'); speak('안녕! 나는 하양이야!'); return; }
      const part = BUILD[k][2](); layer.append(part); sfx.pop(); speak(BUILD[k][1]); k++; mark();
      if (k === BUILD.length) setTimeout(() => {
        sfx.win(); burst(90); addStar(); layer.style.transformOrigin = '960px 900px'; retrigger(layer, 'wiggle');
        bubble = el('div', 'bubble popin', '고마워! 나는 하양이야! ⛄'); place(bubble, 1150, 200, 0, 0); bubble.style.width = 'auto'; bubble.style.height = 'auto'; s.append(bubble);
        speak('고마워! 나는 하양이야!');
      }, 700);
    }
    area.onclick = doStep;
    mark();
  }
});

/* S12 낱말 카드 */
slide({ phase: 3, snow: 30,
  notes: { say: ['오늘 배운 겨울 낱말을 다시 볼까요?', '카드를 누르면 뒤집혀요. 다 같이 읽어요!', '"다 같이 읽기"를 누르면 하나씩 뒤집으며 읽어 줘요.', '(2차시 시작할 때 이 화면으로 복습하세요)'],
    expect: '눈, 눈사람, 장갑, 목도리, 털모자, 패딩, 부츠, 붕어빵', lv: { 가: '카드를 뒤집기 전에 이름 먼저 말하기', 나: '뒤집은 뒤 따라 읽기', 다: '교사가 말하는 낱말의 카드 누르기 / 소리 듣기' } },
  build(s) {
    s.append(bg('B03'));
    s.append(el('div', 'title', '겨울 낱말 카드'));
    const grid = el('div', 'wgrid'); s.append(grid);
    const WORDS = [['snow', '눈'], ['C06', '눈사람'], ['I01', '장갑'], ['I02', '목도리'], ['I03', '털모자'], ['I04', '패딩'], ['I05', '부츠'], ['I09', '붕어빵']];
    const opened = new Set();
    const cards = WORDS.map(([id, w], i) => {
      const f = el('div', 'flip'); const inn = el('div', 'in');
      const front = el('div', 'f'), back = el('div', 'b');
      const mk = () => { if (id === 'snow') { const d = el('div', 'pic'); d.innerHTML = ICON.snow; return d; } return pic(id); };
      front.append(mk()); back.append(mk(), el('div', '', w));
      inn.append(front, back); f.append(inn); grid.append(f);
      f.onclick = () => {
        f.classList.toggle('open');
        if (f.classList.contains('open')) { sfx.pop(); speak(w); opened.add(i); if (opened.size === WORDS.length && !s.dataset.st) { s.dataset.st = 1; setTimeout(() => { addStar(); toast('낱말 박사! 🎓'); }, 800); } }
      };
      return f;
    });
    const all = el('button', 'bigbtn', '📢 다 같이 읽기'); place(all, 720, 920, 480, 110); all.style.fontSize = '44px'; all.style.padding = '18px 40px'; all.style.height = 'auto';
    let running = false;
    all.onclick = async () => {
      if (running) return; running = true;
      for (let i = 0; i < cards.length; i++) {
        if (!slidesEl.contains(s) || !s.classList.contains('on')) break;
        const c = cards[i]; c.classList.add('open', 'reading'); opened.add(i); sfx.pop();
        await speak(WORDS[i][1], { rate: .8 }); await sleep(900); c.classList.remove('reading');
      }
      running = false;
      if (opened.size === WORDS.length && !s.dataset.st) { s.dataset.st = 1; addStar(); }
    };
    s.append(all);
  }
});

/* S13 별 모으기 */
slide({ phase: 3, snow: 50,
  notes: { say: ['오늘 우리가 모은 별을 세어 볼까요? 하나, 둘, 셋…', '하양이가 기뻐서 춤을 춰요!', '다음 시간에는 포근이와 함께 활동지를 해요. 날씨, 겨울옷, 겨울 낱말, 나의 겨울 소원을 해 볼 거예요.'],
    expect: '별 개수 세기', lv: { 가: '별 개수를 세어 말하기', 나: '교사와 함께 별 세기', 다: '별을 가리키며 박수 치기' } },
  build(s) {
    s.append(bg('B04', 'room'));
    s.append(el('div', 'title', '오늘 모은 별'));
    const row = el('div'); place(row, 0, 240, W, 160); row.style.display = 'flex'; row.style.justifyContent = 'center'; row.style.gap = '20px'; row.style.fontSize = '130px'; row.style.color = '#F2C14E'; row.style.textShadow = '0 6px 0 #C99A25'; row.id = 'starRow';
    s.append(row);
    const snow = pic('C06', 760, 420, 400, 420, 'dance'); s.append(snow);
    const t = el('div', 'sub', '다음 시간에는 포근이와 함께 <b style="color:#C9574B">활동지</b>를 해요!'); t.style.top = '880px'; t.style.fontSize = '50px'; s.append(t);
  },
  async enter(s) {
    const row = $('#starRow', s); row.innerHTML = '';
    const n = Math.max(stars, 1);
    for (let i = 0; i < n; i++) { await sleep(450); if (!s.classList.contains('on')) return; const st = el('span', 'popin', '★'); row.append(st); sfx.star(); }
    speak(`우와! 오늘 별을 ${stars}개나 모았어요! 참 잘했어요!`);
  }
});

/* S14 인사 */
slide({ phase: 4, snow: 100,
  notes: { say: ['포근이가 여러분에게 고맙대요. 우리도 손을 흔들어 인사해요.', '"포근아, 안녕!"', '겨울에는 따뜻하게 옷을 입고 다녀요!'],
    expect: '안녕!', lv: { 가: '"포근아, 다음에 또 만나" 말하기', 나: '"안녕" 말하며 손 흔들기', 다: '손 흔들기' } },
  build(s) {
    s.append(bg('B01'));
    const w = pic('C03', 360, 300, 600, 620, 'tap'); s.append(w);
    s.append(pic('C05', 940, 330, 480, 560));
    s.append(pic('C06', 1380, 380, 420, 480));
    const t = el('div', 'title', '포근이가 고마워! 다음에 또 만나요 👋'); t.style.top = '110px'; s.append(t);
    w.onclick = () => { retrigger(w, 'wiggle'); speak('고마워! 안녕!'); };
  },
  enter() { setTimeout(() => speak('여러분, 고마워요! 겨울에는 따뜻하게 옷을 입어요. 안녕!'), 600); }
});

/* ---------- engine ---------- */
let cur = -1, curEl = null;
const phaseT = PHASES.map(() => 0); let phaseStart = null, curPhase = -1, lessonStart = Date.now();
const phEls = PHASES.map(p => { const d = el('div', 'phase', `<div class="fill"></div><span>${p.name}</span>`); $('#phases').append(d); return d; });

function go(i) {
  if (i < 0 || i >= S.length || i === cur) return;
  stopVoice();
  if (cur >= 0 && S[cur].leave) S[cur].leave(curEl);
  const old = curEl;
  if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 500); }
  cur = i;
  const s = el('section', 'slide'); slidesEl.append(s); curEl = s;
  S[i].build(s);
  requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('on')));
  setSnow(S[i].snow ?? 40, 'snow');
  if (i > 0) sfx.page();
  if (S[i].phase !== curPhase) { if (curPhase >= 0 && phaseStart) phaseT[curPhase] += Date.now() - phaseStart; curPhase = S[i].phase; phaseStart = Date.now(); }
  $('#pageno').textContent = `${i + 1} / ${S.length}`;
  renderNotes();
  if (S[i].enter) S[i].enter(s);
}
setInterval(() => {
  const now = Date.now();
  phEls.forEach((e, i) => {
    const ms = phaseT[i] + (i === curPhase && phaseStart ? now - phaseStart : 0), lim = PHASES[i].min * 60000;
    e.querySelector('.fill').style.width = Math.min(100, ms / lim * 100) + '%';
    e.classList.toggle('cur', i === curPhase); e.classList.toggle('over', ms > lim); e.classList.toggle('done', i < curPhase);
  });
  const t = Math.floor((now - lessonStart) / 1000);
  $('#clock').textContent = `⏱ ${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}, 500);

function renderNotes() {
  const n = S[cur].notes; if (!n) return;
  $('#notesBody').innerHTML = `<h3>📝 ${cur + 1}번 화면 · ${PHASES[S[cur].phase].name} (권장 ${PHASES[S[cur].phase].min}분)</h3>
  <div class="row"><div class="col"><p><b>발문</b></p><ul>${n.say.map(x => `<li>${x}</li>`).join('')}</ul><p style="margin-top:10px"><b>예상 반응</b> ${n.expect}</p></div>
  <div class="col" style="flex:.8"><p><b>수준별 참여</b></p>${Object.entries(n.lv).map(([k, v]) => `<p><span class="lv">${k}</span>${v}</p>`).join('')}</div></div>`;
}

/* controls */
$('#bNext').onclick = () => go(cur + 1);
$('#bPrev').onclick = () => go(cur - 1);
const notes = $('#notes');
const toggleNotes = () => notes.classList.toggle('on');
$('#bNotes').onclick = toggleNotes; $('#notesX').onclick = toggleNotes;
const toggleMute = () => { muted = !muted; $('#bSound').textContent = muted ? '🔇' : '🔈'; $('#bSound').classList.toggle('off', muted); if (muted) stopVoice(); };
$('#bSound').onclick = toggleMute;
const toggleFull = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); };
$('#bFull').onclick = toggleFull;

/* name picker */
const modal = $('#modal'), NK = 'winter-lesson-names';
let names = JSON.parse(localStorage.getItem(NK) || '[]'), pool = [];
function openPick() { modal.classList.add('on'); $('#nameEdit').style.display = names.length ? 'none' : 'block'; $('#names').value = names.join('\n'); }
$('#bPick').onclick = openPick; $('#modalX').onclick = () => modal.classList.remove('on');
$('#bEditNames').onclick = () => { const e = $('#nameEdit'); e.style.display = e.style.display === 'none' ? 'block' : 'none'; };
$('#bSaveNames').onclick = () => { names = $('#names').value.split('\n').map(x => x.trim()).filter(Boolean); localStorage.setItem(NK, JSON.stringify(names)); pool = []; $('#nameEdit').style.display = 'none'; toast('저장했어요'); };
$('#bDraw').onclick = async () => {
  if (!names.length) { $('#nameEdit').style.display = 'block'; return; }
  if (!pool.length) pool = shuffle(names);
  const pick = pool.pop(), box = $('#pickName');
  for (let i = 0; i < 14; i++) { box.textContent = names[Math.random() * names.length | 0]; if (!muted) tone(600 + i * 40, 0, .05, 'square', .05); await sleep(60 + i * 12); }
  box.textContent = pick; sfx.chime(); speak(pick + '!');
};

addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA') return;
  const k = e.key.toLowerCase();
  if (k === 'arrowright' || k === ' ' || k === 'pagedown') { e.preventDefault(); go(cur + 1); }
  else if (k === 'arrowleft' || k === 'pageup') go(cur - 1);
  else if (k === 't') toggleNotes();
  else if (k === 'n') { modal.classList.contains('on') ? modal.classList.remove('on') : openPick(); }
  else if (k === 'm') toggleMute();
  else if (k === 'f') toggleFull();
  else if (k === 'r') { if (confirm('처음부터 다시 시작할까요? (별과 시간이 초기화됩니다)')) location.reload(); }
  else if (k === 'escape') { modal.classList.remove('on'); notes.classList.remove('on'); }
});
document.addEventListener('pointerdown', () => ac(), { once: true });

go(0);
})();
