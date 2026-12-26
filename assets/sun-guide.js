// MAZURY.holiday • 60 FPS Zero-Lag Vector Site Presenter ("Słoneczko")
const dock = document.getElementById('brand-corner-btn');
const menu = document.getElementById('cloud-cat-menu');
const logo = document.querySelector('.brand-corner-svg');
const miniLogo = document.querySelector('#brand-btn .brand-full-svg');
const strip = document.getElementById('mobile-loc-bar');
const ns = 'http://www.w3.org/2000/svg';

// Interactive Presenter Callouts (Zero AI-slop, exact resort & category highlights!)
const IDLE_PROMPTS = [
  { kicker: 'PRZEWODNIK MAZURY.HOLIDAY', headline: 'Sprawdź całoroczną ofertę', action: { type: 'cat', id: 'apartamenty' } },
  { kicker: 'WOLNE TERMINY ONLINE',      headline: 'Wybierz daty w kalendarzu', action: { type: 'calendar' } },
  { kicker: 'REJS BEZ PATENTU · VIP',    headline: 'Houseboat Stillo 30 z portu', action: { type: 'loc', id: 'stillo' } },
];

const HOVER_PROMPTS = {
  'loc:stranda':       { kicker: 'PÓŁWYSEP STRANDA · GIŻYCKO',    headline: 'Jacuzzi na tarasie i marina', action: { type: 'loc', id: 'stranda' },   gaze: [-0.35, -0.55] },
  'loc:stillo':        { kicker: 'PORT STRANDA · BEZ PATENTU',    headline: '3 kabiny i 2 stery Stillo 30', action: { type: 'loc', id: 'stillo' },    gaze: [-0.22, -0.45] },
  'loc:kisajno':       { kicker: 'GIŻYCKO · PORT NEPTUN',         headline: 'Parter 55 m² nad samą wodą',  action: { type: 'loc', id: 'kisajno' },   gaze: [0.08, -0.62] },
  'loc:fuleda':        { kicker: 'STREFA CISZY · JEZ. DOBSKIE',   headline: 'Ogrody, kominek i pomost',    action: { type: 'loc', id: 'fuleda' },    gaze: [-0.62, -0.58] },
  'loc:skorupki':      { kicker: 'SZLAK GIŻYCKO – MIKOŁAJKI',     headline: '10 domków z własną plażą',    action: { type: 'loc', id: 'skorupki' },  gaze: [-0.58, -0.25] },
  'loc:mikolajki':     { kicker: 'CENTRUM MIKOŁAJEK · GIGU',      headline: '2 kroki od portu i promenady', action: { type: 'loc', id: 'mikolajki' }, gaze: [-0.68, -0.05] },
  'cat:apartamenty':   { kicker: '4 LOKALIZACJE NAD JEZIORAMI',   headline: 'Apartamenty już od 200 zł',   action: { type: 'cat', id: 'apartamenty' }, gaze: [0.22, 0.32] },
  'cat:domki':         { kicker: 'OSADA SKORUPKI · 60 M²',        headline: 'Domki z kominkiem i plażą',   action: { type: 'cat', id: 'domki' },       gaze: [0.36, 0.32] },
  'cat:pokoje':        { kicker: 'FULEDA I STRANDA RESIDENCE',    headline: 'Wypoczynek od 200 zł / doba', action: { type: 'cat', id: 'pokoje' },      gaze: [0.48, 0.32] },
  'cat:czarter':       { kicker: 'FLOTA PORTU STRANDA',           headline: 'Jacht Stillo 30 bez patentu', action: { type: 'cat', id: 'czarter' },     gaze: [0.60, 0.32] },
  'cat:atrakcje':      { kicker: 'JACUZZI · SAUNA · TAWERNA',     headline: 'Zobacz atrakcje na miejscu',  action: { type: 'cat', id: 'atrakcje' },    gaze: [0.72, 0.32] },
};

