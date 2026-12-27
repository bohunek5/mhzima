// MAZURY.holiday • 3D Sculpted "Holidyka" Mascot Presenter (60 FPS, Living Blazing Sun Corona, Direct Downward Hop!)
const dock = document.getElementById('brand-corner-btn');
const menu = document.getElementById('cloud-cat-menu');
const logo = document.querySelector('.brand-corner-svg');
const miniLogo = document.querySelector('#brand-btn .brand-full-svg');
const strip = document.getElementById('mobile-loc-bar');
const ns = 'http://www.w3.org/2000/svg';

const HOVER_PROMPTS = {
  'loc:stranda':       { gaze: [-0.35, -0.55] },
  'loc:stillo':        { gaze: [-0.22, -0.45] },
  'loc:kisajno':       { gaze: [0.08, -0.62] },
  'loc:fuleda':        { gaze: [-0.62, -0.58] },
  'loc:skorupki':      { gaze: [-0.58, -0.25] },
  'loc:mikolajki':     { gaze: [-0.68, -0.05] },
  'cat:apartamenty':   { gaze: [0.22, 0.32] },
  'cat:domki':         { gaze: [0.36, 0.32] },
  'cat:pokoje':        { gaze: [0.48, 0.32] },
  'cat:czarter':       { gaze: [0.60, 0.32] },
  'cat:atrakcje':      { gaze: [0.72, 0.32] },
};

// Build 12 sculpted golden-amber solar corona rays ("słoneczko dookoła niego się ma palić jak już ożyje")
const CORONA_RAY_COUNT = 12;
const coronaRaysMarkup = Array.from({ length: CORONA_RAY_COUNT }, (_, i) => {
  const ang = i * (360 / CORONA_RAY_COUNT);
  const major = i % 2 === 0;
  const d = major
    ? 'M -16 -116 Q -6 -156 0 -182 Q 6 -156 16 -116 Q 0 -123 -16 -116 Z'
    : 'M -11 -117 Q -4 -144 0 -162 Q 4 -144 11 -117 Q 0 -121 -11 -117 Z';
  return `<g class="corona-ray-wrap" transform="rotate(${ang})"><path class="corona-ray ${major ? 'is-major' : 'is-minor'}" d="${d}" fill="url(#hol-ray-grad)" stroke="#ff7b00" stroke-width="1.3" stroke-linejoin="round"/></g>`;
}).join('');

const coronaSparksMarkup = Array.from({ length: 8 }, (_, i) => {
  const ang = i * 45 + 22.5;
  return `<circle class="corona-spark" data-ang="${ang}" cx="0" cy="-168" r="${i % 2 === 0 ? 4.8 : 3.6}" fill="#ffb703" stroke="#ff6f00" stroke-width="1"/>`;
}).join('');

