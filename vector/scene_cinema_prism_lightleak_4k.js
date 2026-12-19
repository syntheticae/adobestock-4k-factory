import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_009 Concept 3 (v2 PRO): Cinema Optical Prism Rainbow Light Leak & Chromatic Caustic Arcs Overlay (#000000)
// - Pure #000000 black background -> perennial top-3 Screen / Add VFX overlay for luxury weddings, fashion, music videos!
// - Authentic 35mm cinema crystal refraction (ZERO clip-art triangles, ZERO striped blobs, ZERO muddy brown orbs!):
//   1) Sweeping continuous curved optical dispersion ribbons (hot sunlit ivory -> vibrant amber-gold -> coral-crimson
//      -> luminous rose-magenta -> crystal cyan-violet spectral wash) cascading gracefully across frame margins!
//   2) Crisp curved optical lens internal-reflection chromatic caustic bows (authentic RGB prismatic rainbow fringe!)
//   3) High-luminance vintage f/1.2 rim-lit translucent lens-flare discs + pinpoint optical diamond sparkles!
// - Batch 7 Audit Upgrade #2: +/-2/255 alpha-scaled micro-dither pre-baked inside EVERY translucent plume & flare sprite
// - Batch 8 Audit Upgrade #1: Edge-safe 4.2% blackout perimeter feather guarantees pure #000000 borders (zero scaling seams!)
// - Exact 2*pi periodic organic optical sweep -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Pre-bake +/-2/255 deterministic alpha-scaled micro-dither -> 100% zero 8-bit dark-gradient H.264 banding!
function applyAlphaDither(x, w, h, seed) {
  const id = x.getImageData(0, 0, w, h);
  const d = id.data;
  let sd = (seed * 9301 + 49297) >>> 0;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 2) continue;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const n = (((sd >>> 24) / 255) - 0.5) * 4.4;
    const sc = Math.min(1, a / 32);
    const dn = n * sc;
    d[i]     = Math.max(0, Math.min(255, Math.round(d[i] + dn)));
    d[i + 1] = Math.max(0, Math.min(255, Math.round(d[i + 1] + dn * 0.92)));
    d[i + 2] = Math.max(0, Math.min(255, Math.round(d[i + 2] + dn * 0.88)));
  }
  x.putImageData(id, 0, 0);
}

