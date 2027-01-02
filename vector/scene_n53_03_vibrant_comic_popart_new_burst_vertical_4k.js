// NonAI_053 — c53_02 / n53_03 — arch_comic_popart_burst (Clone-Mutated 5/6 Axes from n50_06)
// Title: Vibrant retro comic pop art NEW burst radial speedlines vertical 4K
// Native 9:16 Vertical (2160x3840) | 24fps | 240 frames (10.0s, progressive_utility, loop: false) | Vibrant Mode
// Genre: ecommerce_popart_promo | Archetype: arch_comic_popart_burst | Lighting Grammar: L13_GRAPHIC_KINETIC_POP
// Full-frame 10s ready-to-use retro screenprint comic pop-art retail launch burst (ZERO green screen, ZERO trademarks).
//
// Craft Architecture (+1 Craft Upgrade: 15-deg Hexagonal CMYK Ben-Day Screen + Clipped Letterface Halftone & Retail Ribbon):
//   - Layer 1 (WebGL2 Single-Pass Analytical GLSL @ 2160x3840):
//       * 28-wedge rotating Electric Cerulean-Teal (#007A99..#00B8D4) sunburst with varied kinetic ray widths,
//         exact 1.5px pixel-metric analytical AA, and radiant aqua-teal center spotlight behind the burst.
//       * 15-degree rotated Hexagonal-Close-Packed Ben-Day halftone dot matrix (50px pitch @ 2160w -> 12.5px @ 540w,
//         6.25x Nyquist -> ZERO moire!): strictly disjoint inner aqua-cyan halo ring, clean dead-zone ray moat,
//         and outer deep ink-indigo (#0F172A) corner/edge poster shading dots.
//       * 360-deg balanced analytical radial comic speedlines (crisp archival cream + deep ink-indigo) across 9:16 skies.
//   - Layer 2 (Canvas2D @ 2160x3840 native canvas2dScale: 1.0 -> uCanvasTex, Bundled SIL OFL StudioComic & StudioMontserrat 900):
//       * Stacked vertical dual-layer counter-rotating star shockwave: hard-offset deep ink-indigo (#0F172A) shadow,
//         outer 18-point Vibrant Coral-Magenta (#FF2E63..#FF6B8B) burst with clipped 48px burgundy Ben-Day dots,
//         inner 14-point Warm Canary-Amber (#FFB800..#FFE042) burst with clipped 48px coral-tangerine Ben-Day dots,
//         directional upper-left comic rim highlights, and hand-inked Kirby valley tension ticks.
//       * Hero "NEW!" hand-lettered callout in bundled StudioComic (Bangers) with 3D swept ink-indigo block extrusion,
//         coral-magenta under-bevel, clipped lower-glyph screenprint Ben-Day halftone shading, and crisp cel-gloss slash.
//       * Dynamic notched "OUT NOW" retail launch pennant ribbon in bundled StudioMontserrat 900 nestled below "NEW!"
//         inside the golden core — complete with canary double-rule trim and crisp ink contour.
//       * Vertical-balanced 9:16 comic accents (6 5-point stars, 2 upper-right/lower-left diagonal lightning bolts,
//         6 radial speed-spark teardrops, 3 prop-free elliptical shockwave waves, mid-beat 4-point glints & finale stars)
//         strictly honoring >= 7% mobile safe margins across all 240 frames.
//   - Unified Print Finish (WebGL2 GLSL over BOTH layers):
//       * Tactile archival comic-paper cotton micro-tooth, warm studio print vignette, color-preserving soft highlight
//         shoulder (<= 248/255, 0.0000% clip252), subtle micro-grain, and 10-bit TPDF anti-banding dither.

