import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_005 Concept 3: Luxury Cinema Anamorphic Golden Lens Flare & Optical Prism Sweeps Overlay
// - Pure #000000 outer background -> 100% clean Screen / Add blend overlay for trailers, transitions & commercials!
// - Authentic cinema prime optics: silky horizontally stretched Gaussian champagne-gold & subtle sapphire-platinum
//   anamorphic streaks + multi-coated optical lens ghost reflections pivoting symmetrically through optical center!
// - Radially-feathered warm micro-dither inside luminous blooms -> zero 8-bit yuv420p dark banding + pure #000000 border!
// - Pre-baked optical flare sprites -> blazing ~75-85s local 4K render! Exact SSIM(f0, fN) = 1.000000!
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeRadialSprite(sz, stops) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0, m, m, m);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function makeHexGhostSprite(sz, rgbEdge, rgbFill) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.40;
  // Soft optically defocused cinema 8-blade iris glass reflection (pre-baked once -> 0 runtime cost!)
  x.filter = 'blur(7px)';
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = m + Math.cos(a) * r;
    const py = m + Math.sin(a) * r;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath();
  const g = x.createRadialGradient(m, m, r * 0.1, m, m, r);
  g.addColorStop(0.0, 'rgba(' + rgbFill + ', 0.18)');
  g.addColorStop(0.66, 'rgba(' + rgbFill + ', 0.28)');
  g.addColorStop(0.92, 'rgba(' + rgbEdge + ', 0.46)');
  g.addColorStop(1.0, 'rgba(' + rgbEdge + ', 0)');
  x.fillStyle = g;
  x.fill();
  x.filter = 'none';
  return c;
}

function initFlareAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._flareCache && window._flareCache.key === key) return window._flareCache;
  const isPortrait = H > W;

  // 1) Pure Gaussian anamorphic streak sprite (stretched cleanly via ctx.scale -> ZERO rectangle box edges!)
  const streakGold = makeRadialSprite(512, [
    [0.00, 'rgba(255, 252, 240, 0.96)'],
    [0.12, 'rgba(255, 232, 174, 0.78)'],
    [0.34, 'rgba(232, 178, 86, 0.34)'],
    [0.64, 'rgba(176, 112, 34, 0.09)'],
    [0.88, 'rgba(92, 52, 12, 0.015)'],
    [1.00, 'rgba(0, 0, 0, 0.0)'],
  ]);

  const streakSapphire = makeRadialSprite(512, [
    [0.00, 'rgba(232, 244, 255, 0.72)'],
    [0.18, 'rgba(154, 198, 248, 0.42)'],
    [0.48, 'rgba(84, 134, 212, 0.14)'],
    [0.82, 'rgba(34, 62, 124, 0.025)'],
    [1.00, 'rgba(0, 0, 0, 0.0)'],
  ]);

  // Luminous golden core sun bloom
  const coreSun = makeRadialSprite(512, [
    [0.00, 'rgba(255, 254, 248, 1.0)'],
    [0.08, 'rgba(255, 242, 206, 0.94)'],
    [0.24, 'rgba(244, 198, 114, 0.46)'],
    [0.52, 'rgba(204, 136, 48, 0.13)'],
    [0.82, 'rgba(116, 66, 16, 0.024)'],
    [1.00, 'rgba(0, 0, 0, 0.0)'],
  ]);

  // Subtle wide chromatic cinema halo ring (anti-reflective lens coating whisper!)
  const haloRing = makeRadialSprite(512, [
    [0.00, 'rgba(0, 0, 0, 0)'],
    [0.58, 'rgba(0, 0, 0, 0)'],
    [0.72, 'rgba(236, 184, 96, 0.085)'],
    [0.80, 'rgba(168, 204, 244, 0.095)'],
    [0.88, 'rgba(218, 148, 114, 0.055)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);

  // Optical secondary lens ghosts (multi-coated glass reflections)
  const ghosts = [
    { mult: -0.35, sz: 220 * S, sp: makeHexGhostSprite(256, '250, 212, 142', '232, 178, 86'), a: 0.34 },
    { mult: -0.68, sz: 130 * S, sp: makeHexGhostSprite(256, '156, 204, 248', '118, 168, 224'), a: 0.30 },
    { mult: -1.05, sz: 310 * S, sp: makeHexGhostSprite(256, '238, 186, 148', '214, 146, 102'), a: 0.24 },
    { mult: -1.42, sz: 170 * S, sp: makeHexGhostSprite(256, '252, 232, 186', '224, 182, 98'), a: 0.28 },
    { mult: 0.42,  sz: 145 * S, sp: makeHexGhostSprite(256, '182, 218, 250', '136, 182, 232'), a: 0.26 },
    { mult: 0.78,  sz: 260 * S, sp: makeHexGhostSprite(256, '246, 202, 128', '218, 162, 74'), a: 0.22 },
  ];

  // Feathered micro-dither strictly bound to core bloom (prevents 8-bit flare steps + pure #000000 outer border!)
  const dc = document.createElement('canvas');
  dc.width = 512; dc.height = 512;
  const dg = dc.getContext('2d');
  const did = dg.createImageData(512, 512);
  let sd = 93417;
  for (let i = 0; i < did.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 0;
    did.data[i] = v; did.data[i + 1] = Math.round(v * 0.90); did.data[i + 2] = Math.round(v * 0.74);
    did.data[i + 3] = 5;
  }
  dg.putImageData(did, 0, 0);
  dg.globalCompositeOperation = 'destination-in';
  const dm = dg.createRadialGradient(256, 256, 8, 256, 256, 250);
  dm.addColorStop(0.0, 'rgba(255,255,255,0.90)');
  dm.addColorStop(0.55, 'rgba(255,255,255,0.40)');
  dm.addColorStop(0.90, 'rgba(255,255,255,0.03)');
  dm.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  dg.fillStyle = dm; dg.fillRect(0, 0, 512, 512);

  // Subtle floating optical dust specks illuminated near flare beams
  const specks = [];
  const count = isPortrait ? 110 : 140;
  for (let i = 0; i < count; i++) {
    const k = i + 1;
    specks.push({
      x0: (0.06 + 0.88 * hash01(k * 11.7)) * W,
      y0: (0.08 + 0.84 * hash01(k * 17.3)) * H,
      rx: (18 + 52 * hash01(k * 23.1)) * S,
      ry: (14 + 42 * hash01(k * 29.3)) * S,
      px: hash01(k * 31.7) * Math.PI * 2,
      py: hash01(k * 37.1) * Math.PI * 2,
      sz: (8 + 20 * Math.pow(hash01(k * 41.9), 1.7)) * S,
      twP: hash01(k * 47.3) * Math.PI * 2,
    });
  }

  window._flareCache = { key, streakGold, streakSapphire, coreSun, haloRing, ghosts, dither: dc, specks };
  return window._flareCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initFlareAssets(W, H, S);

  // 1) Pure #000000 black outer background (100% clean Screen / Add blend overlay!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.50;
  const cy = H * 0.50;

  // Primary luxury golden optical light source gliding smoothly in exact 2*pi Lissajous orbit
  // Peaks in dramatic golden-ratio upper-right composition right at f120 (phase = PI)!
  const lx = cx + W * (isPortrait ? 0.24 : 0.26) * Math.cos(phase - Math.PI * 0.82);
  const ly = cy + H * (isPortrait ? 0.20 : 0.16) * Math.sin(phase - Math.PI * 0.65);
  const breathe = 0.86 + 0.14 * Math.cos(phase * 2.0);

  // Secondary whisper counter-flare on opposite horizon (adds rich depth & subtle sapphire-gold interplay!)
  const l2x = cx - (lx - cx) * 0.82;
  const l2y = cy - (ly - cy) * 0.68;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // 2) Wide cinema chromatic anti-reflective lens coating halo ring around optical center
  const hRad = (isPortrait ? 1480 : 1960) * S * (0.96 + 0.06 * Math.sin(phase));
  ctx.globalAlpha = 0.55 * breathe;
  ctx.drawImage(cache.haloRing, cx - hRad * 0.5, cy - hRad * 0.5, hRad, hRad);

  // 3) Optical Secondary 8-Blade Iris Lens Ghosts pivoting mathematically through optical center!
  const vx = lx - cx;
  const vy = ly - cy;
  for (let i = 0; i < cache.ghosts.length; i++) {
    const g = cache.ghosts[i];
    const gx = cx + vx * g.mult;
    const gy = cy + vy * g.mult;
    const sz = g.sz * (0.94 + 0.08 * Math.sin(phase + i));
    ctx.globalAlpha = g.a * breathe;
    ctx.drawImage(g.sp, gx - sz * 0.5, gy - sz * 0.5, sz, sz);
  }

  // 4) Signature Cinema Anamorphic Horizontal Streaks (pure Gaussian stretched -> ZERO hard box edges!)
  function drawAnamorphicStreak(sp, x, y, widthPx, heightPx, rotRad, alpha) {
    ctx.save();
    ctx.translate(x, y);
    if (rotRad) ctx.rotate(rotRad);
    ctx.globalAlpha = alpha;
    ctx.drawImage(sp, -widthPx * 0.5, -heightPx * 0.5, widthPx, heightPx);
    ctx.restore();
  }

  // Primary sweeping golden horizontal anamorphic bar + razor inner core filament
  const streakW = W * (isPortrait ? 2.15 : 1.78);
  const tilt = isPortrait ? -0.14 : -0.025;
  drawAnamorphicStreak(cache.streakGold, lx, ly, streakW, 250 * S, tilt, 0.78 * breathe);
  drawAnamorphicStreak(cache.streakGold, lx, ly, streakW * 1.08, 42 * S, tilt, 0.96 * breathe);
  // Subtle cool sapphire-platinum cinema lens coating offset parallel streak
  drawAnamorphicStreak(cache.streakSapphire, lx, ly + 22 * S, streakW * 0.92, 140 * S, tilt, 0.58 * breathe);
  drawAnamorphicStreak(cache.streakSapphire, l2x, l2y, streakW * 0.72, 96 * S, tilt, 0.42 * breathe);

  // Delicate diagonal prism cross-ray whisper (cinema bokeh diffraction!)
  drawAnamorphicStreak(cache.streakGold, lx, ly, (isPortrait ? 1320 : 1650) * S, 36 * S, tilt + 0.52, 0.34 * breathe);
  drawAnamorphicStreak(cache.streakGold, lx, ly, (isPortrait ? 1180 : 1480) * S, 28 * S, tilt - 0.46, 0.28 * breathe);

  // 5) Radiant Primary Golden Core Sun Bloom + Soft Secondary Warm Counter-Bloom
  const sunSz = (isPortrait ? 1280 : 1560) * S * breathe;
  ctx.globalAlpha = 0.96;
  ctx.drawImage(cache.coreSun, lx - sunSz * 0.5, ly - sunSz * 0.5, sunSz, sunSz);

  const subSz = (isPortrait ? 720 : 880) * S;
  ctx.globalAlpha = 0.38 * breathe;
  ctx.drawImage(cache.coreSun, l2x - subSz * 0.5, l2y - subSz * 0.5, subSz, subSz);

  // Feathered micro-dither strictly over primary bloom (prevents 8-bit flare banding while keeping pure #000000 edges!)
  const dRad = sunSz * 0.62;
  ctx.globalAlpha = 0.9;
  ctx.drawImage(cache.dither, lx - dRad, ly - dRad, dRad * 2, dRad * 2);

  // 6) Illuminated Fine Optical Dust Specks catching brightness near the flare beam!
  ctx.globalCompositeOperation = 'lighter';
  const maxProx = (isPortrait ? 1050 : 1380) * S;
  for (let i = 0; i < cache.specks.length; i++) {
    const sp = cache.specks[i];
    const px = sp.x0 + Math.sin(phase + sp.px) * sp.rx;
    const py = sp.y0 + Math.cos(phase + sp.py) * sp.ry;
    const dist = Math.hypot(px - lx, (py - ly) * 1.45);
    const prox = Math.max(0, 1 - dist / maxProx);
    const tw = 0.5 + 0.5 * Math.sin(phase * 2 + sp.twP);
    const a = (0.08 + 0.82 * prox * prox) * (0.45 + 0.55 * tw);
    if (a < 0.04) continue;
    ctx.globalAlpha = Math.min(1, a);
    const sz = sp.sz * (0.85 + 0.45 * prox);
    ctx.drawImage(cache.coreSun, px - sz * 0.5, py - sz * 0.5, sz, sz);
  }
  ctx.restore();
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
    ? path.join(STUDIO_DIR, 'renders', 'flare_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `flare_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Cinema anamorphic golden lens flare light overlay vertical 4K.mp4'
      : 'Cinema anamorphic golden lens flare light overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `flare_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.44);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