// Pre-bake authentic sweeping continuous optical cinema light-leak flare wash (smooth physical spectrum, ZERO stripes!)
function makeOpticalLeakWash(w, h, colorStops, seed) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  const x = c.getContext('2d');
  const cw = c.width, ch = c.height;

  // Build sweeping smooth curved optical caustic plume via layered soft radial-elliptical dispersion lobes
  x.save();
  x.globalCompositeOperation = 'screen';
  for (let i = 0; i < colorStops.length; i++) {
    const s = colorStops[i];
    const cx = cw * s.cx;
    const cy = ch * s.cy;
    const rx = cw * s.rx;
    const ry = ch * s.ry;
    x.save();
    x.translate(cx, cy);
    x.rotate(s.rot);
    x.scale(1.0, ry / rx);
    const g = x.createRadialGradient(0, 0, 2, 0, 0, rx);
    g.addColorStop(0.00, s.c0);
    g.addColorStop(0.32, s.c1);
    g.addColorStop(0.68, s.c2);
    g.addColorStop(1.00, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.beginPath(); x.arc(0, 0, rx, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  x.restore();

  applyAlphaDither(x, cw, ch, seed);
  return c;
}

// Pre-bake authentic chromatic-aberration curved cinema lens caustic rainbow bow (real K9 crystal lens artifact!)
function makeChromaticCausticBow(sz, seed) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const rBase = sz * 0.38;

  // 5 physically separated refractive wavelengths (subtle radial offset like real glass dispersion!)
  const wavelengths = [
    { dr: -sz * 0.022, w: sz * 0.036, rgb: '255, 224, 96',  a: 0.56, blur: sz * 0.016 },
    { dr: -sz * 0.010, w: sz * 0.028, rgb: '255, 92, 68',   a: 0.62, blur: sz * 0.012 },
    { dr:  0.0,        w: sz * 0.022, rgb: '255, 250, 236', a: 0.74, blur: sz * 0.008 },
    { dr:  sz * 0.011, w: sz * 0.028, rgb: '244, 48, 178',  a: 0.60, blur: sz * 0.012 },
    { dr:  sz * 0.024, w: sz * 0.034, rgb: '36, 226, 252',  a: 0.60, blur: sz * 0.016 },
  ];

  x.save();
  x.globalCompositeOperation = 'screen';
  x.lineCap = 'round';
  for (const wl of wavelengths) {
    x.save();
    x.filter = 'blur(' + Math.max(2, Math.round(wl.blur)) + 'px)';
    // Taper arc ends smoothly via linear gradient along chord
    const g = x.createLinearGradient(m - rBase, m - rBase * 0.6, m + rBase * 0.4, m + rBase);
    g.addColorStop(0.00, 'rgba(0,0,0,0)');
    g.addColorStop(0.24, 'rgba(' + wl.rgb + ', ' + wl.a + ')');
    g.addColorStop(0.54, 'rgba(' + wl.rgb + ', ' + wl.a + ')');
    g.addColorStop(0.84, 'rgba(' + wl.rgb + ', ' + (wl.a * 0.40).toFixed(2) + ')');
    g.addColorStop(1.00, 'rgba(0,0,0,0)');
    x.strokeStyle = g;
    x.lineWidth = wl.w;
    x.beginPath();
    x.arc(m, m, rBase + wl.dr, -Math.PI * 0.68, Math.PI * 0.16);
    x.stroke();
    x.restore();
  }
  x.restore();

  applyAlphaDither(x, sz, sz, seed);
  return c;
}

// Pre-bake vintage f/1.2 cinema lens luminous glass bokeh disc (softly glowing interior + crisp optical rim, ZERO hollow dark holes!)
function makeLensRingBokeh(sz, coreRgb, rimRgb, seed) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.40;

  // Authentic cinema f/1.2 prime-lens bokeh: luminous glowing interior with gentle spherical-aberration rim lift!
  const g = x.createRadialGradient(m, m, r * 0.04, m, m, r * 1.15);
  g.addColorStop(0.00, 'rgba(255, 252, 245, 0.44)');
  g.addColorStop(0.32, 'rgba(' + coreRgb + ', 0.48)');
  g.addColorStop(0.72, 'rgba(' + rimRgb + ', 0.58)');
  g.addColorStop(0.84, 'rgba(255, 250, 238, 0.70)');
  g.addColorStop(0.93, 'rgba(' + rimRgb + ', 0.22)');
  g.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, r * 1.15, 0, Math.PI * 2); x.fill();
  if (sz >= 80) applyAlphaDither(x, sz, sz, seed);
  return c;
}

