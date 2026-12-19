import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_008 Concept 4: Minimalist Crisp White Executive Radial KPI Donut Rings & Precision Data Infographic
// - Evergreen corporate/fintech/SaaS/consulting bestseller (Cat 3: Business, Light Mode)
// - Bright luminous porcelain studio backdrop (#FDFCFA -> #F1EFE9 — crisp & vibrant, ZERO dullness!)
// - 4 sculpted concentric architectural ring tracks with vivid jewel-tone emerald-teal, royal sapphire,
//   and brushed champagne-gold active progress arcs smoothly sweeping in exact 2*pi periodic motion
// - Native ctx.createConicGradient() metallic gloss + crisp luminous glass end-cap beacons + zero text/numbers
//   (100% globally reusable for any KPI percentage/title!) -> blazing ~68-80s local 4K render!
const DRAW_SCRIPT = `
function makeNodeSprite(sz, stops) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function initRadialKpiAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._kpiCache && window._kpiCache.key === key) return window._kpiCache;
  const isPortrait = H > W;

  // Editorial layout: crisp right-aligned hero KPI sculpture on 16:9 (42% clean left copy-space!),
  // lower-center hero sculpture on 9:16 (clean top 38% headline copy-space!)
  const cx = W * (isPortrait ? 0.50 : 0.65);
  const cy = H * (isPortrait ? 0.60 : 0.50);
  const outerR = (isPortrait ? 760 : 750) * S;

  // Ring definitions (4 concentric executive data tiers — vivid high-contrast jewel palette!)
  const rings = [
    {
      r: outerR * 0.94, w: 68 * S, baseSpan: 0.72, ampSpan: 0.08, ph: 0.0, rotDir: 1,
      cStart: '#0B7D6E', cMid: '#14AD96', cEnd: '#2AD4B8', capCol: '#0E9A86',
      glowCol: 'rgba(20, 173, 150, 0.24)',
    },
    {
      r: outerR * 0.76, w: 60 * S, baseSpan: 0.62, ampSpan: 0.09, ph: 1.4, rotDir: -1,
      cStart: '#B57B1C', cMid: '#DCA036', cEnd: '#F5CA68', capCol: '#C98E26',
      glowCol: 'rgba(220, 160, 54, 0.28)',
    },
    {
      r: outerR * 0.59, w: 52 * S, baseSpan: 0.54, ampSpan: 0.08, ph: 2.8, rotDir: 1,
      cStart: '#184472', cMid: '#2567A6', cEnd: '#4696DE', capCol: '#215B94',
      glowCol: 'rgba(37, 103, 166, 0.22)',
    },
    {
      r: outerR * 0.43, w: 42 * S, baseSpan: 0.66, ampSpan: 0.07, ph: 4.1, rotDir: -1,
      cStart: '#0D6E7A', cMid: '#18A0B2', cEnd: '#4DD8E8', capCol: '#148D9E',
      glowCol: 'rgba(24, 160, 178, 0.22)',
    },
  ];

  // 1) Pre-bake luminous crisp porcelain studio backdrop + sculpted architectural baseplate & static recessed tracks ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Bright luminous gallery porcelain-white gradient (never muddy or dim!)
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.00, '#FDFCFA');
  bg.addColorStop(0.55, '#F6F4EF');
  bg.addColorStop(1.00, '#ECE9E1');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle architectural studio key-light spotlight behind hero dial
  const spot = bx.createRadialGradient(cx - 120 * S, cy - 120 * S, 40 * S, cx, cy, outerR * 1.45);
  spot.addColorStop(0.00, 'rgba(255, 255, 255, 0.92)');
  spot.addColorStop(0.58, 'rgba(255, 253, 248, 0.34)');
  spot.addColorStop(1.00, 'rgba(235, 230, 220, 0.0)');
  bx.fillStyle = spot;
  bx.fillRect(0, 0, W, H);

  // Crisp subtle Swiss background drafting grid on copy-space side
  const gStep = 120 * S;
  bx.strokeStyle = 'rgba(38, 52, 72, 0.036)';
  bx.lineWidth = 1.1 * S;
  bx.beginPath();
  for (let gx = gStep; gx < W; gx += gStep) { bx.moveTo(gx, 0); bx.lineTo(gx, H); }
  for (let gy = gStep; gy < H; gy += gStep) { bx.moveTo(0, gy); bx.lineTo(W, gy); }
  bx.stroke();

  // Elevated sculpted porcelain circular studio pedestal shadow behind outer dial (pre-baked blur ONCE!)
  bx.save();
  bx.filter = 'blur(' + Math.round(32 * S) + 'px)';
  bx.fillStyle = 'rgba(72, 82, 98, 0.11)';
  bx.beginPath(); bx.arc(cx + 18 * S, cy + 26 * S, outerR * 1.04, 0, Math.PI * 2); bx.fill();
  bx.restore();

  // Crisp luminous porcelain circular pedestal disc
  const discG = bx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
  discG.addColorStop(0.00, '#FFFFFF');
  discG.addColorStop(0.52, '#FAF9F6');
  discG.addColorStop(1.00, '#EFECE5');
  bx.fillStyle = discG;
  bx.beginPath(); bx.arc(cx, cy, outerR * 1.04, 0, Math.PI * 2); bx.fill();

  // Outer crisp sunlit porcelain rim bevel
  bx.strokeStyle = 'rgba(255, 255, 255, 0.98)';
  bx.lineWidth = 3.2 * S;
  bx.beginPath(); bx.arc(cx, cy, outerR * 1.04, 0, Math.PI * 2); bx.stroke();
  bx.strokeStyle = 'rgba(130, 140, 156, 0.16)';
  bx.lineWidth = 1.5 * S;
  bx.beginPath(); bx.arc(cx, cy, outerR * 1.045, 0, Math.PI * 2); bx.stroke();

  // Precision Swiss 60-tick outer gauge dial ring (zero hardcoded text/numbers!)
  const tickR = outerR * 1.10;
  bx.beginPath();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
    const maj = i % 5 === 0;
    const r0 = tickR;
    const r1 = tickR + (maj ? 22 : 11) * S;
    bx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    bx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  }
  bx.strokeStyle = 'rgba(42, 62, 86, 0.24)';
  bx.lineWidth = 1.8 * S;
  bx.stroke();

  // Recessed sculpted porcelain ring tracks for all 4 KPI rings
  for (let i = 0; i < rings.length; i++) {
    const rg = rings[i];
    // Subtle inset groove shadow
    bx.strokeStyle = 'rgba(168, 174, 184, 0.22)';
    bx.lineWidth = rg.w;
    bx.beginPath(); bx.arc(cx, cy, rg.r, 0, Math.PI * 2); bx.stroke();
    // Crisp recessed inner wall highlight
    bx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    bx.lineWidth = 2.0 * S;
    bx.beginPath(); bx.arc(cx, cy, rg.r + rg.w * 0.5, 0, Math.PI * 2); bx.stroke();
    bx.strokeStyle = 'rgba(142, 148, 160, 0.22)';
    bx.lineWidth = 1.8 * S;
    bx.beginPath(); bx.arc(cx, cy, rg.r - rg.w * 0.5, 0, Math.PI * 2); bx.stroke();
  }

  // Clean central luminous porcelain medallion hub (ready for user's KPI percentage overlay!)
  bx.save();
  bx.filter = 'blur(' + Math.round(14 * S) + 'px)';
  bx.fillStyle = 'rgba(64, 78, 96, 0.10)';
  bx.beginPath(); bx.arc(cx + 6 * S, cy + 10 * S, outerR * 0.27, 0, Math.PI * 2); bx.fill();
  bx.restore();

  const hubG = bx.createLinearGradient(cx - outerR * 0.26, cy - outerR * 0.26, cx + outerR * 0.26, cy + outerR * 0.26);
  hubG.addColorStop(0.0, '#FFFFFF');
  hubG.addColorStop(1.0, '#F2EFE8');
  bx.fillStyle = hubG;
  bx.beginPath(); bx.arc(cx, cy, outerR * 0.27, 0, Math.PI * 2); bx.fill();
  bx.strokeStyle = 'rgba(208, 160, 56, 0.55)';
  bx.lineWidth = 2.4 * S;
  bx.beginPath(); bx.arc(cx, cy, outerR * 0.25, 0, Math.PI * 2); bx.stroke();

  // Architectural framing corner marks
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(42, 62, 86, 0.24)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) Crisp light archival micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 37189;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 212;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v - 2;
    gid.data[i + 3] = 4;
  }
  gx.putImageData(gid, 0, 0);

  // 3) Subtle glowing gold/emerald indicator beacon sprite
  const beaconGold = makeNodeSprite(Math.round(58 * S), [
    [0.00, 'rgba(255, 255, 255, 1.0)'],
    [0.32, 'rgba(255, 234, 168, 0.92)'],
    [0.65, 'rgba(220, 160, 54, 0.32)'],
    [1.00, 'rgba(220, 160, 54, 0.0)'],
  ]);

  window._kpiCache = { key, bgCanvas, grainCanvas: gc, cx, cy, outerR, rings, beaconGold };
  return window._kpiCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRadialKpiAssets(W, H, S);
  const { cx, cy, rings } = cache;

  // 1) Blit luminous crisp porcelain studio backdrop & static tracks
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw 4 dynamic jewel-tone KPI radial arcs with native ConicGradient metallic sheen!
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < rings.length; i++) {
    const rg = rings[i];
    // Smooth periodic start-angle glide + gentle breathing KPI arc span (exact 2*pi seamless loop!)
    const startAng = -Math.PI * 0.5 + rg.ph * 0.45 + Math.sin(phase + rg.ph) * 0.24 * rg.rotDir;
    const spanFrac = rg.baseSpan + Math.sin(phase + rg.ph * 1.3) * rg.ampSpan + Math.cos(phase * 2.0 + rg.ph) * 0.025;
    const endAng = startAng + spanFrac * Math.PI * 2.0;

    // A) Soft crisp directional elevation shadow directly beneath active ring arc
    ctx.strokeStyle = rg.glowCol;
    ctx.lineWidth = rg.w * 1.08;
    ctx.beginPath();
    ctx.arc(cx + 4 * S, cy + 9 * S, rg.r, startAng, endAng);
    ctx.stroke();

    // B) Rich vibrant jewel-tone active arc using native ConicGradient aligned to startAng!
    const cg = ctx.createConicGradient(startAng, cx, cy);
    cg.addColorStop(0.00, rg.cStart);
    cg.addColorStop(spanFrac * 0.52, rg.cMid);
    cg.addColorStop(Math.min(0.99, spanFrac), rg.cEnd);
    cg.addColorStop(1.00, rg.cStart);
    ctx.strokeStyle = cg;
    ctx.lineWidth = rg.w * 0.90;
    ctx.beginPath();
    ctx.arc(cx, cy, rg.r, startAng, endAng);
    ctx.stroke();

    // C) Razor-sharp luminous specular glass highlight filament gliding along inner-top rim of active arc!
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.lineWidth = 4.2 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, rg.r - rg.w * 0.22, startAng + 0.04, endAng - 0.04);
    ctx.stroke();

    // D) Precision white-and-gold glass end-cap jewel node at leading KPI tip
    const ex = cx + Math.cos(endAng) * rg.r;
    const ey = cy + Math.sin(endAng) * rg.r;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(ex, ey, rg.w * 0.30, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rg.capCol;
    ctx.lineWidth = 3.2 * S;
    ctx.beginPath(); ctx.arc(ex, ey, rg.w * 0.30, 0, Math.PI * 2); ctx.stroke();
  }

  // 3) Orbiting subtle brushed-gold precision indicator needle dot gliding smoothly around outer gauge track!
  const gaugeR = cache.outerR * 1.10;
  const gAng = -Math.PI * 0.5 + phase; // exact 1 clean clockwise revolution per loop!
  const gx = cx + Math.cos(gAng) * gaugeR;
  const gy = cy + Math.sin(gAng) * gaugeR;
  const bSz = cache.beaconGold.width;
  ctx.drawImage(cache.beaconGold, gx - bSz * 0.5, gy - bSz * 0.5, bSz, bSz);
  ctx.fillStyle = '#C98E26';
  ctx.beginPath(); ctx.arc(gx, gy, 7.5 * S, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(gx, gy, 3.2 * S, 0, Math.PI * 2); ctx.fill();

  // Subtle central breathing champagne-gold progress ring pulse inside hub
  const hubR = cache.outerR * 0.21;
  ctx.strokeStyle = 'rgba(14, 154, 134, 0.42)';
  ctx.lineWidth = 4.0 * S;
  ctx.beginPath();
  ctx.arc(cx, cy, hubR, -Math.PI * 0.5 + phase, -Math.PI * 0.5 + phase + Math.PI * 1.15);
  ctx.stroke();
  ctx.restore();

  // 4) Fine archival studio paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'kpi_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `kpi_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white business radial ring chart gold data vertical 4K.mp4'
      : 'Minimalist white business radial ring chart gold data 4K loop.mp4';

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
    const cropPath = path.join(outDir, `kpi_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.65);
    const cy = Math.round((height - ch) * 0.48);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
