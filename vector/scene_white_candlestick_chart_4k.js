import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_009 Concept 4: Minimalist Crisp White Fintech Stock Market Candlestick Chart & Moving Average Splines 4K Loop
// - High-RPM evergreen Finance / Trading / Investing / Wealth-Management commercial bestseller (Cat 3: Business, Light Mode)
// - Bright luminous gallery porcelain backdrop (#FDFEFE -> #EEF2F7) with crisp slate drafting grid & right-axis ticks
// - Smooth continuously scrolling Japanese OHLC candlesticks: vivid jewel emerald (#06A672 -> #14DC98) bullish candles
//   and vivid coral-ruby (#E02D50 -> #FF5A78) bearish candles with razor-sharp thin wicks + baseline volume histogram!
// - Overlaid with silky brushed champagne-gold EMA spline (#D9941A) + electric sapphire MA spline (#1D6BE0)
//   + live horizontal dashed price laser & pulsing emerald price-tracker beacon!
// - Zero fake tickers/numbers (100% globally reusable!) + exact cyclic periodic scroll -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeBeaconSprite(sz, stops) {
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

function initCandleAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._candleCache && window._candleCache.key === key) return window._candleCache;
  const isPortrait = H > W;

  // Editorial chart safe zone: crisp top copy-space (20% on 16:9, 31% on 9:16) for headlines/KPI titles!
  const left = (isPortrait ? 130 : 210) * S;
  const right = W - (isPortrait ? 150 : 240) * S;
  const top = H * (isPortrait ? 0.31 : 0.20);
  const bot = H * (isPortrait ? 0.82 : 0.85);
  const plotW = right - left;
  const plotH = bot - top;
  const volTop = bot - plotH * 0.19;
  const priceTop = top + plotH * 0.06;
  const priceBot = bot - plotH * 0.24;
  const priceH = priceBot - priceTop;

  // Periodic cyclic candle dataset (scrolls exactly N_PERIOD candles per 10s loop -> exact SSIM = 1.000000!)
  const N = isPortrait ? 16 : 20;
  const visibleSlots = isPortrait ? 13.5 : 22.5;
  const slotW = plotW / visibleSlots;
  const bodyW = slotW * 0.54;

  // Build organic multi-harmonic cyclic market price curve P[0..N-1] (P wraps cleanly modulo N!)
  const closeArr = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2.0;
    const raw = 0.50
      + 0.23 * Math.sin(t - 0.55)
      + 0.115 * Math.cos(t * 2.0 + 0.45)
      + 0.075 * Math.sin(t * 3.0 + 1.25)
      + 0.048 * Math.cos(t * 5.0 - 0.70);
    closeArr[i] = Math.max(0.10, Math.min(0.92, raw));
  }

  const candles = [];
  for (let i = 0; i < N; i++) {
    const prevC = closeArr[(i - 1 + N) % N];
    const c = closeArr[i];
    // Slight realistic micro-gap on open while keeping continuous market flow
    const open = prevC + (hash01(i * 19.3 + 4.1) - 0.5) * 0.014;
    let close = c;
    // Ensure every candle has legible crisp architectural body height (no invisible hairline dojis)
    if (Math.abs(close - open) < 0.026) {
      close = open + (close >= open ? 0.032 : -0.032);
    }
    const bull = close >= open;
    const hi = Math.min(0.97, Math.max(open, close) + 0.030 + 0.068 * hash01(i * 31.7 + 2.3));
    const lo = Math.max(0.03, Math.min(open, close) - 0.030 - 0.068 * hash01(i * 43.1 + 7.9));
    const vol = 0.28 + 0.72 * Math.min(1, Math.abs(close - open) * 4.5 + 0.35 * hash01(i * 59.3));
    candles.push({ open, close, hi, lo, bull, vol, mid: (open + close) * 0.5 });
  }

  // Compute smooth cyclic moving average values (fast gold EMA-5 & steady sapphire MA-9)
  const maFast = new Float32Array(N);
  const maSlow = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let s1 = 0, w1 = 0;
    for (let k = -2; k <= 2; k++) {
      const wt = 3 - Math.abs(k);
      s1 += candles[(i + k + N) % N].mid * wt; w1 += wt;
    }
    maFast[i] = s1 / w1;

    let s2 = 0, w2 = 0;
    for (let k = -4; k <= 4; k++) {
      const wt = 5 - Math.abs(k);
      s2 += candles[(i + k + N) % N].mid * wt; w2 += wt;
    }
    maSlow[i] = s2 / w2;
  }

  // 1) Pre-bake luminous crisp porcelain studio backdrop + Swiss financial grid + axis ticks ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Bright luminous gallery porcelain-white gradient (ultra crisp, ZERO dullness!)
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.00, '#FDFEFE');
  bg.addColorStop(0.55, '#F6F8FB');
  bg.addColorStop(1.00, '#EBEEF4');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle top-left studio keylight luminance lift
  const lift = bx.createRadialGradient(W * 0.25, H * 0.22, 40 * S, W * 0.42, H * 0.45, Math.hypot(W, H) * 0.72);
  lift.addColorStop(0.00, 'rgba(255, 255, 255, 0.92)');
  lift.addColorStop(0.55, 'rgba(255, 255, 255, 0.25)');
  lift.addColorStop(1.00, 'rgba(224, 232, 244, 0.00)');
  bx.fillStyle = lift;
  bx.fillRect(0, 0, W, H);

  // Clean subtle elevated glass chart stage panel behind plotting zone
  bx.save();
  bx.filter = 'blur(' + Math.round(28 * S) + 'px)';
  bx.fillStyle = 'rgba(42, 66, 98, 0.065)';
  bx.fillRect(left - 24 * S, top - 14 * S, plotW + 64 * S, plotH + 46 * S);
  bx.restore();

  const cardG = bx.createLinearGradient(left, top, left, bot);
  cardG.addColorStop(0.00, '#FFFFFF');
  cardG.addColorStop(1.00, '#FAFBFD');
  bx.fillStyle = cardG;
  bx.fillRect(left - 24 * S, top - 20 * S, plotW + 58 * S, plotH + 38 * S);
  bx.strokeStyle = 'rgba(42, 66, 98, 0.10)';
  bx.lineWidth = 1.6 * S;
  bx.strokeRect(left - 24 * S, top - 20 * S, plotW + 58 * S, plotH + 38 * S);

  // Crisp horizontal price grid lines + right-axis institutional scale ticks (zero fake numbers!)
  const hLines = isPortrait ? 8 : 6;
  bx.strokeStyle = 'rgba(42, 66, 98, 0.115)';
  bx.lineWidth = 1.35 * S;
  bx.beginPath();
  for (let i = 0; i <= hLines; i++) {
    const y = priceTop + (i / hLines) * priceH;
    bx.moveTo(left, y); bx.lineTo(right, y);
  }
  bx.stroke();

  // Right price-axis rail & crisp precision ruler notches
  bx.strokeStyle = 'rgba(42, 66, 98, 0.30)';
  bx.lineWidth = 2.0 * S;
  bx.beginPath();
  bx.moveTo(right, top); bx.lineTo(right, bot);
  bx.moveTo(left, bot); bx.lineTo(right, bot);
  for (let i = 0; i <= hLines * 2; i++) {
    const y = priceTop + (i / (hLines * 2)) * priceH;
    const tl = i % 2 === 0 ? 20 * S : 10 * S;
    bx.moveTo(right, y); bx.lineTo(right + tl, y);
  }
  bx.stroke();

  // Subtle horizontal divider separating candlesticks from baseline volume histogram
  bx.strokeStyle = 'rgba(42, 66, 98, 0.11)';
  bx.lineWidth = 1.2 * S;
  bx.beginPath(); bx.moveTo(left, volTop - 12 * S); bx.lineTo(right, volTop - 12 * S); bx.stroke();

  // Crisp editorial corner framing brackets
  const pad = (isPortrait ? 76 : 84) * S;
  const brk = 30 * S;
  bx.strokeStyle = 'rgba(42, 66, 98, 0.22)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) Glowing emerald & champagne-gold live price beacon sprites
  const beaconEmerald = makeBeaconSprite(Math.round(78 * S), [
    [0.00, 'rgba(255, 255, 255, 1.00)'],
    [0.24, 'rgba(22, 232, 162, 0.94)'],
    [0.54, 'rgba(6, 178, 122, 0.34)'],
    [1.00, 'rgba(6, 178, 122, 0.00)'],
  ]);

  // 3) Crisp light studio micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 52917;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 216;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v - 1;
    gid.data[i + 3] = 4;
  }
  gx.putImageData(gid, 0, 0);

  // Reusable smooth horizontal candle-body gradients (zero inner-loop allocations -> blazing speed!)
  const bullGrad = bx.createLinearGradient(0, priceTop, 0, priceBot);
  bullGrad.addColorStop(0.00, '#16DF9C');
  bullGrad.addColorStop(0.55, '#07B47C');
  bullGrad.addColorStop(1.00, '#048A5E');

  const bearGrad = bx.createLinearGradient(0, priceTop, 0, priceBot);
  bearGrad.addColorStop(0.00, '#FF627E');
  bearGrad.addColorStop(0.55, '#E63354');
  bearGrad.addColorStop(1.00, '#BF1E3E');

  const emaRibbonG = bx.createLinearGradient(0, priceTop, 0, volTop);
  emaRibbonG.addColorStop(0.00, 'rgba(218, 152, 28, 0.14)');
  emaRibbonG.addColorStop(0.68, 'rgba(28, 198, 142, 0.05)');
  emaRibbonG.addColorStop(1.00, 'rgba(28, 198, 142, 0.00)');

  window._candleCache = {
    key, bgCanvas, grainCanvas: gc, left, right, top, bot, plotW, plotH,
    volTop, priceTop, priceBot, priceH, N, visibleSlots, slotW, bodyW,
    candles, maFast, maSlow, beaconEmerald, bullGrad, bearGrad, emaRibbonG,
  };
  return window._candleCache;
}

