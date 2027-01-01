// NonAI_050 — NEW V12 SEED (c50_12 / n50_06) — arch_comic_popart_burst
// Title: Vibrant retro comic pop art Thank You burst radial speedlines 4K
// Native 16:9 Widescreen (3840x2160) | 24fps | 240 frames (10.0s, progressive_utility, loop: false) | Vibrant Mode
// Genre: ecommerce_popart_promo | Archetype: arch_comic_popart_burst | Lighting Grammar: L13_GRAPHIC_KINETIC_POP
// Full-frame 10s ready-to-use retro screenprint comic pop-art burst (ZERO chroma green screen, ZERO trademarks).
//
// Craft Architecture:
//   - Layer 1 (WebGL2 Single-Pass Analytical GLSL @ 4K):
//       * 28-wedge rotating Royal Cobalt (#163E9C) & Vibrant Azure (#2164D6) sunburst with varied kinetic ray widths
//         and exact 1.5px pixel-metric analytical AA + luminous azure inner aura behind the explosion.
//       * Authentic 45-degree Ben-Day halftone dot matrix (54px pitch @ 4K -> 13.5px @ 540p, 6.75x Nyquist -> ZERO moire!):
//         deep navy-indigo corner shading dots + inner luminous sky-azure radiant halftone halo ring.
//       * Analytical radial impact speed-slivers & cream horizon accent darts (3-neighbor seam-free polar AA).
//   - Layer 2 (Canvas2D @ 3840x2160 native canvas2dScale: 1.0 -> uCanvasTex, Bundled SIL OFL StudioComic ONLY):
//       * Multi-layered asymmetric concave-flared comic explosion plaque: hard-offset obsidian ink drop shadow,
//         outer 16-point Vermilion Crimson burst with clipped 45-deg oxblood Ben-Day dots & thick ink outline,
//         inner 14-point Sunburst Marigold Yellow burst with clipped 45-deg tangerine-crimson Ben-Day lower-lobe shading,
//         warm-cream upper-left comic rim highlight, and hand-inked valley speed-ticks.
//       * Custom hand-lettered stacked "THANK" / "YOU!" hero typography in bundled StudioComic (Bangers-Regular.ttf)
//         on heroic -5.5 deg tilt with solid 3D swept obsidian block extrusion, bold round-joined ink contour,
//         warm-ivory print gradient, specular top gloss ribbon, warm-gold base bevel, and comic catchlight ticks.
//       * Popping comic accents (6 5-point comic stars, 2 diagonal comic lightning bolts, 6 speed-spark teardrops,
//         and 2 pulsing broken ink-and-cream comic shockwave rings) — strictly inside safe frame margins.
//   - Unified Print Finish (WebGL2 GLSL over BOTH layers):
//       * Tactile 300gsm vintage comic-book cotton-rag paper fiber tooth & offset-ink grain unifying Canvas2D + WebGL2,
//         color-preserving soft highlight shoulder (<= 248/255, 0.0000% clip252), and 10-bit TPDF anti-banding dither.

