import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_007 Concept 2: Minimalist Gallery White Sculpted Hexagonal Honeycomb Mosaic Wave Loop
// - Architectural matte alabaster bas-relief hexagonal tiles breathing in a smooth twin-crest 3D wave
// - Zero per-hex createLinearGradient() (Batch 4 Audit Rule #1!) -> ultra-fast ~75-85s local 4K render!
// - Selective brushed champagne-gold recessed hexagonal inlay frames on tallest wave crests + sunlit bevel rims
// - Exact 2*pi periodic seamless loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
const HEX_ANGLES = [];
for (let k = 0; k < 6; k++) {
  const a = (Math.PI / 3) * k - Math.PI / 6; // pointy-top architectural hexagons
  HEX_ANGLES.push({ c: Math.cos(a), s: Math.sin(a) });
}

function initHexAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._hexCache && window._hexCache.key === key) return window._hexCache;
  const isPortrait = H > W;

  // 1) Native 1:1 256x256 warm museum alabaster paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 64819;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 200;
    gid.data[i] = v; gid.data[i + 1] = v - 2; gid.data[i + 2] = v - 6;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // 2) Pre-bake warm gallery studio background ONCE
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.0, '#F5F2EB');
  bg.addColorStop(0.5, '#EAE5DB');
  bg.addColorStop(1.0, '#DFD9CC');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // 3) Pre-compute full-bleed hexagonal architectural grid coordinates
  const hexR = (isPortrait ? 132 : 146) * S;
  const dx = Math.sqrt(3) * hexR;
  const dy = 1.5 * hexR;
  const cells = [];
  const startY = H * (isPortrait ? 0.24 : 0.20);
  const cols = Math.ceil(W / dx) + 2;
  const rows = Math.ceil((H - startY) / dy) + 3;

  for (let r = -1; r < rows; r++) {
    const py = startY + r * dy;
    const xOff = (r & 1) ? dx * 0.5 : 0;
    for (let c = -1; c < cols; c++) {
      const px = c * dx + xOff;
      if (px < -hexR * 1.2 || px > W + hexR * 1.2 || py < startY - hexR || py > H + hexR * 1.4) continue;
      cells.push({
        x: px,
        y: py,
        un: px / W,
        vn: (py - startY) / Math.max(1, H - startY),
      });
    }
  }

  window._hexCache = { key, bgCanvas, grainCanvas: gc, hexR, cells };
  return window._hexCache;
}

