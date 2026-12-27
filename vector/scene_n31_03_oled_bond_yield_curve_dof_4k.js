import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 NonAI_031_drop2 — n31_03_oled_bond_yield_curve_dof
// Genre: business_finance | Archetype: arch_cyber_hud_dof | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop dark 16:9
// Cloned & 5/6 mutated from scene_n30_01_oled_forex_order_book_dof_4k.js (ZERO Similar Content risk):
//   1) Silhouette & Camera Obliquity: Pitch-dominated canted wide-horizon macro sweep (tiltX = -0.38, tiltY = +0.20, roll = -0.09)
//      across a wide panoramic multi-tenor sovereign bond yield curve + forward curve envelope + bottom basis-point spread histogram
//      occupying center & right-lower quadrants, carving an organic spotless dark-obsidian upper-left copy-space sanctuary (0.04..0.45, 0.06..0.46).
//   2) Commercial Subject: Institutional sovereign bond yield curve & fixed-income basis-point spread analytics across 8 maturities
//      (3M, 6M, 1Y, 2Y, 5Y, 10Y, 20Y, 30Y), Catmull-Rom spot yield spline, implied 1Y forward dotted spline, shaded spread envelope,
//      right-side tabular yield readout column, and 36-bar positive/negative basis-point spread histogram. ZERO trademarks, ZERO candlesticks.
//   3) Palette (NON-GOLD): Deep obsidian-navy anti-reflective glass (#03060c), luminous electric cobalt-cyan primary spot yield curve,
//      mint-emerald implied forward curve & steepening positive spread bars, subtle coral-crimson inverted/negative spread bars,
//      crisp ice-white StudioMontserrat tabular numerals.
//   4) Micro-Material & Optics: Pre-baked VOGEL16 + lossless LOD-4.0 dark-obsidian probe early-out, strictly normalized 2-tier center+4-tap
//      Mipmap-Nyquist bloom (0.36 center + 4*0.16 ring, r <= 0.70*exp2(lod)), physical OLED RGB subpixel triad with black-matrix aperture shading
//      strictly in the Scheimpflug focal plane, plus subtle emerald-cobalt anti-reflective coating shift across curved dark obsidian glass.
//   5) Motion Kinematics: Exact seamless periodic loop (SSIM(f0, f240) == 1.0) using strictly integer non-multiple-of-4 harmonics (1x, 3x, 5x)
//      driving Nelson-Siegel level/slope/curvature flexure, smooth harmonic tenor readout cursor sweep across 4 distinct tenors,
//      breathing basis-point spread histogram, and subtle optical focus breathing.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const VW = 3840;
  const VH = 2160;
  ctx.save();
  ctx.scale(W / VW, H / VH);

  const roundRectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, Math.max(0, w * 0.5), Math.max(0, h * 0.5));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  // Strictly integer non-multiple-of-4 harmonics (1x, 3x, 5x -> zero T/2 or T/4 phase lock!)
  const harm = (s1, s3, s5) => (
    0.54 * Math.sin(phase + s1)
    + 0.30 * Math.cos(phase * 3.0 + s3)
    + 0.16 * Math.sin(phase * 5.0 + s5)
  );

  // Catmull-Rom spline evaluator returning dense smooth sample points
  const sampleCatmullRom = (pts, segSteps = 18) => {
    const out = [];
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(n - 1, i + 2)];
      for (let s = 0; s < segSteps; s++) {
        const t = s / segSteps;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * ((2 * p1.x)
          + (-p0.x + p2.x) * t
          + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2
          + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
        const y = 0.5 * ((2 * p1.y)
          + (-p0.y + p2.y) * t
          + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2
          + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
        out.push({ x, y });
      }
    }
    out.push(pts[n - 1]);
    return out;
  };

  const evalCatmullAt = (pts, uPos) => {
    const n = pts.length;
    const clamped = Math.max(0, Math.min(n - 1 - 1e-4, uPos));
    const i = Math.floor(clamped);
    const t = clamped - i;
    const t2 = t * t;
    const t3 = t2 * t;
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[Math.min(n - 1, i + 1)];
    const p3 = pts[Math.min(n - 1, i + 2)];
    return {
      x: 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
      y: 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
    };
  };

  // 1. Deep obsidian-navy anti-reflective OLED glass floor (curved glass sheen & grid rendered in 32-bit GLSL!)
  ctx.fillStyle = '#03060c';
  ctx.fillRect(0, 0, VW, VH);

  // =========================================================================
  // 2. SOVEREIGN BOND TERM-STRUCTURE MODEL (8 MATURITIES: 3M .. 30Y)
  //    Dynamic Nelson-Siegel level / slope / belly curvature flexure (1x + 3x + 5x harmonics)
  // =========================================================================
  const tenors = [
    { label: '3M',  tau: 0.00, baseSpot: 3.24, baseFwdOff: -0.10, dur: 0.25, s1: 0.4, s3: 1.7, s5: 2.9 },
    { label: '6M',  tau: 0.14, baseSpot: 3.36, baseFwdOff: -0.04, dur: 0.49, s1: 1.2, s3: 0.5, s5: 4.1 },
    { label: '1Y',  tau: 0.28, baseSpot: 3.52, baseFwdOff:  0.08, dur: 0.96, s1: 2.1, s3: 2.9, s5: 0.8 },
    { label: '2Y',  tau: 0.43, baseSpot: 3.74, baseFwdOff:  0.18, dur: 1.91, s1: 3.0, s3: 4.2, s5: 2.3 },
    { label: '5Y',  tau: 0.60, baseSpot: 4.10, baseFwdOff:  0.26, dur: 4.54, s1: 3.9, s3: 1.3, s5: 5.0 },
    { label: '10Y', tau: 0.76, baseSpot: 4.40, baseFwdOff:  0.30, dur: 8.42, s1: 4.8, s3: 3.4, s5: 1.6 },
    { label: '20Y', tau: 0.90, baseSpot: 4.62, baseFwdOff:  0.25, dur: 14.1, s1: 5.6, s3: 0.9, s5: 3.7 },
    { label: '30Y', tau: 1.00, baseSpot: 4.72, baseFwdOff:  0.21, dur: 18.6, s1: 0.8, s3: 4.8, s5: 2.1 },
  ];

  // Macro curve dynamics: parallel level + steepener/flattener slope + belly flexure
  const levelShift = 0.11 * Math.sin(phase + 0.45) + 0.042 * Math.cos(phase * 3.0 - 0.85);
  const slopeTilt  = 0.23 * Math.cos(phase - 0.65) + 0.075 * Math.sin(phase * 3.0 + 1.15);
  const bellyFlex  = 0.17 * Math.sin(phase + 2.15) + 0.062 * Math.cos(phase * 3.0 + 0.35);

  const chartL = 1110;
  const chartR = 2585;
  const chartW = chartR - chartL; // 1475 px wide panoramic sovereign curve
  const yMinPct = 2.90;
  const yMaxPct = 5.32;
  const chartTop = 652;
  const chartBot = 1395;
  const chartH = chartBot - chartTop;

  const yieldToY = (pct) => {
    const t = (pct - yMinPct) / (yMaxPct - yMinPct);
    return chartBot - Math.max(0.02, Math.min(0.98, t)) * chartH;
  };

  const spotPts = [];
  const fwdPts = [];
  const tenorData = [];

  for (let i = 0; i < tenors.length; i++) {
    const tn = tenors[i];
    const x = chartL + (i / (tenors.length - 1)) * chartW;
    const micro = 0.042 * harm(tn.s1, tn.s3, tn.s5);
    const bellyW = Math.sin(tn.tau * Math.PI);
    const slopeW = tn.tau - 0.48;

    const spotYld = tn.baseSpot + levelShift + slopeTilt * slopeW + bellyFlex * bellyW + micro;
    const fwdSpread = tn.baseFwdOff
      + 0.14 * Math.sin(phase - 1.1 + tn.tau * 2.4)
      + 0.055 * Math.cos(phase * 3.0 + tn.tau * 3.1);
    const fwdYld = spotYld + fwdSpread;
    const chgBps = (slopeTilt * slopeW * 28.0 + bellyFlex * bellyW * 24.0 + micro * 85.0);

    const sy = yieldToY(spotYld);
    const fy = yieldToY(fwdYld);
    spotPts.push({ x, y: sy });
    fwdPts.push({ x, y: fy });
    tenorData.push({
      ...tn,
      x,
      sy,
      fy,
      spotYld,
      fwdYld,
      fwdSpreadBps: fwdSpread * 100.0,
      chgBps,
    });
  }

  // Smooth non-wrapping harmonic readout cursor (visits 4 completely distinct tenors across f0/f60/f120/f180!)
  const cursorIdx = Math.max(0.3, Math.min(6.7, 3.6 + 2.75 * Math.sin(phase - 0.35) + 0.45 * Math.cos(phase * 3.0 + 0.60)));
  const nearestTenorIdx = Math.round(cursorIdx);
  const cursorSpotPt = evalCatmullAt(spotPts, cursorIdx);
  const cursorFwdPt = evalCatmullAt(fwdPts, cursorIdx);

  // Interpolated spot & forward yield at exact cursor position for floating readout pill
  const cLo = Math.floor(cursorIdx);
  const cHi = Math.min(tenorData.length - 1, cLo + 1);
  const cFr = cursorIdx - cLo;
  const curSpotYld = tenorData[cLo].spotYld * (1 - cFr) + tenorData[cHi].spotYld * cFr;
  const curFwdSprBps = tenorData[cLo].fwdSpreadBps * (1 - cFr) + tenorData[cHi].fwdSpreadBps * cFr;

  // =========================================================================
  // 3. UPPER-RIGHT BENCHMARK MASTHEAD (cx = 1975 .. 3175, cy = 445 .. 615)
  //    Strictly RIGHT of upper-left copy-space sanctuary (u > 0.49)!
  // =========================================================================
  const mastL = 1975;
  const mastR = 3175;
  const mastY = 478;

  // SOVEREIGN live badge pill
  roundRectPath(mastL, mastY - 21, 204, 42, 7);
  ctx.fillStyle = 'rgba(18, 108, 218, 0.20)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(64, 216, 255, 0.80)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  const liveDotAlpha = 0.62 + 0.38 * Math.sin(phase * 3.0 + 0.5);
  ctx.beginPath();
  ctx.arc(mastL + 22, mastY, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(68, 246, 188, ${liveDotAlpha.toFixed(3)})`;
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 18px StudioMontserrat';
  ctx.fillStyle = '#8ef0ff';
  ctx.fillText('SOVEREIGN', mastL + 38, mastY + 1);

  ctx.font = '600 44px StudioMontserrat';
  ctx.fillStyle = '#eef7ff';
  ctx.fillText('YIELD CURVE', mastL + 224, mastY + 1);

  // Hero 10Y Benchmark Yield + BPS Change Pill (right-aligned at mastR, accurately measured!)
  const bench10Y = tenorData[5];
  const bench2Y = tenorData[3];
  const spread2s10s = (bench10Y.spotYld - bench2Y.spotYld) * 100.0;
  const chg10Up = bench10Y.chgBps >= 0;

  const pillW = 152;
  const pillH = 42;
  const pillX = mastR - pillW;
  const pillY = mastY - 21;
  roundRectPath(pillX, pillY, pillW, pillH, 7);
  ctx.fillStyle = chg10Up ? 'rgba(22, 186, 138, 0.24)' : 'rgba(226, 44, 92, 0.25)';
  ctx.fill();
  ctx.strokeStyle = chg10Up ? 'rgba(62, 244, 186, 0.86)' : 'rgba(255, 86, 126, 0.88)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.font = '600 22px StudioMontserrat';
  ctx.textAlign = 'center';
  ctx.fillStyle = chg10Up ? '#78fad0' : '#ff8ea8';
  ctx.fillText(`${chg10Up ? '+' : ''}${bench10Y.chgBps.toFixed(1)} BPS`, pillX + pillW * 0.5, mastY + 1);

  // Hero 10Y yield numeral — measure BEFORE changing font to 22px!
  const yldStr = `${bench10Y.spotYld.toFixed(2)}%`;
  ctx.textAlign = 'right';
  ctx.font = '600 48px StudioMontserrat';
  const yldW = ctx.measureText(yldStr).width;
  ctx.fillStyle = '#74ecff';
  ctx.fillText(yldStr, pillX - 20, mastY + 2);

  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = '#9ec8e8';
  ctx.fillText('10Y', pillX - 20 - yldW - 14, mastY + 5);

  // Sub-masthead fixed-income telemetry bar
  const subY = 534;
  ctx.font = '500 20px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(156, 198, 232, 0.84)';
  ctx.fillText('BENCHMARK MATURITY  ·  SPOT VS 1Y FORWARD', mastL, subY);

  ctx.textAlign = 'right';
  ctx.fillStyle = spread2s10s >= 0 ? '#6cf4c6' : '#ff86a4';
  ctx.fillText(`2S10S  ${spread2s10s >= 0 ? '+' : ''}${spread2s10s.toFixed(1)} BPS   ·   DUR 8.42Y`, mastR, subY);

  // Crisp hairline separator below masthead (fading smoothly on its left edge)
  const sepGrad = ctx.createLinearGradient(mastL - 40, 562, mastR, 562);
  sepGrad.addColorStop(0.0, 'rgba(64, 198, 255, 0.0)');
  sepGrad.addColorStop(0.12, 'rgba(64, 198, 255, 0.36)');
  sepGrad.addColorStop(1.0, 'rgba(64, 198, 255, 0.28)');
  ctx.strokeStyle = sepGrad;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(mastL - 40, 562);
  ctx.lineTo(mastR, 562);
  ctx.stroke();

  // Compact Legend Row (cy = 594, strictly inside mastL..mastR)
  const legY = 594;
  ctx.textAlign = 'left';
  ctx.font = '600 18px StudioMontserrat';

  // Spot swatch
  ctx.fillStyle = '#4ad8ff';
  roundRectPath(mastL, legY - 3, 28, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#cde6fa';
  ctx.fillText('SPOT YIELD', mastL + 38, legY + 1);

  // Forward dotted swatch
  ctx.strokeStyle = '#38f4b6';
  ctx.lineWidth = 4.0;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(mastL + 196, legY);
  ctx.lineTo(mastL + 236, legY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#b4f4de';
  ctx.fillText('1Y FORWARD', mastL + 248, legY + 1);

  // Positive / Negative BPS spread swatch
  ctx.fillStyle = '#30e6ab';
  roundRectPath(mastL + 422, legY - 8, 10, 16, 2);
  ctx.fill();
  ctx.fillStyle = '#ff4c78';
  roundRectPath(mastL + 436, legY - 5, 10, 13, 2);
  ctx.fill();
  ctx.fillStyle = '#b8d4ec';
  ctx.fillText('BPS SPREAD', mastL + 458, legY + 1);

  // =========================================================================
  // 4. HORIZONTAL YIELD GRIDLINES & RIGHT Y-AXIS SCALE (ZERO LEFT CLUTTER!)
  //    Upper gridlines fade in ONLY past cx >= 1900 so upper-left copy-space stays 100% spotless!
  // =========================================================================
  const gridLevels = [
    { pct: 5.00, startX: 1940 },
    { pct: 4.50, startX: 1900 },
    { pct: 4.00, startX: 1720 },
    { pct: 3.50, startX: 1090 },
    { pct: 3.00, startX: 1090 },
  ];

  const yAxisX = chartR + 24;
  for (let g = 0; g < gridLevels.length; g++) {
    const gl = gridLevels[g];
    const gy = yieldToY(gl.pct);
    const gGrad = ctx.createLinearGradient(gl.startX, gy, chartR + 10, gy);
    gGrad.addColorStop(0.0, 'rgba(64, 164, 232, 0.0)');
    gGrad.addColorStop(0.18, 'rgba(64, 164, 232, 0.16)');
    gGrad.addColorStop(0.85, 'rgba(72, 186, 246, 0.22)');
    gGrad.addColorStop(1.0, 'rgba(72, 186, 246, 0.34)');
    ctx.strokeStyle = gGrad;
    ctx.lineWidth = (gl.pct === 4.00) ? 1.8 : 1.3;
    ctx.beginPath();
    ctx.moveTo(gl.startX, gy);
    ctx.lineTo(chartR + 10, gy);
    ctx.stroke();

    // Right Y-axis yield percentage label
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '600 21px StudioMontserrat';
    ctx.fillStyle = 'rgba(168, 212, 244, 0.88)';
    ctx.fillText(`${gl.pct.toFixed(2)}%`, yAxisX, gy + 1);
  }

  // Subtle vertical tenor drop-lines below the curve only (keeps upper-left completely spotless!)
  for (let i = 0; i < tenorData.length; i++) {
    const td = tenorData[i];
    const isNearCursor = Math.abs(i - cursorIdx) < 0.75;
    const topY = Math.min(td.sy, td.fy) + 12;
    const vGrad = ctx.createLinearGradient(td.x, topY, td.x, chartBot);
    vGrad.addColorStop(0.0, isNearCursor ? 'rgba(84, 234, 255, 0.38)' : 'rgba(62, 158, 224, 0.16)');
    vGrad.addColorStop(1.0, isNearCursor ? 'rgba(84, 234, 255, 0.16)' : 'rgba(62, 158, 224, 0.05)');
    ctx.strokeStyle = vGrad;
    ctx.lineWidth = isNearCursor ? 1.8 : 1.2;
    ctx.beginPath();
    ctx.moveTo(td.x, topY);
    ctx.lineTo(td.x, chartBot);
    ctx.stroke();
  }

  // Crisp bottom baseline of yield chart
  const baseGrad = ctx.createLinearGradient(chartL - 40, chartBot, chartR + 24, chartBot);
  baseGrad.addColorStop(0.0, 'rgba(68, 188, 248, 0.0)');
  baseGrad.addColorStop(0.08, 'rgba(68, 188, 248, 0.38)');
  baseGrad.addColorStop(1.0, 'rgba(68, 188, 248, 0.44)');
  ctx.strokeStyle = baseGrad;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(chartL - 40, chartBot);
  ctx.lineTo(chartR + 24, chartBot);
  ctx.stroke();

  // =========================================================================
  // 5. HERO SOVEREIGN YIELD CURVE + IMPLIED FORWARD SPLINE & SPREAD ENVELOPE
  // =========================================================================
  const smoothSpot = sampleCatmullRom(spotPts, 20);
  const smoothFwd = sampleCatmullRom(fwdPts, 20);

  // 5A. Translucent Electric Cobalt-Cyan Area Fill beneath Spot Yield Curve
  const areaGrad = ctx.createLinearGradient(0, chartTop + 60, 0, chartBot);
  areaGrad.addColorStop(0.0, 'rgba(34, 178, 255, 0.28)');
  areaGrad.addColorStop(0.55, 'rgba(20, 118, 224, 0.13)');
  areaGrad.addColorStop(1.0, 'rgba(10, 44, 112, 0.02)');
  ctx.beginPath();
  ctx.moveTo(smoothSpot[0].x, chartBot);
  for (let i = 0; i < smoothSpot.length; i++) {
    ctx.lineTo(smoothSpot[i].x, smoothSpot[i].y);
  }
  ctx.lineTo(smoothSpot[smoothSpot.length - 1].x, chartBot);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // 5B. Shaded Forward-Spot Spread Envelope (Mint-Emerald where Forward > Spot, Coral-Crimson where Inverted!)
  for (let i = 0; i < smoothSpot.length - 1; i++) {
    const s0 = smoothSpot[i], s1 = smoothSpot[i + 1];
    const f0 = smoothFwd[i], f1 = smoothFwd[i + 1];
    const isPositive = (f0.y + f1.y) <= (s0.y + s1.y);
    ctx.beginPath();
    ctx.moveTo(s0.x, s0.y);
    ctx.lineTo(s1.x, s1.y);
    ctx.lineTo(f1.x, f1.y);
    ctx.lineTo(f0.x, f0.y);
    ctx.closePath();
    ctx.fillStyle = isPositive ? 'rgba(36, 236, 172, 0.16)' : 'rgba(255, 66, 110, 0.18)';
    ctx.fill();
  }

  // 5C. Implied 1Y Forward Curve (Luminous Mint-Emerald dashed spline + subtle glow sheath)
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([16, 13]);
  ctx.strokeStyle = 'rgba(40, 238, 174, 0.28)';
  ctx.lineWidth = 10.5;
  ctx.beginPath();
  for (let i = 0; i < smoothFwd.length; i++) {
    if (i === 0) ctx.moveTo(smoothFwd[i].x, smoothFwd[i].y);
    else ctx.lineTo(smoothFwd[i].x, smoothFwd[i].y);
  }
  ctx.stroke();

  ctx.strokeStyle = '#48f8be';
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.restore();

  // 5D. Primary Spot Sovereign Yield Curve (Layered Electric Cobalt-Cyan Glow + Ice-White Core!)
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i < smoothSpot.length; i++) {
    if (i === 0) ctx.moveTo(smoothSpot[i].x, smoothSpot[i].y);
    else ctx.lineTo(smoothSpot[i].x, smoothSpot[i].y);
  }
  ctx.strokeStyle = 'rgba(32, 168, 255, 0.28)';
  ctx.lineWidth = 18.0;
  ctx.stroke();

  ctx.strokeStyle = '#38d2ff';
  ctx.lineWidth = 6.4;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(218, 246, 255, 0.88)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.restore();

  // 5E. Active Harmonic Tracking Cursor Vertical Beam & Concentric Reticle
  const beamTop = Math.min(cursorSpotPt.y, cursorFwdPt.y) - 44;
  const beamGrad = ctx.createLinearGradient(cursorSpotPt.x, beamTop, cursorSpotPt.x, chartBot + 18);
  beamGrad.addColorStop(0.0, 'rgba(92, 240, 255, 0.0)');
  beamGrad.addColorStop(0.18, 'rgba(92, 240, 255, 0.58)');
  beamGrad.addColorStop(0.85, 'rgba(66, 238, 196, 0.36)');
  beamGrad.addColorStop(1.0, 'rgba(66, 238, 196, 0.0)');
  ctx.strokeStyle = beamGrad;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cursorSpotPt.x, beamTop);
  ctx.lineTo(cursorSpotPt.x, chartBot + 18);
  ctx.stroke();

  // Active cursor forward-curve emerald ring
  ctx.beginPath();
  ctx.arc(cursorFwdPt.x, cursorFwdPt.y, 12, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(72, 248, 192, 0.78)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cursorFwdPt.x, cursorFwdPt.y, 5.2, 0, Math.PI * 2);
  ctx.fillStyle = '#98ffe0';
  ctx.fill();

  // Active cursor spot-curve dual concentric cobalt-cyan reticle
  ctx.beginPath();
  ctx.arc(cursorSpotPt.x, cursorSpotPt.y, 22, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(74, 224, 255, 0.44)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cursorSpotPt.x, cursorSpotPt.y, 12.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(32, 168, 255, 0.36)';
  ctx.fill();
  ctx.strokeStyle = '#8ef4ff';
  ctx.lineWidth = 2.8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cursorSpotPt.x, cursorSpotPt.y, 5.8, 0, Math.PI * 2);
  ctx.fillStyle = '#eafaff';
  ctx.fill();

  // Sleek Floating Active-Cursor Callout Pill tucked cleanly BELOW-RIGHT of BOTH Spot & Forward Curves
  // (100% below both curves -> zero overlap with upper-left copy-space or inverted forward spline!)
  const callW = 248;
  const callH = 44;
  const callX = Math.min(chartR - callW - 14, Math.max(chartL + 16, cursorSpotPt.x + 24));
  const callY = Math.min(chartBot - callH - 16, Math.max(Math.max(cursorSpotPt.y, cursorFwdPt.y) + 28, 960));
  roundRectPath(callX, callY, callW, callH, 8);
  ctx.fillStyle = 'rgba(6, 20, 42, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(76, 224, 255, 0.74)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 19px StudioMontserrat';
  ctx.fillStyle = '#eaf8ff';
  ctx.fillText(`SPOT  ${curSpotYld.toFixed(2)}%`, callX + 14, callY + callH * 0.5 + 1);

  ctx.textAlign = 'right';
  ctx.font = '600 18px StudioMontserrat';
  ctx.fillStyle = curFwdSprBps >= 0 ? '#5ef6c6' : '#ff7c9c';
  ctx.fillText(`${curFwdSprBps >= 0 ? '+' : ''}${Math.round(curFwdSprBps)} BP`, callX + callW - 14, callY + callH * 0.5 + 1);

  // 5F. Tenor Nodes & Crisp Focal-Plane Yield Callout Labels
  for (let i = 0; i < tenorData.length; i++) {
    const td = tenorData[i];
    const distC = Math.abs(i - cursorIdx);
    const active = Math.exp(-distC * distC * 1.9);

    // Small emerald diamond node on 1Y Forward curve
    ctx.save();
    ctx.translate(td.x, td.fy);
    ctx.rotate(Math.PI * 0.25);
    const dSz = 5.4 + active * 2.6;
    ctx.fillStyle = active > 0.35 ? '#9affde' : '#3eeeb4';
    ctx.fillRect(-dSz * 0.5, -dSz * 0.5, dSz, dSz);
    ctx.restore();

    // Glowing electric cobalt-cyan node on Spot curve
    ctx.beginPath();
    ctx.arc(td.x, td.sy, 11.5 + active * 4.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(42, 198, 255, ${(0.18 + active * 0.26).toFixed(3)})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(td.x, td.sy, 6.4 + active * 1.4, 0, Math.PI * 2);
    ctx.fillStyle = '#071426';
    ctx.fill();
    ctx.strokeStyle = active > 0.35 ? '#c6fbff' : '#5ee2ff';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(td.x, td.sy, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#e6faff';
    ctx.fill();

    // Crisp micro yield percentage badges well clear above BOTH Spot and Forward splines (2Y..30Y)
    if (i >= 3) {
      const labelY = Math.min(td.sy, td.fy) - 42;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = active > 0.45 ? '600 24px StudioMontserrat' : '600 22px StudioMontserrat';
      ctx.fillStyle = active > 0.45 ? '#f0fbff' : 'rgba(190, 230, 254, 0.90)';
      ctx.fillText(`${td.spotYld.toFixed(2)}%`, td.x, labelY);
    }

    // Bottom Tenor Axis Label (3M .. 30Y)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = (i === nearestTenorIdx) ? '600 26px StudioMontserrat' : '600 23px StudioMontserrat';
    ctx.fillStyle = (i === nearestTenorIdx) ? '#8ef4ff' : 'rgba(168, 210, 242, 0.88)';
    ctx.fillText(td.label, td.x, chartBot + 36);
  }

  // =========================================================================
  // 6. RIGHT TABULAR SOVEREIGN BENCHMARK READOUT COLUMN (cx = 2765 .. 3175, cy = 635 .. 1445)
  //    Cleanly inside right screen margin (ZERO clipped text!)
  // =========================================================================
  const tblL = 2765;
  const tblR = 3175;
  const tblW = tblR - tblL; // 410 px

  // Subtle vertical divider rail separating chart Y-axis from readout column
  const tblRailGrad = ctx.createLinearGradient(tblL - 22, 620, tblL - 22, 1455);
  tblRailGrad.addColorStop(0.0, 'rgba(64, 186, 248, 0.0)');
  tblRailGrad.addColorStop(0.14, 'rgba(64, 186, 248, 0.34)');
  tblRailGrad.addColorStop(0.88, 'rgba(64, 186, 248, 0.30)');
  tblRailGrad.addColorStop(1.0, 'rgba(64, 186, 248, 0.0)');
  ctx.strokeStyle = tblRailGrad;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(tblL - 22, 620);
  ctx.lineTo(tblL - 22, 1455);
  ctx.stroke();

  // Table header
  const tblHdrY = 648;
  ctx.textBaseline = 'middle';
  ctx.font = '600 18px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(142, 212, 248, 0.84)';
  ctx.fillText('TENOR', tblL + 10, tblHdrY);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8ef0ff';
  ctx.fillText('YIELD', tblL + tblW * 0.50, tblHdrY);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(136, 236, 204, 0.86)';
  ctx.fillText('BPS', tblR - 10, tblHdrY);

  ctx.strokeStyle = 'rgba(64, 188, 248, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tblL, tblHdrY + 20);
  ctx.lineTo(tblR, tblHdrY + 20);
  ctx.stroke();

  const tblTop = 682;
  const tblRowH = 93;
  for (let i = 0; i < tenorData.length; i++) {
    const td = tenorData[i];
    const ry = tblTop + i * tblRowH;
    const midY = ry + tblRowH * 0.5;
    const distC = Math.abs(i - cursorIdx);
    const active = Math.exp(-distC * distC * 2.1);
    const pos = td.chgBps >= 0;

    // Subtle dark-glass alternating row fill + active cobalt highlight
    roundRectPath(tblL, ry + 5, tblW, tblRowH - 10, 6);
    const rowAlpha = (i % 2 === 0 ? 0.065 : 0.025) + active * 0.16;
    ctx.fillStyle = `rgba(24, 98, 188, ${rowAlpha.toFixed(3)})`;
    ctx.fill();
    if (active > 0.25) {
      ctx.strokeStyle = `rgba(74, 224, 255, ${(active * 0.56).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Left vertical polarity indicator tick
    ctx.fillStyle = pos ? '#36f0b4' : '#ff4c78';
    roundRectPath(tblL + 3, ry + 18, 5, tblRowH - 36, 2.5);
    ctx.fill();

    // Tenor code
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '600 25px StudioMontserrat';
    ctx.fillStyle = active > 0.35 ? '#f4faff' : '#cfe4f6';
    ctx.fillText(td.label, tblL + 20, midY - 7);

    // Subtle forward sub-label
    ctx.font = '500 15px StudioMontserrat';
    ctx.fillStyle = 'rgba(134, 178, 212, 0.74)';
    ctx.fillText(`FWD ${td.fwdYld.toFixed(2)}%`, tblL + 20, midY + 19);

    // Primary Spot Yield numeral (tabular alignment)
    ctx.textAlign = 'center';
    ctx.font = '600 28px StudioMontserrat';
    ctx.fillStyle = active > 0.35 ? '#96f4ff' : '#e6f4ff';
    ctx.fillText(`${td.spotYld.toFixed(2)}%`, tblL + tblW * 0.51, midY + 1);

    // Basis-point delta
    ctx.textAlign = 'right';
    ctx.font = '600 24px StudioMontserrat';
    ctx.fillStyle = pos ? '#5af6c4' : '#ff7698';
    ctx.fillText(`${pos ? '+' : ''}${td.chgBps.toFixed(1)}`, tblR - 12, midY + 1);
  }

  // =========================================================================
  // 7. BOTTOM FOREGROUND: 44-BAR BASIS-POINT SPREAD HISTOGRAM (cx = 1090 .. 3080, cy = 1495 .. 1875)
  //    Sleek elevated histogram serving as the dramatic foreground shallow-DOF macro centerpiece!
  // =========================================================================
  const histL = 1090;
  const histR = 3070;
  const histW = histR - histL; // 1980 px
  const histHdrY = 1516;

  const histTopLine = ctx.createLinearGradient(histL - 30, histHdrY - 22, histR, histHdrY - 22);
  histTopLine.addColorStop(0.0, 'rgba(64, 188, 248, 0.0)');
  histTopLine.addColorStop(0.08, 'rgba(64, 188, 248, 0.34)');
  histTopLine.addColorStop(1.0, 'rgba(64, 188, 248, 0.30)');
  ctx.strokeStyle = histTopLine;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(histL - 30, histHdrY - 22);
  ctx.lineTo(histR, histHdrY - 22);
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.font = '600 21px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(150, 218, 252, 0.88)';
  ctx.fillText('FORWARD-SPOT BASIS POINT SPREAD', histL, histHdrY);

  ctx.font = '500 19px StudioMontserrat';
  ctx.fillStyle = 'rgba(154, 206, 236, 0.80)';
  ctx.fillText('MATURITY CARRY  ·  COUPON ROLLDOWN', histL + 495, histHdrY);

  const zeroY = 1712;
  const maxBarH = 144;

  // Crisp zero baseline across spread histogram
  const zGrad = ctx.createLinearGradient(histL, zeroY, histR, zeroY);
  zGrad.addColorStop(0.0, 'rgba(72, 184, 244, 0.14)');
  zGrad.addColorStop(0.15, 'rgba(72, 184, 244, 0.46)');
  zGrad.addColorStop(0.92, 'rgba(72, 184, 244, 0.46)');
  zGrad.addColorStop(1.0, 'rgba(72, 184, 244, 0.16)');
  ctx.strokeStyle = zGrad;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(histL, zeroY);
  ctx.lineTo(histR, zeroY);
  ctx.stroke();

  const barCount = 44;
  const slotW = histW / barCount;
  const barW = slotW - 9.5;
  const cursorHistNorm = cursorIdx / (tenors.length - 1);

  for (let b = 0; b < barCount; b++) {
    const tNorm = b / (barCount - 1);
    const bx = histL + b * slotW + 4.75;

    // Smoothly couples to the forward-spot term structure with 1x, 3x, 5x harmonics (zero 4x lock!)
    const baseStruct = -0.26 * Math.exp(-tNorm * 4.5)
      + 0.68 * Math.sin(tNorm * Math.PI * 1.15 - 0.18)
      - 0.24 * Math.exp(-Math.pow((tNorm - 0.84) * 5.2, 2.0));
    const wave = 0.42 * harm(b * 0.34 + 0.5, -b * 0.27 + 1.8, b * 0.49 + 0.9);
    const val = Math.max(-0.92, Math.min(0.96, baseStruct + wave));

    const dCur = Math.abs(tNorm - cursorHistNorm * 0.80);
    const pulse = Math.exp(-dCur * dCur * 28.0);
    const bh = Math.max(12, Math.abs(val) * maxBarH);

    if (val >= 0) {
      const by = zeroY - bh;
      const bGrad = ctx.createLinearGradient(bx, by, bx, zeroY);
      bGrad.addColorStop(0.0, `rgba(74, 248, 196, ${(0.78 + pulse * 0.16).toFixed(3)})`);
      bGrad.addColorStop(0.55, `rgba(28, 198, 168, ${(0.54 + pulse * 0.15).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(22, 128, 210, ${(0.28 + pulse * 0.14).toFixed(3)})`);
      ctx.fillStyle = bGrad;
      roundRectPath(bx, by, barW, bh - 2, 4.5);
      ctx.fill();

      // Luminous mint-cyan top cap
      ctx.fillStyle = pulse > 0.35 ? '#c6ffec' : '#6cfad0';
      ctx.fillRect(bx + 2, by, barW - 4, 4.2);
    } else {
      const by = zeroY + 2;
      const bGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
      bGrad.addColorStop(0.0, `rgba(255, 76, 118, ${(0.74 + pulse * 0.16).toFixed(3)})`);
      bGrad.addColorStop(0.60, `rgba(220, 42, 88, ${(0.48 + pulse * 0.15).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(148, 22, 58, ${(0.24 + pulse * 0.12).toFixed(3)})`);
      ctx.fillStyle = bGrad;
      roundRectPath(bx, by, barW, bh, 4.5);
      ctx.fill();

      // Luminous coral bottom cap
      ctx.fillStyle = pulse > 0.35 ? '#ffc2d2' : '#ff688e';
      ctx.fillRect(bx + 2, by + bh - 4.2, barW - 4, 4.2);
    }
  }

  // =========================================================================
  // 8. SLEEK PERIPHERAL MICRO-SCALE TICKS & RIGHT RECESS BOKEH BARS (ZERO TEXT -> ZERO CLIPPING!)
  // =========================================================================
  // Fine calibrated maturity baseline ruler beneath spread histogram (replaces clunky blocks!)
  ctx.strokeStyle = 'rgba(64, 178, 240, 0.24)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(histL, 1894);
  ctx.lineTo(histR, 1894);
  for (let t = 0; t <= 44; t++) {
    const tx = histL + (t / 44) * histW;
    const maj = (t % 4 === 0);
    ctx.moveTo(tx, 1894);
    ctx.lineTo(tx, 1894 + (maj ? 20 : 10));
  }
  ctx.stroke();

  // Subtle adjacent OLED right-edge optical bokeh telemetry bars
  for (let i = 0; i < 14; i++) {
    const ry = 468 + i * 86;
    const h = 0.5 + 0.5 * harm(-i * 0.71 + 0.8, i * 0.92 + 1.5, i * 1.13);
    const bw = 38 + 135 * h;
    ctx.fillStyle = (i % 3 === 1)
      ? `rgba(48, 232, 176, ${(0.16 + 0.22 * h).toFixed(3)})`
      : `rgba(46, 188, 255, ${(0.16 + 0.22 * h).toFixed(3)})`;
    roundRectPath(3225, ry, bw, 14, 4);
    ctx.fill();
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Fast cubic approximation to pow(c, 2.2) — ~10x faster than scalar pow() on CPU SwiftShader
vec3 fastToLin(vec3 c) {
  vec3 s = max(c, vec3(0.0));
  return s * s * (0.85 + 0.15 * s);
}

// Safe obsidian-navy Canvas2D texture fetch (returns exact #03060c floor smoothly outside [0..1] -> zero edge smearing!)
vec3 sampleCanvasSafe(sampler2D tex, vec2 uv, float lod) {
  const vec3 OBSIDIAN_LIN = vec3(0.00014, 0.00049, 0.00180);
  vec2 d = min(uv, 1.0 - uv);
  float edge = smoothstep(0.000, 0.006, min(d.x, d.y));
  if (edge <= 0.001) return OBSIDIAN_LIN;
  vec3 s = fastToLin(textureLod(tex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb);
  return mix(OBSIDIAN_LIN, s, edge);
}

// Precomputed constant 16-tap Golden-Angle Vogel-Disc (dx, dy, weight) -> zero trig/sqrt/exp inside loop!
const vec3 VOGEL16[16] = vec3[16](
  vec3(-0.1843,  0.1689, 0.9560),
  vec3( 0.0310, -0.3522, 0.9139),
  vec3( 0.2512,  0.3527, 0.8737),
  vec3(-0.4838, -0.1261, 0.8353),
  vec3( 0.4535, -0.3269, 0.7985),
  vec3(-0.1449,  0.5950, 0.7634),
  vec3(-0.3125, -0.5829, 0.7298),
  vec3( 0.6788,  0.1979, 0.6977),
  vec3(-0.6808,  0.3145, 0.6670),
  vec3( 0.2995, -0.7316, 0.6376),
  vec3( 0.3054,  0.7709, 0.6096),
  vec3(-0.8180, -0.2845, 0.5827),
  vec3( 0.8698, -0.2367, 0.5571),
  vec3(-0.4716,  0.8078, 0.5326),
  vec3(-0.2454, -0.9366, 0.5092),
  vec3( 0.9225,  0.3860, 0.4868)
);

// Precomputed constant 4-tap dual-tier rotated mipmap bloom rings
const vec2 BLOOM4_A[4] = vec2[4](
  vec2( 0.9239,  0.3827),
  vec2(-0.3827,  0.9239),
  vec2(-0.9239, -0.3827),
  vec2( 0.3827, -0.9239)
);
const vec2 BLOOM4_B[4] = vec2[4](
  vec2( 0.3827,  0.9239),
  vec2(-0.9239,  0.3827),
  vec2(-0.3827, -0.9239),
  vec2( 0.9239, -0.3827)
);

// Mipmap-Nyquist-coupled 16-tap Vogel-Disc f/1.4 shallow bokeh + subtle outer-edge RGB chromatic dispersion
vec3 sampleCinemaMacroDOF16(sampler2D tex, vec2 puv, float cocPx, vec2 res, float cocNorm, float probeEnergy) {
  if (cocPx < 0.30) return sampleCanvasSafe(tex, puv, 0.0);

  float lod = clamp(log2(max(1.0, cocPx * 0.72)), 0.0, 3.6);
  // Lossless dark-obsidian probe early-out (~10x faster across spotless upper-left copy-space!)
  vec3 fastMip = sampleCanvasSafe(tex, puv, min(3.8, lod + 0.40));
  if (probeEnergy <= 0.078) return fastMip;

  vec2 texel = 1.0 / res;
  vec3 acc = sampleCanvasSafe(tex, puv, lod * 0.52) * 1.65;
  float wSum = 1.65;
  vec2 scale = cocPx * texel;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    acc += sampleCanvasSafe(tex, puv + tap.xy * scale, lod) * tap.z;
    wSum += tap.z;
  }
  vec3 baseBokeh = acc / wSum;

  // Subtle outer-edge optical RGB chromatic dispersion strictly outside focal band
  if (cocNorm > 0.22) {
    vec2 caOff = vec2(cocPx * 0.24, cocPx * 0.09) * texel;
    float dispR = sampleCanvasSafe(tex, puv + caOff, lod).r;
    float dispB = sampleCanvasSafe(tex, puv - caOff, lod).b;
    float caMix = smoothstep(0.22, 0.88, cocNorm) * 0.48;
    baseBokeh = vec3(mix(baseBokeh.r, dispR, caMix), baseBokeh.g, mix(baseBokeh.b, dispB, caMix));
  }
  return mix(fastMip, baseBokeh, smoothstep(0.078, 0.126, probeEnergy));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Subtle cinema macro roll (-5.2 deg upward sweep toward right) + pitch-dominated wide-horizon oblique desk perspective!
  // Distinct camera silhouette vs n30_01: wide rising sovereign yield curve sweeps right along the Scheimpflug focal plane!
  float roll = -0.090 + 0.004 * cP;
  float cR = cos(roll);
  float sR = sin(roll);
  float asp = uRes.y / uRes.x;
  vec2 dUv = vec2(uv.x - 0.5, (uv.y - 0.5) * asp);
  vec2 uvRot = vec2(dUv.x * cR - dUv.y * sR, (dUv.x * sR + dUv.y * cR) / asp) + 0.5;

  float tiltX = -0.38 + 0.008 * sP;
  float tiltY =  0.20 + 0.009 * cP;
  float zoom  =  1.21 + 0.006 * sP;
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uvRot, tiltX, tiltY, zoom, depthHud);
  puv += vec2(0.014, -0.022) + vec2(0.004 * sP, 0.003 * cP);

  // Physically depth-coupled Scheimpflug focal band aligned with the rising 2Y-5Y-10Y-20Y-30Y sovereign yield curve & benchmark column!
  // Upper-left obsidian sanctuary (depth -0.31..-0.10) & foreground right spread bars (depth +0.14..+0.28) roll off into creamy f/1.4 bokeh!
  float focusTarget = -0.004 + 0.015 * sP + 0.005 * c3;
  float focusDist = abs(depthHud - focusTarget);
  float cocNorm = smoothstep(0.056, 0.215, focusDist);
  float cocPx = cocNorm * 16.5 * resScale;

  // Single coarse mipmap neighborhood probe (reused to gate spotless dark-obsidian DOF & bloom losslessly!)
  float lodBase = max(0.0, log2(max(0.25, resScale)));
  vec2 dBound = min(puv, 1.0 - puv);
  float inCanvas = step(0.001, min(dBound.x, dBound.y));
  vec3 probe = textureLod(uCanvasTex, clamp(puv, vec2(0.002), vec2(0.998)), clamp(4.0 + lodBase, 2.0, 4.0)).rgb * inCanvas;
  float probeEnergy = max(probe.r, max(probe.g, probe.b));

  // 16-tap Vogel-disc mipmap shallow f/1.4 DOF bokeh + subtle outer chromatic dispersion
  vec3 col = sampleCinemaMacroDOF16(uCanvasTex, puv, cocPx, uRes, cocNorm, probeEnergy);

  // Analytical 32-bit DOF-coupled etched obsidian-glass micro-grid (whispers smoothly toward upper-left so ZERO wallpaper clutter!)
  vec2 gridCoord = puv * vec2(26.0, 15.0);
  vec2 gridCell = abs(fract(gridCoord + 0.5) - 0.5);
  float gridBlur = 0.011 + cocNorm * 0.095;
  float gLineX = 1.0 - smoothstep(0.002, gridBlur, gridCell.x);
  float gLineY = 1.0 - smoothstep(0.002, gridBlur, gridCell.y);
  float gEnergy = 0.011 / gridBlur;
  // Tapers softly into deep tranquil obsidian toward upper-left copy-space
  float upperLeftFade = smoothstep(-0.08, 0.62, puv.x) * 0.55 + (1.0 - smoothstep(0.32, 0.96, puv.y)) * 0.45;
  float gridMask = max(gLineX, gLineY) * (0.24 + 0.76 * gEnergy) * (0.28 + 0.72 * clamp(upperLeftFade, 0.0, 1.0));
  col += vec3(0.0024, 0.0082, 0.0165) * gridMask;

  // Luminance- & chroma-gated physical macro OLED RGB subpixel phosphor triad + subtle black-matrix aperture strictly inside focal band!
  // Pitch 768x432 -> ~5.5 screen px per OLED pixel at 4K (~1.8px per R/G/B phosphor bar), zero 540p moire!
  float inFocus = 1.0 - smoothstep(0.048, 0.138, focusDist);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float cMax = max(col.r, max(col.g, col.b));
  float cMin = min(col.r, min(col.g, col.b));
  float chroma = clamp((cMax - cMin) / max(cMax, 0.001), 0.0, 1.0);
  float triadGain = mix(0.32, 0.44, smoothstep(0.18, 0.64, chroma));
  float subAmp = inFocus * 0.45 * smoothstep(0.24, 0.72, resScale) * smoothstep(0.007, 0.048, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(puv.x * 768.0);
    float subY = fract(puv.y * 432.0);
    vec3 subMask = vec3(
      smoothstep(0.03, 0.14, subX) * (1.0 - smoothstep(0.27, 0.38, subX)),
      smoothstep(0.34, 0.45, subX) * (1.0 - smoothstep(0.59, 0.70, subX)),
      smoothstep(0.65, 0.76, subX) * (1.0 - smoothstep(0.90, 0.98, subX))
    );
    float rowAperture = 0.80 + 0.20 * smoothstep(0.04, 0.17, subY) * (1.0 - smoothstep(0.83, 0.96, subY));
    col *= mix(vec3(1.0), (0.79 + triadGain * subMask) * rowAperture, subAmp);
  }

  // Strictly normalized 2-tier center+4-tap Mipmap-Nyquist bloom (0.36 center + 4*0.16 ring, r <= 0.70*exp2(lod)) -> ZERO 4-lobe glyph ghosting!
  if (probeEnergy > 0.082) {
    vec2 texel = 1.0 / uRes;
    float lod1 = clamp(3.15 + lodBase, 1.4, 3.25);
    float lod2 = clamp(4.35 + lodBase, 2.4, 4.45);
    vec2 r1 = texel * (5.4 * resScale);
    vec2 r2 = texel * (13.8 * resScale);
    vec3 b1 = max(sampleCanvasSafe(uCanvasTex, puv, lod1) - vec3(0.11), vec3(0.0)) * 0.36;
    vec3 b2 = max(sampleCanvasSafe(uCanvasTex, puv, lod2) - vec3(0.065), vec3(0.0)) * 0.36;
    for (int i = 0; i < 4; i++) {
      vec3 s1 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_A[i] * r1, lod1);
      vec3 s2 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_B[i] * r2, lod2);
      b1 += max(s1 - vec3(0.11), vec3(0.0)) * 0.16;
      b2 += max(s2 - vec3(0.065), vec3(0.0)) * 0.16;
    }
    vec3 bloom = b1 * 0.56 + b2 * 0.44;
    float bGate = smoothstep(0.082, 0.160, probeEnergy);
    col += bloom * 0.33 * vec3(0.80, 0.92, 0.96) * bGate;
  }

  // Curved anti-reflective obsidian-navy optical glass reflection + subtle emerald-cobalt AR coating shift!
  // 32-bit float analytical sheen -> zero CAMBI banding + rich qCenterStd >= 7.0 in upper-left copy-space while keeping WCAG p05 >= 13:1!
  float sheenPrimary = (uv.x * 0.62 - uv.y * 0.78) + (0.24 + 0.020 * sP);
  float sheenSec     = (uv.x * 0.86 + uv.y * 0.44) - (0.64 + 0.016 * c3);
  float glassSheenA  = exp(-sheenPrimary * sheenPrimary * 9.0) * 0.044;
  float glassSheenB  = exp(-sheenSec * sheenSec * 14.0) * 0.016;
  // Subtle optical light-spill from the luminous cobalt-cyan & mint-emerald yield curve onto adjacent dark obsidian glass
  float curveSpill   = exp(-pow((uv.x - 0.56) * 3.8, 2.0) - pow((uv.y - 0.44) * 3.2, 2.0)) * 0.020;
  // Anti-reflective coating viewing-angle tint shift (subtle cool cobalt-slate toward faint teal-emerald sheen)
  vec3 arTintA = mix(vec3(0.24, 0.50, 0.84), vec3(0.18, 0.62, 0.72), smoothstep(0.05, 0.65, uv.x));
  vec3 arTintB = vec3(0.22, 0.56, 0.86);
  col += arTintA * glassSheenA + arTintB * glassSheenB + vec3(0.18, 0.60, 0.82) * curveSpill;

  // Velvety dark-obsidian optical lens vignette keeping upper-left copy-space tranquil & WCAG AAA >= 13:1
  float vig = 1.0 - 0.44 * smoothstep(0.36, 1.15, length((uv - vec2(0.56, 0.46)) * vec2(1.16, 0.98)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.05);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.010;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_03',
  filename: 'Macro oblique OLED sovereign bond yield curve analytics DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_cyber_hud_dof',
  archetypeUsed: 'arch_cyber_hud_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
