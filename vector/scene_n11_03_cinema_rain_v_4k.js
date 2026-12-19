import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_011 Concept 3 (Wave 1 Canvas 2D — Native-First Vertical 9:16 2160x3840, 240f @ 24fps):
// Cinema Falling Rain Streaks & Wet Mist Overlay on Pure Black Vertical 4K Loop (Cat 8: Graphic Resources)
// - Built natively for vertical 9:16 mobile cinema/trailers/music stories (long natural vertical rainfall travel!)
// - Pure #000000 black background for instant zero-matte Screen/Add compositing in any NLE
// - 4 realistic optical depth planes: distant fine backlit silver drizzle, crisp midground rain needles,
//   hero backlit silver-ice foreground motion-streaks with tapered specular tips, and subtle distant wet bokeh mist
// - Exact integer wrap cycles along the vertical travel vector -> bit-exact SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeSoftBokeh(sz, coreRgba, midRgba) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  g.addColorStop(0.00, coreRgba);
  g.addColorStop(0.45, midRgba);
  g.addColorStop(0.82, 'rgba(130, 175, 220, 0.05)');
  g.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function initRainAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._rainCache && window._rainCache.key === key) return window._rainCache;

  // Natural gentle cinema crosswind angle (~5.8 degrees right-to-left)
  const windSlope = -0.102;
  const spanY = H + 760 * S;
  const spanX = W + 420 * S;

  // 3 physical rainfall depth layers with integer cycle speeds so EVERY streak loops seamlessly!
  const drops = [];
  const layerDefs = [
    // Far fine backlit atmospheric drizzle (rich cinema rainfall depth, crisp hairlines)
    { count: 520, cycles: 3, lenMin: 64,  lenMax: 128, wMin: 1.0, wMax: 1.8, aMin: 0.16, aMax: 0.34, tint: [182, 214, 244] },
    // Midground razor-sharp cinema rain needles (classic backlit moonlight silver-blue)
    { count: 310, cycles: 5, lenMin: 155, lenMax: 290, wMin: 1.9, wMax: 3.2, aMin: 0.30, aMax: 0.62, tint: [216, 236, 255] },
    // Foreground close-to-lens luminous hero rain streaks (silky motion-blurred droplets with bright leading drop bead)
    { count: 88,  cycles: 8, lenMin: 320, lenMax: 560, wMin: 3.2, wMax: 5.4, aMin: 0.36, aMax: 0.74, tint: [240, 249, 255], hero: true },
  ];

  let idx = 1;
  for (const def of layerDefs) {
    for (let i = 0; i < def.count; i++, idx++) {
      const len = (def.lenMin + (def.lenMax - def.lenMin) * hash01(idx * 13.7)) * S;
      const lw = (def.wMin + (def.wMax - def.wMin) * hash01(idx * 19.3)) * S;
      const alpha = def.aMin + (def.aMax - def.aMin) * Math.pow(hash01(idx * 29.1), 1.15);
      drops.push({
        x0: hash01(idx * 37.9) * spanX - 210 * S,
        y0: hash01(idx * 43.3) * spanY,
        cycles: def.cycles,
        len,
        lw,
        alpha,
        tint: def.tint,
        hero: Boolean(def.hero),
        glintPh: hash01(idx * 53.7) * Math.PI * 2,
        glintFreq: 1 + (idx % 3),
      });
    }
  }

  // Subtle out-of-focus cinematic wet night mist / micro-bokeh motes (Screen-safe on pure black)
  const bokehSprite = makeSoftBokeh(Math.round(76 * S), 'rgba(215, 236, 255, 0.32)', 'rgba(148, 196, 242, 0.12)');
  const motes = [];
  for (let i = 0; i < 42; i++) {
    const k = i + 1;
    motes.push({
      x0: hash01(k * 71.3) * spanX - 180 * S,
      y0: hash01(k * 83.7) * spanY,
      cycles: 1 + (i % 2),
      sz: (26 + 52 * Math.pow(hash01(k * 97.1), 1.4)) * S,
      alpha: 0.14 + 0.24 * hash01(k * 103.9),
      twPh: hash01(k * 109.3) * Math.PI * 2,
    });
  }

  window._rainCache = { key, drops, motes, bokehSprite, windSlope, spanX, spanY };
  return window._rainCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames) {
  const S = Math.min(W, H) / 2160;
  const u = ((frameIdx % totalFrames) + totalFrames) % totalFrames / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRainAssets(W, H, S);

  // 1) Pure #000000 black background (100% clean Screen/Add blend mode overlay!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 2) Subtle backlit atmospheric night-rain mist drifting downward (fades cleanly to #000000 at all edges!)
  const mistY = H * (0.28 + 0.10 * Math.sin(phase));
  const mistG = ctx.createRadialGradient(W * 0.52, mistY, 40 * S, W * 0.52, mistY, W * 0.72);
  mistG.addColorStop(0.00, 'rgba(64, 108, 152, 0.085)');
  mistG.addColorStop(0.50, 'rgba(32, 62, 96, 0.032)');
  mistG.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  ctx.fillStyle = mistG;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';

  // 3) Soft distant wet atmospheric bokeh droplets
  for (let i = 0; i < cache.motes.length; i++) {
    const m = cache.motes[i];
    const dy = (m.y0 + u * m.cycles * cache.spanY) % cache.spanY;
    const dx = ((m.x0 + dy * cache.windSlope) % cache.spanX + cache.spanX) % cache.spanX - 180 * S;
    const y = dy - 380 * S;
    const tw = 0.55 + 0.45 * Math.sin(phase * 2.0 + m.twPh);
    ctx.globalAlpha = m.alpha * tw;
    ctx.drawImage(cache.bokehSprite, dx - m.sz * 0.5, y - m.sz * 0.5, m.sz, m.sz);
  }

  // 4) All 3 depth planes of razor-sharp tapered backlit cinema rainfall streaks!
  ctx.globalAlpha = 1.0;
  for (let i = 0; i < cache.drops.length; i++) {
    const d = cache.drops[i];
    const travel = (d.y0 + u * d.cycles * cache.spanY) % cache.spanY;
    const yHead = travel - 240 * S;
    const yTail = yHead - d.len;
    if (yHead < -40 * S || yTail > H + 40 * S) continue;

    // Exact wrap in X synced to travel so streak enters/exits seamlessly!
    const xRaw = d.x0 + travel * cache.windSlope;
    const xHead = ((xRaw % cache.spanX) + cache.spanX) % cache.spanX - 210 * S;
    const xTail = xHead - d.len * cache.windSlope;

    const shimmer = 0.72 + 0.28 * Math.sin(phase * d.glintFreq + d.glintPh);
    const a = d.alpha * shimmer;
    const [r, g, b] = d.tint;

    // Tapered linear gradient along each rain needle (invisible tail -> luminous crystalline leading drop!)
    const grad = ctx.createLinearGradient(xTail, yTail, xHead, yHead);
    grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');
    grad.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',' + (a * 0.42).toFixed(3) + ')');
    grad.addColorStop(0.86, 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')');
    grad.addColorStop(0.96, 'rgba(255,255,255,' + Math.min(1, a * 1.25).toFixed(3) + ')');
    grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0.00)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = d.lw;
    ctx.beginPath();
    ctx.moveTo(xTail, yTail);
    ctx.lineTo(xHead, yHead);
    ctx.stroke();

    // Subtle soft optical halo on foreground hero droplets
    if (d.hero) {
      ctx.strokeStyle = 'rgba(170, 214, 255, ' + (a * 0.16).toFixed(3) + ')';
      ctx.lineWidth = d.lw * 3.1;
      ctx.beginPath();
      ctx.moveTo(xTail + (xHead - xTail) * 0.45, yTail + (yHead - yTail) * 0.45);
      ctx.lineTo(xHead, yHead);
      ctx.stroke();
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
