import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_006 Concept 3: Cinema Photorealistic Multi-Depth Falling Snowflakes & Winter Bokeh Overlay
// - Pure #000000 black background -> #1 all-time highest-demand Screen / Add VFX overlay on Adobe Stock!
// - Authentic cinema lens depth-of-field: far tiny snow dust, mid natural irregular soft-edged snow clumps
//   (NOT uniform geometric dots or cheesy cartoon stars!), and velvety macro out-of-focus foreground snow bokeh!
// - ALL sprites pre-baked once -> blazing ~75-90s local 4K render!
// - Exact periodic vertical + horizontal wind wrap -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Pre-bake authentic organic natural snow flake sprite (irregular soft ice cluster, NOT flat circles!)
function makeOrganicSnowSprite(sz, seed, blurPx, tint) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  x.filter = 'blur(' + blurPx + 'px)';

  // Compose 4-6 softly overlapping asymmetric micro-lobe clusters for photorealistic snow flake texture!
  const lobes = 5;
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2 + hash01(seed + i * 7.3) * 0.8;
    const dist = sz * (0.04 + 0.11 * hash01(seed + i * 13.1));
    const r = sz * (0.14 + 0.12 * hash01(seed + i * 19.7));
    const lx = m + Math.cos(a) * dist;
    const ly = m + Math.sin(a) * dist;
    const g = x.createRadialGradient(lx, ly, 0, lx, ly, r);
    g.addColorStop(0.0, 'rgba(' + tint + ', 0.92)');
    g.addColorStop(0.55, 'rgba(' + tint + ', 0.58)');
    g.addColorStop(1.0, 'rgba(' + tint + ', 0.0)');
    x.fillStyle = g;
    x.beginPath(); x.arc(lx, ly, r, 0, Math.PI * 2); x.fill();
  }
  x.filter = 'none';
  return c;
}

function makeMacroBokehSnowSprite(sz, tint) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.44;
  // Soft cinema f/1.4 foreground snow defocus orb
  const g = x.createRadialGradient(m, m, r * 0.08, m, m, r);
  g.addColorStop(0.00, 'rgba(' + tint + ', 0.42)');
  g.addColorStop(0.58, 'rgba(' + tint + ', 0.34)');
  g.addColorStop(0.82, 'rgba(' + tint + ', 0.18)');
  g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();
  return c;
}

function initSnowAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._snowCache && window._snowCache.key === key) return window._snowCache;
  const isPortrait = H > W;

  const midSprites = [
    makeOrganicSnowSprite(64, 11, 1.4, '255, 255, 255'),
    makeOrganicSnowSprite(64, 29, 1.6, '240, 247, 255'),
    makeOrganicSnowSprite(64, 47, 1.8, '252, 250, 246'),
    makeOrganicSnowSprite(64, 73, 1.3, '232, 242, 255'),
    makeOrganicSnowSprite(64, 97, 2.2, '255, 255, 255'),
  ];

  const farSprite = makeOrganicSnowSprite(32, 131, 0.9, '234, 244, 255');
  const macroSprites = [
    makeMacroBokehSnowSprite(256, '246, 250, 255'),
    makeMacroBokehSnowSprite(256, '255, 250, 242'),
  ];

  // 1) Far winter snow dust (calm fine backdrop depth!)
  const farFlakes = [];
  const farCount = isPortrait ? 220 : 280;
  for (let i = 0; i < farCount; i++) {
    const k = i + 1;
    farFlakes.push({
      x0: hash01(k * 11.3),
      y0: hash01(k * 17.7),
      sz: (8 + 11 * hash01(k * 23.1)) * S,
      swayX: (18 + 38 * hash01(k * 29.3)) * S,
      phaseX: hash01(k * 31.7) * Math.PI * 2,
      wrapY: 1,
      windX: 0.14, // gentle diagonal breeze wraps seamlessly via mod 1? Wait: exact integer wrapX = 0 or 1!
      alpha: 0.24 + 0.34 * hash01(k * 37.9),
    });
  }

  // 2) Mid-plane organic natural snowflakes (fluttering diagonal drift, exact integer vertical wrap -> SSIM = 1.000000!)
  const midFlakes = [];
  const midCount = isPortrait ? 190 : 230;
  for (let i = 0; i < midCount; i++) {
    const k = i + 301;
    const isCloser = hash01(k * 61.3) > 0.72;
    midFlakes.push({
      x0: hash01(k * 13.7),
      y0: hash01(k * 19.3),
      sz: (isCloser ? (28 + 26 * hash01(k * 23.9)) : (15 + 16 * hash01(k * 23.9))) * S,
      swayX: (32 + 78 * hash01(k * 29.1)) * S,
      phaseX: hash01(k * 31.1) * Math.PI * 2,
      freqX: hash01(k * 43.3) > 0.5 ? 2 : 1,
      wrapY: isCloser ? 2 : (hash01(k * 47.9) > 0.55 ? 2 : 1),
      wrapX: hash01(k * 53.7) > 0.65 ? 1 : 0, // exact integer horizontal wind wrap -> pixel-identical f0==f240!
      alpha: isCloser ? (0.64 + 0.32 * hash01(k * 37.1)) : (0.42 + 0.40 * hash01(k * 37.1)),
      rot0: hash01(k * 59.1) * Math.PI * 2,
      rotTurns: (hash01(k * 67.3) > 0.5 ? 1 : -1) * (1 + Math.floor(hash01(k * 71.9) * 2)),
      spIdx: Math.floor(hash01(k * 79.3) * midSprites.length),
    });
  }

  // 3) Near macro out-of-focus foreground snow bokeh gliding past cinema lens!
  const macroFlakes = [];
  const macroCount = isPortrait ? 24 : 30;
  for (let i = 0; i < macroCount; i++) {
    const k = i + 701;
    macroFlakes.push({
      x0: hash01(k * 11.9),
      y0: hash01(k * 17.1),
      sz: (110 + 185 * hash01(k * 23.3)) * S,
      swayX: (54 + 120 * hash01(k * 29.9)) * S,
      phaseX: hash01(k * 31.3) * Math.PI * 2,
      wrapY: hash01(k * 41.1) > 0.45 ? 3 : 2,
      wrapX: 1,
      alpha: 0.24 + 0.26 * hash01(k * 43.7),
      spIdx: hash01(k * 47.1) > 0.28 ? 0 : 1,
    });
  }

  window._snowCache = { key, farSprite, midSprites, macroSprites, farFlakes, midFlakes, macroFlakes };
  return window._snowCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initSnowAssets(W, H, S);

  // 1) Pure #000000 black background (100% clean Screen / Add blend overlay!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // 2) Far distant snow dust plane
  const padF = 40 * S;
  const spanYF = H + padF * 2;
  const spanXF = W + padF * 2;
  for (let i = 0; i < cache.farFlakes.length; i++) {
    const p = cache.farFlakes[i];
    const yn = (p.y0 + u * p.wrapY) % 1.0;
    const xn = p.x0;
    const px = -padF + xn * spanXF + Math.sin(phase + p.phaseX) * p.swayX;
    const py = -padF + yn * spanYF;
    const edgeFade = Math.min(1, Math.min(yn, 1 - yn) / 0.06);
    ctx.globalAlpha = p.alpha * edgeFade;
    ctx.drawImage(cache.farSprite, px - p.sz * 0.5, py - p.sz * 0.5, p.sz, p.sz);
  }

  // 3) Mid-plane organic tumbling snowflakes
  const padM = 80 * S;
  const spanYM = H + padM * 2;
  const spanXM = W + padM * 2;
  for (let i = 0; i < cache.midFlakes.length; i++) {
    const p = cache.midFlakes[i];
    const yn = (p.y0 + u * p.wrapY) % 1.0;
    const xn = (p.x0 + u * p.wrapX) % 1.0;
    const px = -padM + xn * spanXM + Math.sin(phase * p.freqX + p.phaseX) * p.swayX;
    const py = -padM + yn * spanYM;
    const edgeFadeY = Math.min(1, Math.min(yn, 1 - yn) / 0.07);
    const edgeFadeX = p.wrapX ? Math.min(1, Math.min(xn, 1 - xn) / 0.06) : 1.0;
    const a = p.alpha * edgeFadeY * edgeFadeX;
    if (a < 0.02) continue;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(px, py);
    ctx.rotate(p.rot0 + phase * p.rotTurns);
    ctx.drawImage(cache.midSprites[p.spIdx], -p.sz * 0.5, -p.sz * 0.5, p.sz, p.sz);
    ctx.restore();
  }

  // 4) Near macro out-of-focus foreground snow bokeh orbs
  const padB = 220 * S;
  const spanYB = H + padB * 2;
  const spanXB = W + padB * 2;
  for (let i = 0; i < cache.macroFlakes.length; i++) {
    const p = cache.macroFlakes[i];
    const yn = (p.y0 + u * p.wrapY) % 1.0;
    const xn = (p.x0 + u * p.wrapX) % 1.0;
    const px = -padB + xn * spanXB + Math.sin(phase + p.phaseX) * p.swayX;
    const py = -padB + yn * spanYB;
    const edgeFade = Math.min(1, Math.min(yn, 1 - yn) / 0.09) * Math.min(1, Math.min(xn, 1 - xn) / 0.08);
    if (edgeFade < 0.02) continue;
    ctx.globalAlpha = p.alpha * edgeFade;
    ctx.drawImage(cache.macroSprites[p.spIdx], px - p.sz * 0.5, py - p.sz * 0.5, p.sz, p.sz);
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
    ? path.join(STUDIO_DIR, 'renders', 'snow_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `snow_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Cinema falling white snow winter bokeh overlay black vertical 4K.mp4'
      : 'Cinema falling white snow winter bokeh overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `snow_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.48);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
