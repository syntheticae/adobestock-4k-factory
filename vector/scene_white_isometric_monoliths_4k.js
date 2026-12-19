import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_004 Concept 2: Minimalist Gallery White Isometric 3D Architectural Monoliths Wave Loop
// - Crisp museum-white alabaster 3D isometric columns rising & breathing in sculptural twin-crest wave
// - Physically consistent 3-plane studio lighting (sunlit ivory top, soft cool-warm left, recessed right)
// - Brushed champagne-gold recessed top inlays smoothly appear on tallest twin crests (Batch 3 Upgrade #3!)
// - Zero runtime shadowBlur + native 1:1 256x256 paper micro-grain -> ~75-85s local 4K render!
// - Exact 2*pi periodic seamless loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
function initIsoAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._isoCache && window._isoCache.key === key) return window._isoCache;

  // Native 1:1 256x256 warm gallery archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 51923;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 198;
    gid.data[i] = v; gid.data[i + 1] = v - 2; gid.data[i + 2] = v - 6;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // Full-bleed monumental isometric architectural field (zero empty corners on both 16:9 & 9:16!)
  const isPortrait = H > W;
  const cols = isPortrait ? 27 : 26;
  const rows = isPortrait ? 31 : 22;
  const cells = [];
  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < cols; gx++) {
      const un = gx / (cols - 1);
      const vn = gy / (rows - 1);
      cells.push({ gx, gy, un, vn, depth: gx + gy });
    }
  }
  cells.sort((a, b) => a.depth - b.depth || a.gx - b.gx);

  window._isoCache = { key, grainCanvas: gc, cells, cols, rows };
  return window._isoCache;
}