// Evaluate smooth Catmull-Rom spline over cyclic array arr[0..N-1] at real index t
function evalCyclicSpline(arr, t) {
  const N = arr.length;
  const i1 = ((Math.floor(t) % N) + N) % N;
  const f = t - Math.floor(t);
  const p0 = arr[(i1 - 1 + N) % N];
  const p1 = arr[i1];
  const p2 = arr[(i1 + 1) % N];
  const p3 = arr[(i1 + 2) % N];
  const f2 = f * f, f3 = f2 * f;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * f +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * f2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * f3
  );
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initCandleAssets(W, H, S);
  const {
    left, right, top, bot, plotW, volTop, priceTop, priceBot, priceH,
    N, visibleSlots, slotW, bodyW, candles, maFast, maSlow,
  } = cache;

  const yOf = (val) => priceBot - val * priceH;

  // Exact cyclic scroll: advances exactly N candles across 10s loop -> SSIM(f0, f240) = 1.000000!
  const scrollCandles = u * N;
  const startIdx = Math.floor(scrollCandles) - 1;
  const endIdx = Math.ceil(scrollCandles + visibleSlots) + 1;

  // 1) Blit luminous porcelain studio backdrop & chart stage
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // Clip strictly to chart viewport stage
  ctx.save();
  ctx.beginPath();
  ctx.rect(left, top - 16 * S, plotW, bot - top + 18 * S);
  ctx.clip();

  // 2) Scrolling vertical precision time-grid lines synchronized with every 4th candle
  ctx.strokeStyle = 'rgba(42, 66, 98, 0.105)';
  ctx.lineWidth = 1.3 * S;
  ctx.beginPath();
  for (let idx = startIdx; idx <= endIdx; idx++) {
    if (((idx % 4) + 4) % 4 !== 0) continue;
    const cx = left + (idx - scrollCandles + 0.5) * slotW;
    ctx.moveTo(cx, top); ctx.lineTo(cx, bot);
  }
  ctx.stroke();

  // 3) Soft luminous champagne-gold EMA area ribbon wash underneath trend line
  const curveSteps = 160;
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    const frac = s / curveSteps;
    const x = left + frac * plotW;
    const cIdx = scrollCandles + frac * visibleSlots - 0.5;
    const y = yOf(evalCyclicSpline(maFast, cIdx));
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.lineTo(right, volTop - 12 * S);
  ctx.lineTo(left, volTop - 12 * S);
  ctx.closePath();
  ctx.fillStyle = cache.emaRibbonG;
  ctx.fill();

  // 4) Synchronized baseline trading volume histogram bars (crisp pastel emerald & rose-coral)
  const volMaxH = (bot - volTop) * 0.90;
  for (let idx = startIdx; idx <= endIdx; idx++) {
    const c = candles[((idx % N) + N) % N];
    const cx = left + (idx - scrollCandles + 0.5) * slotW;
    const vh = c.vol * volMaxH;
    ctx.fillStyle = c.bull ? 'rgba(10, 186, 128, 0.24)' : 'rgba(232, 54, 88, 0.20)';
    ctx.fillRect(cx - bodyW * 0.44, bot - vh, bodyW * 0.88, vh);
    // Crisp top bar cap
    ctx.fillStyle = c.bull ? 'rgba(8, 168, 114, 0.62)' : 'rgba(224, 46, 80, 0.54)';
    ctx.fillRect(cx - bodyW * 0.44, bot - vh, bodyW * 0.88, 3.2 * S);
  }

  // 5) Crisp secondary Sapphire Moving Average spline (behind candlesticks for layered depth!)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    const frac = s / curveSteps;
    const x = left + frac * plotW;
    const cIdx = scrollCandles + frac * visibleSlots - 0.5;
    const y = yOf(evalCyclicSpline(maSlow, cIdx));
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(30, 108, 224, 0.14)';
  ctx.lineWidth = 11 * S;
  ctx.stroke();
  ctx.strokeStyle = '#2570E2';
  ctx.lineWidth = 4.2 * S;
  ctx.stroke();

  // 6) Razor-sharp Japanese OHLC Candlesticks (vivid emerald bullish + vivid ruby-coral bearish!)
  const rad = 5.5 * S;
  for (let idx = startIdx; idx <= endIdx; idx++) {
    const c = candles[((idx % N) + N) % N];
    const cx = left + (idx - scrollCandles + 0.5) * slotW;
    const yHi = yOf(c.hi);
    const yLo = yOf(c.lo);
    const yTop = yOf(Math.max(c.open, c.close));
    const yBot = yOf(Math.min(c.open, c.close));
    const bh = Math.max(8 * S, yBot - yTop);
    const bx = cx - bodyW * 0.5;

    // Razor-sharp vertical OHLC wick
    ctx.strokeStyle = c.bull ? '#089668' : '#CF2848';
    ctx.lineWidth = 3.2 * S;
    ctx.beginPath();
    ctx.moveTo(cx, yHi); ctx.lineTo(cx, yLo);
    ctx.stroke();

    // Subtle crisp elevation drop-shadow behind candle body
    ctx.fillStyle = c.bull ? 'rgba(8, 168, 114, 0.14)' : 'rgba(224, 46, 80, 0.13)';
    ctx.beginPath();
    ctx.roundRect(bx + 3 * S, yTop + 5 * S, bodyW, bh, rad);
    ctx.fill();

    // Main vibrant jewel-tone candlestick body
    ctx.fillStyle = c.bull ? cache.bullGrad : cache.bearGrad;
    ctx.beginPath();
    ctx.roundRect(bx, yTop, bodyW, bh, rad);
    ctx.fill();

    // Sunlit architectural bevel rim highlight along top/left edge of candle body
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.roundRect(bx + 1 * S, yTop + 1 * S, bodyW - 2 * S, bh - 2 * S, Math.max(2, rad - 1));
    ctx.stroke();
  }

  // 7) Hero Brushed Champagne-Gold Fast EMA Spline gliding cleanly across trend crest!
  ctx.beginPath();
  for (let s = 0; s <= curveSteps; s++) {
    const frac = s / curveSteps;
    const x = left + frac * plotW;
    const cIdx = scrollCandles + frac * visibleSlots - 0.5;
    const y = yOf(evalCyclicSpline(maFast, cIdx));
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(218, 148, 26, 0.22)';
  ctx.lineWidth = 14 * S;
  ctx.stroke();
  ctx.strokeStyle = '#DF961C';
  ctx.lineWidth = 5.4 * S;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 246, 214, 0.72)';
  ctx.lineWidth = 1.8 * S;
  ctx.stroke();

  // 8) Active horizontal live price-tracker laser dashed line aligned to rightmost EMA price
  const liveVal = evalCyclicSpline(maFast, scrollCandles + visibleSlots - 0.5);
  const liveY = yOf(liveVal);
  ctx.save();
  ctx.setLineDash([10 * S, 8 * S]);
  ctx.strokeStyle = 'rgba(6, 174, 118, 0.56)';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.moveTo(left, liveY); ctx.lineTo(right, liveY); ctx.stroke();
  ctx.restore();

  ctx.restore(); // end chart plot clip

  // 9) Pulsing emerald live-price beacon jewel + sleek institutional chevron tag anchored on right price axis!
  const bScale = 0.90 + 0.14 * Math.sin(phase * 4.0);
  const bSz = cache.beaconEmerald.width * bScale;
  ctx.drawImage(cache.beaconEmerald, right - bSz * 0.5, liveY - bSz * 0.5, bSz, bSz);
  ctx.fillStyle = '#08B47C';
  ctx.beginPath();
  ctx.moveTo(right + 4 * S, liveY);
  ctx.lineTo(right + 22 * S, liveY - 14 * S);
  ctx.lineTo(right + 42 * S, liveY - 14 * S);
  ctx.lineTo(right + 42 * S, liveY + 14 * S);
  ctx.lineTo(right + 22 * S, liveY + 14 * S);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#08B47C';
  ctx.beginPath(); ctx.arc(right, liveY, 10.5 * S, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(right, liveY, 4.5 * S, 0, Math.PI * 2); ctx.fill();

  // 10) Fine archival studio paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'candle_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `candle_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white stock market candlestick chart gold trend vertical 4K.mp4'
      : 'Minimalist white stock market candlestick chart gold trend 4K loop.mp4';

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
    const cropPath = path.join(outDir, `candle_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
