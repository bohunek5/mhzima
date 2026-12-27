import { BOAT_ROUTES, BRAND, HOT_SALE_OFFERS, LOCATIONS, MAP_WATER_LABELS, SEAGULL_FLOCKS } from './data/locations.js';

/**
 * MAZURY.holiday V3.6 — 4K 3D Architectural Maquette, Port Stranda Stillo 30 VIP & Slide-Out Drawers
 * - WebGL 2 Engine with LINEAR_MIPMAP_LINEAR, EXT_texture_filter_anisotropic, DPR up to 3, and Adaptive CAS Sharpening
 * - Tight SS2-Bounded Multi-Layered Cumulus Cloud Formation Behind Bottom-Right Logo (uLogoRect SDF + 3 Cloud Strata)
 * - Unified Style A + Thicker Gigu Ombre Top/Bottom Plaques + Larger Price Typography + Tight 3D Game Crest Medallions
 * - Larger Moored 3D Stillo 30 VIP in Port Stranda + Bespoke Charter Marker + Dedicated 4K 3D Stillo Model Scene
 * - Delicate Pulsing Jewel Locator Points Across ALL 6 Zoomed-In 3D Scenes + Unified Right Slide-Out Offers & Calendar Drawers
 */

const MONTHS_PL = [
  'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
  'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień',
];
const MONTHS_SHORT_PL = [
  'sty', 'lut', 'mar', 'kwi', 'maj', 'cze',
  'lip', 'sie', 'wrz', 'paź', 'lis', 'gru',
];

const METRIC_ICONS = {
  price: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>`,
  spa: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0"/><path d="M4 19c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0"/><path d="M9 10c0-2 1.5-3 1.5-5M14 10c0-2 1.5-3 1.5-5"/></svg>`,
  anchor: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21"/><path d="M5 13H3a9 9 0 0 0 18 0h-2"/></svg>`,
  yacht: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19c2 1 4 1 6 0s4-1 6 0 4 1 6 0"/><path d="M4 15l2-4h11l3 4"/><path d="M8 11V7h5l2 4"/></svg>`,
  users: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 19c0-3.1 2.7-5.5 6-5.5s6 2.4 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8.3 5 2.2 5 5"/></svg>`,
  comfort: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M10 4v16"/></svg>`,
  trees: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-6 7h4l-5 7h14l-5-7h4Z"/><path d="M12 17v4"/></svg>`,
  water: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0"/><path d="M2 15c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0"/></svg>`,
  fire: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3.5 5 5.8 5 10a5 5 0 0 1-10 0c0-2.6 1.3-4.6 2.8-6.2.4 1.6 1.3 2.4 2.2 2.4 0-2.3 0-4.2 0-6.2Z"/></svg>`,
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>`,
  sofa: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2M20 18v2"/></svg>`,
  kitchen: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  bed: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/></svg>`,
  shower: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 2.5 2.5"/><path d="M13.5 6.5a4.95 4.95 0 0 0-7 7"/><path d="M15 5 5 15"/><path d="M14 17v.01M10 16v.01M13 13v.01M16 10v.01M11 20v.01M17 14v.01M20 11v.01"/></svg>`,
  terrace: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8"/><path d="m4.93 10.93 14.14 0"/><path d="M12 3 4 10h16L12 3Z"/><path d="M12 10v11"/><path d="M7 21h10"/><path d="M5 16h4v5M19 16h-4v5"/></svg>`,
};

const RESORT_LOCATIONS = LOCATIONS.filter((l) => !l.isCharter);
const STILLO_LOC = LOCATIONS.find((l) => l.id === 'stillo');

// --- DOM Elements ---
const canvas = document.getElementById('stage');
const fxCanvas = document.getElementById('fx-stage');
const fxCtx = fxCanvas.getContext('2d');

const introEl = document.getElementById('intro');
const brandBtn = document.getElementById('brand-btn');
const brandCornerBtn = document.getElementById('brand-corner-btn');
const brandCornerLogoBtn = document.getElementById('brand-corner-logo-btn');
const cloudCatMenuEl = document.getElementById('cloud-cat-menu');
const catPageEl = document.getElementById('mh-cat-page');
const catScrollEl = document.getElementById('cat-scroll');
const catBackBtn = document.getElementById('cat-back-btn');
const catSwitchNavEl = document.getElementById('cat-switch-nav');
const catOpenCalBtn = document.getElementById('cat-open-cal-btn');
const catDatesSummaryEl = document.getElementById('cat-dates-summary');
const catHeroImgEl = document.getElementById('cat-hero-img');
const catHeroKickerEl = document.getElementById('cat-hero-kicker');
const catHeroTitleEl = document.getElementById('cat-hero-title');
const catHeroLeadEl = document.getElementById('cat-hero-lead');
const catHeroPillsEl = document.getElementById('cat-hero-pills');
const catSubfiltersEl = document.getElementById('cat-subfilters');
const catCountBadgeEl = document.getElementById('cat-count-badge');
const catCardsGridEl = document.getElementById('cat-cards-grid');
const catExtraSectionEl = document.getElementById('cat-extra-section');
const zoomControlsEl = document.getElementById('zoom-controls');
const btnFlyBack = document.getElementById('btn-fly-back');
const locPrevBtn = document.getElementById('loc-prev');
const locNextBtn = document.getElementById('loc-next');
const locPagerLabel = document.getElementById('loc-pager-label');
const mapPinsEl = document.getElementById('map-pins');
const sceneHotspotsEl = document.getElementById('scene-hotspots');
const mobileLocBarEl = document.getElementById('mobile-loc-bar');

const offerPanelEl = document.getElementById('offer-panel');
const offerReopenBtn = document.getElementById('offer-reopen-btn');
const ortTitleEl = document.getElementById('ort-title');
const opCollapseBtn = document.getElementById('op-collapse-btn');
const opScrollEl = document.getElementById('op-scroll');
const opCloseBtn = document.getElementById('op-close-btn');
const opBadgeLbl = document.getElementById('op-badge-lbl');
const galCountLbl = document.getElementById('gal-count-lbl');
const galleryStageEl = document.getElementById('gallery-stage');
const galleryCaptionEl = document.getElementById('gallery-caption');
const galleryDotsEl = document.getElementById('gallery-dots');
const galleryThumbsEl = document.getElementById('gallery-thumbs');
const galPrevBtn = document.getElementById('gal-prev');
const galNextBtn = document.getElementById('gal-next');
const galExpandBtn = document.getElementById('gal-expand-btn');

const locEyebrowEl = document.getElementById('loc-eyebrow');
const locTitleEl = document.getElementById('loc-title');
const locPriceBadgeEl = document.getElementById('loc-price-badge');
const locAddressEl = document.getElementById('loc-address');
const locAmenitiesEl = document.getElementById('loc-amenities');
const locLeadEl = document.getElementById('loc-lead');
const drawerAvailTitleEl = document.getElementById('drawer-avail-title');
const drawerAvailQuoteEl = document.getElementById('drawer-avail-quote');
const drawerBottomDatesEl = document.getElementById('drawer-bottom-dates');
const drawerBottomInfoEl = document.getElementById('drawer-bottom-info');
const drawerBottomTotalEl = document.getElementById('drawer-bottom-total');
const drawerBottomNightsKickerEl = document.getElementById('drawer-bottom-nights-kicker');
const drawerCalMonthEl = document.getElementById('drawer-cal-month');
const drawerCalDaysEl = document.getElementById('drawer-cal-days');
const drawerCalPrevBtn = document.getElementById('drawer-cal-prev');
const drawerCalNextBtn = document.getElementById('drawer-cal-next');
const locOpenSubpageBtn = document.getElementById('loc-open-subpage-btn');

// Dedicated In-App Subpage Elements
const subpageEl = document.getElementById('mh-subpage');
const spScrollEl = document.getElementById('sp-scroll');
const spBackMaquetteBtn = document.getElementById('sp-back-maquette');
const spBackWorldBtn = document.getElementById('sp-back-world');
const spUnitTabsEl = document.getElementById('sp-unit-tabs');
const spHeroImgEl = document.getElementById('sp-hero-img');
const spAddressEl = document.getElementById('sp-address');
const spTitleEl = document.getElementById('sp-title');
const spFeaturePillsEl = document.getElementById('sp-feature-pills');
const spAboutHeadingEl = document.getElementById('sp-about-heading');
const spLeadEl = document.getElementById('sp-lead');
const spVariantsSectionEl = document.getElementById('sp-variants-section');
const spVariantsGridEl = document.getElementById('sp-variants-grid');
const spGalleryGridEl = document.getElementById('sp-gallery-grid');
const spMorePhotosBtn = document.getElementById('sp-more-photos-btn');
const spAmenHeadingEl = document.getElementById('sp-amen-heading');
const spRoomGridEl = document.getElementById('sp-room-grid');
const spPriceFromEl = document.getElementById('sp-price-from');
const spStayRangeEl = document.getElementById('sp-stay-range');
const spStayUnitEl = document.getElementById('sp-stay-unit');
const spStayTotalEl = document.getElementById('sp-stay-total');
const spReserveLinkEl = document.getElementById('sp-reserve-link');
const spAvailCardTitleEl = document.getElementById('sp-avail-card-title');
const spCalMonthEl = document.getElementById('sp-cal-month');
const spCalDaysEl = document.getElementById('sp-cal-days');
const spCalPrevBtn = document.getElementById('sp-cal-prev');
const spCalNextBtn = document.getElementById('sp-cal-next');

const btnOpenCalendar = document.getElementById('btn-open-calendar');
const stilloWaterPin = document.getElementById('stillo-water-pin');
const topCalSummaryEl = document.getElementById('top-cal-summary');
const topCalGuestsEl = document.getElementById('top-cal-guests');
const calMatchBadgeEl = document.getElementById('cal-match-badge');
const calResetFiltersBtn = document.getElementById('cal-reset-filters');

const calDialog = document.getElementById('calendar-dialog');
const calCloseBtn = document.getElementById('cal-close-btn');
const calMonthLabel = document.getElementById('cal-month-label');
const calDaysEl = document.getElementById('cal-days');
const calRangeText = document.getElementById('cal-range-text');
const calTopRangePillEl = document.getElementById('cal-top-range-pill');
const calNightsBadge = document.getElementById('cal-nights-badge');
const calQuotesList = document.getElementById('cal-quotes-list');
const guestsCountEl = document.getElementById('guests-count');
const hotSaleListEl = document.getElementById('hotsale-list');
const holidayChatLogEl = document.getElementById('holiday-chat-log');
const holidayQuickChipsEl = document.getElementById('holiday-quick-chips');
const holidayChatFormEl = document.getElementById('holiday-chat-form');
const holidayChatInputEl = document.getElementById('holiday-chat-input');

const lbDialog = document.getElementById('lightbox-dialog');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

// --- State ---
const state = {
  plateW: 3840,
  plateH: 2160,
  ready: false,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  hoveredZoneId: null,
  activeLocId: null,
  detailLocId: 'stranda',
  offerCollapsed: false,
  subpageOpen: false,
  catPageOpen: false,
  activeCategory: 'apartamenty',
  activeCatFilter: 'all',
  customLbPhotos: null,
  customLbIdx: 0,
  spPhotosExpanded: false,
  activeHotspotIdx: 0,
  selectedUnitIdx: 0,
  galIdx: 0,
  fxFrames: 0,

  cam: { zoom: 1.0, fx: 0.50, fy: 0.50 },
  dive: {
    progress: 0.0,
    cloudVeil: 0.0,
    bankAngle: 0.0,
    targetGpsX: 0.468,
    targetGpsY: 0.245,
    anim: null,
  },

  parallaxX: 0,
  parallaxY: 0,
  targetParallaxX: 0,
  targetParallaxY: 0,
  drag: { active: false, moved: false, lastX: 0, lastY: 0 },

  sceneTextures: new Map(),
  cal: {
    viewYear: 2027,
    viewMonth: 5,
    start: new Date(2027, 5, 12),
    end: new Date(2027, 5, 16),
    pickingEnd: false,
    guests: 2,
    filters: new Set(),
    budgetMax: 0,
    sortBy: 'default',
  },
};

// =========================================================================
// MODERN WEB GUIDANCE — TOP-LAYER DISCRETE DISPLAY TRANSITION FALLBACK
// =========================================================================
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayer(dialogEl, triggerBtn = null) {
  if (!dialogEl.open) return;
  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute('data-closing', '');
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 420)),
      ]);
    }
    dialogEl.removeAttribute('data-closing');
  }
  dialogEl.close();
  if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
}

// =========================================================================
// WEBGL 2 SHADER — MIPMAPS + ANISOTROPY + CAS + LAYERED CUMULUS LOGO BED
// =========================================================================
const glOpts = { alpha: false, antialias: true, powerPreference: 'high-performance' };
const gl2 = canvas.getContext('webgl2', glOpts);
const gl = gl2 || canvas.getContext('webgl', glOpts);
const isGL2 = Boolean(gl2);
let anisoExt = null;
let maxAniso = 1;
let prog = null;
let worldTex = null;
let dummyTex = null;
let noiseTex = null;
const uLocs = {};
const sceneLoadPromises = new Map();

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform vec2 uOverviewScale;
uniform vec2 uDetailScale;
uniform vec2 uTexel;
uniform float uOverviewZoom;
uniform vec2 uOverviewFocal;
uniform float uDetailZoom;
uniform vec2 uDetailFocal;
uniform float uDetailMix;
uniform float uCloudVeil;
uniform float uBank;
uniform vec2 uHoverPos;
uniform float uHoverActive;
uniform vec2 uParallax;
uniform sampler2D uWorldTex;
uniform sampler2D uDetailTex;
uniform sampler2D uNoiseTex;
uniform float uTime;

/* Hardware-interpolated 256x256 tileable noise LUT (~10x faster on GPU than 4x ALU hash21!) */
float vnoise(vec2 p) {
  return texture2D(uNoiseTex, (p + 0.5) * (1.0 / 256.0)).r;
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    v += amp * vnoise(p);
    p *= 2.03;
    amp *= 0.5;
  }
  return v * 1.14;
}

/* Billowing cumulus dome function — fast 3-octave hardware-sampled cloud puffs */
float billowFbm(vec2 p) {
  float v = 0.0;
  float amp = 0.56;
  for (int i = 0; i < 3; i++) {
    float n = vnoise(p);
    float dome = 1.0 - abs(n * 2.0 - 1.0);
    v += amp * (dome * dome);
    p = p * 2.07 + vec2(1.7, 3.1);
    amp *= 0.5;
  }
  return v * 1.08;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

/* Diverse, Asymmetric Aerial Cumulus Cloud Clusters Over Forest Canopies (ZERO uniform oval stamps!) */
vec2 rot2d(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

float sdCloudBankA(vec2 uv, vec2 center, vec2 radii, float ang) {
  vec2 d = rot2d(uv - center, ang) / radii;
  d.x *= 1.32;
  float r = length(d - vec2(-0.62,  0.10)) - 0.44;
  r = smin(r, length(d - vec2(-0.14, -0.10)) - 0.66, 0.36);
  r = smin(r, length(d - vec2( 0.42, -0.02)) - 0.54, 0.35);
  r = smin(r, length(d - vec2( 0.84,  0.18)) - 0.36, 0.30);
  r = smin(r, length(d - vec2( 0.08,  0.28)) - 0.46, 0.32);
  return r;
}

float sdCloudTuftB(vec2 uv, vec2 center, vec2 radii, float ang) {
  vec2 d = rot2d(uv - center, ang) / radii;
  d.x *= 1.25;
  float r = length(d - vec2(-0.34,  0.04)) - 0.58;
  r = smin(r, length(d - vec2( 0.28, -0.12)) - 0.48, 0.34);
  r = smin(r, length(d - vec2( 0.06,  0.26)) - 0.40, 0.30);
  return r;
}

float evalForestCloudsSdf(vec2 uv, float t) {
  vec2 breezeA = vec2(sin(t * 0.030) * 0.022, cos(t * 0.022) * 0.008);
  vec2 breezeB = vec2(cos(t * 0.025 + 1.4) * 0.024, sin(t * 0.019 + 0.8) * 0.009);

  // Varied, Organic Cumulus Cloud Banks Over Outer Forest Canopies on the 4218 Real Masurian Atlas
  float d = sdCloudBankA(uv, vec2(0.082, 0.095) + breezeA, vec2(0.096, 0.050), -0.18);   // 1. NW forest horizon
  d = min(d, sdCloudBankA(uv, vec2(0.068, 0.391) + breezeB, vec2(0.082, 0.048),  0.28)); // 2. W pine forest
  d = min(d, sdCloudBankA(uv, vec2(0.768, 0.052) + breezeA, vec2(0.088, 0.042),  0.14)); // 3. NE woods
  d = min(d, sdCloudTuftB(uv, vec2(0.918, 0.595) + breezeA, vec2(0.078, 0.048), -0.30)); // 4. E forest edge
  d = min(d, sdCloudBankA(uv, vec2(0.108, 0.846) + breezeA, vec2(0.098, 0.052),  0.16)); // 5. SW Piska Forest
  d = min(d, sdCloudTuftB(uv, vec2(0.342, 0.946) + breezeB, vec2(0.062, 0.038), -0.15)); // 6. S edge forest tuft
  return d;
}

float resortClearMask(vec2 uv) {
  // Keep all 6 resort/yacht miniatures, Giżycko/Ryn/Sztynort landmarks, and Bottom-Right MH Cloud Signature 100% clear!
  float c = 1.0;
  c *= smoothstep(0.088, 0.155, length((uv - vec2(0.274, 0.195)) * vec2(1.15, 1.0))); // Fuleda + Dobskie
  c *= smoothstep(0.105, 0.175, length((uv - vec2(0.468, 0.285)) * vec2(1.10, 1.0))); // Stranda + Port Stillo 30
  c *= smoothstep(0.095, 0.165, length((uv - vec2(0.684, 0.265)) * vec2(1.15, 1.0))); // Kisajno + Giżycko
  c *= smoothstep(0.088, 0.150, length((uv - vec2(0.320, 0.545)) * vec2(1.18, 1.0))); // Skorupki + Ryn
  c *= smoothstep(0.092, 0.158, length((uv - vec2(0.245, 0.820)) * vec2(1.18, 1.0))); // Mikołajki + Wierzba
  c *= smoothstep(0.065, 0.118, length((uv - vec2(0.415, 0.048)) * vec2(1.15, 1.0))); // Sztynort
  c *= smoothstep(0.145, 0.245, length((uv - vec2(0.810, 0.810)) * vec2(0.80, 1.02))); // Enlarged Bottom-right MH Cloud
  return c;
}

vec3 sampleCAS(sampler2D tex, vec2 uv, float amount) {
  vec3 c = texture2D(tex, uv).rgb;
  vec3 n = texture2D(tex, clamp(uv + vec2(0.0, -uTexel.y), 0.001, 0.999)).rgb;
  vec3 s = texture2D(tex, clamp(uv + vec2(0.0,  uTexel.y), 0.001, 0.999)).rgb;
  vec3 w = texture2D(tex, clamp(uv + vec2(-uTexel.x, 0.0), 0.001, 0.999)).rgb;
  vec3 e = texture2D(tex, clamp(uv + vec2( uTexel.x, 0.0), 0.001, 0.999)).rgb;
  vec3 mn = min(c, min(min(n, s), min(w, e)));
  vec3 mx = max(c, max(max(n, s), max(w, e)));
  vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, vec3(0.001)), 0.0, 1.0);
  vec3 wgt = -sqrt(amp) * (0.14 * amount);
  return clamp((c + (n + s + w + e) * wgt) / (1.0 + 4.0 * wgt), 0.0, 1.0);
}

vec3 sampleLivingPlate(sampler2D tex, vec2 uv, float zoom, float casStrength) {
  vec2 cUv = clamp(uv, 0.001, 0.999);
  vec3 base = texture2D(tex, cUv).rgb;

  float waterMask = smoothstep(0.03, 0.14, base.b - base.r * 0.92)
                  * smoothstep(-0.03, 0.09, base.b - base.g * 0.80);

  float freq = mix(1.0, 1.85, clamp((zoom - 1.0) / 2.2, 0.0, 1.0));
  vec2 ripple = vec2(
    sin(cUv.y * 340.0 * freq + uTime * 1.75) * 0.7 + cos(cUv.x * 145.0 * freq - uTime * 1.2) * 0.3,
    cos(cUv.x * 185.0 * freq + uTime * 1.4) * 0.38
  ) * (0.00024 / sqrt(max(zoom, 1.0))) * waterMask;

  vec2 rUv = clamp(cUv + ripple, 0.001, 0.999);
  float horizonKeep = smoothstep(0.05, 0.22, cUv.y);
  vec3 sharpArch = sampleCAS(tex, rUv, casStrength * (1.0 - waterMask * 0.75) * horizonKeep);
  vec3 col = sharpArch;

  float crest1 = sin(cUv.y * 650.0 * freq + sin(cUv.x * 42.0 + uTime * 0.6) * 3.2 - uTime * 2.1);
  float crest2 = cos(cUv.y * 470.0 * freq - cUv.x * 105.0 * freq + uTime * 1.5);
  float glint = pow(max(0.0, crest1 * 0.55 + crest2 * 0.45), 7.0);
  float swell = 0.5 + 0.5 * sin(cUv.y * 180.0 * freq + cUv.x * 60.0 - uTime * 1.3);

  col += vec3(0.011, 0.020, 0.026) * waterMask * swell;
  col += vec3(0.052, 0.065, 0.064) * waterMask * glint;
  return col;
}

void main() {
  vec2 centered = vUv - 0.5;
  float cb = cos(uBank);
  float sb = sin(uBank);
  vec2 banked = vec2(centered.x * cb - centered.y * sb, centered.x * sb + centered.y * cb);

  vec3 col = vec3(0.0);

  // STRICT BRANCHING: Only evaluate overview 4K plate & forest clouds when overview is actually visible!
  if (uDetailMix < 0.999) {
    vec2 uvWorld = banked / (uOverviewScale * uOverviewZoom) + uOverviewFocal;
    float overviewAmt = 1.0 - uDetailMix;

    vec2 cWorld = clamp(uvWorld, 0.001, 0.999);
    // Keep OSM shorelines 1:1 locked to harbours, swing bridge, ferry, and 37 boat wakes!
    vec2 uvWorldDepth = cWorld;

    vec3 colWorld = sampleLivingPlate(uWorldTex, uvWorldDepth, uOverviewZoom, 0.96);

    // Only run cloud SDF inside actual map bounds [0..1]
    if (uvWorld.y > -0.02 && uvWorld.y < 1.02) {
      vec2 shadowUv = cWorld - vec2(0.015, 0.020);
      float dShadow = evalForestCloudsSdf(shadowUv, uTime);
      float keepClear = -1.0;

      if (dShadow < 0.32) {
        keepClear = resortClearMask(cWorld);
        if (keepClear > 0.01) {
          float shBillow = billowFbm(shadowUv * vec2(19.0, 11.0) + vec2(uTime * 0.008, -uTime * 0.004));
          float canopyShadow = (1.0 - smoothstep(-0.22, 0.20, dShadow - (shBillow - 0.45) * 0.26)) * keepClear;
          colWorld *= mix(1.0, 0.78, canopyShadow * overviewAmt);
        }
      }

      float dBase = evalForestCloudsSdf(cWorld + uParallax * -0.006, uTime);
      if (dBase < 0.48) {
        if (keepClear < 0.0) keepClear = resortClearMask(cWorld);
        if (keepClear > 0.01) {
          vec2 cloudSpace = (cWorld + uParallax * -0.012) * vec2(1.777, 1.0);
          float strata1 = billowFbm(cloudSpace * 11.5 + vec2(uTime * 0.009 + 1.3, -uTime * 0.004 + 0.7));
          float strata2 = billowFbm(cloudSpace * 22.0 + vec2(-uTime * 0.006 + 3.8, uTime * 0.005 + 2.1));
          float fineWisps = fbm(cloudSpace * 38.0 + vec2(uTime * 0.011, -uTime * 0.005));

          float strataSun = billowFbm((cloudSpace + vec2(-0.0055, -0.0055)) * 14.0 + vec2(uTime * 0.009 + 1.3, -uTime * 0.004 + 0.7));
          float sunCrest = clamp((strataSun - strata1) * 3.1 + 0.54, 0.0, 1.0);

          float puffCarve = (strata1 - 0.46) * 0.56 + (strata2 - 0.46) * 0.30 + (fineWisps - 0.50) * 0.20;
          float dCloud = dBase - puffCarve;

          float wispOuter  = (1.0 - smoothstep(-0.08, 0.36, dCloud)) * smoothstep(0.24, 0.86, strata1 * 0.44 + fineWisps * 0.56);
          float midPuffs   = (1.0 - smoothstep(-0.28, 0.12, dCloud)) * (0.48 + 0.52 * strata2);
          float crownCores = 1.0 - smoothstep(-0.46, -0.06, dBase - (strata1 - 0.48) * 0.32);

          vec3 colShadowBase = vec3(0.815, 0.885, 0.942);
          vec3 colMidBody    = vec3(0.935, 0.968, 0.992);
          vec3 colSunCrown   = vec3(1.000, 0.998, 0.990);

          vec3 cCol = mix(colShadowBase, colMidBody, smoothstep(0.20, 0.78, strata2 * 0.50 + sunCrest * 0.50));
          cCol = mix(cCol, colSunCrown, smoothstep(0.26, 0.84, sunCrest * 0.56 + strata1 * 0.44) * (0.48 + 0.52 * crownCores));

          float cloudAlpha = clamp(wispOuter * 0.36 + midPuffs * 0.38 + crownCores * 0.54, 0.0, 0.84) * keepClear;
          colWorld = mix(colWorld, cCol, cloudAlpha * overviewAmt);
        }
      }
    }

    // Seamless Portrait 1-Look Horizon & Southern Extension (active only when portrait sy < 1.0)
    if (uvWorld.y < 0.068 && uOverviewScale.y < 1.0) {
      float topFade = 1.0 - smoothstep(0.004, 0.068, uvWorld.y);
      vec3 skyPine = mix(vec3(0.096, 0.236, 0.276), vec3(0.046, 0.138, 0.204), clamp((0.068 - uvWorld.y) * 2.2, 0.0, 1.0));
      colWorld = mix(colWorld, skyPine, topFade);
    } else if (uvWorld.y > 0.932 && uOverviewScale.y < 1.0) {
      float botFade = smoothstep(0.932, 0.996, uvWorld.y);
      float swell = 0.5 + 0.5 * sin(uvWorld.y * 128.0 + uvWorld.x * 46.0 - uTime * 1.15);
      vec3 deepLake = mix(vec3(0.062, 0.302, 0.378), vec3(0.036, 0.182, 0.262), clamp((uvWorld.y - 0.932) * 2.2, 0.0, 1.0));
      deepLake += vec3(0.011, 0.023, 0.029) * swell;
      colWorld = mix(colWorld, deepLake, botFade);
    }

    if (uHoverActive > 0.01) {
      vec2 hd = (uvWorld - uHoverPos) * vec2(1.55, 1.0);
      float hSpot = exp(-dot(hd, hd) / (0.088 * 0.088));
      colWorld += vec3(0.080, 0.062, 0.020) * hSpot * uHoverActive;
    }

    col = colWorld;
  }

  // STRICT BRANCHING: Only sample 4K detail scene plate during dive or zoomed-in view!
  if (uDetailMix > 0.001) {
    vec2 uvDetail = banked / (uDetailScale * uDetailZoom) + uDetailFocal;
    vec3 colDetail = sampleLivingPlate(uDetailTex, uvDetail, uDetailZoom, 1.0);
    col = uDetailMix >= 0.999 ? colDetail : mix(col, colDetail, uDetailMix);
  }

  if (uCloudVeil > 0.002) {
    float expand = mix(1.8, 0.55, uDetailMix);
    vec2 cloudUv = banked * expand * 4.2 + vec2(uTime * 0.05, -uTime * 0.03);
    float n1 = fbm(cloudUv);
    float n2 = fbm(cloudUv * 2.1 + vec2(3.7, 1.9));
    float radialOpen = smoothstep(0.04, 0.62, length(banked) + 0.16);
    float wisp = smoothstep(0.34, 0.78, n1 * 0.65 + n2 * 0.35) * mix(0.48, 1.0, radialOpen);
    vec3 cloudCol = mix(vec3(0.95, 0.98, 1.0), vec3(1.0, 0.98, 0.93), n2);
    col = mix(col, cloudCol, clamp(wisp * uCloudVeil * 0.92, 0.0, 0.88));
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function initGL() {
  if (!gl) return false;
  anisoExt = gl.getExtension('EXT_texture_filter_anisotropic')
          || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic')
          || gl.getExtension('MOZ_EXT_texture_filter_anisotropic');
  if (anisoExt) {
    maxAniso = Math.min(16, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4);
  }

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(sh));
    }
    return sh;
  };

  prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  for (const name of [
    'uOverviewScale', 'uDetailScale', 'uTexel', 'uOverviewZoom', 'uOverviewFocal',
    'uDetailZoom', 'uDetailFocal', 'uDetailMix',
    'uCloudVeil', 'uBank', 'uHoverPos', 'uHoverActive', 'uParallax',
    'uWorldTex', 'uDetailTex', 'uNoiseTex', 'uTime',
  ]) {
    uLocs[name] = gl.getUniformLocation(prog, name);
  }

  dummyTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, dummyTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([15, 95, 140, 255]));

  // Precompute 256x256 tileable bilinear noise LUT texture once (<1.5ms) -> saves millions of GPU hash ops/sec!
  const nSize = 256;
  const nData = new Uint8Array(nSize * nSize * 4);
  for (let y = 0; y < nSize; y++) {
    for (let x = 0; x < nSize; x++) {
      let px = (x * 0.1031) % 1;
      let py = (y * 0.1030) % 1;
      const d = px * (py + 33.33) + py * (px + 33.33);
      px += d;
      py += d;
      const v = Math.floor((((px + py) * px) % 1 + 1) % 1 * 255);
      const o = (y * nSize + x) * 4;
      nData[o] = v;
      nData[o + 1] = v;
      nData[o + 2] = v;
      nData[o + 3] = 255;
    }
  }
  noiseTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, noiseTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, nSize, nSize, 0, gl.RGBA, gl.UNSIGNED_BYTE, nData);

  return true;
}

