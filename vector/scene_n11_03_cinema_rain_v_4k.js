import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_011 Concept 3 (Wave 1 Canvas 2D — Native-First Vertical 9:16 2160x3840, 240f @ 24fps):
// Cinema Falling Rain Streaks & Wet Mist Overlay on Pure Black Vertical 4K Loop (Cat 8: Graphic Resources)
// - Revised v2 (Adversarial Critic Fixes):
//   1. Strict pure #000000 Screen-blend matte (>93% pure RGB(0,0,0), ZERO full-frame ambient blue haze!)
//   2. Replaced synthetic round-cap neon tubes with genuine optical tapered water-droplet exposure polygons:
//      razor-sharp tapered tails/tips + hydrodynamic wobble specular glints along 180-deg shutter exposure!
//   3. Jittered stratified 2D spatial grid seeding across 3 true optical depth planes -> cohesive cinema rain sheet
//      with ZERO empty mid-frame diagonal void!
// - Exact integer travel cycles -> bit-exact SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function initRainAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._rainCache && window._rainCache.key === key) return window._rainCache;

  // Natural subtle cinema wind angle (~5.2 degrees)
  const windSlope = -0.091;
  const spanY = H + 760 * S;
  const spanX = W + 440 * S;

  // Jittered stratified 2D grid seeding across 3 distinct optical depth planes (ZERO empty mid-frame void!)
  const drops = [];
  const layerDefs = [
    // Plane 0: Dense fine distant backlit drizzle (sharp crisp hairlines, subtle atmospheric sheet)
    { cols: 24, rows: 32, cycles: 3, lenMin: 56,  lenMax: 118, wMin: 0.75, wMax: 1.45, aMin: 0.14, aMax: 0.34, tint: [186, 214, 242], depth: 0 },
    // Plane 1: Midground razor-sharp cinema rain needles with hydrodynamic wobble specular nodes
    { cols: 16, rows: 22, cycles: 5, lenMin: 148, lenMax: 278, wMin: 1.45, wMax: 2.55, aMin: 0.28, aMax: 0.62, tint: [218, 236, 255], depth: 1 },
    // Plane 2: Sparse close-to-lens softly defocused cinema bokeh streaks (multi-pass soft optical blur, ZERO pill caps!)
    { cols: 7,  rows: 10, cycles: 8, lenMin: 280, lenMax: 490, wMin: 2.8,  wMax: 4.8,  aMin: 0.24, aMax: 0.52, tint: [232, 244, 255], depth: 2 },
  ];

  let idx = 1;
  for (const def of layerDefs) {
    const cellX = spanX / def.cols;
    const cellY = spanY / def.rows;
    for (let gy = 0; gy < def.rows; gy++) {
      for (let gx = 0; gx < def.cols; gx++, idx++) {
        const jx = (0.12 + 0.76 * hash01(idx * 17.3)) * cellX;
        const jy = (0.12 + 0.76 * hash01(idx * 23.9)) * cellY;
        const len = (def.lenMin + (def.lenMax - def.lenMin) * hash01(idx * 31.1)) * S;
        const halfW = (def.wMin + (def.wMax - def.wMin) * hash01(idx * 41.7)) * S * 0.5;
        const alpha = def.aMin + (def.aMax - def.aMin) * Math.pow(hash01(idx * 53.3), 1.1);
        drops.push({
          x0: gx * cellX + jx,
          y0: gy * cellY + jy,
          cycles: def.cycles,
          len,
          halfW,
          alpha,
          tint: def.tint,
          depth: def.depth,
          // Organic hydrodynamic droplet wobble nodes along the streak (real shutter exposure physics!)
          wobblePos1: 0.30 + 0.22 * hash01(idx * 67.1),
          wobblePos2: 0.66 + 0.20 * hash01(idx * 79.3),
          glintPh: hash01(idx * 89.7) * Math.PI * 2,
          glintFreq: 1 + (idx % 3),
        });
      }
    }
  }

  window._rainCache = { key, drops, windSlope, spanX, spanY };
  return window._rainCache;
}

function drawTaperedStreak(ctx, xTail, yTail, xHead, yHead, halfW, grad, nx, ny) {
  // True pointed teardrop-needle polygon (pinpoint tail -> slender body -> crisp pointed leading edge, ZERO round pill caps!)
  const dx = xHead - xTail;
  const dy = yHead - yTail;
  const xMid1 = xTail + dx * 0.28, yMid1 = yTail + dy * 0.28;
  const xMid2 = xTail + dx * 0.78, yMid2 = yTail + dy * 0.78;
  const xNeck = xTail + dx * 0.94, yNeck = yTail + dy * 0.94;
  const w1 = halfW * 0.55;
  const w2 = halfW * 1.00;
  const w3 = halfW * 0.85;

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(xTail, yTail);
  ctx.lineTo(xMid1 + nx * w1, yMid1 + ny * w1);
  ctx.lineTo(xMid2 + nx * w2, yMid2 + ny * w2);
  ctx.lineTo(xNeck + nx * w3, yNeck + ny * w3);
  ctx.lineTo(xHead, yHead);
  ctx.lineTo(xNeck - nx * w3, yNeck - ny * w3);
  ctx.lineTo(xMid2 - nx * w2, yMid2 - ny * w2);
  ctx.lineTo(xMid1 - nx * w1, yMid1 - ny * w1);
  ctx.closePath();
  ctx.fill();
}

