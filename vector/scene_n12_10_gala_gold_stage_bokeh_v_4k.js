import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #3 (Round 2 Critic Upgrade — Canvas 2D 9:16 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Dark Bronze Gold Gala Stage Spotlight Bokeh Vertical 4K Loop (Cat 8)
// Critic Round 1 Fixes Applied:
//   1. Removed colliding 2D stepped border frame, removed forbidden sin-wiggle, removed unclipped horizon fog dome.
//   2. Replaced murky mud-brown 22-stripe backdrop with true obsidian-espresso theatrical chiaroscuro (#140B03 -> #010100)
//      and subtle outer-wing velvet drapes only (x < 14% / x > 86%).
//   3. Built 7 layered overhead chandelier volumetric spotlight shafts driven by ONE cohesive unidirectional LEFT -> RIGHT
//      golden light-wave sweep (exact circular wrap -> SSIM=1.000000), physically mirrored on a true glossy mirror-obsidian
//      stage floor (zero horizontal venetian-blind scanlines!).
//   4. Upgraded bokeh orbs to luminous HDR champagne-gold anamorphic optics + pre-baked optical diffraction halo on every
//      rising diamond ember so 4K 100% crop looks 100% photographic cinema-grade.
export const DRAW_SCRIPT = `
function initGalaStageAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._galaStageV2 && window._galaStageV2.key === key) return window._galaStageV2;

  let seed = 88421097;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Clean isotropic velvet anti-banding micro-grain (512x512)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let i = 0; i < grainSize * grainSize; i++) {
    const idx = i * 4;
    const n = (rand() + rand() + rand() - 1.5) * 7.5;
    const v = Math.max(0, Math.min(255, Math.round(128 + n)));
    gd[idx] = Math.min(255, v + 3);
    gd[idx + 1] = v;
    gd[idx + 2] = Math.max(0, v - 4);
    gd[idx + 3] = 15;
  }
  gx.putImageData(gImg, 0, 0);

  // 2) Deep Obsidian-Espresso Theatrical Hall & Mirror-Obsidian Stage Floor Base
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W;
  bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const floorY = Math.round(H * 0.79);

  // True high-contrast luxury theater darkness so golden spotlights & bokeh blaze like Oscars stage optics
  const hallG = bx.createRadialGradient(W * 0.50, H * 0.08, 20 * S, W * 0.50, H * 0.42, H * 0.70);
  hallG.addColorStop(0.00, '#180D04');
  hallG.addColorStop(0.28, '#0A0502');
  hallG.addColorStop(0.65, '#040201');
  hallG.addColorStop(1.00, '#010100');
  bx.fillStyle = hallG;
  bx.fillRect(0, 0, W, floorY);

  // Ultra-subtle outer velvet wing drapes strictly at outer margins (x < 14% and x > 86%, central stage 100% clean!)
  bx.save();
  const drawWingDrape = (xStart, xEnd, isLeft) => {
    const folds = 4;
    const fw = (xEnd - xStart) / folds;
    for (let i = 0; i < folds; i++) {
      const rx = xStart + i * fw;
      const edgeWeight = isLeft ? (1.0 - i / folds) : ((i + 1) / folds);
      const a = 0.045 * edgeWeight;
      const fg = bx.createLinearGradient(rx, 0, rx + fw, 0);
      fg.addColorStop(0.00, 'rgba(0,0,0,0.0)');
      fg.addColorStop(0.42, 'rgba(180, 128, 52, ' + a.toFixed(4) + ')');
      fg.addColorStop(1.00, 'rgba(0,0,0,0.0)');
      bx.fillStyle = fg;
      bx.fillRect(rx, 0, fw, floorY);
    }
  };
  drawWingDrape(0, W * 0.14, true);
  drawWingDrape(W * 0.86, W, false);
  bx.restore();

  // Deep glossy mirror-obsidian awards stage floor (y = 0.79*H .. H) — ZERO horizontal scanline stripes!
  const floorG = bx.createLinearGradient(0, floorY, 0, H);
  floorG.addColorStop(0.00, '#130A03');
  floorG.addColorStop(0.18, '#090502');
  floorG.addColorStop(0.58, '#040201');
  floorG.addColorStop(1.00, '#010100');
  bx.fillStyle = floorG;
  bx.fillRect(0, floorY, W, H - floorY);

  // Subtle velvet anti-banding grain over whole base
  bx.fillStyle = bx.createPattern(grainCanvas, 'repeat');
  bx.fillRect(0, 0, W, H);

  // 3) Luminous HDR Champagne-Gold Anamorphic Bokeh Sprites (genuinely luminous warm centers — never murky bubbles!)
  const makeBokehSprite = (size, coreCol, midCol, rimCol, outerGlow) => {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const x = c.getContext('2d');
    const r = size * 0.34;
    const cx = size * 0.5;
    const cy = size * 0.5;

    // Warm golden atmospheric lens bloom halo
    const og = x.createRadialGradient(cx, cy, r * 0.35, cx, cy, size * 0.5);
    og.addColorStop(0.00, outerGlow);
    og.addColorStop(0.52, 'rgba(224, 148, 34, 0.11)');
    og.addColorStop(1.00, 'rgba(180, 108, 18, 0.0)');
    x.fillStyle = og;
    x.fillRect(0, 0, size, size);

    // Smooth creamy f/1.4 cinema-lens aperture disc (continuous luminous fill + gentle rim, ZERO bullseye dip!)
    x.save();
    x.filter = 'blur(' + Math.max(3, Math.round(size * 0.032)) + 'px)';
    const dg = x.createRadialGradient(cx - r * 0.08, cy - r * 0.08, r * 0.02, cx, cy, r);
    dg.addColorStop(0.00, coreCol);
    dg.addColorStop(0.66, midCol);
    dg.addColorStop(0.88, rimCol);
    dg.addColorStop(1.00, 'rgba(255, 224, 138, 0.0)');
    x.fillStyle = dg;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
    x.restore();
    return c;
  };

  const bokehGold = makeBokehSprite(
    240,
    'rgba(255, 238, 178, 0.72)',
    'rgba(246, 194, 86, 0.62)',
    'rgba(255, 234, 158, 0.74)',
    'rgba(235, 162, 38, 0.36)'
  );
  const bokehChampagne = makeBokehSprite(
    200,
    'rgba(255, 248, 214, 0.78)',
    'rgba(252, 218, 132, 0.68)',
    'rgba(255, 244, 196, 0.78)',
    'rgba(245, 194, 88, 0.38)'
  );
  const bokehAmber = makeBokehSprite(
    220,
    'rgba(252, 214, 126, 0.68)',
    'rgba(228, 152, 42, 0.58)',
    'rgba(250, 196, 88, 0.68)',
    'rgba(208, 122, 22, 0.32)'
  );

  // 4) Pre-baked Optical Diffraction Glow Sprite for ALL rising diamond dust & stars (zero MS-Paint stickers in crop100!)
  const sparkSize = 80;
  const sparkGlow = document.createElement('canvas');
  sparkGlow.width = sparkSize;
  sparkGlow.height = sparkSize;
  const sgx = sparkGlow.getContext('2d');
  const sc = sparkSize * 0.5;
  const sgr = sgx.createRadialGradient(sc, sc, 0, sc, sc, sc);
  sgr.addColorStop(0.00, 'rgba(255, 252, 232, 1.0)');
  sgr.addColorStop(0.14, 'rgba(255, 224, 134, 0.92)');
  sgr.addColorStop(0.36, 'rgba(238, 166, 48, 0.38)');
  sgr.addColorStop(0.68, 'rgba(196, 114, 20, 0.08)');
  sgr.addColorStop(1.00, 'rgba(160, 86, 12, 0.0)');
  sgx.fillStyle = sgr;
  sgx.fillRect(0, 0, sparkSize, sparkSize);

  // 5) Two-Layer Photographic Volumetric Spotlight Beam Sprites (wide atmospheric cone + crisp inner champagne core)
  const makeBeamSprite = (blurPx, topSpread, botSpread, c0, c1, c2) => {
    const bw = 640;
    const bh = 1280;
    const c = document.createElement('canvas');
    c.width = bw; c.height = bh;
    const x = c.getContext('2d');
    x.save();
    x.filter = 'blur(' + blurPx + 'px)';
    const g = x.createLinearGradient(0, 20, 0, bh - 40);
    g.addColorStop(0.00, c0);
    g.addColorStop(0.26, c1);
    g.addColorStop(0.66, c2);
    g.addColorStop(1.00, 'rgba(160, 96, 20, 0.0)');
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(bw * (0.5 - topSpread), 20);
    x.lineTo(bw * (0.5 + topSpread), 20);
    x.lineTo(bw * (0.5 + botSpread), bh - 50);
    x.lineTo(bw * (0.5 - botSpread), bh - 50);
    x.closePath();
    x.fill();
    x.restore();
    return c;
  };

  const beamWide = makeBeamSprite(
    42, 0.06, 0.34,
    'rgba(255, 240, 186, 0.92)',
    'rgba(238, 178, 72, 0.50)',
    'rgba(192, 122, 32, 0.16)'
  );
  const beamCore = makeBeamSprite(
    14, 0.025, 0.13,
    'rgba(255, 252, 232, 0.98)',
    'rgba(255, 224, 134, 0.56)',
    'rgba(222, 152, 48, 0.12)'
  );

  // 6) Seven Grand Overhead Gala Chandelier Volumetric Shafts (fanned inward into cathedral stage symmetry)
  // Driven by ONE steady unidirectional LEFT -> RIGHT golden light-wave sweep (zero sin wiggle!)
  const shafts = [
    { topX: 0.10, hitX: 0.18, width: 760, slot: 0.06 },
    { topX: 0.24, hitX: 0.30, width: 820, slot: 0.20 },
    { topX: 0.37, hitX: 0.41, width: 860, slot: 0.35 },
    { topX: 0.50, hitX: 0.50, width: 920, slot: 0.50 },
    { topX: 0.63, hitX: 0.59, width: 860, slot: 0.65 },
    { topX: 0.76, hitX: 0.70, width: 820, slot: 0.80 },
    { topX: 0.90, hitX: 0.82, width: 760, slot: 0.94 },
  ];

  // 7) Lush Chandelier Bokeh Canopy (upper 34%) + Peripheral Rising Bokeh (x < 22% & x > 78%) -> middle 60% stays clean!
  const bokehOrbs = [];
  for (let i = 0; i < 46; i++) {
    const inCanopy = i < 32;
    const xNorm = inCanopy
      ? (0.05 + rand() * 0.90)
      : (rand() < 0.5 ? (0.03 + rand() * 0.19) : (0.78 + rand() * 0.19));
    bokehOrbs.push({
      xBase: xNorm * W,
      xNorm,
      y0: rand(),
      yMin: inCanopy ? -0.05 * H : 0.06 * H,
      ySpan: inCanopy ? 0.40 * H : 0.74 * H,
      size: (inCanopy ? (52 + rand() * 140) : (42 + rand() * 96)) * S,
      cycles: 1,
      alpha: inCanopy ? (0.34 + rand() * 0.46) : (0.24 + rand() * 0.36),
      spriteIdx: i % 3,
      pulsePhase: rand() * Math.PI * 2,
    });
  }

  // 8) Photographic Rising Golden Stardust & Optical-Bloom Embers (strictly upward drift, SSIM = 1.000000)
  const sparks = [];
  for (let i = 0; i < 140; i++) {
    const xNorm = rand();
    const inCenterZone = Math.abs(xNorm - 0.5) < 0.25;
    sparks.push({
      xBase: (0.04 + xNorm * 0.92) * W,
      xNorm,
      y0: rand(),
      size: (2.4 + Math.pow(rand(), 2.2) * 7.8) * S,
      cycles: rand() < 0.62 ? 1 : 2,
      alpha: (inCenterZone ? 0.34 : 0.56) + rand() * (inCenterZone ? 0.34 : 0.42),
      twinkleFreq: rand() < 0.5 ? 2 : 3,
      twinklePhase: rand() * Math.PI * 2,
      isStar: rand() < 0.30,
    });
  }

  // 9) Subtle Glossy Floor Micro-Specular Ripples (organic broken reflections inside mirrored light columns!)
  const floorRipples = [];
  for (let i = 0; i < 72; i++) {
    const depth = rand();
    floorRipples.push({
      xNorm: 0.08 + rand() * 0.84,
      y: floorY + 6 * S + Math.pow(depth, 1.55) * (H - floorY - 48 * S),
      w: (24 + rand() * 96) * S * (0.45 + depth * 1.15),
      h: (2.0 + rand() * 3.6) * S,
      phase: rand() * Math.PI * 2,
      depth,
    });
  }

  window._galaStageV2 = {
    key,
    bgCanvas,
    beamWide,
    beamCore,
    sparkGlow,
    floorY,
    shafts,
    sprites: [bokehGold, bokehChampagne, bokehAmber],
    bokehOrbs,
    sparks,
    floorRipples,
  };
  return window._galaStageV2;
}

function wrapCircDist(a, b) {
  let d = Math.abs(a - b) % 1.0;
  if (d > 0.5) d = 1.0 - d;
  return d;
}

function drawShaft(ctx, sprite, originX, originY, targetX, targetY, beamWidth, alpha) {
  const dx = targetX - originX;
  const dy = targetY - originY;
  const len = Math.hypot(dx, dy);
  const rot = Math.atan2(dx, dy);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha;
  ctx.translate(originX, originY);
  ctx.rotate(-rot);
  ctx.drawImage(sprite, -beamWidth * 0.5, -len * 0.03, beamWidth, len * 1.08);
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, cfg) {
  const S = W / 2160;
  const assets = initGalaStageAssets(W, H, S);
  const p = (frame % totalFrames) / totalFrames; // exact [0, 1) -> SSIM(f0, f240) == 1.000000
  const tau = Math.PI * 2;
  const angle = p * tau;
  const floorY = assets.floorY;

  // 1) Base deep obsidian-espresso theater hall & mirror stage floor
  ctx.drawImage(assets.bgCanvas, 0, 0);

  // 2) ONE COHESIVE UNIDIRECTIONAL GOLDEN STAGE LIGHT-CURTAIN WAVE (strictly LEFT -> RIGHT, ZERO wiggle!)
  // Compute each shaft's intensity from the single sweeping wave crest at wavePos = p
  const shaftPowers = assets.shafts.map((sh) => {
    const dist = wrapCircDist(p, sh.slot);
    const wave = Math.exp(-Math.pow(dist / 0.21, 2));
    return 0.14 + 0.86 * wave; // ambient stage glow + blazing sweeping golden crest!
  });

  // Clip overhead volumetric rays strictly ABOVE stage floor (y <= floorY + soft mist overlap)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, floorY + 8 * S);
  ctx.clip();

  for (let i = 0; i < assets.shafts.length; i++) {
    const sh = assets.shafts[i];
    const power = shaftPowers[i];
    const ox = sh.topX * W;
    const tx = sh.hitX * W;
    drawShaft(ctx, assets.beamWide, ox, -110 * S, tx, floorY + 140 * S, sh.width * S, 0.38 * power);
    drawShaft(ctx, assets.beamCore, ox, -80 * S, tx, floorY + 90 * S, sh.width * 0.54 * S, 0.42 * power);
  }

  // Luminous upper chandelier crown glow tracking the sweeping golden light wave horizontally
  ctx.globalCompositeOperation = 'lighter';
  const crownX = W * (0.12 + p * 0.76);
  const crownG = ctx.createRadialGradient(W * 0.50, -H * 0.03, 20 * S, W * 0.50, H * 0.05, W * 0.82);
  crownG.addColorStop(0.00, 'rgba(255, 240, 186, 0.36)');
  crownG.addColorStop(0.42, 'rgba(228, 166, 62, 0.14)');
  crownG.addColorStop(1.00, 'rgba(180, 110, 24, 0.0)');
  ctx.fillStyle = crownG;
  ctx.fillRect(0, 0, W, floorY);

  // Subtle moving gantry crown flare aligned with sweeping crest (unclipped down to floorY — zero mid-frame seam!)
  for (let rep = -1; rep <= 1; rep++) {
    const gx = (p + rep) * W;
    const gFlare = ctx.createRadialGradient(gx, -20 * S, 10 * S, gx, H * 0.03, W * 0.42);
    gFlare.addColorStop(0.00, 'rgba(255, 248, 214, 0.44)');
    gFlare.addColorStop(0.45, 'rgba(238, 180, 74, 0.16)');
    gFlare.addColorStop(1.00, 'rgba(180, 110, 24, 0.0)');
    ctx.fillStyle = gFlare;
    ctx.fillRect(0, 0, W, floorY);
  }
  ctx.restore();

  // 3) TRUE GLOSSY MIRROR-OBSIDIAN STAGE FLOOR REFLECTIONS (clipped STRICTLY to y >= floorY! Zero horizon glitch!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, floorY, W, H - floorY);
  ctx.clip();
  ctx.globalCompositeOperation = 'lighter';

  // Vertically elongated mirror reflections of EVERY overhead spotlight shaft synced 1:1 with shaftPowers!
  for (let i = 0; i < assets.shafts.length; i++) {
    const sh = assets.shafts[i];
    const power = shaftPowers[i];
    const rx = sh.hitX * W;
    const rw = sh.width * 0.44 * S;
    const rh = (H - floorY) * (0.76 + 0.24 * power);

    ctx.save();
    ctx.translate(rx, floorY);
    ctx.scale(1.0, rh / rw);
    const rg = ctx.createRadialGradient(0, 0, rw * 0.06, 0, 0, rw);
    rg.addColorStop(0.00, 'rgba(255, 244, 198, ' + (0.46 * power).toFixed(3) + ')');
    rg.addColorStop(0.32, 'rgba(238, 178, 72, ' + (0.24 * power).toFixed(3) + ')');
    rg.addColorStop(0.70, 'rgba(186, 118, 30, ' + (0.08 * power).toFixed(3) + ')');
    rg.addColorStop(1.00, 'rgba(140, 82, 16, 0.0)');
    ctx.fillStyle = rg;
    ctx.fillRect(-rw, 0, rw * 2, rw);
    ctx.restore();
  }

  // Subtle organic glossy micro-ripple reflections ONLY lit where the sweeping golden light wave hits the mirror floor!
  for (let i = 0; i < assets.floorRipples.length; i++) {
    const rp = assets.floorRipples[i];
    const dist = wrapCircDist(p, rp.xNorm);
    const wave = Math.exp(-Math.pow(dist / 0.22, 2));
    const shimmer = 0.55 + 0.45 * Math.sin(angle * 2 + rp.phase);
    const a = (0.08 + 0.56 * wave) * shimmer * (1.0 - rp.depth * 0.55);
    if (a <= 0.02) continue;
    const rx = rp.xNorm * W;
    const fg = ctx.createLinearGradient(rx - rp.w * 0.5, rp.y, rx + rp.w * 0.5, rp.y);
    fg.addColorStop(0.00, 'rgba(255, 214, 118, 0.0)');
    fg.addColorStop(0.50, 'rgba(255, 242, 194, ' + a.toFixed(3) + ')');
    fg.addColorStop(1.00, 'rgba(255, 214, 118, 0.0)');
    ctx.fillStyle = fg;
    ctx.fillRect(rx - rp.w * 0.5, rp.y - rp.h * 0.5, rp.w, rp.h);
  }
  ctx.restore();

  // Soft feathered atmospheric stage-floor ground mist straddling floorY smoothly (zero hard neon ruler line!)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mistH = 110 * S;
  const mistG = ctx.createLinearGradient(0, floorY - mistH * 0.65, 0, floorY + mistH * 0.55);
  mistG.addColorStop(0.00, 'rgba(220, 156, 54, 0.0)');
  mistG.addColorStop(0.54, 'rgba(238, 182, 82, 0.14)');
  mistG.addColorStop(0.60, 'rgba(255, 232, 168, 0.24)');
  mistG.addColorStop(0.68, 'rgba(220, 156, 54, 0.10)');
  mistG.addColorStop(1.00, 'rgba(180, 112, 28, 0.0)');
  ctx.fillStyle = mistG;
  ctx.fillRect(0, floorY - mistH * 0.65, W, mistH * 1.2);

  // Delicate specular horizon kiss strictly under the active sweeping light crest (wrapped seamlessly)
  for (let rep = -1; rep <= 1; rep++) {
    const hx = (p + rep) * W;
    const hg = ctx.createLinearGradient(hx - W * 0.28, floorY, hx + W * 0.28, floorY);
    hg.addColorStop(0.00, 'rgba(255, 230, 152, 0.0)');
    hg.addColorStop(0.50, 'rgba(255, 248, 216, 0.72)');
    hg.addColorStop(1.00, 'rgba(255, 230, 152, 0.0)');
    ctx.fillStyle = hg;
    ctx.fillRect(hx - W * 0.28, floorY - 2.2 * S, W * 0.56, 4.4 * S);
  }
  ctx.restore();

  // 4) Tier A: Luminous HDR Champagne-Gold Optical Bokeh Canopy (steady upward drift, brightened by sweeping wave!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < assets.bokehOrbs.length; i++) {
    const b = assets.bokehOrbs[i];
    const prog = (b.y0 + p * b.cycles) % 1.0; // strictly upward: bottom of span -> top of span
    const y = (b.yMin + b.ySpan) - prog * b.ySpan;
    const x = b.xBase;
    const edgeFade = Math.sin(prog * Math.PI);
    const waveBoost = 0.68 + 0.48 * Math.exp(-Math.pow(wrapCircDist(p, b.xNorm) / 0.24, 2));
    const a = Math.min(0.95, b.alpha * edgeFade * waveBoost);
    if (a <= 0.015) continue;
    ctx.globalAlpha = a;
    ctx.drawImage(assets.sprites[b.spriteIdx], x - b.size * 0.5, y - b.size * 0.5, b.size, b.size);
  }
  ctx.restore();

  // 5) Tier B: Photographic Rising Golden Stardust & Optical-Bloom Diamond Glints (ZERO raw vector stickers!)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < assets.sparks.length; i++) {
    const sp = assets.sparks[i];
    const prog = (sp.y0 + p * sp.cycles) % 1.0; // strictly steady upward drift from stage floor -> canopy
    const y = (floorY + 28 * S) - prog * (floorY + 100 * S);
    const x = sp.xBase;
    const edgeFade = Math.pow(Math.sin(prog * Math.PI), 0.72);
    const waveBoost = 0.70 + 0.45 * Math.exp(-Math.pow(wrapCircDist(p, sp.xNorm) / 0.24, 2));
    const twinkle = 0.58 + 0.42 * Math.sin(angle * sp.twinkleFreq + sp.twinklePhase);
    const a = Math.min(0.96, sp.alpha * edgeFade * twinkle * waveBoost);
    if (a <= 0.018) continue;

    // Optical warm golden diffraction halo behind EVERY spark & ember (100% photographic in 4K crop100!)
    ctx.globalAlpha = a;
    const hsz = sp.size * (sp.isStar ? 5.2 : 3.8);
    ctx.drawImage(assets.sparkGlow, x - hsz * 0.5, y - hsz * 0.5, hsz, hsz);

    if (sp.isStar) {
      // Softly tapered optical anamorphic cross-diffraction spikes (delicate gold-white, never harsh hard polygon)
      const len = sp.size * 2.1;
      const gV = ctx.createLinearGradient(x, y - len, x, y + len);
      gV.addColorStop(0.0, 'rgba(255, 232, 160, 0.0)');
      gV.addColorStop(0.5, 'rgba(255, 250, 224, ' + (a * 0.92).toFixed(3) + ')');
      gV.addColorStop(1.0, 'rgba(255, 232, 160, 0.0)');
      ctx.strokeStyle = gV;
      ctx.lineWidth = Math.max(1.4, sp.size * 0.26);
      ctx.beginPath();
      ctx.moveTo(x, y - len);
      ctx.lineTo(x, y + len);
      ctx.stroke();

      const gH = ctx.createLinearGradient(x - len * 0.85, y, x + len * 0.85, y);
      gH.addColorStop(0.0, 'rgba(255, 232, 160, 0.0)');
      gH.addColorStop(0.5, 'rgba(255, 250, 224, ' + (a * 0.88).toFixed(3) + ')');
      gH.addColorStop(1.0, 'rgba(255, 232, 160, 0.0)');
      ctx.strokeStyle = gH;
      ctx.beginPath();
      ctx.moveTo(x - len * 0.85, y);
      ctx.lineTo(x + len * 0.85, y);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 6) Full-bleed cinema theatrical vignette framing (immersive 3D stage depth, zero 2D wireframe border!)
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.50, H * 0.45, W * 0.36, W * 0.50, H * 0.50, H * 0.62);
  vig.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.72, 'rgba(2, 1, 0, 0.22)');
  vig.addColorStop(1.00, 'rgba(1, 0, 0, 0.62)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
`;