function isPow2(v) {
  return (v & (v - 1)) === 0;
}

function createGLTexture(img) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

  const w = img.width || img.naturalWidth || 0;
  const h = img.height || img.naturalHeight || 0;
  const canMip = isGL2 || (isPow2(w) && isPow2(h));
  if (canMip) {
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (anisoExt && maxAniso > 1) {
      gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
    }
  } else {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }
  if (typeof img.close === 'function') {
    try { img.close(); } catch { /* ignore */ }
  }
  return tex;
}

/* Off-Main-Thread 4K Image Decoding:
   - usePreloadCache=true hits <link rel="preload" as="image"> directly via async img.decode() (ZERO duplicate 4.6MB download!)
   - background detail plates decode completely off main thread via fetch() + createImageBitmap() */
async function loadDecodedImage(url, usePreloadCache = false) {
  if (usePreloadCache) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      if ('fetchPriority' in img) img.fetchPriority = 'high';
      img.onload = async () => {
        try { await img.decode?.(); } catch { /* ignore */ }
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  try {
    if (typeof createImageBitmap === 'function') {
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!res.ok) return null;
      const blob = await res.blob();
      return await createImageBitmap(blob, {
        premultiplyAlpha: 'none',
        colorSpaceConversion: 'none',
      });
    }
  } catch {
    // Fallback to standard async img.decode()
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = async () => {
      try { await img.decode?.(); } catch { /* ignore */ }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

// =========================================================================
// BIJECTIVE COVER & 1-LOOK PORTRAIT CAMERA MATH (PC + TABLET + PHONE)
// Single-flag reversible map spread (`cofnij samą mapkę` -> set enabled: false)
// =========================================================================
const MAP_SPREAD = {
  enabled: true,
  sx: 1.150,
  sy: 1.072,
  fx: 0.486,
  fy: 0.5 / 1.072,
  modelKeep: 0.935,
  siteKeep: 0.915,
};

function getDetailCoverScale() {
  const W = window.innerWidth;
  const H = Math.max(window.innerHeight, 1);
  const va = W / H;
  const ia = 16 / 9;
  return va >= ia ? { sx: 1.0, sy: va / ia } : { sx: ia / va, sy: 1.0 };
}

function getOverviewScale() {
  const W = window.innerWidth;
  const H = Math.max(1, window.innerHeight);
  const aspect = W / H;
  if (aspect <= 1.0) {
    return W <= 600
      ? { sx: 1.12, sy: Math.max(0.85, (H - 64) / H) }
      : { sx: 1.15, sy: Math.max(0.91, (H - 64) / H) };
  }
  if (MAP_SPREAD.enabled) {
    return { sx: MAP_SPREAD.sx, sy: MAP_SPREAD.sy };
  }
  return { sx: 1.0, sy: 1.0 };
}

function getCoverScale() {
  return getOverviewScale();
}

function clampFocal(fx, fy, zoom, scaleObj = null) {
  const { sx, sy } = scaleObj || getOverviewScale();
  const hx = Math.min(0.5, 0.5 / (sx * zoom));
  const hy = Math.min(0.5, 0.5 / (sy * zoom));
  if (sy * zoom < 1.0) {
    const portraitCenterY = (typeof getPortraitFocalY === 'function')
      ? getPortraitFocalY(sy, zoom)
      : (window.innerWidth <= 600 ? 0.54 : 0.48);
    return {
      fx: Math.max(hx, Math.min(1.0 - hx, fx)),
      fy: portraitCenterY,
    };
  }
  return {
    fx: Math.max(hx, Math.min(1.0 - hx, fx)),
    fy: Math.max(hy, Math.min(1.0 - hy, fy)),
  };
}

function getOverviewRenderCam() {
  const p = state.dive.progress;
  // 100% locked stationary overview camera — mouse movement NEVER shifts map, labels, or pins!
  const baseFocal = clampFocal(state.cam.fx, state.cam.fy, state.cam.zoom);

  if (p <= 0.0005) {
    return { zoom: state.cam.zoom, fx: baseFocal.fx, fy: baseFocal.fy };
  }

  const diveU = Math.min(1.0, p / 0.78);
  const eased = diveU * diveU * (3.0 - 2.0 * diveU);
  const z = state.cam.zoom * Math.pow(4.2, eased);
  const fx = baseFocal.fx + (state.dive.targetGpsX - baseFocal.fx) * Math.pow(eased, 0.75);
  const fy = baseFocal.fy + (state.dive.targetGpsY - baseFocal.fy) * Math.pow(eased, 0.75);
  const c = clampFocal(fx, fy, z);
  return { zoom: z, fx: c.fx, fy: c.fy };
}

function getDetailRenderCam() {
  const W = window.innerWidth;
  const isMobile = W <= 860;
  const isPhoneSheet = W <= 600;
  const p = state.dive.progress;
  const settle = Math.max(0.0, Math.min(1.0, (p - 0.32) / 0.68));
  const easeOut = 1.0 - Math.pow(1.0 - settle, 3);

  const loc = LOCATIONS.find((l) => l.id === state.detailLocId);
  const dc = loc?.detailCam || { zoom: 1.14, fx: 0.55, fy: 0.50 };

  const targetZoom = isPhoneSheet ? 1.06 : (isMobile ? 1.12 : dc.zoom);
  const startZoom = isPhoneSheet ? 1.22 : (isMobile ? 1.28 : (dc.zoom + 0.16));
  const zoom = startZoom + (targetZoom - startZoom) * easeOut;

  const parX = state.parallaxX * 0.004;
  const parY = state.parallaxY * 0.003;
  const collapsedShift = (!isMobile && state.offerCollapsed) ? -0.055 : 0.0;
  const baseFx = isPhoneSheet
    ? 0.50
    : (isMobile ? Math.min(0.46, dc.fx - 0.10) : (dc.fx + collapsedShift));
  const baseFy = isPhoneSheet
    ? (state.offerCollapsed ? 0.50 : Math.min(0.76, dc.fy + 0.165))
    : (isMobile ? 0.55 : dc.fy);
  const c = clampFocal(baseFx + parX, baseFy + parY, zoom, getDetailCoverScale());
  return { zoom, fx: c.fx, fy: c.fy };
}

function uvToScreen(wx, wy, cam, scaleObj = null) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const { sx, sy } = scaleObj || getOverviewScale();
  return {
    x: ((wx - cam.fx) * (sx * cam.zoom) + 0.5) * W,
    y: ((wy - cam.fy) * (sy * cam.zoom) + 0.5) * H,
    pxW: sx * cam.zoom * W,
    pxH: sy * cam.zoom * H,
  };
}

function screenToOverviewWorld(px, py) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const { sx, sy } = getCoverScale();
  const cam = getOverviewRenderCam();
  return {
    wx: (px / W - 0.5) / (sx * cam.zoom) + cam.fx,
    wy: (py / H - 0.5) / (sy * cam.zoom) + cam.fy,
  };
}

function getLogoUvRect() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (W <= 860 || !brandCornerBtn) return [0, 0, 0, 0];
  const r = brandCornerBtn.getBoundingClientRect();
  if (r.width < 10 || r.height < 10) return [0.865, 0.935, 0.112, 0.038];
  const cx = (r.left + r.width * 0.5) / W;
  const cy = (r.top + r.height * 0.5) / H;
  const hw = (r.width * 0.5) / W;
  const hh = (r.height * 0.5) / H;
  return [cx, cy, hw, hh];
}

// =========================================================================
// 1-LOOK MINI-LIFE & HIGH-LEGIBILITY CARTOGRAPHIC LAKE LABELS
// =========================================================================
function drawMiniYacht(ctx, x, y, angle, size, kind, nowSec, phase) {
  ctx.save();
  ctx.translate(x, y);

  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const px = -dy;
  const py = dx;
  const wakeLen = size * 1.85;

  const wg = ctx.createLinearGradient(0, 0, -dx * wakeLen, -dy * wakeLen);
  wg.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  wg.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.strokeStyle = wg;
  ctx.lineWidth = Math.max(1.0, size * 0.11);
  ctx.beginPath();
  ctx.moveTo(-dx * size * 0.25, -dy * size * 0.25);
  ctx.lineTo(-dx * wakeLen + px * size * 0.36, -dy * wakeLen + py * size * 0.36);
  ctx.moveTo(-dx * size * 0.25, -dy * size * 0.25);
  ctx.lineTo(-dx * wakeLen - px * size * 0.36, -dy * wakeLen - py * size * 0.36);
  ctx.stroke();

  ctx.save();
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(5, 24, 40, 0.32)';
  ctx.beginPath();
  ctx.ellipse(0, size * 0.13, size * 0.54, size * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(12, 35, 56, 0.45)';
  ctx.lineWidth = Math.max(0.7, size * 0.05);
  ctx.beginPath();
  ctx.moveTo(size * 0.62, 0);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.21, -size * 0.50, -size * 0.15);
  ctx.lineTo(-size * 0.50, size * 0.15);
  ctx.quadraticCurveTo(size * 0.16, size * 0.21, size * 0.62, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (kind === 'stillo') {
    ctx.fillStyle = '#1e3a52';
    ctx.fillRect(-size * 0.26, -size * 0.11, size * 0.48, size * 0.22);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-size * 0.20, -size * 0.09, size * 0.34, size * 0.18);
  }
  ctx.restore();

  if (kind !== 'stillo') {
    const mh = size * 1.18;
    const sd = dx >= 0 ? -1 : 1;
    const sway = Math.sin(nowSec * 1.9 + phase * 5.0) * size * 0.04;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.moveTo(sway, -mh);
    ctx.quadraticCurveTo(sd * size * 0.30 + sway, -mh * 0.45, sd * size * 0.46, -size * 0.12);
    ctx.lineTo(0, -size * 0.14);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawSeagull(ctx, x, y, vx, vy, size, flapPhase) {
  const heading = Math.atan2(vy, vx);
  const flap = Math.sin(flapPhase);

  ctx.save();
  ctx.translate(x + size * 1.2, y + size * 1.7);
  ctx.rotate(heading);
  ctx.strokeStyle = 'rgba(5, 22, 36, 0.18)';
  ctx.lineWidth = Math.max(0.9, size * 0.14);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -size * (0.55 - flap * 0.13));
  ctx.quadraticCurveTo(size * 0.12, 0, 0, size * (0.55 - flap * 0.13));
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(heading);
  const span = size * (0.82 - Math.abs(flap) * 0.15);
  const sweep = -flap * size * 0.24;

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1.2, size * 0.18);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-size * 0.16 + sweep, -span);
  ctx.quadraticCurveTo(size * 0.13, -span * 0.42, size * 0.05, 0);
  ctx.quadraticCurveTo(size * 0.13, span * 0.42, -size * 0.16 + sweep, span);
  ctx.stroke();
  ctx.restore();
}

let fxCleared = false;
function drawLivingWorldOverlay(nowSec) {
  const p = state.dive.progress;
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (p >= 0.55) {
    if (!fxCleared) {
      fxCtx.clearRect(0, 0, W, H);
      fxCleared = true;
    }
    return;
  }
  state.fxFrames += 1;
  fxCleared = false;
  fxCtx.clearRect(0, 0, W, H);

  const t = state.reducedMotion ? 11.0 : nowSec;
  const cam = getOverviewRenderCam();
  layoutNames(cam);

  fxCtx.save();
  fxCtx.globalAlpha = limitVal((0.54 - p) / 0.31, 0, 1);
  fxCtx.translate(W * 0.5, H * 0.5);
  fxCtx.rotate(-state.dive.bankAngle);
  fxCtx.translate(-W * 0.5, -H * 0.5);

  drawWaterfront(fxCtx, cam);
  drawTraffic(fxCtx, cam, t);
  if (p < 0.03) drawLeaders(fxCtx, cam);
  drawResorts(fxCtx, cam, t);

  for (const g of SEAGULL_FLOCKS) {
    const a = t * g.speed + g.phase;
    const pt = uvToScreen(g.cx + Math.cos(a) * g.rx, g.cy + Math.sin(a) * g.ry, cam);
    const size = limitVal(pt.pxW * 0.0055, 4, 21);
    drawSeagull(fxCtx, pt.x, pt.y, -Math.sin(a) * g.rx * pt.pxW, Math.cos(a) * g.ry * pt.pxH, size * g.scale, t * g.flap + g.phase * 3.0);
  }
  fxCtx.restore();
}

const ATLAS_POINTS = {
  fuleda: [0.334356, 0.249032],
  stranda: [0.543412, 0.315355],
  stillo: [0.552881, 0.313196],
  kisajno: [0.566453, 0.308686],
  skorupki: [0.288020, 0.652835],
  mikolajki: [0.274068, 0.797518],
  ryn: [0.254262, 0.517602],
  wiatrak: [0.228403, 0.513448],
  boyen: [0.562872, 0.373906],
  most: [0.624788, 0.332891],
  wyspa: [0.278559, 0.172238],
  czarci: [0.512791, 0.928142],
  wierzba: [0.311245, 0.874276],
  sztynort: [0.399773, 0.047977],
  port: [0.393114, 0.055270],
  zamek: [0.620860, 0.335821],
  ekomarina: [0.660928, 0.352080],
  wieza: [0.706672, 0.348568],
  wilkasy: [0.481317, 0.507485],
  luknajno: [0.391600, 0.750295],
  promA: [0.303010, 0.872847],
  promB: [0.319028, 0.876081],
};

const ATLAS_POSITIONS = {
  fuleda: [54.08657, 21.65513],
  stranda: [54.0426203, 21.73646],
  stillo: [54.04269, 21.73895],
  kisajno: [54.0429902, 21.7423847],
  skorupki: [53.8723743, 21.556008],
  mikolajki: [53.800083, 21.571573],
};

const ATLAS_SITES = {
  sztynort:  [[6, 74, 510, 396],    0.397, 0.034, 0.039],
  boyen:     [[516, 51, 518, 435],  0.558, 0.368, 0.040],
  wieza:     [[1084, 10, 380, 494], 0.712, 0.300, 0.030],
  ekomarina: [[5, 571, 507, 418],   0.665, 0.347, 0.041],
  zamek:     [[512, 546, 505, 406], 0.609, 0.301, 0.034],
  wilkasy:   [[0, 0, 1774, 455],    0.485, 0.494, 0.071],
  port:      [[65, 456, 1680, 431], 0.389, 0.058, 0.043],
};

const limitVal = (v, min, max) => Math.max(min, Math.min(max, v));
const lerpVal = (a, b, t) => a + (b - a) * t;
const DRAW_ORDER = ['fuleda', 'stranda', 'kisajno', 'skorupki', 'mikolajki', 'stillo'];
const RESORTS_BY_ID = Object.fromEntries(LOCATIONS.map((loc) => [loc.id, loc]));
const HARBOUR_SITE_IDS = new Set(['port', 'wilkasy']);
const STILLO_BERTH = { u: 0.977, v: 0.511, width: 0.043 / 0.209 };
const STILLO_BOX = [330, 346, 200, 106];
const STILLO_MOORING_PATH = new Path2D(
  'M332 426 L336 411 Q346 397 394 384 L406 370 Q414 361 434 357 L455 349 L466 349 L491 359 L485 367 L520 385 L527 395 L517 403 L420 439 L352 448 L344 446 L339 427 Z'
);
const FERRY_ENDS = [ATLAS_POINTS.promA, ATLAS_POINTS.promB];

const LOCATION_MODEL_BOOST = 1.23; // Pumped-up 3D location miniatures ("napompuj lokalizacje trochę większe niż są, ale napisy mają nie dotykać")

// Invariant Model-Relative Pin Anchors: constant plaque size ("stała wielkość") directly above each 3D building ("lokacja, nad nią napis") at ALL zoom levels!
const PIN_MODEL_ANCHOR = {
  fuleda:    { dx:  0.123, roof: 0.472, gap: 8 },
  stranda:   { dx: -0.006, roof: 0.422, gap: 8 },
  stillo:    { dx:  0.249, roof: 0.360, gap: 32 },
  kisajno:   { dx:  0.082, roof: 0.486, gap: 10 },
  skorupki:  { dx: -0.046, roof: 0.495, gap: 14 },
  mikolajki: { dx: -0.052, roof: 0.496, gap: 15 },
};

// Phone Portrait (<= 600px) shore-accurate layout & non-colliding model-relative pin anchors
const MOBILE_PORTRAIT_LAYOUT = {
  fuleda:    { x: 0.268, y: 0.222, width: 0.180 },
  stranda:   { x: 0.442, y: 0.320, width: 0.204 },
  kisajno:   { x: 0.706, y: 0.230, width: 0.178 },
  skorupki:  { x: 0.328, y: 0.592, width: 0.198 },
  mikolajki: { x: 0.272, y: 0.816, width: 0.212 },
};

const MOBILE_PIN_ANCHOR = {
  fuleda:    { dx: -0.04, roof: 0.46, gap: 4 },
  stranda:   { dx: -0.26, roof: 0.46, gap: 6 },
  stillo:    { dx:  0.88, roof: 0.10, gap: 2 },
  kisajno:   { dx:  0.10, roof: 0.48, gap: 4 },
  skorupki:  { dx:  0.00, roof: 0.48, gap: 5 },
  mikolajki: { dx:  0.02, roof: 0.48, gap: 5 },
};

const TABLET_PORTRAIT_PIN_ANCHOR = {
  fuleda:    { dx:  0.08, roof: 0.47, gap: 8 },
  stranda:   { dx: -0.14, roof: 0.44, gap: 9 },
  stillo:    { dx:  0.62, roof: 0.22, gap: 16 },
  kisajno:   { dx:  0.10, roof: 0.49, gap: 10 },
  skorupki:  { dx: -0.04, roof: 0.49, gap: 12 },
  mikolajki: { dx: -0.04, roof: 0.49, gap: 12 },
};

const PIN_PREF_OFFSET_X = {
  fuleda: 0.12,
  stranda: 0.00,
  stillo: 0.52,
  kisajno: 0.10,
  skorupki: -0.05,
  mikolajki: -0.06,
};
const PIN_PREF_OFFSET_X_BASE = {
  fuleda: 0.06,
  stranda: -0.06,
  stillo: 0.62,
  kisajno: 0.08,
  skorupki: -0.05,
  mikolajki: -0.04,
};
const PIN_LIFT_MULT = {
  fuleda: 0.47,
  stranda: 0.42,
  stillo: 0.68,
  kisajno: 0.48,
  skorupki: 0.49,
  mikolajki: 0.50,
};

let placesDialog = null;
let placeLayer = null;
let atlasSourceEl = null;
let basePlate = null;
let monumentsSheet = null;
let harboursSheet = null;
let sailSprite = null;
let shoreTile = null;
let atlasBoatRoutes = [];
let tokenRatio = 1;
let atlasRevision = 0;
let lastLabelFrame = '';
let resolvedKey = '';
let placeWorldKey = '';
const resolvedPlaceWorld = new Map();
const resolvedPins = new Map();
const atlasSprites = new Map();
const spriteLevels = new Map();
const spriteOutlines = new Map();
const placeButtons = [];
const activeTouchPointers = new Map();
const OUT_OF_FRAME = { x: -900, y: -900, w: 0, h: 0 };

function ensureAtlasDom() {
  placeLayer = document.getElementById('atlas-places');
  if (!placeLayer) {
    placeLayer = document.createElement('nav');
    placeLayer.id = 'atlas-places';
    placeLayer.setAttribute('aria-label', 'Jeziora, miasta i atrakcje Mazur');
    document.body.prepend(placeLayer);
  }
  atlasSourceEl = document.getElementById('atlas-source');
  if (!atlasSourceEl) {
    atlasSourceEl = document.createElement('a');
    atlasSourceEl.id = 'atlas-source';
    atlasSourceEl.href = 'https://www.openstreetmap.org/copyright';
    atlasSourceEl.target = '_blank';
    atlasSourceEl.rel = 'noopener noreferrer';
    atlasSourceEl.textContent = '© OpenStreetMap contributors';
    placeLayer.after(atlasSourceEl);
  }
  placesDialog = document.getElementById('atlas-guide');
  if (!placesDialog) {
    placesDialog = document.createElement('dialog');
    placesDialog.id = 'atlas-guide';
    placesDialog.className = 'atlas-guide';
    placesDialog.setAttribute('closedby', 'any');
    placesDialog.setAttribute('aria-labelledby', 'guide-title');
    placesDialog.innerHTML = `
      <article class="atlas-guide-card">
        <div id="guide-image" class="guide-image"></div>
        <button type="button" aria-label="Zamknij opis atrakcji" id="guide-close" class="guide-close" autofocus>✕</button>
        <div class="guide-text">
          <h2 id="guide-title"></h2>
          <p id="guide-body"></p>
          <div class="guide-links">
            <a id="guide-location" rel="noopener noreferrer" target="_blank">Pokaż na mapie ↗</a>
            <a id="guide-more" rel="noopener noreferrer" target="_blank">Więcej o atrakcji ↗</a>
          </div>
        </div>
      </article>
    `;
    document.body.append(placesDialog);
  }
}

function getFrontPlateUrl() {
  return window.innerWidth <= window.innerHeight
    ? (BRAND.worldPlatePortrait || './map4218/lakes-portrait.webp')
    : BRAND.worldPlate;
}

function getPortraitFocalY(_sy, _zoom) {
  return window.innerWidth <= 600 ? 0.492 : 0.496;
}

function isFrontPaused() {
  return !state.ready || Boolean(placesDialog?.open);
}

// Pre-start parallel fetch/decode of lightweight atlas sheets immediately at module evaluation!
const earlyAtlasAssetsPromise = Promise.all([
  loadDecodedImage('./map4218/harbours.webp').then((b) => { harboursSheet = b; }),
  loadDecodedImage('./map4218/landmarks.webp').then((b) => { monumentsSheet = b; }),
  loadDecodedImage('./map4218/sail.webp').then((b) => { sailSprite = b; }),
  fetch('./map4218/boats.json').then((r) => (r.ok ? r.json() : [])).then((b) => { atlasBoatRoutes = b; }).catch(() => {}),
  ...RESORT_LOCATIONS.map(async (loc) => {
    const model = await loadDecodedImage(`./assets/dioramas/${loc.id}-map.webp`);
    if (model) atlasSprites.set(loc.id, dioramaSurface(model, loc.id));
  }),
  loadDecodedImage(STILLO_LOC.scenePlate).then((b) => {
    if (b) atlasSprites.set('stillo', b);
  }),
]);

// Fast 240x135 water bitmap sampled from basePlate (<0.4ms) -> guarantees lake names stay over real water!
const WATER_GRID_W = 240;
const WATER_GRID_H = 135;
let waterGrid = null;

function buildWaterGrid(img) {
  if (!img) return;
  try {
    const c = document.createElement('canvas');
    c.width = WATER_GRID_W;
    c.height = WATER_GRID_H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, WATER_GRID_W, WATER_GRID_H);
    const d = ctx.getImageData(0, 0, WATER_GRID_W, WATER_GRID_H).data;
    const grid = new Uint8Array(WATER_GRID_W * WATER_GRID_H);
    for (let i = 0, p = 0; i < grid.length; i++, p += 4) {
      const r = d[p];
      const b = d[p + 2];
      grid[i] = (b - r > 14 && b > 84) ? 1 : 0;
    }
    waterGrid = grid;
  } catch {
    waterGrid = null;
  }
}

function isScreenPointOverWater(px, py, camOverride = null) {
  if (!waterGrid) return true;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const { sx, sy } = getCoverScale();
  const cam = camOverride || getOverviewRenderCam();
  const wx = (px / W - 0.5) / (sx * cam.zoom) + cam.fx;
  const wy = (py / H - 0.5) / (sy * cam.zoom) + cam.fy;
  if (wx < 0.01 || wx > 0.99 || wy < 0.01 || wy > 0.99) return false;
  const gx = Math.min(WATER_GRID_W - 1, Math.max(0, Math.floor(wx * WATER_GRID_W)));
  const gy = Math.min(WATER_GRID_H - 1, Math.max(0, Math.floor(wy * WATER_GRID_H)));
  return waterGrid[gy * WATER_GRID_W + gx] === 1;
}

function isLabelBoxOverWater(box, camOverride = null) {
  return isScreenPointOverWater(box.x, box.y, camOverride);
}

function resetAtlas() {
  const useSpread = MAP_SPREAD.enabled && window.innerWidth > window.innerHeight;
  state.cam = {
    zoom: 1.0,
    fx: useSpread ? MAP_SPREAD.fx : 0.5,
    fy: useSpread ? MAP_SPREAD.fy : 0.5,
  };
  setHoveredZone(null);
  lastLabelFrame = '';
  resolvedKey = '';
  pinLastPos.clear();
}

function updateMapMetrics() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  tokenRatio = W <= 600
    ? 1.0
    : W <= 860
      ? 0.80
      : W <= 1120
        ? 0.85
        : limitVal(Math.min(W / 1980, H / 1010), 0.84, 1.42);
  document.documentElement.style.setProperty('--token-scale', String(tokenRatio));

  const compact = W <= 1120 || H <= 680;
  const mobile = W <= 600;
  const shortTitles = {
    fuleda: mobile ? 'Fuleda' : 'Apartamenty - FULEDA',
    stranda: mobile ? 'Stranda' : 'Stranda - GIŻYCKO',
    stillo: W < 380 ? 'Stillo' : (mobile ? 'Stillo 30' : 'Stillo 30 - GIŻYCKO'),
    kisajno: mobile ? 'Kisajno' : 'Kisajno - GIŻYCKO',
    skorupki: mobile ? 'Skorupki' : 'Domki - SKORUPKI',
    mikolajki: mobile ? 'Gigu' : 'Gigu - MIKOŁAJKI',
  };

  for (const { loc, el } of cachedPinNodes) {
    if (!loc) continue;
    const titleNode = el.querySelector('.map-pin__title');
    if (titleNode) {
      const raw = compact ? shortTitles[loc.id] : loc.pinTitle;
      const dashIdx = raw.lastIndexOf(' - ');
      if (dashIdx > 0) {
        titleNode.innerHTML = `${raw.slice(0, dashIdx)} <span class="map-pin__city">${raw.slice(dashIdx + 1)}</span>`;
      } else {
        titleNode.textContent = raw;
      }
    }
    const priceNode = el.querySelector('.map-pin__price');
    if (priceNode) {
      priceNode.textContent = mobile
        ? loc.priceFrom.replace(/^od\s+/i, '')
        : loc.priceFrom;
    }
  }

  lastLabelFrame = '';
  resolvedKey = '';
  placeWorldKey = '';
  if (state.ready && basePlate && (basePlate.width < basePlate.height) !== (W <= H)) {
    adaptPlate();
  }
  pinLastPos.clear();
}

async function adaptPlate() {
  const rev = ++atlasRevision;
  const portrait = window.innerWidth <= window.innerHeight;
  const url = getFrontPlateUrl();
  const plate = await loadDecodedImage(url, true);
  if (!plate || rev !== atlasRevision || portrait !== (window.innerWidth <= window.innerHeight)) return;
  basePlate = plate;
  state.plateW = plate.width || 3840;
  state.plateH = plate.height || 2160;
  buildWaterGrid(plate);
  shoreTile = buildShoreMaterial(plate);
  if (gl) {
    const old = worldTex;
    worldTex = createGLTexture(plate);
    if (old) gl.deleteTexture(old);
  }
  if (state.cam.zoom <= 1.01) resetAtlas();
  lastLabelFrame = '';
  resolvedKey = '';
  placeWorldKey = '';
}

