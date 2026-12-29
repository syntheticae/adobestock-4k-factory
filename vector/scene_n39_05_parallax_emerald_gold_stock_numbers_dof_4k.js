import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 — arch_parallax_market_depth_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 3840x2160)
// Concept c39_06: 3D Parallax Emerald & Champagne-Gold Floating Stock Numbers + Dual-Series Line Chart DOF 4K
// 4-Depth-Layer True 3D Z-Parallax Abyssal Emerald-Pine Market Space with Shallow Cinema Prime-Lens DOF:
//   - Upper-Left / Upper-Center Copy Sanctuary: velvety abyssal obsidian-emerald (#02120E->#062C22) with soft receding bokeh depth
//   - Plane 1 (Z = far, 1x speed, Channel R): Gutter-aligned 3D emerald grid + lush 7x10 jade-emerald & warm champagne-gold quote matrix
//   - Plane 1.5 (Z = mid-back, ~1.4x perspective speed): 3rd softer receding deep-teal institutional depth curve
//   - Plane 2 (Z = focal, 2x speed, Channel G): Dual-series 28-node splines sweeping across mid/lower-right diagonal:
//     * Primary Hero Curve 1: Cool luminous jade-mint (#0FD488->#2CF5A5) + translucent vertical emerald gradient area curtain
//     * Secondary Benchmark Curve 2: Crisp warm champagne-gold (#F5D07A->#FFE4A0) with jewel inflection beads (zero olive mud!)
//     * Crest/trough-anchored emerald & champagne-gold signed equity deltas with hairline tether ticks
//   - Plane 3 (Z = near, 4x speed, Channel B): Giant prime-lens bokeh numerals (VOGEL12 flat-top Nyquist, centerW=0.78)
//     anchoring lower-left (jade-mint) and far-right (champagne-gold) framing edges with physical Z-occlusion over grid & matrix
//   - 100% original synthetic stock deltas (zero reference echoes, zero trademarks/year-stamps, exact SSIM == 1.0, ZERO T/2 repeat).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160, 0.5 at 960x540 draft
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 28-node asymmetric institutional equity spline tables (1:1 identical with FRAGMENT_SHADER!)
  // 4 distinct quarters (accumulation -> breakout rally -> pullback crossover -> surge) guarantee ZERO T/2 repeat!
  const K1 = [
    -0.024, -0.006,  0.026,  0.068,  0.042,  0.012, -0.016,
     0.014,  0.056,  0.098,  0.072,  0.028, -0.012,  0.008,
     0.036,  0.016, -0.028, -0.042, -0.010,  0.032,  0.074,
     0.052,  0.018,  0.048,  0.092,  0.064,  0.020, -0.008,
  ];
  const K2 = [
     0.012,  0.034,  0.022, -0.008, -0.026, -0.004,  0.038,
     0.054,  0.024, -0.014, -0.038, -0.018,  0.016,  0.048,
     0.030, -0.006,  0.022,  0.058,  0.040,  0.004, -0.024,
    -0.034, -0.008,  0.026,  0.010, -0.020, -0.012,  0.006,
  ];

  const evalPiecewise28 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 28.0) + 28.0) % 28.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 28;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.74 + t * 0.26;
    const v0 = arr[i0] + 0.007 * Math.sin(phase + i0 * 0.85 + phaseOffset);
    const v1 = arr[i1] + 0.007 * Math.sin(phase + i1 * 0.85 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Sweeps diagonally from lower-left across mid/lower-right, leaving upper-left / upper-center copy-space open!
  const evalCurve1V = (uMid) => {
    const base = 0.172 + 0.425 * uMid - 0.056 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K1, uMid * 28.0 + u * 28.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.215 + 0.305 * uMid - 0.028 * Math.sin(uMid * Math.PI * 1.15);
    return base + evalPiecewise28(K2, uMid * 28.0 + u * 28.0 + 4.0, 2.1);
  };

  // Opaque black floor (alpha=255 everywhere so additive RGB channel packing has ZERO premultiplied alpha loss!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: LUSH 7x10 FAR-PLANE EMERALD & CHAMPAGNE-GOLD STOCK MATRIX (Speed 1x)
  // 100% original equity quotes; gold highlight cells match GLSL GOLD_MASK[10] bit-for-bit!
  // =========================================================================
  const bgMatrix = [
    ['+17.64', '-03.48', '+62.15', '+27.84', '-02.19', '+48.90', '+84.36'], // r=0 gold: c=2,5 (36)
    ['+39.48', '+56.27', '-01.58', '+71.92', '+12.73', '+68.52', '-04.27'], // r=1 gold: c=1,5 (34)
    ['-05.62', '+43.16', '+91.26', '+29.83', '+52.08', '-02.84', '+77.41'], // r=2 gold: c=2 (4)
    ['+64.18', '+08.42', '-06.15', '+34.79', '+81.39', '+19.54', '+46.82'], // r=3 gold: c=4 (16)
    ['+23.65', '-03.91', '+59.12', '+93.14', '+15.47', '-01.73', '+72.06'], // r=4 gold: c=0,3 (9)
    ['+41.85', '+78.29', '+11.63', '-04.82', '+66.40', '+32.51', '+87.19'], // r=5 gold: c=4 (16)
    ['-02.37', '+54.73', '+26.14', '+69.85', '-05.14', '+45.28', '+18.96'], // r=6 gold: c=1,6 (66)
    ['+82.64', '+14.38', '-03.16', '+57.42', '+36.49', '+94.68', '-01.92'], // r=7 gold: c=5 (32)
    ['+31.07', '+67.53', '+09.28', '-06.43', '+49.15', '+24.76', '+75.83'], // r=8 gold: c=1 (2)
    ['+58.21', '-02.65', '+85.94', '+16.09', '+73.62', '-04.51', '+38.47'], // r=9 gold: c=2,4 (20)
  ];

  const bgSpanX = W * 0.50; // 1920px seamless tile at 4K -> 1x speed (7 cols coprime to 4 -> zero T/2 repeat!)
  const bgShiftX = u * bgSpanX;
  const bgCols = 7;
  const bgColStep = bgSpanX / bgCols;
  const bgRows = bgMatrix.length;
  const bgYTop = 0.06;
  const bgYRange = 0.88;
  const bgRowStep = bgYRange / bgRows;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(23.5 * S)}px StudioMontserrat`;

  for (let rep = -1; rep <= 2; rep++) {
    for (let c = 0; c < bgCols; c++) {
      const x = rep * bgSpanX + (c + 0.5) * bgColStep - bgShiftX;
      if (x < -200 * S || x > W + 200 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.01, 0.08, xNorm) * (1.0 - smoothstep(0.91, 0.99, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let r = 0; r < bgRows; r++) {
        const yNorm = bgYTop + (r + 0.5) * bgRowStep;
        const y = yNorm * H;
        // Breathable dark-emerald copy-space sanctuary in upper-left / upper-center (xNorm < 0.64 && yNorm < 0.46)
        // Softly attenuated (retains ~44% gentle atmospheric bokeh hints so qCenterStd >= 6.0 & WCAG >= 12:1!)
        const copySanctuary = (1.0 - smoothstep(0.46, 0.68, xNorm)) * (1.0 - smoothstep(0.32, 0.52, yNorm));
        const rowWeight = 0.74 + 0.26 * Math.sin(c * 1.95 + r * 0.88);
        const pulse = 0.88 + 0.12 * Math.sin(phase + c * 1.15 - r * 0.74);
        const alpha = clamp01(horizEnv * (1.0 - copySanctuary * 0.56) * (0.64 + 0.34 * rowWeight) * pulse);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
        ctx.fillText(bgMatrix[r][c], x, y);
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: CRISP FOCAL MIDGROUND EMERALD & CHAMPAGNE-GOLD DELTAS + TETHER TICKS (Speed 2x)
  // Primary Tier (4 Emerald Curve-1 crests + 4 Champagne-Gold Curve-2 crests/troughs) -> ZERO text-on-curve collision!
  // Secondary Tier (5 quiet spatial continuity readouts strictly in wide inter-peak corridors)
  // =========================================================================
  const heroItems = [
    { slot: 0.0 / 28.0,  label: '-03.48', side: -1, gap: 0.064, sz: 30, emph: 0.94, isGold: true },
    { slot: 3.0 / 28.0,  label: '+62.15', side: +1, gap: 0.068, sz: 35, emph: 1.00, isGold: false },
    { slot: 6.0 / 28.0,  label: '+48.90', side: -1, gap: 0.066, sz: 32, emph: 0.96, isGold: true },
    { slot: 9.0 / 28.0,  label: '+84.36', side: +1, gap: 0.072, sz: 38, emph: 1.00, isGold: false },
    { slot: 13.0 / 28.0, label: '+56.27', side: +1, gap: 0.068, sz: 34, emph: 0.98, isGold: true },
    { slot: 17.0 / 28.0, label: '-02.19', side: -1, gap: 0.064, sz: 30, emph: 0.94, isGold: true },
    { slot: 20.0 / 28.0, label: '+39.48', side: +1, gap: 0.068, sz: 34, emph: 0.96, isGold: false },
    { slot: 24.0 / 28.0, label: '+71.92', side: +1, gap: 0.072, sz: 37, emph: 1.00, isGold: false },
  ];

  // Quiet secondary mid-depth continuity readouts placed strictly in wide opposite corridors
  const secondaryMidItems = [
    { slot: 3.0 / 28.0,  label: '+17.64', side: -1, gap: 0.114, sz: 21, emph: 0.44 },
    { slot: 9.0 / 28.0,  label: '-01.58', side: -1, gap: 0.116, sz: 21, emph: 0.44 },
    { slot: 15.0 / 28.0, label: '+29.83', side: +1, gap: 0.118, sz: 21, emph: 0.44 },
    { slot: 20.0 / 28.0, label: '+43.16', side: -1, gap: 0.114, sz: 21, emph: 0.44 },
    { slot: 26.0 / 28.0, label: '-04.27', side: -1, gap: 0.112, sz: 21, emph: 0.44 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Draw quieter secondary mid-depth tier first
  for (let i = 0; i < secondaryMidItems.length; i++) {
    const it = secondaryMidItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;
    const fontPx = Math.round(it.sz * S);
    ctx.font = `400 ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 14 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Oblique-safe inset margins for negative yaw (-0.21): right edge closer -> tighter right & bottom-right guard!
    const edgeL = smoothstep(0.085, 0.148, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.835, 0.895, xRightNorm);

    const c1v = evalCurve1V(uMid);
    const c2v = evalCurve2V(uMid);
    const vSafeBot = 0.175 + 0.085 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.760, Math.max(c1v, c2v) + it.gap) : (Math.min(c1v, c2v) - it.gap);
    // Keep upper-left / upper-center copy sanctuary clean (uMid < 0.64 && rawV > 0.52)
    const copyMask = 1.0 - (1.0 - smoothstep(0.48, 0.66, uMid)) * smoothstep(0.48, 0.58, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.045, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.01) continue;

    const yCanvas = (1.0 - Math.max(vSafeBot, rawV)) * H;
    ctx.fillStyle = `rgba(0, 255, 0, ${clamp01(edgeEnv * it.emph).toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // Draw primary crest/trough-anchored emerald & champagne-gold hero deltas with hairline tether ticks
  for (let i = 0; i < heroItems.length; i++) {
    const it = heroItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;

    const fontPx = Math.round(it.sz * S);
    const weight = it.emph >= 0.96 ? 600 : 500;
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 18 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    const edgeL = smoothstep(0.080, 0.142, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.840, 0.900, xRightNorm);

    // 5-point full-span clearance check against BOTH curves -> ZERO text-on-curve collision!
    let peakTop = 0.0;
    let valleyBot = 1.0;
    const spanL = clamp01(xLeftNorm - 0.012);
    const spanR = clamp01(xRightNorm + 0.012);
    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const su = spanL + (sIdx / 4.0) * (spanR - spanL);
      const c1v = evalCurve1V(su);
      const c2v = evalCurve2V(su);
      if (c1v > peakTop) peakTop = c1v;
      if (c2v > peakTop) peakTop = c2v;
      if (c1v < valleyBot) valleyBot = c1v;
      if (c2v < valleyBot) valleyBot = c2v;
    }

    const vSafeBot = 0.175 + 0.088 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.775, peakTop + it.gap) : (valleyBot - it.gap);
    // Keep upper-left / upper-center copy-space sanctuary serene across all 4 frames!
    const copyMask = 1.0 - (1.0 - smoothstep(0.48, 0.66, uMid)) * smoothstep(0.50, 0.60, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.045, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.005) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    // Delicate luminous hairline tether + anchor tick bead linking readout to its curve crest/trough
    const anchorV = it.isGold ? evalCurve2V(uMid) : evalCurve1V(uMid);
    const yAnchor = (1.0 - anchorV) * H;
    const yTextEdge = yCanvas + (it.side > 0 ? (fontPx * 0.68) : (-fontPx * 0.68));
    if (Math.abs(yAnchor - yTextEdge) > 10 * S) {
      const tGrad = ctx.createLinearGradient(0, yTextEdge, 0, yAnchor);
      tGrad.addColorStop(0.0, `rgba(0, 255, 0, ${(alpha * 0.42).toFixed(3)})`);
      tGrad.addColorStop(0.55, `rgba(0, 255, 0, ${(alpha * 0.24).toFixed(3)})`);
      tGrad.addColorStop(1.0, `rgba(0, 255, 0, ${(alpha * 0.54).toFixed(3)})`);
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 1.45 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge);
      ctx.lineTo(xCenter, yAnchor);
      ctx.stroke();

      ctx.fillStyle = `rgba(0, 255, 0, ${(alpha * 0.68).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(xCenter, yTextEdge, 2.6 * S, 0, Math.PI * 2.0);
      ctx.fill();
    }

    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: NEAR FOREGROUND GIANT BOKEH NUMERALS (Speed 4x)
  // Track A (Lower-Left Framing Edge, 11 prime -> Jade-Mint in GLSL): full strength across 4/4 strip frames, strictly below copy-space!
  // Track B (Far-Right Framing Edge, 11 prime -> Warm Champagne-Gold in GLSL): strictly far-right (screen x >= 0.72), alternating upper/lower!
  // Spatially disjoint (xNorm < 0.44 vs xNorm > 0.68) -> ZERO emerald+gold overlap mud, ZERO copy-space intrusion!
  // =========================================================================
  const fgSpan = W * 2.0; // 7680px at 4K -> 768 px/s (4x far matrix, 2x midground!)
  const fgShift = u * fgSpan;

  const fgLowerLeftTrack = [
    { label: '36.84',  yNorm: 0.778, sz: 148, alpha: 0.96 },
    { label: '+29.45', yNorm: 0.748, sz: 126, alpha: 0.92 },
    { label: '27.84',  yNorm: 0.784, sz: 148, alpha: 0.96 },
    { label: '+51.63', yNorm: 0.764, sz: 136, alpha: 0.96 },
    { label: '74.28',  yNorm: 0.780, sz: 146, alpha: 0.95 },
    { label: '+19.35', yNorm: 0.754, sz: 128, alpha: 0.92 },
    { label: '63.47',  yNorm: 0.776, sz: 150, alpha: 0.96 },
    { label: '+17.64', yNorm: 0.750, sz: 126, alpha: 0.92 },
    { label: '93.14',  yNorm: 0.782, sz: 148, alpha: 0.96 },
    { label: '+43.16', yNorm: 0.756, sz: 128, alpha: 0.92 },
    { label: '64.18',  yNorm: 0.774, sz: 144, alpha: 0.95 },
  ];

  const fgFarRightTrack = [
    { label: '+68.52', yNorm: 0.228, sz: 136, alpha: 0.95 }, // f0 (i=0) upper-right
    { label: '34.79',  yNorm: 0.768, sz: 140, alpha: 0.95 },
    { label: '+91.26', yNorm: 0.232, sz: 134, alpha: 0.94 },
    { label: '52.08',  yNorm: 0.766, sz: 142, alpha: 0.96 }, // f60 (i=3) lower-right
    { label: '45.82',  yNorm: 0.234, sz: 140, alpha: 0.95 },
    { label: '-04.82', yNorm: 0.770, sz: 134, alpha: 0.93 },
    { label: '77.41',  yNorm: 0.230, sz: 142, alpha: 0.96 }, // f120 (i=6) upper-right
    { label: '+81.39', yNorm: 0.242, sz: 132, alpha: 0.94 },
    { label: '23.65',  yNorm: 0.764, sz: 144, alpha: 0.96 }, // f180 (i=8) lower-right
    { label: '+59.12', yNorm: 0.232, sz: 134, alpha: 0.94 },
    { label: '86.45',  yNorm: 0.768, sz: 138, alpha: 0.95 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, phaseStartPx, isRightTrack) => {
    const step = fgSpan / items.length;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      let x = ((i * step + phaseStartPx - fgShift) % fgSpan + fgSpan) % fgSpan;
      if (x > fgSpan - 440 * S) x -= fgSpan;
      if (x < -440 * S || x > W + 440 * S) continue;

      const fontPx = Math.round(it.sz * S);
      ctx.font = `500 ${fontPx}px StudioMontserrat`;
      const halfW = ctx.measureText(it.label).width * 0.5 + 22 * S;
      const xLeftNorm = (x - halfW) / W;
      const xRightNorm = (x + halfW) / W;
      const xNorm = x / W;

      let coneFade = 1.0;
      if (!isRightTrack) {
        // Lower-left framing anchor: full brightness across 4/4 strip frames, cleanly unclipped & melts out before mid-screen!
        coneFade = smoothstep(0.024, 0.072, xLeftNorm) * (1.0 - smoothstep(0.325, 0.420, xNorm));
      } else {
        // Far-right framing anchor: stays strictly in far-right framing edge across all 4/4 strip frames (zero copy-space intrusion!)
        coneFade = smoothstep(0.678, 0.735, xNorm) * (1.0 - smoothstep(0.932, 0.985, xRightNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgLowerLeftTrack, 422 * S, false);
  drawFgTrack(fgFarRightTrack, 1475 * S, true);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (ZERO double-contour ringing, ZERO square mip blocks!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2140,  0.0000, 0.960), vec3(-0.2735,  0.2504, 0.920),
  vec3( 0.0420, -0.4768, 0.880), vec3( 0.3446,  0.4493, 0.840),
  vec3(-0.6323, -0.1119, 0.800), vec3( 0.5990, -0.3811, 0.760),
  vec3(-0.2004,  0.7453, 0.720), vec3(-0.3822, -0.7357, 0.680),
  vec3( 0.8290,  0.3027, 0.630), vec3(-0.8625,  0.3560, 0.580),
  vec3( 0.4158, -0.8884, 0.530), vec3( 0.3072,  0.9795, 0.480)
);

// Bit-exact champagne-gold benchmark mask matching drawCanvas2d bgMatrix (10 rows x 7 cols)
const int GOLD_MASK[10] = int[](
  36, 34, 4, 16, 9, 16, 66, 32, 2, 20
);

// Exact 28-node asymmetric institutional equity spline tables matching drawCanvas2d bit-for-bit!
const float K1[28] = float[](
  -0.024, -0.006,  0.026,  0.068,  0.042,  0.012, -0.016,
   0.014,  0.056,  0.098,  0.072,  0.028, -0.012,  0.008,
   0.036,  0.016, -0.028, -0.042, -0.010,  0.032,  0.074,
   0.052,  0.018,  0.048,  0.092,  0.064,  0.020, -0.008
);
const float K2[28] = float[](
   0.012,  0.034,  0.022, -0.008, -0.026, -0.004,  0.038,
   0.054,  0.024, -0.014, -0.038, -0.018,  0.016,  0.048,
   0.030, -0.006,  0.022,  0.058,  0.040,  0.004, -0.024,
  -0.034, -0.008,  0.026,  0.010, -0.020, -0.012,  0.006
);
// 3rd receding deep-teal institutional depth curve riding smoothly on Plane 1.5 (Z = -0.40)
const float K3[28] = float[](
   0.008,  0.030,  0.018, -0.010,  0.014,  0.042,  0.024,
  -0.004,  0.028,  0.054,  0.034,  0.010, -0.014,  0.016,
   0.044,  0.022, -0.008,  0.018,  0.048,  0.028,  0.004,
  -0.016,  0.010,  0.036,  0.018, -0.006,  0.024,  0.012
);

float evalPiecewise28_1(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.74 + t * 0.26;
  float v0 = K1[i0] + 0.007 * sin(phase + float(i0) * 0.85);
  float v1 = K1[i1] + 0.007 * sin(phase + float(i1) * 0.85);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_2(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.74 + t * 0.26;
  float v0 = K2[i0] + 0.007 * sin(phase + float(i0) * 0.85 + 2.1);
  float v1 = K2[i1] + 0.007 * sin(phase + float(i1) * 0.85 + 2.1);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_3(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.64 + t * 0.36;
  float v0 = K3[i0] + 0.008 * sin(phase + float(i0) * 0.65 + 3.4);
  float v1 = K3[i1] + 0.008 * sin(phase + float(i1) * 0.65 + 3.4);
  return mix(v0, v1, kMix);
}

float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.172 + 0.425 * uMid - 0.056 * sin(uMid * PI);
  return base + evalPiecewise28_1(uMid * 28.0 + uTime * 28.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.215 + 0.305 * uMid - 0.028 * sin(uMid * PI * 1.15);
  return base + evalPiecewise28_2(uMid * 28.0 + uTime * 28.0 + 4.0, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.205 + 0.370 * uBack - 0.044 * sin(uBack * PI);
  return base + evalPiecewise28_3(uBack * 28.0 + uTime * 28.0 + 9.5, phase);
}

// Ray-plane intersection onto an oblique 3D data plane -> returns normalized plane UV + ray distance tHit
vec2 intersectObliquePlane(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, float shiftU, out float tHit) {
  float denom = min(dot(rd, pN), -0.05);
  tHit = dot(p0 - ro, pN) / denom;
  vec3 rel = (ro + rd * tHit) - p0;
  return vec2((dot(rel, pU) - shiftU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5;
}

// Channel-isolated flat-top Nyquist-coupled 12-tap optical bokeh disc (centerW=0.78, lod=log2(cocPx*0.84)!)
float sampleBokehChannel(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, int ch) {
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.95);
  float cTap = sampleCanvasClampedLod(uCanvasTex, uv, lod)[ch];
  float acc = cTap * 0.78;
  float wSum = 0.78;
  for (int i = 0; i < 12; i++) {
    vec3 tap = VOGEL12[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    acc += sampleCanvasClampedLod(uCanvasTex, sUv, lod)[ch] * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// Exact slot mask for the 4 warm champagne-gold midground deltas (covers BOTH text AND tether cleanly!)
float goldMidSlotMask(vec2 uvMid, float slot, float side, float uTime, float phase, float halfW) {
  float uPos = fract(slot - uTime);
  float dx = abs(uvMid.x - uPos);
  if (dx > halfW) return 0.0;
  float c2v = spline2Y(uPos, uTime, phase);
  float mx = 1.0 - smoothstep(halfW * 0.72, halfW, dx);
  float my = (side > 0.0)
    ? smoothstep(c2v - 0.006, c2v + 0.012, uvMid.y)
    : (1.0 - smoothstep(c2v - 0.012, c2v + 0.006, uvMid.y));
  return mx * my;
}

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 emeraldGoldShoulderDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.15);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.90) {
    float comp = 0.90 + 0.068 * tanh((peak - 0.90) / 0.14);
    col *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.20 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.968));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778
  float resScale = uRes.x / 3840.0;
  float uTime = uPhase / TAU;

  float s1 = sin(uPhase);
  float c1 = cos(uPhase);

  // =========================================================================
  // 1) TRUE 3D CINEMA CAMERA + VOLUMETRIC ABYSSAL EMERALD-PINE SPACE
  // Deep abyssal emerald-pine (#02120E -> #062C22), cool jade glow anchoring mid/lower-right diagonal,
  // and serene dark-emerald bokeh copy-space sanctuary in upper-left / upper-center!
  // =========================================================================
  vec3 ro = vec3(-0.028 * s1, 0.014 * c1, 2.45 + 0.022 * c1);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.15;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep abyssal emerald-pine floor (cool B/G ratio -> zero olive mud!)
  vec3 bgAtm = vec3(0.0004, 0.0044, 0.0032);
  vec2 dRight = (uv - vec2(0.76 + 0.020 * s1, 0.34 + 0.016 * c1)) * vec2(1.18, 1.32);
  float glowEmeraldR = exp(-dot(dRight, dRight) * 2.10);
  vec2 dLow = (uv - vec2(0.36 + 0.018 * c1, 0.16)) * vec2(1.08, 2.10);
  float glowLower = exp(-dot(dLow, dLow) * 2.15);
  float glowDiag = exp(-pow(((uv.y - 0.18) - (uv.x - 0.08) * 0.44) * 3.4, 2.0)) * smoothstep(0.04, 0.82, uv.x);

  bgAtm += vec3(0.0014, 0.0480, 0.0320) * glowEmeraldR * 0.84;
  bgAtm += vec3(0.0010, 0.0340, 0.0245) * glowLower * 0.48;
  bgAtm += vec3(0.0012, 0.0380, 0.0260) * glowDiag * 0.36;

  // Breathable dark-emerald copy-space sanctuary in upper-left / upper-center (uv.x < 0.64, uv.y > 0.52)
  float copyCalm = (1.0 - smoothstep(0.42, 0.72, uv.x)) * smoothstep(0.44, 0.76, uv.y);
  bgAtm *= mix(1.0, 0.38, copyCalm);

  // Subtle organic emerald-pine volumetric mist modulation (keeps copy-space alive, qCenterStd >= 6.0!)
  float atmNoise = vnoise(uv * vec2(4.2, 2.6));
  bgAtm += vec3(0.0005, 0.0092, 0.0068) * atmNoise * mix(1.0, 0.74, copyCalm);

  // Shared 3D oblique plane basis: RIGHT closer & focal-sharp, LEFT & TOP receding softly into emerald bokeh!
  float yawMid = -0.21;
  float pitchMid = 0.055;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  // Focal wedge locks razor-sharp across center-to-mid-right curve corridor
  float focusDist = 2.48;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, 1x SPEED): GUTTER-ALIGNED 3D GRID + 7x10 EMERALD & CHAMPAGNE-GOLD MATRIX (Channel R)
  // Grid lines lock bit-exact into the gutters between matrix columns (14) & rows (10) — ZERO lines slicing digits!
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.95), nOblique, uOblique, vOblique, vec2(3.18, 2.14), -0.54, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Creamy optical bokeh in far matrix (deeper & softer in upper-left copy-space, slightly crisper behind mid-right chart)
  float chartBelt = smoothstep(0.04, 0.24, uv.y) * (1.0 - smoothstep(0.60, 0.80, uv.y)) * smoothstep(0.18, 0.56, uv.x);
  float baseCocFar = clamp(smoothstep(0.32, 2.25, abs(tFar - focusDist)) * 9.2 + 5.4, 5.4, 14.8);
  float cocFarPx = mix(baseCocFar, max(3.6, baseCocFar * 0.62), chartBelt * 0.58) * resScale;

  // Bit-exact gutter-aligned receding coordinate grid
  vec2 gCoord = vec2((uvFar.x + uTime * 0.50) * 14.0, ((1.0 - uvFar.y) - 0.06) / (0.88 / 10.0));
  vec2 gFw = max(fwidth(gCoord), vec2(0.001));
  float nyqAtten = 1.0 - smoothstep(0.26, 0.60, max(gFw.x, gFw.y));
  vec2 gCellD = abs(fract(gCoord + 0.5) - 0.5);
  vec2 fineBlur = vec2(0.022) + gFw * 1.55;
  float fineLine = max(1.0 - smoothstep(0.003, fineBlur.x, gCellD.x), 1.0 - smoothstep(0.003, fineBlur.y, gCellD.y));

  vec2 mCoord = gCoord * 0.5;
  vec2 mFw = max(fwidth(mCoord), vec2(0.0005));
  vec2 mCellD = abs(fract(mCoord + 0.5) - 0.5);
  vec2 majBlur = vec2(0.013) + mFw * 1.65;
  float majLine = max(1.0 - smoothstep(0.002, majBlur.x, mCellD.x), 1.0 - smoothstep(0.002, majBlur.y, mCellD.y));

  float edgeAtten = smoothstep(0.0, 0.16, uvFar.x) * smoothstep(1.0, 0.78, uvFar.x)
                  * smoothstep(0.0, 0.14, uvFar.y) * smoothstep(1.0, 0.74, uvFar.y);
  float gridMask = nyqAtten * edgeAtten * mix(1.0, 0.42, copyCalm);

  vec3 farLayer = vec3(0.0);
  farLayer += vec3(0.002, 0.044, 0.032) * fineLine * 0.125 * gridMask;
  farLayer += vec3(0.005, 0.076, 0.056) * majLine * 0.165 * gridMask;

  // Channel R: Lush 7x10 Far Stock Quote Matrix (cool jade-emerald + bit-exact crisp warm champagne-gold cells!)
  // Resolution-scaled probe LOD prevents RGBA8 mip-quantization-to-zero clipping on dim rows at both 0.25x & 4K!
  float probeRLod = clamp(4.2 + log2(max(0.25, resScale)), 2.2, 4.2);
  float probeR = sampleCanvasClampedLod(uCanvasTex, uvFar, probeRLod).r;
  if (probeR > 0.0002) {
    float colF = mod(gCoord.x, 7.0);
    if (colF < 0.0) colF += 7.0;
    int cIdx = clamp(int(floor(colF)), 0, 6);
    int rIdx = clamp(int(floor(gCoord.y)), 0, 9);
    float isGold = float((GOLD_MASK[rIdx] >> cIdx) & 1);

    float cellSeed = hash12(vec2(float(cIdx) * 1.87 + 3.1, float(rIdx) * 2.41 + 4.9));
    float cellSpark = smoothstep(0.64, 0.96, cellSeed) * (0.78 + 0.22 * sin(uPhase + float(cIdx) * 1.3 - float(rIdx) * 0.85)) * chartBelt;
    float cellCocPx = mix(cocFarPx, max(2.4 * resScale, cocFarPx * 0.68), cellSpark);
    float rBokeh = sampleBokehChannel(uvFar, dFarDx, dFarDy, cellCocPx, 0);

    float depthFade = mix(0.46, 0.92, smoothstep(0.08, 0.86, uv.x)) * mix(1.0, 0.72, copyCalm);
    // Cool crisp jade-mint cells vs pure warm champagne-gold cells (spatially separated by gutters -> ZERO olive mud!)
    vec3 jadeBase = mix(vec3(0.008, 0.360, 0.240), vec3(0.036, 0.780, 0.530), smoothstep(0.18, 0.68, rBokeh));
    vec3 jadeTint = mix(jadeBase, vec3(0.180, 1.040, 0.740), cellSpark * 0.52);

    vec3 goldBase = mix(vec3(0.540, 0.360, 0.080), vec3(0.980, 0.690, 0.180), smoothstep(0.18, 0.68, rBokeh));
    vec3 goldTint = mix(goldBase, vec3(1.220, 0.900, 0.320), cellSpark * 0.50);

    vec3 matTint = mix(jadeTint, goldTint, isGold);
    vec3 haloTint = mix(vec3(0.004, 0.145, 0.100), vec3(0.175, 0.115, 0.024), isGold);
    float sparkGain = 1.0 + 0.30 * cellSpark;

    farLayer += matTint * pow(max(rBokeh, 0.0), 1.34) * depthFade * 0.66 * sparkGain;
    farLayer += haloTint * rBokeh * depthFade * 0.18 * sparkGain;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.40): 3RD RECEDING DEEP-TEAL BENCHMARK CURVE
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.40), nOblique, uOblique, vOblique, vec2(2.64, 1.78), -0.44, tBack);
  vec2 dBackDx = dFdx(uvBack);
  vec2 dBackDy = dFdy(uvBack);
  float pxStepYBack = max(length(vec2(dBackDx.y, dBackDy.y)), 0.00022);
  float pxStepXBack = max(length(vec2(dBackDx.x, dBackDy.x)), 0.00018);

  if (uvBack.x > 0.01 && uvBack.x < 0.99 && uvBack.y > 0.01 && uvBack.y < 0.99) {
    float epsB = 0.0024;
    float y3  = spline3Y(uvBack.x, uTime, uPhase);
    float y3p = spline3Y(uvBack.x + epsB, uTime, uPhase);
    float sl3 = (y3p - y3) / epsB;
    float slopePx3 = sl3 * (pxStepXBack / pxStepYBack);
    float dPx3 = (abs(uvBack.y - y3) / pxStepYBack) / sqrt(1.0 + slopePx3 * slopePx3);

    float core3 = 1.0 - smoothstep(1.2 * resScale, 5.0 * resScale, dPx3);
    float halo3 = 1.0 / (1.0 + pow(dPx3 / (10.2 * resScale), 2.0));
    float below3 = smoothstep(pxStepYBack * 2.5, -pxStepYBack * 2.5, uvBack.y - y3);
    float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 14.0) * smoothstep(0.02, 0.14, uvBack.y);
    float fade3 = (1.0 - copyCalm * 0.72) * mix(0.50, 0.88, smoothstep(0.10, 0.86, uv.x));

    farLayer += vec3(0.0010, 0.0280, 0.0270) * veil3 * 0.36 * fade3;
    farLayer += vec3(0.008, 0.215, 0.220) * halo3 * 0.18 * fade3;
    farLayer += vec3(0.045, 0.520, 0.510) * core3 * 0.36 * fade3;
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, 2x SPEED): DUAL-SERIES 28-NODE SPLINES + EMERALD AREA CURTAIN + DELTAS (Channel G)
  // Curve 1 = Cool Luminous Jade-Mint (#0FD488 -> #2CF5A5) | Curve 2 = Crisp Warm Champagne-Gold (#F5D07A -> #FFE4A0)
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(2.26, 1.54), -0.38, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  // Subtle edge-of-frame oblique tilt-DOF attenuation (razor-sharp focal wedge across center-to-mid-right!)
  float cocMidPx = smoothstep(0.48, 1.45, abs(tMid - focusDist)) * 4.5 * resScale;

  float pxStepY = max(length(vec2(dMidDx.y, dMidDy.y)), 0.00022);
  float pxStepX = max(length(vec2(dMidDx.x, dMidDy.x)), 0.00018);

  vec3 midLayer = vec3(0.0);

  if (uvMid.x > 0.01 && uvMid.x < 0.99 && uvMid.y > 0.01 && uvMid.y < 0.99) {
    float epsX = 0.0016;
    float y1  = spline1Y(uvMid.x, uTime, uPhase);
    float y1p = spline1Y(uvMid.x + epsX, uTime, uPhase);
    float sl1 = (y1p - y1) / epsX;
    float slopePx1 = sl1 * (pxStepX / pxStepY);
    float dPx1 = (abs(uvMid.y - y1) / pxStepY) / sqrt(1.0 + slopePx1 * slopePx1);

    float y2  = spline2Y(uvMid.x, uTime, uPhase);
    float y2p = spline2Y(uvMid.x + epsX, uTime, uPhase);
    float sl2 = (y2p - y2) / epsX;
    float slopePx2 = sl2 * (pxStepX / pxStepY);
    float dPx2 = (abs(uvMid.y - y2) / pxStepY) / sqrt(1.0 + slopePx2 * slopePx2);

    // Unidirectional luminous crest glides (1x/loop, phase-offset so Curve 1 & Curve 2 shimmer independently!)
    float glide1 = fract(uTime + 0.14);
    float dG1 = abs(uvMid.x - glide1);
    dG1 = min(dG1, 1.0 - dG1);
    float crestGlide1 = exp(-pow(dG1 / 0.14, 2.0));

    float glide2 = fract(uTime + 0.62);
    float dG2 = abs(uvMid.x - glide2);
    dG2 = min(dG2, 1.0 - dG2);
    float crestGlide2 = exp(-pow(dG2 / 0.14, 2.0));

    // Translucent cool jade-emerald vertical gradient area curtain beneath Curve 1
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    float dy1 = max(0.0, y1 - uvMid.y);
    float topBand1 = exp(-dy1 * 28.0);
    float curtain1 = exp(-dy1 * 10.0);
    vec3 curtainTint = mix(vec3(0.0009, 0.0320, 0.0225), vec3(0.0078, 0.1550, 0.1060), topBand1);
    float segF1 = uvMid.x * 28.0 + uTime * 28.0;
    float curtainSheen = 0.86 + 0.14 * sin(segF1 * PI * 0.5) + 0.24 * crestGlide1 * topBand1;
    midLayer += curtainTint * below1 * curtain1 * smoothstep(0.02, 0.12, uvMid.y) * curtainSheen * 0.72;

    // Delicate vertical reference drop-ticks every 4th major segment beneath Curve 1
    float majSegF = segF1 * 0.25;
    float segFrac = abs(fract(majSegF + 0.5) - 0.5);
    float tickDistPx = (segFrac / 7.0) / pxStepX;
    float tickLine = (1.0 - smoothstep(0.50, 1.55 + cocMidPx * 0.4, tickDistPx)) * below1 * exp(-dy1 * 8.2);
    midLayer += vec3(0.008, 0.140, 0.105) * tickLine * 0.25;

    // Jewel-crisp analytical 28-node splines with tight Lorentzian optical glow
    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = (1.0 - smoothstep(1.20 * resScale, (2.28 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
    float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.1 + cocMidPx * 1.0) * resScale), 2.0));
    float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.0 + cocMidPx * 1.3) * resScale), 2.0));

    float core2 = (1.0 - smoothstep(1.00 * resScale, (2.00 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
    float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.8 + cocMidPx * 0.9) * resScale), 2.0));
    float wide2 = 1.0 / (1.0 + pow(dPx2 / ((6.6 + cocMidPx * 1.1) * resScale), 2.0));

    // Curve 1 (Primary Hero Cool Jade-Mint #0FD488 -> #2CF5A5 + incandescent mint-white core!)
    vec3 jadeHalo = mix(vec3(0.024, 0.680, 0.430), vec3(0.110, 0.960, 0.650), crestGlide1 * 0.70);
    vec3 jadeCore = mix(vec3(0.460, 1.360, 1.040), vec3(0.760, 1.500, 1.240), crestGlide1 * 0.62);
    midLayer += vec3(0.005, 0.165, 0.115) * wide1 * (0.12 + 0.08 * crestGlide1);
    midLayer += jadeHalo * halo1 * (0.34 + 0.20 * crestGlide1);
    midLayer += jadeCore * core1 * (1.14 + 0.22 * crestGlide1);

    // Subtle dark-emerald separation moat immediately behind Curve 2 so champagne-gold NEVER muddies into olive over the green curtain!
    float goldSep = exp(-pow(dPx2 / ((7.5 + cocMidPx) * resScale), 2.0)) * 0.46;
    midLayer *= (1.0 - goldSep * (1.0 - core1 * 0.85));

    // Curve 2 (Secondary Macro Benchmark Warm Champagne-Gold #F5D07A -> #FFE4A0 + warm ivory core!)
    vec3 goldHalo = mix(vec3(0.920, 0.620, 0.140), vec3(1.180, 0.850, 0.260), crestGlide2 * 0.68);
    vec3 goldCore = mix(vec3(1.420, 1.160, 0.540), vec3(1.520, 1.340, 0.820), crestGlide2 * 0.60);
    midLayer += vec3(0.240, 0.145, 0.024) * wide2 * (0.11 + 0.07 * crestGlide2);
    midLayer += goldHalo * halo2 * (0.32 + 0.18 * crestGlide2);
    midLayer += goldCore * core2 * (1.08 + 0.20 * crestGlide2);

    // Crisp luminous jade-mint peak flares on major Curve 1 inflections (2-neighbor C1-tapered -> ZERO vertical seam!)
    float baseSeg1 = floor(segF1);
    for (int k = 0; k < 2; k++) {
      float segIdx = baseSeg1 + float(k);
      float winTaper = 1.0 - smoothstep(0.46, 0.90, abs(segF1 - segIdx));
      if (winTaper <= 0.001) continue;

      float nodeUMid = (segIdx - uTime * 28.0) / 28.0;
      float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
      float prevY1 = spline1Y(nodeUMid - (1.0 / 28.0), uTime, uPhase);
      float nextY1 = spline1Y(nodeUMid + (1.0 / 28.0), uTime, uPhase);
      float nodeProm = smoothstep(0.012, 0.034, abs(nodeY1 - 0.5 * (prevY1 + nextY1)));
      if (nodeProm > 0.05) {
        vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
        float rNode = length(dNode);
        float dNG = abs(nodeUMid - glide1);
        dNG = min(dNG, 1.0 - dNG);
        float nodePulse = (0.80 + 0.20 * sin(uPhase + segIdx * 1.35)) * nodeProm * (1.0 + 0.50 * exp(-pow(dNG / 0.14, 2.0)));
        float nCore = (1.0 - smoothstep(2.0 * resScale, (3.8 + cocMidPx * 0.8) * resScale, rNode)) / dofBlur1;
        float nHalo = (1.0 / (1.0 + pow(rNode / ((8.2 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode / (30.0 * resScale), 2.0)) * winTaper;
        float anamFlare = exp(-pow(dNode.y / (2.4 * resScale), 2.0)) * exp(-pow(dNode.x / (22.0 * resScale), 2.0)) * winTaper;
        midLayer += vec3(0.08, 0.88, 0.58) * nHalo * 0.34 * nodePulse;
        midLayer += vec3(0.16, 0.98, 0.68) * anamFlare * 0.24 * nodePulse;
        midLayer += vec3(0.84, 1.48, 1.24) * nCore * 1.04 * nodePulse;
      }
    }

    // Crisp warm champagne-gold jewel inflection beads on major Curve 2 peaks/troughs (2-neighbor C1-tapered -> ZERO seam!)
    float segF2 = uvMid.x * 28.0 + uTime * 28.0 + 4.0;
    float baseSeg2 = floor(segF2);
    for (int k2 = 0; k2 < 2; k2++) {
      float segIdx2 = baseSeg2 + float(k2);
      float winTaper2 = 1.0 - smoothstep(0.46, 0.90, abs(segF2 - segIdx2));
      if (winTaper2 <= 0.001) continue;

      float nodeUMid2 = (segIdx2 - 4.0 - uTime * 28.0) / 28.0;
      float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
      float prevY2 = spline2Y(nodeUMid2 - (1.0 / 28.0), uTime, uPhase);
      float nextY2 = spline2Y(nodeUMid2 + (1.0 / 28.0), uTime, uPhase);
      float nodeProm2 = smoothstep(0.012, 0.032, abs(nodeY2 - 0.5 * (prevY2 + nextY2)));
      if (nodeProm2 > 0.05) {
        vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
        float rNode2 = length(dNode2);
        float dNG2 = abs(nodeUMid2 - glide2);
        dNG2 = min(dNG2, 1.0 - dNG2);
        float nodePulse2 = (0.82 + 0.18 * sin(uPhase + segIdx2 * 1.25 + 1.4)) * nodeProm2 * (1.0 + 0.48 * exp(-pow(dNG2 / 0.14, 2.0)));
        float nCore2 = (1.0 - smoothstep(1.8 * resScale, (3.4 + cocMidPx * 0.8) * resScale, rNode2)) / dofBlur1;
        float nHalo2 = (1.0 / (1.0 + pow(rNode2 / ((7.2 + cocMidPx * 1.2) * resScale), 2.0))) * exp(-pow(rNode2 / (26.0 * resScale), 2.0)) * winTaper2;
        midLayer += vec3(1.06, 0.72, 0.18) * nHalo2 * 0.30 * nodePulse2;
        midLayer += vec3(1.50, 1.32, 0.84) * nCore2 * 0.96 * nodePulse2;
      }
    }
  }

  // Channel G: Optical Midground Emerald & Champagne-Gold Deltas + Tether Ticks
  float gSharp = 0.0;
  float gBloom1 = 0.0;
  float gBloom2 = 0.0;
  float probeGLod = clamp(3.6 + log2(max(0.25, resScale)), 1.8, 3.6);
  float probeGHi = sampleCanvasClampedLod(uCanvasTex, uvMid, probeGLod).g;
  if (probeGHi > 0.0002) {
    if (cocMidPx < 0.45) {
      gSharp = sampleCanvasClampedLod(uCanvasTex, uvMid, 0.0).g;
    } else {
      float probeG = sampleCanvasClampedLod(uCanvasTex, uvMid, min(probeGLod, 3.4)).g;
      gSharp = (probeG > 0.0004) ? sampleBokehChannel(uvMid, dMidDx, dMidDy, cocMidPx, 1) : 0.0;
    }
    gBloom1 = sampleCanvasClampedLod(uCanvasTex, uvMid, 2.5).g;
    gBloom2 = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.7).g;
  }

  if (gSharp > 0.002 || gBloom1 > 0.004 || gBloom2 > 0.004) {
    // Exact slot masks for the 4 warm champagne-gold hero deltas & tethers (100% disjoint from emerald deltas!)
    float goldMid = 0.0;
    goldMid = max(goldMid, goldMidSlotMask(uvMid,  0.0 / 28.0, -1.0, uTime, uPhase, 0.056));
    goldMid = max(goldMid, goldMidSlotMask(uvMid,  6.0 / 28.0, -1.0, uTime, uPhase, 0.056));
    goldMid = max(goldMid, goldMidSlotMask(uvMid, 13.0 / 28.0, +1.0, uTime, uPhase, 0.056));
    goldMid = max(goldMid, goldMidSlotMask(uvMid, 17.0 / 28.0, -1.0, uTime, uPhase, 0.056));

    vec3 jadeBloom2 = vec3(0.006, 0.300, 0.205);
    vec3 goldBloom2 = vec3(0.380, 0.230, 0.032);
    vec3 jadeBloom1 = vec3(0.036, 0.680, 0.460);
    vec3 goldBloom1 = vec3(0.820, 0.520, 0.095);

    midLayer += mix(jadeBloom2, goldBloom2, goldMid) * (gBloom2 * gBloom2) * 0.13;
    midLayer += mix(jadeBloom1, goldBloom1, goldMid) * (gBloom1 * gBloom1) * 0.18;

    float gPow = pow(max(gSharp, 0.0), 1.32);
    float tiltFocusAtten = mix(1.0, 0.84, smoothstep(0.65, 3.8, cocMidPx));
    vec3 jadeText = mix(vec3(0.08, 0.78, 0.56), vec3(0.66, 1.44, 1.16), smoothstep(0.52, 0.94, gSharp));
    vec3 goldText = mix(vec3(0.95, 0.64, 0.14), vec3(1.42, 1.08, 0.44), smoothstep(0.52, 0.94, gSharp));
    midLayer += mix(jadeText, goldText, goldMid) * gPow * 0.96 * tiltFocusAtten;
  }

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x SPEED): GIANT LOWER-LEFT JADE & FAR-RIGHT CHAMPAGNE-GOLD BOKEH + Z-OCCLUSION (Channel B)
  // Flat-top Nyquist-coupled VOGEL12 + lossless LOD-6.2 early-out + physical Z-occlusion over grid & matrix!
  // =========================================================================
  float yawNear = -0.15;
  vec3 nNear = normalize(vec3(sin(yawNear), 0.025, cos(yawNear)));
  vec3 uNear = normalize(cross(vec3(0.0, 1.0, 0.0), nNear));
  vec3 vNear = cross(nNear, uNear);

  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.86), nNear, uNear, vNear, vec2(1.42, 0.88), -0.16, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeBLod = clamp(5.8 + log2(max(0.25, resScale)), 3.8, 5.8);
  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, probeBLod).b;
  if (probeB > 0.0002) {
    float cocNearPx = clamp(40.0 + uv.x * 14.0, 38.0, 54.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    vec2 caShift = vec2(3.5 * resScale, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Clean spatial split: lower-left track (uvNear.x < 0.48) = cool jade-mint; far-right track (uvNear.x > 0.62) = warm champagne-gold!
    float fgGoldMix = smoothstep(0.48, 0.62, uvNear.x);

    vec3 fgJade = vec3(
      0.048 * mix(bBokeh, bShiftR, 0.35),
      1.180 * bBokeh,
      0.740 * mix(bBokeh, bShiftB, 0.35)
    );
    vec3 fgGold = vec3(
      1.320 * mix(bBokeh, bShiftR, 0.35),
      0.920 * bBokeh,
      0.240 * mix(bBokeh, bShiftB, 0.35)
    );

    vec3 fgCol = mix(fgJade, fgGold, fgGoldMix);
    vec3 fgHalo = mix(vec3(0.005, 0.240, 0.155), vec3(0.280, 0.185, 0.036), fgGoldMix);
    float sideBoost = mix(1.06, 0.98, fgGoldMix);

    fgEmit += fgCol * (0.44 + 0.56 * bBokeh) * 0.54 * sideBoost;
    fgEmit += fgHalo * probeB * 0.18 * sideBoost;
  }

  // True physical Z-depth occlusion: near-plane bokeh occludes far & mid; focal midground readouts gently separate from far matrix!
  float occMidText = smoothstep(0.06, 0.55, max(gSharp, gBloom1 * 0.75)) * 0.52;
  float occFar = clamp(smoothstep(0.04, 0.48, bBokeh) * 0.80 + occMidText, 0.0, 0.88);
  float occMid = smoothstep(0.08, 0.56, bBokeh) * 0.28;
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Velvety abyssal emerald cinema lens vignette framing periphery while keeping mid/lower-right luminous
  vec2 vc = (uv - vec2(0.56, 0.44)) * vec2(1.0, 1.15);
  float vig = 1.0 - 0.26 * dot(vc, vc) * 1.40;
  col *= clamp(vig, 0.54, 1.0);

  fragColor = vec4(emeraldGoldShoulderDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n39_05',
  filename: '3D parallax emerald gold floating stock numbers line chart DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_parallax_market_depth_3d',
  archetypeUsed: 'arch_parallax_market_depth_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
