import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_006 Concept 2: Minimalist Gallery White Fluted Glass & Sunlit Architectural Arches Loop
// - Modernist Mediterranean / Scandinavian gallery architecture (Warm Travertine Ivory + Frosted Fluted Glass
//   + Brushed Champagne-Gold Mullion Trim + Gentle Diagonal Sunlit Louver Shadows)
// - Layered parallax Roman arches gliding smoothly in exact 2*pi periodic motion (SSIM(f0, fN) = 1.000000)
// - Pre-baked arch panel sprites (with fluted glass ribbing & soft gallery shadows!) -> blazing ~75-85s 4K!
const DRAW_SCRIPT = `
function makeFlutedArchSprite(w, h, S, palette, ribCount, withGoldRim) {
  // Pre-bake tactile frosted fluted-glass & travertine arch panel ONCE (zero runtime shadowBlur cost!)
  const pad = Math.round(52 * S);
  const c = document.createElement('canvas');
  c.width = w + pad * 2;
  c.height = h + pad * 2;
  const x = c.getContext('2d');
  const ox = pad;
  const oy = pad;
  const rad = w * 0.5;

  function archPath(g, px, py) {
    g.beginPath();
    g.moveTo(px, py + h);
    g.lineTo(px, py + rad);
    g.arc(px + rad, py + rad, rad, Math.PI, 0, false);
    g.lineTo(px + w, py + h);
    g.closePath();
  }

  // 1) Soft directional sunlit gallery drop shadow (lower-right)
  x.save();
  x.filter = 'blur(' + Math.round(18 * S) + 'px)';
  archPath(x, ox + 18 * S, oy + 20 * S);
  x.fillStyle = 'rgba(112, 102, 86, ' + palette.shAlpha + ')';
  x.fill();
  x.restore();

  // 2) Frosted architectural alabaster body fill (angled studio daylight gradient)
  archPath(x, ox, oy);
  const bodyG = x.createLinearGradient(ox, oy, ox + w, oy + h * 0.85);
  bodyG.addColorStop(0.0, palette.top);
  bodyG.addColorStop(0.55, palette.mid);
  bodyG.addColorStop(1.0, palette.bot);
  x.fillStyle = bodyG;
  x.fill();

  // 3) Crisp Architectural Fluted Glass Vertical Ribbing clipped strictly inside arch silhouette!
  x.save();
  archPath(x, ox, oy);
  x.clip();
  const ribW = w / ribCount;
  for (let i = 0; i < ribCount; i++) {
    const rx = ox + i * ribW;
    // Left sunlit flute highlight + right recessed glass groove
    const fg = x.createLinearGradient(rx, 0, rx + ribW, 0);
    fg.addColorStop(0.00, 'rgba(255, 255, 255, 0.42)');
    fg.addColorStop(0.28, 'rgba(255, 255, 255, 0.08)');
    fg.addColorStop(0.76, 'rgba(138, 128, 112, 0.09)');
    fg.addColorStop(0.95, 'rgba(118, 108, 92, 0.16)');
    fg.addColorStop(1.00, 'rgba(255, 255, 255, 0.25)');
    x.fillStyle = fg;
    x.fillRect(rx, oy, ribW, h);
  }

  // Subtle internal sunlit diagonal gallery glow across upper curve
  const sheen = x.createLinearGradient(ox, oy, ox + w * 0.7, oy + h * 0.5);
  sheen.addColorStop(0.0, 'rgba(255, 253, 248, 0.36)');
  sheen.addColorStop(0.5, 'rgba(255, 250, 240, 0.04)');
  sheen.addColorStop(1.0, 'rgba(255, 250, 240, 0.0)');
  x.fillStyle = sheen;
  x.fillRect(ox, oy, w, h);
  x.restore();

  // 4) Razor-sharp upper-left sunlit stone/glass bevel edge + optional brushed champagne-gold mullion rim!
  archPath(x, ox, oy);
  x.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  x.lineWidth = 3.0 * S;
  x.stroke();

  if (withGoldRim) {
    // Sleek recessed brushed champagne-gold architectural arch trim
    const ins = 14 * S;
    const iRad = rad - ins;
    x.beginPath();
    x.moveTo(ox + ins, oy + h);
    x.lineTo(ox + ins, oy + rad);
    x.arc(ox + rad, oy + rad, iRad, Math.PI, 0, false);
    x.lineTo(ox + w - ins, oy + h);
    x.strokeStyle = 'rgba(196, 150, 62, 0.78)';
    x.lineWidth = 2.6 * S;
    x.stroke();
  }

  return { canvas: c, pad, w, h };
}

function initArchesAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._archCache && window._archCache.key === key) return window._archCache;
  const isPortrait = H > W;

  // 1) Native 1:1 256x256 warm gallery archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 45917;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 200;
    gid.data[i] = v; gid.data[i + 1] = v - 2; gid.data[i + 2] = v - 6;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // 2) Pre-bake sunlit gallery alabaster wall backdrop ONCE
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.0, '#FCFBF8');
  bg.addColorStop(0.48, '#F3EFE7');
  bg.addColorStop(1.0, '#E5DFD4');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  const palBack = { top: 'rgba(244,240,232,0.88)', mid: 'rgba(235,230,220,0.86)', bot: 'rgba(224,218,206,0.90)', shAlpha: '0.14' };
  const palMid  = { top: 'rgba(250,248,242,0.92)', mid: 'rgba(242,238,230,0.90)', bot: 'rgba(232,226,216,0.92)', shAlpha: '0.19' };
  const palHero = { top: 'rgba(254,252,248,0.95)', mid: 'rgba(247,244,237,0.94)', bot: 'rgba(238,233,224,0.96)', shAlpha: '0.24' };

  // Pre-bake 6 layered fluted architectural arches (soaring cathedral proportions on 9:16, panoramic arcade on 16:9!)
  const specs = isPortrait ? [
    { x: 0.14, y: 0.28, w: 680, h: 2800, pal: palBack, ribs: 14, gold: false, ampX: 28, ampY: 16, ph: 0.2 },
    { x: 0.84, y: 0.24, w: 720, h: 2950, pal: palBack, ribs: 15, gold: false, ampX: -32, ampY: 18, ph: 1.4 },
    { x: 0.30, y: 0.36, w: 760, h: 2550, pal: palMid,  ribs: 16, gold: true,  ampX: 38, ampY: 22, ph: 2.3 },
    { x: 0.72, y: 0.40, w: 740, h: 2450, pal: palMid,  ribs: 15, gold: false, ampX: -40, ampY: 20, ph: 3.7 },
    { x: 0.50, y: 0.47, w: 860, h: 2200, pal: palHero, ribs: 18, gold: true,  ampX: 46, ampY: 26, ph: 0.9 },
  ] : [
    { x: 0.12, y: 0.20, w: 700, h: 1850, pal: palBack, ribs: 14, gold: false, ampX: 32, ampY: 16, ph: 0.3 },
    { x: 0.88, y: 0.18, w: 740, h: 1900, pal: palBack, ribs: 15, gold: false, ampX: -34, ampY: 18, ph: 1.6 },
    { x: 0.32, y: 0.27, w: 780, h: 1700, pal: palMid,  ribs: 16, gold: true,  ampX: 44, ampY: 22, ph: 2.5 },
    { x: 0.72, y: 0.29, w: 760, h: 1680, pal: palMid,  ribs: 16, gold: true,  ampX: -42, ampY: 20, ph: 3.9 },
    { x: 0.52, y: 0.36, w: 880, h: 1550, pal: palHero, ribs: 18, gold: true,  ampX: 50, ampY: 24, ph: 1.1 },
  ];

  const arches = specs.map((sp) => ({
    ...sp,
    sprite: makeFlutedArchSprite(Math.round(sp.w * S), Math.round(sp.h * S), S, sp.pal, sp.ribs, sp.gold),
  }));

  window._archCache = { key, bgCanvas, grainCanvas: gc, arches };
  return window._archCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initArchesAssets(W, H, S);

  // 1) Blit warm gallery backdrop
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw layered fluted alabaster architectural arches gliding in calm parallax (exact 2*pi loop!)
  for (let i = 0; i < cache.arches.length; i++) {
    const a = cache.arches[i];
    const sp = a.sprite;
    const dx = Math.sin(phase + a.ph) * a.ampX * S;
    const dy = Math.cos(phase + a.ph * 0.7) * a.ampY * S;
    const px = a.x * W - sp.w * 0.5 - sp.pad + dx;
    const py = a.y * H - sp.pad + dy;
    ctx.drawImage(sp.canvas, px, py);
  }

  // 3) Soft sunlit diagonal architectural window light shafts sweeping gently across the fluted relief!
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const shaftShift = Math.sin(phase) * 140 * S;
  for (let b = 0; b < 3; b++) {
    const sx = W * (0.14 + b * 0.34) + shaftShift * (0.7 + b * 0.25);
    const beamW = (isPortrait ? 380 : 480) * S;
    const bg = ctx.createLinearGradient(sx, 0, sx + beamW, H * 0.75);
    bg.addColorStop(0.0, 'rgba(255, 250, 238, 0.0)');
    bg.addColorStop(0.35, 'rgba(255, 250, 236, 0.14)');
    bg.addColorStop(0.65, 'rgba(255, 246, 224, 0.08)');
    bg.addColorStop(1.0, 'rgba(255, 246, 224, 0.0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx + beamW, 0);
    ctx.lineTo(sx + beamW - H * 0.38, H);
    ctx.lineTo(sx - H * 0.38, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Subtle architectural corner brackets
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  ctx.strokeStyle = 'rgba(84, 76, 64, 0.22)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(pad, pad + brk); ctx.lineTo(pad, pad); ctx.lineTo(pad + brk, pad);
  ctx.moveTo(W - pad - brk, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + brk);
  ctx.moveTo(pad, H - pad - brk); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + brk, H - pad);
  ctx.moveTo(W - pad - brk, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - brk);
  ctx.stroke();

  // 4) Native 1:1 256x256 warm archival gallery paper micro-grain
  const pat = ctx.createPattern(cache.grainCanvas, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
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
    ? path.join(STUDIO_DIR, 'renders', 'arches_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `arches_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white fluted glass architectural arches gold vertical 4K.mp4'
      : 'Minimalist white fluted glass architectural arches gold 4K loop.mp4';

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
    const cropPath = path.join(outDir, `arches_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.48);
    const cy = Math.round((height - ch) * 0.45);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