function spriteRect(loc, cam) {
  if (loc.id === 'stillo') {
    const port = spriteRect(RESORTS_BY_ID.stranda, cam);
    const dx = (STILLO_BERTH.u - 0.5) * port.w;
    const dy = (STILLO_BERTH.v - 0.5) * port.h;
    const { pxW, pxH } = uvToScreen(port.midX, port.midY, cam);
    const w = port.w * STILLO_BERTH.width;
    return {
      x: port.x + dx,
      y: port.y + dy,
      w,
      h: w * 0.53,
      midX: port.midX + dx / pxW,
      midY: port.midY + dy / pxH,
    };
  }
  const W = window.innerWidth;
  const H = window.innerHeight;
  const mobile = W <= 600;
  const mobPos = (mobile && W <= H) ? MOBILE_PORTRAIT_LAYOUT[loc.id] : null;
  const x = mobPos ? mobPos.x : loc.mapPos.x;
  const y = mobPos ? mobPos.y : loc.mapPos.y;
  const width = mobPos ? mobPos.width : loc.mapPos.width;
  const inset = (loc.id === 'fuleda' && W > 600 && W <= 860 && H > 650)
    ? Math.max(0, 141 / H - y)
    : 0;
  // Lock 3D model center to its exact shore coordinate at ALL zoom levels (zero sideways drift during zoom!)
  const midX = x;
  const midY = y + inset;
  const center = uvToScreen(midX, midY, cam);
  const zoomKeep = 1 / Math.pow(Math.max(1.0, cam.zoom), 0.16);
  const spreadKeep = (MAP_SPREAD.enabled && W > H) ? MAP_SPREAD.modelKeep : 1.0;
  const w = Math.min(center.pxW, center.pxH * 1.98) * width * zoomKeep * spreadKeep * LOCATION_MODEL_BOOST * (mobile ? 1.16 : 1.0);
  const bmp = atlasSprites.get(loc.id);
  const h = w * (bmp ? bmp.height / bmp.width : 0.62);
  return { x: center.x, y: center.y, w, h, midX, midY };
}

function landmarkRect(id, cam) {
  const [tile, x, y, width] = ATLAS_SITES[id];
  const zoomKeep = 1 / Math.pow(Math.max(1.0, cam.zoom), 0.16);
  const c = uvToScreen(x, y, cam);
  const spreadKeep = (MAP_SPREAD.enabled && window.innerWidth > window.innerHeight) ? MAP_SPREAD.siteKeep : 1.0;
  const w = Math.min(c.pxW, c.pxH * 1.98) * width * zoomKeep * spreadKeep * (window.innerWidth <= 600 ? 1.20 : 1.0);
  return { x: c.x, y: c.y, w, h: (w * tile[3]) / tile[2] };
}

function boxesOverlap(a, b, pad = 3) {
  return Math.abs(a.x - b.x) < (a.w + b.w) * 0.5 + pad
    && Math.abs(a.y - b.y) < (a.h + b.h) * 0.5 + pad;
}

function elementBox(el) {
  if (!el) return { x: -9999, y: -9999, w: 0, h: 0 };
  const t = el.getBoundingClientRect();
  return { x: t.x + t.width * 0.5, y: t.y + t.height * 0.5, w: t.width, h: t.height };
}

function modelRows(id) {
  if (spriteOutlines.has(id)) return spriteOutlines.get(id);
  const bmp = atlasSprites.get(id);
  if (!bmp) return [];
  const c = document.createElement('canvas');
  const s = 48;
  const rows = 22;
  c.width = s;
  c.height = rows;
  const t = c.getContext('2d', { willReadFrequently: true });
  t.drawImage(bmp, 0, 0, s, rows);
  const mask = t.getImageData(0, 0, s, rows).data;
  const spans = [];
  for (let j = 0; j < rows; j++) {
    let left = s;
    let right = -1;
    for (let i = 0; i < s; i++) {
      if (mask[4 * (j * s + i) + 3] > 90) {
        left = Math.min(left, i);
        right = i;
      }
    }
    if (right >= left) {
      spans.push({
        x: (left + right + 1) / (2 * s) - 0.5,
        y: (j + 0.5) / rows - 0.5,
        w: (right - left + 1) / s,
        h: 1 / rows,
      });
    }
  }
  spriteOutlines.set(id, spans);
  return spans;
}

function getSafePinScreenPos(loc, cam, W, H) {
  if (!state.ready) return OUT_OF_FRAME;
  const key = [W, H, cam.fx.toFixed(4), cam.fy.toFixed(4), cam.zoom.toFixed(3)].join('/');
  if (resolvedKey === key) return resolvedPins.get(loc.id) || OUT_OF_FRAME;
  resolvedPins.clear();
  resolvedKey = key;

  const mobile = W <= 600;
  const portraitMode = W <= H || W <= 860;

  // Deterministic Model-Anchored Pin Placement across ALL viewports (Desktop, Tablet & Mobile!)
  // Ensures every resort plaque sits directly above its own 3D miniature ("miejsca trafiają 100%")
  for (const { el, loc: l } of cachedPinNodes) {
    if (!l) continue;
    const r = spriteRect(l, cam);
    const w = Math.max(44, el.offsetWidth * tokenRatio);
    const h = Math.max(44, el.offsetHeight * tokenRatio);
    const anc = (mobile && W <= H)
      ? (MOBILE_PIN_ANCHOR[l.id] || PIN_MODEL_ANCHOR[l.id])
      : (W <= 860 && W <= H)
        ? (TABLET_PORTRAIT_PIN_ANCHOR[l.id] || PIN_MODEL_ANCHOR[l.id])
        : (PIN_MODEL_ANCHOR[l.id] || { dx: 0, roof: 0.48, gap: 10 });
    let cx = r.x + anc.dx * r.w;
    const gapPx = anc.gap * tokenRatio;
    let cy = r.y - r.h * anc.roof - gapPx - h * 0.5;

    if (portraitMode && cam.zoom <= 1.03) {
      cx = limitVal(cx, w * 0.5 + 5, W - w * 0.5 - 5);
      cy = limitVal(cy, h * 0.5 + (mobile ? 56 : 68), H - h * 0.5 - 64);
    }

    if (
      cx + w * 0.65 < -30 ||
      cx - w * 0.65 > W + 30 ||
      cy + h * 0.65 < -30 ||
      r.y - r.h * 0.60 > H + 30
    ) {
      resolvedPins.set(l.id, OUT_OF_FRAME);
    } else {
      resolvedPins.set(l.id, { x: cx, y: cy, w, h });
    }
  }
  return resolvedPins.get(loc.id) || OUT_OF_FRAME;
}

function miniatureLevel(id, source, clip, targetW) {
  let mats = spriteLevels.get(id);
  if (!mats) {
    let top = source;
    if (clip) {
      top = document.createElement('canvas');
      top.width = clip[2];
      top.height = clip[3];
      top.getContext('2d').drawImage(source, ...clip, 0, 0, top.width, top.height);
    }
    mats = [top];
    spriteLevels.set(id, mats);
  }
  const pixels = targetW * Math.min(3, window.devicePixelRatio || 1);
  let i = 0;
  while (mats[i].width > pixels * 3.65 && mats[i].width > 32) {
    const src = mats[i++];
    if (mats[i]) continue;
    const dest = document.createElement('canvas');
    dest.width = Math.round(src.width / 2);
    dest.height = Math.round(src.height / 2);
    dest.getContext('2d').drawImage(src, 0, 0, dest.width, dest.height);
    mats.push(dest);
  }
  return mats[i];
}

function buildShoreMaterial(plate) {
  const tile = document.createElement('canvas');
  tile.width = 720;
  tile.height = 360;
  const c = tile.getContext('2d');
  c.drawImage(plate, plate.width * 0.57, plate.height * 0.42, plate.width * 0.095, plate.height * 0.064, 0, 0, tile.width, tile.height);
  c.save();
  c.scale(2, 1);
  c.globalCompositeOperation = 'destination-in';
  const rim = c.createRadialGradient(180, 180, 0, 180, 180, 180);
  rim.addColorStop(0, '#000');
  rim.addColorStop(0.53, '#000');
  rim.addColorStop(0.78, '#0009');
  rim.addColorStop(0.97, '#0000');
  c.fillStyle = rim;
  c.fillRect(0, 0, 360, 360);
  c.restore();
  return tile;
}

function drawWaterfront(c, cam) {
  if (!shoreTile) return;
  const wash = (id, u, v, w, h, ang) => {
    const r = ATLAS_SITES[id] ? landmarkRect(id, cam) : spriteRect(RESORTS_BY_ID[id], cam);
    c.save();
    c.translate(r.x + u * r.w, r.y + v * r.h);
    c.rotate(ang);
    c.globalAlpha *= (id === 'stranda' || id === 'kisajno') ? 0.98 : 0.78;
    c.drawImage(shoreTile, -r.w * w * 0.5, -r.w * h * 0.5, r.w * w, r.w * h);
    c.restore();
  };
  wash('port', 0, 0.19, 1.24, 0.32, 0.018);
  wash('stranda', 0.30, 0.16, 0.79, 0.43, -0.27);
  wash('kisajno', -0.249, 0.286, 0.74, 0.36, 0.17);
  wash('mikolajki', -0.02, 0.34, 0.72, 0.36, 0.25);
  wash('fuleda', -0.20, 0.284, 0.58, 0.21, 0.33);
  wash('skorupki', 0.21, 0.34, 0.71, 0.24, -0.37);
}

function drawSites(c, cam) {
  if (!monumentsSheet || !harboursSheet) return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  for (const [id, [source]] of Object.entries(ATLAS_SITES)) {
    const r = landmarkRect(id, cam);
    if (r.x + r.w < 0 || r.y + r.h < 0 || r.x - r.w > W || r.y - r.h > H) continue;
    c.save();
    c.translate(r.x, r.y);
    c.scale(r.w, r.h);
    const shadow = c.createRadialGradient(0.035, 0.22, 0.07, 0.035, 0.22, 0.56);
    shadow.addColorStop(0, 'rgba(9, 24, 17, 0.64)');
    shadow.addColorStop(1, 'rgba(9, 24, 17, 0)');
    c.save();
    c.scale(1, 0.70);
    c.fillStyle = shadow;
    c.fillRect(-0.54, -0.27, 1.17, 1.1);
    c.restore();
    const tex = miniatureLevel(id, HARBOUR_SITE_IDS.has(id) ? harboursSheet : monumentsSheet, source, r.w);
    c.drawImage(tex, -0.5, -0.5, 1, 1);
    c.restore();
  }
}

function drawLeaders(c, cam) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  c.save();
  c.lineCap = 'round';
  for (const { loc } of cachedPinNodes) {
    // Only Stillo 30 yacht in Port Stranda needs a subtle mooring pointer; the 5 resort buildings sit directly beneath their own plaques!
    if (!loc || loc.id !== 'stillo') continue;
    const pin = getSafePinScreenPos(loc, cam, W, H);
    if (!pin || pin.x < 0) continue;
    const r = spriteRect(loc, cam);
    const startY = pin.y + pin.h * 0.5 - 3;
    const endY = r.y - r.h * 0.24;
    const startX = limitVal(r.x, pin.x - pin.w * 0.38, pin.x + pin.w * 0.38);
    if (endY <= startY || endY - startY > H * 0.24) continue;

    const active = state.hoveredZoneId === loc.id;
    const thickness = (active ? 2.1 : 1.25) * Math.max(0.95, tokenRatio);
    c.beginPath();
    c.moveTo(startX, startY);
    c.lineTo(r.x, endY);
    c.strokeStyle = 'rgba(4, 28, 44, 0.48)';
    c.lineWidth = thickness + 1.6;
    c.stroke();
    c.strokeStyle = active ? '#ffcd52' : 'rgba(255, 253, 240, 0.90)';
    c.lineWidth = thickness;
    c.stroke();

    c.beginPath();
    c.arc(r.x, endY, active ? 3.2 : 2.3, 0, Math.PI * 2);
    c.fillStyle = active ? '#ffcd52' : '#ffffff';
    c.fill();
  }
  c.restore();
}

function drawResorts(ctx, cam, t) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  drawSites(ctx, cam);
  for (const id of DRAW_ORDER) {
    const loc = RESORTS_BY_ID[id];
    const sprite = atlasSprites.get(id);
    const r = spriteRect(loc, cam);
    if (!sprite || r.x < -r.w * 0.5 || r.x > W + r.w * 0.5 || r.y < -r.h * 0.5 || r.y > H + r.h * 0.5) continue;

    ctx.save();
    ctx.translate(r.x, r.y);
    if (id === 'stillo') {
      const [sx, sy, sw, sh] = STILLO_BOX;
      const port = spriteRect(RESORTS_BY_ID.stranda, cam);
      ctx.beginPath();
      for (const [u, v, fx, fy] of [[0.913, 0.511, -0.43, 0.17], [0.901, 0.496, -0.13, -0.04]]) {
        ctx.moveTo((u - STILLO_BERTH.u) * port.w, (v - STILLO_BERTH.v) * port.h);
        ctx.lineTo(fx * r.w, fy * r.h);
      }
      ctx.lineWidth = Math.max(0.65, r.w * 0.008);
      ctx.strokeStyle = '#e6d3ac';
      ctx.stroke();

      ctx.translate(0, Math.sin(t * 1.95) * r.h * 0.016);
      ctx.rotate(0.014 * Math.sin(t * 1.4));
      ctx.fillStyle = 'rgba(3, 18, 32, 0.50)';
      ctx.beginPath();
      ctx.ellipse(r.w * 0.02, r.h * 0.30, r.w * 0.54, r.h * 0.30, -0.23, 0, Math.PI * 2);
      ctx.fill();
      ctx.scale(r.w / sw, r.h / sh);
      ctx.translate(-sx - sw * 0.5, -sy - sh * 0.5);
      ctx.clip(STILLO_MOORING_PATH);
      ctx.drawImage(sprite, 16, 0, 968, 545);
    } else {
      const shadow = ctx.createRadialGradient(0, 0, 0.06, 0, 0, 0.52);
      shadow.addColorStop(0, 'rgba(3, 15, 13, 0.78)');
      shadow.addColorStop(0.58, 'rgba(3, 15, 13, 0.56)');
      shadow.addColorStop(1, 'rgba(3, 15, 13, 0)');
      ctx.save();
      ctx.translate(r.w * 0.018, r.h * 0.115);
      ctx.scale(r.w * 1.07, r.h * 0.95);
      ctx.fillStyle = shadow;
      ctx.fillRect(-0.5, -0.5, 1, 1);
      ctx.restore();
      ctx.drawImage(miniatureLevel(id, sprite, null, r.w), -r.w * 0.5, -r.h * 0.5, r.w, r.h);
    }
    ctx.restore();
  }
}

function drawBridge(c, cam, t) {
  const pt = uvToScreen(...ATLAS_POINTS.most, cam);
  if (pt.x < -40 || pt.y < -40 || pt.x > window.innerWidth + 40 || pt.y > window.innerHeight + 40) return;
  const scale = Math.min(pt.pxW, pt.pxH * 1.98) / 3840;
  const a = limitVal((Math.sin(t * 0.29) - 0.1) * 2.1, 0, 1);
  const angle = -0.29 + 1.57 * a * a * (3 - 2 * a);
  c.save();
  c.translate(pt.x - 9 * scale, pt.y + 4 * scale);
  c.scale(scale, scale * 0.76);
  c.fillStyle = '#594d3a';
  c.fillRect(-3, -7, 7, 14);
  c.fillRect(18, -13, 7, 13);
  c.rotate(angle);
  c.fillStyle = '#183c43';
  c.fillRect(-3, -3, 26, 10);
  c.fillStyle = '#b59479';
  c.fillRect(-3, -5, 26, 9);
  c.lineWidth = 0.85;
  c.strokeStyle = '#4b4d43';
  for (let i = 0; i < 24; i += 3) {
    c.beginPath();
    c.moveTo(i, -5);
    c.lineTo(i, 4);
    c.stroke();
  }
  c.fillStyle = '#21313a';
  c.fillRect(-3, -7, 26, 1.8);
  c.fillRect(-3, 1, 26, 2.1);
  c.fillStyle = '#e7e5d4';
  for (let i = 0; i < 25; i += 6) {
    c.fillRect(i - 2, 0, 2, 4);
    c.fillRect(i - 2, -7, 2, 3);
  }
  c.restore();
}

function drawPassage(ctx, cam, t) {
  const [a, b] = FERRY_ENDS.map((p) => uvToScreen(...p, cam));
  if (a.x < 0 || a.x > window.innerWidth || a.y > window.innerHeight) return;
  const u = limitVal(0.5 + 0.60 * Math.sin(t * 0.25), 0, 1);
  const x = lerpVal(a.x, b.x, 0.15 + u * 0.7);
  const y = lerpVal(a.y, b.y, 0.15 + u * 0.7);
  const span = limitVal(Math.hypot(a.x - b.x, a.y - b.y) * 0.32, 4, 24);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
  ctx.scale(span / 16, span / 16);
  ctx.fillStyle = '#15394b';
  ctx.fillRect(-9, -5, 18, 11);
  ctx.fillStyle = '#f8efd2';
  ctx.fillRect(-8, -5, 16, 9);
  ctx.fillStyle = '#62767b';
  ctx.fillRect(-9, -3, 18, 6);
  ctx.fillStyle = '#f4a334';
  ctx.fillRect(-4, -6, 9, 3);
  ctx.fillStyle = '#fff';
  ctx.fillRect(-5, 0, 5, 2);
  ctx.fillRect(2, -2, 4, 2);
  ctx.restore();
}

function drawTraffic(ctx, cam, t) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const size = uvToScreen(0.5, 0.5, cam);
  for (let idx = 0; idx < atlasBoatRoutes.length; idx++) {
    const b = atlasBoatRoutes[idx];
    if (W < 660 && idx % 2 && state.cam.zoom < 1.6) continue;
    const theta = t * (0.088 + (idx % 5) * 0.021) + idx * 2.39;
    const co = Math.cos(theta);
    const si = Math.sin(theta);
    const pos = uvToScreen(b.cx + b.rx * co, b.cy + b.ry * si + b.slope * b.rx * co, cam);
    if (pos.x < -50 || pos.x > W + 50 || pos.y < -50 || pos.y > H + 50) continue;
    const len = Math.max(6, Math.min(51, (b.rx > 0.02 ? 36 : 28) * size.pxW / 3840));
    const dx = -b.rx * si * size.pxW;
    const dy = (b.ry * co - b.slope * b.rx * si) * size.pxH;
    const a = Math.atan2(dy, dx);

    if (b.type === 'motor' || !sailSprite) {
      drawMiniYacht(ctx, pos.x, pos.y, a, len * 0.82, 'stillo', t, idx);
      continue;
    }

    ctx.save();
    ctx.translate(pos.x, pos.y);
    const wake = ctx.createLinearGradient(0, 0, -len * 1.76 * Math.cos(a), -len * 1.76 * Math.sin(a));
    wake.addColorStop(0, 'rgba(240, 255, 255, 0.62)');
    wake.addColorStop(1, 'rgba(240, 255, 255, 0)');
    ctx.strokeStyle = wake;
    ctx.lineWidth = Math.max(0.65, len * 0.075);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let j = 1; j <= 9; j++) {
        const phase = theta - j * 0.035;
        const x = (Math.cos(phase) - co) * b.rx * size.pxW;
        const y = (Math.sin(phase) - si) * b.ry * size.pxH + (x * b.slope * size.pxH) / size.pxW;
        const gap = j * len * 0.04 * dir;
        ctx.lineTo(x - gap * Math.sin(a), y + gap * Math.cos(a));
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#0a2b425c';
    ctx.beginPath();
    ctx.ellipse(0, len * 0.11, len * 0.5, len * 0.16, a, 0, 2 * Math.PI);
    ctx.fill();
    const turn = Math.cos(a);
    ctx.scale(-Math.sign(turn || 1) * Math.max(0.26, Math.abs(turn) / Math.sqrt(turn * turn + 0.16)) * 0.98, 1);
    ctx.rotate(0.045 * Math.sin(t * 1.5 + idx));
    ctx.drawImage(sailSprite, -len * 0.63, -len * 1.08, len * 1.26, len * 1.21);
    ctx.restore();
  }
  drawPassage(ctx, cam, t);
  drawBridge(ctx, cam, t);
}

function resolveStaticPlaceWorldPositions(W, H) {
  const useSpread = MAP_SPREAD.enabled && W > H;
  const baseFocal = clampFocal(useSpread ? MAP_SPREAD.fx : 0.5, useSpread ? MAP_SPREAD.fy : 0.5, 1.0);
  const baseCam = { zoom: 1.0, fx: baseFocal.fx, fy: baseFocal.fy };
  const { sx, sy } = getOverviewScale();

  resolvedPlaceWorld.clear();
  const hard = [elementBox(atlasSourceEl)];

  for (const { el, loc } of cachedPinNodes) {
    if (!loc) continue;
    const pt = getSafePinScreenPos(loc, baseCam, W, H);
    if (pt.x > -400) {
      const medEl = el.querySelector('.map-pin__medallion');
      const plaqueEl = el.querySelector('.map-pin__plaque');
      const h = el.offsetHeight * tokenRatio;
      const medS = medEl ? medEl.offsetWidth * tokenRatio : 60;
      const plaqueH = plaqueEl ? plaqueEl.offsetHeight * tokenRatio : h * 0.48;
      hard.push({ x: pt.x, y: pt.y - h * 0.5 + medS * 0.5, w: medS + 6, h: medS + 4 });
      hard.push({ x: pt.x, y: pt.y + h * 0.5 - plaqueH * 0.5, w: el.offsetWidth * tokenRatio + 4, h: plaqueH + 4 });
    }
    const r = spriteRect(loc, baseCam);
    if (loc.id === 'stillo') {
      hard.push({ ...r, isModel: true });
    } else {
      for (const row of modelRows(loc.id)) {
        if (loc.id === 'mikolajki' && row.y > 0.14) continue;
        hard.push({ x: r.x + r.w * row.x, y: r.y + r.h * row.y, w: r.w * row.w, h: r.h * row.h, isModel: true });
      }
    }
  }

  hard.push(elementBox(btnOpenCalendar));
  if (W <= 860) {
    hard.push(elementBox(brandBtn));
  } else {
    const cloudEl = brandCornerBtn?.querySelector('.corner-cloud');
    if (cloudEl) {
      const cb = elementBox(cloudEl);
      hard.push({ x: cb.x + cb.w * 0.02, y: cb.y + cb.h * 0.05, w: cb.w * 0.84, h: cb.h * 0.78 });
    } else {
      hard.push(elementBox(brandCornerBtn));
    }
  }

  for (const id of Object.keys(ATLAS_SITES)) {
    const r = landmarkRect(id, baseCam);
    const k = W <= 860 ? 0.62 : 0.76;
    hard.push({ ...r, w: r.w * k, h: r.h * k });
  }
  const ryn = uvToScreen(...ATLAS_POINTS.ryn, baseCam);
  hard.push({
    x: ryn.x - 0.011 * ryn.pxW,
    y: ryn.y - 0.023 * ryn.pxH,
    w: ryn.pxW * (W <= 860 ? 0.036 : 0.054),
    h: ryn.pxH * (W <= 860 ? 0.030 : 0.044),
  });

  const dims = placeButtons.map(({ el }) => [el.offsetWidth, el.offsetHeight]);

  placeButtons.forEach(({ place }, idx) => {
    const pos = (W <= 600 && place.mobileAt) ? place.mobileAt : place.at;
    let pt = uvToScreen(pos[0], pos[1], baseCam);

    if (place.id === 'ryn') {
      pt = {
        x: ryn.x - 0.008 * ryn.pxW,
        y: ryn.y - (W <= 600 ? 0.044 * ryn.pxH + 9 : 0.046 * ryn.pxH + 14),
      };
    }

    const box = {
      x: pt.x,
      y: pt.y,
      w: Math.max(36, dims[idx][0]),
      h: (place.sub && W > 1150) ? Math.max(28, 0.0135 * W) : Math.max(16, W <= 600 ? 18 : 0.009 * W),
    };

    // Anchor landmarks directly to their true 3D sprite on ALL viewports (Desktop, Tablet & Mobile!)
    if (ATLAS_SITES[place.id]) {
      const r = landmarkRect(place.id, baseCam);
      const isMob = W <= 860;
      const gap = isMob ? Math.max(9, box.h * 0.44) + 2 : Math.max(20, box.h * 0.5) + 4;
      if (place.id === 'sztynort') {
        const rightX = r.x + r.w * 0.5 + box.w * 0.5 + 6;
        const leftX = r.x - r.w * 0.5 - box.w * 0.5 - 6;
        const yPos = Math.max(isMob ? 58 : 24, r.y);
        const rightCand = { ...box, x: rightX, y: yPos, h: Math.max(isMob ? 22 : 38, box.h) };
        box.x = hard.some((b) => boxesOverlap(rightCand, b, 2)) ? leftX : rightX;
        box.y = yPos;
      } else if (place.id === 'wieza') {
        const rightX = r.x + r.w * 0.5 + box.w * 0.5 + (isMob ? 4 : 7);
        if (isMob && rightX + box.w * 0.5 > W - 5) {
          box.x = Math.min(W - box.w * 0.5 - 5, r.x);
          box.y = r.y + r.h * 0.5 + gap;
        } else {
          box.x = rightX;
          box.y = r.y;
        }
      } else if (['boyen', 'wilkasy', 'ekomarina', 'zamek', 'port'].includes(place.id)) {
        box.x = r.x;
        box.y = r.y + r.h * 0.5 + gap;
      }
    }

    // Zoom-only secondary lake/town labels stay anchored to their exact geographic spot
    if ((place.zoom || 1) > 1.05) {
      const wx = (box.x / W - 0.5) / sx + baseCam.fx;
      const wy = (box.y / H - 0.5) / sy + baseCam.fy;
      resolvedPlaceWorld.set(place.id, { wx, wy, ok: true });
      return;
    }

    const isMobView = W <= 860;
    const hitPad = isMobView ? 1 : 4;
    const modelPad = isMobView ? 2 : 11;
    const minLabelH = isMobView ? 16 : 38;
    const isFree = (r) => r.x > r.w * 0.5 + 4
      && r.x < W - r.w * 0.5 - 4
      && r.y > (W <= 600 ? 54 : 20)
      && r.y < H - (isMobView ? 64 : 6)
      && !hard.some((b) => boxesOverlap(place.title ? { ...r, h: Math.max(minLabelH, r.h) } : r, b, b.isModel ? modelPad : hitPad));

    let ok = isFree(box) && (place.town || place.allowShore || isLabelBoxOverWater(box, baseCam));

    if (!ok) {
      // Keep fallback search tight on mobile so labels NEVER drift across lakes/forests onto wrong landmarks!
      const syStep = isMobView ? limitVal(H * 0.018, 9, 18) : limitVal(H * 0.036, 18, 52);
      const sxStep = isMobView ? limitVal(W * 0.025, 10, 20) : limitVal(W * 0.030, 20, 74);
      const offsets = [
        [0, 0], [0, -syStep], [0, syStep], [-sxStep, 0], [sxStep, 0],
        [-sxStep, -syStep], [sxStep, syStep], [-sxStep, syStep], [sxStep, -syStep],
        [0, -1.7 * syStep], [0, 1.7 * syStep], [-1.6 * sxStep, 0], [1.6 * sxStep, 0],
      ];

      for (const [ox, oy] of offsets) {
        const cand = { ...box, x: box.x + ox, y: box.y + oy };
        if (isFree(cand) && (place.town || place.allowShore || isLabelBoxOverWater(cand, baseCam))) {
          box.x = cand.x;
          box.y = cand.y;
          ok = true;
          break;
        }
      }
      if (!ok && place.town) {
        for (const [ox, oy] of offsets) {
          const cand = { ...box, x: box.x + ox, y: box.y + oy };
          if (isFree(cand)) {
            box.x = cand.x;
            box.y = cand.y;
            ok = true;
            break;
          }
        }
      }
    }

    const wx = (box.x / W - 0.5) / sx + baseCam.fx;
    const wy = (box.y / H - 0.5) / sy + baseCam.fy;
    resolvedPlaceWorld.set(place.id, { wx, wy, ok });
    if (ok) {
      hard.push({ ...box, h: place.title ? Math.max(box.h, minLabelH) : box.h });
    }
  });
}

