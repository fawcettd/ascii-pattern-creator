/**
 * icon-field.js
 * Animated icon-field background. No dependencies.
 * Patterns: flat, ripple, waves, network, flow, overflow, sensors, sensornet, rain, contours, dna,
 *   and the gradient patterns ridge, subpixel, mosaic, pixelsort, folds, bands.
 * Options: see DEFAULTS below. Every option has a comment.
 * Draws your own SVG icons in place of ASCII characters.
 *
 * Usage:
 *   import { iconField } from './icon-field.js';
 *   const bg = iconField(document.querySelector('#hero'));
 *   // On unmount:
 *   bg.destroy();
 */

// Icon path data copied from Component 2-7.svg (18x18 grid).
// "eo" = even-odd fill rule. "clip" = clip to the 18x18 box.
const ICONS = [
  // Component 3: dot
  { color: '#179869', d: ['M15 9A6 6 0 1 1 3 9A6 6 0 1 1 15 9Z'] },
  // Component 4: small square
  {
    risk: 'low',
    color: '#FFCA57',
    d: ['M6.59961 6.8401C6.59961 6.70755 6.70706 6.6001 6.83961 6.6001H11.1596C11.2922 6.6001 11.3996 6.70755 11.3996 6.8401V11.1601C11.3996 11.2926 11.2922 11.4001 11.1596 11.4001H6.83961C6.70706 11.4001 6.59961 11.2926 6.59961 11.1601V6.8401Z'],
  },
  // Component 2: dot with diagonal slash
  {
    color: '#999999',
    clip: true,
    d: [
      'M9 5.06055C11.2091 5.06055 13 6.85141 13 9.06055C13 11.2697 11.2091 13.0605 9 13.0605C6.79086 13.0605 5 11.2697 5 9.06055C5 6.85141 6.79086 5.06055 9 5.06055Z',
      'M22.0605 21L21 22.0605L-4 -2.93945L-2.93945 -4L22.0605 21Z',
    ],
  },
  // Component 5: ring and square
  {
    risk: 'med',
    color: '#EF9625',
    d: [
      'M3.96047 3.47998C3.69537 3.47998 3.48047 3.69488 3.48047 3.95998V14.04C3.48047 14.3051 3.69537 14.52 3.96047 14.52H14.0405C14.3056 14.52 14.5205 14.3051 14.5205 14.04V3.95998C14.5205 3.69488 14.3056 3.47998 14.0405 3.47998H3.96047ZM5.64047 5.39998C5.50792 5.39998 5.40047 5.50743 5.40047 5.63998V12.36C5.40047 12.4925 5.50792 12.6 5.64047 12.6H12.3605C12.493 12.6 12.6005 12.4925 12.6005 12.36V5.63998C12.6005 5.50743 12.493 5.39998 12.3605 5.39998H5.64047Z',
      'M6.59961 6.8401C6.59961 6.70755 6.70706 6.6001 6.83961 6.6001H11.1596C11.2922 6.6001 11.3996 6.70755 11.3996 6.8401V11.1601C11.3996 11.2926 11.2922 11.4001 11.1596 11.4001H6.83961C6.70706 11.4001 6.59961 11.2926 6.59961 11.1601V6.8401Z',
    ],
    eo: [true, false],
  },
  // Component 6: double ring and square
  {
    risk: 'high',
    color: '#F35A69',
    clip: true,
    d: [
      'M0.600117 0.120117C0.335021 0.120117 0.120117 0.33502 0.120117 0.600117V17.4001C0.120117 17.6652 0.33502 17.8801 0.600117 17.8801H17.4001C17.6652 17.8801 17.8801 17.6652 17.8801 17.4001V0.600117C17.8801 0.335021 17.6652 0.120117 17.4001 0.120117H0.600117ZM2.52012 2.28012C2.38757 2.28012 2.28012 2.38757 2.28012 2.52012V15.4801C2.28012 15.6127 2.38757 15.7201 2.52012 15.7201H15.4801C15.6127 15.7201 15.7201 15.6127 15.7201 15.4801V2.52012C15.7201 2.38757 15.6127 2.28012 15.4801 2.28012H2.52012Z',
      'M3.96047 3.47998C3.69537 3.47998 3.48047 3.69488 3.48047 3.95998V14.04C3.48047 14.3051 3.69537 14.52 3.96047 14.52H14.0405C14.3056 14.52 14.5205 14.3051 14.5205 14.04V3.95998C14.5205 3.69488 14.3056 3.47998 14.0405 3.47998H3.96047ZM5.64047 5.39998C5.50792 5.39998 5.40047 5.50743 5.40047 5.63998V12.36C5.40047 12.4925 5.50792 12.6 5.64047 12.6H12.3605C12.493 12.6 12.6005 12.4925 12.6005 12.36V5.63998C12.6005 5.50743 12.493 5.39998 12.3605 5.39998H5.64047Z',
      'M6.59961 6.8401C6.59961 6.70755 6.70706 6.6001 6.83961 6.6001H11.1596C11.2922 6.6001 11.3996 6.70755 11.3996 6.8401V11.1601C11.3996 11.2926 11.2922 11.4001 11.1596 11.4001H6.83961C6.70706 11.4001 6.59961 11.2926 6.59961 11.1601V6.8401Z',
    ],
    eo: [true, true, false],
  },
  // Component 7: X
  {
    color: '#000000',
    clip: true,
    d: ['M0.120117 1.72255L4.78204 6.38448L6.44343 4.72309L1.84046 0.120117H7.07168L8.96226 2.01069L10.8528 0.120117H16.0841L11.4812 4.72298L13.1426 6.38437L17.8801 1.64685V6.87807L15.7582 8.99998L17.8801 11.1219V16.3531L13.1426 11.6156L11.4812 13.277L16.0843 17.8801H10.8531L8.96237 15.9894L7.07165 17.8801H1.84042L6.44343 13.2771L4.78204 11.6157L0.120117 16.2776V11.0464L2.16643 9.00009L0.120117 6.95378V1.72255ZM10.527 8.99998L8.96226 10.5647L7.39765 9.00009L8.96237 7.43538L10.527 8.99998Z'],
    eo: [true],
  },
];

// Plain shapes that can replace the icons. Each shape has 6 sizes (small to large), so the pattern weight steps still work.
const SHAPES = ['icons', 'circles', 'squares', 'diamonds', 'triangles', 'crosses', 'rings'];

function shapeSet(name) {
  const f = (n) => +n.toFixed(2);
  return [1.5, 2.7, 3.9, 5.1, 6.3, 7.5].map((r) => {
    let d, eo = false;
    const c = 9;
    if (name === 'circles') {
      d = `M${f(c - r)} ${c}A${r} ${r} 0 1 1 ${f(c + r)} ${c}A${r} ${r} 0 1 1 ${f(c - r)} ${c}Z`;
    } else if (name === 'squares') {
      d = `M${f(c - r)} ${f(c - r)}H${f(c + r)}V${f(c + r)}H${f(c - r)}Z`;
    } else if (name === 'diamonds') {
      const q = r * 1.15;
      d = `M${c} ${f(c - q)}L${f(c + q)} ${c}L${c} ${f(c + q)}L${f(c - q)} ${c}Z`;
    } else if (name === 'triangles') {
      d = `M${c} ${f(c - r * 1.1)}L${f(c + r * 1.1)} ${f(c + r * 0.85)}L${f(c - r * 1.1)} ${f(c + r * 0.85)}Z`;
    } else if (name === 'crosses') {
      const t = Math.max(0.9, r * 0.38);
      d = `M${f(c - t)} ${f(c - r)}H${f(c + t)}V${f(c - t)}H${f(c + r)}V${f(c + t)}H${f(c + t)}V${f(c + r)}H${f(c - t)}V${f(c + t)}H${f(c - r)}V${f(c - t)}H${f(c - t)}Z`;
    } else { // rings
      const t = 0.9 + r * 0.12;
      const ri = Math.max(0.2, r - t);
      d = `M${f(c - r)} ${c}A${r} ${r} 0 1 1 ${f(c + r)} ${c}A${r} ${r} 0 1 1 ${f(c - r)} ${c}ZM${f(c - ri)} ${c}A${ri} ${ri} 0 1 0 ${f(c + ri)} ${c}A${ri} ${ri} 0 1 0 ${f(c - ri)} ${c}Z`;
      eo = true;
    }
    return { color: '#999999', d: [d], eo: [eo] };
  });
}

// Blend modes for the background image (the same names as CSS mix-blend-mode).
const BLENDS = { normal: 'source-over' };
['multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light',
  'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'].forEach((m) => { BLENDS[m] = m; });
const imgCache = new Map();
const vidCache = new Map();   // image source -> loaded Image, so a rebuilt field does not flicker

const PATTERNS = ['flat', 'ripple', 'waves', 'network', 'flow', 'overflow', 'sensors', 'sensornet', 'rain', 'contours', 'dna', 'ridge', 'subpixel', 'mosaic', 'pixelsort', 'folds', 'bands'];
const GRADIENT = ['ridge', 'subpixel', 'mosaic', 'pixelsort', 'folds', 'bands']; // patterns that paint a color gradient

