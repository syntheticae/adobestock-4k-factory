import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_009 Concept 1: Dark Surgical Medical ECG Heartbeat Pulse Monitor & SpO2 Vital Grid 4K Loop
// - High-demand evergreen Healthcare / Medical / Biotech / Hospital commercial bestseller (Cat 16: Science)
// - Deep crystalline surgical obsidian-teal glass backdrop (#041017 -> #02080D) with 1mm/5mm clinical telemetry grid
// - Dual-channel medically accurate P-QRS-T cardiac sinus waveform (vivid luminous emerald-mint #00FFD1)
//   + synchronized SpO2 arterial plethysmograph pulse wave (electric sapphire-cyan #34C6FF)
// - Smooth sweeping phosphor persistence trail + hot white-mint leading beacon + vertical scan aura
// - Zero fake text/numbers (100% globally reusable!) + native 256x256 alpha=7 anti-banding grain
// - Exact 1-sweep seamless 2*pi loop -> SSIM(f0, f240) = 1.000000
const DRAW_SCRIPT = `
function makeGlowSprite(sz, stops) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function gauss(x, mu, sig) {
  const d = (x - mu) / sig;
  return Math.exp(-0.5 * d * d);
}

// Medically accurate normal sinus P-QRS-T cardiac waveform for beat phase p in [0, 1)
function evalEcgBeat(p) {
  const pWave =  0.135 * gauss(p, 0.165, 0.032);
  const qDip  = -0.115 * gauss(p, 0.278, 0.0085);
  const rPeak =  1.000 * gauss(p, 0.305, 0.0105);
  const sDip  = -0.255 * gauss(p, 0.334, 0.010);
  const tWave =  0.275 * gauss(p, 0.515, 0.052) + 0.045 * gauss(p, 0.465, 0.028);
  return pWave + qDip + rPeak + sDip + tWave;
}

// Synchronized SpO2 arterial plethysmograph waveform (systolic peak + dicrotic notch)
function evalSpo2Beat(p) {
  const sys   = 0.88 * gauss(p, 0.445, 0.068);
  const ramp  = 0.28 * gauss(p, 0.555, 0.065);
  const dicro = 0.34 * gauss(p, 0.655, 0.072);
  const tail  = 0.14 * gauss(p, 0.785, 0.085);
  return sys + ramp + dicro + tail - 0.16;
}

function initEcgAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._ecgCache && window._ecgCache.key === key) return window._ecgCache;
  const isPortrait = H > W;

  const padX = (isPortrait ? 110 : 170) * S;
  const x0 = padX;
  const x1 = W - padX;
  const spanW = x1 - x0;

  // Vertical layout: crisp centered dual telemetry band with clean top/bottom editorial copy-space
  const ecgBaseY  = H * (isPortrait ? 0.49 : 0.46);
  const ecgAmp    = (isPortrait ? 430 : 490) * S;
  const spo2BaseY = H * (isPortrait ? 0.65 : 0.73);
  const spo2Amp   = (isPortrait ? 185 : 210) * S;

  const numBeats = isPortrait ? 3 : 5;
  const samples = isPortrait ? 600 : 900;

  // 1) Pre-bake static dark surgical glass telemetry backdrop + 1mm/5mm precision grid + framing bezel ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Deep luminous surgical obsidian-teal glass gradient (rich contrast, zero muddy flat grey!)
  const bg = bx.createRadialGradient(W * 0.50, H * 0.46, 60 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.66);
  bg.addColorStop(0.00, '#07222D');
  bg.addColorStop(0.42, '#04141C');
  bg.addColorStop(0.78, '#020B11');
  bg.addColorStop(1.00, '#01060A');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle horizontal emerald/cyan ambient clinical screen luminescence along trace corridors
  const bandG = bx.createLinearGradient(0, ecgBaseY - ecgAmp * 1.25, 0, spo2BaseY + spo2Amp * 1.1);
  bandG.addColorStop(0.00, 'rgba(0, 225, 195, 0.00)');
  bandG.addColorStop(0.32, 'rgba(0, 235, 200, 0.065)');
  bandG.addColorStop(0.62, 'rgba(20, 180, 235, 0.042)');
  bandG.addColorStop(1.00, 'rgba(0, 140, 200, 0.00)');
  bx.fillStyle = bandG;
  bx.fillRect(0, ecgBaseY - ecgAmp * 1.25, W, (spo2BaseY + spo2Amp * 1.1) - (ecgBaseY - ecgAmp * 1.25));

  // Crisp 1mm minor & 5mm major surgical telemetry grid (anchored precisely to clinical margins!)
  const minor = (isPortrait ? 36 : 40) * S;
  const major = minor * 5;
  const gTop = isPortrait ? H * 0.20 : H * 0.11;
  const gBot = isPortrait ? H * 0.80 : H * 0.89;

  // Minor grid
  bx.strokeStyle = 'rgba(32, 185, 198, 0.075)';
  bx.lineWidth = 1.0 * S;
  bx.beginPath();
  for (let gx = x0; gx <= x1 + 0.5; gx += minor) { bx.moveTo(gx, gTop); bx.lineTo(gx, gBot); }
  for (let gy = gTop; gy <= gBot + 0.5; gy += minor) { bx.moveTo(x0, gy); bx.lineTo(x1, gy); }
  bx.stroke();

  // Major 5mm grid
  bx.strokeStyle = 'rgba(48, 224, 218, 0.17)';
  bx.lineWidth = 1.45 * S;
  bx.beginPath();
  for (let gx = x0; gx <= x1 + 0.5; gx += major) { bx.moveTo(gx, gTop); bx.lineTo(gx, gBot); }
  for (let gy = gTop; gy <= gBot + 0.5; gy += major) { bx.moveTo(x0, gy); bx.lineTo(x1, gy); }
  bx.stroke();

  // Subtle precision intersection micro-crosshairs on major grid nodes
  bx.strokeStyle = 'rgba(110, 255, 238, 0.30)';
  bx.lineWidth = 1.6 * S;
  const cr = 5.5 * S;
  bx.beginPath();
  for (let gx = x0; gx <= x1 + 0.5; gx += major) {
    for (let gy = gTop; gy <= gBot + 0.5; gy += major) {
      bx.moveTo(gx - cr, gy); bx.lineTo(gx + cr, gy);
      bx.moveTo(gx, gy - cr); bx.lineTo(gx, gy + cr);
    }
  }
  bx.stroke();

  // Subtle dashed clinical baseline reference lines for ECG & SpO2 channels
  bx.save();
  bx.setLineDash([8 * S, 10 * S]);
  bx.strokeStyle = 'rgba(0, 245, 208, 0.20)';
  bx.lineWidth = 1.4 * S;
  bx.beginPath(); bx.moveTo(x0, ecgBaseY); bx.lineTo(x1, ecgBaseY); bx.stroke();
  bx.strokeStyle = 'rgba(56, 198, 255, 0.18)';
  bx.beginPath(); bx.moveTo(x0, spo2BaseY); bx.lineTo(x1, spo2BaseY); bx.stroke();
  bx.restore();

  // Precision left/right clinical scale ruler ticks & architectural monitor corner brackets (zero text!)
  bx.strokeStyle = 'rgba(72, 236, 224, 0.38)';
  bx.lineWidth = 2.0 * S;
  const brk = 36 * S;
  bx.beginPath();
  bx.moveTo(x0, gTop + brk); bx.lineTo(x0, gTop); bx.lineTo(x0 + brk, gTop);
  bx.moveTo(x1 - brk, gTop); bx.lineTo(x1, gTop); bx.lineTo(x1, gTop + brk);
  bx.moveTo(x0, gBot - brk); bx.lineTo(x0, gBot); bx.lineTo(x0 + brk, gBot);
  bx.moveTo(x1 - brk, gBot); bx.lineTo(x1, gBot); bx.lineTo(x1, gBot - brk);
  bx.stroke();

  // Crisp left calibration pulse markers (standard 1mV telemetry ticks without numbers)
  bx.strokeStyle = 'rgba(0, 245, 208, 0.42)';
  bx.lineWidth = 2.2 * S;
  const calX = x0 - 26 * S;
  bx.beginPath();
  bx.moveTo(calX - 10 * S, ecgBaseY); bx.lineTo(calX, ecgBaseY);
  bx.lineTo(calX, ecgBaseY - 96 * S); bx.lineTo(calX + 12 * S, ecgBaseY - 96 * S);
  bx.lineTo(calX + 12 * S, ecgBaseY); bx.lineTo(calX + 20 * S, ecgBaseY);
  bx.stroke();

  // 2) Pre-compute smooth periodic ECG & SpO2 waveform arrays across [0..samples]
  // Slight physiological beat-to-beat amplitude breath via exact integer periodic sinusoid -> seamless wrap!
  const xs = new Float32Array(samples + 1);
  const ecgYs = new Float32Array(samples + 1);
  const spo2Ys = new Float32Array(samples + 1);
  for (let i = 0; i <= samples; i++) {
    const frac = i / samples;
    const xPos = x0 + frac * spanW;
    const bPhase = (frac * numBeats + 0.34) % 1.0; // align sweep head smoothly just after dramatic R-peak + T-wave at t=5s!
    const respMod = 1.0 + 0.045 * Math.sin(frac * Math.PI * 2.0) + 0.02 * Math.cos(frac * Math.PI * 4.0);
    const baseDrift = 0.018 * Math.sin(frac * Math.PI * 2.0 + 0.6);
    xs[i] = xPos;
    ecgYs[i] = ecgBaseY - (evalEcgBeat(bPhase) * respMod + baseDrift) * ecgAmp;
    spo2Ys[i] = spo2BaseY - (evalSpo2Beat(bPhase) * (0.96 + 0.04 * Math.cos(frac * Math.PI * 2.0))) * spo2Amp;
  }

  // 3) Pre-bake radiant leading phosphor head sprites + soft vertical scan-line halo sprite
  const headEcg = makeGlowSprite(Math.round(130 * S), [
    [0.00, 'rgba(255, 255, 255, 1.00)'],
    [0.10, 'rgba(218, 255, 246, 0.98)'],
    [0.24, 'rgba(0, 255, 209, 0.72)'],
    [0.52, 'rgba(0, 224, 180, 0.24)'],
    [1.00, 'rgba(0, 190, 160, 0.00)'],
  ]);
  const headSpo2 = makeGlowSprite(Math.round(96 * S), [
    [0.00, 'rgba(255, 255, 255, 1.00)'],
    [0.14, 'rgba(210, 245, 255, 0.96)'],
    [0.32, 'rgba(52, 198, 255, 0.64)'],
    [0.62, 'rgba(28, 148, 245, 0.18)'],
    [1.00, 'rgba(20, 120, 220, 0.00)'],
  ]);

  // Vertical phosphor scanner light-sheet (pre-baked once!)
  const scanW = Math.round(110 * S);
  const scanH = Math.round(gBot - gTop);
  const scanC = document.createElement('canvas');
  scanC.width = scanW; scanC.height = scanH;
  const sx = scanC.getContext('2d');
  const sg = sx.createLinearGradient(0, 0, scanW, 0);
  sg.addColorStop(0.00, 'rgba(0, 255, 210, 0.00)');
  sg.addColorStop(0.76, 'rgba(0, 245, 204, 0.06)');
  sg.addColorStop(0.95, 'rgba(130, 255, 236, 0.16)');
  sg.addColorStop(1.00, 'rgba(220, 255, 248, 0.00)');
  sx.fillStyle = sg;
  sx.fillRect(0, 0, scanW, scanH);

  // 4) Native 1:1 256x256 2-channel matte grain (alpha=7/255 — zero H.264 banding on dark obsidian!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 91823;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = sd >>> 24;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = sd >>> 24;
    gid.data[i] = v1; gid.data[i + 1] = (v1 + v2) >> 1; gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  window._ecgCache = {
    key, bgCanvas, grainCanvas: gc, x0, x1, spanW, gTop, gBot,
    samples, xs, ecgYs, spo2Ys, headEcg, headSpo2, scanC, scanW,
  };
  return window._ecgCache;
}

function drawPhosphorChannel(ctx, xs, ys, samples, sweepFrac, gapFrac, S, palette) {
  // Single continuous path per wrapped run with smooth horizontal linear gradient -> ZERO round-cap bucket overlap beads!
  const activeSpan = 1.0 - gapFrac;
  const x0 = xs[0];
  const spanW = xs[samples] - x0;
  const tailFrac = sweepFrac - activeSpan; // may be negative -> wraps across left edge!

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const makeFadeGrad = (fA, fB, rgb, maxA, minA, hotMode) => {
    const xA = x0 + fA * spanW;
    const xB = x0 + fB * spanW;
    if (Math.abs(xB - xA) < 1) return rgb + maxA.toFixed(3) + ')';
    const g = ctx.createLinearGradient(xA, 0, xB, 0);
    const stops = 10;
    for (let s = 0; s <= stops; s++) {
      const k = s / stops;
      const fx = fA + (fB - fA) * k;
      const age = (sweepFrac - fx + 2.0) % 1.0;
      const fresh = Math.max(0, Math.min(1, 1.0 - age / activeSpan));
      let a;
      if (hotMode) {
        a = fresh > 0.36 ? Math.pow((fresh - 0.36) / 0.64, 1.35) * maxA : 0;
      } else {
        a = minA + (maxA - minA) * Math.pow(fresh, 1.85);
      }
      g.addColorStop(k, rgb + a.toFixed(3) + ')');
    }
    return g;
  };

  const drawRun = (fA, fB) => {
    const iA = Math.max(0, Math.floor(fA * samples));
    const iB = Math.min(samples, Math.ceil(fB * samples));
    if (iB <= iA) return;
    ctx.beginPath();
    ctx.moveTo(xs[iA], ys[iA]);
    for (let i = iA + 1; i <= iB; i++) ctx.lineTo(xs[i], ys[i]);

    // 1) Silky seamless outer phosphor bloom (zero segment join dots!)
    ctx.strokeStyle = makeFadeGrad(fA, fB, palette.bloom, palette.bloomA, palette.bloomA * 0.14, false);
    ctx.lineWidth = palette.bloomW * S;
    ctx.stroke();

    // 2) Crisp vivid neon-glass core
    ctx.strokeStyle = makeFadeGrad(fA, fB, palette.core, 0.98, 0.15, false);
    ctx.lineWidth = palette.coreW * S;
    ctx.stroke();

    // 3) Razor-sharp hot white-tinted inner filament near leading sweep edge
    ctx.strokeStyle = makeFadeGrad(fA, fB, palette.hot, 0.94, 0.0, true);
    ctx.lineWidth = palette.hotW * S;
    ctx.stroke();
  };

  if (tailFrac >= 0) {
    drawRun(tailFrac, sweepFrac);
  } else {
    drawRun(tailFrac + 1.0, 1.0);
    drawRun(0.0, sweepFrac);
  }
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const cache = initEcgAssets(W, H, S);

  // Offset sweep so at t=5.0s (u=0.50) sweep head sits right at dramatic 62% golden-ratio position just past an R-peak!
  const sweepFrac = (u + 0.12) % 1.0;
  const gapFrac = 0.055;

  // 1) Blit dark surgical glass backdrop + 1mm/5mm precision grid
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Subtle luminous vertical phosphor scan sheet gliding right behind sweepX
  const sweepX = cache.x0 + sweepFrac * cache.spanW;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cache.x0, cache.gTop, cache.spanW, cache.gBot - cache.gTop);
  ctx.clip();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(cache.scanC, sweepX - cache.scanW * 0.96, cache.gTop);
  // Subtle ultra-fine leading cursor hairline
  ctx.strokeStyle = 'rgba(130, 255, 236, 0.24)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(sweepX, cache.gTop); ctx.lineTo(sweepX, cache.gBot); ctx.stroke();
  ctx.restore();

  // 3) Render dual-channel phosphor traces in additive screen clarity
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Primary Channel: Vivid Emerald-Mint ECG Sinus Waveform
  drawPhosphorChannel(ctx, cache.xs, cache.ecgYs, cache.samples, sweepFrac, gapFrac, S, {
    bloom: 'rgba(0, 238, 196, ', bloomA: 0.24, bloomW: 24,
    core:  'rgba(18, 255, 206, ', coreW: 6.4,
    hot:   'rgba(232, 255, 248, ', hotW: 2.6,
  });

  // Secondary Channel: Electric Sapphire-Cyan SpO2 Arterial Pulse Wave
  drawPhosphorChannel(ctx, cache.xs, cache.spo2Ys, cache.samples, sweepFrac, gapFrac, S, {
    bloom: 'rgba(32, 180, 255, ', bloomA: 0.22, bloomW: 18,
    core:  'rgba(62, 208, 255, ', coreW: 4.8,
    hot:   'rgba(220, 248, 255, ', hotW: 2.0,
  });

  // 4) Blazing razor-sharp leading phosphor beacon dots at exact interpolated sweep position!
  const fIdx = sweepFrac * cache.samples;
  const i0 = Math.min(cache.samples - 1, Math.floor(fIdx));
  const t = fIdx - i0;
  const hx = cache.xs[i0] + (cache.xs[i0 + 1] - cache.xs[i0]) * t;
  const hyEcg = cache.ecgYs[i0] + (cache.ecgYs[i0 + 1] - cache.ecgYs[i0]) * t;
  const hySpo2 = cache.spo2Ys[i0] + (cache.spo2Ys[i0 + 1] - cache.spo2Ys[i0]) * t;

  const hSz1 = cache.headEcg.width;
  ctx.drawImage(cache.headEcg, hx - hSz1 * 0.5, hyEcg - hSz1 * 0.5);
  const hSz2 = cache.headSpo2.width;
  ctx.drawImage(cache.headSpo2, hx - hSz2 * 0.5, hySpo2 - hSz2 * 0.5);

  // Crisp solid pinpoint cores (zero blur at 100% crop!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(hx, hyEcg, 5.8 * S, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(hx, hySpo2, 4.4 * S, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // 5) Anti-banding 1:1 matte grain (zero H.264 banding on dark glass!)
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
    ? path.join(STUDIO_DIR, 'renders', 'ecg_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `ecg_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Medical dark ECG heartbeat pulse monitor glowing wave vertical 4K.mp4'
      : 'Medical dark ECG heartbeat pulse monitor glowing wave 4K loop.mp4';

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
    const cropPath = path.join(outDir, `ecg_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.60);
    const cy = Math.round((height - ch) * 0.44);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