import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const f = Math.max(0, Math.min(totalFrames - 1, frame));
  const tSec = f / 24.0;

  ctx.save();
  ctx.scale(W / 2160, H / 3840);

  const CX = 1080;
  const CY = 1880;
  const INK = '#0F172A'; // Deep ink-indigo print outline & shadow

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (e0, e1, x) => {
    const u = clamp01((x - e0) / (e1 - e0));
    return u * u * (3 - 2 * u);
  };
  const easeOutBack = (x, s = 1.85) => {
    const u = clamp01(x) - 1;
    return 1 + (s + 1) * u * u * u + s * u * u;
  };
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);

  // =========================================================================
  // 4-BEAT KINETIC PROGRESSION (f20 Ignition -> f76 Overshoot -> f136 Action Pulse -> f212 Hero Hold Flare)
  // =========================================================================
  const uEnterCoral = clamp01(f / 44);
  const uEnterCanary = clamp01((f - 4) / 44);
  const uEnterTxt = clamp01((f - 6) / 42);
  const uEnterRibbon = clamp01((f - 7) / 36);

  const enterCoral = easeOutBack(Math.pow(uEnterCoral, 1.52), 1.65);
  const enterCanary = easeOutBack(Math.pow(uEnterCanary, 1.55), 1.80);
  const enterTxt = easeOutBack(Math.pow(uEnterTxt, 1.48), 1.55);
  const enterRibbon = easeOutBack(Math.pow(uEnterRibbon, 1.38), 1.65);

  // Explicit 4-beat accents centered around stripFrames [20, 76, 136, 212]
  const punch76 = Math.exp(-Math.pow((f - 76) / 16.0, 2));
  const pulse136 = Math.exp(-Math.pow((f - 136) / 17.0, 2));
  const flare212 = Math.exp(-Math.pow((f - 212) / 18.0, 2));
  const postEntrance = smoothstep(36, 54, f);

  // Out-of-phase comic breathing between outer coral burst & inner canary star shockwave
  const beatWave = Math.sin((f - 50) * 0.102) * postEntrance;
  const beatCounter = Math.cos((f - 50) * 0.102 + 0.78) * postEntrance;

  const coralScale = 0.12 + 0.88 * enterCoral + 0.058 * punch76 - 0.062 * pulse136 + 0.044 * flare212 + 0.018 * beatWave;
  const canaryScale = 0.09 + 0.91 * enterCanary + 0.064 * punch76 - 0.046 * pulse136 + 0.050 * flare212 - 0.020 * beatCounter;
  const txtScale = 0.11 + 0.89 * enterTxt + 0.058 * punch76 - 0.052 * pulse136 + 0.042 * flare212 + 0.016 * beatWave;
  const ribbonScale = 0.12 + 0.88 * enterRibbon + 0.052 * punch76 - 0.042 * pulse136 + 0.046 * flare212;

  // Dynamic comic tilt across beats: f20 ~-14.2 deg | f76 ~-2.4 deg | f120 ~-5.5 deg | f136 ~-8.9 deg | f212 ~-3.6 deg
  const deg = Math.PI / 180;
  const enterSpin = Math.pow(1 - clamp01(f / 46), 1.85) * (-14.5);
  const baseTiltDeg = -5.5 + enterSpin + 3.1 * punch76 - 3.4 * pulse136 + 1.9 * flare212 + 0.85 * Math.sin((tSec - 5.0) * 2.05);

  // Dual-layer counter-rotating star shockwave kinematics
  const coralRot = (baseTiltDeg * 0.36 + 5.2 * Math.sin((tSec - 5.0) * 1.15) + 4.8 * punch76 - 4.0 * pulse136) * deg;
  const canaryRot = (baseTiltDeg * 0.52 - 6.4 * Math.sin((tSec - 5.0) * 1.35 + 0.6) - 5.5 * punch76 + 5.2 * pulse136) * deg;
  const txtRot = baseTiltDeg * deg;
  const ribbonRot = (baseTiltDeg * 0.62 + 1.8 * punch76 - 1.4 * pulse136) * deg;

  const burstDy = -28 * punch76 + 24 * pulse136 - 16 * flare212 + (1 - clamp01(enterCoral)) * 120;

  // Helper: Sculptural asymmetric concave-flared vertical comic starburst (balanced bold spikes, zero forks/needles)
  function traceComicBurst(numSpikes, rxOuter, ryOuter, rxInner, ryInner, seed, phaseBias) {
    const pts = [];
    const total = numSpikes * 2;
    for (let i = 0; i < total; i++) {
      const isTip = (i % 2) === 0;
      const k = Math.floor(i / 2);
      const baseAng = (i / total) * Math.PI * 2 + phaseBias;
      // Controlled Silver-Age angular variation: muscular flared spikes with ZERO clustered forks!
      const angJitter = (Math.sin(k * 2.53 + seed) * 0.18 + Math.cos(k * 4.11 - seed) * 0.10)
        * (Math.PI / numSpikes) * (isTip ? 0.30 : 0.14);
      const ang = baseAng + angJitter;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const diagBoost = 1.0 + 0.038 * Math.abs(Math.sin(2 * ang));
      const rVar = isTip
        ? (0.95 + 0.068 * Math.sin(k * 3.07 + seed * 1.7) + 0.030 * Math.cos(k * 5.03 - seed)) * diagBoost
        : (0.975 + 0.032 * Math.cos(k * 2.31 + seed * 2.1));
      const rx = (isTip ? rxOuter : rxInner) * rVar;
      const ry = (isTip ? ryOuter : ryInner) * rVar;
      pts.push({ x: ca * rx, y: sa * ry, isTip, ang });
    }

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < total; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % total];
      const mx = (p0.x + p1.x) * 0.5;
      const my = (p0.y + p1.y) * 0.5;
      const pull = 0.928;
      ctx.quadraticCurveTo(mx * pull, my * pull, p1.x, p1.y);
    }
    ctx.closePath();
    return pts;
  }

  // Helper: Clipped 15-deg rotated hexagonal Ben-Day halftone shading (pitch >= 48px @ 2160w -> 0% moire!)
  function fillClippedHexBenDay(halfW, halfH, pitch, dotColor, maxFrac, gradDirX, gradDirY, rampStart, rampEnd) {
    const rotA = 15 * deg;
    const ca = Math.cos(rotA);
    const sa = Math.sin(rotA);
    const rowH = pitch * 0.8660254;
    const maxR = Math.hypot(halfW, halfH) + pitch * 2;
    const nX = Math.ceil(maxR / pitch);
    const nY = Math.ceil(maxR / rowH);
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    for (let iy = -nY; iy <= nY; iy++) {
      const xOff = (iy & 1) ? 0.5 * pitch : 0.0;
      const v = iy * rowH;
      for (let ix = -nX; ix <= nX; ix++) {
        const u = ix * pitch + xOff;
        const x = u * ca - v * sa;
        const y = u * sa + v * ca;
        if (Math.abs(x) > halfW + pitch || Math.abs(y) > halfH + pitch) continue;
        const ellR = Math.hypot(x / halfW, y / halfH);
        const dirProj = (x / halfW) * gradDirX + (y / halfH) * gradDirY;
        const tone = ellR * 0.56 + dirProj * 0.64;
        const w = smoothstep(rampStart, rampEnd, tone);
        const rad = w * maxFrac * pitch;
        if (rad < 3.4) continue;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  // Helper: Crisp 5-point comic star with hard-offset ink-indigo shadow, specular facet & bold contour
  function drawComicStar(x, y, outerR, innerR, rot, fillTop, fillBot, strokeW, alpha) {
    if (alpha <= 0.01 || outerR <= 2) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);

    const traceStar = (ox, oy) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = (i % 2 === 0) ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.restore();
    };

    traceStar(strokeW * 1.15, strokeW * 1.35);
    ctx.fillStyle = INK;
    ctx.fill();

    traceStar(0, 0);
    const g = ctx.createLinearGradient(-outerR * 0.6, -outerR, outerR * 0.6, outerR);
    g.addColorStop(0, fillTop);
    g.addColorStop(1, fillBot);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -outerR * 0.92);
    ctx.lineTo(innerR * 0.30, -innerR * 0.16);
    ctx.lineTo(-outerR * 0.84, -outerR * 0.20);
    ctx.closePath();
    ctx.fillStyle = 'rgba(252, 248, 232, 0.52)';
    ctx.fill();
    ctx.restore();

    traceStar(0, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeW;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.restore();
  }

  // Helper: Crisp 4-point comic sparkle diamond glint (for Beat 3 kinetic accent)
  function drawComicGlint4(x, y, rx, ry, rot, fillCol, strokeW, alpha) {
    if (alpha <= 0.01 || rx <= 2) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);

    const traceGlint = (ox, oy) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.quadraticCurveTo(rx * 0.22, -ry * 0.22, rx, 0);
      ctx.quadraticCurveTo(rx * 0.22, ry * 0.22, 0, ry);
      ctx.quadraticCurveTo(-rx * 0.22, ry * 0.22, -rx, 0);
      ctx.quadraticCurveTo(-rx * 0.22, -ry * 0.22, 0, -ry);
      ctx.closePath();
      ctx.restore();
    };

    traceGlint(strokeW * 1.0, strokeW * 1.2);
    ctx.fillStyle = INK;
    ctx.fill();

    traceGlint(0, 0);
    ctx.fillStyle = fillCol;
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeW;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // Helper: Hand-drawn 2-kink comic lightning bolt (Canary-Amber with cream bevel & ink-indigo shadow)
  function drawComicBolt(x, y, scale, rot, alpha) {
    if (alpha <= 0.01 || scale <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);

    const pts = [
      [-14, -158],
      [ 76, -142],
      [ 16,  -22],
      [ 92,  -12],
      [-58,  164],
      [-14,   28],
      [-84,   18],
    ];

    const traceBolt = (ox, oy) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.restore();
    };

    traceBolt(16 * scale, 18 * scale);
    ctx.fillStyle = INK;
    ctx.fill();

    traceBolt(0, 0);
    const g = ctx.createLinearGradient(-70 * scale, -145 * scale, 70 * scale, 155 * scale);
    g.addColorStop(0.00, '#FBE24C');
    g.addColorStop(0.55, '#F6C01C');
    g.addColorStop(1.00, '#EE9212');
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(252, 248, 232, 0.72)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -138);
    ctx.lineTo(-60, 4);
    ctx.stroke();
    ctx.restore();

    traceBolt(0, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 11.5 * scale;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.restore();
  }

  // Helper: Hand-drawn comic speed-spark teardrop pointing radially away from burst center
  function drawComicTeardrop(x, y, ang, len, wid, fillCol, strokeW, alpha) {
    if (alpha <= 0.01 || len <= 4) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);

    const traceDrop = (ox, oy) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-len * 0.62, 0);
      ctx.quadraticCurveTo(0, -wid * 1.05, len * 0.42, 0);
      ctx.quadraticCurveTo(0,  wid * 1.05, -len * 0.62, 0);
      ctx.closePath();
      ctx.restore();
    };

    traceDrop(strokeW * 1.05, strokeW * 1.2);
    ctx.fillStyle = INK;
    ctx.fill();

    traceDrop(0, 0);
    ctx.fillStyle = fillCol;
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeW;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.restore();
  }

  // Helper: Bold clean elliptical comic shockwave speed-arcs drawn FIRST (strictly behind starburst & all props!)
  function drawShockwaveRing(progress, thickScale, minRx, maxRx, minRy, maxRy, arcBaysDeg) {
    if (progress <= 0.0 || progress >= 1.0) return;
    const pEase = easeOutCubic(progress);
    const fadeIn = smoothstep(0.0, 0.14, progress);
    const fadeOut = 1.0 - smoothstep(0.68, 1.0, progress);
    const alpha = fadeIn * fadeOut;
    if (alpha <= 0.01) return;

    const rx = minRx + pEase * (maxRx - minRx);
    const ry = minRy + pEase * (maxRy - minRy);
    const strokeW = (20 * (1 - 0.28 * pEase)) * thickScale;

    ctx.save();
    ctx.globalAlpha = alpha * 0.94;
    ctx.translate(CX, CY + burstDy * 0.25);

    for (let i = 0; i < arcBaysDeg.length; i++) {
      const [startDeg, endDeg, paletteIdx] = arcBaysDeg[i];
      const midDeg = (startDeg + endDeg) * 0.5;
      const halfSpan = ((endDeg - startDeg) * 0.5) * (1 - 0.12 * pEase);
      const a0 = (midDeg - halfSpan) * deg;
      const a1 = (midDeg + halfSpan) * deg;

      ctx.beginPath();
      ctx.ellipse(8, 10, rx, ry, 0, a0, a1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = strokeW + 12;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = strokeW + 10;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
      ctx.strokeStyle = paletteIdx === 1 ? '#FBD736' : (paletteIdx === 2 ? '#FF5E88' : '#FAF5E4');
      ctx.lineWidth = strokeW;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    ctx.restore();
  }

  // =========================================================================
  // LAYER 2A: EXPANDING VERTICAL ELLIPTICAL SHOCKWAVE RINGS (BEHIND STARBURST & PROPS)
  // Curated prop-free angular bays keep arcs completely clear of bolts, stars & teardrops!
  // =========================================================================
  // Wave #1 (Ignition f2..f50 -> crisp bright ring around springing f20 burst!)
  drawShockwaveRing((f - 2) / 48, 1.00, 455, 845, 585, 1095, [
    [-98,  -82, 0], // 12:00 top
    [-58,  -40, 1], // 1:15 upper-right
    [-16,    4, 0], // 3:00 right
    [ 38,   56, 2], // 4:30 lower-right
    [ 82,   98, 0], // 6:00 bottom
    [122,  140, 1], // 7:15 lower-left
    [164,  184, 0], // 9:00 left
    [-142,-124, 2], // 10:30 upper-left
  ]);

  // Wave #2 (Impact Overshoot f52..f102 -> crisp shockwave framing f76 peak!)
  drawShockwaveRing((f - 52) / 50, 0.94, 795, 935, 1015, 1195, [
    [ -99,  -81, 0], // 12:00 open top gap
    [  81,   99, 0], // 6:00 open bottom gap
    [ -25,   -7, 1], // 2:30 right flank
    [  13,   29, 0], // 3:45 lower-right flank
    [ 155,  173, 1], // 8:30 left flank
    [-167, -151, 0], // 9:45 upper-left flank
  ]);

  // Wave #3 (Hero Finale Flare f184..f238 -> vibrant celebratory ring at f212!)
  drawShockwaveRing((f - 184) / 54, 0.94, 795, 940, 1015, 1200, [
    [ -99,  -81, 1], // 12:00 gold top bay
    [  81,   99, 1], // 6:00 gold bottom bay
    [ -25,   -7, 0], // 2:30 cream right flank
    [  13,   29, 2], // 3:45 coral lower-right flank
    [ 155,  173, 0], // 8:30 cream left flank
    [-167, -151, 2], // 9:45 coral upper-left flank
  ]);

  // =========================================================================
  // LAYER 2B & 2C: OUTER 16-POINT VIBRANT CORAL-MAGENTA STARBURST (9:16 VERTICAL PROPORTION)
  // Muscular 16-spike outer burst (rxOuter=780, ryOuter=955, rxInner=618, ryInner=760)
  // strictly nests the inner canary burst at EVERY angle while honoring >=7% horizontal safe margins!
  // =========================================================================
  ctx.save();
  ctx.translate(CX, CY + burstDy);
  ctx.scale(coralScale, coralScale);
  ctx.rotate(coralRot);

  // Hard-offset deep ink-indigo drop shadow (+26px, +30px)
  ctx.save();
  ctx.translate(26, 30);
  traceComicBurst(16, 782, 958, 626, 768, 1.83, 0.10);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  // Outer Vibrant Coral-Magenta Burst Fill (#FF6B8B -> #FF2E63 -> #D81B54)
  traceComicBurst(16, 782, 958, 626, 768, 1.83, 0.10);
  const coralGrad = ctx.createRadialGradient(-150, -190, 90, 40, 70, 1000);
  coralGrad.addColorStop(0.00, '#FF688A');
  coralGrad.addColorStop(0.52, '#F72B60');
  coralGrad.addColorStop(1.00, '#CD184B');
  ctx.fillStyle = coralGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Clipped 15-deg hexagonal deep-plum Ben-Day halftone dots along lower-right shadow spikes (48px pitch -> 0% moire!)
  fillClippedHexBenDay(810, 985, 48, '#850E36', 0.36, 0.68, 0.73, 0.24, 1.24);
  // Directional upper-left sunlit rose-coral comic rim catchlight (strictly zeroed before shadow side!)
  const coralRimGrad = ctx.createLinearGradient(-760, -920, 180, 220);
  coralRimGrad.addColorStop(0.00, 'rgba(255, 210, 222, 0.62)');
  coralRimGrad.addColorStop(0.50, 'rgba(255, 190, 208, 0.24)');
  coralRimGrad.addColorStop(0.70, 'rgba(255, 190, 208, 0.00)');
  coralRimGrad.addColorStop(1.00, 'rgba(255, 190, 208, 0.00)');
  ctx.strokeStyle = coralRimGrad;
  ctx.lineWidth = 30;
  ctx.translate(12, 14);
  traceComicBurst(16, 782, 958, 626, 768, 1.83, 0.10);
  ctx.stroke();
  ctx.restore();

  // Outer Coral thick ink-indigo contour (15px round-joined)
  traceComicBurst(16, 782, 958, 626, 768, 1.83, 0.10);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 15;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // =========================================================================
  // LAYER 2D: INNER 12-POINT WARM CANARY-AMBER STAR SHOCKWAVE (100% NESTED INSIDE CORAL!)
  // =========================================================================
  ctx.save();
  ctx.translate(CX, CY + burstDy);
  ctx.scale(canaryScale, canaryScale);
  ctx.rotate(canaryRot);

  // Inner cutout shadow cast onto coral burst (+15px, +18px)
  ctx.save();
  ctx.translate(15, 18);
  traceComicBurst(12, 562, 696, 474, 586, 4.71, 0.28);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  // Warm Canary-Amber radial screenprint fill (#FBE046 -> #F8C41E -> #EE9C0E, capped below 248/255!)
  const canaryPts = traceComicBurst(12, 562, 696, 474, 586, 4.71, 0.28);
  const canaryGrad = ctx.createRadialGradient(-140, -170, 75, 40, 85, 760);
  canaryGrad.addColorStop(0.00, '#FBE24C');
  canaryGrad.addColorStop(0.52, '#F7C21C');
  canaryGrad.addColorStop(1.00, '#EB970D');
  ctx.fillStyle = canaryGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Clipped 15-deg hexagonal coral-tangerine Ben-Day halftone dots sweeping lower-right shadow lobe (48px pitch)
  fillClippedHexBenDay(600, 735, 48, '#E83E30', 0.35, 0.56, 0.83, 0.24, 1.24);
  // Directional upper-left warm-cream comic rim highlight (strictly masked off shadow lobe!)
  const canaryRimGrad = ctx.createLinearGradient(-560, -700, 150, 180);
  canaryRimGrad.addColorStop(0.00, 'rgba(252, 248, 230, 0.74)');
  canaryRimGrad.addColorStop(0.48, 'rgba(252, 246, 224, 0.30)');
  canaryRimGrad.addColorStop(0.68, 'rgba(252, 246, 224, 0.00)');
  canaryRimGrad.addColorStop(1.00, 'rgba(252, 246, 224, 0.00)');
  ctx.strokeStyle = canaryRimGrad;
  ctx.lineWidth = 26;
  ctx.translate(10, 12);
  traceComicBurst(12, 562, 696, 474, 586, 4.71, 0.28);
  ctx.stroke();
  ctx.restore();

  // Hand-inked Jack Kirby style comic tension speed-ticks tucked inside alternating canary valleys
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.0;
  ctx.lineCap = 'round';
  for (let i = 1; i < canaryPts.length; i += 4) {
    const vp = canaryPts[i];
    const rLen = Math.hypot(vp.x, vp.y);
    const ux = vp.x / rLen;
    const uy = vp.y / rLen;
    ctx.beginPath();
    ctx.moveTo(vp.x - ux * 18, vp.y - uy * 18);
    ctx.lineTo(vp.x - ux * 54, vp.y - uy * 54);
    ctx.stroke();
  }

  // Bold ink-indigo outline on inner canary star shockwave
  traceComicBurst(12, 562, 696, 474, 586, 4.71, 0.28);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 13.0;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // =========================================================================
  // LAYER 2E: HERO CALLOUT "NEW!" (StudioComic) + RETAIL LAUNCH RIBBON "OUT NOW" (StudioMontserrat 900)
  // +1 Measurable Craft Upgrade: Clipped 15-deg Screenprint Ben-Day Halftone Shading INSIDE Letterfaces!
  // =========================================================================
  function drawComicHeroWord(text, fontSize, yOffset, letterGap, xBias, bounceSeed) {
    ctx.font = `400 ${fontSize}px StudioComic`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const chars = text.split('');
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + letterGap * (chars.length - 1);

    const glyphs = [];
    let cursor = -totalW * 0.5 + xBias;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const w = widths[i];
      const gx = cursor + w * 0.5;
      const normX = gx / Math.max(1, totalW * 0.5);
      const archY = -18 * (1 - normX * normX);
      const jitterY = Math.sin(i * 2.4 + bounceSeed) * 8 + (ch === '!' ? -6 : 0);
      const glyphRot = (normX * 2.8 + Math.cos(i * 2.0 + bounceSeed) * 1.1 + (ch === '!' ? 5.0 : 0)) * deg;
      glyphs.push({ ch, x: gx, y: yOffset + archY + jitterY, rot: glyphRot });
      cursor += w + letterGap;
    }

    const outlineW = Math.round(fontSize * 0.088);
    const extSteps = 24;
    const extDx = 1.55;
    const extDy = 1.95;

    // Pass 1: Solid 3D Swept Deep Ink-Indigo Block Extrusion (ZERO stepping gaps!)
    ctx.fillStyle = INK;
    ctx.strokeStyle = INK;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.lineWidth = outlineW;
    for (let s = extSteps; s >= 1; s--) {
      const ox = s * extDx;
      const oy = s * extDy;
      for (const g of glyphs) {
        ctx.save();
        ctx.translate(g.x + ox, g.y + oy);
        ctx.rotate(g.rot);
        ctx.strokeText(g.ch, 0, 0);
        ctx.fillText(g.ch, 0, 0);
        ctx.restore();
      }
    }

    // Pass 2: Vibrant Coral-Magenta Pop Under-Bevel Kick (+9.5px, +10.5px)
    ctx.strokeStyle = '#FF2E63';
    ctx.fillStyle = '#FF2E63';
    ctx.lineWidth = outlineW * 0.92;
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x + 9.5, g.y + 10.5);
      ctx.rotate(g.rot);
      ctx.strokeText(g.ch, 0, 0);
      ctx.restore();
    }

    // Pass 3: Main Bold Ink-Indigo Outer Contour
    ctx.strokeStyle = INK;
    ctx.lineWidth = outlineW;
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      ctx.strokeText(g.ch, 0, 0);
      ctx.restore();
    }

    // Pass 4: Offscreen Clipped Letterface (Archival Ivory Gradient + 15-deg Screenprint Ben-Day Lower Belly + Cel Gloss)
    const padW = 1280;
    const padH = 680;
    const sScale = W / 2160;
    const sw = Math.max(64, Math.round(padW * sScale));
    const sh = Math.max(64, Math.round(padH * sScale));
    if (typeof document !== 'undefined') {
      if (!window.__n53LetterBuf || window.__n53LetterBuf.width !== sw || window.__n53LetterBuf.height !== sh) {
        const c = document.createElement('canvas');
        c.width = sw;
        c.height = sh;
        window.__n53LetterBuf = c;
      }
      const lc = window.__n53LetterBuf;
      const lctx = lc.getContext('2d', { alpha: true });
      lctx.save();
      lctx.setTransform(1, 0, 0, 1, 0, 0);
      lctx.clearRect(0, 0, sw, sh);
      lctx.scale(sScale, sScale);
      lctx.translate(padW * 0.5, padH * 0.5 - yOffset);
      lctx.font = `400 ${fontSize}px StudioComic`;
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';

      // Base warm archival ivory-to-buttercream letter gradient
      for (const g of glyphs) {
        lctx.save();
        lctx.translate(g.x, g.y);
        lctx.rotate(g.rot);
        const lg = lctx.createLinearGradient(0, -fontSize * 0.44, 0, fontSize * 0.44);
        lg.addColorStop(0.00, '#FAF6E8');
        lg.addColorStop(0.38, '#FAF3DC');
        lg.addColorStop(0.44, '#F5E7BA');
        lg.addColorStop(0.76, '#F2D27C');
        lg.addColorStop(1.00, '#E9B146');
        lctx.fillStyle = lg;
        lctx.fillText(g.ch, 0, 0);
        lctx.restore();
      }

      // Source-atop clipped screenprint Ben-Day halftone gradient across lower 46% of letterfaces!
      // Pitch 38px @ 2160w -> 9.5px @ 540w -> 4.75x Nyquist -> ZERO moire!
      lctx.globalCompositeOperation = 'source-atop';
      const pitch = 38;
      const rowH = pitch * 0.8660254;
      const rotA = 15 * deg;
      const ca = Math.cos(rotA);
      const sa = Math.sin(rotA);
      lctx.fillStyle = '#F23262';
      lctx.beginPath();
      for (let iy = -10; iy <= 10; iy++) {
        const xOff = (iy & 1) ? 0.5 * pitch : 0.0;
        const v = iy * rowH;
        for (let ix = -18; ix <= 18; ix++) {
          const u = ix * pitch + xOff;
          const x = u * ca - v * sa;
          const y = yOffset + (u * sa + v * ca);
          const yNorm = (y - yOffset) / (fontSize * 0.45); // -1 top .. +1 bottom
          const w = smoothstep(-0.02, 0.88, yNorm);
          const rad = w * 0.37 * pitch;
          if (rad < 2.8) continue;
          lctx.moveTo(x + rad, y);
          lctx.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      lctx.fill();

      // Subtle crisp comic upper-left diagonal gloss sheen clipped cleanly to letterforms
      lctx.fillStyle = 'rgba(252, 250, 240, 0.42)';
      lctx.beginPath();
      lctx.moveTo(-620, yOffset - fontSize * 0.48);
      lctx.lineTo( 620, yOffset - fontSize * 0.48);
      lctx.lineTo( 620, yOffset - fontSize * 0.14);
      lctx.lineTo(-620, yOffset - fontSize * 0.05);
      lctx.closePath();
      lctx.fill();

      lctx.restore();

      // Composite halftoned letterface onto main artboard
      ctx.drawImage(lc, -padW * 0.5, yOffset - padH * 0.5, padW, padH);
    }

    // Crisp inner hairline ink definition around every glyph
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.lineWidth = 3.2;
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      ctx.strokeText(g.ch, 0, 0);
      ctx.restore();
    }
  }

  // Helper: Bold Notched Retail Launch Pennant Ribbon ("OUT NOW" in Bundled StudioMontserrat 900)
  function drawLaunchRibbon(yCenter) {
    const rw = 620;
    const rh = 120;
    const notch = 36;

    const traceRibbon = (ox, oy, inset = 0) => {
      const hw = rw * 0.5 - inset;
      const hh = rh * 0.5 - inset;
      const n = Math.max(0, notch - inset * 0.65);
      ctx.beginPath();
      ctx.moveTo(ox - hw, oy - hh);
      ctx.lineTo(ox + hw, oy - hh);
      ctx.lineTo(ox + hw - n, oy);
      ctx.lineTo(ox + hw, oy + hh);
      ctx.lineTo(ox - hw, oy + hh);
      ctx.lineTo(ox - hw + n, oy);
      ctx.closePath();
    };

    ctx.save();
    ctx.translate(0, yCenter);

    // Hard-offset comic shadow + coral-magenta pop kick
    traceRibbon(16, 18, 0);
    ctx.fillStyle = INK;
    ctx.fill();

    traceRibbon(8, 9, 0);
    ctx.fillStyle = '#FF2E63';
    ctx.fill();

    // Main deep ink-indigo plaque body (#0F172A -> #1A2847 vertical sheen)
    traceRibbon(0, 0, 0);
    const rg = ctx.createLinearGradient(0, -rh * 0.5, 0, rh * 0.5);
    rg.addColorStop(0.00, '#1D2D4E');
    rg.addColorStop(0.45, '#121D36');
    rg.addColorStop(1.00, '#0B1222');
    ctx.fillStyle = rg;
    ctx.fill();

    // Crisp canary-amber inner border trim
    traceRibbon(0, 0, 12);
    ctx.strokeStyle = '#FAD938';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Outer ink contour
    traceRibbon(0, 0, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Bold tracked "OUT NOW" in Bundled StudioMontserrat 900 (crisp archival ivory, zero trademarks!)
    ctx.font = '900 70px StudioMontserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = 'OUT NOW';
    const track = 12;
    const chars = label.split('');
    const ws = chars.map((ch) => ctx.measureText(ch).width);
    const tw = ws.reduce((a, b) => a + b, 0) + track * (chars.length - 1);
    let cx = -tw * 0.5;
    for (let i = 0; i < chars.length; i++) {
      const gx = cx + ws[i] * 0.5;
      // Subtle crisp dark drop shadow inside plaque
      ctx.fillStyle = '#070B16';
      ctx.fillText(chars[i], gx + 3, 5);
      // Warm archival cream fill
      ctx.fillStyle = '#FAF5E4';
      ctx.fillText(chars[i], gx, 2);
      cx += ws[i] + track;
    }

    ctx.restore();
  }

  // Draw Hero "NEW!" Typography (optically centered inside inner canary burst with crisp margin on all 4 sides)
  ctx.save();
  ctx.translate(CX, CY + burstDy - 10);
  ctx.scale(txtScale, txtScale);
  ctx.rotate(txtRot);
  drawComicHeroWord('NEW!', 392, -82, 19, -16, 1.15);
  ctx.restore();

  // Draw Retail Launch Ribbon "OUT NOW" cleanly nestled below "NEW!" inside the golden heart
  ctx.save();
  ctx.translate(CX, CY + burstDy);
  ctx.scale(ribbonScale, ribbonScale);
  ctx.rotate(ribbonRot);
  drawLaunchRibbon(212);
  ctx.restore();

  // =========================================================================
  // LAYER 2F: VERTICAL-BALANCED 9:16 COMIC ACCENTS (Stars + Diagonal Bolts + Teardrops + Beats)
  // Exclusive portrait sectors guarantee ZERO overlaps & >= 7% mobile safe margins across all 240f!
  // =========================================================================
  const accentLaunch = easeOutBack(clamp01((f - 6) / 40), 1.48);
  const accentFade = smoothstep(3, 14, f);

  // 6 Crisp 5-Point Comic Stars framed in upper & lower vertical portrait sky bays
  const starSpecs = [
    // [dx, dy, outerR, innerR, spinDir, phase, styleIdx (0=canary, 1=ivory, 2=coral), pulseRate]
    [-585, -1185, 110, 50,  1, 0.3, 0, 1.00], // Upper-left hero canary star
    [-125, -1385,  76, 35, -1, 1.4, 2, 1.20], // Upper-center-left coral pop star
    [ 755,  -915,  72, 33, -1, 2.5, 1, 0.95], // Upper-right flank ivory star (margin >= 240px)
    [-755,   920,  74, 34,  1, 3.6, 1, 1.10], // Lower-left flank ivory star (margin >= 240px)
    [ 590,  1200, 114, 52,  1, 4.7, 0, 1.05], // Lower-right hero canary star
    [ 135,  1405,  78, 36, -1, 5.5, 2, 1.15], // Lower-center-right coral pop star
  ];

  for (let i = 0; i < starSpecs.length; i++) {
    const [dx, dy, oR, iR, sDir, ph, styleIdx, rate] = starSpecs[i];
    const radialReach = 0.52 + 0.48 * accentLaunch + 0.036 * punch76 + 0.032 * flare212;
    const orbitX = Math.cos(tSec * 1.40 * rate + ph) * 20 * postEntrance;
    const orbitY = Math.sin(tSec * 1.70 * rate + ph) * 22 * postEntrance;
    const sx = CX + dx * radialReach + orbitX;
    const sy = CY + dy * radialReach + orbitY + burstDy * 0.36;
    const pulse = (0.86 + 0.17 * Math.sin(tSec * 3.0 * rate + ph) + 0.11 * punch76 + 0.13 * flare212) * Math.max(0.26, accentLaunch);
    const sRot = sDir * (tSec * 0.85 + ph) + 0.28 * punch76;
    const cTop = styleIdx === 1 ? '#FAF5E4' : (styleIdx === 2 ? '#FF7596' : '#FBE24C');
    const cBot = styleIdx === 1 ? '#EFE0B2' : (styleIdx === 2 ? '#E82458' : '#F09D12');
    drawComicStar(sx, sy, oR * pulse, iR * pulse, sRot, cTop, cBot, 11.0 * clamp01(pulse + 0.25), accentFade);
  }

  // 2 Hero Angled Comic Lightning Bolts in UPPER-RIGHT & LOWER-LEFT diagonal vertical sky bays!
  const boltLaunch = easeOutBack(clamp01((f - 8) / 38), 1.50);
  const boltPulse = 1.0 + 0.10 * punch76 - 0.07 * pulse136 + 0.11 * flare212 + 0.05 * Math.sin(tSec * 4.1);
  const boltReach = 0.58 + 0.42 * boltLaunch;
  drawComicBolt(
    CX + 565 * boltReach,
    CY - 1205 * boltReach + Math.sin(tSec * 2.3) * 14,
    0.94 * Math.max(0.28, boltLaunch) * boltPulse,
    (24 + 7 * Math.sin(tSec * 2.7)) * deg,
    accentFade
  );
  drawComicBolt(
    CX - 565 * boltReach,
    CY + 1220 * boltReach - Math.sin(tSec * 2.3) * 14,
    0.96 * Math.max(0.28, boltLaunch) * boltPulse,
    (-154 - 7 * Math.sin(tSec * 2.7 + 1.0)) * deg,
    accentFade
  );

  // 6 Hand-Drawn Radial Speed-Spark Teardrops along portrait vertical ellipse (strictly prop-free corridors!)
  const dropSpecs = [
    // [angDeg, rxBase, ryBase, len, wid, color, phase]
    [ -74,  880, 1235, 128, 34, '#FAF5E4', 0.2], // 12:30 upper-center-right
    [-108,  880, 1230, 124, 33, '#FF3E70', 1.4], // 11:20 upper-center-left
    [-138,  980, 1310, 120, 32, '#FBD836', 2.3], // 10:25 upper-left flank
    [  42,  980, 1310, 122, 32, '#FF3E70', 3.5], // 4:25  lower-right flank
    [  72,  880, 1230, 126, 33, '#FAF5E4', 4.4], // 5:35  lower-center-right
    [ 106,  880, 1235, 130, 34, '#FBD836', 5.2], // 6:30  lower-center-left
  ];

  for (let i = 0; i < dropSpecs.length; i++) {
    const [aDeg, rxB, ryB, dLen, dWid, col, ph] = dropSpecs[i];
    const ang = aDeg * deg;
    const surge = Math.sin(tSec * 2.8 + ph) * 26 * postEntrance + 30 * punch76 + 30 * flare212;
    const reach = 0.60 + 0.40 * accentLaunch;
    const px = CX + Math.cos(ang) * (rxB * reach + surge * 0.72);
    const py = CY + Math.sin(ang) * (ryB * reach + surge);
    // Point radially along the portrait ellipse normal/direction
    const drawAng = Math.atan2(py - CY, px - CX);
    const sc = (0.88 + 0.15 * Math.cos(tSec * 3.3 + ph) + 0.12 * flare212) * Math.max(0.24, accentLaunch);
    drawComicTeardrop(px, py, drawAng, dLen * sc, dWid * sc, col, 9.5 * clamp01(sc + 0.2), accentFade);
  }

  // Beat 3 Mid-Action Sparkling 4-Point Comic Glints (f124..f168 -> 100% opaque elastic pop at Panel 3 f136, ZERO ghost at still f120!)
  const glintIn = clamp01((f - 123) / 14);
  const glintOut = 1.0 - smoothstep(154, 168, f);
  const glintScale = (f >= 123 && f <= 168) ? easeOutBack(glintIn, 1.55) * glintOut : 0.0;
  if (glintScale > 0.08) {
    const glints = [
      [-345, -1470, 58, 74,  0.15, '#FAF6E6'],
      [ 335, -1460, 54, 68, -0.18, '#FBE24C'],
      [-335,  1480, 56, 70, -0.16, '#FBE24C'],
      [ 345,  1485, 60, 76,  0.14, '#FAF6E6'],
    ];
    for (const [gx, gy, grx, gry, rot0, col] of glints) {
      drawComicGlint4(
        CX + gx,
        CY + gy,
        grx * glintScale,
        gry * glintScale,
        rot0 + Math.sin(tSec * 4.5) * 0.22,
        col,
        9.2,
        smoothstep(0.08, 0.22, glintScale)
      );
    }
  }

  // Beat 4 Celebratory Finale Mini Stars (f184..f239 -> crisp 100% opaque elastic pop at Panel 4 f212!)
  const finIn = clamp01((f - 184) / 22);
  const finOut = 1.0 - smoothstep(230, 239, f);
  const finScale = (f >= 184) ? easeOutBack(finIn, 1.55) * finOut : 0.0;
  if (finScale > 0.08) {
    const finaleStars = [
      [-715, -1465, 68, 31,  1, 0.5],
      [ 710, -1455, 64, 29, -1, 1.9],
      [-705,  1480, 66, 30, -1, 3.2],
      [ 715,  1470, 70, 32,  1, 4.6],
    ];
    for (const [fx, fy, oR, iR, dir, ph] of finaleStars) {
      drawComicStar(
        CX + fx * (0.90 + 0.10 * finScale),
        CY + fy * (0.90 + 0.10 * finScale),
        oR * finScale,
        iR * finScale,
        dir * (tSec * 1.45 + ph),
        '#FAF6E6',
        '#FBE04E',
        9.5,
        smoothstep(0.08, 0.22, finScale)
      );
    }
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Pixel-exact alignment with Canvas2D burst center (CX=1080, CY=1880 on 2160x3840 -> uv.y = 1.0 - 1880/3840)
const vec2 CENTER_UV    = vec2(0.50, 0.5104167);
// 15-degree classic Cyan CMYK screenprint rotation for Hexagonal Ben-Day Halftone Lattice
const mat2 ROT15        = mat2( 0.96592583, -0.25881905,  0.25881905,  0.96592583);
const mat2 ROT15_INV    = mat2( 0.96592583,  0.25881905, -0.25881905,  0.96592583);
const mat2 ROT_PAPER_A  = mat2( 0.81915204, -0.57357644,  0.57357644,  0.81915204);
const mat2 ROT_PAPER_B  = mat2( 0.34202014,  0.93969262, -0.93969262,  0.34202014);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float wrapPi(float a) {
  return mod(a + PI, TAU) - PI;
}

// Warm archival comic-paper micro-tooth & cotton rag fiber (3 fast rotated vnoise taps, zero moire)
float sampleArchivalComicPaper(vec2 pxRef) {
  float cloud = vnoise(ROT_PAPER_A * (pxRef * 0.011)) - 0.5;
  float fiber = vnoise(ROT_PAPER_B * (pxRef * vec2(0.050, 0.142)) + vec2(9.2, 4.1)) - 0.5;
  float tooth = vnoise(ROT_PAPER_A * (pxRef * 0.235) + vec2(17.6, 7.9)) - 0.5;
  return cloud * 0.30 + fiber * 0.35 + tooth * 0.35;
}

// Analytical 28-Wedge Rotating Electric Cerulean-Teal Sunburst with Exact 1.5px Pixel-Metric AA
float evalSunburstWedgeMask(float theta, float rIso, float rotAng, float pxUnit) {
  const float PAIRS = 14.0;
  float pairW = TAU / PAIRS;
  float aRot = mod(theta - rotAng + TAU * 4.0, TAU);
  float baseIdx = floor(aRot / pairW);
  float aaAng = (1.55 * pxUnit) / max(rIso, 0.015);

  float insideCyan = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + PAIRS, PAIRS);
    float jStart = 0.130 * sin(k * 2.51 + 0.65) + 0.052 * cos(k * 4.33 - 0.72);
    float jMid   = 0.140 * cos(k * 3.27 - 0.85) + 0.048 * sin(k * 5.09 + 1.10);

    float a0 = (k + jStart) * pairW;
    float a1 = (k + 0.50 + jMid) * pairW;

    float dFromStart = wrapPi(aRot - a0);
    float dToMid     = wrapPi(a1 - aRot);

    float cyanSigned = min(dFromStart, dToMid);
    if (cyanSigned > -aaAng * 3.0) {
      float cov = smoothstep(-aaAng, aaAng, cyanSigned);
      insideCyan = max(insideCyan, cov);
    }
  }
  return clamp(insideCyan, 0.0, 1.0);
}

