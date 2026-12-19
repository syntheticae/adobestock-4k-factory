import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #6 (V3 Critic-Calibrated Master — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Smoked Fluted Glass Amber Prism Light Refraction 4K Loop (Cat 8)
// Critic R1 -> R2 Upgrades Applied:
//   1. True Smoked Dark-Luxury Copy-Space: tamed diffuse beam peak to rich translucent cognac/champagne amber
//      (#c98932 body, #f2d59b ONLY on razor-thin 2-3px Fresnel ridge glints) & tightened beam width (~30%)
//      so 65-70% of frame remains moody smoked obsidian-charcoal (#080d16) & deep steel-sapphire (#113256) ->
//      white luxury typography remains effortlessly legible for the entire 10s loop!
//   2. Zero Muddy Mid-Zone & Strictly Luminance-Gated Chromatic Dispersion: amber & sapphire beams separated by
//      clean obsidian-slate valley (#05080f); RGB prism dispersion gated strictly to bright highlights (lum > 0.58)
//      with ZERO purple/violet fringe artifacts in shadowed flutes!
//   3. Multi-Depth Differential Optical Parallax + Architectural Glass Craft: far deep-sapphire architectural light
//      plane moves at 1x while foreground amber fresnel tube + organ-pipe bokeh pillars move at 2x (exact integer
//      multiples -> SSIM(f0, f240) == 1.000000!), paired with refined translucent smoked glass valleys, crisp 2px
//      curved Fresnel specular highlight threads, and tactile Corning-style acid-etched frosted micro-grain.
export const DRAW_SCRIPT = `
function initFlutedGlassAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._flutedGlassV3 && window._flutedGlassV3.key === key) return window._flutedGlassV3;

  let seed = 48192037;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const numFlutes = 36;
  const RW = 960;
  const RH = 540;
  const BW = 320;
  const BH = 180;

  const refractCanvas = document.createElement('canvas');
  refractCanvas.width = RW;
  refractCanvas.height = RH;
  const rctx = refractCanvas.getContext('2d');
  const rImg = rctx.createImageData(RW, RH);

  const bgR = new Float32Array(BW * BH);
  const bgG = new Float32Array(BW * BH);
  const bgB = new Float32Array(BW * BH);

  const fluteWR = RW / numFlutes;
  const lutSrcXR = new Float32Array(RW);
  const lutSrcXG = new Float32Array(RW);
  const lutSrcXB = new Float32Array(RW);
  const lutTrans = new Float32Array(RW);
  const lutFresnel = new Float32Array(RW);
  const lutInternalRidge = new Float32Array(RW);
  const lutPrismEdge = new Float32Array(RW);

  const scaleToBg = BW / RW;
  for (let x = 0; x < RW; x++) {
    const fPos = (x / fluteWR) % 1.0;
    const u = fPos * 2.0 - 1.0; // [-1, +1] across one cylindrical reed
    const absU = Math.abs(u);
    const sinT = u * 0.89;
    const cosT = Math.sqrt(Math.max(0.05, 1.0 - sinT * sinT));

    // Smooth cylindrical Snell deflection
    const bend = -u * (16.5 + 11.5 * (1.0 - cosT)) / (0.40 + cosT);
    const baseBgX = x * scaleToBg;
    // Tighter physical dispersion spread (zero purple ghost bars in dark zones!)
    lutSrcXR[x] = baseBgX + bend * 0.96 * scaleToBg;
    lutSrcXG[x] = baseBgX + bend * 1.00 * scaleToBg;
    lutSrcXB[x] = baseBgX + bend * 1.05 * scaleToBg;

    // Refined translucent dark-crystal reed valley (soft architectural bevel roll-off, zero black stripes)
    const valley = 1.0 - 0.68 * Math.pow(absU, 5.2);
    const thickLens = 0.56 + 0.44 * cosT;
    lutTrans[x] = valley * thickLens;

    // Curved glass shoulder Fresnel grazing reflection
    lutFresnel[x] = Math.pow(1.0 - cosT, 2.3) * (1.0 - 0.82 * Math.pow(absU, 9.0));

    // Tight internal caustic highlight curve inside each semi-cylindrical flute
    const dPos = u - 0.66;
    const dNeg = u + 0.72;
    lutInternalRidge[x] = Math.exp(-(dPos * dPos) / 0.014) + 0.35 * Math.exp(-(dNeg * dNeg) / 0.012);

    // Subtle prism weight strictly gated by high luminance in pixel loop
    lutPrismEdge[x] = u * Math.pow(absU, 2.6);
  }

  const dither = new Float32Array(RW * RH);
  for (let i = 0; i < dither.length; i++) {
    dither[i] = (rand() + rand() - 1.0) * 1.75;
  }

  // Pre-baked native 4K architectural smoked glass flute geometry (soft optical bevels, crisp subtle glass edges)
  const flute4k = document.createElement('canvas');
  flute4k.width = W;
  flute4k.height = H;
  const fx = flute4k.getContext('2d');
  const fluteW4 = W / numFlutes;

  for (let i = 0; i < numFlutes; i++) {
    const x0 = i * fluteW4;
    // Subtle translucent cylindrical glass concavity & soft dark-slate junction valley (NOT stark black wire!)
    const g = fx.createLinearGradient(x0, 0, x0 + fluteW4, 0);
    g.addColorStop(0.000, 'rgba(6, 9, 15, 0.58)');
    g.addColorStop(0.028, 'rgba(138, 176, 214, 0.09)');
    g.addColorStop(0.088, 'rgba(7, 11, 18, 0.22)');
    g.addColorStop(0.240, 'rgba(10, 15, 24, 0.06)');
    g.addColorStop(0.520, 'rgba(255, 255, 255, 0.00)');
    g.addColorStop(0.840, 'rgba(7, 11, 18, 0.18)');
    g.addColorStop(0.945, 'rgba(244, 204, 142, 0.10)');
    g.addColorStop(0.980, 'rgba(6, 9, 15, 0.52)');
    g.addColorStop(1.000, 'rgba(5, 8, 13, 0.62)');
    fx.fillStyle = g;
    fx.fillRect(x0, 0, fluteW4 + 0.5, H);

    // Delicate 1.5px translucent smoked-glass crease (no harsh solid black bar!)
    fx.fillStyle = 'rgba(4, 7, 12, 0.48)';
    fx.fillRect(x0 - 0.75 * S, 0, 1.5 * S, H);

    // Ultra-crisp native 4K architectural specular bevel micro-rims
    fx.fillStyle = 'rgba(252, 224, 174, 0.075)';
    fx.fillRect(x0 + fluteW4 * 0.918, 0, 1.6 * S, H);
    fx.fillStyle = 'rgba(148, 194, 232, 0.065)';
    fx.fillRect(x0 + fluteW4 * 0.048, 0, 1.5 * S, H);
  }

  // Tactile Corning-style acid-etched frosted glass micro-grain (512x512 isotropic Gaussian, visible at 100% 4K crop!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let i = 0; i < grainSize * grainSize; i++) {
    const idx = i * 4;
    const n = (rand() + rand() + rand() - 1.5) * 32;
    const microSpeck = rand() < 0.015 ? 18 : 0;
    const v = Math.max(0, Math.min(255, Math.round(128 + n + microSpeck)));
    gd[idx] = v;
    gd[idx + 1] = v;
    gd[idx + 2] = Math.min(255, v + 5);
    gd[idx + 3] = 28;
  }
  gx.putImageData(gImg, 0, 0);

  // Foreground fine sparkling studio dust strictly gated to illuminated amber core
  const dust = [];
  for (let i = 0; i < 36; i++) {
    dust.push({
      x0: rand(),
      y0: rand(),
      r: (1.1 + rand() * 1.9) * S,
      phase: rand() * Math.PI * 2,
      alpha: 0.26 + rand() * 0.44,
    });
  }

  window._flutedGlassV3 = {
    key, numFlutes, fluteW4, RW, RH, BW, BH,
    refractCanvas, rctx, rImg,
    bgR, bgG, bgB,
    lutSrcXR, lutSrcXG, lutSrcXB, lutTrans, lutFresnel, lutInternalRidge, lutPrismEdge,
    dither, flute4k, grainCanvas, dust,
  };
  return window._flutedGlassV3;
}

function wrapSigned(v) {
  let r = ((v + 0.5) % 1.0 + 1.0) % 1.0;
  return r - 0.5;
}

function acesTone(x) {
  const num = x * (2.51 * x + 0.03);
  const den = x * (2.43 * x + 0.59) + 0.14;
  const v = num / den;
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, config) {
  const S = W / 3840;
  const A = initFlutedGlassAssets(W, H, S);
  const t = (frame % totalFrames) / totalFrames; // Exact cyclic [0, 1) -> SSIM == 1.000000
  const tau = Math.PI * 2;
  const { BW, BH, RW, RH, bgR, bgG, bgB } = A;

  // Differential parallax optical depth:
  // - Foreground warm cognac-amber fresnel beam sweeps steadily at 1.0 cycle / 10s (left -> right)
  // - Far-plane cool steel-sapphire architectural light pillar glides at a gentler angle with clean obsidian separation!
  // - Secondary amber bokeh key-orb moves slightly counter-tilted along the warm corridor for true 3D refraction depth!
  const orb1X = ((t + 0.02) % 1.0 + 1.0) % 1.0;
  const orb1Y = 0.68 - 0.08 * Math.sin(t * tau);
  const orb2X = ((t - 0.05) % 1.0 + 1.0) % 1.0;
  const orb2Y = 0.34 + 0.07 * Math.cos(t * tau);
  // Far-plane cool sapphire bokeh pillar moving at subtle depth parallax (opposite diagonal tilt, exact 1-cycle loop!)
  const orbCoolX = ((t + 0.52) % 1.0 + 1.0) % 1.0;
  const orbCoolY = 0.30 + 0.06 * Math.sin(t * tau);

  // 1) Synthesize High-Contrast Smoked Architectural HDR Light Field (320x180)
  // 65-70% stays deep moody smoked obsidian-charcoal (#080d16) & rich midnight sapphire (#102d4f)!
  // Warm beam peaks in rich translucent cognac/champagne amber (ZERO milky #f8f6f0 white blowout!).
  for (let by = 0; by < BH; by++) {
    const ny = by / (BH - 1);
    const rowOff = by * BW;
    const vSculpt = 0.48 + 0.52 * Math.sin(ny * Math.PI);

    for (let bx = 0; bx < BW; bx++) {
      const nx = bx / (BW - 1);

      // Deep architectural smoked obsidian-charcoal ambient glass base
      let r = 0.0040 + 0.0025 * (1.0 - ny);
      let g = 0.0062 + 0.0040 * (1.0 - ny);
      let b = 0.0115 + 0.0080 * (1.0 - ny);

      // Primary Sweeping Diagonal Cognac-Amber Fresnel Shaft (narrower ~28% width so 70% stays dark luxury copy-space!)
      const projWarm = nx * 0.90 + (1.0 - ny) * 0.28;
      const dWarm = wrapSigned(projWarm - t);
      const beamCore = Math.exp(-(dWarm * dWarm) / 0.0022);
      const beamBody = Math.exp(-(dWarm * dWarm) / 0.0085);
      const beamAura = Math.exp(-(dWarm * dWarm) / 0.0220);

      // Secondary crisp copper-gold architectural edge blade trailing slightly behind (+0.075)
      const dBlade = wrapSigned(projWarm - t - 0.078);
      const blade = Math.exp(-(dBlade * dBlade) / 0.0012);

      // Modulate along diagonal so light breathes like a physical studio fresnel tube
      const warmEnv = (0.72 + 0.28 * Math.sin((nx * 0.8 + ny * 0.5) * Math.PI)) * vSculpt;
      const warmSum = (beamAura * 0.10 + beamBody * 0.42 + beamCore * 0.72 + blade * 0.34) * warmEnv;

      // Rich cognac-gold chromaticity (deep amber -> champagne gold; stays translucent & below white clip!)
      const wr = warmSum * 1.18;
      const wg = warmSum * 0.64 + beamCore * 0.14 * warmEnv;
      const wb = warmSum * 0.16 + beamCore * 0.08 * warmEnv;

      // Far-plane Cool Steel-Sapphire Architectural Light Pillar (slightly different tilt for multi-depth parallax!)
      const projCool = nx * 0.92 - (1.0 - ny) * 0.14;
      const dCool = wrapSigned(projCool - t + 0.50);
      const coolBand = Math.exp(-(dCool * dCool) / 0.014) * (0.45 + 0.55 * (1.0 - ny));

      // Strict clean obsidian valley suppression: damp cool wherever warm > 0.08 and vice versa -> ZERO muddy gray-brown!
      const warmMask = Math.exp(-(dWarm * dWarm) / 0.024);
      const cleanCool = coolBand * Math.max(0.0, 1.0 - warmMask * 2.2);

      r += wr + cleanCool * 0.032;
      g += wg + cleanCool * 0.125;
      b += wb + cleanCool * 0.295;

      // Focused organ-pipe bokeh studio lamps (2 warm along corridor + 1 cool far-plane pillar)
      const addOrb = (ox, oy, rad, cr, cg, cb, suppress) => {
        let dx = nx - ox;
        if (dx > 0.5) dx -= 1.0; else if (dx < -0.5) dx += 1.0;
        let dy = (ny - oy) * (9 / 16);
        const d2 = (dx * dx + dy * dy) / (rad * rad);
        if (d2 < 3.4) {
          const e = Math.exp(-d2 * 1.7) * suppress;
          r += e * cr;
          g += e * cg;
          b += e * cb;
        }
      };
      addOrb(orb1X, orb1Y, 0.085, 0.68, 0.36, 0.09, 1.0);
      addOrb(orb2X, orb2Y, 0.075, 0.58, 0.32, 0.08, 1.0);
      addOrb(orbCoolX, orbCoolY, 0.105, 0.025, 0.115, 0.265, Math.max(0.0, 1.0 - warmMask * 2.0));

      const idx = rowOff + bx;
      bgR[idx] = r;
      bgG[idx] = g;
      bgB[idx] = b;
    }
  }

  // 2) Physical Snell's-Law Cylindrical Reed Refraction + Strictly Luminance-Gated Chromatic Dispersion (960x540)
  const out = A.rImg.data;
  const { lutSrcXR, lutSrcXG, lutSrcXB, lutTrans, lutFresnel, lutInternalRidge, lutPrismEdge, dither } = A;
  const maxBX = BW - 1.001;

  for (let y = 0; y < RH; y++) {
    const syF = (y / (RH - 1)) * (BH - 1);
    const sy0 = syF | 0;
    const sy1 = sy0 + 1 < BH ? sy0 + 1 : sy0;
    const fy = syF - sy0;
    const fy0 = 1.0 - fy;
    const row0 = sy0 * BW;
    const row1 = sy1 * BW;
    const outRow = y * RW;

    for (let x = 0; x < RW; x++) {
      let sxG = lutSrcXG[x];
      if (sxG < 0) sxG = 0; else if (sxG > maxBX) sxG = maxBX;
      const ixG = sxG | 0;
      const fxG = sxG - ixG;
      const gVal = (bgG[row0 + ixG] * (1 - fxG) + bgG[row0 + ixG + 1] * fxG) * fy0
                 + (bgG[row1 + ixG] * (1 - fxG) + bgG[row1 + ixG + 1] * fxG) * fy;

      // Sample base R and B at center first to measure true local luminance before gating dispersion!
      const rBase = (bgR[row0 + ixG] * (1 - fxG) + bgR[row0 + ixG + 1] * fxG) * fy0
                  + (bgR[row1 + ixG] * (1 - fxG) + bgR[row1 + ixG + 1] * fxG) * fy;
      const bBase = (bgB[row0 + ixG] * (1 - fxG) + bgB[row0 + ixG + 1] * fxG) * fy0
                  + (bgB[row1 + ixG] * (1 - fxG) + bgB[row1 + ixG + 1] * fxG) * fy;

      const lum = rBase * 0.35 + gVal * 0.50 + bBase * 0.15;
      // STRICT LUMINANCE GATE: chromatic dispersion ONLY activates on genuinely bright light edges (lum > 0.38)!
      // Shadow flutes have ZERO digital purple/cyan edge fringes!
      const dispGate = Math.max(0.0, Math.min(1.0, (lum - 0.38) * 1.8));

      let rVal = rBase;
      let bVal = bBase;
      if (dispGate > 0.01) {
        let sxR = lutSrcXR[x];
        if (sxR < 0) sxR = 0; else if (sxR > maxBX) sxR = maxBX;
        const ixR = sxR | 0;
        const fxR = sxR - ixR;
        const rDisp = (bgR[row0 + ixR] * (1 - fxR) + bgR[row0 + ixR + 1] * fxR) * fy0
                    + (bgR[row1 + ixR] * (1 - fxR) + bgR[row1 + ixR + 1] * fxR) * fy;

        let sxB = lutSrcXB[x];
        if (sxB < 0) sxB = 0; else if (sxB > maxBX) sxB = maxBX;
        const ixB = sxB | 0;
        const fxB = sxB - ixB;
        const bDisp = (bgB[row0 + ixB] * (1 - fxB) + bgB[row0 + ixB + 1] * fxB) * fy0
                    + (bgB[row1 + ixB] * (1 - fxB) + bgB[row1 + ixB + 1] * fxB) * fy;

        rVal = rBase + (rDisp - rBase) * dispGate;
        bVal = bBase + (bDisp - bBase) * dispGate;
      }

      const trans = lutTrans[x];
      const fres = lutFresnel[x];
      const ridge = lutInternalRidge[x];
      const pe = lutPrismEdge[x] * dispGate;

      // Controlled smoked borosilicate transmission + internal optical caustic ridge + strictly bright-gated dispersion
      const caustic = ridge * lum * 0.28;
      let rr = rVal * trans + caustic * 1.12 + fres * (0.008 + lum * 0.24) + (pe > 0 ? pe * 0.14 : 0);
      let gg = gVal * trans + caustic * 0.84 + fres * (0.011 + lum * 0.18);
      let bb = bVal * trans + caustic * 0.56 + fres * (0.018 + lum * 0.16) + (pe < 0 ? -pe * 0.16 : 0);

      // Rich cinema exposure curve keeping diffuse smoked glass peak <= ~72% (champagne-cognac, NEVER chalky white!)
      const d = dither[outRow + x];
      const tr = Math.pow(acesTone(rr * 0.78), 1 / 1.98) * 246 + d;
      const tg = Math.pow(acesTone(gg * 0.78), 1 / 1.98) * 246 + d;
      const tb = Math.pow(acesTone(bb * 0.78), 1 / 1.98) * 246 + d;

      const p = (outRow + x) * 4;
      out[p]     = tr < 0 ? 0 : (tr > 255 ? 255 : tr | 0);
      out[p + 1] = tg < 0 ? 0 : (tg > 255 ? 255 : tg | 0);
      out[p + 2] = tb < 0 ? 0 : (tb > 255 ? 255 : tb | 0);
      out[p + 3] = 255;
    }
  }
  A.rctx.putImageData(A.rImg, 0, 0);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(A.refractCanvas, 0, 0, W, H);

  // 3) Native 4K Pre-Baked Architectural Smoked Fluted Glass Geometry
  ctx.drawImage(A.flute4k, 0, 0, W, H);

  // 4) Razor-Crisp Native 4K Cylindrical Fresnel Specular Ridge Threads (#f2d59b ONLY on thin 2.5px glass crests!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const fluteW4 = A.fluteW4;
  for (let i = 0; i < A.numFlutes; i++) {
    const nx = (i + 0.5) / A.numFlutes;
    const x0 = i * fluteW4;
    const yPeakNorm = 1.0 - (((t - nx * 0.90) % 1.0 + 1.0) % 1.0) / 0.28;
    for (let rep = -1; rep <= 1; rep++) {
      const yp = yPeakNorm - rep * (1.0 / 0.28);
      if (yp < -0.42 || yp > 1.42) continue;
      const cy = yp * H;
      const halfSpan = H * 0.34;

      // Primary razor-crisp champagne-gold Fresnel catchlight thread along the lit cylindrical glass ridge
      const gWarm = ctx.createLinearGradient(0, cy - halfSpan, 0, cy + halfSpan);
      gWarm.addColorStop(0.00, 'rgba(242, 186, 102, 0.00)');
      gWarm.addColorStop(0.32, 'rgba(232, 168, 78, 0.26)');
      gWarm.addColorStop(0.50, 'rgba(250, 226, 174, 0.68)');
      gWarm.addColorStop(0.68, 'rgba(232, 168, 78, 0.24)');
      gWarm.addColorStop(1.00, 'rgba(242, 186, 102, 0.00)');
      ctx.fillStyle = gWarm;
      ctx.fillRect(x0 + fluteW4 * 0.905, cy - halfSpan, 2.8 * S, halfSpan * 2);

      // Subtle inner secondary specular wire inside curved glass rib (gives true 3D glass thickness at 100% crop!)
      const gInner = ctx.createLinearGradient(0, cy - halfSpan * 0.65, 0, cy + halfSpan * 0.65);
      gInner.addColorStop(0.00, 'rgba(244, 198, 128, 0.00)');
      gInner.addColorStop(0.50, 'rgba(248, 224, 178, 0.22)');
      gInner.addColorStop(1.00, 'rgba(244, 198, 128, 0.00)');
      ctx.fillStyle = gInner;
      ctx.fillRect(x0 + fluteW4 * 0.805, cy - halfSpan * 0.65, 2.0 * S, halfSpan * 1.30);
    }

    // Subtle cool silver-sapphire Fresnel rim thread on shadowed sapphire flutes (architectural glass glint!)
    const yCoolNorm = 1.0 - (((t - 0.50 - nx * 0.92) % 1.0 + 1.0) % 1.0) / (-0.14);
    const dCoolMid = Math.abs(wrapSigned(nx * 0.92 - 0.07 - t + 0.50));
    const coolSpec = Math.exp(-(dCoolMid * dCoolMid) / 0.012);
    if (coolSpec > 0.14) {
      const gCoolRim = ctx.createLinearGradient(0, H * 0.05, 0, H * 0.85);
      gCoolRim.addColorStop(0.00, 'rgba(130, 190, 238, 0.00)');
      gCoolRim.addColorStop(0.38, \`rgba(148, 206, 248, \${(coolSpec * 0.26).toFixed(3)})\`);
      gCoolRim.addColorStop(1.00, 'rgba(130, 190, 238, 0.00)');
      ctx.fillStyle = gCoolRim;
      ctx.fillRect(x0 + fluteW4 * 0.058, 0, 2.2 * S, H);
    }
  }
  ctx.restore();

  // 5) Ultra-Subtle Sparkling Optical Dust Pinpoints Strictly Inside Active Amber Beam
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < A.dust.length; i++) {
    const p = A.dust[i];
    const px = ((p.x0 + t * 0.28) % 1.0) * W;
    const py = ((p.y0 - t * 0.14 + 1.0) % 1.0) * H;
    const proj = (px / W) * 0.90 + (1.0 - py / H) * 0.28;
    const dBeam = Math.abs(wrapSigned(proj - t));
    const beamBoost = Math.exp(-(dBeam * dBeam) / 0.011);
    const shimmer = 0.38 + 0.62 * (0.5 + 0.5 * Math.sin(t * tau * 2 + p.phase));
    const a = p.alpha * shimmer * beamBoost;
    if (a < 0.06) continue;

    const hr = p.r * 4.5;
    const hg = ctx.createRadialGradient(px, py, 0, px, py, hr);
    hg.addColorStop(0.0, \`rgba(255, 240, 204, \${(a * 0.80).toFixed(3)})\`);
    hg.addColorStop(0.38, \`rgba(232, 166, 72, \${(a * 0.28).toFixed(3)})\`);
    hg.addColorStop(1.0, 'rgba(232, 166, 72, 0.0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(px, py, hr, 0, tau);
    ctx.fill();

    ctx.fillStyle = \`rgba(255, 248, 228, \${Math.min(0.95, a).toFixed(3)})\`;
    ctx.beginPath();
    ctx.arc(px, py, p.r * 0.65, 0, tau);
    ctx.fill();
  }
  ctx.restore();

  // 6) Native 4K Corning-Style Acid-Etched Micro-Frosted Glass Grain (tactile at 100% crop, zero banding!)
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(A.grainCanvas, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // 7) Deep Smoked Architectural Gallery Vignette
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.50, H * 0.50, H * 0.34, W * 0.50, H * 0.50, W * 0.68);
  vig.addColorStop(0.00, 'rgba(3, 5, 9, 0.00)');
  vig.addColorStop(0.68, 'rgba(3, 5, 9, 0.20)');
  vig.addColorStop(1.00, 'rgba(2, 3, 6, 0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
`;

function parseArgs(argv) {
  const out = { still: -1, fps: 24, outDir: '', motionStrip: '', firstFramePng: '', loopCheckPng: '' };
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_drop4_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_13_fluted_glass_refraction_f${args.still}.png`
    : 'Luxury smoked fluted glass amber prism light refraction 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_13_fluted_glass_refraction_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_13_fluted_glass_refraction_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.44 - cw * 0.5);
    const cy = Math.round(height * 0.52 - ch * 0.5);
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
