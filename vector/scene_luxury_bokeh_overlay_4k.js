import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_003 Concept 2: Luxury Champagne & Warm Gold Optical Cinema Bokeh & Dust Particles Overlay
// - Pure #000000 outer background -> dual utility (Screen/Add blend overlay OR standalone dark luxury)
// - Authentic cinema lens optics: Fresnel-rimmed cat's-eye bokeh discs + twinkling gold micro-dust
//   + delicate rising luminous filaments — ALL pre-baked into offscreen optical sprites (fast ~80s!)
// - Exact periodic vertical wrap & harmonic lateral drift -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeOpticalBokehSprite(size, palette, intensity, softness) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const x = c.getContext('2d');
  const m = size * 0.5;
  const r = size * 0.36;

  // 1) Wide velvety golden optical bloom aura (luminous cinema lens flare diffusion, NOT soap bubbles!)
  const bloom = x.createRadialGradient(m, m, r * 0.15, m, m, size * 0.5);
  bloom.addColorStop(0.0, 'rgba(' + palette.core + ', ' + (0.42 * intensity).toFixed(3) + ')');
  bloom.addColorStop(0.45, 'rgba(' + palette.mid + ', ' + (0.28 * intensity).toFixed(3) + ')');
  bloom.addColorStop(0.75, 'rgba(' + palette.outer + ', ' + (0.10 * intensity).toFixed(3) + ')');
  bloom.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = bloom;
  x.beginPath(); x.arc(m, m, size * 0.5, 0, Math.PI * 2); x.fill();

  // 2) Radiant filled cinema prime aperture disc (luminous creamy gold interior + soft feathered optical shoulder!)
  const disc = x.createRadialGradient(m - r * 0.10, m - r * 0.10, 0, m, m, r * (1.0 + 0.14 * softness));
  disc.addColorStop(0.0, 'rgba(' + palette.core + ', ' + (0.76 * intensity).toFixed(3) + ')');
  disc.addColorStop(0.55, 'rgba(' + palette.mid + ', ' + (0.64 * intensity).toFixed(3) + ')');
  disc.addColorStop(0.78, 'rgba(' + palette.rim + ', ' + (0.72 * intensity).toFixed(3) + ')');
  disc.addColorStop(0.88, 'rgba(' + palette.outer + ', ' + (0.34 * intensity).toFixed(3) + ')');
  disc.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = disc;
  x.beginPath(); x.arc(m, m, r * (1.0 + 0.14 * softness), 0, Math.PI * 2); x.fill();

  // 3) Subtle bright specular lens heart (gives jewel-like brilliance when overlapping!)
  x.save();
  x.globalCompositeOperation = 'lighter';
  const heart = x.createRadialGradient(m - r * 0.20, m - r * 0.20, 0, m - r * 0.15, m - r * 0.15, r * 0.72);
  heart.addColorStop(0.0, 'rgba(255, 250, 232, ' + (0.32 * intensity).toFixed(3) + ')');
  heart.addColorStop(0.55, 'rgba(' + palette.rim + ', ' + (0.12 * intensity).toFixed(3) + ')');
  heart.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = heart;
  x.beginPath(); x.arc(m, m, r * 0.92, 0, Math.PI * 2); x.fill();
  x.restore();

  return c;
}