import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const f = Math.max(0, Math.min(totalFrames - 1, frame));
  const tSec = f / 24.0;

  ctx.save();
  ctx.scale(W / 3840, H / 2160);

  const CX = 1920;
  const CY = 1086;
  const INK = '#10131D';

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
  // 4-BEAT KINETIC CHOREOGRAPHY (f18 Entrance -> f72 Impact -> f144 Bounce -> f210 Flare)
  // Designed so ALL 4 strip panels (f18, f72, f144, f210) tell a vivid, unmistakable story!
  // =========================================================================
  // Expressive entrance spring: at f=18 scale ~ 0.63 & dynamic -13.5 deg spin; settles cleanly by f=44!
  const uEnterRed = clamp01(f / 42);
  const uEnterYel = clamp01((f - 4) / 42);
  const uEnterTxt = clamp01((f - 6) / 40);
  const enterRed = easeOutBack(Math.pow(uEnterRed, 1.55), 1.60);
  const enterYel = easeOutBack(Math.pow(uEnterYel, 1.58), 1.80);
  const enterTxt = easeOutBack(Math.pow(uEnterTxt, 1.50), 1.50);

  // Distinct kinetic story beats: f72 Heroic Impact Peak, f144 Rhythmic Pop Dip, f210 Celebratory Flare
  const punch72  = Math.exp(-Math.pow((f - 72) / 16.0, 2));
  const dip144   = Math.exp(-Math.pow((f - 144) / 17.0, 2));
  const flare210 = Math.exp(-Math.pow((f - 210) / 17.0, 2));
  const postEntrance = smoothstep(34, 52, f);

  // Out-of-phase comic squash/breathe rhythm (red & yellow counter-pulse!)
  const beatWave    = Math.sin((f - 48) * 0.105) * postEntrance;
  const beatCounter = Math.cos((f - 48) * 0.105 + 0.72) * postEntrance;

  const redScale = 0.14 + 0.86 * enterRed + 0.068 * punch72 - 0.068 * dip144 + 0.048 * flare210 + 0.022 * beatWave;
  const yelScale = 0.10 + 0.90 * enterYel + 0.082 * punch72 - 0.048 * dip144 + 0.060 * flare210 - 0.026 * beatCounter;
  const txtScale = 0.12 + 0.88 * enterTxt + 0.062 * punch72 - 0.056 * dip144 + 0.044 * flare210 + 0.018 * beatWave;

  // Heroic -5.5 deg tilt at f120 still; expressive dynamic swing across strip panels!
  // f18: ~-13.2 deg | f72: ~-2.6 deg | f120: ~-5.5 deg | f144: ~-8.6 deg | f210: ~-3.7 deg
  const deg = Math.PI / 180;
  const enterSpin = Math.pow(1 - clamp01(f / 44), 1.8) * (-13.0);
  const baseTiltDeg = -5.5 + enterSpin + 3.0 * punch72 - 3.1 * dip144 + 1.9 * flare210 + 0.85 * Math.sin((tSec - 5.0) * 2.1);
  const redRot = (baseTiltDeg * 0.44 + 2.2 * Math.sin((tSec - 5.0) * 1.55)) * deg;
  const yelRot = (baseTiltDeg * 0.58 - 2.3 * Math.cos((tSec - 5.0) * 1.85)) * deg;
  const txtRot = baseTiltDeg * deg;

  // Expressive vertical spring bounce
  const burstDy = -22 * punch72 + 20 * dip144 - 14 * flare210 + (1 - clamp01(enterRed)) * 75;

  // Helper: Hand-crafted sculptural asymmetric concave-flared comic starburst (ZERO crossed/pinched spikes!)
  function traceComicBurst(numSpikes, rxOuter, ryOuter, rxInner, ryInner, seed, phaseBias) {
    const pts = [];
    const total = numSpikes * 2;
    for (let i = 0; i < total; i++) {
      const isTip = (i % 2) === 0;
      const k = Math.floor(i / 2);
      const baseAng = (i / total) * Math.PI * 2 + phaseBias;
      // Controlled Silver-Age asymmetry: bold varied rhythm without thin pinched needles!
      const angJitter = (Math.sin(k * 2.71 + seed) * 0.24 + Math.cos(k * 4.13 - seed) * 0.14)
        * (Math.PI / numSpikes) * (isTip ? 0.42 : 0.22);
      const ang = baseAng + angJitter;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      // Balanced diagonal framing flare (avoids overly long 6:00 or 3:00 spikes!)
      const diagBoost = 1.0 + 0.055 * Math.abs(Math.sin(2 * ang));
      const rVar = isTip
        ? (0.94 + 0.105 * Math.sin(k * 3.19 + seed * 1.7) + 0.045 * Math.cos(k * 5.07 - seed)) * diagBoost
        : (0.96 + 0.055 * Math.cos(k * 2.43 + seed * 2.3));
      const rx = (isTip ? rxOuter : rxInner) * rVar;
      const ry = (isTip ? ryOuter : ryInner) * rVar;
      pts.push({ x: ca * rx, y: sa * ry, isTip, ang });
    }

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < total; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % total];
      // Crisp sculptural comic concavity (pull=0.928 gives flared points without razor-thin necks!)
      const mx = (p0.x + p1.x) * 0.5;
      const my = (p0.y + p1.y) * 0.5;
      const pull = 0.928;
      ctx.quadraticCurveTo(mx * pull, my * pull, p1.x, p1.y);
    }
    ctx.closePath();
    return pts;
  }

  // Helper: Draw 45-degree Ben-Day halftone dots inside current clip region (zero moire: pitch >= 56px @ 4K!)
  function fillClippedBenDay45(halfW, halfH, pitch, dotColor, maxFrac, gradDirX, gradDirY, rampStart, rampEnd) {
    const invSqrt2 = Math.SQRT1_2;
    const maxR = Math.hypot(halfW, halfH) + pitch * 2;
    const nMax = Math.ceil(maxR / pitch);
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    for (let iu = -nMax; iu <= nMax; iu++) {
      for (let iv = -nMax; iv <= nMax; iv++) {
        const u = iu * pitch;
        const v = iv * pitch;
        const x = (u - v) * invSqrt2;
        const y = (u + v) * invSqrt2;
        if (Math.abs(x) > halfW + pitch || Math.abs(y) > halfH + pitch) continue;
        const ellR = Math.hypot(x / halfW, y / halfH);
        const dirProj = (x / halfW) * gradDirX + (y / halfH) * gradDirY;
        const tone = ellR * 0.58 + dirProj * 0.62;
        const w = smoothstep(rampStart, rampEnd, tone);
        const rad = w * maxFrac * pitch;
        if (rad < 3.6) continue;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  // Helper: Crisp 5-point comic star with hard-offset shadow, inner bevel facet, and bold ink outline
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

    // Offset comic ink shadow
    traceStar(strokeW * 1.15, strokeW * 1.35);
    ctx.fillStyle = INK;
    ctx.fill();

    // Main star body with warm print gradient
    traceStar(0, 0);
    const g = ctx.createLinearGradient(-outerR * 0.6, -outerR, outerR * 0.6, outerR);
    g.addColorStop(0, fillTop);
    g.addColorStop(1, fillBot);
    ctx.fillStyle = g;
    ctx.fill();

    // Crisp upper-left comic specular facet inside star
    ctx.save();
    ctx.clip();
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -outerR * 0.92);
    ctx.lineTo(innerR * 0.28, -innerR * 0.18);
    ctx.lineTo(-outerR * 0.85, -outerR * 0.22);
    ctx.closePath();
    ctx.fillStyle = 'rgba(252, 246, 224, 0.50)';
    ctx.fill();
    ctx.restore();

    // Bold obsidian ink outline
    traceStar(0, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeW;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.restore();
  }

  // Helper: Hand-drawn 2-kink comic lightning bolt
  function drawComicBolt(x, y, scale, rot, alpha) {
    if (alpha <= 0.01 || scale <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);

    const pts = [
      [-14, -152],
      [ 74, -138],
      [ 16,  -22],
      [ 88,  -12],
      [-58,  160],
      [-14,   28],
      [-82,   18],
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

    // Hard-offset ink shadow
    traceBolt(16 * scale, 18 * scale);
    ctx.fillStyle = INK;
    ctx.fill();

    // Vibrant electric yellow-amber fill
    traceBolt(0, 0);
    const g = ctx.createLinearGradient(-70 * scale, -140 * scale, 70 * scale, 150 * scale);
    g.addColorStop(0, '#FBE14E');
    g.addColorStop(0.55, '#F6BE20');
    g.addColorStop(1, '#EC8C16');
    ctx.fillStyle = g;
    ctx.fill();

    // Crisp cream specular edge highlight along upper-left bolt bevel
    ctx.save();
    ctx.clip();
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(252, 246, 224, 0.72)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -132);
    ctx.lineTo(-58, 4);
    ctx.stroke();
    ctx.restore();

    // Bold ink outline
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

  // Helper: Bold clean comic shockwave speed-arcs drawn FIRST (strictly behind starburst & all props!)
  // Supports explicit prop-free angular bays [aStartDeg, aEndDeg, isGold] so arcs NEVER cross stars/bolts/teardrops!
  function drawShockwaveRing(progress, thickScale, minRx, maxRx, minRy, maxRy, arcBaysDeg) {
    if (progress <= 0.0 || progress >= 1.0) return;
    const pEase = easeOutCubic(progress);
    const fadeIn = smoothstep(0.0, 0.14, progress);
    const fadeOut = 1.0 - smoothstep(0.68, 1.0, progress);
    const alpha = fadeIn * fadeOut;
    if (alpha <= 0.01) return;

    const rx = minRx + pEase * (maxRx - minRx);
    const ry = minRy + pEase * (maxRy - minRy);
    const strokeW = (22 * (1 - 0.30 * pEase)) * thickScale;

    ctx.save();
    ctx.globalAlpha = alpha * 0.94;
    ctx.translate(CX, CY + burstDy * 0.25);

    for (let i = 0; i < arcBaysDeg.length; i++) {
      const [startDeg, endDeg, isGold] = arcBaysDeg[i];
      const midDeg = (startDeg + endDeg) * 0.5;
      const halfSpan = ((endDeg - startDeg) * 0.5) * (1 - 0.14 * pEase);
      const a0 = (midDeg - halfSpan) * deg;
      const a1 = (midDeg + halfSpan) * deg;

      // Crisp obsidian-ink comic drop shadow & outline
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

      // Vibrant opaque cream & sunburst-gold inner arc stroke
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
      ctx.strokeStyle = isGold ? '#FAD02E' : '#FAF4E0';
      ctx.lineWidth = strokeW;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    ctx.restore();
  }

  // =========================================================================
  // LAYER 2A: EXPANDING COMIC SHOCKWAVE RINGS — DRAWN STRICTLY FIRST (BEHIND ALL PROPS!)
  // Curated prop-free angular bays guarantee ZERO crossings over bolts, stars, teardrops, or spike tips!
  // =========================================================================
  // Wave #1 (Entrance f2..f48): tight vibrant 8-arc explosion ring in the completely open moat around springing f18 burst!
  drawShockwaveRing((f - 2) / 46, 1.00, 740, 1340, 455, 780, [
    [-102,  -78, false],
    [ -56,  -38, true ],
    [ -16,   -2, false],
    [  14,   32, false],
    [  78,  102, false],
    [ 124,  142, true ],
    [ 164,  178, false],
    [-166, -148, true ],
  ]);
  // Wave #2 (Impact Punch f48..f96): 6 crisp shockwave arcs ONLY in verified prop-free bays at f72 peak!
  drawShockwaveRing((f - 48) / 48, 0.94, 1260, 1525, 745, 890, [
    [-101,  -79, false], // 12:00 top-center open sky between 11:15 & 12:45 teardrops
    [  79,  101, false], // 6:00  bottom-center open sky between 6:45 & 5:15 teardrops
    [-141, -128, true ], // 10:50 upper-left open bay between 10:30 star & 11:15 teardrop
    [  39,   52, true ], // 4:50  lower-right open bay between 4:30 star & 5:15 teardrop
    [ -21,  -13, false], // 2:20  upper-right open bay between 1:30 & 2:30 stars
    [ 159,  167, false], // 8:20  lower-left open bay between 7:30 & 8:30 stars
  ]);
  // Wave #3 (Celebration Flare f186..f238): 6 crisp celebratory arcs cleanly clear of f210 flare stars & outer props!
  drawShockwaveRing((f - 186) / 52, 0.94, 1260, 1520, 745, 888, [
    [-101,  -79, true ], // 12:00 top-center open bay
    [  79,  101, true ], // 6:00  bottom-center open bay
    [-163, -155, false], // 9:55  open pocket between left bolt & 10:30 star
    [  17,   25, false], // 3:55  open pocket between right bolt & 4:30 star
    [ -21,  -13, false], // 2:20  open pocket between 1:30 & 2:30 stars
    [ 159,  167, false], // 8:20  open pocket between 7:30 & 8:30 stars
  ]);

  // =========================================================================
  // LAYER 2B & 2C: OUTER 16-POINT VERMILION CRIMSON COMIC EXPLOSION STARBURST
  // Compact sculptural silhouette (rx=1235, ry=730) guarantees >=150px clear sky before bolts even at peak f72!
  // =========================================================================
  ctx.save();
  ctx.translate(CX, CY + burstDy);
  ctx.scale(redScale, redScale);
  ctx.rotate(redRot);

  // 2B. Bold hard-offset obsidian-ink drop shadow (+28px, +32px down-right at 4K)
  ctx.save();
  ctx.translate(28, 32);
  traceComicBurst(16, 1235, 730, 865, 508, 1.37, 0.08);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  // 2C. Outer Vermilion Crimson Burst Fill + Clipped 45-deg Deep Oxblood Ben-Day Halftone Dots
  traceComicBurst(16, 1235, 730, 865, 508, 1.37, 0.08);
  const redGrad = ctx.createRadialGradient(-160, -140, 120, 40, 40, 1300);
  redGrad.addColorStop(0.00, '#EE3E30');
  redGrad.addColorStop(0.55, '#DC2825');
  redGrad.addColorStop(1.00, '#B91A1E');
  ctx.fillStyle = redGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Clipped 45-deg Ben-Day shading dots along outer lower-right shadow spikes (56px pitch -> 0% moire!)
  fillClippedBenDay45(1260, 755, 56, '#7C0F16', 0.37, 0.72, 0.69, 0.24, 1.22);
  // Directional UPPER-LEFT sunlit rim catchlight ONLY (+14,+16 pushes stroke inside top-left edge;
  // linear gradient zeroes completely before midline so bottom-right Ben-Day dots stay 100% rich & crisp!)
  const redRimGrad = ctx.createLinearGradient(-1180, -720, 260, 180);
  redRimGrad.addColorStop(0.00, 'rgba(255, 198, 160, 0.56)');
  redRimGrad.addColorStop(0.52, 'rgba(255, 184, 142, 0.24)');
  redRimGrad.addColorStop(0.72, 'rgba(255, 184, 142, 0.00)');
  redRimGrad.addColorStop(1.00, 'rgba(255, 184, 142, 0.00)');
  ctx.strokeStyle = redRimGrad;
  ctx.lineWidth = 34;
  ctx.translate(14, 16);
  traceComicBurst(16, 1235, 730, 865, 508, 1.37, 0.08);
  ctx.stroke();
  ctx.restore();

  // Outer Vermilion thick obsidian ink contour (16px round-joined)
  traceComicBurst(16, 1235, 730, 865, 508, 1.37, 0.08);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 16;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // =========================================================================
  // LAYER 2D: INNER 14-POINT SUNBURST MARIGOLD-YELLOW COMIC STARBURST
  // Cleanly nested inside outer crimson burst with generous golden heart for "THANK YOU!"
  // =========================================================================
  ctx.save();
  ctx.translate(CX, CY + burstDy);
  ctx.scale(yelScale, yelScale);
  ctx.rotate(yelRot);

  // Inner cutout shadow cast onto red burst (+15px, +18px down-right)
  ctx.save();
  ctx.translate(15, 18);
  traceComicBurst(14, 1005, 598, 745, 448, 4.92, 0.22);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  // Rich Sunburst Marigold-Yellow radial screenprint gradient (capped below 248/255!)
  const yelPts = traceComicBurst(14, 1005, 598, 745, 448, 4.92, 0.22);
  const yelGrad = ctx.createRadialGradient(-180, -140, 90, 60, 80, 1010);
  yelGrad.addColorStop(0.00, '#FAE24C');
  yelGrad.addColorStop(0.50, '#F6C424');
  yelGrad.addColorStop(1.00, '#EC9C14');
  ctx.fillStyle = yelGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Authentic Roy Lichtenstein 45-deg warm tangerine-crimson Ben-Day dots sweeping lower-outer shadow lobe!
  fillClippedBenDay45(1030, 625, 56, '#E24618', 0.36, 0.54, 0.84, 0.22, 1.22);
  // Directional UPPER-LEFT warm-cream rim highlight ONLY (+12,+14 pushes stroke inside upper-left lit edge;
  // linear gradient masks to 0.0 before bottom-right shadow side -> ZERO washed-out/half-sliced Ben-Day dots!)
  const yelRimGrad = ctx.createLinearGradient(-960, -580, 220, 140);
  yelRimGrad.addColorStop(0.00, 'rgba(252, 248, 228, 0.72)');
  yelRimGrad.addColorStop(0.50, 'rgba(252, 246, 224, 0.30)');
  yelRimGrad.addColorStop(0.70, 'rgba(252, 246, 224, 0.00)');
  yelRimGrad.addColorStop(1.00, 'rgba(252, 246, 224, 0.00)');
  ctx.strokeStyle = yelRimGrad;
  ctx.lineWidth = 28;
  ctx.translate(12, 14);
  traceComicBurst(14, 1005, 598, 745, 448, 4.92, 0.22);
  ctx.stroke();
  ctx.restore();

  // Hand-inked Jack Kirby style comic tension speed-ticks tucked cleanly inside alternating yellow valleys
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  for (let i = 1; i < yelPts.length; i += 4) {
    const vp = yelPts[i];
    const rLen = Math.hypot(vp.x, vp.y);
    const ux = vp.x / rLen;
    const uy = vp.y / rLen;
    ctx.beginPath();
    ctx.moveTo(vp.x - ux * 22, vp.y - uy * 22);
    ctx.lineTo(vp.x - ux * 64, vp.y - uy * 64);
    ctx.stroke();
  }

  // Bold obsidian ink outline on inner yellow burst
  traceComicBurst(14, 1005, 598, 745, 448, 4.92, 0.22);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 13.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // =========================================================================
  // LAYER 2E: HERO CALLOUT TYPOGRAPHY — "THANK" / "YOU!" (Bundled StudioComic ONLY!)
  // =========================================================================
  // Custom per-glyph comic hand-lettering with solid 3D swept block extrusion,
  // vermilion offset pop bevel, crisp round-joined ink contour & comic 2-tone specular ivory fill!
  function drawComicWord(text, fontSize, yOffset, letterGap, xBias, bounceSeed) {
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
      const archY = -15 * (1 - normX * normX);
      const jitterY = Math.sin(i * 2.3 + bounceSeed) * 7 + (ch === '!' ? -5 : 0);
      const glyphRot = (normX * 2.5 + Math.cos(i * 1.9 + bounceSeed) * 1.0 + (ch === '!' ? 4.2 : 0)) * deg;
      glyphs.push({ ch, x: gx, y: yOffset + archY + jitterY, rot: glyphRot });
      cursor += w + letterGap;
    }

    const outlineW = Math.round(fontSize * 0.088);
    const extSteps = 23;
    const extDx = 1.55;
    const extDy = 1.92;

    // Pass 1: Solid 3D Comic Block Extrusion Shadow (swept down-right, ZERO stepping gaps!)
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

    // Pass 2: Bold Vermilion-Crimson Under-Bevel Kick (+9px, +10px) for authentic Silver-Age print punch
    ctx.strokeStyle = '#D92420';
    ctx.fillStyle = '#D92420';
    ctx.lineWidth = outlineW * 0.90;
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x + 9.0, g.y + 10.0);
      ctx.rotate(g.rot);
      ctx.strokeText(g.ch, 0, 0);
      ctx.restore();
    }

    // Pass 3: Main Bold Obsidian-Ink Outer Contour
    ctx.strokeStyle = INK;
    ctx.lineWidth = outlineW;
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      ctx.strokeText(g.ch, 0, 0);
      ctx.restore();
    }

    // Pass 4: Crisp Two-Zone Silver-Age Comic Specular Ivory-to-Buttercream Letter Fill (strictly <= 248/255!)
    for (const g of glyphs) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);

      const lg = ctx.createLinearGradient(0, -fontSize * 0.44, 0, fontSize * 0.44);
      lg.addColorStop(0.00, '#FAF6E8');
      lg.addColorStop(0.36, '#FAF4DE'); // Bright comic specular upper band
      lg.addColorStop(0.42, '#F5E8BE'); // Crisp hand-painted cel-gloss transition!
      lg.addColorStop(0.76, '#F1D690');
      lg.addColorStop(1.00, '#E7B954'); // Warm golden comic base bevel
      ctx.fillStyle = lg;
      ctx.fillText(g.ch, 0, 0);

      // Crisp micro-ink hairline separating letter fill from dark contour
      ctx.strokeStyle = 'rgba(16, 19, 29, 0.22)';
      ctx.lineWidth = 3.2;
      ctx.strokeText(g.ch, 0, 0);

      ctx.restore();
    }
  }

  ctx.save();
  ctx.translate(CX, CY + burstDy + 8);
  ctx.scale(txtScale, txtScale);
  ctx.rotate(txtRot);

  // Generously spaced stacked 2-line comic hero lettering centered comfortably inside the golden starburst!
  drawComicWord('THANK', 340, -172, 26, -16, 0.7);
  drawComicWord('YOU!',  418,  184, 30,  20, 2.4);
  ctx.restore();

  // =========================================================================
  // LAYER 2F: POPPING COMIC ACCENTS (6 Stars + 2 Lightning Bolts + 6 Speed-Spark Teardrops)
  // Exclusive 360-deg clockface sectors -> ZERO overlaps & >= 160px safe border margin across all 240f!
  // =========================================================================
  const accentLaunch = easeOutBack(clamp01((f - 6) / 40), 1.45);
  const accentFade = smoothstep(3, 14, f);

  // 6 Crisp 5-Point Comic Stars in exclusive open royal-cobalt bays (generous clearance from bolts, spikes & shockwaves!)
  const starSpecs = [
    // [dx, dy, outerR, innerR, spinDir, phase, isCream, sizePulseRate]
    [-1295, -650, 112, 51,  1, 0.2, false, 1.00], // 10:30 Upper-left hero yellow star
    [ 1335, -650, 102, 46, -1, 1.5, true,  1.20], // 1:30  Upper-right hero cream star
    [-1625,  210,  82, 37,  1, 2.7, true,  0.90], // 8:30  Lower-mid-left cream star (safe margin >= 200px)
    [ 1625, -195,  88, 40, -1, 3.8, false, 1.15], // 2:30  Upper-mid-right yellow star (safe margin >= 200px)
    [-1195,  695,  98, 44, -1, 4.9, false, 1.05], // 7:30  Lower-left hero yellow star
    [ 1225,  685, 116, 53,  1, 5.7, false, 1.10], // 4:30  Lower-right hero yellow star
  ];

  for (let i = 0; i < starSpecs.length; i++) {
    const [dx, dy, oR, iR, sDir, ph, isCream, rate] = starSpecs[i];
    const radialReach = 0.50 + 0.50 * accentLaunch + 0.042 * punch72 + 0.038 * flare210;
    const orbitX = Math.cos(tSec * 1.45 * rate + ph) * 24 * postEntrance;
    const orbitY = Math.sin(tSec * 1.75 * rate + ph) * 22 * postEntrance;
    const sx = CX + dx * radialReach + orbitX;
    const sy = CY + dy * radialReach + orbitY + burstDy * 0.40;
    const pulse = (0.85 + 0.19 * Math.sin(tSec * 3.1 * rate + ph) + 0.12 * punch72 + 0.14 * flare210) * Math.max(0.28, accentLaunch);
    const sRot = sDir * (tSec * 0.88 + ph) + 0.28 * punch72;
    const cTop = isCream ? '#FAF5E2' : '#FBE24C';
    const cBot = isCream ? '#F0DFB0' : '#F1A116';
    drawComicStar(sx, sy, oR * pulse, iR * pulse, sRot, cTop, cBot, 11.5 * clamp01(pulse + 0.25), accentFade);
  }

  // 2 Crisp Angled Comic Lightning Bolts shifted cleanly outward (+0.04 UV inside action-safe margins!)
  // Guarantees >=150px open royal cobalt sky between rightmost crimson burst spike & right bolt even at peak f72!
  const boltLaunch = easeOutBack(clamp01((f - 8) / 38), 1.50);
  const boltPulse = 1.0 + 0.10 * punch72 - 0.07 * dip144 + 0.11 * flare210 + 0.05 * Math.sin(tSec * 4.2);
  const boltReach = 0.56 + 0.44 * boltLaunch;
  drawComicBolt(
    CX - 1635 * boltReach,
    CY - 275 * boltReach + Math.sin(tSec * 2.4) * 14,
    0.92 * Math.max(0.28, boltLaunch) * boltPulse,
    (-22 + 7 * Math.sin(tSec * 2.8)) * deg,
    accentFade
  );
  drawComicBolt(
    CX + 1640 * boltReach,
    CY + 280 * boltReach - Math.sin(tSec * 2.4) * 14,
    0.94 * Math.max(0.28, boltLaunch) * boltPulse,
    (156 - 7 * Math.sin(tSec * 2.8 + 1.1)) * deg,
    accentFade
  );

  // 6 Hand-Drawn Comic Speed-Spark Teardrops in EXCLUSIVE radial angles cleanly between stars, bolts & shockwaves!
  const dropSpecs = [
    // [angDeg, distBase, len, wid, color, phase]
    [-116, 1085, 122, 29, '#FAF4E0', 0.0], // 11:15 upper-left open bay
    [ -64, 1085, 116, 28, '#E8362B', 1.3], // 12:45 upper-right open bay
    [ -42, 1345, 108, 26, '#E8362B', 2.1], // 1:15  open upper-right sky bay
    [ 152, 1650, 108, 26, '#F8CB2E', 3.4], // 8:05  far lower-left open bay
    [ 116, 1085, 118, 28, '#FAF4E0', 4.2], // 6:45  lower-left open bay
    [  64, 1085, 120, 29, '#F8CB2E', 5.3], // 5:15  lower-right open bay
  ];

  for (let i = 0; i < dropSpecs.length; i++) {
    const [aDeg, dBase, dLen, dWid, col, ph] = dropSpecs[i];
    const ang = aDeg * deg;
    const surge = Math.sin(tSec * 2.9 + ph) * 30 * postEntrance + 34 * punch72 + 34 * flare210;
    const dist = dBase * (0.58 + 0.42 * accentLaunch) + surge;
    const px = CX + Math.cos(ang) * dist;
    const py = CY + Math.sin(ang) * dist * 0.84;
    const sc = (0.88 + 0.16 * Math.cos(tSec * 3.4 + ph) + 0.12 * flare210) * Math.max(0.24, accentLaunch);
    drawComicTeardrop(px, py, ang, dLen * sc, dWid * sc, col, 9.5 * clamp01(sc + 0.2), accentFade);
  }

  // Secondary Celebratory Sparkle Bursts during Panel 4 flare (f172..f238) — strictly clear of shockwave arcs & teardrops!
  const spark4 = smoothstep(172, 194, f) * (1.0 - smoothstep(226, 239, f));
  if (spark4 > 0.01) {
    const flareStars = [
      [-760, -795, 68, 31,  1, 0.4],
      [ 720, -815, 64, 29, -1, 1.8],
      [-745,  805, 62, 28, -1, 3.1],
      [ 755,  795, 68, 31,  1, 4.5],
    ];
    for (const [fx, fy, oR, iR, dir, ph] of flareStars) {
      const pop = easeOutBack(clamp01((f - 172) / 30), 1.55);
      drawComicStar(
        CX + fx * (0.88 + 0.12 * pop),
        CY + fy * (0.88 + 0.12 * pop),
        oR * pop,
        iR * pop,
        dir * (tSec * 1.45 + ph),
        '#FAF6E6',
        '#FBE04E',
        9.5,
        spark4
      );
    }
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

const vec2 CENTER_UV    = vec2(0.50, 0.50);
const mat2 ROT45        = mat2( 0.70710678, -0.70710678,  0.70710678,  0.70710678);
const mat2 ROT45_INV    = mat2( 0.70710678,  0.70710678, -0.70710678,  0.70710678);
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

// Tactile 300gsm vintage comic-book cotton-rag paper fiber & ink tooth (3 fast rotated vnoise taps, ZERO moire)
float sampleVintageComicPaper(vec2 pxRef) {
  float cloud  = vnoise(ROT_PAPER_A * (pxRef * 0.012)) - 0.5;
  float fiber  = vnoise(ROT_PAPER_B * (pxRef * vec2(0.052, 0.145)) + vec2(11.4, 3.7)) - 0.5;
  float tooth  = vnoise(ROT_PAPER_A * (pxRef * 0.245) + vec2(19.3, 8.7)) - 0.5;
  return cloud * 0.30 + fiber * 0.36 + tooth * 0.34;
}

// Analytical 28-Wedge Rotating Royal Cobalt & Azure Sunburst with Varied Kinetic Ray Widths & Exact 1.5px AA!
// 14 cobalt/azure pairs (28 wedges total), seam-free at atan(+-PI), laser-sharp from center to 4K corners.
float evalSunburstWedgeMask(float theta, float rIso, float rotAng, float pxUnit) {
  const float PAIRS = 14.0;
  float pairW = TAU / PAIRS;
  float aRot = mod(theta - rotAng + TAU * 4.0, TAU);
  float baseIdx = floor(aRot / pairW);
  float aaAng = (1.55 * pxUnit) / max(rIso, 0.015);

  float minSigned = 1e6;
  float insideAzure = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + PAIRS, PAIRS);
    // Deterministic varied angular width per wedge pair (strictly bounded so rays never invert!)
    float jStart = 0.135 * sin(k * 2.37 + 0.45) + 0.055 * cos(k * 4.19 - 0.80);
    float jMid   = 0.145 * cos(k * 3.13 - 0.90) + 0.050 * sin(k * 5.21 + 1.15);

    float kNext = mod(k + 1.0, PAIRS);
    float jNext = 0.135 * sin(kNext * 2.37 + 0.45) + 0.055 * cos(kNext * 4.19 - 0.80);

    float a0 = (k + jStart) * pairW;
    float a1 = (k + 0.50 + jMid) * pairW;
    float a2 = (k + 1.0 + jNext) * pairW;

    // Distance in wrapped angular space relative to wedge [a0, a1] (Azure) and [a1, a2] (Cobalt)
    float dFromStart = wrapPi(aRot - a0);
    float dToMid     = wrapPi(a1 - aRot);
    float dFromMid   = wrapPi(aRot - a1);
    float dToEnd     = wrapPi(a2 - aRot);

    // Check if angle lies inside Azure wedge [a0, a1]
    float azureSigned = min(dFromStart, dToMid);
    if (azureSigned > -aaAng * 3.0) {
      float cov = smoothstep(-aaAng, aaAng, azureSigned);
      insideAzure = max(insideAzure, cov);
    }
    // Keep compiler happy without unused warning
    minSigned = min(minSigned, abs(dFromMid) + abs(dToEnd));
  }
  return clamp(insideAzure, 0.0, 1.0);
}

