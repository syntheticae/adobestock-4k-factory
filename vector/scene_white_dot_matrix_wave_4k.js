import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_003 Concept 4: Minimalist Architectural 3D Kinetic Dot-Matrix Wave Sculpture (Gallery White)
// - Editorial Swiss / Japanese minimalist kinetic sculpture in crisp ivory, obsidian & champagne-gold
// - 3D-projected undulating dot ribbon with physical depth scaling, subtle elevation cast shadows,
//   and brushed champagne-gold light ripples sliding across illuminated wave crests!
// - Zero blurry shaders, zero moire, pre-baked anti-aliased dot sprites for ultra-fast ~75s 4K render!
// - Mathematically exact 2*pi periodic loop (SSIM(f0, fN) = 1.000000)
const DRAW_SCRIPT = `
function initDotWaveAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._dotWaveCache && window._dotWaveCache.key === key) return window._dotWaveCache;

  // 1) Native 1:1 256x256 cool-ivory archival paper micro-grain (zero banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 61237;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 204;
    gid.data[i] = v; gid.data[i + 1] = v; gid.data[i + 2] = v + 2 > 255 ? 255 : v + 2;
    gid.data[i + 3] = 5;
  }
  gx.putImageData(gid, 0, 0);

  // 2) Pre-baked ultra-sharp metallic/ink dot sprites across 4 elevation tiers (zero shadowBlur cost!)
  function makeDotSprite(tier) {
    const sz = 64;
    const c = document.createElement('canvas');
    c.width = sz; c.height = sz;
    const x = c.getContext('2d');
    const m = sz * 0.5;
    if (tier === 'goldCrest') {
      const sh = x.createRadialGradient(m + 4, m + 6, 2, m + 4, m + 6, 26);
      sh.addColorStop(0, 'rgba(26, 32, 44, 0.22)');
      sh.addColorStop(1, 'rgba(26, 32, 44, 0)');
      x.fillStyle = sh;
      x.beginPath(); x.arc(m + 4, m + 6, 26, 0, Math.PI * 2); x.fill();
      const g = x.createRadialGradient(m - 5, m - 5, 1, m, m, 22);
      g.addColorStop(0.0, '#FFF1CC');
      g.addColorStop(0.32, '#D4A652');
      g.addColorStop(0.78, '#9A722A');
      g.addColorStop(1.0, '#6F501B');
      x.fillStyle = g;
      x.beginPath(); x.arc(m, m, 21.5, 0, Math.PI * 2); x.fill();
    } else if (tier === 'bronzeTrans') {
      const sh = x.createRadialGradient(m + 3, m + 5, 1, m + 3, m + 5, 25);
      sh.addColorStop(0, 'rgba(24, 28, 38, 0.20)');
      sh.addColorStop(1, 'rgba(24, 28, 38, 0)');
      x.fillStyle = sh;
      x.beginPath(); x.arc(m + 3, m + 5, 25, 0, Math.PI * 2); x.fill();
      const g = x.createRadialGradient(m - 5, m - 5, 1, m, m, 22);
      g.addColorStop(0.0, '#C7AD84');
      g.addColorStop(0.42, '#7D6A4E');
      g.addColorStop(1.0, '#3C352C');
      x.fillStyle = g;
      x.beginPath(); x.arc(m, m, 21.2, 0, Math.PI * 2); x.fill();
    } else if (tier === 'obsidianHi') {
      const sh = x.createRadialGradient(m + 3, m + 5, 1, m + 3, m + 5, 24);
      sh.addColorStop(0, 'rgba(20, 26, 38, 0.18)');
      sh.addColorStop(1, 'rgba(20, 26, 38, 0)');
      x.fillStyle = sh;
      x.beginPath(); x.arc(m + 3, m + 5, 24, 0, Math.PI * 2); x.fill();
      const g = x.createRadialGradient(m - 5, m - 5, 1, m, m, 22);
      g.addColorStop(0.0, '#444F63');
      g.addColorStop(0.38, '#1E2532');
      g.addColorStop(1.0, '#10141D');
      x.fillStyle = g;
      x.beginPath(); x.arc(m, m, 21, 0, Math.PI * 2); x.fill();
    } else if (tier === 'slateMid') {
      const g = x.createRadialGradient(m - 4, m - 4, 1, m, m, 21);
      g.addColorStop(0.0, '#6B778C');
      g.addColorStop(0.55, '#465164');
      g.addColorStop(1.0, '#323B4B');
      x.fillStyle = g;
      x.beginPath(); x.arc(m, m, 20.5, 0, Math.PI * 2); x.fill();
    } else {
      // Soft cool silver-mist receding trough dots
      x.fillStyle = '#9BA5B6';
      x.beginPath(); x.arc(m, m, 19.5, 0, Math.PI * 2); x.fill();
    }
    return c;
  }

  window._dotWaveCache = {
    key,
    grainCanvas: gc,
    sprites: {
      goldCrest: makeDotSprite('goldCrest'),
      bronzeTrans: makeDotSprite('bronzeTrans'),
      obsidianHi: makeDotSprite('obsidianHi'),
      slateMid: makeDotSprite('slateMid'),
      mistLow: makeDotSprite('mistLow'),
    },
  };
  return window._dotWaveCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initDotWaveAssets(W, H, S);

  // 1) Crisp Cool-Ivory Gallery Studio Background
  const bg = ctx.createRadialGradient(
    W * 0.50, H * (isPortrait ? 0.46 : 0.42), 60 * S,
    W * 0.50, H * 0.52, Math.hypot(W, H) * 0.65
  );
  bg.addColorStop(0.0, '#FCFCFD');
  bg.addColorStop(0.48, '#F3F5F8');
  bg.addColorStop(0.84, '#E7EBF0');
  bg.addColorStop(1.0, '#DCE1E8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Ultra-quiet horizontal gallery datum hairlines (framing the sculpture cleanly)
  ctx.strokeStyle = 'rgba(28, 36, 50, 0.075)';
  ctx.lineWidth = 1.4 * S;
  const padX = W * (isPortrait ? 0.08 : 0.07);
  const topLineY = H * (isPortrait ? 0.14 : 0.12);
  const botLineY = H * (isPortrait ? 0.86 : 0.88);
  ctx.beginPath();
  ctx.moveTo(padX, topLineY); ctx.lineTo(W - padX, topLineY);
  ctx.moveTo(padX, botLineY); ctx.lineTo(W - padX, botLineY);
  ctx.stroke();

  // Tiny architectural champagne calibration ticks at datum endpoints
  ctx.strokeStyle = 'rgba(186, 142, 62, 0.55)';
  ctx.lineWidth = 2.0 * S;
  const tk = 16 * S;
  ctx.beginPath();
  ctx.moveTo(padX, topLineY - tk * 0.5); ctx.lineTo(padX, topLineY + tk * 0.5);
  ctx.moveTo(W - padX, topLineY - tk * 0.5); ctx.lineTo(W - padX, topLineY + tk * 0.5);
  ctx.moveTo(padX, botLineY - tk * 0.5); ctx.lineTo(padX, botLineY + tk * 0.5);
  ctx.moveTo(W - padX, botLineY - tk * 0.5); ctx.lineTo(W - padX, botLineY + tk * 0.5);
  ctx.stroke();

  // 2) 3D Sculptural Kinetic Dot-Matrix Wave Field (back-to-front natural row order!)
  // Landscape: sweeping wide architectural wave across lower-mid frame (generous upper copy-space!)
  // Portrait: soaring sculptural ribbon wave centered vertically with wide top & bottom title space!
  const cols = isPortrait ? 38 : 66;
  const rows = isPortrait ? 44 : 30;
  const cx = W * 0.5;
  const cy = H * (isPortrait ? 0.53 : 0.57);
  const focal = isPortrait ? 3.2 : 3.35;

  // Camera tilt pitch (prevents any back-ridge self-overlap so every bead breathes cleanly!)
  const pitch = isPortrait ? 0.64 : 0.70;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const worldW = isPortrait ? 2.55 : 4.65;
  const worldD = isPortrait ? 3.55 : 2.55;
  const scaleProj = (isPortrait ? 1320 : 1280) * S;
  const baseDotSz = (isPortrait ? 27.5 : 27.0) * S;

  // Iterate back row (z far) -> front row (z near) for exact natural painter's occlusion!
  for (let r = rows - 1; r >= 0; r--) {
    const vn = r / (rows - 1); // 0 = near front, 1 = far back
    const vz = (vn - 0.5) * worldD;
    const zEdgeFade = Math.sin(vn * Math.PI);

    for (let c = 0; c < cols; c++) {
      const un = c / (cols - 1); // 0 = left, 1 = right
      const vx = (un - 0.5) * worldW;
      const xEdgeFade = Math.pow(Math.sin(un * Math.PI), 0.42);

      // Exact 2*pi periodic multi-harmonic 3D wave surface (smooth monumental ridges, zero foldover!)
      const w1 = Math.sin(un * Math.PI * 2.0 * 1.5 - phase + vn * 2.2) * 0.46;
      const w2 = Math.cos(vn * Math.PI * 2.0 * 1.0 + phase - un * 2.6) * 0.30;
      const w3 = Math.sin((un * 2.2 + vn * 1.6) * Math.PI - phase * 2.0) * 0.14;
      const elev = (w1 + w2 + w3) * (0.55 + 0.45 * zEdgeFade) * xEdgeFade;

      const crestNorm = Math.max(0, Math.min(1, (elev + 0.80) / 1.60));

      const vy = -elev * (isPortrait ? 0.43 : 0.42);
      const ry = vy * cosP - vz * sinP;
      const rz = vy * sinP + vz * cosP;

      const persp = focal / (focal + rz + 1.85);
      const sx = cx + vx * persp * scaleProj;
      const sy = cy + ry * persp * scaleProj;

      if (sx < -40 * S || sx > W + 40 * S || sy < -40 * S || sy > H + 40 * S) continue;

      const dotSz = baseDotSz * persp * (0.48 + 0.90 * Math.pow(crestNorm, 1.32));
      if (dotSz < 2.2 * S) continue;

      // Gallery skylight warms ALL major wave crests smoothly (obsidian -> warm bronze -> champagne gold!)
      const sp = crestNorm > 0.78
        ? cache.sprites.goldCrest
        : crestNorm > 0.67
          ? cache.sprites.bronzeTrans
          : crestNorm > 0.48
            ? cache.sprites.obsidianHi
            : crestNorm > 0.28
              ? cache.sprites.slateMid
              : cache.sprites.mistLow;

      const depthAlpha = Math.max(0.18, Math.min(1.0, (1.12 - vn * 0.62) * (0.55 + 0.45 * xEdgeFade)));
      ctx.globalAlpha = depthAlpha;
      ctx.drawImage(sp, sx - dotSz * 0.5, sy - dotSz * 0.5, dotSz, dotSz);
    }
  }
  ctx.globalAlpha = 1.0;

  // 3) Native 1:1 256x256 cool-ivory archival paper micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'dotwave_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `dotwave_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white 3D kinetic dot matrix wave sculpture vertical 4K.mp4'
      : 'Minimalist white 3D kinetic dot matrix wave sculpture 4K loop.mp4';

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
    const cropPath = path.join(outDir, `dotwave_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.52);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

