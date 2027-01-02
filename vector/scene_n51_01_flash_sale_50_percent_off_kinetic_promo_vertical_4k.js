// NonAI_051 — NEW V12 SEED (c50_15 / n51_01) — arch_ecommerce_flash_sale_kinetic
// Title: Flash Sale 50 Percent Off vibrant kinetic retail promo vertical 4K
// Native 9:16 Vertical (2160x3840) | 24fps | 240 frames (10.0s, progressive_utility, loop: false) | Vibrant Mode
// Genre: ecommerce_popart_promo | Archetype: arch_ecommerce_flash_sale_kinetic | Lighting Grammar: L13_GRAPHIC_KINETIC_POP
// Full-frame 10s ready-to-use luxury kinetic e-commerce broadcast promo (ZERO green screen, ZERO trademarks, ZERO years).
//
// Craft Architecture:
//   - Layer 1 (WebGL2 Single-Pass Analytical GLSL @ 4K 2160x3840):
//       * Deep velvet royal-indigo vertical studio backdrop (#1B2054 -> #0B0F2A) with architectural subtle radial key light
//         and 10-bit TPDF anti-banding dither (CAMBI <= 1.0, ZERO 8-bit banding).
//       * Nyquist-safe 45-deg coarse Ben-Day halftone corner accents (54px pitch @ 4K -> 13.5px @ 540p, 6.75x Nyquist -> 0% moire),
//         strictly dead-zone-masked into top-left and bottom-right outer corner pockets outside the central typography sanctuary!
//       * Swept architectural diagonal faceted ribbons (-16.5 deg) in crimson-vermilion (#DC2434), burnt ruby (#A31627),
//         and burnished solar-gold (#F2B426 / #E09614) with 1.5px analytical pixel-metric AA, anisotropic satin foil micro-grain,
//         machined metallic upper bevel catchlights, and true physical soft-shadow separation between overlapping ribbon strata!
//       * Kinetic diagonal metallic accent fins gliding smoothly in the open upper-left & lower-right corner bays (zero overlap!).
//   - Layer 2 (Canvas2D @ Native 2160x3840 canvas2dScale: 1.0 -> uCanvasTex, Bundled SIL OFL StudioMontserrat 600/800/900 ONLY):
//       * Tier 1: Burnished solar-gold beveled "LIMITED TIME" upper pill badge flanked by precision geometric gold chevrons,
//         framed cleanly on uncluttered royal-indigo velvet below the upper diagonal ribbons.
//       * Tier 2: Bold stacked Swiss-kerned "FLASH" (satin ivory) / "SALE" (metallic solar-gold) kinetic headline with tight
//         sub-pixel 3D dimensional block extrusion (26 steps, zero stair gaps at 1:1 4K) & directional top-only bevel catchlight.
//       * Tier 3: Centerpiece tilted physical glossy beveled crimson-vermilion voucher/badge slab with mathematically concentric
//         semicircular ticket notches, 3D extruded metallic bronze-ruby underside, uniform 18px machined solar-gold bevel rim,
//         recessed gold inner keyline, and cap/baseline-locked Swiss lockup: giant "50" + top-aligned "%" + gold rule + "OFF".
//       * Tier 4: Dark midnight-indigo obsidian beveled "SHOP NOW" lower CTA pill with rhythmic cascading gold/crimson
//         chevron pips and slim 4-stage kinetic energy progress accents — all strictly inside mobile-safe margins [9%..91%] x [13%..85%]!
//   - +1 Craft Upgrade (Unified GLSL L13_GRAPHIC_KINETIC_POP Optical Finish):
//       * Exact analytical concentric-notch voucher-slab SDF synced 1:1 to Canvas2D transform projects a razor-crisp dual-ribbon
//         glossy diagonal lacquer specular reflection across the tilted "50% OFF" badge face & metallic gold bezel rim
//         (cresting across "50%" at f156 & sweeping across "% / OFF" at f216), paired with synchronous metallic ribbon light sweeps!
//       * Unified 35mm satin print micro-grain, fine foil tooth, color-preserving soft highlight shoulder (<= 248/255, 0% clip),
//         and 10-bit TPDF anti-banding dither.

