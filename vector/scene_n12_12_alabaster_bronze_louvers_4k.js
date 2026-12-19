import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #5 (Round 2 Critic Upgrade — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Warm Alabaster Bronze Gold Diagonal Relief Sweep 4K Loop (Cat 8)
// Critic Round 1 Upgrades Applied:
//   1. Fixed Slab 1 Groove #3 mid-air cutoff: ALL groove lines extend +-1200*S past viewport along tangent (ux, uy).
//   2. Replaced near-static white-on-white sheen with UNMISTAKABLE Golden-Hour Sunlight & Architectural Shadow Curtain
//      ('multiply' warm-taupe shadow trough + blazing sunlit ivory-gold wave sweeping BOTTOM-LEFT -> TOP-RIGHT across
//      all 4 frames, plus dynamic cast-shadow depth modulation!).
//   3. Elevated composition from equal-spaced corporate stripes to Monumental Swiss Gallery Architectural Relief:
//      asymmetric architectural terrace cadence, subtle Italian honed travertine mineral clouding in upper-left copy space,
//      AND bold 18-24px recessed Brushed Antique-Bronze Architectural Inlay Channels catching ONE tight cohesive wavefront
//      (0.045 stagger!) of blazing molten 24k gold specular flares + visible burnished-gold floating motes ('source-over').
export const DRAW_SCRIPT = `
function initAlabasterReliefAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._alabasterV2 && window._alabasterV2.key === key) return window._alabasterV2;

  let seed = 73291043;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 1) Tactile Honed Italian Travertine Mineral Micro-Grain (512x512 isotropic, zero stripes!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let i = 0; i < grainSize * grainSize; i++) {
    const idx = i * 4;
    const n = (rand() + rand() + rand() - 1.5) * 10.5;
    const pore = rand() < 0.018 ? -20 : 0;
    const v = Math.max(0, Math.min(255, Math.round(134 + n + pore)));
    gd[idx] = Math.min(255, v + 5);
    gd[idx + 1] = Math.min(255, v + 1);
    gd[idx + 2] = Math.max(0, v - 6);
    gd[idx + 3] = 24;
  }
  gx.putImageData(gImg, 0, 0);

  // 2) Carved Italian Honed Travertine Architectural Base Wall (subtle organic stone clouding + strong chiaroscuro!)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W;
  bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');
  const bg = bx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.00, '#F5EFE5');
  bg.addColorStop(0.38, '#E6DCCD');
  bg.addColorStop(0.76, '#D3C5B0');
  bg.addColorStop(1.00, '#BCA990');
  bx.fillStyle = bg;
  bx.fillRect(0, 0, W, H);

  // Soft organic Italian travertine mineral clouding (low-contrast luxury warmth across ~58% upper-left copy space!)
  for (let i = 0; i < 16; i++) {
    const cx = rand() * W * 0.85;
    const cy = rand() * H;
    const rx = (280 + rand() * 580) * S;
    const ry = (110 + rand() * 240) * S;
    const isLight = i % 2 === 0;
    bx.save();
    bx.translate(cx, cy);
    bx.rotate(-0.48 + (rand() - 0.5) * 0.25);
    bx.scale(1.0, ry / rx);
    const cg = bx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
    cg.addColorStop(0.0, isLight ? 'rgba(255, 251, 244, 0.24)' : 'rgba(148, 128, 102, 0.11)');
    cg.addColorStop(1.0, 'rgba(220, 208, 190, 0.0)');
    bx.fillStyle = cg;
    bx.fillRect(-rx, -rx, rx * 2, rx * 2);
    bx.restore();
  }

  const grainPat = bx.createPattern(grainCanvas, 'repeat');
  bx.fillStyle = grainPat;
  bx.fillRect(0, 0, W, H);

  // 3) High-Contrast Burnished-Gold Optical Glint Sprite (visible rich bronze-amber glow + bright champagne core on light stone!)
  const sparkSize = 144;
  const sparkCanvas = document.createElement('canvas');
  sparkCanvas.width = sparkSize;
  sparkCanvas.height = sparkSize;
  const sx = sparkCanvas.getContext('2d');
  const sc = sparkSize * 0.5;
  const sg = sx.createRadialGradient(sc, sc, 0, sc, sc, sc);
  sg.addColorStop(0.00, 'rgba(255, 252, 236, 1.0)');
  sg.addColorStop(0.14, 'rgba(246, 200, 96, 0.94)');
  sg.addColorStop(0.34, 'rgba(186, 126, 36, 0.52)');
  sg.addColorStop(0.64, 'rgba(134, 86, 20, 0.14)');
  sg.addColorStop(1.00, 'rgba(110, 68, 14, 0.0)');
  sx.fillStyle = sg;
  sx.fillRect(0, 0, sparkSize, sparkSize);

  // 4) Monumental Swiss Gallery Asymmetric Architectural Slabs (varied widths, deeper chiaroscuro tonal steps,
  //    AND bold 18-24px Recessed Brushed Antique-Bronze Reveal Channels on hero joints!)
  // Tight cohesive waveSlot stagger (0.045 per slab!) so ALL bronze channels flash in ONE unmistakable synchronized wave!
  const slabs = [
    // Far upper-left monumental travertine cornice framing copy space cleanly
    {
      x0: -40 * S, y0: H * 0.24, x1: W * 0.24, y1: -40 * S,
      fillDir: -1,
      cSun: '#F7F1E7', cMid: '#E4D8C6', cShad: '#C7B69D',
      shadowBlur: 58, shadowOx: 20, shadowOy: 28,
      rimW: 7.5, bronzeChannelW: 16, waveSlot: 0.02, grooves: [36, 62],
    },
    // Hero right-lower stepped travertine terraces — asymmetric architectural rhythm (wide -> tight -> monumental -> tight -> wide!)
    {
      x0: W * 0.35, y0: H + 40 * S, x1: W * 0.84, y1: -40 * S,
      fillDir: 1,
      cSun: '#F8F2E8', cMid: '#E7DCCB', cShad: '#C9B8A0',
      shadowBlur: 78, shadowOx: -38, shadowOy: -24,
      rimW: 8.6, bronzeChannelW: 22, waveSlot: 0.12, grooves: [44, 72, 128],
    },
    {
      x0: W * 0.50, y0: H + 40 * S, x1: W * 0.99, y1: -40 * S,
      fillDir: 1,
      cSun: '#EFE6D8', cMid: '#DACCB7', cShad: '#BAA78C',
      shadowBlur: 84, shadowOx: -42, shadowOy: -26,
      rimW: 7.4, bronzeChannelW: 0, waveSlot: 0.17, grooves: [34, 58],
    },
    {
      x0: W * 0.57, y0: H + 40 * S, x1: W + 40 * S, y1: H * 0.08,
      fillDir: 1,
      cSun: '#FAF6EE', cMid: '#EBE1D2', cShad: '#CEBFA8',
      shadowBlur: 88, shadowOx: -44, shadowOy: -28,
      rimW: 9.2, bronzeChannelW: 24, waveSlot: 0.22, grooves: [46, 76, 134],
    },
    {
      x0: W * 0.72, y0: H + 40 * S, x1: W + 40 * S, y1: H * 0.38,
      fillDir: 1,
      cSun: '#ECE2D3', cMid: '#D7C8B2', cShad: '#B5A287',
      shadowBlur: 86, shadowOx: -42, shadowOy: -26,
      rimW: 7.6, bronzeChannelW: 0, waveSlot: 0.27, grooves: [34, 60],
    },
    {
      x0: W * 0.80, y0: H + 40 * S, x1: W + 40 * S, y1: H * 0.54,
      fillDir: 1,
      cSun: '#F8F2E8', cMid: '#E6DAC7', cShad: '#C6B49B',
      shadowBlur: 84, shadowOx: -40, shadowOy: -24,
      rimW: 8.8, bronzeChannelW: 20, waveSlot: 0.32, grooves: [42, 70],
    },
    {
      x0: W * 0.91, y0: H + 40 * S, x1: W + 40 * S, y1: H * 0.76,
      fillDir: 1,
      cSun: '#EDE3D4', cMid: '#D9CAB4', cShad: '#B8A58A',
      shadowBlur: 76, shadowOx: -36, shadowOy: -22,
      rimW: 7.2, bronzeChannelW: 0, waveSlot: 0.37, grooves: [30, 54],
    },
  ];

  // 5) Visible Burnished-Gold Floating Motes Drifting Strictly UPWARD-RIGHT Inside the Golden-Hour Sunbeam
  const motes = [];
  for (let i = 0; i < 42; i++) {
    motes.push({
      u0: rand(),
      offsetPerp: (rand() - 0.5) * 1100 * S,
      size: (4.0 + Math.pow(rand(), 2.0) * 10.5) * S,
      cycles: rand() < 0.65 ? 1 : 2,
      alpha: 0.36 + rand() * 0.46,
      twinklePhase: rand() * Math.PI * 2,
      twinkleFreq: rand() < 0.5 ? 1 : 2,
    });
  }

  window._alabasterV2 = { key, bgCanvas, grainCanvas, sparkCanvas, slabs, motes };
  return window._alabasterV2;
}

function wrapCircDist(a, b) {
  let d = Math.abs(a - b) % 1.0;
  if (d > 0.5) d = 1.0 - d;
  return d;
}

// Monumental Brushed Antique-Bronze Reveal Channel + 24k Molten-Gold Beveled Lip + 45-Deg Optical Glint Flare
function drawMonumentalBronzeEdge(ctx, x0, y0, x1, y1, nx, ny, rimW, bronzeChannelW, S, sweepT, waveGlow, sparkCanvas) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const padExt = 1200 * S;
  const ex0 = x0 - ux * padExt;
  const ey0 = y0 - uy * padExt;
  const ex1 = x1 + ux * padExt;
  const ey1 = y1 + uy * padExt;

  ctx.save();
  // 1) Deep dark architectural ambient-occlusion contact crease along slab overhang (bold 3D separation!)
  ctx.beginPath();
  ctx.moveTo(ex0 - nx * rimW * 0.85 * S, ey0 - ny * rimW * 0.85 * S);
  ctx.lineTo(ex1 - nx * rimW * 0.85 * S, ey1 - ny * rimW * 0.85 * S);
  ctx.strokeStyle = 'rgba(34, 24, 14, 0.62)';
  ctx.lineWidth = rimW * 0.90 * S;
  ctx.stroke();

  // 2) Optional Bold Recessed Satin Antique-Bronze Architectural Reveal Channel (18-24px wide luxury statement!)
  if (bronzeChannelW > 0) {
    const chOff = (rimW * 0.55 + bronzeChannelW * 0.5) * S;
    const cx0 = ex0 + nx * chOff;
    const cy0 = ey0 + ny * chOff;
    const cx1 = ex1 + nx * chOff;
    const cy1 = ey1 + ny * chOff;

    // Rich dark espresso-bronze metallic body across the full architectural inlay bar
    const chG = ctx.createLinearGradient(
      x0 + nx * rimW * 0.5 * S, y0 + ny * rimW * 0.5 * S,
      x0 + nx * (rimW * 0.5 + bronzeChannelW) * S, y0 + ny * (rimW * 0.5 + bronzeChannelW) * S
    );
    chG.addColorStop(0.00, '#3B2309');
    chG.addColorStop(0.28, '#8E611E');
    chG.addColorStop(0.54, '#C8963D');
    chG.addColorStop(0.82, '#6A4412');
    chG.addColorStop(1.00, '#2E1B07');

    ctx.beginPath();
    ctx.moveTo(cx0, cy0);
    ctx.lineTo(cx1, cy1);
    ctx.strokeStyle = chG;
    ctx.lineWidth = bronzeChannelW * S;
    ctx.stroke();

    // Sweeping blazing 24k molten-gold reflection band gliding cleanly along the bold bronze reveal channel!
    const crestHalf = 0.24;
    const tA = Math.max(-0.2, sweepT - crestHalf);
    const tB = Math.min(1.2, sweepT + crestHalf);
    const rx0 = (x0 + nx * chOff) + dx * (sweepT - crestHalf);
    const ry0 = (y0 + ny * chOff) + dy * (sweepT - crestHalf);
    const rx1 = (x0 + nx * chOff) + dx * (sweepT + crestHalf);
    const ry1 = (y0 + ny * chOff) + dy * (sweepT + crestHalf);
    const chSpec = ctx.createLinearGradient(rx0, ry0, rx1, ry1);
    chSpec.addColorStop(0.00, 'rgba(218, 158, 52, 0.0)');
    chSpec.addColorStop(0.32, 'rgba(242, 196, 94, 0.85)');
    chSpec.addColorStop(0.50, 'rgba(255, 248, 212, 0.98)');
    chSpec.addColorStop(0.68, 'rgba(242, 196, 94, 0.85)');
    chSpec.addColorStop(1.00, 'rgba(218, 158, 52, 0.0)');

    ctx.beginPath();
    ctx.moveTo((x0 + nx * chOff) + dx * tA, (y0 + ny * chOff) + dy * tA);
    ctx.lineTo((x0 + nx * chOff) + dx * tB, (y0 + ny * chOff) + dy * tB);
    ctx.strokeStyle = chSpec;
    ctx.lineWidth = bronzeChannelW * 0.78 * S;
    ctx.globalAlpha = 0.45 + waveGlow * 0.55;
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Sharp outer groove flanking the bronze channel against the limestone face
    const edgeOff = (rimW * 0.55 + bronzeChannelW + 1.5) * S;
    ctx.beginPath();
    ctx.moveTo(ex0 + nx * edgeOff, ey0 + ny * edgeOff);
    ctx.lineTo(ex1 + nx * edgeOff, ey1 + ny * edgeOff);
    ctx.strokeStyle = 'rgba(255, 252, 245, 0.82)';
    ctx.lineWidth = 2.0 * S;
    ctx.stroke();
  }

  // 3) Deep burnished dark-bronze primary outer bevel shoulder
  ctx.beginPath();
  ctx.moveTo(ex0 + nx * rimW * 0.35 * S, ey0 + ny * rimW * 0.35 * S);
  ctx.lineTo(ex1 + nx * rimW * 0.35 * S, ey1 + ny * rimW * 0.35 * S);
  ctx.strokeStyle = '#3F260A';
  ctx.lineWidth = rimW * 1.32 * S;
  ctx.stroke();

  // 4) Satin 24k champagne-gold beveled outer face
  const baseG = ctx.createLinearGradient(x0, y0, x1, y1);
  baseG.addColorStop(0.00, '#623E12');
  baseG.addColorStop(0.28, '#B88430');
  baseG.addColorStop(0.52, '#E4BA62');
  baseG.addColorStop(0.76, '#A67224');
  baseG.addColorStop(1.00, '#54340E');
  ctx.beginPath();
  ctx.moveTo(ex0, ey0);
  ctx.lineTo(ex1, ey1);
  ctx.strokeStyle = baseG;
  ctx.lineWidth = rimW * S;
  ctx.stroke();

  // 5) Blazing Molten-Gold Traveling Rim Crest + Photographic Tapered Diffraction Star
  const crestHalf = 0.20;
  const tA = Math.max(-0.15, sweepT - crestHalf);
  const tB = Math.min(1.15, sweepT + crestHalf);
  const sx0 = x0 + dx * (sweepT - crestHalf);
  const sy0 = y0 + dy * (sweepT - crestHalf);
  const sx1 = x0 + dx * (sweepT + crestHalf);
  const sy1 = y0 + dy * (sweepT + crestHalf);
  const specG = ctx.createLinearGradient(sx0, sy0, sx1, sy1);
  specG.addColorStop(0.00, 'rgba(220, 158, 52, 0.0)');
  specG.addColorStop(0.30, 'rgba(246, 200, 96, 0.90)');
  specG.addColorStop(0.50, 'rgba(255, 252, 232, 1.0)');
  specG.addColorStop(0.70, 'rgba(246, 200, 96, 0.90)');
  specG.addColorStop(1.00, 'rgba(220, 158, 52, 0.0)');

  ctx.beginPath();
  ctx.moveTo(x0 + dx * tA, y0 + dy * tA);
  ctx.lineTo(x0 + dx * tB, y0 + dy * tB);
  ctx.strokeStyle = specG;
  ctx.lineWidth = rimW * 1.25 * S;
  ctx.globalAlpha = 0.55 + waveGlow * 0.45;
  ctx.stroke();

  if (sweepT >= 0.05 && sweepT <= 0.95 && waveGlow > 0.22) {
    const gx = x0 + dx * sweepT;
    const gy = y0 + dy * sweepT;
    const halo = (110 + waveGlow * 95) * S;
    ctx.globalAlpha = 0.82 * waveGlow;
    ctx.drawImage(sparkCanvas, gx - halo * 0.5, gy - halo * 0.5, halo, halo);

    // Tapered 45-deg optical needle glint
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(Math.PI * 0.25);
    const drawNeedle = (nLen, nW) => {
      const ng = ctx.createLinearGradient(-nLen, 0, nLen, 0);
      ng.addColorStop(0.0, 'rgba(224, 166, 58, 0.0)');
      ng.addColorStop(0.5, 'rgba(255, 252, 236, ' + (0.96 * waveGlow).toFixed(3) + ')');
      ng.addColorStop(1.0, 'rgba(224, 166, 58, 0.0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.moveTo(-nLen, 0);
      ctx.lineTo(0, -nW);
      ctx.lineTo(nLen, 0);
      ctx.lineTo(0, nW);
      ctx.closePath();
      ctx.fill();
    };
    const fl = (46 + waveGlow * 48) * S;
    drawNeedle(fl, 2.8 * S);
    ctx.rotate(Math.PI * 0.5);
    drawNeedle(fl * 0.72, 2.2 * S);
    ctx.restore();
  }
  ctx.restore();
}

// Precision Engraved Parallel Travertine Grooves (Extended +-1200*S past viewport — ZERO mid-air endpoints!)
function drawSlabGrooves(ctx, x0, y0, x1, y1, nx, ny, grooves, p, S, waveGlow, slabIdx) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const ext = 1200 * S;

  ctx.save();
  for (let g = 0; g < grooves.length; g++) {
    const off = grooves[g] * S;
    const gx0 = x0 + nx * off;
    const gy0 = y0 + ny * off;
    const gx1 = x1 + nx * off;
    const gy1 = y1 + ny * off;

    // Fully extended endpoints guaranteeing ZERO groove cutoffs inside 4K canvas!
    const ex0 = gx0 - ux * ext;
    const ey0 = gy0 - uy * ext;
    const ex1 = gx1 + ux * ext;
    const ey1 = gy1 + uy * ext;

    // 1) Crisp carved limestone shadow trench
    ctx.beginPath();
    ctx.moveTo(ex0 + nx * 2.0 * S, ey0 + ny * 2.0 * S);
    ctx.lineTo(ex1 + nx * 2.0 * S, ey1 + ny * 2.0 * S);
    ctx.strokeStyle = 'rgba(64, 48, 30, 0.40)';
    ctx.lineWidth = 2.4 * S;
    ctx.stroke();

    // 2) Sunlit carved highlight lip
    ctx.beginPath();
    ctx.moveTo(ex0 - nx * 1.5 * S, ey0 - ny * 1.5 * S);
    ctx.lineTo(ex1 - nx * 1.5 * S, ey1 - ny * 1.5 * S);
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.80)';
    ctx.lineWidth = 1.7 * S;
    ctx.stroke();

    // 3) Fine inlaid burnished-bronze hairline
    ctx.beginPath();
    ctx.moveTo(ex0, ey0);
    ctx.lineTo(ex1, ey1);
    ctx.strokeStyle = 'rgba(148, 102, 36, ' + (0.45 + waveGlow * 0.36).toFixed(3) + ')';
    ctx.lineWidth = (g === 0 ? 2.2 : 1.5) * S;
    ctx.stroke();

    // 4) Unidirectional Gliding Burnished-Gold Inlay Ribbon (BOTTOM-LEFT -> TOP-RIGHT! SSIM=1.0)
    if (g < 2) {
      const segLen = 0.22;
      const u = (p + slabIdx * 0.045 + g * 0.35) % 1.0;
      const cT = -segLen + u * (1.0 + segLen * 2);
      const tA = Math.max(-0.1, cT - segLen * 0.5);
      const tB = Math.min(1.1, cT + segLen * 0.5);

      const rx0 = gx0 + dx * (cT - segLen * 0.5);
      const ry0 = gy0 + dy * (cT - segLen * 0.5);
      const rx1 = gx0 + dx * (cT + segLen * 0.5);
      const ry1 = gy0 + dy * (cT + segLen * 0.5);
      const rg = ctx.createLinearGradient(rx0, ry0, rx1, ry1);
      rg.addColorStop(0.00, 'rgba(176, 122, 42, 0.0)');
      rg.addColorStop(0.35, 'rgba(224, 168, 62, ' + (0.76 + waveGlow * 0.22).toFixed(3) + ')');
      rg.addColorStop(0.50, 'rgba(255, 248, 212, 0.99)');
      rg.addColorStop(0.65, 'rgba(224, 168, 62, ' + (0.76 + waveGlow * 0.22).toFixed(3) + ')');
      rg.addColorStop(1.00, 'rgba(176, 122, 42, 0.0)');

      ctx.beginPath();
      ctx.moveTo(gx0 + dx * tA, gy0 + dy * tA);
      ctx.lineTo(gx0 + dx * tB, gy0 + dy * tB);
      ctx.strokeStyle = rg;
      ctx.lineWidth = (g === 0 ? 3.4 : 2.4) * S;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, cfg) {
  const S = W / 3840;
  const assets = initAlabasterReliefAssets(W, H, S);
  const p = (frame % totalFrames) / totalFrames; // exact [0, 1) -> SSIM(f0, f240) == 1.000000
  const tau = Math.PI * 2;
  const angle = p * tau;

  // 1) Carved Italian honed travertine architectural base wall (~58% unobstructed upper-left copy space!)
  ctx.drawImage(assets.bgCanvas, 0, 0);
  const grainPat = ctx.createPattern(assets.grainCanvas, 'repeat');

  // 2) Render 7 Monumental Overlapping Honed-Travertine Architectural Terraces
  // ONE UNMISTAKABLE COHESIVE WAVEFRONT (BOTTOM-LEFT -> TOP-RIGHT across ALL 4 frames!):
  // Tight 0.045 stagger locks all bronze reveal channels & rim crests into ONE sweeping golden-hour light band!
  for (let i = 0; i < assets.slabs.length; i++) {
    const sl = assets.slabs[i];
    const dx = sl.x1 - sl.x0;
    const dy = sl.y1 - sl.y0;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    let nx = -dy / len;
    let ny = dx / len;
    if (sl.fillDir < 0) {
      nx = -nx;
      ny = -ny;
    }

    // Phase shifted cleanly so the synchronized golden wave sweeps boldly across visible mid-canvas at t=0 -> 2.5 -> 5.0 -> 7.5s!
    const sweepProg = (p - sl.waveSlot + 0.36 + 1.0) % 1.0;
    const sweepT = -0.10 + sweepProg * 1.20;
    const waveGlow = Math.exp(-Math.pow(wrapCircDist(sweepProg, 0.50) / 0.24, 2));

    // Fully extended slab polygon along BOTH line tangent & outward normal (ZERO top/bottom corner cutoff!)
    const ext = Math.hypot(W, H) * 1.4;
    const ax0 = sl.x0 - ux * ext;
    const ay0 = sl.y0 - uy * ext;
    const ax1 = sl.x1 + ux * ext;
    const ay1 = sl.y1 + uy * ext;
    const traceSlab = () => {
      ctx.beginPath();
      ctx.moveTo(ax0, ay0);
      ctx.lineTo(ax1, ay1);
      ctx.lineTo(ax1 + nx * ext, ay1 + ny * ext);
      ctx.lineTo(ax0 + nx * ext, ay0 + ny * ext);
      ctx.closePath();
    };

    // Deep sculptural cast shadow modulated dynamically as the golden-hour sunbeam glides past!
    ctx.save();
    const shadA = 0.36 + (1.0 - waveGlow) * 0.14;
    ctx.shadowColor = 'rgba(38, 28, 16, ' + shadA.toFixed(3) + ')';
    ctx.shadowBlur = (sl.shadowBlur - waveGlow * 12) * S;
    ctx.shadowOffsetX = sl.shadowOx * S;
    ctx.shadowOffsetY = sl.shadowOy * S;

    traceSlab();
    const faceG = ctx.createLinearGradient(
      sl.x0, sl.y0,
      sl.x0 + nx * 620 * S, sl.y0 + ny * 620 * S
    );
    faceG.addColorStop(0.00, sl.cSun);
    faceG.addColorStop(0.32, sl.cMid);
    faceG.addColorStop(1.00, sl.cShad);
    ctx.fillStyle = faceG;
    ctx.fill();
    ctx.restore();

    // Clipped honed travertine surface: mineral grain + warm golden-hour reflection + extended carved grooves
    ctx.save();
    traceSlab();
    ctx.clip();

    ctx.fillStyle = grainPat;
    ctx.fillRect(0, 0, W, H);

    // Rich sunlit golden-hour warmth glazing each stone face as the wave passes
    const lx = sl.x0 + dx * sweepT + nx * 120 * S;
    const ly = sl.y0 + dy * sweepT + ny * 120 * S;
    const sheenG = ctx.createRadialGradient(lx, ly, 20 * S, lx, ly, 620 * S);
    sheenG.addColorStop(0.00, 'rgba(255, 250, 232, ' + (0.45 + waveGlow * 0.40).toFixed(3) + ')');
    sheenG.addColorStop(0.42, 'rgba(255, 224, 152, ' + (0.14 + waveGlow * 0.22).toFixed(3) + ')');
    sheenG.addColorStop(1.00, 'rgba(240, 210, 156, 0.0)');
    ctx.fillStyle = sheenG;
    ctx.fillRect(0, 0, W, H);

    drawSlabGrooves(ctx, sl.x0, sl.y0, sl.x1, sl.y1, nx, ny, sl.grooves, p, S, waveGlow, i);
    ctx.restore();

    // Bold Monumental Brushed Antique-Bronze Reveal Channel + 24k Gold Beveled Rim + 45-deg Glint
    drawMonumentalBronzeEdge(
      ctx, sl.x0, sl.y0, sl.x1, sl.y1, nx, ny,
      sl.rimW, sl.bronzeChannelW, S, sweepT, waveGlow, assets.sparkCanvas
    );
  }

  // 3) UNMISTAKABLE GLOBAL GOLDEN-HOUR ARCHITECTURAL SUNLIGHT & SHADOW CURTAIN (BOTTOM-LEFT -> TOP-RIGHT!)
  // Two cohesive full-canvas passes (zero clip seams!):
  // Pass A ('multiply'): A sculptural warm-taupe architectural shadow band sweeps diagonally across the travertine relief,
  //                      creating bold, unmistakable light-and-shadow contrast across all 4 panels of the 2x2 motion strip!
  // Pass B ('source-over' warm sunlight glaze): Bright golden-hour champagne sunbeam marches right alongside it!
  const diagSpan = W + H;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  for (let rep = -1; rep <= 1; rep++) {
    // Shadow curtain trails half a cycle behind the blazing sunlight crest
    const sp = (p + 0.50 + rep) * diagSpan;
    const gx0 = sp - H * 0.55;
    const gy0 = H;
    const gx1 = gx0 + W * 0.52;
    const gy1 = 0;
    const shadCurtain = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
    shadCurtain.addColorStop(0.00, 'rgba(255, 255, 255, 1.0)');
    shadCurtain.addColorStop(0.32, 'rgba(226, 214, 198, 1.0)');
    shadCurtain.addColorStop(0.50, 'rgba(200, 186, 166, 1.0)');
    shadCurtain.addColorStop(0.68, 'rgba(226, 214, 198, 1.0)');
    shadCurtain.addColorStop(1.00, 'rgba(255, 255, 255, 1.0)');
    ctx.fillStyle = shadCurtain;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  ctx.save();
  for (let rep = -1; rep <= 1; rep++) {
    const bp = (p + rep) * diagSpan;
    const gx0 = bp - H * 0.50;
    const gy0 = H;
    const gx1 = gx0 + W * 0.44;
    const gy1 = 0;
    const sunBeam = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
    sunBeam.addColorStop(0.00, 'rgba(255, 244, 212, 0.0)');
    sunBeam.addColorStop(0.36, 'rgba(255, 232, 176, 0.16)');
    sunBeam.addColorStop(0.50, 'rgba(255, 250, 234, 0.34)');
    sunBeam.addColorStop(0.64, 'rgba(255, 232, 176, 0.16)');
    sunBeam.addColorStop(1.00, 'rgba(255, 244, 212, 0.0)');
    ctx.fillStyle = sunBeam;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  // 4) Razor-Crisp Microscopic 24k Champagne-Gold Dust Pinpoints inside the Active Sunbeam (ZERO brown water-drop freckles!)
  ctx.save();
  for (let i = 0; i < assets.motes.length; i++) {
    const m = assets.motes[i];
    const prog = (m.u0 + p * m.cycles) % 1.0;
    const mx = W * (0.36 + prog * 0.68) + m.offsetPerp * 0.36;
    const my = H * (1.04 - prog * 1.08) + m.offsetPerp * 0.22;
    if (mx < -40 * S || mx > W + 40 * S || my < -40 * S || my > H + 40 * S) continue;
    // Modulate visibility softly by proximity to the active golden sunbeam wave
    const diagP = ((mx + (H - my)) / diagSpan) % 1.0;
    const sunProx = Math.exp(-Math.pow(wrapCircDist(p, diagP) / 0.24, 2));
    const edgeFade = Math.sin(prog * Math.PI);
    const twinkle = 0.55 + 0.45 * Math.sin(angle * m.twinkleFreq + m.twinklePhase);
    const alpha = m.alpha * (0.25 + 0.75 * sunProx) * edgeFade * twinkle;
    if (alpha <= 0.04) continue;

    // Clean warm champagne micro-halo (zero dark brown ring) + razor pinpoint gold diamond
    const rHalo = (5.0 + m.size * 0.75);
    const mh = ctx.createRadialGradient(mx, my, 0, mx, my, rHalo);
    mh.addColorStop(0.00, 'rgba(255, 250, 224, ' + (alpha * 0.92).toFixed(3) + ')');
    mh.addColorStop(0.45, 'rgba(246, 204, 104, ' + (alpha * 0.34).toFixed(3) + ')');
    mh.addColorStop(1.00, 'rgba(246, 204, 104, 0.0)');
    ctx.fillStyle = mh;
    ctx.beginPath();
    ctx.arc(mx, my, rHalo, 0, tau);
    ctx.fill();

    const d = Math.max(1.8 * S, m.size * 0.34);
    ctx.fillStyle = 'rgba(255, 252, 236, ' + Math.min(1, alpha * 1.15).toFixed(3) + ')';
    ctx.beginPath();
    ctx.moveTo(mx, my - d * 1.6);
    ctx.lineTo(mx + d * 0.45, my - d * 0.45);
    ctx.lineTo(mx + d * 1.6, my);
    ctx.lineTo(mx + d * 0.45, my + d * 0.45);
    ctx.lineTo(mx, my + d * 1.6);
    ctx.lineTo(mx - d * 0.45, my + d * 0.45);
    ctx.lineTo(mx - d * 1.6, my);
    ctx.lineTo(mx - d * 0.45, my - d * 0.45);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 5) Refined Warm-Taupe Editorial Gallery Edge Vignette (frames sunlit copy-space crisply)
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.34, H * 0.44, Math.min(W, H) * 0.38, W * 0.50, H * 0.50, Math.hypot(W, H) * 0.66);
  vig.addColorStop(0.00, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.76, 'rgba(84, 68, 48, 0.09)');
  vig.addColorStop(1.00, 'rgba(56, 44, 30, 0.28)');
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
    ? `n12_12_alabaster_bronze_louvers_f${args.still}.png`
    : 'Luxury warm alabaster bronze gold diagonal relief sweep 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_12_alabaster_bronze_louvers_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_12_alabaster_bronze_louvers_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.66 - cw * 0.5);
    const cy = Math.round(height * 0.54 - ch * 0.5);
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
