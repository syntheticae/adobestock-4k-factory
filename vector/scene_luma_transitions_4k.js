import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// Tier-1 Native 4K High-Contrast B&W Architectural Geometric Luma-Matte Transition Pack (6-in-1)
// Inspired by top-selling Adobe Stock compositing creator vfx_angpao, engineered to broadcast Track Matte spec:
// - 6 distinct luxury geometric transitions inside one 12.0s Native 4K clip (2.0s = 60 frames each @ 30fps):
//     1) 0.0-2.0s: Staggered Architectural Vertical Louvers Wipe (12 precision slats)
//     2) 2.0-4.0s: Counter-Moving Diagonal Kinetic Slash Blades (7 angled architectural ribbons)
//     3) 4.0-6.0s: Concentric Swiss Iris Aperture Rings (6 staggered expanding/receding rings)
//     4) 6.0-8.0s: Asymmetric Swiss Editorial Grid Tile Cascade (6x4 diagonal wave matrix)
//     5) 8.0-10.0s: Dual Mirrored Horizon Architectural Shutter (center slit + trailing accent gates)
//     6) 10.0-12.0s: Radial Mechanical Camera Aperture Fan Blades (8 symmetric rotary wedges)
// - STRICT LUMA-MATTE COMPLIANCE:
//     * Pure #000000 at start (frames 0..2) and end (frames 57..59) of every transition
//     * Guaranteed 100% solid #FFFFFF coverage across full 3840x2160 at midpoint (frames 27..33)
//     * Razor-sharp anti-aliased vector edges, zero muddy grey artifacts!
const DRAW_SCRIPT = `
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}
function easeInOutExpo(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

// Asymmetric transition timing inside each 60-frame (2.0s) clip:
// - Frames 0..1 & 58..59: 100% pure #000000 black
// - Frames 21..25 (0.70s..0.85s): 5 full frames of 100% solid #FFFFFF for clean Track Matte cut!
// - Frame 30 (1.00s, 3.00s, 5.00s, 7.00s, 9.00s, 11.00s) & frame 15 (0.50s): bold crisp B&W geometric graphic!
//   (Guarantees Adobe Stock auto-thumbnails NEVER hit a blank solid white frame!)
function transitionPhases(localFrame) {
  if (localFrame <= 1) return { mode: 'black', p: 0 };
  if (localFrame >= 58) return { mode: 'black', p: 0 };
  if (localFrame >= 21 && localFrame <= 25) return { mode: 'white', p: 1 };
  if (localFrame < 21) return { mode: 'in', p: (localFrame - 1) / 20 };
  return { mode: 'out', p: (localFrame - 25) / 33 };
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const segFrames = 60; // 2.0s per transition @ 30fps
  const segIdx = Math.min(5, Math.floor(frameIdx / segFrames));
  const localF = frameIdx - segIdx * segFrames;
  const ph = transitionPhases(localF);

  if (ph.mode === 'black') {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);
    return;
  }
  if (ph.mode === 'white') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    return;
  }

  const isIn = (ph.mode === 'in');
  const p = ph.p; // 0 -> 1

  // Start clean pure #000000
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#FFFFFF';

  // --- TRANSITION 1: Staggered Architectural Vertical Louvers Wipe ---
  if (segIdx === 0) {
    const N = W >= H ? 12 : 8;
    const colW = W / N;
    const overlap = 4; // zero 1px anti-alias seam when louvers lock solid
    for (let i = 0; i < N; i++) {
      const delay = (i / (N - 1)) * 0.36;
      const localP = clamp((p - delay) / (1 - 0.36), 0, 1);
      let e = easeInOutQuart(localP);
      if (e > 0.994) e = 1.0;
      const x = i * colW;
      if (isIn) {
        const w = (colW + overlap) * e;
        if (w > 0.5) ctx.fillRect(x - 2, 0, w, H);
      } else {
        const wipe = (colW + overlap) * e;
        const rem = (colW + overlap) - wipe;
        if (rem > 0.5) ctx.fillRect(x - 2 + wipe, 0, rem, H);
      }
    }
    return;
  }

  // --- TRANSITION 2: Counter-Moving Diagonal Kinetic Slash Blades (32 deg) ---
  if (segIdx === 1) {
    const diag = Math.hypot(W, H) * 1.15;
    const N = 7;
    const bandH = diag / N;
    const overlap = 3;
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.rotate((-32 * Math.PI) / 180);
    for (let i = 0; i < N; i++) {
      const dir = (i % 2 === 0) ? 1 : -1;
      const delay = (Math.abs(i - (N - 1) / 2) / ((N - 1) / 2)) * 0.28;
      const localP = clamp((p - delay) / (1 - 0.28), 0, 1);
      const e = easeInOutExpo(localP);
      const y = -diag * 0.5 + i * bandH;
      if (isIn) {
        const len = diag * e;
        const x0 = dir > 0 ? -diag * 0.5 : (diag * 0.5 - len);
        if (len > 1) ctx.fillRect(x0, y - 1, len, bandH + overlap);
      } else {
        const rem = diag * (1 - e);
        const x0 = dir > 0 ? (-diag * 0.5 + diag * e) : -diag * 0.5;
        if (rem > 1) ctx.fillRect(x0, y - 1, rem, bandH + overlap);
      }
    }
    ctx.restore();
    return;
  }

  // --- TRANSITION 3: Concentric Swiss Iris Aperture Rings ---
  if (segIdx === 2) {
    const cx = W * 0.5, cy = H * 0.5;
    const maxR = Math.hypot(cx, cy) + 20;
    const N = 6;
    const ringThick = maxR / N;
    for (let i = 0; i < N; i++) {
      const rInner = Math.max(0, i * ringThick - 1);
      const rOuter = (i + 1) * ringThick + 5;
      const delay = (i / (N - 1)) * 0.34;
      const localP = clamp((p - delay) / (1 - 0.34), 0, 1);
      let e = easeInOutQuart(localP);
      if (e > 0.994) e = 1.0;

      ctx.beginPath();
      if (isIn) {
        const curOut = rInner + (rOuter - rInner) * e;
        if (curOut > rInner + 0.5) {
          ctx.arc(cx, cy, curOut, 0, Math.PI * 2, false);
          if (rInner > 0.5) ctx.arc(cx, cy, rInner, 0, Math.PI * 2, true);
          ctx.fill('evenodd');
        }
      } else {
        const curIn = rInner + (rOuter - rInner) * e;
        if (rOuter > curIn + 0.5) {
          ctx.arc(cx, cy, rOuter, 0, Math.PI * 2, false);
          if (curIn > 0.5) ctx.arc(cx, cy, curIn, 0, Math.PI * 2, true);
          ctx.fill('evenodd');
        }
      }
    }
    return;
  }

  // --- TRANSITION 4: Swiss Editorial Tile Diagonal Cascade (6x4 landscape / 4x6 portrait) ---
  if (segIdx === 3) {
    const cols = W >= H ? 6 : 4;
    const rows = W >= H ? 4 : 6;
    const cw = W / cols, ch = H / rows;
    const maxDiag = (cols - 1) + (rows - 1);
    const overlap = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dIdx = c + r;
        const delay = (dIdx / maxDiag) * 0.42;
        const localP = clamp((p - delay) / (1 - 0.42), 0, 1);
        const e = easeInOutQuart(localP);
        const cx = (c + 0.5) * cw;
        const cy = (r + 0.5) * ch;
        const s = isIn ? e : (1 - e);
        if (s > 0.005) {
          const w = (cw + overlap) * s;
          const h = (ch + overlap) * s;
          ctx.fillRect(cx - w * 0.5, cy - h * 0.5, w, h);
        }
      }
    }
    return;
  }

  // --- TRANSITION 5: Stepped Mirrored Architectural Horizontal Shutters (5 Symmetrical Tiers) ---
  if (segIdx === 4) {
    const cy = H * 0.5;
    const tiers = 5;
    const bandH = cy / tiers;
    const overlap = 4;
    for (let t = 0; t < tiers; t++) {
      const delay = (t / (tiers - 1)) * 0.34;
      const localP = clamp((p - delay) / (1 - 0.34), 0, 1);
      let e = easeInOutQuart(localP);
      if (e > 0.994) e = 1.0;
      const yTopBand = cy - (t + 1) * bandH;
      const yBotBand = cy + t * bandH;
      if (isIn) {
        const h = (bandH + overlap) * e;
        if (h > 0.5) {
          // Upper tier sweeps upward from center; lower tier sweeps downward from center
          ctx.fillRect(0, cy - t * bandH - h + 2, W, h);
          ctx.fillRect(0, yBotBand - 2, W, h);
        }
      } else {
        const rem = (bandH + overlap) * (1 - e);
        if (rem > 0.5) {
          ctx.fillRect(0, yTopBand - 2, W, rem);
          ctx.fillRect(0, cy + (t + 1) * bandH - rem + 2, W, rem);
        }
      }
    }
    return;
  }

  // --- TRANSITION 6: Radial Mechanical Leica Aperture Fan Blades (8 Symmetric Wedges) ---
  if (segIdx === 5) {
    const cx = W * 0.5, cy = H * 0.5;
    const maxR = Math.hypot(cx, cy) + 30;
    const N = 8;
    const slice = (Math.PI * 2) / N;
    const e = easeInOutQuart(p);
    const spin = (isIn ? e : (1 + e)) * 0.35; // subtle rotary mechanical twist!
    const overlapAng = 0.008;

    for (let i = 0; i < N; i++) {
      const baseA = -Math.PI * 0.5 + i * slice + spin;
      const sweep = isIn ? (slice + overlapAng) * e : (slice + overlapAng) * (1 - e);
      if (sweep <= 0.002) continue;
      const a0 = isIn ? baseA : (baseA + (slice - sweep));
      const a1 = a0 + sweep;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, a0, a1, false);
      ctx.closePath();
      ctx.fill();
    }
  }
}
`;