// Balanced 360-deg Analytical Radial Comic Speedlines (24 Crisp Cream + 24 Deep Navy alternating across ALL 4 quadrants!)
// Deterministic alternating polarity + mod-3 staggered phases guarantee even 360-deg action energy on every frame!
vec2 evalRadialSpeedAccents(float theta, float rIso, float rEll, float pxUnit, float tSec) {
  const float N_RAYS = 48.0;
  float rotSlow = tSec * 0.22;
  float aRot = mod(theta - rotSlow + TAU * 4.0, TAU);
  float baseIdx = floor((aRot / TAU) * N_RAYS);
  float unit4k = 1.0 / 2160.0;
  float aaW = 1.45 * pxUnit;

  float covNavy  = 0.0;
  float covCream = 0.0;

  for (int dk = -1; dk <= 1; dk++) {
    float k = mod(baseIdx + float(dk) + N_RAYS, N_RAYS);
    float h0 = hash11(k * 1.917 + 13.7);
    float h1 = hash11(k * 3.413 + 47.2);
    float h2 = hash11(k * 6.821 + 91.5);

    // Deterministic alternating cream (even k) & navy (odd k) guarantees balanced 360-deg all-quadrant distribution!
    bool isCream = (mod(k, 2.0) < 0.5);
    float pairIdx = floor(k * 0.5);

    float rayAng = ((k + 0.5 + (h1 - 0.5) * 0.56) / N_RAYS) * TAU;
    float dTheta = wrapPi(aRot - rayAng);
    float absPerp = abs(dTheta * rIso);
    if (absPerp > 13.0 * unit4k + 3.0 * pxUnit) continue;

    // Evenly staggered mod-3 cycle offsets ensure 3-4 vivid cream rays live simultaneously in EVERY quadrant!
    float basePhase = mod(pairIdx, 3.0) / 3.0 + (h0 - 0.5) * 0.14;
    float speed = isCream ? mix(0.28, 0.36, h2) : mix(0.26, 0.42, h2);
    float cyc = fract(basePhase + tSec * speed);
    float rCenter = mix(0.70, 1.46, cyc);
    float halfLen = isCream ? mix(0.14, 0.24, h0) : mix(0.12, 0.22, h0);
    float u = (rEll - rCenter) / halfLen;
    if (abs(u) >= 1.0) continue;

    float life = smoothstep(0.0, 0.16, cyc) * (1.0 - smoothstep(0.80, 1.0, cyc));
    float taper = pow(max(0.0, 1.0 - u * u), 1.32);
    float hw = (isCream ? mix(2.8, 5.8, h2) : mix(2.4, 5.2, h2)) * unit4k * taper;
    float hwEff = max(hw, 0.55 * pxUnit);
    float subPx = clamp(hw / (0.85 * pxUnit), 0.0, 1.0);
    float cov = smoothstep(hwEff + aaW, hwEff - aaW, absPerp) * subPx * life;

    if (isCream) {
      covCream = max(covCream, cov * smoothstep(0.74, 0.94, rEll));
    } else {
      covNavy = max(covNavy, cov * smoothstep(0.74, 0.96, rEll));
    }
  }
  return vec2(covNavy, covCream);
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 px = uv * uRes;

  float aspect = uRes.x / uRes.y;
  vec2  p      = (uv - CENTER_UV) * vec2(aspect, 1.0);
  float pxUnit = 1.0 / uRes.y;
  float rIso   = length(p);
  float theta  = atan(p.y, p.x);

  // Elliptical normalized radius for 16:9 widescreen framing (corners at ~1.41)
  vec2 ellP = p / vec2(0.8889, 0.50);
  float rEll = length(ellP);

  float tSec = uFrame / 24.0;
  // Smooth continuous sunburst rotation (~165 deg over 10s -> 4 completely distinct ray orientations on strip!)
  float burstRot = tSec * 0.288 + 0.12 * sin(tSec * 0.95);

  // Resolution-invariant 4K pixel coordinate for vintage comic paper fiber tooth
  vec2 pxRef = px * (2160.0 / uRes.y);
  float paperTooth = sampleVintageComicPaper(pxRef);

  // =========================================================================
  // LAYER 1A: 28-WEDGE ROYAL COBALT & AZURE RADIAL SUNBURST FIELD
  // =========================================================================
  float wedgeMask = evalSunburstWedgeMask(theta, rIso, burstRot, pxUnit);

  // Rich screenprint cobalt & azure pigments in linear light (radial spotlight lift behind burst + deep indigo corners)
  float cornerDepth = smoothstep(0.32, 1.38, rEll);
  float centerGlow  = exp(-rEll * rEll * 1.95);

  // Royal Cobalt wedge: #163E9C mid -> #2052C2 center -> #0C2162 outer corner
  vec3 cobaltCenter = vec3(0.0155, 0.088, 0.545);
  vec3 cobaltCorner = vec3(0.0038, 0.019, 0.145);
  vec3 colCobalt = mix(cobaltCenter, cobaltCorner, cornerDepth);

  // Vibrant Azure wedge: #2164D6 mid -> #3B8CF2 center -> #1443A0 outer corner
  vec3 azureCenter  = vec3(0.044, 0.268, 0.855);
  vec3 azureCorner  = vec3(0.0085, 0.062, 0.365);
  vec3 colAzure = mix(azureCenter, azureCorner, cornerDepth);

  vec3 bgLin = mix(colCobalt, colAzure, wedgeMask);
  // Subtle radiant sky-blue glow pooling directly behind the comic explosion
  bgLin += vec3(0.032, 0.145, 0.380) * centerGlow * 0.55;

  // =========================================================================
  // LAYER 1B: STRICTLY DISJOINT 45-DEGREE BEN-DAY HALFTONE DOT MATRIX (54px @ 4K -> 0% Moire!)
  // Shared organic contour + explicit 0.07 zero-radius dead-zone gap [0.79..0.86] guarantees
  // MATHEMATICALLY ZERO concentric light-inside-dark 'o-ring' bullseye dot collisions anywhere!
  // =========================================================================
  float pitch4k = 54.0 * (uRes.y / 2160.0);
  vec2 gUv = ROT45 * (px / pitch4k);
  vec2 cellId = floor(gUv) + 0.5;
  vec2 cellLocal = gUv - cellId; // [-0.5 .. +0.5] exact distance from dot center
  float dotDist = length(cellLocal);
  float aaDot = 1.45 / max(pitch4k, 2.0);

  // Map exact cell center back to screen normalized coordinates (guarantees 100% circular razor-sharp dots!)
  vec2 cellPx = ROT45_INV * (cellId * pitch4k);
  vec2 cellP  = (cellPx / uRes - CENTER_UV) * vec2(aspect, 1.0);
  float cellEll = length(cellP / vec2(0.8889, 0.50));
  float cellAng = atan(cellP.y, cellP.x);

  // Shared organic scalloped contour separating inner luminous sky-azure ring from outer deep navy corner shading
  float cellContour = cellEll + 0.045 * cos(cellAng * 4.0 + tSec * 0.45);

  // 1) Inner Luminous Sky-Azure Halo Ben-Day Dots: strictly confined to cellContour <= 0.79 (shrinks to 0.0 before gap!)
  float auraBelt = smoothstep(0.42, 0.58, cellContour) * (1.0 - smoothstep(0.65, 0.79, cellContour));
  float auraPulse = 0.88 + 0.12 * sin(tSec * 2.6 - cellEll * 4.2 + cellAng * 2.0);
  float dotRAura = clamp(auraBelt * auraPulse * 0.305, 0.0, 0.315) * step(cellContour, 0.79);
  float gateAura = smoothstep(0.080, 0.125, dotRAura);
  float maskAuraDot = smoothstep(dotRAura + aaDot, dotRAura - aaDot, dotDist) * gateAura;

  vec3 skyHaloDot = mix(vec3(0.075, 0.375, 0.905), vec3(0.145, 0.510, 0.940), wedgeMask);
  bgLin = mix(bgLin, skyHaloDot, maskAuraDot * 0.66);

  // --- Clean 0.07 normalized dead-zone gap [0.79 .. 0.86]: pure crisp cobalt/azure sunburst rays, ZERO dots! ---

  // 2) Outer Deep Navy-Indigo Corner Shading Ben-Day Dots: strictly confined to cellContour >= 0.86!
  float cornerBias = smoothstep(0.86, 1.38, cellContour);
  float dotRCorner = clamp(pow(cornerBias, 1.05) * 0.435, 0.0, 0.440) * step(0.86, cellContour);
  float gateCorner = smoothstep(0.078, 0.122, dotRCorner);
  float maskCornerDot = smoothstep(dotRCorner + aaDot, dotRCorner - aaDot, dotDist) * gateCorner;

  vec3 navyInkDot = vec3(0.0020, 0.0095, 0.078);
  bgLin = mix(bgLin, navyInkDot, maskCornerDot * 0.88);

  // =========================================================================
  // LAYER 1C: BALANCED 360-DEG RADIAL COMIC SPEEDLINES (Crisp Cream + Deep Navy)
  // =========================================================================
  vec2 speedAcc = evalRadialSpeedAccents(theta, rIso, rEll, pxUnit, tSec);
  bgLin = mix(bgLin, vec3(0.0022, 0.011, 0.088), speedAcc.x * 0.74);
  bgLin = mix(bgLin, vec3(0.905, 0.875, 0.775),  speedAcc.y * 0.80);

  // =========================================================================
  // LAYER 2 COMPOSITE: NATIVE 4K CANVAS2D COMIC STARBURST, STARS, BOLTS & "THANK YOU!"
  // Exact 1:1 texel-center fetch -> ZERO alpha halo/fringe! Linear-light blend!
  // =========================================================================
  vec4 fgTex = textureLod(uCanvasTex, clamp(uv, vec2(0.0002), vec2(0.9998)), 0.0);
  vec3 fgLin = pow(max(fgTex.rgb, vec3(0.0)), vec3(2.2));
  float fgA  = clamp(fgTex.a, 0.0, 1.0);

  vec3 colLin = mix(bgLin, fgLin, fgA);

  // =========================================================================
  // UNIFIED VINTAGE SCREENPRINT OPTICAL FINISH (Cotton Paper Tooth + Vignette + TPDF Dither)
  // Applied coherently across BOTH Layer 1 & Layer 2 so foreground & background live on one artboard!
  // =========================================================================
  float lumaLin = dot(colLin, vec3(0.2126, 0.7152, 0.0722));
  // Preserve deep rich obsidian ink (#10131D) while giving cobalt, crimson, marigold & ivory tactile cotton tooth!
  float toothGain = mix(0.052, 0.115, smoothstep(0.015, 0.28, lumaLin));
  colLin *= (1.0 + paperTooth * toothGain);

  // Subtle vintage offset-ink warm studio print vignette (0.89..1.01)
  vec2 vRel = (uv - 0.5) * vec2(1.0, 0.92);
  float printVig = clamp(1.012 - dot(vRel, vRel) * 0.24, 0.885, 1.012);
  colLin *= printVig;

  // Color-preserving soft highlight shoulder (linear 0.935 -> sRGB ~247.3/255, strictly 0.0000% clip252!)
  vec3 mapped = max(colLin, vec3(0.0));
  float maxC = max(mapped.r, max(mapped.g, mapped.b));
  const float KNEE = 0.86;
  const float CAP  = 0.935;
  if (maxC > KNEE) {
    float ex = maxC - KNEE;
    float k  = KNEE + ex / (1.0 + ex / (CAP - KNEE));
    mapped *= (k / maxC);
  }
  vec3 srgb = pow(clamp(mapped, 0.0, CAP), vec3(1.0 / 2.2));

  // Fine organic vintage print micro-grain (temporal-gentle, subtle 0.45% amplitude) + 10-bit TPDF dither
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
  id: 'n50_06_vibrant_retro_comic_popart_thank_you_burst',
  slug: 'vibrant_retro_comic_popart_thank_you_burst',
  title: 'Vibrant retro comic pop art Thank You burst radial speedlines 4K',
  filename: 'Vibrant retro comic pop art Thank You burst radial speedlines 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  stillFrame: 120,
  stripFrames: [18, 72, 144, 210],
  canvas2dScale: 1.0,
  aspect: '16:9',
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
