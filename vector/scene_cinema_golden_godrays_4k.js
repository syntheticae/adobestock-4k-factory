import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_008 Concept 3: Cinema Volumetric Golden Sunbeams & Sparkling Diamond Light Dust Overlay
// - Pure #000000 black background -> perennial top-5 Screen / Add VFX overlay on Adobe Stock!
// - Radiant warm champagne-white & honey-gold volumetric light shafts streaming from upper-left/top
//   (NEVER muddy brown or dull beige!) + crisp shimmering 4-point star-glint diamond dust motes & bokeh
// - Batch 7 Audit Upgrade #2: Pre-baked +/-2/255 alpha-scaled pixel micro-dither inside BOTH volumetric
//   ray sprites AND foreground macro bokeh orbs -> ZERO 8-bit banding on #000000 at 100% H.264 zoom!
// - Higher radiant sparkle concentration along the illuminated beam corridor, tapering cleanly to #000000 edges
// - Exact 2*pi periodic harmonic drift & ray breathing -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Inject +/-2/255 deterministic alpha-scaled micro-dither into a canvas so dark smooth glows never band!
function applyAlphaDither(x, w, h, seed) {
  const id = x.getImageData(0, 0, w, h);
  const d = id.data;
  let sd = (seed * 9301 + 49297) >>> 0;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 2) continue;
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const n = (((sd >>> 24) / 255) - 0.5) * 4.4;
    const sc = Math.min(1, a / 36);
    const dn = n * sc;
    d[i]     = Math.max(0, Math.min(255, Math.round(d[i] + dn)));
    d[i + 1] = Math.max(0, Math.min(255, Math.round(d[i + 1] + dn * 0.9)));
    d[i + 2] = Math.max(0, Math.min(255, Math.round(d[i + 2] + dn * 0.7)));
  }
  x.putImageData(id, 0, 0);
}

// Pre-bake luminous golden cinema sunbeam ray sprite (vibrant warm sunlight — NEVER dull olive/brown!)
function makeVolumetricRaySprite(w, h, seed, warmGold, sharpBeam) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  const x = c.getContext('2d');
  const cw = c.width, ch = c.height;

  x.save();
  x.filter = 'blur(' + Math.round(cw * (sharpBeam ? 0.055 : 0.10)) + 'px)';
  const lg = x.createLinearGradient(0, 0, 0, ch);
  if (warmGold) {
    lg.addColorStop(0.00, 'rgba(255, 248, 214, 0.94)');
    lg.addColorStop(0.24, 'rgba(255, 206, 92, 0.68)');
    lg.addColorStop(0.58, 'rgba(246, 152, 28, 0.30)');
    lg.addColorStop(0.86, 'rgba(218, 104, 12, 0.08)');
    lg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  } else {
    lg.addColorStop(0.00, 'rgba(255, 253, 238, 0.96)');
    lg.addColorStop(0.28, 'rgba(255, 224, 126, 0.66)');
    lg.addColorStop(0.62, 'rgba(250, 174, 48, 0.28)');
    lg.addColorStop(0.88, 'rgba(224, 122, 18, 0.06)');
    lg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  }
  x.fillStyle = lg;
  x.beginPath();
  x.moveTo(cw * (sharpBeam ? 0.46 : 0.43), 0);
  x.lineTo(cw * (sharpBeam ? 0.54 : 0.57), 0);
  x.lineTo(cw * (sharpBeam ? 0.72 : 0.80), ch * 0.94);
  x.lineTo(cw * (sharpBeam ? 0.28 : 0.20), ch * 0.94);
  x.closePath();
  x.fill();
  x.restore();

  applyAlphaDither(x, cw, ch, seed);
  return c;
}

// Pre-bake photorealistic optical cinema light dust mote (crisp glowing circular pinpoint + warm golden bloom, ZERO clip-art stars!)
function makeOpticalDustSprite(sz, isGold) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;

  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  if (isGold) {
    g.addColorStop(0.00, 'rgba(255, 254, 240, 1.0)');
    g.addColorStop(0.16, 'rgba(255, 232, 134, 0.98)');
    g.addColorStop(0.38, 'rgba(255, 178, 42, 0.52)');
    g.addColorStop(0.70, 'rgba(232, 122, 16, 0.14)');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  } else {
    g.addColorStop(0.00, 'rgba(255, 255, 252, 1.0)');
    g.addColorStop(0.18, 'rgba(255, 244, 194, 0.96)');
    g.addColorStop(0.42, 'rgba(255, 204, 88, 0.44)');
    g.addColorStop(0.74, 'rgba(236, 148, 28, 0.12)');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  }
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

// Pre-bake radiant crisp-rimmed f/1.4 golden cinema lens bokeh orb WITH +/-2/255 micro-dither (luminous gold, zero muddy olive!)
function makeMacroSunBokehSprite(sz, seed) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const r = sz * 0.44;
  const g = x.createRadialGradient(m, m, r * 0.05, m, m, r);
  g.addColorStop(0.00, 'rgba(255, 238, 164, 0.72)');
  g.addColorStop(0.46, 'rgba(255, 184, 52, 0.52)');
  g.addColorStop(0.76, 'rgba(242, 132, 22, 0.24)');
  g.addColorStop(0.90, 'rgba(255, 198, 86, 0.12)');
  g.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, r, 0, Math.PI * 2); x.fill();
  applyAlphaDither(x, sz, sz, seed);
  return c;
}

function initGodrayAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._rayCache && window._rayCache.key === key) return window._rayCache;
  const isPortrait = H > W;

  // Source point gracefully off upper-left (16:9) or top-left-center (9:16) so diagonal sunbeams cascade across frame!
  const srcX = isPortrait ? W * 0.24 : W * 0.14;
  const srcY = isPortrait ? -H * 0.06 : -H * 0.10;
  const rayLen = Math.hypot(W, H) * (isPortrait ? 0.92 : 0.96);

  // Pre-bake 4 distinct volumetric ray sprites (mix of crisp cathedral shafts & lush atmospheric sunbeams!)
  const raySprites = [
    makeVolumetricRaySprite(Math.round(320 * S), Math.round(rayLen * 0.94), 11, false, true),
    makeVolumetricRaySprite(Math.round(620 * S), Math.round(rayLen * 1.00), 29, true, false),
    makeVolumetricRaySprite(Math.round(280 * S), Math.round(rayLen * 0.88), 47, true, true),
    makeVolumetricRaySprite(Math.round(480 * S), Math.round(rayLen * 0.92), 61, false, false),
  ];

  // Radiant sun-crown source aura at upper-left origin (vibrant warm golden sunlight, dithered!)
  const crownSz = Math.round((isPortrait ? 1350 : 1550) * S);
  const crownC = document.createElement('canvas');
  crownC.width = crownSz; crownC.height = crownSz;
  const cx2 = crownC.getContext('2d');
  const cm = crownSz * 0.5;
  const cg = cx2.createRadialGradient(cm, cm, 10 * S, cm, cm, cm);
  cg.addColorStop(0.00, 'rgba(255, 254, 240, 0.98)');
  cg.addColorStop(0.18, 'rgba(255, 224, 128, 0.78)');
  cg.addColorStop(0.46, 'rgba(252, 168, 42, 0.34)');
  cg.addColorStop(0.78, 'rgba(218, 114, 16, 0.08)');
  cg.addColorStop(1.00, 'rgba(0, 0, 0, 0.0)');
  cx2.fillStyle = cg;
  cx2.beginPath(); cx2.arc(cm, cm, cm, 0, Math.PI * 2); cx2.fill();
  applyAlphaDither(cx2, crownSz, crownSz, 73);

  // 11 volumetric sunbeam shafts fanning gracefully diagonally across frame
  const baseAng = isPortrait ? -0.34 : -0.78;
  const rays = [];
  for (let i = 0; i < 11; i++) {
    const frac = i / 10;
    const spread = isPortrait ? 0.60 : 0.80;
    rays.push({
      ang0: baseAng + (frac - 0.5) * spread + (hash01(i * 13.7) - 0.5) * 0.05,
      swayAmp: (0.018 + 0.022 * hash01(i * 19.3)) * (i % 2 === 0 ? 1 : -1),
      swayPh: hash01(i * 23.9) * Math.PI * 2,
      breathFreq: 1 + (i % 2),
      breathPh: hash01(i * 31.1) * Math.PI * 2,
      baseAlpha: 0.38 + 0.34 * Math.sin(frac * Math.PI * 0.85 + 0.25),
      scaleW: 0.74 + 0.52 * hash01(i * 37.3),
      scaleH: 0.86 + 0.20 * hash01(i * 41.7),
      spIdx: i % raySprites.length,
    });
  }

  // Photorealistic optical cinema dust motes + luminous golden sun-bokeh orbs
  const dustGold = makeOpticalDustSprite(44, true);
  const dustWhite = makeOpticalDustSprite(36, false);
  const macroBokeh = makeMacroSunBokehSprite(240, 97);

  // Generate 210 crisp sparkling dust motes weighted naturally along the sunlit beam corridor!
  const motes = [];
  const moteCount = isPortrait ? 180 : 225;
  for (let i = 0; i < moteCount; i++) {
    const k = i + 1;
    // Parameterize along beam distance & cross-angle so denser sparkles shimmer inside the sunbeams!
    const distFrac = 0.08 + 0.84 * Math.pow(hash01(k * 11.3), 0.85);
    const beamBias = (hash01(k * 17.7) + hash01(k * 23.1) - 1.0); // triangular bell around beam axis!
    const ang = baseAng + beamBias * (isPortrait ? 0.42 : 0.58);
    // Point on ray (dir = -sin(ang), cos(ang)) -> wait: canvas rotate(ang) maps +Y (0, r) to (-r*sin(ang), r*cos(ang))!
    const dist = distFrac * rayLen * 0.92;
    const x0 = srcX - Math.sin(ang) * dist;
    const y0 = srcY + Math.cos(ang) * dist;
    motes.push({
      x0, y0,
      ampX: (24 + 68 * hash01(k * 29.3)) * S,
      ampY: (28 + 74 * hash01(k * 31.7)) * S,
      phX: hash01(k * 37.9) * Math.PI * 2,
      phY: hash01(k * 41.1) * Math.PI * 2,
      freqX: hash01(k * 43.3) > 0.5 ? 2 : 1,
      sz: (10 + 26 * Math.pow(hash01(k * 47.9), 1.4)) * S,
      alpha: 0.42 + 0.56 * hash01(k * 53.7),
      twinkleFreq: 2 + Math.floor(hash01(k * 59.1) * 3),
      twinklePh: hash01(k * 61.3) * Math.PI * 2,
      gold: hash01(k * 67.7) > 0.35,
    });
  }

  // 14 velvety foreground golden sun-bokeh orbs drifting gently in beam light
  const bokehs = [];
  const bokehCount = isPortrait ? 12 : 15;
  for (let i = 0; i < bokehCount; i++) {
    const k = i + 501;
    const distFrac = 0.16 + 0.72 * hash01(k * 13.1);
    const beamBias = (hash01(k * 19.7) + hash01(k * 23.3) - 1.0);
    const ang = baseAng + beamBias * (isPortrait ? 0.38 : 0.52);
    const dist = distFrac * rayLen * 0.86;
    bokehs.push({
      x0: srcX - Math.sin(ang) * dist,
      y0: srcY + Math.cos(ang) * dist,
      ampX: (48 + 95 * hash01(k * 29.9)) * S,
      ampY: (42 + 88 * hash01(k * 31.3)) * S,
      phX: hash01(k * 37.1) * Math.PI * 2,
      phY: hash01(k * 41.9) * Math.PI * 2,
      sz: (140 + 180 * hash01(k * 47.3)) * S,
      alpha: 0.34 + 0.36 * hash01(k * 53.1),
      pulsePh: hash01(k * 59.7) * Math.PI * 2,
    });
  }

  window._rayCache = { key, srcX, srcY, crownC, raySprites, rays, dustGold, dustWhite, macroBokeh, motes, bokehs };
  return window._rayCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initGodrayAssets(W, H, S);

  // Pure #000000 black background for seamless 1-click Screen / Add VFX compositing!
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // 1) Radiant sun-crown source aura at upper-left origin (gentle breathing)
  const crownBreath = 0.90 + 0.10 * Math.sin(phase);
  const cSz = cache.crownC.width * (0.96 + 0.04 * Math.cos(phase));
  ctx.globalAlpha = crownBreath;
  ctx.drawImage(cache.crownC, cache.srcX - cSz * 0.5, cache.srcY - cSz * 0.5, cSz, cSz);

  // 2) Sweeping volumetric golden sunbeam shafts (silky breathing & subtle atmospheric shimmer!)
  for (let i = 0; i < cache.rays.length; i++) {
    const r = cache.rays[i];
    const ang = r.ang0 + Math.sin(phase + r.swayPh) * r.swayAmp;
    const breath = 0.68 + 0.32 * Math.sin(phase * r.breathFreq + r.breathPh);
    const sp = cache.raySprites[r.spIdx];
    const rw = sp.width * r.scaleW;
    const rh = sp.height * r.scaleH;
    ctx.save();
    ctx.globalAlpha = r.baseAlpha * breath;
    ctx.translate(cache.srcX, cache.srcY);
    ctx.rotate(ang);
    ctx.drawImage(sp, -rw * 0.5, 0, rw, rh);
    ctx.restore();
  }

  // 3) Velvety dithered golden sun-bokeh orbs floating inside the rays
  for (let i = 0; i < cache.bokehs.length; i++) {
    const b = cache.bokehs[i];
    const bx = b.x0 + Math.sin(phase + b.phX) * b.ampX;
    const by = b.y0 + Math.cos(phase + b.phY) * b.ampY;
    const pulse = 0.72 + 0.28 * Math.sin(phase * 2.0 + b.pulsePh);
    ctx.globalAlpha = b.alpha * pulse;
    ctx.drawImage(cache.macroBokeh, bx - b.sz * 0.5, by - b.sz * 0.5, b.sz, b.sz);
  }

  // 4) Crisp sparkling golden-white diamond dust motes dancing inside the sunbeams!
  for (let i = 0; i < cache.motes.length; i++) {
    const m = cache.motes[i];
    const mx = m.x0 + Math.sin(phase * m.freqX + m.phX) * m.ampX;
    const my = m.y0 + Math.cos(phase + m.phY) * m.ampY;
    const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(phase * m.twinkleFreq + m.twinklePh));
    ctx.globalAlpha = m.alpha * twinkle;
    const sp = m.gold ? cache.dustGold : cache.dustWhite;
    ctx.drawImage(sp, mx - m.sz * 0.5, my - m.sz * 0.5, m.sz, m.sz);
  }

  ctx.restore();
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
    ? path.join(STUDIO_DIR, 'renders', 'godrays_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `godrays_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Cinema golden volumetric light rays dust overlay vertical 4K.mp4'
      : 'Cinema golden volumetric light rays dust overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `godrays_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.36);
    const cy = Math.round((height - ch) * 0.38);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
