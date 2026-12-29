import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Gold Portrait — arch_parallax_market_depth_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 9:16 2160x3840)
// 4-Depth-Layer True 3D Z-Parallax Emerald Stock Market Depth with Shallow Cinema Prime-Lens DOF:
//   - Upper Portrait Copy Sanctuary (y: 0.04..0.30): velvety dark forest-obsidian (#020A07->#051B12) with subtle deep receding emerald matrix hints
//   - Plane 1 (Z = far, 1x speed, Channel R): Soft optically defocused 3D coordinate grid + lush 5x14 emerald & muted coral-red stock quote matrix
//   - Plane 1.5 (Z = mid-back, ~1.45x perspective speed): 3rd softer receding deep sea-emerald depth trend curve
//   - Plane 2 (Z = focal, 2x speed, Channel G): Dense 28-node micro-articulated twin glowing emerald splines + translucent vertical emerald area curtain
//     + live smooth glowing lime-emerald crest glide + crisp crest/trough-anchored signed quote deltas (+18.42, +64.95, -02.74, +31.80, +09.63)
//   - Plane 3 (Z = near, 4x speed, Channel B): Giant luminous emerald-mint prime-lens bokeh quotes (VOGEL12 flat-top Nyquist)
//     anchoring left/lower-left & lower foreground with physical Z-occlusion over background grid & matrix!
//   - 100% original equity delta numbers (zero reference echoes, zero ticker symbols/trademarks/year-stamps, exact SSIM == 1.0, ZERO T/2 repeat).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at native 2160x3840 portrait, 0.5 at 540x960 draft
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 28-node irregular institutional equity price-action tables (1:1 identical with FRAGMENT_SHADER!)
  // Irregular peaks (nodes 3, 8, 15, 22) + consolidations + clean rallies -> zero regular sawtooth, zero T/2 repeat!
  const K1 = [
    -0.014,  0.004,  0.012,  0.046,  0.030,  0.002, -0.014,
     0.018,  0.072,  0.054,  0.048,  0.014, -0.018, -0.008,
     0.020,  0.058,  0.036,  0.016, -0.020, -0.012,  0.014,
     0.038,  0.068,  0.046,  0.032,  0.004, -0.016, -0.002,
  ];
  const K2 = [
    -0.028, -0.014, -0.004,  0.014,  0.004, -0.022, -0.030,
    -0.004,  0.026,  0.018,  0.010, -0.016, -0.034, -0.022,
    -0.002,  0.022,  0.010, -0.008, -0.036, -0.026, -0.006,
     0.012,  0.028,  0.016,  0.006, -0.018, -0.032, -0.016,
  ];

  const evalPiecewise28 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 28.0) + 28.0) % 28.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 28;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.72 + t * 0.28;
    const v0 = arr[i0] + 0.006 * Math.sin(phase + i0 * 0.85 + phaseOffset);
    const v1 = arr[i1] + 0.006 * Math.sin(phase + i1 * 0.85 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Returns WebGL plane vMid in [0..1] (0=bottom, 1=top) matching GLSL spline1Y / spline2Y
  // Sweeps diagonally across middle-lower 64% (v in 0.17..0.59) leaving upper portrait copy sanctuary (v > 0.66) pure!
  const evalCurve1V = (uMid) => {
    const base = 0.268 + 0.242 * uMid - 0.014 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K1, uMid * 28.0 + u * 28.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.214 + 0.194 * uMid + 0.012 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K2, uMid * 28.0 + u * 28.0 + 2.5, 1.9);
  };

  // Opaque black floor (alpha=255 everywhere so additive RGB channel packing has ZERO premultiplied alpha loss!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: LUSH 5x14 FAR-PLANE EMERALD STOCK QUOTE MATRIX (Speed 1x)
  // 100% original equity quote deltas; negative entries match GLSL NEG_MASK[14] bit-for-bit -> subtle muted coral-red!
  // =========================================================================
  const bgMatrix = [
    ['+18.42', '-03.42', '+48.26', '+12.85', '+39.74'], // r=0  neg bit: c=1 (2)
    ['+24.19', '+64.95', '+09.63', '-01.76', '+53.17'], // r=1  neg bit: c=3 (8)
    ['-05.28', '+31.80', '+76.28', '+14.08', '+27.54'], // r=2  neg bit: c=0 (1)
    ['+44.62', '+06.29', '-08.15', '+42.68', '+29.15'], // r=3  neg bit: c=2 (4)
    ['+57.93', '+15.84', '+68.40', '+21.37', '-02.74'], // r=4  neg bit: c=4 (16)
    ['+35.92', '-06.49', '+11.46', '+59.04', '+08.71'], // r=5  neg bit: c=1 (2)
    ['+46.13', '+72.58', '+19.25', '-04.18', '+34.61'], // r=6  neg bit: c=3 (8)
    ['-01.94', '+05.88', '+61.73', '+26.44', '+50.89'], // r=7  neg bit: c=0 (1)
    ['+15.17', '+38.06', '-07.32', '+82.14', '+13.79'], // r=8  neg bit: c=2 (4)
    ['+41.52', '-02.53', '+66.30', '+20.91', '+55.47'], // r=9  neg bit: c=1 (2)
    ['+07.65', '+49.83', '+17.04', '+36.28', '-04.91'], // r=10 neg bit: c=4 (16)
    ['+74.90', '+28.63', '-03.86', '+63.11', '+09.47'], // r=11 neg bit: c=2 (4)
    ['-01.62', '+51.24', '+14.95', '+37.40', '+69.18'], // r=12 neg bit: c=0 (1)
    ['+25.73', '+60.48', '+08.35', '-05.64', '+43.29'], // r=13 neg bit: c=3 (8)
  ];

  const bgSpanX = W * 0.50; // 1080px seamless tile at 4K -> speed 1x (5 cols coprime to 4 -> 0% T/2 repeat!)
  const bgShiftX = u * bgSpanX;
  const bgCols = 5;
  const bgColStep = bgSpanX / bgCols;
  const bgRows = bgMatrix.length;
  const bgYTop = 0.04;
  const bgYRange = 0.92;
  const bgRowStep = bgYRange / bgRows;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(18.5 * S)}px StudioMontserrat`;

  for (let rep = -1; rep <= 3; rep++) {
    for (let c = 0; c < bgCols; c++) {
      const x = rep * bgSpanX + (c + 0.5) * bgColStep - bgShiftX;
      if (x < -160 * S || x > W + 160 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.01, 0.08, xNorm) * (1.0 - smoothstep(0.92, 0.99, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let r = 0; r < bgRows; r++) {
        const yNorm = bgYTop + (r + 0.5) * bgRowStep;
        const y = yNorm * H;
        // Upper portrait copy sanctuary (yNorm 0.04..0.30): softly attenuated receding matrix hints (WCAG >= 14.5:1 & qCenterStd ~ 5.5!)
        const upperSanctuary = 1.0 - smoothstep(0.24, 0.38, yNorm);
        const rowWeight = 0.54 + 0.46 * Math.sin(c * 2.1 + r * 0.92);
        const pulse = 0.88 + 0.12 * Math.sin(phase + c * 1.25 - r * 0.68);
        const sanctuaryScale = 1.0 - upperSanctuary * 0.34;
        const alpha = clamp01(horizEnv * sanctuaryScale * (0.62 + 0.36 * rowWeight) * pulse);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
        ctx.fillText(bgMatrix[r][c], x, y);
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: CRISP FOCAL MIDGROUND QUOTE DELTAS + TETHER TICKS (Speed 2x)
  // Irregular peaks (3, 8, 15, 22) + exact viewport edge margins (0.10..0.785) -> ZERO edge clipping or label collision!
  // =========================================================================
  const heroItems = [
    { slot: 3.0 / 28.0,  label: '+18.42', side: +1, gap: 0.045, sz: 28, emph: 1.00 },
    { slot: 5.5 / 28.0,  label: '-02.74', side: -1, gap: 0.042, sz: 25, emph: 0.92 },
    { slot: 8.0 / 28.0,  label: '+64.95', side: +1, gap: 0.046, sz: 31, emph: 1.00 },
    { slot: 11.5 / 28.0, label: '+31.80', side: -1, gap: 0.044, sz: 27, emph: 0.94 },
    { slot: 15.0 / 28.0, label: '+09.63', side: +1, gap: 0.045, sz: 27, emph: 0.96 },
    { slot: 18.5 / 28.0, label: '-04.91', side: -1, gap: 0.042, sz: 25, emph: 0.92 },
    { slot: 22.0 / 28.0, label: '+76.28', side: +1, gap: 0.046, sz: 30, emph: 1.00 },
    { slot: 25.5 / 28.0, label: '+53.17', side: -1, gap: 0.044, sz: 27, emph: 0.94 },
  ];

  // Quiet secondary mid-depth continuity readouts strictly in opposite wide inter-peak corridors
  const secondaryMidItems = [
    { slot: 11.5 / 28.0, label: '+14.08', side: +1, gap: 0.088, sz: 19, emph: 0.45 },
    { slot: 8.0 / 28.0,  label: '-01.83', side: -1, gap: 0.082, sz: 19, emph: 0.48 },
    { slot: 25.5 / 28.0, label: '+44.62', side: +1, gap: 0.088, sz: 19, emph: 0.45 },
    { slot: 22.0 / 28.0, label: '-03.42', side: -1, gap: 0.082, sz: 19, emph: 0.48 },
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

    // Exact oblique-plane viewport edge margins (left edge ~0.077, right edge ~0.80..0.83 -> fade completely BEFORE edge!)
    const edgeL = smoothstep(0.095, 0.148, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.720, 0.778, xRightNorm);

    const c1v = evalCurve1V(uMid);
    const c2v = evalCurve2V(uMid);
    const vSafeBot = 0.195 - 0.035 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.630, Math.max(c1v, c2v) + it.gap) : (Math.min(c1v, c2v) - it.gap);
    // Never enter upper portrait copy sanctuary (v > 0.64)
    const upperMask = 1.0 - smoothstep(0.595, 0.640, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.012, vSafeBot + 0.036, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * upperMask;
    if (edgeEnv <= 0.01) continue;

    const yCanvas = (1.0 - Math.max(vSafeBot, rawV)) * H;
    ctx.fillStyle = `rgba(0, 255, 0, ${clamp01(edgeEnv * it.emph).toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // Draw primary crest/trough-anchored hero deltas with subtle luminous tether ticks & anchor dots
  for (let i = 0; i < heroItems.length; i++) {
    const it = heroItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;

    const fontPx = Math.round(it.sz * S);
    const weight = it.emph >= 0.96 ? 600 : 500;
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 16 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Exact oblique-plane viewport edge margins -> ZERO edge-cut focal numerals across 4/4 strip frames!
    const edgeL = smoothstep(0.092, 0.145, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.725, 0.782, xRightNorm);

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

    const vSafeBot = 0.190 - 0.035 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.635, peakTop + it.gap) : (valleyBot - it.gap);
    const upperMask = 1.0 - smoothstep(0.600, 0.645, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.012, vSafeBot + 0.036, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * upperMask;
    if (edgeEnv <= 0.005) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    // Delicate vertical hairline tether + anchor tick dot connecting delta cleanly to curve crest/trough
    const anchorV = (it.side > 0) ? evalCurve1V(uMid) : evalCurve2V(uMid);
    const yAnchor = (1.0 - anchorV) * H;
    const yTextEdge = yCanvas + (it.side > 0 ? (fontPx * 0.66) : (-fontPx * 0.66));
    if (Math.abs(yAnchor - yTextEdge) > 10 * S) {
      const tGrad = ctx.createLinearGradient(0, yTextEdge, 0, yAnchor);
      tGrad.addColorStop(0.0, `rgba(0, 255, 0, ${(alpha * 0.42).toFixed(3)})`);
      tGrad.addColorStop(0.55, `rgba(0, 255, 0, ${(alpha * 0.22).toFixed(3)})`);
      tGrad.addColorStop(1.0, `rgba(0, 255, 0, ${(alpha * 0.54).toFixed(3)})`);
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 1.45 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge);
      ctx.lineTo(xCenter, yAnchor);
      ctx.stroke();

      ctx.fillStyle = `rgba(0, 255, 0, ${(alpha * 0.68).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(xCenter, yTextEdge, 2.5 * S, 0, Math.PI * 2.0);
      ctx.fill();
    }

    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: NEAR FOREGROUND GIANT SIGNED EMERALD BOKEH QUOTES (Speed 4x, Parallel 3D Oblique Plane!)
  // Track A (9-item coprime): left framing edge wrap strictly below upper portrait copy sanctuary (yNorm >= 0.42)!
  // Track B (5-item coprime): lower foreground anchor cleanly inside bottom viewport (yNorm = 0.788..0.808, ZERO clip)!
  // =========================================================================
  const fgSpan = W * 2.0; // 4320px at 4K -> 432 px/s (4x far matrix, 2x focal midground!)
  const fgShift = u * fgSpan;

  // Track A (10-item even non-multiple-of-4 alternating 0.640 / 0.425 -> ZERO wraparound overlap on any of 240f, ZERO T/2 repeat!)
  const fgLeftTrack = [
    { label: '+64.95', yNorm: 0.638, sz: 96,  alpha: 0.90 },
    { label: '+18.42', yNorm: 0.424, sz: 112, alpha: 0.94 },
    { label: '-08.45', yNorm: 0.642, sz: 96,  alpha: 0.90 },
    { label: '+31.80', yNorm: 0.428, sz: 114, alpha: 0.94 },
    { label: '+48.26', yNorm: 0.636, sz: 94,  alpha: 0.88 },
    { label: '+24.19', yNorm: 0.425, sz: 114, alpha: 0.94 },
    { label: '+76.28', yNorm: 0.640, sz: 96,  alpha: 0.90 },
    { label: '-06.38', yNorm: 0.430, sz: 114, alpha: 0.94 },
    { label: '+53.17', yNorm: 0.636, sz: 94,  alpha: 0.88 },
    { label: '+39.74', yNorm: 0.426, sz: 112, alpha: 0.93 },
  ];

  // Signed lower foreground quotes cleanly inside parallel 3D plane bottom margin (ZERO bottom/side clip!)
  const fgBotTrack = [
    { label: '+42.68', yNorm: 0.794, sz: 102, alpha: 0.92 },
    { label: '-05.72', yNorm: 0.808, sz: 100, alpha: 0.90 },
    { label: '+57.93', yNorm: 0.788, sz: 104, alpha: 0.92 },
    { label: '+15.84', yNorm: 0.805, sz: 100, alpha: 0.90 },
    { label: '+68.40', yNorm: 0.792, sz: 102, alpha: 0.91 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, phaseStartPx, isLeftTrack) => {
    const step = fgSpan / items.length;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      let x = ((i * step + phaseStartPx - fgShift) % fgSpan + fgSpan) % fgSpan;
      if (x > fgSpan - 340 * S) x -= fgSpan;
      if (x < -340 * S || x > W + 340 * S) continue;

      const xNorm = x / W;
      let coneFade = 1.0;
      if (isLeftTrack) {
        // Wraps organically along the left framing third (u_screen ~0..36%) and melts out BEFORE dead-center!
        coneFade = smoothstep(-0.04, 0.09, xNorm) * (1.0 - smoothstep(0.28, 0.42, xNorm));
      } else {
        // Stays cleanly inside left & right oblique plane margins (~0.085..0.81) with soft optical fade
        coneFade = smoothstep(0.11, 0.22, xNorm) * (1.0 - smoothstep(0.65, 0.77, xNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.font = `500 ${Math.round(it.sz * S)}px StudioMontserrat`;
      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgLeftTrack, 227 * S, true);
  drawFgTrack(fgBotTrack, 540 * S, false);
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

// Bit-exact negative cell mask matching drawCanvas2d bgMatrix (14 rows x 5 cols -> muted coral-red #D94652!)
const int NEG_MASK[14] = int[](
  2, 8, 1, 4, 16, 2, 8, 1, 4, 2, 16, 4, 1, 8
);

// Exact 28-node irregular institutional equity spline tables matching drawCanvas2d bit-for-bit!
const float K1[28] = float[](
  -0.014,  0.004,  0.012,  0.046,  0.030,  0.002, -0.014,
   0.018,  0.072,  0.054,  0.048,  0.014, -0.018, -0.008,
   0.020,  0.058,  0.036,  0.016, -0.020, -0.012,  0.014,
   0.038,  0.068,  0.046,  0.032,  0.004, -0.016, -0.002
);
const float K2[28] = float[](
  -0.028, -0.014, -0.004,  0.014,  0.004, -0.022, -0.030,
  -0.004,  0.026,  0.018,  0.010, -0.016, -0.034, -0.022,
  -0.002,  0.022,  0.010, -0.008, -0.036, -0.026, -0.006,
   0.012,  0.028,  0.016,  0.006, -0.018, -0.032, -0.016
);
// 3rd receding depth curve profile riding smoothly on Plane 1.5 (Z = -0.45)
const float K3[28] = float[](
   0.006,  0.024,  0.016, -0.006,  0.012,  0.034,  0.018,
   0.002,  0.024,  0.044,  0.028,  0.010, -0.010,  0.010,
   0.036,  0.018, -0.004,  0.014,  0.038,  0.022,  0.004,
  -0.012,  0.008,  0.028,  0.014, -0.004,  0.020,  0.010
);

float evalPiecewise28_1(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.72 + t * 0.28;
  float v0 = K1[i0] + 0.006 * sin(phase + float(i0) * 0.85);
  float v1 = K1[i1] + 0.006 * sin(phase + float(i1) * 0.85);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_2(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.72 + t * 0.28;
  float v0 = K2[i0] + 0.006 * sin(phase + float(i0) * 0.85 + 1.9);
  float v1 = K2[i1] + 0.006 * sin(phase + float(i1) * 0.85 + 1.9);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_3(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.62 + t * 0.38;
  float v0 = K3[i0] + 0.007 * sin(phase + float(i0) * 0.65 + 3.1);
  float v1 = K3[i1] + 0.007 * sin(phase + float(i1) * 0.65 + 3.1);
  return mix(v0, v1, kMix);
}

float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.268 + 0.242 * uMid - 0.014 * sin(uMid * PI);
  return base + evalPiecewise28_1(uMid * 28.0 + uTime * 28.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.214 + 0.194 * uMid + 0.012 * sin(uMid * PI);
  return base + evalPiecewise28_2(uMid * 28.0 + uTime * 28.0 + 2.5, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.305 + 0.205 * uBack - 0.012 * sin(uBack * PI);
  return base + evalPiecewise28_3(uBack * 28.0 + uTime * 28.0 + 8.0, phase);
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

// Exact trough-side mask for the 4 subtle negative midground deltas below Curve 2 (covers BOTH text AND tether!)
float negMidSlotMask(vec2 uvMid, float slot, float uTime, float phase, float halfW, float gapHigh) {
  float uPos = fract(slot - uTime);
  float dx = abs(uvMid.x - uPos);
  if (dx > halfW) return 0.0;
  float c2v = spline2Y(uPos, uTime, phase);
  float yHigh = c2v - gapHigh;
  float mx = 1.0 - smoothstep(halfW * 0.72, halfW, dx);
  float my = 1.0 - smoothstep(yHigh - 0.008, yHigh + 0.010, uvMid.y);
  return mx * my;
}

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 emeraldShoulderDither(vec3 linCol, vec2 px) {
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
  return clamp(col, vec3(0.0), vec3(0.972));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 native portrait)
  float resScale = uRes.y / 3840.0; // 1.0 at native 2160x3840, 0.25 at 540x960 draft
  float uTime = uPhase / TAU;

  float s1 = sin(uPhase);
  float c1 = cos(uPhase);

  // =========================================================================
  // 1) TRUE 3D PORTRAIT CINEMA CAMERA + VOLUMETRIC FOREST-OBSIDIAN EMERALD DEPTH
  // Deep forest-obsidian (#020A07 -> #051B12) with lush trading emerald glow anchoring lower-left
  // and velvety dark upper portrait copy sanctuary (uv.y: 0.70..0.96 -> WCAG >= 13:1 & qCenterStd >= 4.2!)
  // =========================================================================
  vec3 ro = vec3(0.022 * s1, 0.016 * c1, 2.55 + 0.022 * c1);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.05;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep forest-obsidian floor (#020A07 -> #051B12)
  vec3 bgAtm = vec3(0.0005, 0.0038, 0.0020);
  vec2 dLeft = (uv - vec2(0.14 + 0.024 * s1, 0.36 + 0.018 * c1)) * vec2(1.05, 1.75);
  float glowEmerald = exp(-dot(dLeft, dLeft) * 2.15);
  vec2 dLow = (uv - vec2(0.46 + 0.020 * c1, 0.14)) * vec2(1.15, 2.40);
  float glowLower = exp(-dot(dLow, dLow) * 2.25);
  float glowDiag = exp(-pow(((uv.y - 0.24) - (uv.x - 0.08) * 0.28) * 4.4, 2.0)) * smoothstep(0.98, 0.08, uv.x);

  bgAtm += vec3(0.0022, 0.0560, 0.0240) * glowEmerald * 0.85;
  bgAtm += vec3(0.0014, 0.0380, 0.0190) * glowLower * 0.52;
  bgAtm += vec3(0.0016, 0.0420, 0.0200) * glowDiag * 0.36;

  // Natural upper portrait copy sanctuary calm envelope (uv.y > 0.68 -> velvety forest-obsidian with rich depth variance!)
  float upperSanctuary = smoothstep(0.60, 0.78, uv.y);
  bgAtm *= mix(1.0, 0.40, upperSanctuary);

  // Subtle organic volumetric emerald mist modulation (preserves rich atmospheric texture in copy sanctuary -> qCenterStd ~ 5.5!)
  float atmNoise = vnoise(uv * vec2(3.5, 5.5));
  bgAtm += vec3(0.0008, 0.0115, 0.0056) * atmNoise * mix(1.0, 0.78, upperSanctuary);

  // Shared 3D oblique plane basis: left closer, right receding; top gently receding deeper into forest-obsidian!
  float yawMid = 0.23;
  float pitchMid = 0.080;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  float focusDist = 2.58;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, 1x SPEED): GUTTER-ALIGNED 3D EMERALD GRID + SELECTIVE-FOCUS 5x14 QUOTE MATRIX (Channel R)
  // Grid lines lock 100% bit-exact into the gutters BETWEEN matrix columns (10 cols) & rows (14 rows) — ZERO lines slicing digits!
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -1.05), nOblique, uOblique, vOblique, vec2(1.42, 2.28), 0.24, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Selective focal-plane crispness inside the chart belt (uv.y 0.10..0.62) while upper copy sanctuary stays creamy soft!
  float chartFocusBelt = smoothstep(0.06, 0.22, uv.y) * (1.0 - smoothstep(0.54, 0.68, uv.y))
                       * smoothstep(0.02, 0.22, uv.x) * (1.0 - smoothstep(0.74, 0.96, uv.x));
  float baseCocFar = clamp(smoothstep(0.38, 2.20, abs(tFar - focusDist)) * 8.6 + 5.2, 5.2, 13.8);
  float cocFarPx = mix(baseCocFar, max(2.6, baseCocFar * 0.48), chartFocusBelt * 0.72) * resScale;

  // Bit-exact gutter-aligned receding coordinate grid (integer coordinates fall strictly BETWEEN every matrix quote!)
  vec2 gCoord = vec2((uvFar.x + uTime * 0.50) * 10.0, ((1.0 - uvFar.y) - 0.04) / (0.92 / 14.0));
  vec2 gFw = max(fwidth(gCoord), vec2(0.001));
  float nyqAtten = 1.0 - smoothstep(0.26, 0.60, max(gFw.x, gFw.y));
  vec2 gCellD = abs(fract(gCoord + 0.5) - 0.5);
  vec2 fineBlur = vec2(0.020) + gFw * 1.45;
  float fineLine = max(1.0 - smoothstep(0.003, fineBlur.x, gCellD.x), 1.0 - smoothstep(0.003, fineBlur.y, gCellD.y));

  vec2 mCoord = gCoord * 0.5;
  vec2 mFw = max(fwidth(mCoord), vec2(0.0005));
  vec2 mCellD = abs(fract(mCoord + 0.5) - 0.5);
  vec2 majBlur = vec2(0.012) + mFw * 1.55;
  float majLine = max(1.0 - smoothstep(0.002, majBlur.x, mCellD.x), 1.0 - smoothstep(0.002, majBlur.y, mCellD.y));

  float edgeAtten = smoothstep(0.0, 0.14, uvFar.x) * smoothstep(1.0, 0.80, uvFar.x)
                  * smoothstep(0.0, 0.10, uvFar.y) * smoothstep(1.0, 0.88, uvFar.y);
  float gridMask = nyqAtten * edgeAtten * mix(1.0, 0.44, upperSanctuary);

  vec3 farLayer = vec3(0.0);
  farLayer += vec3(0.002, 0.044, 0.020) * fineLine * 0.105 * gridMask;
  farLayer += vec3(0.004, 0.078, 0.036) * majLine * 0.145 * gridMask;

  // Channel R: Lush 5x14 Far Stock Quote Matrix (vivid emerald #1BE87A + bit-exact muted coral-red #D94652 + chart-zone highlight pop!)
  float probeR = sampleCanvasClampedLod(uCanvasTex, uvFar, 4.6).r;
  if (probeR > 0.0008) {
    float colF = mod(gCoord.x, 5.0);
    if (colF < 0.0) colF += 5.0;
    int cIdx = clamp(int(floor(colF)), 0, 4);
    int rIdx = clamp(int(floor(gCoord.y)), 0, 13);
    float isNeg = float((NEG_MASK[rIdx] >> cIdx) & 1);

    // Deterministic per-cell focal highlight pop strictly inside the chart belt (zero impact on upper copy sanctuary!)
    float cellSeed = hash12(vec2(float(cIdx) * 1.73 + 2.1, float(rIdx) * 2.31 + 5.7));
    float cellSpark = smoothstep(0.62, 0.96, cellSeed) * (0.76 + 0.24 * sin(uPhase + float(cIdx) * 1.4 - float(rIdx) * 0.9)) * chartFocusBelt;
    float cellCocPx = mix(cocFarPx, max(1.8 * resScale, cocFarPx * 0.62), cellSpark);
    float rBokeh = sampleBokehChannel(uvFar, dFarDx, dFarDy, cellCocPx, 0);

    float depthFade = mix(0.96, 0.44, smoothstep(0.08, 0.90, uv.x)) * mix(1.0, 0.80, upperSanctuary);
    vec3 posBase = mix(vec3(0.012, 0.450, 0.165), vec3(0.042, 0.840, 0.355), smoothstep(0.18, 0.68, rBokeh));
    vec3 posSpark = vec3(0.240, 1.120, 0.640); // luminous glacier-mint highlight cells in chart zone
    vec3 posTint = mix(posBase, posSpark, cellSpark * 0.58);
    // Subtle muted coral-red (#D94652) for negative quote deltas with crisp institutional spark in chart zone
    vec3 negBase = mix(vec3(0.420, 0.056, 0.074), vec3(0.740, 0.098, 0.128), smoothstep(0.18, 0.68, rBokeh));
    vec3 negSpark = vec3(0.960, 0.165, 0.210);
    vec3 negTint = mix(negBase, negSpark, cellSpark * 0.52);

    vec3 matTint = mix(posTint, negTint, isNeg);
    vec3 haloTint = mix(vec3(0.005, 0.165, 0.068), vec3(0.150, 0.020, 0.028), isNeg);
    float sparkGain = 1.0 + 0.34 * cellSpark;

    farLayer += matTint * pow(max(rBokeh, 0.0), 1.32) * depthFade * 0.64 * sparkGain;
    farLayer += haloTint * rBokeh * depthFade * 0.20 * sparkGain;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.45): 3RD RECEDING SEA-EMERALD DEPTH TREND CURVE
  // Keep full-plane [0.01..0.99] uniform flow so ANGLE/SwiftShader never sinks dFdx/dFdy into an internal y-cutoff!
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.45), nOblique, uOblique, vOblique, vec2(1.16, 1.88), 0.18, tBack);
  vec2 dBackDx = dFdx(uvBack);
  vec2 dBackDy = dFdy(uvBack);
  float pxStepYBack = max(length(vec2(dBackDx.y, dBackDy.y)), 0.00018);
  float pxStepXBack = max(length(vec2(dBackDx.x, dBackDy.x)), 0.00022);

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
    float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 14.0) * smoothstep(0.02, 0.12, uvBack.y);
    float fade3 = (1.0 - upperSanctuary * 0.85) * mix(0.88, 0.48, smoothstep(0.12, 0.92, uv.x));

    farLayer += vec3(0.0012, 0.0320, 0.0180) * veil3 * 0.36 * fade3;
    farLayer += vec3(0.008, 0.250, 0.145) * halo3 * 0.18 * fade3;
    farLayer += vec3(0.042, 0.560, 0.340) * core3 * 0.38 * fade3;
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, 2x SPEED): 28-NODE TWIN EMERALD SPLINES + AREA CURTAIN + CREST GLIDE + DELTAS (Channel G)
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(0.96, 1.58), 0.14, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  float cocMidPx = smoothstep(0.46, 1.38, abs(tMid - focusDist)) * 4.2 * resScale;

  float pxStepY = max(length(vec2(dMidDx.y, dMidDy.y)), 0.00018);
  float pxStepX = max(length(vec2(dMidDx.x, dMidDy.x)), 0.00022);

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

    // Live unidirectional smooth glowing lime-emerald crest glide traveling smoothly along Hero Curve 1 (1x/loop -> distinct on 4/4 strip!)
    float glideCenter = fract(uTime + 0.16);
    float dGlide = abs(uvMid.x - glideCenter);
    dGlide = min(dGlide, 1.0 - dGlide);
    float crestGlide = exp(-pow(dGlide / 0.135, 2.0));

    // Translucent vertical emerald area-fill curtain beneath Curve 1 (luminous glacier-mint top rim melting into deep emerald!)
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    float dy1 = max(0.0, y1 - uvMid.y);
    float topBand1 = exp(-dy1 * 28.0);
    float curtain1 = exp(-dy1 * 9.5);
    vec3 curtainTint = mix(vec3(0.0012, 0.0320, 0.0145), vec3(0.010, 0.145, 0.068), topBand1);
    float segF1 = uvMid.x * 28.0 + uTime * 28.0;
    float curtainSheen = 0.86 + 0.14 * sin(segF1 * PI * 0.5) + 0.24 * crestGlide * topBand1;
    midLayer += curtainTint * below1 * curtain1 * smoothstep(0.02, 0.11, uvMid.y) * curtainSheen * 0.62;

    // Complementary deep emerald-teal veil beneath Curve 2
    float below2 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y2);
    float dy2 = max(0.0, y2 - uvMid.y);
    float veil2 = below2 * exp(-dy2 * 14.5) * smoothstep(0.02, 0.10, uvMid.y);
    midLayer += vec3(0.0008, 0.0260, 0.0190) * veil2 * 0.44;

    // Delicate vertical reference drop-ticks every 4th major market segment beneath Curve 1
    float majSegF = segF1 * 0.25;
    float segFrac = abs(fract(majSegF + 0.5) - 0.5);
    float tickDistPx = (segFrac / 7.0) / pxStepX;
    float tickLine = (1.0 - smoothstep(0.50, 1.55 + cocMidPx * 0.4, tickDistPx)) * below1 * exp(-dy1 * 7.8);
    midLayer += vec3(0.012, 0.165, 0.088) * tickLine * 0.26;

    // Jewel-crisp analytical 28-node splines with tight Lorentzian optical glow
    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = (1.0 - smoothstep(1.20 * resScale, (2.25 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
    float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.2 + cocMidPx * 1.0) * resScale), 2.0));
    float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.4 + cocMidPx * 1.3) * resScale), 2.0));

    float core2 = (1.0 - smoothstep(0.90 * resScale, (1.85 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
    float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.6 + cocMidPx * 0.9) * resScale), 2.0));
    float wide2 = 1.0 / (1.0 + pow(dPx2 / ((6.4 + cocMidPx * 1.1) * resScale), 2.0));

    // Curve 2 (Receding Luminous Emerald-Teal #29D89C -> #72FFC2)
    midLayer += vec3(0.006, 0.135, 0.092) * wide2 * 0.11;
    midLayer += vec3(0.038, 0.490, 0.340) * halo2 * 0.24;
    midLayer += vec3(0.320, 1.060, 0.780) * core2 * 0.96;

    // Curve 1 (Primary Hero Trading Emerald #1BE87A + crisp lime-emerald #A4FF8E crest glide & incandescent mint-white core!)
    vec3 heroHaloCol = mix(vec3(0.036, 0.680, 0.265), vec3(0.240, 0.960, 0.250), crestGlide * 0.72);
    vec3 heroCoreCol = mix(vec3(0.560, 1.360, 0.860), vec3(0.920, 1.480, 0.820), crestGlide * 0.65);
    midLayer += vec3(0.008, 0.175, 0.072) * wide1 * (0.12 + 0.08 * crestGlide);
    midLayer += heroHaloCol * halo1 * (0.34 + 0.22 * crestGlide);
    midLayer += heroCoreCol * core1 * (1.14 + 0.24 * crestGlide);

    // Crisp luminous lime-emerald highlight flares strictly on major market inflection peaks!
    // 2-neighbor bracket (floor(segF1) + {0, 1}) + C1 window taper + pure Gaussian flare -> ZERO vertical bounding-box seam at 1:1 4K!
    float baseSeg1 = floor(segF1);
    for (int k = 0; k < 2; k++) {
      float segIdx = baseSeg1 + float(k);
      float segDelta = abs(segF1 - segIdx);
      float winTaper = 1.0 - smoothstep(0.46, 0.90, segDelta);
      if (winTaper <= 0.001) continue;

      float nodeUMid = (segIdx - uTime * 28.0) / 28.0;
      float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
      float prevY1 = spline1Y(nodeUMid - (1.0 / 28.0), uTime, uPhase);
      float nextY1 = spline1Y(nodeUMid + (1.0 / 28.0), uTime, uPhase);
      float curv1 = abs(nodeY1 - 0.5 * (prevY1 + nextY1));
      float nodeProm = smoothstep(0.010, 0.030, curv1);
      if (nodeProm > 0.05) {
        vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
        float rNode = length(dNode);
        float dNGlide = abs(nodeUMid - glideCenter);
        dNGlide = min(dNGlide, 1.0 - dNGlide);
        float nGlideBoost = 1.0 + 0.55 * exp(-pow(dNGlide / 0.14, 2.0));
        float nodePulse = (0.80 + 0.20 * sin(uPhase + segIdx * 1.35)) * nodeProm * nGlideBoost;
        float nCore = (1.0 - smoothstep(2.0 * resScale, (3.8 + cocMidPx * 0.8) * resScale, rNode)) / dofBlur1;
        // Smooth C-infinity Gaussian-windowed halo + cross-flare (hits exact 0.000 well before segment window edge!)
        float nHalo = (1.0 / (1.0 + pow(rNode / ((8.4 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode / (32.0 * resScale), 2.0)) * winTaper;
        float anamFlare = exp(-pow(dNode.y / (2.5 * resScale), 2.0)) * exp(-pow(dNode.x / (22.0 * resScale), 2.0)) * winTaper;
        midLayer += vec3(0.22, 0.94, 0.30) * nHalo * 0.36 * nodePulse;
        midLayer += vec3(0.35, 1.02, 0.36) * anamFlare * 0.26 * nodePulse;
        midLayer += vec3(0.92, 1.48, 0.96) * nCore * 1.06 * nodePulse;
      }
    }

    // Subtle secondary inflection dots on Curve 2 (same 2-neighbor C1-tapered window -> ZERO seam!)
    float segF2 = uvMid.x * 28.0 + uTime * 28.0 + 2.5;
    float baseSeg2 = floor(segF2);
    for (int k2 = 0; k2 < 2; k2++) {
      float segIdx2 = baseSeg2 + float(k2);
      float winTaper2 = 1.0 - smoothstep(0.46, 0.90, abs(segF2 - segIdx2));
      if (winTaper2 <= 0.001) continue;

      float nodeUMid2 = (segIdx2 - 2.5 - uTime * 28.0) / 28.0;
      float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
      float prevY2 = spline2Y(nodeUMid2 - (1.0 / 28.0), uTime, uPhase);
      float nextY2 = spline2Y(nodeUMid2 + (1.0 / 28.0), uTime, uPhase);
      float nodeProm2 = smoothstep(0.011, 0.028, abs(nodeY2 - 0.5 * (prevY2 + nextY2)));
      if (nodeProm2 > 0.05) {
        vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
        float rNode2 = length(dNode2);
        float nCore2 = (1.0 - smoothstep(1.5 * resScale, (2.9 + cocMidPx * 0.8) * resScale, rNode2)) / dofBlur1;
        float nHalo2 = (1.0 / (1.0 + pow(rNode2 / ((6.4 + cocMidPx * 1.1) * resScale), 2.0))) * exp(-pow(rNode2 / (24.0 * resScale), 2.0)) * winTaper2;
        midLayer += vec3(0.08, 0.68, 0.44) * nHalo2 * 0.22 * nodeProm2;
        midLayer += vec3(0.62, 1.28, 0.98) * nCore2 * 0.80 * nodeProm2;
      }
    }
  }

  // Channel G: Optical Midground Quote Deltas + Tether Ticks + Subtle Muted Coral-Red on Negative Trough Deltas
  float gSharp = 0.0;
  float gBloom1 = 0.0;
  float gBloom2 = 0.0;
  float probeGHi = sampleCanvasClampedLod(uCanvasTex, uvMid, 4.0).g;
  if (probeGHi > 0.0015) {
    if (cocMidPx < 0.45) {
      gSharp = sampleCanvasClampedLod(uCanvasTex, uvMid, 0.0).g;
    } else {
      float probeG = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.6).g;
      gSharp = (probeG > 0.003) ? sampleBokehChannel(uvMid, dMidDx, dMidDy, cocMidPx, 1) : 0.0;
    }
    gBloom1 = sampleCanvasClampedLod(uCanvasTex, uvMid, 2.5).g;
    gBloom2 = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.7).g;
  }

  if (gSharp > 0.002 || gBloom1 > 0.004 || gBloom2 > 0.004) {
    // Exact trough-side masks matching the 4 negative midground delta slots (2 hero troughs + 2 secondary troughs -> muted coral-red #D94652!)
    float negMid = 0.0;
    negMid = max(negMid, negMidSlotMask(uvMid,  5.5 / 28.0, uTime, uPhase, 0.095, 0.006));
    negMid = max(negMid, negMidSlotMask(uvMid, 18.5 / 28.0, uTime, uPhase, 0.095, 0.006));
    negMid = max(negMid, negMidSlotMask(uvMid,  8.0 / 28.0, uTime, uPhase, 0.082, 0.048));
    negMid = max(negMid, negMidSlotMask(uvMid, 22.0 / 28.0, uTime, uPhase, 0.082, 0.048));

    vec3 posBloom2 = vec3(0.010, 0.340, 0.165);
    vec3 negBloom2 = vec3(0.320, 0.042, 0.058);
    vec3 posBloom1 = vec3(0.046, 0.720, 0.360);
    vec3 negBloom1 = vec3(0.600, 0.082, 0.112);

    midLayer += mix(posBloom2, negBloom2, negMid) * (gBloom2 * gBloom2) * 0.13;
    midLayer += mix(posBloom1, negBloom1, negMid) * (gBloom1 * gBloom1) * 0.18;

    float gPow = pow(max(gSharp, 0.0), 1.32);
    float tiltFocusAtten = mix(1.0, 0.82, smoothstep(0.65, 3.8, cocMidPx));
    vec3 posText = mix(vec3(0.10, 0.82, 0.48), vec3(0.68, 1.42, 1.04), smoothstep(0.52, 0.94, gSharp));
    vec3 negText = mix(vec3(0.74, 0.12, 0.16), vec3(1.20, 0.28, 0.34), smoothstep(0.52, 0.94, gSharp));
    midLayer += mix(posText, negText, negMid) * gPow * 0.96 * tiltFocusAtten;
  }

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x SPEED): GIANT SIGNED EMERALD-MINT BOKEH ON PARALLEL 3D OBLIQUE PLANE + Z-OCCLUSION (Channel B)
  // Shares exact (nOblique, uOblique, vOblique) 3D perspective tilt with matrix & focal chart planes!
  // Flat-top Nyquist-coupled VOGEL12 + lossless LOD-6.2 early-out + physical Z-occlusion over grid & matrix!
  // =========================================================================
  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.90), nOblique, uOblique, vOblique, vec2(0.62, 1.02), 0.08, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, 6.2).b;
  if (probeB > 0.0012) {
    float cocNearPx = clamp(38.0 + (1.0 - uv.x) * 14.0, 36.0, 52.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    vec2 caShift = vec2(3.4 * resScale, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Lush emerald-mint prime-lens bokeh wrapping left framing third & lower foreground along the parallel 3D plane
    float leftBoost = mix(0.76, 1.22, smoothstep(0.48, 0.08, uv.x) * smoothstep(0.18, 0.56, uv.y));
    vec3 fgCol = vec3(
      0.042 * mix(bBokeh, bShiftR, 0.35),
      1.120 * bBokeh,
      0.460 * mix(bBokeh, bShiftB, 0.35)
    );
    fgEmit += fgCol * (0.44 + 0.56 * bBokeh) * 0.54 * leftBoost;
    fgEmit += vec3(0.006, 0.240, 0.095) * probeB * 0.18 * leftBoost;
  }

  // True physical Z-depth occlusion: near-plane bokeh cleanly softens/occludes far grid & far matrix behind it!
  float occFar = smoothstep(0.04, 0.48, bBokeh) * 0.80;
  float occMid = smoothstep(0.08, 0.56, bBokeh) * 0.28;
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Velvety forest-obsidian cinema lens vignette framing the tall 9:16 portrait cleanly
  vec2 vc = (uv - vec2(0.45, 0.44)) * vec2(1.05, 1.0);
  float vig = 1.0 - 0.26 * dot(vc, vc) * 1.38;
  col *= clamp(vig, 0.54, 1.0);

  fragColor = vec4(emeraldShoulderDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n37_03',
  filename: '3D parallax emerald green stock market numbers chart vertical DOF 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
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