// Crisp optical pinpoint star-glint dust mote (hot white core + pure jewel halo)
function makePinpointSprite(sz, haloRgb) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  g.addColorStop(0.00, 'rgba(255, 255, 255, 1.00)');
  g.addColorStop(0.18, 'rgba(255, 250, 240, 0.94)');
  g.addColorStop(0.42, 'rgba(' + haloRgb + ', 0.54)');
  g.addColorStop(0.76, 'rgba(' + haloRgb + ', 0.12)');
  g.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function initPrismAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._prismCache && window._prismCache.key === key) return window._prismCache;
  const isPortrait = H > W;

  const washW = Math.round((isPortrait ? 1450 : 1900) * S);
  const washH = Math.round((isPortrait ? 1750 : 1550) * S);

  // 1) Radiant Warm Sunset-Gold -> Tangerine-Coral -> Luminous Rose-Magenta Cinema Leak Plume!
  const leakWarm = makeOpticalLeakWash(washW, washH, [
    { cx: 0.34, cy: 0.42, rx: 0.24, ry: 0.40, rot: -0.35, c0: 'rgba(255, 252, 224, 0.96)', c1: 'rgba(255, 198, 56, 0.72)', c2: 'rgba(255, 120, 24, 0.22)' },
    { cx: 0.48, cy: 0.50, rx: 0.28, ry: 0.44, rot: -0.22, c0: 'rgba(255, 118, 62, 0.84)',  c1: 'rgba(255, 58, 128, 0.56)', c2: 'rgba(218, 28, 146, 0.16)' },
    { cx: 0.64, cy: 0.56, rx: 0.24, ry: 0.38, rot: -0.10, c0: 'rgba(244, 52, 188, 0.68)',  c1: 'rgba(136, 72, 255, 0.40)', c2: 'rgba(68, 48, 210, 0.10)' },
    { cx: 0.30, cy: 0.38, rx: 0.10, ry: 0.22, rot: -0.40, c0: 'rgba(255, 255, 248, 0.92)', c1: 'rgba(255, 232, 134, 0.54)', c2: 'rgba(255, 168, 42, 0.08)' },
  ], 19);

  // 2) Crystal Spectral Cyan-Aqua -> Electric Sapphire -> Orchid-Magenta -> Warm Amber Edge Plume!
  const leakPrism = makeOpticalLeakWash(washW, washH, [
    { cx: 0.64, cy: 0.54, rx: 0.24, ry: 0.40, rot: 0.32,  c0: 'rgba(232, 254, 255, 0.92)', c1: 'rgba(34, 228, 252, 0.72)', c2: 'rgba(24, 142, 248, 0.22)' },
    { cx: 0.50, cy: 0.48, rx: 0.26, ry: 0.42, rot: 0.20,  c0: 'rgba(116, 86, 255, 0.78)',  c1: 'rgba(238, 46, 172, 0.54)', c2: 'rgba(196, 28, 128, 0.14)' },
    { cx: 0.36, cy: 0.42, rx: 0.22, ry: 0.36, rot: 0.08,  c0: 'rgba(255, 198, 66, 0.72)',  c1: 'rgba(255, 108, 48, 0.42)', c2: 'rgba(220, 62, 22, 0.10)' },
    { cx: 0.68, cy: 0.58, rx: 0.10, ry: 0.20, rot: 0.38,  c0: 'rgba(255, 255, 255, 0.88)', c1: 'rgba(110, 244, 255, 0.52)', c2: 'rgba(32, 180, 255, 0.06)' },
  ], 43);

  // 3) Sweeping Chromatic Optical Lens Caustic Bows (authentic curved crystal dispersion rings!)
  const bowSz = Math.round((isPortrait ? 1320 : 1620) * S);
  const bowSprite = makeChromaticCausticBow(bowSz, 79);

  // 4) Translucent vintage f/1.2 rim-lit lens bokeh rings (crisp high-luminance optical glass, ZERO muddy orbs!)
  const rings = [
    makeLensRingBokeh(220, '255, 206, 88',  '255, 220, 118', 101),
    makeLensRingBokeh(200, '255, 76, 158',  '255, 118, 192', 127),
    makeLensRingBokeh(210, '42, 224, 255',  '108, 240, 255', 151),
  ];

  // 5) Crisp optical pinpoint sparkles
  const pinpoints = [
    makePinpointSprite(40, '255, 204, 72'),
    makePinpointSprite(40, '42, 232, 255'),
    makePinpointSprite(40, '255, 82, 168'),
  ];

  // Peripheral sweeping light-leak choreography (leaves center clean & clear + stays comfortably inside edge feather!)
  const leaks = isPortrait ? [
    { sp: leakWarm,  bx: W * 0.27, by: H * 0.21, rx: 105 * S, ry: 185 * S, rot0: -0.28, rotA: 0.16, ph: 0.0, sc: 0.88, a: 0.94 },
    { sp: leakPrism, bx: W * 0.73, by: H * 0.77, rx: 105 * S, ry: 185 * S, rot0:  0.24, rotA: 0.18, ph: 1.9, sc: 0.86, a: 0.92 },
    { sp: leakWarm,  bx: W * 0.74, by: H * 0.28, rx: 85 * S,  ry: 145 * S, rot0:  2.70, rotA: 0.15, ph: 3.7, sc: 0.68, a: 0.68 },
    { sp: leakPrism, bx: W * 0.26, by: H * 0.76, rx: 85 * S,  ry: 145 * S, rot0: -2.85, rotA: 0.15, ph: 5.1, sc: 0.66, a: 0.64 },
  ] : [
    { sp: leakWarm,  bx: W * 0.20, by: H * 0.37, rx: 175 * S, ry: 115 * S, rot0: -0.24, rotA: 0.16, ph: 0.0, sc: 0.98, a: 0.96 },
    { sp: leakPrism, bx: W * 0.80, by: H * 0.61, rx: 185 * S, ry: 120 * S, rot0:  0.20, rotA: 0.16, ph: 1.8, sc: 0.96, a: 0.94 },
    { sp: leakWarm,  bx: W * 0.76, by: H * 0.23, rx: 145 * S, ry: 90 * S,  rot0:  2.76, rotA: 0.14, ph: 3.5, sc: 0.70, a: 0.64 },
    { sp: leakPrism, bx: W * 0.24, by: H * 0.79, rx: 140 * S, ry: 85 * S,  rot0: -2.86, rotA: 0.14, ph: 4.9, sc: 0.68, a: 0.60 },
  ];

  // 3 graceful curved chromatic optical lens bows framing the light-leak plumes
  const bows = isPortrait ? [
    { bx: W * 0.34, by: H * 0.28, rx: 110 * S, ry: 140 * S, rot0: -0.65, rotA: 0.22, ph: 0.4, sc: 0.92, a: 0.88 },
    { bx: W * 0.66, by: H * 0.72, rx: 110 * S, ry: 140 * S, rot0:  2.45, rotA: 0.24, ph: 2.3, sc: 0.96, a: 0.86 },
    { bx: W * 0.70, by: H * 0.30, rx: 85 * S,  ry: 110 * S, rot0:  0.42, rotA: 0.18, ph: 4.2, sc: 0.66, a: 0.58 },
  ] : [
    { bx: W * 0.26, by: H * 0.46, rx: 150 * S, ry: 105 * S, rot0: -0.52, rotA: 0.22, ph: 0.3, sc: 0.96, a: 0.90 },
    { bx: W * 0.74, by: H * 0.54, rx: 155 * S, ry: 110 * S, rot0:  2.58, rotA: 0.22, ph: 2.2, sc: 0.98, a: 0.88 },
    { bx: W * 0.66, by: H * 0.28, rx: 120 * S, ry: 85 * S,  rot0:  0.55, rotA: 0.18, ph: 4.1, sc: 0.64, a: 0.56 },
  ];

  // 14 crisp translucent f/1.2 optical lens-ring flare discs
  const ringNodes = [];
  for (let i = 0; i < 14; i++) {
    const leftSide = i % 2 === 0;
    const bx = W * (leftSide ? (0.12 + 0.28 * hash01(i * 19.1 + 3)) : (0.60 + 0.28 * hash01(i * 21.7 + 7)));
    const by = H * (0.14 + 0.72 * hash01(i * 27.3 + 5));
    ringNodes.push({
      sp: i % rings.length,
      bx, by,
      rx: (55 + 95 * hash01(i * 33.7)) * S,
      ry: (48 + 85 * hash01(i * 39.1)) * S,
      ph: hash01(i * 45.3) * Math.PI * 2,
      sz: (110 + 185 * hash01(i * 51.9)) * S,
      a: 0.38 + 0.38 * hash01(i * 57.1),
    });
  }

  // 90 crisp sparkling prismatic dust pinpoints near the illuminated refraction beams
  const glints = [];
  const glintCount = isPortrait ? 78 : 96;
  for (let i = 0; i < glintCount; i++) {
    const k = i + 301;
    const leftSide = i % 2 === 0;
    const bx = W * (leftSide ? (0.08 + 0.34 * hash01(k * 11.3)) : (0.58 + 0.34 * hash01(k * 13.9)));
    const by = H * (0.10 + 0.80 * hash01(k * 17.7));
    glints.push({
      sp: i % 3,
      bx, by,
      rx: (28 + 70 * hash01(k * 23.3)) * S,
      ry: (26 + 66 * hash01(k * 29.1)) * S,
      ph: hash01(k * 31.7) * Math.PI * 2,
      twFreq: 2 + (i % 3),
      twPh: hash01(k * 37.3) * Math.PI * 2,
      sz: (10 + 22 * Math.pow(hash01(k * 41.9), 1.35)) * S,
      a: 0.48 + 0.50 * hash01(k * 47.1),
    });
  }

  // Batch 8 Audit Upgrade #1: Ultra-smooth eased 8.5% blackout perimeter feather guarantees pure #000000 borders with ZERO visible cutoff line!
  const edgeMask = document.createElement('canvas');
  edgeMask.width = W; edgeMask.height = H;
  const em = edgeMask.getContext('2d');
  const fx = Math.round(W * (isPortrait ? 0.105 : 0.075));
  const fy = Math.round(H * (isPortrait ? 0.065 : 0.085));
  const addEase = (g) => {
    g.addColorStop(0.00, 'rgba(0,0,0,1.00)');
    g.addColorStop(0.28, 'rgba(0,0,0,0.68)');
    g.addColorStop(0.62, 'rgba(0,0,0,0.22)');
    g.addColorStop(1.00, 'rgba(0,0,0,0.00)');
    return g;
  };
  em.fillStyle = addEase(em.createLinearGradient(0, 0, fx, 0)); em.fillRect(0, 0, fx, H);
  em.fillStyle = addEase(em.createLinearGradient(W, 0, W - fx, 0)); em.fillRect(W - fx, 0, fx, H);
  em.fillStyle = addEase(em.createLinearGradient(0, 0, 0, fy)); em.fillRect(0, 0, W, fy);
  em.fillStyle = addEase(em.createLinearGradient(0, H, 0, H - fy)); em.fillRect(0, H - fy, W, fy);

  window._prismCache = { key, leaks, bows, bowSprite, rings, ringNodes, pinpoints, glints, edgeMask };
  return window._prismCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initPrismAssets(W, H, S);

  // Pure #000000 black background for 1-click Screen / Add VFX compositing
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // 1) Sweeping smooth continuous optical spectral light-leak plumes
  for (let i = 0; i < cache.leaks.length; i++) {
    const l = cache.leaks[i];
    const x = l.bx + Math.cos(phase + l.ph) * l.rx;
    const y = l.by + Math.sin(phase + l.ph * 1.15) * l.ry;
    const rot = l.rot0 + Math.sin(phase + l.ph) * l.rotA;
    const breath = 0.78 + 0.22 * Math.sin(phase + l.ph * 1.4);
    const sc = l.sc * (0.94 + 0.08 * Math.cos(phase + l.ph));

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = l.a * breath;
    const dw = l.sp.width * sc, dh = l.sp.height * sc;
    ctx.drawImage(l.sp, -dw * 0.5, -dh * 0.5, dw, dh);
    ctx.restore();
  }

  // 2) Authentic curved chromatic lens-caustic dispersion bows (real K9 crystal refraction!)
  for (let i = 0; i < cache.bows.length; i++) {
    const b = cache.bows[i];
    const x = b.bx + Math.sin(phase + b.ph) * b.rx;
    const y = b.by + Math.cos(phase + b.ph * 1.1) * b.ry;
    const rot = b.rot0 + Math.sin(phase + b.ph) * b.rotA;
    const shimmer = 0.70 + 0.30 * Math.sin(phase * 2.0 + b.ph);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = b.a * shimmer;
    const d = cache.bowSprite.width * b.sc;
    ctx.drawImage(cache.bowSprite, -d * 0.5, -d * 0.5, d, d);
    ctx.restore();
  }

  // 3) Translucent vintage f/1.2 rim-lit optical lens-ring bokeh discs
  for (let i = 0; i < cache.ringNodes.length; i++) {
    const r = cache.ringNodes[i];
    const sp = cache.rings[r.sp];
    const x = r.bx + Math.cos(phase + r.ph) * r.rx;
    const y = r.by + Math.sin(phase + r.ph * 1.25) * r.ry;
    const pulse = 0.68 + 0.32 * Math.sin(phase * 2.0 + r.ph);
    ctx.globalAlpha = r.a * pulse;
    ctx.drawImage(sp, x - r.sz * 0.5, y - r.sz * 0.5, r.sz, r.sz);
  }

  // 4) Fine refracted circular pinpoint sparkles
  for (let i = 0; i < cache.glints.length; i++) {
    const g = cache.glints[i];
    const sp = cache.pinpoints[g.sp];
    const x = g.bx + Math.sin(phase + g.ph) * g.rx;
    const y = g.by + Math.cos(phase + g.ph) * g.ry;
    const tw = 0.32 + 0.68 * Math.pow(0.5 + 0.5 * Math.sin(phase * g.twFreq + g.twPh), 1.6);
    ctx.globalAlpha = g.a * tw;
    ctx.drawImage(sp, x - g.sz * 0.5, y - g.sz * 0.5, g.sz, g.sz);
  }
  ctx.restore();

  // 5) Edge-safe 4.2% blackout perimeter feather guarantees pure #000000 outer borders (zero scaling seams!)
  ctx.drawImage(cache.edgeMask, 0, 0);
}
`;

function parseArgs(argv) {
  const args = { aspect: '16:9', still: -1, fps: 24, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--aspect') args.aspect = argv[++i];
    else if (argv[i] === '--still') args.still = Number(argv[++i]);
    else if (argv[i] === '--fps') args.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') args.outDir = argv[++i];
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const isVertical = args.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'prism_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `prism_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Cinema prism rainbow light leak crystal bokeh overlay vertical 4K.mp4'
      : 'Cinema prism rainbow light leak crystal bokeh overlay 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  let lastLog = 0;
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    onProgress: (cur, tot) => {
      if (cur === 1 || cur === tot || cur - lastLog >= 40) {
        lastLog = cur;
        console.log(`Progress: ${cur}/${tot} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`DONE: ${outPath} (${elapsed}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, `prism_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.22);
    const cy = Math.round((height - ch) * 0.36);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