function traceHex(ctx, cx, cy, r) {
  ctx.beginPath();
  ctx.moveTo(cx + HEX_ANGLES[0].c * r, cy + HEX_ANGLES[0].s * r);
  for (let k = 1; k < 6; k++) {
    ctx.lineTo(cx + HEX_ANGLES[k].c * r, cy + HEX_ANGLES[k].s * r);
  }
  ctx.closePath();
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initHexAssets(W, H, S);
  const { hexR, cells } = cache;

  // 1) Blit pre-baked alabaster shadow base
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw sculpted hexagonal bas-relief mosaic tiles (ZERO per-tile gradient allocation -> blazing fast!)
  const tileR = hexR * 0.90;
  const innerGoldR = tileR * 0.68;

  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    // Balanced diagonal twin-crest wave so TWO golden architectural clusters gleam symmetrically left & right!
    const w1 = Math.cos((c.un * 2.2 - c.vn * 0.9 - 0.12) * Math.PI * 2.0 - phase) * 0.54;
    const w2 = Math.cos((c.vn * 1.4 + c.un * 0.6 - 0.35) * Math.PI * 2.0 + phase) * 0.32;
    const w3 = Math.sin((c.un * 1.2 + c.vn * 1.1) * Math.PI * 2.0 - phase) * 0.16;
    const elev = Math.max(0, Math.min(1, (w1 + w2 + w3 + 1.02) / 2.04));
    const smoothE = elev * elev * (3 - 2 * elev);

    const liftPx = smoothE * 28 * S;
    const hx = c.x - liftPx * 0.28;
    const hy = c.y - liftPx * 0.46;

    // A) Directional lower-right studio cast shadow (scales smoothly with tile elevation!)
    const shOff = (7 + 22 * smoothE) * S;
    traceHex(ctx, hx + shOff * 0.72, hy + shOff, tileR * 0.99);
    ctx.fillStyle = 'rgba(116, 106, 90, ' + (0.12 + 0.18 * smoothE).toFixed(3) + ')';
    ctx.fill();

    // B) Lower-right sculpted architectural stone thickness wall
    const wallOff = (4 + 8 * smoothE) * S;
    traceHex(ctx, hx + wallOff * 0.5, hy + wallOff * 0.7, tileR);
    const wR = Math.round(204 + smoothE * 14);
    const wG = Math.round(198 + smoothE * 14);
    const wB = Math.round(188 + smoothE * 13);
    ctx.fillStyle = 'rgb(' + wR + ',' + wG + ',' + wB + ')';
    ctx.fill();

    // C) Sunlit matte museum alabaster top hexagonal face
    traceHex(ctx, hx, hy, tileR);
    const fR = Math.round(237 + smoothE * 17);
    const fG = Math.round(233 + smoothE * 17);
    const fB = Math.round(225 + smoothE * 16);
    ctx.fillStyle = 'rgb(' + fR + ',' + fG + ',' + fB + ')';
    ctx.fill();

    // D) Crisp sunlit upper-left bevel highlight along top 3 edges (vertices 3 -> 4 -> 5 -> 0)
    ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.62 + 0.34 * smoothE).toFixed(3) + ')';
    ctx.lineWidth = 2.2 * S;
    ctx.beginPath();
    ctx.moveTo(hx + HEX_ANGLES[3].c * tileR, hy + HEX_ANGLES[3].s * tileR);
    ctx.lineTo(hx + HEX_ANGLES[4].c * tileR, hy + HEX_ANGLES[4].s * tileR);
    ctx.lineTo(hx + HEX_ANGLES[5].c * tileR, hy + HEX_ANGLES[5].s * tileR);
    ctx.lineTo(hx + HEX_ANGLES[0].c * tileR, hy + HEX_ANGLES[0].s * tileR);
    ctx.stroke();

    // E) Brushed champagne-gold recessed hexagonal inlay frame on tallest wave crests!
    if (smoothE > 0.66) {
      const gAmt = Math.min(1, (smoothE - 0.66) / 0.24);
      traceHex(ctx, hx, hy, innerGoldR);
      ctx.strokeStyle = 'rgba(194, 146, 56, ' + (0.92 * gAmt).toFixed(3) + ')';
      ctx.lineWidth = (2.6 + 1.0 * gAmt) * S;
      ctx.stroke();
      if (gAmt > 0.28) {
        ctx.fillStyle = 'rgba(218, 174, 86, ' + (0.16 * gAmt).toFixed(3) + ')';
        ctx.fill();
      }
    }
  }

  // 3) Soft atmospheric luminous gallery top mist across upper ~32% for effortless corporate headlines!
  const mistH = H * (isPortrait ? 0.38 : 0.34);
  const topMist = ctx.createLinearGradient(0, 0, 0, mistH);
  topMist.addColorStop(0.0, 'rgba(252, 250, 246, 1.0)');
  topMist.addColorStop(0.55, 'rgba(248, 245, 239, 0.90)');
  topMist.addColorStop(0.84, 'rgba(245, 242, 235, 0.35)');
  topMist.addColorStop(1.0, 'rgba(245, 242, 235, 0.0)');
  ctx.fillStyle = topMist;
  ctx.fillRect(0, 0, W, mistH);

  // Subtle architectural corner brackets
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  ctx.strokeStyle = 'rgba(78, 70, 58, 0.22)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(pad, pad + brk); ctx.lineTo(pad, pad); ctx.lineTo(pad + brk, pad);
  ctx.moveTo(W - pad - brk, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + brk);
  ctx.moveTo(pad, H - pad - brk); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + brk, H - pad);
  ctx.moveTo(W - pad - brk, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - brk);
  ctx.stroke();

  // 4) Native 1:1 256x256 warm museum archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'hex_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `hex_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white hexagonal honeycomb mosaic wave gold vertical 4K.mp4'
      : 'Minimalist white hexagonal honeycomb mosaic wave gold 4K loop.mp4';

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
    const cropPath = path.join(outDir, `hex_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.55);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
