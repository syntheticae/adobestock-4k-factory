import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Batch 2 Video #3: Authentic 35mm Cinema Film Dust, Micro-Scratches & Warm Anamorphic Edge Light Leak
// - Clean Pure Overlay on #000000 (NO forced border -> drop straight into Screen / Add mode over ANY footage!)
// - Authentic 24fps film cadence (240 frames = 10.0s exact periodic seamless loop!)
// - 3 refined optical layers:
//     1) Warm Kodak-emulsion amber/champagne/rose-gold anamorphic light leaks blooming organically from the
//        left & right edges (central 65% stays crystal clear so buyer footage shines through!)
//     2) Ultra-crisp 4K irregular vector dust motes + occasional fine curved emulsion hairs (ZERO blurry circles!)
//     3) Delicate vertical projector micro-scratches & whisper-thin horizontal anamorphic optical streak
// - Mathematically exact periodic loop (SSIM(f0, f240) = 1.000000) + dramatic warm bloom at t=5.0s (50% thumbnail!)
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Deterministic PRNG seeded strictly by cyclic frame index (frameIdx % totalFrames) -> exact f0 == fN loop!
function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawOrganicSpeck(ctx, x, y, r, rand, alpha) {
  // Irregular crisp 5-to-7 vertex polygon dust mote (authentic 4K optical film scan, NEVER blurry circles!)
  const verts = 5 + Math.floor(rand() * 3);
  ctx.fillStyle = 'rgba(255, 248, 236, ' + alpha.toFixed(3) + ')';
  ctx.beginPath();
  for (let i = 0; i < verts; i++) {
    const a = (i / verts) * Math.PI * 2 + rand() * 0.45;
    const rad = r * (0.55 + rand() * 0.72);
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawEmulsionHair(ctx, x, y, len, rand, S, alpha) {
  const ang = rand() * Math.PI * 2;
  const x2 = x + Math.cos(ang) * len;
  const y2 = y + Math.sin(ang) * len;
  const cx = (x + x2) * 0.5 + (rand() - 0.5) * len * 0.75;
  const cy = (y + y2) * 0.5 + (rand() - 0.5) * len * 0.75;
  ctx.strokeStyle = 'rgba(255, 245, 228, ' + alpha.toFixed(3) + ')';
  ctx.lineWidth = (1.1 + rand() * 0.9) * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

// Lightweight 512x512 radially-feathered micro-dither sprite (breaks 8-bit yuv420p crimson-to-black banding while keeping center 100% #000000!)
function getBloomDither() {
  if (window._filmBloomDither) return window._filmBloomDither;
  const sz = 512;
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  const id = g.createImageData(sz, sz);
  let sd = 88421;
  for (let i = 0; i < id.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 0;
    id.data[i] = v;
    id.data[i + 1] = Math.round(v * 0.65);
    id.data[i + 2] = Math.round(v * 0.35);
    id.data[i + 3] = 5; // subtle warm filmic emulsion micro-dither
  }
  g.putImageData(id, 0, 0);
  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(sz * 0.5, sz * 0.5, 6, sz * 0.5, sz * 0.5, sz * 0.5);
  mask.addColorStop(0.0, 'rgba(255, 255, 255, 0.78)');
  mask.addColorStop(0.50, 'rgba(255, 255, 255, 0.42)');
  mask.addColorStop(0.84, 'rgba(255, 255, 255, 0.05)');
  mask.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  g.fillStyle = mask;
  g.fillRect(0, 0, sz, sz);
  window._filmBloomDither = c;
  return c;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isVert = H > W;
  const fMod = ((frameIdx % totalFrames) + totalFrames) % totalFrames;
  const u = fMod / totalFrames;
  const phase = u * Math.PI * 2.0;

  // Pure #000000 canvas for instant lossless Screen / Add blend mode
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // --- LAYER 1: AUTHENTIC KODAK VISION3 WARM AMBER / GOLD / RUBY ANAMORPHIC EDGE LIGHT LEAKS ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  const leftPulse = 0.50 + 0.50 * (0.5 + 0.5 * Math.cos(phase - Math.PI));       // peaks at u=0.5 (t=5s!)
  const rightPulse = 0.38 + 0.62 * (0.5 + 0.5 * Math.cos(phase - Math.PI * 0.85));
  const topCornerPulse = 0.30 + 0.55 * (0.5 + 0.5 * Math.cos(phase * 2.0 + 0.7));

  // 1A) Primary Left Edge Film-Gate Burn (on 9:16 diagonally balanced upper-left so center portrait subject stays clear!)
  const lx = W * (-0.035 + 0.04 * Math.sin(phase));
  const ly = H * (isVert ? (0.31 + 0.08 * Math.sin(phase + 0.5)) : (0.50 + 0.12 * Math.sin(phase + 0.5)));
  const lRx = W * (isVert ? (0.42 + 0.05 * leftPulse) : (0.31 + 0.045 * leftPulse));
  const lRy = H * (isVert ? 0.38 : 0.76);
  ctx.save();
  ctx.translate(lx, ly);
  ctx.scale(lRx / lRy, 1.0);
  const gLeft = ctx.createRadialGradient(0, 0, 12 * S, 0, 0, lRy);
  gLeft.addColorStop(0.00, 'rgba(255, 242, 206, ' + (0.86 * leftPulse).toFixed(3) + ')');
  gLeft.addColorStop(0.18, 'rgba(255, 190, 96, '  + (0.72 * leftPulse).toFixed(3) + ')');
  gLeft.addColorStop(0.42, 'rgba(232, 96, 36, '   + (0.44 * leftPulse).toFixed(3) + ')');
  gLeft.addColorStop(0.68, 'rgba(156, 26, 32, '   + (0.19 * leftPulse).toFixed(3) + ')');
  gLeft.addColorStop(0.88, 'rgba(72, 10, 18, '    + (0.05 * leftPulse).toFixed(3) + ')');
  gLeft.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gLeft;
  ctx.beginPath();
  ctx.arc(0, 0, lRy, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 1B) Secondary Right Edge Warm Amber-Rose Emulsion Leak (lower-right diagonal balance on 9:16!)
  const rx = W * (1.03 - 0.03 * Math.cos(phase));
  const ry = H * (isVert ? (0.72 + 0.09 * Math.cos(phase + 1.1)) : (0.42 + 0.16 * Math.cos(phase + 1.1)));
  const rRx = W * (isVert ? (0.38 + 0.04 * rightPulse) : (0.27 + 0.04 * rightPulse));
  const rRy = H * (isVert ? 0.36 : 0.70);
  ctx.save();
  ctx.translate(rx, ry);
  ctx.scale(rRx / rRy, 1.0);
  const gRight = ctx.createRadialGradient(0, 0, 12 * S, 0, 0, rRy);
  gRight.addColorStop(0.00, 'rgba(255, 236, 198, ' + (0.72 * rightPulse).toFixed(3) + ')');
  gRight.addColorStop(0.22, 'rgba(246, 152, 74, '  + (0.54 * rightPulse).toFixed(3) + ')');
  gRight.addColorStop(0.50, 'rgba(198, 64, 48, '   + (0.26 * rightPulse).toFixed(3) + ')');
  gRight.addColorStop(0.78, 'rgba(108, 22, 34, '   + (0.08 * rightPulse).toFixed(3) + ')');
  gRight.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gRight;
  ctx.beginPath();
  ctx.arc(0, 0, rRy, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 1C) Organic Secondary Optical Prism Bounce
  const cx3 = W * (0.14 + 0.03 * Math.cos(phase));
  const cy3 = H * (isVert ? (0.10 + 0.04 * Math.sin(phase)) : (0.15 + 0.07 * Math.sin(phase)));
  const r3 = 740 * S;
  const gTop = ctx.createRadialGradient(cx3, cy3, 10 * S, cx3, cy3, r3);
  gTop.addColorStop(0.00, 'rgba(255, 214, 146, ' + (0.34 * topCornerPulse).toFixed(3) + ')');
  gTop.addColorStop(0.40, 'rgba(228, 114, 44, '  + (0.16 * topCornerPulse).toFixed(3) + ')');
  gTop.addColorStop(0.75, 'rgba(128, 30, 26, '   + (0.04 * topCornerPulse).toFixed(3) + ')');
  gTop.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gTop;
  ctx.beginPath();
  ctx.arc(cx3, cy3, r3, 0, Math.PI * 2);
  ctx.fill();

  // 1D) TRUE GAUSSIAN-FEATHERED HORIZONTAL ANAMORPHIC OPTICAL STREAKS (ZERO hard rectangle edges!)
  const streakY = ly - 32 * S;
  ctx.save();
  ctx.translate(W * 0.02, streakY);
  ctx.scale(isVert ? 16.5 : 26.0, 1.0);
  const streakR = (isVert ? 74 : 88) * S;
  const gStreak = ctx.createRadialGradient(0, 0, 1 * S, 0, 0, streakR);
  gStreak.addColorStop(0.00, 'rgba(255, 240, 206, ' + (0.48 * leftPulse).toFixed(3) + ')');
  gStreak.addColorStop(0.14, 'rgba(255, 204, 132, ' + (0.28 * leftPulse).toFixed(3) + ')');
  gStreak.addColorStop(0.36, 'rgba(232, 128, 62, '  + (0.11 * leftPulse).toFixed(3) + ')');
  gStreak.addColorStop(0.68, 'rgba(164, 52, 34, '   + (0.03 * leftPulse).toFixed(3) + ')');
  gStreak.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gStreak;
  ctx.beginPath();
  ctx.arc(0, 0, streakR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(W * 0.98, ry + 42 * S);
  ctx.scale(isVert ? 14.5 : 22.0, 1.0);
  const streakR2 = (isVert ? 60 : 68) * S;
  const gStreak2 = ctx.createRadialGradient(0, 0, 1 * S, 0, 0, streakR2);
  gStreak2.addColorStop(0.00, 'rgba(255, 232, 196, ' + (0.34 * rightPulse).toFixed(3) + ')');
  gStreak2.addColorStop(0.22, 'rgba(238, 146, 84, '  + (0.14 * rightPulse).toFixed(3) + ')');
  gStreak2.addColorStop(0.60, 'rgba(164, 48, 42, '   + (0.03 * rightPulse).toFixed(3) + ')');
  gStreak2.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gStreak2;
  ctx.beginPath();
  ctx.arc(0, 0, streakR2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 1E) Radially-feathered anti-banding micro-dither inside left & right warm blooms ONLY (zero crimson 8-bit steps, pure #000000 center!)
  const ditherTile = getBloomDither();
  ctx.globalAlpha = 0.85 * leftPulse;
  ctx.drawImage(ditherTile, lx - lRx, ly - lRy, lRx * 2, lRy * 2);
  ctx.globalAlpha = 0.85 * rightPulse;
  ctx.drawImage(ditherTile, rx - rRx, ry - rRy, rRx * 2, rRy * 2);
  ctx.globalAlpha = 1.0;
  ctx.restore();

  // --- LAYER 2: ORGANIC BROKEN VERTICAL 35MM PROJECTOR MICRO-SCRATCHES (intermittent, NEVER ruler-straight!) ---
  const rand = mulberry32(900100 + fMod * 7919);

  ctx.save();
  const scratches = [
    { xBase: 0.185, drift: 0.009, freq: 2, ph: 0.2, width: 1.5, maxA: 0.34 },
    { xBase: 0.742, drift: 0.007, freq: 3, ph: 1.9, width: 1.3, maxA: 0.28 },
    { xBase: 0.395, drift: 0.006, freq: 1, ph: 3.4, width: 1.1, maxA: 0.20 },
    { xBase: 0.618, drift: 0.008, freq: 2, ph: 4.8, width: 1.0, maxA: 0.18 },
  ];
  for (let s = 0; s < scratches.length; s++) {
    const sc = scratches[s];
    const vis = Math.pow(0.5 + 0.5 * Math.sin(phase * sc.freq + sc.ph), 1.6);
    if (vis < 0.08) continue;
    const sxBase = W * (sc.xBase + Math.sin(phase * 2.0 + sc.ph) * sc.drift);
    const flicker = 0.60 + 0.40 * Math.sin(phase * 12.0 + s * 2.7);

    // Draw 3-5 broken organic vertical micro-segments (authentic emulsion drag marks, NOT a solid vector rule!)
    const segs = 3 + Math.floor(rand() * 3);
    for (let k = 0; k < segs; k++) {
      const y0 = rand() * H * 0.82;
      const segLen = H * (0.08 + rand() * 0.28);
      const y1 = Math.min(H, y0 + segLen);
      const xOff = (rand() - 0.5) * 4.0 * S;
      const aSeg = sc.maxA * vis * flicker * (0.45 + rand() * 0.55);

      const sg = ctx.createLinearGradient(sxBase + xOff, y0, sxBase + xOff, y1);
      sg.addColorStop(0.0, 'rgba(255, 246, 232, 0)');
      sg.addColorStop(0.20, 'rgba(255, 246, 232, ' + aSeg.toFixed(3) + ')');
      sg.addColorStop(0.80, 'rgba(255, 246, 232, ' + (aSeg * 0.75).toFixed(3) + ')');
      sg.addColorStop(1.0, 'rgba(255, 246, 232, 0)');
      ctx.strokeStyle = sg;
      ctx.lineWidth = (sc.width * (0.7 + rand() * 0.6)) * S;
      ctx.beginPath();
      ctx.moveTo(sxBase + xOff, y0);
      ctx.quadraticCurveTo(sxBase + xOff + (rand() - 0.5) * 3.5 * S, (y0 + y1) * 0.5, sxBase + xOff + (rand() - 0.5) * 2.2 * S, y1);
      ctx.stroke();
    }
  }
  ctx.restore();

  // --- LAYER 3: ULTRA-CRISP 4K ORGANIC FILM DUST MOTES, MICRO-FLECKS & CURVED EMULSION HAIRS (TRUE 24FPS) ---
  // Seeded purely from fMod so frame 0 == frame 240 bit-for-bit!
  // 3A) 96 crisp multi-scale organic dust flecks (mix of micro-pinpoints + medium irregular emulsion specs!)
  const moteCount = 96;
  for (let i = 0; i < moteCount; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const isHeroSpeck = rand() < 0.14;
    const r = (isHeroSpeck ? (3.8 + rand() * 5.2) : (1.2 + Math.pow(rand(), 2.2) * 3.2)) * S;
    const alpha = isHeroSpeck ? (0.46 + rand() * 0.44) : (0.18 + Math.pow(rand(), 1.6) * 0.62);
    drawOrganicSpeck(ctx, x, y, r, rand, alpha);
  }

  // 3B) 7-10 delicate curved emulsion hairs / micro-fibers per frame (classic 35mm analog cinema texture!)
  const hairCount = 7 + Math.floor(rand() * 4);
  for (let h = 0; h < hairCount; h++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = (18 + rand() * 52) * S;
    const alpha = 0.28 + rand() * 0.48;
    drawEmulsionHair(ctx, x, y, len, rand, S, alpha);
  }

  // 3C) 4 subtle organic film-gate micro-lint clusters near outer thirds (rich authentic optical detail!)
  for (let g = 0; g < 4; g++) {
    const x = (rand() < 0.5 ? rand() * 0.30 : 0.70 + rand() * 0.30) * W;
    const y = rand() * H;
    const r = (2.8 + rand() * 4.4) * S;
    const alpha = 0.34 + rand() * 0.42;
    drawOrganicSpeck(ctx, x, y, r, rand, alpha);
    // Tiny paired satellite speck beside it
    drawOrganicSpeck(ctx, x + (rand() - 0.5) * 18 * S, y + (rand() - 0.5) * 18 * S, r * 0.45, rand, alpha * 0.7);
  }
}
`;

function parseCli(argv) {
  const opts = { mode: 'video', aspect: '16:9', stillFrame: 120, fps: 24, durationSec: 10, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') {
      opts.mode = 'still';
      if (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.stillFrame = Number(argv[++i]);
    } else if (argv[i] === '--aspect') opts.aspect = argv[++i];
    else if (argv[i] === '--fps') opts.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') opts.outDir = argv[++i];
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
    const outDir = path.join(STUDIO_DIR, 'tmp_batch2_proof');
    fs.mkdirSync(outDir, { recursive: true });
    const outPng = path.join(outDir, `film_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `film_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    const cropX = Math.round(width * 0.06);
    const cropY = Math.round(height * (isVertical ? 0.24 : 0.32));
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} f=${opts.stillFrame} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Authentic 35mm film dust scratches anamorphic light leak vertical 4K.mp4'
    : 'Authentic 35mm film dust scratches warm anamorphic light leak 4K loop.mp4';
  const targetDir = opts.outDir ? path.resolve(opts.outDir) : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K'), 8);
  const outMp4 = path.join(targetDir, filename);

  console.log(`[Render 35mm Film Overlay 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath: outMp4,
    width,
    height,
    fps: opts.fps,
    frames,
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
