import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 R2 — arch_parallax_market_depth_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 3840x2160)
// Concept c40_09 (n40_07): 3D Parallax Cobalt-Blue Floating Stock Quotes & Ascending Institutional Trend Curve DOF 4K Loop
// Authentic 4-Depth-Layer Left-to-Right Advancing Market Space (ZERO boxy grid, ZERO lollipop pins, dramatic chiaroscuro falloff!):
//   - Dramatic Left-to-Right Chiaroscuro: Bright luminous electric cerulean-cobalt bloom on LEFT (#105BE8->#3DB8FF) anchored by
//     towering prime-lens bokeh numerals (~35% frame height!) receding into velvety obsidian-navy (#010612) RIGHT/UPPER-RIGHT copy corridor!
//   - Plane 1 (Z = far, 1x L->R drift, Channel R): Frameless steep-perspective 11x10 floating quote wall (110 UNIQUE numbers across full span — ZERO horizontal repeat!)
//   - Plane 1.5 (Z = mid-back, 1.35x L->R drift): 3rd softer receding sapphire-cobalt depth trendline
//   - Plane 2 (Z = focal, 1.8x L->R drift, Channel G): Bold ascending 28-node institutional breakout spline (electric sky-cyan -> ice-white)
//     + luminous translucent cerulean-to-cobalt vertical area-fill wash + subtle crisp bottom volume histogram bars
//     + cool silver-platinum / soft ice-gold secondary benchmark spline (#DCE8FF / #EBDAB4) + diamond/crosshair vertex nodes
//     + direct-floating unstemmed signed institutional quotes (▲ +XX.XX glacial-mint / ▼ -XX.XX crisp coral-rose — 100% disjoint pool!)
//   - Plane 3 (Z = near, 4x L->R drift, Channel B): Towering left-edge & lower-foreground prime-lens bokeh numerals (VOGEL12 flat-top Nyquist, centerW=0.78)
//     with compact 2-to-3 digit disjoint figures (0.84, 14.6, 38.2, 62.9, 91.5...) and true physical Z-occlusion!
//   - 100% strictly disjoint synthetic pools across Planes 1/2/3 (zero same-frame duplicates, zero ref echoes, SSIM == 1.0, ZERO T/2 repeat).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160, 0.5 at 960x540 draft
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 28-node asymmetric institutional breakout spline tables (1:1 identical with FRAGMENT_SHADER!)
  // 4 distinct quarters advancing LEFT-TO-RIGHT (uMid * 28.0 - u * 28.0) -> ZERO T/2 repeat!
  const K1 = [
    -0.024, -0.002,  0.034,  0.016,  0.068,  0.044,  0.008,
    -0.020,  0.018,  0.056,  0.082,  0.048,  0.006, -0.030,
    -0.012,  0.026,  0.060,  0.034, -0.008, -0.036, -0.010,
     0.028,  0.072,  0.088,  0.054,  0.018, -0.016,  0.006,
  ];
  const K2 = [
     0.014, -0.008, -0.024,  0.008,  0.034,  0.016, -0.012,
     0.018,  0.042,  0.020, -0.014, -0.034, -0.008,  0.026,
     0.044,  0.014, -0.012, -0.032, -0.006,  0.020,  0.046,
     0.024, -0.006,  0.016,  0.036,  0.010, -0.020, -0.004,
  ];

  const evalPiecewise28 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 28.0) + 28.0) % 28.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 28;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.76 + t * 0.24;
    const v0 = arr[i0] + 0.006 * Math.sin(phase + i0 * 0.85 + phaseOffset);
    const v1 = arr[i1] + 0.006 * Math.sin(phase + i1 * 0.85 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Bold ascending left-to-right institutional breakout curve advancing LEFT -> RIGHT (-u * 28.0)!
  // Climbs cleanly from lower-left across mid-center into mid-right while leaving RIGHT/UPPER-RIGHT obsidian corridor open!
  const evalCurve1V = (uMid) => {
    const base = 0.220 + 0.225 * uMid - 0.020 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K1, uMid * 28.0 - u * 28.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.195 + 0.175 * uMid + 0.014 * Math.sin(uMid * Math.PI * 1.1);
    return base + evalPiecewise28(K2, uMid * 28.0 - u * 28.0 + 3.5, 1.9);
  };

  // Opaque black floor (alpha=255 everywhere -> ZERO premultiplied alpha loss in lossless 3-channel RGB packing!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: FRAMELESS 11x10 FAR FLOATING QUOTE WALL (Speed 1x, LEFT-TO-RIGHT!)
  // 110 COMPLETELY UNIQUE synthetic stock figures spanning full W (bgSpanX = W * 1.0) -> ZERO horizontal repeat in any frame!
  // 100% disjoint from Plane 2 focal quotes, Plane 3 bokeh figures, and all reference images!
  // =========================================================================
  const bgMatrix = [
    ['+11.24', '-03.16', '+47.82', '+18.63', '-01.47', '+63.19', '+29.54', '-04.28', '+75.41', '+36.92', '-02.53'],
    ['-05.31', '+58.47', '+23.15', '+84.29', '-06.72', '+41.86', '+14.93', '+69.37', '-01.84', '+52.68', '+31.09'],
    ['+39.74', '+16.28', '-02.95', '+72.61', '+48.13', '+25.87', '-04.63', '+87.52', '+19.46', '-03.82', '+64.35'],
    ['+27.63', '-06.19', '+61.48', '+13.75', '+93.24', '-01.62', '+55.81', '+34.29', '-05.47', '+78.16', '+22.84'],
    ['+81.53', '+33.94', '+17.26', '-04.85', '+45.67', '+79.38', '+28.14', '-02.37', '+66.91', '+42.58', '-06.41'],
    ['-01.93', '+56.12', '+37.49', '+71.83', '+12.48', '-03.54', '+85.62', '+24.71', '+49.36', '-04.19', '+73.25'],
    ['+32.87', '+67.42', '-05.76', '+26.39', '+59.14', '+15.83', '+44.27', '+89.15', '-02.68', '+38.74', '+62.18'],
    ['+65.29', '-02.46', '+83.74', '+35.18', '-06.93', '+51.42', '+21.65', '+76.84', '+13.27', '-03.91', '+46.53'],
    ['+15.42', '+49.76', '+74.18', '-01.78', '+31.85', '+68.93', '-05.12', '+42.37', '+86.49', '+27.14', '-04.67'],
    ['+77.36', '+20.54', '-03.69', '+53.81', '+88.27', '+14.32', '+43.95', '-06.24', '+60.73', '+30.48', '+92.61'],
  ];

  const bgSpanX = W * 1.0; // Full 3840px unique span -> 11 distinct columns across full frame, ZERO same-frame horizontal duplicate!
  const bgShiftX = u * bgSpanX; // Positive (+bgShiftX) = LEFT-TO-RIGHT advancing parallax!
  const bgCols = 11;
  const bgColStep = bgSpanX / bgCols;
  const bgRows = bgMatrix.length;
  const bgYTop = 0.05;
  const bgYRange = 0.90;
  const bgRowStep = bgYRange / bgRows;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(21.5 * S)}px StudioMontserrat`;

  for (let rep = -1; rep <= 1; rep++) {
    for (let c = 0; c < bgCols; c++) {
      const x = rep * bgSpanX + (c + 0.5) * bgColStep + bgShiftX;
      if (x < -180 * S || x > W + 180 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.005, 0.06, xNorm) * (1.0 - smoothstep(0.92, 0.995, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let r = 0; r < bgRows; r++) {
        const yNorm = bgYTop + (r + 0.5) * bgRowStep;
        const y = yNorm * H;
        // Dramatic left-to-right chiaroscuro attenuation: rich dense numeric texture on LEFT, receding gently into obsidian RIGHT corridor!
        const rightCorridor = smoothstep(0.50, 0.84, xNorm) * (1.0 - smoothstep(0.36, 0.56, yNorm));
        const lrFalloff = 1.0 - 0.52 * smoothstep(0.35, 0.96, xNorm);
        const rowWeight = 0.66 + 0.34 * Math.sin(c * 1.97 + r * 0.89);
        const pulse = 0.88 + 0.12 * Math.sin(phase + c * 1.15 - r * 0.74);
        const alpha = clamp01(horizEnv * lrFalloff * (1.0 - rightCorridor * 0.58) * (0.60 + 0.38 * rowWeight) * pulse);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
        ctx.fillText(bgMatrix[r][c], x, y);
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: DIRECT-FLOATING UNSTEMMED SIGNED INSTITUTIONAL QUOTES (Speed ~1.8x, LEFT-TO-RIGHT!)
  // ZERO lollipop pin-stems, ZERO dot-caps, ZERO orphan thin floaters!
  // Crisp geometric ▲ / ▼ vector carets + consistent +XX.XX / -XX.XX format (100% disjoint from Plane 1 & Plane 3!)
  // Strictly positioned vertically ABOVE the bottom foreground bokeh track so trough quotes NEVER collide with bright bokeh!
  // =========================================================================
  const heroItems = [
    { slot:  4.0 / 28.0, label: '+68.45', side: +1, gap: 0.056, sz: 34, emph: 0.98, isNeg: false },
    { slot:  7.5 / 28.0, label: '-07.84', side: -1, gap: 0.050, sz: 32, emph: 0.86, isNeg: true  },
    { slot: 10.0 / 28.0, label: '+82.14', side: +1, gap: 0.058, sz: 37, emph: 1.00, isNeg: false },
    { slot: 13.5 / 28.0, label: '-05.29', side: -1, gap: 0.050, sz: 32, emph: 0.86, isNeg: true  },
    { slot: 16.0 / 28.0, label: '+54.78', side: +1, gap: 0.056, sz: 34, emph: 0.97, isNeg: false },
    { slot: 19.5 / 28.0, label: '-09.16', side: -1, gap: 0.050, sz: 32, emph: 0.85, isNeg: true  },
    { slot: 23.0 / 28.0, label: '+91.36', side: +1, gap: 0.058, sz: 38, emph: 1.00, isNeg: false },
    { slot: 26.5 / 28.0, label: '+43.62', side: +1, gap: 0.056, sz: 33, emph: 0.95, isNeg: false },
  ];

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < heroItems.length; i++) {
    const it = heroItems[i];
    // Positive (+u) = LEFT-TO-RIGHT advancing breakout progression!
    const uMid = ((it.slot + u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;

    const fontPx = Math.round(it.sz * S);
    const weight = it.emph >= 0.96 ? 600 : 500;
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;

    const caretW = fontPx * 0.44;
    const caretGap = fontPx * 0.24;
    const textW = ctx.measureText(it.label).width;
    const totalW = caretW + caretGap + textW;
    const halfW = totalW * 0.5 + 16 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Keep left-most bokeh glare clear; upper ▲ quotes exit before right obsidian corridor, lower ▼ trough quotes stay crisp!
    const edgeL = smoothstep(0.145, 0.215, xLeftNorm);
    const edgeR = (it.side > 0)
      ? (1.0 - smoothstep(0.755, 0.825, xRightNorm))
      : (1.0 - smoothstep(0.840, 0.905, xRightNorm));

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

    // Strict bottom clearance floor keeps ALL trough quotes cleanly ABOVE the lower foreground bokeh track!
    const vSafeBot = 0.265 - 0.055 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.545, peakTop + it.gap) : (valleyBot - it.gap);
    // Keep right/upper-right obsidian copy corridor (x >= 0.58, top-down y <= 0.46 -> WebGL v >= 0.54) 100% pristine!
    const copyMask = 1.0 - smoothstep(0.55, 0.62, uMid) * smoothstep(0.53, 0.60, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.025, vSafeBot + 0.030, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.008) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    const xStart = xCenter - totalW * 0.5;
    const caretCx = xStart + caretW * 0.5;
    const caretH = fontPx * 0.34;

    // Crisp vector ▲ / ▼ institutional delta caret (100% font-independent, tack-sharp at native 4K!)
    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    if (!it.isNeg) {
      ctx.moveTo(caretCx, yCanvas - caretH * 0.58);
      ctx.lineTo(caretCx + caretW * 0.52, yCanvas + caretH * 0.48);
      ctx.lineTo(caretCx - caretW * 0.52, yCanvas + caretH * 0.48);
    } else {
      ctx.moveTo(caretCx - caretW * 0.52, yCanvas - caretH * 0.48);
      ctx.lineTo(caretCx + caretW * 0.52, yCanvas - caretH * 0.48);
      ctx.lineTo(caretCx, yCanvas + caretH * 0.58);
    }
    ctx.closePath();
    ctx.fill();

    // Direct-floating unstemmed institutional quote label
    ctx.fillText(it.label, xStart + caretW + caretGap, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: TOWERING LEFT & LOWER FOREGROUND BOKEH NUMERALS (Speed 4x, LEFT-TO-RIGHT!)
  // Compact 2-to-3 digit disjoint figures (0.84, 14.6, 38.2, 62.9, 91.5...) — 100% distinct from Planes 1 & 2!
  // Upper-Left hero track towers at ~32-36% frame height anchored cleanly in the bright electric cerulean-cobalt left bloom!
  // =========================================================================
  // Track A1: 7 prime TOWERING Upper-Left prime-lens bokeh numerals (~32-36% projected frame height!)
  // fgSpanUL = 1.92 * W -> step = 0.2743 * W > textWidth (~0.236 * W) -> 100% SOLO HERO ON ALL 4 FRAMES (f0/f60/f120/f180), ZERO OVERLAP, ZERO CLIP!
  const fgUpperLeftTrack = [
    { label: '0.84', yNorm: 0.312, sz: 218, alpha: 0.98 }, // f0   (i=0 -> x=0.300)
    { label: '38.2', yNorm: 0.318, sz: 214, alpha: 0.97 },
    { label: '14.6', yNorm: 0.314, sz: 216, alpha: 0.98 }, // f180 (i=2 -> x=0.369)
    { label: '4.72', yNorm: 0.312, sz: 214, alpha: 0.98 }, // f120 (i=3 -> x=0.163)
    { label: '62.9', yNorm: 0.316, sz: 214, alpha: 0.97 },
    { label: '26.8', yNorm: 0.314, sz: 218, alpha: 0.98 }, // f60  (i=5 -> x=0.231)
    { label: '91.5', yNorm: 0.316, sz: 214, alpha: 0.97 },
  ];

  // Track A2: 7 prime Mid-Left staggered companion bokeh numerals (strictly left margin x < 0.31 -> ZERO center quote clash!)
  const fgMidLeftTrack = [
    { label: '+24.8', yNorm: 0.568, sz: 132, alpha: 0.92 },
    { label: '+46.3', yNorm: 0.562, sz: 130, alpha: 0.92 },
    { label: '+71.9', yNorm: 0.570, sz: 132, alpha: 0.92 },
    { label: '+16.4', yNorm: 0.564, sz: 134, alpha: 0.93 },
    { label: '+52.7', yNorm: 0.568, sz: 130, alpha: 0.92 },
    { label: '+35.1', yNorm: 0.562, sz: 132, alpha: 0.92 },
    { label: '+89.4', yNorm: 0.570, sz: 130, alpha: 0.92 },
  ];

  // Track B: 7 prime lower-foreground giant bokeh numerals (cleanly inside bottom viewport yNorm ~ 0.752 -> ZERO bottom clip!)
  const fgBotTrack = [
    { label: '74.5', yNorm: 0.750, sz: 132, alpha: 0.94 },
    { label: '19.2', yNorm: 0.758, sz: 128, alpha: 0.92 },
    { label: '88.6', yNorm: 0.748, sz: 132, alpha: 0.94 },
    { label: '41.3', yNorm: 0.756, sz: 130, alpha: 0.93 },
    { label: '65.4', yNorm: 0.750, sz: 132, alpha: 0.94 },
    { label: '32.7', yNorm: 0.758, sz: 128, alpha: 0.92 },
    { label: '53.8', yNorm: 0.752, sz: 130, alpha: 0.93 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, trackSpan, phaseStartPx, trackKind) => {
    const step = trackSpan / items.length;
    const shift = u * trackSpan;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      // Positive (+shift) = LEFT-TO-RIGHT advancing parallax with exact 2pi seamless wrap!
      let x = ((i * step + phaseStartPx + shift) % trackSpan + trackSpan) % trackSpan;
      if (x > trackSpan - 480 * S) x -= trackSpan;
      if (x < -480 * S || x > W + 480 * S) continue;

      const fontPx = Math.round(it.sz * S);
      ctx.font = `500 ${fontPx}px StudioMontserrat`;
      const halfW = ctx.measureText(it.label).width * 0.5 + 28 * S;
      const xLeftNorm = (x - halfW) / W;
      const xRightNorm = (x + halfW) / W;
      const xNorm = x / W;

      let coneFade = 1.0;
      if (trackKind === 'ul') {
        // Solo towering left hero bokeh at 100% on ALL 4/4 frames: ZERO left clip, exits cleanly BEFORE center-right obsidian corridor!
        coneFade = smoothstep(0.008, 0.038, xLeftNorm) * (1.0 - smoothstep(0.372, 0.432, xNorm));
      } else if (trackKind === 'ml') {
        // Tight left-margin companion bokeh -> never crowds center focal quotes!
        coneFade = smoothstep(0.014, 0.056, xLeftNorm) * (1.0 - smoothstep(0.220, 0.305, xNorm));
      } else {
        // Lower-center foreground bokeh: strictly unclipped at left/right/bottom!
        coneFade = smoothstep(0.140, 0.230, xLeftNorm) * (1.0 - smoothstep(0.710, 0.820, xRightNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgUpperLeftTrack, W * 1.920, 576 * S, 'ul');
  drawFgTrack(fgMidLeftTrack, W * 2.000, 340 * S, 'ml');
  drawFgTrack(fgBotTrack, W * 2.000, 860 * S, 'bot');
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

// Exact 28-node asymmetric institutional breakout spline tables matching drawCanvas2d bit-for-bit!
const float K1[28] = float[](
  -0.024, -0.002,  0.034,  0.016,  0.068,  0.044,  0.008,
  -0.020,  0.018,  0.056,  0.082,  0.048,  0.006, -0.030,
  -0.012,  0.026,  0.060,  0.034, -0.008, -0.036, -0.010,
   0.028,  0.072,  0.088,  0.054,  0.018, -0.016,  0.006
);
const float K2[28] = float[](
   0.014, -0.008, -0.024,  0.008,  0.034,  0.016, -0.012,
   0.018,  0.042,  0.020, -0.014, -0.034, -0.008,  0.026,
   0.044,  0.014, -0.012, -0.032, -0.006,  0.020,  0.046,
   0.024, -0.006,  0.016,  0.036,  0.010, -0.020, -0.004
);
// 3rd receding sapphire-cobalt depth curve riding smoothly on Plane 1.5 (Z = -0.40)
const float K3[28] = float[](
   0.010,  0.032,  0.016, -0.012,  0.018,  0.044,  0.024,
  -0.004,  0.026,  0.054,  0.034,  0.010, -0.016,  0.014,
   0.040,  0.018, -0.010,  0.016,  0.046,  0.028,  0.004,
  -0.018,  0.012,  0.036,  0.020, -0.006,  0.024,  0.012
);
// Asymmetric institutional volume histogram profile (28 bars locked 1:1 to advancing breakout spline!)
const float VOL28[28] = float[](
  0.42, 0.58, 0.74, 0.52, 0.92, 0.76, 0.48,
  0.38, 0.66, 0.84, 1.00, 0.72, 0.46, 0.34,
  0.50, 0.70, 0.88, 0.62, 0.44, 0.36, 0.56,
  0.78, 0.94, 0.98, 0.74, 0.52, 0.40, 0.60
);

float evalPiecewise28_1(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.76 + t * 0.24;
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
  float kMix = f * 0.76 + t * 0.24;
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
  float kMix = f * 0.64 + t * 0.36;
  float v0 = K3[i0] + 0.007 * sin(phase + float(i0) * 0.65 + 3.2);
  float v1 = K3[i1] + 0.007 * sin(phase + float(i1) * 0.65 + 3.2);
  return mix(v0, v1, kMix);
}

// LEFT-TO-RIGHT advancing breakout splines (-uTime * 28.0)!
float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.220 + 0.225 * uMid - 0.020 * sin(uMid * PI);
  return base + evalPiecewise28_1(uMid * 28.0 - uTime * 28.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.195 + 0.175 * uMid + 0.014 * sin(uMid * PI * 1.1);
  return base + evalPiecewise28_2(uMid * 28.0 - uTime * 28.0 + 3.5, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.265 + 0.210 * uBack - 0.016 * sin(uBack * PI);
  return base + evalPiecewise28_3(uBack * 28.0 - uTime * 28.0 + 8.5, phase);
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

// Disjoint slot mask for LEFT-TO-RIGHT advancing signed institutional quotes (ZERO AA edge fringing!)
float quoteSlotMask(vec2 uvMid, float slot, float side, float uTime, float phase, float halfW) {
  float uPos = fract(slot + uTime);
  float dx = abs(uvMid.x - uPos);
  if (dx > halfW) return 0.0;
  float anchorV = (side > 0.0) ? spline1Y(uPos, uTime, phase) : spline2Y(uPos, uTime, phase);
  float mx = 1.0 - smoothstep(halfW * 0.74, halfW, dx);
  float my = (side > 0.0)
    ? smoothstep(anchorV - 0.006, anchorV + 0.012, uvMid.y)
    : (1.0 - smoothstep(anchorV - 0.012, anchorV + 0.006, uvMid.y));
  return mx * my;
}

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 cobaltChiaroscuroDither(vec3 linCol, vec2 px) {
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
  // 1) TRUE 3D CINEMA CAMERA + DRAMATIC LEFT-TO-RIGHT CHIAROSCURO FALLOFF
  // Bright luminous electric cerulean-cobalt atmospheric bloom on LEFT (#105BE8 -> #3DB8FF)
  // plunging cleanly into velvety obsidian-navy (#010612) RIGHT / UPPER-RIGHT copy corridor!
  // =========================================================================
  vec3 ro = vec3(-0.026 * s1, 0.012 * c1, 2.38 + 0.020 * c1);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.12;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep velvety obsidian-navy right-side base (#010612) with dramatic electric cerulean-cobalt left key bloom!
  vec3 bgAtm = vec3(0.00025, 0.00095, 0.0044);

  // Primary bright electric cerulean-cobalt key pool anchored on LEFT behind towering bokeh numerals
  vec2 dLeftHero = (uv - vec2(0.08 + 0.018 * s1, 0.52 + 0.014 * c1)) * vec2(1.42, 1.16);
  float glowLeftHero = exp(-dot(dLeftHero, dLeftHero) * 2.35);

  vec2 dLeftCore = (uv - vec2(0.06 + 0.014 * c1, 0.62)) * vec2(2.05, 1.65);
  float glowLeftCore = exp(-dot(dLeftCore, dLeftCore) * 2.60);

  vec2 dLowLeft = (uv - vec2(0.24 + 0.016 * s1, 0.16)) * vec2(1.38, 2.05);
  float glowLowLeft = exp(-dot(dLowLeft, dLowLeft) * 2.30);

  // Subtle diagonal luminescence tracking ascending breakout curve, plunging sharply into obsidian right corridor!
  float chiaroscuroMask = smoothstep(0.94, 0.16, uv.x);
  float glowDiag = exp(-pow(((uv.y - 0.18) - (uv.x - 0.04) * 0.30) * 3.5, 2.0)) * chiaroscuroMask;

  bgAtm += vec3(0.0080, 0.0620, 0.275) * glowLeftHero * 0.96;
  bgAtm += vec3(0.0160, 0.1250, 0.390) * glowLeftCore * 0.42;
  bgAtm += vec3(0.0038, 0.0320, 0.145) * glowLowLeft * 0.56;
  bgAtm += vec3(0.0024, 0.0240, 0.102) * glowDiag * 0.36;

  // Dramatic obsidian-navy RIGHT / UPPER-RIGHT copy corridor (uv.x >= 0.54, uv.y >= 0.48)
  float copyCalm = smoothstep(0.46, 0.80, uv.x) * smoothstep(0.40, 0.72, uv.y);
  bgAtm *= mix(1.0, 0.24, copyCalm);

  // Subtle velvety obsidian-cobalt mist modulation (prevents flat void in copy corridor: qCenterStd >= 4.8!)
  float atmNoise = vnoise(uv * vec2(4.4, 2.8));
  bgAtm += vec3(0.0004, 0.0032, 0.0155) * atmNoise * mix(1.0, 0.55, copyCalm);

  // Steeper 3D oblique vanishing perspective plane (yaw=0.34, pitch=+0.062 — distinct architecture from n36_04!)
  float yawMid = 0.34;
  float pitchMid = 0.062;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  float focusDist = 2.62;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, 1x L->R DRIFT): FRAMELESS DENSE FLOATING NUMERIC QUOTE WALL (Channel R)
  // ZERO boxy rectangular wireframe grid lines — pure cinematic floating quote space like library_ref_01!
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.95), nOblique, uOblique, vOblique, vec2(4.05, 2.38), 0.56, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Creamy shallow-DOF bokeh across far floating quote wall (deeper blur on right obsidian depth!)
  float cocFarPx = clamp(smoothstep(0.28, 2.40, abs(tFar - focusDist)) * 9.5 + 6.4, 6.4, 15.8) * resScale;

  vec3 farLayer = vec3(0.0);

  // Ultra-subtle sparse floating crosshair registration ticks (NO lines, NO boxes — tiny institutional depth sparks!)
  vec2 tickCoord = vec2((uvFar.x - uTime * 1.0) * 11.0, ((1.0 - uvFar.y) - 0.05) / (0.90 / 10.0));
  vec2 tickFrac = abs(fract(tickCoord) - 0.5);
  vec2 tickFw = max(fwidth(tickCoord), vec2(0.001));
  float tickNyq = 1.0 - smoothstep(0.25, 0.55, max(tickFw.x, tickFw.y));
  float crossH = (1.0 - smoothstep(0.004, 0.016 + tickFw.y * 1.4, abs(tickFrac.y - 0.5))) * (1.0 - smoothstep(0.04, 0.08, abs(tickFrac.x - 0.5)));
  float crossV = (1.0 - smoothstep(0.004, 0.016 + tickFw.x * 1.4, abs(tickFrac.x - 0.5))) * (1.0 - smoothstep(0.04, 0.08, abs(tickFrac.y - 0.5)));
  float edgeAtten = smoothstep(0.0, 0.14, uvFar.x) * smoothstep(1.0, 0.78, uvFar.x)
                  * smoothstep(0.0, 0.12, uvFar.y) * smoothstep(1.0, 0.76, uvFar.y);
  farLayer += vec3(0.008, 0.072, 0.240) * max(crossH, crossV) * 0.22 * tickNyq * edgeAtten * mix(1.0, 0.25, copyCalm);

  // Channel R: Frameless 11x10 Dense Floating Quote Wall (110 unique numbers, resolution-scaled coarse-mip early-out!)
  float probeRLod = clamp(4.2 + log2(max(0.25, resScale)), 2.2, 4.2);
  float probeR = sampleCanvasClampedLod(uCanvasTex, uvFar, probeRLod).r;
  if (probeR > 0.0002) {
    float colF = mod(tickCoord.x, 11.0);
    if (colF < 0.0) colF += 11.0;
    int cIdx = clamp(int(floor(colF)), 0, 10);
    int rIdx = clamp(int(floor(tickCoord.y)), 0, 9);

    float cellSeed = hash12(vec2(float(cIdx) * 1.93 + 2.3, float(rIdx) * 2.41 + 4.7));
    float cellSpark = smoothstep(0.66, 0.96, cellSeed) * (0.78 + 0.22 * sin(uPhase + float(cIdx) * 1.2 - float(rIdx) * 0.8));
    float cellCocPx = mix(cocFarPx, max(5.2 * resScale, cocFarPx * 0.80), cellSpark);
    float rBokeh = sampleBokehChannel(uvFar, dFarDx, dFarDy, cellCocPx, 0);

    // Dramatic left-bright cerulean -> right obsidian-cobalt falloff matching background chiaroscuro!
    float depthFade = mix(0.96, 0.26, smoothstep(0.12, 0.88, uv.x)) * mix(1.0, 0.56, copyCalm);
    vec3 cobBase = mix(vec3(0.018, 0.165, 0.720), vec3(0.085, 0.440, 1.180), smoothstep(0.18, 0.68, rBokeh));
    vec3 matTint = mix(cobBase, vec3(0.240, 0.720, 1.360), cellSpark * 0.48);
    float sparkGain = 1.0 + 0.24 * cellSpark;

    farLayer += matTint * pow(max(rBokeh, 0.0), 1.34) * depthFade * 0.62 * sparkGain;
    farLayer += vec3(0.008, 0.072, 0.310) * rBokeh * depthFade * 0.18 * sparkGain;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.40): 3RD RECEDING SAPPHIRE-COBALT DEPTH TRENDLINE
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.40), nOblique, uOblique, vOblique, vec2(3.22, 1.94), 0.44, tBack);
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
    float halo3 = 1.0 / (1.0 + pow(dPx3 / (10.5 * resScale), 2.0));
    float below3 = smoothstep(pxStepYBack * 2.5, -pxStepYBack * 2.5, uvBack.y - y3);
    float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 13.5) * smoothstep(0.02, 0.14, uvBack.y);
    float fade3 = (1.0 - copyCalm * 0.78) * mix(0.88, 0.42, smoothstep(0.18, 0.92, uv.x));

    farLayer += vec3(0.0020, 0.0185, 0.078) * veil3 * 0.36 * fade3;
    farLayer += vec3(0.020, 0.165, 0.620) * halo3 * 0.18 * fade3;
    farLayer += vec3(0.095, 0.420, 1.020) * core3 * 0.36 * fade3;
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, L->R ADVANCING): BREAKOUT CURVE + AREA-FILL WASH + VOLUME BARS + PLATINUM BENCHMARK + UNSTEMMED QUOTES
  // Curve 1 = Luminous Electric Sky-Cyan -> Ice-White (#5CE6FF -> #E8FCFF)
  // Curve 2 = Cool Silver-Platinum / Soft Ice-Gold Secondary Benchmark (#DCE8FF / #EBDAB4)
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(2.72, 1.66), 0.36, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  // Tack-sharp center-to-mid-right focal plane, smooth cinema prime-lens falloff at far oblique edges
  float cocMidPx = smoothstep(0.54, 1.55, abs(tMid - focusDist)) * 4.4 * resScale;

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

    // Unidirectional luminous crest shimmer glides advancing LEFT-TO-RIGHT (1x/loop!)
    float glide1 = fract(uTime + 0.14);
    float dG1 = abs(uvMid.x - glide1);
    dG1 = min(dG1, 1.0 - dG1);
    float crestGlide1 = exp(-pow(dG1 / 0.16, 2.0));

    float glide2 = fract(uTime + 0.60);
    float dG2 = abs(uvMid.x - glide2);
    dG2 = min(dG2, 1.0 - dG2);
    float crestGlide2 = exp(-pow(dG2 / 0.16, 2.0));

    // Luminous translucent cerulean-to-cobalt vertical gradient area-fill wash beneath Curve 1
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    float dy1 = max(0.0, y1 - uvMid.y);
    float topBand1 = exp(-dy1 * 22.0);
    float curtain1 = exp(-dy1 * 7.2);
    vec3 curtainTint = mix(vec3(0.0022, 0.0220, 0.098), vec3(0.0240, 0.1850, 0.440), topBand1);
    float segF1 = uvMid.x * 28.0 - uTime * 28.0;
    float curtainSheen = 0.86 + 0.14 * sin(segF1 * PI * 0.5) + 0.30 * crestGlide1 * topBand1;
    midLayer += curtainTint * below1 * curtain1 * smoothstep(0.03, 0.12, uvMid.y) * curtainSheen * 0.94;

    // Subtle crisp institutional bottom volume histogram bars anchored strictly along bottom baseline beneath Curve 1!
    float volW = mod(segF1, 28.0);
    if (volW < 0.0) volW += 28.0;
    int barIdx = clamp(int(floor(volW)), 0, 27);
    float barLocalX = fract(volW) - 0.5;
    float barEdgePx = (0.31 - abs(barLocalX)) / max(28.0 * pxStepX, 0.0001);
    float barMaskX = smoothstep(-0.8 * resScale, 0.8 * resScale, barEdgePx);
    float barBaseV = 0.068;
    float maxBarTop = min(y1 - 0.040, y2 - 0.032);
    float barH = VOL28[barIdx] * (0.095 + 0.012 * sin(uPhase + float(barIdx) * 1.1));
    float barTopV = min(barBaseV + barH, max(barBaseV, maxBarTop));
    if (barTopV > barBaseV + 0.008 && barMaskX > 0.01) {
      float inBarY = smoothstep(barBaseV - pxStepY * 1.5, barBaseV + pxStepY * 1.5, uvMid.y)
                   * (1.0 - smoothstep(barTopV - pxStepY * 1.5, barTopV + pxStepY * 1.5, uvMid.y));
      float barGrad = clamp((uvMid.y - barBaseV) / max(0.01, barTopV - barBaseV), 0.0, 1.0);
      float barCap = exp(-pow(abs(uvMid.y - barTopV) / (pxStepY * 2.2), 2.0));
      float barFadeX = smoothstep(0.05, 0.16, uvMid.x) * (1.0 - smoothstep(0.86, 0.96, uvMid.x));
      vec3 barFill = mix(vec3(0.005, 0.048, 0.175), vec3(0.042, 0.275, 0.580), barGrad * barGrad);
      midLayer += barFill * barMaskX * inBarY * barFadeX * 0.46;
      midLayer += vec3(0.280, 0.780, 1.240) * barMaskX * barCap * barFadeX * 0.36;
    }

    // Jewel-crisp analytical 28-node splines with tight Lorentzian optical glow
    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = (1.0 - smoothstep(1.25 * resScale, (2.35 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
    float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.2 + cocMidPx * 1.0) * resScale), 2.0));
    float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.6 + cocMidPx * 1.3) * resScale), 2.0));

    float core2 = (1.0 - smoothstep(0.95 * resScale, (1.92 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
    float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.8 + cocMidPx * 0.9) * resScale), 2.0));
    float wide2 = 1.0 / (1.0 + pow(dPx2 / ((6.8 + cocMidPx * 1.1) * resScale), 2.0));

    // Curve 1 (Primary Institutional Breakout Hero: Electric Sky-Cyan #5CE6FF -> Incandescent Ice-White #E8FCFF)
    vec3 skyHalo = mix(vec3(0.060, 0.600, 1.180), vec3(0.220, 0.880, 1.380), crestGlide1 * 0.70);
    vec3 skyCore = mix(vec3(0.620, 1.260, 1.500), vec3(1.040, 1.440, 1.540), crestGlide1 * 0.60);
    midLayer += vec3(0.012, 0.135, 0.380) * wide1 * (0.14 + 0.08 * crestGlide1);
    midLayer += skyHalo * halo1 * (0.36 + 0.22 * crestGlide1);
    midLayer += skyCore * core1 * (1.18 + 0.22 * crestGlide1);

    // Subtle dark separation moat behind Curve 2 so warm silver-platinum / soft ice-gold stays crisp over the cerulean curtain!
    float platSep = exp(-pow(dPx2 / ((6.8 + cocMidPx) * resScale), 2.0)) * 0.40;
    midLayer *= (1.0 - platSep * (1.0 - core1 * 0.85));

    // Curve 2 (Secondary Channel Benchmark: Cool Silver-Platinum / Soft Ice-Gold #DCE8FF / #EBDAB4 — crisp material contrast!)
    vec3 platHalo = mix(vec3(0.760, 0.660, 0.420), vec3(1.020, 0.900, 0.620), crestGlide2 * 0.65);
    vec3 platCore = mix(vec3(1.260, 1.180, 0.960), vec3(1.440, 1.380, 1.200), crestGlide2 * 0.58);
    midLayer += vec3(0.180, 0.155, 0.095) * wide2 * (0.10 + 0.06 * crestGlide2);
    midLayer += platHalo * halo2 * (0.28 + 0.16 * crestGlide2);
    midLayer += platCore * core2 * (1.02 + 0.18 * crestGlide2);

    // Crisp DIAMOND / CROSSHAIR vertex nodes directly on major Curve 1 crests & troughs (2-neighbor C1-tapered -> ZERO seam!)
    float baseSeg1 = floor(segF1);
    for (int k = 0; k < 2; k++) {
      float segIdx = baseSeg1 + float(k);
      float winTaper = 1.0 - smoothstep(0.46, 0.90, abs(segF1 - segIdx));
      if (winTaper <= 0.001) continue;

      float nodeUMid = (segIdx + uTime * 28.0) / 28.0;
      float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
      float prevY1 = spline1Y(nodeUMid - (1.0 / 28.0), uTime, uPhase);
      float nextY1 = spline1Y(nodeUMid + (1.0 / 28.0), uTime, uPhase);
      float nodeProm = smoothstep(0.012, 0.032, abs(nodeY1 - 0.5 * (prevY1 + nextY1)));
      if (nodeProm > 0.05) {
        vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
        float rNode = length(dNode);
        float rDia = abs(dNode.x) + abs(dNode.y); // Crisp institutional diamond SDF!
        float dNG = abs(nodeUMid - glide1);
        dNG = min(dNG, 1.0 - dNG);
        float nodePulse = (0.82 + 0.18 * sin(uPhase + segIdx * 1.35)) * nodeProm * (1.0 + 0.45 * exp(-pow(dNG / 0.16, 2.0)));
        float diaCore = (1.0 - smoothstep(3.2 * resScale, (5.2 + cocMidPx * 0.8) * resScale, rDia)) / dofBlur1;
        float diaRing = (1.0 - smoothstep(0.9 * resScale, (2.0 + cocMidPx * 0.6) * resScale, abs(rDia - 7.8 * resScale))) * winTaper / dofBlur1;
        float xHair = max(
          exp(-pow(dNode.y / (1.25 * resScale), 2.0)) * exp(-pow(dNode.x / (14.5 * resScale), 2.0)),
          exp(-pow(dNode.x / (1.25 * resScale), 2.0)) * exp(-pow(dNode.y / (14.5 * resScale), 2.0))
        ) * winTaper;
        float nHalo = (1.0 / (1.0 + pow(rNode / ((8.5 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode / (30.0 * resScale), 2.0)) * winTaper;
        midLayer += vec3(0.08, 0.72, 1.26) * nHalo * 0.32 * nodePulse;
        midLayer += vec3(0.32, 0.96, 1.40) * (diaRing * 0.68 + xHair * 0.42) * nodePulse;
        midLayer += vec3(0.94, 1.40, 1.54) * diaCore * 1.06 * nodePulse;
      }
    }

    // Crisp silver-platinum diamond vertex nodes directly on major Curve 2 inflections (2-neighbor C1-tapered -> ZERO seam!)
    float segF2 = uvMid.x * 28.0 - uTime * 28.0 + 3.5;
    float baseSeg2 = floor(segF2);
    for (int k2 = 0; k2 < 2; k2++) {
      float segIdx2 = baseSeg2 + float(k2);
      float winTaper2 = 1.0 - smoothstep(0.46, 0.90, abs(segF2 - segIdx2));
      if (winTaper2 <= 0.001) continue;

      float nodeUMid2 = (segIdx2 - 3.5 + uTime * 28.0) / 28.0;
      float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
      float prevY2 = spline2Y(nodeUMid2 - (1.0 / 28.0), uTime, uPhase);
      float nextY2 = spline2Y(nodeUMid2 + (1.0 / 28.0), uTime, uPhase);
      float nodeProm2 = smoothstep(0.012, 0.030, abs(nodeY2 - 0.5 * (prevY2 + nextY2)));
      if (nodeProm2 > 0.05) {
        vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
        float rNode2 = length(dNode2);
        float rDia2 = abs(dNode2.x) + abs(dNode2.y);
        float dNG2 = abs(nodeUMid2 - glide2);
        dNG2 = min(dNG2, 1.0 - dNG2);
        float nodePulse2 = (0.82 + 0.18 * sin(uPhase + segIdx2 * 1.25 + 1.4)) * nodeProm2 * (1.0 + 0.45 * exp(-pow(dNG2 / 0.16, 2.0)));
        float diaCore2 = (1.0 - smoothstep(2.6 * resScale, (4.4 + cocMidPx * 0.8) * resScale, rDia2)) / dofBlur1;
        float nHalo2 = (1.0 / (1.0 + pow(rNode2 / ((7.2 + cocMidPx * 1.2) * resScale), 2.0))) * exp(-pow(rNode2 / (26.0 * resScale), 2.0)) * winTaper2;
        midLayer += vec3(0.92, 0.78, 0.48) * nHalo2 * 0.28 * nodePulse2;
        midLayer += vec3(1.42, 1.34, 1.14) * diaCore2 * 0.94 * nodePulse2;
      }
    }
  }

  // Channel G: Direct-Floating Unstemmed Signed Institutional Quotes (▲ +XX.XX Glacial-Mint / ▼ -XX.XX Lifted Coral-Rose!)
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
    // Disjoint negative slot masks paired with lossless Channel G alpha bands -> ZERO AA edge fringing & ZERO bloom bleed!
    float negMid = 0.0;
    negMid = max(negMid, quoteSlotMask(uvMid,  7.5 / 28.0, -1.0, uTime, uPhase, 0.062));
    negMid = max(negMid, quoteSlotMask(uvMid, 13.5 / 28.0, -1.0, uTime, uPhase, 0.062));
    negMid = max(negMid, quoteSlotMask(uvMid, 19.5 / 28.0, -1.0, uTime, uPhase, 0.062));

    // Positive ▲ glacial-mint (#46F5BA) vs Negative ▼ lifted crisp coral-rose (#FF7C8F)
    vec3 bloom2Col = mix(vec3(0.014, 0.300, 0.230), vec3(0.460, 0.110, 0.165), negMid);
    vec3 bloom1Col = mix(vec3(0.065, 0.780, 0.540), vec3(0.950, 0.260, 0.365), negMid);

    midLayer += bloom2Col * (gBloom2 * gBloom2) * 0.13;
    midLayer += bloom1Col * (gBloom1 * gBloom1) * 0.19;

    float gPow = pow(max(gSharp, 0.0), 1.28);
    float tiltFocusAtten = mix(1.0, 0.85, smoothstep(0.65, 3.8, cocMidPx));

    vec3 posText = mix(vec3(0.10, 0.88, 0.62), vec3(0.60, 1.44, 1.14), smoothstep(0.46, 0.92, gSharp));
    vec3 negText = mix(vec3(1.06, 0.34, 0.44), vec3(1.48, 0.68, 0.78), smoothstep(0.38, 0.80, gSharp));

    vec3 textTint = mix(posText, negText, negMid);
    float negLift = mix(1.0, 1.22, negMid);
    midLayer += textTint * gPow * 0.98 * tiltFocusAtten * negLift;
  }

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x L->R DRIFT): TOWERING ELECTRIC CERULEAN-COBALT PRIME-LENS BOKEH + Z-OCCLUSION (Channel B)
  // Flat-top Nyquist-coupled VOGEL12 (centerW=0.78) + lossless coarse-mip early-out!
  // Physically occludes far quote wall behind front giant bokeh numerals!
  // =========================================================================
  float yawNear = 0.20;
  vec3 nNear = normalize(vec3(sin(yawNear), 0.02, cos(yawNear)));
  vec3 uNear = normalize(cross(vec3(0.0, 1.0, 0.0), nNear));
  vec3 vNear = cross(nNear, uNear);

  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.88), nNear, uNear, vNear, vec2(1.44, 0.90), 0.20, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeBLod = clamp(5.8 + log2(max(0.25, resScale)), 3.8, 5.8);
  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, probeBLod).b;
  if (probeB > 0.0002) {
    float cocNearPx = clamp(44.0 + (1.0 - uv.x) * 16.0, 42.0, 60.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    vec2 caShift = vec2(3.8 * resScale, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Bright luminous electric cerulean-cobalt key bloom on LEFT giant bokeh, softer on lower foreground!
    float leftHeroBoost = mix(0.76, 1.32, smoothstep(0.46, 0.04, uv.x) * smoothstep(0.26, 0.56, uv.y));
    vec3 fgCol = vec3(
      0.115 * mix(bBokeh, bShiftR, 0.35),
      0.560 * bBokeh,
      1.480 * mix(bBokeh, bShiftB, 0.35)
    );
    fgEmit += fgCol * (0.46 + 0.54 * bBokeh) * 0.56 * leftHeroBoost;
    fgEmit += vec3(0.018, 0.130, 0.440) * probeB * 0.20 * leftHeroBoost;
  }

  // True physical Z-depth occlusion: near-plane giant bokeh occludes far matrix; focal signed quotes separate razor-clean!
  float occMidText = smoothstep(0.025, 0.38, max(gSharp, max(gBloom1 * 0.96, gBloom2 * 0.80))) * 0.78;
  float occFar = clamp(smoothstep(0.03, 0.38, bBokeh) * 0.94 + occMidText, 0.0, 0.95);
  float occMid = smoothstep(0.08, 0.56, bBokeh) * 0.32;
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Asymmetric cinema chiaroscuro lens vignette: luminous LEFT key, deep velvety obsidian-navy RIGHT periphery!
  vec2 vc = (uv - vec2(0.32, 0.46)) * vec2(1.02, 1.12);
  float vig = 1.0 - 0.32 * dot(vc, vc) * 1.38;
  col *= clamp(vig, 0.44, 1.0);

  fragColor = vec4(cobaltChiaroscuroDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n40_07',
  conceptId: 'c40_09',
  filename: '3D parallax cobalt blue floating stock quotes trend curve DOF 4K loop.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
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
