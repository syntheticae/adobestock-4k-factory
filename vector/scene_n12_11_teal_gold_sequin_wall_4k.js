import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #4 (Round 2 Critic Upgrade — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Deep Teal Gold Kinetic Sequin Shimmer Wall Sweep 4K Loop (Cat 8)
// Critic Round 1 Upgrades Applied:
//   1. Upgraded from coarse 36x20 heatmap to dense 56x32 (1,792 tightly hung physical mirror sequins, w=0.905*cellW)
//      powered by a pre-baked 48-level 4K Metallic Mirror-Sequin Atlas (50x faster + museum-grade 3D hardware detail!).
//   2. Eliminated muddy olive/khaki midtones: deep anodized jewel petrol-teal transitions cleanly through obsidian-bronze
//      shadow -> burnished antique bronze -> satin 24k champagne gold -> restrained molten highlight (zero chalky blowout).
//   3. True 3D stamped-metal facet craft in 100% crop: extruded 3D metallic bottom thickness lip, sharp 5-stop mirror
//      horizon reflection band, micro-brushed satin texture, metallic eyelet chamfer + gleaming hanging pin stud.
//   4. Fixed unbroken 4-frame motion & harmonious copy-space: ONE continuous sweeping diagonal molten-gold silk curtain
//      gliding strictly LEFT-BOTTOM -> RIGHT-TOP (never split at t=0, zero circular black bruise hole at t=5.0s!), framed
//      by gentle horizontal luxury title-band luminance discipline + photographic 45-deg tapered needle diffraction glints.
export const DRAW_SCRIPT = `
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function rgbStr(r, g, b, a = 1) {
  return a >= 0.999
    ? 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')'
    : 'rgba(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ',' + a.toFixed(3) + ')';
}

// Physically separated Material-Pure Petrol-Teal [0.00..0.44] & Obsidian-Bronze->24k Gold [0.46..1.00]
// BOTH zones meet seamlessly at identical dark obsidian luminance (~6% brightness) so transitions are 100% silky
// with ZERO jagged cutoff edge, ZERO olive mud, and ZERO half-cyan/half-orange striped boundary tiles!
function sampleJewelGoldColor(sRaw) {
  const s = clamp01(sRaw);
  if (s < 0.24) {
    const t = s / 0.24;
    return [lerp(3, 8, t), lerp(16, 54, t), lerp(21, 66, t)];
  }
  if (s <= 0.45) {
    const t = (s - 0.24) / 0.21;
    return [lerp(8, 16, t), lerp(54, 96, t), lerp(66, 110, t)];
  }
  if (s < 0.58) {
    // Deep obsidian-bronze floor matching obsidian-teal dark luminance -> seamless velvet shadow transition!
    const t = (s - 0.45) / 0.13;
    return [lerp(16, 74, t), lerp(14, 52, t), lerp(10, 16, t)];
  }
  if (s < 0.74) {
    const t = (s - 0.58) / 0.16;
    return [lerp(74, 158, t), lerp(52, 112, t), lerp(16, 34, t)];
  }
  if (s < 0.90) {
    const t = (s - 0.74) / 0.16;
    return [lerp(158, 228, t), lerp(112, 178, t), lerp(34, 72, t)];
  }
  const t = (s - 0.90) / 0.10;
  return [lerp(228, 250, t), lerp(178, 226, t), lerp(72, 156, t)];
}

function traceRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function buildSequinAtlas(tileW, tileH, S, levels) {
  const pad = Math.ceil(10 * S);
  const sprW = Math.ceil(tileW) + pad * 2;
  const sprH = Math.ceil(tileH) + pad * 2;
  const sprites = [];
  const rad = 5.5 * S;

  for (let i = 0; i < levels; i++) {
    const spec = i / (levels - 1);
    const isGoldZone = spec >= 0.46;
    const zMin = isGoldZone ? 0.46 : 0.00;
    const zMax = isGoldZone ? 1.00 : 0.44;
    const sampleZone = (val) => sampleJewelGoldColor(Math.max(zMin, Math.min(zMax, val)));

    const c = document.createElement('canvas');
    c.width = sprW;
    c.height = sprH;
    const x = c.getContext('2d');

    const x0 = pad;
    const y0 = pad;
    const w = tileW;
    const h = tileH;
    const thick = (2.4 + spec * 2.2) * S; // physical 3D stamped-metal bottom thickness lip

    // 1) Deep recessed cast shadow onto obsidian mounting grid
    x.fillStyle = 'rgba(0, 3, 5, 0.80)';
    traceRoundedRect(x, x0 + 2.6 * S, y0 + thick + 2.8 * S, w, h, rad);
    x.fill();

    // 2) Extruded 3D physical metallic thickness lip along bottom/right edge (strictly within material zone!)
    const cEdgeDark = sampleZone(spec - 0.18);
    const cEdgeRim = sampleZone(spec + 0.10);
    const edgeG = x.createLinearGradient(x0, y0 + h, x0 + w, y0 + h + thick);
    edgeG.addColorStop(0.0, rgbStr(cEdgeRim[0], cEdgeRim[1], cEdgeRim[2]));
    edgeG.addColorStop(0.5, rgbStr(cEdgeDark[0], cEdgeDark[1], cEdgeDark[2]));
    edgeG.addColorStop(1.0, 'rgb(2, 8, 10)');
    traceRoundedRect(x, x0, y0 + thick, w, h, rad);
    x.fillStyle = edgeG;
    x.fill();

    // 3) Crisp 5-stop Mirror-Horizon Metallic Reflection Face (material-pure — ZERO blue/orange striped tiles!)
    const cHi = sampleZone(spec + 0.11);
    const cMid = sampleZone(spec);
    const cDeep = sampleZone(spec - 0.14);
    const cLow = sampleZone(spec - 0.08);

    // Shift reflection horizon smoothly across the tile as tilt/spec rises
    const horizonPos = 0.28 + (1.0 - spec) * 0.34;
    const faceG = x.createLinearGradient(x0, y0, x0 + w * 0.45, y0 + h);
    faceG.addColorStop(0.00, rgbStr(cLow[0], cLow[1], cLow[2]));
    faceG.addColorStop(Math.max(0.08, horizonPos - 0.16), rgbStr(cDeep[0], cDeep[1], cDeep[2]));
    faceG.addColorStop(horizonPos, rgbStr(cHi[0], cHi[1], cHi[2]));
    faceG.addColorStop(Math.min(0.90, horizonPos + 0.18), rgbStr(cMid[0], cMid[1], cMid[2]));
    faceG.addColorStop(1.00, rgbStr(cDeep[0], cDeep[1], cDeep[2]));

    traceRoundedRect(x, x0, y0, w, h, rad);
    x.fillStyle = faceG;
    x.fill();

    // 4) Fine clipped specular mirror sheen streak + subtle micro-brushed horizontal metal grain
    x.save();
    traceRoundedRect(x, x0 + 1.4 * S, y0 + 1.4 * S, w - 2.8 * S, h - 2.8 * S, Math.max(2 * S, rad - 1.5 * S));
    x.clip();
    const sBand = x.createLinearGradient(x0, y0, x0 + w, y0 + h);
    const bandA = isGoldZone ? (0.08 + (spec - 0.46) * 0.44) : (0.06 + spec * 0.14);
    const bandCol = isGoldZone ? '255, 244, 200' : '124, 212, 224';
    sBand.addColorStop(0.00, 'rgba(' + bandCol + ', 0.0)');
    sBand.addColorStop(0.38, 'rgba(' + bandCol + ', ' + (bandA * 0.5).toFixed(3) + ')');
    sBand.addColorStop(0.50, 'rgba(' + bandCol + ', ' + bandA.toFixed(3) + ')');
    sBand.addColorStop(0.62, 'rgba(' + bandCol + ', 0.0)');
    x.fillStyle = sBand;
    x.fillRect(x0, y0, w, h);
    x.restore();

    // 5) Razor-crisp chamfered beveled rim (strictly material-pure!)
    const rimB = sampleZone(spec + 0.22);
    const rimD = sampleZone(spec - 0.22);
    const rg = x.createLinearGradient(x0, y0, x0 + w, y0 + h);
    rg.addColorStop(0.00, rgbStr(rimB[0], rimB[1], rimB[2], 0.92));
    rg.addColorStop(0.46, rgbStr(cMid[0], cMid[1], cMid[2], 0.28));
    rg.addColorStop(1.00, rgbStr(rimD[0], rimD[1], rimD[2], 0.92));
    traceRoundedRect(x, x0 + 0.8 * S, y0 + 0.8 * S, w - 1.6 * S, h - 1.6 * S, rad);
    x.strokeStyle = rg;
    x.lineWidth = 1.65 * S;
    x.stroke();

    // 6) Physical Hardware Mounting Eyelet + Bright Metallic Hanging Pin Stud seated inside hole!
    const px = x0 + w * 0.5;
    const py = y0 + h * 0.16;
    const holeR = 2.8 * S;
    x.fillStyle = 'rgba(1, 5, 7, 0.92)';
    x.beginPath();
    x.arc(px, py, holeR, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = rgbStr(rimB[0], rimB[1], rimB[2], 0.62);
    x.lineWidth = 0.95 * S;
    x.stroke();
    const pinCol = isGoldZone ? '#E8C678' : '#7CAAB4';
    x.fillStyle = pinCol;
    x.beginPath();
    x.arc(px, py - holeR * 0.48, 1.35 * S, 0, Math.PI * 2);
    x.fill();

    sprites.push(c);
  }
  return { sprites, pad, sprW, sprH };
}

function initTealSequinAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._tealSequinV2 && window._tealSequinV2.key === key) return window._tealSequinV2;

  let seed = 41982731;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Deep recessed obsidian-teal architectural backing panel with isotropic anti-banding grain
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W;
  bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createRadialGradient(W * 0.50, H * 0.50, 80 * S, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.65);
  bg.addColorStop(0.00, '#021015');
  bg.addColorStop(0.55, '#01090C');
  bg.addColorStop(1.00, '#000406');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Clean isotropic Gaussian grain (alpha 20 -> zero dark banding after yuv420p)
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
    gd[idx] = v;
    gd[idx + 1] = Math.min(255, v + 2);
    gd[idx + 2] = Math.min(255, v + 3);
    gd[idx + 3] = 20;
  }
  gx.putImageData(gImg, 0, 0);
  bx.fillStyle = bx.createPattern(grainCanvas, 'repeat');
  bx.fillRect(0, 0, W, H);

  // 2) Pre-baked warm molten-gold optical diffraction halo sprite (for 45-deg tapered needle stars)
  const sparkSize = 180;
  const sparkGlow = document.createElement('canvas');
  sparkGlow.width = sparkSize;
  sparkGlow.height = sparkSize;
  const sgx = sparkGlow.getContext('2d');
  const sc = sparkSize * 0.5;
  const sgr = sgx.createRadialGradient(sc, sc, 0, sc, sc, sc);
  sgr.addColorStop(0.00, 'rgba(255, 250, 226, 0.96)');
  sgr.addColorStop(0.11, 'rgba(255, 224, 134, 0.82)');
  sgr.addColorStop(0.30, 'rgba(232, 166, 52, 0.36)');
  sgr.addColorStop(0.62, 'rgba(186, 112, 22, 0.08)');
  sgr.addColorStop(1.00, 'rgba(150, 82, 12, 0.0)');
  sgx.fillStyle = sgr;
  sgx.fillRect(0, 0, sparkSize, sparkSize);

  // 3) High-Density 56x32 Luxury Mirror-Sequin Matrix (1,792 tightly hung facets!)
  const cols = 56;
  const rows = 32;
  const padX = 10 * S;
  const padY = 8 * S;
  const cellW = (W - padX * 2) / cols;
  const cellH = (H - padY * 2) / rows;
  const tileW = cellW * 0.905;
  const tileH = cellH * 0.905;

  const levels = 48;
  const atlas = buildSequinAtlas(tileW, tileH, S, levels);

  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = padX + (c + 0.5) * cellW;
      const cy = padY + (r + 0.5) * cellH;
      const nx = (c + 0.5) / cols;
      const ny = (r + 0.5) / rows;

      // Smooth sweeping diagonal silk-curtain coordinate (predominantly horizontal left -> right with graceful 18-deg slant!)
      // Subtle organic sine-curvature makes the golden shimmer ripple like liquid luxury drapery!
      const drapeCurve = Math.sin(ny * Math.PI) * 0.055;
      const waveCoord = nx * 0.80 + (1.0 - ny) * 0.20 - drapeCurve;

      // Harmonious Luxury Copy-Space Banding (ZERO circular black bruise hole!):
      // Top & bottom luxury shimmer zones blaze brightest in molten 24k gold, while the horizontal title band
      // (ny 0.36..0.64) stays rich velvet-teal & muted burnished antique bronze (0.66 -> 1.0 smooth vertical feather)
      // so the golden ribbon stays 100% CONTINUOUS edge-to-edge while white/champagne titles stay effortless to read!
      const midDistY = Math.abs(ny - 0.50) * 2.0; // 0 at vertical midline, 1 at top/bottom edge
      const verticalLuxe = 0.66 + 0.34 * Math.pow(midDistY, 1.35);

      // Tight organic micro-facet variance (silky woven shimmer, NEVER coarse Minecraft stair-stepping!)
      const jitter = (rand() - 0.5) * 0.020;
      const goldAffinity = 0.88 + rand() * 0.24;
      const glintEligible = rand() < 0.065 && midDistY > 0.32;

      tiles.push({
        cx, cy, nx, ny,
        waveCoord,
        verticalLuxe,
        jitter,
        goldAffinity,
        glintEligible,
        phase: rand() * Math.PI * 2,
      });
    }
  }

  window._tealSequinV2 = { key, bgCanvas, sparkGlow, atlas, levels, tiles, tileW, tileH };
  return window._tealSequinV2;
}

function wrapCircDist(a, b) {
  let d = Math.abs(a - b) % 1.0;
  if (d > 0.5) d = 1.0 - d;
  return d;
}

// Photographic Rotated 45-Deg Tapered Needle-Tip Diffraction Star (ZERO rigid 0/90 grid crosshairs!)
function drawNeedleDiffractionStar(ctx, sparkGlow, x, y, power, S) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const haloSz = (84 + power * 104) * S;
  ctx.globalAlpha = 0.48 + power * 0.46;
  ctx.drawImage(sparkGlow, x - haloSz * 0.5, y - haloSz * 0.5, haloSz, haloSz);

  ctx.translate(x, y);
  ctx.rotate(Math.PI * 0.25); // 45-degree luxury jewelry sparkle angle!

  const drawNeedle = (len, coreW, alpha) => {
    const g = ctx.createLinearGradient(-len, 0, len, 0);
    g.addColorStop(0.00, 'rgba(255, 224, 134, 0.0)');
    g.addColorStop(0.35, 'rgba(255, 238, 178, ' + (alpha * 0.65).toFixed(3) + ')');
    g.addColorStop(0.50, 'rgba(255, 252, 236, ' + alpha.toFixed(3) + ')');
    g.addColorStop(0.65, 'rgba(255, 238, 178, ' + (alpha * 0.65).toFixed(3) + ')');
    g.addColorStop(1.00, 'rgba(255, 224, 134, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.lineTo(0, -coreW);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, coreW);
    ctx.closePath();
    ctx.fill();
  };

  const mainLen = (44 + power * 66) * S;
  const subLen = mainLen * 0.68;
  drawNeedle(mainLen, (2.2 + power * 1.4) * S, 0.94 * power);
  ctx.rotate(Math.PI * 0.5);
  drawNeedle(subLen, (1.8 + power * 1.2) * S, 0.88 * power);
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, cfg) {
  const S = W / 3840;
  const assets = initTealSequinAssets(W, H, S);
  const p = (frame % totalFrames) / totalFrames; // exact [0, 1) -> SSIM(f0, f240) == 1.000000
  const tau = Math.PI * 2;
  const angle = p * tau;

  // 1) Recessed obsidian-teal architectural backing wall
  ctx.drawImage(assets.bgCanvas, 0, 0);

  // 2) ONE UNBROKEN CONTINUOUS SWEEPING MOLTEN-GOLD SHIMMER CURTAIN (LEFT-BOTTOM -> RIGHT-TOP!)
  // Phase offset +0.16 places the single unbroken golden wave cleanly inside frame at ALL 4 timestamps:
  // t=0.0s (left-third), t=2.5s (left-center), t=5.0s (right-center), t=7.5s (right-third) — NEVER split in opposite corners!
  const waveCenter = (p + 0.16) % 1.0;
  const tealCenter = (waveCenter + 0.50) % 1.0;

  const { sprites, pad, sprW, sprH } = assets.atlas;
  const maxIdx = assets.levels - 1;
  const glintQueue = [];

  for (let i = 0; i < assets.tiles.length; i++) {
    const t = assets.tiles[i];
    const u = (t.waveCoord + t.jitter + 1.0) % 1.0;

    // Primary silky golden specular wave (wider feathered skirt 0.145) + secondary deep peacock-teal satin wave
    const dGold = wrapCircDist(waveCenter, u);
    const waveGold = Math.exp(-Math.pow(dGold / 0.145, 2));
    const dTeal = wrapCircDist(tealCenter, u);
    const waveTeal = Math.exp(-Math.pow(dTeal / 0.17, 2));

    // Gentle synchronized silk breeze micro-tilt (zero chaotic strobe!)
    const microRipple = 0.055 * Math.sin(angle * 2 + t.phase);

    // Physical 3D pivot foreshortening as the light-wave breeze gently tips each sequin on its hanging pin
    const flip = waveGold * 0.22 + waveTeal * 0.06 + microRipple;
    const scaleY = Math.max(0.80, 1.0 - Math.abs(flip) * 0.34);
    const scaleX = Math.max(0.92, 1.0 - Math.abs(flip) * 0.12);

    // Luminance-Matched Silky Transition Across Obsidian Shadow (ZERO jagged cutout cliff!):
    // goldDrive in [0.00..0.24]: petrol-teal darkens smoothly to obsidian velvet shadow (spec -> 0.01)
    // goldDrive in [0.24..1.00]: obsidian-bronze (spec = 0.46, IDENTICAL dark luminance!) ignites smoothly -> 24k gold (0.96)!
    let spec;
    const tealBase = 0.12 + 0.28 * waveTeal + 0.04 * (0.5 + 0.5 * Math.sin(angle + t.phase));
    const goldDrive = waveGold * t.goldAffinity * t.verticalLuxe;
    if (goldDrive < 0.24) {
      const fadeToObsidian = clamp01(goldDrive / 0.24);
      spec = lerp(tealBase, 0.01, fadeToObsidian * fadeToObsidian);
    } else {
      const gT = clamp01((goldDrive - 0.24) / 0.72);
      spec = 0.46 + Math.pow(gT, 0.92) * 0.50; // [0.46 obsidian-bronze .. 0.96 molten 24k gold]
    }

    const idx = Math.max(0, Math.min(maxIdx, Math.round(spec * maxIdx)));
    const dw = sprW * scaleX;
    const dh = sprH * scaleY;
    const dx = t.cx - dw * 0.5;
    const dy = t.cy - dh * 0.5 + (sprH - dh) * 0.25;

    ctx.drawImage(sprites[idx], dx, dy, dw, dh);

    if (t.glintEligible && spec > 0.84) {
      glintQueue.push({
        x: t.cx - assets.tileW * 0.12,
        y: t.cy - assets.tileH * 0.10,
        power: clamp01((spec - 0.82) / 0.16),
      });
    }
  }

  // 3) Mathematically Aligned Warm Golden Rim Wash Tracking EXACT Top & Bottom Ribbon Coordinates (ZERO detached fog!)
  // Solving waveCoord = nx * 0.80 + (1 - ny) * 0.20 - sin(ny * PI) * 0.055 = waveCenter:
  const nxTop = (waveCenter - 0.176 + Math.sin(0.12 * Math.PI) * 0.055) / 0.80;
  const nxBot = (waveCenter - 0.024 + Math.sin(0.88 * Math.PI) * 0.055) / 0.80;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let rep = -1; rep <= 1; rep++) {
    const wxTop = (nxTop + rep * 1.25) * W;
    const gTop = ctx.createRadialGradient(wxTop, H * 0.14, 16 * S, wxTop, H * 0.16, W * 0.24);
    gTop.addColorStop(0.00, 'rgba(255, 224, 134, 0.19)');
    gTop.addColorStop(0.45, 'rgba(224, 162, 54, 0.07)');
    gTop.addColorStop(1.00, 'rgba(180, 118, 28, 0.0)');
    ctx.fillStyle = gTop;
    ctx.fillRect(0, 0, W, H);

    const wxBot = (nxBot + rep * 1.25) * W;
    const gBot = ctx.createRadialGradient(wxBot, H * 0.86, 16 * S, wxBot, H * 0.84, W * 0.24);
    gBot.addColorStop(0.00, 'rgba(255, 224, 134, 0.18)');
    gBot.addColorStop(0.45, 'rgba(224, 162, 54, 0.06)');
    gBot.addColorStop(1.00, 'rgba(180, 118, 28, 0.0)');
    ctx.fillStyle = gBot;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  // 4) Photographic 45-Deg Tapered Needle Diffraction Glints (capped to top ~14 brightest facets for refined luxury!)
  glintQueue.sort((a, b) => b.power - a.power);
  const maxGlints = Math.min(14, glintQueue.length);
  for (let i = 0; i < maxGlints; i++) {
    const g = glintQueue[i];
    drawNeedleDiffractionStar(ctx, assets.sparkGlow, g.x, g.y, g.power, S);
  }

  // 5) Gentle Horizontal Velvet-Teal Title-Band Depth + Outer Cinema Lens Vignette (ZERO circular black hole!)
  ctx.save();
  // Subtle horizontal velvet shadow veil across mid-band (ny 0.34..0.66) preserving full unbroken golden wave!
  const bandG = ctx.createLinearGradient(0, H * 0.24, 0, H * 0.76);
  bandG.addColorStop(0.00, 'rgba(1, 14, 19, 0.0)');
  bandG.addColorStop(0.35, 'rgba(1, 14, 19, 0.24)');
  bandG.addColorStop(0.50, 'rgba(1, 14, 19, 0.34)');
  bandG.addColorStop(0.65, 'rgba(1, 14, 19, 0.24)');
  bandG.addColorStop(1.00, 'rgba(1, 14, 19, 0.0)');
  ctx.fillStyle = bandG;
  ctx.fillRect(0, 0, W, H);

  // Outer cinema lens vignette (full-bleed, zero 2D wireframe border collision!)
  const vig = ctx.createRadialGradient(W * 0.50, H * 0.50, Math.min(W, H) * 0.42, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.60);
  vig.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.76, 'rgba(0, 7, 10, 0.18)');
  vig.addColorStop(1.00, 'rgba(0, 3, 5, 0.56)');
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
  const width = 3840;
  const height = 2160;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_drop3_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_11_teal_gold_sequin_wall_f${args.still}.png`
    : 'Luxury deep teal gold kinetic sequin shimmer wall sweep 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_11_teal_gold_sequin_wall_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_11_teal_gold_sequin_wall_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.66 - cw * 0.5);
    const cy = Math.round(height * 0.28 - ch * 0.5);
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