function drawMonolith(ctx, cx, baseY, halfW, halfH, height, crestAmt, S) {
  const topY = baseY - height;
  const gap = 0.91; // Crisp architectural shadow seam between neighboring monoliths!
  const hw = halfW * gap;
  const hh = halfH * gap;
  const shaftBot = baseY + 180 * S;

  const lift = Math.max(0, Math.min(1, crestAmt));

  // 1) Left Shaded Wall (warm alabaster with subtle vertical ambient-occlusion gradient)
  const lGrad = ctx.createLinearGradient(0, topY, 0, baseY + hh + 60 * S);
  lGrad.addColorStop(0.0, 'rgb(' + Math.round(234 + lift * 10) + ',' + Math.round(229 + lift * 10) + ',' + Math.round(220 + lift * 9) + ')');
  lGrad.addColorStop(1.0, 'rgb(206, 200, 190)');
  ctx.fillStyle = lGrad;
  ctx.beginPath();
  ctx.moveTo(cx - hw, topY);
  ctx.lineTo(cx, topY + hh);
  ctx.lineTo(cx, shaftBot + hh);
  ctx.lineTo(cx - hw, shaftBot);
  ctx.closePath();
  ctx.fill();

  // 2) Right Architectural Deep Shadow Wall (sculptural travertine contrast + AO gradient)
  const rGrad = ctx.createLinearGradient(0, topY, 0, baseY + hh + 60 * S);
  rGrad.addColorStop(0.0, 'rgb(' + Math.round(196 + lift * 10) + ',' + Math.round(189 + lift * 9) + ',' + Math.round(178 + lift * 9) + ')');
  rGrad.addColorStop(1.0, 'rgb(164, 157, 146)');
  ctx.fillStyle = rGrad;
  ctx.beginPath();
  ctx.moveTo(cx, topY + hh);
  ctx.lineTo(cx + hw, topY);
  ctx.lineTo(cx + hw, shaftBot);
  ctx.lineTo(cx, shaftBot + hh);
  ctx.closePath();
  ctx.fill();

  // 3) Sunlit Alabaster Top Cap
  const tR = Math.round(248 + lift * 7);
  const tG = Math.round(245 + lift * 7);
  const tB = Math.round(239 + lift * 6);
  ctx.fillStyle = 'rgb(' + tR + ',' + tG + ',' + tB + ')';
  ctx.beginPath();
  ctx.moveTo(cx, topY - hh);
  ctx.lineTo(cx + hw, topY);
  ctx.lineTo(cx, topY + hh);
  ctx.lineTo(cx - hw, topY);
  ctx.closePath();
  ctx.fill();

  // 4) Precision Micro-Bevel Highlight along Top-Left & Top-Right Architectural Ridges
  ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.72 + 0.25 * lift).toFixed(3) + ')';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath();
  ctx.moveTo(cx - hw, topY);
  ctx.lineTo(cx, topY - hh);
  ctx.lineTo(cx + hw, topY);
  ctx.stroke();

  // Crisp subtle vertical front ridge line separating left & right planes
  ctx.strokeStyle = 'rgba(255, 253, 248, 0.52)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(cx, topY + hh);
  ctx.lineTo(cx, baseY + hh + 30 * S);
  ctx.stroke();

  // 5) Selective Brushed Champagne-Gold Architectural Inlay Frame on Tallest Wave Crests!
  if (lift > 0.64) {
    const gAmt = Math.min(1, (lift - 0.64) / 0.24);
    const iw = hw * 0.64;
    const ih = hh * 0.64;
    ctx.strokeStyle = 'rgba(192, 144, 54, ' + (0.94 * gAmt).toFixed(3) + ')';
    ctx.lineWidth = (2.8 + 1.0 * gAmt) * S;
    ctx.beginPath();
    ctx.moveTo(cx, topY - ih);
    ctx.lineTo(cx + iw, topY);
    ctx.lineTo(cx, topY + ih);
    ctx.lineTo(cx - iw, topY);
    ctx.closePath();
    ctx.stroke();

    if (gAmt > 0.28) {
      ctx.fillStyle = 'rgba(218, 174, 86, ' + (0.20 * gAmt).toFixed(3) + ')';
      ctx.fill();
    }
  }
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initIsoAssets(W, H, S);

  // 1) Warm Museum Alabaster Studio Background
  const bg = ctx.createRadialGradient(
    W * 0.48, H * (isPortrait ? 0.30 : 0.28), 80 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.68
  );
  bg.addColorStop(0.0, '#FDFBF8');
  bg.addColorStop(0.45, '#F4F1EA');
  bg.addColorStop(0.84, '#E7E2D8');
  bg.addColorStop(1.0, '#DCD6CA');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2) Full-Bleed Monumental Isometric Geometry (fills width cleanly + generous quiet upper gallery space!)
  const tileW = (isPortrait ? 205 : 262) * S;
  const tileH = tileW * 0.52;
  const halfW = tileW * 0.5;
  const halfH = tileH * 0.5;

  const originX = W * 0.50;
  const originY = H * (isPortrait ? 0.66 : 0.68);
  const midC = (cache.cols - 1) * 0.5;
  const midR = (cache.rows - 1) * 0.5;

  const minHeight = (isPortrait ? 52 : 56) * S;
  const maxLift = (isPortrait ? 335 : 350) * S;

  // 3) Render back-to-front sculpted monoliths with balanced twin-crest harmonic motion
  for (let i = 0; i < cache.cells.length; i++) {
    const c = cache.cells[i];
    const dc = c.gx - midC;
    const dr = c.gy - midR;
    const sx = originX + (dc - dr) * halfW;
    const sy = originY + (dc + dr) * halfH;
    // Skip columns completely offscreen for speed!
    if (sx < -tileW || sx > W + tileW || sy < -tileH || sy > H + maxLift + tileH * 2) continue;

    // Symmetric dual-ridge wave so TWO golden architectural peaks shine cleanly across frame at f120!
    const wA = Math.cos((c.un - 0.32) * Math.PI * 2.4 - phase) * 0.52;
    const wB = Math.cos((c.vn - 0.50) * Math.PI * 2.1 + phase) * 0.36;
    const wC = Math.sin((c.un + c.vn) * Math.PI * 2.0 - phase) * 0.16;
    const raw = (wA + wB + wC + 1.04) / 2.08;
    const crestAmt = Math.max(0, Math.min(1, raw));
    const smoothElev = crestAmt * crestAmt * (3 - 2 * crestAmt);
    const height = minHeight + smoothElev * maxLift;

    drawMonolith(ctx, sx, sy, halfW, halfH, height, crestAmt, S);
  }

  // 4) Soft atmospheric gallery horizon mist across upper ~32% so corporate headlines float effortlessly!
  const topMist = ctx.createLinearGradient(0, 0, 0, H * (isPortrait ? 0.42 : 0.38));
  topMist.addColorStop(0.0, 'rgba(251, 249, 245, 1.0)');
  topMist.addColorStop(0.56, 'rgba(246, 243, 237, 0.88)');
  topMist.addColorStop(0.84, 'rgba(244, 241, 234, 0.32)');
  topMist.addColorStop(1.0, 'rgba(244, 241, 234, 0.0)');
  ctx.fillStyle = topMist;
  ctx.fillRect(0, 0, W, H * (isPortrait ? 0.42 : 0.38));

  // Minimal Swiss gallery hairline framing ticks
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  ctx.strokeStyle = 'rgba(72, 66, 56, 0.22)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(pad, pad + brk); ctx.lineTo(pad, pad); ctx.lineTo(pad + brk, pad);
  ctx.moveTo(W - pad - brk, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + brk);
  ctx.moveTo(pad, H - pad - brk); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + brk, H - pad);
  ctx.moveTo(W - pad - brk, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - brk);
  ctx.stroke();

  // 5) Native 1:1 256x256 warm archival alabaster paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'iso_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `iso_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white isometric architectural blocks wave gold vertical 4K.mp4'
      : 'Minimalist white isometric architectural blocks wave gold 4K loop.mp4';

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
    const cropPath = path.join(outDir, `iso_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.45);
    const cy = Math.round((height - ch) * 0.48);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

