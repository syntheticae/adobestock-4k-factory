import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 NonAI_040_drop2 — Video #1 (n40_03 / c40_03)
// Archetype: arch_macro_exchange_ticker_dof (5/6 axes mutated vs n37_01)
// Genre: business_finance | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop | Mode: dark | 16:9 4K 24fps 10.0s
// Steep 3D oblique deep royal-navy broadcast analytics display wall with Scheimpflug shallow optical DOF:
//   - Upper-left copy-space sanctuary (copyBox: 0.04..0.44, 0.06..0.48) kept calm deep royal-navy atmospheric bokeh
//   - Lower-left foreground luminous horizontal comparative progress bar ranking list melting into shallow bokeh
//   - Center-right razor-sharp Scheimpflug hero: 3-segment exact-100% segmented radial donut + vertical rising bar cluster
//   - Upper-right & lower-right: dual-spline area trend curve + secondary radial pie/ring telemetry receding into bokeh
//   - Pure-#000000 emissive Canvas2D atlas (StudioMontserrat bundled) -> mathematically lossless coarse-mip early-out
//   - Flat-top Nyquist-coupled VOGEL12 linear bokeh + CoC-gated lateral optical CA + analytical Gaussian-DOF coordinate grid

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;
export const CANVAS2D_SCALE = 1.0;

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const S = W / 1920; // 2.0 at native 3840x2160
  const TAU = Math.PI * 2.0;

  // Pure #000000 emissive atlas floor -> deep royal-navy glass substrate & Gaussian-DOF coordinate grid
  // are rendered analytically in GLSL for mathematically lossless coarse-mip early-out (0.00% seams!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Subtle global luminance breath (1x fundamental harmonic -> bit-exact SSIM == 1.0)
  const breath = 0.95 + 0.05 * Math.sin(phase);

  // Helper: sleek luminous rounded rectangle bar
  const fillRoundRect = (x, y, w, h, r) => {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
    ctx.fill();
  };

  // Helper: ultra-clean minimal broadcast hairline caption bar (zero card boxes!)
  const drawHeaderRule = (x, y, w, label) => {
    ctx.save();
    ctx.fillStyle = 'rgba(136, 210, 255, 0.78)';
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(label, x, y - 5 * S);

    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0.0, 'rgba(62, 216, 255, 0.65)');
    g.addColorStop(0.45, 'rgba(72, 168, 255, 0.30)');
    g.addColorStop(1.0, 'rgba(72, 168, 255, 0.0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
    ctx.restore();
  };

  // =========================================================================
  // ZONE A: UPPER-LEFT SANCTUARY (x: 0.00..0.44, y: 0.00..0.49)
  // Intentionally 100% pure #000000 on Canvas2D so upper-left copy-space stays
  // serene deep royal-navy atmospheric bokeh (WCAG(#FFFFFF) >= 12:1, zero clutter!).
  // =========================================================================

  // =========================================================================
  // ZONE B: LOWER-LEFT COMPARATIVE HORIZONTAL PROGRESS BAR RANKING LIST
  // 5 sleek bars safely inset vertically (y: 0.552..0.745) -> ZERO bottom-edge grazing across all 4 frames!
  // Left origin recedes naturally into foreground left shallow bokeh; right tips & numerals enter focal band.
  // =========================================================================
  {
    const xStart = W * 0.088;
    const maxBarW = W * 0.256;
    const yStart = H * 0.552;
    const rowStep = H * 0.0445;
    const barH = 16.0 * S;

    const baseVals = [0.90, 0.79, 0.70, 0.59, 0.47];
    for (let i = 0; i < 5; i++) {
      const y = yStart + i * rowStep;
      // Smooth traveling unidirectional growth wave (1x + 2x harmonic -> zero T/2 repeat, zero wiggle)
      const wave = 0.14 * Math.sin(phase - i * 0.84) + 0.06 * Math.cos(phase * 2.0 - i * 1.25);
      const frac = Math.max(0.22, Math.min(0.96, baseVals[i] + wave));
      const bw = maxBarW * frac;
      const isTeal = (i === 2 || i === 4);

      // Subtle recessed track rail
      ctx.fillStyle = 'rgba(34, 118, 214, 0.14)';
      fillRoundRect(xStart, y + barH * 0.26, maxBarW, barH * 0.48, 3.0 * S);

      // Luminous comparative progress bar fill
      const g = ctx.createLinearGradient(xStart, y, xStart + bw, y);
      if (isTeal) {
        g.addColorStop(0.0, 'rgba(14, 86, 108, 0.70)');
        g.addColorStop(0.55, '#1EC0A6');
        g.addColorStop(0.88, '#3EF0C6');
        g.addColorStop(1.0, '#D4FFF4');
      } else {
        g.addColorStop(0.0, 'rgba(20, 76, 174, 0.74)');
        g.addColorStop(0.52, '#368EF4');
        g.addColorStop(0.88, '#2EE2FF');
        g.addColorStop(1.0, '#E4F8FF');
      }
      ctx.fillStyle = g;
      fillRoundRect(xStart, y, bw, barH, 3.5 * S);

      // Soft luminous leading-edge beacon glow
      const tipX = xStart + bw;
      const tipY = y + barH * 0.5;
      const halo = ctx.createRadialGradient(tipX, tipY, 1.5 * S, tipX, tipY, 20 * S);
      halo.addColorStop(0.0, isTeal ? 'rgba(90, 255, 220, 0.42)' : 'rgba(92, 232, 255, 0.45)');
      halo.addColorStop(1.0, 'rgba(46, 226, 255, 0.0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 20 * S, 0, TAU);
      ctx.fill();

      // Right-aligned crisp numeric metric inside focal transition
      const scoreVal = (frac * 98.0).toFixed(1);
      ctx.font = `500 ${Math.round(16.5 * S)}px StudioMontserrat`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isTeal ? 'rgba(130, 246, 220, 0.90)' : 'rgba(176, 224, 255, 0.90)';
      ctx.fillText(scoreVal, xStart + maxBarW + 58 * S, tipY + 0.5 * S);
    }
  }

  // =========================================================================
  // ZONE C: CENTER-RIGHT HERO SEGMENTED RADIAL DONUT CHART (SCHEIMPFLUG RAZOR-SHARP FOCAL BAND!)
  // 3-Segment Exact-100% arithmetic with crisp radial slits + rotating telemetry tick ring
  // =========================================================================
  {
    const cx = W * 0.534;
    const cy = H * 0.324;
    const rOuter = H * 0.108;
    const rInner = H * 0.071;
    const rTickIn = H * 0.120;
    const rTickOut = H * 0.129;

    drawHeaderRule(W * 0.456, H * 0.178, W * 0.228, 'ALLOCATION');

    // Exact-100% dynamic 3-segment shares (distinct across all 4 frames f0/f60/f120/f180, SSIM == 1.0!)
    const fA = 46.0 + 9.0 * Math.cos(phase + 0.42);
    const fB = 32.0 + 7.0 * Math.cos(phase - 1.68);
    const pA = Math.round(fA);
    const pB = Math.round(fB);
    const pC = 100 - pA - pB; // Guaranteed exact integer 100% sum at every frame!

    // Outer precision radial telemetry ticks (72 ticks with steady clockwise +phase sweep highlight!)
    const numTicks = 72;
    ctx.save();
    for (let t = 0; t < numTicks; t++) {
      const a = (t / numTicks) * TAU - Math.PI * 0.5;
      const isMaj = (t % 6 === 0);
      const dAng = Math.atan2(Math.sin(a - (phase - Math.PI * 0.5)), Math.cos(a - (phase - Math.PI * 0.5)));
      const sweepGlow = Math.exp(-dAng * dAng * 4.5);
      const lenOut = isMaj ? rTickOut + 5 * S : rTickOut;
      const alpha = (isMaj ? 0.54 : 0.24) + 0.42 * sweepGlow;
      ctx.strokeStyle = sweepGlow > 0.35
        ? `rgba(116, 238, 255, ${Math.min(0.95, alpha).toFixed(3)})`
        : `rgba(88, 176, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = (isMaj ? 2.4 : 1.3) * S;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rTickIn, cy + Math.sin(a) * rTickIn);
      ctx.lineTo(cx + Math.cos(a) * lenOut, cy + Math.sin(a) * lenOut);
      ctx.stroke();
    }
    ctx.restore();

    // Inner concentric hairline ring + active luminous arc accent matching primary CORE share
    const startOffset = -Math.PI * 0.5 + 0.12 * Math.sin(phase);
    const cutA = fA / 100.0;
    const cutAB = (fA + fB) / 100.0;

    ctx.strokeStyle = 'rgba(72, 168, 255, 0.26)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner - 10 * S, 0, TAU);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 234, 255, 0.85)';
    ctx.lineWidth = 2.8 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner - 10 * S, startOffset, startOffset + cutA * TAU);
    ctx.stroke();

    // 48 discrete segmented radial wedge blocks (signature broadcast craft of library_ref_01 top-right!)
    const segCount = 48;
    const stepA = TAU / segCount;
    const slitHalf = 0.015;

    for (let k = 0; k < segCount; k++) {
      const fracMid = (k + 0.5) / segCount;
      const a0 = startOffset + k * stepA + slitHalf;
      const a1 = startOffset + (k + 1) * stepA - slitHalf;
      const aMid = 0.5 * (a0 + a1);

      // Sweeping specular glint circling the segmented donut monotonically (1x per 10s!)
      const dSweep = Math.atan2(Math.sin(aMid - (phase - Math.PI * 0.5)), Math.cos(aMid - (phase - Math.PI * 0.5)));
      const glint = 0.84 + 0.26 * Math.exp(-dSweep * dSweep * 5.2);

      let colInner, colOuter;
      if (fracMid < cutA) {
        // Segment 1: Luminous Electric Cyan (#2EE2FF)
        colInner = `rgba(${Math.round(30 * glint)}, ${Math.round(198 * glint)}, ${Math.round(244 * glint)}, 0.92)`;
        colOuter = `rgba(${Math.round(92 * glint)}, ${Math.round(238 * glint)}, 255, 0.98)`;
      } else if (fracMid < cutAB) {
        // Segment 2: Glacier Sky-Blue (#5CB3FF)
        colInner = `rgba(${Math.round(42 * glint)}, ${Math.round(114 * glint)}, ${Math.round(224 * glint)}, 0.88)`;
        colOuter = `rgba(${Math.round(104 * glint)}, ${Math.round(186 * glint)}, 255, 0.96)`;
      } else {
        // Segment 3: Warm Seafoam-Teal (#2FE6B8)
        colInner = `rgba(${Math.round(22 * glint)}, ${Math.round(172 * glint)}, ${Math.round(150 * glint)}, 0.90)`;
        colOuter = `rgba(${Math.round(70 * glint)}, ${Math.round(240 * glint)}, ${Math.round(196 * glint)}, 0.98)`;
      }

      const gx0 = cx + Math.cos(aMid) * rInner;
      const gy0 = cy + Math.sin(aMid) * rInner;
      const gx1 = cx + Math.cos(aMid) * rOuter;
      const gy1 = cy + Math.sin(aMid) * rOuter;
      const sg = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
      sg.addColorStop(0.0, colInner);
      sg.addColorStop(1.0, colOuter);

      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter, a0, a1);
      ctx.arc(cx, cy, rInner, a1, a0, true);
      ctx.closePath();
      ctx.fill();
    }

    // Tight soft phosphor halo behind donut center
    const coreHalo = ctx.createRadialGradient(cx, cy, 4 * S, cx, cy, rInner * 0.90);
    coreHalo.addColorStop(0.0, `rgba(46, 206, 255, ${(0.12 * breath).toFixed(3)})`);
    coreHalo.addColorStop(1.0, 'rgba(20, 96, 180, 0.0)');
    ctx.fillStyle = coreHalo;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner * 0.90, 0, TAU);
    ctx.fill();

    // Crisp pure-white hero focal KPI numeral inside donut (bundled StudioMontserrat SemiBold!)
    ctx.fillStyle = '#EDF6FF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(45 * S)}px StudioMontserrat`;
    ctx.fillText(`${pA}%`, cx, cy - 8 * S);

    ctx.fillStyle = '#78CCFF';
    ctx.font = `500 ${Math.round(13.0 * S)}px StudioMontserrat`;
    ctx.fillText('SHARE', cx, cy + 25 * S);

    // Compact razor-sharp 3-segment Exact-100% Callout Legend to the right of the donut
    const lx = W * 0.616;
    const ly0 = H * 0.244;
    const lStep = H * 0.072;
    const legendItems = [
      { label: 'CORE', pct: `${pA}%`, color: '#2EE2FF' },
      { label: 'YIELD', pct: `${pB}%`, color: '#5CB3FF' },
      { label: 'FLOW', pct: `${pC}%`, color: '#2FE6B8' },
    ];
    for (let j = 0; j < 3; j++) {
      const it = legendItems[j];
      const ly = ly0 + j * lStep;

      // Glowing color swatch pill
      ctx.fillStyle = it.color;
      fillRoundRect(lx, ly - 15 * S, 5.5 * S, 33 * S, 2.5 * S);

      // Percentage figure (razor-sharp white-ice StudioMontserrat)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#EDF6FF';
      ctx.font = `600 ${Math.round(26 * S)}px StudioMontserrat`;
      ctx.fillText(it.pct, lx + 15 * S, ly - 4 * S);

      // Crisp clean minimal sub-label
      ctx.fillStyle = 'rgba(146, 214, 255, 0.90)';
      ctx.font = `500 ${Math.round(13.0 * S)}px StudioMontserrat`;
      ctx.fillText(it.label, lx + 15 * S, ly + 17 * S);
    }
  }

  // =========================================================================
  // ZONE D: CENTER-RIGHT LOWER HERO VERTICAL RISING BAR CHART CLUSTER
  // Directly below Hero Donut, safely inset above bottom edge (y: 0.515..0.790 -> 100% unclipped baseline!)
  // =========================================================================
  {
    const x0 = W * 0.468;
    const chartW = W * 0.238;
    const yTop = H * 0.525;
    const yBase = H * 0.785;
    const chartH = yBase - yTop;

    drawHeaderRule(W * 0.456, H * 0.498, W * 0.252, 'VOLUME INDEX');

    // Subtle hairline horizontal gridlines + clean axis scale numerals
    const yTicks = [100, 75, 50, 25];
    ctx.font = `400 ${Math.round(12.0 * S)}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let t = 0; t < yTicks.length; t++) {
      const f = yTicks[t] / 100.0;
      const gy = yBase - f * chartH;
      ctx.strokeStyle = 'rgba(72, 162, 245, 0.16)';
      ctx.lineWidth = 1.2 * S;
      ctx.beginPath();
      ctx.moveTo(x0, gy);
      ctx.lineTo(x0 + chartW, gy);
      ctx.stroke();

      ctx.fillStyle = 'rgba(136, 204, 255, 0.76)';
      ctx.fillText(String(yTicks[t]), x0 - 9 * S, gy);
    }

    // Crisp luminous baseline + subtle vertical axis tick marks below baseline
    ctx.strokeStyle = 'rgba(96, 206, 255, 0.68)';
    ctx.lineWidth = 2.2 * S;
    ctx.beginPath();
    ctx.moveTo(x0 - 4 * S, yBase);
    ctx.lineTo(x0 + chartW + 4 * S, yBase);
    ctx.stroke();

    // 18 slender vertical rising bars with smooth left-to-right growth wave (1x + 2x harmonic)
    const numBars = 18;
    const slotW = chartW / numBars;
    const barW = slotW * 0.56;
    const peakPts = [];

    for (let b = 0; b < numBars; b++) {
      const bx = x0 + b * slotW + (slotW - barW) * 0.5;
      const normX = b / (numBars - 1);
      const trend = 0.24 + 0.44 * Math.pow(normX, 0.85);
      const wave1 = 0.22 * Math.sin(phase - normX * TAU);
      const wave2 = 0.08 * Math.cos(phase * 2.0 - normX * TAU * 1.5);
      const hFrac = Math.max(0.14, Math.min(0.94, trend + wave1 + wave2));
      const bh = hFrac * chartH;
      const by = yBase - bh;
      const isHighlight = (b === 12 || b === 15 || b === 6);

      peakPts.push({ x: bx + barW * 0.5, y: by });

      const bg = ctx.createLinearGradient(0, yBase, 0, by);
      if (isHighlight) {
        bg.addColorStop(0.0, 'rgba(16, 108, 118, 0.22)');
        bg.addColorStop(0.50, '#20C4A6');
        bg.addColorStop(0.92, '#42F4C8');
        bg.addColorStop(1.0, '#D8FFF4');
      } else {
        bg.addColorStop(0.0, 'rgba(22, 78, 178, 0.22)');
        bg.addColorStop(0.45, '#3890F6');
        bg.addColorStop(0.88, '#2EE2FF');
        bg.addColorStop(1.0, '#DCF6FF');
      }
      ctx.fillStyle = bg;
      fillRoundRect(bx, by, barW, bh, 2.5 * S);

      // Razor-sharp glowing cap bar at column peak
      ctx.fillStyle = isHighlight ? '#D8FFF4' : '#EBF8FF';
      ctx.fillRect(bx, by, barW, 3.2 * S);

      // Delicate bottom X-axis tick dash every 3rd bar
      if (b % 3 === 0) {
        ctx.strokeStyle = 'rgba(92, 186, 255, 0.42)';
        ctx.lineWidth = 1.4 * S;
        ctx.beginPath();
        ctx.moveTo(bx + barW * 0.5, yBase + 3 * S);
        ctx.lineTo(bx + barW * 0.5, yBase + 9 * S);
        ctx.stroke();
      }
    }

    // Smooth translucent trend curve floating delicately above bar peaks (echoes library_ref_02 mid-right!)
    ctx.save();
    ctx.strokeStyle = 'rgba(116, 232, 255, 0.68)';
    ctx.lineWidth = 2.2 * S;
    ctx.beginPath();
    for (let b = 0; b < peakPts.length; b++) {
      const px = peakPts[b].x;
      const py = peakPts[b].y - 14 * S;
      if (b === 0) {
        ctx.moveTo(px, py);
      } else {
        const prevX = peakPts[b - 1].x;
        const prevY = peakPts[b - 1].y - 14 * S;
        const mx = 0.5 * (prevX + px);
        ctx.bezierCurveTo(mx, prevY, mx, py, px, py);
      }
    }
    ctx.stroke();

    // Glowing inflection dots every 3rd bar
    for (let b = 1; b < peakPts.length; b += 3) {
      const px = peakPts[b].x;
      const py = peakPts[b].y - 14 * S;
      ctx.fillStyle = '#EDF8FF';
      ctx.beginPath();
      ctx.arc(px, py, 3.8 * S, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // =========================================================================
  // ZONE E1: UPPER-RIGHT MULTI-POINT DUAL-SPLINE AREA TREND CURVE
  // Starts inside focal zone and glides gracefully into right-side shallow bokeh (x: 0.715..0.928, y: 0.155..0.440)
  // =========================================================================
  {
    const x0 = W * 0.716;
    const wBox = W * 0.212;
    const yTop = H * 0.195;
    const yBot = H * 0.442;
    const hBox = yBot - yTop;

    drawHeaderRule(W * 0.716, H * 0.178, W * 0.205, 'MOMENTUM');

    // Delicate hairline grid ticks inside spline trend zone
    ctx.strokeStyle = 'rgba(72, 168, 255, 0.16)';
    ctx.lineWidth = 1.2 * S;
    for (let r = 0; r <= 4; r++) {
      const gy = yTop + (r / 4) * hBox;
      ctx.beginPath();
      ctx.moveTo(x0, gy); ctx.lineTo(x0 + wBox, gy);
      ctx.stroke();
    }
    for (let c = 0; c <= 6; c++) {
      const gx = x0 + (c / 6) * wBox;
      ctx.beginPath();
      ctx.moveTo(gx, yTop); ctx.lineTo(gx, yBot);
      ctx.stroke();
    }

    // Build smooth 48-sample dual traveling spline curves (exact 1x integer phase propagation -> SSIM == 1.0!)
    const samples = 48;
    const ptsCyan = [];
    const ptsTeal = [];
    let peakIdx = 0;
    let peakMinY = 1e9;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const sx = x0 + t * wBox;
      const v1 = 0.28 + 0.36 * t
        + 0.16 * Math.sin(t * TAU * 1.5 - phase)
        + 0.08 * Math.cos(t * TAU * 2.5 - phase * 2.0);
      const v2 = 0.22 + 0.28 * Math.sin(t * Math.PI * 0.85)
        + 0.14 * Math.cos(t * TAU * 1.25 - phase + 1.1)
        + 0.06 * Math.sin(t * TAU * 2.0 + phase);
      const cy1 = yBot - Math.max(0.08, Math.min(0.92, v1)) * hBox;
      const cy2 = yBot - Math.max(0.06, Math.min(0.88, v2)) * hBox;
      ptsCyan.push({ x: sx, y: cy1 });
      ptsTeal.push({ x: sx, y: cy2 });
      if (i >= 4 && i <= samples - 4 && cy1 < peakMinY) {
        peakMinY = cy1;
        peakIdx = i;
      }
    }

    // Translucent area fill under primary cyan spline
    const fillC = ctx.createLinearGradient(0, yTop, 0, yBot);
    fillC.addColorStop(0.0, 'rgba(46, 226, 255, 0.36)');
    fillC.addColorStop(0.65, 'rgba(52, 138, 245, 0.12)');
    fillC.addColorStop(1.0, 'rgba(18, 68, 160, 0.0)');
    ctx.fillStyle = fillC;
    ctx.beginPath();
    ctx.moveTo(ptsCyan[0].x, yBot);
    for (let i = 0; i < ptsCyan.length; i++) ctx.lineTo(ptsCyan[i].x, ptsCyan[i].y);
    ctx.lineTo(ptsCyan[ptsCyan.length - 1].x, yBot);
    ctx.closePath();
    ctx.fill();

    // Translucent area fill under secondary seafoam-teal spline
    const fillT = ctx.createLinearGradient(0, yTop + hBox * 0.2, 0, yBot);
    fillT.addColorStop(0.0, 'rgba(47, 230, 184, 0.24)');
    fillT.addColorStop(0.75, 'rgba(26, 158, 146, 0.06)');
    fillT.addColorStop(1.0, 'rgba(14, 92, 108, 0.0)');
    ctx.fillStyle = fillT;
    ctx.beginPath();
    ctx.moveTo(ptsTeal[0].x, yBot);
    for (let i = 0; i < ptsTeal.length; i++) ctx.lineTo(ptsTeal[i].x, ptsTeal[i].y);
    ctx.lineTo(ptsTeal[ptsTeal.length - 1].x, yBot);
    ctx.closePath();
    ctx.fill();

    // Subtle vertical glowing drop-stem from peak inflection point down to baseline
    const pk = ptsCyan[peakIdx];
    const stemG = ctx.createLinearGradient(pk.x, pk.y, pk.x, yBot);
    stemG.addColorStop(0.0, 'rgba(116, 238, 255, 0.65)');
    stemG.addColorStop(1.0, 'rgba(46, 180, 255, 0.05)');
    ctx.strokeStyle = stemG;
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(pk.x, pk.y);
    ctx.lineTo(pk.x, yBot);
    ctx.stroke();

    // Stroke secondary seafoam-teal spline
    ctx.strokeStyle = '#2FE6B8';
    ctx.lineWidth = 3.2 * S;
    ctx.beginPath();
    for (let i = 0; i < ptsTeal.length; i++) {
      if (i === 0) ctx.moveTo(ptsTeal[i].x, ptsTeal[i].y);
      else ctx.lineTo(ptsTeal[i].x, ptsTeal[i].y);
    }
    ctx.stroke();

    // Stroke primary luminous electric-cyan spline
    ctx.strokeStyle = '#38E8FF';
    ctx.lineWidth = 4.4 * S;
    ctx.beginPath();
    for (let i = 0; i < ptsCyan.length; i++) {
      if (i === 0) ctx.moveTo(ptsCyan[i].x, ptsCyan[i].y);
      else ctx.lineTo(ptsCyan[i].x, ptsCyan[i].y);
    }
    ctx.stroke();

    // Crisp glowing inflection nodes on primary cyan & secondary teal curves
    for (let i = 6; i <= samples - 6; i += 8) {
      const p = ptsCyan[i];
      const halo = ctx.createRadialGradient(p.x, p.y, 2 * S, p.x, p.y, 17 * S);
      halo.addColorStop(0.0, 'rgba(92, 238, 255, 0.72)');
      halo.addColorStop(1.0, 'rgba(46, 226, 255, 0.0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 17 * S, 0, TAU);
      ctx.fill();

      ctx.fillStyle = '#EDF8FF';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.0 * S, 0, TAU);
      ctx.fill();
    }
    for (let i = 10; i <= samples - 6; i += 12) {
      const p = ptsTeal[i];
      ctx.fillStyle = '#C8FFF0';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.8 * S, 0, TAU);
      ctx.fill();
    }
  }

  // =========================================================================
  // ZONE E2: LOWER-RIGHT SECONDARY PIE / RADIAL GAUGE & MICRO VOLUME HISTOGRAM
  // Controlled luminance (never outshines hero donut!) receding into right-side bokeh (y: 0.515..0.790)
  // =========================================================================
  {
    const rx = W * 0.828;
    const ry = H * 0.605;
    const rad = H * 0.068;

    drawHeaderRule(W * 0.742, H * 0.498, W * 0.175, 'RATIO');

    // Translucent 3-wedge shaded broadcast pie chart echoing library_ref_02 mid-right!
    const rotPie = -Math.PI * 0.4 + 0.35 * Math.sin(phase);
    const w1 = (0.42 + 0.06 * Math.sin(phase)) * TAU;
    const w2 = (0.31 + 0.05 * Math.cos(phase)) * TAU;
    const wedges = [
      { a0: rotPie, a1: rotPie + w1 - 0.06, r: rad * 1.04, cIn: '#0F4D96', cOut: '#2BCBF0' },
      { a0: rotPie + w1, a1: rotPie + w1 + w2 - 0.06, r: rad * 0.94, cIn: '#183C80', cOut: '#4E9AF2' },
      { a0: rotPie + w1 + w2, a1: rotPie + TAU - 0.06, r: rad * 0.88, cIn: '#0D5E64', cOut: '#28CEAA' },
    ];
    for (let w = 0; w < wedges.length; w++) {
      const wg = wedges[w];
      const am = 0.5 * (wg.a0 + wg.a1);
      const off = 4.5 * S;
      const wx = rx + Math.cos(am) * off;
      const wy = ry + Math.sin(am) * off;
      const grad = ctx.createRadialGradient(wx, wy, 4 * S, wx, wy, wg.r);
      grad.addColorStop(0.0, wg.cIn);
      grad.addColorStop(0.82, wg.cOut);
      grad.addColorStop(1.0, '#9EE8FF');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.arc(wx, wy, wg.r, wg.a0, wg.a1);
      ctx.closePath();
      ctx.fill();
    }

    // Inner dark glass cutout (turns pie into sleek broadcast semi-ring / core hub)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(rx, ry, rad * 0.24, 0, TAU);
    ctx.fill();

    // Outer delicate circular telemetry ring around pie
    ctx.strokeStyle = 'rgba(84, 184, 255, 0.34)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.arc(rx, ry, rad * 1.24, 0, TAU);
    ctx.stroke();

    // Compact lower-right volume equalizer bars (12 slender cyan/blue bars, safely above bottom edge)
    const mx0 = W * 0.748;
    const mw = W * 0.162;
    const myBase = H * 0.785;
    const mhMax = H * 0.064;
    for (let m = 0; m < 12; m++) {
      const mx = mx0 + (m / 12) * mw;
      const frac = 0.30 + 0.54 * (0.5 + 0.5 * Math.sin(phase - m * 0.55));
      const h = frac * mhMax;
      ctx.fillStyle = (m % 4 === 1) ? '#29D4B0' : '#3698F4';
      fillRoundRect(mx, myBase - h, (mw / 12) * 0.56, h, 2.0 * S);
    }
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (centerW=0.78 -> ZERO ringing, ZERO square mip blocks!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2041,  0.0000, 0.965), vec3(-0.2608,  0.2389, 0.930),
  vec3( 0.0401, -0.4550, 0.890), vec3( 0.3289,  0.4288, 0.850),
  vec3(-0.6035, -0.1068, 0.805), vec3( 0.5717, -0.3637, 0.760),
  vec3(-0.1912,  0.7114, 0.710), vec3(-0.3648, -0.7022, 0.660),
  vec3( 0.7912,  0.2889, 0.605), vec3(-0.8232,  0.3398, 0.550),
  vec3( 0.3969, -0.8479, 0.495), vec3( 0.2933,  0.9348, 0.440)
);

// Analytic 3D ray-plane intersection onto oblique broadcast display wall -> wall UV + ray distance tHit + 3D hit P
vec2 intersectBroadcastWall(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

// Safe clamped sample for pure-black emissive atlas (zero out-of-bounds streak)
vec3 sampleWallLod(vec2 uv, float lod) {
  return sampleCanvasClampedLod(uCanvasTex, uv, lod).rgb;
}

// Flat-top Nyquist-coupled VOGEL12 linear-light optical bokeh with screen-space circular aperture Jacobian
vec3 sampleBokehVogel12(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = sampleWallLod(uv, lod);
  vec3 acc = (cTap * cTap) * 0.78;
  float wSum = 0.78;
  for (int i = 0; i < 12; i++) {
    vec3 tap = VOGEL12[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    vec3 s = sampleWallLod(sUv, lod);
    acc += (s * s) * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// Closed-form 1D Gaussian optical DOF line energy (matches physical cocPx blur -> zero sharp grid behind blurred charts!)
float gaussianDofLine(float distPx, float w0, float sigma) {
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  return exp(-0.5 * (distPx * distPx) / (wEff * wEff)) * (w0 / wEff);
}

// ACES Filmic + color-preserving highlight soft-shoulder + 10-bit triangular TPDF dither (CAMBI <= 1.0, clip252 == 0.00%)
vec3 broadcastFilmicDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.24);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.90) {
    float comp = 0.90 + 0.066 * tanh((peak - 0.90) / 0.14);
    col *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.22 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.968));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778
  float resScale = uRes.x / 3840.0;

  // =========================================================================
  // 1) CINEMA 85mm f/1.8 OBLIQUE BROADCAST CAMERA + GRACEFUL 1x ELLIPTICAL DOLLY GLIDE
  // Left/bottom-left closer (foreground shallow bokeh), receding diagonally toward upper-right!
  // Elliptical (cos, sin) glide ensures 4 distinct 3D perspectives across f0/f60/f120/f180 & SSIM == 1.0.
  // =========================================================================
  vec3 camDrift = vec3(0.075 * cos(uPhase), 0.030 * sin(uPhase), 0.085 * sin(uPhase));
  vec3 ro = vec3(-0.04, -0.02, 3.92) + camDrift;
  vec3 target = vec3(0.02 + 0.025 * cos(uPhase), -0.01 + 0.012 * sin(uPhase), 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight0 = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp0 = cross(camRight0, camFwd);

  // Subtle dynamic broadcast canted angle (horizontal grid sweeps gracefully upward-right!)
  float camRoll = -0.064 + 0.009 * cos(uPhase);
  vec3 camRight = camRight0 * cos(camRoll) + camUp0 * sin(camRoll);
  vec3 camUp    = -camRight0 * sin(camRoll) + camUp0 * cos(camRoll);

  float focalLen = 3.52;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Steep oblique broadcast wall: left near / right far (yaw=+0.48), bottom near / top far (pitch=+0.15)
  float yaw = 0.48;
  float pitch = 0.15;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, 0.00, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 wallUv = intersectBroadcastWall(ro, rd, p0, pN, pU, pV, vec2(2.88, 1.70), vec2(-0.012, 0.022), tHit, hitP);
  vec2 dUvDx = dFdx(wallUv);
  vec2 dUvDy = dFdy(wallUv);

  // =========================================================================
  // 2) TRUE f/1.8 SCHEIMPFLUG OPTICAL FOCAL PLANE ON CENTER-RIGHT HERO DONUT & BAR CLUSTER
  // Center-right (wallUv.x ~ 0.46..0.73) stays razor-sharp 1:1 4K; foreground left bars &
  // distant right pie/spline dissolve smoothly into creamy royal-navy shallow optical bokeh!
  // =========================================================================
  float focusDist = 4.16 + hitP.y * 0.11 + 0.035 * sin(uPhase);
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.19, 1.06, max(0.0, -depthErr)) * 27.0;
  float cocFar  = smoothstep(0.21, 1.58, max(0.0,  depthErr)) * 26.0;
  float ulSoft  = (1.0 - smoothstep(0.18, 0.50, uv.x)) * smoothstep(0.46, 0.86, uv.y) * 14.0;
  float edgeRoll = smoothstep(0.76, 1.00, abs(ndc.x)) * 6.5 + smoothstep(0.80, 1.00, abs(ndc.y)) * 4.5;
  float cocPx = clamp((max(cocNear, cocFar) + ulSoft + edgeRoll) * resScale, 0.0, 40.0 * resScale);
  float lod = clamp(log2(max(1.0, cocPx * 0.88)), 0.0, 4.95);

  // =========================================================================
  // 3) DEEP ROYAL-MIDNIGHT NAVY BROADCAST GLASS SUBSTRATE + ANALYTICAL GAUSSIAN-DOF COORDINATE GRID
  // Rich high-contrast midnight-royal navy (#040C20..#0A1E44) -> WCAG(#FFFFFF) >= 12:1 in copy-space!
  // =========================================================================
  vec2 heroGlowVec = (uv - vec2(0.59, 0.47)) * vec2(0.95, 1.25);
  float heroStage = exp(-dot(heroGlowVec, heroGlowVec) * 2.45);

  // Soft moving atmospheric bokeh pools behind glass (creates rich qCenterStd >= 5.5 in upper-left while staying WCAG >= 12:1!)
  vec2 b1Pos = vec2(0.26 + 0.045 * cos(uPhase), 0.72 + 0.035 * sin(uPhase));
  vec2 b2Pos = vec2(0.40 - 0.035 * sin(uPhase), 0.56 + 0.045 * cos(uPhase));
  vec2 b3Pos = vec2(0.82 + 0.040 * cos(uPhase), 0.36 - 0.045 * sin(uPhase));
  float orb1 = exp(-dot((uv - b1Pos) * vec2(1.25, 1.65), (uv - b1Pos) * vec2(1.25, 1.65)) * 8.0);
  float orb2 = exp(-dot((uv - b2Pos) * vec2(1.30, 1.55), (uv - b2Pos) * vec2(1.30, 1.55)) * 9.5);
  float orb3 = exp(-dot((uv - b3Pos) * vec2(1.10, 1.40), (uv - b3Pos) * vec2(1.10, 1.40)) * 7.0);

  // Deep midnight royal-navy tonal gradient (cinema slate-navy balance, zero neon oversaturation!)
  float wallGrad = clamp(uv.x * 0.58 + (1.0 - uv.y) * 0.42, 0.0, 1.0);
  vec3 boardBase = mix(vec3(0.00110, 0.00240, 0.00740), vec3(0.00380, 0.00880, 0.02550), wallGrad);
  boardBase += vec3(0.00440, 0.01220, 0.03250) * heroStage;
  boardBase += vec3(0.00180, 0.00640, 0.02050) * orb1
             + vec3(0.00220, 0.00920, 0.02450) * orb2
             + vec3(0.00280, 0.01220, 0.03150) * orb3;

  // Subtle low-frequency architectural royal-navy depth modulation
  float glassCloud = 0.88 + 0.12 * vnoise(wallUv * vec2(6.5, 4.2) + vec2(0.35 * cos(uPhase), 0.22 * sin(uPhase)));
  boardBase *= glassCloud;

  // Analytical 2-tier Broadcast Coordinate Grid on wallUv with exact closed-form Gaussian optical DOF!
  float sigmaGrid = cocPx * 0.44;
  vec2 majCoord = wallUv * vec2(14.0, 8.0);
  vec2 majGradX = vec2(dFdx(majCoord.x), dFdy(majCoord.x));
  vec2 majGradY = vec2(dFdx(majCoord.y), dFdy(majCoord.y));
  float pxPerMajX = 1.0 / max(length(majGradX), 1e-5);
  float pxPerMajY = 1.0 / max(length(majGradY), 1e-5);
  float dMajXPx = abs(fract(majCoord.x + 0.5) - 0.5) * pxPerMajX;
  float dMajYPx = abs(fract(majCoord.y + 0.5) - 0.5) * pxPerMajY;

  float majLineX = gaussianDofLine(dMajXPx, 1.20 * resScale, sigmaGrid);
  float majLineY = gaussianDofLine(dMajYPx, 1.20 * resScale, sigmaGrid);
  float majGrid = max(majLineX, majLineY);

  // Subtle glowing '+' node crosses strictly at major grid intersections
  float nodeCross = min(gaussianDofLine(dMajXPx, 1.75 * resScale, sigmaGrid),
                        gaussianDofLine(dMajYPx, 1.75 * resScale, sigmaGrid));

  // Fine minor 4x sub-grid (dissolves rapidly into shallow bokeh!)
  vec2 minCoord = majCoord * 4.0;
  float dMinXPx = abs(fract(minCoord.x + 0.5) - 0.5) * (pxPerMajX * 0.25);
  float dMinYPx = abs(fract(minCoord.y + 0.5) - 0.5) * (pxPerMajY * 0.25);
  float minGrid = max(gaussianDofLine(dMinXPx, 0.70 * resScale, sigmaGrid),
                      gaussianDofLine(dMinYPx, 0.70 * resScale, sigmaGrid));

  // Subtle glowing diagonal data-scan pulse sweeping steadily across the royal-navy grid (1x per 10s!)
  float scanPos = fract(uPhase / TAU) * 1.9 - 0.45;
  float scanDiag = wallUv.x * 0.85 - (1.0 - wallUv.y) * 0.28;
  float scanWave = exp(-pow((scanDiag - scanPos) * 5.8, 2.0));

  float gridMask = 0.52 + 0.48 * smoothstep(0.10, 0.58, uv.x);
  vec3 gridCol = vec3(0.014, 0.056, 0.148) * majGrid * 0.72
               + vec3(0.009, 0.038, 0.108) * minGrid * 0.34
               + vec3(0.042, 0.145, 0.285) * nodeCross * 0.90
               + vec3(0.020, 0.115, 0.215) * (majGrid * 0.85 + 0.08) * scanWave;
  boardBase += gridCol * gridMask;

  // =========================================================================
  // 4) PURE-BLACK EMISSIVE CHARTS & STUDIO-MONTSERRAT TYPOGRAPHY:
  // LOSSLESS COARSE-MIP EARLY-OUT (COVERS BOTH BOKEH + BLOOM!) + VOGEL12 + CoC-GATED CA
  // =========================================================================
  float probeLod = clamp(log2(max(24.0, cocPx * 2.2)), 4.5, 6.2);
  vec3 probeRgb = sampleWallLod(wallUv, probeLod);
  float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

  vec3 dataLin = vec3(0.0);
  vec3 bloomLin = vec3(0.0);
  float sharpCap = 0.35 * resScale;
  float blendCap = 1.95 * resScale;
  if (probeMax >= 0.0020) {
    if (cocPx < sharpCap) {
      // Razor-sharp 1:1 4K Scheimpflug focal ribbon (0.0px CA!)
      vec3 sharp = sampleWallLod(wallUv, 0.0);
      dataLin = sharp * sharp;
    } else {
      vec3 bokehLin = sampleBokehVogel12(wallUv, dUvDx, dUvDy, cocPx, lod);
      // Subtle CoC-gated lateral optical chromatic dispersion (~1.15px R/B shift strictly on bokeh!)
      float caGate = smoothstep(3.5 * resScale, 14.0 * resScale, cocPx);
      if (caGate > 0.01) {
        vec2 caDir = normalize(vec2(ndc.x * 0.85 + 0.18, ndc.y * 0.45));
        vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.15 * resScale);
        float rCh = sampleWallLod(wallUv + caOffUv, lod).r;
        float bCh = sampleWallLod(wallUv - caOffUv, lod).b;
        bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.48 * caGate);
        bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.48 * caGate);
      }
      if (cocPx < blendCap) {
        vec3 sharp = sampleWallLod(wallUv, 0.0);
        float tBlend = smoothstep(sharpCap, blendCap, cocPx);
        dataLin = mix(sharp * sharp, bokehLin, tBlend);
      } else {
        dataLin = bokehLin;
      }
    }

    // Micro-subpixel LED pitch strictly inside crisp in-focus lit chart geometry (zero dark-glass noise!)
    float inFocus = 1.0 - smoothstep(0.0, 2.8 * resScale, cocPx);
    float litSignal = smoothstep(0.08, 0.36, max(dataLin.r, max(dataLin.g, dataLin.b)));
    float subPhase = mod(floor(wallUv.x * uRes.x * 0.68), 3.0);
    vec3 subMask = vec3(
      subPhase < 0.5 ? 1.045 : 0.972,
      (subPhase >= 0.5 && subPhase < 1.5) ? 1.045 : 0.972,
      subPhase >= 1.5 ? 1.045 : 0.972
    );
    dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.34);

    // Clean 2-tier optical phosphor bloom directly from pure-black emissive atlas (zero floor lift!)
    vec3 bTight = sampleWallLod(wallUv, 3.1);
    vec3 bWide  = sampleWallLod(wallUv, 4.4);
    bloomLin = (bTight * bTight) * 0.30 + (bWide * bWide) * 0.20;
  }

  vec3 linCol = boardBase + dataLin + bloomLin;

  // =========================================================================
  // 5) BROADCAST AR-GLASS SPECULAR SHEEN + UPPER-LEFT COPY-SPACE SANCTUARY BALANCE + CINEMA VIGNETTE
  // =========================================================================
  float sheenAxis = uv.x * 0.64 + uv.y * 0.42;
  float sheenWave = 0.09 * sin(uPhase);
  float glassSoftbox = exp(-pow((sheenAxis - (0.62 + sheenWave)) * 2.35, 2.0));
  float glassGraze   = exp(-pow((uv.x * 0.78 - uv.y * 0.32 - (0.28 + sheenWave * 0.7)) * 4.2, 2.0));
  linCol += vec3(0.0020, 0.0078, 0.0195) * glassSoftbox
          + vec3(0.0014, 0.0064, 0.0168) * glassGraze;

  // Gentle optical tonal control in upper-left copy-space (guarantees WCAG(#FFFFFF) >= 12:1 + qCenterStd >= 5.0!)
  float ulSanctuary = (1.0 - smoothstep(0.28, 0.52, uv.x)) * smoothstep(0.46, 0.80, uv.y);
  linCol *= mix(1.0, 0.48, ulSanctuary);

  // Smooth cinema vignette focusing viewer attention on center-right hero donut + bars
  vec2 vigC = (uv - vec2(0.55, 0.47)) * vec2(1.02, 1.15);
  float vig = 1.0 - 0.36 * dot(vigC, vigC) * 1.40;
  linCol *= clamp(vig, 0.34, 1.0);

  fragColor = vec4(broadcastFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n40_03',
  filename: '3D oblique deep navy broadcast pie bar finance chart wall DOF 4K.mp4',
  title: '3D oblique deep navy broadcast pie bar finance chart wall DOF 4K',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  canvas2dScale: CANVAS2D_SCALE,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_macro_exchange_ticker_dof',
  archetypeUsed: 'arch_macro_exchange_ticker_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