const layer = document.createElement('div');
layer.className = 'mh-sun-stage';
layer.hidden = true;
layer.innerHTML = `
<svg class="sun-art" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
   <radialGradient id="sun-aura" cx="50%" cy="48%" r="50%">
     <stop offset="0%" stop-color="#ffe047" stop-opacity=".94"/>
     <stop offset="42%" stop-color="#ff9e00" stop-opacity=".62"/>
     <stop offset="74%" stop-color="#ff6d00" stop-opacity=".26"/>
     <stop offset="100%" stop-color="#ff5500" stop-opacity="0"/>
   </radialGradient>
   <linearGradient id="hol-ray-grad" x1="0.5" y1="1" x2="0.5" y2="0">
     <stop offset="0%" stop-color="#ff6a00" stop-opacity=".98"/>
     <stop offset="46%" stop-color="#ffb000" stop-opacity=".96"/>
     <stop offset="100%" stop-color="#ffe45e" stop-opacity=".94"/>
   </linearGradient>
   <!-- True 3D Extruded Medallion Cylinder Side Wall (Gold -> Pearl -> Ocean Blue 3D Rim!) -->
   <linearGradient id="hol-3d-cylinder" x1="0.1" y1="0" x2="0.9" y2="1">
     <stop offset="0%" stop-color="#ffe169"/>
     <stop offset="28%" stop-color="#f59e0b"/>
     <stop offset="56%" stop-color="#e5f2fa"/>
     <stop offset="82%" stop-color="#0f8fc7"/>
     <stop offset="100%" stop-color="#0c6b97"/>
   </linearGradient>
   <!-- Convex 3D Porcelain Sphere Lighting (Top-Left Key Light -> Warm Ivory -> Cool Bottom-Right Rim AO) -->
   <radialGradient id="hol-3d-dome" cx="34%" cy="26%" r="74%">
     <stop offset="0%" stop-color="#ffffff"/>
     <stop offset="54%" stop-color="#fcfdff"/>
     <stop offset="82%" stop-color="#e6f2fa"/>
     <stop offset="100%" stop-color="#bfd7ea"/>
   </radialGradient>
   <linearGradient id="hol-3d-bevel" x1="0.18" y1="0.06" x2="0.84" y2="0.94">
     <stop offset="0%" stop-color="#ffffff"/>
     <stop offset="45%" stop-color="#fff5d6"/>
     <stop offset="78%" stop-color="#9ec5df"/>
     <stop offset="100%" stop-color="#5d89ab"/>
   </linearGradient>
   <linearGradient id="sun-glint" x1="0.22" y1="0" x2="0.58" y2="0.95">
     <stop offset="0%" stop-color="#ffffff" stop-opacity=".78"/>
     <stop offset="24%" stop-color="#fff5c0" stop-opacity=".28"/>
     <stop offset="52%" stop-color="#ffffff" stop-opacity="0"/>
     <stop offset="100%" stop-color="#053954" stop-opacity=".14"/>
   </linearGradient>
   <radialGradient id="hol-iris-grad" cx="44%" cy="62%" r="60%">
     <stop offset="0%" stop-color="#1171a8"/>
     <stop offset="52%" stop-color="#073554"/>
     <stop offset="100%" stop-color="#04192a"/>
   </radialGradient>
   <radialGradient id="hol-cheek-grad" cx="50%" cy="50%" r="50%">
     <stop offset="0%" stop-color="#ff7e5f" stop-opacity=".66"/>
     <stop offset="65%" stop-color="#ff9d7d" stop-opacity=".28"/>
     <stop offset="100%" stop-color="#ff9d7d" stop-opacity="0"/>
   </radialGradient>
   <radialGradient id="sun-glove" cx="30%" cy="20%" r="80%">
     <stop offset="0%" stop-color="#ffffff"/>
     <stop offset="58%" stop-color="#f7fbff"/>
     <stop offset="84%" stop-color="#d7eaf7"/>
     <stop offset="100%" stop-color="#9abbd6"/>
   </radialGradient>
   <linearGradient id="sun-shoe" x1=".2" y1=".06" x2=".68" y2="1">
     <stop offset="0%" stop-color="#ffffff"/>
     <stop offset="44%" stop-color="#f2f9ff"/>
     <stop offset="82%" stop-color="#cde2f2"/>
     <stop offset="100%" stop-color="#8fb2cd"/>
   </linearGradient>
   <radialGradient id="sun-shade">
     <stop offset="0%" stop-color="#072238" stop-opacity=".54"/>
     <stop offset="56%" stop-color="#072238" stop-opacity=".22"/>
     <stop offset="100%" stop-color="#072238" stop-opacity="0"/>
   </radialGradient>
   <clipPath id="sun-behind"><path clip-rule="evenodd" /></clipPath>

   <!-- 3D Sculpted Sneaker with Cushion Midsole & Brand Stripes -->
   <g id="sun-kicks" stroke-linejoin="round" stroke-linecap="round">
     <ellipse cx="10" cy="39" rx="34" ry="7" fill="#072338" opacity=".22"/>
     <path d="M-19 0 Q-16-9 -3-8L13-6 Q19-4 18 2L19 10C29 11 44 14 46 27Q49 40 35 42H-14Q-23 42-22 30Z" fill="#1d4d6e" stroke="#0f334d" stroke-width="3.6"/>
     <path d="M-20 1Q-16-8 -8-6Q5 2 17-5L20 8C32 9 44 14 45 26Q42 35 17 34H-21Z" fill="url(#sun-shoe)" stroke="#759bb8" stroke-width="2.4"/>
     <path d="M-22 28Q2 33 23 30Q40 29 45 24L46 32Q43 39 22 39L-14 38Q-23 38-22 28Z" fill="#ffffff" stroke="#6892ae" stroke-width="2.4"/>
     <path d="M-15 12Q-8 20 2 17L12 13Q1 26-11 24L-16 21Z" fill="#0f8fc7"/>
     <path d="M-13 21Q-5 27 7 24" fill="none" stroke="#19c38a" stroke-width="2.8"/>
     <circle cx="-11" cy="15" r="2.6" fill="#fab52b"/>
     <path d="M9 5l9-2M13 11l10-3" stroke="#7596b0" stroke-width="4.2"/>
     <path d="M9 4l9-2M13 10l10-3" stroke="#ffffff" stroke-width="2.5"/>
     <path d="M25 14q9 1 12 6" stroke="#ffffff" stroke-width="3.8" fill="none" opacity=".9"/>
   </g>

   <!-- 3D Cartoon Gloves -->
   <g id="sun-mitt" stroke-linecap="round" stroke-linejoin="round">
     <path d="M-17 0Q-26-12-24-29L-22-49Q-21-60-13-58Q-8-57-8-49L-8-62Q-7-72 0-71Q8-71 8-61L8-49Q11-62 18-61Q27-60 24-46L20-28Q30-41 37-36Q46-31 34-19L18 0Q0 10-17 0Z" fill="url(#sun-glove)" stroke="#2c5372" stroke-width="3.8"/>
     <path d="M-8-48v13M8-48l-2 14M20-28q-6 2-9 10" fill="none" stroke="#8cb0ca" stroke-width="2.8"/>
     <path d="M-17-48l-1 16" stroke="#ffffff" stroke-width="4.2"/>
     <path d="M-16-7Q0-3 15-8C25-10 27 5 17 8Q0 14-18 8C-26 5-26-10-16-7Z" fill="url(#sun-glove)" stroke="#3d6787" stroke-width="3"/>
   </g>
   <g id="sun-finger" stroke-linecap="round" stroke-linejoin="round">
     <path d="M-13 2C-16-11-34-22-33-36Q-33-45-24-45Q-25-55-15-55Q-15-64-6-64L-9-97C-10-115 10-117 12-100L16-55C24-65 33-59 31-50C27-31 25-18 16 0Q9 10-13 2Z" fill="url(#sun-glove)" stroke="#234966" stroke-width="4.0"/>
     <path d="M-25-45l12 5q9 3 12-6m-15-9 11 4q6 3 9-2m-11-11 8 3m16 6Q10-50 7-44C3-36 11-33 17-36" fill="none" stroke="#6e98b8" stroke-width="3.1"/>
     <path d="M-2-99l2 21M-25-35l6 10" stroke="#ffffff" stroke-width="4.5"/>
     <path d="M-17-8Q-4-3 16-9C26-11 28 4 18 8Q-1 15-18 8Q-28 4-23-4Z" fill="url(#sun-glove)" stroke="#3c6584" stroke-width="3.4"/>
   </g>
   <g id="sun-brace" stroke-linejoin="round" stroke-linejoin="round" stroke-linecap="round">
     <path d="M-14-14Q-15-26 1-27Q16-29 17-16L20-8Q36-7 39 5Q40 14 29 14Q23 19 14 15Q6 21-1 15Q-11 19-17 12Q-33 13-27 1Q-22-8-14-14Z" fill="url(#sun-glove)" stroke="#37607e" stroke-width="3.8"/>
     <path d="M-1 15q-4-6 1-11M14 15q-4-6 0-11M29 14q-1-8-6-10" fill="none" stroke="#7da2bf" stroke-width="2.8"/>
     <path d="M-14-29Q-3-24 13-31C23-34 25-20 17-16Q1-10-16-15C-25-18-22-31-14-29Z" fill="url(#sun-glove)" stroke="#4f7894" stroke-width="3.6"/>
   </g>
 </defs>
 <ellipse class="perch-shadow" fill="url(#sun-shade)" rx="168" ry="30"/>
 <g class="sun-clip-wrap" clip-path="url(#sun-behind)">
   <g class="puppet">
     <!-- LIVING BLAZING SOLAR CORONA ("słoneczko dookoła niego się ma palić jak już ożyje") -->
     <g class="solar-corona" opacity="0">
       <circle class="sun-glow-ring" r="184" fill="url(#sun-aura)"/>
       <g class="corona-rotor">${coronaRaysMarkup}</g>
       <g class="corona-sparks">${coronaSparksMarkup}</g>
     </g>

     <g class="limbs"></g>

     <!-- TRUE 3D SCULPTED MEDALLION BODY ("w 3D ma być te kółeczko, on też") -->
     <g class="coin">
       <!-- Soft 3D Ambient Drop Shadow Behind Medallion -->
       <circle class="coin-ao" cx="6" cy="11" r="121" fill="#0b2840" opacity=".28"/>
       <!-- Dynamic 3D Extruded Cylinder Rim (Shifts with 3D yaw turn to reveal physical thickness!) -->
       <circle class="coin-rim-back" cx="10" cy="5" r="121.5" fill="url(#hol-3d-cylinder)" stroke="#0e4f73" stroke-width="2.2"/>
       <circle class="coin-rim-mid" cx="5" cy="3" r="121" fill="url(#hol-3d-bevel)" stroke="#8ab4d0" stroke-width="1.8"/>
       <!-- Front Convex 3D Porcelain Sphere Face -->
       <circle r="120" fill="url(#hol-3d-dome)" stroke="#ffffff" stroke-width="3.2"/>
       <!-- Embossed Vivid Sun & Waves Crest -->
       <g class="sun-emblem-shadow" transform="translate(-239.38 -244.56)" opacity=".18"></g>
       <g class="sun-emblem" transform="translate(-239.38 -247.56)"></g>
       <!-- 3D Curved Top Studio Specular Crescent & Rim Glint -->
       <circle r="117" fill="url(#sun-glint)"/>
       <path d="M-86 -66 A106 106 0 0 1 82 -70 A98 86 0 0 0 -86 -66 Z" fill="#ffffff" opacity=".46"/>

       <!-- Expressive Pixar-Style 3D Cartoon Face -->
       <g class="expression">
         <g class="brows" fill="none" stroke="#062238" stroke-width="4.4" stroke-linecap="round">
           <path d="M-30 -38 Q-19 -46 -9 -39"/>
           <path d="M9 -39 Q19 -46 30 -38"/>
         </g>
         <ellipse cx="-37" cy="2" rx="12.5" ry="7.2" fill="url(#hol-cheek-grad)"/>
         <ellipse cx="37" cy="2" rx="12.5" ry="7.2" fill="url(#hol-cheek-grad)"/>
         <g class="eyes">
           <g transform="translate(-19.5 -19)">
             <ellipse cx="0" cy="1.5" rx="10.4" ry="15.2" fill="#082840" opacity=".16"/>
             <ellipse rx="9.6" ry="14.4" fill="#ffffff" stroke="#072438" stroke-width="2.2"/>
             <g class="pupils">
               <ellipse cx="0.4" cy="0.5" rx="6.8" ry="10.6" fill="url(#hol-iris-grad)"/>
               <ellipse cx="0.4" cy="0.5" rx="3.8" ry="6.2" fill="#031320"/>
               <circle cx="-2.4" cy="-4.8" r="3.4" fill="#ffffff"/>
               <circle cx="2.5" cy="4.4" r="1.6" fill="#9ee6ff" opacity=".95"/>
             </g>
           </g>
           <g transform="translate(19.5 -19)">
             <ellipse cx="0" cy="1.5" rx="10.4" ry="15.2" fill="#082840" opacity=".16"/>
             <ellipse rx="9.6" ry="14.4" fill="#ffffff" stroke="#072438" stroke-width="2.2"/>
             <g class="pupils">
               <ellipse cx="-0.4" cy="0.5" rx="6.8" ry="10.6" fill="url(#hol-iris-grad)"/>
               <ellipse cx="-0.4" cy="0.5" rx="3.8" ry="6.2" fill="#031320"/>
               <circle cx="-2.6" cy="-4.8" r="3.4" fill="#ffffff"/>
               <circle cx="2.3" cy="4.4" r="1.6" fill="#9ee6ff" opacity=".95"/>
             </g>
           </g>
         </g>
         <!-- Joyful 3D Cartoon Smile -->
         <path class="hol-mouth-bg" d="M-19 -2.5 Q0 4.5 19 -2.5 Q14.5 17 0 16.5 Q-14.5 17 -19 -2.5Z" stroke="#062238" stroke-width="2.5" fill="#072236" stroke-linejoin="round"/>
         <path d="M-14 -0.8 Q0 3.2 14 -0.8 Q11.5 3.6 0 3.8 Q-11.5 3.6 -14 -0.8Z" fill="#ffffff"/>
         <path d="M-10 9.8 Q0 3.4 10 9.2 Q0 16.8 -10 9.8Z" fill="#ff7657"/>
       </g>
     </g>
     <g class="extremities"></g>
   </g>
 </g>
</svg>
<button type="button" class="sun-replay" title="Powtórz ruch przewodnika Holidyka" aria-label="Powtórz ruch przewodnika Holidyka" hidden></button>`;

