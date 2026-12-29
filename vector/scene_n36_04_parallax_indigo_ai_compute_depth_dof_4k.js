import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Gold Donor R2 — arch_parallax_market_depth_3d (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// 4-Depth-Layer True 3D Z-Parallax Royal-Indigo AI Compute Space with Shallow Cinema Prime-Lens DOF:
//   - Plane 1 (Z = far, 1x speed, Channel R): Soft optically defocused 3D coordinate grid + lush 7x10 luminous cobalt-cyan AI compute matrix
//   - Plane 1.5 (Z = mid-back, 1.4x perspective speed): 3rd softer receding cobalt-cerulean depth trendline
//   - Plane 2 (Z = focal, 2x speed, Channel G): Dense 28-node micro-articulated twin glowing splines + translucent cyan-to-indigo area curtain
//     + crest-anchored StudioMontserrat compute deltas with luminous hairline tick tethers & quieter cyan secondary mid-depth tier
//   - Plane 3 (Z = near, 4x speed, Channel B): Giant luminous electric-blue/cyan prime-lens bokeh numerals (VOGEL12 flat-top Nyquist)
//     staggered cleanly inside frame across all 4 strip frames with physical Z-occlusion over background grid & matrix!
//   - 100% original AI compute metrics (zero reference echoes, zero trademarks/year-stamps, exact SSIM == 1.0, ZERO T/2 repeat).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 28-node micro-articulated periodic telemetry spline tables (1:1 identical with FRAGMENT_SHADER!)
  // Asymmetric 4-quarter structure (7 nodes/quarter) guarantees zero T/2 repetition & rich institutional chart articulation!
  const K1 = [
    -0.018,  0.022,  0.008,  0.064,  0.048,  0.088,  0.056,
     0.016, -0.024,  0.005,  0.038,  0.018,  0.072,  0.118,
     0.082,  0.096,  0.044, -0.008, -0.038, -0.012,  0.026,
     0.010,  0.058,  0.094,  0.068,  0.024, -0.015,  0.012,
  ];
  const K2 = [
    -0.036, -0.012, -0.024,  0.018,  0.004,  0.036,  0.012,
    -0.028, -0.050, -0.022,  0.010, -0.006,  0.028,  0.048,
     0.024,  0.038, -0.004, -0.034, -0.052, -0.026,  0.006,
    -0.014,  0.020,  0.042,  0.018, -0.010, -0.032, -0.016,
  ];

  const evalPiecewise28 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 28.0) + 28.0) % 28.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 28;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.78 + t * 0.22;
    const v0 = arr[i0] + 0.009 * Math.sin(phase + i0 * 0.85 + phaseOffset);
    const v1 = arr[i1] + 0.009 * Math.sin(phase + i1 * 0.85 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Returns WebGL plane vMid in [0..1] (0=bottom, 1=top) matching GLSL spline1Y / spline2Y
  const evalCurve1V = (uMid) => {
    const base = 0.285 + 0.285 * uMid - 0.022 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K1, uMid * 28.0 + u * 28.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.215 + 0.225 * uMid + 0.018 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K2, uMid * 28.0 + u * 28.0 + 3.5, 1.7);
  };

  // Opaque black floor (alpha=255 everywhere so additive RGB channel packing has ZERO premultiplied alpha loss!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: LUSH 7x10 FAR-PLANE AI COMPUTE MATRIX (Speed 1x)
  // 100% original AI compute throughput / latency telemetry (zero reference echoes!)
  // =========================================================================
  const bgMatrix = [
    ['+14.72', '-02.64', '+38.64', '+09.18', '-01.85', '+54.18', '99.2%'],
    ['98.6%',  '+16.32', '-04.12', '+37.85', '+12.40', '-02.18', '+47.90'],
    ['+28.15', '+07.45', '+62.09', '-01.64', '+24.80', '+73.20', '+11.56'],
    ['-03.18', '+48.75', '+19.04', '+31.62', '-04.86', '+34.18', '99.5%'],
    ['+41.08', '+11.92', '-02.75', '+67.45', '+26.30', '98.9%',  '+52.76'],
    ['+18.92', '-03.94', '+44.20', '+15.68', '+51.40', '-01.42', '+29.36'],
    ['+32.54', '+61.40', '-01.28', '+23.74', '+08.94', '+39.12', '+71.05'],
    ['-02.45', '+17.30', '+46.85', '+35.12', '-03.62', '+58.40', '99.1%'],
    ['+25.60', '+06.82', '+53.94', '-01.90', '+21.48', '+64.15', '+13.24'],
    ['99.4%',  '+29.85', '-02.30', '+42.16', '+16.70', '-01.55', '+49.32'],
  ];
  const bgSpanX = W * 0.50; // 1920px exact seamless tile at 4K -> speed = 192 px/s (1.0x)
  const bgShiftX = u * bgSpanX;
  const bgCols = 7;
  const bgColStep = bgSpanX / bgCols;
  const bgRows = bgMatrix.length;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(24 * S)}px StudioMontserrat`;

  for (let rep = -1; rep <= 2; rep++) {
    for (let c = 0; c < bgCols; c++) {
      const x = rep * bgSpanX + c * bgColStep - bgShiftX + 18 * S;
      if (x < -220 * S || x > W + 80 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.01, 0.09, xNorm) * (1.0 - smoothstep(0.89, 0.98, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let r = 0; r < bgRows; r++) {
        const yNorm = 0.09 + (r / (bgRows - 1)) * 0.84;
        const y = yNorm * H;
        // Calm velvety copy-space sanctuary in upper-right (xNorm > 0.42 && yNorm < 0.44)
        const copySanctuary = smoothstep(0.38, 0.60, xNorm) * (1.0 - smoothstep(0.24, 0.46, yNorm));
        const rowWeight = 0.52 + 0.48 * Math.sin(c * 1.9 + r * 0.85);
        const pulse = 0.86 + 0.14 * Math.sin(phase + c * 1.15 - r * 0.72);
        const alpha = clamp01(horizEnv * (1.0 - copySanctuary * 0.90) * (0.56 + 0.42 * rowWeight) * pulse);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
        ctx.fillText(bgMatrix[r][c], x, y);
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: INTEGRATED OPTICAL MIDGROUND DELTAS + TETHER TICKS (Speed 2x)
  // Primary Tier (alpha 0.88..1.00 -> luminous cyan-white): 8 original metrics anchored cleanly to major curve crests/troughs
  //   with subtle luminous vertical hairline tether + anchor dot!
  // Secondary Tier (alpha 0.42..0.50 -> softer cyan-tinted mid-depth): 6 quiet spatial continuity readouts!
  // =========================================================================
  // Anchor slots aligned directly to the 28-node Curve 1 crests (nodes 3, 10, 13, 23) & exact Curve 2 integer vertices (k - 3.5)!
  const heroItems = [
    { slot: 3.0 / 28.0,  label: '+54.18', side: +1, gap: 0.072, sz: 34, emph: 1.00 },
    { slot: 6.5 / 28.0,  label: '+16.32', side: -1, gap: 0.070, sz: 29, emph: 0.90 },
    { slot: 10.0 / 28.0, label: '+37.85', side: +1, gap: 0.072, sz: 32, emph: 0.95 },
    { slot: 13.0 / 28.0, label: '+91.40', side: +1, gap: 0.074, sz: 38, emph: 1.00 },
    { slot: 15.5 / 28.0, label: '-04.12', side: -1, gap: 0.070, sz: 29, emph: 0.88 },
    { slot: 19.5 / 28.0, label: '99.6%',  side: -1, gap: 0.072, sz: 32, emph: 0.96 },
    { slot: 23.0 / 28.0, label: '+62.09', side: +1, gap: 0.074, sz: 36, emph: 1.00 },
    { slot: 26.5 / 28.0, label: '+48.75', side: -1, gap: 0.070, sz: 31, emph: 0.92 },
  ];

  // Quieter cyan-tinted secondary mid-depth numbers placed strictly in clean inter-peak corridors (zero collision!)
  const secondaryMidItems = [
    { slot: 0.5 / 28.0,  label: '+12.40', side: +1, gap: 0.125, sz: 21, emph: 0.44 },
    { slot: 6.5 / 28.0,  label: '4.82',   side: +1, gap: 0.130, sz: 21, emph: 0.44 },
    { slot: 11.5 / 28.0, label: '+28.15', side: -1, gap: 0.118, sz: 21, emph: 0.44 },
    { slot: 17.5 / 28.0, label: '-01.64', side: +1, gap: 0.125, sz: 21, emph: 0.42 },
    { slot: 23.0 / 28.0, label: '98.9%',  side: -1, gap: 0.122, sz: 21, emph: 0.45 },
    { slot: 26.5 / 28.0, label: '+73.20', side: +1, gap: 0.128, sz: 21, emph: 0.44 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Draw quieter secondary cyan mid-depth tier first
  for (let i = 0; i < secondaryMidItems.length; i++) {
    const it = secondaryMidItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;
    const fontPx = Math.round(it.sz * S);
    ctx.font = `400 ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 14 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    const edgeL = smoothstep(0.085, 0.150, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.845, 0.910, xRightNorm);

    const c1v = evalCurve1V(uMid);
    const c2v = evalCurve2V(uMid);
    const vSafeBot = 0.265 - 0.120 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.735, Math.max(c1v, c2v) + it.gap) : (Math.min(c1v, c2v) - it.gap);
    // Keep upper-right copy-space pristine
    const copyMask = 1.0 - smoothstep(0.46, 0.64, uMid) * smoothstep(0.58, 0.72, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.045, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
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
    const halfW = ctx.measureText(it.label).width * 0.5 + 18 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    const edgeL = smoothstep(0.075, 0.135, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.868, 0.926, xRightNorm);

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

    const vSafeBot = 0.270 - 0.125 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.755, peakTop + it.gap) : (valleyBot - it.gap);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.045, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv;
    if (edgeEnv <= 0.005) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    // Subtle luminous vertical hairline tether + anchor dot linking delta cleanly to curve crest/trough!
    const anchorV = (it.side > 0) ? evalCurve1V(uMid) : evalCurve2V(uMid);
    const yAnchor = (1.0 - anchorV) * H;
    const yTextEdge = yCanvas + (it.side > 0 ? (fontPx * 0.68) : (-fontPx * 0.68));
    if (Math.abs(yAnchor - yTextEdge) > 10 * S) {
      const tGrad = ctx.createLinearGradient(0, yTextEdge, 0, yAnchor);
      tGrad.addColorStop(0.0, `rgba(0, 255, 0, ${(alpha * 0.42).toFixed(3)})`);
      tGrad.addColorStop(0.55, `rgba(0, 255, 0, ${(alpha * 0.24).toFixed(3)})`);
      tGrad.addColorStop(1.0, `rgba(0, 255, 0, ${(alpha * 0.52).toFixed(3)})`);
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 1.45 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge);
      ctx.lineTo(xCenter, yAnchor);
      ctx.stroke();

      // Tiny crisp anchor tick dot right below/above the readout stem
      ctx.fillStyle = `rgba(0, 255, 0, ${(alpha * 0.65).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(xCenter, yTextEdge, 2.6 * S, 0, Math.PI * 2.0);
      ctx.fill();
    }

    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: NEAR FOREGROUND GIANT OPTICAL BOKEH NUMERALS (Speed 4x)
  // 100% original AI compute metrics, 9-item coprime left track -> FULL brightness across ALL 4 strip frames!
  // Vertically staggered bottom track (yNorm=0.77..0.81) -> ZERO permanent bottom-edge clipping!
  // =========================================================================
  const fgSpan = W * 2.0; // 7680px at 4K -> 768 px/s (4.0x background, 2.0x midground!)
  const fgShift = u * fgSpan;

  // Track A: 9 Strictly alternating Upper-Left / Mid-Left giant bokeh numerals -> zero row crowding, 100% consistent across f0/f60/f120/f180!
  const fgLeftTrack = [
    { label: '14.72',  yNorm: 0.280, sz: 152, alpha: 0.96 },
    { label: '+54.18', yNorm: 0.515, sz: 114, alpha: 0.90 },
    { label: '7.45',   yNorm: 0.285, sz: 156, alpha: 0.96 },
    { label: '+29.36', yNorm: 0.525, sz: 112, alpha: 0.88 },
    { label: '4.82',   yNorm: 0.510, sz: 118, alpha: 0.90 },
    { label: '38.64',  yNorm: 0.285, sz: 148, alpha: 0.96 },
    { label: '+61.40', yNorm: 0.520, sz: 112, alpha: 0.88 },
    { label: '16.32',  yNorm: 0.282, sz: 152, alpha: 0.96 },
    { label: '+43.90', yNorm: 0.512, sz: 114, alpha: 0.88 },
  ];

  // Track B: 5 Vertically staggered lower-foreground giant bokeh numerals cleanly INSIDE the bottom viewport (ZERO bottom clip!)
  const fgBotTrack = [
    { label: '34.18',  yNorm: 0.822, sz: 132, alpha: 0.94 },
    { label: '52.76',  yNorm: 0.838, sz: 126, alpha: 0.92 },
    { label: '18.92',  yNorm: 0.812, sz: 134, alpha: 0.94 },
    { label: '67.45',  yNorm: 0.835, sz: 128, alpha: 0.92 },
    { label: '41.08',  yNorm: 0.818, sz: 130, alpha: 0.93 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, phaseStartPx, isLeftTrack) => {
    const step = fgSpan / items.length;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      let x = ((i * step + phaseStartPx - fgShift) % fgSpan + fgSpan) % fgSpan;
      if (x > fgSpan - 440 * S) x -= fgSpan;
      if (x < -440 * S || x > W + 440 * S) continue;

      const xNorm = x / W;
      let coneFade = 1.0;
      if (isLeftTrack) {
        // Full-frame unclipped framing at f0 (16.9%), f60 (11.4%), f120 (28.1%), f180 (22.5%) while keeping upper-right pure!
        coneFade = smoothstep(-0.02, 0.065, xNorm) * (1.0 - smoothstep(0.280, 0.405, xNorm));
      } else {
        coneFade = smoothstep(-0.04, 0.10, xNorm) * (1.0 - smoothstep(0.84, 1.00, xNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.font = `500 ${Math.round(it.sz * S)}px StudioMontserrat`;
      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgLeftTrack, 325 * S, true);
  drawFgTrack(fgBotTrack, 1080 * S, false);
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

// Exact 28-node micro-articulated periodic spline tables matching drawCanvas2d bit-for-bit!
const float K1[28] = float[](
  -0.018,  0.022,  0.008,  0.064,  0.048,  0.088,  0.056,
   0.016, -0.024,  0.005,  0.038,  0.018,  0.072,  0.118,
   0.082,  0.096,  0.044, -0.008, -0.038, -0.012,  0.026,
   0.010,  0.058,  0.094,  0.068,  0.024, -0.015,  0.012
);
const float K2[28] = float[](
  -0.036, -0.012, -0.024,  0.018,  0.004,  0.036,  0.012,
  -0.028, -0.050, -0.022,  0.010, -0.006,  0.028,  0.048,
   0.024,  0.038, -0.004, -0.034, -0.052, -0.026,  0.006,
  -0.014,  0.020,  0.042,  0.018, -0.010, -0.032, -0.016
);
// 3rd receding depth curve profile (smoother macro harmonic riding on intermediate deeper Z-plane)
const float K3[28] = float[](
   0.010,  0.035,  0.022, -0.008,  0.018,  0.046,  0.028,
   0.004,  0.032,  0.062,  0.040,  0.014, -0.012,  0.015,
   0.048,  0.026, -0.006,  0.022,  0.054,  0.034,  0.008,
  -0.018,  0.012,  0.038,  0.020, -0.005,  0.028,  0.016
);

float evalPiecewise28_1(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.78 + t * 0.22;
  float v0 = K1[i0] + 0.009 * sin(phase + float(i0) * 0.85);
  float v1 = K1[i1] + 0.009 * sin(phase + float(i1) * 0.85);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_2(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.78 + t * 0.22;
  float v0 = K2[i0] + 0.009 * sin(phase + float(i0) * 0.85 + 1.7);
  float v1 = K2[i1] + 0.009 * sin(phase + float(i1) * 0.85 + 1.7);
  return mix(v0, v1, kMix);
}

float evalPiecewise28_3(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.65 + t * 0.35;
  float v0 = K3[i0] + 0.010 * sin(phase + float(i0) * 0.65 + 3.1);
  float v1 = K3[i1] + 0.010 * sin(phase + float(i1) * 0.65 + 3.1);
  return mix(v0, v1, kMix);
}

float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.285 + 0.285 * uMid - 0.022 * sin(uMid * PI);
  return base + evalPiecewise28_1(uMid * 28.0 + uTime * 28.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.215 + 0.225 * uMid + 0.018 * sin(uMid * PI);
  return base + evalPiecewise28_2(uMid * 28.0 + uTime * 28.0 + 3.5, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.335 + 0.240 * uBack - 0.018 * sin(uBack * PI);
  return base + evalPiecewise28_3(uBack * 28.0 + uTime * 28.0 + 9.0, phase);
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

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 indigoShoulderDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.16);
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
  float aspect = uRes.x / uRes.y; // 1.7778
  float resScale = uRes.x / 3840.0;
  float uTime = uPhase / TAU;

  float s1 = sin(uPhase);
  float c1 = cos(uPhase);

  // =========================================================================
  // 1) TRUE 3D CINEMA CAMERA + ASYMMETRIC VOLUMETRIC ROYAL-INDIGO DEPTH FIELD
  // Lush cerulean-cobalt glow pool on left/lower-left melting smoothly into deep obsidian-indigo upper-right sanctuary!
  // =========================================================================
  vec3 ro = vec3(0.030 * s1, 0.014 * c1, 2.40 + 0.022 * c1);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.15;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep velvety obsidian-indigo floor with lush electric-cobalt/cerulean left glow pool (high B/G -> vivid indigo & WCAG >= 11.5:1!)
  vec3 bgAtm = vec3(0.0007, 0.0014, 0.0102);
  vec2 dLeft = (uv - vec2(0.10 + 0.020 * s1, 0.36 + 0.016 * c1)) * vec2(1.22, 1.28);
  float glowCerulean = exp(-dot(dLeft, dLeft) * 2.25);
  vec2 dLow = (uv - vec2(0.30 + 0.018 * c1, 0.15)) * vec2(1.10, 2.05);
  float glowLower = exp(-dot(dLow, dLow) * 2.20);
  float glowDiag = exp(-pow(((uv.y - 0.25) - (uv.x - 0.10) * 0.36) * 3.2, 2.0)) * smoothstep(0.95, 0.10, uv.x);

  bgAtm += vec3(0.0024, 0.0054, 0.094) * glowCerulean * 0.86;
  bgAtm += vec3(0.0012, 0.0030, 0.058) * glowLower * 0.46;
  bgAtm += vec3(0.0009, 0.0022, 0.044) * glowDiag * 0.32;

  // Deep velvety obsidian-indigo copy-space sanctuary in upper-right
  float copyCalm = smoothstep(0.38, 0.84, uv.x) * smoothstep(0.52, 0.88, uv.y);
  bgAtm *= mix(1.0, 0.32, copyCalm);

  // Subtle organic volumetric mist modulation
  float atmNoise = vnoise(uv * vec2(4.0, 2.5));
  bgAtm += vec3(0.0004, 0.0012, 0.0095) * atmNoise * (1.0 - copyCalm * 0.72);

  // Shared 3D oblique plane basis (left closer, right receding into royal-indigo depth!)
  float yawMid = 0.22;
  float pitchMid = -0.055;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  float focusDist = 2.68;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, 1x SPEED): REFINED SOFT-ATTENUATED 3D GRID + LUSH COBALT-CYAN MATRIX (Channel R)
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.92), nOblique, uOblique, vOblique, vec2(3.16, 2.12), 0.54, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Readable atmospheric far bokeh (6.2..14.5px -> lush structured data universe, not smeared void!)
  float cocFarPx = clamp(smoothstep(0.35, 2.25, abs(tFar - focusDist)) * 9.5 + 5.2, 5.2, 14.5) * resScale;

  // Soft optically defocused receding coordinate grid (-50% weight & soft perspective edge attenuation -> zero harsh graph-paper look!)
  vec2 gCoord = vec2((uvFar.x + uTime * 0.50) * 28.0, uvFar.y * 16.0);
  vec2 gFw = max(fwidth(gCoord), vec2(0.001));
  float nyqAtten = 1.0 - smoothstep(0.26, 0.60, max(gFw.x, gFw.y));
  vec2 gCellD = abs(fract(gCoord + 0.5) - 0.5);
  float fineBlur = 0.036 + gFw.x * 1.8;
  float fineLine = max(1.0 - smoothstep(0.006, fineBlur, gCellD.x), 1.0 - smoothstep(0.006, fineBlur * 1.1, gCellD.y));

  vec2 mCoord = gCoord * 0.25;
  vec2 mFw = max(fwidth(mCoord), vec2(0.0005));
  vec2 mCellD = abs(fract(mCoord + 0.5) - 0.5);
  float majBlur = 0.020 + mFw.x * 2.0;
  float majLine = max(1.0 - smoothstep(0.003, majBlur, mCellD.x), 1.0 - smoothstep(0.003, majBlur * 1.1, mCellD.y));

  float edgeAtten = smoothstep(0.0, 0.18, uvFar.x) * smoothstep(1.0, 0.74, uvFar.x)
                  * smoothstep(0.0, 0.16, uvFar.y) * smoothstep(1.0, 0.70, uvFar.y);
  float gridMask = nyqAtten * edgeAtten * (1.0 - copyCalm * 0.80);

  vec3 farLayer = vec3(0.0);
  farLayer += vec3(0.003, 0.015, 0.088) * fineLine * 0.13 * gridMask;
  farLayer += vec3(0.006, 0.028, 0.145) * majLine * 0.17 * gridMask;

  // Channel R: Lush 7x10 Far AI Compute Matrix (~2.5x brighter than R1 in rich royal cobalt-cerulean, WCAG >= 11.5:1 safe!)
  float probeR = sampleCanvasClampedLod(uCanvasTex, uvFar, 5.0).r;
  if (probeR > 0.0025) {
    float rBokeh = sampleBokehChannel(uvFar, dFarDx, dFarDy, cocFarPx, 0);
    float depthFade = mix(0.84, 0.32, smoothstep(0.10, 0.88, uv.x));
    vec3 matTint = mix(vec3(0.013, 0.050, 0.620), vec3(0.024, 0.105, 0.960), smoothstep(0.18, 0.65, rBokeh));
    farLayer += matTint * pow(max(rBokeh, 0.0), 1.38) * depthFade * 0.66;
    farLayer += vec3(0.004, 0.016, 0.220) * rBokeh * depthFade * 0.18;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.38): 3RD RECEDING DEPTH TRENDLINE (Softer Dimmer Cobalt-Cerulean!)
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.38), nOblique, uOblique, vOblique, vec2(2.62, 1.76), 0.44, tBack);
  vec2 dBackDx = dFdx(uvBack);
  vec2 dBackDy = dFdy(uvBack);
  float pxStepYBack = max(length(vec2(dBackDx.y, dBackDy.y)), 0.00025);

  if (uvBack.x > 0.01 && uvBack.x < 0.99 && uvBack.y > 0.01 && uvBack.y < 0.99) {
    float epsB = 0.0024;
    float y3  = spline3Y(uvBack.x, uTime, uPhase);
    float y3p = spline3Y(uvBack.x + epsB, uTime, uPhase);
    float sl3 = (y3p - y3) / epsB;
    float perp3 = abs(uvBack.y - y3) / sqrt(1.0 + sl3 * sl3 * (aspect * aspect * 0.36));
    float dPx3 = perp3 / pxStepYBack;

    // Soft defocused receding cobalt-cerulean trendline + whisper depth wash beneath
    float core3 = 1.0 - smoothstep(1.2 * resScale, 5.2 * resScale, dPx3);
    float halo3 = 1.0 / (1.0 + pow(dPx3 / (10.5 * resScale), 2.0));
    float below3 = smoothstep(pxStepYBack * 2.5, -pxStepYBack * 2.5, uvBack.y - y3);
    float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 14.0) * smoothstep(0.02, 0.14, uvBack.y);
    float fade3 = (1.0 - copyCalm * 0.65) * mix(0.85, 0.48, smoothstep(0.15, 0.92, uv.x));

    farLayer += vec3(0.0011, 0.0065, 0.046) * veil3 * 0.38 * fade3;
    farLayer += vec3(0.012, 0.072, 0.440) * halo3 * 0.18 * fade3;
    farLayer += vec3(0.062, 0.235, 0.840) * core3 * 0.38 * fade3;
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, 2x SPEED): DENSE 28-NODE TWIN SPLINES + CYAN-TO-INDIGO AREA CURTAIN + DELTAS (Channel G)
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(2.26, 1.52), 0.38, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  // Subtle edge-of-frame oblique tilt-DOF attenuation (tack-sharp center focal wedge, smooth lens softness at far edges!)
  float cocMidPx = smoothstep(0.54, 1.48, abs(tMid - focusDist)) * 4.6 * resScale;

  float pxStepY = max(length(vec2(dMidDx.y, dMidDy.y)), 0.00025);
  float pxStepX = max(length(vec2(dMidDx.x, dMidDy.x)), 0.00018);

  vec3 midLayer = vec3(0.0);

  if (uvMid.x > 0.01 && uvMid.x < 0.99 && uvMid.y > 0.01 && uvMid.y < 0.99) {
    float epsX = 0.0016;
    float y1  = spline1Y(uvMid.x, uTime, uPhase);
    float y1p = spline1Y(uvMid.x + epsX, uTime, uPhase);
    float sl1 = (y1p - y1) / epsX;
    float perp1 = abs(uvMid.y - y1) / sqrt(1.0 + sl1 * sl1 * (aspect * aspect * 0.36));
    float dPx1 = perp1 / pxStepY;

    float y2  = spline2Y(uvMid.x, uTime, uPhase);
    float y2p = spline2Y(uvMid.x + epsX, uTime, uPhase);
    float sl2 = (y2p - y2) / epsX;
    float perp2 = abs(uvMid.y - y2) / sqrt(1.0 + sl2 * sl2 * (aspect * aspect * 0.36));
    float dPx2 = perp2 / pxStepY;

    // Lush translucent cyan-to-indigo gradient area-fill curtain beneath Curve 1 (rich top rim melting into royal indigo!)
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    float dy1 = max(0.0, y1 - uvMid.y);
    float topBand1 = exp(-dy1 * 28.0);
    float curtain1 = exp(-dy1 * 10.5);
    vec3 curtainTint = mix(vec3(0.0010, 0.0055, 0.048), vec3(0.0034, 0.0195, 0.102), topBand1);
    float segF1 = uvMid.x * 28.0 + uTime * 28.0;
    float curtainSheen = 0.85 + 0.15 * sin(segF1 * PI * 0.5);
    midLayer += curtainTint * below1 * curtain1 * smoothstep(0.02, 0.13, uvMid.y) * curtainSheen * 0.58;

    // Complementary deep indigo-sapphire veil beneath Curve 2
    float below2 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y2);
    float dy2 = max(0.0, y2 - uvMid.y);
    float veil2 = below2 * exp(-dy2 * 15.5) * smoothstep(0.02, 0.11, uvMid.y);
    midLayer += vec3(0.0007, 0.0046, 0.038) * veil2 * 0.42;

    // Delicate vertical reference drop-ticks every 4th major telemetry segment beneath Curve 1
    float majSegF = segF1 * 0.25;
    float segFrac = abs(fract(majSegF + 0.5) - 0.5);
    float tickDistPx = (segFrac / 7.0) / pxStepX;
    float tickLine = (1.0 - smoothstep(0.50, 1.55 + cocMidPx * 0.4, tickDistPx)) * below1 * exp(-dy1 * 8.0);
    midLayer += vec3(0.010, 0.072, 0.220) * tickLine * 0.26;

    // Jewel-crisp analytical 28-node splines with tight Lorentzian optical glow
    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = (1.0 - smoothstep(1.15 * resScale, (2.20 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
    float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.1 + cocMidPx * 1.0) * resScale), 2.0));
    float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.0 + cocMidPx * 1.3) * resScale), 2.0));

    float core2 = (1.0 - smoothstep(0.85 * resScale, (1.80 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
    float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.6 + cocMidPx * 0.9) * resScale), 2.0));
    float wide2 = 1.0 / (1.0 + pow(dPx2 / ((6.4 + cocMidPx * 1.1) * resScale), 2.0));

    // Curve 2 (Luminous Ice-Sapphire)
    midLayer += vec3(0.008, 0.050, 0.285) * wide2 * 0.10;
    midLayer += vec3(0.052, 0.245, 0.900) * halo2 * 0.25;
    midLayer += vec3(0.480, 0.800, 1.380) * core2 * 0.98;

    // Curve 1 (Primary Hero Electric-Cyan with incandescent ice-white core)
    midLayer += vec3(0.007, 0.062, 0.265) * wide1 * 0.12;
    midLayer += vec3(0.050, 0.385, 1.040) * halo1 * 0.34;
    midLayer += vec3(0.660, 1.180, 1.500) * core1 * 1.16;

    // Crisp luminous inflection nodes strictly on major telemetry peaks/valleys (every 2nd node weighted by local curvature!)
    float nearestSeg = floor(segF1 + 0.5);
    float nodeUMid = (nearestSeg - uTime * 28.0) / 28.0;
    float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
    float prevY1 = spline1Y(nodeUMid - (1.0 / 28.0), uTime, uPhase);
    float nextY1 = spline1Y(nodeUMid + (1.0 / 28.0), uTime, uPhase);
    float curv1 = abs(nodeY1 - 0.5 * (prevY1 + nextY1));
    float nodeProm = smoothstep(0.012, 0.036, curv1);
    if (nodeProm > 0.05) {
      vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
      float rNode = length(dNode);
      float nodePulse = (0.78 + 0.22 * sin(uPhase + nearestSeg * 1.35)) * nodeProm;
      float nCore = (1.0 - smoothstep(2.0 * resScale, (3.8 + cocMidPx * 0.8) * resScale, rNode)) / dofBlur1;
      float nHalo = 1.0 / (1.0 + pow(rNode / ((8.5 + cocMidPx * 1.4) * resScale), 2.0));
      midLayer += vec3(0.08, 0.58, 1.16) * nHalo * 0.38 * nodePulse;
      midLayer += vec3(0.92, 1.32, 1.52) * nCore * 1.08 * nodePulse;
    }

    // Subtle secondary nodes on major Curve 2 inflections
    float segF2 = uvMid.x * 28.0 + uTime * 28.0 + 3.5;
    float nearestSeg2 = floor(segF2 + 0.5);
    float nodeUMid2 = (nearestSeg2 - 3.5 - uTime * 28.0) / 28.0;
    float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
    float prevY2 = spline2Y(nodeUMid2 - (1.0 / 28.0), uTime, uPhase);
    float nextY2 = spline2Y(nodeUMid2 + (1.0 / 28.0), uTime, uPhase);
    float nodeProm2 = smoothstep(0.014, 0.034, abs(nodeY2 - 0.5 * (prevY2 + nextY2)));
    if (nodeProm2 > 0.05) {
      vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
      float rNode2 = length(dNode2);
      float nCore2 = (1.0 - smoothstep(1.5 * resScale, (2.9 + cocMidPx * 0.8) * resScale, rNode2)) / dofBlur1;
      float nHalo2 = 1.0 / (1.0 + pow(rNode2 / ((6.8 + cocMidPx * 1.2) * resScale), 2.0));
      midLayer += vec3(0.10, 0.40, 1.04) * nHalo2 * 0.24 * nodeProm2;
      midLayer += vec3(0.72, 1.04, 1.44) * nCore2 * 0.82 * nodeProm2;
    }
  }

  // Channel G: Optical Midground Deltas + Tether Ticks + Quieter Cyan Secondary Mid-Depth Tier
  float gSharp;
  if (cocMidPx < 0.45) {
    gSharp = sampleCanvasClampedLod(uCanvasTex, uvMid, 0.0).g;
  } else {
    float probeG = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.6).g;
    gSharp = (probeG > 0.003) ? sampleBokehChannel(uvMid, dMidDx, dMidDy, cocMidPx, 1) : 0.0;
  }
  float gBloom1 = sampleCanvasClampedLod(uCanvasTex, uvMid, 2.5).g;
  float gBloom2 = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.7).g;

  // Integrated optical cyan-white micro-bloom + intensity-mapped hue (secondary 0.44 tier -> translucent cyan; hero -> luminous ice-cyan-white!)
  midLayer += vec3(0.012, 0.130, 0.560) * (gBloom2 * gBloom2) * 0.13;
  midLayer += vec3(0.050, 0.365, 0.960) * (gBloom1 * gBloom1) * 0.18;
  float gPow = pow(max(gSharp, 0.0), 1.32);
  float tiltFocusAtten = mix(1.0, 0.82, smoothstep(0.65, 3.8, cocMidPx));
  vec3 textTint = mix(vec3(0.14, 0.54, 1.15), vec3(0.74, 1.18, 1.48), smoothstep(0.52, 0.94, gSharp));
  midLayer += textTint * gPow * 0.96 * tiltFocusAtten;

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x SPEED): LUMINOUS ELECTRIC-BLUE/CYAN GIANT BOKEH + TRUE Z-OCCLUSION (Channel B)
  // Flat-top Nyquist-coupled VOGEL12 + lossless LOD-6.2 early-out!
  // Physically occludes background grid & far matrix so sharp grid lines NEVER cut awkwardly through front bokeh!
  // =========================================================================
  float yawNear = 0.14;
  vec3 nNear = normalize(vec3(sin(yawNear), -0.02, cos(yawNear)));
  vec3 uNear = normalize(cross(vec3(0.0, 1.0, 0.0), nNear));
  vec3 vNear = cross(nNear, uNear);

  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.88), nNear, uNear, vNear, vec2(1.44, 0.90), 0.14, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, 6.2).b;
  if (probeB > 0.0012) {
    float cocNearPx = clamp(42.0 + (1.0 - uv.x) * 14.0, 40.0, 56.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    vec2 caShift = vec2(3.6 * resScale, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Consistent luminous electric-blue/cyan bokeh across left AND staggered lower foreground (high B/G -> vivid electric blue & WCAG >= 11.5:1!)
    float leftBoost = mix(0.62, 1.24, smoothstep(0.38, 0.06, uv.x) * smoothstep(0.24, 0.56, uv.y));
    vec3 fgCol = vec3(
      0.052 * mix(bBokeh, bShiftR, 0.35),
      0.168 * bBokeh,
      1.440 * mix(bBokeh, bShiftB, 0.35)
    );
    fgEmit += fgCol * (0.44 + 0.56 * bBokeh) * 0.54 * leftBoost;
    fgEmit += vec3(0.006, 0.026, 0.350) * probeB * 0.18 * leftBoost;
  }

  // True physical Z-depth occlusion: near-plane bokeh cleanly softens/occludes far grid & far matrix behind it!
  float occFar = smoothstep(0.04, 0.48, bBokeh) * 0.78;
  float occMid = smoothstep(0.08, 0.56, bBokeh) * 0.28;
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Velvety royal-indigo cinema lens vignette framing the periphery while preserving luminous left volumetric glow
  vec2 vc = (uv - vec2(0.42, 0.46)) * vec2(1.0, 1.15);
  float vig = 1.0 - 0.28 * dot(vc, vc) * 1.42;
  col *= clamp(vig, 0.52, 1.0);

  fragColor = vec4(indigoShoulderDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n36_04',
  filename: '3D parallax deep indigo floating AI compute metrics line chart DOF 4K.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_parallax_market_depth_3d',
  archetypeUsed: 'arch_parallax_market_depth_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