function parseArgs(argv) {
  const out = {
    still: -1,
    fps: 24,
    outDir: '',
    motionStrip: '',
    firstFramePng: '',
    loopCheckPng: '',
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--still') out.still = Number(argv[++i]);
    else if (argv[i] === '--fps') out.fps = Number(argv[++i]);
    else if (argv[i] === '--out-dir') out.outDir = argv[++i];
    else if (argv[i] === '--motion-strip') out.motionStrip = argv[++i];
    else if (argv[i] === '--first-frame-png') out.firstFramePng = argv[++i];
    else if (argv[i] === '--loop-check-png') out.loopCheckPng = argv[++i];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const width = 2160;
  const height = 3840;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_drop2_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_10_gala_gold_stage_bokeh_v_f${args.still}.png`
    : 'Luxury dark bronze gold gala stage spotlight bokeh vertical 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_10_gala_gold_stage_bokeh_v_motion_strip_2x2.png'))
    : '';

  const t0 = Date.now();
  await renderCanvas4k({
    drawScript: DRAW_SCRIPT,
    outPath,
    width,
    height,
    fps,
    frames,
    stillFrame: args.still,
    motionStripFrames: args.still >= 0 ? [0, 60, 120, 180] : [],
    motionStripOutPath,
    firstFramePngPath: args.firstFramePng,
    loopCheckPngPath: args.loopCheckPng,
  });
  console.log(`DONE: ${outPath} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);

  if (args.still >= 0) {
    const cropPath = path.join(outDir, 'n12_10_gala_gold_stage_bokeh_v_crop100.png');
    const cw = 540;
    const ch = 960;
    const cx = Math.round(width * 0.24 - cw * 0.5);
    const cy = Math.round(height * 0.18 - ch * 0.5);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', outPath, '-vf', `crop=${cw}:${ch}:${cx}:${cy}`, cropPath]);
    console.log(`STRIP: ${motionStripOutPath}`);
    console.log(`CROP: ${cropPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