function layoutNames(cam) {
  if (!placeButtons.length || state.dive.progress > 0) return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const key = [W, H, cam.fx.toFixed(4), cam.fy.toFixed(4), cam.zoom.toFixed(3)].join('/');
  if (lastLabelFrame === key) return;
  lastLabelFrame = key;

  for (const { loc } of cachedPinNodes) {
    if (!loc) continue;
    const r = spriteRect(loc, cam);
    loc.mapPos.gpsX = r.midX;
    loc.mapPos.gpsY = r.midY;
  }

  const mobileShort = {
    dobskie: 'Dobskie',
    labap: 'Łabap',
    dargin: 'Dargin',
    kisajno: 'Kisajno',
    dejguny: 'Dejguny',
    niegocin: 'Niegocin',
    rynskie: 'Ryńskie',
    talty: 'Tałty',
    taltowisko: 'Tałtowisko',
    jagodne: 'Jagodne',
    luknajno: 'Łuknajno',
    mikolajki: 'Mikołajskie',
    sniardwy: 'Śniardwy',
    orzysz: 'Orzysz',
    boyen: 'Boyen',
    wieza: 'Wieża',
  };

  for (const { el, place } of placeButtons) {
    const useShort = W <= 600 && cam.zoom < 1.55;
    const label = useShort ? (mobileShort[place.id] || place.text) : place.text;
    if (el.firstChild && el.firstChild.nodeValue !== label) {
      el.firstChild.nodeValue = label;
    }
  }

  const vpKey = `${W}x${H}/${waterGrid ? 1 : 0}`;
  if (placeWorldKey !== vpKey) {
    placeWorldKey = vpKey;
    resolveStaticPlaceWorldPositions(W, H);
  }

  // Project permanently locked world label positions ("napisy są na stałe na mapie") — zero jumping on pan/zoom!
  const calBox = elementBox(btnOpenCalendar);
  const cloudEl = W > 860 ? brandCornerBtn?.querySelector('.corner-cloud') : null;
  const cloudBox = cloudEl ? elementBox(cloudEl) : null;

  for (const { el, place } of placeButtons) {
    const entry = resolvedPlaceWorld.get(place.id);
    if (!entry || !entry.ok || cam.zoom < (place.zoom || 1)) {
      el.style.visibility = 'hidden';
      el.style.pointerEvents = 'none';
      continue;
    }
    const pt = uvToScreen(entry.wx, entry.wy, cam);
    let inView = pt.x > -60 && pt.x < W + 60 && pt.y > -24 && pt.y < H + 24;
    if (inView && cam.zoom > 1.01) {
      const lblBox = { x: pt.x, y: pt.y, w: Math.max(48, el.offsetWidth), h: Math.max(24, el.offsetHeight) };
      if (boxesOverlap(lblBox, calBox, 10)) inView = false;
      if (inView && cloudBox) {
        const cloudCore = {
          x: cloudBox.x + cloudBox.w * 0.04,
          y: cloudBox.y + cloudBox.h * 0.08,
          w: cloudBox.w * 0.80,
          h: cloudBox.h * 0.78,
        };
        if (boxesOverlap(lblBox, cloudCore, 4)) inView = false;
      }
    }
    el.style.visibility = inView ? '' : 'hidden';
    el.style.pointerEvents = inView && place.title ? 'auto' : 'none';
    if (inView) {
      el.style.setProperty('--x', `${pt.x.toFixed(1)}px`);
      el.style.setProperty('--y', `${pt.y.toFixed(1)}px`);
    }
  }
}

function addCornerCloud() {
  const viewport = window.matchMedia('(min-width: 861px)');
  const build = () => {
    if (!viewport.matches || !brandCornerBtn || brandCornerBtn.querySelector('.corner-cloud')) return;
    const cloud = document.createElement('canvas');
    const noise = document.createElement('canvas');
    cloud.className = 'corner-cloud';
    cloud.setAttribute('aria-hidden', 'true');
    // Sculpted 980x480 3D Masurian cumulus cloud bank: airy upper domes ("chmura większa zza tam") + dense sunlit cushion behind logo & 5-category menu!
    const W = (cloud.width = 980);
    const H = (cloud.height = 480);
    const c = cloud.getContext('2d', { willReadFrequently: true });
    const nc = noise.getContext('2d');
    let rng = 24571;
    const next = () => {
      rng = (Math.imul(1664525, rng) + 1013904223) >>> 0;
      return rng / 4294967296;
    };
    const lobes = [
      // Organic asymmetric upper cumulus turrets & valleys (v = 0.25..0.40)
      [0.185, 0.425, 0.118, 0.195], [0.295, 0.325, 0.132, 0.225], [0.425, 0.255, 0.148, 0.245],
      [0.575, 0.285, 0.138, 0.225], [0.705, 0.238, 0.152, 0.255], [0.835, 0.315, 0.134, 0.225],
      [0.920, 0.435, 0.112, 0.205],
      // Dense sunlit middle & lower cushion behind raised MAZURY.holiday logo & 5-category menu
      [0.090, 0.575, 0.116, 0.205], [0.195, 0.505, 0.148, 0.265], [0.325, 0.475, 0.165, 0.295],
      [0.475, 0.468, 0.182, 0.305], [0.625, 0.472, 0.180, 0.302], [0.772, 0.492, 0.162, 0.288],
      [0.878, 0.568, 0.145, 0.252], [0.855, 0.735, 0.165, 0.245], [0.722, 0.758, 0.168, 0.258],
      [0.565, 0.766, 0.178, 0.268], [0.405, 0.748, 0.168, 0.252], [0.268, 0.732, 0.148, 0.228],
      [0.165, 0.708, 0.130, 0.198],
    ];
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const n = 8 << i;
      noise.width = n * 3;
      noise.height = n;
      const fieldImg = nc.createImageData(noise.width, n);
      for (let j = 0; j < fieldImg.data.length; j += 4) {
        fieldImg.data[j] = 255 * next();
        fieldImg.data[j + 1] = 255 * next();
        fieldImg.data[j + 2] = 255 * next();
        fieldImg.data[j + 3] = 255;
      }
      nc.putImageData(fieldImg, 0, 0);
      c.globalAlpha = [0.36, 0.25, 0.16, 0.11, 0.075, 0.045][i];
      c.drawImage(noise, 0, 0, W, H);
    }
    const field = c.getImageData(0, 0, W, H).data;
    const image = c.createImageData(W, H);
    const result = image.data;
    const density = new Float32Array(W * H);
    for (const [x, y, a, b] of lobes) {
      for (let j = Math.max(0, Math.floor(H * (y - b))); j < Math.min(H, H * (y + b)); j++) {
        const dy = (j / H - y) / b;
        for (let i = Math.max(0, Math.floor(W * (x - a))); i < Math.min(W, W * (x + a)); i++) {
          const dx = (i / W - x) / a;
          const k = j * W + i;
          const m = 1 - dx * dx - dy * dy;
          density[k] = Math.max(density[k], m) + 0.08 * Math.max(0, Math.min(density[k], m));
        }
      }
    }
    const smooth = (v) => {
      const cl = limitVal(v, 0, 1);
      return cl * cl * (3 - 2 * cl);
    };
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        const k = j * W + i;
        const l = 4 * k;
        const u = i / W;
        const v = j / H;
        const a = field[l] / 255 - 0.5;
        const b = field[l + 1] / 255 - 0.5;
        const f = field[l + 2] / 255 - 0.5;
        const dx = limitVal(i + Math.round(a * W * 0.124), 0, W - 1);
        const dy = limitVal(j + Math.round(b * H * 0.235), 0, H - 1);
        const d = density[dy * W + dx];
        // Dense opaque core behind raised logo & menu (v >= 0.30), airy sculpted cumulus domes above (v = 0.08..0.34)!
        const core = smooth(Math.min((u - 0.082) / 0.145, (0.976 - u) / 0.068, (v - 0.295) / 0.165, (0.952 - v) / 0.135) + a * 0.42);
        const body = smooth((d + 0.94 * f - 0.055) * 1.24);
        const rim = smooth(Math.min(u, 1 - u) * 13) * smooth(Math.min(v, 1 - v) * 9.5);
        const bright = smooth(0.46 + 0.90 * (0.5 - v) + 0.32 * d + 1.88 * f + 0.66 * a);
        const shade = (1 - bright) * (1 - 0.62 * core);
        result[l] = 255 - 38 * shade;
        result[l + 1] = 255 - 22 * shade;
        result[l + 2] = 255 - 10 * shade;
        result[l + 3] = 255 * rim * (1 - (1 - 0.985 * core) * (1 - 0.935 * body) * (1 - 0.52 * d));
      }
    }
    c.putImageData(image, 0, 0);
    brandCornerBtn.prepend(cloud);
  };
  build();
  viewport.addEventListener('change', build);
}

function dioramaSurface(model, id) {
  const surface = document.createElement('canvas');
  const w = (surface.width = model.width);
  const h = (surface.height = model.height);
  const c = surface.getContext('2d');
  c.drawImage(model, 0, 0);
  c.globalCompositeOperation = 'destination-in';
  const feather = (x, y, dx, dy) => {
    const g = c.createLinearGradient(x * w, y * h, (x + dx) * w, (y + dy) * h);
    g.addColorStop(0, '#000');
    g.addColorStop(0.7, '#0006');
    g.addColorStop(1, '#0000');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  };
  if (id === 'mikolajki') {
    feather(0.52, 0.798, 0, 0.14);
    feather(0.67, 0.84, 0.026, 0.097);
  } else if (id === 'skorupki') {
    feather(0.73, 0.731, 0.030, 0.078);
    feather(0.50, 0.873, 0, 0.095);
  } else if (id === 'fuleda') {
    feather(0.335, 0.855, -0.018, 0.092);
    feather(0.52, 0.925, 0, 0.063);
  } else if (id === 'stranda') {
    feather(0.493, 0.831, 0, 0.127);
  } else if (id === 'kisajno') {
    feather(0.518, 0.873, 0, 0.082);
  }
  model.close?.();
  return surface;
}

function openPlace(place) {
  if (state.activeLocId || !placesDialog || placesDialog.open) return;
  const block = document.getElementById('guide-image');
  block.replaceChildren();
  if (ATLAS_SITES[place.id] && monumentsSheet && harboursSheet) {
    const pic = document.createElement('canvas');
    const c = pic.getContext('2d');
    pic.width = 820;
    pic.height = 454;
    const [src] = ATLAS_SITES[place.id];
    const w = src[2];
    const h = src[3];
    const scale = Math.min(420 / h, 816 / w);
    const sky = c.createLinearGradient(0, 0, 0, pic.height);
    sky.addColorStop(0, '#e1f3fc');
    sky.addColorStop(1, HARBOUR_SITE_IDS.has(place.id) ? '#4ea3b8' : '#cedecc');
    c.fillStyle = sky;
    c.fillRect(0, 0, pic.width, pic.height);
    c.drawImage(
      HARBOUR_SITE_IDS.has(place.id) ? harboursSheet : monumentsSheet,
      ...src,
      410 - (w * scale) / 2,
      227 - (h * scale) / 2,
      w * scale,
      h * scale
    );
    pic.setAttribute('aria-label', `Ilustracja — ${place.title}`);
    block.append(pic);
  } else if (place.image) {
    const photo = new Image();
    photo.alt = place.alt || place.title;
    photo.src = `./assets/places/${place.image}.webp`;
    block.append(photo);
  } else if (basePlate && place.frame) {
    const thumb = document.createElement('canvas');
    const t = thumb.getContext('2d');
    thumb.width = 820;
    thumb.height = 382;
    const [u, v] = place.frame;
    const w = 820;
    const h = 382;
    t.drawImage(
      basePlate,
      limitVal(Math.round(u * basePlate.width - w / 2), 0, basePlate.width - w),
      limitVal(Math.round(v * basePlate.height - h / 2), 0, basePlate.height - h),
      w,
      h,
      0,
      0,
      w,
      h
    );
    thumb.setAttribute('aria-label', 'Fragment makiety Mazur');
    block.append(thumb);
  }
  document.getElementById('guide-title').textContent = place.title;
  document.getElementById('guide-body').textContent = place.copy;
  document.getElementById('guide-more').href = place.url;
  const [lat, lon] = place.gps;
  document.getElementById('guide-location').href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;
  setHoveredZone(null);
  placesDialog.showModal();
}

function addPlaceNames() {
  if (!placeLayer) return;
  placeLayer.replaceChildren();
  placeButtons.length = 0;
  for (const place of MAP_WATER_LABELS) {
    const el = document.createElement(place.title ? 'button' : 'div');
    el.className = `geo-name${place.town ? ' town' : ''}`;
    el.dataset.place = place.id;
    el.textContent = place.text;
    if (place.sub) {
      const sub = document.createElement('span');
      sub.textContent = place.sub;
      el.append(sub);
    }
    if (place.title) {
      el.type = 'button';
      el.setAttribute('aria-label', `${place.text} · ${place.title}`);
      el.addEventListener('click', () => openPlace(place));
    }
    placeLayer.append(el);
    placeButtons.push({ el, place });
  }
  document.getElementById('guide-close')?.addEventListener('click', () => placesDialog?.close());
  placesDialog?.addEventListener('click', (e) => {
    if (e.target === placesDialog) placesDialog.close();
  });
  document.fonts?.ready?.then(() => {
    lastLabelFrame = '';
    resolvedKey = '';
    placeWorldKey = '';
  });
}

