import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_007 Concept 1: Minimalist Luxury Quantum Orbital Gyroscope Rings & Telemetry Core
// - Swiss Mechanical Tourbillon x Quantum Computing aesthetic (Midnight Obsidian + Brushed Gold + Sapphire Platinum)
// - 5 interlocking 3D-tilted elliptical orbital rings with native ConicGradient luminous energy sweeps
//   (Batch 6 Upgrade #3 -> zero slice seams!) + orbiting telemetry satellites with silky comet trails
// - 2-channel 256x256 dark matte grain @ alpha 7/255 (zero vertical banding!) -> blazing ~80-95s local 4K!
// - Exact integer harmonic orbital periods -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function makeOrbSprite(sz, stops) {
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

// Pre-bake subtle starlight micro-dust & orb sprites; draw 3D orbital rings as NATIVE VECTOR ctx.ellipse()
// with native ctx.createConicGradient() (zero bitmap squash aliasing, 100% razor-sharp uniform 4K strokes!)
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeRingConicStops(cg, isGold, isGlow) {
  if (isGold) {
    if (isGlow) {
      cg.addColorStop(0.00, 'rgba(255, 240, 190, 0.50)');
      cg.addColorStop(0.18, 'rgba(228, 182, 92, 0.20)');
      cg.addColorStop(0.50, 'rgba(182, 138, 56, 0.05)');
      cg.addColorStop(0.82, 'rgba(228, 182, 92, 0.16)');
      cg.addColorStop(1.00, 'rgba(255, 240, 190, 0.50)');
    } else {
      cg.addColorStop(0.00, 'rgba(255, 248, 224, 0.98)');
      cg.addColorStop(0.16, 'rgba(242, 204, 122, 0.86)');
      cg.addColorStop(0.46, 'rgba(196, 152, 72, 0.28)');
      cg.addColorStop(0.76, 'rgba(218, 174, 88, 0.48)');
      cg.addColorStop(1.00, 'rgba(255, 248, 224, 0.98)');
    }
  } else {
    if (isGlow) {
      cg.addColorStop(0.00, 'rgba(218, 244, 255, 0.46)');
      cg.addColorStop(0.22, 'rgba(98, 198, 224, 0.18)');
      cg.addColorStop(0.52, 'rgba(64, 136, 186, 0.04)');
      cg.addColorStop(0.84, 'rgba(98, 198, 224, 0.14)');
      cg.addColorStop(1.00, 'rgba(218, 244, 255, 0.46)');
    } else {
      cg.addColorStop(0.00, 'rgba(240, 250, 255, 0.96)');
      cg.addColorStop(0.18, 'rgba(136, 224, 244, 0.82)');
      cg.addColorStop(0.50, 'rgba(96, 156, 206, 0.26)');
      cg.addColorStop(0.80, 'rgba(128, 212, 236, 0.46)');
      cg.addColorStop(1.00, 'rgba(240, 250, 255, 0.96)');
    }
  }
}

function initOrbitalAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._orbCache && window._orbCache.key === key) return window._orbCache;
  const isPortrait = H > W;
  // Editorial copy-space offset: slightly right on 16:9 (clean left headline!), lower-center on 9:16!
  const cx = W * (isPortrait ? 0.50 : 0.60);
  const cy = H * (isPortrait ? 0.57 : 0.50);

  // 1) Pre-bake midnight obsidian studio backdrop + subtle calibration hairlines ONCE
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(cx, cy, 40 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.72);
  bg.addColorStop(0.0, '#121B2E');
  bg.addColorStop(0.36, '#0A101E');
  bg.addColorStop(0.76, '#050810');
  bg.addColorStop(1.0, '#030408');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Warm quantum core ambient glow behind gyroscope center
  const amb = bx.createRadialGradient(cx, cy, 20 * S, cx, cy, (isPortrait ? 920 : 1040) * S);
  amb.addColorStop(0.0, 'rgba(232, 186, 94, 0.17)');
  amb.addColorStop(0.42, 'rgba(72, 168, 218, 0.065)');
  amb.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  bx.fillStyle = amb;
  bx.fillRect(0, 0, W, H);

  // Subtle Swiss circular reference halo, dashed telemetry meridian & cardinal calibration ticks
  const refR = (isPortrait ? 890 : 910) * S;
  bx.strokeStyle = 'rgba(156, 184, 222, 0.09)';
  bx.lineWidth = 1.4 * S;
  bx.beginPath(); bx.arc(cx, cy, refR, 0, Math.PI * 2); bx.stroke();
  bx.save();
  bx.setLineDash([4 * S, 12 * S]);
  bx.strokeStyle = 'rgba(222, 186, 114, 0.14)';
  bx.lineWidth = 1.2 * S;
  bx.beginPath(); bx.arc(cx, cy, refR * 0.62, 0, Math.PI * 2); bx.stroke();
  bx.restore();
  bx.beginPath();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const maj = i % 4 === 0;
    const r0 = refR + (maj ? 0 : 7) * S;
    const r1 = refR + (maj ? 22 : 13) * S;
    bx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    bx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  }
  bx.strokeStyle = 'rgba(222, 186, 114, 0.30)';
  bx.lineWidth = 1.5 * S;
  bx.stroke();

  // Subtle architectural precision crosshair hairlines behind gyroscope core
  bx.strokeStyle = 'rgba(156, 184, 222, 0.05)';
  bx.lineWidth = 1.0 * S;
  bx.beginPath();
  bx.moveTo(cx - refR * 1.12, cy); bx.lineTo(cx + refR * 1.12, cy);
  bx.moveTo(cx, cy - refR * 1.12); bx.lineTo(cx, cy + refR * 1.12);
  bx.stroke();

  // Crisp subtle quantum star-dust motes across dark obsidian space
  for (let i = 0; i < 65; i++) {
    const sx = hash01(i * 19.3 + 7) * W;
    const sy = hash01(i * 31.7 + 13) * H;
    const sr = (1.1 + 1.8 * hash01(i * 43.1)) * S;
    const sa = 0.08 + 0.18 * hash01(i * 59.3);
    bx.fillStyle = (i % 3 === 0) ? 'rgba(245, 214, 146, ' + sa.toFixed(3) + ')' : 'rgba(176, 218, 246, ' + sa.toFixed(3) + ')';
    bx.beginPath(); bx.arc(sx, sy, sr, 0, Math.PI * 2); bx.fill();
  }

  // Architectural corner brackets
  const pad = (isPortrait ? 76 : 86) * S;
  const brk = 32 * S;
  bx.strokeStyle = 'rgba(222, 186, 114, 0.28)';
  bx.lineWidth = 1.8 * S;
  bx.beginPath();
  bx.moveTo(pad, pad + brk); bx.lineTo(pad, pad); bx.lineTo(pad + brk, pad);
  bx.moveTo(W - pad - brk, pad); bx.lineTo(W - pad, pad); bx.lineTo(W - pad, pad + brk);
  bx.moveTo(pad, H - pad - brk); bx.lineTo(pad, H - pad); bx.lineTo(pad + brk, H - pad);
  bx.moveTo(W - pad - brk, H - pad); bx.lineTo(W - pad, H - pad); bx.lineTo(W - pad, H - pad - brk);
  bx.stroke();

  // 2) 2-channel 256x256 dark matte obsidian grain @ alpha 7/255 (zero vertical banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 77317;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = (sd >>> 24) > 128 ? 255 : 0;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v1; gid.data[i + 1] = Math.round((v1 + v2) * 0.5); gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  // 3) 5 Interlocking 3D Gyroscopic Orbital Rings (native vector ellipses -> ZERO squash aliasing!)
  const baseRad = (isPortrait ? 825 : 850) * S;
  const rings = [
    { r: baseRad * 0.98, tiltY: 0.36, rotZ: -0.42, spin:  1, ph0: 0.3, gold: true,  w: 3.4 * S },
    { r: baseRad * 0.85, tiltY: 0.46, rotZ:  0.62, spin: -1, ph0: 1.7, gold: false, w: 2.8 * S },
    { r: baseRad * 0.71, tiltY: 0.56, rotZ: -1.18, spin:  2, ph0: 2.9, gold: true,  w: 3.0 * S },
    { r: baseRad * 0.56, tiltY: 0.42, rotZ:  0.14, spin: -2, ph0: 0.9, gold: false, w: 2.6 * S },
    { r: baseRad * 0.41, tiltY: 0.72, rotZ:  0.96, spin:  1, ph0: 4.1, gold: true,  w: 2.6 * S },
  ];

  // Sculpted glowing quantum core orb + satellite node sprites
  const coreOrb = makeOrbSprite(Math.round(320 * S), [
    [0.00, 'rgba(255, 254, 246, 1.0)'],
    [0.14, 'rgba(255, 236, 184, 0.96)'],
    [0.32, 'rgba(226, 174, 78, 0.56)'],
    [0.62, 'rgba(182, 128, 42, 0.16)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);
  const satGold = makeOrbSprite(Math.round(88 * S), [
    [0.00, 'rgba(255, 253, 242, 1.0)'],
    [0.20, 'rgba(248, 214, 134, 0.90)'],
    [0.52, 'rgba(218, 166, 68, 0.26)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);
  const satCyan = makeOrbSprite(Math.round(78 * S), [
    [0.00, 'rgba(244, 252, 255, 1.0)'],
    [0.22, 'rgba(136, 228, 248, 0.88)'],
    [0.55, 'rgba(64, 168, 218, 0.24)'],
    [1.00, 'rgba(0, 0, 0, 0)'],
  ]);

  window._orbCache = { key, bgCanvas, grainCanvas: gc, cx, cy, rings, coreOrb, satGold, satCyan };
  return window._orbCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initOrbitalAssets(W, H, S);
  const { cx, cy } = cache;

  // 1) Blit pre-baked obsidian canvas & Swiss calibration halo
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw 5 interlocking 3D gyroscopic orbital rings + orbiting glowing satellite nodes!
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Central breathing luminous quantum core orb
  const corePulse = 0.92 + 0.10 * Math.cos(phase * 2.0);
  const cSz = cache.coreOrb.width * corePulse;
  ctx.drawImage(cache.coreOrb, cx - cSz * 0.5, cy - cSz * 0.5, cSz, cSz);

  // Precision concentric solid gold core bezel rings (Swiss tourbillon jewel setting!)
  const bezelR = 92 * S * (0.98 + 0.04 * Math.sin(phase * 2));
  ctx.strokeStyle = 'rgba(248, 218, 146, 0.72)';
  ctx.lineWidth = 2.4 * S;
  ctx.beginPath(); ctx.arc(cx, cy, bezelR, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(136, 224, 244, 0.36)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.arc(cx, cy, bezelR * 1.24, phase, phase + Math.PI * 1.35); ctx.stroke();

  for (let i = 0; i < cache.rings.length; i++) {
    const rg = cache.rings[i];
    // Gentle gyroscopic precession oscillation (exact 2*pi periodic!)
    const dynRotZ = rg.rotZ + Math.sin(phase + rg.ph0) * 0.14;
    const dynTiltY = rg.tiltY + Math.cos(phase + rg.ph0 * 0.8) * 0.07;
    const spinAng = phase * rg.spin + rg.ph0;
    const ry = rg.r * dynTiltY;

    // Project conic crest angle onto ellipse aspect so glow crest tracks satellite 100% locked!
    const screenCrestAng = Math.atan2(Math.sin(spinAng) * dynTiltY, Math.cos(spinAng));

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(dynRotZ);

    // 1) Soft luminous outer energy halo (unscaled uniform vector ellipse stroke!)
    const cgGlow = ctx.createConicGradient(screenCrestAng, 0, 0);
    makeRingConicStops(cgGlow, rg.gold, true);
    ctx.strokeStyle = cgGlow;
    ctx.lineWidth = rg.w * 3.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, rg.r, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 2) Razor-sharp core metallic orbital filament (100% crisp 4K vector around all 360 deg!)
    const cgCore = ctx.createConicGradient(screenCrestAng, 0, 0);
    makeRingConicStops(cgCore, rg.gold, false);
    ctx.strokeStyle = cgCore;
    ctx.lineWidth = rg.w;
    ctx.beginPath();
    ctx.ellipse(0, 0, rg.r, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Compute exact screen position of 2 antipodal telemetry satellites riding on the bright conic crest!
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const theta = spinAng + sIdx * Math.PI;
      const lx = Math.cos(theta) * rg.r;
      const ly = Math.sin(theta) * ry;
      const cosR = Math.cos(dynRotZ), sinR = Math.sin(dynRotZ);
      const sx = cx + lx * cosR - ly * sinR;
      const sy = cy + lx * sinR + ly * cosR;
      const depth = 0.76 + 0.34 * (0.5 + 0.5 * Math.sin(theta));
      const sp = rg.gold ? cache.satGold : cache.satCyan;
      const sz = sp.width * (sIdx === 0 ? 1.04 : 0.70) * depth;
      ctx.globalAlpha = sIdx === 0 ? 1.0 : 0.72;
      ctx.drawImage(sp, sx - sz * 0.5, sy - sz * 0.5, sz, sz);
    }
    ctx.globalAlpha = 1.0;
  }
  ctx.restore();

  // 3) 2-channel 256x256 dark matte obsidian grain @ alpha 7/255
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
    ? path.join(STUDIO_DIR, 'renders', 'orbital_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `orbital_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist luxury quantum orbital gyroscope rings vertical 4K.mp4'
      : 'Minimalist luxury quantum orbital gyroscope rings dark 4K loop.mp4';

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
    const cropPath = path.join(outDir, `orbital_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.60);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
