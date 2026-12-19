import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_004 Concept 3: Luxury 3D Tumbling Champagne Gold Foil Confetti & Shimmer Overlay
// - Pure #000000 black background -> dual utility (100% clean Screen/Add blend overlay OR dark gala!)
// - Physical 3D Euler-projected metallic foil slips & slender ribbons (champagne gold, rose gold, platinum)
//   with real-time specular directional glint whenever a foil face catches the overhead studio key light!
// - Depth-layered: distant soft out-of-focus gold glints + sharp mid-plane tumbling foil + crisp foreground slips
// - Exact periodic downward wrap & integer full-turn Euler tumble -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeGlintSprite(sz, rgbCore, rgbMid) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, 0.5, m, m, m);
  g.addColorStop(0.0, 'rgba(255, 253, 244, 1.0)');
  g.addColorStop(0.18, 'rgba(' + rgbCore + ', 0.88)');
  g.addColorStop(0.48, 'rgba(' + rgbMid + ', 0.24)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  // Subtle 4-point cinema star diffraction whisper
  x.save();
  x.translate(m, m);
  for (let a = 0; a < 2; a++) {
    x.save();
    x.rotate(a * Math.PI * 0.5);
    x.scale(1.0, 0.07);
    const fl = x.createRadialGradient(0, 0, 0, 0, 0, m * 0.94);
    fl.addColorStop(0.0, 'rgba(255, 250, 232, 0.85)');
    fl.addColorStop(0.45, 'rgba(' + rgbMid + ', 0.22)');
    fl.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    x.fillStyle = fl;
    x.beginPath(); x.arc(0, 0, m * 0.94, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  x.restore();
  return c;
}

function makeSoftFoilBlurSprite(sz, rgb) {
  const c = document.createElement('canvas');
  c.width = sz; c.height = sz;
  const x = c.getContext('2d');
  const m = sz * 0.5;
  const g = x.createRadialGradient(m, m, sz * 0.04, m, m, m);
  g.addColorStop(0.0, 'rgba(' + rgb + ', 0.65)');
  g.addColorStop(0.45, 'rgba(' + rgb + ', 0.28)');
  g.addColorStop(0.82, 'rgba(' + rgb + ', 0.05)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
  return c;
}

function initConfettiAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._confCache && window._confCache.key === key) return window._confCache;
  const isPortrait = H > W;

  const palettes = [
    // Rich Brushed Champagne Gold
    { hi: [255, 245, 208], mid: [236, 194, 102], dark: [138, 96, 30] },
    // Classic 24K Warm Gold
    { hi: [255, 238, 178], mid: [224, 170, 68],  dark: [122, 80, 20] },
    // Soft Rose Champagne Foil
    { hi: [255, 240, 228], mid: [230, 184, 152], dark: [134, 92, 72] },
    // Warm Brushed Platinum Pearl
    { hi: [255, 252, 246], mid: [224, 214, 198], dark: [126, 118, 108] },
  ];

  // Background out-of-focus bokeh gold foil glints
  const farFlakes = [];
  const farCount = isPortrait ? 44 : 56;
  for (let i = 0; i < farCount; i++) {
    const k = i + 1;
    farFlakes.push({
      x0: (0.04 + 0.92 * hash01(k * 11.3)) * W,
      y0: hash01(k * 17.9),
      sz: (34 + 62 * hash01(k * 23.1)) * S,
      swayX: (28 + 64 * hash01(k * 29.3)) * S,
      phaseX: hash01(k * 31.7) * Math.PI * 2,
      wrapMult: 1,
      alpha: 0.24 + 0.34 * hash01(k * 37.1),
      pulseP: hash01(k * 41.3) * Math.PI * 2,
      spriteIdx: hash01(k * 43.9) > 0.35 ? 0 : 1,
    });
  }

  // Crisp 3D tumbling metallic foil slips (midground + hero foreground!)
  const slips = [];
  const slipCount = isPortrait ? 195 : 245;
  for (let i = 0; i < slipCount; i++) {
    const k = i + 101;
    const isHero = hash01(k * 71.7) > 0.84;
    const isRibbon = hash01(k * 73.3) > 0.62;
    const wBase = isHero ? (26 + 26 * hash01(k * 19.3)) : (11 + 16 * hash01(k * 19.3));
    const aspect = isRibbon ? (2.2 + 1.6 * hash01(k * 23.7)) : (1.15 + 0.75 * hash01(k * 23.7));
    slips.push({
      x0: (0.03 + 0.94 * hash01(k * 11.9)) * W,
      y0: hash01(k * 13.7),
      w: wBase * S,
      h: wBase * aspect * S,
      swayX: (36 + 110 * hash01(k * 29.1)) * S,
      phaseX: hash01(k * 31.1) * Math.PI * 2,
      freqX: hash01(k * 37.3) > 0.5 ? 2 : 1,
      wrapMult: isHero ? 2 : (hash01(k * 41.9) > 0.55 ? 2 : 1),
      // Exact integer turns per 10s loop -> pixel-exact SSIM=1.000000!
      rx0: hash01(k * 43.1) * Math.PI * 2,
      ry0: hash01(k * 47.3) * Math.PI * 2,
      rz0: hash01(k * 53.7) * Math.PI * 2,
      tx: (hash01(k * 59.1) > 0.5 ? 1 : -1) * (2 + Math.floor(hash01(k * 61.3) * 3)),
      ty: (hash01(k * 67.1) > 0.5 ? 1 : -1) * (1 + Math.floor(hash01(k * 71.9) * 3)),
      tz: (hash01(k * 79.3) > 0.5 ? 1 : -1) * (1 + Math.floor(hash01(k * 83.1) * 2)),
      palIdx: Math.floor(hash01(k * 89.7) * 4),
      depthAlpha: isHero ? 0.96 : (0.58 + 0.36 * hash01(k * 97.1)),
      isHero,
    });
  }
  // Sort back-to-front so hero slips float cleanly over midground
  slips.sort((a, b) => a.w - b.w);

  // Fine shimmering gold dust motes
  const dust = [];
  const dustCount = isPortrait ? 130 : 170;
  for (let i = 0; i < dustCount; i++) {
    const k = i + 501;
    dust.push({
      x0: (0.04 + 0.92 * hash01(k * 13.1)) * W,
      y0: hash01(k * 17.3),
      sz: (10 + 22 * Math.pow(hash01(k * 23.9), 1.5)) * S,
      swayX: (24 + 68 * hash01(k * 29.7)) * S,
      phaseX: hash01(k * 31.9) * Math.PI * 2,
      wrapMult: hash01(k * 37.7) > 0.5 ? 2 : 1,
      twP: hash01(k * 41.1) * Math.PI * 2,
      twF: hash01(k * 43.3) > 0.5 ? 3 : 2,
    });
  }

  window._confCache = {
    key,
    palettes,
    glintSprite: makeGlintSprite(96, '255, 236, 178', '232, 182, 78'),
    softSprites: [
      makeSoftFoilBlurSprite(96, '238, 196, 106'),
      makeSoftFoilBlurSprite(96, '244, 224, 198'),
    ],
    farFlakes,
    slips,
    dust,
  };
  return window._confCache;
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initConfettiAssets(W, H, S);

  // 1) Pure #000000 black background (100% clean Screen / Add blend overlay OR standalone luxury gala!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 2) Far out-of-focus warm champagne foil shimmer bokeh (soft depth background)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const padFar = 120 * S;
  const spanFar = H + padFar * 2;
  for (let i = 0; i < cache.farFlakes.length; i++) {
    const f = cache.farFlakes[i];
    // Falling downward: (y0 + u * wrapMult) % 1
    const yn = (f.y0 + u * f.wrapMult) % 1.0;
    const py = -padFar + yn * spanFar;
    const px = f.x0 + Math.sin(phase + f.phaseX) * f.swayX;
    const edgeFade = Math.min(1, Math.min(yn, 1 - yn) / 0.08);
    const mod = 0.65 + 0.35 * Math.sin(phase * 2 + f.pulseP);
    ctx.globalAlpha = f.alpha * edgeFade * mod;
    const sp = cache.softSprites[f.spriteIdx];
    ctx.drawImage(sp, px - f.sz * 0.5, py - f.sz * 0.5, f.sz, f.sz);
  }
  ctx.restore();

  // 3) Crisp 3D Tumbling Metallic Foil Slips & Ribbons (physical 3D Euler projection + studio specular flash!)
  const padY = 140 * S;
  const spanY = H + padY * 2;
  const glintsToDraw = [];

  for (let i = 0; i < cache.slips.length; i++) {
    const s = cache.slips[i];
    const yn = (s.y0 + u * s.wrapMult) % 1.0;
    const py = -padY + yn * spanY;
    const px = s.x0 + Math.sin(phase * s.freqX + s.phaseX) * s.swayX;
    const edgeFade = Math.min(1, Math.min(yn, 1 - yn) / 0.06);
    if (edgeFade < 0.02) continue;

    // Exact periodic 3D Euler angles (integer turns per loop -> SSIM = 1.000000!)
    const rx = s.rx0 + phase * s.tx;
    const ry = s.ry0 + phase * s.ty;
    const rz = s.rz0 + phase * s.tz;

    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);

    // 3D surface normal vector of foil face after Rz * Ry * Rx (initial normal = (0,0,1))
    const nx = cz * sy * cx + sz * sx;
    const ny = sz * sy * cx - cz * sx;
    const nz = cy * cx;

    // Virtual studio overhead-front keylight direction normalized (-0.25, -0.45, 0.86)
    const dotLight = Math.abs(nx * -0.25 + ny * -0.45 + nz * 0.86);
    const specFlash = Math.pow(dotLight, 7.0); // Razor metallic specular gleam!

    // Project 4 rectangle corners of the foil slip into 2D
    const hw = s.w * 0.5;
    const hh = s.h * 0.5;
    // Local x-axis & y-axis basis vectors after rotation
    const axX = cz * cy;
    const axY = sz * cy;
    const ayX = cz * sy * sx - sz * cx;
    const ayY = sz * sy * sx + cz * cx;

    const p0x = px - axX * hw - ayX * hh, p0y = py - axY * hw - ayY * hh;
    const p1x = px + axX * hw - ayX * hh, p1y = py + axY * hw - ayY * hh;
    const p2x = px + axX * hw + ayX * hh, p2y = py + axY * hw + ayY * hh;
    const p3x = px - axX * hw + ayX * hh, p3y = py - axY * hw + ayY * hh;

    // Brushed metallic linear gradient across the tumbling foil face!
    const pal = cache.palettes[s.palIdx];
    const lit = 0.22 + 0.78 * dotLight;
    const mix = (a, b, t) => Math.round(a + (b - a) * t);
    const baseR = mix(pal.dark[0], pal.mid[0], lit);
    const baseG = mix(pal.dark[1], pal.mid[1], lit);
    const baseB = mix(pal.dark[2], pal.mid[2], lit);
    const hiAmt = Math.min(1, 0.35 * lit + 0.65 * specFlash);
    const topR = mix(baseR, pal.hi[0], hiAmt);
    const topG = mix(baseG, pal.hi[1], hiAmt);
    const topB = mix(baseB, pal.hi[2], hiAmt);

    if (s.isHero) {
      const grad = ctx.createLinearGradient(p0x, p0y, p2x, p2y);
      grad.addColorStop(0.0, 'rgba(' + topR + ',' + topG + ',' + topB + ',' + (s.depthAlpha * edgeFade).toFixed(3) + ')');
      grad.addColorStop(0.55, 'rgba(' + baseR + ',' + baseG + ',' + baseB + ',' + (s.depthAlpha * edgeFade).toFixed(3) + ')');
      grad.addColorStop(1.0, 'rgba(' + pal.dark[0] + ',' + pal.dark[1] + ',' + pal.dark[2] + ',' + (s.depthAlpha * edgeFade * 0.92).toFixed(3) + ')');
      ctx.fillStyle = grad;
    } else {
      const mR = mix(baseR, topR, 0.45);
      const mG = mix(baseG, topG, 0.45);
      const mB = mix(baseB, topB, 0.45);
      ctx.fillStyle = 'rgba(' + mR + ',' + mG + ',' + mB + ',' + (s.depthAlpha * edgeFade).toFixed(3) + ')';
    }
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.lineTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.closePath();
    ctx.fill();

    // Subtle crisp metallic highlight edge when catching studio keylight
    if (dotLight > 0.62) {
      ctx.strokeStyle = 'rgba(255, 248, 224, ' + ((dotLight - 0.62) * 1.4 * edgeFade).toFixed(3) + ')';
      ctx.lineWidth = (s.isHero ? 1.8 : 1.1) * S;
      ctx.stroke();
    }

    // Queue real-time cinema lens specular flash on peak-angled gold foil slips!
    if (specFlash > 0.72 && (s.isHero || (i % 3 === 0))) {
      glintsToDraw.push({ x: px, y: py, sz: (s.isHero ? 74 : 44) * S * specFlash, a: Math.min(1, specFlash * edgeFade) });
    }
  }

  // 4) Draw fine glittering gold dust & real-time metallic foil specular star glints
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gSp = cache.glintSprite;
  for (let i = 0; i < glintsToDraw.length; i++) {
    const g = glintsToDraw[i];
    ctx.globalAlpha = g.a * 0.85;
    ctx.drawImage(gSp, g.x - g.sz * 0.5, g.y - g.sz * 0.5, g.sz, g.sz);
  }
  const padD = 60 * S;
  const spanD = H + padD * 2;
  for (let i = 0; i < cache.dust.length; i++) {
    const d = cache.dust[i];
    const yn = (d.y0 + u * d.wrapMult) % 1.0;
    const py = -padD + yn * spanD;
    const px = d.x0 + Math.sin(phase + d.phaseX) * d.swayX;
    const tw = 0.5 + 0.5 * Math.sin(phase * d.twF + d.twP);
    const alpha = Math.min(1, Math.min(yn, 1 - yn) / 0.08) * (0.22 + 0.78 * tw * tw);
    if (alpha < 0.05) continue;
    ctx.globalAlpha = alpha;
    const sz = d.sz * (0.85 + 0.35 * tw);
    ctx.drawImage(gSp, px - sz * 0.5, py - sz * 0.5, sz, sz);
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
    ? path.join(STUDIO_DIR, 'renders', 'confetti_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `confetti_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Luxury 3D gold foil confetti falling overlay black vertical 4K.mp4'
      : 'Luxury 3D gold foil confetti falling overlay black 4K loop.mp4';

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
    const cropPath = path.join(outDir, `confetti_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.50);
    const cy = Math.round((height - ch) * 0.50);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