function linkOfferAddresses() {
  if (!locAddressEl || locAddressEl.parentElement?.classList.contains('atlas-address')) return;
  const a = document.createElement('a');
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.className = 'atlas-address';
  locAddressEl.before(a);
  a.append(locAddressEl);
  new MutationObserver(() => {
    const ll = ATLAS_POSITIONS[state.activeLocId || state.detailLocId];
    if (!ll) return;
    const [lat, lon] = ll;
    a.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=18/${lat}/${lon}`;
    a.title = state.activeLocId === 'stillo'
      ? 'Port Stranda · miejsce odbioru jachtu Stillo 30 VIP'
      : 'Pokaż lokalizację w OpenStreetMap';
  }).observe(locAddressEl, { childList: true });
}

function enableLandmarkClick() {
  const findLandmark = (e) => {
    if (state.activeLocId || state.dive.progress > 0 || findLocationAtPointer(e.clientX, e.clientY)) return null;
    const cam = getOverviewRenderCam();
    let match = null;
    let best = 1.0;
    for (const place of MAP_WATER_LABELS) {
      const id = place.id;
      if (!(id in ATLAS_SITES) && id !== 'ryn') continue;
      let r;
      if (id === 'ryn') {
        const pt = uvToScreen(...ATLAS_POINTS.ryn, cam);
        r = { x: pt.x - 0.011 * pt.pxW, y: pt.y - 0.025 * pt.pxH, w: 0.066 * pt.pxW, h: 0.060 * pt.pxH };
      } else {
        r = landmarkRect(id, cam);
      }
      const dist = Math.hypot((e.clientX - r.x) / Math.max(13, r.w * 0.51), (e.clientY - r.y) / Math.max(13, r.h * 0.52));
      if (dist < best) {
        best = dist;
        match = place;
      }
    }
    const bridge = uvToScreen(...ATLAS_POINTS.most, cam);
    if (!match && Math.hypot(e.clientX - bridge.x, e.clientY - bridge.y) < Math.max(7, 0.004 * bridge.pxW)) {
      return MAP_WATER_LABELS.find((p) => p.id === 'niegocin') || null;
    }
    return match;
  };

  canvas.addEventListener('pointermove', (e) => {
    if (!state.activeLocId && !state.drag.active && !state.hoveredZoneId) {
      canvas.classList.toggle('is-pointer', Boolean(findLandmark(e)));
    }
  });
  canvas.addEventListener('click', (e) => {
    if (state.drag.moved) return;
    const place = findLandmark(e);
    if (place) openPlace(place);
  });
}

function enablePinch() {
  let pair = null;
  const gap = () => {
    const [a, b] = [...activeTouchPointers.values()];
    return { dist: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
  };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || state.activeLocId) return;
    activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activeTouchPointers.size === 2) {
      state.drag.active = false;
      state.drag.moved = true;
      const center = gap();
      pair = { ...center, zoom: state.cam.zoom, anchor: screenToOverviewWorld(center.x, center.y) };
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!activeTouchPointers.has(e.pointerId)) return;
    activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!pair || activeTouchPointers.size !== 2) return;
    const { dist, x, y } = gap();
    const { sx, sy } = getOverviewScale();
    const zoom = limitVal((pair.zoom * dist) / Math.max(1, pair.dist), 1, 4);
    state.cam = {
      zoom,
      ...clampFocal(
        pair.anchor.wx - (x / window.innerWidth - 0.5) / (sx * zoom),
        pair.anchor.wy - (y / window.innerHeight - 0.5) / (sy * zoom),
        zoom
      ),
    };
  });
  for (const ev of ['pointerup', 'pointercancel']) {
    window.addEventListener(ev, (e) => {
      activeTouchPointers.delete(e.pointerId);
      if (activeTouchPointers.size < 2) pair = null;
      if (ev === 'pointercancel') state.drag.active = false;
    });
  }
}

const yieldToMain = () => (
  typeof globalThis.scheduler?.yield === 'function'
    ? globalThis.scheduler.yield()
    : new Promise((resolve) => setTimeout(resolve, 0))
);

let introLoadPct = 0.08;
function setIntroProgress(ratio) {
  introLoadPct = Math.max(introLoadPct, Math.min(1, ratio));
  const progEl = document.getElementById('intro-progress');
  const fillEl = document.getElementById('intro-progress-fill');
  if (progEl) progEl.value = Math.round(introLoadPct * 100);
  if (fillEl) fillEl.style.setProperty('--prog', introLoadPct.toFixed(3));
}

async function initFront4216(img) {
  ensureAtlasDom();
  basePlate = img;
  state.plateW = img.width || 3840;
  state.plateH = img.height || 2160;
  setIntroProgress(0.42);
  await yieldToMain();

  buildWaterGrid(img);
  brandCornerBtn?.querySelector('use')?.setAttribute('href', '#mh-full-logo-dark');
  setIntroProgress(0.54);

  await earlyAtlasAssetsPromise;
  setIntroProgress(0.76);
  await yieldToMain();

  addCornerCloud();
  await yieldToMain();
  shoreTile = buildShoreMaterial(img);
  setIntroProgress(0.90);
  await yieldToMain();

  resetAtlas();
  updateMapMetrics();
  addPlaceNames();
  linkOfferAddresses();
  enableLandmarkClick();
  enablePinch();
  if (document.fonts?.ready) {
    try { await document.fonts.ready; } catch { /* ignore */ }
  }
  setIntroProgress(0.96);

  window.addEventListener('resize', updateMapMetrics, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !state.activeLocId && !document.querySelector('dialog[open]')) {
      resetAtlas();
    }
  });

  for (const layer of [placeLayer, mapPinsEl]) {
    layer?.addEventListener('wheel', (e) => {
      if (state.activeLocId || state.dive.anim) return;
      e.preventDefault();
      canvas.dispatchEvent(new WheelEvent('wheel', {
        clientX: e.clientX,
        clientY: e.clientY,
        deltaY: e.deltaY,
        cancelable: true,
      }));
    }, { passive: false });
  }
}

let cachedPinNodes = [];
const pinLastPos = new Map();

function setPinSpinRate(pinEl, rate) {
  if (!pinEl) return;
  const puck = pinEl.querySelector('.map-pin__puck');
  if (!puck || typeof puck.getAnimations !== 'function') return;
  for (const anim of puck.getAnimations()) {
    try {
      if (typeof anim.updatePlaybackRate === 'function') anim.updatePlaybackRate(rate);
      else anim.playbackRate = rate;
    } catch { /* ignore */ }
  }
}

function formatPinOneLine(raw) {
  const str = String(raw || '');
  const dashIdx = str.lastIndexOf(' - ');
  if (dashIdx > 0) {
    return `${str.slice(0, dashIdx)} <span class="map-pin__city">${str.slice(dashIdx + 1)}</span>`;
  }
  return str;
}

function buildNavigationUI() {
  // 3 shaded 3D porcelain rim layers + front + back = 5 ultra-fast GPU layers
  const rimSlices = [-2.2, 0.0, 2.2]
    .map((z) => `<span class="puck-rim" style="transform:translateZ(${z}px)" aria-hidden="true"></span>`)
    .join('');

  // ALL 6 Locations (including Houseboat Stillo 30) use the EXACT SAME Style-A block + animated 3D spinning MH medallion above it!
  mapPinsEl.innerHTML = LOCATIONS.map((loc, idx) => `
    <button
      type="button"
      class="map-pin"
      data-id="${loc.id}"
      data-tone="${loc.accentTheme}"
      style="--pin-delay: ${(-idx * 1.12).toFixed(2)}s"
      aria-label="${loc.title} (${loc.priceFrom})"
    >
      <span class="map-pin__medallion" aria-hidden="true">
        <span class="map-pin__puck">
          ${rimSlices}
          <span class="puck-face puck-face--front">
            <svg class="map-pin__face"><use href="#mh-crest-vivid"/></svg>
          </span>
          <span class="puck-face puck-face--back">
            <svg class="map-pin__face"><use href="#mh-crest-vivid"/></svg>
          </span>
        </span>
      </span>
      <span class="map-pin__plaque">
        <span class="map-pin__text">
          <span class="map-pin__title">${formatPinOneLine(loc.pinTitle)}</span>
        </span>
        <span class="map-pin__price">${loc.priceFrom}</span>
      </span>
    </button>
  `).join('');

  cachedPinNodes = [...mapPinsEl.querySelectorAll('.map-pin')].map((el) => ({
    el,
    loc: LOCATIONS.find((l) => l.id === el.dataset.id),
  }));
  pinLastPos.clear();

  cachedPinNodes.forEach(({ el }) => {
    const id = el.dataset.id;
    el.addEventListener('pointerenter', () => {
      setHoveredZone(id);
      const locObj = LOCATIONS.find((l) => l.id === id);
      if (locObj) ensureSceneTextureLoaded(locObj);
    });
    el.addEventListener('pointerleave', () => {
      setHoveredZone(null);
      el.classList.remove('is-launching');
    });
    el.addEventListener('focus', () => {
      setHoveredZone(id);
    });
    el.addEventListener('blur', () => {
      setHoveredZone(null);
      el.classList.remove('is-launching');
    });
    el.addEventListener('pointerdown', () => {
      el.classList.add('is-launching');
    });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      el.classList.add('is-launching');
      setTimeout(() => {
        el.classList.remove('is-launching');
      }, 950);
      flyToLocation(id);
    });
  });

  // Sleek 1-Row Mobile & Tablet Portrait 5-Category Bar (unlocks all 5 categories on mobile while freeing +120px of full-screen 3D map!)
  const mobCats = [
    { id: 'apartamenty', label: 'Apartamenty' },
    { id: 'domki',       label: 'Domki' },
    { id: 'pokoje',      label: 'Pokoje' },
    { id: 'czarter',     label: 'Czarter' },
    { id: 'atrakcje',    label: 'Atrakcje' },
  ];
  mobileLocBarEl.innerHTML = mobCats.map((c) => `
    <button type="button" class="mob-cat-btn" data-cat="${c.id}">${c.label}</button>
  `).join('');

  mobileLocBarEl.querySelectorAll('.mob-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => openCategoryPage(btn.dataset.cat));
  });
}

function updateActivePointReadout() {
  // Cleaned: slide-out drawer is intentionally minimalist (4 blocks max)
}

function setOfferDrawerCollapsed(collapsed) {
  state.offerCollapsed = Boolean(collapsed);
  document.body.classList.toggle('is-offer-collapsed', state.offerCollapsed);
  if (offerReopenBtn) {
    offerReopenBtn.hidden = !(Boolean(state.activeLocId) && state.offerCollapsed);
  }
}

function renderSceneHotspots(loc) {
  state.activeHotspotIdx = 0;
  const hsList = loc.hotspots || [];
  sceneHotspotsEl.innerHTML = hsList.map((hs, idx) => `
    <button
      type="button"
      class="scene-hs ${idx === 0 ? 'is-active' : ''}"
      data-idx="${idx}"
      data-tone="${hs.tone || 'blue'}"
      style="--hs-delay: ${(-idx * 0.55).toFixed(2)}s"
      aria-label="${hs.tag ? `${hs.tag}: ` : ''}${hs.title} — ${hs.sub}"
    >
      <span class="scene-hs__ring" aria-hidden="true"></span>
      <span class="scene-hs__dot" aria-hidden="true"></span>
      <span class="scene-hs__tip" aria-hidden="true">
        <strong>${hs.title}</strong>
        <span>${hs.price ? `${hs.price} · ` : ''}${hs.sub}</span>
      </span>
    </button>
  `).join('');

  updateActivePointReadout(loc, 0);

  sceneHotspotsEl.querySelectorAll('.scene-hs').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.idx);
      const hs = hsList[idx];
      if (!hs) return;
      state.activeHotspotIdx = idx;
      sceneHotspotsEl.querySelectorAll('.scene-hs').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      updateActivePointReadout(loc, idx);

      if (state.offerCollapsed) {
        setOfferDrawerCollapsed(false);
      }

      if (typeof hs.unitIdx === 'number' && loc.units[hs.unitIdx]) {
        selectUnitIndex(loc, hs.unitIdx, false, true, false);
      }
      if (typeof hs.photoIdx === 'number' && loc.photos[hs.photoIdx]) {
        setGallerySlide(hs.photoIdx);
      }
    });
  });
}

function positionOverlays() {
  const W = window.innerWidth;
  const H = window.innerHeight;

  if (state.dive.progress < 0.35) {
    const ovCam = getOverviewRenderCam();
    for (let i = 0; i < cachedPinNodes.length; i++) {
      const { el, loc } = cachedPinNodes[i];
      if (!loc) continue;
      const pt = getSafePinScreenPos(loc, ovCam, W, H);
      const prev = pinLastPos.get(loc.id);
      if (!prev || Math.abs(prev.x - pt.x) > 0.12 || Math.abs(prev.y - pt.y) > 0.12) {
        pinLastPos.set(loc.id, pt);
        el.style.setProperty('--px', `${pt.x.toFixed(1)}px`);
        el.style.setProperty('--py', `${pt.y.toFixed(1)}px`);
      }
    }
  }

  if (state.dive.progress > 0.55 && W > 860) {
    const loc = LOCATIONS.find((l) => l.id === state.detailLocId);
    if (!loc) return;
    const detCam = getDetailRenderCam();
    const detScale = getDetailCoverScale();
    const panelWidthEst = Math.min(620, Math.max(460, W * 0.37));
    const maxRightEdge = !state.offerCollapsed ? (W - panelWidthEst - 38) : (W - 28);

    sceneHotspotsEl.querySelectorAll('.scene-hs').forEach((el) => {
      const idx = Number(el.dataset.idx);
      const hs = loc.hotspots?.[idx];
      if (!hs) return;
      const pt = uvToScreen(hs.x, hs.y, detCam, detScale);
      const cx = Math.max(28, Math.min(maxRightEdge, pt.x));
      const cy = Math.max(92, Math.min(H - 28, pt.y));
      el.style.left = `${cx.toFixed(1)}px`;
      el.style.top = `${cy.toFixed(1)}px`;
    });
  }
}

function setHoveredZone(id) {
  if (state.hoveredZoneId === id) return;
  state.hoveredZoneId = id;
  canvas.classList.toggle('is-pointer', Boolean(id));
  cachedPinNodes.forEach(({ el }) => {
    const on = el.dataset.id === id;
    el.classList.toggle('is-active', on);
  });
  if (stilloWaterPin) stilloWaterPin.classList.toggle('is-active', id === 'stillo');
  window.dispatchEvent(new CustomEvent('mh:presenter-focus', { detail: { id } }));
}

// =========================================================================
// RIGHT-SIDE SLIDE-OUT BOOKING & APARTMENT OFFERS DRAWER
// =========================================================================
function setGallerySlide(idx) {
  const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
  const slides = [...galleryStageEl.querySelectorAll('.gal-slide')];
  const dots = [...galleryDotsEl.querySelectorAll('.gal-dot')];
  const thumbs = [...galleryThumbsEl.querySelectorAll('.op-thumb')];
  if (!slides.length || !loc) return;

  state.galIdx = (idx + slides.length) % slides.length;
  slides.forEach((el, i) => el.classList.toggle('is-active', i === state.galIdx));
  dots.forEach((el, i) => {
    el.classList.toggle('is-active', i === state.galIdx);
    el.setAttribute('aria-selected', String(i === state.galIdx));
  });
  thumbs.forEach((el, i) => el.classList.toggle('is-active', i === state.galIdx));

  const photo = loc.photos[state.galIdx];
  galleryCaptionEl.textContent = photo ? (photo.shortCap || photo.alt) : '';
  if (lbDialog.open && photo) {
    lbImg.src = photo.src;
    lbImg.alt = photo.alt;
    lbCaption.textContent = photo.alt;
  }
}

function computeUnitStaySum(loc, unit) {
  const nights = nightsBetween(state.cal.start, state.cal.end);
  const baseRate = unit?.nightly || loc.baseNightly;
  let sum = 0;
  for (let i = 0; i < nights; i++) {
    const d = new Date(state.cal.start.getFullYear(), state.cal.start.getMonth(), state.cal.start.getDate() + i);
    const isWknd = d.getDay() === 5 || d.getDay() === 6;
    sum += (loc.id === 'skorupki' && isWknd) ? 750 : baseRate;
  }
  return { nights, sum };
}

function getLocationDayStatus(loc, year, month, day, daysInMonth) {
  const seeds = loc?.busyDaysSeed || [4, 5, 13, 14, 22, 23];
  const shift = ((year * 12 + month) * 3) % 7;
  const busySet = new Set(
    seeds
      .map((d) => ((d - 1 + shift) % Math.max(28, daysInMonth)) + 1)
      .filter((d) => d >= 1 && d <= daysInMonth)
  );
  const isBusy = busySet.has(day);
  const prevBusy = busySet.has(day - 1);
  const nextBusy = busySet.has(day + 1);
  if (isBusy && !prevBusy) return 'checkin';   // Możliwy wyjazd rano / zajęte od popołudnia -> diagonal split
  if (!isBusy && prevBusy) return 'checkout';  // Możliwy przyjazd po wyjeździe gości -> diagonal split
  if (isBusy) return 'busy';
  return 'free';
}

/* Snap stay range onto a genuinely free consecutive window for a resort so default selection never straddles busy red days */
function snapRangeToFreeWindow(loc, nights = 4) {
  if (!loc) return;
  const year = state.cal.viewYear;
  const month = state.cal.viewMonth;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = stripTime(new Date()).getTime();

  const isNightOpen = (d) => {
    if (d < 1 || d > daysInMonth) return false;
    const t = new Date(year, month, d).getTime();
    if (t < today) return false;
    const st = getLocationDayStatus(loc, year, month, d, daysInMonth);
    return st === 'free' || st === 'checkout';
  };

  // Check if current selection already avoids busy nights
  let currentClean = state.cal.start.getFullYear() === year && state.cal.start.getMonth() === month;
  if (currentClean) {
    const sDay = state.cal.start.getDate();
    for (let k = 0; k < nights; k++) {
      if (!isNightOpen(sDay + k)) { currentClean = false; break; }
    }
    if (currentClean) {
      state.cal.end = new Date(year, month, sDay + nights);
      return;
    }
  }

  for (let d = 1; d <= Math.max(1, daysInMonth - nights); d++) {
    let ok = true;
    for (let k = 0; k < nights; k++) {
      if (!isNightOpen(d + k)) { ok = false; break; }
    }
    if (ok) {
      state.cal.start = new Date(year, month, d);
      state.cal.end = new Date(year, month, d + nights);
      state.cal.pickingEnd = false;
      return;
    }
  }
}

function renderAvailabilityCalendarInto(monthEl, gridEl, loc) {
  if (!monthEl || !gridEl || !loc) return;
  const { viewYear, viewMonth, start, end } = state.cal;
  monthEl.textContent = `${MONTHS_PL[viewMonth]} ${viewYear}`;

  const firstDay = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const today = stripTime(new Date());
  const sTime = stripTime(start).getTime();
  const eTime = stripTime(end).getTime();

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push('<span class="avail-day avail-day--empty is-empty-slot" aria-hidden="true"></span>');
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cur = new Date(viewYear, viewMonth, day);
    const t = cur.getTime();
    const dow = cur.getDay();
    const isWknd = dow === 0 || dow === 6;
    const past = t < today.getTime();
    const st = getLocationDayStatus(loc, viewYear, viewMonth, day, daysInMonth);
    const isEdge = t === sTime || t === eTime;
    const inRange = t > sTime && t < eTime;
    const cls = [
      'avail-day',
      isWknd ? 'is-wknd' : '',
      past ? 'is-past' : '',
      st === 'busy' ? 'is-busy' : '',
      inRange ? 'is-in-range' : '',
      isEdge ? 'is-edge' : '',
    ].filter(Boolean).join(' ');
    const disabled = past || st === 'busy';
    cells.push(`<button type="button" class="${cls}" data-avail-day="${day}" ${disabled ? 'disabled' : ''}>${day}</button>`);
  }

  const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  for (let k = startOffset + daysInMonth; k < totalSlots; k++) {
    cells.push('<span class="avail-day avail-day--empty is-empty-slot" aria-hidden="true"></span>');
  }

  gridEl.classList.toggle('is-six-rows', totalSlots > 35);
  gridEl.innerHTML = cells.join('');
  gridEl.querySelectorAll('.avail-day[data-avail-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = new Date(viewYear, viewMonth, Number(btn.dataset.availDay));
      if (!state.cal.pickingEnd || picked <= state.cal.start) {
        state.cal.start = picked;
        state.cal.end = new Date(viewYear, viewMonth, picked.getDate() + 3);
        state.cal.pickingEnd = true;
      } else {
        state.cal.end = picked;
        state.cal.pickingEnd = false;
      }
      updateCalendarSummaryUI();
      renderCalendarGrid();
      renderQuotes();
      syncActiveAvailabilityCalendars();
    });
  });
}

function syncActiveAvailabilityCalendars() {
  if (state.catPageOpen) {
    renderCategoryPage();
  }
  const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
  if (!loc) return;
  renderAvailabilityCalendarInto(drawerCalMonthEl, drawerCalDaysEl, loc);
  if (state.subpageOpen) {
    renderAvailabilityCalendarInto(spCalMonthEl, spCalDaysEl, loc);
  }
}

function applySeasonPreset(key, locFallback = null) {
  const targetYear = 2027;
  if (key === 'sylwester') {
    state.cal.start = new Date(2026, 11, 30);
    state.cal.end = new Date(2027, 0, 3);
    state.cal.viewYear = 2026;
    state.cal.viewMonth = 11;
  } else if (key === 'wielkanoc') {
    state.cal.start = new Date(targetYear, 2, 26);
    state.cal.end = new Date(targetYear, 2, 30);
    state.cal.viewYear = targetYear;
    state.cal.viewMonth = 2;
  } else if (key === 'majowka') {
    state.cal.start = new Date(targetYear, 4, 1);
    state.cal.end = new Date(targetYear, 4, 5);
    state.cal.viewYear = targetYear;
    state.cal.viewMonth = 4;
  } else if (key === 'bozecialo') {
    state.cal.start = new Date(targetYear, 4, 27);
    state.cal.end = new Date(targetYear, 4, 31);
    state.cal.viewYear = targetYear;
    state.cal.viewMonth = 4;
  } else if (key === 'wakacje') {
    state.cal.viewYear = targetYear;
    state.cal.viewMonth = 6;
    if (locFallback) snapRangeToFreeWindow(locFallback, 7);
    else {
      state.cal.start = new Date(targetYear, 6, 10);
      state.cal.end = new Date(targetYear, 6, 17);
    }
  } else {
    const nowD = new Date();
    const fri = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate() + ((5 - nowD.getDay() + 7) % 7 || 7));
    state.cal.start = fri;
    state.cal.end = new Date(fri.getFullYear(), fri.getMonth(), fri.getDate() + 2);
    state.cal.viewYear = fri.getFullYear();
    state.cal.viewMonth = fri.getMonth();
  }
  state.cal.pickingEnd = false;
  document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.preset === key));
  document.querySelectorAll('#drawer-quick-periods .oqp-btn, #sp-quick-periods .oqp-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.season === key));
  updateCalendarSummaryUI();
  renderCalendarGrid();
  renderQuotes();
  syncActiveAvailabilityCalendars();
}

function updateLivePanelQuote() {
  const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
  if (!loc) return;
  const unit = loc.units[state.selectedUnitIdx] || loc.units[0];
  const { nights, sum } = computeUnitStaySum(loc, unit);
  const shortRange = `${formatShortDate(state.cal.start)} – ${formatShortDate(state.cal.end)}`;
  const nightWord = nights === 1 ? 'noc' : (nights < 5 ? 'noce' : 'nocy');

  if (drawerAvailQuoteEl) {
    drawerAvailQuoteEl.textContent = `${shortRange} (${nights} ${nightWord}) · od ${sum.toLocaleString('pl-PL')} zł`;
  }
  if (drawerBottomDatesEl) {
    drawerBottomDatesEl.textContent = `${shortRange} · ${nights} ${nightWord}`;
  }
  if (drawerBottomInfoEl) {
    const capPart = unit?.guests ? unit.guests.split('·')[0].trim() : `do ${loc.maxGuests} osób`;
    const perkPart = unit?.highlights?.[0] || loc.badgeText || '';
    drawerBottomInfoEl.textContent = perkPart ? `${capPart} · ${perkPart}` : capPart;
  }
  if (drawerBottomNightsKickerEl) {
    drawerBottomNightsKickerEl.textContent = `RAZEM (${nights} ${nightWord.toUpperCase()})`;
  }
  if (drawerBottomTotalEl) {
    drawerBottomTotalEl.textContent = `od ${sum.toLocaleString('pl-PL')} zł`;
  }
  if (spStayRangeEl) {
    spStayRangeEl.textContent = `${shortRange} · ${nights} ${nightWord}`;
  }
  if (spStayUnitEl) {
    spStayUnitEl.textContent = unit ? unit.name : loc.title;
  }
  if (spStayTotalEl) {
    spStayTotalEl.textContent = `od ${sum.toLocaleString('pl-PL')} zł`;
  }
}

function selectUnitIndex(loc, idx, switchPhoto = true, _scrollCard = false, syncHotspot = true) {
  state.selectedUnitIdx = idx;
  const unit = loc.units[idx] || loc.units[0];
  if (unit && locPriceBadgeEl) {
    locPriceBadgeEl.textContent = unit.price.replace(/\s*\/\s*doba$/i, '');
  }
  updateLivePanelQuote();

  if (syncHotspot) {
    const matchingHsIdx = (loc.hotspots || []).findIndex((h) => h.unitIdx === idx);
    if (matchingHsIdx >= 0) {
      state.activeHotspotIdx = matchingHsIdx;
      sceneHotspotsEl.querySelectorAll('.scene-hs').forEach((b, i) => b.classList.toggle('is-active', i === matchingHsIdx));
    }
  }

  if (switchPhoto && unit && typeof unit.photoIdx === 'number' && loc.photos[unit.photoIdx]) {
    setGallerySlide(unit.photoIdx);
  }
  updateLivePanelQuote();
  if (state.subpageOpen) {
    populateSubpage(loc, idx);
  }
}

function populateOfferPanel(loc, unitIdx = 0, preserveDates = false) {
  state.selectedUnitIdx = unitIdx;
  state.galIdx = 0;

  if (!preserveDates) {
    snapRangeToFreeWindow(loc, Math.max(2, nightsBetween(state.cal.start, state.cal.end)));
  }
  updateCalendarSummaryUI();

  locPagerLabel.textContent = loc.shortName;
  if (ortTitleEl) ortTitleEl.textContent = `${loc.shortName} · ${loc.priceFrom}`;

  if (opBadgeLbl) opBadgeLbl.textContent = loc.badgeText || 'Bezpośrednio nad wodą';
  galCountLbl.textContent = `Powiększ (${loc.photos.length})`;

  locEyebrowEl.textContent = loc.drawerTag || loc.eyebrow;
  locTitleEl.textContent = loc.title;
  locPriceBadgeEl.textContent = loc.priceFrom;
  locAddressEl.textContent = loc.address;
  if (locLeadEl) locLeadEl.textContent = loc.lead;
  if (drawerAvailTitleEl) {
    drawerAvailTitleEl.textContent = 'Wolne terminy';
  }

  // BLOCK 2: 4 Clean Advantage Icon Tiles ("niżej ikonki zalet")
  locAmenitiesEl.innerHTML = (loc.amenities || []).slice(0, 4).map((a) => `
    <span class="op-amenity" data-tone="${a.tone || 'blue'}">
      <span class="op-amenity__ic" aria-hidden="true">${METRIC_ICONS[a.icon] || METRIC_ICONS.anchor}</span>
      <span>${a.label}</span>
    </span>
  `).join('');

  // BLOCK 1: Top Photos + Thumbnails ("zdjęcia góra")
  galleryStageEl.innerHTML = loc.photos.map((p, i) => `
    <div class="gal-slide ${i === 0 ? 'is-active' : ''}">
      <img src="${p.src}" alt="${p.alt}" decoding="async" ${i > 0 ? 'fetchpriority="low" loading="lazy"' : ''}>
    </div>
  `).join('');

  galleryDotsEl.innerHTML = loc.photos.map((p, i) => `
    <button type="button" class="gal-dot ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Zdjęcie ${i + 1}"></button>
  `).join('');

  galleryDotsEl.querySelectorAll('.gal-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => setGallerySlide(i));
  });

  galleryThumbsEl.innerHTML = loc.photos.map((p, i) => `
    <button type="button" class="op-thumb ${i === 0 ? 'is-active' : ''}" aria-label="Pokaż zdjęcie ${i + 1}">
      <img src="${p.src}" alt="" decoding="async">
    </button>
  `).join('');

  offerPanelEl.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.retried) return;
      img.dataset.retried = '1';
      const base = img.getAttribute('src').split('?')[0];
      setTimeout(() => { img.src = `${base}?r=1`; }, 120);
    });
  });

  galleryThumbsEl.querySelectorAll('.op-thumb').forEach((th, i) => {
    th.addEventListener('click', () => setGallerySlide(i));
  });

  renderSceneHotspots(loc);
  const initialPhoto = typeof loc.units[unitIdx]?.photoIdx === 'number' ? loc.units[unitIdx].photoIdx : 0;
  setGallerySlide(initialPhoto);
  syncActiveAvailabilityCalendars();
  updateLivePanelQuote();
  opScrollEl.scrollTop = 0;
}

// =========================================================================
// IN-APP DEDICATED RESORT SUBPAGE (OPENS ON "SPRAWDŹ OFERTĘ · WIĘCEJ")
// =========================================================================
function renderSubpageGallery(loc) {
  if (!spGalleryGridEl) return;
  const photos = state.spPhotosExpanded ? loc.photos : loc.photos.slice(0, 3);
  spGalleryGridEl.innerHTML = photos.map((p, idx) => `
    <button type="button" class="sp-gal-item" data-photo-idx="${idx}" aria-label="Powiększ zdjęcie: ${p.alt}">
      <img src="${p.src}" alt="${p.alt}" decoding="async">
    </button>
  `).join('');

  spGalleryGridEl.querySelectorAll('.sp-gal-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.photoIdx || 0);
      setGallerySlide(idx);
      const photo = loc.photos[idx];
      if (!photo) return;
      lbImg.src = photo.src;
      lbImg.alt = photo.alt;
      lbCaption.textContent = photo.alt;
      lbDialog.showModal();
    });
  });

  if (spMorePhotosBtn) {
    if (loc.photos.length <= 3) {
      spMorePhotosBtn.hidden = true;
    } else {
      spMorePhotosBtn.hidden = false;
      spMorePhotosBtn.textContent = state.spPhotosExpanded
        ? '▲ Zwiń dodatkowe zdjęcia'
        : `▼ Zobacz więcej zdjęć (${loc.photos.length})`;
    }
  }
}

function populateSubpage(loc, unitIdx = state.selectedUnitIdx) {
  if (!subpageEl || !loc) return;
  const unit = loc.units?.[unitIdx] || loc.units?.[0];
  const heroPhoto = loc.photos?.[typeof unit?.photoIdx === 'number' ? unit.photoIdx : 0] || loc.photos?.[0];

  if (spHeroImgEl && heroPhoto) {
    spHeroImgEl.src = heroPhoto.src;
    spHeroImgEl.alt = heroPhoto.alt;
  }
  if (spAddressEl) spAddressEl.textContent = loc.address;
  if (spTitleEl) spTitleEl.textContent = loc.units.length > 1 && unit ? `${loc.title} — ${unit.name}` : loc.title;

  // Feature pills under Hero Title
  if (spFeaturePillsEl) {
    spFeaturePillsEl.innerHTML = (loc.amenities || []).map((a) => `
      <span class="sp-feat-pill">
        ${METRIC_ICONS[a.icon] || METRIC_ICONS.anchor}
        <span>${a.label}</span>
      </span>
    `).join('');
  }

  // Topbar & inline variant selector when resort has multiple apartments (Stranda, Kisajno, Fuleda, Stillo)
  if (spUnitTabsEl) {
    if ((loc.units || []).length > 1) {
      spUnitTabsEl.innerHTML = loc.units.map((u, idx) => `
        <button type="button" class="sp-unit-tab ${idx === unitIdx ? 'is-active' : ''}" data-u-idx="${idx}">
          ${u.name.replace(/^Apartamenty?\s+/i, '')}
        </button>
      `).join('');
      spUnitTabsEl.querySelectorAll('.sp-unit-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.uIdx);
          const chosen = loc.units[i];
          if (chosen?.flyToSceneId && chosen.flyToSceneId !== loc.id) {
            const targetLoc = LOCATIONS.find((l) => l.id === chosen.flyToSceneId);
            if (targetLoc) {
              state.activeLocId = targetLoc.id;
              state.detailLocId = targetLoc.id;
              populateOfferPanel(targetLoc, 0);
              populateSubpage(targetLoc, 0);
              return;
            }
          }
          state.selectedUnitIdx = i;
          populateSubpage(loc, i);
        });
      });
    } else {
      spUnitTabsEl.innerHTML = '';
    }
  }

  if (spAboutHeadingEl) {
    spAboutHeadingEl.textContent = loc.id === 'skorupki'
      ? 'O domkach'
      : (loc.isCharter ? 'O jachcie Stillo 30 VIP' : 'O obiekcie i apartamencie');
  }
  if (spLeadEl) {
    spLeadEl.textContent = (unit && loc.units.length > 1)
      ? `${loc.lead}\n\n${unit.name} (${unit.guests}): ${unit.desc}`
      : loc.lead;
    spLeadEl.style.whiteSpace = 'pre-line';
  }

  if (spVariantsSectionEl && spVariantsGridEl) {
    if ((loc.units || []).length > 1) {
      spVariantsSectionEl.hidden = false;
      spVariantsGridEl.innerHTML = loc.units.map((u, idx) => `
        <button type="button" class="sp-var-card ${idx === unitIdx ? 'is-selected' : ''}" data-u-idx="${idx}">
          <div class="sp-var-top">
            <span class="sp-var-kicker">${u.codeBadge || loc.shortName}</span>
            <span class="sp-var-price">${u.price}</span>
          </div>
          <strong class="sp-var-name">${u.name}</strong>
          <span class="sp-var-guests">${u.guests}</span>
          <p class="sp-var-desc">${u.desc}</p>
        </button>
      `).join('');
      spVariantsGridEl.querySelectorAll('.sp-var-card').forEach((card) => {
        card.addEventListener('click', () => {
          const i = Number(card.dataset.uIdx);
          state.selectedUnitIdx = i;
          populateSubpage(loc, i);
        });
      });
    } else {
      spVariantsSectionEl.hidden = true;
      spVariantsGridEl.innerHTML = '';
    }
  }

  renderSubpageGallery(loc);

  if (spAmenHeadingEl) {
    spAmenHeadingEl.textContent = loc.subpageHeading || 'Udogodnienia';
  }
  if (spRoomGridEl) {
    spRoomGridEl.innerHTML = (loc.roomAmenities || []).map((rm) => `
      <article class="sp-room-card">
        <div class="sp-room-icon" aria-hidden="true">${METRIC_ICONS[rm.icon] || METRIC_ICONS.home}</div>
        <h3 class="sp-room-title">${rm.title}</h3>
        <p class="sp-room-desc">${rm.desc}</p>
      </article>
    `).join('');
  }

  if (spPriceFromEl) {
    spPriceFromEl.textContent = (unit?.price || loc.priceFrom).replace(/\s*\/\s*doba$/i, '');
  }
  if (spReserveLinkEl) {
    spReserveLinkEl.href = unit?.url || loc.idobookingUrl || BRAND.bookingUrl;
  }
  if (spAvailCardTitleEl) {
    spAvailCardTitleEl.textContent = `Dostępność ${loc.shortName}`;
  }

  renderAvailabilityCalendarInto(spCalMonthEl, spCalDaysEl, loc);
  updateLivePanelQuote();
}

function openSubpage() {
  const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
  if (!loc || !subpageEl) return;
  state.subpageOpen = true;
  state.spPhotosExpanded = false;
  forceBackdropFrame = true;
  document.body.classList.add('is-subpage-open');
  subpageEl.hidden = false;
  populateSubpage(loc, state.selectedUnitIdx);
  if (spScrollEl) spScrollEl.scrollTop = 0;
}

function closeSubpage() {
  if (!state.subpageOpen) return;
  state.subpageOpen = false;
  forceBackdropFrame = true;
  document.body.classList.remove('is-subpage-open');
  if (subpageEl) subpageEl.hidden = true;
}

// =========================================================================
// 5-CATEGORY DEDICATED IN-APP SUBPAGES (APARTAMENTY · DOMKI · POKOJE · CZARTER · ATRAKCJE)
// =========================================================================
const CATEGORY_CONFIGS = {
  apartamenty: {
    kicker: 'GIŻYCKO · KISAJNO · FULEDA · MIKOŁAJKI',
    title: 'Apartamenty nad Wielkimi Jeziorami Mazurskimi',
    lead: 'Całoroczne apartamenty w pierwszej linii brzegowej Kisajna i Dobskiego oraz w centrum Mikołajek. Prywatne jacuzzi na tarasie lub dachu, klimatyzacja, pełne kuchnie i własne pomosty.',
    heroImg: './assets/photos/stranda_port.webp',
    pills: [
      { icon: 'spa', label: 'Apartamenty z prywatnym jacuzzi' },
      { icon: 'water', label: '1. linia brzegowa Kisajna i Dobskiego' },
      { icon: 'comfort', label: 'Klimatyzacja, ekspres, zmywarka i Wi‑Fi' },
      { icon: 'users', label: 'Warianty od 2 do 6 osób' },
    ],
    filters: [
      { id: 'all', label: 'Wszystkie apartamenty (7)' },
      { id: 'jacuzzi', label: 'Z prywatnym jacuzzi (2)' },
      { id: 'gizycko', label: 'Giżycko · Jezioro Kisajno (4)' },
      { id: 'fuleda', label: 'Strefa ciszy · Fuleda (2)' },
      { id: 'mikolajki', label: 'Centrum Mikołajek (1)' },
    ],
  },
  domki: {
    kicker: 'SKORUPKI 213 · SZLAK GIŻYCKO – MIKOŁAJKI',
    title: 'Osada 10 Całorocznych Domków Skorupki',
    lead: 'Kameralna osada dziesięciu dwupoziomowych domków 60 m² z kominkiem, klimatyzacją i zadaszonym tarasem. Wydzielony prywatny brzeg jeziora z plażą, pomostem, miejscem na ognisko i boiskiem do siatkówki.',
    heroImg: './assets/photos/skorupki_2.webp',
    pills: [
      { icon: 'home', label: '10 całorocznych domków 60 m²' },
      { icon: 'users', label: '2 osobne sypialnie + salon (do 6 os.)' },
      { icon: 'fire', label: 'Kominek, klimatyzacja i grill na tarasie' },
      { icon: 'water', label: 'Prywatna plaża, pomost i boisko nad wodą' },
    ],
    filters: [
      { id: 'all', label: 'Oferta domków i strefy nad jeziorem (3)' },
    ],
    availLocId: 'skorupki',
  },
  pokoje: {
    kicker: 'PÓŁWYSEP FULEDZKI RÓG · JEZIORO DOBSKIE · STREFA CISZY',
    title: 'Pokoje i Kameralny Wypoczynek w Fuledzie',
    lead: 'Posiadłość Fuleda 5 bezpośrednio nad objętym strefą ciszy jeziorem Dobskim, naprzeciwko rezerwatu Wyspa Kormoranów. Zadaszone drewniane tarasy, własne pomosty, altany grillowe i łódź wiosłowa w cenie.',
    heroImg: './assets/photos/fuleda_5.webp',
    pills: [
      { icon: 'trees', label: 'Strefa ciszy · Rezerwat Wyspa Kormoranów' },
      { icon: 'water', label: '20 m do jeziora · własne pomosty' },
      { icon: 'yacht', label: 'Łódź wiosłowa i hamak pod wierzbą w cenie' },
      { icon: 'fire', label: 'Zadaszone altany grillowe i ognisko' },
    ],
    filters: [
      { id: 'all', label: 'Wszystkie opcje w Fuledzie (3)' },
      { id: 'pokoje', label: 'Pokoje z gankiem i łodzią w cenie' },
      { id: 'apart', label: 'Apartamenty Parter i Piętro' },
    ],
    availLocId: 'fuleda',
  },
  czarter: {
    kicker: 'MACIERZYSTY PORT STRANDA · PIERKUNOWO 36 · GIŻYCKO',
    title: 'Czarter Houseboat Stillo 30 VIP — Bez Patentu',
    lead: 'Nowoczesny jacht motorowy typu houseboat zacumowany w Porcie Stranda nad jeziorem Kisajno. Silnik 52 KM, dwa stery strumieniowe (dziobowy i rufowy), trzy zamykane kabiny dla 6 osób i szkolenie w porcie przed rejsem.',
    heroImg: './assets/photos/stillo_1.webp',
    pills: [
      { icon: 'yacht', label: 'Prowadzenie bez patentu · Silnik 52 KM' },
      { icon: 'anchor', label: '2 stery strumieniowe (dziób + rufa)' },
      { icon: 'users', label: '3 zamykane sypialnie + łazienka z prysznicem' },
      { icon: 'comfort', label: 'Webasto, Nespresso, Smart TV i Wi‑Fi' },
    ],
    filters: [
      { id: 'all', label: 'Wszystkie warianty czarteru (3)' },
      { id: 'solo', label: 'Sam czarter jachtu Stillo 30' },
      { id: 'staysail', label: 'Pakiet Apartament Stranda + Jacht' },
    ],
    availLocId: 'stillo',
  },
  atrakcje: {
    kicker: 'PRZEWODNIK PO SZLAKU WIELKICH JEZIOR MAZURSKICH',
    title: 'Atrakcje, Porty i Rezerwaty wokół naszych obiektów',
    lead: 'Twierdze, zamki krzyżackie, unikatowy ręczny most obrotowy, prom linowy w Wierzbie i rezerwaty przyrody w zasięgu krótkiego spaceru lub rejsu z naszych przystani.',
    heroImg: './assets/places/kisajno-dobskie.webp',
    pills: [
      { icon: 'anchor', label: '8 zweryfikowanych punktów na mapie 3D' },
      { icon: 'yacht', label: 'Dostępne wodą ze Strandy i Kisajna' },
      { icon: 'trees', label: 'Rezerwaty Wyspa Kormoranów i Łuknajno' },
      { icon: 'home', label: 'Zamki w Giżycku, Rynie i Pałac w Sztynorcie' },
    ],
    filters: [
      { id: 'all', label: 'Wszystkie atrakcje (8)' },
      { id: 'gizycko', label: 'Giżycko i Kisajno (4)' },
      { id: 'szlak', label: 'Szlak żeglugowy i porty (2)' },
      { id: 'natura', label: 'Zamki i rezerwaty przyrody (2)' },
    ],
  },
};

function buildCategoryItems(catId) {
  const byId = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));
  if (catId === 'apartamenty') {
    const stranda = byId.stranda;
    const kisajno = byId.kisajno;
    const fuleda = byId.fuleda;
    const miko = byId.mikolajki;
    return [
      {
        loc: stranda, unitIdx: 0, unit: stranda.units[0], tags: ['jacuzzi', 'gizycko'],
        badge: 'STRANDA · PARTER Z JACUZZI',
        photos: [stranda.photos[1], stranda.photos[0], stranda.photos[4], stranda.photos[6]],
      },
      {
        loc: stranda, unitIdx: 1, unit: stranda.units[1], tags: ['jacuzzi', 'gizycko'],
        badge: 'STRANDA · PENTHOUSE Z JACUZZI',
        photos: [stranda.photos[2], stranda.photos[0], stranda.photos[3], stranda.photos[4]],
      },
      {
        loc: stranda, unitIdx: 2, unit: stranda.units[2], tags: ['gizycko'],
        badge: 'STRANDA · APARTAMENTY WIDOKOWE',
        photos: [stranda.photos[4], stranda.photos[0], stranda.photos[3], stranda.photos[6]],
      },
      {
        loc: kisajno, unitIdx: 0, unit: kisajno.units[0], tags: ['gizycko'],
        badge: 'GIŻYCKO · PORT NEPTUN · 2 SYPIALNIE',
        photos: kisajno.photos,
      },
      {
        loc: kisajno, unitIdx: 1, unit: kisajno.units[1], tags: ['gizycko'],
        badge: 'GIŻYCKO · PORT NEPTUN · 1 SYPIALNIA',
        photos: [kisajno.photos[1], kisajno.photos[0], kisajno.photos[3], kisajno.photos[4]],
      },
      {
        loc: fuleda, unitIdx: 0, unit: fuleda.units[0], tags: ['fuleda'],
        badge: 'FULEDA · PARTER Z KOMINKIEM',
        photos: [fuleda.photos[2], fuleda.photos[0], fuleda.photos[4], fuleda.photos[5]],
      },
      {
        loc: miko, unitIdx: 0, unit: miko.units[0], tags: ['mikolajki'],
        badge: 'MIKOŁAJKI · PLAC WOLNOŚCI',
        photos: [miko.photos[1], miko.photos[0], miko.photos[2], miko.photos[3], miko.photos[4]],
      },
    ];
  }
  if (catId === 'domki') {
    const sk = byId.skorupki;
    return [
      {
        loc: sk, unitIdx: 0, unit: sk.units[0], tags: ['all'],
        badge: 'SKORUPKI 213 · DOMEK 60 M²',
        customTitle: 'Całoroczny Domek Dwupoziomowy (10 domków w osadzie)',
        photos: [sk.photos[2], sk.photos[0], sk.photos[3], sk.photos[4]],
      },
      {
        loc: sk, unitIdx: 0, unit: { ...sk.units[0], price: '540 zł / doba', nightly: 540, guests: 'do 6 osób · Pakiet Rodzinny 5+ nocy (-10%)', highlights: ['Rabat -10% od 5 nocy', '2 osobne sypialnie', 'Kominek i AC'], desc: 'Dłuższy pobyt rodzinny (minimum 5 nocy) w całorocznym domku 60 m² z dwiema zamykanymi sypialniami na piętrze, kominkiem, zmywarką i prywatnym tarasem z grillem.' },
        tags: ['all'],
        badge: 'PAKIET RODZINNY · 5+ NOCY',
        customTitle: 'Domek Skorupki — Pobyt Tygodniowy i Rodzinny',
        photos: [sk.photos[0], sk.photos[3], sk.photos[4], sk.photos[1]],
      },
      {
        loc: sk, unitIdx: 0, unit: { ...sk.units[0], price: 'W cenie pobytu', nightly: 600, guests: 'Wyłącznie dla gości Osady Skorupki', highlights: ['Prywatny pomost', 'Boisko do siatkówki', 'Ognisko nad wodą'], desc: 'Wydzielony, ogrodzony teren rekreacyjny bezpośrednio nad brzegiem jeziora: własny pomost kąpielowy, piaszczyste boisko do siatkówki plażowej, plac zabaw dla dzieci i strefa ogniskowa.' },
        tags: ['all'],
        badge: 'PRYWATNY BRZEG JEZIORA',
        customTitle: 'Strefa Rekreacyjna, Plaża i Pomost Osady Skorupki',
        photos: [sk.photos[1], sk.photos[0], sk.photos[2]],
      },
    ];
  }
  if (catId === 'pokoje') {
    const fuleda = byId.fuleda;
    return [
      {
        loc: fuleda, unitIdx: 2, unit: fuleda.units[2], tags: ['pokoje'],
        badge: 'DREWNIANY GANEK · ŁÓDŹ W CENIE',
        photos: [fuleda.photos[1], fuleda.photos[5], fuleda.photos[0], fuleda.photos[4]],
      },
      {
        loc: fuleda, unitIdx: 1, unit: fuleda.units[1], tags: ['apart'],
        badge: 'FULEDA · PIĘTRO Z PANORAMĄ',
        photos: [fuleda.photos[3], fuleda.photos[0], fuleda.photos[1], fuleda.photos[5]],
      },
      {
        loc: fuleda, unitIdx: 0, unit: fuleda.units[0], tags: ['apart'],
        badge: 'FULEDA · PARTER Z KOMINKIEM',
        photos: [fuleda.photos[2], fuleda.photos[4], fuleda.photos[0], fuleda.photos[5]],
      },
    ];
  }
  if (catId === 'czarter') {
    const stillo = byId.stillo;
    return [
      {
        loc: stillo, unitIdx: 0, unit: stillo.units[0], tags: ['solo'],
        badge: 'BEZ PATENTU · PORT STRANDA',
        photos: [stillo.photos[0], stillo.photos[1], stillo.photos[2], stillo.photos[3], stillo.photos[4]],
      },
      {
        loc: stillo, unitIdx: 1, unit: stillo.units[1], tags: ['solo'],
        badge: 'REJS 7 DÓB · SZLAK WIELKICH JEZIOR',
        photos: [stillo.photos[2], stillo.photos[1], stillo.photos[0], stillo.photos[3], stillo.photos[4]],
      },
      {
        loc: stillo, unitIdx: 2, unit: stillo.units[2], tags: ['staysail'],
        badge: 'PAKIET STAY & SAIL · APARTAMENT + JACHT',
        photos: [stillo.photos[5], stillo.photos[0], byId.stranda.photos[2], stillo.photos[2]],
      },
    ];
  }
  return [
    {
      isAttraction: true, placeId: 'boyen', tags: ['gizycko'],
      badge: '5 MIN OD KISAJNA I STRANDY',
      title: 'Twierdza Boyen w Giżycku',
      nearLabel: 'Giżycko · Przesmyk między Kisajnem i Niegocinem',
      distBadge: '1,4 km od Apartamentów Kisajno',
      chips: ['Fortyfikacja gwiaździsta XIX w.', 'Trasy spacerowe i muzeum', 'Amfiteatr i wydarzenia'],
      desc: 'Sześć bastionów tworzących historyczną gwiazdę obronną na przesmyku między jeziorami Kisajno i Niegocin. Zachowane bramy, wały ziemne, koszary i warsztaty zbrojmistrza.',
      photoSrc: './assets/places/twierdza-boyen.webp',
      gps: ATLAS_POINTS ? [54.0319291, 21.7489584] : [54.0319, 21.7489],
      url: 'https://twierdza.gizycko.pl/zwiedzanie/',
      nearLocId: 'kisajno',
    },
    {
      isAttraction: true, placeId: 'niegocin', tags: ['gizycko'],
      badge: '400 M OD APARTAMENTÓW KISAJNO',
      title: 'Most Obrotowy i Kanał Łuczański',
      nearLabel: 'Giżycko · Połączenie Kisajna z Niegocinem',
      distBadge: '5 min spacerem z Portu Neptun',
      chips: ['Zabytek hydrotechniki 1898 r.', 'Ręczny mechanizm obrotowy', 'Zamek Krzyżacki obok mostu'],
      desc: 'Jedyny tej skali czynny most obrotowy w Europie otwierany ręcznie przez jednego operatora w bok wzdłuż nabrzeża kanału, otwierający szlak wodny dla jachtów płynących z Kisajna na Niegocin.',
      photoSrc: './assets/places/most-obrotowy.webp',
      gps: [54.0360868, 21.7606357],
      url: 'https://funduszfilmowy.warmia.mazury.pl/lokacje-filmowe/gizycko-most-obrotowy/',
      nearLocId: 'kisajno',
    },
    {
      isAttraction: true, placeId: 'dobskie', tags: ['natura'],
      badge: 'NAPRZECIWKO POMOSTÓW FULEDY',
      title: 'Rezerwat Wyspa Kormoranów i Jezioro Dobskie',
      nearLabel: 'Jezioro Dobskie · Całkowita strefa ciszy',
      distBadge: 'Widok bezpośrednio z tarasów Fuledy',
      chips: ['Strefa ciszy bez motorówek', 'Rezerwat ornitologiczny', 'Wyprawa łodzią wiosłową z Fuledy'],
      desc: 'Objęty strefą ciszy akwen z krystaliczną wodą i wyspą Wysoki Ostrów zamieszkaną przez kolonie kormoranów i czapli siwych. Idealny na poranny spływ łodzią wiosłową prosto z pomostu w Fuledzie.',
      photoSrc: './assets/places/kisajno-dobskie.webp',
      gps: [54.1008107, 21.6232443],
      url: 'https://encyklopedia.warmia.mazury.pl/wiki/Jezioro_Dobskie',
      nearLocId: 'fuleda',
    },
    {
      isAttraction: true, placeId: 'sztynort', siteKey: 'sztynort', tags: ['szlak'],
      badge: '25 MIN REJSEM Z PORTU STRANDA',
      title: 'Pałac Lehndorffów i Port w Sztynorcie',
      nearLabel: 'Sztynort · Północny Szlak Wielkich Jezior',
      distBadge: 'Cel nr 1 rejsu jachtem Stillo 30 VIP',
      chips: ['Kultowy port żeglarski', 'Zabytkowy park dębowy', 'Tawerna Zęza i koncerty'],
      desc: 'Legendarny mazurski port jachtowy w osłoniętej zatoce połączonej kanałem z jeziorem Dargin oraz rezydencja rodu Lehndorffów otoczona zabytkową aleją kilkusetletnich dębów.',
      gps: [54.132401, 21.684728],
      url: 'https://www.sztynort.pl/port-nowy-sztynort/',
      nearLocId: 'stillo',
    },
    {
      isAttraction: true, placeId: 'wieza', siteKey: 'wieza', tags: ['gizycko'],
      badge: 'PANORAMA GIŻYCKA I NIEGOCINA',
      title: 'Wieża Ciśnień i Ekomarina Giżycko',
      nearLabel: 'Giżycko · Taras widokowy 360° i główne molo',
      distBadge: '6 min od Strandy i Apartamentów Kisajno',
      chips: ['Szklany taras widokowy', 'Kawiarnia w kopule wieży', 'Molo i promenada nad Niegocinem'],
      desc: 'Neogotycka wieża wodociągowa z 1900 roku ze szklanym tarasem widokowym i kawiarnią na szczycie, skąd rozciąga się panorama Niegocina, Ekomariny oraz lasów wokół Giżycka.',
      gps: [54.036453, 21.779361],
      url: 'https://www.wieza-gizycko.pl/o-nas/',
      nearLocId: 'kisajno',
    },
    {
      isAttraction: true, placeId: 'ryn', tags: ['natura'],
      badge: '10 MIN OD OSADY DOMKI SKORUPKI',
      title: 'Zamek Krzyżacki w Rynie i Wiatrak Holenderski',
      nearLabel: 'Ryn · Między Jeziorem Ryńskim a Ołów',
      distBadge: 'Blisko Osady Domki Skorupki',
      chips: ['XIV-wieczny zamek krzyżacki', 'Promenada nad Jeziorem Ryńskim', 'Ścieżka wokół jeziora Ołów'],
      desc: 'Monumentalny czteroskrydłowy zamek krzyżacki wzniesiony na wzgórzu między dwoma jeziorami, malownicza drewniana promenada nad wodą oraz XIX-wieczny wiatrak holenderski.',
      photoSrc: './assets/photos/skorupki_3.webp',
      gps: [53.9387033, 21.5460398],
      url: 'https://www.zamekryn.pl/',
      nearLocId: 'skorupki',
    },
    {
      isAttraction: true, placeId: 'wierzba', tags: ['szlak'],
      badge: '2 MIN Z APARTAMENTU GIGU · MIKOŁAJKI',
      title: 'Promenada w Mikołajkach, Prom w Wierzbie i Łuknajno',
      nearLabel: 'Mikołajki · Cieśnina Mikołajska, Bełdany i Śniardwy',
      distBadge: '150 m od Apartamentu Gigu',
      chips: ['Wioska Żeglarska i kładka', 'Prom linowy przez Bełdany', 'Rezerwat biosfery UNESCO Łuknajno'],
      desc: 'Tętniące życiem nabrzeże Mikołajek z przystanią Żeglugi Mazurskiej, unikatowy prom linowy w Wierzbie na skraju Puszczy Piskiej oraz wieże widokowe nad rezerwatem dzikich łabędzi Łuknajno.',
      photoSrc: './assets/photos/mikolajki_1.webp',
      gps: [53.800083, 21.571573],
      url: 'https://mpk.warmia.mazury.pl/prom-beldany-w-wierzbie/',
      nearLocId: 'mikolajki',
    },
    {
      isAttraction: true, placeId: 'kisajno', tags: ['gizycko'],
      badge: 'NA MIEJSCU W STRANDA RESIDENCE',
      title: 'Tawerna Stranda, Marina i Plaża na Półwyspie',
      nearLabel: 'Pierkunowo 36 · Półwysep Stranda nad Kisajnem',
      distBadge: '0 m — bezpośrednio pod apartamentami',
      chips: ['Kuchnia mazurska i ryby', 'Letnie koncerty szantowe', 'Piaszczysta plaża na cyplu'],
      desc: 'Kultowa żeglarska tawerna z tarasem nad samą wodą, piaszczysta plaża kąpielowa dla rodzin oraz nowoczesna przystań z czarterem jachtu Stillo 30 VIP bezpośrednio przy budynkach A, B i C.',
      photoSrc: './assets/photos/stranda_tawerna.webp',
      gps: [54.0426203, 21.73646],
      url: 'https://mazury.holiday/',
      nearLocId: 'stranda',
    },
  ];
}

function openCustomLightbox(photos, startIdx = 0) {
  if (!photos?.length) return;
  state.customLbPhotos = photos;
  state.customLbIdx = (startIdx + photos.length) % photos.length;
  const p = photos[state.customLbIdx];
  lbImg.src = p.src;
  lbImg.alt = p.alt || '';
  lbCaption.textContent = p.shortCap || p.alt || '';
  lbDialog.showModal();
}

function stepCustomLightbox(delta) {
  if (!state.customLbPhotos?.length) return false;
  state.customLbIdx = (state.customLbIdx + delta + state.customLbPhotos.length) % state.customLbPhotos.length;
  const p = state.customLbPhotos[state.customLbIdx];
  lbImg.src = p.src;
  lbImg.alt = p.alt || '';
  lbCaption.textContent = p.shortCap || p.alt || '';
  return true;
}

function paintSiteIllustrationToCanvas(canvasEl, siteKey) {
  if (!canvasEl || !ATLAS_SITES[siteKey] || !monumentsSheet || !harboursSheet) return;
  const ctx = canvasEl.getContext('2d');
  canvasEl.width = 640;
  canvasEl.height = 392;
  const [src] = ATLAS_SITES[siteKey];
  const w = src[2];
  const h = src[3];
  const scale = Math.min(340 / h, 590 / w);
  const sky = ctx.createLinearGradient(0, 0, 0, canvasEl.height);
  sky.addColorStop(0, '#dff1fb');
  sky.addColorStop(1, HARBOUR_SITE_IDS.has(siteKey) ? '#55a8bd' : '#c6dbc6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  ctx.drawImage(
    HARBOUR_SITE_IDS.has(siteKey) ? harboursSheet : monumentsSheet,
    ...src,
    320 - (w * scale) * 0.5,
    204 - (h * scale) * 0.5,
    w * scale,
    h * scale
  );
}

function renderCategoryPage() {
  if (!catPageEl || !state.catPageOpen) return;
  const catId = state.activeCategory || 'apartamenty';
  const cfg = CATEGORY_CONFIGS[catId] || CATEGORY_CONFIGS.apartamenty;

  catSwitchNavEl?.querySelectorAll('.cat-switch-tab').forEach((btn) => {
    const on = btn.dataset.cat === catId;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-current', on ? 'page' : 'false');
  });

  const nights = nightsBetween(state.cal.start, state.cal.end);
  const nightWord = nights === 1 ? 'noc' : (nights < 5 ? 'noce' : 'nocy');
  const shortRange = `${formatShortDate(state.cal.start)} – ${formatShortDate(state.cal.end)}`;
  const guestsLbl = state.cal.guests === 1 ? '1 gość' : `${state.cal.guests} gości`;
  if (catDatesSummaryEl) {
    catDatesSummaryEl.textContent = `${shortRange} · ${nights} ${nightWord} · ${guestsLbl}`;
  }

  if (catHeroImgEl) {
    catHeroImgEl.src = cfg.heroImg;
    catHeroImgEl.alt = cfg.title;
  }
  if (catHeroKickerEl) catHeroKickerEl.textContent = cfg.kicker;
  if (catHeroTitleEl) catHeroTitleEl.textContent = cfg.title;
  if (catHeroLeadEl) catHeroLeadEl.textContent = cfg.lead;
  if (catHeroPillsEl) {
    catHeroPillsEl.innerHTML = cfg.pills.map((p) => `
      <span class="sp-feat-pill">
        ${METRIC_ICONS[p.icon] || METRIC_ICONS.anchor}
        <span>${p.label}</span>
      </span>
    `).join('');
  }

  if (catSubfiltersEl) {
    catSubfiltersEl.innerHTML = cfg.filters.map((f) => `
      <button type="button" class="cat-filter-chip ${state.activeCatFilter === f.id ? 'is-active' : ''}" data-f="${f.id}">
        ${f.label}
      </button>
    `).join('');
    catSubfiltersEl.querySelectorAll('.cat-filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeCatFilter = chip.dataset.f;
        renderCategoryPage();
      });
    });
  }

  const allItems = buildCategoryItems(catId);
  const visibleItems = state.activeCatFilter === 'all'
    ? allItems
    : allItems.filter((it) => (it.tags || []).includes(state.activeCatFilter));

  if (catCountBadgeEl) {
    const n = visibleItems.length;
    const noun = catId === 'atrakcje'
      ? (n === 1 ? 'ATRAKCJA' : (n >= 2 && n <= 4 ? 'ATRAKCJE' : 'ATRAKCJI'))
      : (n === 1 ? 'POZYCJA W OFERCIE' : (n >= 2 && n <= 4 ? 'POZYCJE W OFERCIE' : 'POZYCJI W OFERCIE'));
    catCountBadgeEl.textContent = `${n} ${noun}`;
  }

  catCardsGridEl.innerHTML = visibleItems.map((it, idx) => {
    if (it.isAttraction) {
      const [lat, lon] = it.gps;
      const osmHref = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
      return `
        <article class="cat-offer-card" data-card-idx="${idx}">
          <div class="cat-photo-stage">
            <span class="cat-loc-badge">${it.badge}</span>
            ${it.siteKey
              ? `<canvas class="cat-photo-canvas" data-site-canvas="${it.siteKey}" aria-label="${it.title}"></canvas>`
              : `<img class="cat-photo-img" src="${it.photoSrc}" alt="${it.title}" decoding="async">`}
          </div>
          <div class="cat-card-body">
            <div class="cat-card-head">
              <div>
                <h2 class="cat-card-title">${it.title}</h2>
                <div class="cat-card-sub">${it.nearLabel}</div>
              </div>
            </div>
            <div class="cat-chip-row">
              ${it.chips.map((c) => `<span class="cat-chip">${c}</span>`).join('')}
            </div>
            <p class="cat-card-desc">${it.desc}</p>
            <div class="cat-quote-strip">
              <span>Odległość od naszych obiektów</span>
              <strong>${it.distBadge}</strong>
            </div>
          </div>
          <div class="cat-card-actions">
            <button type="button" class="cat-btn-3d" data-focus-place="${it.placeId}">Pokaż na mapie 3D Mazur</button>
            <button type="button" class="cat-btn-detail" data-fly-loc="${it.nearLocId}" data-fly-unit="0">Najbliższy obiekt 3D</button>
            <a class="cat-btn-book" href="${osmHref}" target="_blank" rel="noopener noreferrer">Mapa GPS ↗</a>
          </div>
        </article>
      `;
    }

    const { loc, unit, unitIdx } = it;
    const photos = it.photos?.length ? it.photos : loc.photos;
    const { sum } = computeUnitStaySum(loc, unit);
    const rateMain = unit.price.replace(/\s*\/\s*doba$/i, '');
    const rateUnit = /doba/i.test(unit.price) ? 'za dobę' : 'w pakiecie';
    const title = it.customTitle || unit.name;
    const bookHref = unit.url || loc.idobookingUrl || BRAND.bookingUrl;

    return `
      <article class="cat-offer-card" data-card-idx="${idx}">
        <div class="cat-photo-stage">
          <span class="cat-loc-badge">${it.badge}</span>
          <button type="button" class="cat-zoom-photo-btn" data-zoom-card="${idx}">Powiększ (${photos.length})</button>
          <img class="cat-photo-img" src="${photos[0].src}" alt="${photos[0].alt || title}" decoding="async">
          ${photos.length > 1 ? `
            <button type="button" class="cat-ph-nav cat-ph-prev" data-ph-dir="-1" aria-label="Poprzednie zdjęcie">‹</button>
            <button type="button" class="cat-ph-nav cat-ph-next" data-ph-dir="1" aria-label="Następne zdjęcie">›</button>
            <div class="cat-ph-dots">
              ${photos.map((_, pIdx) => `<span class="cat-ph-dot ${pIdx === 0 ? 'is-active' : ''}"></span>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="cat-card-body">
          <div class="cat-card-head">
            <div>
              <h2 class="cat-card-title">${title}</h2>
              <div class="cat-card-sub">${loc.address} · ${unit.guests}</div>
            </div>
            <div class="cat-rate-badge">
              <strong>${rateMain}</strong>
              <span>${rateUnit}</span>
            </div>
          </div>
          <div class="cat-chip-row">
            ${(unit.highlights || []).map((h) => `<span class="cat-chip">${h}</span>`).join('')}
          </div>
          <p class="cat-card-desc">${unit.desc}</p>
          <div class="cat-quote-strip">
            <span>Termin: ${shortRange} (${nights} ${nightWord})</span>
            <strong>od ${sum.toLocaleString('pl-PL')} zł</strong>
          </div>
        </div>
        <div class="cat-card-actions">
          <button type="button" class="cat-btn-3d" data-fly-loc="${loc.id}" data-fly-unit="${unitIdx}">Pokaż na makiecie 3D</button>
          <button type="button" class="cat-btn-detail" data-open-sp="${loc.id}" data-sp-unit="${unitIdx}">Karta i kalendarz</button>
          <a class="cat-btn-book" href="${bookHref}" target="_blank" rel="noopener noreferrer">Rezerwuj online ↗</a>
        </div>
      </article>
    `;
  }).join('');

  // Paint 3D atlas monument illustrations where used
  catCardsGridEl.querySelectorAll('[data-site-canvas]').forEach((cv) => {
    paintSiteIllustrationToCanvas(cv, cv.dataset.siteCanvas);
  });

  // Wire per-card photo carousels & lightbox zoom
  catCardsGridEl.querySelectorAll('.cat-offer-card').forEach((cardEl) => {
    const idx = Number(cardEl.dataset.cardIdx);
    const it = visibleItems[idx];
    if (!it || it.isAttraction) return;
    const photos = it.photos?.length ? it.photos : it.loc.photos;
    let cur = 0;
    const imgEl = cardEl.querySelector('.cat-photo-img');
    const dots = [...cardEl.querySelectorAll('.cat-ph-dot')];
    const showSlide = (nextIdx) => {
      cur = (nextIdx + photos.length) % photos.length;
      if (imgEl) {
        imgEl.src = photos[cur].src;
        imgEl.alt = photos[cur].alt || '';
      }
      dots.forEach((d, i) => d.classList.toggle('is-active', i === cur));
    };
    cardEl.querySelectorAll('.cat-ph-nav').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(cur + Number(btn.dataset.phDir));
      });
    });
    cardEl.querySelector('[data-zoom-card]')?.addEventListener('click', () => {
      openCustomLightbox(photos, cur);
    });
  });

  // Wire 3D fly-to, full resort subpage, and attraction map focus
  catCardsGridEl.querySelectorAll('[data-fly-loc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.flyLoc;
      const uIdx = Number(btn.dataset.flyUnit || 0);
      closeCategoryPage();
      flyToLocation(targetId, uIdx, true);
    });
  });

  catCardsGridEl.querySelectorAll('[data-open-sp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLoc = LOCATIONS.find((l) => l.id === btn.dataset.openSp);
      if (!targetLoc) return;
      const uIdx = Number(btn.dataset.spUnit || 0);
      closeCategoryPage();
      state.activeLocId = targetLoc.id;
      state.detailLocId = targetLoc.id;
      state.selectedUnitIdx = uIdx;
      populateOfferPanel(targetLoc, uIdx, true);
      openSubpage();
    });
  });

  catCardsGridEl.querySelectorAll('[data-focus-place]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pId = btn.dataset.focusPlace;
      closeCategoryPage();
      if (state.activeLocId) flyBackToOverview();
      const place = MAP_WATER_LABELS.find((p) => p.id === pId);
      const targetUv = ATLAS_POINTS[pId] || place?.at;
      if (targetUv) {
        const z = 1.65;
        state.cam = { zoom: z, ...clampFocal(targetUv[0], targetUv[1], z) };
        lastLabelFrame = '';
        resolvedKey = '';
      }
      if (place?.title) {
        setTimeout(() => openPlace(place), 240);
      }
    });
  });

  // Render category-specific bottom section (room amenities + live availability calendar OR 4-location apartment matrix)
  renderCategoryExtraSection(catId, cfg, shortRange, nights, nightWord);
}

function renderCategoryExtraSection(catId, cfg, shortRange, nights, nightWord) {
  if (!catExtraSectionEl) return;
  if (cfg.availLocId) {
    const loc = LOCATIONS.find((l) => l.id === cfg.availLocId);
    if (!loc) { catExtraSectionEl.innerHTML = ''; return; }
    const unit = loc.units[0];
    const { sum } = computeUnitStaySum(loc, unit);
    catExtraSectionEl.innerHTML = `
      <div class="cat-extra-grid">
        <div class="sp-section">
          <h2 class="sp-h2">${loc.subpageHeading || 'Wyposażenie i udogodnienia'}</h2>
          <div class="sp-room-grid">
            ${(loc.roomAmenities || []).map((rm) => `
              <article class="sp-room-card">
                <div class="sp-room-icon" aria-hidden="true">${METRIC_ICONS[rm.icon] || METRIC_ICONS.home}</div>
                <h3 class="sp-room-title">${rm.title}</h3>
                <p class="sp-room-desc">${rm.desc}</p>
              </article>
            `).join('')}
          </div>
        </div>

        <div class="sp-book-box">
          <div class="sp-book-topline" aria-hidden="true"></div>
          <div class="sp-book-head">
            <div>
              <h3 class="sp-book-h3">Kalendarz dostępności — ${loc.shortName}</h3>
              <p class="sp-book-sub">Kliknij wolny dzień przyjazdu i wyjazdu</p>
            </div>
            <div class="sp-book-rate">
              <strong>${loc.priceFrom}</strong>
              <span>za dobę</span>
            </div>
          </div>

          <div class="sp-avail-card">
            <div class="sp-avail-card-body">
              <div class="op-avail-month-row">
                <span class="op-avail-month" id="cat-cal-month">Czerwiec 2027</span>
                <div class="op-avail-nav">
                  <button type="button" class="op-avail-nav-btn" id="cat-cal-prev" aria-label="Poprzedni miesiąc">‹</button>
                  <button type="button" class="op-avail-nav-btn" id="cat-cal-next" aria-label="Następny miesiąc">›</button>
                </div>
              </div>
              <div class="cal-matrix-frame">
                <div class="avail-weekdays" aria-hidden="true">
                  <span>PON</span><span>WT</span><span>ŚR</span><span>CZW</span><span>PT</span><span class="is-wknd-hd">SOB</span><span class="is-wknd-hd">ND</span>
                </div>
                <div class="avail-grid" id="cat-cal-days" role="grid" aria-label="Kalendarz dostępności kategorii"></div>
              </div>
              <div class="avail-legend avail-legend--subpage" aria-hidden="true">
                <span><i class="leg-box is-busy"></i>Zajęte</span>
                <span><i class="leg-box is-checkin"></i>Przyjazd</span>
                <span><i class="leg-box is-checkout"></i>Wyjazd</span>
                <span><i class="leg-box is-free"></i>Dostępne</span>
              </div>
            </div>
          </div>

          <div class="sp-stay-summary">
            <div class="sp-stay-dates">
              <span class="sp-stay-kicker">WYBRANY TERMIN</span>
              <strong>${shortRange} · ${nights} ${nightWord}</strong>
              <span>${loc.title}</span>
            </div>
            <strong class="sp-stay-total">od ${sum.toLocaleString('pl-PL')} zł</strong>
          </div>

          <a class="sp-reserve-go-btn" href="${loc.idobookingUrl || BRAND.bookingUrl}" target="_blank" rel="noopener noreferrer">
            REZERWUJ TERMIN ONLINE ↗
          </a>
        </div>
      </div>
    `;
    const mEl = document.getElementById('cat-cal-month');
    const gEl = document.getElementById('cat-cal-days');
    renderAvailabilityCalendarInto(mEl, gEl, loc);
    document.getElementById('cat-cal-prev')?.addEventListener('click', () => {
      state.cal.viewMonth -= 1;
      if (state.cal.viewMonth < 0) { state.cal.viewMonth = 11; state.cal.viewYear -= 1; }
      renderCalendarGrid();
      renderCategoryPage();
    });
    document.getElementById('cat-cal-next')?.addEventListener('click', () => {
      state.cal.viewMonth += 1;
      if (state.cal.viewMonth > 11) { state.cal.viewMonth = 0; state.cal.viewYear += 1; }
      renderCalendarGrid();
      renderCategoryPage();
    });
    return;
  }

  if (catId === 'apartamenty') {
    const rows = ['stranda', 'kisajno', 'fuleda', 'mikolajki'].map((id) => LOCATIONS.find((l) => l.id === id)).filter(Boolean);
    catExtraSectionEl.innerHTML = `
      <div class="sp-section">
        <h2 class="sp-h2">Porównanie lokalizacji apartamentów Mazury.holiday</h2>
        <div class="cat-compare-wrap">
          <table class="cat-compare-table">
            <thead>
              <tr>
                <th>Obiekt</th>
                <th>Akwen i lokalizacja</th>
                <th>Kluczowe atuty</th>
                <th>Pojemność</th>
                <th>Cena od</th>
                <th>Makieta 3D</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((l) => `
                <tr>
                  <td><strong>${l.title}</strong></td>
                  <td>${l.address}</td>
                  <td>${l.amenities.slice(0, 2).map((a) => a.label).join(' · ')}</td>
                  <td>do ${l.maxGuests} os.</td>
                  <td><strong>${l.priceFrom} / doba</strong></td>
                  <td><button type="button" class="cat-btn-3d" data-cmp-fly="${l.id}">Pokaż w 3D →</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    catExtraSectionEl.querySelectorAll('[data-cmp-fly]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.cmpFly;
        closeCategoryPage();
        flyToLocation(id, 0, true);
      });
    });
    return;
  }

  catExtraSectionEl.innerHTML = '';
}

function openCategoryPage(catId) {
  if (!catPageEl || !CATEGORY_CONFIGS[catId]) return;
  closeSubpage();
  state.catPageOpen = true;
  state.activeCategory = catId;
  state.activeCatFilter = 'all';
  forceBackdropFrame = true;
  document.body.classList.add('is-cat-open');
  catPageEl.hidden = false;
  renderCategoryPage();
  if (catScrollEl) catScrollEl.scrollTop = 0;
}

function closeCategoryPage() {
  if (!state.catPageOpen) return;
  state.catPageOpen = false;
  forceBackdropFrame = true;
  document.body.classList.remove('is-cat-open');
  if (catPageEl) catPageEl.hidden = true;
}

// =========================================================================
// CINEMATIC SKY-DIVE CAMERA CHOREOGRAPHY
// =========================================================================
async function ensureSceneTextureLoaded(loc) {
  if (state.sceneTextures.has(loc.id)) return state.sceneTextures.get(loc.id);
  if (sceneLoadPromises.has(loc.id)) return sceneLoadPromises.get(loc.id);
  const p = (async () => {
    const img = await loadDecodedImage(loc.scenePlate);
    if (img && gl) {
      const tex = createGLTexture(img);
      state.sceneTextures.set(loc.id, tex);
      sceneLoadPromises.delete(loc.id);
      return tex;
    }
    sceneLoadPromises.delete(loc.id);
    return dummyTex;
  })();
  sceneLoadPromises.set(loc.id, p);
  return p;
}

function flyToLocation(id, unitIdx = 0, preserveDates = false) {
  closeCategoryPage();
  closeSubpage();
  const loc = LOCATIONS.find((l) => l.id === id);
  if (!loc) return;

  const wasAlreadyZoomed = Boolean(state.activeLocId) && state.dive.progress > 0.7;
  const switchingBetweenResorts = wasAlreadyZoomed && state.activeLocId !== id;

  state.activeLocId = id;
  setHoveredZone(null);
  setOfferDrawerCollapsed(false);
  populateOfferPanel(loc, unitIdx, preserveDates);

  zoomControlsEl.hidden = false;
  offerPanelEl.setAttribute('aria-hidden', 'false');
  ensureSceneTextureLoaded(loc);

  if (state.reducedMotion) {
    state.detailLocId = id;
    state.dive.targetGpsX = loc.mapPos.gpsX;
    state.dive.targetGpsY = loc.mapPos.gpsY;
    state.dive.progress = 1.0;
    state.dive.cloudVeil = 0.0;
    state.dive.bankAngle = 0.0;
    document.body.classList.remove('is-diving');
    document.body.classList.add('is-zoomed');
    renderQuotes();
    return;
  }

  document.body.classList.add('is-diving');

  if (switchingBetweenResorts) {
    document.body.classList.remove('is-zoomed');
    state.dive.anim = {
      mode: 'hop',
      nextLocId: id,
      nextGpsX: loc.mapPos.gpsX,
      nextGpsY: loc.mapPos.gpsY,
      switched: false,
      t0: performance.now(),
      dur: 960,
      bankDir: loc.mapPos.gpsX >= state.dive.targetGpsX ? 1 : -1,
    };
  } else {
    state.detailLocId = id;
    state.dive.targetGpsX = loc.mapPos.gpsX;
    state.dive.targetGpsY = loc.mapPos.gpsY;
    state.dive.anim = {
      mode: 'dive',
      fromP: state.dive.progress,
      toP: 1.0,
      t0: performance.now(),
      dur: 1240,
      bankDir: loc.mapPos.gpsX >= 0.5 ? 1 : -1,
    };
  }

  renderQuotes();
}

function flyBackToOverview() {
  closeSubpage();
  if (!state.activeLocId && state.dive.progress < 0.05) {
    if (typeof resetAtlas === 'function') resetAtlas();
    return;
  }
  state.activeLocId = null;
  setOfferDrawerCollapsed(false);
  document.body.classList.remove('is-zoomed');
  document.body.classList.add('is-diving');
  offerPanelEl.setAttribute('aria-hidden', 'true');
  zoomControlsEl.hidden = true;

  if (state.reducedMotion) {
    state.dive.progress = 0.0;
    state.dive.cloudVeil = 0.0;
    state.dive.bankAngle = 0.0;
    state.cam.zoom = 1.0;
    state.cam.fx = 0.50;
    state.cam.fy = 0.50;
    document.body.classList.remove('is-diving');
    return;
  }

  state.dive.anim = {
    mode: 'ascend',
    fromP: state.dive.progress,
    toP: 0.0,
    fromZoom: state.cam.zoom,
    fromFx: state.cam.fx,
    fromFy: state.cam.fy,
    t0: performance.now(),
    dur: 1000,
    bankDir: -1,
  };
}

function updateDiveChoreography(nowMs) {
  const anim = state.dive.anim;
  if (!anim) return;

  const rawT = Math.min(1.0, (nowMs - anim.t0) / anim.dur);

  if (anim.mode === 'dive') {
    const ease = rawT < 0.5
      ? 4.0 * rawT * rawT * rawT
      : 1.0 - Math.pow(-2.0 * rawT + 2.0, 3) / 2.0;

    state.dive.progress = anim.fromP + (anim.toP - anim.fromP) * ease;
    state.dive.cloudVeil = Math.pow(Math.sin(rawT * Math.PI), 1.45);
    state.dive.bankAngle = anim.bankDir * 0.024 * Math.sin(rawT * Math.PI);

    if (rawT >= 0.60 && state.activeLocId) {
      document.body.classList.add('is-zoomed');
    }
    if (rawT >= 1.0) {
      state.dive.progress = 1.0;
      state.dive.cloudVeil = 0.0;
      state.dive.bankAngle = 0.0;
      state.dive.anim = null;
      document.body.classList.remove('is-diving');
      document.body.classList.add('is-zoomed');
    }
  } else if (anim.mode === 'ascend') {
    const ease = 1.0 - Math.pow(1.0 - rawT, 3);
    state.dive.progress = anim.fromP * (1.0 - ease);
    state.dive.cloudVeil = 0.70 * Math.pow(Math.sin(rawT * Math.PI), 1.4);
    state.dive.bankAngle = anim.bankDir * 0.016 * Math.sin(rawT * Math.PI);

    state.cam.zoom = anim.fromZoom + (1.0 - anim.fromZoom) * ease;
    state.cam.fx = anim.fromFx + (0.50 - anim.fromFx) * ease;
    state.cam.fy = anim.fromFy + (0.50 - anim.fromFy) * ease;

    if (rawT >= 1.0) {
      state.dive.progress = 0.0;
      state.dive.cloudVeil = 0.0;
      state.dive.bankAngle = 0.0;
      state.dive.anim = null;
      document.body.classList.remove('is-diving');
    }
  } else if (anim.mode === 'hop') {
    state.dive.cloudVeil = 0.92 * Math.sin(rawT * Math.PI);
    state.dive.bankAngle = anim.bankDir * 0.020 * Math.sin(rawT * Math.PI);
    state.dive.progress = 1.0 - 0.26 * Math.sin(rawT * Math.PI);

    if (rawT >= 0.48 && !anim.switched) {
      anim.switched = true;
      state.detailLocId = anim.nextLocId;
      state.dive.targetGpsX = anim.nextGpsX;
      state.dive.targetGpsY = anim.nextGpsY;
    }
    if (rawT >= 0.60 && state.activeLocId) {
      document.body.classList.add('is-zoomed');
    }
    if (rawT >= 1.0) {
      state.dive.progress = 1.0;
      state.dive.cloudVeil = 0.0;
      state.dive.bankAngle = 0.0;
      state.dive.anim = null;
      document.body.classList.remove('is-diving');
      document.body.classList.add('is-zoomed');
    }
  }
}

// =========================================================================
// POINTER HIT-TESTING, OVERVIEW PAN/ZOOM & KEYBOARD NAVIGATION
// =========================================================================
function findLocationAtPointer(clientX, clientY) {
  if (state.activeLocId || state.dive.progress > 0.1 || !state.ready) return null;
  const ovCam = getOverviewRenderCam();
  const touchPad = window.innerWidth <= 860 ? 0.62 : 0.46;
  let hit = null;
  let best = 1.0;
  for (const id of DRAW_ORDER) {
    const loc = RESORTS_BY_ID[id];
    const r = spriteRect(loc, ovCam);
    const d = Math.hypot((clientX - r.x) / Math.max(20, r.w * touchPad), (clientY - r.y) / Math.max(20, r.h * (touchPad + 0.03)));
    if (d < best) {
      best = d;
      hit = loc;
    }
  }
  return hit;
}

function attachMapInteraction() {
  canvas.addEventListener('pointermove', (e) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    state.targetParallaxX = (e.clientX / Math.max(W, 1) - 0.5) * 2.0;
    state.targetParallaxY = (e.clientY / Math.max(H, 1) - 0.5) * 2.0;

    if (state.drag.active && !state.activeLocId) {
      const dx = e.clientX - state.drag.lastX;
      const dy = e.clientY - state.drag.lastY;
      if (Math.hypot(dx, dy) > 3) state.drag.moved = true;
      state.drag.lastX = e.clientX;
      state.drag.lastY = e.clientY;

      const { sx, sy } = getCoverScale();
      const next = clampFocal(
        state.cam.fx - dx / (sx * state.cam.zoom * W),
        state.cam.fy - dy / (sy * state.cam.zoom * H),
        state.cam.zoom
      );
      state.cam.fx = next.fx;
      state.cam.fy = next.fy;
      return;
    }

    if (!state.activeLocId) {
      const hit = findLocationAtPointer(e.clientX, e.clientY);
      setHoveredZone(hit ? hit.id : null);
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || state.activeLocId) return;
    state.drag.active = true;
    state.drag.moved = false;
    state.drag.lastX = e.clientX;
    state.drag.lastY = e.clientY;
    if (state.cam.zoom > 1.02) canvas.classList.add('is-dragging');
  });

  window.addEventListener('pointerup', (e) => {
    if (!state.drag.active) return;
    const wasMoved = state.drag.moved;
    state.drag.active = false;
    canvas.classList.remove('is-dragging');

    if (!wasMoved && !state.activeLocId && e.target === canvas) {
      const hit = findLocationAtPointer(e.clientX, e.clientY);
      if (hit) flyToLocation(hit.id);
    }
  });

  canvas.addEventListener('wheel', (e) => {
    if (state.activeLocId || state.dive.anim) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    const nextZoom = Math.max(1.0, Math.min(4.0, state.cam.zoom * factor));
    const before = screenToOverviewWorld(e.clientX, e.clientY);
    state.cam.zoom = nextZoom;
    const { sx, sy } = getCoverScale();
    const fx = before.wx - (e.clientX / window.innerWidth - 0.5) / (sx * nextZoom);
    const fy = before.wy - (e.clientY / window.innerHeight - 0.5) / (sy * nextZoom);
    const clamped = clampFocal(fx, fy, nextZoom);
    state.cam.fx = clamped.fx;
    state.cam.fy = clamped.fy;
  }, { passive: false });

  brandBtn.addEventListener('click', () => flyBackToOverview());
  brandCornerLogoBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    flyBackToOverview();
  });
  brandCornerBtn?.addEventListener('click', (e) => {
    if (e.target.closest('.cloud-cat-btn')) return;
    flyBackToOverview();
  });
  cloudCatMenuEl?.querySelectorAll('.cloud-cat-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCategoryPage(btn.dataset.cat);
    });
  });
  catBackBtn?.addEventListener('click', () => closeCategoryPage());
  catSwitchNavEl?.querySelectorAll('.cat-switch-tab').forEach((btn) => {
    btn.addEventListener('click', () => openCategoryPage(btn.dataset.cat));
  });
  catOpenCalBtn?.addEventListener('click', () => {
    btnOpenCalendar?.click();
  });
  btnFlyBack.addEventListener('click', () => flyBackToOverview());
  opCloseBtn.addEventListener('click', () => flyBackToOverview());

  opCollapseBtn?.addEventListener('click', () => setOfferDrawerCollapsed(true));
  offerReopenBtn?.addEventListener('click', () => setOfferDrawerCollapsed(false));

  // Open In-App Dedicated Subpage ONLY when clicking "Sprawdź ofertę · Więcej" at bottom of slide-out drawer!
  locOpenSubpageBtn?.addEventListener('click', () => openSubpage());
  spBackMaquetteBtn?.addEventListener('click', () => closeSubpage());
  spBackWorldBtn?.addEventListener('click', () => flyBackToOverview());
  spMorePhotosBtn?.addEventListener('click', () => {
    const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
    if (!loc) return;
    state.spPhotosExpanded = !state.spPhotosExpanded;
    renderSubpageGallery(loc);
  });

  const stepAvailMonth = (delta) => {
    state.cal.viewMonth += delta;
    if (state.cal.viewMonth < 0) {
      state.cal.viewMonth = 11;
      state.cal.viewYear -= 1;
    } else if (state.cal.viewMonth > 11) {
      state.cal.viewMonth = 0;
      state.cal.viewYear += 1;
    }
    renderCalendarGrid();
    syncActiveAvailabilityCalendars();
  };
  drawerCalPrevBtn?.addEventListener('click', () => stepAvailMonth(-1));
  drawerCalNextBtn?.addEventListener('click', () => stepAvailMonth(1));
  spCalPrevBtn?.addEventListener('click', () => stepAvailMonth(-1));
  spCalNextBtn?.addEventListener('click', () => stepAvailMonth(1));

  // Quick Holiday & Stay Period Buttons inside the Right Resort Drawer & Subpage (#drawer-quick-periods, #sp-quick-periods)
  document.querySelectorAll('#drawer-quick-periods .oqp-btn, #sp-quick-periods .oqp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId)) || LOCATIONS[0];
      applySeasonPreset(btn.dataset.season || 'weekend', loc);
    });
  });

  locPrevBtn.addEventListener('click', () => {
    const idx = LOCATIONS.findIndex((l) => l.id === state.activeLocId);
    const prev = LOCATIONS[(idx - 1 + LOCATIONS.length) % LOCATIONS.length];
    flyToLocation(prev.id);
  });

  locNextBtn.addEventListener('click', () => {
    const idx = LOCATIONS.findIndex((l) => l.id === state.activeLocId);
    const next = LOCATIONS[(idx + 1) % LOCATIONS.length];
    flyToLocation(next.id);
  });

  // Clicking the Charter marker above Port Stranda flies directly into the dedicated 4K 3D Stillo model in Port Stranda!
  stilloWaterPin?.addEventListener('click', (e) => {
    e.stopPropagation();
    flyToLocation('stillo', 0);
  });

  galPrevBtn.addEventListener('click', () => setGallerySlide(state.galIdx - 1));
  galNextBtn.addEventListener('click', () => setGallerySlide(state.galIdx + 1));

  const openLightbox = () => {
    const loc = LOCATIONS.find((l) => l.id === (state.activeLocId || state.detailLocId));
    const photo = loc?.photos[state.galIdx];
    if (!photo) return;
    lbImg.src = photo.src;
    lbImg.alt = photo.alt;
    lbCaption.textContent = photo.alt;
    lbDialog.showModal();
  };

  galExpandBtn.addEventListener('click', openLightbox);
  galleryStageEl.addEventListener('click', openLightbox);
  lbPrev.addEventListener('click', () => {
    if (!stepCustomLightbox(-1)) setGallerySlide(state.galIdx - 1);
  });
  lbNext.addEventListener('click', () => {
    if (!stepCustomLightbox(1)) setGallerySlide(state.galIdx + 1);
  });
  lbDialog.addEventListener('close', () => {
    state.customLbPhotos = null;
  });

  // Modern Web Guidance closedby="any" + animated light-dismiss on backdrop or open map area
  const holidayLauncherBtn = document.getElementById('holiday-launcher-btn');
  const holidayPopoverCard = document.getElementById('holiday-popover-card');
  const holidayCloseBtn = document.getElementById('holiday-close-btn');

  holidayLauncherBtn?.addEventListener('click', () => {
    const nextOpen = holidayPopoverCard.hidden;
    holidayPopoverCard.hidden = !nextOpen;
    holidayLauncherBtn.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) holidayChatInputEl?.focus();
  });

  holidayCloseBtn?.addEventListener('click', () => {
    if (holidayPopoverCard) holidayPopoverCard.hidden = true;
    holidayLauncherBtn?.setAttribute('aria-expanded', 'false');
  });

  calCloseBtn?.addEventListener('click', () => closeTopLayer(calDialog, btnOpenCalendar));
  document.getElementById('cal-mob-close-btn')?.addEventListener('click', () => closeTopLayer(calDialog, btnOpenCalendar));
  calDialog.addEventListener('click', (e) => {
    const t = e.target;
    if (t === calDialog || t.id === 'cal-hub-grid' || t.id === 'cal-left-rail' || t.id === 'cal-main-deck') {
      closeTopLayer(calDialog, btnOpenCalendar);
    }
  });
  calDialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeTopLayer(calDialog, btnOpenCalendar);
  });
  calDialog.addEventListener('close', () => {
    stopHotSaleSlideshow();
    document.body.classList.remove('is-cal-open');
    if (holidayPopoverCard) holidayPopoverCard.hidden = true;
    holidayLauncherBtn?.setAttribute('aria-expanded', 'false');
    btnOpenCalendar.setAttribute('aria-expanded', 'false');
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) {
          if (dialog === calDialog) closeTopLayer(calDialog, btnOpenCalendar);
          else dialog.close();
        }
      });
    }
  }

  window.addEventListener('keydown', (e) => {
    if (calDialog.open || lbDialog.open) return;
    if (e.key === 'Escape' && state.catPageOpen) {
      closeCategoryPage();
      return;
    }
    if (e.key === 'Escape' && state.subpageOpen) {
      closeSubpage();
      return;
    }
    if (e.key === 'Escape' && state.activeLocId) {
      flyBackToOverview();
    } else if (e.key === 'ArrowRight' && state.activeLocId && !state.subpageOpen) {
      locNextBtn.click();
    } else if (e.key === 'ArrowLeft' && state.activeLocId && !state.subpageOpen) {
      locPrevBtn.click();
    }
  });
}

// =========================================================================
// POLISH STAY CALENDAR & PRICE CALCULATOR (<dialog>)
// =========================================================================
function stripTime(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function nightsBetween(a, b) {
  const ms = stripTime(b) - stripTime(a);
  return Math.max(1, Math.round(ms / 86400000));
}

function formatShortDate(d) {
  return `${d.getDate()} ${MONTHS_SHORT_PL[d.getMonth()]}`;
}

function updateCalendarSummaryUI() {
  const nights = nightsBetween(state.cal.start, state.cal.end);
  const shortRange = `${formatShortDate(state.cal.start)} – ${formatShortDate(state.cal.end)}`;
  const guestsLbl = state.cal.guests === 1 ? '1 gość' : `${state.cal.guests} gości`;
  topCalSummaryEl.textContent = shortRange;
  topCalGuestsEl.textContent = guestsLbl;
  guestsCountEl.textContent = guestsLbl;
  if (catDatesSummaryEl) {
    const nightWord = nights === 1 ? 'noc' : (nights < 5 ? 'noce' : 'nocy');
    catDatesSummaryEl.textContent = `${shortRange} · ${nights} ${nightWord} · ${guestsLbl}`;
  }
  if (state.catPageOpen) {
    renderCategoryPage();
  }
  const nightWord = nights === 1 ? 'noc' : (nights < 5 ? 'noce' : 'nocy');
  calRangeText.textContent = `${shortRange} · ${nights} ${nightWord}`;
  if (calTopRangePillEl) {
    calTopRangePillEl.textContent = `${shortRange} · ${nights} ${nightWord} · ${guestsLbl}`;
  }
  calNightsBadge.textContent = `${nights} ${nightWord.toUpperCase()} · ${guestsLbl.toUpperCase()}`;
  updateLivePanelQuote();
}

function computeNightlyForLocation(loc, startDate, nights, guests) {
  let total = 0;
  for (let i = 0; i < nights; i++) {
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const dow = d.getDay();
    const isWeekend = dow === 5 || dow === 6;
    let rate = loc.baseNightly;
    if (loc.id === 'skorupki' && isWeekend) rate = 750;
    if (loc.id === 'stranda' && guests > 4) rate = 450;
    if (loc.id === 'fuleda' && guests > 3) rate = 250;
    total += rate;
  }
  return total;
}

const FILTER_LABELS = {
  jacuzzi: 'Jacuzzi',
  water: 'Nad wodą',
  silence: 'Strefa ciszy',
  port: 'Port / Stillo 30',
  fire: 'Kominek / Ognisko',
  family: 'Dla rodzin',
  restaurant: 'Centrum / Tawerna',
};

function getFilteredLocations() {
  const { filters, budgetMax, sortBy } = state.cal;
  let list = LOCATIONS.filter((loc) => {
    const tags = loc.filterTags || [];
    for (const f of filters) {
      if (!tags.includes(f)) return false;
    }
    if (budgetMax > 0 && budgetMax < 9999 && loc.baseNightly > budgetMax) return false;
    return true;
  });

  if (sortBy === 'price') list = [...list].sort((a, b) => a.baseNightly - b.baseNightly);
  else if (sortBy === 'guests') list = [...list].sort((a, b) => b.maxGuests - a.maxGuests || a.baseNightly - b.baseNightly);
  return list;
}

function resetAllFinderFilters() {
  state.cal.filters.clear();
  state.cal.budgetMax = 0;
  state.cal.sortBy = 'default';
  document.querySelectorAll('#cal-amen-filters .filter-chip').forEach((b) => {
    b.classList.remove('is-active');
    b.setAttribute('aria-pressed', 'false');
  });
  document.querySelectorAll('#cal-budget-filters .mini-chip').forEach((b) => {
    const on = b.dataset.budget === '0';
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('#cal-sort-filters .mini-chip').forEach((b) => {
    const on = b.dataset.sort === 'default';
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  renderQuotes();
}

const QUOTE_KEY_PERKS = {
  stranda:   'Jacuzzi i przystań',
  stillo:    'Czarter bez patentu',
  kisajno:   'Marina Port Neptun',
  fuleda:    'Strefa ciszy i pomost',
  skorupki:  'Domki z prywatną plażą',
  mikolajki: 'Centrum przy promenadzie',
};

function renderQuotes() {
  const nights = nightsBetween(state.cal.start, state.cal.end);
  const matches = getFilteredLocations();
  const hasAnyFilter = state.cal.filters.size > 0 || state.cal.budgetMax > 0 || state.cal.sortBy !== 'default';
  if (calResetFiltersBtn) calResetFiltersBtn.hidden = !hasAnyFilter;
  if (calMatchBadgeEl) calMatchBadgeEl.textContent = `Dopasowano ${matches.length} z ${LOCATIONS.length}`;

  if (!matches.length) {
    calQuotesList.innerHTML = `
      <div class="quote-empty">
        <strong>Brak obiektów dla wybranych filtrów</strong>
        <span>Poszerz budżet lub odznacz jedno z udogodnień, aby zobaczyć wszystkie obiekty i czarter Stillo 30 VIP.</span>
        <button type="button" class="btn-booking-cta" id="quote-empty-reset">Pokaż wszystkie oferty (${LOCATIONS.length})</button>
      </div>
    `;
    document.getElementById('quote-empty-reset')?.addEventListener('click', resetAllFinderFilters);
    return;
  }

  calQuotesList.innerHTML = matches.map((loc) => {
    const sum = computeNightlyForLocation(loc, state.cal.start, nights, state.cal.guests);
    const avg = Math.round(sum / nights);
    const fits = state.cal.guests <= loc.maxGuests;
    const isCurrent = state.activeLocId === loc.id;
    const thumb = (loc.id === 'fuleda' ? loc.photos?.[1]?.src : loc.photos?.[0]?.src) || loc.dioramaThumb || '';
    const bookUrl = loc.units?.[0]?.url || BRAND.bookingUrl;
    const plaqueNameHtml = formatPinOneLine(loc.pinTitle || loc.shortName);
    const perkLine = fits
      ? `do ${loc.maxGuests} gości · ${QUOTE_KEY_PERKS[loc.id] || loc.badgeText}`
      : `maks. ${loc.maxGuests} gości · ${QUOTE_KEY_PERKS[loc.id] || loc.badgeText}`;

    return `
      <article class="quote-card ${isCurrent ? 'is-current' : ''}">
        <img class="qc-thumb" src="${thumb}" alt="${loc.pinTitle || loc.shortName}" data-loc="${loc.id}" decoding="async">
        <div class="qc-title-block">
          <div class="quote-row__name">${plaqueNameHtml}</div>
          <div class="quote-row__sub ${fits ? '' : 'is-warn'}">${perkLine}</div>
        </div>
        <div class="quote-row__total">
          <span class="quote-row__sum">od ${sum.toLocaleString('pl-PL')} zł</span>
          <span class="quote-row__rate">${avg} zł / doba</span>
        </div>
        <div class="qc-actions">
          <button type="button" class="quote-row__open" data-loc="${loc.id}">${loc.isCharter ? 'Model 3D' : 'Makieta 3D'}</button>
          <a class="qc-book-link" href="${bookUrl}" target="_blank" rel="noopener noreferrer">Rezerwuj ↗</a>
        </div>
      </article>
    `;
  }).join('');

  calQuotesList.querySelectorAll('[data-loc]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.loc;
      document.body.classList.remove('is-cal-open');
      calDialog.close();
      btnOpenCalendar.setAttribute('aria-expanded', 'false');
      flyToLocation(id);
    });
  });
}

function renderCalendarGrid() {
  const { viewYear, viewMonth, start, end } = state.cal;
  calMonthLabel.textContent = `${MONTHS_PL[viewMonth]} ${viewYear}`;

  const firstDay = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const today = stripTime(new Date());

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push('<span class="cal-day cal-day--empty is-empty-slot" aria-hidden="true"></span>');
  }

  const sTime = stripTime(start).getTime();
  const eTime = stripTime(end).getTime();

  for (let day = 1; day <= daysInMonth; day++) {
    const cur = new Date(viewYear, viewMonth, day);
    const t = cur.getTime();
    const dow = cur.getDay();
    const isWknd = dow === 0 || dow === 6;
    const disabled = t < today.getTime();
    const isEdge = t === sTime || t === eTime;
    const inRange = t > sTime && t < eTime;
    const cls = [
      'cal-day',
      isWknd ? 'is-wknd' : '',
      isEdge ? 'is-edge' : '',
      inRange ? 'is-in-range' : '',
    ].filter(Boolean).join(' ');
    cells.push(`<button type="button" class="${cls}" data-day="${day}" ${disabled ? 'disabled' : ''}>${day}</button>`);
  }

  const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  for (let k = startOffset + daysInMonth; k < totalSlots; k++) {
    cells.push('<span class="cal-day cal-day--empty is-empty-slot" aria-hidden="true"></span>');
  }

  calDaysEl.innerHTML = cells.join('');
  calDaysEl.querySelectorAll('.cal-day[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = new Date(viewYear, viewMonth, Number(btn.dataset.day));
      if (!state.cal.pickingEnd || picked <= state.cal.start) {
        state.cal.start = picked;
        state.cal.end = new Date(viewYear, viewMonth, picked.getDate() + 3);
        state.cal.pickingEnd = true;
      } else {
        state.cal.end = picked;
        state.cal.pickingEnd = false;
      }
      updateCalendarSummaryUI();
      renderCalendarGrid();
      renderQuotes();
      syncActiveAvailabilityCalendars();
    });
  });
}

function appendHolidayMessage(role, text, actionLocId = null, actionLabel = '') {
  if (!holidayChatLogEl) return;
  const div = document.createElement('div');
  div.className = `h-msg h-msg--${role}`;
  const span = document.createElement('span');
  span.textContent = text;
  div.appendChild(span);

  if (role === 'bot' && actionLocId) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'h-msg-cta';
    btn.textContent = actionLabel || 'Pokaż na makiecie 3D →';
    btn.addEventListener('click', () => {
      document.body.classList.remove('is-cal-open');
      calDialog.close();
      btnOpenCalendar.setAttribute('aria-expanded', 'false');
      flyToLocation(actionLocId);
    });
    div.appendChild(document.createElement('br'));
    div.appendChild(btn);
  }

  holidayChatLogEl.appendChild(div);
  holidayChatLogEl.scrollTop = holidayChatLogEl.scrollHeight;
}

function buildHolidayDemoReply(rawQuery) {
  const q = rawQuery.toLowerCase();
  const nights = nightsBetween(state.cal.start, state.cal.end);
  const rangeStr = `${formatShortDate(state.cal.start)} – ${formatShortDate(state.cal.end)}`;

  if (q.includes('jacuzzi') || q.includes('saun') || q.includes('spa') || q.includes('strand')) {
    return {
      text: `Prywatne całoroczne jacuzzi na tarasie lub dachu mamy w Stranda Residence & Port nad Kisajnem (od 300 zł, w pakiecie HOT SALE z jacuzzi od 380 zł/doba na ${rangeStr}).`,
      locId: 'stranda',
      cta: 'Pokaż Stranda Residence w 3D →',
      filter: 'jacuzzi',
    };
  }
  if (q.includes('jacht') || q.includes('stillo') || q.includes('czarter') || q.includes('patent') || q.includes('houseboat') || q.includes('łód')) {
    return {
      text: `Houseboat Stillo 30 VIP (silnik 52 KM, 2 stery strumieniowe, 3 kabiny dla 6 os.) wynajmiesz w Porcie Stranda bez patentu — w HOT SALE od 675 zł/doba.`,
      locId: 'stillo',
      cta: 'Zobacz model 3D Stillo 30 →',
      filter: 'port',
    };
  }
  if (q.includes('domek') || q.includes('domki') || q.includes('6 os') || q.includes('rodzin') || q.includes('skorupk')) {
    return {
      text: `Dla rodzin do 6 osób polecam Osadę Domki Skorupki: 10 całorocznych domków 60 m² z 2 sypialniami, kominkiem i prywatną plażą (600 zł, w HOT SALE 540 zł/doba przy 5+ nocach).`,
      locId: 'skorupki',
      cta: 'Pokaż Osadę Skorupki w 3D →',
      filter: 'family',
    };
  }
  if (q.includes('cisz') || q.includes('fuled') || q.includes('dobsk') || q.includes('200') || q.includes('tani') || q.includes('las')) {
    return {
      text: `Najspokojniejsze miejsce to Fuleda nad objętym strefą ciszy jeziorem Dobskim: kominek, ogrody z altanami, własny pomost i łódź wiosłowa w cenie już od 200 zł/doba.`,
      locId: 'fuleda',
      cta: 'Pokaż Fuledę w 3D →',
      filter: 'silence',
    };
  }
  if (q.includes('mikołaj') || q.includes('mikolaj') || q.includes('gigu') || q.includes('centrum')) {
    return {
      text: `W samym sercu Mikołajek przy Placu Wolności (2 min od portu i promenady) czeka Apartament Gigu z prywatnym wejściem dla 4 osób w cenie 350 zł/doba.`,
      locId: 'mikolajki',
      cta: 'Pokaż Apartament Gigu w 3D →',
      filter: 'restaurant',
    };
  }
  if (q.includes('neptun') || q.includes('kisajn') || q.includes('giżyck') || q.includes('gizyck')) {
    return {
      text: `Bezpośrednio przy Porcie Neptun w Giżycku mamy parterowe Apartamenty Kisajno (K11 i K15, do 6 osób, klimatyzacja, pralka i taras na trawniku nad wodą) od 450–500 zł/doba.`,
      locId: 'kisajno',
      cta: 'Pokaż Apartamenty Kisajno w 3D →',
      filter: 'water',
    };
  }
  return {
    text: `Na termin ${rangeStr} (${nights} noce, ${state.cal.guests} gości) dostępne są wszystkie obiekty od 200 zł/doba oraz jacht Stillo 30 VIP. W razie pytań recepcja: +48 730 067 027.`,
    locId: 'stranda',
    cta: 'Otwórz Stranda Residence w 3D →',
    filter: null,
  };
}

function applySingleFilterHighlight(filterKey) {
  if (!filterKey) return;
  state.cal.filters.clear();
  state.cal.filters.add(filterKey);
  document.querySelectorAll('#cal-amen-filters .filter-chip').forEach((b) => {
    const on = b.dataset.filter === filterKey;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  renderQuotes();
}

let hsSlideTimers = [];

function stopHotSaleSlideshow() {
  for (const id of hsSlideTimers) clearTimeout(id);
  hsSlideTimers = [];
}

function startHotSaleSlideshow() {
  stopHotSaleSlideshow();
  if (!calDialog?.open || state.reducedMotion || !hotSaleListEl) return;

  hotSaleListEl.querySelectorAll('.hs-item').forEach((card, cardIdx) => {
    const loc = LOCATIONS.find((l) => l.id === card.dataset.locId);
    const photos = loc?.photos || [];
    if (photos.length < 2) return;

    const imgA = card.querySelector('.hs-img-a');
    const imgB = card.querySelector('.hs-img-b');
    const dots = [...card.querySelectorAll('.hs-dot')];
    let curIdx = Number(card.dataset.photoIdx || 0) % photos.length;
    let showingB = false;
    let paused = false;

    card.addEventListener('pointerenter', () => { paused = true; }, { passive: true });
    card.addEventListener('pointerleave', () => { paused = false; }, { passive: true });

    const step = () => {
      if (!calDialog.open) return;
      if (!paused) {
        curIdx = (curIdx + 1) % photos.length;
        const nextPhoto = photos[curIdx];
        if (!showingB) {
          imgB.src = nextPhoto.src;
          imgB.classList.add('is-visible');
          showingB = true;
        } else {
          imgA.src = nextPhoto.src;
          imgB.classList.remove('is-visible');
          showingB = false;
        }
        dots.forEach((d, i) => d.classList.toggle('is-active', i === curIdx));
        card.dataset.photoIdx = String(curIdx);
      }
      const tid = setTimeout(step, 3100);
      hsSlideTimers.push(tid);
    };

    const firstTid = setTimeout(step, 1400 + cardIdx * 760);
    hsSlideTimers.push(firstTid);
  });
}

function renderHotSaleOffers() {
  if (!hotSaleListEl) return;
  hotSaleListEl.innerHTML = HOT_SALE_OFFERS.map((hs) => {
    const loc = LOCATIONS.find((l) => l.id === hs.locId);
    const photos = loc?.photos || [];
    const startIdx = (hs.startPhotoIdx || 0) % Math.max(1, photos.length);
    const firstSrc = photos[startIdx]?.src || '';
    const secondSrc = photos[(startIdx + 1) % Math.max(1, photos.length)]?.src || firstSrc;
    const dotsHtml = photos.map((_, i) => `<i class="hs-dot ${i === startIdx ? 'is-active' : ''}"></i>`).join('');

    return `
      <article class="hs-item" data-hs="${hs.id}" data-loc-id="${hs.locId}" data-photo-idx="${startIdx}">
        <div class="hs-thumb-wrap" data-open-hs="${hs.id}">
          <img class="hs-thumb hs-img-a" src="${firstSrc}" alt="${hs.title}" decoding="async">
          <img class="hs-thumb hs-img-b" src="${secondSrc}" alt="" aria-hidden="true" decoding="async">
          <span class="hs-dots" aria-hidden="true">${dotsHtml}</span>
        </div>
        <div class="hs-info">
          <div class="hs-top-row">
            <strong class="hs-title">${hs.title}</strong>
            <span class="hs-disc-chip">${hs.discount}</span>
          </div>
          <div class="hs-term-row">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            <span>${hs.termLabel}</span>
          </div>
          <div class="hs-bottom">
            <div class="hs-price-box">
              ${hs.oldPrice ? `<span class="hs-old">${hs.oldPrice}</span>` : ''}
              <strong class="hs-price">${hs.price}</strong>
            </div>
            <button type="button" class="hs-cta-btn" data-open-hs="${hs.id}">Sprawdź →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const activateHotSaleDeal = (hsId) => {
    const hs = HOT_SALE_OFFERS.find((o) => o.id === hsId);
    if (!hs) return;
    if (Array.isArray(hs.start) && Array.isArray(hs.end)) {
      state.cal.viewYear = hs.start[0];
      state.cal.viewMonth = hs.start[1];
      state.cal.start = new Date(hs.start[0], hs.start[1], hs.start[2]);
      state.cal.end = new Date(hs.end[0], hs.end[1], hs.end[2]);
      state.cal.pickingEnd = false;
    }
    updateCalendarSummaryUI();
    renderCalendarGrid();
    renderQuotes();
    stopHotSaleSlideshow();
    document.body.classList.remove('is-cal-open');
    calDialog.close();
    btnOpenCalendar.setAttribute('aria-expanded', 'false');
    flyToLocation(hs.locId, 0, true);
  };

  hotSaleListEl.querySelectorAll('[data-open-hs]').forEach((el) => {
    el.addEventListener('click', () => activateHotSaleDeal(el.dataset.openHs));
  });
}

function initHolidayDemoAssistant() {
  if (!holidayChatFormEl || !holidayChatInputEl) return;

  const submitAsk = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    appendHolidayMessage('user', trimmed);
    const reply = buildHolidayDemoReply(trimmed);
    if (reply.filter) applySingleFilterHighlight(reply.filter);
    setTimeout(() => {
      appendHolidayMessage('bot', reply.text, reply.locId, reply.cta);
    }, 140);
  };

  // Modern Web Guidance: IME-safe Enter-to-submit (guards isComposing & Safari keyCode 229)
  holidayChatInputEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (event.isComposing || event.keyCode === 229) return;
      holidayChatFormEl.requestSubmit();
    }
  });

  holidayChatFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = holidayChatInputEl.value;
    holidayChatInputEl.value = '';
    submitAsk(val);
  });

  holidayQuickChipsEl?.querySelectorAll('.hq-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      submitAsk(chip.dataset.ask || chip.textContent || '');
    });
  });
}

