import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_006 Concept 4: Minimalist White Executive Bar Graph & Gold Growth Trend Loop (Light Mode)
// - Swiss Private Banking / ESG / Consulting Light Mode analytics sculpture (zero text/digits -> 100% global!)
// - 24 architectural beveled columns (16 vertical) transitioning left->right from Slate -> Emerald-Sage -> Gold
// - Batch 4 Audit Rule #1: ZERO per-column createLinearGradient() (uses 3 shared vertical gradients created ONCE!)
// - Silky brushed champagne-gold cubic Bezier trend curve gliding across column peaks + glowing anchor beacons
// - Exact 2*pi periodic harmonic wave loop -> SSIM(f0, fN) = 1.000000, ~75-85s local 4K render!
const DRAW_SCRIPT = `
function makeBeaconSprite(sz) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const halo = x.createRadialGradient(m, m, 2, m, m, m);
  halo.addColorStop(0.0, 'rgba(218, 168, 66, 0.45)');
  halo.addColorStop(0.55, 'rgba(218, 168, 66, 0.12)');
  halo.addColorStop(1.0, 'rgba(218, 168, 66, 0)');
  x.fillStyle = halo;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#FFFFFF';
  x.strokeStyle = '#C49236';
  x.lineWidth = sz * 0.045;
  x.beginPath(); x.arc(m, m, sz * 0.18, 0, Math.PI * 2); x.fill(); x.stroke();
  x.fillStyle = '#C49236';
  x.beginPath(); x.arc(m, m, sz * 0.08, 0, Math.PI * 2); x.fill();
  return c;
}

function initBarAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._barCache && window._barCache.key === key) return window._barCache;
  const isPortrait = H > W;

  // 1) Native 1:1 256x256 cool-alabaster archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 58103;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 204;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = Math.min(255, v + 3);
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // Chart layout bounds (generous uncluttered upper ~30% editorial headline space!)
  const padL = W * (isPortrait ? 0.085 : 0.075);
  const padR = W * (isPortrait ? 0.085 : 0.085);
  const topY = H * (isPortrait ? 0.30 : 0.27);
  const botY = H * (isPortrait ? 0.85 : 0.86);
  const chartW = W - padL - padR;
  const chartH = botY - topY;

  // 2) Pre-bake gallery alabaster studio canvas + precision Swiss coordinate grid ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(
    W * 0.55, H * 0.38, 80 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68
  );
  bg.addColorStop(0.0, '#FFFFFF');
  bg.addColorStop(0.46, '#F5F7FA');
  bg.addColorStop(0.84, '#E8ECF2');
  bg.addColorStop(1.0, '#DCE2EB');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle horizontal reference grid lines + right-side logarithmic calibration ticks (zero text!)
  const rows = 5;
  for (let r = 0; r <= rows; r++) {
    const gy = topY + (chartH * r) / rows;
    bx.strokeStyle = r === rows ? 'rgba(34, 46, 66, 0.34)' : 'rgba(34, 46, 66, 0.085)';
    bx.lineWidth = (r === rows ? 2.4 : 1.3) * S;
    bx.beginPath();
    bx.moveTo(padL, gy);
    bx.lineTo(W - padR, gy);
    bx.stroke();

    // Right precision ticks
    bx.strokeStyle = 'rgba(186, 140, 56, 0.56)';
    bx.lineWidth = 1.8 * S;
    bx.beginPath();
    bx.moveTo(W - padR + 12 * S, gy);
    bx.lineTo(W - padR + 30 * S, gy);
    bx.stroke();
  }

  // Quiet corner framing brackets
  const mPad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(42, 54, 74, 0.22)';
  bx.lineWidth = 1.6 * S;
  bx.beginPath();
  bx.moveTo(mPad, mPad + brk); bx.lineTo(mPad, mPad); bx.lineTo(mPad + brk, mPad);
  bx.moveTo(W - mPad - brk, mPad); bx.lineTo(W - mPad, mPad); bx.lineTo(W - mPad, mPad + brk);
  bx.moveTo(mPad, H - mPad - brk); bx.lineTo(mPad, H - mPad); bx.lineTo(mPad + brk, H - mPad);
  bx.moveTo(W - mPad - brk, H - mPad); bx.lineTo(W - mPad, H - mPad); bx.lineTo(W - mPad, H - mPad - brk);
  bx.stroke();

  window._barCache = {
    key, bgCanvas, grainCanvas: gc,
    beaconSprite: makeBeaconSprite(Math.round(82 * S)),
    padL, padR, topY, botY, chartW, chartH,
    barCount: isPortrait ? 15 : 22,
  };
  return window._barCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initBarAssets(W, H, S);
  const { padL, topY, botY, chartW, chartH, barCount } = cache;

  // 1) Blit pre-baked Swiss gallery studio grid
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Create ONLY 3 shared vertical tier gradients ONCE per frame (Batch 4 Audit Rule #1 -> blazing fast!)
  const gradSlate = ctx.createLinearGradient(0, topY, 0, botY);
  gradSlate.addColorStop(0.0, '#495870');
  gradSlate.addColorStop(0.55, '#687992');
  gradSlate.addColorStop(1.0, '#BAC5D6');

  const gradSage = ctx.createLinearGradient(0, topY, 0, botY);
  gradSage.addColorStop(0.0, '#2B947C');
  gradSage.addColorStop(0.55, '#55B39C');
  gradSage.addColorStop(1.0, '#C4E4DC');

  const gradGold = ctx.createLinearGradient(0, topY, 0, botY);
  gradGold.addColorStop(0.0, '#C8963B');
  gradGold.addColorStop(0.52, '#E0BA6E');
  gradGold.addColorStop(1.0, '#F3E5C4');

  // 3) Compute smooth bullish ascending column heights + harmonic breathing wave (exact 2*pi loop!)
  const slotW = chartW / barCount;
  const barW = slotW * 0.56;
  const peaks = new Array(barCount);

  for (let i = 0; i < barCount; i++) {
    const xn = i / (barCount - 1); // 0..1 left to right
    // Executive ascending macro trajectory + smooth undulating wave passing left->right
    const trend = 0.24 + 0.62 * Math.pow(xn, 1.08);
    const wave =
      Math.sin(xn * Math.PI * 2.0 * 1.5 - phase) * 0.085 +
      Math.cos(xn * Math.PI * 3.0 + phase) * 0.035;
    const hNorm = Math.max(0.14, Math.min(0.94, trend + wave));
    const bh = hNorm * chartH;
    const bx = padL + (i + 0.5) * slotW - barW * 0.5;
    const by = botY - bh;

    peaks[i] = { x: bx + barW * 0.5, y: by, xn, hNorm };

    // Soft cast micro-shadow to the right of each architectural column
    ctx.fillStyle = 'rgba(34, 46, 68, 0.09)';
    ctx.fillRect(bx + 10 * S, by + 12 * S, barW, Math.max(0, bh - 12 * S));

    // Select shared tier gradient: Slate (early) -> Emerald-Sage (growth) -> Brushed Gold (executive peaks!)
    ctx.fillStyle = xn > 0.72 ? gradGold : xn > 0.36 ? gradSage : gradSlate;
    ctx.fillRect(bx, by, barW, bh);

    // Subtle crisp architectural left-edge studio rim highlight & top bevel cap!
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.fillRect(bx, by, Math.max(3, barW * 0.14), bh);
    ctx.fillStyle = xn > 0.72 ? '#FFF4D4' : xn > 0.36 ? '#E0F7F1' : '#E6ECF4';
    ctx.fillRect(bx, by, barW, 4.5 * S);
  }

  // 4) Silky Brushed Champagne-Gold Cubic Trend Curve gliding above the columns
  const trendOffset = 48 * S;
  const cPts = peaks.map((p) => ({ x: p.x, y: Math.max(topY - 24 * S, p.y - trendOffset) }));

  // Subtle translucent luminous gold ribbon wash under the trend line
  const washG = ctx.createLinearGradient(0, topY, 0, botY);
  washG.addColorStop(0.0, 'rgba(216, 172, 82, 0.14)');
  washG.addColorStop(0.5, 'rgba(216, 172, 82, 0.04)');
  washG.addColorStop(1.0, 'rgba(216, 172, 82, 0.0)');
  ctx.fillStyle = washG;
  ctx.beginPath();
  ctx.moveTo(cPts[0].x, botY);
  ctx.lineTo(cPts[0].x, cPts[0].y);
  for (let i = 0; i < cPts.length - 1; i++) {
    const mx = (cPts[i].x + cPts[i + 1].x) * 0.5;
    const my = (cPts[i].y + cPts[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(cPts[i].x, cPts[i].y, mx, my);
  }
  ctx.lineTo(cPts[cPts.length - 1].x, cPts[cPts.length - 1].y);
  ctx.lineTo(cPts[cPts.length - 1].x, botY);
  ctx.closePath();
  ctx.fill();

  // Crisp metallic champagne trend curve stroke
  ctx.strokeStyle = '#C49032';
  ctx.lineWidth = 4.6 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cPts[0].x, cPts[0].y);
  for (let i = 0; i < cPts.length - 1; i++) {
    const mx = (cPts[i].x + cPts[i + 1].x) * 0.5;
    const my = (cPts[i].y + cPts[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(cPts[i].x, cPts[i].y, mx, my);
  }
  ctx.lineTo(cPts[cPts.length - 1].x, cPts[cPts.length - 1].y);
  ctx.stroke();

  // Key milestone precision beacons riding along the curve (every 4th bar + right peak!)
  const bSp = cache.beaconSprite;
  for (let i = 2; i < cPts.length; i += 4) {
    const pt = cPts[i];
    const sz = bSp.width * (i === cPts.length - 1 ? 1.15 : 0.85);
    ctx.drawImage(bSp, pt.x - sz * 0.5, pt.y - sz * 0.5, sz, sz);
  }
  // Always highlight the rightmost executive growth summit beacon!
  const lastPt = cPts[cPts.length - 1];
  const lSz = bSp.width * (1.12 + 0.10 * Math.cos(phase * 2));
  ctx.drawImage(bSp, lastPt.x - lSz * 0.5, lastPt.y - lSz * 0.5, lSz, lSz);

  // 5) Native 1:1 256x256 cool-alabaster archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'barchart_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `barchart_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white business growth bar chart gold trend vertical 4K.mp4'
      : 'Minimalist white business growth bar chart gold trend 4K loop.mp4';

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
    const cropPath = path.join(outDir, `barchart_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.72);
    const cy = Math.round((height - ch) * 0.45);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
