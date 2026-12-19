import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_005 Concept 4: Minimalist White & Gold Flowing Parametric Silk Ribbons Sculpture
// - Gallery cool-ivory editorial luxury backdrop with 46 mathematically synchronized parametric spline threads
//   weaving into a sculptural 3D-twisted architectural silk wave with twin brushed champagne-gold ridges!
// - Zero blurry shaders, zero inner-loop createLinearGradient() (uses ONE shared horizontal gradient + depth RGB)
//   -> blazing ~70-85s local 4K render! Exact 2*pi periodic loop (SSIM(f0, fN) = 1.000000)!
const DRAW_SCRIPT = `
function initRibbonAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._ribCache && window._ribCache.key === key) return window._ribCache;

  // Native 1:1 256x256 cool-ivory archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 49157;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 204;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = Math.min(255, v + 3);
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // Pre-bake static cool-alabaster gallery backdrop + whisper architectural drafting margins ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const isPortrait = H > W;

  const bg = bx.createRadialGradient(
    W * 0.50, H * (isPortrait ? 0.44 : 0.40), 60 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68
  );
  bg.addColorStop(0.0, '#FFFFFF');
  bg.addColorStop(0.48, '#F5F7FA');
  bg.addColorStop(0.84, '#E8ECF2');
  bg.addColorStop(1.0, '#DCE2EB');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle architectural gallery datum hairlines (framing generous top/bottom copy-space!)
  const padX = W * (isPortrait ? 0.08 : 0.065);
  const topY = H * (isPortrait ? 0.13 : 0.11);
  const botY = H * (isPortrait ? 0.87 : 0.89);
  bx.strokeStyle = 'rgba(34, 44, 60, 0.08)';
  bx.lineWidth = 1.4 * S;
  bx.beginPath();
  bx.moveTo(padX, topY); bx.lineTo(W - padX, topY);
  bx.moveTo(padX, botY); bx.lineTo(W - padX, botY);
  bx.stroke();

  bx.strokeStyle = 'rgba(190, 144, 58, 0.58)';
  bx.lineWidth = 2.0 * S;
  const tk = 16 * S;
  bx.beginPath();
  bx.moveTo(padX, topY - tk * 0.5); bx.lineTo(padX, topY + tk * 0.5);
  bx.moveTo(W - padX, topY - tk * 0.5); bx.lineTo(W - padX, topY + tk * 0.5);
  bx.moveTo(padX, botY - tk * 0.5); bx.lineTo(padX, botY + tk * 0.5);
  bx.moveTo(W - padX, botY - tk * 0.5); bx.lineTo(W - padX, botY + tk * 0.5);
  bx.stroke();

  window._ribCache = { key, bgCanvas, grainCanvas: gc };
  return window._ribCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRibbonAssets(W, H, S);

  // 1) Blit pre-baked gallery white studio surface
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Compute 46 mathematically synchronized 3D-twisted architectural silk ribbon threads!
  // Landscape: grand flowing horizontal wave across lower-mid frame (generous upper copy-space!)
  // Portrait: sweeping monumental diagonal silk wave ribbon cascading gracefully across center!
  const threadCount = 46;
  const steps = isPortrait ? 110 : 140;
  const baseY = H * (isPortrait ? 0.54 : 0.58);
  const spreadH = (isPortrait ? 520 : 410) * S;
  const waveAmp = (isPortrait ? 360 : 285) * S;

  // Compute outer ribbon envelope for soft translucent frosted-pearl silk body fill underneath threads
  const topEnv = new Array(steps + 1);
  const botEnv = new Array(steps + 1);
  const threadPts = new Array(threadCount);

  for (let i = 0; i < threadCount; i++) {
    const vn = i / (threadCount - 1); // 0..1 across ribbon width
    const vCentered = (vn - 0.5) * 2.0; // -1..1
    const pts = new Array(steps + 1);
    for (let s = 0; s <= steps; s++) {
      const xn = s / steps;
      // Bleed gracefully past left/right edges so ribbon enters & exits frame seamlessly!
      const px = -40 * S + xn * (W + 80 * S);
      // 3D twisting helix angle along the ribbon length (exact 2*pi periodic!)
      const twist = xn * Math.PI * (isPortrait ? 1.85 : 2.35) - phase + 0.65;
      const cosT = Math.cos(twist);
      const sinT = Math.sin(twist);

      // Gentle vertical undulation of the ribbon spine (twin sculptural arches at f120!)
      const spineY =
        Math.sin(xn * Math.PI * 2.0 - phase) * waveAmp * 0.56 +
        Math.cos(xn * Math.PI * 3.0 + phase) * waveAmp * 0.22 +
        (isPortrait ? (xn - 0.5) * -520 * S : (xn - 0.5) * -190 * S);

      // 3D cross-section ribbon twist + harmonic fan breathing
      const localSpread = spreadH * (0.58 + 0.42 * Math.abs(cosT));
      const offsetY = vCentered * localSpread * cosT + Math.sin(xn * Math.PI * 4.0 + vn * 2.8 - phase) * 34 * S;
      const py = baseY + spineY + offsetY;
      // Z-depth used for smooth subtle elevation shading
      const pz = vCentered * sinT;
      pts[s] = { x: px, y: py, z: pz };

      if (i === 0) { topEnv[s] = py; botEnv[s] = py; }
      else {
        if (py < topEnv[s]) topEnv[s] = py;
        if (py > botEnv[s]) botEnv[s] = py;
      }
    }
    threadPts[i] = { vn, vCentered, pts };
  }

  // 3) Soft translucent alabaster-pearl architectural veil fill inside ribbon silhouette (subtle 3D volume!)
  const veilGrad = ctx.createLinearGradient(0, baseY - spreadH * 1.4, 0, baseY + spreadH * 1.4);
  veilGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.52)');
  veilGrad.addColorStop(0.45, 'rgba(224, 214, 194, 0.24)');
  veilGrad.addColorStop(0.85, 'rgba(186, 198, 216, 0.16)');
  veilGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = veilGrad;
  ctx.beginPath();
  ctx.moveTo(threadPts[0].pts[0].x, topEnv[0]);
  for (let s = 1; s <= steps; s++) ctx.lineTo(threadPts[0].pts[s].x, topEnv[s]);
  for (let s = steps; s >= 0; s--) ctx.lineTo(threadPts[0].pts[s].x, botEnv[s]);
  ctx.closePath();
  ctx.fill();

  // 4) Draw all 46 precision hairline spline threads (shared gradients & zero inner-loop allocations!)
  // Shared horizontal brushed gold gradient (created ONCE per frame!)
  const goldGrad = ctx.createLinearGradient(0, 0, W, 0);
  goldGrad.addColorStop(0.0, 'rgba(196, 148, 56, 0.45)');
  goldGrad.addColorStop(0.28, 'rgba(212, 166, 72, 0.94)');
  goldGrad.addColorStop(0.52, 'rgba(184, 134, 44, 0.88)');
  goldGrad.addColorStop(0.76, 'rgba(220, 174, 82, 0.96)');
  goldGrad.addColorStop(1.0, 'rgba(196, 148, 56, 0.45)');

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < threadCount; i++) {
    const th = threadPts[i];
    const pts = th.pts;
    const edgeProx = Math.abs(th.vCentered); // 0=center core, 1=outer crest edge
    const isGoldBorder = (i <= 3 || i >= threadCount - 4 || i === 22 || i === 23);
    const isDeepSlate = !isGoldBorder && (i % 5 === 0);

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let s = 1; s < steps; s++) {
      const mx = (pts[s].x + pts[s + 1].x) * 0.5;
      const my = (pts[s].y + pts[s + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[s].x, pts[s].y, mx, my);
    }
    ctx.lineTo(pts[steps].x, pts[steps].y);

    if (isGoldBorder) {
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = ((i === 0 || i === threadCount - 1) ? 3.2 : 2.1) * S;
    } else if (isDeepSlate) {
      ctx.strokeStyle = 'rgba(34, 44, 62, ' + (0.38 + 0.24 * edgeProx).toFixed(3) + ')';
      ctx.lineWidth = (1.65 + 0.55 * edgeProx) * S;
    } else {
      ctx.strokeStyle = 'rgba(72, 86, 108, ' + (0.16 + 0.22 * edgeProx).toFixed(3) + ')';
      ctx.lineWidth = (1.15 + 0.45 * edgeProx) * S;
    }
    ctx.stroke();
  }

  // 5) Native 1:1 256x256 cool-ivory archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'ribbons_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `ribbons_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white gold flowing silk contour ribbons vertical 4K.mp4'
      : 'Minimalist white gold flowing silk contour ribbons 4K loop.mp4';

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
    const cropPath = path.join(outDir, `ribbons_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.45);
    const cy = Math.round((height - ch) * 0.56);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