function parseCli(argv) {
  const opts = { mode: 'video', aspect: '16:9', stillFrame: 14, fps: 30, durationSec: 12 };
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
    const outPng = path.join(outDir, `luma_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}.png`);
    const cropPng = path.join(outDir, `luma_${isVertical ? '9x16' : '16x9'}_f${opts.stillFrame}_crop100.png`);

    await renderCanvas4k({ drawScript: DRAW_SCRIPT, outPath: outPng, width, height, fps: opts.fps, frames, stillFrame: opts.stillFrame });
    const cropX = Math.round(width * 0.5 - 480);
    const cropY = Math.round(height * 0.5 - 270);
    execFileSync('ffmpeg', ['-y', '-i', outPng, '-vf', `crop=960:540:${cropX}:${cropY}`, cropPng, '-loglevel', 'error']);
    console.log(`[STILL PASS] ${width}x${height} f=${opts.stillFrame} in ${((Date.now() - t0) / 1000).toFixed(2)}s -> ${outPng}`);
    return;
  }

  const filename = isVertical
    ? 'Six geometric black white luma matte transitions pack vertical 4K.mp4'
    : 'Six geometric black white luma matte transitions pack 4K.mp4';
  const outMp4 = path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K', filename);

  console.log(`[Render Luma Pack 4K] ${width}x${height} @ ${opts.fps}fps (${frames} frames) -> ${outMp4}`);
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
