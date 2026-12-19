import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #2 (Round 2 Critic Upgrade — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Midnight Sapphire Velvet & Brushed Champagne-Gold Layered Curved Arcs Sweep 4K Loop (Cat 8)
// Critic Round 1 Fixes Applied:
//   1. Removed colliding outer wireframe rectangle border & bottom-left sliver remnant.
//   2. Deepened backdrop into obsidian royal-sapphire velvet chiaroscuro + isotropic Gaussian grain (zero 4px corduroy scanlines).
//   3. Upgraded flat circles into sculpted lacquered-sapphire panels with beveled concentric gold filigree relief grooves
//      and warm molten champagne-gold specular rims (zero cold chrome/silver clipping).
//   4. Unified ALL motion into ONE grand cohesive bottom-left -> top-right sweeping golden light crest + synchronized
//      upward-gliding brushed gold arc inlay ribbons + warm golden optical-bloom stardust (zero sin-wiggle, SSIM = 1.000000).
export const DRAW_SCRIPT = `
function initSapphireArcsAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._saphArcsV2 && window._saphArcsV2.key === key) return window._saphArcsV2;

  let seed = 13374219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Clean isotropic Gaussian velvet micro-grain tile (512x512, zero horizontal/diagonal striping!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let i = 0; i < grainSize * grainSize; i++) {
    const idx = i * 4;
    const n = (rand() + rand() + rand() - 1.5) * 6.5;
    const v = Math.max(0, Math.min(255, Math.round(128 + n)));
    gd[idx] = v;
    gd[idx + 1] = v;
    gd[idx + 2] = Math.min(255, v + 4);
    gd[idx + 3] = 14;
  }
  gx.putImageData(gImg, 0, 0);

  // 2) Deep Obsidian Royal-Sapphire Velvet Backdrop (high-contrast chiaroscuro matching Gold-Standard Emerald/Burgundy!)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W;
  bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bgGrad = bx.createRadialGradient(W * 0.30, H * 0.46, 40 * S, W * 0.36, H * 0.48, Math.hypot(W, H) * 0.68);
  bgGrad.addColorStop(0.00, '#0D2349');
  bgGrad.addColorStop(0.36, '#06132B');
  bgGrad.addColorStop(0.74, '#020816');
  bgGrad.addColorStop(1.00, '#01030A');
  bx.fillStyle = bgGrad;
  bx.fillRect(0, 0, W, H);

  // Subtle velvet anti-banding grain over backdrop
  const grainPat = bx.createPattern(grainCanvas, 'repeat');
  bx.fillStyle = grainPat;
  bx.fillRect(0, 0, W, H);

  // 3) Saturated Warm Molten-Gold Optical Glow Sprite (zero pale-grey desaturation over sapphire!)
  const sparkSize = 96;
  const sparkCanvas = document.createElement('canvas');
  sparkCanvas.width = sparkSize;
  sparkCanvas.height = sparkSize;
  const sx = sparkCanvas.getContext('2d');
  const sc = sparkSize * 0.5;
  const sg = sx.createRadialGradient(sc, sc, 0, sc, sc, sc);
  sg.addColorStop(0.00, 'rgba(255, 246, 206, 1.0)');
  sg.addColorStop(0.14, 'rgba(255, 214, 112, 0.92)');
  sg.addColorStop(0.36, 'rgba(232, 158, 44, 0.42)');
  sg.addColorStop(0.68, 'rgba(186, 108, 22, 0.10)');
  sg.addColorStop(1.00, 'rgba(160, 86, 14, 0.0)');
  sx.fillStyle = sg;
  sx.fillRect(0, 0, sparkSize, sparkSize);

  // 4) Stratified warm golden stardust motes flowing strictly UPWARD-RIGHT along the sculpted arc cascade
  const particles = [];
  for (let i = 0; i < 52; i++) {
    particles.push({
      u0: rand(),
      xBase: W * (0.56 + rand() * 0.42),
      size: (2.6 + Math.pow(rand(), 2.1) * 9.5) * S,
      speedCycles: rand() < 0.60 ? 1 : 2, // integer cycles -> exact SSIM 1.000000
      alpha: 0.34 + rand() * 0.56,
      twinkleFreq: rand() < 0.5 ? 1 : 2,
      twinklePhase: rand() * Math.PI * 2,
      isStar: rand() < 0.40,
    });
  }

  // 5) Sculpted Architectural Midnight-Sapphire Crescent Plates (6 cohesive overlapping tiers on right ~45%)
  // Ordered back-to-front so cast shadows & gold rims layer with unmistakable physical elevation.
  // Tighter waveSlot progression so ONE unmistakable golden crest marches visibly across all 6 arcs!
  const rightPlates = [
    {
      cx: W * 1.18, cy: H * 0.56, r: H * 1.24,
      cLight: '#122E5E', cMid: '#071530', cDark: '#020714',
      rimW: 3.4, waveSlot: 0.00, grooves: [28, 46, 92], ribbonCount: 2,
      shadowBlur: 72, shadowOffX: -34,
    },
    {
      cx: W * 1.16, cy: H * 0.40, r: H * 1.04,
      cLight: '#16366C', cMid: '#091A3B', cDark: '#030918',
      rimW: 3.8, waveSlot: 0.14, grooves: [30, 52], ribbonCount: 2,
      shadowBlur: 78, shadowOffX: -38,
    },
    {
      cx: W * 1.22, cy: H * 0.70, r: H * 0.96,
      cLight: '#193D78', cMid: '#0A1E43', cDark: '#030A1B',
      rimW: 4.0, waveSlot: 0.28, grooves: [26, 44, 84], ribbonCount: 2,
      shadowBlur: 82, shadowOffX: -40,
    },
    {
      cx: W * 1.18, cy: H * 0.24, r: H * 0.78,
      cLight: '#1C4484', cMid: '#0C234E', cDark: '#040C20',
      rimW: 4.2, waveSlot: 0.42, grooves: [28, 48], ribbonCount: 2,
      shadowBlur: 84, shadowOffX: -42,
    },
    {
      cx: W * 1.24, cy: H * 0.82, r: H * 0.73,
      cLight: '#204B90', cMid: '#0E2756', cDark: '#040D22',
      rimW: 4.4, waveSlot: 0.56, grooves: [26, 44], ribbonCount: 2,
      shadowBlur: 86, shadowOffX: -44,
    },
    {
      cx: W * 1.21, cy: H * 0.50, r: H * 0.52,
      cLight: '#25549E', cMid: '#102C60', cDark: '#050F26',
      rimW: 4.8, waveSlot: 0.70, grooves: [24, 40, 74], ribbonCount: 2,
      shadowBlur: 80, shadowOffX: -38,
    },
  ];

  // Single intentional, generously proportioned top-left sculpted counter-arc (zero wireframe collision, zero tiny slivers)
  const topLeftPlate = {
    cx: -W * 0.14, cy: -H * 0.22, r: H * 0.68,
    cLight: '#143366', cMid: '#071633', cDark: '#020714',
    rimW: 3.6, grooves: [26, 44],
  };

  window._saphArcsV2 = { key, bgCanvas, grainCanvas, sparkCanvas, particles, rightPlates, topLeftPlate };
  return window._saphArcsV2;
}

function wrapCircDist(a, b) {
  let d = Math.abs(a - b) % 1.0;
  if (d > 0.5) d = 1.0 - d;
  return d;
}

// Molten Champagne-Gold Chamfered Metallic Rim (ZERO cold silver/chrome blowout!)
function drawMoltenGoldRim(ctx, cx, cy, r, startAng, endAng, rimW, S, sweepAng, crestIntensity) {
  ctx.save();

  // 1) Deep recessed outer shadow channel for architectural beveled edge
  ctx.beginPath();
  ctx.arc(cx, cy, r + rimW * 0.52 * S, startAng, endAng);
  ctx.strokeStyle = 'rgba(1, 3, 10, 0.88)';
  ctx.lineWidth = rimW * 1.50 * S;
  ctx.stroke();

  // 2) Rich antique-to-satin 24k champagne-gold base bevel
  const x0 = cx + Math.cos(startAng) * r;
  const y0 = cy + Math.sin(startAng) * r;
  const x1 = cx + Math.cos(endAng) * r;
  const y1 = cy + Math.sin(endAng) * r;
  const baseG = ctx.createLinearGradient(x0, y0, x1, y1);
  baseG.addColorStop(0.00, '#5A3B10');
  baseG.addColorStop(0.24, '#B58130');
  baseG.addColorStop(0.50, '#E8BE68');
  baseG.addColorStop(0.76, '#A87428');
  baseG.addColorStop(1.00, '#4E310D');

  ctx.beginPath();
  ctx.arc(cx, cy, r, startAng, endAng);
  ctx.strokeStyle = baseG;
  ctx.lineWidth = rimW * S;
  ctx.stroke();

  // 3) Warm champagne top chamfer micro-bevel (1.2px)
  ctx.beginPath();
  ctx.arc(cx, cy, r - rimW * 0.46 * S, startAng, endAng);
  ctx.strokeStyle = 'rgba(255, 228, 152, 0.42)';
  ctx.lineWidth = 1.25 * S;
  ctx.stroke();

  // 4) Traveling Molten-Gold Specular Crest (strictly warm gold using 'screen', never clipping white-silver!)
  const span = 0.36;
  const sA = Math.max(startAng, sweepAng - span);
  const sB = Math.min(endAng, sweepAng + span);
  if (sB > sA + 0.01) {
    const sx0 = cx + Math.cos(sweepAng - span) * r;
    const sy0 = cy + Math.sin(sweepAng - span) * r;
    const sx1 = cx + Math.cos(sweepAng + span) * r;
    const sy1 = cy + Math.sin(sweepAng + span) * r;

    // Warm amber-gold outer specular aura ('screen' keeps rich golden hue!)
    const bloomG = ctx.createLinearGradient(sx0, sy0, sx1, sy1);
    bloomG.addColorStop(0.00, 'rgba(220, 152, 38, 0.0)');
    bloomG.addColorStop(0.32, 'rgba(235, 174, 62, 0.56)');
    bloomG.addColorStop(0.50, 'rgba(255, 214, 112, 0.82)');
    bloomG.addColorStop(0.68, 'rgba(235, 174, 62, 0.56)');
    bloomG.addColorStop(1.00, 'rgba(220, 152, 38, 0.0)');

    ctx.globalCompositeOperation = 'screen';
    ctx.beginPath();
    ctx.arc(cx, cy, r, sA, sB);
    ctx.strokeStyle = bloomG;
    ctx.lineWidth = rimW * 3.8 * S;
    ctx.globalAlpha = 0.64 * crestIntensity;
    ctx.stroke();

    // Molten champagne core specular stroke ('source-over' guarantees pure gold without whitewash)
    const coreG = ctx.createLinearGradient(sx0, sy0, sx1, sy1);
    coreG.addColorStop(0.00, 'rgba(235, 174, 62, 0.0)');
    coreG.addColorStop(0.28, 'rgba(246, 200, 96, 0.88)');
    coreG.addColorStop(0.50, 'rgba(255, 240, 184, 0.99)');
    coreG.addColorStop(0.72, 'rgba(246, 200, 96, 0.88)');
    coreG.addColorStop(1.00, 'rgba(235, 174, 62, 0.0)');

    ctx.globalCompositeOperation = 'source-over';
    ctx.beginPath();
    ctx.arc(cx, cy, r, sA, sB);
    ctx.strokeStyle = coreG;
    ctx.lineWidth = rimW * 1.15 * S;
    ctx.globalAlpha = 0.98 * crestIntensity;
    ctx.stroke();
  }

  ctx.restore();
}

// Sculpted Engraved Gold Concentric Relief Grooves + Unidirectional Gliding Brushed-Gold Light Inlay Ribbons
function drawEngravedGoldGrooves(ctx, cx, cy, r, grooves, ribbonCount, startAng, endAng, p, S, waveGlow, plateIdx) {
  ctx.save();
  const arcSpan = endAng - startAng;

  for (let g = 0; g < grooves.length; g++) {
    const gr = r - grooves[g] * S;
    if (gr <= 40 * S) continue;

    // 1) Engraved recessed shadow channel (1.8px dark crease)
    ctx.beginPath();
    ctx.arc(cx, cy, gr + 1.4 * S, startAng, endAng);
    ctx.strokeStyle = 'rgba(1, 4, 12, 0.72)';
    ctx.lineWidth = 2.0 * S;
    ctx.stroke();

    // 2) Beveled inlaid antique-gold hairline catching the unified light wave
    const baseAlpha = (g === 0 ? 0.38 : 0.22) + waveGlow * (g === 0 ? 0.36 : 0.20);
    ctx.beginPath();
    ctx.arc(cx, cy, gr, startAng, endAng);
    ctx.strokeStyle = 'rgba(232, 188, 96, ' + baseAlpha.toFixed(3) + ')';
    ctx.lineWidth = (g === 0 ? 1.85 : 1.35) * S;
    ctx.stroke();

    // 3) Unidirectional Gliding Molten-Gold Inlay Ribbon (travels visibly BOTTOM -> TOP inside viewport! SSIM=1.0)
    if (g < 2) {
      const count = g === 0 ? ribbonCount : Math.max(1, ribbonCount - 1);
      const segLen = Math.min(0.14, arcSpan * 0.34);
      for (let k = 0; k < count; k++) {
        // Strictly monotonic upward progression across exact visible arc span
        const u = (p + k / count + plateIdx * 0.14 + g * 0.25) % 1.0;
        const centerA = startAng - segLen + u * (arcSpan + segLen * 2);
        const a0 = Math.max(startAng, centerA - segLen * 0.5);
        const a1 = Math.min(endAng, centerA + segLen * 0.5);
        if (a1 <= a0 + 0.003) continue;

        const rx0 = cx + Math.cos(centerA - segLen * 0.5) * gr;
        const ry0 = cy + Math.sin(centerA - segLen * 0.5) * gr;
        const rx1 = cx + Math.cos(centerA + segLen * 0.5) * gr;
        const ry1 = cy + Math.sin(centerA + segLen * 0.5) * gr;
        const ribG = ctx.createLinearGradient(rx0, ry0, rx1, ry1);
        ribG.addColorStop(0.00, 'rgba(232, 174, 62, 0.0)');
        ribG.addColorStop(0.35, 'rgba(246, 204, 106, ' + (0.68 + waveGlow * 0.28).toFixed(3) + ')');
        ribG.addColorStop(0.50, 'rgba(255, 240, 186, ' + (0.92 + waveGlow * 0.08).toFixed(3) + ')');
        ribG.addColorStop(0.65, 'rgba(246, 204, 106, ' + (0.68 + waveGlow * 0.28).toFixed(3) + ')');
        ribG.addColorStop(1.00, 'rgba(232, 174, 62, 0.0)');

        ctx.beginPath();
        ctx.arc(cx, cy, gr, a0, a1);
        ctx.strokeStyle = ribG;
        ctx.lineWidth = (g === 0 ? 3.2 : 2.3) * S;
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, cfg) {
  const S = W / 3840;
  const assets = initSapphireArcsAssets(W, H, S);
  const p = (frame % totalFrames) / totalFrames; // exact [0, 1) -> SSIM(f0, f240) == 1.000000
  const tau = Math.PI * 2;
  const angle = p * tau;

  // 1) Base deep obsidian-sapphire velvet studio backdrop (calm ~60% left-center copy-space!)
  ctx.drawImage(assets.bgCanvas, 0, 0);
  const grainPat = ctx.createPattern(assets.grainCanvas, 'repeat');

  // 2) Intentional Top-Left Sculpted Counter-Arc (cleanly cropped off-canvas, zero colliding border!)
  {
    const tl = assets.topLeftPlate;
    const startA = -0.10;
    const endA = Math.PI * 0.62;
    const tlWave = Math.exp(-Math.pow(wrapCircDist(p, 0.78) / 0.20, 2));

    ctx.save();
    ctx.shadowColor = 'rgba(0, 2, 8, 0.92)';
    ctx.shadowBlur = 64 * S;
    ctx.shadowOffsetX = 28 * S;
    ctx.shadowOffsetY = 24 * S;
    ctx.beginPath();
    ctx.arc(tl.cx, tl.cy, tl.r, 0, tau);
    const tg = ctx.createLinearGradient(tl.cx, tl.cy, tl.cx + tl.r, tl.cy + tl.r);
    tg.addColorStop(0.0, tl.cDark);
    tg.addColorStop(0.55, tl.cMid);
    tg.addColorStop(1.0, tl.cLight);
    ctx.fillStyle = tg;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(tl.cx, tl.cy, tl.r, 0, tau);
    ctx.clip();
    ctx.fillStyle = grainPat;
    ctx.fillRect(0, 0, W * 0.5, H * 0.5);
    drawEngravedGoldGrooves(ctx, tl.cx, tl.cy, tl.r, tl.grooves, 1, startA, endA, p, S, tlWave, 7);
    ctx.restore();

    // Synced sweeping specular crest climbing smoothly along top-left arc
    const tlSweep = endA + 0.30 - ((p + 0.15) % 1.0) * (endA - startA + 0.60);
    drawMoltenGoldRim(ctx, tl.cx, tl.cy, tl.r, startA, endA, tl.rimW, S, tlSweep, 0.85 + tlWave * 0.15);
  }

  // 3) Hero Right-Side Sculpted Layered Midnight-Sapphire Architectural Arc Cascade
  // ONE GRAND UNIFIED MOTION VECTOR:
  // Exact on-screen viewport arc bounds [visStart, visEnd] guarantee specular crests & gold inlay ribbons
  // stay vividly visible on screen across t=0.0s -> 2.5s -> 5.0s -> 7.5s, synced in-phase at mid-screen!
  for (let i = 0; i < assets.rightPlates.length; i++) {
    const pl = assets.rightPlates[i];
    const cx = pl.cx;
    const cy = pl.cy;
    const r = pl.r;

    // Exact visible left-arc angular span intersecting the 16:9 viewport (y in [0, H])
    const yTop = Math.max(-0.98, Math.min(0.98, (0 - cy) / r));
    const yBot = Math.max(-0.98, Math.min(0.98, (H - cy) / r));
    const visStart = Math.PI - Math.asin(yBot); // bottom viewport intersection (<= PI)
    const visEnd = Math.PI - Math.asin(yTop);   // top viewport intersection (>= PI)
    const visSpan = Math.max(0.18, visEnd - visStart);

    // Strictly monotonic BOTTOM -> TOP progression with waveGlow peaking IN-PHASE at mid-screen (sweepProg = 0.50)!
    const sweepProg = (p - pl.waveSlot + 1.0) % 1.0;
    const sheenAng = (visStart - 0.12) + sweepProg * (visSpan + 0.24);
    const waveGlow = Math.exp(-Math.pow(wrapCircDist(sweepProg, 0.50) / 0.26, 2));

    // Solid sculpted plate with deep layered studio shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 2, 8, 0.94)';
    ctx.shadowBlur = pl.shadowBlur * S;
    ctx.shadowOffsetX = pl.shadowOffX * S;
    ctx.shadowOffsetY = 16 * S;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, tau);
    const fillG = ctx.createLinearGradient(cx - r, cy - r * 0.55, cx + r * 0.25, cy + r * 0.72);
    fillG.addColorStop(0.00, pl.cLight);
    fillG.addColorStop(0.34, pl.cMid);
    fillG.addColorStop(0.80, pl.cDark);
    fillG.addColorStop(1.00, '#01040C');
    ctx.fillStyle = fillG;
    ctx.fill();
    ctx.restore();

    // Clipped interior craft: velvet grain + PURE royal-sapphire satin reflection (zero tan smudge!) + engraved grooves
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, tau);
    ctx.clip();

    ctx.fillStyle = grainPat;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    const lx = cx + Math.cos(sheenAng) * (r * 0.92);
    const ly = cy + Math.sin(sheenAng) * (r * 0.92);
    const satinG = ctx.createRadialGradient(lx, ly, 16 * S, lx, ly, r * 0.48);
    satinG.addColorStop(0.00, 'rgba(78, 152, 255, ' + (0.16 + waveGlow * 0.24).toFixed(3) + ')');
    satinG.addColorStop(0.38, 'rgba(32, 86, 184, ' + (0.12 + waveGlow * 0.14).toFixed(3) + ')');
    satinG.addColorStop(1.00, 'rgba(6, 16, 36, 0.0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = satinG;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.globalCompositeOperation = 'source-over';

    // Engraved concentric architectural gold relief + gliding brushed-gold inlay ribbons inside visible span
    drawEngravedGoldGrooves(ctx, cx, cy, r, pl.grooves, pl.ribbonCount, visStart - 0.04, visEnd + 0.04, p, S, waveGlow, i);
    ctx.restore();

    // Molten champagne-gold chamfered outer rim with in-phase traveling specular crest
    drawMoltenGoldRim(ctx, cx, cy, r, visStart - 0.06, visEnd + 0.06, pl.rimW, S, sheenAng, 0.52 + waveGlow * 0.48);

    // Jewelry-grade warm-gold optical rim crest glint riding visibly along sheenAng while on screen
    if (sheenAng >= visStart - 0.02 && sheenAng <= visEnd + 0.02 && waveGlow > 0.15) {
      const gx = cx + Math.cos(sheenAng) * r;
      const gy = cy + Math.sin(sheenAng) * r;
      const gSz = (74 + waveGlow * 64) * S;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.80 * waveGlow;
      ctx.drawImage(assets.sparkCanvas, gx - gSz * 0.5, gy - gSz * 0.5, gSz, gSz);

      // Fine tapered optical cross-glint kiss right on the rim crest
      const fl = (32 + waveGlow * 28) * S;
      const gV = ctx.createLinearGradient(gx, gy - fl, gx, gy + fl);
      gV.addColorStop(0.0, 'rgba(255, 224, 134, 0.0)');
      gV.addColorStop(0.5, 'rgba(255, 248, 214, ' + (0.85 * waveGlow).toFixed(3) + ')');
      gV.addColorStop(1.0, 'rgba(255, 224, 134, 0.0)');
      ctx.strokeStyle = gV;
      ctx.lineWidth = 2.0 * S;
      ctx.beginPath();
      ctx.moveTo(gx, gy - fl);
      ctx.lineTo(gx, gy + fl);
      ctx.stroke();

      const gH = ctx.createLinearGradient(gx - fl * 0.85, gy, gx + fl * 0.85, gy);
      gH.addColorStop(0.0, 'rgba(255, 224, 134, 0.0)');
      gH.addColorStop(0.5, 'rgba(255, 248, 214, ' + (0.85 * waveGlow).toFixed(3) + ')');
      gH.addColorStop(1.0, 'rgba(255, 224, 134, 0.0)');
      ctx.strokeStyle = gH;
      ctx.beginPath();
      ctx.moveTo(gx - fl * 0.85, gy);
      ctx.lineTo(gx + fl * 0.85, gy);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 4) Radiant Warm Molten-Gold Stardust Drifting Along the EXACT SAME Upward-Right Arc Trajectory
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < assets.particles.length; i++) {
    const pt = assets.particles[i];
    const prog = (pt.u0 + p * pt.speedCycles) % 1.0;
    const py = H * 1.06 - prog * (H * 1.12);
    const curveX = Math.sin(prog * Math.PI) * -125 * S;
    const px = pt.xBase + curveX + prog * 95 * S;
    const edgeFade = Math.sin(prog * Math.PI);
    const twinkle = 0.65 + 0.35 * Math.sin(angle * pt.twinkleFreq + pt.twinklePhase);
    const alpha = pt.alpha * edgeFade * twinkle;
    if (alpha <= 0.015) continue;

    ctx.globalAlpha = alpha;
    // Every dust mote & 4-point star carries a saturated warm golden optical diffraction halo (never grey!)
    const hsz = pt.size * (pt.isStar ? 3.8 : 3.2);
    ctx.drawImage(assets.sparkCanvas, px - hsz * 0.5, py - hsz * 0.5, hsz, hsz);

    if (pt.isStar) {
      const d = pt.size * 0.85;
      ctx.fillStyle = '#FFF0B8';
      ctx.beginPath();
      ctx.moveTo(px, py - d * 1.4);
      ctx.lineTo(px + d * 0.24, py - d * 0.24);
      ctx.lineTo(px + d * 1.4, py);
      ctx.lineTo(px + d * 0.24, py + d * 0.24);
      ctx.lineTo(px, py + d * 1.4);
      ctx.lineTo(px - d * 0.24, py + d * 0.24);
      ctx.lineTo(px - d * 1.4, py);
      ctx.lineTo(px - d * 0.24, py - d * 0.24);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  // 5) Clean cinema vignette framing (deepens outer corners naturally without any wireframe rectangle!)
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.42, H * 0.50, Math.min(W, H) * 0.34, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.62);
  vig.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.75, 'rgba(1, 3, 10, 0.18)');
  vig.addColorStop(1.00, 'rgba(0, 2, 7, 0.54)');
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
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_drop2_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_09_sapphire_gold_arcs_f${args.still}.png`
    : 'Luxury midnight sapphire gold layered curved arcs sweep 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_09_sapphire_gold_arcs_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_09_sapphire_gold_arcs_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.68 - cw * 0.5);
    const cy = Math.round(height * 0.46 - ch * 0.5);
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
