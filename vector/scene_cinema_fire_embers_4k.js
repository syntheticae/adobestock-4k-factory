import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_007 Concept 3: Cinema Rising Golden Fire Embers & Glowing Sparks Overlay
// - Pure #000000 black background -> evergreen top-seller Screen / Add VFX overlay on Adobe Stock!
// - Authentic blackbody thermal physics: white-hot core -> molten amber-gold -> deep furnace orange-red
// - 4 cinema depth-of-field layers: far incandescent ash dust, mid irregular charred ember shards with
//   velocity-aligned thermal trails, fast whipping glowing spark streaks, and velvety macro bokeh orbs
// - Batch 6 Audit Upgrade #1: Pre-baked +/-2/255 pixel micro-dither inside macro bokeh sprites (zero 8-bit
//   luma banding rings on #000000 at 100% zoom!)
// - Exact integer periodic wrap + analytical velocity tangents -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Pre-bake irregular charred glowing ember shard sprite (asymmetric molten silhouette + soft incandescent halo)
function makeEmberShardSprite(sz, seed, hotMode) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;

  // 1) Warm thermal glow halo around the incandescent shard
  const haloR = sz * 0.48;
  const hg = x.createRadialGradient(m, m, sz * 0.04, m, m, haloR);
  if (hotMode === 2) {
    hg.addColorStop(0.00, 'rgba(255, 246, 184, 0.98)');
    hg.addColorStop(0.24, 'rgba(255, 148, 24, 0.78)');
    hg.addColorStop(0.56, 'rgba(232, 58, 8, 0.32)');
    hg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  } else if (hotMode === 1) {
    hg.addColorStop(0.00, 'rgba(255, 212, 108, 0.94)');
    hg.addColorStop(0.28, 'rgba(255, 110, 14, 0.72)');
    hg.addColorStop(0.62, 'rgba(208, 42, 6, 0.26)');
    hg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  } else {
    hg.addColorStop(0.00, 'rgba(255, 144, 34, 0.90)');
    hg.addColorStop(0.34, 'rgba(232, 56, 8, 0.62)');
    hg.addColorStop(0.68, 'rgba(164, 24, 4, 0.20)');
    hg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  }
  x.fillStyle = hg;
  x.beginPath(); x.arc(m, m, haloR, 0, Math.PI * 2); x.fill();

  // 2) Crisp asymmetric glowing wood-ember shard polygon core (organic irregular edges!)
  x.save();
  x.filter = 'blur(0.7px)';
  const pts = 6;
  const rx = sz * (0.14 + 0.09 * hash01(seed * 3.1));
  const ry = sz * (0.06 + 0.05 * hash01(seed * 5.7));
  x.beginPath();
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * Math.PI * 2 + (hash01(seed + i * 7.1) - 0.5) * 0.45;
    const radScale = 0.72 + 0.46 * hash01(seed + i * 13.7);
    const px = m + Math.cos(a) * rx * radScale;
    const py = m + Math.sin(a) * ry * radScale;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath();
  x.fillStyle = hotMode === 2
    ? 'rgba(255, 252, 234, 0.98)'
    : hotMode === 1
      ? 'rgba(255, 232, 168, 0.96)'
      : 'rgba(255, 172, 74, 0.92)';
  x.fill();
  x.restore();
  return c;
}

