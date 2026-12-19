import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Native 4K Crisp White Architectural Wireframe Perspective Grid Seamless Loop
// Inspired by top-selling Adobe Stock contributor swatch+soda, elevated with:
// - True 3D perspective projection of sculpted undulating architectural CAD floor + subtle upper horizon canopy
// - Hierarchical structural line weights (major structural ribs vs fine 4x4 sub-grid blueprint lines)
// - Precision CAD '+' registration crosshairs at major nodes + subtle traveling depth light pulse
// - Clean open central horizon copy-space for corporate/tech titles & logos
// - Pure #000000 background (works both standalone AND as instant Screen/Add blend overlay)
// - Mathematically exact 10.0s (300 frames @ 30fps) infinite seamless loop (f0 == f300)
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function terrainHeight(x, zWorld, phase) {
  // Sculpted gentle architectural wave topography (strictly periodic in zWorld with period 16.0 & phase 2*pi!)
  const kz = (Math.PI * 2) / 16.0;
  // Keep central corridor (|x| < 3.5) calmer for readability, gently rising sculptural hills on left/right flanks
  const flank = 0.32 + 0.68 * smoothstep(2.0, 12.0, Math.abs(x));
  const w1 = Math.sin(x * 0.34 + zWorld * kz + phase) * 0.44;
  const w2 = Math.cos(x * 0.56 - zWorld * kz * 2.0 + phase) * 0.20;
  const w3 = Math.sin(zWorld * kz + phase) * 0.14;
  return (w1 + w2) * flank + w3 * 0.6;
}