function initCalendar() {
  const now = new Date();
  const baseYear = now.getFullYear();
  const s = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 14);
  const e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 4);
  state.cal.start = s;
  state.cal.end = e;
  state.cal.viewYear = s.getFullYear();
  state.cal.viewMonth = s.getMonth();

  updateCalendarSummaryUI();
  renderCalendarGrid();
  renderQuotes();
  renderHotSaleOffers();
  initHolidayDemoAssistant();

  const openCal = () => {
    forceBackdropFrame = true;
    renderCalendarGrid();
    renderQuotes();
    document.body.classList.add('is-cal-open');
    calDialog.showModal();
    calDialog.scrollTop = 0;
    requestAnimationFrame(() => { calDialog.scrollTop = 0; });
    btnOpenCalendar.setAttribute('aria-expanded', 'true');
    startHotSaleSlideshow();
  };

  btnOpenCalendar.addEventListener('click', openCal);

  document.getElementById('cal-prev-month').addEventListener('click', () => {
    state.cal.viewMonth -= 1;
    if (state.cal.viewMonth < 0) {
      state.cal.viewMonth = 11;
      state.cal.viewYear -= 1;
    }
    renderCalendarGrid();
  });

  document.getElementById('cal-next-month').addEventListener('click', () => {
    state.cal.viewMonth += 1;
    if (state.cal.viewMonth > 11) {
      state.cal.viewMonth = 0;
      state.cal.viewYear += 1;
    }
    renderCalendarGrid();
  });

  document.getElementById('guests-minus').addEventListener('click', () => {
    state.cal.guests = Math.max(1, state.cal.guests - 1);
    updateCalendarSummaryUI();
    renderQuotes();
  });

  document.getElementById('guests-plus').addEventListener('click', () => {
    state.cal.guests = Math.min(8, state.cal.guests + 1);
    updateCalendarSummaryUI();
    renderQuotes();
  });

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applySeasonPreset(btn.dataset.preset || 'weekend', null);
    });
  });

  document.querySelectorAll('#cal-amen-filters .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      if (state.cal.filters.has(f)) state.cal.filters.delete(f);
      else state.cal.filters.add(f);
      const on = state.cal.filters.has(f);
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
      renderQuotes();
    });
  });

  document.querySelectorAll('#cal-budget-filters .mini-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cal.budgetMax = Number(btn.dataset.budget || 0);
      document.querySelectorAll('#cal-budget-filters .mini-chip').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderQuotes();
    });
  });

  document.querySelectorAll('#cal-sort-filters .mini-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cal.sortBy = btn.dataset.sort || 'default';
      document.querySelectorAll('#cal-sort-filters .mini-chip').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderQuotes();
    });
  });

  calResetFiltersBtn?.addEventListener('click', resetAllFinderFilters);
}

