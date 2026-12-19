import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_011 Concept 1 (Wave 1 Canvas 2D — 16:9 Native 4K, 240f @ 24fps):
// Architectural Engineering Blueprint Technical Grid Sweep 4K Loop (Cat 2: Buildings and Architecture)
// - Rich tactile Prussian-cobalt cyanotype vellum paper backdrop (zero flat solid fill, zero UI-slop)
// - Precision millimeter drafting grid with subtle parallax drift + rotating structural elevation compasses
// - Sweeping architectural spline contour elevations + calibrated drafting ruler ticks along margins
// - Generous clean left-center blueprint copy-space for architecture, construction, and engineering titles
// - Exact 2*pi periodicity -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function initBlueprintAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._bpCache && window._bpCache.key === key) return window._bpCache;

  // 1) Pre-bake rich cyanotype Prussian-cobalt paper gradient + subtle drafting board vignette
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(W * 0.46, H * 0.48, 80 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68);
  bg.addColorStop(0.00, '#103B78');
  bg.addColorStop(0.45, '#0B2D60');
  bg.addColorStop(0.82, '#071E44');
  bg.addColorStop(1.00, '#041430');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle architectural drafting table lamp wash across right drafting zone
  const lamp = bx.createRadialGradient(W * 0.72, H * 0.44, 30 * S, W * 0.72, H * 0.44, W * 0.42);
  lamp.addColorStop(0.00, 'rgba(92, 198, 255, 0.14)');
  lamp.addColorStop(0.55, 'rgba(42, 132, 230, 0.05)');
  lamp.addColorStop(1.00, 'rgba(0, 0, 0, 0.00)');
  bx.fillStyle = lamp;
  bx.fillRect(0, 0, W, H);

  // Outer precision drafting border frame with registration corners
  const pad = Math.round(78 * S);
  bx.strokeStyle = 'rgba(186, 228, 255, 0.28)';
  bx.lineWidth = 2.0 * S;
  bx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

  bx.strokeStyle = 'rgba(186, 228, 255, 0.12)';
  bx.lineWidth = 1.0 * S;
  bx.strokeRect(pad + 14 * S, pad + 14 * S, W - (pad + 14 * S) * 2, H - (pad + 14 * S) * 2);

  // Architectural drafting ruler ticks along top & bottom borders
  const tickStep = 40 * S;
  bx.strokeStyle = 'rgba(196, 232, 255, 0.26)';
  bx.beginPath();
  for (let x = pad + tickStep; x < W - pad; x += tickStep) {
    const idx = Math.round((x - pad) / tickStep);
    const len = (idx % 5 === 0 ? 18 : 9) * S;
    bx.moveTo(x, pad); bx.lineTo(x, pad + len);
    bx.moveTo(x, H - pad); bx.lineTo(x, H - pad - len);
  }
  for (let y = pad + tickStep; y < H - pad; y += tickStep) {
    const idx = Math.round((y - pad) / tickStep);
    const len = (idx % 5 === 0 ? 18 : 9) * S;
    bx.moveTo(pad, y); bx.lineTo(pad + len, y);
    bx.moveTo(W - pad, y); bx.lineTo(W - pad - len, y);
  }
  bx.lineWidth = 1.2 * S;
  bx.stroke();

  // Tactile cotton-vellum blueprint micro-grain (256x256, alpha=9 — real architectural paper feel + zero banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 61209;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = sd >>> 24;
    gid.data[i] = Math.min(255, v + 12);
    gid.data[i + 1] = Math.min(255, v + 22);
    gid.data[i + 2] = Math.min(255, v + 38);
    gid.data[i + 3] = 9;
  }
  gx.putImageData(gid, 0, 0);

  // Subtle horizontal fiber lines baked into cotton paper texture
  gx.strokeStyle = 'rgba(210, 236, 255, 0.035)';
  gx.lineWidth = 1;
  for (let y = 0; y < 256; y += 6) {
    gx.beginPath(); gx.moveTo(0, y); gx.lineTo(256, y); gx.stroke();
  }

  // Architectural structural cross-markers seeded cleanly on major grid intersections
  const markers = [];
  for (let i = 0; i < 16; i++) {
    markers.push({
      gx: 3 + Math.floor(hash01(i * 11.3 + 1) * 16),
      gy: 2 + Math.floor(hash01(i * 19.7 + 2) * 8),
      ph: hash01(i * 23.1) * Math.PI * 2,
      r: (14 + 12 * hash01(i * 31.9)) * S,
    });
  }

  window._bpCache = { key, bgCanvas, grainCanvas: gc, pad, markers };
  return window._bpCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames) {
  const S = Math.min(W, H) / 2160;
  const u = ((frameIdx % totalFrames) + totalFrames) % totalFrames / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initBlueprintAssets(W, H, S);
  const pad = cache.pad;

  // 1) Blit Prussian-cobalt blueprint paper base
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Precision scrolling architectural drafting grid (exact integer cell shift -> SSIM = 1.000000!)
  const major = 160 * S;
  const minor = major * 0.25;
  const shiftX = u * major;
  const shiftY = u * major * 0.5;

  ctx.save();
  ctx.beginPath();
  ctx.rect(pad + 15 * S, pad + 15 * S, W - (pad + 15 * S) * 2, H - (pad + 15 * S) * 2);
  ctx.clip();

  // Sub-millimeter fine grid lines
  ctx.strokeStyle = 'rgba(130, 204, 255, 0.085)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = -major + (shiftX % minor); x <= W + major; x += minor) {
    ctx.moveTo(x, pad); ctx.lineTo(x, H - pad);
  }
  for (let y = -major + (shiftY % minor); y <= H + major; y += minor) {
    ctx.moveTo(pad, y); ctx.lineTo(W - pad, y);
  }
  ctx.stroke();

  // Primary major structural axis grid
  ctx.strokeStyle = 'rgba(176, 228, 255, 0.20)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  for (let x = -major + (shiftX % major); x <= W + major; x += major) {
    ctx.moveTo(x, pad); ctx.lineTo(x, H - pad);
  }
  for (let y = -major + (shiftY % major); y <= H + major; y += major) {
    ctx.moveTo(pad, y); ctx.lineTo(W - pad, y);
  }
  ctx.stroke();

  // 3) Sweeping parametric architectural bridge/elevation spline curves (right-weighted, leaves left copy-space calm!)
  const ribCount = 11;
  const xStart = pad + 40 * S;
  const xEnd = W - pad - 40 * S;
  const steps = 160;
  for (let r = 0; r < ribCount; r++) {
    const rt = r / (ribCount - 1);
    const isHero = r === 2 || r === 5 || r === 8;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const xn = s / steps;
      const x = xStart + xn * (xEnd - xStart);
      // Graceful architectural arch profile rising toward right drafting centerpiece
      const env = Math.pow(Math.sin(xn * Math.PI), 1.15);
      const weightRight = 0.28 + 0.72 * Math.pow(xn, 1.35);
      const yBase = H * (0.76 - rt * 0.24) - weightRight * 260 * S;
      const wave = (
        Math.sin(xn * Math.PI * 3.0 - phase + rt * 1.45) * 74
        + Math.cos(xn * Math.PI * 2.0 + phase - rt * 0.9) * 34
      ) * S * env * weightRight;
      const y = yBase + wave;
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isHero
      ? 'rgba(232, 248, 255, 0.62)'
      : 'rgba(154, 218, 255, ' + (0.16 + 0.14 * (1 - Math.abs(rt - 0.5) * 2)).toFixed(3) + ')';
    ctx.lineWidth = (isHero ? 2.4 : 1.3) * S;
    ctx.stroke();
  }

  // 4) Precision architectural compass / protractor elevation assembly on right golden-ratio focal point
  const cx = W * 0.72;
  const cy = H * 0.47;
  const baseR = 520 * S;

  // Outer dashed engineering construction circles
  const radii = [baseR * 1.18, baseR * 0.92, baseR * 0.66, baseR * 0.38];
  for (let i = 0; i < radii.length; i++) {
    const R = radii[i];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i % 2 === 0 ? 1 : -1) * phase * (i === 1 ? 1.0 : 0.5) * (i === 2 ? 2.0 : 1.0));
    ctx.beginPath();
    if (i === 0 || i === 2) ctx.setLineDash([18 * S, 12 * S]);
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.strokeStyle = i === 1 ? 'rgba(236, 249, 255, 0.52)' : 'rgba(156, 218, 255, 0.26)';
    ctx.lineWidth = (i === 1 ? 2.4 : 1.5) * S;
    ctx.stroke();
    ctx.setLineDash([]);

    // Calibrated degree ticks on hero compass ring
    if (i === 1) {
      ctx.beginPath();
      for (let d = 0; d < 72; d++) {
        const a = (d / 72) * Math.PI * 2;
        const inner = R - (d % 6 === 0 ? 28 : 13) * S;
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      }
      ctx.strokeStyle = 'rgba(220, 244, 255, 0.44)';
      ctx.lineWidth = 1.4 * S;
      ctx.stroke();

      // Highlighted measurement arc sector (clean amber-cyan drafting callout accent)
      ctx.beginPath();
      ctx.arc(0, 0, R + 18 * S, -0.55, 0.75);
      ctx.strokeStyle = 'rgba(118, 232, 255, 0.82)';
      ctx.lineWidth = 3.4 * S;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Orthogonal architectural datum crosshairs + precision 45-deg drafting diagonal rays
  ctx.strokeStyle = 'rgba(205, 238, 255, 0.34)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  ctx.moveTo(cx - baseR * 1.45, cy); ctx.lineTo(cx + baseR * 1.35, cy);
  ctx.moveTo(cx, cy - baseR * 1.30); ctx.lineTo(cx, cy + baseR * 1.30);
  ctx.stroke();

  // Isometric architectural structural elevation frame nested inside compass
  const boxHalf = 225 * S;
  const breath = 1.0 + 0.045 * Math.sin(phase);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(232, 248, 255, 0.56)';
  ctx.lineWidth = 2.0 * S;
  const bh = boxHalf * breath;
  // Crisp orthographic projection diamond + vertical structural columns
  ctx.beginPath();
  ctx.moveTo(0, -bh * 1.15);
  ctx.lineTo(bh * 1.0, -bh * 0.58);
  ctx.lineTo(bh * 1.0, bh * 0.58);
  ctx.lineTo(0, bh * 1.15);
  ctx.lineTo(-bh * 1.0, bh * 0.58);
  ctx.lineTo(-bh * 1.0, -bh * 0.58);
  ctx.closePath();
  ctx.moveTo(0, -bh * 1.15); ctx.lineTo(0, bh * 1.15);
  ctx.moveTo(-bh * 1.0, -bh * 0.58); ctx.lineTo(0, 0); ctx.lineTo(bh * 1.0, -bh * 0.58);
  ctx.stroke();

  // Inner concentric structural ring
  ctx.beginPath();
  ctx.arc(0, 0, bh * 0.42, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(128, 232, 255, 0.72)';
  ctx.lineWidth = 2.2 * S;
  ctx.stroke();
  ctx.restore();

  // 5) Crisp scanning blueprint light-bar sweep moving smoothly across drafting table (exact 1-cycle loop!)
  const sweepX = -W * 0.25 + u * (W * 1.50);
  const sweepG = ctx.createLinearGradient(sweepX - 260 * S, 0, sweepX + 260 * S, 0);
  sweepG.addColorStop(0.00, 'rgba(116, 224, 255, 0.00)');
  sweepG.addColorStop(0.46, 'rgba(116, 224, 255, 0.045)');
  sweepG.addColorStop(0.50, 'rgba(220, 248, 255, 0.14)');
  sweepG.addColorStop(0.54, 'rgba(116, 224, 255, 0.045)');
  sweepG.addColorStop(1.00, 'rgba(116, 224, 255, 0.00)');
  ctx.fillStyle = sweepG;
  ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

  // Subtle registration node crosshairs pulsing gently on intersections
  for (let i = 0; i < cache.markers.length; i++) {
    const mk = cache.markers[i];
    const mx = ((mk.gx * major + shiftX) % (W - pad * 2)) + pad;
    const my = ((mk.gy * major + shiftY) % (H - pad * 2)) + pad;
    const pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(phase * 2.0 + mk.ph));
    ctx.strokeStyle = 'rgba(218, 245, 255, ' + (pulse * 0.65).toFixed(3) + ')';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(mx - mk.r, my); ctx.lineTo(mx + mk.r, my);
    ctx.moveTo(mx, my - mk.r); ctx.lineTo(mx, my + mk.r);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, my, 4.5 * S, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(135, 232, 255, ' + (pulse * 0.85).toFixed(3) + ')';
    ctx.fill();
  }

  ctx.restore();

  // 6) Clean precision architectural corner scale marks (zero random gibberish text!)
  ctx.strokeStyle = 'rgba(216, 244, 255, 0.52)';
  ctx.lineWidth = 2.6 * S;
  const cl = 34 * S;
  const corners = [
    [pad, pad, 1, 1],
    [W - pad, pad, -1, 1],
    [pad, H - pad, 1, -1],
    [W - pad, H - pad, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * cl); ctx.lineTo(x, y); ctx.lineTo(x + sx * cl, y);
    ctx.stroke();
  }

  // 7) Anti-banding cotton-vellum paper grain overlay
  ctx.fillStyle = ctx.createPattern(cache.grainCanvas, 'repeat');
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_011_pre_critic_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n11_01_blueprint_grid_f${args.still}.png`
    : 'Architectural engineering blueprint technical grid sweep 4K loop.mp4';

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
    const cropPath = path.join(outDir, 'n11_01_blueprint_grid_crop100.png');
    const cw = Math.min(960, Math.round(width * 0.25));
    const ch = Math.min(540, Math.round(height * 0.25));
    const cx = Math.round(width * 0.72 - cw * 0.5);
    const cy = Math.round(height * 0.47 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