const DEFAULTS = {
  pattern: 'flat',        // one of PATTERNS above. 'rivers' is an old name for 'network'
  scheme: 'auto',         // 'auto' follows the OS light/dark setting, or 'light', 'dark', 'light-reverse', 'dark-reverse'
  background: null,       // null = use the scheme default below
  color: null,            // null = use the scheme default below
  cell: 16,               // cell size in CSS px (also icon size)
  speed: 1,
  opacity: 1,             // opacity of lifted icons (hover, ripple, data pulses)
  baseOpacity: 0.15,      // opacity of the resting ground (least ink icon)
  ramp: null,             // gradient patterns: a ramp name ('aqua', 'ember', 'sand', 'sunset', 'forest', 'dusk', 'polar', 'ink', 'amber', 'violet') or a list of hex colors, dark to light. null = the default of the pattern
  image: null,            // background image behind the icons: a URL or a data: URL
  video: null,            // background video behind the icons: a URL (mp4, webm). It plays muted and loops. It uses the same imageBlend, imageOpacity and imageFit as the image
  imageOpacity: 0.6,      // 0 to 1, opacity of the image
  imageBlend: 'normal',   // 'normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'
  imageLayer: 'behind',   // 'behind' = the picture sits under the icons. 'front' = the picture sits over the icons, and the blend mode works on them
  iconOpacity: 1,         // 0 to 1, opacity of the whole icon layer. Lower it to show more of the picture
  imageFit: 'cover',      // 'cover' or 'contain'
  gradientType: 'linear', // gradient patterns: 'linear', 'radial' (dark center) or 'mesh' (several drifting color points)
  gradientShift: 0,       // -0.5 to 0.5. Slides the ramp toward the dark (-) or light (+) end
  gradientSpread: 1,      // 0.4 to 2. Above 1 stretches the middle colors, below 1 squeezes the ramp
  gradientReverse: false, // swap dark and light
  meshPoints: 5,          // mesh gradient: number of color points (2 to 8)
  gradientAngle: 180,     // gradient patterns: direction in degrees like CSS. 180 = dark at the top, light at the bottom
  shape: 'icons',         // 'icons' = your icons. Or replace them with plain shapes: 'circles', 'squares', 'diamonds', 'triangles', 'crosses', 'rings'
  palette: 'mono',        // 'mono' = one icon color. 'aqua' = add the Aqua status colors (green, yellow, orange, red, grey). 'icons' = each icon in its own original color
  pipeOpacity: 0.6,       // pipe patterns: opacity of resting pipes
  seed: 7,                // layout seed for network, flow, overflow, sensors, rain, contours
  hover: true,            // flat: the pointer stirs the field like liquid. Others: icons under the pointer step up one weight and go to full opacity
  hoverRadius: null,      // CSS px. null = 240 for flat, 110 for the others
  hoverStrength: 1,       // flat only, 0 to 2
  click: true,            // clicking the background sends a ripple
};

// Default colors per scheme. Dark: Aqua cyan on grey. Light: Aqua primary blue on white.
// Status colors from the AquaDNA status icons: green, yellow, orange, red, grey.
// Each scheme has a version that keeps enough contrast on its own background.
const SCHEMES = {
  dark: {
    background: '#333333', color: '#5AE6FF',
    status: ['#179869', '#FFCA57', '#EF9625', '#F35A69', '#999999'],
  },
  light: {
    background: '#ffffff', color: '#231edc',
    status: ['#179869', '#C48F00', '#E58A00', '#D72850', '#8A8A8A'],
  },
  'dark-reverse': {                                               // dark colors swapped
    background: '#5AE6FF', color: '#333333',
    status: ['#0B6B4A', '#7A5A00', '#A85400', '#B0173A', '#4A4A4A'],
  },
  'light-reverse': {                                              // light colors swapped
    background: '#231edc', color: '#ffffff',
    status: ['#4DE3AE', '#FFCA57', '#FF9F43', '#FF8095', '#C9C8F0'],
  },
};
// Icon color slots used by the patterns.
const C_MAIN = 0, C_OK = 1, C_WARN = 2, C_ALERT = 3, C_CRIT = 4, C_OFF = 5;

function palette(opts) {
  // Any value that is not a known scheme name means 'auto': follow the OS setting.
  const name = SCHEMES[opts.scheme]
    ? opts.scheme
    : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const p = SCHEMES[name];
  return {
    background: opts.background || p.background,
    colors: [opts.color || p.color, ...p.status],
  };
}

function isDark(hex) {
  const v = parseInt(hex.slice(1), 16);
  const r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110;
}

// Small seeded random number generator, so a layout stays the same for the same seed.
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Value noise, used for the contour map.
function hash(x, y) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const RIPPLE_SPEED = 42; // cells per second
const PIPE_SPEED = 30;   // cells per second, speed of a data pulse along the pipes
const FLOW_SPEED = 12;   // cells per second, speed of the water bands in the flow pattern

// Color ramps for the gradient patterns. All values come from the AquaDNA ui color tokens (dark to light, 5 stops).
const RAMPS = {
  aqua:   ['#001E55', '#1F3AB5', '#4FA8FB', '#A4E5FF', '#DEF8FF'],   // ui-blue 1200, 1000, 600, 300, 100
  ember:  ['#272727', '#922700', '#F26A00', '#FFC48A', '#FFF7E3'],   // dark neutral n100, orange 1200, 700, 300, yellow 100
  sand:   ['#272727', '#A63200', '#FFC48A', '#FFE7AE', '#FFF7E3'],   // dark neutral n100, orange 1100, 300, yellow 300, 100
  sunset: ['#001E55', '#2D52D2', '#8BDBFE', '#FFC48A', '#F26A00'],   // blue 1200, 900, 400, orange 300, 700
  forest: ['#003C2D', '#036949', '#27B17B', '#9FF3CE', '#DBFDED'],   // green 1200, 1000, 700, 300, 100
  dusk:   ['#001E55', '#7B1876', '#C271D1', '#FD747B', '#FFECD8'],   // blue 1200, purple 1000, 600, red 500, orange 100
  polar:  ['#001E55', '#01523B', '#3CCA90', '#BBF9DD', '#DBFDED'],   // blue 1200, green 1100, 600, 200, 100
  amber:  ['#922700', '#E15A00', '#FF9735', '#FFCA57', '#FFF7E3'],   // orange 1200, 800, 500, yellow 500, 100 (yellow to orange)
  violet: ['#001E55', '#2D52D2', '#B458BE', '#D9A6EC', '#F8EDFD'],   // blue 1200, 900, purple 700, 400, 100 (blue to purple)
  ink:    ['#272727', '#545454', '#959595', '#D7D7D7', '#FDFDFD'],   // dark neutral n100, 500, 900, light neutral 700, 100
};
const RAMP_DEFAULT = { ridge: 'ember', subpixel: 'sunset', mosaic: 'forest', pixelsort: 'dusk', folds: 'sand', bands: 'polar' };