const layer = document.createElement('div');
layer.className = 'mh-sun-stage';
layer.hidden = true;
layer.innerHTML = `
<svg class="sun-art" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
   <radialGradient id="sun-aura" cx="50%" cy="46%" r="50%">
     <stop offset="0%" stop-color="#ffd84d" stop-opacity=".46"/>
     <stop offset="56%" stop-color="#ffb300" stop-opacity=".16"/>
     <stop offset="100%" stop-color="#ffb300" stop-opacity="0"/>
   </radialGradient>
   <linearGradient id="sun-edge" x1="0.24" y1="0" x2="0.78" y2="1">
     <stop stop-color="#ffffff"/><stop offset=".34" stop-color="#fff8e3"/>
     <stop offset=".70" stop-color="#c6dcea"/><stop offset="1" stop-color="#84a8c2"/>
   </linearGradient>
   <radialGradient id="sun-glove" cx="30%" cy="17%" r="83%">
     <stop stop-color="#ffffff"/><stop offset=".60" stop-color="#f8fcff"/><stop offset=".84" stop-color="#deedf8"/><stop offset="1" stop-color="#abc7de"/>
   </radialGradient>
   <linearGradient id="sun-shoe" x1=".2" y1=".1" x2=".6" y2="1">
     <stop stop-color="#e7f3fc"/><stop offset=".36" stop-color="#ffffff"/><stop offset=".72" stop-color="#f6fbff"/><stop offset="1" stop-color="#bad5ea"/>
   </linearGradient>
   <linearGradient id="sun-face" x1="0" x2=".65" y1="0" y2="1">
     <stop stop-color="#ffffff"/><stop offset=".62" stop-color="#ffffff"/><stop offset="1" stop-color="#eefaff"/>
   </linearGradient>
   <linearGradient id="sun-glint" x1="0" y1="0" x2=".22" y2="1">
     <stop stop-color="#ffffff" stop-opacity=".52"/><stop offset=".22" stop-color="#ffed99" stop-opacity=".22"/>
     <stop offset=".52" stop-color="#ffffff" stop-opacity="0"/><stop offset=".96" stop-color="#053f52" stop-opacity=".09"/>
   </linearGradient>
   <radialGradient id="sun-shade">
     <stop stop-color="#0b2e4c" stop-opacity=".48"/><stop offset=".56" stop-color="#0b2e4c" stop-opacity=".20"/><stop offset="1" stop-color="#0b2e4c" stop-opacity="0"/>
   </radialGradient>
   <clipPath id="sun-behind"><path clip-rule="evenodd" /></clipPath>
   <g id="sun-kicks" stroke-linejoin="round" stroke-linecap="round">
     <path d="M-19 0 Q-16-9 -3-8L13-6 Q19-4 18 2L19 10C29 11 44 14 46 27Q49 40 35 42H-14Q-23 42-22 30Z" fill="#2a5e82" stroke="#164262" stroke-width="3.8"/>
     <path d="M-20 1Q-16-8 -8-6Q5 2 17-5L20 8C32 9 44 14 45 26Q42 35 17 34H-21Z" fill="url(#sun-shoe)" stroke="#8eacc5" stroke-width="2.6"/>
     <path d="M-22 28Q2 33 23 30Q40 29 45 24L46 31Q43 38 22 38L-14 37Q-23 37-22 28Z" fill="#ffffff" stroke="#739cb5" stroke-width="2.5"/>
     <path d="M-15 12Q-8 20 1 17L10 13Q0 26-11 24L-16 21Z" fill="#0f8fc7"/>
     <path d="M-13 21Q-5 27 6 24" fill="none" stroke="#19c38a" stroke-width="2.6"/>
     <path d="M9 5l9-2M13 11l10-3" stroke="#7f9cb5" stroke-width="4.2"/>
     <path d="M9 4l9-2M13 10l10-3" stroke="#ffffff" stroke-width="2.5"/>
     <path d="M27 15q8 1 10 5" stroke="#ffffff" stroke-width="3.6" fill="none"/>
   </g>
   <g id="sun-mitt" stroke-linecap="round" stroke-linejoin="round">
     <path d="M-17 0Q-26-12-24-29L-22-49Q-21-60-13-58Q-8-57-8-49L-8-62Q-7-72 0-71Q8-71 8-61L8-49Q11-62 18-61Q27-60 24-46L20-28Q30-41 37-36Q46-31 34-19L18 0Q0 10-17 0Z" fill="url(#sun-glove)" stroke="#39607e" stroke-width="3.9"/>
     <path d="M-8-48v13M8-48l-2 14M20-28q-6 2-9 10" fill="none" stroke="#96b4ca" stroke-width="2.9"/>
     <path d="M-17-48l-1 16" stroke="#ffffff" stroke-width="4"/>
     <path d="M-16-7Q0-3 15-8C25-10 27 5 17 8Q0 14-18 8C-26 5-26-10-16-7Z" fill="url(#sun-glove)" stroke="#4d7796" stroke-width="3"/>
   </g>
   <g id="sun-finger" stroke-linecap="round" stroke-linejoin="round">
     <path d="M-13 2C-16-11-34-22-33-36Q-33-45-24-45Q-25-55-15-55Q-15-64-6-64L-9-95C-10-113 9-115 11-99L16-55C24-65 33-59 31-50C27-31 25-18 16 0Q9 10-13 2Z" fill="url(#sun-glove)" stroke="#2c5372" stroke-width="4.1"/>
     <path d="M-25-45l12 5q9 3 12-6m-15-9 11 4q6 3 9-2m-11-11 8 3m16 6Q10-50 7-44C3-36 11-33 17-36m-6 2q-4 6-3 10" fill="none" stroke="#739bb9" stroke-width="3.2"/>
     <path d="M-2-97l2 19M-25-35l6 10" stroke="#ffffff" stroke-width="4.3"/>
     <path d="M-17-8Q-4-3 16-9C26-11 28 4 18 8Q-1 15-18 8Q-28 4-23-4Z" fill="url(#sun-glove)" stroke="#486f8c" stroke-width="3.5"/>
   </g>
   <g id="sun-brace" stroke-linejoin="round" stroke-linecap="round">
     <path d="M-14-14Q-15-26 1-27Q16-29 17-16L20-8Q36-7 39 5Q40 14 29 14Q23 19 14 15Q6 21-1 15Q-11 19-17 12Q-33 13-27 1Q-22-8-14-14Z" fill="url(#sun-glove)" stroke="#446e8b" stroke-width="3.9"/>
     <path d="M-1 15q-4-6 1-11M14 15q-4-6 0-11M29 14q-1-8-6-10" fill="none" stroke="#82a5c1" stroke-width="2.9"/>
     <path d="M-14-29Q-3-24 13-31C23-34 25-20 17-16Q1-10-16-15C-25-18-22-31-14-29Z" fill="url(#sun-glove)" stroke="#5e849d" stroke-width="3.7"/>
   </g>
 </defs>
 <ellipse class="perch-shadow" fill="url(#sun-shade)" rx="168" ry="30"/>
 <g class="sun-clip-wrap" clip-path="url(#sun-behind)">
   <g class="puppet">
     <circle class="sun-glow-ring" r="146" fill="url(#sun-aura)" opacity=".85"/>
     <g class="limbs"></g>
     <g class="coin">
       <circle cx="4" cy="8" r="120" fill="#183e5c" opacity=".24"/>
       <circle cy="5.5" r="120.5" fill="url(#sun-edge)" stroke="#6d94b2" stroke-width="2.7"/>
       <circle r="120" fill="url(#sun-face)" stroke="#ffffff" stroke-width="2.2"/>
       <g class="sun-emblem" transform="translate(-239.38 -247.56)"></g>
       <circle r="116.5" fill="url(#sun-glint)"/>
       <g class="expression">
         <g class="brows" fill="none" stroke="#08273c" stroke-width="3.4" stroke-linecap="round">
           <path d="M-26 -35 Q-18 -41 -10 -36"/>
           <path d="M10 -36 Q18 -41 26 -35"/>
         </g>
         <ellipse cx="-33" cy="0" rx="8.6" ry="4.5" fill="#ff9470" opacity=".68"/>
         <ellipse cx="33" cy="0" rx="8.6" ry="4.5" fill="#ff9470" opacity=".68"/>
         <g class="eyes" fill="#072438">
           <g transform="translate(-18 -19)">
             <ellipse rx="7.8" ry="13.1"/>
             <g class="pupils">
               <circle cx="-2.4" cy="-5.6" r="3.3" fill="#ffffff"/>
               <circle cx="2.3" cy="4.2" r="1.45" fill="#ffffff" opacity=".88"/>
             </g>
           </g>
           <g transform="translate(18 -19)">
             <ellipse rx="7.8" ry="13.1"/>
             <g class="pupils">
               <circle cx="-2.4" cy="-5.6" r="3.3" fill="#ffffff"/>
               <circle cx="2.3" cy="4.2" r="1.45" fill="#ffffff" opacity=".88"/>
             </g>
           </g>
         </g>
         <path d="M-16.5 -2.5 Q0 3.5 16.5 -2.5 Q12.5 14 0 13.2 Q-12.5 13.2 -16.5 -2.5Z" stroke="#082638" stroke-width="2.2" fill="#082638" stroke-linejoin="round"/>
         <path d="M-11.5 -0.8 Q0 2.4 11.5 -0.8 Q9.5 2.4 0 2.6 Q-9.5 2.4 -11.5 -0.8Z" fill="#ffffff" opacity=".95"/>
         <path d="M-8.5 8.5 Q-1 2.2 8.5 7.6 Q0 14.5 -8.5 8.5Z" fill="#ff7d5e"/>
       </g>
     </g>
     <g class="extremities"></g>
   </g>
 </g>
</svg>
<button type="button" class="sun-replay" title="Powtórz powitanie przewodnika" aria-label="Powtórz powitanie przewodnika" hidden></button>
<button type="button" class="sun-offer" aria-label="Sprawdź całoroczną ofertę Mazury.holiday" hidden>
  <span class="sun-kicker">PRZEWODNIK MAZURY.HOLIDAY</span>
  <strong class="sun-headline"><span class="sun-headline-txt">Sprawdź całoroczną ofertę</span><span class="sun-arrow" aria-hidden="true">→</span></strong>
</button>`;