// Balanced 360-deg Analytical Radial Comic Speedlines (24 Crisp Cream + 24 Deep Ink-Indigo across 9:16 skies)
vec2 evalRadialSpeedAccents(float theta, float rIso, float rBurst, float pxUnit, float tSec) {
  const float N_RAYS = 48.0;
  float rotSlow = tSec * 0.21;
  float aRot = mod(theta - rotSlow + TAU * 4.0, TAU);
  float baseIdx = floor((aRot / TAU) * N_RAYS);
  float unit4k = 1.0 / 2160.0;
  float aaW = 1.45 * pxUnit;

  float covInk   = 0.0;
  float covCream = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + N_RAYS, N_RAYS);
    float h0 = hash11(k * 2.137 + 17.3);
    float h1 = hash11(k * 3.719 + 51.8);
    float h2 = hash11(k * 6.491 + 87.2);

    bool isCream = (mod(k, 2.0) < 0.5);
    float pairIdx = floor(k * 0.5);

    float rayAng = ((k + 0.5 + (h1 - 0.5) * 0.54) / N_RAYS) * TAU;
    float dTheta = wrapPi(aRot - rayAng);
    float absPerp = abs(dTheta * rIso);
    if (absPerp > 13.0 * unit4k + 3.0 * pxUnit) continue;

    float basePhase = mod(pairIdx, 3.0) / 3.0 + (h0 - 0.5) * 0.14;
    float speed = isCream ? mix(0.28, 0.37, h2) : mix(0.26, 0.41, h2);
    float cyc = fract(basePhase + tSec * speed);
    float rCenter = mix(0.84, 1.72, cyc);
    float halfLen = isCream ? mix(0.16, 0.28, h0) : mix(0.14, 0.25, h0);
    float u = (rBurst - rCenter) / halfLen;
    if (abs(u) >= 1.0) continue;

    float life = smoothstep(0.0, 0.16, cyc) * (1.0 - smoothstep(0.80, 1.0, cyc));
    float taper = pow(max(0.0, 1.0 - u * u), 1.32);
    float hw = (isCream ? mix(2.7, 5.5, h2) : mix(2.4, 5.0, h2)) * unit4k * taper;
    float hwEff = max(hw, 0.55 * pxUnit);
    float subPx = clamp(hw / (0.85 * pxUnit), 0.0, 1.0);
    float cov = smoothstep(hwEff + aaW, hwEff - aaW, absPerp) * subPx * life;

    if (isCream) {
      covCream = max(covCream, cov * smoothstep(0.86, 1.08, rBurst));
    } else {
      covInk = max(covInk, cov * smoothstep(0.86, 1.10, rBurst));
    }
  }
  return vec2(covInk, covCream);
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 px = uv * uRes;

  // Isotropic vertical 9:16 coordinate space (x in [-0.5..0.5], y in [-0.889..0.889])
  float invAspect = uRes.y / uRes.x;
  vec2  p         = (uv - CENTER_UV) * vec2(1.0, invAspect);
  float pxUnit    = 1.0 / uRes.x;
  float rIso      = length(p);
  float theta     = atan(p.y, p.x);

  // Portrait burst-conformal normalized radius (hugs the 735x935 starburst cleanly!)
  vec2  burstEllP = p / vec2(0.45, 0.62);
  float rBurst    = length(burstEllP);

  float tSec = uFrame / 24.0;
  // Continuous lively sunburst rotation (~174 deg over 10s -> 4 completely unique ray angles on strip!)
  float burstRot = tSec * 0.304 + 0.13 * sin(tSec * 0.92);

  // Resolution-invariant 4K pixel coordinates based on width=2160
  vec2  pxRef      = px * (2160.0 / uRes.x);
  float paperTooth = sampleArchivalComicPaper(pxRef);

  // =========================================================================
  // LAYER 1A: 28-WEDGE ELECTRIC CERULEAN-TEAL SUNBURST FIELD (#007A99 .. #00B8D4)
  // =========================================================================
  float wedgeMask   = evalSunburstWedgeMask(theta, rIso, burstRot, pxUnit);
  float cornerDepth = smoothstep(0.42, 1.68, rBurst);
  float centerGlow  = exp(-rBurst * rBurst * 1.45);

  // Deep Cerulean-Teal wedge: #0092B4 center -> #007A99 mid -> #043C52 outer corner
  vec3 tealCenter = vec3(0.004, 0.285, 0.455);
  vec3 tealCorner = vec3(0.002, 0.048, 0.095);
  vec3 colTeal    = mix(tealCenter, tealCorner, cornerDepth);

  // Bright Electric Aqua-Cyan wedge: #1DD4EA center -> #00B8D4 mid -> #006882 outer corner
  vec3 cyanCenter = vec3(0.018, 0.630, 0.805);
  vec3 cyanCorner = vec3(0.003, 0.140, 0.235);
  vec3 colCyan    = mix(cyanCenter, cyanCorner, cornerDepth);

  vec3 bgLin = mix(colTeal, colCyan, wedgeMask);
  // Subtle radiant aqua spotlight directly behind the comic explosion
  bgLin += vec3(0.016, 0.235, 0.315) * centerGlow * 0.48;

  // =========================================================================
  // LAYER 1B: 15-DEGREE HEXAGONAL SCREENPRINT BEN-DAY HALFTONE MATRIX (50px @ 2160w -> 0% Moire!)
  // Strictly disjoint inner aqua-cyan halo ring + dead-zone ray moat [0.90..0.99] + outer #0F172A shading!
  // =========================================================================
  float pitch4k = 50.0 * (uRes.x / 2160.0);
  vec2  gUv     = ROT15 * (px / pitch4k);
  const vec2 HEX_S = vec2(1.0, 1.7320508);
  vec2  ha = mod(gUv, HEX_S) - 0.5 * HEX_S;
  vec2  hb = mod(gUv - 0.5 * HEX_S, HEX_S) - 0.5 * HEX_S;
  vec2  cellLocal   = (dot(ha, ha) < dot(hb, hb)) ? ha : hb;
  vec2  cellCenterG = gUv - cellLocal;
  float dotDist     = length(cellLocal);
  float aaDot       = 1.45 / max(pitch4k, 2.0);

  // Evaluate contour strictly at dot center -> 100% circular razor-sharp Ben-Day dots!
  vec2  cellPx      = ROT15_INV * (cellCenterG * pitch4k);
  vec2  cellP       = (cellPx / uRes - CENTER_UV) * vec2(1.0, invAspect);
  float cellBurst   = length(cellP / vec2(0.45, 0.62));
  float cellAng     = atan(cellP.y, cellP.x);
  float cellContour = cellBurst + 0.048 * cos(cellAng * 4.0 + tSec * 0.48);

  // 1) Inner Luminous Aqua-Cyan Halo Ben-Day Dots: strictly confined to cellContour <= 0.90
  float auraBelt  = smoothstep(0.56, 0.72, cellContour) * (1.0 - smoothstep(0.77, 0.90, cellContour));
  float auraPulse = 0.87 + 0.13 * sin(tSec * 2.5 - cellBurst * 3.8 + cellAng * 2.0);
  float dotRAura  = clamp(auraBelt * auraPulse * 0.305, 0.0, 0.315) * step(cellContour, 0.90);
  float gateAura  = smoothstep(0.078, 0.122, dotRAura);
  float maskAura  = smoothstep(dotRAura + aaDot, dotRAura - aaDot, dotDist) * gateAura;

  vec3 aquaHaloDot = mix(vec3(0.055, 0.735, 0.865), vec3(0.145, 0.835, 0.915), wedgeMask);
  bgLin = mix(bgLin, aquaHaloDot, maskAura * 0.64);

  // --- Clean 0.09 dead-zone moat [0.90..0.99]: pure electric cerulean/cyan rays, ZERO dot overlap! ---

  // 2) Outer Deep Ink-Indigo (#0F172A) Corner & Vertical Sky Shading Ben-Day Dots: cellContour >= 0.99
  float cornerBias = smoothstep(0.99, 1.66, cellContour);
  float dotRCorner = clamp(pow(cornerBias, 1.06) * 0.425, 0.0, 0.430) * step(0.99, cellContour);
  float gateCorner = smoothstep(0.078, 0.122, dotRCorner);
  float maskCorner = smoothstep(dotRCorner + aaDot, dotRCorner - aaDot, dotDist) * gateCorner;

  vec3 indigoInkDot = vec3(0.0045, 0.0105, 0.030); // Deep #0F172A ink-indigo
  bgLin = mix(bgLin, indigoInkDot, maskCorner * 0.88);

  // =========================================================================
  // LAYER 1C: 360-DEG BALANCED RADIAL COMIC SPEEDLINES (Crisp Cream + Deep Ink-Indigo)
  // =========================================================================
  vec2 speedAcc = evalRadialSpeedAccents(theta, rIso, rBurst, pxUnit, tSec);
  bgLin = mix(bgLin, vec3(0.0045, 0.011, 0.032), speedAcc.x * 0.76);
  bgLin = mix(bgLin, vec3(0.905, 0.875, 0.785),  speedAcc.y * 0.80);

  // =========================================================================
  // LAYER 2 COMPOSITE: NATIVE 4K VERTICAL CANVAS2D STARBURST, "NEW!", "OUT NOW" & PROPS
  // =========================================================================
  vec4  fgTex = textureLod(uCanvasTex, clamp(uv, vec2(0.0002), vec2(0.9998)), 0.0);
  vec3  fgLin = pow(max(fgTex.rgb, vec3(0.0)), vec3(2.2));
  float fgA   = clamp(fgTex.a, 0.0, 1.0);

  vec3 colLin = mix(bgLin, fgLin, fgA);

  // =========================================================================
  // UNIFIED ARCHIVAL COMIC SCREENPRINT FINISH (Cotton Paper Tooth + Vignette + TPDF Dither)
  // =========================================================================
  float lumaLin   = dot(colLin, vec3(0.2126, 0.7152, 0.0722));
  float toothGain = mix(0.050, 0.112, smoothstep(0.015, 0.28, lumaLin));
  colLin *= (1.0 + paperTooth * toothGain);

  // Subtle archival comic-poster print vignette preserving bright vivid teal center
  vec2  vRel     = (uv - 0.5) * vec2(0.92, 1.0);
  float printVig = clamp(1.012 - dot(vRel, vRel) * 0.24, 0.885, 1.012);
  colLin *= printVig;

  // Color-preserving soft highlight shoulder (linear 0.935 -> sRGB ~247.3/255, strictly 0.0000% clip252!)
  vec3  mapped = max(colLin, vec3(0.0));
  float maxC   = max(mapped.r, max(mapped.g, mapped.b));
  const float KNEE = 0.86;
  const float CAP  = 0.935;
  if (maxC > KNEE) {
    float ex = maxC - KNEE;
    float k  = KNEE + ex / (1.0 + ex / (CAP - KNEE));
    mapped *= (k / maxC);
  }
  vec3 srgb = pow(clamp(mapped, 0.0, CAP), vec3(1.0 / 2.2));

  // Fine archival screenprint micro-grain + 10-bit TPDF anti-banding dither (CAMBI <= 1.0)
  float g1 = hash12(floor(pxRef * 0.5) + vec2(uFrame * 11.31, uFrame * 5.73));
  float g2 = hash12(floor(pxRef * 0.5) + vec2(uFrame * 3.17 + 29.4, uFrame * 9.41 + 17.2));
  srgb += (g1 - g2) * 0.0045;

  float d1 = hash12(px + vec2(0.41, 0.79));
  float d2 = hash12(px + vec2(13.17, 6.23));
  srgb += (d1 - d2) * (1.20 / 255.0);

  fragColor = vec4(clamp(srgb, 0.0, 249.0 / 255.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n53_03_vibrant_comic_popart_new_burst_vertical',
  slug: 'vibrant_comic_popart_new_burst_vertical',
  title: 'Vibrant retro comic pop art NEW burst radial speedlines vertical 4K',
  filename: 'Vibrant retro comic pop art NEW burst radial speedlines vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  stillFrame: 120,
  stripFrames: [20, 76, 136, 212],
  canvas2dScale: 1.0,
  aspect: '9:16',
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'vibrant',
  loop: false,
  monochrome: false,
  genre: 'ecommerce_popart_promo',
  archetype: 'arch_comic_popart_burst',
  archetypeUsed: 'arch_comic_popart_burst',
  lightingGrammar: 'L13_GRAPHIC_KINETIC_POP',
};
