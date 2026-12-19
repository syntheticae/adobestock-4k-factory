import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_005 Concept 2: Minimalist Gallery White Sculptural Bas-Relief Concentric Acoustic Ripples
// - Tactile Apple / Kinfolk quiet-luxury architectural alabaster plaster waves + fine champagne inlays
// - 3-pass directional studio-lit concentric ridge geometry (lower-right cast shadow, sculpted alabaster
//   wall, sunlit upper-left bevel rim, hairline brushed champagne-gold ridge crest)
// - Zero shadowBlur, zero inner-loop gradient allocation -> blazing ~70-85s local 4K render!
// - Exact periodic wave propagation -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function initRipplesAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._ripCache && window._ripCache.key === key) return window._ripCache;

  // Native 1:1 256x256 warm museum alabaster archival paper micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 82913;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 200;
    gid.data[i] = v; gid.data[i + 1] = v - 2; gid.data[i + 2] = v - 5;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // Pre-bake subtle static warm studio vignette + architectural cardinal drafting marks ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const isPortrait = H > W;
  // Golden-ratio architectural focal point (generous clean copy-space on opposite quadrant!)
  const cx = W * (isPortrait ? 0.50 : 0.62);
  const cy = H * (isPortrait ? 0.58 : 0.54);

  const bg = bx.createRadialGradient(
    W * (isPortrait ? 0.36 : 0.38), H * 0.28, 60 * S,
    W * 0.50, H * 0.50, Math.hypot(W, H) * 0.72
  );
  bg.addColorStop(0.0, '#FDFBF7');
  bg.addColorStop(0.45, '#F4F1EA');
  bg.addColorStop(0.84, '#E8E3D9');
  bg.addColorStop(1.0, '#DDD6C9');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Whisper-quiet cardinal architectural crosshairs centered on acoustic focal origin
  bx.strokeStyle = 'rgba(78, 72, 62, 0.085)';
  bx.lineWidth = 1.3 * S;
  bx.beginPath();
  bx.moveTo(0, cy); bx.lineTo(W, cy);
  bx.moveTo(cx, 0); bx.lineTo(cx, H);
  bx.stroke();

  // Subtle architectural corner framing brackets
  const pad = (isPortrait ? 78 : 88) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(76, 68, 56, 0.22)';
  bx.lineWidth = 1.6 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  window._ripCache = { key, bgCanvas, grainCanvas: gc, cx, cy };
  return window._ripCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRipplesAssets(W, H, S);
  const { cx, cy } = cache;

  // 1) Blit pre-baked sunlit museum alabaster studio background
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw 14 concentric sculpted bas-relief architectural plaster wave rings!
  // Exact periodic expansion: ring i sits at normalized radial travel t = (i + u * 2) / N (2 exact ripple waves per 10s!)
  const ringCount = 13;
  const maxR = Math.hypot(W, H) * (isPortrait ? 0.68 : 0.72);
  const minR = 54 * S;

  // Light direction from upper-left (-0.707, -0.707) -> sunlit inner-top-left bevel, shaded lower-right shadow!
  for (let i = ringCount - 1; i >= 0; i--) {
    const rawT = (i + (u * 2.0)) % ringCount;
    const tn = rawT / ringCount; // 0..1 radial life
    // Smooth eased radial spacing (slightly tighter near focal core, grand wide waves outward!)
    const easedR = Math.pow(tn, 1.18);
    const rad = minR + easedR * (maxR - minR);

    // Smooth fade-in at core and fade-out at outer periphery
    const fadeIn = Math.min(1, tn / 0.09);
    const fadeOut = Math.min(1, (1 - tn) / 0.16);
    const vis = fadeIn * fadeIn * fadeOut;
    if (vis < 0.01) continue;

    // Gentle acoustic harmonic breath modulating ridge thickness
    const ridgeW = (24 + 34 * easedR) * S * (0.92 + 0.08 * Math.sin(tn * Math.PI * 2.0));
    const shOff = (7 + 9 * easedR) * S;

    // Pass A: Soft architectural lower-right cast shadow band (gives unmistakable 3D bas-relief elevation!)
    ctx.strokeStyle = 'rgba(136, 126, 110, ' + (0.20 * vis).toFixed(4) + ')';
    ctx.lineWidth = ridgeW * 1.16;
    ctx.beginPath();
    ctx.arc(cx + shOff * 1.35, cy + shOff * 1.55, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Pass B: Secondary tighter ambient occlusion contact shadow
    ctx.strokeStyle = 'rgba(118, 108, 92, ' + (0.26 * vis).toFixed(4) + ')';
    ctx.lineWidth = ridgeW * 0.86;
    ctx.beginPath();
    ctx.arc(cx + shOff * 0.65, cy + shOff * 0.75, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Pass C: Sculpted warm alabaster raised wave crest body
    ctx.strokeStyle = 'rgba(246, 243, 236, ' + (0.96 * vis).toFixed(4) + ')';
    ctx.lineWidth = ridgeW * 0.78;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Pass D: Crisp upper-left sunlit plaster specular highlight bevel
    ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.94 * vis).toFixed(4) + ')';
    ctx.lineWidth = ridgeW * 0.32;
    ctx.beginPath();
    ctx.arc(cx - shOff * 0.38, cy - shOff * 0.44, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Pass E: Razor-thin brushed champagne-gold architectural inlay ring along selected peak ridges!
    const goldStrength = Math.sin(tn * Math.PI);
    if (goldStrength > 0.20) {
      ctx.strokeStyle = 'rgba(196, 150, 62, ' + (0.58 * goldStrength * vis).toFixed(4) + ')';
      ctx.lineWidth = (2.1 + 1.1 * goldStrength) * S;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // 3) Sculpted Central Champagne-Gold & Alabaster Acoustic Core Medallion (breathes seamlessly!)
  const pulse = 1.0 + 0.06 * Math.cos(phase * 2.0);
  const coreR = 46 * S * pulse;
  // Core cast shadow
  ctx.fillStyle = 'rgba(116, 106, 90, 0.22)';
  ctx.beginPath(); ctx.arc(cx + 8 * S, cy + 10 * S, coreR * 1.05, 0, Math.PI * 2); ctx.fill();
  // Alabaster bezel disc
  ctx.fillStyle = '#FCFBF8';
  ctx.strokeStyle = 'rgba(194, 148, 60, 0.82)';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Brushed gold inner center orb
  const orbGrad = ctx.createRadialGradient(cx - 5 * S, cy - 5 * S, 1 * S, cx, cy, 17 * S);
  orbGrad.addColorStop(0.0, '#FFF2CE');
  orbGrad.addColorStop(0.45, '#CFA049');
  orbGrad.addColorStop(1.0, '#8E6722');
  ctx.fillStyle = orbGrad;
  ctx.beginPath(); ctx.arc(cx, cy, 16 * S, 0, Math.PI * 2); ctx.fill();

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
    ? path.join(STUDIO_DIR, 'renders', 'ripples_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `ripples_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white sculptural acoustic ripple rings gold vertical 4K.mp4'
      : 'Minimalist white sculptural acoustic ripple rings gold 4K loop.mp4';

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
    const cropPath = path.join(outDir, `ripples_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.56);
    const cy = Math.round((height - ch) * 0.52);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
