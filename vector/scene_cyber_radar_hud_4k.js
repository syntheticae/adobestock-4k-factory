import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_006 Concept 1: Minimalist Luxury Cybersecurity Radar & Telemetry Sweep HUD
// - Swiss Aviation x Executive Cyber Defense aesthetic (Midnight Obsidian + Emerald-Teal + Champagne Gold)
// - Zero text/numbers -> 100% international commercial usability; generous clean left/upper copy-space!
// - Pre-baked static polar reticle (bgCanvas) + pre-baked sweeping phosphor cone sprite + 2-channel alpha 7/255
//   dark obsidian grain -> zero banding, zero inner-loop gradients, ~80-95s local 4K render!
// - Exact 1 full 360-degree sweep per 10s loop -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makePingSprite(sz, rgbCore, rgbMid) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 1, m, m, m);
  g.addColorStop(0.0, 'rgba(255, 253, 242, 1.0)');
  g.addColorStop(0.20, 'rgba(' + rgbCore + ', 0.92)');
  g.addColorStop(0.52, 'rgba(' + rgbMid + ', 0.28)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function makeSweepWedgeSprite(rad) {
  // Native silky ConicGradient radar phosphor sweep cone (ZERO slice pinstripes, ZERO color seam!)
  const sz = Math.ceil(rad * 2.1);
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;

  // Sweep spans counter-clockwise behind angle 0 (from -1.65 rad up to 0 rad)
  // Conic gradient starts at angle 0 clockwise, so 1.0 = leading edge (angle 0), 0.74 = trailing tail!
  const cg = x.createConicGradient(0, m, m);
  cg.addColorStop(0.00, 'rgba(0, 0, 0, 0)');
  cg.addColorStop(0.72, 'rgba(0, 0, 0, 0)');
  cg.addColorStop(0.80, 'rgba(38, 198, 156, 0.045)');
  cg.addColorStop(0.89, 'rgba(46, 208, 164, 0.145)');
  cg.addColorStop(0.955, 'rgba(136, 218, 162, 0.24)');
  cg.addColorStop(0.985, 'rgba(244, 212, 134, 0.34)');
  cg.addColorStop(1.00, 'rgba(255, 238, 184, 0.44)');

  x.fillStyle = cg;
  x.beginPath();
  x.moveTo(m, m);
  x.arc(m, m, rad, -1.76, 0, false);
  x.closePath();
  x.fill();

  // Soft outer rim arc illumination along the trailing phosphor sector
  const rimG = x.createConicGradient(0, m, m);
  rimG.addColorStop(0.00, 'rgba(0,0,0,0)');
  rimG.addColorStop(0.82, 'rgba(46, 208, 164, 0)');
  rimG.addColorStop(0.94, 'rgba(104, 238, 202, 0.36)');
  rimG.addColorStop(1.00, 'rgba(255, 236, 178, 0.85)');
  x.strokeStyle = rimG;
  x.lineWidth = Math.max(2.4, rad * 0.0045);
  x.beginPath();
  x.arc(m, m, rad, -1.15, 0);
  x.stroke();

  // Razor-sharp champagne-emerald leading scanner beam line along angle 0
  const beamG = x.createLinearGradient(m, m, m + rad, m);
  beamG.addColorStop(0.0, 'rgba(255, 244, 208, 0.96)');
  beamG.addColorStop(0.65, 'rgba(242, 204, 122, 0.94)');
  beamG.addColorStop(1.0, 'rgba(116, 246, 210, 0.98)');
  x.strokeStyle = beamG;
  x.lineWidth = Math.max(3.4, rad * 0.0048);
  x.beginPath();
  x.moveTo(m, m);
  x.lineTo(m + rad, m);
  x.stroke();

  return c;
}

function initRadarAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._radarCache && window._radarCache.key === key) return window._radarCache;
  const isPortrait = H > W;

  // Editorial offset: right-of-center on 16:9 (clean left-third copy-space!), lower-center on 9:16 (bold upper title!)
  const cx = W * (isPortrait ? 0.50 : 0.62);
  const cy = H * (isPortrait ? 0.59 : 0.50);
  const radarR = (isPortrait ? 840 : 860) * S;

  // 1) Pre-bake entire static obsidian backdrop + Swiss precision polar radar reticle ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  const bg = bx.createRadialGradient(cx, cy, 40 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.72);
  bg.addColorStop(0.0, '#101C2C');
  bg.addColorStop(0.36, '#0A121E');
  bg.addColorStop(0.74, '#060A12');
  bg.addColorStop(1.0, '#030509');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Subtle ambient emerald-champagne glow behind radar center
  const amb = bx.createRadialGradient(cx, cy, 10 * S, cx, cy, radarR * 1.18);
  amb.addColorStop(0.0, 'rgba(42, 198, 158, 0.12)');
  amb.addColorStop(0.45, 'rgba(218, 178, 92, 0.045)');
  amb.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  bx.fillStyle = amb;
  bx.fillRect(0, 0, W, H);

  // Whisper drafting coordinate grid across background
  const gStep = Math.round(140 * S);
  bx.strokeStyle = 'rgba(136, 168, 206, 0.04)';
  bx.lineWidth = 1.1 * S;
  bx.beginPath();
  for (let gx = (W % gStep) * 0.5; gx < W; gx += gStep) { bx.moveTo(gx, 0); bx.lineTo(gx, H); }
  for (let gy = (H % gStep) * 0.5; gy < H; gy += gStep) { bx.moveTo(0, gy); bx.lineTo(W, gy); }
  bx.stroke();

  // Concentric range rings (all strictly within canvas -> zero offscreen stroke waste!)
  for (let i = 1; i <= 5; i++) {
    const r = (radarR * i) / 5;
    bx.strokeStyle = i === 5
      ? 'rgba(226, 188, 108, 0.44)'
      : i === 3
        ? 'rgba(92, 214, 182, 0.24)'
        : 'rgba(148, 178, 214, 0.16)';
    bx.lineWidth = (i === 5 ? 2.4 : 1.4) * S;
    bx.beginPath();
    bx.arc(cx, cy, r, 0, Math.PI * 2);
    bx.stroke();
  }

  // Subtle dashed outer perimeter telemetry ring
  bx.save();
  bx.setLineDash([10 * S, 12 * S]);
  bx.strokeStyle = 'rgba(148, 178, 214, 0.22)';
  bx.lineWidth = 1.4 * S;
  bx.beginPath();
  bx.arc(cx, cy, radarR + 34 * S, 0, Math.PI * 2);
  bx.stroke();
  bx.restore();

  // Radial azimuth spokes (12 primary 30-deg divisions)
  bx.strokeStyle = 'rgba(148, 178, 214, 0.12)';
  bx.lineWidth = 1.2 * S;
  bx.beginPath();
  for (let a = 0; a < 12; a++) {
    const radA = (a * Math.PI) / 6;
    bx.moveTo(cx + Math.cos(radA) * 44 * S, cy + Math.sin(radA) * 44 * S);
    bx.lineTo(cx + Math.cos(radA) * radarR, cy + Math.sin(radA) * radarR);
  }
  bx.stroke();

  // 72 precision degree ticks along outer bezel ring (Swiss chronometer telemetry polish!)
  bx.beginPath();
  for (let t = 0; t < 72; t++) {
    const a = (t / 72) * Math.PI * 2;
    const major = (t % 6) === 0;
    const r0 = radarR + (major ? 2 : 6) * S;
    const r1 = radarR + (major ? 22 : 14) * S;
    bx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    bx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  }
  bx.strokeStyle = 'rgba(230, 194, 118, 0.42)';
  bx.lineWidth = 1.6 * S;
  bx.stroke();

  // Minimalist architectural corner brackets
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

  // 2) 2-channel 256x256 dark matte obsidian grain @ alpha 7/255 (Batch 3 Upgrade #1 -> zero vertical banding!)
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 29483;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v1 = (sd >>> 24) > 128 ? 255 : 0;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v2 = (sd >>> 24) > 128 ? 255 : 0;
    gid.data[i] = v1; gid.data[i + 1] = Math.round((v1 + v2) * 0.5); gid.data[i + 2] = v2;
    gid.data[i + 3] = 7;
  }
  gx.putImageData(gid, 0, 0);

  // 3) 14 deterministic telemetry ping targets around the polar field (3 positioned right behind t=5.0s sweep!)
  const targets = [];
  for (let i = 0; i < 14; i++) {
    const k = i + 1;
    const angle = (i / 14) * Math.PI * 2 + (hash01(k * 13.7) - 0.5) * 0.28;
    const rFrac = 0.24 + 0.68 * hash01(k * 29.1);
    const isHero = (i % 3) === 0;
    targets.push({
      angle: ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2),
      r: radarR * rFrac,
      isHero,
      x: cx + Math.cos(angle) * radarR * rFrac,
      y: cy + Math.sin(angle) * radarR * rFrac,
    });
  }

  window._radarCache = {
    key, bgCanvas, grainCanvas: gc, cx, cy, radarR, targets,
    sweepSprite: makeSweepWedgeSprite(radarR),
    pingGold: makePingSprite(Math.round(88 * S), '252, 224, 148', '224, 174, 72'),
    pingTeal: makePingSprite(Math.round(74 * S), '124, 246, 212', '46, 206, 162'),
  };
  return window._radarCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initRadarAssets(W, H, S);
  const { cx, cy, radarR } = cache;

  // 1) Blit pre-baked obsidian canvas & Swiss polar reticle
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Rotate & composite pre-baked sweeping phosphor radar sector (starts near upper-right at f120!)
  const sweepAngle = (phase - Math.PI * 1.25 + Math.PI * 4) % (Math.PI * 2);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.translate(cx, cy);
  ctx.rotate(sweepAngle);
  const sw = cache.sweepSprite.width;
  ctx.drawImage(cache.sweepSprite, -sw * 0.5, -sw * 0.5);
  ctx.restore();

  // 3) Subtle periodic sonar pulse wave expanding cleanly from radar core (exact 2 pulses per 10s!)
  const pulseT = (u * 2.0) % 1.0;
  const pRad = pulseT * radarR;
  const pAlpha = Math.sin(pulseT * Math.PI) * (1 - pulseT) * 0.34;
  if (pAlpha > 0.01) {
    ctx.strokeStyle = 'rgba(116, 242, 208, ' + pAlpha.toFixed(4) + ')';
    ctx.lineWidth = 2.0 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, pRad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 4) Telemetry Target Pings — physically ignite as sweep beam crosses them, then smoothly afterglow decay!
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < cache.targets.length; i++) {
    const t = cache.targets[i];
    // Angular distance behind the sweep beam (0 right as beam hits, increasing up to 2*pi!)
    let delta = sweepAngle - t.angle;
    while (delta < 0) delta += Math.PI * 2;
    while (delta >= Math.PI * 2) delta -= Math.PI * 2;

    // Exponential phosphor decay + faint persistent baseline blip
    const glow = 0.14 + 0.86 * Math.exp(-delta * 1.65);
    const sp = t.isHero ? cache.pingGold : cache.pingTeal;
    const sz = sp.width * (0.62 + 0.54 * glow);
    ctx.globalAlpha = Math.min(1, glow * 1.05);
    ctx.drawImage(sp, t.x - sz * 0.5, t.y - sz * 0.5, sz, sz);

    // Expanding telemetry target lock ring right after beam impact!
    if (delta < 1.35) {
      const k = delta / 1.35;
      const ringR = (14 + k * 54) * S;
      const rA = (1 - k) * (1 - k) * 0.72;
      ctx.strokeStyle = t.isHero
        ? 'rgba(246, 214, 138, ' + rA.toFixed(4) + ')'
        : 'rgba(116, 246, 212, ' + rA.toFixed(4) + ')';
      ctx.lineWidth = 1.8 * S;
      ctx.beginPath();
      ctx.arc(t.x, t.y, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Glowing central Swiss radar pivot medallion
  ctx.globalAlpha = 1.0;
  ctx.drawImage(cache.pingGold, cx - 36 * S, cy - 36 * S, 72 * S, 72 * S);
  ctx.restore();

  // 5) 2-channel 256x256 dark matte obsidian grain @ alpha 7/255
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
    ? path.join(STUDIO_DIR, 'renders', 'radar_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `radar_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist luxury cybersecurity radar telemetry HUD vertical 4K.mp4'
      : 'Minimalist luxury cybersecurity radar telemetry HUD dark 4K loop.mp4';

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
    const cropPath = path.join(outDir, `radar_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.62);
    const cy = Math.round((height - ch) * 0.48);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