function hexToLab(h) {
  const v = parseInt(h.slice(1), 16);
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const r = lin((v >> 16) & 255), g = lin((v >> 8) & 255), b = lin(v & 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function labToHex(L, a, b) {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  const enc = (c) => {
    c = Math.min(1, Math.max(0, c));
    return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
  };
  const r = enc(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = enc(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = enc(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
}
// Sample a list of hex stops at t (0 to 1), blended in OKLab.
function sampleRamp(stops, t) {
  const labs = stops.map(hexToLab);
  const f = Math.min(1, Math.max(0, t)) * (labs.length - 1);
  const i = Math.min(labs.length - 2, Math.floor(f)), u = f - i;
  const p = labs[i], q = labs[i + 1];
  return labToHex(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u);
}
// Icon color for a gradient step: lighter on dark ground, darker on light ground.
function contrastTint(hex) {
  const [L, a, b] = hexToLab(hex);
  return L < 0.62 ? labToHex(Math.min(1, L + 0.32), a, b) : labToHex(Math.max(0, L - 0.3), a, b);
}

// Draw one icon into a context at the given size.
function paintIcon(ctx, icon, size, color) {
  const s = size / 18;
  ctx.save();
  ctx.scale(s, s);
  if (icon.clip) {
    ctx.beginPath();
    ctx.rect(0, 0, 18, 18);
    ctx.clip();
  }
  ctx.fillStyle = color;
  icon.d.forEach((d, i) => {
    const eo = icon.eo && icon.eo[i];
    ctx.fill(new Path2D(d), eo ? 'evenodd' : 'nonzero');
  });
  ctx.restore();
}

// Build tinted sprites, ordered from least to most ink.
function buildSprites(px, color, bgDark, list = ICONS) {
  const sprites = list.map((icon) => {
    const c = document.createElement('canvas');
    c.width = c.height = px;
    const x = c.getContext('2d', { willReadFrequently: true });
    paintIcon(x, icon, px, '#000');
    const data = x.getImageData(0, 0, px, px).data;
    let ink = 0;
    for (let i = 3; i < data.length; i += 4) ink += data[i];
    x.clearRect(0, 0, px, px);
    // 'icons' = draw each icon in its own original color. Black is lightened on a dark background.
    const col = color === 'icons' ? (icon.color === '#000000' && bgDark ? '#F2F2F2' : icon.color) : color;
    paintIcon(x, icon, px, col);
    return { canvas: c, ink };
  });
  sprites.sort((a, b) => a.ink - b.ink);
  return sprites.map((s) => s.canvas);
}

export function iconField(host, options = {}) {
  if (!host) throw new Error('iconField: host element is required');
  // A null or undefined option means "use the default".
  const opts = { ...DEFAULTS };
  Object.keys(options).forEach((k) => { if (options[k] !== null && options[k] !== undefined) opts[k] = options[k]; });
  if (!SHAPES.includes(opts.shape)) opts.shape = 'icons';
  // The Aqua icons are the low, medium and high risk icons (3 weights).
  const iconList = opts.shape === 'icons' ? ICONS.filter((ic) => ic.risk) : shapeSet(opts.shape);
  // Plain shapes have no original colors, so 'icons' palette becomes 'aqua'.
  if (opts.shape !== 'icons' && opts.palette === 'icons') opts.palette = 'aqua';
  // Background image (optional). It is drawn on the canvas, under the icons, with the chosen blend mode.
  let bgImg = null, imgLoadFn = null, destroyed = false;
  if (opts.image && typeof Image !== 'undefined') {
    bgImg = imgCache.get(opts.image);
    if (!bgImg) {
      bgImg = new Image();
      bgImg.decoding = 'async';
      bgImg.src = opts.image;
      imgCache.set(opts.image, bgImg);
      if (imgCache.size > 4) imgCache.delete(imgCache.keys().next().value);
    }
    if (!bgImg.complete) {
      imgLoadFn = () => { if (!destroyed && pat) draw(); };
      bgImg.addEventListener('load', imgLoadFn);
    }
  }
  // Background video (optional). It plays muted and loops. It pauses when the field is hidden or the user prefers reduced motion.
  let bgVid = null, vidLoadFn = null;
  if (opts.video && typeof document !== 'undefined') {
    bgVid = vidCache.get(opts.video);
    if (!bgVid) {
      bgVid = document.createElement('video');
      bgVid.muted = true; bgVid.defaultMuted = true; bgVid.loop = true; bgVid.playsInline = true;
      bgVid.setAttribute('playsinline', ''); bgVid.setAttribute('muted', '');
      bgVid.preload = 'auto';
      bgVid.src = opts.video;
      vidCache.set(opts.video, bgVid);
      if (vidCache.size > 2) { const k = vidCache.keys().next().value; vidCache.get(k).pause(); vidCache.delete(k); }
    }
    vidLoadFn = () => { if (!destroyed && pat) { draw(); sync(); } };
    bgVid.addEventListener('loadeddata', vidLoadFn);
  }
  const patName = (() => {
    const p = opts.pattern === 'rivers' ? 'network' : opts.pattern;
    return PATTERNS.includes(p) ? p : 'flat';
  })();

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block;';
  const ctx = canvas.getContext('2d');

  // Failure path: no canvas support. Keep a plain background and stop.
  if (!ctx || typeof Path2D === 'undefined') {
    host.style.background = palette(opts).background;
    return { destroy() {}, pulse() {}, field: null };
  }

  const prevPosition = getComputedStyle(host).position;
  if (prevPosition === 'static') host.style.position = 'relative';
  host.insertBefore(canvas, host.firstChild);

  const isFlat = patName === 'flat';
  const isGradient = GRADIENT.includes(patName);
  const RSTEPS = 32;
  const rampStops = Array.isArray(opts.ramp) && opts.ramp.length > 1
    ? opts.ramp
    : (RAMPS[opts.ramp] || RAMPS[RAMP_DEFAULT[patName]] || RAMPS.aqua);
  const rampHex = [];
  for (let r = 0; r < RSTEPS; r++) rampHex.push(sampleRamp(rampStops, r / (RSTEPS - 1)));
  // Gradient adjustments: spread (stretch around the middle), shift (slide) and reverse.
  const gType = ['radial', 'mesh'].includes(opts.gradientType) ? opts.gradientType : 'linear';
  const adjT = (t) => {
    let v = 0.5 + (t - 0.5) * Math.max(0.2, opts.gradientSpread) + opts.gradientShift;
    v = v < 0 ? 0 : v > 1 ? 1 : v;
    return opts.gradientReverse ? 1 - v : v;
  };
  const LUTN = 128;
  let fillStops = null, lut = null, meshCv = null, meshCtx = null, meshImg = null;
  const radius = () => (opts.hoverRadius != null ? opts.hoverRadius : isFlat ? 240 : 110);

  let dpr = 1, w = 0, h = 0, cols = 0, rows = 0;
  let sprites = [];
  let spriteSets = [];
  const aqua = opts.palette === 'aqua';
  let pal = palette(opts);
  let heat = new Float32Array(0), heat2 = new Float32Array(0);
  let vx = new Float32Array(0), vy = new Float32Array(0);
  let vx2 = new Float32Array(0), vy2 = new Float32Array(0);
  let pr = new Float32Array(0), dv = new Float32Array(0), cu = new Float32Array(0);
  let raf = 0, last = 0, rtime = 0, maxHeat = 0;
  let ripples = [];
  let pipe = new Uint8Array(0), devAt = new Uint8Array(0);
  let devices = [], outfalls = [];
  let pat = null;
  let onScreen = true, pageVisible = !document.hidden;
  const pointer = { x: -9999, y: -9999, dx: 0, dy: 0, active: false };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motion.matches;

  function setup() {
    const rect = host.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    cols = Math.ceil(w / opts.cell);
    rows = Math.ceil(h / opts.cell);
    const n = cols * rows;
    if (isFlat) {
      heat = new Float32Array(n); heat2 = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      vx2 = new Float32Array(n); vy2 = new Float32Array(n);
      pr = new Float32Array(n); dv = new Float32Array(n); cu = new Float32Array(n);
    }
    pal = palette(opts);
    const px = Math.round(opts.cell * dpr);
    spriteSets = isGradient
      ? rampHex.map((c) => buildSprites(px, contrastTint(c), false, iconList))
      : opts.palette === 'icons'
      ? [buildSprites(px, 'icons', isDark(pal.background), iconList)]
      : (aqua ? pal.colors : [pal.colors[0]]).map((c) => buildSprites(px, c, false, iconList));
    sprites = spriteSets[0];
    ripples = [];
    pat = makePattern();
    pat.init();
    draw();
  }

  // ---------- helpers shared by the patterns ----------

  function ground(out, c) {
    const n = sprites.length;
    out.k = Math.min(n - 1, Math.round(c * (n - 1) * 0.6));
    out.a = opts.baseOpacity + (opts.opacity - opts.baseOpacity) * (c > 1 ? 1 : c);
  }

  // Look of a pipe cell. lp is the lift 0..1 (a data pulse, water, rain).
  function pipeLook(i, lp, out) {
    const n = sprites.length;
    const wt = pipe[i];
    const kb = Math.max(1, n - 2 - (3 - wt)); // trunk n-2, branch n-3, sub-branch n-4
    out.k = Math.min(n - 1, kb + (lp > 0.3 ? 1 : 0));
    out.a = opts.pipeOpacity + (opts.opacity - opts.pipeOpacity) * (lp > 1 ? 1 : lp);
    if (devAt[i]) {
      out.k = n - 1;
      out.c = C_OK;
      out.a = Math.max(out.a, Math.min(1, opts.pipeOpacity + 0.25));
    }
  }

  // Build a pipe layout: horizontal trunks, vertical branches, short horizontal sub-branches.
  // pipe[i] is the pipe weight (3 trunk, 2 branch, 1 sub-branch). Devices sit at the dead ends.
  function buildNetwork() {
    const n = cols * rows;
    pipe = new Uint8Array(n);
    devAt = new Uint8Array(n);
    devices = []; outfalls = [];
    if (cols < 12 || rows < 12) return;
    const rng = mulberry32(opts.seed);
    const R = (a, b) => a + Math.floor(rng() * (b - a + 1));
    const put = (x, y, wt) => {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      const i = y * cols + x;
      if (pipe[i] < wt) pipe[i] = wt;
    };
    const vline = (x, y0, y1, wt) => {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) put(x, y, wt);
    };
    const hline = (y, x0, x1, wt) => {
      for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) put(x, y, wt);
    };
    const device = (x, y) => {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      const i = y * cols + x;
      if (!pipe[i] || devAt[i]) return;
      devAt[i] = 1;
      devices.push({ x, y });
    };
    const clampY = (y) => Math.max(3, Math.min(rows - 4, y));

    const trunkCount = Math.max(1, Math.round(rows / 15));
    for (let t = 0; t < trunkCount; t++) {
      let y = clampY(Math.round(((t + 0.5) * rows) / trunkCount) + R(-3, 3));
      const trunkY = new Int16Array(cols);
      let nextJog = R(14, 30);
      for (let x = 0; x < cols; x++) {
        if (x === nextJog) {
          const ny = clampY(y + (rng() < 0.5 ? -1 : 1) * R(3, 6));
          vline(x, y, ny, 3);
          y = ny;
          nextJog += R(14, 30);
        }
        put(x, y, 3);
        trunkY[x] = y;
      }
      outfalls.push({ x: cols - 1, y: trunkY[cols - 1] });
      let dir = rng() < 0.5 ? -1 : 1;
      for (let x = R(3, 8); x < cols - 2; x += R(6, 11)) {
        dir = rng() < 0.75 ? -dir : dir;
        const y0 = trunkY[x];
        const y1 = Math.max(1, Math.min(rows - 2, y0 + dir * R(6, 12)));
        vline(x, y0, y1, 2);
        let side = rng() < 0.5 ? -1 : 1;
        const step = y1 > y0 ? 1 : -1;
        for (let yy = y0 + step * R(2, 4); (y1 - yy) * step > 1; yy += step * R(3, 5)) {
          side = -side;
          const len = R(2, 5);
          const xe = x + side * len;
          hline(yy, x, xe, 1);
          device(Math.max(0, Math.min(cols - 1, xe)), yy);
        }
        if (rng() < 0.8) device(x, y1);
      }
      if (rng() < 0.7) device(0, trunkY[0]);
      if (rng() < 0.7) device(cols - 1, trunkY[cols - 1]);
    }
  }

  // Distance along the pipes from one or more start cells to every pipe cell. -1 = not reached.
  function pipeDist(starts) {
    const n = cols * rows;
    const dist = new Int16Array(n).fill(-1);
    const q = new Int32Array(n);
    let qh = 0, qt = 0, maxD = 0;
    for (const s of starts) {
      const i = s.y * cols + s.x;
      if (pipe[i] && dist[i] < 0) { dist[i] = 0; q[qt++] = i; }
    }
    while (qh < qt) {
      const i = q[qh++];
      const d = dist[i] + 1;
      const x = i % cols;
      if (x > 0 && pipe[i - 1] && dist[i - 1] < 0) { dist[i - 1] = d; q[qt++] = i - 1; }
      if (x < cols - 1 && pipe[i + 1] && dist[i + 1] < 0) { dist[i + 1] = d; q[qt++] = i + 1; }
      if (i >= cols && pipe[i - cols] && dist[i - cols] < 0) { dist[i - cols] = d; q[qt++] = i - cols; }
      if (i < n - cols && pipe[i + cols] && dist[i + cols] < 0) { dist[i + cols] = d; q[qt++] = i + cols; }
      if (d > maxD) maxD = d;
    }
    return { dist, maxD };
  }

  function waveAt(d, r) {
    const wv = d - r;
    if (wv < 4 && wv > -14) return wv <= 0 ? Math.exp(wv * 0.2) : Math.exp(-wv * wv * 0.5);
    return 0;
  }

  // ---------- patterns ----------
  // Each pattern has init(), step(), cell(i, x, y, rv, out) and optional needs().
  // cell() sets out.k (icon weight step, 0 = least ink) and out.a (opacity).

  // FLAT: still grid of the least ink icon. Moving the pointer stirs it like liquid.
  function makeFlat() {
    return {
      ownRipples: true,
      init() {},
      step() { stepFluid(); },
      needs() { return maxHeat > 0 || ripples.length > 0; },
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const lv = heat[i] + rv;
        const c = lv * 1.3 > 1 ? 1 : lv * 1.3;
        out.k = Math.min(n - 1, Math.round(c * (n - 1)));
        out.a = opts.baseOpacity + (opts.opacity - opts.baseOpacity) * c;
        if (c > 0.6) out.c = C_OK;
      },
    };
  }

  // RIPPLE: the flat ground with ripples that appear at random places, like drops on water.
  // Each ring fades slowly and keeps spreading until it leaves the viewport.
  // A weaker second ring follows the first one.
  function makeRipple() {
    let pending = [], nextDrop = 0;
    return {
      ownRipples: true,
      init() { pending = []; nextDrop = 0.4; },
      step() {
        if (rtime >= nextDrop) {
          const x = Math.random() * cols, y = Math.random() * rows;
          const base = { x, y, r: 0, decay: 0.18, w: 2.4, speed: 14 };
          ripples.push({ ...base, t0: rtime, a: 1, a0: 1 });
          pending.push({ at: rtime + 0.7, rp: { ...base, a: 0.6, a0: 0.6 } });
          nextDrop = rtime + 1.6 + Math.random() * 1.8;
        }
        if (pending.length) {
          for (const p of pending) if (rtime >= p.at) { p.rp.t0 = p.at; ripples.push(p.rp); }
          pending = pending.filter((p) => rtime < p.at);
        }
      },
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const c = rv > 1 ? 1 : rv;
        out.k = Math.min(n - 1, Math.round(c * (n - 1)));
        out.a = opts.baseOpacity + (opts.opacity - opts.baseOpacity) * c;
        if (c > 0.75) out.c = C_OK;
      },
    };
  }

  // WAVES: wave trains roll across the screen from left to right.
  // Waves near the bottom are longer and faster than waves near the top, so the crests curve like a sea seen in perspective.
  // A second, smaller wave train crosses the first one at an angle.
  function makeWaves() {
    return {
      init() {},
      step() {},
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const ty = y / rows;
        const bend = Math.sin(y * 0.08 + rtime * 0.1) * 0.9;
        const p1 = x * (0.115 - 0.05 * ty) - rtime * (0.32 + 0.22 * ty) + bend;
        const p2 = x * (0.18 - 0.07 * ty) + y * 0.07 - rtime * (0.5 + ty * 0.3) + 2;
        const c1 = Math.pow((Math.sin(p1) + 1) / 2, 3);
        const c2 = Math.pow((Math.sin(p2) + 1) / 2, 3);
        const lv = Math.min(1, c1 + 0.45 * c2);
        out.k = Math.min(n - 1, Math.round(lv * (n - 1)));
        out.a = opts.baseOpacity + (opts.opacity - opts.baseOpacity) * Math.min(1, lv * 1.1);
        if (lv > 0.8) out.c = C_OK;
      },
    };
  }

  // NETWORK: pipes. Devices at the pipe ends send out data pulses at random.
  function makeNetwork() {
    let pulses = [], nextPing = 0;
    return {
      init() { buildNetwork(); pulses = []; nextPing = 0; },
      step() {
        if (devices.length && rtime >= nextPing) {
          const dev = devices[Math.floor(Math.random() * devices.length)];
          const { dist, maxD } = pipeDist([dev]);
          pulses.push({ dist, maxD, t0: rtime, r: 0 });
          if (pulses.length > 12) pulses.shift();
          ripples.push({ x: dev.x, y: dev.y, t0: rtime, r: 0, a: 0.9, a0: 0.9, decay: 1.2, w: 2, maxR: 8, c: C_OK });
          if (ripples.length > 16) ripples.shift();
          nextPing = rtime + 0.25 + Math.random() * 0.8;
        }
        for (const pu of pulses) pu.r = (rtime - pu.t0) * PIPE_SPEED;
        pulses = pulses.filter((pu) => pu.r < pu.maxD + 16);
      },
      cell(i, x, y, rv, out) {
        if (!pipe[i]) { ground(out, 0); return; }
        let lp = 0;
        for (let j = 0; j < pulses.length; j++) {
          const d = pulses[j].dist[i];
          if (d >= 0) lp += waveAt(d, pulses[j].r);
        }
        pipeLook(i, lp, out);
      },
    };
  }

  // FLOW: the pipe network with bands of water moving toward the outfalls. Longer bands in bigger pipes.
  function makeFlow() {
    let dOut = new Int16Array(0);
    return {
      init() { buildNetwork(); dOut = pipeDist(outfalls).dist; },
      step() {},
      cell(i, x, y, rv, out) {
        if (!pipe[i]) { ground(out, 0); return; }
        let lp = 0;
        const d = dOut[i];
        if (d >= 0) {
          const s = (d + rtime * FLOW_SPEED) / 16;
          const f = s - Math.floor(s);
          const L = 0.12 + 0.08 * pipe[i];
          lp = f < L ? 1 - f / L : 0;
        }
        pipeLook(i, lp, out);
        if (lp > 0.3 && !devAt[i]) out.c = C_OK;
      },
    };
  }

  // OVERFLOW: a calm network. Now and then an overflow front enters at the top left and runs
  // across the pipes to the bottom right. The head of the front is red and the tail is orange.
  function makeOverflow() {
    const SPEED = 22; // cells per second along the diagonal
    let ev = null, nextEv = 0, len = 1, dxn = 1, dyn = 0;
    return {
      init() {
        buildNetwork();
        ev = null; nextEv = 0.8;
        len = Math.hypot(cols, rows);
        dxn = cols / len; dyn = rows / len;
      },
      step() {
        if (!ev && rtime >= nextEv) ev = { t0: rtime };
        if (ev && (rtime - ev.t0) * SPEED > len + 26) {
          ev = null;
          nextEv = rtime + 2 + Math.random() * 2;
        }
      },
      cell(i, x, y, rv, out) {
        if (!pipe[i]) { ground(out, 0); return; }
        let lp = 0, wv = -99;
        if (ev) {
          wv = x * dxn + y * dyn - ((rtime - ev.t0) * SPEED - 4);
          if (wv < 5 && wv > -22) lp = wv <= 0 ? Math.exp(wv * 0.09) : Math.exp(-wv * wv * 0.4);
        }
        pipeLook(i, lp, out);
        if (lp > 0.3 && !devAt[i]) out.c = wv > -4 ? C_CRIT : C_ALERT;
      },
    };
  }

  // SENSORS: a scattered field of devices, each pulsing slowly. Now and then one fails.
  // A failed sensor leaves a hole and its area dims, then it recovers with a flash.
  function makeSensors() {
    const SP = 7;
    let sensors = [], owner = new Int16Array(0), od = new Float32Array(0), at = new Int16Array(0);
    let nextFail = 0;
    return {
      init() {
        const n = cols * rows;
        sensors = []; owner = new Int16Array(n).fill(-1); od = new Float32Array(n); at = new Int16Array(n).fill(-1);
        const rng = mulberry32(opts.seed);
        const gxn = Math.ceil(cols / SP) + 1, gyn = Math.ceil(rows / SP) + 1;
        const latt = new Int16Array(gxn * gyn).fill(-1);
        for (let gy = 0; gy < gyn; gy++) {
          for (let gx = 0; gx < gxn; gx++) {
            const x = Math.round(gx * SP + SP / 2 + (rng() - 0.5) * SP * 0.7);
            const y = Math.round(gy * SP + SP / 2 + (rng() - 0.5) * SP * 0.7);
            if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
            latt[gy * gxn + gx] = sensors.length;
            at[y * cols + x] = sensors.length;
            sensors.push({ x, y, period: 2.5 + rng() * 3, phase: rng(), state: 1, failUntil: 0, flash: -9 });
          }
        }
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const gx0 = Math.floor(x / SP), gy0 = Math.floor(y / SP);
            let best = -1, bd = 1e9;
            for (let gy = gy0 - 1; gy <= gy0 + 1; gy++) {
              for (let gx = gx0 - 1; gx <= gx0 + 1; gx++) {
                if (gx < 0 || gy < 0 || gx >= gxn || gy >= gyn) continue;
                const s = latt[gy * gxn + gx];
                if (s < 0) continue;
                const d = Math.hypot(x - sensors[s].x, y - sensors[s].y);
                if (d < bd) { bd = d; best = s; }
              }
            }
            owner[y * cols + x] = best;
            od[y * cols + x] = bd;
          }
        }
        nextFail = 1.5;
      },
      step() {
        let failed = 0;
        for (const s of sensors) {
          if (s.state === 0) {
            if (rtime >= s.failUntil) { s.state = 1; s.flash = rtime; } else failed++;
          }
        }
        if (sensors.length && rtime >= nextFail && failed < 3) {
          const s = sensors[Math.floor(Math.random() * sensors.length)];
          if (s.state === 1) { s.state = 0; s.failUntil = rtime + 6 + Math.random() * 4; }
          nextFail = rtime + 1.5 + Math.random() * 2.5;
        }
      },
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const si = at[i];
        if (si >= 0) {
          const s = sensors[si];
          if (s.state === 0) {
            // A failed sensor: grey icon with the palette, a hole without it.
            if (aqua) { out.k = Math.min(2, n - 2); out.c = C_OFF; out.a = 0.7; } else { out.k = 0; out.a = 0; }
            return;
          }
          out.k = n - 1;
          out.c = C_OK;
          out.a = rtime - s.flash < 1.2 ? 1 : 0.85;
          return;
        }
        const o = owner[i];
        if (o < 0) { ground(out, 0); return; }
        const s = sensors[o];
        const d = od[i];
        if (s.state === 0) { out.k = 0; out.a = opts.baseOpacity * (0.15 + 0.85 * Math.min(1, d / 6)); return; }
        const fl = rtime - s.flash;
        let c;
        if (fl < 1.2) {
          const dd = d - (fl / 1.2) * 8;
          c = (1 - fl / 1.2) * Math.exp(-dd * dd / 2);
        } else {
          const cy = (rtime / s.period + s.phase) % 1;
          const dd = d - cy * 5.5;
          c = (1 - cy) * 0.9 * Math.exp(-dd * dd / 1.4);
        }
        ground(out, c);
        if (c > 0.15) out.c = C_OK;
      },
    };
  }

  // SENSOR NET: a sparse set of sensors joined by straight and 45 degree lines.
  // Each sensor sends out rings that spread over the ground and light the lines they cross.
  function makeSensorNet() {
    const SP = 13;               // spacing between sensors, in cells
    const R = SP * 0.85;         // reach of a ring, in cells
    let sensors = [], at = new Int16Array(0), line = new Uint8Array(0);
    let buckets = [], gxn = 0, gyn = 0;
    return {
      init() {
        const n = cols * rows;
        sensors = []; at = new Int16Array(n).fill(-1); line = new Uint8Array(n);
        const rng = mulberry32(opts.seed);
        gxn = Math.ceil(cols / SP); gyn = Math.ceil(rows / SP);
        buckets = Array.from({ length: gxn * gyn }, () => []);
        for (let gy = 0; gy < gyn; gy++) {
          for (let gx = 0; gx < gxn; gx++) {
            const x = Math.round(gx * SP + SP / 2 + (rng() - 0.5) * SP * 0.6);
            const y = Math.round(gy * SP + SP / 2 + (rng() - 0.5) * SP * 0.6);
            if (x < 1 || y < 1 || x >= cols - 1 || y >= rows - 1) continue;
            const id = sensors.length;
            at[y * cols + x] = id;
            sensors.push({ x, y, period: 4 + rng() * 3, phase: rng(), r: 0, r2: 0, amp: 0 });
            buckets[gy * gxn + gx].push(id);
          }
        }
        // Edges: a minimum spanning tree, then each sensor also joins its nearest neighbour.
        const m = sensors.length, edges = new Set();
        const key = (a, b) => (a < b ? a * m + b : b * m + a);
        const dist = (a, b) => Math.hypot(sensors[a].x - sensors[b].x, sensors[a].y - sensors[b].y);
        const list = [];
        if (m > 1) {
          const inT = new Uint8Array(m); inT[0] = 1;
          for (let k = 1; k < m; k++) {
            let ba = -1, bb = -1, bd = 1e9;
            for (let a = 0; a < m; a++) {
              if (!inT[a]) continue;
              for (let b = 0; b < m; b++) {
                if (inT[b]) continue;
                const d = dist(a, b);
                if (d < bd) { bd = d; ba = a; bb = b; }
              }
            }
            inT[bb] = 1; edges.add(key(ba, bb)); list.push([ba, bb]);
          }
          for (let a = 0; a < m; a++) {
            let nb = [];
            for (let b = 0; b < m; b++) if (b !== a) nb.push([dist(a, b), b]);
            nb.sort((p, q) => p[0] - q[0]);
            for (let k = 0; k < 2 && k < nb.length; k++) {
              const b = nb[k][1];
              if (k === 1 && rng() < 0.4) continue;
              if (!edges.has(key(a, b))) { edges.add(key(a, b)); list.push([a, b]); }
            }
          }
        }
        // Route each edge with straight and diagonal steps only.
        for (const [a, b] of list) {
          let x = sensors[a].x, y = sensors[a].y;
          const tx = sensors[b].x, ty = sensors[b].y;
          const sx = Math.sign(tx - x), sy = Math.sign(ty - y);
          const dx = Math.abs(tx - x), dy = Math.abs(ty - y);
          const diag = Math.min(dx, dy), rest = Math.max(dx, dy) - diag;
          const along = dx >= dy;
          const diagFirst = rng() < 0.5;
          const mark = () => { if (x >= 0 && y >= 0 && x < cols && y < rows) line[y * cols + x] = 1; };
          const doDiag = () => { for (let k = 0; k < diag; k++) { x += sx; y += sy; mark(); } };
          const doStraight = () => { for (let k = 0; k < rest; k++) { if (along) x += sx; else y += sy; mark(); } };
          mark();
          if (diagFirst) { doDiag(); doStraight(); } else { doStraight(); doDiag(); }
        }
      },
      step() {
        for (const s of sensors) {
          const cy = (rtime / s.period + s.phase) % 1;
          s.r = cy * R;
          s.r2 = Math.max(0, cy * R - 3.5);
          s.amp = Math.pow(1 - cy, 1.3);
        }
      },
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const si = at[i];
        if (si >= 0) {
          out.k = n - 1; out.c = C_OK;
          out.a = 0.85 + 0.15 * sensors[si].amp;
          return;
        }
        let lift = 0;
        const bx = Math.min(gxn - 1, Math.floor(x / SP)), by = Math.min(gyn - 1, Math.floor(y / SP));
        for (let gy = Math.max(0, by - 1); gy <= Math.min(gyn - 1, by + 1); gy++) {
          for (let gx = Math.max(0, bx - 1); gx <= Math.min(gxn - 1, bx + 1); gx++) {
            const b = buckets[gy * gxn + gx];
            for (let j = 0; j < b.length; j++) {
              const s = sensors[b[j]];
              const d = Math.hypot(x - s.x, y - s.y);
              const w = d - s.r;
              lift += s.amp * Math.exp(-w * w / 1.1);
              if (s.r2 > 0) { const w2 = d - s.r2; lift += 0.5 * s.amp * Math.exp(-w2 * w2 / 1.1); }
            }
          }
        }
        if (lift > 1) lift = 1;
        if (line[i]) {
          out.k = Math.min(n - 1, Math.max(1, n - 4) + (lift > 0.3 ? 1 : 0));
          out.a = opts.pipeOpacity + (opts.opacity - opts.pipeOpacity) * lift;
          if (lift > 0.5) out.c = C_OK;
          return;
        }
        ground(out, lift * 0.9);
        if (lift > 0.4) out.c = C_OK;
      },
    };
  }

  // GRADIENT PATTERNS: a smooth color ramp (dark to light) with one effect drawn in icons on top.
  // ridge = contour lines, subpixel = fine CRT grid, mosaic = Voronoi cells, pixelsort = streaks from the top,
  // folds = soft bright folds, bands = stepped bands with curved edges.
  // The hover and click options still work.
  function makeGradientFx(kind) {
    let tarr = new Float32Array(0);
    let meshPts = [];
    // Fill tarr with the ramp position (0 to 1) of every cell, after spread, shift and reverse.
    const computeT = (tm) => {
      const asp = cols / rows;
      if (gType === 'mesh') {
        const pos = meshPts.map((p) => ({
          x: p.x + p.ax * Math.sin(tm * p.fx * 6.28 + p.ph), y: p.y + p.ay * Math.sin(tm * p.fy * 6.28 + p.ph2), v: p.v,
        }));
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const u = (x + 0.5) / cols, v = (y + 0.5) / rows;
            let sw = 0, sv = 0;
            for (let q = 0; q < pos.length; q++) {
              const dx = (u - pos[q].x) * asp, dy = v - pos[q].y;
              const wgt = 1 / Math.pow(dx * dx + dy * dy + 0.02, 1.2);
              sw += wgt; sv += wgt * pos[q].v;
            }
            tarr[y * cols + x] = adjT(sv / sw);
          }
        }
      } else if (gType === 'radial') {
        const R = 0.5 * Math.hypot(w, h) || 1;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const px = (x + 0.5) * opts.cell, py = (y + 0.5) * opts.cell;
            tarr[y * cols + x] = adjT(Math.hypot(px - w / 2, py - h / 2) / R);
          }
        }
      } else {
        const th = (opts.gradientAngle * Math.PI) / 180;
        const dx = Math.sin(th), dy = -Math.cos(th);
        const L = Math.abs(w * dx) + Math.abs(h * dy) || 1;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const px = (x + 0.5) * opts.cell, py = (y + 0.5) * opts.cell;
            tarr[y * cols + x] = adjT(Math.min(1, Math.max(0, ((px - w / 2) * dx + (py - h / 2) * dy) / L + 0.5)));
          }
        }
      }
    };
    let sites = [], gxn = 0, gyn = 0, colRand = new Float32Array(0), colRand2 = new Float32Array(0);
    // Mosaic only: the icon level of each cell eases toward its target, so sizes change smoothly.
    let lvS = new Float32Array(0), smF = 1, prevRt = -1;
    const SPM = 5;
    const A = () => cols / rows;
    const levels = () => Math.max(8, Math.round(rows / 3));
    return {
      fillCells: kind === 'bands',
      get tarr() { return tarr; },
      init() {
        const nn = cols * rows;
        tarr = new Float32Array(nn);
        // Mesh points: each point has a ramp position, spread evenly from dark to light, and drifts slowly.
        const mr = mulberry32(opts.seed + 101);
        const mcount = Math.max(2, Math.min(8, Math.round(opts.meshPoints)));
        const order = Array.from({ length: mcount }, (_, q) => q);
        for (let q = mcount - 1; q > 0; q--) { const j = Math.floor(mr() * (q + 1)); [order[q], order[j]] = [order[j], order[q]]; }
        meshPts = order.map((o, q) => ({
          v: o / (mcount - 1), x: 0.1 + mr() * 0.8, y: 0.1 + mr() * 0.8,
          ax: 0.08 + mr() * 0.18, ay: 0.08 + mr() * 0.18, fx: 0.04 + mr() * 0.08, fy: 0.04 + mr() * 0.08,
          ph: mr() * 6.28, ph2: mr() * 6.28,
        }));
        computeT(0);
        const rng = mulberry32(opts.seed);
        gxn = Math.ceil(cols / SPM) + 2; gyn = Math.ceil(rows / SPM) + 2;
        sites = [];
        for (let gy = 0; gy < gyn; gy++) for (let gx = 0; gx < gxn; gx++) {
          sites.push({ x: (gx - 1 + 0.15 + rng() * 0.7) * SPM, y: (gy - 1 + 0.15 + rng() * 0.7) * SPM,
            ph: rng() * 6.28, f: 0.1 + rng() * 0.15, shade: rng() });
        }
        colRand = new Float32Array(cols); colRand2 = new Float32Array(cols);
        for (let c = 0; c < cols; c++) { colRand[c] = rng(); colRand2[c] = rng(); }
        lvS = new Float32Array(nn).fill(-1); prevRt = -1; smF = 1;
      },
      step() {
        if (gType === 'mesh') computeT(rtime);
        // Easing factor for this frame (time constant about 0.2 s). The first frame jumps straight to the target.
        smF = prevRt < 0 ? 1 : 1 - Math.exp(-Math.max(0, rtime - prevRt) * 5);
        prevRt = rtime;
      },
      smoothK: kind === 'mosaic',
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        const t = tarr[i];
        const u = (x + 0.5) / cols, v = (y + 0.5) / rows;
        const asp = A(), tm = rtime;
        let lv = 0, a = 0, k = 0;
        out.c = Math.round(t * (RSTEPS - 1));
        if (kind === 'ridge') {
          const N = levels();
          const FF = (xx, yy) => {
            const uu = (xx + 0.5) / cols, vv = (yy + 0.5) / rows;
            return vv * N + 1.7 * (vnoise(uu * asp * 2.2, vv * 3 + tm * 0.03) * 2 - 1)
              + 0.8 * (vnoise(uu * asp * 5, vv * 7 - tm * 0.04 + 9) * 2 - 1);
          };
          const F = FF(x, y);
          const g = Math.hypot(FF(x + 1, y) - F, FF(x, y + 1) - F);
          const f = F - Math.floor(F), d = Math.min(f, 1 - f);
          const wd = Math.max(0.16, g * 0.85);   // line width follows the slope, so lines stay 1 icon wide
          lv = Math.pow(Math.max(0, 1 - d / wd), 1.2);
        } else if (kind === 'subpixel') {
          const sub = x % 3;
          const scan = Math.exp(-Math.pow(y - ((tm * 5) % (rows + 24) - 12), 2) / 20) * 0.5;
          const fade = 1 - 0.75 * Math.min(1, Math.max(0, (t - 0.7) / 0.3));
          k = Math.min(n - 1, sub);
          a = (0.3 + 0.1 * ((y & 1) ? 1 : 0) + scan * 0.4) * fade;
          out.k = k; out.a = Math.min(1, a);
          return;
        } else if (kind === 'mosaic') {
          const gx0 = Math.floor(x / SPM) + 1, gy0 = Math.floor(y / SPM) + 1;
          let d1 = 1e9, d2 = 1e9, sh = 0;
          for (let gy = gy0 - 1; gy <= gy0 + 1; gy++) {
            if (gy < 0 || gy >= gyn) continue;
            for (let gx = gx0 - 1; gx <= gx0 + 1; gx++) {
              if (gx < 0 || gx >= gxn) continue;
              const s = sites[gy * gxn + gx];
              const sx = s.x + Math.sin(tm * s.f + s.ph) * 0.6, sy = s.y + Math.cos(tm * s.f * 0.8 + s.ph) * 0.6;
              const d = Math.hypot(x - sx, y - sy);
              if (d < d1) { d2 = d1; d1 = d; sh = s.shade; } else if (d < d2) d2 = d;
            }
          }
          const e = d2 - d1;
          const te = e < 1.5 ? 1 - e / 1.5 : 0;
          lv = Math.max(0.12 * sh, te * te * (3 - 2 * te));   // soft edge, no jump at its border
          if (lvS[i] < 0) lvS[i] = lv; else lvS[i] += (lv - lvS[i]) * smF;
          lv = lvS[i];
        } else if (kind === 'pixelsort') {
          const Ls = rows * (0.12 + 0.88 * Math.pow(colRand[x], 1.6)) * (0.88 + 0.12 * Math.sin(tm * 0.3 + colRand2[x] * 6.28));
          lv = y < Ls ? 0.35 + 0.65 * (1 - y / Ls) : 0;
          if (colRand2[x] > 0.75) lv *= 0.6;
        } else if (kind === 'folds') {
          const N = 7;
          const F = v * N + 0.6 * Math.sin(u * asp * 2.4 + tm * 0.12 + v * 2.2) + 0.25 * Math.sin(u * asp * 5.1 - tm * 0.08);
          const fr = F - Math.round(F);
          lv = Math.min(1, Math.exp(-fr * fr / 0.014) + 0.35 * Math.exp(-fr * fr / 0.13));
        } else { // bands
          const STEPS = 10;
          const FB = (xx, yy) => {
            const uu = (xx + 0.5) / cols, vv = (yy + 0.5) / rows;
            return vv * STEPS + 0.55 * Math.sin(uu * asp * 2.2 + tm * 0.1 + vv * 1.5) + 0.2 * Math.sin(uu * asp * 5 - tm * 0.06 + 1);
          };
          const F = FB(x, y);
          const gb = Math.hypot(FB(x + 1, y) - F, FB(x, y + 1) - F);
          const band = Math.min(STEPS - 1, Math.max(0, Math.floor(F)));
          const bs = Math.round(adjT(band / (STEPS - 1)) * (RSTEPS - 1));
          out.f = bs; out.c = bs;
          const f = F - Math.floor(F), d = Math.min(f, 1 - f);
          lv = Math.max(0, 1 - d / Math.max(0.08, gb * 0.6));
        }
        out.k = Math.min(n - 1, Math.round(lv * (n - 1)));
        if (kind === 'mosaic') {
          // Keep the fraction between two icon sizes. The draw loop fades the next size in over the lower one.
          const q = Math.max(0, Math.min(n - 1, lv * (n - 1)));
          out.k = Math.floor(q); out.kf = q - out.k;
        }
        out.a = opts.baseOpacity * (kind === 'bands' ? 0 : 1) + (opts.opacity - opts.baseOpacity) * lv * (kind === 'mosaic' ? 0.8 : 1) * (kind === 'bands' ? 0.9 : 1);
        if (out.a < 0.02 && kind !== 'subpixel') out.a = 0;
      },
    };
  }

  // RAIN: diagonal bands of rain cross the field. Pipes get wet as the rain passes and dry slowly.
  function makeRain() {
    const BAND = 26;
    let wet = new Float32Array(0), umax = 1, fpos = -99;
    return {
      init() { buildNetwork(); wet = new Float32Array(cols * rows); umax = cols * 0.6 + rows * 0.8; },
      step() {
        fpos = ((rtime / 11) % 1) * (umax + BAND + 20) - 10;
        for (let i = 0; i < wet.length; i++) {
          if (!pipe[i]) continue;
          const x = i % cols, y = (i - x) / cols;
          const u = x * 0.6 + y * 0.8;
          if (u > fpos - BAND && u < fpos) wet[i] = 1; else wet[i] *= 0.985;
        }
      },
      cell(i, x, y, rv, out) {
        if (pipe[i]) { pipeLook(i, wet[i], out); if (wet[i] > 0.7 && !devAt[i]) out.c = C_WARN; return; }
        const u = x * 0.6 + y * 0.8;
        let c = 0;
        if (u > fpos - BAND && u < fpos) {
          const e = Math.max(0, Math.min(1, (u - (fpos - BAND)) / 6, (fpos - u) / 6));
          const p = (((y * 0.06 + hash(Math.floor(x + y * 0.35), 7) - rtime * 1.8) % 1) + 1) % 1;
          if (p < 0.14) c = (1 - p / 0.14) * 0.9 * e;
        }
        ground(out, c);
      },
    };
  }

  // CONTOURS: a topographic map. The contour lines creep across the land like a rising water level.
  function makeContours() {
    const LEVELS = 9;
    let hh = new Float32Array(0), gg = new Float32Array(0);
    return {
      init() {
        const n = cols * rows;
        hh = new Float32Array(n); gg = new Float32Array(n);
        const o = opts.seed * 1.7;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const sx = x * 0.03 + o, sy = y * 0.03 + o * 0.6;
            hh[y * cols + x] = 0.6 * vnoise(sx, sy) + 0.3 * vnoise(sx * 2.1 + 9, sy * 2.1) + 0.1 * vnoise(sx * 4.3, sy * 4.3 + 4);
          }
        }
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x;
            const xa = x > 0 ? hh[i - 1] : hh[i], xb = x < cols - 1 ? hh[i + 1] : hh[i];
            const ya = y > 0 ? hh[i - cols] : hh[i], yb = y < rows - 1 ? hh[i + cols] : hh[i];
            gg[i] = Math.hypot((xb - xa) / 2, (yb - ya) / 2);
          }
        }
      },
      step() {},
      cell(i, x, y, rv, out) {
        const s = hh[i] * LEVELS + rtime * 0.12;
        const f = s - Math.floor(s);
        const slope = gg[i] * LEVELS;
        // Skip flat ground, where a contour line would fill a whole area.
        if (slope < 0.05) { ground(out, 0); return; }
        const wd = Math.min(f, 1 - f) / slope;
        if (wd >= 0.7) { ground(out, 0); return; }
        const major = (((Math.round(s) % 5) + 5) % 5) === 0;
        const e = 1 - wd / 0.7;
        out.k = major ? sprites.length - 2 : Math.min(2, sprites.length - 3);
        out.a = (major ? 0.9 : 0.55) * (0.5 + 0.5 * e);
        // Elevation tint: low ground main color, then green, yellow, orange for high ground.
        const el = hh[i];
        out.c = el < 0.4 ? C_MAIN : el < 0.5 ? C_OK : el < 0.58 ? C_WARN : C_ALERT;
      },
    };
  }

  // DNA: double helix strands that twist. The strand in front is heavier. Rungs join the strands.
  function makeDNA() {
    let hx = [];
    return {
      init() {
        hx = [];
        const cnt = rows >= 40 ? 2 : 1;
        for (let j = 0; j < cnt; j++) {
          hx.push({
            cy: rows * (cnt === 1 ? 0.5 : j === 0 ? 0.3 : 0.72),
            A: Math.max(4, Math.min(11, rows * 0.2)),
            w: (Math.PI * 2) / (24 + j * 6),
            sp: j === 0 ? 1.1 : -0.8,
            off: j * 1.7,
          });
        }
      },
      step() {},
      cell(i, x, y, rv, out) {
        const n = sprites.length;
        let bk = 0, ba = opts.baseOpacity, bc = C_MAIN;
        for (let j = 0; j < hx.length; j++) {
          const h = hx[j];
          if (y < h.cy - h.A - 2 || y > h.cy + h.A + 2) continue;
          const ph = h.w * x + rtime * h.sp + h.off;
          const s = Math.sin(ph), co = Math.cos(ph);
          const y1 = h.cy + h.A * s, y2 = h.cy - h.A * s;
          const norm = Math.sqrt(1 + h.A * h.w * co * (h.A * h.w * co));
          const d1 = Math.abs(y - y1) / norm, d2 = Math.abs(y - y2) / norm;
          let k = 0, a = 0, c = C_MAIN;
          if (d1 < 0.8 && (d2 >= 0.8 || co > 0)) { if (co > 0) { k = n - 2; a = 0.95; } else { k = 2; a = 0.4; } c = C_MAIN; }
          else if (d2 < 0.8) { if (co < 0) { k = n - 2; a = 0.95; } else { k = 2; a = 0.4; } c = C_OK; }
          else if (x % 3 === 0 && Math.abs(y1 - y2) > 3 && y > Math.min(y1, y2) && y < Math.max(y1, y2)) {
            k = 1; a = 0.45 * Math.min(1, Math.abs(s) * 1.4);
            c = [C_WARN, C_ALERT, C_CRIT, C_WARN][Math.floor(hash(x, 3) * 4)]; // base pair colors
          }
          if (a > ba) { ba = a; bk = k; bc = c; }
        }
        out.k = bk; out.a = ba; out.c = bc;
      },
    };
  }

  function makePattern() {
    switch (patName) {
      case 'ripple': return makeRipple();
      case 'waves': return makeWaves();
      case 'network': return makeNetwork();
      case 'flow': return makeFlow();
      case 'overflow': return makeOverflow();
      case 'sensors': return makeSensors();
      case 'sensornet': return makeSensorNet();
      case 'ridge': case 'subpixel': case 'mosaic': case 'pixelsort': case 'folds': case 'bands':
        return makeGradientFx(patName);
      case 'rain': return makeRain();
      case 'contours': return makeContours();
      case 'dna': return makeDNA();
      default: return makeFlat();
    }
  }

  // ---------- liquid solver (flat pattern) ----------

  // Bilinear sample of a field at a cell position.
  function sample(f, x, y) {
    x = x < 0 ? 0 : x > cols - 1 ? cols - 1 : x;
    y = y < 0 ? 0 : y > rows - 1 ? rows - 1 : y;
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const x1 = Math.min(cols - 1, x0 + 1), y1 = Math.min(rows - 1, y0 + 1);
    const fx = x - x0, fy = y - y0;
    const a = f[y0 * cols + x0] * (1 - fx) + f[y0 * cols + x1] * fx;
    const b = f[y1 * cols + x0] * (1 - fx) + f[y1 * cols + x1] * fx;
    return a * (1 - fy) + b * fy;
  }

  // Make the velocity field divergence free. This is what turns a push into a swirl.
  function project() {
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        dv[i] = -0.5 * (vx[i + 1] - vx[i - 1] + vy[i + cols] - vy[i - cols]);
        pr[i] = 0;
      }
    }
    for (let it = 0; it < 12; it++) {
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const i = y * cols + x;
          pr[i] = (dv[i] + pr[i - 1] + pr[i + 1] + pr[i - cols] + pr[i + cols]) * 0.25;
        }
      }
    }
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        vx[i] -= 0.5 * (pr[i + 1] - pr[i - 1]);
        vy[i] -= 0.5 * (pr[i + cols] - pr[i - cols]);
      }
    }
  }

  // The pointer stirs the field. The field carries "dye". The dye lifts icons.
  function stepFluid() {
    const k = opts.hoverStrength;
    if (pointer.active && opts.hover && (pointer.dx || pointer.dy)) {
      const r = radius() / opts.cell;
      const cx = pointer.x / opts.cell, cy = pointer.y / opts.cell;
      const mx = pointer.dx / opts.cell, my = pointer.dy / opts.cell;
      const speed = Math.hypot(mx, my);
      const x0 = Math.max(1, Math.floor(cx - r)), x1 = Math.min(cols - 2, Math.ceil(cx + r));
      const y0 = Math.max(1, Math.floor(cy - r)), y1 = Math.min(rows - 2, Math.ceil(cy + r));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const d = Math.hypot(x - cx, y - cy) / r;
          if (d >= 1) continue;
          const wgt = (1 - d) * (1 - d);
          const i = y * cols + x;
          vx[i] += mx * wgt * 0.7 * k;
          vy[i] += my * wgt * 0.7 * k;
          heat[i] = Math.min(1.2, heat[i] + wgt * Math.min(1, speed * 0.5) * 0.18 * k);
        }
      }
    }
    pointer.dx = 0; pointer.dy = 0;

    // Vorticity confinement keeps small swirls alive.
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        cu[i] = 0.5 * (vy[i + 1] - vy[i - 1] - (vx[i + cols] - vx[i - cols]));
      }
    }
    for (let y = 2; y < rows - 2; y++) {
      for (let x = 2; x < cols - 2; x++) {
        const i = y * cols + x;
        const gx = 0.5 * (Math.abs(cu[i + 1]) - Math.abs(cu[i - 1]));
        const gy = 0.5 * (Math.abs(cu[i + cols]) - Math.abs(cu[i - cols]));
        const len = Math.hypot(gx, gy) + 1e-5;
        vx[i] += 0.12 * (gy / len) * cu[i];
        vy[i] -= 0.12 * (gx / len) * cu[i];
      }
    }

    project();

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const sx = x - vx[i], sy = y - vy[i];
        vx2[i] = sample(vx, sx, sy) * 0.98;
        vy2[i] = sample(vy, sx, sy) * 0.98;
      }
    }
    [vx, vx2] = [vx2, vx];
    [vy, vy2] = [vy2, vy];

    project();

    let mh = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        let u = vx[i], v = vy[i];
        const sp = Math.hypot(u, v);
        if (sp > 3) { u *= 3 / sp; v *= 3 / sp; vx[i] = u; vy[i] = v; }
        let d = sample(heat, x - u, y - v) * 0.985;
        if (d < 0.004) d = 0;
        heat2[i] = d;
        if (d > mh) mh = d;
      }
    }
    [heat, heat2] = [heat2, heat];
    maxHeat = mh;
  }

  // ---------- ripples, drawing, loop ----------

  function stepRipples() {
    const gmax = Math.hypot(cols, rows) + 10;
    for (const rp of ripples) {
      const age = rtime - rp.t0;
      rp.r = age * (rp.speed || RIPPLE_SPEED);
      rp.a = rp.a0 * Math.exp(-age * rp.decay);
    }
    ripples = ripples.filter((rp) => rp.r < (rp.maxR || gmax) && rp.a > 0.03);
  }

  const out = { k: 0, a: 0, c: 0 };

  // Draw the background picture and video with the chosen blend mode and opacity.
  function drawMedia() {
    if (bgImg && bgImg.complete && bgImg.naturalWidth) {
      const cw = canvas.width, ch = canvas.height, iw = bgImg.naturalWidth, ih = bgImg.naturalHeight;
      const sc = opts.imageFit === 'contain' ? Math.min(cw / iw, ch / ih) : Math.max(cw / iw, ch / ih);
      const dw = iw * sc, dh = ih * sc;
      ctx.globalAlpha = Math.min(1, Math.max(0, opts.imageOpacity));
      ctx.globalCompositeOperation = BLENDS[opts.imageBlend] || 'source-over';
      ctx.drawImage(bgImg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    if (bgVid && bgVid.readyState >= 2 && bgVid.videoWidth) {
      const cw = canvas.width, ch = canvas.height, iw = bgVid.videoWidth, ih = bgVid.videoHeight;
      const sc = opts.imageFit === 'contain' ? Math.min(cw / iw, ch / ih) : Math.max(cw / iw, ch / ih);
      const dw = iw * sc, dh = ih * sc;
      ctx.globalAlpha = Math.min(1, Math.max(0, opts.imageOpacity));
      ctx.globalCompositeOperation = BLENDS[opts.imageBlend] || 'source-over';
      ctx.drawImage(bgVid, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (isGradient) {
      // Smooth gradient under the icons.
      const cw = canvas.width, ch = canvas.height;
      if (gType === 'mesh' && pat.tarr && pat.tarr.length === cols * rows) {
        if (!lut) {
          lut = [];
          for (let q = 0; q < LUTN; q++) {
            const v = parseInt(sampleRamp(rampStops, q / (LUTN - 1)).slice(1), 16);
            lut.push([(v >> 16) & 255, (v >> 8) & 255, v & 255]);
          }
        }
        if (!meshCv || meshCv.width !== cols || meshCv.height !== rows) {
          meshCv = document.createElement('canvas');
          meshCv.width = cols; meshCv.height = rows;
          meshCtx = meshCv.getContext('2d');
          meshImg = meshCtx ? meshCtx.createImageData(cols, rows) : null;
        }
        if (meshImg) {
          const T = pat.tarr, d = meshImg.data;
          for (let q = 0; q < T.length; q++) {
            const c = lut[Math.round(T[q] * (LUTN - 1))];
            d[q * 4] = c[0]; d[q * 4 + 1] = c[1]; d[q * 4 + 2] = c[2]; d[q * 4 + 3] = 255;
          }
          meshCtx.putImageData(meshImg, 0, 0);
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(meshCv, 0, 0, cols * opts.cell * dpr, rows * opts.cell * dpr);
        }
      } else {
        let gr;
        if (gType === 'radial') {
          gr = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, 0.5 * Math.hypot(cw, ch));
        } else {
          const th = (opts.gradientAngle * Math.PI) / 180;
          const gdx = Math.sin(th), gdy = -Math.cos(th);
          const L = Math.abs(cw * gdx) + Math.abs(ch * gdy);
          gr = ctx.createLinearGradient(cw / 2 - gdx * L / 2, ch / 2 - gdy * L / 2, cw / 2 + gdx * L / 2, ch / 2 + gdy * L / 2);
        }
        if (!fillStops) fillStops = rampHex.map((_, r) => sampleRamp(rampStops, adjT(r / (RSTEPS - 1))));
        for (let r = 0; r < RSTEPS; r++) gr.addColorStop(r / (RSTEPS - 1), fillStops[r]);
        ctx.fillStyle = gr;
        ctx.fillRect(0, 0, cw, ch);
      }
    }

    // Stepped bands paint solid cells, so for that pattern the picture always goes in front.
    const mediaFront = opts.imageLayer === 'front' || !!pat.fillCells;
    if (!mediaFront) drawMedia();

    const n = sprites.length;
    const cellPx = opts.cell * dpr;
    const hov = !isFlat && pointer.active && opts.hover && !reduced;
    const pcx = pointer.x / opts.cell, pcy = pointer.y / opts.cell;
    const rr = radius() / opts.cell, rr2 = rr * rr;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        let rv = 0, rc = -1, rbest = 0;
        for (let j = 0; j < ripples.length; j++) {
          const rp = ripples[j];
          const dd = Math.hypot(x - rp.x, y - rp.y) - rp.r;
          if (dd > -9 && dd < 9) {
            const v = rp.a * Math.exp(-(dd * dd) / (rp.w * rp.w));
            rv += v;
            if (rp.c != null && v > rbest) { rbest = v; rc = rp.c; }
          }
        }
        out.c = C_MAIN;
        out.f = -1;
        out.kf = 0;
        pat.cell(i, x, y, rv, out);
        let k = out.k, a = out.a, kf = out.kf;
        if (!pat.ownRipples && rv > 0.02) {
          // Ripples lift icons by up to two weight steps and toward full opacity.
          const c = rv > 1 ? 1 : rv;
          if (pat.smoothK) { const q = Math.min(n - 1, k + kf + c * 2); k = Math.floor(q); kf = q - k; }
          else k = Math.min(n - 1, k + Math.round(c * 2));
          a += (opts.opacity - a) * c;
          if (rc >= 0 && c > 0.3) out.c = rc;
        }
        if (hov && a > 0) {
          const dx = x - pcx, dy = y - pcy;
          const dd2 = dx * dx + dy * dy;
          if (dd2 < rr2) {
            if (pat.smoothK) {
              // Soft falloff from the pointer, so icons grow and fade in without a hard edge.
              const e = 1 - Math.sqrt(dd2 / rr2), w8 = e * e * (3 - 2 * e);
              const q = Math.min(n - 1, k + kf + w8);
              k = Math.floor(q); kf = q - k; a += (opts.opacity - a) * w8;
            } else { k = Math.min(n - 1, k + 1); a = opts.opacity; }
          }
        }
        if (out.f >= 0) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = rampHex[out.f];
          ctx.fillRect(Math.round(x * cellPx), Math.round(y * cellPx), Math.ceil(cellPx) + 1, Math.ceil(cellPx) + 1);
        }
        if (a <= 0) continue;
        ctx.globalAlpha = (a > 1 ? 1 : a) * opts.iconOpacity;
        const set = spriteSets[aqua || isGradient ? out.c : 0];
        ctx.drawImage(set[k], Math.round(x * cellPx), Math.round(y * cellPx));
        if (kf > 0.02 && k < n - 1) {
          // Fade the next size in over this one: the icon grows without a jump.
          ctx.globalAlpha *= kf;
          ctx.drawImage(set[k + 1], Math.round(x * cellPx), Math.round(y * cellPx));
        }
      }
    }
    ctx.globalAlpha = 1;
    if (mediaFront) drawMedia();
  }

  function needsFrame() {
    if (bgVid && !bgVid.paused) return true;   // a playing video needs a new frame every time
    return pat.needs ? pat.needs() : true;
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    rtime += dt * opts.speed;
    pat.step();
    stepRipples();
    draw();
    if (needsFrame()) schedule();
  }

  function shouldRun() { return !reduced && onScreen && pageVisible; }
  function schedule() {
    if (!raf && shouldRun()) raf = requestAnimationFrame(frame);
  }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function sync() {
    if (bgVid) {
      if (shouldRun()) { const pr = bgVid.play(); if (pr && pr.catch) pr.catch(() => {}); }
      else bgVid.pause();
    }
    if (shouldRun()) { last = performance.now(); schedule(); }
    else { stop(); draw(); }
  }

  function addRipple(px, py) {
    if (reduced) return;
    ripples.push({ x: px / opts.cell, y: py / opts.cell, t0: rtime, r: 0, a: 1.3, a0: 1.3, decay: 0.9, w: 3.5 });
    if (ripples.length > 16) ripples.shift();
    schedule();
  }

  // Events
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    const nx = e.clientX - r.left, ny = e.clientY - r.top;
    const was = pointer.active;
    pointer.active = nx >= 0 && ny >= 0 && nx <= r.width && ny <= r.height;
    if (pointer.active && was) {
      // Cap speed so a fast flick does not break the flow.
      const cap = opts.cell * 3;
      pointer.dx += Math.max(-cap, Math.min(cap, nx - pointer.x));
      pointer.dy += Math.max(-cap, Math.min(cap, ny - pointer.y));
    }
    pointer.x = nx;
    pointer.y = ny;
    if (pointer.active && (pointer.dx || pointer.dy)) schedule();
  };
  const onLeave = () => { pointer.active = false; };
  const onDown = (e) => {
    if (!opts.click || reduced) return;
    if (e.button !== undefined && e.button !== 0) return;
    const t = e.target;
    if (t && t.closest && t.closest('a,button,input,select,textarea,label,summary,[role="button"],[data-icon-field-ignore]')) return;
    const r = host.getBoundingClientRect();
    addRipple(e.clientX - r.left, e.clientY - r.top);
  };
  const onVis = () => { pageVisible = !document.hidden; sync(); };
  const onMotion = (e) => { reduced = e.matches; sync(); };
  const schemeMq = window.matchMedia('(prefers-color-scheme: dark)');
  const onScheme = () => { if (!SCHEMES[opts.scheme]) { setup(); sync(); } };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onDown);
  document.addEventListener('visibilitychange', onVis);
  motion.addEventListener('change', onMotion);
  schemeMq.addEventListener('change', onScheme);

  const io = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    sync();
  });
  io.observe(host);

  let resizeTimer = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { setup(); sync(); }, 100);
  });
  ro.observe(host);

  setup();
  sync();

  return {
    // Send a ripple from an element or point, e.g. after a save.
    pulse({ element, x, y } = {}) {
      const r = host.getBoundingClientRect();
      let px = x, py = y;
      if (element) {
        const b = element.getBoundingClientRect();
        px = b.left - r.left + b.width / 2;
        py = b.top - r.top + b.height / 2;
      }
      if (px == null || py == null) return;
      addRipple(px, py);
    },
    destroy() {
      destroyed = true;
      if (bgVid) { bgVid.pause(); if (vidLoadFn) bgVid.removeEventListener('loadeddata', vidLoadFn); }
      if (bgImg && imgLoadFn) bgImg.removeEventListener('load', imgLoadFn);
      stop();
      clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      document.removeEventListener('visibilitychange', onVis);
      motion.removeEventListener('change', onMotion);
      schemeMq.removeEventListener('change', onScheme);
      canvas.remove();
      if (prevPosition === 'static') host.style.position = '';
    },
  };
}