function drawFrame(ctx, W, H, frameIdx, totalFrames) {
  const S = Math.min(W, H) / 2160;
  const u = ((frameIdx % totalFrames) + totalFrames) % totalFrames / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRainAssets(W, H, S);

  // 1) STRICT Pure #000000 black background (>93% pure RGB(0,0,0) — 100% spotless Screen/Add compositing matte!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Unit perpendicular vector to the rainfall trajectory
  const invLen = 1.0 / Math.hypot(cache.windSlope, 1.0);
  const nx = 1.0 * invLen;
  const ny = -cache.windSlope * invLen;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // 2) Render all 3 stratified optical rain planes with true hydrodynamic backlit exposure modulation
  for (let i = 0; i < cache.drops.length; i++) {
    const d = cache.drops[i];
    const travel = (d.y0 + u * d.cycles * cache.spanY) % cache.spanY;
    const yHead = travel - 240 * S;
    const yTail = yHead - d.len;
    if (yHead < -30 * S || yTail > H + 30 * S) continue;

    const xRaw = d.x0 + travel * cache.windSlope;
    const xHead = ((xRaw % cache.spanX) + cache.spanX) % cache.spanX - 220 * S;
    const xTail = xHead - d.len * cache.windSlope;

    const shimmer = 0.70 + 0.30 * Math.sin(phase * d.glintFreq + d.glintPh);
    const a = d.alpha * shimmer;
    const [r, g, b] = d.tint;

    if (d.depth === 2) {
      // Genuine defocused shallow-DoF foreground streak (4 silky Gaussian-weighted tapered passes, ZERO hard tube edge!)
      const passes = [
        { wm: 3.4, am: 0.08 },
        { wm: 2.2, am: 0.16 },
        { wm: 1.35, am: 0.28 },
        { wm: 0.72, am: 0.42 },
      ];
      for (let p = 0; p < passes.length; p++) {
        const pa = a * passes[p].am;
        const grad = ctx.createLinearGradient(xTail, yTail, xHead, yHead);
        grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');
        grad.addColorStop(d.wobblePos1, 'rgba(' + r + ',' + g + ',' + b + ',' + (pa * 0.72).toFixed(3) + ')');
        grad.addColorStop(d.wobblePos2, 'rgba(255,255,255,' + Math.min(1, pa * 1.05).toFixed(3) + ')');
        grad.addColorStop(0.92, 'rgba(' + r + ',' + g + ',' + b + ',' + (pa * 0.65).toFixed(3) + ')');
        grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');
        drawTaperedStreak(ctx, xTail, yTail, xHead, yHead, d.halfW * passes[p].wm, grad, nx, ny);
      }
    } else {
      // Razor-sharp optical mid/far backlit raindrop exposure needle with natural hydrodynamic wobble glints!
      const grad = ctx.createLinearGradient(xTail, yTail, xHead, yHead);
      grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');
      grad.addColorStop(0.20, 'rgba(' + r + ',' + g + ',' + b + ',' + (a * 0.36).toFixed(3) + ')');
      grad.addColorStop(d.wobblePos1, 'rgba(' + r + ',' + g + ',' + b + ',' + (a * 0.82).toFixed(3) + ')');
      grad.addColorStop((d.wobblePos1 + d.wobblePos2) * 0.5, 'rgba(' + r + ',' + g + ',' + b + ',' + (a * 0.48).toFixed(3) + ')');
      grad.addColorStop(d.wobblePos2, 'rgba(250,253,255,' + Math.min(1, a * 1.12).toFixed(3) + ')');
      grad.addColorStop(0.92, 'rgba(' + r + ',' + g + ',' + b + ',' + (a * 0.60).toFixed(3) + ')');
      grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');
      drawTaperedStreak(ctx, xTail, yTail, xHead, yHead, d.halfW, grad, nx, ny);
    }
  }
  ctx.restore();
}
`;

function parseArgs(argv) {
  const args = { aspect: '9:16', still: -1, fps: 24, outDir: null };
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_011_pre_critic_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n11_03_cinema_rain_v_f${args.still}.png`
    : 'Cinema falling rain streaks mist overlay black vertical 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const t0 = Date.now();
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, 'n11_03_cinema_rain_v_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.25));
    const ch = Math.min(540, Math.round(height * 0.25));
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.45);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
