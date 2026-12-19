import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_003 Concept 3: Luxury Private-Banking Financial Market Growth Chart & Precision Candlestick HUD
// - Deep Midnight Obsidian + Emerald-Mint / Brushed Champagne-Gold / Platinum palette (zero text -> 100% global!)
// - Fixed bullish macro trajectory channel + mathematically periodic modulo-24 streaming candlestick tape
//   -> continuous confident upward growth AND exact SSIM(f0, fN) = 1.000000 seamless infinite loop!
// - Native 1:1 256x256 matte obsidian micro-grain (zero 8-bit yuv420p dark gradient banding!)
// - Pre-baked glowing telemetry beacon sprite (fast ~80-95s local 4K render!)
const DRAW_SCRIPT = `
const PERIOD = 24;

function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function initFinanceAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._finCache && window._finCache.key === key) return window._finCache;

  // 1) Native 1:1 256x256 dark matte obsidian micro-grain (zero dark banding at 100% 4K zoom!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 91827;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v;
    gid.data[i + 3] = 4;
  }
  gx.putImageData(gid, 0, 0);

  // 2) Pre-baked luminous champagne anchor beacon sprite
  const bSz = Math.round(140 * S);
  const bc = document.createElement('canvas');
  bc.width = bSz; bc.height = bSz;
  const bx = bc.getContext('2d');
  const bm = bSz * 0.5;
  const bg1 = bx.createRadialGradient(bm, bm, 3 * S, bm, bm, 64 * S);
  bg1.addColorStop(0.0, 'rgba(255, 242, 206, 0.96)');
  bg1.addColorStop(0.16, 'rgba(234, 196, 114, 0.65)');
  bg1.addColorStop(0.45, 'rgba(218, 174, 88, 0.18)');
  bg1.addColorStop(1.0, 'rgba(218, 174, 88, 0)');
  bx.fillStyle = bg1;
  bx.beginPath(); bx.arc(bm, bm, 64 * S, 0, Math.PI * 2); bx.fill();
  bx.strokeStyle = 'rgba(244, 214, 148, 0.72)';
  bx.lineWidth = 2.0 * S;
  bx.beginPath(); bx.arc(bm, bm, 22 * S, 0, Math.PI * 2); bx.stroke();
  bx.fillStyle = '#FFF7E4';
  bx.beginPath(); bx.arc(bm, bm, 7.2 * S, 0, Math.PI * 2); bx.fill();

  // 3) Build exact PERIOD-24 periodic market series (oscillates cleanly so candle[k + 24] === candle[k]!)
  const closes = new Array(PERIOD);
  for (let i = 0; i < PERIOD; i++) {
    const a = (i / PERIOD) * Math.PI * 2;
    const v =
      Math.sin(a * 1.0 - 0.5) * 0.42 +
      Math.sin(a * 2.0 + 0.9) * 0.28 +
      Math.cos(a * 3.0 - 0.4) * 0.18 +
      Math.sin(a * 5.0 + 1.2) * 0.08;
    closes[i] = v;
  }

  const candles = new Array(PERIOD);
  for (let i = 0; i < PERIOD; i++) {
    const prev = closes[(i - 1 + PERIOD) % PERIOD];
    const curr = closes[i];
    const open = prev + (curr - prev) * 0.14;
    const close = curr;
    const bodyHi = Math.max(open, close);
    const bodyLo = Math.min(open, close);
    const wickUp = 0.09 + 0.16 * hash01((i + 1) * 19.3);
    const wickDn = 0.08 + 0.15 * hash01((i + 1) * 31.7);
    const vol = 0.26 + 0.74 * Math.min(1, Math.abs(close - open) * 2.1 + 0.35 * hash01((i + 1) * 43.1));
    candles[i] = {
      open,
      close,
      high: bodyHi + wickUp,
      low: bodyLo - wickDn,
      bull: close >= open,
      vol,
    };
  }

  // Smooth periodic moving averages (exact circular window average!)
  const maFast = new Array(PERIOD);
  const maSlow = new Array(PERIOD);
  for (let i = 0; i < PERIOD; i++) {
    let s3 = 0, s7 = 0;
    for (let k = -2; k <= 2; k++) s3 += closes[(i + k + PERIOD) % PERIOD] * (k === 0 ? 0.34 : Math.abs(k) === 1 ? 0.22 : 0.11);
    for (let k = -4; k <= 4; k++) s7 += closes[(i + k + PERIOD) % PERIOD];
    maFast[i] = s3;
    maSlow[i] = s7 / 9;
  }

  window._finCache = { key, grainCanvas: gc, beaconSprite: bc, candles, maFast, maSlow };
  return window._finCache;
}

// Smooth circular Catmull-Rom interpolation across PERIOD-24 arrays
function samplePeriodic(arr, idxFloat) {
  const n = arr.length;
  let f = idxFloat % n;
  if (f < 0) f += n;
  const i1 = Math.floor(f);
  const t = f - i1;
  const p0 = arr[(i1 - 1 + n) % n];
  const p1 = arr[i1 % n];
  const p2 = arr[(i1 + 1) % n];
  const p3 = arr[(i1 + 2) % n];
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initFinanceAssets(W, H, S);

  // 1) Deep Midnight Obsidian Slate Canvas + Subtle Luxury Emerald/Gold Ambient Backlight
  const bg = ctx.createRadialGradient(
    W * (isPortrait ? 0.56 : 0.68), H * (isPortrait ? 0.56 : 0.48), 40 * S,
    W * 0.50, H * 0.52, Math.hypot(W, H) * 0.72
  );
  bg.addColorStop(0.0, '#121B2B');
  bg.addColorStop(0.35, '#0B111C');
  bg.addColorStop(0.72, '#070B12');
  bg.addColorStop(1.0, '#04060A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle emerald-champagne executive glow behind active bullish summit zone
  const glowX = W * (isPortrait ? 0.68 : 0.74);
  const glowY = H * (isPortrait ? 0.48 : 0.44);
  const glow = ctx.createRadialGradient(glowX, glowY, 10 * S, glowX, glowY, (isPortrait ? 860 : 1080) * S);
  glow.addColorStop(0.0, 'rgba(46, 196, 146, 0.105)');
  glow.addColorStop(0.36, 'rgba(218, 178, 92, 0.055)');
  glow.addColorStop(0.76, 'rgba(18, 34, 52, 0.015)');
  glow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 2) Chart Viewport Geometry (generous clean upper copy-space for fintech logos & headlines!)
  const padL = W * (isPortrait ? 0.075 : 0.068);
  const padR = W * (isPortrait ? 0.095 : 0.082);
  const chartTop = H * (isPortrait ? 0.28 : 0.25);
  const chartBot = H * (isPortrait ? 0.87 : 0.86);
  const volTop = H * (isPortrait ? 0.76 : 0.74);
  const chartW = W - padL - padR;
  const chartH = chartBot - chartTop;

  // Architectural coordinate grid (zero text/currency -> 100% international commercial usability!)
  const hLines = isPortrait ? 7 : 6;
  ctx.save();
  for (let i = 0; i <= hLines; i++) {
    const gy = chartTop + (chartH * i) / hLines;
    ctx.strokeStyle = i === hLines ? 'rgba(194, 210, 232, 0.24)' : 'rgba(168, 188, 216, 0.085)';
    ctx.lineWidth = (i === hLines ? 1.8 : 1.2) * S;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(W - padR, gy);
    ctx.stroke();

    // Right-margin Swiss calibration ruler ticks (major + minor)
    ctx.strokeStyle = 'rgba(218, 188, 122, 0.34)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(W - padR + 10 * S, gy);
    ctx.lineTo(W - padR + 28 * S, gy);
    ctx.stroke();
    if (i < hLines) {
      const midY = gy + chartH / (hLines * 2);
      ctx.strokeStyle = 'rgba(168, 188, 216, 0.16)';
      ctx.lineWidth = 1.2 * S;
      ctx.beginPath();
      ctx.moveTo(W - padR + 10 * S, midY);
      ctx.lineTo(W - padR + 20 * S, midY);
      ctx.stroke();
    }
  }

  // Smoothly scrolling vertical time grid lines (synchronized with exact PERIOD-24 candle scroll!)
  const visibleCandles = isPortrait ? 20 : 34;
  const stepX = chartW / visibleCandles;
  const scrollCandles = PERIOD; // exact 1 full period = 24 candles per 10s loop -> SSIM = 1.000000!
  const worldShift = u * scrollCandles;
  const intShift = Math.floor(worldShift);
  const fracShift = worldShift - intShift;

  ctx.strokeStyle = 'rgba(168, 188, 216, 0.065)';
  ctx.lineWidth = 1.1 * S;
  const gridEvery = isPortrait ? 4 : 6;
  for (let i = -1; i <= visibleCandles + 2; i++) {
    const worldIdx = i + intShift;
    if (((worldIdx % gridEvery) + gridEvery) % gridEvery !== 0) continue;
    const gx = padL + (i - fracShift) * stepX;
    if (gx < padL || gx > W - padR) continue;
    ctx.beginPath();
    ctx.moveTo(gx, chartTop);
    ctx.lineTo(gx, chartBot);
    ctx.stroke();
  }
  ctx.restore();

  // Fixed bullish macro channel in screen space (confident left->right upward growth curve!)
  function macroTrendY(xPos) {
    const xn = Math.max(0, Math.min(1, (xPos - padL) / chartW));
    // Elegant slightly convex institutional growth trajectory
    const easeUp = Math.pow(xn, 0.92);
    const yStart = chartTop + chartH * (isPortrait ? 0.66 : 0.67);
    const yEnd = chartTop + chartH * (isPortrait ? 0.25 : 0.24);
    return yStart + (yEnd - yStart) * easeUp;
  }

  const ampY = chartH * (isPortrait ? 0.165 : 0.175);

  // Clip streaming market layers cleanly inside the chart frame
  ctx.save();
  ctx.beginPath();
  ctx.rect(padL, chartTop - 24 * S, chartW, chartH + 26 * S);
  ctx.clip();

  // 3) Subtle Volume Histogram Bars along bottom baseline
  const volMaxH = chartBot - volTop;
  const barW = Math.max(4 * S, stepX * 0.42);
  for (let i = -1; i <= visibleCandles + 2; i++) {
    const cx = padL + (i - fracShift) * stepX;
    if (cx < padL - stepX || cx > W - padR + stepX) continue;
    const wi = ((i + intShift) % PERIOD + PERIOD) % PERIOD;
    const cd = cache.candles[wi];
    const vh = cd.vol * volMaxH * 0.72;
    const edgeFade = Math.min(1, Math.min((cx - padL) / (stepX * 2.2), (W - padR - cx) / (stepX * 2.2)));
    if (edgeFade <= 0) continue;
    ctx.fillStyle = cd.bull
      ? 'rgba(46, 204, 152, ' + (0.14 * edgeFade).toFixed(4) + ')'
      : 'rgba(216, 118, 108, ' + (0.11 * edgeFade).toFixed(4) + ')';
    ctx.fillRect(cx - barW * 0.5, chartBot - vh, barW, vh);
  }

  // 4) Luminous Area Fill Under Primary Champagne Trend Ribbon (sampled smoothly across chartW)
  const curveSteps = isPortrait ? 140 : 220;
  const fastPts = new Array(curveSteps + 1);
  const slowPts = new Array(curveSteps + 1);
  for (let s = 0; s <= curveSteps; s++) {
    const fracX = s / curveSteps;
    const px = padL + fracX * chartW;
    const worldF = fracX * visibleCandles + worldShift;
    const base = macroTrendY(px);
    fastPts[s] = { x: px, y: base - samplePeriodic(cache.maFast, worldF) * ampY };
    slowPts[s] = { x: px, y: base - samplePeriodic(cache.maSlow, worldF) * ampY * 0.85 + 28 * S };
  }

  const areaGrad = ctx.createLinearGradient(0, chartTop + chartH * 0.12, 0, chartBot);
  areaGrad.addColorStop(0.0, 'rgba(232, 194, 112, 0.20)');
  areaGrad.addColorStop(0.45, 'rgba(44, 198, 148, 0.08)');
  areaGrad.addColorStop(0.85, 'rgba(18, 42, 58, 0.015)');
  areaGrad.addColorStop(1.0, 'rgba(8, 12, 20, 0.0)');
  ctx.fillStyle = areaGrad;
  ctx.beginPath();
  ctx.moveTo(fastPts[0].x, chartBot);
  for (let s = 0; s <= curveSteps; s++) ctx.lineTo(fastPts[s].x, fastPts[s].y);
  ctx.lineTo(fastPts[curveSteps].x, chartBot);
  ctx.closePath();
  ctx.fill();

  // 5) Precision Institutional Candlesticks (crisp glass bodies + razor wicks)
  const candleW = Math.max(8 * S, stepX * 0.44);
  for (let i = -1; i <= visibleCandles + 2; i++) {
    const cx = padL + (i - fracShift) * stepX;
    if (cx < padL - stepX || cx > W - padR + stepX) continue;
    const wi = ((i + intShift) % PERIOD + PERIOD) % PERIOD;
    const cd = cache.candles[wi];
    const base = macroTrendY(cx);
    const yOpen = base - cd.open * ampY;
    const yClose = base - cd.close * ampY;
    const yHigh = base - cd.high * ampY;
    const yLow = base - cd.low * ampY;
    const edgeFade = Math.min(1, Math.min((cx - padL) / (stepX * 2.0), (W - padR - cx) / (stepX * 2.0)));
    if (edgeFade <= 0.01) continue;

    // Wick
    ctx.strokeStyle = cd.bull
      ? 'rgba(72, 224, 174, ' + (0.62 * edgeFade).toFixed(4) + ')'
      : 'rgba(224, 130, 118, ' + (0.56 * edgeFade).toFixed(4) + ')';
    ctx.lineWidth = 2.1 * S;
    ctx.beginPath();
    ctx.moveTo(cx, yHigh);
    ctx.lineTo(cx, yLow);
    ctx.stroke();

    // Body (translucent tinted glass + crisp hairline border)
    const topY = Math.min(yOpen, yClose);
    const bodyH = Math.max(6 * S, Math.abs(yClose - yOpen));
    ctx.fillStyle = cd.bull
      ? 'rgba(42, 206, 152, ' + (0.42 * edgeFade).toFixed(4) + ')'
      : 'rgba(216, 112, 102, ' + (0.36 * edgeFade).toFixed(4) + ')';
    ctx.strokeStyle = cd.bull
      ? 'rgba(116, 242, 200, ' + (0.86 * edgeFade).toFixed(4) + ')'
      : 'rgba(238, 154, 144, ' + (0.78 * edgeFade).toFixed(4) + ')';
    ctx.lineWidth = 1.6 * S;
    ctx.fillRect(cx - candleW * 0.5, topY, candleW, bodyH);
    ctx.strokeRect(cx - candleW * 0.5, topY, candleW, bodyH);
  }

  // 6) Secondary Cool Platinum Signal Curve (EMA Slow)
  ctx.strokeStyle = 'rgba(164, 188, 218, 0.48)';
  ctx.lineWidth = 2.6 * S;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    if (s === 0) ctx.moveTo(slowPts[s].x, slowPts[s].y);
    else ctx.lineTo(slowPts[s].x, slowPts[s].y);
  }
  ctx.stroke();

  // 7) Primary Brushed Champagne-Gold Moving Average Ribbon (soft halo + razor-sharp metallic core!)
  ctx.strokeStyle = 'rgba(238, 198, 114, 0.24)';
  ctx.lineWidth = 11.5 * S;
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    if (s === 0) ctx.moveTo(fastPts[s].x, fastPts[s].y);
    else ctx.lineTo(fastPts[s].x, fastPts[s].y);
  }
  ctx.stroke();

  const ribbonGrad = ctx.createLinearGradient(padL, 0, W - padR, 0);
  ribbonGrad.addColorStop(0.0, 'rgba(214, 174, 96, 0.55)');
  ribbonGrad.addColorStop(0.45, 'rgba(242, 208, 134, 0.96)');
  ribbonGrad.addColorStop(0.78, 'rgba(255, 236, 184, 1.0)');
  ribbonGrad.addColorStop(1.0, 'rgba(116, 240, 198, 0.92)');
  ctx.strokeStyle = ribbonGrad;
  ctx.lineWidth = 4.2 * S;
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    if (s === 0) ctx.moveTo(fastPts[s].x, fastPts[s].y);
    else ctx.lineTo(fastPts[s].x, fastPts[s].y);
  }
  ctx.stroke();

  // 8) Active Live Telemetry Scanner Reticle riding the Primary Curve (gentle periodic sweep!)
  const scanFrac = 0.72 + 0.06 * Math.sin(phase);
  const scanIdx = Math.round(scanFrac * curveSteps);
  const sp = fastPts[scanIdx];

  // Subtle vertical & horizontal telemetry hairlines through anchor point
  const vLineGrad = ctx.createLinearGradient(0, chartTop, 0, chartBot);
  vLineGrad.addColorStop(0.0, 'rgba(244, 214, 148, 0)');
  vLineGrad.addColorStop(0.35, 'rgba(244, 214, 148, 0.28)');
  vLineGrad.addColorStop(0.85, 'rgba(244, 214, 148, 0.14)');
  vLineGrad.addColorStop(1.0, 'rgba(244, 214, 148, 0)');
  ctx.strokeStyle = vLineGrad;
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(sp.x, chartTop);
  ctx.lineTo(sp.x, chartBot);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([8 * S, 8 * S]);
  ctx.strokeStyle = 'rgba(244, 214, 148, 0.24)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(padL, sp.y);
  ctx.lineTo(W - padR, sp.y);
  ctx.stroke();
  ctx.restore();

  // Draw pre-baked glowing champagne anchor beacon
  const bSz = cache.beaconSprite.width * (0.94 + 0.10 * Math.cos(phase * 2));
  ctx.drawImage(cache.beaconSprite, sp.x - bSz * 0.5, sp.y - bSz * 0.5, bSz, bSz);
  ctx.restore();

  // Active level pointer notch on right calibration axis
  ctx.fillStyle = '#F2D28B';
  ctx.beginPath();
  ctx.moveTo(W - padR + 8 * S, sp.y);
  ctx.lineTo(W - padR + 24 * S, sp.y - 7 * S);
  ctx.lineTo(W - padR + 24 * S, sp.y + 7 * S);
  ctx.closePath();
  ctx.fill();

  // 9) Architectural Minimal Corner Registration Marks (quiet HUD frame)
  const mPad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  ctx.strokeStyle = 'rgba(218, 188, 122, 0.28)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  ctx.moveTo(mPad, mPad + brk); ctx.lineTo(mPad, mPad); ctx.lineTo(mPad + brk, mPad);
  ctx.moveTo(W - mPad - brk, mPad); ctx.lineTo(W - mPad, mPad); ctx.lineTo(W - mPad, mPad + brk);
  ctx.moveTo(mPad, H - mPad - brk); ctx.lineTo(mPad, H - mPad); ctx.lineTo(mPad + brk, H - mPad);
  ctx.moveTo(W - mPad - brk, H - mPad); ctx.lineTo(W - mPad, H - mPad); ctx.lineTo(W - mPad, H - mPad - brk);
  ctx.stroke();

  // 10) Native 1:1 256x256 dark obsidian micro-grain (zero banding!)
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
    ? path.join(STUDIO_DIR, 'renders', 'finance_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `finance_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist luxury financial market growth chart candles vertical 4K.mp4'
      : 'Minimalist luxury financial market growth chart candles dark 4K loop.mp4';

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
    const cropPath = path.join(outDir, `finance_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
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