const get = (s) => layer.querySelector(s);
const art = get('.sun-art');
const clipWrap = get('.sun-clip-wrap');
const puppet = get('.puppet');
const coin = get('.coin');
const eyes = get('.eyes');
const brows = get('.brows');
const pupilGroups = [...layer.querySelectorAll('.pupils')];
const face = get('.expression');
const shade = get('.perch-shadow');
const bubble = get('.sun-offer');
const kickerEl = get('.sun-kicker');
const headlineTxtEl = get('.sun-headline-txt');
const replay = get('.sun-replay');
const mask = get('#sun-behind path');
const crest = get('.sun-emblem');

// Clone the 9 vivid crest paths (6 golden rays + azure wave + 2 emerald waves) with boosted sunlit vibrancy
const srcSymbol = document.querySelector('#mh-full-logo-dark') || document.querySelector('#mh-full-logo');
if (srcSymbol) {
  [...srcSymbol.children].slice(0, 9).forEach((orig, idx) => {
    const p = orig.cloneNode(true);
    if (idx < 6) p.setAttribute('fill', '#FFA904');
    else if (idx === 6) p.setAttribute('fill', '#0F92CC');
    else p.setAttribute('fill', '#14C187');
    crest.append(p);
  });
}

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(x, hi));
const lerp = (a, b, f) => a + (b - a) * f;
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t) => Math.sin(t * Math.PI / 2);
const r2 = (n) => Math.round(n * 100) / 100;