function project3D(x, y, z, W, H, focal) {
  const inv = focal / z;
  return [W * 0.5 + x * inv, H * 0.5 - y * inv, inv];
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = frameIdx / totalFrames; // 0 .. (N-1)/N, exact cyclic period 1.0!
  const phase = u * Math.PI * 2;

  // Pure #000000 background -> zero grey wash, 100% ready for Screen/Add compositing!
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Camera glides forward by EXACTLY 16.0 world units (= 4 major structural bays of 4.0 units!)
  // Every grid line & terrain crest aligns identically at u=0 and u=1!
  const camZ = u * 16.0;
  const isPortrait = H > W;
  const focal = Math.min(W, H) * (isPortrait ? 1.18 : 0.92);
  const zNear = 1.6;
  const zFar = 58.0;
  const yFloor = isPortrait ? -2.95 : -2.35;
  const yCeil = isPortrait ? 3.25 : 2.65;

  // Traveling subtle luminous scan wave gliding forward along Z once per seamless loop
  const scanRelZ = 4.0 + u * 50.0;

  // Helper to compute crisp perspective depth fade (fades smoothly to 0 at horizon -> zero aliasing!)
  function depthFade(zRel) {
    const nearIn = smoothstep(1.6, 3.6, zRel);
    const farOut = 1.0 - smoothstep(22.0, zFar - 2.0, zRel);
    return nearIn * farOut;
  }

  function scanBoost(zRel) {
    // Periodic soft luminous scan ring traveling down the corridor
    let d = Math.abs(zRel - scanRelZ);
    d = Math.min(d, Math.abs(zRel - (scanRelZ - 50.0)), Math.abs(zRel - (scanRelZ + 50.0)));
    return Math.exp(-(d * d) / 14.0);
  }

  // --- LAYER 1: SUBTLE UPPER ARCHITECTURAL CANOPY GRID (spacious open horizon center) ---
  ctx.save();
  ctx.lineCap = 'butt';
  const ceilMajorStep = 4.0;
  const xMaxCeil = 36;
  // Longitudinal ceiling ribs (major structural lines only -> airy, never crowded!)
  for (let x = -xMaxCeil; x <= xMaxCeil; x += ceilMajorStep) {
    if (Math.abs(x) < 2.0) continue; // open skylight center!
    ctx.beginPath();
    let started = false;
    for (let zRel = 2.0; zRel <= 48.0; zRel += 2.0) {
      const zW = camZ + zRel;
      const y = yCeil + Math.sin(x * 0.25 + zW * (Math.PI * 2 / 16.0) - phase) * 0.14;
      const [sx, sy] = project3D(x, y, zRel, W, H, focal);
      if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
    }
    const edgeFade = 1.0 - smoothstep(16.0, xMaxCeil, Math.abs(x));
    ctx.strokeStyle = 'rgba(215, 226, 244, ' + (0.21 * edgeFade).toFixed(3) + ')';
    ctx.lineWidth = 1.3 * S;
    ctx.stroke();
  }

  // Transverse ceiling ribs
  const firstCeilZ = Math.ceil((camZ + 2.2) / ceilMajorStep) * ceilMajorStep;
  for (let zW = firstCeilZ; zW <= camZ + 46.0; zW += ceilMajorStep) {
    const zRel = zW - camZ;
    const df = depthFade(zRel);
    if (df < 0.01) continue;
    const sb = scanBoost(zRel);
    ctx.beginPath();
    for (let x = -xMaxCeil; x <= xMaxCeil; x += 2.0) {
      const y = yCeil + Math.sin(x * 0.25 + zW * (Math.PI * 2 / 16.0) - phase) * 0.14;
      const [sx, sy] = project3D(x, y, zRel, W, H, focal);
      if (x === -xMaxCeil) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    const alpha = df * (0.19 + 0.16 * sb);
    ctx.strokeStyle = 'rgba(225, 236, 250, ' + alpha.toFixed(3) + ')';
    ctx.lineWidth = (1.2 + 0.6 * sb) * S;
    ctx.stroke();
  }
  ctx.restore();

  // --- LAYER 2: HERO SCULPTED 3D ARCHITECTURAL WIREFRAME FLOOR TERRAIN ---
  // Grid unit = 1.0 (fine blueprint sub-grid), Major structural bay = every 4.0 units!
  const xHalf = 32;
  const subStep = 1.0;
  const zMinW = Math.floor(camZ + zNear);
  const zMaxW = Math.ceil(camZ + zFar);

  // 2A) Transverse Z-lines (parallel to horizon, draped cleanly over 3D topography!)
  ctx.save();
  for (let zW = zMaxW; zW >= zMinW; zW -= subStep) {
    const zRel = zW - camZ;
    if (zRel < zNear || zRel > zFar) continue;
    const isMajor = (Math.round(zW) % 4 === 0);
    const df = depthFade(zRel);
    if (df < 0.008) continue;
    // Drop sub-lines smoothly earlier in the distance to prevent horizon moiré!
    const subFarFade = isMajor ? 1.0 : (1.0 - smoothstep(14.0, 32.0, zRel));
    if (subFarFade < 0.01) continue;

    const sb = scanBoost(zRel);
    const alpha = df * subFarFade * (isMajor ? (0.78 + 0.22 * sb) : (0.28 + 0.18 * sb));
    const perspScale = clamp(10.0 / zRel, 0.55, 1.45);
    const lw = (isMajor ? (2.3 + 0.9 * sb) : 1.15) * perspScale * S;

    ctx.beginPath();
    for (let x = -xHalf; x <= xHalf; x += 0.5) {
      const y = yFloor + terrainHeight(x, zW, phase);
      const [sx, sy] = project3D(x, y, zRel, W, H, focal);
      if (x === -xHalf) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = isMajor
      ? 'rgba(255, 255, 255, ' + clamp(alpha, 0, 1).toFixed(3) + ')'
      : 'rgba(186, 200, 222, ' + clamp(alpha, 0, 1).toFixed(3) + ')';
    ctx.lineWidth = lw;
    ctx.stroke();
  }

  // 2B) Longitudinal X-lines (converging cleanly into perspective infinity!)
  for (let x = -xHalf; x <= xHalf; x += subStep) {
    const isMajor = (Math.round(x) % 4 === 0);
    const edgeFade = 1.0 - smoothstep(18.0, xHalf, Math.abs(x));
    if (edgeFade < 0.02) continue;

    // Draw in depth bands so opacity & line width taper smoothly with perspective!
    const zBands = isMajor
      ? [1.8, 4.0, 7.5, 12.5, 19.0, 28.0, 40.0, 56.0]
      : [1.8, 4.0, 7.5, 12.5, 19.0, 29.0];

    for (let b = 0; b < zBands.length - 1; b++) {
      const zb0 = zBands[b];
      const zb1 = zBands[b + 1];
      const zMid = (zb0 + zb1) * 0.5;
      const df = depthFade(zMid);
      const subFar = isMajor ? 1.0 : (1.0 - smoothstep(14.0, 30.0, zMid));
      const sb = scanBoost(zMid);
      const alpha = df * edgeFade * subFar * (isMajor ? (0.76 + 0.24 * sb) : (0.26 + 0.16 * sb));
      if (alpha < 0.01) continue;

      const perspScale = clamp(10.0 / zMid, 0.55, 1.45);
      const lw = (isMajor ? (2.2 + 0.8 * sb) : 1.1) * perspScale * S;

      ctx.beginPath();
      const steps = 10;
      for (let k = 0; k <= steps; k++) {
        const zRel = zb0 + (zb1 - zb0) * (k / steps);
        const zW = camZ + zRel;
        const y = yFloor + terrainHeight(x, zW, phase);
        const [sx, sy] = project3D(x, y, zRel, W, H, focal);
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = isMajor
        ? 'rgba(255, 255, 255, ' + clamp(alpha, 0, 1).toFixed(3) + ')'
        : 'rgba(186, 200, 222, ' + clamp(alpha, 0, 1).toFixed(3) + ')';
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }
  ctx.restore();

  // --- LAYER 3: PRECISION CAD '+' NODE CROSSHAIRS & SUBTLE VERTICAL DATUM TICKS ---
  ctx.save();
  const firstMajorZ = Math.ceil((camZ + 2.4) / 4.0) * 4.0;
  for (let zW = firstMajorZ; zW <= camZ + 38.0; zW += 4.0) {
    const zRel = zW - camZ;
    const df = depthFade(zRel) * (1.0 - smoothstep(20.0, 38.0, zRel));
    if (df < 0.03) continue;
    const sb = scanBoost(zRel);

    for (let x = -24; x <= 24; x += 4) {
      const edgeFade = 1.0 - smoothstep(14.0, 24.0, Math.abs(x));
      if (edgeFade < 0.05) continue;
      const y = yFloor + terrainHeight(x, zW, phase);
      const [sx, sy, inv] = project3D(x, y, zRel, W, H, focal);
      if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) continue;

      const arm = clamp(0.16 * inv, 3.0 * S, 16.0 * S);
      const nodeAlpha = clamp(df * edgeFade * (0.75 + 0.25 * sb), 0, 1);

      // Crisp '+' CAD crosshair marker
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + nodeAlpha.toFixed(3) + ')';
      ctx.lineWidth = clamp(1.8 * (10.0 / zRel) * S, 1.0 * S, 2.6 * S);
      ctx.beginPath();
      ctx.moveTo(sx - arm, sy);
      ctx.lineTo(sx + arm, sy);
      ctx.moveTo(sx, sy - arm);
      ctx.lineTo(sx, sy + arm);
      ctx.stroke();

      // Luminous micro-node center dot when swept by the scan pulse
      if (sb > 0.15) {
        const dotR = clamp(0.055 * inv, 2.0 * S, 6.5 * S);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + clamp(nodeAlpha * sb, 0, 1).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // --- LAYER 4: WHISPER-CRISP ARCHITECTURAL HORIZON DATUM HAIRLINE (clean editorial framing) ---
  ctx.save();
  const hGrad = ctx.createLinearGradient(W * 0.12, H * 0.5, W * 0.88, H * 0.5);
  hGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
  hGrad.addColorStop(0.28, 'rgba(230, 238, 250, 0.22)');
  hGrad.addColorStop(0.50, 'rgba(255, 255, 255, 0.34)');
  hGrad.addColorStop(0.72, 'rgba(230, 238, 250, 0.22)');
  hGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.strokeStyle = hGrad;
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(W * 0.12, H * 0.5);
  ctx.lineTo(W * 0.88, H * 0.5);
  ctx.stroke();
  ctx.restore();
}
`;

function parseCli(argv) {
  const opts = { mode: 'video', aspect: '16:9', stillFrame: 90, fps: 30, durationSec: 10 };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') {
      opts.mode = 'still';
      if (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.stillFrame = Number(argv[++i]);
    } else if (argv[i] === '--aspect') opts.aspect = argv[++i];
    else if (argv[i] === '--fps') opts.fps = Number(argv[++i]);
  }
  return opts;
}

async function main() {
  const opts = parseCli(process.argv.slice(2));
  const isVertical = opts.aspect === '9:16';
  const width = isVertical ? 2160 : 3840;
  const height = isVertical ? 3840 : 2160;
  const frames = opts.durationSec * opts.fps;
  const t0 = Date.now();

  if (opts.mode === 'still') {
    const outDir = path.join(STUDIO_DIR, 'tmp_tier1_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `wireframe_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `wireframe_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    // Crop 100% native 4K detail right over the foreground sculpted grid lines & '+' CAD crosshairs
    const cropX = Math.round(width * 0.5 - 480);
    const cropY = Math.round(height * 0.56);
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Crisp white architectural wireframe perspective grid vertical 4K loop.mp4'
    : 'Crisp white architectural wireframe perspective grid on black 4K loop.mp4';
  const outMp4 = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K', filename);

  console.log(`[Render Wireframe 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath: outMp4,
    width,
    height,
    fps: opts.fps,
    frames,
    crf: 14,
    onProgress: (done, total) => {
      if (done === 1 || done % 30 === 0 || done === total) {
        console.log(`  frame ${done}/${total} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    },
  });

  const probe = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,r_frame_rate,codec_name,pix_fmt,bit_rate:format=duration,size',
    '-of', 'default=nw=1', outMp4,
  ], { encoding: 'utf8' });
  console.log(`\n[DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s]\n${probe}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