import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const f = Math.max(0, Math.min(totalFrames - 1, frame));
  const tSec = f / 24.0;
  const deg = Math.PI / 180.0;

  ctx.save();
  ctx.scale(W / 2160, H / 3840);

  const CX = 1080;

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (e0, e1, x) => {
    const u = clamp01((x - e0) / (e1 - e0));
    return u * u * (3 - 2 * u);
  };
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);
  const easeOutBack = (x, s = 1.45) => {
    const u = clamp01(x) - 1;
    return 1 + (s + 1) * u * u * u + s * u * u;
  };

  // Shared exact transform solver (synced 1:1 with GLSL voucher-slab specular sheen!)
  // Tight 9:16 vertical-ad hook pacing: lands at hero scale by ~3.0s (f72..76), then performs 3 distinct
  // heroic kinetic beats across f96 (left surge -8.2 deg), f156 (iconic poise -4.8 deg), f216 (celebratory swell -2.3 deg)!
  function evalBadgeTransform(fr) {
    const u = clamp01((fr - 40.0) / 36.0);
    const easeCubic = 1.0 - Math.pow(1.0 - u, 3.0);
    const settleOvershoot = 0.036 * Math.sin(Math.PI * clamp01((fr - 64.0) / 22.0)) * smoothstep(62.0, 70.0, fr);
    const postLand = smoothstep(72.0, 86.0, fr);
    const beat96 = Math.exp(-Math.pow((fr - 96.0) / 20.0, 2.0));
    const beat216 = Math.exp(-Math.pow((fr - 216.0) / 22.0, 2.0));
    const breath = Math.sin((fr - 156.0) * 0.085) * postLand;

    const alpha = smoothstep(40.0, 48.0, fr);
    const scale = (0.24 + 0.76 * easeCubic + settleOvershoot) + 0.014 * beat96 + 0.044 * beat216 + 0.008 * breath;
    const dy = (1.0 - easeCubic) * 420.0 - 20.0 * beat96 - 16.0 * beat216 - 5.0 * breath;
    const tiltDeg = -4.8 - (1.0 - easeCubic) * 22.0 - 3.3 * beat96 + 2.85 * beat216 + 0.45 * breath;

    return {
      cx: 1080.0,
      cy: 2115.0 + dy,
      scale,
      tiltDeg,
      tiltRad: (tiltDeg * Math.PI) / 180.0,
      alpha,
      easeCubic,
      beat96,
      flare216: beat216,
      postSettle: postLand,
    };
  }

  // Helper: Precision rounded rectangle path
  function traceRoundRect(x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.arcTo(x + w, y, x + w, y + rr, rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
    ctx.lineTo(x + rr, y + h);
    ctx.arcTo(x, y + h, x, y + h - rr, rr);
    ctx.lineTo(x, y + rr);
    ctx.arcTo(x, y, x + rr, y, rr);
    ctx.closePath();
  }

  // Helper: Architectural luxury beveled voucher/ticket slab with MATHEMATICALLY CONCENTRIC semicircular side notches!
  // Outer rectangle has half-size (outerHw, outerHh) & notch center at (+-outerHw, 0) with radius outerNr.
  // Passing insetPx > 0 shrinks rect by insetPx AND grows notch radius to (outerNr + insetPx) around the SAME notch center
  // (+-outerHw, 0) -> mathematically uniform bezel width EVERYWHERE including around both circular notches!
  function traceConcentricVoucher(outerHw, outerHh, outerR, outerNr, insetPx) {
    const hw = outerHw - insetPx;
    const hh = outerHh - insetPx;
    const r = Math.max(8, outerR - insetPx * 0.72);
    const nr = outerNr + insetPx;
    // Exact intersection of circle centered at (outerHw, 0) of radius nr with vertical line x = hw = outerHw - insetPx
    const yInt = Math.sqrt(Math.max(1.0, nr * nr - insetPx * insetPx));
    const angRightTop = Math.atan2(-yInt, -insetPx); // in (-PI, -PI/2]
    const angRightBot = Math.atan2(yInt, -insetPx);  // in [PI/2, PI)
    const angLeftBot = Math.atan2(yInt, insetPx);    // in (0, PI/2]
    const angLeftTop = Math.atan2(-yInt, insetPx);   // in [-PI/2, 0)

    ctx.beginPath();
    // Top edge left-to-right
    ctx.moveTo(-hw + r, -hh);
    ctx.lineTo(hw - r, -hh);
    ctx.arcTo(hw, -hh, hw, -hh + r, r);
    // Right edge top to concentric notch entry
    ctx.lineTo(hw, -yInt);
    // Right inward concentric notch arc (clockwise = false goes from angRightTop via PI to angRightBot? Wait: in canvas +Y down,
    // anticlockwise = true goes from -106 deg -> -180 deg (left, inward!) -> +106 deg!)
    ctx.arc(outerHw, 0, nr, angRightTop, angRightBot, true);
    // Right edge bottom
    ctx.lineTo(hw, hh - r);
    ctx.arcTo(hw, hh, hw - r, hh, r);
    // Bottom edge right-to-left
    ctx.lineTo(-hw + r, hh);
    ctx.arcTo(-hw, hh, -hw, hh - r, r);
    // Left edge bottom to concentric notch entry
    ctx.lineTo(-hw, yInt);
    // Left inward concentric notch arc (anticlockwise = true goes from +74 deg -> 0 deg (right, inward!) -> -74 deg!)
    ctx.arc(-outerHw, 0, nr, angLeftBot, angLeftTop, true);
    // Left edge top
    ctx.lineTo(-hw, -hh + r);
    ctx.arcTo(-hw, -hh, -hw + r, -hh, r);
    ctx.closePath();
  }

  // Helper: Precision Swiss optical kerning pairs for Montserrat Black/ExtraBold uppercase
  // Calibrated for 3D block extrusion so adjacent feet (esp. L-A, A-L, L-E) keep generous clean air gaps at 1:1 4K!
  const KERN_MAP = {
    FL:  0.004,
    LA:  0.044,
    AS:  0.012,
    SH:  0.006,
    SA:  0.008,
    AL:  0.016,
    LE:  0.012,
    LI: -0.004,
    IM: -0.002,
    MI: -0.002,
    IT: -0.006,
    TE: -0.008,
    ED: -0.004,
    TI: -0.006,
    ME: -0.004,
    HO:  0.002,
    OP:  0.002,
    NO:  0.002,
    OW: -0.004,
    OF: -0.010,
    FF: -0.006,
    '50': -0.018,
  };

  function layoutTrackedGlyphs(text, fontSize, trackingPx) {
    const chars = text.split('');
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const advances = [];
    let totalW = 0;
    for (let i = 0; i < chars.length; i++) {
      let kern = 0;
      if (i < chars.length - 1) {
        const pair = chars[i] + chars[i + 1];
        kern = (KERN_MAP[pair] || 0) * fontSize + trackingPx;
      }
      advances.push(widths[i] + (i < chars.length - 1 ? kern : 0));
      totalW += advances[i];
    }
    const glyphs = [];
    let cursor = -totalW * 0.5;
    for (let i = 0; i < chars.length; i++) {
      glyphs.push({ ch: chars[i], x: cursor + widths[i] * 0.5, w: widths[i] });
      cursor += advances[i];
    }
    return { glyphs, totalW };
  }

  function fillTrackedText(text, cx, cy, fontSize, trackingPx, fillStyle) {
    const { glyphs } = layoutTrackedGlyphs(text, fontSize, trackingPx);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fillStyle;
    for (const g of glyphs) {
      ctx.fillText(g.ch, cx + g.x, cy);
    }
  }

  // Helper: Crisp geometric broadcast chevron (`dir = +1` points right `>`, `dir = -1` points left `<`)
  function drawChevron(x, y, size, thick, dir, fillStyle, alpha = 1.0) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(-size * 0.45, -size * 0.82);
    ctx.lineTo(size * 0.55, 0);
    ctx.lineTo(-size * 0.45, size * 0.82);
    ctx.lineTo(-size * 0.45 - thick * 0.92, size * 0.82);
    ctx.lineTo(size * 0.55 - thick * 0.92, 0);
    ctx.lineTo(-size * 0.45 - thick * 0.92, -size * 0.82);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  // Helper: Precision geometric minimalist lightning icon (luxury editorial, NOT cartoon clipart!)
  function drawEditorialBolt(x, y, h, fillStyle, alpha = 1.0) {
    if (alpha <= 0.01) return;
    const s = h / 100.0;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(10, -50);
    ctx.lineTo(-24, 6);
    ctx.lineTo(2, 6);
    ctx.lineTo(-10, 50);
    ctx.lineTo(24, -6);
    ctx.lineTo(-2, -6);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  // Helper: Museum-grade 3D extruded headline word (tight sub-pixel 1.15px steps -> ZERO stair jaggies at 1:1 4K!)
  function drawHeroHeadlineWord(text, cx, cy, fontSize, trackingPx, palette) {
    ctx.font = `900 ${fontSize}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const { glyphs } = layoutTrackedGlyphs(text, fontSize, trackingPx);

    // Pass 1: Soft grounded ambient shadow on royal-indigo velvet backdrop
    ctx.save();
    ctx.shadowColor = 'rgba(5, 7, 22, 0.62)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetX = 16;
    ctx.shadowOffsetY = 28;
    ctx.fillStyle = palette.extRear;
    for (const g of glyphs) {
      ctx.fillText(g.ch, cx + g.x + 12, cy + 16);
    }
    ctx.restore();

    // Pass 2: Solid sub-pixel 3D dimensional block extrusion (28 tight steps, smooth front-to-back shade)
    const steps = 28;
    const stepDx = 0.80;
    const stepDy = 1.12;
    for (let s = steps; s >= 1; s--) {
      const k = s / steps;
      const r = Math.round(palette.extFrontRGB[0] * (1 - k) + palette.extRearRGB[0] * k);
      const gC = Math.round(palette.extFrontRGB[1] * (1 - k) + palette.extRearRGB[1] * k);
      const b = Math.round(palette.extFrontRGB[2] * (1 - k) + palette.extRearRGB[2] * k);
      ctx.fillStyle = `rgb(${r},${gC},${b})`;
      const ox = s * stepDx;
      const oy = s * stepDy;
      for (const gl of glyphs) {
        ctx.fillText(gl.ch, cx + gl.x + ox, cy + oy);
      }
    }

    // Pass 3: Subtle crisp micro-bevel dark shadow crease separating extrusion from front face
    ctx.strokeStyle = palette.rimDark;
    ctx.lineWidth = 4.2;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    for (const gl of glyphs) {
      ctx.strokeText(gl.ch, cx + gl.x + 1.1, cy + 1.4);
    }

    // Pass 4: Luminous satin / metallic front face gradient (strictly capped <= 247/255!)
    const fgGrad = ctx.createLinearGradient(0, cy - fontSize * 0.44, 0, cy + fontSize * 0.44);
    for (const [stop, col] of palette.faceStops) {
      fgGrad.addColorStop(stop, col);
    }
    ctx.fillStyle = fgGrad;
    for (const gl of glyphs) {
      ctx.fillText(gl.ch, cx + gl.x, cy);
    }

    // Pass 5: Directional UPPER-EDGE-ONLY sunlit studio catchlight (vertical gradient zeroes cleanly by midline
    // so bottom letter edges stay 100% razor-crisp against the 3D extrusion with ZERO double-edge outline at 1:1 4K!)
    const topRimGrad = ctx.createLinearGradient(0, cy - fontSize * 0.42, 0, cy + fontSize * 0.04);
    topRimGrad.addColorStop(0.00, palette.topCatchlight);
    topRimGrad.addColorStop(0.55, palette.topCatchlightMid);
    topRimGrad.addColorStop(1.00, 'rgba(255, 252, 240, 0.00)');
    ctx.strokeStyle = topRimGrad;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    for (const gl of glyphs) {
      ctx.strokeText(gl.ch, cx + gl.x - 0.6, cy - 0.9);
    }
  }

  // =========================================================================
  // TIER 1: UPPER KINETIC PILL BADGE — "LIMITED TIME" (y = 668, mobile-safe 17.4%)
  // Snaps cleanly f0..f18 so Panel 1 (f24) opens with full immediate authority!
  // =========================================================================
  const uPill = clamp01(f / 18.0);
  const pillScale = 0.36 + 0.64 * easeOutBack(uPill, 1.30);
  const pillAlpha = smoothstep(0.0, 8.0, f);
  const pillY = 668.0 + (1.0 - easeOutCubic(uPill)) * -38.0;
  const pillW = 950.0;
  const pillH = 124.0;

  if (pillAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = pillAlpha;
    ctx.translate(CX, pillY);
    ctx.scale(pillScale, pillScale);

    // Grounded soft shadow behind pill
    ctx.save();
    ctx.shadowColor = 'rgba(5, 7, 22, 0.62)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 18;
    traceRoundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
    ctx.fillStyle = '#0D1130';
    ctx.fill();
    ctx.restore();

    // 3D metallic gold bottom bevel thickness (+9px down)
    traceRoundRect(-pillW * 0.5, -pillH * 0.5 + 9, pillW, pillH, pillH * 0.5);
    ctx.fillStyle = '#995905';
    ctx.fill();

    // Burnished solar-gold luxury beveled capsule fill
    traceRoundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
    const pGrad = ctx.createLinearGradient(-pillW * 0.4, -pillH * 0.5, pillW * 0.4, pillH * 0.5);
    pGrad.addColorStop(0.00, '#F7D86F');
    pGrad.addColorStop(0.32, '#F2BA30');
    pGrad.addColorStop(0.75, '#E39814');
    pGrad.addColorStop(1.00, '#C97B0A');
    ctx.fillStyle = pGrad;
    ctx.fill();

    // Crisp bright champagne top-bevel inner rim highlight + traveling satin glint
    ctx.save();
    ctx.clip();
    traceRoundRect(-pillW * 0.5 + 4, -pillH * 0.5 + 3, pillW - 8, pillH - 6, pillH * 0.5 - 3);
    const pRim = ctx.createLinearGradient(0, -pillH * 0.5, 0, pillH * 0.25);
    pRim.addColorStop(0.00, 'rgba(255, 248, 224, 0.74)');
    pRim.addColorStop(0.45, 'rgba(255, 244, 210, 0.14)');
    pRim.addColorStop(1.00, 'rgba(255, 244, 210, 0.00)');
    ctx.strokeStyle = pRim;
    ctx.lineWidth = 5.5;
    ctx.stroke();

    const sheenPos = -pillW * 0.85 + ((tSec * 0.42 + 0.18) % 1.0) * (pillW * 1.70);
    const sGrad = ctx.createLinearGradient(sheenPos - 105, -pillH * 0.5, sheenPos + 105, pillH * 0.5);
    sGrad.addColorStop(0.0, 'rgba(255, 250, 232, 0.0)');
    sGrad.addColorStop(0.5, 'rgba(255, 250, 232, 0.34)');
    sGrad.addColorStop(1.0, 'rgba(255, 250, 232, 0.0)');
    ctx.fillStyle = sGrad;
    ctx.fillRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH);
    ctx.restore();

    // Subtle dark recessed outer hairline for crisp 4K separation
    traceRoundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
    ctx.strokeStyle = 'rgba(18, 12, 32, 0.48)';
    ctx.lineWidth = 3.0;
    ctx.stroke();

    // Crisp minimal geometric lightning icons inside left & right ends of pill
    drawEditorialBolt(-386, 0, 52, '#11153A', 0.94);
    drawEditorialBolt(386, 0, 52, '#11153A', 0.94);

    // Hero pill label: "LIMITED TIME" (StudioMontserrat 800, crisp deep midnight indigo)
    ctx.font = '800 58px StudioMontserrat';
    fillTrackedText('LIMITED TIME', 0, 3, 58, 11.5, '#11153A');

    ctx.restore();

    // Flanking twin rhythmic golden chevron accents cleanly inside mobile-safe margins (x ~ 410..1750)
    const chevPulse1 = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(tSec * 4.4));
    const chevPulse2 = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(tSec * 4.4 - 1.1));
    const chevAlpha = pillAlpha * smoothstep(6.0, 16.0, f);
    drawChevron(CX - 556, pillY, 27, 9.5, 1, '#F5C43C', chevAlpha * chevPulse1);
    drawChevron(CX - 606, pillY, 27, 9.5, 1, '#E09614', chevAlpha * chevPulse2 * 0.80);
    drawChevron(CX + 556, pillY, 27, 9.5, -1, '#F5C43C', chevAlpha * chevPulse1);
    drawChevron(CX + 606, pillY, 27, 9.5, -1, '#E09614', chevAlpha * chevPulse2 * 0.80);
  }

  // =========================================================================
  // TIER 2: BOLD STACKED KINETIC HEADLINE — "FLASH" / "SALE"
  // Tight 9:16 vertical-ad hook pacing:
  //   - "FLASH" enters f4..f34 (bold & nearly locked at f24!)
  //   - "SALE" enters f12..f44 (already dynamically entering right beneath "FLASH" at f24 -> ZERO empty gap!
  //     Both "FLASH" & "SALE" lock crisply by ~1.8s = f44!)
  // =========================================================================
  const postHero = smoothstep(82.0, 108.0, f);
  const beat96 = Math.exp(-Math.pow((f - 96.0) / 20.0, 2.0));
  const flare216 = Math.exp(-Math.pow((f - 216.0) / 22.0, 2.0));

  // --- "FLASH" (y = 1032) ---
  const uFlash = clamp01((f - 4.0) / 30.0);
  const flashEase = easeOutCubic(uFlash);
  const flashBounce = 0.028 * Math.sin(Math.PI * clamp01((f - 26.0) / 18.0)) * smoothstep(24.0, 32.0, f);
  const flashAlpha = smoothstep(4.0, 11.0, f);
  const flashScale = 0.44 + 0.56 * flashEase + flashBounce + 0.016 * flare216;
  const flashDx = -(1.0 - flashEase) * 240.0;
  const flashDy = -(1.0 - flashEase) * 32.0 - 6.0 * flare216;
  const flashTilt = -(1.0 - flashEase) * 5.2 * deg;

  if (flashAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = flashAlpha;
    ctx.translate(CX + flashDx, 1032 + flashDy);
    ctx.rotate(flashTilt);
    ctx.scale(flashScale, flashScale);

    // Generous tracking=28 + KERN_MAP LA=+0.044 guarantees uniform clean indigo air gap & zero 3D extrusion pinch!
    drawHeroHeadlineWord('FLASH', 0, 0, 376, 28, {
      extFrontRGB: [158, 22, 42],
      extRearRGB: [20, 13, 48],
      extRear: '#140D30',
      rimDark: 'rgba(18, 12, 40, 0.50)',
      topCatchlight: 'rgba(255, 253, 246, 0.58)',
      topCatchlightMid: 'rgba(255, 253, 246, 0.16)',
      faceStops: [
        [0.00, '#F7F5EE'],
        [0.44, '#F1EEE5'],
        [0.78, '#E4DFD4'],
        [1.00, '#D4CFC2'],
      ],
    });
    ctx.restore();
  }

  // --- "SALE" (y = 1408) ---
  // Starts f12..f44 (~0.5s..1.83s): at f24 (t=1.0s), u=0.375, ease=0.756 -> boldly sweeping in at 86% scale beneath FLASH!
  const uSale = clamp01((f - 12.0) / 32.0);
  const saleEase = easeOutCubic(uSale);
  const saleBounce = 0.032 * Math.sin(Math.PI * clamp01((f - 36.0) / 18.0)) * smoothstep(34.0, 42.0, f);
  const saleAlpha = smoothstep(12.0, 19.0, f);
  const saleScale = 0.44 + 0.56 * saleEase + saleBounce + 0.018 * flare216;
  const saleDx = (1.0 - saleEase) * 280.0;
  const saleDy = (1.0 - saleEase) * 68.0 - 4.0 * flare216;
  const saleTilt = (1.0 - saleEase) * 5.8 * deg;

  if (saleAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = saleAlpha;
    ctx.translate(CX + saleDx, 1408 + saleDy);
    ctx.rotate(saleTilt);
    ctx.scale(saleScale, saleScale);

    // Metallic burnished solar-gold face with traveling shimmer shift across f96 / f156 / f216!
    const sheenShift = (0.5 + 0.5 * Math.sin((f - 156.0) * 0.055)) * postHero;
    drawHeroHeadlineWord('SALE', 0, 0, 446, 30, {
      extFrontRGB: [152, 24, 34],
      extRearRGB: [38, 10, 26],
      extRear: '#260A1A',
      rimDark: 'rgba(64, 24, 8, 0.52)',
      topCatchlight: 'rgba(255, 248, 214, 0.66)',
      topCatchlightMid: 'rgba(255, 244, 198, 0.18)',
      faceStops: [
        [0.00, '#FAE38A'],
        [0.24 + 0.16 * sheenShift, '#F5C43E'],
        [0.64, '#E89E16'],
        [1.00, '#C77709'],
      ],
    });
    ctx.restore();
  }

  // =========================================================================
  // TIER 3: CENTERPIECE TILTED PHYSICAL GLOSSY BEVELED VOUCHER SLAB ("50% OFF")
  // Lands at hero scale by ~3.0s (f72..f76), surges cleanly at f96 (-8.1 deg),
  // locks at iconic -4.8 deg for f156 stillFrame, breathes & glints at f216 (-2.4 deg)!
  // =========================================================================
  const badge = evalBadgeTransform(f);
  if (badge.alpha > 0.01) {
    const hw = 790.0; // Total width = 1580px (mobile-safe inside [260..1900] even when tilted!)
    const hh = 368.0; // Total height = 736px
    const cornerR = 48.0;
    const notchR = 46.0;
    const bezelW = 18.0;

    ctx.save();
    ctx.globalAlpha = badge.alpha;
    ctx.translate(badge.cx, badge.cy);
    ctx.rotate(badge.tiltRad);
    ctx.scale(badge.scale, badge.scale);

    // Lift height dynamically expands grounded cast shadow during spring landing, f96 surge, & f216 swell!
    const shadowLift = 1.0 + (1.0 - badge.easeCubic) * 0.85 + 0.24 * beat96 + 0.18 * badge.flare216;

    // 3A. Deep grounded directional soft cast shadow onto the diagonal architectural ribbons
    ctx.save();
    ctx.shadowColor = 'rgba(4, 5, 18, 0.80)';
    ctx.shadowBlur = 72 * shadowLift;
    ctx.shadowOffsetX = 24 * shadowLift;
    ctx.shadowOffsetY = 46 * shadowLift;
    traceConcentricVoucher(hw, hh, cornerR, notchR, 0);
    ctx.fillStyle = '#0A0618';
    ctx.fill();
    ctx.restore();

    // 3B. Physical 3D solid extruded slab underside (16 tight sub-pixel steps -> machined bronze-crimson thickness!)
    const slabSteps = 16;
    for (let s = slabSteps; s >= 1; s--) {
      const k = s / slabSteps;
      const r = Math.round(186 * (1 - k) + 84 * k);
      const gC = Math.round(114 * (1 - k) + 16 * k);
      const b = Math.round(16 * (1 - k) + 28 * k);
      ctx.save();
      ctx.translate(s * 0.92, s * 1.48);
      traceConcentricVoucher(hw, hh, cornerR, notchR, 0);
      ctx.fillStyle = `rgb(${r},${gC},${b})`;
      ctx.fill();
      ctx.restore();
    }

    // 3C. Outer machined burnished solar-gold metallic bezel frame
    traceConcentricVoucher(hw, hh, cornerR, notchR, 0);
    const bezelGrad = ctx.createLinearGradient(-hw, -hh, hw, hh);
    bezelGrad.addColorStop(0.00, '#FAE492');
    bezelGrad.addColorStop(0.24, '#F3BC32');
    bezelGrad.addColorStop(0.54, '#DF9312');
    bezelGrad.addColorStop(0.82, '#F3C13E');
    bezelGrad.addColorStop(1.00, '#AD6407');
    ctx.fillStyle = bezelGrad;
    ctx.fill();

    // Crisp dark perimeter hairline on outer metallic bezel
    ctx.strokeStyle = 'rgba(18, 8, 24, 0.58)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // 3D. Inner glossy crimson-vermilion lacquer face (MATHEMATICALLY CONCENTRIC inset = 18px everywhere!)
    traceConcentricVoucher(hw, hh, cornerR, notchR, bezelW);
    const faceGrad = ctx.createLinearGradient(-hw * 0.85, -hh, hw * 0.85, hh);
    faceGrad.addColorStop(0.00, '#E82B3D');
    faceGrad.addColorStop(0.42, '#D41D2F');
    faceGrad.addColorStop(0.80, '#B01324');
    faceGrad.addColorStop(1.00, '#8A0D1C');
    ctx.fillStyle = faceGrad;
    ctx.fill();

    // Clipped internal luxury voucher micro-craft:
    // radial studio dome + directional top-left inner bevel rim + concentric recessed inner gold keyline!
    ctx.save();
    ctx.clip();

    const domeGrad = ctx.createRadialGradient(-hw * 0.36, -hh * 0.48, 40, -hw * 0.15, -hh * 0.15, hw * 1.15);
    domeGrad.addColorStop(0.00, 'rgba(255, 198, 178, 0.26)');
    domeGrad.addColorStop(0.45, 'rgba(255, 160, 148, 0.07)');
    domeGrad.addColorStop(1.00, 'rgba(255, 160, 148, 0.00)');
    ctx.fillStyle = domeGrad;
    ctx.fillRect(-hw, -hh, hw * 2, hh * 2);

    const botGrad = ctx.createLinearGradient(0, 0, hw * 0.7, hh);
    botGrad.addColorStop(0.00, 'rgba(40, 4, 14, 0.00)');
    botGrad.addColorStop(1.00, 'rgba(42, 4, 14, 0.36)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(-hw, -hh, hw * 2, hh * 2);

    // Crisp bright white-gold top-left inner chamfer catchlight rim
    ctx.save();
    ctx.translate(4, 4);
    traceConcentricVoucher(hw, hh, cornerR, notchR, bezelW);
    const innerRim = ctx.createLinearGradient(-hw, -hh, hw * 0.3, hh * 0.3);
    innerRim.addColorStop(0.00, 'rgba(255, 246, 224, 0.65)');
    innerRim.addColorStop(0.50, 'rgba(255, 232, 198, 0.16)');
    innerRim.addColorStop(1.00, 'rgba(255, 232, 198, 0.00)');
    ctx.strokeStyle = innerRim;
    ctx.lineWidth = 7.0;
    ctx.stroke();
    ctx.restore();

    // Precision concentric recessed luxury gold inner keyline frame (inset = 42px)
    traceConcentricVoucher(hw, hh, cornerR, notchR, 42);
    ctx.strokeStyle = 'rgba(250, 214, 120, 0.44)';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // 4 machined gold corner registration L-ticks tucked inside the recessed keyline
    ctx.strokeStyle = 'rgba(252, 228, 152, 0.78)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    const rx = hw - 76;
    const ry = hh - 74;
    const tick = 26;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sx * rx, sy * (ry - tick));
        ctx.lineTo(sx * rx, sy * ry);
        ctx.lineTo(sx * (rx - tick), sy * ry);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Crisp recessed inner shadow crease where metallic gold bezel meets crimson lacquer
    traceConcentricVoucher(hw, hh, cornerR, notchR, bezelW);
    ctx.strokeStyle = 'rgba(54, 6, 14, 0.58)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // 3E. SWISS CAP/BASELINE-LOCKED TYPOGRAPHIC LOCKUP INSIDE VOUCHER SLAB:
    // Giant "50" (524px) + Right Column: Cap-aligned "%" (254px) + Gold Rule + Baseline-aligned "OFF" (186px)!
    const numX = -222;
    const numY = 14;
    const rightColX = 374;

    // --- Giant "50" (StudioMontserrat 900, 524px, luminous satin ivory + tight 14-step deep ruby extrusion) ---
    ctx.font = '900 524px StudioMontserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const { glyphs: g50 } = layoutTrackedGlyphs('50', 524, -6);

    ctx.save();
    ctx.shadowColor = 'rgba(42, 4, 12, 0.64)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 10;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#4E0610';
    for (const g of g50) ctx.fillText(g.ch, numX + g.x + 8, numY + 10);
    ctx.restore();

    for (let s = 14; s >= 1; s--) {
      const k = s / 14;
      const r = Math.round(136 * (1 - k) + 68 * k);
      const gC = Math.round(14 * (1 - k) + 6 * k);
      const b = Math.round(24 * (1 - k) + 14 * k);
      ctx.fillStyle = `rgb(${r},${gC},${b})`;
      for (const g of g50) ctx.fillText(g.ch, numX + g.x + s * 0.78, numY + s * 1.05);
    }

    const g50Grad = ctx.createLinearGradient(0, numY - 210, 0, numY + 210);
    g50Grad.addColorStop(0.00, '#F7F5EE');
    g50Grad.addColorStop(0.46, '#F2EFE6');
    g50Grad.addColorStop(0.82, '#E5DFD2');
    g50Grad.addColorStop(1.00, '#D6CEBC');
    ctx.fillStyle = g50Grad;
    for (const g of g50) ctx.fillText(g.ch, numX + g.x, numY);

    // --- Stacked Right Column: "%" (254px) + Gold Architectural Rule + "OFF" (186px, baseline flush with "50"!) ---
    const pctY = -102;
    ctx.font = '900 254px StudioMontserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.shadowColor = 'rgba(42, 4, 12, 0.56)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 8;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#4E0610';
    ctx.fillText('%', rightColX + 6, pctY + 8);
    ctx.restore();
    for (let s = 10; s >= 1; s--) {
      const k = s / 10;
      const r = Math.round(128 * (1 - k) + 64 * k);
      const gC = Math.round(16 * (1 - k) + 6 * k);
      const b = Math.round(20 * (1 - k) + 12 * k);
      ctx.fillStyle = `rgb(${r},${gC},${b})`;
      ctx.fillText('%', rightColX + s * 0.75, pctY + s * 0.98);
    }
    const pctGrad = ctx.createLinearGradient(0, pctY - 108, 0, pctY + 108);
    pctGrad.addColorStop(0.00, '#FAE69A');
    pctGrad.addColorStop(0.45, '#F4C13A');
    pctGrad.addColorStop(1.00, '#DE9212');
    ctx.fillStyle = pctGrad;
    ctx.fillText('%', rightColX, pctY);

    // Crisp horizontal burnished-gold architectural divider rule matching "OFF" width
    const ruleW = 398;
    const ruleY = 22;
    ctx.save();
    ctx.shadowColor = 'rgba(42, 4, 12, 0.52)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#4E0610';
    traceRoundRect(rightColX - ruleW * 0.5 + 3, ruleY + 4, ruleW, 11, 5.5);
    ctx.fill();
    ctx.restore();
    const ruleGrad = ctx.createLinearGradient(rightColX - ruleW * 0.5, 0, rightColX + ruleW * 0.5, 0);
    ruleGrad.addColorStop(0.00, '#E39A16');
    ruleGrad.addColorStop(0.50, '#FAE492');
    ruleGrad.addColorStop(1.00, '#E39A16');
    ctx.fillStyle = ruleGrad;
    traceRoundRect(rightColX - ruleW * 0.5, ruleY, ruleW, 11, 5.5);
    ctx.fill();

    // "OFF" (186px, StudioMontserrat 900, baseline razor-flush with "50"!)
    const offY = 138;
    ctx.font = '900 186px StudioMontserrat';
    const { glyphs: gOff } = layoutTrackedGlyphs('OFF', 186, 10);
    ctx.save();
    ctx.shadowColor = 'rgba(42, 4, 12, 0.56)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 8;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#4E0610';
    for (const g of gOff) ctx.fillText(g.ch, rightColX + g.x + 6, offY + 8);
    ctx.restore();
    for (let s = 10; s >= 1; s--) {
      const k = s / 10;
      const r = Math.round(128 * (1 - k) + 64 * k);
      const gC = Math.round(16 * (1 - k) + 6 * k);
      const b = Math.round(20 * (1 - k) + 12 * k);
      ctx.fillStyle = `rgb(${r},${gC},${b})`;
      for (const g of gOff) ctx.fillText(g.ch, rightColX + g.x + s * 0.75, offY + s * 0.98);
    }
    const offGrad = ctx.createLinearGradient(0, offY - 82, 0, offY + 82);
    offGrad.addColorStop(0.00, '#FAE69A');
    offGrad.addColorStop(0.48, '#F4C13A');
    offGrad.addColorStop(1.00, '#DE9212');
    ctx.fillStyle = offGrad;
    for (const g of gOff) ctx.fillText(g.ch, rightColX + g.x, offY);

    ctx.restore();
  }

  // =========================================================================
  // TIER 4: BOTTOM RETAIL CTA PILL ("SHOP NOW") + RHYTHMIC CHEVRON PIPS
  // + CO-ANCHORED SLIM 4-SEGMENT KINETIC ENERGY BAR
  // Reveals cleanly at f70..f92 (~2.9s..3.83s -> fully locked by f96 with ZERO empty lower-third gap!)
  // Strictly inside mobile-safe margins: y in [2820..3085] (73.4%..80.3% < 85%), x in [500..1660]!
  // =========================================================================
  const uBot = clamp01((f - 70.0) / 22.0);
  const botEase = easeOutCubic(uBot);
  const botAlpha = smoothstep(70.0, 80.0, f);
  const botScale = 0.72 + 0.28 * easeOutBack(uBot, 1.22) + 0.026 * flare216;
  const botY = 2912.0 + (1.0 - botEase) * 96.0 - 4.0 * flare216;
  const botW = 1160.0;
  const botH = 156.0;

  if (botAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = botAlpha;
    ctx.translate(CX, botY);
    ctx.scale(botScale, botScale);

    // Grounded soft drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(4, 6, 18, 0.70)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 20;
    traceRoundRect(-botW * 0.5, -botH * 0.5, botW, botH, botH * 0.5);
    ctx.fillStyle = '#090D26';
    ctx.fill();
    ctx.restore();

    // Deep midnight-indigo obsidian capsule fill
    traceRoundRect(-botW * 0.5, -botH * 0.5, botW, botH, botH * 0.5);
    const bFill = ctx.createLinearGradient(0, -botH * 0.5, 0, botH * 0.5);
    bFill.addColorStop(0.00, '#1D255E');
    bFill.addColorStop(0.50, '#131844');
    bFill.addColorStop(1.00, '#0B0F2E');
    ctx.fillStyle = bFill;
    ctx.fill();

    // Upper glossy lacquer sheen + subtle traveling golden catchlight sweep inside CTA capsule
    ctx.save();
    ctx.clip();
    const topGlass = ctx.createLinearGradient(0, -botH * 0.5, 0, 12);
    topGlass.addColorStop(0.00, 'rgba(255, 245, 215, 0.18)');
    topGlass.addColorStop(1.00, 'rgba(255, 245, 215, 0.00)');
    ctx.fillStyle = topGlass;
    ctx.fillRect(-botW * 0.5, -botH * 0.5, botW, botH * 0.55);

    const ctaSheenX = -botW * 0.8 + (((tSec * 0.36 + 0.55) % 1.0) * botW * 1.6);
    const ctaSheen = ctx.createLinearGradient(ctaSheenX - 120, -botH * 0.5, ctaSheenX + 120, botH * 0.5);
    ctaSheen.addColorStop(0.0, 'rgba(250, 224, 140, 0.00)');
    ctaSheen.addColorStop(0.5, 'rgba(250, 224, 140, 0.18)');
    ctaSheen.addColorStop(1.0, 'rgba(250, 224, 140, 0.00)');
    ctx.fillStyle = ctaSheen;
    ctx.fillRect(-botW * 0.5, -botH * 0.5, botW, botH);
    ctx.restore();

    // Machined burnished-gold border ring
    traceRoundRect(-botW * 0.5, -botH * 0.5, botW, botH, botH * 0.5);
    const bBorder = ctx.createLinearGradient(-botW * 0.5, -botH * 0.5, botW * 0.5, botH * 0.5);
    bBorder.addColorStop(0.00, '#FAE38C');
    bBorder.addColorStop(0.35, '#E9A21C');
    bBorder.addColorStop(0.70, '#F5C43F');
    bBorder.addColorStop(1.00, '#C77A0B');
    ctx.strokeStyle = bBorder;
    ctx.lineWidth = 6.5;
    ctx.stroke();

    // Crisp luminous rhythmic chevron progress pips cascading inward on left & right inside capsule!
    const pipPhase = tSec * 4.8;
    for (let i = 0; i < 3; i++) {
      const wL = 0.42 + 0.58 * Math.pow(0.5 + 0.5 * Math.sin(pipPhase - i * 1.15), 1.4);
      const col = i === 2 ? '#FAE492' : (i === 1 ? '#F4BD32' : '#E82E3F');
      drawChevron(-468 + i * 48, 0, 26, 9.8, 1, col, wL);
      drawChevron(468 - i * 48, 0, 26, 9.8, -1, col, wL);
    }

    // Bold crisp "SHOP NOW" CTA (StudioMontserrat 900, 76px, tracked cleanly, zero copy redundancy!)
    ctx.font = '900 76px StudioMontserrat';
    fillTrackedText('SHOP NOW', 0, 6, 76, 13.5, 'rgba(5, 7, 20, 0.58)');
    fillTrackedText('SHOP NOW', 0, 2, 76, 13.5, '#F6F3EA');

    ctx.restore();

    // Co-anchored slim 4-segment kinetic energy accent bar directly underneath Tier 4:
    // Progresses cleanly across all post-hook beats: f96 = 2/4 lit, f156 = 3/4 lit, f216 = 4/4 full crimson-gold!
    const progY = botY + 132.0;
    const segCount = 4;
    const segW = 148.0;
    const segGap = 28.0;
    const totalSegW = segCount * segW + (segCount - 1) * segGap;
    const segStartX = CX - totalSegW * 0.5;
    ctx.save();
    ctx.globalAlpha = botAlpha;
    for (let i = 0; i < segCount; i++) {
      const sx = segStartX + i * (segW + segGap);
      const actStart = [72, 82, 130, 184][i];
      const lit = smoothstep(actStart, actStart + 18, f);
      traceRoundRect(sx, progY - 5, segW, 10, 5);
      ctx.fillStyle = 'rgba(255, 240, 210, 0.18)';
      ctx.fill();
      if (lit > 0.01) {
        traceRoundRect(sx, progY - 5, segW * lit, 10, 5);
        const sg = ctx.createLinearGradient(sx, progY, sx + segW, progY);
        sg.addColorStop(0.0, i === 3 ? '#E82B3D' : '#E39A16');
        sg.addColorStop(1.0, '#FAE492');
        ctx.fillStyle = sg;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

const mat2 ROT45      = mat2( 0.70710678, -0.70710678,  0.70710678,  0.70710678);
const mat2 ROT45_INV  = mat2( 0.70710678,  0.70710678, -0.70710678,  0.70710678);
const mat2 ROT_PAPER  = mat2( 0.81915204, -0.57357644,  0.57357644,  0.81915204);
const mat2 ROT_GRAIN  = mat2( 0.34202014,  0.93969262, -0.93969262,  0.34202014);

// Architectural diagonal ribbon basis (-16.5 degrees: rising cleanly from left to right!)
const float RIB_COS =  0.95881973;
const float RIB_SIN = -0.28401534;

float clamp01(float x) {
  return clamp(x, 0.0, 1.0);
}

float easeOutCubicF(float x) {
  float u = 1.0 - clamp01(x);
  return 1.0 - u * u * u;
}

// Exact mathematically concentric signed distance of the tilted voucher slab (matches traceConcentricVoucher 1:1!)
float sdConcentricVoucher(vec2 p, vec2 outerB, float outerR, float outerNotchR, float insetPx) {
  vec2 b = outerB - vec2(insetPx);
  float r = max(8.0, outerR - insetPx * 0.72);
  vec2 q = abs(p) - (b - vec2(r));
  float dBox = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  // Concentric circular notch ALWAYS centered at (+-outerB.x, 0.0) with radius (outerNotchR + insetPx)!
  float dNotch = length(vec2(abs(p.x) - outerB.x, p.y)) - (outerNotchR + insetPx);
  return max(dBox, -dNotch);
}

// Signed distance of an architectural diagonal ribbon segment in rotated ribbon coordinates (uAlong, vPerp)
float sdRibbonBand(vec2 pRib, float vCenter, float halfW, float uMin, float uMax, float shearCap) {
  float dv = abs(pRib.y - vCenter) - halfW;
  float uShifted = pRib.x - (pRib.y - vCenter) * shearCap;
  float du = max(uMin - uShifted, uShifted - uMax);
  return max(dv, du);
}

// Anisotropic brushed satin foil & luxury cardstock micro-tooth (3 fast vnoise taps -> ZERO moire)
float sampleSatinPrintTooth(vec2 cPx) {
  float broad = vnoise(ROT_PAPER * (cPx * 0.009)) - 0.5;
  float satin = vnoise(ROT_GRAIN * (cPx * vec2(0.042, 0.135)) + vec2(9.2, 4.1)) - 0.5;
  float fine  = vnoise(ROT_PAPER * (cPx * 0.220) + vec2(17.7, 11.3)) - 0.5;
  return broad * 0.30 + satin * 0.38 + fine * 0.32;
}

// Brushed metallic directional foil grain aligned along diagonal ribbon axis
float sampleRibbonBrush(vec2 pRib) {
  float b1 = vnoise(pRib * vec2(0.006, 0.160) + vec2(3.1, 7.4)) - 0.5;
  float b2 = vnoise(pRib * vec2(0.018, 0.310) + vec2(14.6, 2.9)) - 0.5;
  return b1 * 0.62 + b2 * 0.38;
}

// Composite one architectural ribbon stratum with physical soft cast shadow, gradient fill,
// anisotropic brushed metallic sheen, top-edge chamfer catchlight, and traveling specular sweep!
vec3 compositeRibbon(
  vec3 underLin,
  vec2 pRib,
  float d,
  float vCenter,
  float halfW,
  float aaPx,
  vec3 colTopLin,
  vec3 colBotLin,
  vec3 bevelColLin,
  float shadowSpread,
  float shadowStrength,
  float sheenBoost,
  float brushNoise,
  float specSweepVal
) {
  // 1. Physical directional cast shadow strictly outside/below the ribbon edge
  float dShad = max(d, 0.0);
  float sideBias = mix(0.68, 1.15, smoothstep(-halfW * 0.3, halfW * 0.8, pRib.y - vCenter));
  float penumbra = exp(-dShad / max(shadowSpread, 1.0)) * shadowStrength * sideBias;
  vec3 outCol = underLin * (1.0 - clamp(penumbra, 0.0, 0.72));

  // 2. Exact analytical pixel-metric ribbon coverage (1.5px AA)
  float cov = smoothstep(aaPx, -aaPx, d);
  if (cov <= 0.0005) return outCol;

  // 3. Rich architectural vertical-across-ribbon pigment gradation + subtle longitudinal depth
  float vNorm = clamp01((pRib.y - (vCenter - halfW)) / max(2.0 * halfW, 1.0));
  float uGrad = clamp01((pRib.x + 1400.0) / 2800.0);
  vec3 baseCol = mix(colTopLin, colBotLin, smoothstep(0.0, 1.0, vNorm));
  baseCol *= mix(0.92, 1.08, uGrad);

  // Anisotropic brushed foil micro-sheen
  baseCol *= (1.0 + brushNoise * sheenBoost);

  // 4. Crisp machined upper-edge bevel chamfer catchlight (tucked 2..14px strictly inside upper ribbon edge)
  float distFromTop = (pRib.y - (vCenter - halfW));
  float topBevel = smoothstep(0.0, 3.5, distFromTop) * (1.0 - smoothstep(5.5, 16.0, distFromTop));
  float distFromBot = ((vCenter + halfW) - pRib.y);
  float botShade = smoothstep(0.0, 3.0, distFromBot) * (1.0 - smoothstep(5.0, 18.0, distFromBot));

  baseCol += bevelColLin * topBevel * 0.50;
  baseCol *= (1.0 - botShade * 0.28);

  // 5. Traveling L13_GRAPHIC_KINETIC_POP diagonal glossy lacquer / metallic light sweep!
  baseCol += bevelColLin * specSweepVal * (0.26 + 0.52 * topBevel);

  return mix(outCol, baseCol, cov);
}

void main() {
  vec2 uv = hybridUv(gl_FragCoord.xy, uRes, uFlipY);
  vec2 px = uv * uRes;

  // Resolution-invariant 4K vertical coordinate system (0..2160 right, 0..3840 down — exact 1:1 match with drawCanvas2d!)
  float scale4k = uRes.x / 2160.0;
  vec2  cPx     = vec2(uv.x * 2160.0, (1.0 - uv.y) * 3840.0);
  float aaPx    = 1.50 / max(scale4k, 0.15);

  float f    = clamp(uFrame, 0.0, uFrames - 1.0);
  float tSec = f / 24.0;

  // Centered coordinates in 4K pixel space + rotated architectural ribbon coordinates (-16.5 deg)
  vec2 pCenter = cPx - vec2(1080.0, 1920.0);
  vec2 pRib = vec2(
     pCenter.x * RIB_COS + pCenter.y * RIB_SIN,
    -pCenter.x * RIB_SIN + pCenter.y * RIB_COS
  );

  float brushNoise = sampleRibbonBrush(pRib);
  float paperTooth = sampleSatinPrintTooth(cPx);

  // =========================================================================
  // LAYER 1A: DEEP VELVET ROYAL-INDIGO STUDIO BACKDROP (#1B2054 -> #0B0F2A)
  // Smooth continuous linear-light studio vertical & radial spotlight (ZERO 8-bit banding!)
  // =========================================================================
  vec2 spotP = (cPx - vec2(1080.0, 1660.0)) / vec2(1380.0, 1920.0);
  float spotGlow = exp(-dot(spotP, spotP) * 1.42);
  float cornerVignette = clamp01(length((cPx - vec2(1080.0, 1920.0)) / vec2(1280.0, 2120.0)));

  vec3 indigoKey    = vec3(0.0175, 0.0245, 0.1280); // Luminous velvet royal-indigo center
  vec3 indigoMid    = vec3(0.0085, 0.0125, 0.0680); // Deep royal sapphire mid
  vec3 indigoCorner = vec3(0.0032, 0.0046, 0.0245); // Sumptuous midnight velvet corners

  vec3 bgLin = mix(indigoMid, indigoCorner, smoothstep(0.32, 1.18, cornerVignette));
  bgLin = mix(bgLin, indigoKey, spotGlow * 0.72);
  // Subtle warm royal-plum ambient bounce behind the mid-frame crimson ribbons
  float warmBounceGain = smoothstep(10.0, 90.0, f);
  vec2 midGlowP = (cPx - vec2(1080.0, 2115.0)) / vec2(1180.0, 920.0);
  bgLin += vec3(0.036, 0.006, 0.024) * exp(-dot(midGlowP, midGlowP) * 1.35) * warmBounceGain;

  // Ultra-subtle architectural diagonal studio sheen behind ribbons
  float rayPhase = pRib.x * 0.0022 - tSec * 0.24;
  float studioSheen = (0.5 + 0.5 * sin(rayPhase)) * exp(-abs(pRib.y) / 1450.0);
  bgLin += vec3(0.0055, 0.0095, 0.0320) * studioSheen * 0.45;

  // =========================================================================
  // LAYER 1B: NYQUIST-SAFE 45-DEG COARSE BEN-DAY HALFTONE CORNER ACCENTS
  // Pitch = 54px @ 4K (13.5px @ 540p -> 6.75x Nyquist -> ZERO moire!)
  // STRICTLY DEAD-ZONE-MASKED outside the central typography sanctuary!
  // =========================================================================
  float pitch4k = 54.0;
  vec2 gUv = ROT45 * (cPx / pitch4k);
  vec2 cellId = floor(gUv) + 0.5;
  vec2 cellLocal = gUv - cellId;
  float dotDist = length(cellLocal);
  float aaDot = 1.45 / max(pitch4k * scale4k, 2.0);

  vec2 cellCPx = ROT45_INV * (cellId * pitch4k);

  // Sanctuary dead-zone strictly clears ALL mobile-safe typography & pills [170..1990] x [470..3260]
  vec2 sancQ = abs(cellCPx - vec2(1080.0, 1865.0)) - vec2(880.0, 1360.0);
  float dOutsideSanctuary = length(max(sancQ, 0.0)) + min(max(sancQ.x, sancQ.y), 0.0);

  float tlDiag = clamp01(1.0 - (cellCPx.x * 0.62 + cellCPx.y * 0.85) / 1080.0);
  float brDiag = clamp01(1.0 - ((2160.0 - cellCPx.x) * 0.62 + (3840.0 - cellCPx.y) * 0.85) / 1140.0);
  float trDiag = clamp01(1.0 - ((2160.0 - cellCPx.x) * 0.72 + cellCPx.y * 0.92) / 860.0);
  float blDiag = clamp01(1.0 - (cellCPx.x * 0.72 + (3840.0 - cellCPx.y) * 0.92) / 880.0);

  float cornerWeight = max(max(tlDiag, brDiag), max(trDiag, blDiag) * 0.72);
  float sanctuaryGate = smoothstep(24.0, 125.0, dOutsideSanctuary) * step(20.0, dOutsideSanctuary);
  float dotPulse = 0.90 + 0.10 * sin(tSec * 2.2 - cornerWeight * 3.8);
  float dotR = clamp(cornerWeight * sanctuaryGate * dotPulse * 0.385, 0.0, 0.395);
  float dotVis = smoothstep(0.085, 0.135, dotR);
  float maskDot = smoothstep(dotR + aaDot, dotR - aaDot, dotDist) * dotVis;

  vec3 cornerDotCol = mix(vec3(0.032, 0.048, 0.195), vec3(0.068, 0.034, 0.140), brDiag);
  bgLin = mix(bgLin, cornerDotCol, maskDot * 0.68);

  // =========================================================================
  // LAYER 1C: KINETIC DIAGONAL METALLIC CORNER ACCENT BARS (Paired gold + crimson chamfered bars!)
  // Strictly inside open upper-left & lower-right indigo corner bays (ZERO ribbon overlap, ZERO mid-bar fade!).
  // =========================================================================
  float cornerGlide = sin(tSec * 1.15 - 0.5) * 135.0;
  // Upper-left paired kinetic accent bars (above upper crimson ribbon at v = -1945 & -2005)
  float dFinTL1 = sdRibbonBand(pRib, -1935.0, 12.0, -760.0 + cornerGlide, -260.0 + cornerGlide, 0.38);
  float dFinTL2 = sdRibbonBand(pRib, -1992.0, 7.5,  -690.0 + cornerGlide * 1.25, -430.0 + cornerGlide * 1.25, 0.38);
  bgLin = mix(bgLin, vec3(0.90, 0.52, 0.036), smoothstep(aaPx, -aaPx, dFinTL1) * 0.92);
  bgLin = mix(bgLin, vec3(0.76, 0.035, 0.055), smoothstep(aaPx, -aaPx, dFinTL2) * 0.88);

  // Lower-right paired kinetic accent bars (below lower crimson ribbon at v = +1860 & +1918)
  float dFinBR1 = sdRibbonBand(pRib, 1860.0, 12.0, 210.0 - cornerGlide, 740.0 - cornerGlide, 0.38);
  float dFinBR2 = sdRibbonBand(pRib, 1918.0, 7.5,  390.0 - cornerGlide * 1.25, 670.0 - cornerGlide * 1.25, 0.38);
  bgLin = mix(bgLin, vec3(0.90, 0.52, 0.036), smoothstep(aaPx, -aaPx, dFinBR1) * 0.92);
  bgLin = mix(bgLin, vec3(0.76, 0.035, 0.055), smoothstep(aaPx, -aaPx, dFinBR2) * 0.88);

  // =========================================================================
  // LAYER 1D: SWEPT ARCHITECTURAL DIAGONAL FACETED RIBBONS (OVERLAPPING STRATA)
  // Fast dynamic sweep-open through f0..f48 + continuous diagonal ribbon glide across f96 -> f156 -> f216!
  // =========================================================================
  float sweepA = easeOutCubicF(f / 38.0);
  float sweepB = easeOutCubicF((f - 3.0) / 40.0);
  float sweepC = easeOutCubicF((f - 6.0) / 42.0);
  float sweepD = easeOutCubicF((f - 8.0) / 44.0);
  float sweepE = easeOutCubicF((f - 10.0) / 42.0);

  // Continuous post-entrance diagonal architectural glide & perpendicular breathing (distinct across f96/f156/f216!)
  float postSweep = smoothstep(38.0, 62.0, f);
  float driftSlow = sin(tSec * 0.85) * 32.0;
  float capGlide  = (tSec - 6.5) * 46.0 * postSweep; // -115px @ f96 -> 0 @ f156 -> +115px @ f216!

  // Coordinated diagonal specular light sweeps across metallic ribbons (distinct peaks @ f96, f156, f216)
  float specCoord = pRib.x * 0.00052 + pRib.y * 0.00018;
  float wavePos0 = mix(-1.45, 1.45, clamp01((f - 68.0) / 56.0));  // @ f96  -> -0.00 (sweeping left-mid!)
  float wavePos1 = mix(-1.45, 1.45, clamp01((f - 116.0) / 76.0)); // @ f156 -> +0.08 (cresting hero!)
  float wavePos2 = mix(-1.45, 1.45, clamp01((f - 174.0) / 66.0)); // @ f216 -> +0.40 (sweeping lower-right!)
  float specWave =
      exp(-pow((specCoord - wavePos0) / 0.19, 2.0)) * 0.85 * smoothstep(68.0, 80.0, f) * (1.0 - smoothstep(112.0, 126.0, f))
    + exp(-pow((specCoord - wavePos1) / 0.20, 2.0)) * 0.92 * smoothstep(118.0, 132.0, f) * (1.0 - smoothstep(182.0, 196.0, f))
    + exp(-pow((specCoord - wavePos2) / 0.20, 2.0)) * 1.00 * smoothstep(174.0, 188.0, f);

  vec3 rubyTop    = vec3(0.420, 0.013, 0.032);
  vec3 rubyBot    = vec3(0.205, 0.005, 0.016);
  vec3 rubyBevel  = vec3(0.860, 0.240, 0.260);

  vec3 crimTop    = vec3(0.735, 0.022, 0.044);
  vec3 crimBot    = vec3(0.435, 0.011, 0.026);
  vec3 crimBevel  = vec3(0.940, 0.360, 0.320);

  vec3 goldTop    = vec3(0.900, 0.520, 0.035);
  vec3 goldBot    = vec3(0.650, 0.285, 0.010);
  vec3 goldBevel  = vec3(0.960, 0.840, 0.420);

  // --- Top Assembly (cleanly ABOVE "LIMITED TIME" pill & flanking chevrons!) ---
  float s1Min = mix(1450.0, -2200.0, sweepA);
  float dStr1 = sdRibbonBand(pRib, -1635.0 + driftSlow * 0.42, 168.0, s1Min, 2200.0, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr1, -1635.0 + driftSlow * 0.42, 168.0, aaPx,
    rubyTop, rubyBot, rubyBevel, 44.0, 0.50, 0.09, brushNoise, specWave * 0.65);

  float s2Min = mix(1550.0, -680.0 - capGlide, sweepB);
  float dStr2 = sdRibbonBand(pRib, -1768.0 + driftSlow * 0.30, 86.0, s2Min, 2200.0, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr2, -1768.0 + driftSlow * 0.30, 86.0, aaPx,
    crimTop, crimBot, crimBevel, 36.0, 0.54, 0.10, brushNoise, specWave * 0.85);

  // Sleek burnished solar-gold lower edge rail of top assembly (passes cleanly ABOVE "LIMITED TIME"!)
  float s2gMin = mix(1600.0, -2200.0, sweepB);
  float dStr2g = sdRibbonBand(pRib, -1452.0 + driftSlow * 0.48, 21.0, s2gMin, 2200.0, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr2g, -1452.0 + driftSlow * 0.48, 21.0, aaPx,
    goldTop, goldBot, goldBevel, 22.0, 0.44, 0.15, brushNoise, specWave * 1.15);

  // --- Mid-Frame Architectural Stage behind "50% OFF" (widened generously around voucher corners!) ---
  float s3Max = mix(-1450.0, 2200.0, sweepC);
  float dStr3 = sdRibbonBand(pRib, 260.0 - driftSlow * 0.38, 362.0, -2200.0, s3Max, 0.32);
  bgLin = compositeRibbon(bgLin, pRib, dStr3, 260.0 - driftSlow * 0.38, 362.0, aaPx,
    rubyTop, rubyBot, rubyBevel, 56.0, 0.58, 0.10, brushNoise, specWave * 0.72);

  float s4Min = mix(1450.0, -2200.0, sweepD);
  float dStr4 = sdRibbonBand(pRib, 148.0 + driftSlow * 0.36, 174.0, s4Min, 2200.0, 0.32);
  bgLin = compositeRibbon(bgLin, pRib, dStr4, 148.0 + driftSlow * 0.36, 174.0, aaPx,
    crimTop, crimBot, crimBevel, 48.0, 0.62, 0.11, brushNoise, specWave * 0.92);

  // Upper & lower burnished solar-gold fascia ribbons framing the mid-frame stage with clean corner clearance!
  float s4gMax = mix(-1400.0, 2200.0, sweepD);
  float dStr4g = sdRibbonBand(pRib, -124.0 - driftSlow * 0.28, 29.0, -2200.0, s4gMax, 0.32);
  bgLin = compositeRibbon(bgLin, pRib, dStr4g, -124.0 - driftSlow * 0.28, 29.0, aaPx,
    goldTop, goldBot, goldBevel, 28.0, 0.52, 0.16, brushNoise, specWave * 1.25);

  float s5gMin = mix(1450.0, -2200.0, sweepE);
  float dStr5g = sdRibbonBand(pRib, 646.0 + driftSlow * 0.30, 27.0, s5gMin, 2200.0, 0.32);
  bgLin = compositeRibbon(bgLin, pRib, dStr5g, 646.0 + driftSlow * 0.30, 27.0, aaPx,
    goldTop, goldBot, goldBevel, 26.0, 0.48, 0.16, brushNoise, specWave * 1.22);

  // --- Bottom Counterpoise Assembly (clean edge-to-edge base ribbon + stepped crimson highlight ribbon!) ---
  float s6Max = mix(-1550.0, 2200.0, sweepE);
  float dStr6 = sdRibbonBand(pRib, 1495.0 - driftSlow * 0.42, 174.0, -2200.0, s6Max, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr6, 1495.0 - driftSlow * 0.42, 174.0, aaPx,
    rubyTop, rubyBot, rubyBevel, 46.0, 0.52, 0.10, brushNoise, specWave * 0.78);

  // Stepped bright crimson fascia glides smoothly along bottom diagonal across f96 -> f156 -> f216 (ZERO right-edge stub!)
  float s7Max = mix(-1600.0, 340.0 + capGlide, sweepE);
  float dStr7 = sdRibbonBand(pRib, 1630.0 - driftSlow * 0.26, 84.0, -2200.0, s7Max, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr7, 1630.0 - driftSlow * 0.26, 84.0, aaPx,
    crimTop, crimBot, crimBevel, 36.0, 0.54, 0.11, brushNoise, specWave * 0.95);

  // Sleek subtle gold accent hairline trimming top edge of bottom assembly
  float s7gMax = mix(-1500.0, 2200.0, sweepE);
  float dStr7g = sdRibbonBand(pRib, 1308.0 - driftSlow * 0.36, 18.0, -2200.0, s7gMax, 0.35);
  bgLin = compositeRibbon(bgLin, pRib, dStr7g, 1308.0 - driftSlow * 0.36, 18.0, aaPx,
    goldTop, goldBot, goldBevel, 22.0, 0.42, 0.15, brushNoise, specWave * 1.15);

  // =========================================================================
  // LAYER 2 COMPOSITE: NATIVE 4K CANVAS2D HERO TYPOGRAPHY & VOUCHER SLAB
  // =========================================================================
  vec4 fgTex = textureLod(uCanvasTex, clamp(uv, vec2(0.0002), vec2(0.9998)), 0.0);
  vec3 fgLin = pow(max(fgTex.rgb, vec3(0.0)), vec3(2.2));
  float fgA  = clamp01(fgTex.a);

  vec3 colLin = mix(bgLin, fgLin, fgA);

  // =========================================================================
  // +1 CRAFT UPGRADE: CRISP DUAL-RIBBON GLSL GLOSSY DIAGONAL LACQUER SPECULAR SWEEP
  // Synced mathematically 1:1 to drawCanvas2d's evalBadgeTransform(f) & traceConcentricVoucher!
  // 3 distinct sweeps: Wave 0 across left "5" @ f96, Wave 1 across "50" @ f156, Wave 2 gold across "% / OFF" @ f216!
  // =========================================================================
  float uBadge = clamp01((f - 40.0) / 36.0);
  float badgeEase = easeOutCubicF(uBadge);
  float settleOv = 0.036 * sin(PI * clamp01((f - 64.0) / 22.0)) * smoothstep(62.0, 70.0, f);
  float postLand = smoothstep(72.0, 86.0, f);
  float beat96   = exp(-pow((f - 96.0) / 20.0, 2.0));
  float flare216 = exp(-pow((f - 216.0) / 22.0, 2.0));
  float breath   = sin((f - 156.0) * 0.085) * postLand;

  float badgeAlpha = smoothstep(40.0, 48.0, f);
  float badgeScale = (0.24 + 0.76 * badgeEase + settleOv) + 0.014 * beat96 + 0.044 * flare216 + 0.008 * breath;
  float badgeDy    = (1.0 - badgeEase) * 420.0 - 20.0 * beat96 - 16.0 * flare216 - 5.0 * breath;
  float badgeTilt  = (-4.8 - (1.0 - badgeEase) * 22.0 - 3.3 * beat96 + 2.85 * flare216 + 0.45 * breath) * (PI / 180.0);

  if (badgeAlpha > 0.01) {
    vec2 bp = (cPx - vec2(1080.0, 2115.0 + badgeDy)) / max(badgeScale, 0.05);
    float ct = cos(-badgeTilt);
    float st = sin(-badgeTilt);
    vec2 bLocal = vec2(bp.x * ct - bp.y * st, bp.x * st + bp.y * ct);

    // Exact concentric outer & inner lacquer voucher SDFs (matches traceConcentricVoucher 1:1!)
    float dOuter = sdConcentricVoucher(bLocal, vec2(790.0, 368.0), 48.0, 46.0, 0.0);
    float dInner = sdConcentricVoucher(bLocal, vec2(790.0, 368.0), 48.0, 46.0, 18.0);
    float maskOuter = smoothstep(aaPx, -aaPx, dOuter) * badgeAlpha;
    float maskBezel = maskOuter * smoothstep(-aaPx, aaPx, dInner);
    float maskFace  = smoothstep(aaPx, -aaPx, dInner) * badgeAlpha;

    if (maskOuter > 0.001) {
      // Crisp angled +26 deg glossy reflection sweep coordinate across badge
      float diagX = (bLocal.x + bLocal.y * 0.48) / 860.0;

      // Wave 0 (f72..f122): at f96 (Panel 2), sweepPos0 = -0.44 -> crisp launch glint across left gold bezel & "5"!
      float sweepPos0 = mix(-1.35, 1.25, clamp01((f - 76.0) / 56.0));
      float env0 = smoothstep(72.0, 82.0, f) * (1.0 - smoothstep(114.0, 126.0, f));
      float d0 = diagX - sweepPos0;
      float g0Main  = exp(-pow(d0 / 0.068, 2.0));
      float g0Twin  = exp(-pow((d0 + 0.140) / 0.026, 2.0)) * 0.68;
      float g0Sheen = exp(-pow(d0 / 0.175, 2.0)) * 0.16;
      float launchGlint = (g0Main + g0Twin + g0Sheen) * env0 * 0.92;

      // Wave 1 (f122..f198): at f156 (stillFrame), sweepPos1 = -0.21 -> razor-sharp twin reflection across "50"!
      float sweepPos1 = mix(-1.35, 1.35, clamp01((f - 124.0) / 76.0));
      float env1 = smoothstep(122.0, 134.0, f) * (1.0 - smoothstep(186.0, 198.0, f));
      float d1 = diagX - sweepPos1;
      float g1Main  = exp(-pow(d1 / 0.068, 2.0));
      float g1Twin  = exp(-pow((d1 + 0.145) / 0.026, 2.0)) * 0.72;
      float g1Sheen = exp(-pow(d1 / 0.180, 2.0)) * 0.18;
      float primaryGlint = (g1Main + g1Twin + g1Sheen) * env1;

      // Wave 2 (f182..f239): at f216 (Panel 4), sweepPos2 = +0.36 -> warm champagne-gold reflection across "% / OFF" & right gold bezel!
      float sweepPos2 = mix(-1.25, 1.45, clamp01((f - 182.0) / 57.0));
      float env2 = smoothstep(182.0, 194.0, f);
      float d2 = diagX - sweepPos2;
      float g2Main  = exp(-pow(d2 / 0.072, 2.0));
      float g2Twin  = exp(-pow((d2 - 0.140) / 0.028, 2.0)) * 0.68;
      float g2Sheen = exp(-pow(d2 / 0.175, 2.0)) * 0.16;
      float secondaryGlint = (g2Main + g2Twin + g2Sheen) * env2;

      // Keep crimson rich & preserve bright white "50" legibility (no chalky fog!)
      float fgLum = dot(colLin, vec3(0.2126, 0.7152, 0.0722));
      float lacquerMod = mix(1.0, 0.28, smoothstep(0.32, 0.74, fgLum));

      vec3 crispLacquerSpec = vec3(0.96, 0.86, 0.74);
      vec3 warmGoldSpec     = vec3(0.96, 0.76, 0.28);

      // Apply razor-crisp glossy lacquer reflection across crimson voucher face
      colLin += crispLacquerSpec * launchGlint * maskFace * 0.21 * lacquerMod;
      colLin += crispLacquerSpec * primaryGlint * maskFace * 0.22 * lacquerMod;
      colLin += warmGoldSpec     * secondaryGlint * maskFace * 0.24 * lacquerMod;

      // High-polish machined metallic specular glint riding cleanly along the burnished solar-gold outer bezel rim!
      float bezelGlint = launchGlint * 0.85 + primaryGlint * 0.92 + secondaryGlint * 0.96;
      colLin += warmGoldSpec * bezelGlint * maskBezel * 0.54;
    }
  }

  // =========================================================================
  // UNIFIED BROADCAST SATIN PRINT FINISH (Micro-Tooth + Subtle Vignette + Soft Shoulder + TPDF Dither)
  // =========================================================================
  float lumaLin = dot(colLin, vec3(0.2126, 0.7152, 0.0722));
  float toothGain = mix(0.020, 0.044, smoothstep(0.02, 0.35, lumaLin));
  colLin *= (1.0 + paperTooth * toothGain);

  vec2 vRel = (uv - 0.5) * vec2(0.96, 1.0);
  float vig = clamp(1.010 - dot(vRel, vRel) * 0.20, 0.905, 1.010);
  colLin *= vig;

  // Color-preserving soft highlight shoulder (linear 0.932 -> sRGB ~247.0/255, strictly 0.0000% clip252!)
  vec3 mapped = max(colLin, vec3(0.0));
  float maxC = max(mapped.r, max(mapped.g, mapped.b));
  const float KNEE = 0.855;
  const float CAP  = 0.932;
  if (maxC > KNEE) {
    float ex = maxC - KNEE;
    float k  = KNEE + ex / (1.0 + ex / (CAP - KNEE));
    mapped *= (k / maxC);
  }
  vec3 srgb = pow(clamp(mapped, 0.0, CAP), vec3(1.0 / 2.2));

  // Fine 35mm satin print micro-grain (subtle 0.38% amplitude) + 10-bit TPDF anti-banding dither (CAMBI <= 1.0!)
  float g1 = hash12(floor(cPx * 0.5) + vec2(uFrame * 11.31, uFrame * 5.73));
  float g2 = hash12(floor(cPx * 0.5) + vec2(uFrame * 3.17 + 29.4, uFrame * 9.41 + 17.2));
  srgb += (g1 - g2) * 0.0038;

  float d1 = hash12(px + vec2(0.41, 0.79));
  float d2 = hash12(px + vec2(13.17, 6.23));
  srgb += (d1 - d2) * (1.25 / 255.0);

  fragColor = vec4(clamp(srgb, 0.0, 248.0 / 255.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n51_01_flash_sale_50_percent_off_kinetic_promo_vertical',
  slug: 'flash_sale_50_percent_off_kinetic_promo_vertical',
  title: 'Flash Sale 50 Percent Off vibrant kinetic retail promo vertical 4K',
  filename: 'Flash Sale 50 Percent Off vibrant kinetic retail promo vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  stillFrame: 156,
  stripFrames: [24, 96, 156, 216],
  canvas2dScale: 1.0,
  aspect: '9:16',
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'vibrant',
  loop: false,
  monochrome: false,
  genre: 'ecommerce_popart_promo',
  archetype: 'arch_ecommerce_flash_sale_kinetic',
  archetypeUsed: 'arch_ecommerce_flash_sale_kinetic',
  lightingGrammar: 'L13_GRAPHIC_KINETIC_POP',
};