// Quantized attribute cache eliminates redundant DOM attribute mutations at 60 FPS
const attrCache = new WeakMap();
const attr = (node, key, value) => {
  const next = String(value);
  let map = attrCache.get(node);
  if (!map) {
    map = new Map();
    attrCache.set(node, map);
  }
  if (map.get(key) !== next) {
    map.set(key, next);
    node.setAttribute(key, next);
  }
};
const move = (node, transform) => attr(node, 'transform', transform);
const show = (node, alpha) => attr(node, 'opacity', r2(clamp(alpha)));

const pi = Math.PI;
const px = (n) => `${r2(n)}px`;
const small = matchMedia('(max-width:860px)');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');

let layout;
let frame;
let epoch;
let elapsed = 0;
let idleTime = 0;
let atRest = false;
let inSight = false;
let clipActive = true;
const arrival = 4.12;

// Interactive Presenter Focus & Smooth Gaze Interpolation
let activeHoverKey = null;
let currentAction = IDLE_PROMPTS[0].action;
let activeIdleIdx = 0;
let targetGazeX = 0;
let targetGazeY = 0;
let smoothGazeX = 0;
let smoothGazeY = 0;
let waveBoost = 0;

function applyPrompt(prompt) {
  if (!prompt) return;
  if (kickerEl.textContent !== prompt.kicker) kickerEl.textContent = prompt.kicker;
  if (headlineTxtEl.textContent !== prompt.headline) headlineTxtEl.textContent = prompt.headline;
  currentAction = prompt.action;
}

function setHoverFocus(key) {
  if (activeHoverKey === key) return;
  activeHoverKey = key;
  if (key && HOVER_PROMPTS[key]) {
    const p = HOVER_PROMPTS[key];
    applyPrompt(p);
    targetGazeX = p.gaze[0];
    targetGazeY = p.gaze[1];
    waveBoost = 1.0;
  } else {
    targetGazeX = 0;
    targetGazeY = 0;
    applyPrompt(IDLE_PROMPTS[activeIdleIdx % IDLE_PROMPTS.length]);
  }
}

const limbs = [];
function svg(tag, props, parent) {
  const node = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(props)) attr(node, k, v);
  parent.append(node);
  return node;
}

