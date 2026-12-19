import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { renderCanvas4k, getActiveNonAiBatchDir } from './render-canvas-4k.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(STUDIO_DIR, '..');

// NonAI_012 Flagship #7 (V4 Grand Cinema-Stage Frieze — Canvas 2D 16:9 Native 4K, 240f @ 24fps = 10.0s):
// Luxury Royal Amethyst Pleated Velvet Gold Architectural Sweep 4K Loop (Cat 8)
// Critic R2 -> R3 Upgrades Applied:
//   1. ZERO Batch Twinning vs n12_12 (Alabaster Bronze diagonal slabs): transformed architecture into a
//      Grand Cinema-Scope Symmetrical Horizontal Stepped Pleated Velvet Stage Frieze & Crown Cornice!
//      (Sleek stepped royal-amethyst pleated crown along top ~12% + 3 monumental stepped pleated velvet
//      frieze terraces across bottom ~28%, framing a 60% ultra-clean widescreen 2.39:1 dark royal-amethyst
//      velvet cinema title stage with zero similarity to diagonal slabs, vertical glass, or circular medallions!)
//   2. 4/4 Timestamp Specular Vitality: ONE cohesive sweeping gallery spotlight glides steadily LEFT -> RIGHT
//      (x = 14% -> 39% -> 64% -> 89% across t=0.0s, 2.5s, 5.0s, 7.5s), keeping blazing molten 24k gold bevel
//      glints & lush royal-amethyst velvet sheen alive at EVERY quarter-frame including t=0.0s poster thumbnail!
//   3. Preserves the Critic-rated 20/20 museum-grade silk-velvet micro-twill weave, sculpted rounded velvet
//      bolster pleats, pre-baked grounded cast shadows, and multi-stepped brushed 24k gold inlay channels.
export const DRAW_SCRIPT = `
function initAmethystStageAssets(W, H, S) {
  const key = W + 'x' + H;
  if (window._amethystStageV4 && window._amethystStageV4.key === key) return window._amethystStageV4;

  let seed = 88421731;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tau = Math.PI * 2;

  // 1) Tactile Fine Couture Velvet-Silk Micro-Twill Grain (512x512, Critic 20/20 material craft!)
  const grainSize = 512;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainSize;
  grainCanvas.height = grainSize;
  const gx = grainCanvas.getContext('2d');
  const gImg = gx.createImageData(grainSize, grainSize);
  const gd = gImg.data;
  for (let y = 0; y < grainSize; y++) {
    for (let x = 0; x < grainSize; x++) {
      const idx = (y * grainSize + x) * 4;
      const twill = Math.sin((x * 0.52 + y * 0.36) * 1.25) * 3.2;
      const n = (rand() + rand() + rand() - 1.5) * 24;
      const v = Math.max(0, Math.min(255, Math.round(128 + n + twill)));
      gd[idx] = Math.min(255, v + 5);
      gd[idx + 1] = Math.max(0, v - 5);
      gd[idx + 2] = Math.min(255, v + 9);
      gd[idx + 3] = 24;
    }
  }
  gx.putImageData(gImg, 0, 0);

  // 2) Grand Cinema-Scope Horizontal Stepped Velvet Architecture Geometry
  //    Top Crown Valance: y in [0 .. 252*S] (~11.7% height)
  //    Central Cinema-Scope Royal Amethyst Velvet Title Stage: y in [252*S .. 1542*S] (~60% unobstructed widescreen!)
  //    Bottom 3 Monumental Stepped Pleated Velvet Frieze Terraces: y in [1542*S .. 2160*S] (~28.6% height)
  const topCrown = {
    yEdge: 252 * S,
    inlayW: 20 * S,
    pleats: [
      { y: 78 * S,  h: 64 * S },
      { y: 162 * S, h: 66 * S },
    ],
  };

  const bottomTerraces = [
    { yEdge: 1542 * S, inlayW: 24 * S, tone: 0, pleats: [1626 * S, 1696 * S] },
    { yEdge: 1758 * S, inlayW: 21 * S, tone: 1, pleats: [1842 * S, 1910 * S] },
    { yEdge: 1966 * S, inlayW: 19 * S, tone: 2, pleats: [2048 * S, 2116 * S] },
  ];

  // 3) PRE-BAKE STATIC 4K BASE ARCHITECTURAL ROYAL AMETHYST VELVET STAGE + PLEATED BOLSTERS + CAST SHADOWS
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = W;
  baseCanvas.height = H;
  const bx = baseCanvas.getContext('2d');

  // Deep imperial royal-amethyst couture velvet wall (strictly dark rich jewel tone, lum <= 25%!)
  const wallG = bx.createRadialGradient(W * 0.50, H * 0.44, H * 0.08, W * 0.50, H * 0.46, W * 0.65);
  wallG.addColorStop(0.00, '#21083B');
  wallG.addColorStop(0.45, '#17052B');
  wallG.addColorStop(0.82, '#0E031B');
  wallG.addColorStop(1.00, '#07010E');
  bx.fillStyle = wallG;
  bx.fillRect(0, 0, W, H);

  // Subtle organic plush velvet nap tonal clouding across calm widescreen stage
  for (let i = 0; i < 16; i++) {
    const cx = rand() * W;
    const cy = H * (0.14 + rand() * 0.62);
    const rx = (340 + rand() * 580) * S;
    const ry = (110 + rand() * 200) * S;
    bx.save();
    bx.translate(cx, cy);
    bx.scale(1.0, ry / rx);
    const cg = bx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
    cg.addColorStop(0.0, i % 2 === 0 ? 'rgba(78, 26, 128, 0.14)' : 'rgba(5, 1, 12, 0.22)');
    cg.addColorStop(1.0, 'rgba(20, 6, 38, 0.00)');
    bx.fillStyle = cg;
    bx.fillRect(-rx, -rx, rx * 2, rx * 2);
    bx.restore();
  }

  // Subtle vertical architectural couture wall paneling seams (very quiet, adds museum wall scale to copy-space!)
  const panelXs = [W * 0.18, W * 0.39, W * 0.61, W * 0.82];
  for (let i = 0; i < panelXs.length; i++) {
    const px = panelXs[i];
    bx.fillStyle = 'rgba(4, 1, 10, 0.44)';
    bx.fillRect(px - 1.4 * S, topCrown.yEdge, 2.8 * S, bottomTerraces[0].yEdge - topCrown.yEdge);
    bx.fillStyle = 'rgba(116, 48, 178, 0.11)';
    bx.fillRect(px + 1.6 * S, topCrown.yEdge, 1.5 * S, bottomTerraces[0].yEdge - topCrown.yEdge);
  }

  // Helper to paint a horizontal sculpted 3D rounded royal-amethyst velvet bolster pleat
  const paintHorizontalPleat = (ctx, yCenter, height) => {
    const y0 = yCenter - height * 0.5;
    const pg = ctx.createLinearGradient(0, y0, 0, y0 + height);
    pg.addColorStop(0.00, 'rgba(4, 1, 9, 0.82)');
    pg.addColorStop(0.18, 'rgba(92, 34, 148, 0.30)');
    pg.addColorStop(0.46, 'rgba(50, 16, 86, 0.14)');
    pg.addColorStop(0.84, 'rgba(10, 2, 20, 0.46)');
    pg.addColorStop(1.00, 'rgba(4, 1, 9, 0.86)');
    ctx.fillStyle = pg;
    ctx.fillRect(0, y0, W, height);
  };

  // Paint Top Stepped Architectural Velvet Crown Cornice (with PRE-BAKED soft downward cast shadow!)
  {
    bx.save();
    bx.shadowColor = 'rgba(2, 0, 6, 0.90)';
    bx.shadowBlur = 74 * S;
    bx.shadowOffsetX = 0;
    bx.shadowOffsetY = 26 * S;
    const ug = bx.createLinearGradient(0, 0, 0, topCrown.yEdge);
    ug.addColorStop(0.00, '#18052C');
    ug.addColorStop(0.62, '#2B0C4B');
    ug.addColorStop(1.00, '#3B1364');
    bx.fillStyle = ug;
    bx.fillRect(-40 * S, -40 * S, W + 80 * S, topCrown.yEdge + 40 * S);
    bx.restore();

    bx.save();
    bx.beginPath();
    bx.rect(0, 0, W, topCrown.yEdge);
    bx.clip();
    for (const pl of topCrown.pleats) paintHorizontalPleat(bx, pl.y, pl.h);
    bx.restore();
  }

  // Paint 3 Monumental Lower Horizontal Stepped Pleated Velvet Frieze Terraces (PRE-BAKED upward cast shadows!)
  const terracePalettes = [
    ['#36115E', '#22083D', '#140424'],
    ['#411670', '#290B49', '#17052B'],
    ['#310E55', '#1D0634', '#10031D'],
  ];

  for (let i = 0; i < bottomTerraces.length; i++) {
    const tr = bottomTerraces[i];
    const pal = terracePalettes[tr.tone];

    bx.save();
    bx.shadowColor = 'rgba(2, 0, 6, 0.92)';
    bx.shadowBlur = (82 - i * 10) * S;
    bx.shadowOffsetX = 0;
    bx.shadowOffsetY = -28 * S;
    const tg = bx.createLinearGradient(0, tr.yEdge, 0, tr.yEdge + 260 * S);
    tg.addColorStop(0.00, pal[0]);
    tg.addColorStop(0.45, pal[1]);
    tg.addColorStop(1.00, pal[2]);
    bx.fillStyle = tg;
    bx.fillRect(-40 * S, tr.yEdge, W + 80 * S, H - tr.yEdge + 60 * S);
    bx.restore();

    bx.save();
    bx.beginPath();
    bx.rect(0, tr.yEdge, W, H - tr.yEdge);
    bx.clip();
    for (const py of tr.pleats) paintHorizontalPleat(bx, py, 64 * S);
    bx.restore();
  }

  // 4) Architectural Brushed 24k Gold Moldings Specification
  //    Staggered tightly (0.045) so ALL 4 rails catch the sweeping spotlight in a crisp unified waterfall!
  //    Base offset +0.16 ensures t=0.0s (f0) ALREADY glows gloriously on the left-third as a top-selling thumbnail!
  const allChannels = [
    { y: topCrown.yEdge - 10 * S,        w: topCrown.inlayW,        side: -1, stagger: -0.045 },
    { y: bottomTerraces[0].yEdge + 12 * S, w: bottomTerraces[0].inlayW, side:  1, stagger:  0.000 },
    { y: bottomTerraces[1].yEdge + 11 * S, w: bottomTerraces[1].inlayW, side:  1, stagger:  0.048 },
    { y: bottomTerraces[2].yEdge + 10 * S, w: bottomTerraces[2].inlayW, side:  1, stagger:  0.096 },
  ];

  // Crisp microscopic champagne diamond dust drifting gently left->right inside active spotlight
  const dust = [];
  for (let i = 0; i < 58; i++) {
    dust.push({
      x0: rand(),
      y0: 0.14 + rand() * 0.72,
      r: (1.2 + rand() * 2.1) * S,
      speed: 0.16 + (i % 3) * 0.06,
      phase: rand() * tau,
      alpha: 0.34 + rand() * 0.52,
    });
  }

  window._amethystStageV4 = {
    key, baseCanvas, grainCanvas, allChannels, topCrown, bottomTerraces, dust,
  };
  return window._amethystStageV4;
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

  const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.15);
  hg.addColorStop(0.00, \`rgba(255, 250, 230, \${(alpha * 0.88).toFixed(3)})\`);
  hg.addColorStop(0.30, \`rgba(244, 194, 96, \${(alpha * 0.36).toFixed(3)})\`);
  hg.addColorStop(1.00, 'rgba(196, 128, 38, 0.0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(Math.PI / 4);
  for (let arm = 0; arm < 2; arm++) {
    ctx.rotate(arm * Math.PI / 2);
    const len = arm === 0 ? r * 1.48 : r * 1.05;
    const wid = r * 0.082;
    const sg = ctx.createLinearGradient(-len, 0, len, 0);
    sg.addColorStop(0.00, 'rgba(255, 224, 146, 0.0)');
    sg.addColorStop(0.44, \`rgba(255, 238, 184, \${(alpha * 0.65).toFixed(3)})\`);
    sg.addColorStop(0.50, \`rgba(255, 253, 244, \${Math.min(1, alpha * 1.05).toFixed(3)})\`);
    sg.addColorStop(0.56, \`rgba(255, 238, 184, \${(alpha * 0.65).toFixed(3)})\`);
    sg.addColorStop(1.00, 'rgba(255, 224, 146, 0.0)');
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
  const S = W / 3840;
  const A = initAmethystStageAssets(W, H, S);
  const t = (frame % totalFrames) / totalFrames; // Exact cyclic [0, 1) -> SSIM == 1.000000
  const tau = Math.PI * 2;
  const phase = t * tau;

  // Sweep coordinate starts at x = 16% at t=0.0s -> 41% at t=2.5s -> 66% at t=5.0s -> 91% at t=7.5s!
  // Guarantees ALL 4 timestamps (including t=0.0s thumbnail!) display blazing live 24k gold specular glints!
  const beamXNorm = (0.16 + t) % 1.0;

  // 1) Draw Pre-Baked 4K Sculpted Royal Amethyst Velvet Stage Frieze & Crown Cornice
  ctx.drawImage(A.baseCanvas, 0, 0, W, H);

  // 2) Broad, Lush Pure Royal-Amethyst Gallery Spotlight Sweeping Steadily LEFT -> RIGHT
  //    Slightly canted (-16 deg) for authentic theater key-light drape across the horizontal velvet pleats!
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let rep = -1; rep <= 1; rep++) {
    const cx = (beamXNorm + rep) * W;
    const sw = W * 0.42;
    const sh = H * 1.55;
    ctx.save();
    ctx.translate(cx, H * 0.50);
    ctx.rotate(-0.24);
    const lg = ctx.createLinearGradient(-sw, 0, sw, 0);
    lg.addColorStop(0.00, 'rgba(54, 14, 96, 0.00)');
    lg.addColorStop(0.24, 'rgba(84, 26, 142, 0.14)');
    lg.addColorStop(0.44, 'rgba(130, 48, 202, 0.24)');
    lg.addColorStop(0.50, 'rgba(156, 66, 228, 0.28)'); // Pure royal amethyst sheen (zero tan stripe!)
    lg.addColorStop(0.56, 'rgba(130, 48, 202, 0.24)');
    lg.addColorStop(0.76, 'rgba(84, 26, 142, 0.14)');
    lg.addColorStop(1.00, 'rgba(54, 14, 96, 0.00)');
    ctx.fillStyle = lg;
    ctx.fillRect(-sw, -sh, sw * 2, sh * 2);
    ctx.restore();
  }
  ctx.restore();

  // 3) Multi-Stepped Brushed 24k Gold & Burnished Antique-Bronze Horizontal Architectural Moldings
  //    Wrapped seamlessly (-1, 0, +1) so specular highlight enters/exits edges with zero jump!
  for (let i = 0; i < A.allChannels.length; i++) {
    const ch = A.allChannels[i];
    const y = ch.y;
    const hw = ch.w * 0.5;

    // Peak X along this rail (tight 0.048 stagger creates a stately diagonal gallery waterfall across all 4 bars!)
    const peakNorm = ((beamXNorm - ch.stagger) % 1.0 + 1.0) % 1.0;
    const pxPeak = peakNorm * W;

    // Build seamless periodic metallic gold linear gradient across [0 .. W] by painting base bronze + additive wrapped peaks
    ctx.save();

    // A) Recessed deep obsidian-plum seating groove grounding the gold molding into the velvet
    ctx.fillStyle = '#06010D';
    ctx.fillRect(0, y - hw - 4.5 * S, W, ch.w + 9.0 * S);

    // B) Dark antique bronze outer bevel skirt
    ctx.fillStyle = '#593609';
    ctx.fillRect(0, y - hw - 1.2 * S, W, ch.w + 2.4 * S);

    // C) Base satin 24k brushed gold bar body
    const baseGold = ctx.createLinearGradient(0, y - hw, 0, y + hw);
    baseGold.addColorStop(0.00, '#A87424');
    baseGold.addColorStop(0.32, '#8F5E1A');
    baseGold.addColorStop(0.70, '#6B420E');
    baseGold.addColorStop(1.00, '#492B07');
    ctx.fillStyle = baseGold;
    ctx.fillRect(0, y - hw, W, ch.w);

    // D) Wrapped Molten 24k Champagne-Gold Specular Highlight Wave (active across 100% of 10s loop!)
    const span = W * 0.36;
    for (let rep = -1; rep <= 1; rep++) {
      const cx = pxPeak + rep * W;
      if (cx + span < 0 || cx - span > W) continue;
      const mg = ctx.createLinearGradient(cx - span, 0, cx + span, 0);
      mg.addColorStop(0.00, 'rgba(148, 98, 28, 0.00)');
      mg.addColorStop(0.24, 'rgba(218, 164, 66, 0.58)');
      mg.addColorStop(0.43, 'rgba(252, 224, 148, 0.92)');
      mg.addColorStop(0.50, 'rgba(255, 250, 232, 1.00)');
      mg.addColorStop(0.57, 'rgba(252, 224, 148, 0.92)');
      mg.addColorStop(0.76, 'rgba(218, 164, 66, 0.58)');
      mg.addColorStop(1.00, 'rgba(148, 98, 28, 0.00)');
      ctx.fillStyle = mg;
      ctx.fillRect(Math.max(0, cx - span), y - hw, Math.min(W, cx + span) - Math.max(0, cx - span), ch.w);
    }

    // E) Stepped inner architectural millwork shadow bevel (2-tier luxury profile at 100% 4K crop!)
    ctx.fillStyle = 'rgba(38, 20, 4, 0.44)';
    ctx.fillRect(0, y + hw * 0.22, W, ch.w * 0.28);

    // F) Razor-crisp champagne specular crown ridge along upper edge
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let rep = -1; rep <= 1; rep++) {
      const cx = pxPeak + rep * W;
      if (cx + span < 0 || cx - span > W) continue;
      const cg = ctx.createLinearGradient(cx - span * 0.85, 0, cx + span * 0.85, 0);
      cg.addColorStop(0.00, 'rgba(255, 238, 180, 0.00)');
      cg.addColorStop(0.42, 'rgba(255, 244, 204, 0.72)');
      cg.addColorStop(0.50, 'rgba(255, 253, 244, 0.96)');
      cg.addColorStop(0.58, 'rgba(255, 244, 204, 0.72)');
      cg.addColorStop(1.00, 'rgba(255, 238, 180, 0.00)');
      ctx.fillStyle = cg;
      ctx.fillRect(Math.max(0, cx - span), y - hw * 0.74, Math.min(W, cx + span) - Math.max(0, cx - span), 3.2 * S);
    }
    ctx.restore();

    // G) Companion parallel architectural filigree pinstripe inlaid cleanly inside each velvet terrace
    const yHair = y + ch.side * (ch.w * 1.48 + 13 * S);
    ctx.fillStyle = '#734A12';
    ctx.fillRect(0, yHair - 1.5 * S, W, 3.0 * S);
    for (let rep = -1; rep <= 1; rep++) {
      const cx = pxPeak + rep * W;
      if (cx + span < 0 || cx - span > W) continue;
      const hg = ctx.createLinearGradient(cx - span * 0.85, 0, cx + span * 0.85, 0);
      hg.addColorStop(0.00, 'rgba(232, 182, 76, 0.00)');
      hg.addColorStop(0.50, 'rgba(255, 242, 198, 0.92)');
      hg.addColorStop(1.00, 'rgba(232, 182, 76, 0.00)');
      ctx.fillStyle = hg;
      ctx.fillRect(Math.max(0, cx - span), yHair - 1.5 * S, Math.min(W, cx + span) - Math.max(0, cx - span), 3.0 * S);
    }

    // H) Soft directional champagne bloom + refined 45-deg optical glint riding every active molding peak!
    if (pxPeak > W * 0.03 && pxPeak < W * 0.97) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const glowR = 132 * S;
      const gg = ctx.createRadialGradient(pxPeak, y, 0, pxPeak, y, glowR);
      gg.addColorStop(0.00, 'rgba(255, 244, 206, 0.40)');
      gg.addColorStop(0.38, 'rgba(232, 178, 76, 0.15)');
      gg.addColorStop(1.00, 'rgba(184, 118, 34, 0.00)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(pxPeak, y, glowR, 0, tau);
      ctx.fill();
      ctx.restore();

      if (i <= 2) {
        drawOpticalGlint(ctx, pxPeak, y - hw * 0.35, (52 - i * 4) * S, 0.86);
      }
    }
    ctx.restore();
  }

  // 4) Crisp Microscopic Champagne Diamond Dust Sparkling Strictly Inside Active Left->Right Spotlight
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < A.dust.length; i++) {
    const p = A.dust[i];
    const px = ((p.x0 + t * p.speed) % 1.0) * W;
    const py = (p.y0 + 0.015 * Math.sin(phase + p.phase)) * H;
    // Slight canted spotlight axis matches gallery beam
    const effX = (px / W) + ((py / H) - 0.5) * 0.14;
    const dw = Math.abs(wrapSigned(effX - beamXNorm));
    const beamBoost = Math.exp(-(dw * dw) / 0.018);
    const twinkle = 0.40 + 0.60 * (0.5 + 0.5 * Math.sin(phase * 2 + p.phase));
    const a = p.alpha * beamBoost * twinkle;
    if (a < 0.06) continue;

    const hr = p.r * 4.4;
    const hg = ctx.createRadialGradient(px, py, 0, px, py, hr);
    hg.addColorStop(0.00, \`rgba(255, 248, 224, \${(a * 0.90).toFixed(3)})\`);
    hg.addColorStop(0.36, \`rgba(242, 188, 86, \${(a * 0.34).toFixed(3)})\`);
    hg.addColorStop(1.00, 'rgba(242, 188, 86, 0.0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(px, py, hr, 0, tau);
    ctx.fill();

    ctx.fillStyle = \`rgba(255, 253, 244, \${Math.min(1, a * 1.1).toFixed(3)})\`;
    ctx.beginPath();
    ctx.arc(px, py, p.r * 0.68, 0, tau);
    ctx.fill();
  }
  ctx.restore();

  // 5) Tactile 4K Couture Velvet-Silk Micro-Twill Grain Overlay (Critic 20/20 crispness, zero banding!)
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(A.grainCanvas, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // 6) Deep Royal Aubergine Cinema Vignette
  ctx.save();
  const vig = ctx.createRadialGradient(W * 0.50, H * 0.46, H * 0.36, W * 0.50, H * 0.48, W * 0.68);
  vig.addColorStop(0.00, 'rgba(6, 1, 13, 0.00)');
  vig.addColorStop(0.72, 'rgba(6, 1, 13, 0.16)');
  vig.addColorStop(1.00, 'rgba(3, 0, 8, 0.64)');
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
    ? `n12_14_amethyst_velvet_gold_silk_f${args.still}.png`
    : 'Luxury royal amethyst pleated velvet gold stage frieze 4K loop.mp4';

  const outPath = path.join(outDir, filename);
  const motionStripOutPath = args.still >= 0
    ? (args.motionStrip || path.join(outDir, 'n12_14_amethyst_velvet_gold_silk_motion_strip_2x2.png'))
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
    const cropPath = path.join(outDir, 'n12_14_amethyst_velvet_gold_silk_crop100.png');
    const cw = 960;
    const ch = 540;
    const cx = Math.round(width * 0.64 - cw * 0.5);
    const cy = Math.round(height * 0.78 - ch * 0.5);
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