function makeSparkleSprite(size, rgbCore, rgbHalo, withCross) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const x = c.getContext('2d');
  const m = size * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  g.addColorStop(0.0, 'rgba(255, 253, 245, 1.0)');
  g.addColorStop(0.16, 'rgba(' + rgbCore + ', 0.92)');
  g.addColorStop(0.42, 'rgba(' + rgbHalo + ', 0.34)');
  g.addColorStop(0.76, 'rgba(' + rgbHalo + ', 0.06)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();

  if (withCross) {
    // Ultra-delicate anamorphic horizontal glint (cinema lens flare whisper)
    x.save();
    x.translate(m, m);
    x.scale(1.0, 0.09);
    const flare = x.createRadialGradient(0, 0, 0, 0, 0, m * 0.95);
    flare.addColorStop(0.0, 'rgba(255, 248, 226, 0.85)');
    flare.addColorStop(0.45, 'rgba(' + rgbHalo + ', 0.25)');
    flare.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    x.fillStyle = flare;
    x.beginPath(); x.arc(0, 0, m * 0.95, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  return c;
}

function initBokehAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._bokehCache && window._bokehCache.key === key) return window._bokehCache;
  const isPortrait = H > W;

  const palettes = [
    { core: '255, 244, 214', mid: '238, 202, 132', rim: '252, 224, 158', outer: '214, 164, 78' }, // Champagne Gold
    { core: '255, 248, 236', mid: '234, 222, 206', rim: '250, 242, 228', outer: '204, 186, 162' }, // Warm Platinum Pearl
    { core: '255, 228, 178', mid: '226, 168, 86',  rim: '246, 198, 118', outer: '188, 122, 46' }, // Rich Honey Amber
    { core: '255, 236, 222', mid: '228, 186, 164', rim: '248, 212, 190', outer: '196, 146, 122' }, // Soft Rose Champagne
  ];

  const bokehSprites = [
    makeOpticalBokehSprite(256, palettes[0], 0.96, 0.35),
    makeOpticalBokehSprite(256, palettes[1], 0.88, 0.38),
    makeOpticalBokehSprite(256, palettes[2], 0.94, 0.35),
    makeOpticalBokehSprite(256, palettes[3], 0.84, 0.40),
    makeOpticalBokehSprite(256, palettes[0], 0.56, 0.95), // velvety soft far-defocus champagne
    makeOpticalBokehSprite(256, palettes[2], 0.52, 0.95), // velvety soft far-defocus amber
  ];

  const dustSprites = [
    makeSparkleSprite(64, '255, 232, 166', '238, 178, 74', false),
    makeSparkleSprite(64, '255, 250, 236', '232, 206, 158', false),
    makeSparkleSprite(128, '255, 244, 198', '242, 188, 86', true), // crisp cinema anamorphic glint
  ];

  // Feathered micro-dither ONLY over central warm haze (edges stay strict #000000!)
  const dc = document.createElement('canvas');
  dc.width = 512; dc.height = 512;
  const dg = dc.getContext('2d');
  const did = dg.createImageData(512, 512);
  let sd = 88213;
  for (let i = 0; i < did.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 0;
    did.data[i] = v; did.data[i + 1] = Math.round(v * 0.92); did.data[i + 2] = Math.round(v * 0.78);
    did.data[i + 3] = 3;
  }
  dg.putImageData(did, 0, 0);
  dg.globalCompositeOperation = 'destination-in';
  const dm = dg.createRadialGradient(256, 256, 10, 256, 256, 252);
  dm.addColorStop(0.0, 'rgba(255,255,255,0.85)');
  dm.addColorStop(0.55, 'rgba(255,255,255,0.38)');
  dm.addColorStop(0.90, 'rgba(255,255,255,0.03)');
  dm.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  dg.fillStyle = dm; dg.fillRect(0, 0, 512, 512);

  // Build 3 art-directed focal planes (flowing luxury champagne light stream + radiant outer dust!)
  const farBokeh = [];
  const farCount = isPortrait ? 30 : 34;
  for (let i = 0; i < farCount; i++) {
    const k = i + 1;
    farBokeh.push({
      x0: (0.06 + 0.88 * hash01(k * 11.3)) * W,
      y0: hash01(k * 17.7),
      size: (180 + 270 * hash01(k * 23.1)) * S,
      driftX: (28 + 56 * hash01(k * 29.3)) * S,
      phaseX: hash01(k * 31.7) * Math.PI * 2,
      freqX: 1,
      wrapMult: 1,
      alpha: 0.28 + 0.34 * hash01(k * 37.9),
      pulsePhase: hash01(k * 41.3) * Math.PI * 2,
      spriteIdx: hash01(k * 43.7) > 0.45 ? 4 : 5,
    });
  }

  const midBokeh = [];
  const midCount = isPortrait ? 64 : 76;
  for (let i = 0; i < midCount; i++) {
    const k = i + 101;
    const y0 = hash01(k * 19.3);
    // Art-directed sweeping luxury light band (denser radiant stream across frame, softer quiet pockets!)
    const inBand = hash01(k * 71.3) > 0.35;
    const bandCenterX = isPortrait
      ? 0.50 + 0.18 * Math.sin(y0 * Math.PI * 2.0 + 0.6)
      : 0.14 + 0.72 * (1.0 - y0 * 0.72) + 0.10 * Math.sin(y0 * Math.PI * 2.0);
    const spread = isPortrait ? 0.34 : 0.28;
    const rawX = inBand
      ? Math.max(0.04, Math.min(0.96, bandCenterX + (hash01(k * 13.7) - 0.5) * spread * 2.0))
      : (0.04 + 0.92 * hash01(k * 13.7));
    midBokeh.push({
      x0: rawX * W,
      y0,
      size: (54 + 128 * Math.pow(hash01(k * 23.9), 1.35)) * S,
      driftX: (30 + 66 * hash01(k * 29.1)) * S,
      phaseX: hash01(k * 31.3) * Math.PI * 2,
      freqX: hash01(k * 53.1) > 0.65 ? 2 : 1,
      wrapMult: hash01(k * 59.3) > 0.72 ? 2 : 1,
      alpha: 0.44 + 0.50 * hash01(k * 37.1),
      pulsePhase: hash01(k * 41.9) * Math.PI * 2,
      pulseFreq: hash01(k * 47.3) > 0.5 ? 2 : 1,
      spriteIdx: Math.floor(hash01(k * 61.7) * 4),
    });
  }

  const microDust = [];
  const dustCount = isPortrait ? 340 : 420;
  for (let i = 0; i < dustCount; i++) {
    const k = i + 301;
    const y0 = hash01(k * 17.1);
    const isGlint = hash01(k * 67.3) > 0.86;
    const inBand = hash01(k * 73.1) > 0.32;
    const bandCenterX = isPortrait
      ? 0.50 + 0.22 * Math.sin(y0 * Math.PI * 2.0 + 0.6)
      : 0.14 + 0.72 * (1.0 - y0 * 0.72) + 0.12 * Math.sin(y0 * Math.PI * 2.0);
    const rawX = inBand
      ? Math.max(0.03, Math.min(0.97, bandCenterX + (hash01(k * 11.9) - 0.5) * 0.62))
      : (0.03 + 0.94 * hash01(k * 11.9));
    microDust.push({
      x0: rawX * W,
      y0,
      size: (isGlint ? (36 + 54 * hash01(k * 23.3)) : (10 + 26 * Math.pow(hash01(k * 23.3), 1.55))) * S,
      driftX: (24 + 84 * hash01(k * 29.9)) * S,
      phaseX: hash01(k * 31.1) * Math.PI * 2,
      freqX: hash01(k * 37.7) > 0.5 ? 2 : 1,
      wrapMult: hash01(k * 41.1) > 0.55 ? 2 : 1,
      alpha: isGlint ? (0.72 + 0.28 * hash01(k * 43.3)) : (0.48 + 0.52 * hash01(k * 43.3)),
      twinklePhase: hash01(k * 47.9) * Math.PI * 2,
      twinkleFreq: isGlint ? 3 : (hash01(k * 53.7) > 0.5 ? 2 : 3),
      spriteIdx: isGlint ? 2 : (hash01(k * 59.1) > 0.40 ? 0 : 1),
    });
  }

  window._bokehCache = { key, bokehSprites, dustSprites, ditherSmall: dc, farBokeh, midBokeh, microDust };
  return window._bokehCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initBokehAssets(W, H, S);

  // 1) Pure #000000 black outer background (100% clean Screen / Add blend overlay!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Ultra-subtle warm champagne optical atmosphere tucked strictly inside center (outer edges stay #000000!)
  const cx = W * (isPortrait ? 0.50 : 0.48);
  const cy = H * (isPortrait ? 0.54 : 0.56);
  const ambR = (isPortrait ? 1050 : 1280) * S;
  const breathe = 0.88 + 0.12 * Math.cos(phase - Math.PI);
  const amb = ctx.createRadialGradient(cx, cy, 20 * S, cx, cy, ambR);
  amb.addColorStop(0.0, 'rgba(66, 46, 18, ' + (0.28 * breathe).toFixed(4) + ')');
  amb.addColorStop(0.32, 'rgba(42, 28, 12, ' + (0.16 * breathe).toFixed(4) + ')');
  amb.addColorStop(0.66, 'rgba(16, 10, 4, ' + (0.06 * breathe).toFixed(4) + ')');
  amb.addColorStop(0.90, 'rgba(4, 2, 1, ' + (0.015 * breathe).toFixed(4) + ')');
  amb.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);

  // Feathered micro-dither strictly over the warm center bloom (zero dark banding + zero outer edge tint!)
  const dRad = ambR * 0.94;
  ctx.drawImage(cache.ditherSmall, cx - dRad, cy - dRad, dRad * 2, dRad * 2);

  // Helper: draw seamlessly wrapped vertical-rising particle layer with additive cinema optics
  function drawLayer(items, sprites, isDust) {
    const padY = isDust ? 80 * S : 260 * S;
    const spanY = H + padY * 2;
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      // Exact periodic upward drift: (y0 - u * wrapMult) wraps smoothly mod 1!
      let yn = (p.y0 - u * p.wrapMult) % 1.0;
      if (yn < 0) yn += 1.0;
      const py = -padY + yn * spanY;
      const px = p.x0 + Math.sin(phase * p.freqX + p.phaseX) * p.driftX;

      // Soft top/bottom optical aperture fade so particles never pop at screen borders
      const edgeNorm = Math.min(yn, 1.0 - yn);
      const edgeFade = Math.min(1.0, edgeNorm / 0.11);

      let mod = 1.0;
      if (isDust) {
        // Gentle periodic diamond twinkle
        const tw = 0.5 + 0.5 * Math.sin(phase * p.twinkleFreq + p.twinklePhase);
        mod = 0.28 + 0.72 * (tw * tw);
      } else {
        const pf = p.pulseFreq || 1;
        mod = 0.76 + 0.24 * Math.sin(phase * pf + p.pulsePhase);
      }

      const alpha = p.alpha * edgeFade * mod;
      if (alpha < 0.015) continue;

      const sp = sprites[p.spriteIdx];
      const sz = p.size * (isDust ? (0.85 + 0.28 * mod) : (0.94 + 0.08 * mod));
      ctx.globalAlpha = Math.min(1.0, alpha);
      ctx.drawImage(sp, px - sz * 0.5, py - sz * 0.5, sz, sz);
    }
  }

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  // 2) Far out-of-focus cinematic depth bokeh
  drawLayer(cache.farBokeh, cache.bokehSprites, false);
  // 3) Mid-plane Fresnel-rimmed champagne, pearl & rose-gold optical bokeh
  drawLayer(cache.midBokeh, cache.bokehSprites, false);
  // 4) Crisp near-plane micro-gold dust motes & subtle anamorphic glints
  ctx.globalCompositeOperation = 'lighter';
  drawLayer(cache.microDust, cache.dustSprites, true);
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
  const frames = fps * 10; // exact 10.0s seamless loop (240 frames @ 24fps)

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'bokeh_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `bokeh_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Luxury champagne gold floating bokeh dust overlay vertical 4K.mp4'
      : 'Luxury champagne gold floating bokeh dust overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `bokeh_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.48);
    const cy = Math.round((height - ch) * 0.52);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