// =========================================================================
// BRIGHT SUNLIT CLOUD 60 FPS VIDEO + VECTOR LOADER (WAITS FOR REAL ASSETS!)
// =========================================================================
let introFinished = false;
let introSkipRequested = false;
const introStartMs = performance.now();

function finishIntroNow() {
  if (introFinished) return;
  introFinished = true;
  setIntroProgress(1);
  introEl.classList.add('is-drawing', 'is-lit', 'is-holiday-lit', 'is-done');
  document.body.classList.remove('intro-active');
  const vid = document.getElementById('intro-video');
  setTimeout(() => {
    vid?.pause?.();
    introEl.classList.add('is-gone');
  }, 560);
}

function runIntroAnimation() {
  setIntroProgress(0.12);
  const strokeEls = Array.from(introEl.querySelectorAll('#intro-active-strokes .draw-stroke, .draw-stroke'));
  const strokeMeta = strokeEls.map((el, idx) => {
    let len = 900;
    try {
      len = typeof el.getTotalLength === 'function' ? Math.ceil(el.getTotalLength() + 8) : 900;
    } catch {
      len = 900;
    }
    el.style.setProperty('--len', String(len));
    el.style.strokeDasharray = String(len);
    return { el, len, idx };
  });

  const holText = document.getElementById('intro-holiday-text') || introEl.querySelector('.intro-holiday');
  const sunHalo = document.getElementById('intro-sun-halo');
  const waveHalo = document.getElementById('intro-wave-halo');
  const holHalo = document.getElementById('intro-hol-halo');
  const sheenRect = document.getElementById('intro-sheen-rect');
  const sl1 = document.getElementById('intro-slogan-l1');
  const sl2 = document.getElementById('intro-slogan-l2');

  // Background 60 FPS drifting sunlit cumulus clouds video (pure atmospheric sky — zero blurred text!)
  const vid = document.getElementById('intro-video');
  if (vid && !state.reducedMotion) {
    const markLive = () => {
      if (!vid.error && !vid.paused && vid.readyState >= 2) {
        introEl.classList.add('is-video-live');
      }
    };
    const clearLive = () => introEl.classList.remove('is-video-live');
    vid.addEventListener('error', clearLive);
    if (typeof vid.requestVideoFrameCallback === 'function') {
      vid.requestVideoFrameCallback(() => markLive());
    }
    vid.addEventListener('timeupdate', () => {
      if (vid.currentTime > 0.01) markLive();
    });
    if (!vid.paused && vid.readyState >= 2 && vid.currentTime > 0) {
      markLive();
    } else {
      vid.play?.().catch(() => clearLive());
    }
  }

  // Click/tap skips as soon as front map is ready
  introEl.addEventListener('click', () => {
    introSkipRequested = true;
    if (state.ready) finishIntroNow();
  });

  if (state.reducedMotion) {
    const waitReduced = () => {
      if (state.ready) finishIntroNow();
      else requestAnimationFrame(waitReduced);
    };
    requestAnimationFrame(waitReduced);
    return;
  }

  // 60 FPS Native 4K Vector Staggered Wave-Draw + Vivid Sunlit Gleam Loop (Infinite DPI sharpness!)
  introEl.classList.add('is-raf-driven');
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth01 = (t) => {
    const x = clamp01(t);
    return x * x * (3 - 2 * x);
  };

  let introPaintMs = 0;
  const CYCLE_MS = 3100;
  const MIN_SHOW_MS = 2150;

  const tickIntroVector60fps = (now) => {
    if (introFinished) return;
    if (!introPaintMs) introPaintMs = now;
    const elapsed = now - introPaintMs;
    const cycleIndex = Math.floor(elapsed / CYCLE_MS);
    const u = (elapsed % CYCLE_MS) / CYCLE_MS;
    const tau = u * Math.PI * 2;
    const allowCycleUndraw = !state.ready && elapsed > 2650;

    for (const m of strokeMeta) {
      let lu;
      if (cycleIndex === 0 && !allowCycleUndraw) {
        lu = clamp01(u - m.idx * 0.011);
      } else {
        lu = ((u - m.idx * 0.012) % 1 + 1) % 1;
      }
      const drawIn = smooth01(lu / 0.25);
      const undraw = allowCycleUndraw ? smooth01((lu - 0.84) / 0.16) : 0;
      const fillIn = smooth01((lu - 0.12) / 0.16) * (1 - (allowCycleUndraw ? smooth01((lu - 0.82) / 0.18) : 0));

      let dashOff = 0;
      if (lu < 0.25) dashOff = (1 - drawIn) * m.len;
      else if (allowCycleUndraw && lu > 0.84) dashOff = -undraw * m.len;

      m.el.style.strokeDashoffset = dashOff.toFixed(1);
      m.el.style.fillOpacity = fillIn.toFixed(3);
    }

    const hu = (cycleIndex === 0 && !allowCycleUndraw)
      ? clamp01(u - 0.18)
      : ((u - 0.20) % 1 + 1) % 1;
    const hDraw = smooth01(hu / 0.23);
    const hUndraw = allowCycleUndraw ? smooth01((hu - 0.84) / 0.16) : 0;
    const holFill = smooth01((hu - 0.10) / 0.15) * (1 - (allowCycleUndraw ? smooth01((hu - 0.82) / 0.18) : 0));
    if (holText) {
      const holDash = 780;
      let hOff = 0;
      if (hu < 0.23) hOff = (1 - hDraw) * holDash;
      else if (allowCycleUndraw && hu > 0.84) hOff = -hUndraw * holDash;
      holText.style.strokeDasharray = String(holDash);
      holText.style.strokeDashoffset = hOff.toFixed(1);
      holText.style.fillOpacity = holFill.toFixed(3);
    }

    // Pure analytic radial halos behind vector paths + diagonal sunlit sheen sweep
    const pulse = 0.90 + 0.10 * Math.sin(tau * 2);
    const glowEnv = smooth01((u - 0.08) / 0.18) * (1 - (allowCycleUndraw ? smooth01((u - 0.84) / 0.16) : 0));
    if (sunHalo) sunHalo.setAttribute('opacity', ((0.42 + 0.58 * glowEnv) * pulse).toFixed(3));
    if (waveHalo) waveHalo.setAttribute('opacity', ((0.38 + 0.58 * glowEnv) * pulse).toFixed(3));
    if (holHalo) holHalo.setAttribute('opacity', ((0.32 + 0.64 * holFill) * pulse).toFixed(3));

    if (sheenRect) {
      const sheenU = clamp01((u - 0.24) / 0.48);
      const sheenOp = (u >= 0.24 && u <= 0.72) ? Math.sin(sheenU * Math.PI) * 0.92 : 0;
      sheenRect.setAttribute('x', (-320 + sheenU * 2220).toFixed(1));
      sheenRect.setAttribute('opacity', sheenOp.toFixed(3));
    }

    // Crisp hollow-ombre slogan breathing smoothly (never fades out to blank!)
    const slBase = cycleIndex === 0 ? smooth01((u - 0.14) / 0.22) : (0.58 + 0.42 * glowEnv);
    if (sl1) sl1.style.opacity = slBase.toFixed(3);
    if (sl2) sl2.style.opacity = (cycleIndex === 0 ? smooth01((u - 0.20) / 0.22) : slBase).toFixed(3);

    const mapPainted = state.ready && state.fxFrames >= 2;
    if (introSkipRequested && state.ready) {
      finishIntroNow();
      return;
    }
    if (mapPainted && elapsed >= MIN_SHOW_MS) {
      if ((u >= 0.34 && u <= 0.82) || elapsed >= MIN_SHOW_MS + 900) {
        finishIntroNow();
        return;
      }
    }
    requestAnimationFrame(tickIntroVector60fps);
  };
  requestAnimationFrame(tickIntroVector60fps);
}