const get = (s) => layer.querySelector(s);
const art = get('.sun-art');
const clipWrap = get('.sun-clip-wrap');
const puppet = get('.puppet');
const solarCorona = get('.solar-corona');
const coronaRotor = get('.corona-rotor');
const coronaRays = [...layer.querySelectorAll('.corona-ray')];
const coronaSparks = [...layer.querySelectorAll('.corona-spark')];
const coin = get('.coin');
const coinRimBack = get('.coin-rim-back');
const coinRimMid = get('.coin-rim-mid');
const eyes = get('.eyes');
const brows = get('.brows');
const pupilGroups = [...layer.querySelectorAll('.pupils')];
const face = get('.expression');
const shade = get('.perch-shadow');
const replay = get('.sun-replay');
const mask = get('#sun-behind path');
const crest = get('.sun-emblem');
const crestShadow = get('.sun-emblem-shadow');

// Clone the 9 vivid crest paths + embossed 3D shadow copy
const srcSymbol = document.querySelector('#mh-full-logo-dark') || document.querySelector('#mh-full-logo');
if (srcSymbol) {
  [...srcSymbol.children].slice(0, 9).forEach((orig, idx) => {
    const p = orig.cloneNode(true);
    const sh = orig.cloneNode(true);
    if (idx < 6) {
      p.setAttribute('fill', '#FFB300');
      p.setAttribute('stroke', '#FFE57F');
      p.setAttribute('stroke-width', '1.4');
    } else if (idx === 6) {
      p.setAttribute('fill', '#0F95D1');
    } else {
      p.setAttribute('fill', '#13C48A');
    }
    sh.setAttribute('fill', '#08304b');
    crestShadow.append(sh);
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
const phoneSmall = matchMedia('(max-width:600px)');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');

let layout;
let frame;
let epoch;
let elapsed = 0;
let idleTime = 0;
let atRest = false;
let inSight = false;
let clipActive = true;
const arrival = 3.92;

let activeHoverKey = null;
let targetGazeX = 0;
let targetGazeY = 0;
let smoothGazeX = 0;
let smoothGazeY = 0;
let waveBoost = 0;

function setHoverFocus(key) {
  if (activeHoverKey === key) return;
  activeHoverKey = key;
  if (key && HOVER_PROMPTS[key]) {
    const p = HOVER_PROMPTS[key];
    targetGazeX = p.gaze[0];
    targetGazeY = p.gaze[1];
    waveBoost = 1.0;
  } else {
    targetGazeX = 0;
    targetGazeY = 0;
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
      ['#0e304c', 26, 3.2, 0.30],
      ['#365d7d', 24, 0, 1],
      ['#c2dcf0', 19, 0, 1],
      ['#ffffff', 13.5, -1.8, 1],
    ].map(([stroke, width, dy, opacity]) =>
      svg('path', { stroke, 'stroke-width': width, opacity, transform: `translate(0 ${dy})` }, group)
    );
    const end = svg('g', {}, get('.extremities'));
    const glove = svg('use', { href: leg ? '#sun-kicks' : '#sun-mitt' }, end);
    const pose = leg ? null : svg('use', { href: side < 0 ? '#sun-finger' : '#sun-brace' }, end);
    limbs.push({ side, leg, strokes, end, glove, pose });
  }
}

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
  const { x, y, d, compact } = layout;
  const org = compact ? { left: 0, top: 0 } : dock.getBoundingClientRect();
  const obstacle = (l, t, w, h) => ({ left: org.left + l, top: org.top + t, right: org.left + l + w, bottom: org.top + t + h });
  const obstacles = [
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
  if (!dock || !menu || !logo || phoneSmall.matches) return;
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

  let x, y, d, perch, footY;
  menu.classList.remove('has-perch');
  if (!compact) {
    const row = menu.getBoundingClientRect();
    const left = row.left - origin.left;
    const top = row.top - origin.top;
    d = clamp(d0 * 1.075, 60, 116);
    if (innerHeight < 490) d = Math.min(54, d);
    x = left - 0.60 * d;
    y = top - 0.495 * d;
    footY = clamp(90 + (232 * row.height) / d, 198, 248);
    perch = 1.18 * d;
    if (menu.firstElementChild) {
      const padding = parseFloat(getComputedStyle(menu.firstElementChild).paddingLeft) || 12;
      menu.style.setProperty('--perch-pad', px(padding));
      menu.classList.add('has-perch');
    }
  } else {
    // Tablet Portrait (601–860px): drop straight down below the top-left logo — ZERO cross-screen wind drift to the right!
    d = clamp(d0 * 1.25, 48, 66);
    x = Math.max(d * 0.9, sx + d * 0.28);
    y = sy + d * 1.65;
    footY = 176;
  }

  const hit = Math.max(44, d);
  Object.assign(replay.style, { width: px(hit), height: px(hit), left: px(x), top: px(y) });

  layout = { sx, sy, x, y, d0, d, compact, perch, footY };
  if (inSight) poseAt(elapsed, idleTime);
  cancelAnimationFrame(captionFrame);
  captionFrame = requestAnimationFrame(clearCaptions);
}

function poseAt(t, rest = 0) {
  if (!layout) return;
  const { sx, sy, x, y, d0, d, compact } = layout;

  const needClip = t < 1.38;
  if (needClip !== clipActive) {
    clipActive = needClip;
    if (needClip) clipWrap.setAttribute('clip-path', 'url(#sun-behind)');
    else clipWrap.removeAttribute('clip-path');
  }

  if (!compact) {
    const extension = px(layout.perch * smooth(t, 0.90, 1.65));
    if (menu.style.getPropertyValue('--perch') !== extension) menu.style.setProperty('--perch', extension);
  }

  waveBoost *= 0.93;
  smoothGazeX += (targetGazeX - smoothGazeX) * 0.14;
  smoothGazeY += (targetGazeY - smoothGazeY) * 0.14;

  // 3D Awakening & Turn in-place inside the crest, then ONE clean direct diagonal-down jump ("w skos i w dół" — ZERO sideways wind-drift parabola!)
  const turn = smooth(t, 0.68, 1.68);
  const fold = pi * turn;
  const axis = Math.cos(fold);
  const depth = Math.sin(fold);

  const crouch = smooth(t, 1.66, 1.88) * (1 - smooth(t, 1.88, 2.04));
  const jumpU = clamp((t - 1.90) / 0.80);
  const jumpX = jumpU * jumpU * (3 - 2 * jumpU);
  // Gravity-accelerated downward fall with only a subtle 0.20*d takeoff hop (clean downward trajectory!)
  const jumpFall = Math.pow(jumpU, 1.58);
  const takeoffPop = Math.sin(jumpU * pi) * (1 - jumpU * 0.55) * (compact ? 0.14 : 0.22) * d;
  // Single soft cushioned knee-flex settle on landing (ZERO rubbery multi-bouncing!)
  const landCushion = t < 2.70 ? 0 : Math.sin(clamp((t - 2.70) / 0.34) * pi) * 0.085 * d;

  const raise = smooth(t, 2.76, 3.34);
  const settle = smooth(t, 2.35, 2.92);
  const stretch = smooth(t, 0.08, 0.64);
  const look = smooth(t, 1.28, 1.72);
  const nod = quiet.matches ? 0 : Math.sin(rest * 2.05);
  const breath = quiet.matches ? 0 : Math.sin(rest * 2.35) * 0.015 * settle;

  const dNow = lerp(d0, d, smooth(t, 1.45, 2.68));
  // Monotonic straight X movement from crest sx directly to perch x — ZERO sideways arc bulge!
  const cx = lerp(sx, x, jumpX);
  const cy =
    lerp(sy, y, jumpFall) +
    crouch * d * 0.11 -
    takeoffPop +
    landCushion -
    breath * d * 1.45;

  const airLean = Math.sin(jumpU * pi) * (compact ? 4 : -6);
  const tilt = airLean + raise * (-1.8 + nod * 1.15 + smoothGazeX * 3.8);
  const size = dNow / 232;

  const foreshorten = 1 / (1 + depth * 0.18);
  const spread = -axis;
  const flat = Math.max(0.08, Math.abs(axis));
  const kick = Math.sin(jumpU * pi);
  const cushionSquash = t >= 2.70 && t <= 3.04 ? Math.sin(((t - 2.70) / 0.34) * pi) * 0.045 : 0;
  const bodyX = (flat + 0.05 * depth) * foreshorten * (1 + crouch * 0.05 + cushionSquash - breath * 0.35);
  const bodyY = foreshorten * (1 - crouch * 0.055 - cushionSquash + 0.025 * kick + breath);
  const poseAngle = tilt * 0.35;

  move(puppet, `translate(${r2(cx)} ${r2(cy)}) scale(${r2(size)}) rotate(${r2(poseAngle)})`);
  move(coin, `scale(${r2(bodyX)} ${r2(bodyY)}) rotate(${r2(tilt - poseAngle)})`);
  show(coin, smooth(t, 1.05, 1.22));
  show(face, look);

  // Dynamic 3D Extruded Cylinder Rim Shifts Opposite Gaze/Turn for True Physical 3D Thickness!
  const yawShift = depth * 13.5 - smoothGazeX * 6.5 + 4.5;
  attr(coinRimBack, 'cx', r2(yawShift));
  attr(coinRimBack, 'cy', r2(5.5));
  attr(coinRimMid, 'cx', r2(yawShift * 0.52));
  attr(coinRimMid, 'cy', r2(2.8));

  // LIVING BLAZING SOLAR CORONA ("słoneczko dookoła niego się ma palić jak już ożyje")
  const coronaIgnite = smooth(t, 1.18, 1.78);
  show(solarCorona, coronaIgnite * (0.90 + 0.10 * Math.sin(rest * 3.6)));
  if (coronaIgnite > 0.01 && !quiet.matches) {
    const liveT = t + rest;
    move(coronaRotor, `rotate(${r2((liveT * 14) % 360)})`);
    for (let i = 0; i < coronaRays.length; i++) {
      const pulse = 0.86 + 0.22 * Math.sin(liveT * 6.4 + i * 1.65) + waveBoost * 0.14;
      move(coronaRays[i], `scale(1 ${r2(pulse)})`);
    }
    for (let i = 0; i < coronaSparks.length; i++) {
      const sp = coronaSparks[i];
      const baseAng = Number(sp.dataset.ang || 0) + liveT * 24;
      const radDist = 152 + 16 * Math.sin(liveT * 4.8 + i * 2.1);
      const rad = (baseAng * pi) / 180;
      attr(sp, 'cx', r2(Math.sin(rad) * radDist));
      attr(sp, 'cy', r2(-Math.cos(rad) * radDist));
      show(sp, 0.50 + 0.48 * Math.sin(liveT * 7.2 + i * 1.4));
    }
  }

  const introGaze = Math.sin(pi * smooth(t, 2.82, 3.88));
  const fx = -3.8 * introGaze + smoothGazeX * 5.8;
  const fy = -2.0 * introGaze + smoothGazeY * 4.0;
  move(face, `translate(${r2(fx)} ${r2(fy)})`);

  const pxOff = r2(smoothGazeX * 2.6);
  const pyOff = r2(smoothGazeY * 2.1);
  for (const pg of pupilGroups) move(pg, `translate(${pxOff} ${pyOff})`);
  const browLift = r2(-2.0 * raise - 2.8 * waveBoost + Math.sin(rest * 2.05) * 0.85 * settle);
  move(brows, `translate(0 ${browLift})`);

  const blink = (time, at) => 1 - smooth(Math.abs(time - at), 0, 0.08);
  const lid = quiet.matches
    ? 0
    : Math.max(blink(t, 1.78), blink(t, 2.94), blink(rest % 4.8, 1.85), blink(rest % 10.4, 7.2));
  move(eyes, `translate(0 -19) scale(1 ${r2(1 - 0.95 * lid)}) translate(0 19)`);

  const lift = clamp((y - cy) / d);
  show(shade, smooth(t, 1.42, 1.85) * (1 - lift * 0.85));
  move(shade, `translate(${r2(cx + 2)} ${r2(y + 0.52 * d)}) scale(${r2(((1 - lift * 0.42) * d) / 232)})`);

  for (const { side: s, leg, strokes, end, glove, pose } of limbs) {
    const progress = smooth(t, leg ? 0.30 + (s === 1 ? 0.06 : 0) : 0.08 + (s === -1 ? 0.07 : 0), leg ? 0.76 : 0.58);
    const flip = s * spread;
    const center = flip * foreshorten;
    const ax = r2((leg ? 36 : 104) * center);
    const ay = r2((leg ? 104 : -16) * bodyY);
    let ex, ey, hx, hy, rot;
    let endScale = 1;
    let change = 0;
    const oscillate = Math.sin(rest * 2.55 + (s === -1 ? 0 : 2.4));

    if (leg) {
      const seatedFoot = layout.footY + (compact ? 0 : s < 0 ? -9 : 3);
      const forward = quiet.matches ? 0 : oscillate * settle;
      ex = flip * (38 + crouch * 24 + kick * 32 + settle * (compact ? 14 : 34));
      ey = ay + 38 - kick * 18 - settle * 26;
      hx = flip * (46 + kick * 44 + crouch * 10 + forward * 9) - depth * 6;
      hy = lerp(
        176 - crouch * 20 - kick * (s < 0 ? 48 : 28),
        seatedFoot + forward * (compact ? 4.5 : 8.5),
        settle
      );
      if (!compact && t < 1.35) hy = Math.min(hy, (y + 0.51 * d - cy) / size - 40);
      rot = flip * (6 + kick * (s < 0 ? 28 : 14) + forward * 9 + settle * (s < 0 ? 7 : 1)) + depth * 18;
      endScale = (compact ? 0.84 : 1.02) * (1 + settle * 0.08);
    } else {
      const moving = Math.sin(pi * stretch) * 0.9;
      const unfurl = smooth(t, 0.42, 0.78);
      ex = flip * (150 + moving * 12 + kick * 18);
      ey = 28 - crouch * 10 - 65 * kick;
      hx = flip * 176 + depth * 20;
      hy = lerp(24, 68, unfurl) - kick * 118 + crouch * 16;
      rot = -flip * (136 - 94 * kick);

      if (s === -1) {
        const point = raise;
        const gestureWave = quiet.matches ? 0 : Math.sin(rest * 2.8) * 5.2 + Math.sin(rest * 8.8) * 10.5 * waveBoost;
        ex = lerp(ex, -172, point);
        ey = lerp(ey, compact ? 38 : 4, point);
        hx = lerp(hx, compact ? -156 : -192 + gestureWave * 0.48, point);
        hy = lerp(hy, (compact ? 42 : -98) + gestureWave, point);
        rot = lerp(rot, (compact ? -38 : -10) + gestureWave * 0.72, point);
        change = smooth(t, 2.86, 3.06);
      } else {
        const restHand = smooth(t, 2.35, 2.85);
        ex = lerp(ex, 150, restHand);
        ey = lerp(ey, 25, restHand);
        hx = lerp(hx, 126, restHand);
        hy = lerp(hy, compact ? 102 : 95, restHand);
        rot = lerp(rot, 0, restHand);
        change = smooth(t, 2.46, 2.68);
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

  replay.hidden = t < 3.55;
}

const calDlg = document.getElementById('calendar-dialog');
const lbDlg = document.getElementById('lightbox-dialog');
const canShow = () =>
  !small.matches &&
  document.body.classList.contains('model-ready') &&
  !document.body.matches('.intro-active,.is-cat-open,.is-subpage-open,.is-zoomed,.is-diving,.is-cal-open') &&
  !document.hidden &&
  !calDlg?.open &&
  !lbDlg?.open;

const beats = [0.64, 1.28, 1.72, 2.38, 2.86, 3.38, arrival];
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
  epoch = performance.now() + (elapsed ? -1000 * elapsed : 240);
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
    refresh();
    if (inSight) measure();
  });
}

function repeat(event) {
  if (!inSight || quiet.matches) return;
  event.preventDefault();
  event.stopPropagation();
  activeHoverKey = null;
  play();
}

replay.addEventListener('click', repeat);

for (const button of [document.getElementById('brand-corner-logo-btn'), document.getElementById('brand-btn')]) {
  button?.addEventListener(
    'click',
    (e) => {
      if ((window.__mazuryDiagnostics?.().zoom ?? 1) <= 1.015) repeat(e);
    },
    { capture: true }
  );
}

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

new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
if (calDlg) new MutationObserver(refresh).observe(calDlg, { attributes: true, attributeFilter: ['open'] });
if (lbDlg) new MutationObserver(refresh).observe(lbDlg, { attributes: true, attributeFilter: ['open'] });

window.addEventListener('resize', reflow, { passive: true });
document.addEventListener('visibilitychange', refresh);
quiet.addEventListener('change', () => play(quiet.matches));
document.fonts.ready.then(reflow);
refresh();