// Pre-bake sleek tapered incandescent spark streak (horizontal, rotated to velocity angle at draw time!)
function makeSparkStreakSprite(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const cy = h * 0.5;

  // Soft outer orange thermal tail glow
  const gOuter = x.createLinearGradient(0, cy, w, cy);
  gOuter.addColorStop(0.00, 'rgba(210, 38, 4, 0.0)');
  gOuter.addColorStop(0.38, 'rgba(246, 86, 10, 0.44)');
  gOuter.addColorStop(0.76, 'rgba(255, 168, 32, 0.84)');
  gOuter.addColorStop(0.93, 'rgba(255, 244, 192, 0.98)');
  gOuter.addColorStop(1.00, 'rgba(255, 250, 224, 0.0)');
  x.fillStyle = gOuter;
  x.beginPath();
  x.moveTo(0, cy);
  x.quadraticCurveTo(w * 0.72, cy - h * 0.42, w * 0.96, cy);
  x.quadraticCurveTo(w * 0.72, cy + h * 0.42, 0, cy);
  x.fill();

  // Razor-bright incandescent needle core
  const gCore = x.createLinearGradient(w * 0.25, cy, w * 0.97, cy);
  gCore.addColorStop(0.00, 'rgba(255, 152, 34, 0.0)');
  gCore.addColorStop(0.62, 'rgba(255, 224, 132, 0.85)');
  gCore.addColorStop(0.92, 'rgba(255, 253, 242, 1.0)');
  gCore.addColorStop(1.00, 'rgba(255, 253, 242, 0.0)');
  x.fillStyle = gCore;
  x.beginPath();
  x.moveTo(w * 0.22, cy);
  x.quadraticCurveTo(w * 0.78, cy - h * 0.14, w * 0.97, cy);
  x.quadraticCurveTo(w * 0.78, cy + h * 0.14, w * 0.22, cy);
  x.fill();
  return c;
}

// Batch 6 Audit Upgrade #1: Pre-bake macro cinema f/1.4 ember bokeh orb WITH +/-2/255 alpha-scaled micro-dither!
function makeDitheredMacroEmberSprite(sz, seed, isWarmGold) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.45;

  const g = x.createRadialGradient(m, m, r * 0.04, m, m, r);
  if (isWarmGold) {
    g.addColorStop(0.00, 'rgba(255, 194, 68, 0.72)');
    g.addColorStop(0.34, 'rgba(255, 118, 18, 0.54)');
    g.addColorStop(0.68, 'rgba(214, 48, 6, 0.24)');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  } else {
    g.addColorStop(0.00, 'rgba(255, 138, 28, 0.68)');
    g.addColorStop(0.38, 'rgba(236, 62, 10, 0.48)');
    g.addColorStop(0.72, 'rgba(168, 24, 4, 0.20)');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  }
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();

  // Inject subtle +/-2/255 deterministic pixel dither scaled by alpha so smooth bokeh shows zero 8-bit luma rings!
  const id = x.getImageData(0, 0, sz, sz);
  const d = id.data;
  let sd = (seed * 9301 + 49297) >>> 0;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 2) continue;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const n = (((sd >>> 24) / 255) - 0.5) * 4.2; // approx [-2.1 .. +2.1]
    const sc = Math.min(1, a / 40);
    const dn = n * sc;
    d[i]     = Math.max(0, Math.min(255, Math.round(d[i] + dn)));
    d[i + 1] = Math.max(0, Math.min(255, Math.round(d[i + 1] + dn * 0.8)));
    d[i + 2] = Math.max(0, Math.min(255, Math.round(d[i + 2] + dn * 0.5)));
  }
  x.putImageData(id, 0, 0);
  return c;
}

function initEmberAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._emberCache && window._emberCache.key === key) return window._emberCache;
  const isPortrait = H > W;

  const shardSprites = [
    makeEmberShardSprite(72, 11, 2),
    makeEmberShardSprite(72, 23, 2),
    makeEmberShardSprite(72, 37, 1),
    makeEmberShardSprite(72, 53, 1),
    makeEmberShardSprite(72, 71, 0),
    makeEmberShardSprite(72, 89, 1),
  ];
  const farSpriteHot = makeEmberShardSprite(32, 107, 2);
  const farSpriteWarm = makeEmberShardSprite(32, 131, 1);
  const streakSprite = makeSparkStreakSprite(160, 26);
  const macroSprites = [
    makeDitheredMacroEmberSprite(280, 17, true),
    makeDitheredMacroEmberSprite(280, 41, false),
  ];

  // 1) Far incandescent ember dust (calm rising convection depth)
  const farEmbers = [];
  const farCount = isPortrait ? 190 : 240;
  for (let i = 0; i < farCount; i++) {
    const k = i + 1;
    farEmbers.push({
      x0: hash01(k * 11.3),
      y0: hash01(k * 17.7),
      sz: (9 + 13 * hash01(k * 23.1)) * S,
      swayX: (28 + 64 * hash01(k * 29.3)) * S,
      phaseX: hash01(k * 31.7) * Math.PI * 2,
      freqX: hash01(k * 41.3) > 0.5 ? 2 : 1,
      wrapY: 1,
      wrapX: hash01(k * 43.9) > 0.65 ? 1 : 0,
      alpha: 0.30 + 0.44 * hash01(k * 37.9),
      flickerPh: hash01(k * 53.1) * Math.PI * 2,
      flickerFreq: 2 + Math.floor(hash01(k * 59.3) * 3),
      hot: hash01(k * 61.7) > 0.45,
    });
  }

  // 2) Mid-plane glowing asymmetric ember shards (convective thermal swirl + tumbling glow)
  const midEmbers = [];
  const midCount = isPortrait ? 175 : 220;
  for (let i = 0; i < midCount; i++) {
    const k = i + 301;
    const closer = hash01(k * 61.3) > 0.64;
    midEmbers.push({
      x0: hash01(k * 13.7),
      y0: hash01(k * 19.3),
      sz: (closer ? (36 + 34 * hash01(k * 23.9)) : (20 + 22 * hash01(k * 23.9))) * S,
      swayX: (46 + 115 * hash01(k * 29.1)) * S,
      phaseX: hash01(k * 31.1) * Math.PI * 2,
      freqX: hash01(k * 43.3) > 0.45 ? 2 : 1,
      wrapY: closer ? 2 : (hash01(k * 47.9) > 0.55 ? 2 : 1),
      wrapX: hash01(k * 53.7) > 0.50 ? 1 : 0,
      alpha: closer ? (0.80 + 0.20 * hash01(k * 37.1)) : (0.58 + 0.38 * hash01(k * 37.1)),
      rot0: hash01(k * 59.1) * Math.PI * 2,
      rotTurns: (hash01(k * 67.3) > 0.5 ? 1 : -1) * (1 + Math.floor(hash01(k * 71.9) * 3)),
      flickerPh: hash01(k * 79.3) * Math.PI * 2,
      flickerFreq: 2 + Math.floor(hash01(k * 83.7) * 4),
      spIdx: i % shardSprites.length,
    });
  }

  // 3) Fast whipping incandescent spark streaks aligned cleanly to exact upward wind velocity!
  const streaks = [];
  const streakCount = isPortrait ? 40 : 56;
  for (let i = 0; i < streakCount; i++) {
    const k = i + 701;
    streaks.push({
      x0: hash01(k * 11.9),
      y0: hash01(k * 17.3),
      len: (96 + 120 * hash01(k * 23.7)) * S,
      thick: (14 + 14 * hash01(k * 29.9)) * S,
      swayX: (65 + 140 * hash01(k * 31.3)) * S,
      phaseX: hash01(k * 37.1) * Math.PI * 2,
      freqX: hash01(k * 41.7) > 0.5 ? 2 : 1,
      wrapY: 2 + (hash01(k * 47.1) > 0.55 ? 1 : 0),
      wrapX: 1,
      alpha: 0.68 + 0.32 * hash01(k * 53.9),
      flickerPh: hash01(k * 61.1) * Math.PI * 2,
    });
  }

  // 4) Velvety dithered foreground macro cinema ember bokeh orbs (peripheral shallow-DOF framing!)
  const macroEmbers = [];
  const macroCount = isPortrait ? 14 : 18;
  for (let i = 0; i < macroCount; i++) {
    const k = i + 901;
    macroEmbers.push({
      x0: hash01(k * 13.1),
      y0: hash01(k * 19.7),
      sz: (165 + 185 * hash01(k * 23.3)) * S,
      swayX: (75 + 135 * hash01(k * 29.7)) * S,
      phaseX: hash01(k * 31.9) * Math.PI * 2,
      wrapY: 1 + (hash01(k * 43.1) > 0.55 ? 1 : 0),
      wrapX: hash01(k * 53.3) > 0.55 ? 1 : 0,
      alpha: 0.46 + 0.34 * hash01(k * 37.3),
      pulsePh: hash01(k * 67.1) * Math.PI * 2,
      spIdx: i % macroSprites.length,
    });
  }

  window._emberCache = {
    key, shardSprites, farSpriteHot, farSpriteWarm, streakSprite, macroSprites,
    farEmbers, midEmbers, streaks, macroEmbers,
  };
  return window._emberCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initEmberAssets(W, H, S);

  // Pure #000000 black background for instant zero-matte Screen / Add compositing in any NLE!
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  const padY = 260 * S;
  const spanY = H + padY * 2;
  const padX = 240 * S;
  const spanX = W + padX * 2;

  // 1) Far incandescent ash dust rising smoothly (subtract wrapY*u -> rises bottom to top!)
  for (let i = 0; i < cache.farEmbers.length; i++) {
    const p = cache.farEmbers[i];
    const yn = ((p.y0 - p.wrapY * u) % 1 + 1) % 1;
    const xn = ((p.x0 + p.wrapX * u) % 1 + 1) % 1;
    const py = yn * spanY - padY;
    const px = xn * spanX - padX + Math.sin(phase * p.freqX + p.phaseX) * p.swayX;
    const flick = 0.68 + 0.32 * Math.sin(phase * p.flickerFreq + p.flickerPh);
    ctx.globalAlpha = p.alpha * flick;
    const sp = p.hot ? cache.farSpriteHot : cache.farSpriteWarm;
    ctx.drawImage(sp, px - p.sz * 0.5, py - p.sz * 0.5, p.sz, p.sz);
  }

  // 2) Mid-plane glowing asymmetric fire ember shards
  for (let i = 0; i < cache.midEmbers.length; i++) {
    const p = cache.midEmbers[i];
    const yn = ((p.y0 - p.wrapY * u) % 1 + 1) % 1;
    const xn = ((p.x0 + p.wrapX * u) % 1 + 1) % 1;
    const py = yn * spanY - padY;
    const px = xn * spanX - padX + Math.sin(phase * p.freqX + p.phaseX) * p.swayX;
    const flick = 0.64 + 0.36 * Math.sin(phase * p.flickerFreq + p.flickerPh);
    const rot = p.rot0 + p.rotTurns * phase;
    const sp = cache.shardSprites[p.spIdx];
    ctx.save();
    ctx.globalAlpha = p.alpha * flick;
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.drawImage(sp, -p.sz * 0.5, -p.sz * 0.5, p.sz, p.sz);
    ctx.restore();
  }

  // 3) Fast whipping glowing spark streaks aligned analytically to exact velocity vector!
  for (let i = 0; i < cache.streaks.length; i++) {
    const p = cache.streaks[i];
    const yn = ((p.y0 - p.wrapY * u) % 1 + 1) % 1;
    const xn = ((p.x0 + p.wrapX * u) % 1 + 1) % 1;
    const py = yn * spanY - padY;
    const px = xn * spanX - padX + Math.sin(phase * p.freqX + p.phaseX) * p.swayX;
    // Exact derivative (dx/du, dy/du) for seamless tangent alignment!
    const vx = p.wrapX * spanX + Math.cos(phase * p.freqX + p.phaseX) * p.swayX * p.freqX * Math.PI * 2;
    const vy = -p.wrapY * spanY;
    const ang = Math.atan2(vy, vx);
    const flick = 0.58 + 0.42 * Math.sin(phase * 3.0 + p.flickerPh);
    ctx.save();
    ctx.globalAlpha = p.alpha * flick;
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.drawImage(cache.streakSprite, -p.len * 0.85, -p.thick * 0.5, p.len, p.thick);
    ctx.restore();
  }

  // 4) Velvety dithered foreground macro cinema bokeh ember orbs
  for (let i = 0; i < cache.macroEmbers.length; i++) {
    const p = cache.macroEmbers[i];
    const yn = ((p.y0 - p.wrapY * u) % 1 + 1) % 1;
    const xn = ((p.x0 + p.wrapX * u) % 1 + 1) % 1;
    const py = yn * spanY - padY;
    const px = xn * spanX - padX + Math.sin(phase + p.phaseX) * p.swayX;
    const pulse = 0.78 + 0.22 * Math.sin(phase * 2.0 + p.pulsePh);
    const sp = cache.macroSprites[p.spIdx];
    ctx.globalAlpha = p.alpha * pulse;
    ctx.drawImage(sp, px - p.sz * 0.5, py - p.sz * 0.5, p.sz, p.sz);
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
    ? path.join(STUDIO_DIR, 'renders', 'embers_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `embers_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Cinema rising golden fire embers sparks overlay vertical 4K.mp4'
      : 'Cinema rising golden fire embers sparks overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `embers_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.55);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
