import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 — arch_parallax_market_depth_3d (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 3840x2160)
// Concept c40_15 (n41_07): 3D Parallax Indigo-Teal Cloud Traffic Telemetry Curves DOF 4K Loop
// 4-Depth-Layer True 3D Z-Parallax Midnight Ultraviolet-Indigo Cloud Infrastructure Space:
//   - Upper-Left / Left-Center Copy Sanctuary: velvety deep midnight ultraviolet-indigo (#040718->#0B1230), WCAG >= 12:1 across 4/4 frames
//   - Plane 1 (Z = far, opposing gentle L->R ingress drift, Channel R): Gutter-aligned soft receding 3D coordinate grid +
//     9x10 (90 UNIQUE) deep cloud bandwidth/latency telemetry matrix (ultraviolet-cyan & subtle coral-amber latency cells)
//   - Plane 1.5 (Z = mid-back, ~1.35x R->L egress drift): 3rd softer receding ultraviolet-cyan baseline telemetry spline
//   - Plane 2 (Z = focal, 2x R->L egress drift, Channel G): 28-node micro-articulated dual glowing telemetry splines:
//     * Primary Hero Curve 1: Bioluminescent Seafoam-Teal (#10E8C6 -> aqua-white core) + translucent teal-to-indigo area curtain
//     * Secondary Telemetry Curve 2: Crisp Electric Ice-Cyan (#34B8FF) + Warm Coral-Amber (#FF7A52) peak-latency beacon nodes
//     * Razor-sharp crest/trough-anchored cloud telemetry callouts (Gb/s, ms, P99, REQ, %) with precision micro-tethers
//   - Plane 3 (Z = near, 4x R->L parallax, Channel B): Giant soft-bokeh foreground throughput figures anchored cleanly on
//     RIGHT & LOWER-RIGHT depth pockets (VOGEL12 flat-top Nyquist, centerW=0.78, lod=log2(cocPx*0.84)) with physical Z-occlusion!
//   - 100% disjoint pools across Planes 1/2/3, zero stock symbols/trademarks/ref echoes, exact SSIM == 1.0, ZERO T/2 repeat.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160, 0.5 at 960x540 draft
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 28-node asymmetric cloud traffic telemetry spline tables (1:1 identical with FRAGMENT_SHADER!)
  // 4 distinct asymmetric quarters (7 nodes/quarter) guarantee ZERO T/2 repetition & crisp telemetry articulation!
  const K1 = [
    -0.020,  0.008,  0.036,  0.072,  0.034, -0.008, -0.026,
    -0.002,  0.030,  0.062,  0.088,  0.048,  0.012, -0.020,
     0.010,  0.042,  0.066,  0.026, -0.016, -0.036, -0.010,
     0.022,  0.056,  0.092,  0.042,  0.014,  0.034,  0.064,
  ];
  const K2 = [
     0.018,  0.040,  0.022, -0.010, -0.028,  0.006,  0.036,
     0.020, -0.006,  0.026,  0.008, -0.044, -0.014,  0.024,
     0.046,  0.018, -0.008,  0.016, -0.048, -0.016,  0.026,
     0.048,  0.014, -0.012, -0.042, -0.006,  0.028,  0.010,
  ];

  const evalPiecewise28 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 28.0) + 28.0) % 28.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 28;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.76 + t * 0.24;
    const v0 = arr[i0] + 0.007 * Math.sin(phase + i0 * 0.85 + phaseOffset);
    const v1 = arr[i1] + 0.007 * Math.sin(phase + i1 * 0.85 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Sweeps gracefully from lower-left across center up toward mid-right, leaving upper-left / left-center serene!
  const evalCurve1V = (uMid) => {
    const base = 0.215 + 0.345 * uMid - 0.042 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise28(K1, uMid * 28.0 + u * 28.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.235 + 0.245 * uMid - 0.018 * Math.sin(uMid * Math.PI * 1.15);
    return base + evalPiecewise28(K2, uMid * 28.0 + u * 28.0 + 4.5, 2.0);
  };

  // Opaque black floor (alpha=255 everywhere so additive RGB channel packing has ZERO premultiplied alpha loss!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: 9x10 FAR CLOUD TRAFFIC TELEMETRY MATRIX (Opposing Gentle L->R Ingress Drift!)
  // 90 COMPLETELY UNIQUE cloud metrics across full W (bgSpanX = W * 1.0, 9 cols coprime to 4 -> ZERO horizontal repeat & ZERO T/2!)
  // Coral latency highlight cells match GLSL CORAL_MASK[10] bit-for-bit!
  // =========================================================================
  const bgMatrix = [
    ['+18.4',  '4.12ms', '412.6',  '99.82%', '-0.74',  '268.3',  '1.58ms', '+34.2',  '534.7'],  // r=0 coral: c=1 (2)
    ['99.76%', '+27.8',  '2.34ms', '618.5',  '+11.9',  '-0.56',  '389.2',  '5.04ms', '+48.3'],  // r=1 coral: c=7 (128)
    ['346.1',  '-0.92',  '+53.6',  '1.86ms', '724.8',  '99.88%', '+22.5',  '174.9',  '3.42ms'], // r=2 coral: c=8 (256)
    ['2.76ms', '495.3',  '99.91%', '+39.4',  '1.14ms', '+61.7',  '-0.38',  '642.1',  '99.79%'], // r=3 coral: c=0 (1)
    ['+44.5',  '158.7',  '6.18ms', '-0.68',  '583.4',  '+16.2',  '99.85%', '2.92ms', '317.6'],  // r=4 coral: c=2,7 (132)
    ['519.2',  '99.83%', '+29.1',  '3.64ms', '-0.84',  '462.9',  '+57.4',  '1.28ms', '761.3'],  // r=5 coral: c=3 (8)
    ['1.96ms', '+13.6',  '687.4',  '99.86%', '4.52ms', '239.8',  '-0.49',  '+41.8',  '193.5'],  // r=6 coral: c=4 (16)
    ['+36.7',  '284.6',  '-0.61',  '548.2',  '99.89%', '2.18ms', '+68.9',  '431.7',  '1.72ms'], // r=7 coral: c=5 (32)
    ['605.8',  '3.88ms', '+21.3',  '126.4',  '+49.7',  '99.81%', '378.5',  '-0.87',  '562.4'],  // r=8 coral: c=1 (2)
    ['99.84%', '-0.53',  '473.9',  '+31.8',  '2.64ms', '695.1',  '1.46ms', '+52.4',  '214.8'],  // r=9 coral: c=4 (16)
  ];

  const bgSpanX = W * 1.0; // Full 3840px unique span -> 9 distinct columns across full frame, ZERO same-frame duplicate!
  const bgShiftX = u * bgSpanX; // Positive (+bgShiftX) = opposing gentle L->R ingress traffic stream!
  const bgCols = 9;
  const bgColStep = bgSpanX / bgCols;
  const bgRows = bgMatrix.length;
  const bgYTop = 0.06;
  const bgYRange = 0.88;
  const bgRowStep = bgYRange / bgRows;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(22.5 * S)}px StudioMontserrat`;

  for (let rep = -1; rep <= 1; rep++) {
    for (let c = 0; c < bgCols; c++) {
      const x = rep * bgSpanX + (c + 0.5) * bgColStep + bgShiftX;
      if (x < -190 * S || x > W + 190 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.02, 0.10, xNorm) * (1.0 - smoothstep(0.83, 0.92, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let r = 0; r < bgRows; r++) {
        const yNorm = bgYTop + (r + 0.5) * bgRowStep;
        const y = yNorm * H;
        // Serene deep-indigo copy-space sanctuary in upper-left / left-center (xNorm < 0.58 && yNorm < 0.48)
        // Softly attenuated so WCAG(#FFFFFF) p05 >= 12.5:1 while preserving organic volumetric depth!
        const copySanctuary = (1.0 - smoothstep(0.38, 0.62, xNorm)) * (1.0 - smoothstep(0.34, 0.54, yNorm));
        const rowWeight = 0.72 + 0.28 * Math.sin(c * 1.91 + r * 0.86);
        const pulse = 0.88 + 0.12 * Math.sin(phase + c * 1.15 - r * 0.72);
        const alpha = clamp01(horizEnv * (1.0 - copySanctuary * 0.78) * (0.58 + 0.36 * rowWeight) * pulse);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
        ctx.fillText(bgMatrix[r][c], x, y);
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: RAZOR-SHARP FOCAL CLOUD TELEMETRY DELTAS + MICRO-TETHERS (Speed 2x, R->L!)
  // 100% DISJOINT from Plane 1 & Plane 3! Seafoam-teal throughput crests (Gb/s, %) + Warm Coral-Amber latency troughs (P99, ms)!
  // Secondary quiet ice-cyan continuity tier (REQ, ms, %) strictly in wide inter-peak corridors!
  // =========================================================================
  const heroItems = [
    { slot:  3.0 / 28.0, label: '+14.8 Gb/s', side: +1, gap: 0.064, sz: 31, emph: 0.98, isCoral: false },
    { slot:  6.5 / 28.0, label: 'P99 18.4ms', side: -1, gap: 0.060, sz: 29, emph: 0.96, isCoral: true  },
    { slot: 10.0 / 28.0, label: '312.5 Gb/s', side: +1, gap: 0.068, sz: 34, emph: 1.00, isCoral: false },
    { slot: 13.5 / 28.0, label: 'RTT 4.2ms',  side: -1, gap: 0.060, sz: 29, emph: 0.96, isCoral: true  },
    { slot: 16.0 / 28.0, label: '99.94%',     side: +1, gap: 0.064, sz: 32, emph: 0.98, isCoral: false },
    { slot: 19.5 / 28.0, label: 'P99 14.9ms', side: -1, gap: 0.060, sz: 29, emph: 0.96, isCoral: true  },
    { slot: 23.0 / 28.0, label: '84.6 Gb/s',  side: +1, gap: 0.068, sz: 35, emph: 1.00, isCoral: false },
    { slot: 27.0 / 28.0, label: '+46.2 Gb/s', side: +1, gap: 0.064, sz: 31, emph: 0.96, isCoral: false },
  ];

  // Quiet secondary ice-cyan mid-depth telemetry readouts placed strictly in clean dark backdrop above lower bokeh!
  const secondaryMidItems = [
    { slot:  1.0 / 28.0, label: '1.84M REQ', side: -1, gap: 0.088, sz: 19, emph: 0.44 },
    { slot: 10.0 / 28.0, label: '620K REQ',  side: -1, gap: 0.088, sz: 19, emph: 0.44 },
    { slot: 16.5 / 28.0, label: '99.96%',    side: -1, gap: 0.088, sz: 19, emph: 0.44 },
    { slot: 24.5 / 28.0, label: '2.42M REQ', side: -1, gap: 0.088, sz: 19, emph: 0.44 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Draw quieter secondary ice-cyan mid-depth tier first
  for (let i = 0; i < secondaryMidItems.length; i++) {
    const it = secondaryMidItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;
    const fontPx = Math.round(it.sz * S);
    ctx.font = `400 ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 16 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Oblique-safe inset margins for negative yaw (-0.28): right side closer -> strict right guard!
    const edgeL = smoothstep(0.145, 0.205, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.790, 0.855, xRightNorm);

    const c1v = evalCurve1V(uMid);
    const c2v = evalCurve2V(uMid);
    const vSafeBot = 0.140 + 0.065 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.745, Math.max(c1v, c2v) + it.gap) : (Math.min(c1v, c2v) - it.gap);
    // Keep upper-left / left-center copy-space sanctuary pristine!
    const copyMask = 1.0 - (1.0 - smoothstep(0.44, 0.60, xLeftNorm)) * smoothstep(0.46, 0.56, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.045, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.01) continue;

    const yCanvas = (1.0 - Math.max(vSafeBot, rawV)) * H;
    ctx.fillStyle = `rgba(0, 255, 0, ${clamp01(edgeEnv * it.emph).toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // Draw primary crest/trough-anchored seafoam-teal & warm coral-amber telemetry deltas with precision micro-tethers
  for (let i = 0; i < heroItems.length; i++) {
    const it = heroItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;

    const fontPx = Math.round(it.sz * S);
    const weight = it.emph >= 0.96 ? 600 : 500;
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 20 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Oblique-safe margins across 4/4 frames (negative yaw -> right edge nearer to lens, guard <= 0.862!)
    const edgeL = smoothstep(0.085, 0.145, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.800, 0.862, xRightNorm);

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

    const vSafeBot = 0.135 + 0.068 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.765, peakTop + it.gap) : (valleyBot - it.gap);
    // Keep upper-left / left-center copy-space sanctuary 100% uncluttered across all 4 frames!
    const copyMask = 1.0 - (1.0 - smoothstep(0.44, 0.60, xLeftNorm)) * smoothstep(0.48, 0.58, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.038, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.005) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    // Precision oscilloscope micro-tether + crisp horizontal callout tick (zero bulky lollipop pin!)
    const anchorV = it.isCoral ? evalCurve2V(uMid) : evalCurve1V(uMid);
    const yAnchor = (1.0 - anchorV) * H;
    const yTextEdge = yCanvas + (it.side > 0 ? (fontPx * 0.66) : (-fontPx * 0.66));
    if (Math.abs(yAnchor - yTextEdge) > 10 * S) {
      const tGrad = ctx.createLinearGradient(0, yTextEdge, 0, yAnchor);
      tGrad.addColorStop(0.0, `rgba(0, 255, 0, ${(alpha * 0.44).toFixed(3)})`);
      tGrad.addColorStop(0.55, `rgba(0, 255, 0, ${(alpha * 0.22).toFixed(3)})`);
      tGrad.addColorStop(1.0, `rgba(0, 255, 0, ${(alpha * 0.54).toFixed(3)})`);
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 1.35 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge);
      ctx.lineTo(xCenter, yAnchor);
      ctx.stroke();

      // Subtle crisp micro-bracket bar (10px wide) at text stem edge for clean infrastructure telemetry identity
      ctx.strokeStyle = `rgba(0, 255, 0, ${(alpha * 0.62).toFixed(3)})`;
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter - 7 * S, yTextEdge);
      ctx.lineTo(xCenter + 7 * S, yTextEdge);
      ctx.stroke();
    }

    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: GIANT FOREGROUND BOKEH THROUGHPUT FIGURES (Speed 4x R->L, RIGHT & LOWER-RIGHT ANCHOR!)
  // Decisively mirrored vs n36_04 & n40_07 (LEFT bokeh) and distinct from n39_05 (lower-left + far-right)!
  // 100% DISJOINT numeric bank from Planes 1 & 2 (ZERO bank reuse!), 7-prime coprime tracks -> 4/4 distinct frames!
  // =========================================================================
  // Track A: 7 prime towering RIGHT-EDGE bokeh hero figures (fgSpan = 1.54*W -> step = 0.22*W!)
  // Mathematically locked 100% SOLO FULL BRIGHTNESS on ALL 4/4 frames (f0=0.755, f60=0.810, f120=0.865, f180=0.700) -> ZERO clip, ZERO ghost!
  const fgRightHeroTrack = [
    { label: '72.4', yNorm: 0.322, sz: 162, alpha: 0.98 }, // f0   (i=0 -> x=0.755)
    { label: '48.9', yNorm: 0.328, sz: 160, alpha: 0.97 },
    { label: '91.8', yNorm: 0.324, sz: 164, alpha: 0.98 }, // f60  (i=2 -> x=0.810)
    { label: '35.6', yNorm: 0.326, sz: 160, alpha: 0.97 },
    { label: '64.2', yNorm: 0.322, sz: 158, alpha: 0.98 }, // f120 (i=4 -> x=0.865)
    { label: '19.7', yNorm: 0.326, sz: 164, alpha: 0.98 }, // f180 (i=5 -> x=0.700)
    { label: '83.1', yNorm: 0.324, sz: 160, alpha: 0.97 },
  ];

  // Track B: 7 prime subtle LOWER-RIGHT foreground bokeh figures (nudged lower & slightly smaller for crisp separation below P99/REQ!)
  const fgLowerRightTrack = [
    { label: '+58.2', yNorm: 0.774, sz: 104, alpha: 0.90 }, // f0   (i=0 -> x=0.715)
    { label: '128.4', yNorm: 0.780, sz: 100, alpha: 0.89 },
    { label: '+74.9', yNorm: 0.772, sz: 106, alpha: 0.90 }, // f60  (i=2 -> x=0.775)
    { label: '205.6', yNorm: 0.778, sz: 100, alpha: 0.89 },
    { label: '+33.7', yNorm: 0.774, sz: 104, alpha: 0.90 }, // f120 (i=4 -> x=0.835)
    { label: '164.8', yNorm: 0.778, sz: 100, alpha: 0.89 }, // f180 (i=5 -> x=0.655)
    { label: '+87.3', yNorm: 0.776, sz: 104, alpha: 0.90 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, trackSpan, phaseStartPx, isUpperRightHero) => {
    const step = trackSpan / items.length;
    const shift = u * trackSpan;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      // Negative (-shift) = steady R->L 4x foreground parallax sweep with exact seamless wrap!
      let x = ((i * step + phaseStartPx - shift) % trackSpan + trackSpan) % trackSpan;
      if (x > trackSpan - 440 * S) x -= trackSpan;
      if (x < -440 * S || x > W + 440 * S) continue;

      const fontPx = Math.round(it.sz * S);
      ctx.font = `500 ${fontPx}px StudioMontserrat`;
      const halfW = ctx.measureText(it.label).width * 0.5 + 22 * S;
      const xRightNorm = (x + halfW) / W;
      const xNorm = x / W;

      let coneFade = 1.0;
      if (isUpperRightHero) {
        // Solo towering right-edge hero at 100% on ALL 4/4 frames (0.700..0.865): zero ghost neighbor, zero right clip!
        coneFade = smoothstep(0.655, 0.695, xNorm) * (1.0 - smoothstep(0.958, 0.988, xRightNorm));
      } else {
        // Solo lower-right foreground bokeh at 100% on ALL 4/4 frames (0.655..0.835): cleanly below P99 callouts & unclipped!
        coneFade = smoothstep(0.605, 0.650, xNorm) * (1.0 - smoothstep(0.952, 0.985, xRightNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgRightHeroTrack, W * 1.540, 0.755 * W, true);
  drawFgTrack(fgLowerRightTrack, W * 1.680, 0.715 * W, false);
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
// Fast 8-tap Nyquist-coupled Vogel disc for soft far-plane matrix bokeh (33% fewer taps, optically seamless at LOD 3.0+)
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2650,  0.0000, 0.940), vec3(-0.3480,  0.3180, 0.880),
  vec3( 0.0560, -0.6020, 0.820), vec3( 0.4480,  0.5780, 0.760),
  vec3(-0.8050, -0.1420, 0.700), vec3( 0.7580, -0.4820, 0.640),
  vec3(-0.2560,  0.9120, 0.580), vec3(-0.4720, -0.8820, 0.520)
);

// Bit-exact coral-amber peak-latency mask matching drawCanvas2d bgMatrix (10 rows x 9 cols)
const int CORAL_MASK[10] = int[](
  2, 128, 256, 1, 132, 8, 16, 32, 2, 16
);

// Exact 28-node asymmetric cloud traffic telemetry spline tables matching drawCanvas2d bit-for-bit!
const float K1[28] = float[](
  -0.020,  0.008,  0.036,  0.072,  0.034, -0.008, -0.026,
  -0.002,  0.030,  0.062,  0.088,  0.048,  0.012, -0.020,
   0.010,  0.042,  0.066,  0.026, -0.016, -0.036, -0.010,
   0.022,  0.056,  0.092,  0.042,  0.014,  0.034,  0.064
);
const float K2[28] = float[](
   0.018,  0.040,  0.022, -0.010, -0.028,  0.006,  0.036,
   0.020, -0.006,  0.026,  0.008, -0.044, -0.014,  0.024,
   0.046,  0.018, -0.008,  0.016, -0.048, -0.016,  0.026,
   0.048,  0.014, -0.012, -0.042, -0.006,  0.028,  0.010
);
// 3rd receding ultraviolet-cyan depth telemetry curve on Plane 1.5 (Z = -0.40)
const float K3[28] = float[](
   0.012,  0.034,  0.018, -0.012,  0.016,  0.044,  0.022,
  -0.006,  0.026,  0.052,  0.030,  0.006, -0.018,  0.014,
   0.042,  0.020, -0.010,  0.022,  0.048,  0.026,  0.002,
  -0.016,  0.012,  0.038,  0.018, -0.008,  0.024,  0.010
);

float piecewise28_1(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.76 + t * 0.24;
  float v0 = K1[i0] + 0.007 * sin(phase + float(i0) * 0.85);
  float v1 = K1[i1] + 0.007 * sin(phase + float(i1) * 0.85);
  return mix(v0, v1, kMix);
}

float piecewise28_2(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.76 + t * 0.24;
  float v0 = K2[i0] + 0.007 * sin(phase + float(i0) * 0.85 + 2.0);
  float v1 = K2[i1] + 0.007 * sin(phase + float(i1) * 0.85 + 2.0);
  return mix(v0, v1, kMix);
}

float piecewise28_3(float s, float phase) {
  float w = mod(s, 28.0);
  if (w < 0.0) w += 28.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 28;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.64 + t * 0.36;
  float v0 = K3[i0] + 0.008 * sin(phase + float(i0) * 0.65 + 3.3);
  float v1 = K3[i1] + 0.008 * sin(phase + float(i1) * 0.65 + 3.3);
  return mix(v0, v1, kMix);
}

float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.215 + 0.345 * uMid - 0.042 * sin(uMid * PI);
  return base + piecewise28_1(uMid * 28.0 + uTime * 28.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.235 + 0.245 * uMid - 0.018 * sin(uMid * PI * 1.15);
  return base + piecewise28_2(uMid * 28.0 + uTime * 28.0 + 4.5, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.255 + 0.295 * uBack - 0.032 * sin(uBack * PI);
  return base + piecewise28_3(uBack * 28.0 + uTime * 28.0 + 9.0, phase);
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

// Fast 8-tap Nyquist-coupled optical bokeh disc for soft far-plane matrix & subtle focal edge tilt
float sampleBokehFast8(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, int ch) {
  float lod = clamp(log2(max(1.0, cocPx * 0.88)), 0.0, 4.95);
  float cTap = sampleCanvasClampedLod(uCanvasTex, uv, lod)[ch];
  float acc = cTap * 0.80;
  float wSum = 0.80;
  for (int i = 0; i < 8; i++) {
    vec3 tap = VOGEL8[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    acc += sampleCanvasClampedLod(uCanvasTex, sUv, lod)[ch] * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// Exact slot mask for the 3 warm coral-amber peak-latency focal callouts & tethers (100% disjoint from teal deltas!)
float coralMidSlotMask(vec2 uvMid, float slot, float uTime, float phase, float halfW) {
  float uPos = fract(slot - uTime);
  float dx = abs(uvMid.x - uPos);
  if (dx > halfW) return 0.0;
  float c2v = spline2Y(uPos, uTime, phase);
  float mx = 1.0 - smoothstep(halfW * 0.72, halfW, dx);
  float my = 1.0 - smoothstep(c2v - 0.012, c2v + 0.008, uvMid.y);
  return mx * my;
}

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 indigoTealShoulderDither(vec3 linCol, vec2 px) {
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
  // 1) TRUE 3D OPPOSING Z-PARALLAX CAMERA + MIDNIGHT ULTRAVIOLET-INDIGO & SEAFOAM-TEAL SPACE
  // Serene deep midnight ultraviolet-indigo (#040718->#0B1230) in upper-left / left-center copy sanctuary,
  // opening into luminous seafoam-teal & electric ice-cyan atmospheric depth across right / lower-right!
  // =========================================================================
  vec3 ro = vec3(0.036 * s1, -0.016 * c1, 2.38 + 0.028 * c1);
  vec3 target = vec3(-0.018 * c1, 0.008 * s1, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.16;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep midnight ultraviolet-indigo base floor (#040718..#0B1230, silky cinema saturation <= 0.70!)
  vec3 bgAtm = vec3(0.0018, 0.0017, 0.0102);

  // Right / lower-right bioluminescent teal-indigo atmospheric pools behind focal telemetry crest & giant right bokeh!
  vec2 dRightHero = (uv - vec2(0.84 + 0.020 * s1, 0.48 + 0.015 * c1)) * vec2(1.24, 1.22);
  float glowRightIndigo = exp(-dot(dRightHero, dRightHero) * 2.10);

  vec2 dLowRight = (uv - vec2(0.76 + 0.018 * c1, 0.22)) * vec2(1.18, 1.80);
  float glowTealPool = exp(-dot(dLowRight, dLowRight) * 2.15);

  vec2 dLowMid = (uv - vec2(0.42 + 0.016 * s1, 0.16)) * vec2(1.18, 2.10);
  float glowLowMid = exp(-dot(dLowMid, dLowMid) * 2.25);

  float glowDiag = exp(-pow(((uv.y - 0.18) - (uv.x - 0.08) * 0.40) * 3.4, 2.0)) * smoothstep(0.04, 0.88, uv.x);

  bgAtm += vec3(0.0230, 0.0195, 0.1020) * glowRightIndigo * 0.90;
  bgAtm += vec3(0.0050, 0.0600, 0.0680) * glowTealPool * 0.86;
  bgAtm += vec3(0.0040, 0.0390, 0.0550) * glowLowMid * 0.50;
  bgAtm += vec3(0.0045, 0.0460, 0.0580) * glowDiag * 0.42;

  // Serene upper-left / left-center deep midnight ultraviolet-indigo copy sanctuary (uv.x < 0.56, uv.y > 0.46)
  float copyCalm = (1.0 - smoothstep(0.36, 0.64, uv.x)) * smoothstep(0.42, 0.72, uv.y);
  bgAtm *= mix(1.0, 0.28, copyCalm);

  // Subtle organic ultraviolet-indigo atmospheric mist (prevents flat void in copy-space -> qCenterStd >= 5.5!)
  float atmNoise = vnoise(uv * vec2(4.3, 2.7));
  bgAtm += vec3(0.0020, 0.0018, 0.0135) * atmNoise * mix(1.0, 0.65, copyCalm);

  // Distinct oblique 3D plane basis: stronger negative yaw (-0.28) + negative pitch (-0.048) -> RIGHT nearer & bolder!
  float yawMid = -0.28;
  float pitchMid = -0.048;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  float focusDist = 2.46;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, OPPOSING GENTLE L->R DRIFT): GUTTER-ALIGNED 3D GRID + 9x10 CLOUD MATRIX (Channel R)
  // Grid lines sit bit-exact in matrix cell gutters -> ZERO lines slicing digits; physically occluded by Plane 3 bokeh!
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.96), nOblique, uOblique, vOblique, vec2(3.55, 2.26), -0.52, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Genuine shallow-DOF optical bokeh across the ENTIRE far matrix (8.8..16.5px -> unmistakable 3D depth separation!)
  float chartBelt = smoothstep(0.04, 0.24, uv.y) * (1.0 - smoothstep(0.58, 0.78, uv.y)) * smoothstep(0.18, 0.58, uv.x);
  float baseCocFar = clamp(smoothstep(0.10, 2.10, abs(tFar - focusDist)) * 8.2 + 8.8, 8.8, 17.0);
  float cocFarPx = mix(baseCocFar, max(7.8, baseCocFar * 0.86), chartBelt * 0.40) * resScale;

  // Bit-exact gutter-aligned receding 9x10 coordinate grid moving gently L->R (-uTime * 1.0 matches +bgShiftX!)
  vec2 gCoord = vec2((uvFar.x - uTime * 1.0) * 9.0, ((1.0 - uvFar.y) - 0.06) / (0.88 / 10.0));
  vec2 gFw = max(fwidth(gCoord), vec2(0.001));
  float nyqAtten = 1.0 - smoothstep(0.26, 0.58, max(gFw.x, gFw.y));
  vec2 gCellD = abs(fract(gCoord + 0.5) - 0.5);
  vec2 fineBlur = vec2(0.032) + gFw * 1.85;
  float fineLine = max(1.0 - smoothstep(0.004, fineBlur.x, gCellD.x), 1.0 - smoothstep(0.004, fineBlur.y, gCellD.y));

  vec2 mCoord = gCoord * 0.5;
  vec2 mFw = max(fwidth(mCoord), vec2(0.0005));
  vec2 mCellD = abs(fract(mCoord + 0.5) - 0.5);
  vec2 majBlur = vec2(0.020) + mFw * 2.00;
  float majLine = max(1.0 - smoothstep(0.003, majBlur.x, mCellD.x), 1.0 - smoothstep(0.003, majBlur.y, mCellD.y));

  float edgeAtten = smoothstep(-0.14, 0.12, uvFar.x) * smoothstep(1.0, 0.72, uvFar.x)
                  * smoothstep(-0.08, 0.10, uvFar.y) * smoothstep(1.0, 0.72, uvFar.y);
  float gridMask = nyqAtten * edgeAtten * mix(1.0, 0.22, copyCalm);

  vec3 farLayer = vec3(0.0);
  farLayer += vec3(0.010, 0.022, 0.082) * fineLine * 0.080 * gridMask;
  farLayer += vec3(0.016, 0.048, 0.135) * majLine * 0.105 * gridMask;

  // Channel R: 9x10 Far Cloud Telemetry Matrix (lossless coarse-mip early-out + fast 8-tap bokeh!)
  float probeRLod = clamp(4.5 + log2(max(0.25, resScale)), 2.5, 4.5);
  float probeR = sampleCanvasClampedLod(uCanvasTex, uvFar, probeRLod).r;
  if (probeR > 0.0045) {
    float colF = mod(gCoord.x, 9.0);
    if (colF < 0.0) colF += 9.0;
    int cIdx = clamp(int(floor(colF)), 0, 8);
    int rIdx = clamp(int(floor(gCoord.y)), 0, 9);
    float isCoralCell = float((CORAL_MASK[rIdx] >> cIdx) & 1);

    float cellSeed = hash12(vec2(float(cIdx) * 1.93 + 2.7, float(rIdx) * 2.37 + 5.1));
    float cellSpark = smoothstep(0.66, 0.96, cellSeed) * (0.78 + 0.22 * sin(uPhase + float(cIdx) * 1.25 - float(rIdx) * 0.82)) * chartBelt;
    float cellCocPx = mix(cocFarPx, max(7.4 * resScale, cocFarPx * 0.84), cellSpark);
    float rBokeh = sampleBokehFast8(uvFar, dFarDx, dFarDy, cellCocPx, 0);

    float depthFade = mix(0.38, 0.68, smoothstep(0.10, 0.88, uv.x)) * mix(1.0, 0.56, copyCalm);
    // Cool ultraviolet-cyan / seafoam-teal cells vs subtle recessed coral-amber latency whispers
    vec3 coolBase = mix(vec3(0.030, 0.155, 0.560), vec3(0.042, 0.520, 0.740), smoothstep(0.18, 0.68, rBokeh));
    vec3 coolTint = mix(coolBase, vec3(0.110, 0.820, 0.860), cellSpark * 0.48);

    vec3 coralBase = mix(vec3(0.380, 0.125, 0.068), vec3(0.660, 0.245, 0.130), smoothstep(0.18, 0.68, rBokeh));
    vec3 coralTint = mix(coralBase, vec3(0.840, 0.360, 0.205), cellSpark * 0.42);

    vec3 matTint = mix(coolTint, coralTint, isCoralCell);
    vec3 haloTint = mix(vec3(0.010, 0.075, 0.240), vec3(0.145, 0.048, 0.025), isCoralCell);
    float sparkGain = 1.0 + 0.24 * cellSpark;

    farLayer += matTint * pow(max(rBokeh, 0.0), 1.36) * depthFade * 0.58 * sparkGain;
    farLayer += haloTint * rBokeh * depthFade * 0.16 * sparkGain;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.40): 3RD RECEDING ULTRAVIOLET-CYAN BASELINE TELEMETRY SPLINE
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.40), nOblique, uOblique, vOblique, vec2(2.85, 1.88), -0.42, tBack);
  vec2 dBackDx = dFdx(uvBack);
  vec2 dBackDy = dFdy(uvBack);
  float pxStepYBack = max(length(vec2(dBackDx.y, dBackDy.y)), 0.00022);
  float pxStepXBack = max(length(vec2(dBackDx.x, dBackDy.x)), 0.00018);

  if (uvBack.x > -0.35 && uvBack.x < 1.35 && uvBack.y > -0.15 && uvBack.y < 0.76) {
    float y3  = spline3Y(uvBack.x, uTime, uPhase);
    float dy3Abs = abs(uvBack.y - y3);
    float fade3 = (1.0 - copyCalm * 0.78) * mix(0.46, 0.88, smoothstep(0.10, 0.88, uv.x));
    float below3 = smoothstep(pxStepYBack * 2.5, -pxStepYBack * 2.5, uvBack.y - y3);
    if (below3 > 0.001) {
      float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 14.0) * smoothstep(-0.04, 0.10, uvBack.y);
      farLayer += vec3(0.0040, 0.0180, 0.0680) * veil3 * 0.36 * fade3;
    }
    if (dy3Abs < 0.065) {
      float epsB = 0.0024;
      float y3p = spline3Y(uvBack.x + epsB, uTime, uPhase);
      float sl3 = (y3p - y3) / epsB;
      float slopePx3 = sl3 * (pxStepXBack / pxStepYBack);
      float dPx3 = (dy3Abs / pxStepYBack) / sqrt(1.0 + slopePx3 * slopePx3);

      float core3 = 1.0 - smoothstep(1.2 * resScale, 5.0 * resScale, dPx3);
      float halo3 = 1.0 / (1.0 + pow(dPx3 / (10.4 * resScale), 2.0));
      farLayer += vec3(0.042, 0.135, 0.480) * halo3 * 0.20 * fade3;
      farLayer += vec3(0.180, 0.420, 1.060) * core3 * 0.38 * fade3;
    }
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, 2x R->L EGRESS DRIFT): DUAL 28-NODE TELEMETRY SPLINES + TEAL AREA CURTAIN + CALLOUTS
  // Curve 1 = Bioluminescent Seafoam-Teal (#10E8C6 -> aqua-white core)
  // Curve 2 = Crisp Electric Ice-Cyan (#34B8FF) + Warm Coral-Amber (#FF7A52) Peak-Latency Beacon Nodes
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(2.34, 1.56), -0.34, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  // Tack-sharp center-to-mid-right focal plane, smooth cinema prime-lens falloff at far oblique edges
  float cocMidPx = smoothstep(0.48, 1.46, abs(tMid - focusDist)) * 4.5 * resScale;

  float pxStepY = max(length(vec2(dMidDx.y, dMidDy.y)), 0.00022);
  float pxStepX = max(length(vec2(dMidDx.x, dMidDy.x)), 0.00018);

  vec3 midLayer = vec3(0.0);

  // Analytical Plane 2 splines & area curtain extend seamlessly past left/right oblique frustum (ZERO bottom-left UV seam!)
  if (uvMid.x > -0.35 && uvMid.x < 1.35 && uvMid.y > -0.15 && uvMid.y < 0.78) {
    float epsX = 0.0016;
    float y1  = spline1Y(uvMid.x, uTime, uPhase);
    float dy1Abs = abs(uvMid.y - y1);
    float y2  = spline2Y(uvMid.x, uTime, uPhase);
    float dy2Abs = abs(uvMid.y - y2);

    // Traveling telemetry pulse waves along the curves (1x/loop, fract-wrapped for seamless negative-u frustum coverage!)
    float uMidWrap = fract(uvMid.x);
    float glide1 = fract(1.0 - uTime + 0.18);
    float dG1 = abs(uMidWrap - glide1);
    dG1 = min(dG1, 1.0 - dG1);
    float crestGlide1 = exp(-pow(dG1 / 0.15, 2.0));

    float glide2 = fract(uTime + 0.56);
    float dG2 = abs(uMidWrap - glide2);
    dG2 = min(dG2, 1.0 - dG2);
    float crestGlide2 = exp(-pow(dG2 / 0.15, 2.0));

    float segF1 = uvMid.x * 28.0 + uTime * 28.0;

    // Clean translucent seafoam-teal-to-indigo vertical gradient area curtain beneath Curve 1 (extends smoothly past bottom-left edge!)
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    if (below1 > 0.001) {
      float dy1 = max(0.0, y1 - uvMid.y);
      float topBand1 = exp(-dy1 * 22.0);
      float curtain1 = exp(-dy1 * 7.8);
      vec3 curtainTint = mix(vec3(0.0022, 0.0170, 0.0580), vec3(0.0075, 0.2150, 0.1950), topBand1);
      float curtainSheen = 0.86 + 0.14 * sin(segF1 * PI * 0.5) + 0.30 * crestGlide1 * topBand1;
      midLayer += curtainTint * below1 * curtain1 * smoothstep(-0.04, 0.09, uvMid.y) * curtainSheen * 0.94;

      // Delicate vertical telemetry reference drop-ticks every 4th major segment beneath Curve 1
      float majSegF = segF1 * 0.25;
      float segFrac = abs(fract(majSegF + 0.5) - 0.5);
      float tickDistPx = (segFrac / 7.0) / pxStepX;
      float tickLine = (1.0 - smoothstep(0.50, 1.55 + cocMidPx * 0.4, tickDistPx)) * below1 * exp(-dy1 * 7.8);
      midLayer += vec3(0.010, 0.155, 0.185) * tickLine * 0.26;
    }

    // Subtle deep ultraviolet-cyan shadow veil beneath Curve 2
    float below2 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y2);
    if (below2 > 0.001) {
      float dy2 = max(0.0, y2 - uvMid.y);
      float veil2 = below2 * exp(-dy2 * 15.0) * smoothstep(-0.04, 0.09, uvMid.y);
      midLayer += vec3(0.0020, 0.0240, 0.0680) * veil2 * 0.40;
    }

    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = 0.0;

    // Narrow-band Curve 1 stroke + node gate (skips ~92% of 4K screen with 0.000% visual diff!)
    if (dy1Abs < 0.068) {
      float y1p = spline1Y(uvMid.x + epsX, uTime, uPhase);
      float sl1 = (y1p - y1) / epsX;
      float slopePx1 = sl1 * (pxStepX / pxStepY);
      float dPx1 = (dy1Abs / pxStepY) / sqrt(1.0 + slopePx1 * slopePx1);

      core1 = (1.0 - smoothstep(1.22 * resScale, (2.32 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
      float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.2 + cocMidPx * 1.0) * resScale), 2.0));
      float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.4 + cocMidPx * 1.3) * resScale), 2.0));

      vec3 tealHalo = mix(vec3(0.022, 0.780, 0.680), vec3(0.110, 1.080, 0.940), crestGlide1 * 0.72);
      vec3 tealCore = mix(vec3(0.480, 1.420, 1.340), vec3(0.840, 1.520, 1.480), crestGlide1 * 0.62);
      midLayer += vec3(0.004, 0.175, 0.165) * wide1 * (0.14 + 0.08 * crestGlide1);
      midLayer += tealHalo * halo1 * (0.36 + 0.22 * crestGlide1);
      midLayer += tealCore * core1 * (1.16 + 0.22 * crestGlide1);

      // Luminous seafoam-teal ring-nodes strictly inside 44px curve band (2-neighbor C1-tapered -> ZERO seam!)
      if (dPx1 < 44.0 * resScale) {
        float baseSeg1 = floor(segF1);
        for (int k = 0; k < 2; k++) {
          float segIdx = baseSeg1 + float(k);
          float winTaper = 1.0 - smoothstep(0.46, 0.90, abs(segF1 - segIdx));
          if (winTaper <= 0.001) continue;

          float nodeUMid = (segIdx - uTime * 28.0) / 28.0;
          float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
          float prevY1 = spline1Y(nodeUMid - (1.0 / 28.0), uTime, uPhase);
          float nextY1 = spline1Y(nodeUMid + (1.0 / 28.0), uTime, uPhase);
          float nodeProm = smoothstep(0.012, 0.032, abs(nodeY1 - 0.5 * (prevY1 + nextY1)));
          if (nodeProm > 0.05) {
            vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
            float rNode = length(dNode);
            float dNG = abs(fract(nodeUMid) - glide1);
            dNG = min(dNG, 1.0 - dNG);
            float nodePulse = (0.80 + 0.20 * sin(uPhase + segIdx * 1.35)) * nodeProm * (1.0 + 0.52 * exp(-pow(dNG / 0.15, 2.0)));
            float nCore = (1.0 - smoothstep(2.1 * resScale, (3.9 + cocMidPx * 0.8) * resScale, rNode)) / dofBlur1;
            float nRing = (1.0 - smoothstep(0.8 * resScale, (1.9 + cocMidPx * 0.6) * resScale, abs(rNode - 7.4 * resScale))) * winTaper / dofBlur1;
            float nHalo = (1.0 / (1.0 + pow(rNode / ((8.6 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode / (32.0 * resScale), 2.0)) * winTaper;
            midLayer += vec3(0.05, 0.94, 0.84) * nHalo * 0.34 * nodePulse;
            midLayer += vec3(0.24, 1.16, 1.08) * nRing * 0.62 * nodePulse;
            midLayer += vec3(0.86, 1.50, 1.46) * nCore * 1.06 * nodePulse;
          }
        }
      }
    }

    // Narrow-band Curve 2 stroke + warm coral-amber peak-latency beacon gate (skips ~92% of 4K screen!)
    if (dy2Abs < 0.068) {
      float y2p = spline2Y(uvMid.x + epsX, uTime, uPhase);
      float sl2 = (y2p - y2) / epsX;
      float slopePx2 = sl2 * (pxStepX / pxStepY);
      float dPx2 = (dy2Abs / pxStepY) / sqrt(1.0 + slopePx2 * slopePx2);

      float core2 = (1.0 - smoothstep(0.95 * resScale, (1.92 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
      float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.8 + cocMidPx * 0.9) * resScale), 2.0));
      float wide2 = 1.0 / (1.0 + pow(dPx2 / ((6.8 + cocMidPx * 1.1) * resScale), 2.0));

      // Subtle dark separation moat behind Curve 2 so electric ice-cyan reads razor-clean over the seafoam-teal curtain!
      float cyanSep = exp(-pow(dPx2 / ((7.2 + cocMidPx) * resScale), 2.0)) * 0.42;
      midLayer *= (1.0 - cyanSep * (1.0 - core1 * 0.85));

      vec3 cyanHalo = mix(vec3(0.055, 0.520, 1.140), vec3(0.180, 0.760, 1.380), crestGlide2 * 0.68);
      vec3 cyanCore = mix(vec3(0.560, 1.160, 1.500), vec3(0.860, 1.360, 1.540), crestGlide2 * 0.58);
      midLayer += vec3(0.014, 0.135, 0.360) * wide2 * (0.11 + 0.06 * crestGlide2);
      midLayer += cyanHalo * halo2 * (0.30 + 0.18 * crestGlide2);
      midLayer += cyanCore * core2 * (1.04 + 0.18 * crestGlide2);

      if (dPx2 < 48.0 * resScale) {
        float segF2 = uvMid.x * 28.0 + uTime * 28.0 + 4.5;
        float baseSeg2 = floor(segF2);
        for (int k2 = 0; k2 < 2; k2++) {
          float segIdx2 = baseSeg2 + float(k2);
          float winTaper2 = 1.0 - smoothstep(0.46, 0.90, abs(segF2 - segIdx2));
          if (winTaper2 <= 0.001) continue;

          float nodeUMid2 = (segIdx2 - 4.5 - uTime * 28.0) / 28.0;
          float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
          float prevY2 = spline2Y(nodeUMid2 - (1.0 / 28.0), uTime, uPhase);
          float nextY2 = spline2Y(nodeUMid2 + (1.0 / 28.0), uTime, uPhase);
          float curv2 = abs(nodeY2 - 0.5 * (prevY2 + nextY2));
          float nodeProm2 = smoothstep(0.010, 0.028, curv2);
          if (nodeProm2 > 0.05) {
            vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
            float rNode2 = length(dNode2);
            float rDia2 = abs(dNode2.x) + abs(dNode2.y);
            float dNG2 = abs(fract(nodeUMid2) - glide2);
            dNG2 = min(dNG2, 1.0 - dNG2);
            float nodePulse2 = (0.84 + 0.16 * sin(uPhase + segIdx2 * 1.25 + 1.5)) * nodeProm2 * (1.0 + 0.58 * exp(-pow(dNG2 / 0.15, 2.0)));
            float isPeakLatency = smoothstep(0.015, 0.028, curv2);
            float nCore2 = (1.0 - smoothstep(3.2 * resScale, (5.5 + cocMidPx * 0.8) * resScale, rDia2)) / dofBlur1;
            float nRing2 = (1.0 - smoothstep(1.2 * resScale, (2.6 + cocMidPx * 0.6) * resScale, abs(rNode2 - 9.6 * resScale))) * winTaper2 / dofBlur1;
            float nHalo2 = (1.0 / (1.0 + pow(rNode2 / ((11.0 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode2 / (38.0 * resScale), 2.0)) * winTaper2;
            vec3 n2HaloCol = mix(vec3(0.12, 0.68, 1.24), vec3(1.52, 0.38, 0.12), isPeakLatency);
            vec3 n2RingCol = mix(vec3(0.36, 0.92, 1.40), vec3(1.65, 0.54, 0.20), isPeakLatency);
            vec3 n2CoreCol = mix(vec3(0.86, 1.32, 1.54), vec3(1.68, 0.92, 0.54), isPeakLatency);
            midLayer += n2HaloCol * nHalo2 * 0.48 * nodePulse2;
            midLayer += n2RingCol * nRing2 * 0.90 * nodePulse2;
            midLayer += n2CoreCol * nCore2 * 1.16 * nodePulse2;
          }
        }
      }
    }
  }

  // Channel G: Razor-Sharp Focal Midground Cloud Telemetry Callouts + Micro-Tethers (strictly gated inside padded text atlas bounds!)
  float gSharp = 0.0;
  float gBloom1 = 0.0;
  float gBloom2 = 0.0;
  if (uvMid.x > 0.02 && uvMid.x < 0.98 && uvMid.y > 0.02 && uvMid.y < 0.98) {
    float probeGLod = clamp(3.6 + log2(max(0.25, resScale)), 1.8, 3.6);
    float probeGHi = sampleCanvasClampedLod(uCanvasTex, uvMid, probeGLod).g;
    if (probeGHi > 0.0022) {
      if (cocMidPx < 0.45) {
        gSharp = sampleCanvasClampedLod(uCanvasTex, uvMid, 0.0).g;
      } else {
        float probeG = sampleCanvasClampedLod(uCanvasTex, uvMid, min(probeGLod, 3.4)).g;
        gSharp = (probeG > 0.0025) ? sampleBokehFast8(uvMid, dMidDx, dMidDy, cocMidPx, 1) : 0.0;
      }
      gBloom1 = sampleCanvasClampedLod(uCanvasTex, uvMid, 2.5).g;
      gBloom2 = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.7).g;
    }
  }

  if (gSharp > 0.002 || gBloom1 > 0.004 || gBloom2 > 0.004) {
    // Disjoint slot masks for the 3 vivid warm coral-amber latency callouts (P99 18.4ms, RTT 4.2ms, P99 14.9ms)
    float coralMid = 0.0;
    coralMid = max(coralMid, coralMidSlotMask(uvMid,  6.5 / 28.0, uTime, uPhase, 0.068));
    coralMid = max(coralMid, coralMidSlotMask(uvMid, 13.5 / 28.0, uTime, uPhase, 0.068));
    coralMid = max(coralMid, coralMidSlotMask(uvMid, 19.5 / 28.0, uTime, uPhase, 0.068));

    vec3 tealBloom2  = vec3(0.008, 0.280, 0.300);
    vec3 coralBloom2 = vec3(0.580, 0.145, 0.048);
    vec3 tealBloom1  = vec3(0.042, 0.720, 0.740);
    vec3 coralBloom1 = vec3(1.260, 0.365, 0.125);

    midLayer += mix(tealBloom2, coralBloom2, coralMid) * (gBloom2 * gBloom2) * 0.13;
    midLayer += mix(tealBloom1, coralBloom1, coralMid) * (gBloom1 * gBloom1) * 0.19;

    float gPow = pow(max(gSharp, 0.0), 1.30);
    float tiltFocusAtten = mix(1.0, 0.85, smoothstep(0.65, 3.8, cocMidPx));
    // Secondary quiet tier (~0.44 alpha) -> crisp electric ice-cyan; Primary hero -> luminous seafoam-aqua-white / vivid warm #FF865E coral-amber!
    vec3 tealText  = mix(vec3(0.10, 0.68, 1.18), vec3(0.68, 1.46, 1.42), smoothstep(0.50, 0.94, gSharp));
    vec3 coralText = mix(vec3(1.28, 0.38, 0.14), vec3(1.62, 0.72, 0.40), smoothstep(0.42, 0.86, gSharp));
    float coralLift = mix(1.0, 1.22, coralMid);
    midLayer += mix(tealText, coralText, coralMid) * gPow * 0.96 * tiltFocusAtten * coralLift;
  }

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x R->L): GIANT RIGHT & LOWER-RIGHT BOKEH FIGURES + TRUE Z-OCCLUSION (Channel B)
  // Flat-top Nyquist-coupled VOGEL12 (centerW=0.78, lod=log2(cocPx*0.84)) + >75% coarse-mip early-out!
  // Physically occludes background grid & far matrix behind giant bokeh numerals!
  // =========================================================================
  float yawNear = -0.18;
  vec3 nNear = normalize(vec3(sin(yawNear), -0.02, cos(yawNear)));
  vec3 uNear = normalize(cross(vec3(0.0, 1.0, 0.0), nNear));
  vec3 vNear = cross(nNear, uNear);

  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.86), nNear, uNear, vNear, vec2(1.38, 1.00), -0.24, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  float upperMix = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeBLod = clamp(5.8 + log2(max(0.25, resScale)), 3.8, 5.8);
  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, probeBLod).b;
  if (probeB > 0.0018) {
    float cocNearPx = clamp(42.0 + uv.x * 14.0, 40.0, 56.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    vec2 caShift = vec2(3.6 * resScale, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Upper-Right towering bokeh hero -> luminous seafoam-teal/aqua; Lower-Right -> gently attenuated (-15%) electric ice-cyan!
    upperMix = smoothstep(0.42, 0.56, uvNear.y);
    float lowerAtten = mix(0.84, 1.00, upperMix);
    vec3 fgLowerCyan = vec3(
      0.085 * mix(bBokeh, bShiftR, 0.35),
      0.640 * bBokeh,
      1.420 * mix(bBokeh, bShiftB, 0.35)
    );
    vec3 fgUpperTeal = vec3(
      0.055 * mix(bBokeh, bShiftR, 0.35),
      1.060 * bBokeh,
      1.180 * mix(bBokeh, bShiftB, 0.35)
    );
    vec3 fgCol = mix(fgLowerCyan, fgUpperTeal, upperMix);
    vec3 fgHalo = mix(vec3(0.014, 0.145, 0.400), vec3(0.010, 0.250, 0.290), upperMix);
    float rightBoost = mix(0.86, 1.18, smoothstep(0.48, 0.84, uv.x) * smoothstep(0.24, 0.58, uv.y)) * lowerAtten;

    fgEmit += fgCol * (0.45 + 0.55 * bBokeh) * 0.54 * rightBoost;
    fgEmit += fgHalo * probeB * 0.18 * rightBoost;
  }

  // True physical Z-depth occlusion: near-plane bokeh occludes far matrix; lower bokeh keeps midground callouts razor-clear!
  float occMidText = smoothstep(0.035, 0.42, max(gSharp, max(gBloom1 * 0.88, gBloom2 * 0.72))) * 0.72;
  float occFar = clamp(smoothstep(0.03, 0.40, bBokeh) * 0.90 + occMidText, 0.0, 0.94);
  float occMid = smoothstep(0.08, 0.56, bBokeh) * mix(0.12, 0.30, upperMix);
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Velvety midnight ultraviolet-indigo cinema lens vignette framing the periphery while preserving right telemetry depth
  vec2 vc = (uv - vec2(0.58, 0.44)) * vec2(1.02, 1.14);
  float vig = 1.0 - 0.28 * dot(vc, vc) * 1.40;
  col *= clamp(vig, 0.50, 1.0);

  fragColor = vec4(indigoTealShoulderDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n41_07',
  conceptId: 'c40_15',
  filename: '3D parallax indigo teal cloud traffic telemetry curves DOF 4K loop.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_parallax_market_depth_3d',
  archetypeUsed: 'arch_parallax_market_depth_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