// =========================================================================
// RESIZE (EVENT-DRIVEN, CAPPED TO NATIVE 4K 3840x2160) & LOW-CPU 60 FPS LOOP
// =========================================================================
let forceBackdropFrame = true;

function resizeCanvases() {
  const rawDpr = Math.min(window.devicePixelRatio || 1, 3);
  const maxScale = Math.min(1, 3840 / Math.max(1, window.innerWidth * rawDpr), 2160 / Math.max(1, window.innerHeight * rawDpr));
  const dpr = rawDpr * maxScale;
  const w = Math.max(1, Math.floor(window.innerWidth * dpr));
  const h = Math.max(1, Math.floor(window.innerHeight * dpr));

  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
    if (gl) gl.viewport(0, 0, w, h);
  }

  if (fxCanvas.width !== w || fxCanvas.height !== h) {
    fxCanvas.width = w;
    fxCanvas.height = h;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  forceBackdropFrame = true;
  pinLastPos.clear();
  positionOverlays();
}

let hoverSmooth = 0.0;
let hoverPosSmooth = { x: 0.48, y: 0.28 };

function renderLoop(nowMs) {
  requestAnimationFrame(renderLoop);

  if (typeof isFrontPaused === 'function' && isFrontPaused()) return;
  const overlayPaused = state.subpageOpen || state.catPageOpen || calDialog.open || lbDialog.open;
  if (document.hidden || (overlayPaused && !forceBackdropFrame)) return;
  forceBackdropFrame = false;

  const nowSec = nowMs * 0.001;
  updateDiveChoreography(nowMs);

  state.parallaxX += (state.targetParallaxX - state.parallaxX) * 0.075;
  state.parallaxY += (state.targetParallaxY - state.parallaxY) * 0.075;

  const hovLoc = state.hoveredZoneId ? LOCATIONS.find((l) => l.id === state.hoveredZoneId) : null;
  const targetHov = hovLoc && !state.activeLocId ? 1.0 : 0.0;
  hoverSmooth += (targetHov - hoverSmooth) * 0.14;
  if (hovLoc) {
    hoverPosSmooth.x += (hovLoc.mapPos.gpsX - hoverPosSmooth.x) * 0.22;
    hoverPosSmooth.y += (hovLoc.mapPos.gpsY - hoverPosSmooth.y) * 0.22;
  }

  const ovScale = getOverviewScale();
  const detScale = getDetailCoverScale();
  const ovCam = getOverviewRenderCam();
  const detCam = getDetailRenderCam();
  const p = state.dive.progress;
  const detailMix = !state.sceneTextures.has(state.detailLocId)
    ? 0.0
    : Math.max(0.0, Math.min(1.0, (p - 0.34) / 0.42));

  if (gl && prog) {
    gl.useProgram(prog);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, worldTex || dummyTex);
    gl.uniform1i(uLocs.uWorldTex, 0);

    const detTex = state.sceneTextures.get(state.detailLocId) || dummyTex;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, detTex);
    gl.uniform1i(uLocs.uDetailTex, 1);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, noiseTex || dummyTex);
    gl.uniform1i(uLocs.uNoiseTex, 2);

    gl.uniform2f(uLocs.uOverviewScale, ovScale.sx, ovScale.sy);
    gl.uniform2f(uLocs.uDetailScale, detScale.sx, detScale.sy);
    gl.uniform2f(uLocs.uTexel, 1.0 / (state.plateW || 3840.0), 1.0 / (state.plateH || 2160.0));
    gl.uniform1f(uLocs.uOverviewZoom, ovCam.zoom);
    gl.uniform2f(uLocs.uOverviewFocal, ovCam.fx, ovCam.fy);
    gl.uniform1f(uLocs.uDetailZoom, detCam.zoom);
    gl.uniform2f(uLocs.uDetailFocal, detCam.fx, detCam.fy);
    gl.uniform1f(uLocs.uDetailMix, detailMix);
    gl.uniform1f(uLocs.uCloudVeil, state.dive.cloudVeil);
    gl.uniform1f(uLocs.uBank, state.dive.bankAngle);
    gl.uniform2f(uLocs.uHoverPos, hoverPosSmooth.x, hoverPosSmooth.y);
    gl.uniform1f(uLocs.uHoverActive, hoverSmooth);
    const detPar = p > 0.35 ? 1.0 : 0.0;
    gl.uniform2f(uLocs.uParallax, state.parallaxX * detPar, state.parallaxY * detPar);
    gl.uniform1f(uLocs.uTime, state.reducedMotion ? 0.0 : nowSec);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  drawLivingWorldOverlay(nowSec);
  positionOverlays();
}

/* Quietly pre-warm the 6 detail 4K scenes ONE BY ONE during idle frames AFTER the intro finishes! */
function scheduleIdleSceneWarmup() {
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 120));
  let idx = 0;
  const step = () => {
    if (idx >= LOCATIONS.length) return;
    const loc = LOCATIONS[idx++];
    ensureSceneTextureLoaded(loc).finally(() => {
      setTimeout(() => idle(step), 380);
    });
  };
  setTimeout(() => idle(step), 800);
}

// =========================================================================
// BOOTSTRAP & QA DIAGNOSTICS HOOK
// =========================================================================
async function boot() {
  initGL();
  buildNavigationUI();
  attachMapInteraction();
  initCalendar();
  resizeCanvases();
  window.addEventListener('resize', resizeCanvases, { passive: true });
  runIntroAnimation();

  requestAnimationFrame(renderLoop);

  const initialUrl = (typeof getFrontPlateUrl === 'function') ? getFrontPlateUrl() : BRAND.worldPlate;
  const worldImg = await loadDecodedImage(initialUrl, true);
  setIntroProgress(0.32);
  if (typeof initFront4216 === 'function' && worldImg) {
    await initFront4216(worldImg);
  }
  await yieldToMain();
  if (worldImg && gl) {
    worldTex = createGLTexture(worldImg);
  }

  state.ready = true;
  forceBackdropFrame = true;
  setIntroProgress(1);
  document.body.classList.add('model-ready');
  positionOverlays();

  // Stage detail 4K plates sequentially AFTER intro so startup & fade-out stay 100% jank-free!
  scheduleIdleSceneWarmup();
}

window.__mazuryDiagnostics = () => ({
  ready: state.ready,
  isWebGL2: isGL2,
  maxAnisotropy: maxAniso,
  activeLocId: state.activeLocId,
  detailLocId: state.detailLocId,
  offerCollapsed: state.offerCollapsed,
  subpageOpen: state.subpageOpen,
  diveProgress: Number(state.dive.progress.toFixed(3)),
  hoveredZoneId: state.hoveredZoneId,
  activeHotspotIdx: state.activeHotspotIdx,
  selectedUnitIdx: state.selectedUnitIdx,
  galIdx: state.galIdx,
  zoom: Number(state.cam.zoom.toFixed(3)),
  loadedScenes: state.sceneTextures.size,
  fxFrames: state.fxFrames,
  locationsCount: LOCATIONS.length,
  resortPinsCount: RESORT_LOCATIONS.length,
  logoUvRect: getLogoUvRect().map((n) => Number(n.toFixed(4))),
});

boot();
