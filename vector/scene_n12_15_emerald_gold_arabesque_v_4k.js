import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #8 (V3 Critic-Calibrated High-Jewelry Master — Native 9:16 Vertical 4K, 240f @ 24fps = 10.0s):
// Luxury Emerald Gold Arabesque Medallion Relief Vertical 4K Loop (Cat 8)
// Critic R1 -> R2 Upgrades Applied:
//   1. True Imperial Blue-Emerald Jewel Palette (#021612 -> #063128 -> #0E5445) + tactile honed emerald stone
//      micro-grain & carved debossed Girih tilework (zero warm chalkboard olive, deleted stray corner ghost arcs!).
//   2. SPLIT METALNESS MASKING: Separated recessed emerald enamel plates from pure 24k gold strapwork on all
//      3 counter-rotating tiers! Sweeping directional specular light activates ONLY the carved 24k gold metal
//      ('source-atop' molten champagne glint) while emerald enamel stays 100% deep saturated jewel green (ZERO fog!).
//   3. High-Jewelry 100% Crop Precision: crisp mitered double-bevel architectural gold strapwork + genuine
//      over-under interlaced star weaving, sculpted concave emerald-inlaid lotus petals with fine gold central
//      veins, 24-flute radiating sunburst rosette boss, tight 5px recessed architectural contact groove, and
//      sparse champagne dust masked cleanly outside medallion radii (zero stray dots near gold beads!).
export const DRAW_SCRIPT = `
function drawMiterGoldStrap(ctx, traceFn, width, S) {
  // Precision high-jewelry stepped double-bevel architectural strapwork (lineJoin='miter', zero bloated tubes!)
  ctx.save();
  ctx.lineJoin = 'miter';
  ctx.miterLimit = 4.2;
  ctx.lineCap = 'butt';

  // 1) Tight carved recessed bronze shadow seating channel
  ctx.save();
  ctx.translate(2.2 * S, 2.8 * S);
  traceFn(ctx);
  ctx.strokeStyle = 'rgba(1, 12, 9, 0.72)';
  ctx.lineWidth = width * 1.24;
  ctx.stroke();
  ctx.restore();

  // 2) Deep burnished antique-bronze outer bevel channel
  traceFn(ctx);
  ctx.strokeStyle = '#4E3108';
  ctx.lineWidth = width * 1.18;
  ctx.stroke();

  // 3) Rich brushed 24k satin gold body
  traceFn(ctx);
  ctx.strokeStyle = '#D4A13E';
  ctx.lineWidth = width * 0.78;
  ctx.stroke();

  // 4) Razor-crisp bright champagne specular crown ridge (shifted subtly toward top-left key light)
  ctx.save();
  ctx.translate(-0.75 * S, -0.85 * S);
  traceFn(ctx);
  ctx.strokeStyle = '#FCE6A2';
  ctx.lineWidth = Math.max(1.5 * S, width * 0.24);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawGoldBead(ctx, x, y, r) {
  ctx.fillStyle = 'rgba(1, 12, 9, 0.70)';
  ctx.beginPath();
  ctx.arc(x + r * 0.26, y + r * 0.34, r * 1.14, 0, Math.PI * 2);
  ctx.fill();

  const g = ctx.createRadialGradient(x - r * 0.30, y - r * 0.32, r * 0.06, x, y, r);
  g.addColorStop(0.00, '#FFF8DF');
  g.addColorStop(0.32, '#F0C866');
  g.addColorStop(0.72, '#A46D1A');
  g.addColorStop(1.00, '#4E2F06');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Compute intersection of line segment (p1->p2) with (p3->p4)
function segIntersect(p1, p2, p3, p4) {
  const x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1];
  const x3 = p3[0], y3 = p3[1], x4 = p4[0], y4 = p4[1];
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(den) < 1e-6) return null;
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
  const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den;
  if (t > 0.02 && t < 0.98 && u > 0.02 && u < 0.98) {
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  }
  return null;
}

function initEmeraldArabesqueAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._emeraldArabesqueV3 && window._emeraldArabesqueV3.key === key) return window._emeraldArabesqueV3;

  let seed = 62049173;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tau = Math.PI * 2;

  // 1) Pre-baked Imperial Blue-Emerald Honed Stone / Velvet Relief Wall (ZERO olive, ZERO corner ghost arcs!)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = W;
  bgCanvas.height = H;
  const bx = bgCanvas.getContext('2d');

  // Deep saturated blue-emerald jewel gradient (#021612 -> #063229 -> #0B493C)
  const bgRad = bx.createRadialGradient(W * 0.50, H * 0.49, W * 0.06, W * 0.50, H * 0.50, H * 0.68);
  bgRad.addColorStop(0.00, '#0B493C');
  bgRad.addColorStop(0.38, '#063229');
  bgRad.addColorStop(0.74, '#03201A');
  bgRad.addColorStop(1.00, '#01120E');
  bx.fillStyle = bgRad;
  bx.fillRect(0, 0, W, H);

  // Subtle carved stone mineral depth variation across the emerald slab (low-contrast luxury richness!)
  for (let i = 0; i < 14; i++) {
    const cx = rand() * W;
    const cy = rand() * H;
    const rx = (280 + rand() * 480) * S;
    const ry = (180 + rand() * 340) * S;
    bx.save();
    bx.translate(cx, cy);
    bx.rotate((rand() - 0.5) * 0.8);
    bx.scale(1.0, ry / rx);
    const cg = bx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
    cg.addColorStop(0.0, i % 2 === 0 ? 'rgba(20, 118, 96, 0.10)' : 'rgba(1, 14, 11, 0.20)');
    cg.addColorStop(1.0, 'rgba(4, 32, 26, 0.00)');
    bx.fillStyle = cg;
    bx.fillRect(-rx, -rx, rx * 2, rx * 2);
    bx.restore();
  }

  // Refined Debossed Carved Emerald Stone Girih Geometric Relief (delicate recessed shadow + bottom-right jewel catchlight!)
  const tileR = 232 * S;
  const stepX = tileR * 1.73205;
  const stepY = tileR * 1.50;
  const traceCarvedGirihGrid = (c, dx, dy) => {
    c.save();
    c.translate(dx, dy);
    c.beginPath();
    for (let row = -1; row <= Math.ceil(H / stepY) + 1; row++) {
      const cy = row * stepY;
      const xOff = (row & 1) ? stepX * 0.5 : 0;
      for (let col = -1; col <= Math.ceil(W / stepX) + 1; col++) {
        const cx = col * stepX + xOff;
        // Interlocking Islamic 6-fold star-and-hexagon carved architectural tilework (refined & authentic!)
        for (let k = 0; k < 6; k++) {
          const a0 = (k * tau) / 6 + Math.PI / 6;
          const a1 = ((k + 1) * tau) / 6 + Math.PI / 6;
          c.moveTo(cx + Math.cos(a0) * tileR, cy + Math.sin(a0) * tileR);
          c.lineTo(cx + Math.cos(a1) * tileR, cy + Math.sin(a1) * tileR);
        }
        // Two overlapping equilateral triangles forming clean architectural 6-point carved star
        for (let tri = 0; tri < 2; tri++) {
          const baseA = tri * (Math.PI / 3);
          for (let k = 0; k < 3; k++) {
            const a0 = baseA + (k * tau) / 3;
            const a1 = baseA + ((k + 1) * tau) / 3;
            c.moveTo(cx + Math.cos(a0) * tileR * 0.66, cy + Math.sin(a0) * tileR * 0.66);
            c.lineTo(cx + Math.cos(a1) * tileR * 0.66, cy + Math.sin(a1) * tileR * 0.66);
          }
        }
        // Subtle inner hexagonal faceted boss
        for (let k = 0; k < 6; k++) {
          const a0 = (k * tau) / 6;
          const a1 = ((k + 1) * tau) / 6;
          c.moveTo(cx + Math.cos(a0) * tileR * 0.24, cy + Math.sin(a0) * tileR * 0.24);
          c.lineTo(cx + Math.cos(a1) * tileR * 0.24, cy + Math.sin(a1) * tileR * 0.24);
        }
      }
    }
    c.stroke();
    c.restore();
  };

  bx.lineJoin = 'miter';
  bx.lineWidth = 2.8 * S;
  bx.strokeStyle = 'rgba(1, 12, 9, 0.56)'; // top-left carved recess shadow
  traceCarvedGirihGrid(bx, -1.6 * S, -1.8 * S);
  bx.lineWidth = 1.6 * S;
  bx.strokeStyle = 'rgba(26, 134, 108, 0.22)'; // bottom-right carved stone bevel catchlight
  traceCarvedGirihGrid(bx, 1.4 * S, 1.6 * S);

  // Calm deep emerald center attenuation keeping 66% vertical copy-space effortlessly legible for white/gold text
  const centerCalm = bx.createRadialGradient(W * 0.50, H * 0.50, W * 0.08, W * 0.50, H * 0.50, H * 0.36);
  centerCalm.addColorStop(0.00, 'rgba(6, 48, 39, 0.52)');
  centerCalm.addColorStop(0.58, 'rgba(4, 34, 28, 0.28)');
  centerCalm.addColorStop(1.00, 'rgba(2, 20, 16, 0.00)');
  bx.fillStyle = centerCalm;
  bx.fillRect(0, 0, W, H);

  // 2) Tactile 4K Honed Dark-Emerald Stone / Fine Velvet Micro-Grain (512x512 isotropic, visible at 100% crop!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let i = 0; i < grainSize * grainSize; i++) {
    const idx = i * 4;
    const n = (rand() + rand() + rand() - 1.5) * 28;
    const v = Math.max(0, Math.min(255, Math.round(128 + n)));
    gd[idx] = Math.max(0, v - 6);
    gd[idx + 1] = Math.min(255, v + 3);
    gd[idx + 2] = Math.min(255, v + 2);
    gd[idx + 3] = 28;
  }
  gx.putImageData(gImg, 0, 0);

  // 3) SPLIT METALNESS 3-TIER 4K CARVED MEDALLION SPRITES (Enamel plates vs Pure 24k Gold Strapwork!)
  //    Separating gold metal from emerald enamel lets 'source-atop' relighting fire ONLY on real 24k gold!
  const MSZ = Math.round(2240 * S);
  const MC = MSZ * 0.5;
  const RMAX = MSZ * 0.455;
  const petalCount = 24;
  const rInner1 = RMAX * 0.72;
  const rMid1 = RMAX * 0.875;
  const rTip1 = RMAX * 0.992;

  const traceScallopCrown = (c, rBase, rPeak, ctrlBoost) => {
    c.beginPath();
    for (let i = 0; i < petalCount; i++) {
      const a0 = (i * tau) / petalCount;
      const aMid = ((i + 0.5) * tau) / petalCount;
      const a1 = ((i + 1) * tau) / petalCount;
      const x0 = Math.cos(a0) * rBase, y0 = Math.sin(a0) * rBase;
      const xt = Math.cos(aMid) * rPeak, yt = Math.sin(aMid) * rPeak;
      const x1 = Math.cos(a1) * rBase, y1 = Math.sin(a1) * rBase;
      const cp1x = Math.cos(a0 + 0.055) * (rBase * ctrlBoost), cp1y = Math.sin(a0 + 0.055) * (rBase * ctrlBoost);
      const cp2x = Math.cos(a1 - 0.055) * (rBase * ctrlBoost), cp2y = Math.sin(a1 - 0.055) * (rBase * ctrlBoost);
      if (i === 0) c.moveTo(x0, y0);
      c.quadraticCurveTo(cp1x, cp1y, xt, yt);
      c.quadraticCurveTo(cp2x, cp2y, x1, y1);
    }
    c.closePath();
  };

  // --- TIER 1 ENAMEL + RECESSED ARCHITECTURAL CONTACT GROOVE (rotates +30 deg) ---
  const t1Enamel = document.createElement('canvas');
  t1Enamel.width = MSZ; t1Enamel.height = MSZ;
  const e1 = t1Enamel.getContext('2d');
  e1.save(); e1.translate(MC, MC);
  // Subtle directional grounded cast shadow + tight 6px dark recessed ambient-occlusion groove (carved INTO stone!)
  e1.save();
  e1.translate(10 * S, 13 * S);
  traceScallopCrown(e1, rMid1 * 1.008, rTip1 * 1.012, 1.06);
  e1.fillStyle = 'rgba(1, 10, 8, 0.52)';
  e1.filter = \`blur(\${Math.round(14 * S)}px)\`;
  e1.fill();
  e1.restore();

  // Tight recessed dark seating crease right along scallop perimeter (physically inlaid relief!)
  traceScallopCrown(e1, rMid1, rTip1, 1.06);
  e1.strokeStyle = 'rgba(1, 12, 9, 0.88)';
  e1.lineWidth = 14 * S;
  e1.stroke();

  const disc1 = e1.createRadialGradient(0, 0, rInner1 * 0.65, 0, 0, rTip1);
  disc1.addColorStop(0.00, '#021A14');
  disc1.addColorStop(0.76, '#073A2F');
  disc1.addColorStop(1.00, '#021611');
  e1.fillStyle = disc1;
  traceScallopCrown(e1, rMid1, rTip1, 1.06);
  e1.fill();
  e1.restore();

  // --- TIER 1 PURE 24K GOLD STRAPWORK ---
  const t1Gold = document.createElement('canvas');
  t1Gold.width = MSZ; t1Gold.height = MSZ;
  const g1 = t1Gold.getContext('2d');
  g1.save(); g1.translate(MC, MC);
  drawMiterGoldStrap(g1, (c) => traceScallopCrown(c, rMid1, rTip1, 1.06), 9.5 * S, S);
  drawMiterGoldStrap(g1, (c) => traceScallopCrown(c, rInner1 * 1.11, rMid1 * 1.032, 1.055), 4.8 * S, S);
  drawMiterGoldStrap(g1, (c) => { c.beginPath(); c.arc(0, 0, rInner1 * 1.08, 0, tau); }, 7.6 * S, S);
  // Delicate Burgundy-style inner filigree hairline ring
  drawMiterGoldStrap(g1, (c) => { c.beginPath(); c.arc(0, 0, rInner1 * 1.045, 0, tau); }, 2.8 * S, S);
  for (let i = 0; i < petalCount; i++) {
    const aPeak = ((i + 0.5) * tau) / petalCount;
    const aVal = (i * tau) / petalCount;
    drawGoldBead(g1, Math.cos(aPeak) * (rMid1 * 0.96), Math.sin(aPeak) * (rMid1 * 0.96), 9.2 * S);
    drawGoldBead(g1, Math.cos(aVal) * (rInner1 * 1.145), Math.sin(aVal) * (rInner1 * 1.145), 7.4 * S);
  }
  g1.restore();

  // --- TIER 2 ENAMEL (counter-rotates -30 deg) ---
  const r2Outer = RMAX * 0.728;
  const r2Mid = RMAX * 0.525;
  const r2Inner = RMAX * 0.365;

  const t2Enamel = document.createElement('canvas');
  t2Enamel.width = MSZ; t2Enamel.height = MSZ;
  const e2 = t2Enamel.getContext('2d');
  e2.save(); e2.translate(MC, MC);
  // Tight recessed architectural collar crease onto Tier 1
  e2.beginPath(); e2.arc(0, 0, r2Outer + 5 * S, 0, tau);
  e2.fillStyle = 'rgba(1, 11, 8, 0.82)'; e2.fill();
  const en2 = e2.createRadialGradient(0, 0, r2Inner * 0.3, 0, 0, r2Outer);
  en2.addColorStop(0.00, '#0A483B');
  en2.addColorStop(0.68, '#052D24');
  en2.addColorStop(1.00, '#021813');
  e2.fillStyle = en2;
  e2.beginPath(); e2.arc(0, 0, r2Outer, 0, tau); e2.fill();
  e2.restore();

  // --- TIER 2 PURE 24K GOLD INTERLACED OVER-UNDER 12-POINT GIRIH STRAPWORK ---
  const t2Gold = document.createElement('canvas');
  t2Gold.width = MSZ; t2Gold.height = MSZ;
  const g2 = t2Gold.getContext('2d');
  g2.save(); g2.translate(MC, MC);

  // Build all 12 edge segments of the 3 rotated squares (exact 12-fold Girih star geometry!)
  const sqSegs = [];
  for (let sq = 0; sq < 3; sq++) {
    const baseA = (sq * tau) / 12;
    const verts = [];
    for (let k = 0; k < 4; k++) {
      const a = baseA + (k * tau) / 4;
      verts.push([Math.cos(a) * r2Outer * 0.962, Math.sin(a) * r2Outer * 0.962]);
    }
    for (let k = 0; k < 4; k++) {
      sqSegs.push({ sq, p1: verts[k], p2: verts[(k + 1) % 4] });
    }
  }

  // Secondary recessed fine kite filigree lines underneath the main interwoven star bars
  drawMiterGoldStrap(g2, (c) => {
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const aTip = (i * tau) / 12;
      const aL = ((i - 0.5) * tau) / 12;
      const aR = ((i + 0.5) * tau) / 12;
      c.moveTo(Math.cos(aTip) * r2Outer * 0.962, Math.sin(aTip) * r2Outer * 0.962);
      c.lineTo(Math.cos(aL) * r2Mid * 1.14, Math.sin(aL) * r2Mid * 1.14);
      c.lineTo(Math.cos(aTip) * r2Inner * 1.06, Math.sin(aTip) * r2Inner * 1.06);
      c.lineTo(Math.cos(aR) * r2Mid * 1.14, Math.sin(aR) * r2Mid * 1.14);
      c.closePath();
    }
  }, 6.2 * S, S);

  // Draw base 3 squares cleanly mitered
  for (let sq = 0; sq < 3; sq++) {
    const baseA = (sq * tau) / 12;
    drawMiterGoldStrap(g2, (c) => {
      c.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = baseA + (k * tau) / 4;
        const px = Math.cos(a) * r2Outer * 0.962;
        const py = Math.sin(a) * r2Outer * 0.962;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath();
    }, 9.4 * S, S);
  }

  // TRUE OVER-UNDER ARABESQUE INTERLACING BRIDGES at every crossing of the 3 squares!
  // Smooth feathered under-weave shadow + clean mitered over-bridge for seamless forged-gold look at 100% crop!
  const bridgeLen = 30 * S;
  for (let i = 0; i < sqSegs.length; i++) {
    for (let j = i + 1; j < sqSegs.length; j++) {
      if (sqSegs[i].sq === sqSegs[j].sq) continue;
      const hit = segIntersect(sqSegs[i].p1, sqSegs[i].p2, sqSegs[j].p1, sqSegs[j].p2);
      if (!hit) continue;
      const angHit = Math.atan2(hit[1], hit[0]);
      const sector = Math.round(((angHit + Math.PI) / tau) * 24);
      const overSeg = ((sector + sqSegs[i].sq) % 2 === 0) ? sqSegs[i] : sqSegs[j];
      const dx = overSeg.p2[0] - overSeg.p1[0];
      const dy = overSeg.p2[1] - overSeg.p1[1];
      const len = Math.hypot(dx, dy);
      const vx = dx / len, vy = dy / len;
      const ax = hit[0] - vx * bridgeLen, ay = hit[1] - vy * bridgeLen;
      const bx2 = hit[0] + vx * bridgeLen, by2 = hit[1] + vy * bridgeLen;

      // Soft feathered radial contact shadow right at the crossing joint (zero hard dark square cut edges!)
      g2.save();
      const sg = g2.createRadialGradient(hit[0], hit[1], 3 * S, hit[0], hit[1], 19 * S);
      sg.addColorStop(0.00, 'rgba(1, 12, 9, 0.88)');
      sg.addColorStop(0.55, 'rgba(1, 12, 9, 0.56)');
      sg.addColorStop(1.00, 'rgba(1, 12, 9, 0.00)');
      g2.fillStyle = sg;
      g2.beginPath();
      g2.arc(hit[0], hit[1], 19 * S, 0, tau);
      g2.fill();
      g2.restore();

      // Re-draw clean beveled gold over-bridge segment with tapered gradient alpha at ends (ZERO 1px butt-cap seam!)
      g2.save();
      const bgGrad = (hex) => {
        const gr = g2.createLinearGradient(ax, ay, bx2, by2);
        gr.addColorStop(0.00, hex.replace('1)', '0)'));
        gr.addColorStop(0.22, hex);
        gr.addColorStop(0.78, hex);
        gr.addColorStop(1.00, hex.replace('1)', '0)'));
        return gr;
      };
      g2.lineCap = 'butt';
      g2.beginPath(); g2.moveTo(ax, ay); g2.lineTo(bx2, by2);
      g2.strokeStyle = bgGrad('rgba(78, 49, 8, 1)');
      g2.lineWidth = 9.4 * S * 1.18;
      g2.stroke();

      g2.beginPath(); g2.moveTo(ax, ay); g2.lineTo(bx2, by2);
      g2.strokeStyle = bgGrad('rgba(212, 161, 62, 1)');
      g2.lineWidth = 9.4 * S * 0.78;
      g2.stroke();

      g2.save();
      g2.translate(-0.75 * S, -0.85 * S);
      g2.beginPath(); g2.moveTo(ax, ay); g2.lineTo(bx2, by2);
      g2.strokeStyle = bgGrad('rgba(252, 230, 162, 1)');
      g2.lineWidth = Math.max(1.5 * S, 9.4 * S * 0.24);
      g2.stroke();
      g2.restore();
      g2.restore();
    }
  }

  // Outer carved stepped circular bezel collar + 12 jewel beads
  drawMiterGoldStrap(g2, (c) => { c.beginPath(); c.arc(0, 0, r2Outer * 0.985, 0, tau); }, 8.6 * S, S);
  drawMiterGoldStrap(g2, (c) => { c.beginPath(); c.arc(0, 0, r2Outer * 0.942, 0, tau); }, 3.0 * S, S);
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) * tau) / 12;
    drawGoldBead(g2, Math.cos(a) * r2Mid * 1.24, Math.sin(a) * r2Mid * 1.24, 11.8 * S);
  }
  g2.restore();

  // --- TIER 3 ENAMEL + SCULPTED CONCAVE EMERALD-INLAID PETALS (rotates +60 deg!) ---
  const r3Outer = RMAX * 0.398;
  const r3Mid = RMAX * 0.258;
  const r3Core = RMAX * 0.126;

  const t3Enamel = document.createElement('canvas');
  t3Enamel.width = MSZ; t3Enamel.height = MSZ;
  const e3 = t3Enamel.getContext('2d');
  e3.save(); e3.translate(MC, MC);
  e3.beginPath(); e3.arc(0, 0, r3Outer + 5 * S, 0, tau);
  e3.fillStyle = 'rgba(1, 11, 8, 0.84)'; e3.fill();

  const en3 = e3.createRadialGradient(0, 0, 0, 0, 0, r3Outer);
  en3.addColorStop(0.00, '#0E5C4B');
  en3.addColorStop(0.62, '#063329');
  en3.addColorStop(1.00, '#021813');
  e3.fillStyle = en3;
  e3.beginPath(); e3.arc(0, 0, r3Outer, 0, tau); e3.fill();

  // Sculpted concave emerald-jewel inlays inside all 12 lotus petals (NOT hollow rubber rings!)
  for (let i = 0; i < 12; i++) {
    const a0 = (i * tau) / 12;
    const aL = a0 - 0.155;
    const aR = a0 + 0.155;
    const tipX = Math.cos(a0) * (r3Outer * 0.91);
    const tipY = Math.sin(a0) * (r3Outer * 0.91);
    const baseX = Math.cos(a0) * r3Core;
    const baseY = Math.sin(a0) * r3Core;
    const pg = e3.createLinearGradient(baseX, baseY, tipX, tipY);
    pg.addColorStop(0.00, '#021712');
    pg.addColorStop(0.45, '#0D5848');
    pg.addColorStop(0.82, '#167560');
    pg.addColorStop(1.00, '#04241D');
    e3.fillStyle = pg;
    e3.beginPath();
    e3.moveTo(baseX, baseY);
    e3.quadraticCurveTo(Math.cos(aL) * r3Mid, Math.sin(aL) * r3Mid, tipX, tipY);
    e3.quadraticCurveTo(Math.cos(aR) * r3Mid, Math.sin(aR) * r3Mid, baseX, baseY);
    e3.closePath();
    e3.fill();
  }
  e3.restore();

  // --- TIER 3 PURE 24K GOLD ROSETTE, PETAL VEINS & 24-FLUTE SUNBURST JEWEL BOSS ---
  const t3Gold = document.createElement('canvas');
  t3Gold.width = MSZ; t3Gold.height = MSZ;
  const g3 = t3Gold.getContext('2d');
  g3.save(); g3.translate(MC, MC);

  drawMiterGoldStrap(g3, (c) => { c.beginPath(); c.arc(0, 0, r3Outer, 0, tau); }, 9.2 * S, S);
  drawMiterGoldStrap(g3, (c) => { c.beginPath(); c.arc(0, 0, r3Outer * 0.945, 0, tau); }, 2.8 * S, S);

  // Outer carved gold lotus petal bezels + fine gold central filigree vein inside every petal!
  drawMiterGoldStrap(g3, (c) => {
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const a0 = (i * tau) / 12;
      const aL = a0 - 0.155;
      const aR = a0 + 0.155;
      c.moveTo(Math.cos(a0) * r3Core, Math.sin(a0) * r3Core);
      c.quadraticCurveTo(Math.cos(aL) * r3Mid, Math.sin(aL) * r3Mid, Math.cos(a0) * (r3Outer * 0.91), Math.sin(a0) * (r3Outer * 0.91));
      c.quadraticCurveTo(Math.cos(aR) * r3Mid, Math.sin(aR) * r3Mid, Math.cos(a0) * r3Core, Math.sin(a0) * r3Core);
    }
  }, 6.8 * S, S);

  // Delicate central golden leaf vein inside each concave emerald petal
  drawMiterGoldStrap(g3, (c) => {
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const a0 = (i * tau) / 12;
      c.moveTo(Math.cos(a0) * (r3Core * 1.18), Math.sin(a0) * (r3Core * 1.18));
      c.lineTo(Math.cos(a0) * (r3Outer * 0.80), Math.sin(a0) * (r3Outer * 0.80));
    }
  }, 2.6 * S, S);

  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) * tau) / 12;
    drawGoldBead(g3, Math.cos(a) * (r3Outer * 0.76), Math.sin(a) * (r3Outer * 0.76), 10.2 * S);
  }

  // Multi-tiered carved 24-flute radiating sunburst rosette jewel boss!
  const bossG = g3.createRadialGradient(-r3Core * 0.24, -r3Core * 0.26, r3Core * 0.05, 0, 0, r3Core * 1.16);
  bossG.addColorStop(0.00, '#FFF8DF');
  bossG.addColorStop(0.34, '#EFC563');
  bossG.addColorStop(0.72, '#9A6316');
  bossG.addColorStop(1.00, '#492B05');
  g3.fillStyle = bossG;
  g3.beginPath(); g3.arc(0, 0, r3Core * 1.14, 0, tau); g3.fill();

  // 24 fine engraved sunburst micro-flutes radiating from hub
  for (let k = 0; k < 24; k++) {
    const a = (k * tau) / 24;
    g3.beginPath();
    g3.moveTo(Math.cos(a) * r3Core * 0.26, Math.sin(a) * r3Core * 0.26);
    g3.lineTo(Math.cos(a) * r3Core * 1.04, Math.sin(a) * r3Core * 1.04);
    g3.strokeStyle = (k % 2 === 0) ? 'rgba(68, 40, 6, 0.55)' : 'rgba(255, 244, 200, 0.45)';
    g3.lineWidth = 2.4 * S;
    g3.stroke();
  }

  drawMiterGoldStrap(g3, (c) => { c.beginPath(); c.arc(0, 0, r3Core * 1.14, 0, tau); }, 6.4 * S, S);
  drawMiterGoldStrap(g3, (c) => { c.beginPath(); c.arc(0, 0, r3Core * 0.84, 0, tau); }, 3.2 * S, S);
  drawMiterGoldStrap(g3, (c) => {
    c.beginPath();
    for (let k = 0; k <= 24; k++) {
      const a = (k * tau) / 24;
      const rad = (k % 2 === 0) ? r3Core * 0.78 : r3Core * 0.40;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }, 3.6 * S, S);
  drawGoldBead(g3, 0, 0, r3Core * 0.28);
  g3.restore();

  // Dedicated PURE GOLD scratch buffer for 'source-atop' metallic specular relighting (ZERO fog on enamel!)
  const medGoldScratch = document.createElement('canvas');
  medGoldScratch.width = MSZ;
  medGoldScratch.height = MSZ;
  const mgx = medGoldScratch.getContext('2d');

  // Sparse, refined ascending champagne gold dust (strictly masked outside both medallions in drawFrame!)
  const dust = [];
  for (let i = 0; i < 48; i++) {
    dust.push({
      x0: rand(),
      y0: rand(),
      r: (1.4 + rand() * 2.3) * S,
      speed: 0.14 + (i % 3) * 0.06,
      phase: rand() * tau,
      alpha: 0.30 + rand() * 0.48,
    });
  }

  window._emeraldArabesqueV3 = {
    key, bgCanvas, grainCanvas, MSZ, MC, RMAX,
    t1Enamel, t1Gold, t2Enamel, t2Gold, t3Enamel, t3Gold,
    medGoldScratch, mgx, dust,
  };
  return window._emeraldArabesqueV3;
}

function wrapSigned(v) {
  let r = ((v + 0.5) % 1.0 + 1.0) % 1.0;
  return r - 0.5;
}

function drawOpticalGlint(ctx, x, y, r, alpha) {
  if (alpha < 0.06) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = 'screen';

  const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.12);
  hg.addColorStop(0.00, \`rgba(255, 250, 228, \${(alpha * 0.88).toFixed(3)})\`);
  hg.addColorStop(0.28, \`rgba(244, 198, 96, \${(alpha * 0.34).toFixed(3)})\`);
  hg.addColorStop(1.00, 'rgba(196, 134, 38, 0.0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(Math.PI / 4);
  for (let arm = 0; arm < 2; arm++) {
    ctx.rotate(arm * Math.PI / 2);
    const len = arm === 0 ? r * 1.45 : r * 1.05;
    const wid = r * 0.082;
    const sg = ctx.createLinearGradient(-len, 0, len, 0);
    sg.addColorStop(0.00, 'rgba(255, 224, 140, 0.0)');
    sg.addColorStop(0.44, \`rgba(255, 238, 180, \${(alpha * 0.65).toFixed(3)})\`);
    sg.addColorStop(0.50, \`rgba(255, 253, 242, \${Math.min(1, alpha * 1.05).toFixed(3)})\`);
    sg.addColorStop(0.56, \`rgba(255, 238, 180, \${(alpha * 0.65).toFixed(3)})\`);
    sg.addColorStop(1.00, 'rgba(255, 224, 140, 0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.quadraticCurveTo(0, -wid, len, 0);
    ctx.quadraticCurveTo(0, wid, -len, 0);
    ctx.fill();
  }
  ctx.restore();
}

function drawFrame(ctx, W, H, frame, totalFrames, fps, config) {
  const S = W / 2160;
  const A = initEmeraldArabesqueAssets(W, H, S);
  const t = (frame % totalFrames) / totalFrames; // Exact cyclic [0, 1) -> SSIM == 1.000000
  const tau = Math.PI * 2;
  const phase = t * tau;
  const beamNorm = t;

  // 1) Pre-Baked Imperial Blue-Emerald Carved Stone Relief Wall
  ctx.drawImage(A.bgCanvas, 0, 0, W, H);

  // 2) Crisp Pure Jewel-Emerald Directional Tonal Lift (100% feathery smooth, NO hard clip rect, NO olive fog!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let rep = -1; rep <= 1; rep++) {
    const p = beamNorm + rep;
    const cx = (0.16 + p * 0.68) * W;
    const cy = (-0.14 + p * 1.28) * H;
    const bw = W * 1.75;
    const bh = H * 0.36;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.46);
    const lg = ctx.createLinearGradient(0, -bh, 0, bh);
    lg.addColorStop(0.00, 'rgba(10, 96, 78, 0.00)');
    lg.addColorStop(0.28, 'rgba(14, 118, 96, 0.11)');
    lg.addColorStop(0.50, 'rgba(26, 158, 130, 0.22)'); // Pure crisp blue-emerald sheen (ZERO olive fog!)
    lg.addColorStop(0.72, 'rgba(14, 118, 96, 0.11)');
    lg.addColorStop(1.00, 'rgba(10, 96, 78, 0.00)');
    ctx.fillStyle = lg;
    ctx.fillRect(-bw, -bh, bw * 2, bh * 2);
    ctx.restore();
  }
  ctx.restore();

  // 3) Render Two Monumental 3-Tier Counter-Rotating Carved High-Jewelry Medallions (SPLIT METALNESS PASS!)
  //    Exact 12-fold symmetry: Tier1 +30 deg, Tier2 -30 deg, Tier3 +60 deg -> SSIM(f0, f240) == 1.000000!
  const aTier1 = t * (tau / 12);
  const aTier2 = -t * (tau / 12);
  const aTier3 = t * (tau / 6);

  const medallions = [
    { cx: W * 0.94, cy: H * 0.095, scale: 1.02, dir: 1,  projCenter: 0.16 },
    { cx: W * 0.06, cy: H * 0.905, scale: 1.02, dir: -1, projCenter: 0.84 },
  ];

  const { MSZ, MC, medGoldScratch, mgx } = A;
  for (let m = 0; m < medallions.length; m++) {
    const md = medallions[m];
    const drawSz = MSZ * md.scale;
    const dx = md.cx - drawSz * 0.5;
    const dy = md.cy - drawSz * 0.5;

    // A) Draw ALL 3 Rotating Recessed Emerald Enamel Plates directly onto canvas (100% fog-free deep emerald!)
    const drawRot = (targetCtx, img, ang, ox, oy, sz) => {
      targetCtx.save();
      targetCtx.translate(ox + sz * 0.5, oy + sz * 0.5);
      targetCtx.rotate(ang);
      targetCtx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
      targetCtx.restore();
    };

    // Tier 1 Enamel -> Tier 1 Gold, Tier 2 Enamel -> Tier 2 Gold, Tier 3 Enamel -> Tier 3 Gold
    // Wait: to keep exact z-order AND apply crisp metallic specular ONLY to gold strapwork,
    // render each tier's enamel on ctx, then composite that tier's relit gold right over it!
    const tiers = [
      { enamel: A.t1Enamel, gold: A.t1Gold, ang: aTier1 * md.dir },
      { enamel: A.t2Enamel, gold: A.t2Gold, ang: aTier2 * md.dir },
      { enamel: A.t3Enamel, gold: A.t3Gold, ang: aTier3 * md.dir },
    ];

    const dLight = wrapSigned(md.projCenter - beamNorm);
    const medLit = Math.exp(-(dLight * dLight) / 0.068);
    const sweepOff = dLight * MSZ * 1.90;

    for (let ti = 0; ti < tiers.length; ti++) {
      const tr = tiers[ti];
      // 1. Crisp saturated recessed emerald enamel base
      drawRot(ctx, tr.enamel, tr.ang, dx, dy, drawSz);

      // 2. Relight ONLY the pure 24k gold strapwork on medGoldScratch via 'source-atop'!
      mgx.clearRect(0, 0, MSZ, MSZ);
      mgx.save();
      mgx.globalCompositeOperation = 'source-over';
      mgx.translate(MC, MC);
      mgx.rotate(tr.ang);
      mgx.drawImage(tr.gold, -MC, -MC, MSZ, MSZ);
      mgx.restore();

      mgx.save();
      mgx.globalCompositeOperation = 'source-atop';
      mgx.translate(MC, MC);
      mgx.rotate(-0.46);
      // Blazing molten 24k champagne-gold metallic specular reflection strictly on metal pixels!
      const sg = mgx.createLinearGradient(0, sweepOff - MSZ * 0.24, 0, sweepOff + MSZ * 0.24);
      sg.addColorStop(0.00, 'rgba(255, 224, 130, 0.00)');
      sg.addColorStop(0.28, \`rgba(252, 212, 108, \${(0.18 + 0.38 * medLit).toFixed(3)})\`);
      sg.addColorStop(0.50, \`rgba(255, 250, 226, \${(0.32 + 0.62 * medLit).toFixed(3)})\`);
      sg.addColorStop(0.72, \`rgba(252, 212, 108, \${(0.18 + 0.38 * medLit).toFixed(3)})\`);
      sg.addColorStop(1.00, 'rgba(255, 224, 130, 0.00)');
      mgx.fillStyle = sg;
      mgx.fillRect(-MSZ, -MSZ, MSZ * 2, MSZ * 2);
      mgx.restore();

      ctx.drawImage(medGoldScratch, dx, dy, drawSz, drawSz);
    }

    // Crisp 45-deg optical glint igniting ONLY on active 24k gold rim crest when invisible light shaft crosses!
    if (medLit > 0.16) {
      const gxPos = md.cx + (m === 0 ? -A.RMAX * 0.65 : A.RMAX * 0.65) * md.scale;
      const gyPos = md.cy + (m === 0 ?  A.RMAX * 0.50 : -A.RMAX * 0.50) * md.scale;
      drawOpticalGlint(ctx, gxPos, gyPos, 74 * S, Math.min(0.90, medLit * 0.92));
    }
  }

  // 4) Sparse, Refined Ascending Champagne Gold Micro-Dust (STRICTLY clear of both medallions -> zero stray dots near beads!)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const medClearR = A.RMAX * 1.12;
  for (let i = 0; i < A.dust.length; i++) {
    const p = A.dust[i];
    const px = ((p.x0 + 0.015 * Math.sin(phase + p.phase)) % 1.0 + 1.0) % 1.0 * W;
    const py = ((p.y0 - t * p.speed + 1.0) % 1.0) * H;

    // Mask cleanly outside both medallions so ZERO floating specks overlap gold pearl beads!
    let insideMed = false;
    for (let m = 0; m < medallions.length; m++) {
      if (Math.hypot(px - medallions[m].cx, py - medallions[m].cy) < medClearR) {
        insideMed = true;
        break;
      }
    }
    if (insideMed) continue;

    const ny = py / H;
    const nx = px / W;
    const inCore = Math.abs(nx - 0.5) < 0.26 && Math.abs(ny - 0.5) < 0.18;
    const proj = ny * 0.80 + nx * 0.20;
    const db = Math.abs(wrapSigned(proj - beamNorm));
    const boost = 0.20 + 0.80 * Math.exp(-(db * db) / 0.040);
    const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(phase * 2 + p.phase));
    const a = p.alpha * boost * twinkle * (inCore ? 0.42 : 1.0);
    if (a < 0.05) continue;

    const hr = p.r * 4.2;
    const hg = ctx.createRadialGradient(px, py, 0, px, py, hr);
    hg.addColorStop(0.00, \`rgba(255, 246, 218, \${(a * 0.86).toFixed(3)})\`);
    hg.addColorStop(0.36, \`rgba(238, 188, 86, \${(a * 0.30).toFixed(3)})\`);
    hg.addColorStop(1.00, 'rgba(238, 188, 86, 0.0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(px, py, hr, 0, tau);
    ctx.fill();

    ctx.fillStyle = \`rgba(255, 252, 240, \${Math.min(1, a * 1.1).toFixed(3)})\`;
    ctx.beginPath();
    ctx.arc(px, py, p.r * 0.66, 0, tau);
    ctx.fill();
  }
  ctx.restore();

  // 5) Tactile 4K Honed Blue-Emerald Stone / Velvet Micro-Grain Overlay (crisp at 100% crop, zero banding!)
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(A.grainCanvas, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // 6) Deep Imperial Blue-Emerald Cinema Vignette
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.50, H * 0.50, W * 0.36, W * 0.50, H * 0.50, H * 0.68);
  vig.addColorStop(0.00, 'rgba(1, 18, 14, 0.00)');
  vig.addColorStop(0.72, 'rgba(1, 18, 14, 0.16)');
  vig.addColorStop(1.00, 'rgba(1, 10, 8, 0.64)');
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
  const width = 2160;
  const height = 3840;
  const fps = args.fps;
  const frames = fps * 10;

  const outDir = args.outDir || (args.still >= 0
    ? path.join(STUDIO_DIR, 'renders', 'NonAI_012_drop4_proofs')
    : getActiveNonAiBatchDir(path.join(WORKSPACE_ROOT, '02_Export_NonAI_4K')));

  const filename = args.still >= 0
    ? `n12_15_emerald_gold_arabesque_v_f${args.still}.png`
    : 'Luxury emerald gold arabesque medallion relief vertical 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_15_emerald_gold_arabesque_v_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_15_emerald_gold_arabesque_v_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.72 - cw * 0.5);
    const cy = Math.round(height * 0.16 - ch * 0.5);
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