for (const side of [-1, 1]) {
  for (const leg of [true, false]) {
    const group = svg('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, get('.limbs'));
    const strokes = [
      ['#133858', 26, 3, 0.27],
      ['#426686', 24, 0, 1],
      ['#b8d3e6', 19, 0, 1],
      ['#ffffff', 14, -1.7, 1],
    ].map(([stroke, width, dy, opacity]) =>
      svg('path', { stroke, 'stroke-width': width, opacity, transform: `translate(0 ${dy})` }, group)
    );
    const end = svg('g', {}, get('.extremities'));
    const glove = svg('use', { href: leg ? '#sun-kicks' : '#sun-mitt' }, end);
    const pose = leg ? null : svg('use', { href: side < 0 ? '#sun-finger' : '#sun-brace' }, end);
    limbs.push({ side, leg, strokes, end, glove, pose });
  }
}

// Lightweight map-label obstacle nudge (runs only once per layout/resize, zero Range allocations)
let captionFrame;
const shifted = new Set();
function restoreNames() {
  cancelAnimationFrame(captionFrame);
  for (const name of shifted) name.style.removeProperty('translate');
  shifted.clear();
}

function clearCaptions() {
  restoreNames();
  if (!inSight || !layout) return;
  const { bx, by, bw, bh, x, y, d, compact } = layout;
  const org = compact ? { left: 0, top: 0 } : dock.getBoundingClientRect();
  const obstacle = (l, t, w, h) => ({ left: org.left + l, top: org.top + t, right: org.left + l + w, bottom: org.top + t + h });
  const obstacles = [
    obstacle(bx, by, bw, bh),
    obstacle(x - d * 0.98, y - d * (compact ? 0.55 : 1), d * 1.7, d * (compact ? 1.38 : 2.33)),
  ];
  const overlaps = (a, b) => a.left < b.right + 3 && a.right + 3 > b.left && a.top < b.bottom + 3 && a.bottom + 3 > b.top;
  const names = [];
  for (const el of document.querySelectorAll('#atlas-places .geo-name')) {
    if (el.style.visibility === 'hidden' || !el.offsetWidth) continue;
    names.push({ el, box: el.getBoundingClientRect() });
  }
  for (const name of names) {
    const box = name.box;
    if (!obstacles.some((zone) => overlaps(zone, box))) continue;
    const top = Math.min(...obstacles.filter((zone) => overlaps(zone, box)).map((z) => z.top));
    const dy = Math.floor(top - box.bottom - 6);
    for (const dx of [0, -15, 15, -32, 32, -55, 55]) {
      const moved = new DOMRect(box.x + dx, box.y + dy, box.width, box.height);
      if (
        moved.x < 3 ||
        moved.right > innerWidth - 3 ||
        obstacles.some((z) => overlaps(z, moved)) ||
        names.some((item) => item !== name && overlaps(item.box, moved))
      ) continue;
      name.el.style.translate = `${px(dx)} ${px(dy)}`;
      name.box = moved;
      shifted.add(name.el);
      break;
    }
  }
}

function measure() {
  if (!dock || !menu || !logo) return;
  const compact = small.matches;
  const parent = compact ? document.body : dock;
  if (layer.parentElement !== parent) parent.append(layer);
  layer.toggleAttribute('data-compact', compact);
  const baseEl = compact ? miniLogo : logo;
  if (!baseEl) return;
  const base = baseEl.getBoundingClientRect();
  const origin = compact ? { left: 0, top: 0 } : dock.getBoundingClientRect();
  const unit = Math.min(base.width / 1595, base.height / 242);
  const sx = base.left + base.width / 2 - origin.left + (239.38 - 912.5) * unit;
  const sy = base.top + base.height / 2 - origin.top + (247.56 - 243) * unit;
  const d0 = 232.2 * unit;
  if (d0 <= 0) return;

  art.style.cssText = 'left:0;top:0;width:100%;height:100%;overflow:visible;';
  const cut = r2(d0 * 0.502);
  attr(
    mask,
    'd',
    `M-1400 -1400h4200v4200h-4200Z M${r2(sx - cut)} ${r2(sy)}a${cut} ${cut} 0 1 1 ${r2(2 * cut)} 0a${cut} ${cut} 0 1 1 ${r2(-2 * cut)} 0Z`
  );

  let x, y, d, bw, bh, bx, by, perch, footY;
  menu.classList.remove('has-perch');
  if (!compact) {
    const row = menu.getBoundingClientRect();
    const left = row.left - origin.left;
    const top = row.top - origin.top;
    d = clamp(d0 * 1.065, 58, 114);
    if (innerHeight < 490) d = Math.min(53, d);
    x = left - 0.61 * d;
    y = top - 0.513 * d;
    bw = clamp(d * 2.58, 206, 268);
    bh = clamp(d * 0.64, 54, 66);
    bx = x - 0.72 * d - bw * 0.5;
    by = y - 1.02 * d - bh;
    footY = clamp(90 + (232 * row.height) / d, 198, 251);
    perch = 1.185 * d;
    if (menu.firstElementChild) {
      const padding = parseFloat(getComputedStyle(menu.firstElementChild).paddingLeft) || 12;
      menu.style.setProperty('--perch-pad', px(padding));
      menu.classList.add('has-perch');
    }
  } else {
    const row = strip ? strip.getBoundingClientRect() : { height: 0, top: innerHeight };
    const mobileRow = row.height > 0;
    d = mobileRow ? clamp(innerWidth * 0.124, 42, 58) : clamp(innerHeight * 0.103, 42, 64);
    x = innerWidth - 0.94 * d - 14;
    y = (mobileRow ? row.top - 7 : innerHeight - d * 0.51 - 10) - 0.52 * d;
    bw = clamp(innerWidth * 0.52, 178, 214);
    bh = mobileRow ? 48 : 52;
    bx = x - 0.98 * d - bw;
    by = mobileRow ? row.top - bh - 6 : y - bh * 0.56;
    footY = mobileRow ? 156 : 174;
  }

  bx = clamp(bx, 6 - origin.left, innerWidth - bw - 6 - origin.left);
  by = Math.max(by, 6 - origin.top);
  const font = clamp(bw / (compact ? 14.2 : 17.6), 11.5, 14.8);
  Object.assign(bubble.style, { width: px(bw), minHeight: px(bh), left: px(bx), top: px(by), fontSize: px(font) });
  const hit = Math.max(44, d);
  Object.assign(replay.style, { width: px(hit), height: px(hit), left: px(x), top: px(y) });

  layout = { sx, sy, x, y, d0, d, bw, bh, bx, by, compact, perch, footY };
  if (inSight) poseAt(elapsed, idleTime);
  cancelAnimationFrame(captionFrame);
  captionFrame = requestAnimationFrame(clearCaptions);
}

function poseAt(t, rest = 0) {
  if (!layout) return;
  const { sx, sy, x, y, d0, d, compact } = layout;

  // CRITICAL 60 FPS OPTIMIZATION: Detach full-area SVG clipPath as soon as Słoneczko peels free of the crest (t >= 1.44s)!
  const needClip = t < 1.44;
  if (needClip !== clipActive) {
    clipActive = needClip;
    if (needClip) clipWrap.setAttribute('clip-path', 'url(#sun-behind)');
    else clipWrap.removeAttribute('clip-path');
  }

  if (!compact) {
    const extension = px(layout.perch * smooth(t, 0.92, 1.72));
    if (menu.style.getPropertyValue('--perch') !== extension) menu.style.setProperty('--perch', extension);
  }

  // Smoothly decay excitement wave boost & interpolate eye gaze at 60 FPS
  waveBoost *= 0.93;
  smoothGazeX += (targetGazeX - smoothGazeX) * 0.14;
  smoothGazeY += (targetGazeY - smoothGazeY) * 0.14;

  // Gentle idle prompt rotation every 8.5s when visitor isn't hovering a specific place
  if (atRest && !activeHoverKey) {
    const nextIdx = Math.floor(rest / 8.5) % IDLE_PROMPTS.length;
    if (nextIdx !== activeIdleIdx) {
      activeIdleIdx = nextIdx;
      applyPrompt(IDLE_PROMPTS[activeIdleIdx]);
    }
  }

  const turn = smooth(t, 0.72, 1.81);
  const fold = pi * turn;
  const axis = Math.cos(fold);
  const depth = Math.sin(fold);
  const land = clamp((t - 2.03) / 0.94);
  const stand = smooth(t, 1.38, 1.87);
  const prepare = smooth(t, 1.80, 2.025) * (1 - smooth(t, 2.025, 2.23));
  const recoil = t < 2.97 ? 0 : Math.sin((t - 2.97) * 19) * Math.exp(-(t - 2.97) * 6.8);
  const arc = 4 * land * (1 - land);
  const raise = smooth(t, 3.01, 3.56);
  const settle = smooth(t, 2.40, 3.055);
  const stretch = smooth(t, 0.08, 0.66);
  const look = smooth(t, 1.38, 1.82);
  const nod = quiet.matches ? 0 : Math.sin(rest * 1.85);
  const breath = quiet.matches ? 0 : Math.sin(rest * 2.15) * 0.014 * settle;

  const flipDir = compact ? 1 : -1;
  const hinge = sx + flipDir * d0 * 0.5 * (1 - axis);
  const launchX = sx + flipDir * d0 * 1.16;
  const launchY = compact ? sy + d0 * 1.55 : y - d * 0.485;
  const dNow = lerp(d0, d, smooth(t, 1.52, 2.91));
  const leafX = lerp(hinge, launchX, stand);
  const leafY = lerp(sy, launchY, stand);
  const cx = lerp(leafX, x, smooth(land, 0, 1)) + flipDir * arc * d * (compact ? 0.22 : 0.78);
  const cy =
    lerp(leafY, y, compact ? land * land : land) -
    depth * 0.065 * d0 +
    prepare * d * 0.142 +
    recoil * 0.154 * d -
    arc * (compact ? d * 0.42 : d * 1.25) +
    (compact ? 0 : settle * d * 0.04) -
    breath * d * 1.6;
  const tilt =
    (compact ? -1 : 1) * (-7 * stand * (1 - land) + 13 * arc - 5 * recoil) +
    raise * (-2 + nod * 1.05 + smoothGazeX * 3.5);
  const size = dNow / 232;

  const foreshorten = 1 / (1 + depth * 0.21);
  const spread = -axis;
  const flat = Math.max(0.026, Math.abs(axis));
  const kick = Math.sin(land * pi);
  const bodyX = (flat + 0.04 * depth) * foreshorten * (1 - breath * 0.4);
  const bodyY = foreshorten * (1 - prepare * 0.053 - 0.058 * recoil + 0.024 * kick + breath);
  const poseAngle = tilt * 0.35;

  move(puppet, `translate(${r2(cx)} ${r2(cy)}) scale(${r2(size)}) rotate(${r2(poseAngle)})`);
  move(coin, `scale(${r2(bodyX)} ${r2(bodyY)}) rotate(${r2(tilt - poseAngle)})`);
  show(coin, smooth(t, 1.11, 1.27));
  show(face, look);

  const introGaze = Math.sin(pi * smooth(t, 3.02, 4.14));
  const fx = -4 * introGaze + smoothGazeX * 5.2;
  const fy = -2.2 * introGaze + smoothGazeY * 3.6;
  move(face, `translate(${r2(fx)} ${r2(fy)})`);

  // Sparkling pupil tracking + expressive eyebrows
  const pxOff = r2(smoothGazeX * 2.4);
  const pyOff = r2(smoothGazeY * 2.0);
  for (const pg of pupilGroups) move(pg, `translate(${pxOff} ${pyOff})`);
  const browLift = r2(-1.8 * raise - 2.6 * waveBoost + Math.sin(rest * 1.85) * 0.7 * settle);
  move(brows, `translate(0 ${browLift})`);

  const blink = (time, at) => 1 - smooth(Math.abs(time - at), 0, 0.082);
  const lid = quiet.matches
    ? 0
    : Math.max(blink(t, 1.91), blink(t, 3.08), blink(rest % 5.4, 2.05), blink(rest % 11.2, 7.9));
  move(eyes, `translate(0 -19) scale(1 ${r2(1 - 0.95 * lid)}) translate(0 19)`);

  const lift = clamp((y - cy) / d);
  show(shade, smooth(t, 1.47, 1.88) * (1 - lift * 0.89));
  move(shade, `translate(${r2(cx + 1)} ${r2(y + 0.52 * d)}) scale(${r2(((1 - lift * 0.46) * d) / 232)})`);

  for (const { side: s, leg, strokes, end, glove, pose } of limbs) {
    const progress = smooth(t, leg ? 0.31 + (s === 1 ? 0.06 : 0) : 0.08 + (s === -1 ? 0.075 : 0), leg ? 0.79 : 0.60);
    const flip = s * spread;
    const center = flip * foreshorten;
    const ax = r2((leg ? 35 : 103) * center);
    const ay = r2((leg ? 104 : -17) * bodyY);
    let ex, ey, hx, hy, rot;
    let endScale = 1;
    let change = 0;
    const oscillate = Math.sin(rest * 2.35 + (s === -1 ? 0 : 2.4));

    if (leg) {
      const step = clamp(stand - prepare * 0.38);
      const walking = 10 * Math.sin(fold) * s;
      const seatedFoot = layout.footY + (compact ? 0 : s < 0 ? -10 : 3);
      const forward = quiet.matches ? 0 : oscillate * settle;
      ex = flip * (39 + step * 7 + prepare * 29 + kick * 42 + settle * (compact ? 12 : 35));
      ey = ay + lerp(31, 43, step) - kick * 24 - settle * 28;
      hx = flip * (48 + Math.sin(land * pi) * 65 + prepare * 12 + forward * 10) - depth * 8;
      hy = lerp(
        176 + walking + step * 9 - prepare * 24 - kick * (s < 0 ? 73 : 39),
        seatedFoot + forward * (compact ? 4.5 : 8.5),
        settle
      );
      if (!compact && t < 1.38) hy = Math.min(hy, (y + 0.51 * d - cy) / size - 42);
      rot = flip * (6 + kick * (s < 0 ? 42 : 19) + forward * 9 + settle * (s < 0 ? 7 : 1)) + depth * 22;
      endScale = (compact ? 0.8 : 1) * (1 + settle * 0.1);
    } else {
      const moving = Math.sin(pi * stretch) * 0.9;
      const tucked = (s > 0 ? 1 : 0) * smooth(t, 1.62, 2.06);
      const unfurl = smooth(t, 0.43, 0.80);
      const towardsWord = flip > 0 && !compact && turn < 0.5;
      ex = flip * (151 + moving * 12 + kick * 20);
      ey = 30 - prepare * 12 - 85 * kick;
      hx = flip * (towardsWord ? 159 : 183) + depth * 24;
      hy = lerp(25, 70, unfurl) - kick * 153 + prepare * 20 + tucked * 2;
      rot = -flip * (140 - 99 * kick);

      if (s === -1) {
        const point = raise;
        const gestureWave = quiet.matches ? 0 : Math.sin(rest * 2.4) * 3.8 + Math.sin(rest * 8.5) * 9.0 * waveBoost;
        ex = lerp(ex, -173, point);
        ey = lerp(ey, compact ? 42 : 6, point);
        hx = lerp(hx, compact ? -157 : -191 + gestureWave * 0.45, point);
        hy = lerp(hy, (compact ? 46 : -96) + gestureWave, point);
        rot = lerp(rot, (compact ? -42 : -10) + gestureWave * 0.7, point);
        change = smooth(t, 3.12, 3.31);
      } else {
        const restHand = smooth(t, 2.45, 3.01);
        ex = lerp(ex, 150, restHand);
        ey = lerp(ey, 25, restHand);
        hx = lerp(hx, 126, restHand);
        hy = lerp(hy, compact ? 104 : 96, restHand);
        rot = lerp(rot, 0, restHand);
        change = smooth(t, 2.58, 2.8);
      }
    }

    const grip = leg ? 0 : change * (s > 0 ? 17 : 0);
    const gx = r2(lerp(ax, hx, progress));
    const gy = r2(lerp(ay, hy, progress));
    const elbowX = r2(lerp(ax, ex, progress));
    const elbowY = r2(lerp(ay, ey, progress));
    const line = `M${ax} ${ay} Q${elbowX} ${elbowY} ${gx} ${r2(gy - grip)}`;
    show(strokes[0].parentNode, smooth(progress, 0, 0.14));
    show(end, smooth(progress, 0.015, 0.15));
    for (const path of strokes) attr(path, 'd', line);
    const handSize = Math.max(0.001, endScale * ease(progress));
    const handX = leg ? flip : s === -1 ? -flip : flip;
    move(end, `translate(${gx} ${gy}) rotate(${r2(rot)}) scale(${r2(handX * handSize)} ${r2(handSize)})`);
    if (!leg) {
      const extended = change > 0.5;
      attr(glove, 'display', extended ? 'none' : 'inline');
      attr(pose, 'display', extended ? 'inline' : 'none');
      const current = extended ? pose : glove;
      move(current, `scale(${r2(Math.max(0.06, Math.abs(1 - 2 * change)))} 1)`);
    }
  }

  const speech = smooth(t, 3.44, 3.91);
  const pop = t < 3.52 ? 0 : Math.sin((t - 3.52) * 13) * Math.exp(-(t - 3.52) * 4);
  bubble.hidden = t < 3.445;
  replay.hidden = t < 3.77;
  if (!bubble.hidden) {
    bubble.style.opacity = String(r2(Math.min(1, speech * 3.3)));
    if (t < arrival) {
      bubble.style.transform = `rotate(${r2((1 - speech) * 6 - pop * 4)}deg) scale(${r2(0.42 + speech * 0.58 + pop * 0.12)})`;
    } else if (waveBoost > 0.05) {
      bubble.style.transform = `translateY(${r2(-2.2 * waveBoost)}px)`;
    } else {
      bubble.style.transform = 'none';
    }
  }
}

const calDlg = document.getElementById('calendar-dialog');
const lbDlg = document.getElementById('lightbox-dialog');
const canShow = () =>
  document.body.classList.contains('model-ready') &&
  !document.body.matches('.intro-active,.is-cat-open,.is-subpage-open,.is-zoomed,.is-diving,.is-cal-open') &&
  !document.hidden &&
  !calDlg?.open &&
  !lbDlg?.open;

// True 60 FPS VSync Loop (Zero 25 FPS stutter!)
const beats = [0.66, 1.34, 1.82, 2.52, 3.015, 3.56, arrival];
function tick(now) {
  if (!inSight || quiet.matches) return;
  frame = requestAnimationFrame(tick);
  if (epoch === undefined) epoch = now;
  let seconds = Math.max(0, (now - epoch) / 1000);
  if (!atRest && seconds - elapsed > 0.18) {
    const next = beats.find((time) => time > elapsed + 0.05);
    if (next && seconds > next) {
      epoch += (seconds - next) * 1000;
      seconds = next;
    }
  }
  elapsed = Math.min(arrival, seconds);
  idleTime = Math.max(0, seconds - arrival);
  if (!atRest && seconds >= arrival) atRest = true;
  poseAt(elapsed, idleTime);
}

function play(skip = false) {
  cancelAnimationFrame(frame);
  elapsed = skip || quiet.matches ? arrival : 0;
  idleTime = 0;
  epoch = performance.now() + (elapsed ? -1000 * elapsed : 260);
  atRest = elapsed === arrival;
  if (inSight) poseAt(elapsed, 0);
  if (inSight && !quiet.matches) frame = requestAnimationFrame(tick);
}

let seen = false;
function refresh() {
  const next = canShow();
  if (inSight === next) return;
  inSight = next;
  layer.hidden = !next;
  if (!next) {
    cancelAnimationFrame(frame);
    restoreNames();
    return;
  }
  measure();
  play(seen);
  seen = true;
}

let pending;
function reflow() {
  cancelAnimationFrame(pending);
  pending = requestAnimationFrame(() => {
    if (inSight) measure();
  });
}

function repeat(event) {
  if (!inSight || quiet.matches) return;
  event.preventDefault();
  event.stopPropagation();
  activeHoverKey = null;
  activeIdleIdx = (activeIdleIdx + 1) % IDLE_PROMPTS.length;
  applyPrompt(IDLE_PROMPTS[activeIdleIdx]);
  play();
}

replay.addEventListener('click', repeat);

bubble.addEventListener('click', (event) => {
  event.stopPropagation();
  const act = currentAction || IDLE_PROMPTS[0].action;
  if (act.type === 'loc') {
    const pin = document.querySelector(`.map-pin[data-id="${act.id}"], .port-charter-pin[data-id="${act.id}"]`);
    if (pin) {
      pin.click();
      return;
    }
  } else if (act.type === 'calendar') {
    const calBtn = document.getElementById('btn-open-calendar');
    if (calBtn) {
      calBtn.click();
      return;
    }
  }
  const catBtn = menu?.querySelector(`[data-cat="${act.id || 'apartamenty'}"]`) || menu?.querySelector('[data-cat="apartamenty"]');
  catBtn?.click();
  document.querySelector('#cat-back-btn')?.focus({ preventScroll: true });
});

for (const button of [document.getElementById('brand-corner-logo-btn'), document.getElementById('brand-btn')]) {
  button?.addEventListener(
    'click',
    (e) => {
      if ((window.__mazuryDiagnostics?.().zoom ?? 1) <= 1.015) repeat(e);
    },
    { capture: true }
  );
}

// Wire Live Hover Reactions from 3D Map Locations & 5 Category Buttons
window.addEventListener('mh:presenter-focus', (e) => {
  const id = e.detail?.id;
  setHoverFocus(id ? `loc:${id}` : null);
});

document.addEventListener(
  'pointerover',
  (e) => {
    if (!inSight) return;
    const pin = e.target.closest?.('.map-pin[data-id], .port-charter-pin[data-id]');
    if (pin) {
      setHoverFocus(`loc:${pin.dataset.id}`);
      return;
    }
    const cat = e.target.closest?.('#cloud-cat-menu [data-cat]');
    if (cat) {
      setHoverFocus(`cat:${cat.dataset.cat}`);
    }
  },
  { passive: true }
);

document.addEventListener(
  'pointerout',
  (e) => {
    if (!inSight || !activeHoverKey) return;
    const fromPin = e.target.closest?.('.map-pin[data-id], .port-charter-pin[data-id], #cloud-cat-menu [data-cat]');
    if (fromPin && !fromPin.contains(e.relatedTarget)) {
      setHoverFocus(null);
    }
  },
  { passive: true }
);

// Targeted observers only (ZERO subtree:true on document.body!)
new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
if (calDlg) new MutationObserver(refresh).observe(calDlg, { attributes: true, attributeFilter: ['open'] });
if (lbDlg) new MutationObserver(refresh).observe(lbDlg, { attributes: true, attributeFilter: ['open'] });

window.addEventListener('resize', reflow, { passive: true });
document.addEventListener('visibilitychange', refresh);
quiet.addEventListener('change', () => play(quiet.matches));
document.fonts.ready.then(reflow);
refresh();
