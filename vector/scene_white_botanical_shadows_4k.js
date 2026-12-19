import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_007 Concept 4: Minimalist White Sunlit Botanical Leaf Shadows on Mediterranean Limewash Wall
// - Evergreen lifestyle/skincare/wellness editorial bestseller (Warm Venetian Limewash Plaster Wall +
//   Authentic 2-Layer Optical Sunlight Penumbra Palm & Eucalyptus Shadows + Golden Window Light Shaft)
// - Batch 6 Audit Upgrade #2: All pre-baked botanical shadow sprites strictly trimmed to visible viewport
//   bounding boxes -> blazing ~80-95s local 4K render!
// - 65%+ clean sunlit plaster copy-space for luxury skincare/editorial headlines & product overlays
// - Calm exact 2*pi Mediterranean morning breeze sway -> SSIM(f0, fN) = 1.000000
const DRAW_SCRIPT = `
function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Draw an anatomically graceful Mediterranean palm frond silhouette onto context x (origin at base 0,0)
function drawPalmFrondShape(x, len, spreadW, leafPairs, curveY, S) {
  // Arching central rachis stem (cubic curve)
  const p0x = 0, p0y = 0;
  const c1x = len * 0.36, c1y = curveY * 0.25;
  const c2x = len * 0.74, c2y = curveY * 0.72;
  const p3x = len, p3y = curveY;

  function bezPt(t) {
    const it = 1 - t;
    return {
      x: it*it*it*p0x + 3*it*it*t*c1x + 3*it*t*t*c2x + t*t*t*p3x,
      y: it*it*it*p0y + 3*it*it*t*c1y + 3*it*t*t*c2y + t*t*t*p3y,
      tx: 3*it*it*(c1x-p0x) + 6*it*t*(c2x-c1x) + 3*t*t*(p3x-c2x),
      ty: 3*it*it*(c1y-p0y) + 6*it*t*(c2y-c1y) + 3*t*t*(p3y-c2y),
    };
  }

  // Draw tapered central stem
  x.beginPath();
  x.moveTo(p0x, p0y - 6.5 * S);
  x.bezierCurveTo(c1x, c1y - 4.5 * S, c2x, c2y - 2.6 * S, p3x, p3y);
  x.bezierCurveTo(c2x, c2y + 2.6 * S, c1x, c1y + 4.5 * S, p0x, p0y + 6.5 * S);
  x.closePath();
  x.fill();

  // Draw graceful sweeping palm pinnae leaflets along both sides of rachis!
  for (let i = 0; i < leafPairs; i++) {
    const frac = 0.14 + (i / (leafPairs - 1)) * 0.82;
    const pt = bezPt(frac);
    const stemAng = Math.atan2(pt.ty, pt.tx);
    // Natural bell-curve leaflet envelope (longer in mid-frond, delicately tapering at base & tip!)
    const env = Math.sin(Math.pow(frac, 0.85) * Math.PI);
    const lLen = spreadW * (0.28 + 0.72 * env);
    const lWid = (13 + 11 * env) * S;

    for (let side = -1; side <= 1; side += 2) {
      const jitter = (hash01(i * 19.7 + (side > 0 ? 7 : 3)) - 0.5) * 0.08;
      // Forward-sweeping angle increases toward frond tip
      const sweepAng = stemAng + side * (0.88 - 0.42 * frac) + jitter;
      const tipDroop = sweepAng + side * 0.22;
      const midX = pt.x + Math.cos(sweepAng) * lLen * 0.52;
      const midY = pt.y + Math.sin(sweepAng) * lLen * 0.52;
      const tipX = pt.x + Math.cos(sweepAng) * lLen * 0.55 + Math.cos(tipDroop) * lLen * 0.48;
      const tipY = pt.y + Math.sin(sweepAng) * lLen * 0.55 + Math.sin(tipDroop) * lLen * 0.48;
      const nx = -Math.sin(sweepAng) * lWid;
      const ny = Math.cos(sweepAng) * lWid;

      x.beginPath();
      x.moveTo(pt.x, pt.y);
      x.quadraticCurveTo(midX + nx * 0.75, midY + ny * 0.75, tipX, tipY);
      x.quadraticCurveTo(midX - nx * 0.55, midY - ny * 0.55, pt.x, pt.y);
      x.closePath();
      x.fill();
    }
  }
}

// Draw a delicate Mediterranean eucalyptus/olive branch silhouette onto context x (origin at base 0,0)
function drawEucalyptusBranchShape(x, len, curveY, leafCount, S) {
  const c1x = len * 0.35, c1y = curveY * 0.32;
  const c2x = len * 0.72, c2y = curveY * 0.82;
  const p3x = len, p3y = curveY;

  function bezPt(t) {
    const it = 1 - t;
    return {
      x: 3*it*it*t*c1x + 3*it*t*t*c2x + t*t*t*p3x,
      y: 3*it*it*t*c1y + 3*it*t*t*c2y + t*t*t*p3y,
      tx: 3*it*it*c1x + 6*it*t*(c2x-c1x) + 3*t*t*(p3x-c2x),
      ty: 3*it*it*c1y + 6*it*t*(c2y-c1y) + 3*t*t*(p3y-c2y),
    };
  }

  x.lineWidth = 5.5 * S;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(0, 0);
  x.bezierCurveTo(c1x, c1y, c2x, c2y, p3x, p3y);
  x.stroke();

  for (let i = 0; i < leafCount; i++) {
    const frac = 0.14 + (i / (leafCount - 1)) * 0.84;
    const pt = bezPt(frac);
    const stemAng = Math.atan2(pt.ty, pt.tx);
    const side = (i % 2 === 0) ? 1 : -1;
    const env = 0.58 + 0.52 * Math.sin(frac * Math.PI);
    const leafLen = (118 + 52 * hash01(i * 11.3)) * env * S;
    const leafWid = leafLen * (0.28 + 0.08 * hash01(i * 17.9));
    const leafAng = stemAng + side * (0.62 + 0.16 * hash01(i * 23.1));
    const petiole = 24 * S;
    const baseX = pt.x + Math.cos(leafAng) * petiole;
    const baseY = pt.y + Math.sin(leafAng) * petiole;

    // Draw slender connecting petiole twig cleanly from rachis stem to leaf base!
    x.lineWidth = 3.2 * S;
    x.beginPath();
    x.moveTo(pt.x, pt.y);
    x.lineTo(baseX, baseY);
    x.stroke();

    // Draw anatomically pointed Mediterranean olive / eucalyptus lanceolate leaf silhouette!
    x.save();
    x.translate(baseX, baseY);
    x.rotate(leafAng);
    x.beginPath();
    x.moveTo(0, 0);
    x.quadraticCurveTo(leafLen * 0.42, -leafWid, leafLen, 0);
    x.quadraticCurveTo(leafLen * 0.42, leafWid, 0, 0);
    x.closePath();
    x.fill();
    x.restore();
  }
}

// Pre-bake authentic 2-layer optical sunlight penumbra shadow sprite (trimmed tightly to viewport bounds!)
function makeOpticalShadowSprite(w, h, anchorX, anchorY, blurCore, blurPenumbra, drawFn, coreAlpha, penAlpha) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  const x = c.getContext('2d');

  // Layer 1: Wide soft warm-neutral sunlight penumbra diffusion
  x.save();
  x.translate(anchorX, anchorY);
  x.filter = 'blur(' + blurPenumbra.toFixed(1) + 'px)';
  x.fillStyle = 'rgba(104, 93, 78, ' + penAlpha.toFixed(3) + ')';
  x.strokeStyle = x.fillStyle;
  drawFn(x);
  x.restore();

  // Layer 2: Sharper inner core optical umbra shadow (natural sunlight edge gradient, NOT sharp cartoon vector!)
  x.save();
  x.translate(anchorX, anchorY);
  x.filter = 'blur(' + blurCore.toFixed(1) + 'px)';
  x.fillStyle = 'rgba(84, 74, 60, ' + coreAlpha.toFixed(3) + ')';
  x.strokeStyle = x.fillStyle;
  drawFn(x);
  x.restore();

  return { canvas: c, anchorX, anchorY, w: c.width, h: c.height };
}

function initBotanicalAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._botanCache && window._botanCache.key === key) return window._botanCache;
  const isPortrait = H > W;

  // 1) Pre-bake artisanal sunlit Mediterranean Venetian limewash plaster wall ONCE!
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W; bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Warm diagonal morning sunlight across natural alabaster plaster
  const wallG = bx.createLinearGradient(W * 0.08, 0, W * 0.92, H);
  wallG.addColorStop(0.00, '#FAF7F1');
  wallG.addColorStop(0.42, '#F3EEE5');
  wallG.addColorStop(0.78, '#EAE3D7');
  wallG.addColorStop(1.00, '#E2DACC');
  bx.fillStyle = wallG;
  bx.fillRect(0, 0, W, H);

  // Subtle artisanal limewash mineral cloud washes (organic plaster depth — never flat digital white!)
  for (let i = 0; i < 28; i++) {
    const cx = hash01(i * 17.3 + 5) * W;
    const cy = hash01(i * 29.1 + 11) * H;
    const rad = (460 + 620 * hash01(i * 41.7)) * S;
    const warm = i % 2 === 0;
    const mg = bx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    mg.addColorStop(0.0, warm ? 'rgba(255, 252, 246, 0.22)' : 'rgba(186, 174, 156, 0.09)');
    mg.addColorStop(1.0, 'rgba(240, 234, 224, 0.0)');
    bx.fillStyle = mg;
    bx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }

  // Soft golden diagonal window sunlight shaft + subtle sunlit architectural casement frame shadow
  const sunBeam = bx.createLinearGradient(W * 0.15, 0, W * 0.85, H * 0.88);
  sunBeam.addColorStop(0.00, 'rgba(255, 249, 232, 0.0)');
  sunBeam.addColorStop(0.32, 'rgba(255, 251, 238, 0.36)');
  sunBeam.addColorStop(0.64, 'rgba(255, 248, 228, 0.14)');
  sunBeam.addColorStop(1.00, 'rgba(255, 246, 220, 0.0)');
  bx.fillStyle = sunBeam;
  bx.fillRect(0, 0, W, H);

  // Subtle defocused diagonal window-mullion border shadow at extreme upper-left & bottom-right corners
  bx.save();
  bx.filter = 'blur(' + Math.round(44 * S) + 'px)';
  bx.fillStyle = 'rgba(116, 104, 86, 0.09)';
  bx.beginPath();
  bx.moveTo(0, 0); bx.lineTo(W * 0.24, 0); bx.lineTo(0, H * 0.32); bx.closePath();
  bx.fill();
  bx.beginPath();
  bx.moveTo(W, H); bx.lineTo(W * 0.72, H); bx.lineTo(W, H * 0.68); bx.closePath();
  bx.fill();
  bx.restore();

  // Subtle warm plaster vignette at extreme edges so sunlit center pops effortlessly
  const vig = bx.createRadialGradient(W * 0.56, H * 0.44, Math.min(W, H) * 0.35, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.65);
  vig.addColorStop(0.0, 'rgba(255, 253, 248, 0.0)');
  vig.addColorStop(1.0, 'rgba(146, 134, 116, 0.13)');
  bx.fillStyle = vig;
  bx.fillRect(0, 0, W, H);

  // 2) Pre-bake 256x256 fine travertine limewash tactile plaster micro-grain
  const gc = document.createElement('canvas');
  gc.width = 256; gc.height = 256;
  const gx = gc.getContext('2d');
  const gid = gx.createImageData(256, 256);
  let sd = 91453;
  for (let i = 0; i < gid.data.length; i += 4) {
    sd = (sd * 1664525 + 1013904223) >>> 0;
    const v = (sd >>> 24) > 128 ? 255 : 178;
    gid.data[i] = v; gid.data[i + 1] = v - 4; gid.data[i + 2] = v - 10;
    gid.data[i + 3] = 6;
  }
  gx.putImageData(gid, 0, 0);

  // 3) Pre-bake tightly-trimmed optical sunlight penumbra botanical sprites (Batch 6 Audit Upgrade #2!)
  const palmLen1 = (isPortrait ? 1480 : 1920) * S;
  const palm1 = makeOpticalShadowSprite(
    palmLen1 + 260 * S,
    1360 * S,
    120 * S,
    780 * S,
    13 * S,
    30 * S,
    (x) => {
      drawPalmFrondShape(x, palmLen1, (isPortrait ? 390 : 460) * S, 18, -320 * S, S);
    },
    0.34,
    0.18
  );

  const palmLen2 = (isPortrait ? 1320 : 1680) * S;
  const palm2 = makeOpticalShadowSprite(
    palmLen2 + 260 * S,
    1220 * S,
    120 * S,
    560 * S,
    16 * S,
    34 * S,
    (x) => {
      drawPalmFrondShape(x, palmLen2, (isPortrait ? 340 : 400) * S, 16, 240 * S, S);
    },
    0.28,
    0.15
  );

  const eucaLen = (isPortrait ? 1120 : 1340) * S;
  const eucaSprite = makeOpticalShadowSprite(
    eucaLen + 260 * S,
    920 * S,
    120 * S,
    340 * S,
    11 * S,
    26 * S,
    (x) => {
      drawEucalyptusBranchShape(x, eucaLen, 210 * S, 14, S);
    },
    0.31,
    0.16
  );

  // Soft far-window background canopy palm (deep atmospheric blur for 3D distance depth!)
  const farPalmLen = (isPortrait ? 1280 : 1640) * S;
  const farPalm = makeOpticalShadowSprite(
    farPalmLen + 300 * S,
    1260 * S,
    140 * S,
    680 * S,
    34 * S,
    54 * S,
    (x) => {
      drawPalmFrondShape(x, farPalmLen, (isPortrait ? 380 : 440) * S, 14, -220 * S, S);
    },
    0.13,
    0.09
  );

  // Tiny golden sunlit floating dust mote sprite (subtle poetic editorial depth!)
  const moteSz = Math.round(28 * S);
  const moteC = document.createElement('canvas');
  moteC.width = moteSz; moteC.height = moteSz;
  const mx = moteC.getContext('2d');
  const mg2 = mx.createRadialGradient(moteSz*0.5, moteSz*0.5, 0, moteSz*0.5, moteSz*0.5, moteSz*0.5);
  mg2.addColorStop(0.0, 'rgba(255, 250, 232, 0.85)');
  mg2.addColorStop(0.45, 'rgba(255, 240, 200, 0.28)');
  mg2.addColorStop(1.0, 'rgba(255, 240, 200, 0.0)');
  mx.fillStyle = mg2;
  mx.fillRect(0, 0, moteSz, moteSz);

  const motes = [];
  for (let i = 0; i < 24; i++) {
    const k = i + 1;
    motes.push({
      x0: 0.12 + 0.78 * hash01(k * 13.7),
      y0: 0.10 + 0.80 * hash01(k * 19.3),
      ax: (22 + 46 * hash01(k * 23.1)) * S,
      ay: (18 + 38 * hash01(k * 29.7)) * S,
      ph: hash01(k * 37.9) * Math.PI * 2,
      sz: (10 + 14 * hash01(k * 43.3)) * S,
      alpha: 0.22 + 0.34 * hash01(k * 53.1),
    });
  }

  window._botanCache = { key, bgCanvas, grainCanvas: gc, palm1, palm2, eucaSprite, farPalm, moteC, motes };
  return window._botanCache;
}

function drawShadowLayer(ctx, sp, px, py, rot, scaleX, scaleY) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(rot);
  ctx.scale(scaleX, scaleY);
  ctx.drawImage(sp.canvas, -sp.anchorX, -sp.anchorY);
  ctx.restore();
}

function drawFrame(ctx, W, H, frameIdx, totalFrames, fps, cfg) {
  const S = Math.min(W, H) / 2160;
  const isPortrait = H > W;
  const u = (frameIdx % totalFrames) / totalFrames;
  const phase = u * Math.PI * 2.0;
  const cache = initBotanicalAssets(W, H, S);

  // 1) Blit warm sunlit Mediterranean Venetian limewash plaster wall
  ctx.drawImage(cache.bgCanvas, 0, 0);

  // 2) Draw layered natural sunlit botanical shadows swaying calmly in exact 2*pi morning breeze!
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';

  // Gentle breathing breeze harmonics (organic natural rhythm, 100% periodic f0 == f240!)
  const breeze1 = Math.sin(phase) * 0.036 + Math.sin(phase * 2.0 + 0.8) * 0.014;
  const breeze2 = Math.sin(phase + 1.35) * 0.042 + Math.cos(phase * 2.0 + 0.4) * 0.015;
  const breeze3 = Math.sin(phase + 2.45) * 0.052 + Math.sin(phase * 2.0 + 1.9) * 0.018;
  const breezeFar = Math.sin(phase + 0.6) * 0.028;

  if (isPortrait) {
    // 9:16 Editorial Composition: Lower-left & upper-right botanical frames leaving luminous center copy-space!
    drawShadowLayer(ctx, cache.farPalm, -80 * S, H * 0.80, -0.34 + breezeFar, 1.05, 1.05);
    drawShadowLayer(ctx, cache.palm1, -110 * S, H * 0.84, -0.44 + breeze1, 1.0, 1.0);
    drawShadowLayer(ctx, cache.palm2, -120 * S, H * 0.94, -0.26 + breeze2, 0.96, 0.96);
    // Upper-right delicate eucalyptus sprig gently kissing top corner
    drawShadowLayer(ctx, cache.eucaSprite, W + 90 * S, H * 0.08, Math.PI - 0.56 + breeze3, 1.0, -1.0);
    // Subtle lower-right soft frond edge for balanced editorial tension
    drawShadowLayer(ctx, cache.farPalm, W + 110 * S, H * 0.88, Math.PI + 0.44 - breezeFar, 0.88, -0.88);
  } else {
    // 16:9 Editorial Composition: Graceful palm canopy entering left & lower-left, eucalyptus sprig upper-right,
    // leaving 65%+ luminous sunlit plaster wall copy-space in center-right!
    drawShadowLayer(ctx, cache.farPalm, -120 * S, H * 0.72, -0.22 + breezeFar, 1.08, 1.08);
    drawShadowLayer(ctx, cache.palm1, -130 * S, H * 0.82, -0.34 + breeze1, 1.0, 1.0);
    drawShadowLayer(ctx, cache.palm2, -100 * S, H * 1.02, -0.58 + breeze2, 0.95, 0.95);
    // Upper-right delicate eucalyptus sprig framing golden window shaft
    drawShadowLayer(ctx, cache.eucaSprite, W + 100 * S, H * 0.04, Math.PI - 0.42 + breeze3, 1.0, -1.0);
    // Whisper-soft distant canopy shadow in upper-left corner
    drawShadowLayer(ctx, cache.farPalm, -140 * S, H * 0.14, 0.24 + breezeFar * 1.2, 0.86, 0.86);
  }
  ctx.restore();

  // 3) Subtle warm golden sunlit floating dust motes in the sunlight shaft
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < cache.motes.length; i++) {
    const m = cache.motes[i];
    const mx = m.x0 * W + Math.sin(phase + m.ph) * m.ax;
    const my = m.y0 * H + Math.cos(phase + m.ph * 0.7) * m.ay;
    const pulse = 0.55 + 0.45 * Math.sin(phase * 2.0 + m.ph);
    ctx.globalAlpha = m.alpha * pulse;
    ctx.drawImage(cache.moteC, mx - m.sz * 0.5, my - m.sz * 0.5, m.sz, m.sz);
  }
  ctx.restore();

  // 4) Fine natural travertine limewash plaster micro-grain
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
    ? path.join(STUDIO_DIR, 'renders', 'botanical_proof')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `botanical_${isVertical ? '9x16' : '16x9'}_f${args.still}.png`
    : isVertical
      ? 'Minimalist white sunlit botanical leaf shadows wall vertical 4K.mp4'
      : 'Minimalist white sunlit botanical leaf shadows wall 4K loop.mp4';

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
    const cropPath = path.join(outDir, `botanical_${isVertical ? '9x16' : '16x9'}_crop_100pct.png`);
    const cw = Math.round(width * 0.25);
    const ch = Math.round(height * 0.25);
    const cx = Math.round((width - cw) * 0.25);
    const cy = Math.round((height - ch) * 0.62);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`CROP: ${cropPath}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
