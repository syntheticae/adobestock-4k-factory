import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 — arch_parallax_market_depth_3d (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 9:16 2160x3840)
// Concept c48_10 (n48_04): 3D Parallax Oceanic Cyan & Solar-Amber AI Telemetry Curves Vertical 4K Loop
// 4-Depth-Layer True 3D Z-Parallax Obsidian-Petrol Slate Space with Steep Climbing Dual-Curve Canyon & Shallow Prime-Lens DOF:
//   - Upper-Third / Upper-Left Copy Sanctuary (x: 0.05..0.68, y_top: 0.04..0.32): deep obsidian-petrol slate (#030910 -> #071822),
//     WCAG(#FFFFFF) p05 >= 15:1 across 4/4 strip frames with organic volumetric petrol-mist depth variance
//   - Plane 1 (Z = far, 1x diagonal up-left drift, Channel R): Gutter-aligned soft receding 3D coordinate grid +
//     5x7 (35 unique cells, 2x vertical seamless tile) far AI cluster compute matrix (glacier-cyan + bit-exact warm solar-amber latency cells)
//   - Plane 1.5 (Z = mid-back, -0.44): 3rd softer receding slate-teal baseline inference depth curve
//   - Plane 2 (Z = focal, 2x R->L drift, Channel G): 32-node micro-articulated synchronized JS/GLSL steep diagonal dual curves:
//     * Primary Hero Curve 1: Electric Glacier-Cyan (#36E0FF -> ice-white core) throughput spline + volumetric vertical area canyon
//     * Secondary Hero Curve 2: Luminous Warm Solar-Amber/Gold (#FFB84D -> warm ivory-gold core) latency-efficiency spline intersecting Curve 1
//     * Razor-sharp bundled StudioMontserrat enterprise AI compute callouts (TF/s, tok/s, ms, P99, GB/s, %) with precision tethers & diamond nodes
//   - Plane 3 (Z = near, 4x R->L sweep, Channel B): Giant circular prime-lens bokeh telemetry figures (VOGEL12 flat-top Nyquist, centerW=0.78,
//     CoC-gated lateral CA strictly in bokeh) anchored cleanly on mid-right (glacier-cyan) & lower-foreground (warm solar-amber) with physical Z-occlusion!
//   - 100% disjoint numeric pools across Planes 1/2/3, zero stock tickers/currency/trademarks/year-stamps, exact SSIM == 1.0, ZERO T/2 repeat.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at native 2160x3840 portrait, 0.5 at 540x960 draft
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  // Exact shared 32-node asymmetric AI neural inference telemetry spline tables (1:1 identical with FRAGMENT_SHADER!)
  // 4 distinct asymmetric quarters (8 nodes/quarter) guarantee ZERO T/2 repetition & fine GPU-cluster micro-articulation!
  const K1 = [
    -0.018,  0.008,  0.026,  0.058,  0.032,  0.004, -0.022, -0.006,
     0.014,  0.042,  0.052,  0.082,  0.048,  0.018, -0.014, -0.026,
    -0.004,  0.024,  0.046,  0.068,  0.036,  0.002, -0.024, -0.010,
     0.016,  0.038,  0.062,  0.086,  0.050,  0.022, -0.008,  0.006,
  ];
  const K2 = [
     0.012,  0.032, -0.030, -0.006,  0.024,  0.042,  0.018, -0.012,
     0.006,  0.028, -0.034, -0.008,  0.020,  0.038,  0.014, -0.016,
     0.010,  0.034, -0.038, -0.012,  0.022,  0.046,  0.016, -0.010,
     0.008,  0.030, -0.032, -0.004,  0.026,  0.040,  0.012, -0.014,
  ];

  const evalPiecewise32 = (arr, s, phaseOffset) => {
    const wrapped = ((s % 32.0) + 32.0) % 32.0;
    const i0 = Math.floor(wrapped);
    const i1 = (i0 + 1) % 32;
    const f = wrapped - i0;
    const t = f * f * (3.0 - 2.0 * f);
    const kMix = f * 0.58 + t * 0.42;
    const v0 = arr[i0] + 0.006 * Math.sin(phase + i0 * 0.75 + phaseOffset);
    const v1 = arr[i1] + 0.006 * Math.sin(phase + i1 * 0.75 + phaseOffset);
    return v0 * (1.0 - kMix) + v1 * kMix;
  };

  // Steep climbing diagonal canyon across lower/mid-right ~55% of portrait frame; upper-left/upper-third stays open!
  // Curve 1 (Glacier-Cyan throughput) surges steeply from lower-left (0.18) up through Curve 2 (Solar-Amber) to mid-upper-right (0.59)!
  const evalCurve1V = (uMid) => {
    const base = 0.155 + 0.435 * uMid - 0.032 * Math.sin(uMid * Math.PI);
    return base + evalPiecewise32(K1, uMid * 32.0 + u * 32.0, 0.0);
  };
  const evalCurve2V = (uMid) => {
    const base = 0.215 + 0.275 * uMid + 0.024 * Math.sin(uMid * Math.PI * 1.15);
    return base + evalPiecewise32(K2, uMid * 32.0 + u * 32.0 + 3.5, 1.8);
  };

  // Opaque black floor (alpha=255 everywhere so additive RGB channel packing has ZERO premultiplied alpha loss!)
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  // =========================================================================
  // CHANNEL R — PLANE 1: 5x7 FAR AI CLUSTER TELEMETRY MATRIX (Steady Diagonal Up-Left Drift, Speed 1x!)
  // 35 completely unique AI neural compute strings tiled seamlessly (5 cols x 14 visible rows -> BOTH 5 & 7 odd => ZERO T/2!)
  // Warm Solar-Amber latency cells match GLSL AMBER_MASK[7] bit-for-bit!
  // =========================================================================
  const bgMatrix = [
    ['0.38ms',   '816 TF/s', '+12.4%',   '524 GB/s', '99.1%'],   // r=0 amber: c=0 (1)
    ['1.48k/s',  '98.7%',    '0.54ms',   '+19.2%',   '738 TF/s'], // r=1 amber: c=2 (4)
    ['612 GB/s', '+26.8%',   '99.3%',    '904 TF/s', '0.61ms'],  // r=2 amber: c=4 (16)
    ['764 TF/s', '0.46ms',   '1.86k/s',  '98.9%',    '+15.7%'],  // r=3 amber: c=1 (2)
    ['+21.5%',   '488 GB/s', '856 TF/s', '0.35ms',   '1.62k/s'], // r=4 amber: c=3 (8)
    ['99.5%',    '0.59ms',   '+31.2%',   '692 GB/s', '828 TF/s'], // r=5 amber: c=1 (2)
    ['576 GB/s', '1.74k/s',  '0.44ms',   '+17.9%',   '99.2%'],   // r=6 amber: c=2 (4)
  ];

  const bgSpanX = W * 1.0;  // 5 unique cols across full width -> ZERO horizontal repeat
  const bgShiftX = u * bgSpanX;
  const bgCols = 5;
  const bgColStep = bgSpanX / bgCols;

  const bgRows = bgMatrix.length; // 7 unique rows per vertical tile
  const bgSpanY = H * 0.50;       // 14 rows visible vertically -> smooth steady upward diagonal flow, exact SSIM == 1.0!
  const bgShiftY = u * bgSpanY;
  const bgRowStep = bgSpanY / bgRows;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(17.5 * S)}px StudioMontserrat`;

  for (let repX = -1; repX <= 2; repX++) {
    for (let c = 0; c < bgCols; c++) {
      const x = repX * bgSpanX + (c + 0.5) * bgColStep - bgShiftX;
      if (x < -180 * S || x > W + 180 * S) continue;
      const xNorm = x / W;
      const horizEnv = smoothstep(0.01, 0.08, xNorm) * (1.0 - smoothstep(0.92, 0.99, xNorm));
      if (horizEnv <= 0.005) continue;

      for (let repY = -1; repY <= 3; repY++) {
        for (let r = 0; r < bgRows; r++) {
          const y = repY * bgSpanY + (r + 0.5) * bgRowStep - bgShiftY;
          if (y < -60 * S || y > H + 60 * S) continue;
          const yNorm = y / H;
          const vertEnv = smoothstep(0.02, 0.11, yNorm) * (1.0 - smoothstep(0.92, 0.99, yNorm));
          if (vertEnv <= 0.005) continue;

          // Deep obsidian-petrol upper-third / upper-left copy sanctuary (yNorm < 0.34, xNorm < 0.72): softly attenuated whispers!
          const copySanctuary = (1.0 - smoothstep(0.24, 0.40, yNorm)) * (1.0 - smoothstep(0.58, 0.84, xNorm));
          const cellWeight = 0.56 + 0.44 * Math.sin(c * 2.13 + r * 1.17);
          const pulse = 0.88 + 0.12 * Math.sin(phase + c * 1.35 - r * 0.85);
          const alpha = clamp01(horizEnv * vertEnv * (1.0 - copySanctuary * 0.76) * (0.58 + 0.38 * cellWeight) * pulse);
          if (alpha < 0.02) continue;

          ctx.fillStyle = `rgba(255, 0, 0, ${alpha.toFixed(3)})`;
          ctx.fillText(bgMatrix[r][c], x, y);
        }
      }
    }
  }

  // =========================================================================
  // CHANNEL G — PLANE 2: RAZOR-SHARP FOCAL AI NEURAL TELEMETRY CALLOUTS + PRECISION TETHERS (Speed 2x R->L)
  // 100% DISJOINT from Planes 1 & 3!
  //   - Electric Glacier-Cyan Crests (Curve 1 vertices 3, 11, 19, 27): TF/s, %, tok/s, GB/s
  //   - Warm Solar-Amber Troughs (Curve 2 exact vertices 10, 18, 26, 2 via slot*32+3.5): ms, P99, %
  //   - Quiet Secondary Slate-Cyan Continuity Readouts strictly in wide unobstructed corridors (slots 2, 10, 18, 26)
  // =========================================================================
  const heroItems = [
    { slot:  3.0 / 32.0, label: '842 TF/s',    side: +1, gap: 0.052, sz: 31, emph: 1.00, isAmber: false },
    { slot:  6.5 / 32.0, label: '0.42ms',      side: -1, gap: 0.048, sz: 29, emph: 0.96, isAmber: true  },
    { slot: 11.0 / 32.0, label: '+14.8%',      side: +1, gap: 0.054, sz: 32, emph: 1.00, isAmber: false },
    { slot: 14.5 / 32.0, label: 'P99 1.6ms',   side: -1, gap: 0.048, sz: 27, emph: 0.96, isAmber: true  },
    { slot: 19.0 / 32.0, label: '1.94k tok/s', side: +1, gap: 0.052, sz: 28, emph: 0.98, isAmber: false },
    { slot: 22.5 / 32.0, label: '99.4%',       side: -1, gap: 0.048, sz: 30, emph: 0.96, isAmber: true  },
    { slot: 27.0 / 32.0, label: '648 GB/s',    side: +1, gap: 0.054, sz: 31, emph: 1.00, isAmber: false },
    { slot: 30.5 / 32.0, label: '0.51ms',      side: -1, gap: 0.048, sz: 29, emph: 0.96, isAmber: true  },
  ];

  // Quiet secondary mid-depth continuity readouts placed strictly in wide clean inter-trough corridors!
  const secondaryMidItems = [
    { slot:  2.0 / 32.0, label: '2.18k tok/s', side: -1, gap: 0.096, sz: 18, emph: 0.44 },
    { slot: 10.0 / 32.0, label: '712 GB/s',    side: -1, gap: 0.096, sz: 18, emph: 0.44 },
    { slot: 18.0 / 32.0, label: '+28.3%',      side: -1, gap: 0.096, sz: 18, emph: 0.44 },
    { slot: 26.0 / 32.0, label: '99.7%',       side: -1, gap: 0.096, sz: 18, emph: 0.44 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Draw quieter secondary slate-cyan mid-depth tier first
  for (let i = 0; i < secondaryMidItems.length; i++) {
    const it = secondaryMidItems[i];
    const uMid = ((it.slot - u) % 1.0 + 1.0) % 1.0;
    const xCenter = uMid * W;
    const fontPx = Math.round(it.sz * S);
    ctx.font = `400 ${fontPx}px StudioMontserrat`;
    const halfW = ctx.measureText(it.label).width * 0.5 + 16 * S;
    const xLeftNorm = (xCenter - halfW) / W;
    const xRightNorm = (xCenter + halfW) / W;

    // Exact oblique-plane viewport edge margins (left ~0.088, right ~0.915 -> fade out smoothly BEFORE frame edge!)
    const edgeL = smoothstep(0.112, 0.168, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.818, 0.878, xRightNorm);

    const c1v = evalCurve1V(uMid);
    const c2v = evalCurve2V(uMid);
    const vSafeBot = 0.125 + 0.060 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.645, Math.max(c1v, c2v) + it.gap) : (Math.min(c1v, c2v) - it.gap);
    // Keep upper-left / upper-third copy sanctuary 100% uncluttered
    const copyMask = 1.0 - (1.0 - smoothstep(0.60, 0.76, xLeftNorm)) * smoothstep(0.58, 0.65, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.036, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.01) continue;

    const yCanvas = (1.0 - Math.max(vSafeBot, rawV)) * H;
    ctx.fillStyle = `rgba(0, 255, 0, ${clamp01(edgeEnv * it.emph).toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // Draw primary crest/trough-anchored glacier-cyan & warm solar-amber telemetry callouts with precision micro-tethers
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

    const edgeL = smoothstep(0.136, 0.172, xLeftNorm);
    const edgeR = 1.0 - smoothstep(0.822, 0.882, xRightNorm);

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

    const vSafeBot = 0.125 + 0.060 * uMid;
    const rawV = (it.side > 0) ? Math.min(0.655, peakTop + it.gap) : (valleyBot - it.gap);
    // Keep upper-third / upper-left title copy-space sanctuary completely clear across 4/4 frames!
    const copyMask = 1.0 - (1.0 - smoothstep(0.60, 0.76, xLeftNorm)) * smoothstep(0.58, 0.66, rawV);
    const botEdgeEnv = (it.side > 0) ? 1.0 : smoothstep(vSafeBot - 0.015, vSafeBot + 0.036, rawV);
    const edgeEnv = edgeL * edgeR * botEdgeEnv * copyMask;
    if (edgeEnv <= 0.005) continue;

    const vTarget = Math.max(vSafeBot, rawV);
    const yCanvas = (1.0 - vTarget) * H;
    const alpha = clamp01(edgeEnv * it.emph);

    // Precision hairline tether + crisp micro-diamond stem tick linking callout cleanly to curve vertex!
    const anchorV = it.isAmber ? evalCurve2V(uMid) : evalCurve1V(uMid);
    const yAnchor = (1.0 - anchorV) * H;
    const yTextEdge = yCanvas + (it.side > 0 ? (fontPx * 0.66) : (-fontPx * 0.66));
    if (Math.abs(yAnchor - yTextEdge) > 10 * S) {
      const tGrad = ctx.createLinearGradient(0, yTextEdge, 0, yAnchor);
      tGrad.addColorStop(0.0, `rgba(0, 255, 0, ${(alpha * 0.44).toFixed(3)})`);
      tGrad.addColorStop(0.55, `rgba(0, 255, 0, ${(alpha * 0.22).toFixed(3)})`);
      tGrad.addColorStop(1.0, `rgba(0, 255, 0, ${(alpha * 0.56).toFixed(3)})`);
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 1.35 * S;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge);
      ctx.lineTo(xCenter, yAnchor);
      ctx.stroke();

      // Crisp micro-diamond telemetry marker at stem junction
      const dR = 3.2 * S;
      ctx.fillStyle = `rgba(0, 255, 0, ${(alpha * 0.70).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(xCenter, yTextEdge - dR);
      ctx.lineTo(xCenter + dR, yTextEdge);
      ctx.lineTo(xCenter, yTextEdge + dR);
      ctx.lineTo(xCenter - dR, yTextEdge);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = `rgba(0, 255, 0, ${alpha.toFixed(3)})`;
    ctx.fillText(it.label, xCenter, yCanvas);
  }

  // =========================================================================
  // CHANNEL B — PLANE 3: NEAR FOREGROUND GIANT CIRCULAR LENS BOKEH TELEMETRY FIGURES (Speed 4x R->L!)
  // 100% DISJOINT from Planes 1 & 2!
  //   - Track A (7 prime): Solo Mid-Right Giant Glacier-Cyan Bokeh Hero cleanly unclipped on 4/4 frames (yNorm = 0.355..0.368)
  //   - Track B (5 prime): Solo Lower-Foreground Warm Solar-Amber Giant Bokeh cleanly unclipped on 4/4 frames (yNorm = 0.822..0.836)
  // =========================================================================
  const fgRightHeroTrack = [
    { label: '92.6', yNorm: 0.372, sz: 112, alpha: 0.98 }, // f0   -> x=0.630
    { label: '47.3', yNorm: 0.378, sz: 110, alpha: 0.97 },
    { label: '81.5', yNorm: 0.374, sz: 114, alpha: 0.98 }, // f60  -> x=0.678
    { label: '63.8', yNorm: 0.376, sz: 110, alpha: 0.97 },
    { label: '29.4', yNorm: 0.372, sz: 112, alpha: 0.98 }, // f120 -> x=0.725
    { label: '75.9', yNorm: 0.378, sz: 114, alpha: 0.98 }, // f180 -> x=0.583
    { label: '54.2', yNorm: 0.374, sz: 110, alpha: 0.97 },
  ];

  const fgLowerAmberTrack = [
    { label: '+36.4', yNorm: 0.826, sz: 108, alpha: 0.96 }, // f0   -> x=0.620
    { label: '0.29',  yNorm: 0.834, sz: 112, alpha: 0.96 }, // f60  -> x=0.530
    { label: '+41.8', yNorm: 0.824, sz: 108, alpha: 0.96 }, // f120 -> x=0.440
    { label: '0.67',  yNorm: 0.832, sz: 112, alpha: 0.96 }, // f180 -> x=0.350
    { label: '+23.5', yNorm: 0.828, sz: 108, alpha: 0.95 },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawFgTrack = (items, trackSpan, phaseStartPx, isMidRightHero) => {
    const step = trackSpan / items.length;
    const shift = u * trackSpan;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      let x = ((i * step + phaseStartPx - shift) % trackSpan + trackSpan) % trackSpan;
      if (x > trackSpan - 360 * S) x -= trackSpan;
      if (x < -360 * S || x > W + 360 * S) continue;

      const fontPx = Math.round(it.sz * S);
      ctx.font = `500 ${fontPx}px StudioMontserrat`;
      const halfW = ctx.measureText(it.label).width * 0.5 + 22 * S;
      const xRightNorm = (x + halfW) / W;
      const xNorm = x / W;

      let coneFade = 1.0;
      if (isMidRightHero) {
        // 100% SOLO towering mid-right glacier-cyan bokeh hero cleanly unclipped at 100% brightness on 4/4 frames (xNorm in 0.583..0.725)
        coneFade = smoothstep(0.530, 0.575, xNorm) * (1.0 - smoothstep(0.855, 0.905, xRightNorm));
      } else {
        // 100% SOLO warm solar-amber lower-foreground bokeh hero on 4/4 frames (xNorm in 0.350..0.620, ZERO edge ghosts!)
        coneFade = smoothstep(0.270, 0.340, xNorm) * (1.0 - smoothstep(0.630, 0.695, xNorm));
      }
      const a = clamp01(it.alpha * coneFade);
      if (a < 0.015) continue;

      ctx.fillStyle = `rgba(0, 0, 255, ${a.toFixed(3)})`;
      ctx.fillText(it.label, x, it.yNorm * H);
    }
  };

  drawFgTrack(fgRightHeroTrack, W * 1.330, 0.630 * W, true);
  drawFgTrack(fgLowerAmberTrack, W * 1.800, 0.620 * W, false);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (centerW=0.78, ZERO 4-lobe ghosting, ZERO double-contour ringing!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2140,  0.0000, 0.960), vec3(-0.2735,  0.2504, 0.920),
  vec3( 0.0420, -0.4768, 0.880), vec3( 0.3446,  0.4493, 0.840),
  vec3(-0.6323, -0.1119, 0.800), vec3( 0.5990, -0.3811, 0.760),
  vec3(-0.2004,  0.7453, 0.720), vec3(-0.3822, -0.7357, 0.680),
  vec3( 0.8290,  0.3027, 0.630), vec3(-0.8625,  0.3560, 0.580),
  vec3( 0.4158, -0.8884, 0.530), vec3( 0.3072,  0.9795, 0.480)
);

// Fast 8-tap Nyquist-coupled optical bokeh disc for soft far-plane matrix & subtle focal edge tilt
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2650,  0.0000, 0.940), vec3(-0.3480,  0.3180, 0.880),
  vec3( 0.0560, -0.6020, 0.820), vec3( 0.4480,  0.5780, 0.760),
  vec3(-0.8050, -0.1420, 0.700), vec3( 0.7580, -0.4820, 0.640),
  vec3(-0.2560,  0.9120, 0.580), vec3(-0.4720, -0.8820, 0.520)
);

// Bit-exact warm solar-amber latency cell mask matching drawCanvas2d bgMatrix (7 rows x 5 cols)
const int AMBER_MASK[7] = int[](
  1, 4, 16, 2, 8, 2, 4
);

// Exact 32-node asymmetric AI telemetry spline tables matching drawCanvas2d bit-for-bit!
const float K1[32] = float[](
  -0.018,  0.008,  0.026,  0.058,  0.032,  0.004, -0.022, -0.006,
   0.014,  0.042,  0.052,  0.082,  0.048,  0.018, -0.014, -0.026,
  -0.004,  0.024,  0.046,  0.068,  0.036,  0.002, -0.024, -0.010,
   0.016,  0.038,  0.062,  0.086,  0.050,  0.022, -0.008,  0.006
);
const float K2[32] = float[](
   0.012,  0.032, -0.030, -0.006,  0.024,  0.042,  0.018, -0.012,
   0.006,  0.028, -0.034, -0.008,  0.020,  0.038,  0.014, -0.016,
   0.010,  0.034, -0.038, -0.012,  0.022,  0.046,  0.016, -0.010,
   0.008,  0.030, -0.032, -0.004,  0.026,  0.040,  0.012, -0.014
);
// 3rd receding slate-teal baseline inference depth curve riding smoothly on Plane 1.5 (Z = -0.44)
const float K3[32] = float[](
   0.008,  0.026,  0.014, -0.010,  0.016,  0.038,  0.020, -0.004,
   0.022,  0.046,  0.026,  0.006, -0.014,  0.012,  0.034,  0.018,
  -0.008,  0.018,  0.042,  0.022,  0.002, -0.016,  0.010,  0.032,
   0.016, -0.006,  0.020,  0.040,  0.018,  0.004, -0.012,  0.014
);

float piecewise32_1(float s, float phase) {
  float w = mod(s, 32.0);
  if (w < 0.0) w += 32.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 32;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.58 + t * 0.42;
  float v0 = K1[i0] + 0.006 * sin(phase + float(i0) * 0.75);
  float v1 = K1[i1] + 0.006 * sin(phase + float(i1) * 0.75);
  return mix(v0, v1, kMix);
}

float piecewise32_2(float s, float phase) {
  float w = mod(s, 32.0);
  if (w < 0.0) w += 32.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 32;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.58 + t * 0.42;
  float v0 = K2[i0] + 0.006 * sin(phase + float(i0) * 0.75 + 1.8);
  float v1 = K2[i1] + 0.006 * sin(phase + float(i1) * 0.75 + 1.8);
  return mix(v0, v1, kMix);
}

float piecewise32_3(float s, float phase) {
  float w = mod(s, 32.0);
  if (w < 0.0) w += 32.0;
  int i0 = int(floor(w));
  int i1 = (i0 + 1) % 32;
  float f = fract(w);
  float t = f * f * (3.0 - 2.0 * f);
  float kMix = f * 0.62 + t * 0.38;
  float v0 = K3[i0] + 0.007 * sin(phase + float(i0) * 0.60 + 3.0);
  float v1 = K3[i1] + 0.007 * sin(phase + float(i1) * 0.60 + 3.0);
  return mix(v0, v1, kMix);
}

float spline1Y(float uMid, float uTime, float phase) {
  float base = 0.155 + 0.435 * uMid - 0.032 * sin(uMid * PI);
  return base + piecewise32_1(uMid * 32.0 + uTime * 32.0, phase);
}

float spline2Y(float uMid, float uTime, float phase) {
  float base = 0.215 + 0.275 * uMid + 0.024 * sin(uMid * PI * 1.15);
  return base + piecewise32_2(uMid * 32.0 + uTime * 32.0 + 3.5, phase);
}

float spline3Y(float uBack, float uTime, float phase) {
  float base = 0.245 + 0.355 * uBack - 0.024 * sin(uBack * PI);
  return base + piecewise32_3(uBack * 32.0 + uTime * 32.0 + 8.0, phase);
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

// Exact trough-side mask for the 4 warm solar-amber focal callouts & tethers (100% disjoint from cyan & secondary readouts!)
float amberMidSlotMask(vec2 uvMid, float slot, float uTime, float phase, float halfW) {
  float uPos = fract(slot - uTime);
  float dx = abs(uvMid.x - uPos);
  if (dx > halfW) return 0.0;
  float c1v = spline1Y(uPos, uTime, phase);
  float c2v = spline2Y(uPos, uTime, phase);
  float valley = min(c1v, c2v);
  float mx = 1.0 - smoothstep(halfW * 0.72, halfW, dx);
  float myHi = 1.0 - smoothstep(c2v - 0.008, c2v + 0.010, uvMid.y);
  float myLo = smoothstep(valley - 0.145, valley - 0.125, uvMid.y);
  return mx * myHi * myLo;
}

// Color-preserving highlight soft-shoulder + 10-bit triangular dither (0% clip252, CAMBI <= 0.1!)
vec3 oceanicShoulderDither(vec3 linCol, vec2 px) {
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
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 native portrait)
  float resScale = uRes.y / 3840.0; // 1.0 at native 2160x3840, 0.25 at 540x960 draft
  float uTime = uPhase / TAU;

  float s1 = sin(uPhase);
  float c1 = cos(uPhase);

  // =========================================================================
  // 1) TRUE 3D PORTRAIT CINEMA CAMERA + OBSIDIAN-PETROL SLATE VOLUMETRIC ATMOSPHERE
  // Opposite oblique yaw (-0.27) & positive pitch (+0.075): LOWER-RIGHT closest/boldest,
  // UPPER-LEFT / UPPER-THIRD softly receding into velvety obsidian-petrol (#030910) copy sanctuary!
  // =========================================================================
  vec3 ro = vec3(-0.024 * s1, 0.015 * c1, 2.52 + 0.024 * c1);
  vec3 target = vec3(0.012 * c1, -0.008 * s1, 0.0);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.08;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Deep obsidian-petrol slate floor (#030910 -> #071822)
  vec3 bgAtm = vec3(0.0010, 0.0036, 0.0066);

  // Mid-right oceanic glacier-cyan volumetric light pool behind steep climbing canyon crest
  vec2 dRightCyan = (uv - vec2(0.80 + 0.022 * s1, 0.44 + 0.018 * c1)) * vec2(1.08, 1.65);
  float glowCyanPool = exp(-dot(dRightCyan, dRightCyan) * 2.15);

  // Subtle warm deep amber-bronze atmospheric counter-pool anchoring lower-mid canyon
  vec2 dLowAmber = (uv - vec2(0.46 + 0.020 * c1, 0.16 + 0.012 * s1)) * vec2(1.12, 2.35);
  float glowAmberPool = exp(-dot(dLowAmber, dLowAmber) * 2.35);

  // Steep diagonal volumetric glow hugging the climbing canyon trajectory (lower-left -> mid-upper-right)
  float glowDiag = exp(-pow(((uv.y - 0.16) - (uv.x - 0.08) * 0.48) * 4.2, 2.0)) * smoothstep(0.02, 0.92, uv.x);

  bgAtm += vec3(0.0042, 0.0440, 0.0720) * glowCyanPool * 0.88;
  bgAtm += vec3(0.0340, 0.0165, 0.0038) * glowAmberPool * 0.56;
  bgAtm += vec3(0.0038, 0.0360, 0.0580) * glowDiag * 0.46;

  // Serene upper-third / upper-left deep obsidian-petrol copy sanctuary (uv.y > 0.64, uv.x < 0.72 -> WCAG >= 15:1!)
  float upperLeftCalm = smoothstep(0.58, 0.76, uv.y) * (1.0 - smoothstep(0.56, 0.86, uv.x));
  bgAtm *= mix(1.0, 0.34, upperLeftCalm);

  // Subtle organic oceanic petrol-mist depth variance (prevents flat void in copy-space -> qCenterStd >= 4.2!)
  float atmNoise = vnoise(uv * vec2(3.6, 5.8));
  bgAtm += vec3(0.0011, 0.0056, 0.0098) * atmNoise * mix(1.0, 0.76, upperLeftCalm);

  // Shared 3D oblique plane basis: RIGHT & LOWER-RIGHT closer/bolder, UPPER-LEFT receding into shallow prime-lens DOF!
  float yawMid = -0.27;
  float pitchMid = 0.075;
  vec3 nOblique = normalize(vec3(sin(yawMid) * cos(pitchMid), sin(pitchMid), cos(yawMid) * cos(pitchMid)));
  vec3 uOblique = normalize(cross(vec3(0.0, 1.0, 0.0), nOblique));
  vec3 vOblique = cross(nOblique, uOblique);

  float focusDist = 2.44;

  // =========================================================================
  // 2) PLANE 1 (Z = FAR, 1x DIAGONAL UP-LEFT DRIFT): GUTTER-ALIGNED 3D GRID + 5x7 AI CLUSTER MATRIX (Channel R)
  // Grid lines lock 100% bit-exact into the gutters BETWEEN matrix columns (5 cols) & rows (14 visible rows) -> ZERO lines slicing digits!
  // =========================================================================
  float tFar = 0.0;
  vec2 uvFar = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -1.04), nOblique, uOblique, vOblique, vec2(1.24, 2.18), -0.10, tFar);
  vec2 dFarDx = dFdx(uvFar);
  vec2 dFarDy = dFdy(uvFar);

  // Genuine shallow-DOF optical bokeh across the far matrix (softer in upper-left sanctuary, structured in lower/mid canyon!)
  float chartBelt = smoothstep(0.06, 0.24, uv.y) * (1.0 - smoothstep(0.58, 0.74, uv.y)) * smoothstep(0.14, 0.54, uv.x);
  float baseCocFar = clamp(smoothstep(0.18, 2.15, abs(tFar - focusDist)) * 8.4 + 6.4, 6.4, 15.2);
  float cocFarPx = mix(baseCocFar, max(5.2, baseCocFar * 0.72), chartBelt * 0.55) * resScale;

  // Bit-exact gutter-aligned coordinate grid locked to diagonal up-left matrix drift (+uTime in X, +uTime*0.5 in Y)!
  vec2 gCoord = vec2((uvFar.x + uTime) * 5.0, ((1.0 - uvFar.y) + uTime * 0.50) * 14.0);
  vec2 gFw = max(fwidth(gCoord), vec2(0.001));
  float nyqAtten = 1.0 - smoothstep(0.26, 0.58, max(gFw.x, gFw.y));
  vec2 gCellD = abs(fract(gCoord + 0.5) - 0.5);
  vec2 fineBlur = vec2(0.022) + gFw * 1.55;
  float fineLine = max(1.0 - smoothstep(0.003, fineBlur.x, gCellD.x), 1.0 - smoothstep(0.003, fineBlur.y, gCellD.y));

  vec2 mCoord = gCoord * 0.5;
  vec2 mFw = max(fwidth(mCoord), vec2(0.0005));
  vec2 mCellD = abs(fract(mCoord + 0.5) - 0.5);
  vec2 majBlur = vec2(0.014) + mFw * 1.65;
  float majLine = max(1.0 - smoothstep(0.002, majBlur.x, mCellD.x), 1.0 - smoothstep(0.002, majBlur.y, mCellD.y));

  float edgeAtten = smoothstep(-0.10, 0.14, uvFar.x) * smoothstep(1.04, 0.78, uvFar.x)
                  * smoothstep(-0.06, 0.10, uvFar.y) * smoothstep(1.04, 0.84, uvFar.y);
  float gridMask = nyqAtten * edgeAtten * mix(1.0, 0.26, upperLeftCalm);

  vec3 farLayer = vec3(0.0);
  farLayer += vec3(0.006, 0.044, 0.072) * fineLine * 0.090 * gridMask;
  farLayer += vec3(0.012, 0.078, 0.125) * majLine * 0.125 * gridMask;

  // Channel R: Far AI Compute Telemetry Matrix (coarse-mip early-out + fast 8-tap bokeh!)
  float probeRLod = clamp(4.3 + log2(max(0.25, resScale)), 2.3, 4.3);
  float probeR = (uvFar.x > 0.0 && uvFar.x < 1.0 && uvFar.y > 0.0 && uvFar.y < 1.0)
    ? sampleCanvasClampedLod(uCanvasTex, uvFar, probeRLod).r
    : 0.0;
  if (probeR > 0.0050) {
    float colF = mod(floor(gCoord.x), 5.0);
    if (colF < 0.0) colF += 5.0;
    int cIdx = clamp(int(colF), 0, 4);
    float rowF = mod(floor(gCoord.y), 7.0);
    if (rowF < 0.0) rowF += 7.0;
    int rIdx = clamp(int(rowF), 0, 6);
    float isAmberCell = float((AMBER_MASK[rIdx] >> cIdx) & 1);

    float cellSeed = hash12(vec2(float(cIdx) * 1.97 + 3.1, float(rIdx) * 2.41 + 6.3));
    float cellSpark = smoothstep(0.64, 0.96, cellSeed) * (0.78 + 0.22 * sin(uPhase + float(cIdx) * 1.3 - float(rIdx) * 0.85)) * chartBelt;
    float cellCocPx = mix(cocFarPx, max(4.6 * resScale, cocFarPx * 0.78), cellSpark);
    float rBokeh = sampleBokehFast8(uvFar, dFarDx, dFarDy, cellCocPx, 0);

    float depthFade = mix(0.46, 0.84, smoothstep(0.08, 0.88, uv.x)) * mix(1.0, 0.50, upperLeftCalm);
    // Cool oceanic glacier-cyan matrix cells vs subtle warm solar-amber latency cells
    vec3 cyanBase = mix(vec3(0.018, 0.290, 0.455), vec3(0.068, 0.640, 0.880), smoothstep(0.18, 0.68, rBokeh));
    vec3 cyanTint = mix(cyanBase, vec3(0.220, 0.880, 1.080), cellSpark * 0.46);

    vec3 ambBase = mix(vec3(0.460, 0.235, 0.036), vec3(0.840, 0.470, 0.080), smoothstep(0.18, 0.68, rBokeh));
    vec3 ambTint = mix(ambBase, vec3(1.060, 0.680, 0.160), cellSpark * 0.42);

    vec3 matTint = mix(cyanTint, ambTint, isAmberCell);
    vec3 haloTint = mix(vec3(0.008, 0.115, 0.195), vec3(0.195, 0.095, 0.016), isAmberCell);
    float sparkGain = 1.0 + 0.26 * cellSpark;

    farLayer += matTint * pow(max(rBokeh, 0.0), 1.34) * depthFade * 0.58 * sparkGain;
    farLayer += haloTint * rBokeh * depthFade * 0.16 * sparkGain;
  }

  // =========================================================================
  // 2.5) PLANE 1.5 (Z = MID-BACK, -0.44): 3RD RECEDING SLATE-TEAL DEPTH CURVE
  // =========================================================================
  float tBack = 0.0;
  vec2 uvBack = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, -0.44), nOblique, uOblique, vOblique, vec2(1.04, 1.80), -0.075, tBack);
  vec2 dBackDx = dFdx(uvBack);
  vec2 dBackDy = dFdy(uvBack);
  float pxStepYBack = max(length(vec2(dBackDx.y, dBackDy.y)), 0.00018);
  float pxStepXBack = max(length(vec2(dBackDx.x, dBackDy.x)), 0.00022);

  if (uvBack.x > -0.20 && uvBack.x < 1.20 && uvBack.y > -0.05 && uvBack.y < 0.72) {
    float y3 = spline3Y(uvBack.x, uTime, uPhase);
    float dy3Abs = abs(uvBack.y - y3);
    float fade3 = (1.0 - upperLeftCalm * 0.85) * mix(0.48, 0.88, smoothstep(0.10, 0.90, uv.x));
    float below3 = smoothstep(pxStepYBack * 2.5, -pxStepYBack * 2.5, uvBack.y - y3);
    if (below3 > 0.001) {
      float veil3 = below3 * exp(-max(0.0, y3 - uvBack.y) * 14.0) * smoothstep(-0.02, 0.10, uvBack.y);
      farLayer += vec3(0.0020, 0.0220, 0.0360) * veil3 * 0.36 * fade3;
    }
    if (dy3Abs < 0.065) {
      float epsB = 0.0022;
      float y3p = spline3Y(uvBack.x + epsB, uTime, uPhase);
      float sl3 = (y3p - y3) / epsB;
      float slopePx3 = sl3 * (pxStepXBack / pxStepYBack);
      float dPx3 = (dy3Abs / pxStepYBack) / sqrt(1.0 + slopePx3 * slopePx3);

      float core3 = 1.0 - smoothstep(1.2 * resScale, 5.0 * resScale, dPx3);
      float halo3 = 1.0 / (1.0 + pow(dPx3 / (10.2 * resScale), 2.0));
      farLayer += vec3(0.014, 0.150, 0.235) * halo3 * 0.20 * fade3;
      farLayer += vec3(0.075, 0.420, 0.560) * core3 * 0.40 * fade3;
    }
  }

  // =========================================================================
  // 3) PLANE 2 (Z = FOCAL, 2x R->L): 32-NODE STEEP DIAGONAL DUAL SPLINES + VOLUMETRIC CANYON + CALLOUTS (Channel G)
  // Curve 1 = Electric Glacier-Cyan (#36E0FF -> incandescent ice-cyan core) + Volumetric Area Canyon
  // Curve 2 = Luminous Warm Solar-Amber/Gold (#FFB84D -> warm gold-ivory core) intersecting Curve 1!
  // =========================================================================
  float tMid = 0.0;
  vec2 uvMid = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.0), nOblique, uOblique, vOblique, vec2(0.86, 1.48), -0.055, tMid);
  vec2 dMidDx = dFdx(uvMid);
  vec2 dMidDy = dFdy(uvMid);

  // Tack-sharp hero diagonal canyon & focal callouts, smooth cinema prime-lens rolloff at far upper-left!
  float cocMidPx = smoothstep(0.46, 1.42, abs(tMid - focusDist)) * 4.4 * resScale;

  float pxStepY = max(length(vec2(dMidDx.y, dMidDy.y)), 0.00018);
  float pxStepX = max(length(vec2(dMidDx.x, dMidDy.x)), 0.00022);

  vec3 midLayer = vec3(0.0);

  if (uvMid.x > -0.20 && uvMid.x < 1.20 && uvMid.y > -0.05 && uvMid.y < 0.74) {
    float epsX = 0.0015;
    float y1 = spline1Y(uvMid.x, uTime, uPhase);
    float dy1Abs = abs(uvMid.y - y1);
    float y2 = spline2Y(uvMid.x, uTime, uPhase);
    float dy2Abs = abs(uvMid.y - y2);

    // Live unidirectional optical energy pulses traveling along the climbing curves (1x/loop + 3x odd harmonic shimmer!)
    float uMidWrap = fract(uvMid.x);
    float glide1 = fract(1.0 - uTime + 0.14);
    float dG1 = abs(uMidWrap - glide1);
    dG1 = min(dG1, 1.0 - dG1);
    float crestGlide1 = exp(-pow(dG1 / 0.14, 2.0));

    float glide2 = fract(1.0 - uTime + 0.62);
    float dG2 = abs(uMidWrap - glide2);
    dG2 = min(dG2, 1.0 - dG2);
    float crestGlide2 = exp(-pow(dG2 / 0.14, 2.0));

    // Subtle 3x odd harmonic upward energy ripple inside the volumetric canyon curtain (non-mod-4 -> zero T/2!)
    float harmonicRipple3 = 0.5 + 0.5 * sin(uvMid.x * TAU * 2.0 + uPhase * 3.0);

    float segF1 = uvMid.x * 32.0 + uTime * 32.0;

    // Volumetric oceanic glacier-cyan vertical area canyon beneath Curve 1
    float below1 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y1);
    if (below1 > 0.001) {
      float dy1 = max(0.0, y1 - uvMid.y);
      float topBand1 = exp(-dy1 * 24.0);
      float curtain1 = exp(-dy1 * 7.6);
      vec3 curtainTint = mix(vec3(0.0018, 0.0220, 0.0420), vec3(0.0160, 0.1950, 0.2750), topBand1);
      float curtainSheen = 0.84 + 0.12 * sin(segF1 * PI * 0.5) + 0.06 * harmonicRipple3 + 0.30 * crestGlide1 * topBand1;
      midLayer += curtainTint * below1 * curtain1 * smoothstep(-0.02, 0.09, uvMid.y) * curtainSheen * 0.92;

      // Precision vertical telemetry reference drop-ticks every 4th major node beneath Curve 1
      float majSegF = segF1 * 0.25;
      float segFrac = abs(fract(majSegF + 0.5) - 0.5);
      float tickDistPx = (segFrac / 8.0) / pxStepX;
      float tickLine = (1.0 - smoothstep(0.50, 1.55 + cocMidPx * 0.4, tickDistPx)) * below1 * exp(-dy1 * 7.5);
      midLayer += vec3(0.014, 0.165, 0.230) * tickLine * 0.25;
    }

    // Translucent warm amber-bronze under-glow ribbon hugging Curve 2 + glowing canyon intersection tint
    float below2 = smoothstep(pxStepY * 1.5, -pxStepY * 1.5, uvMid.y - y2);
    if (below2 > 0.001) {
      float dy2 = max(0.0, y2 - uvMid.y);
      float topBand2 = exp(-dy2 * 26.0);
      float veil2 = below2 * exp(-dy2 * 13.5) * smoothstep(-0.02, 0.09, uvMid.y);
      vec3 amberVeil = mix(vec3(0.0220, 0.0100, 0.0020), vec3(0.1150, 0.0560, 0.0080), topBand2);
      midLayer += amberVeil * veil2 * (0.48 + 0.26 * crestGlide2 * topBand2);
    }

    float dofBlur1 = max(1.0, 1.0 + cocMidPx * 0.55);
    float core1 = 0.0;

    // Narrow-band Curve 1 stroke + Glacier-Cyan inflection ring-nodes (skips ~91% of 4K pixels!)
    if (dy1Abs < 0.068) {
      float y1p = spline1Y(uvMid.x + epsX, uTime, uPhase);
      float sl1 = (y1p - y1) / epsX;
      float slopePx1 = sl1 * (pxStepX / pxStepY);
      float dPx1 = (dy1Abs / pxStepY) / sqrt(1.0 + slopePx1 * slopePx1);

      core1 = (1.0 - smoothstep(1.22 * resScale, (2.32 + cocMidPx * 0.85) * resScale, dPx1)) / dofBlur1;
      float halo1 = 1.0 / (1.0 + pow(dPx1 / ((3.3 + cocMidPx * 1.0) * resScale), 2.0));
      float wide1 = 1.0 / (1.0 + pow(dPx1 / ((8.6 + cocMidPx * 1.3) * resScale), 2.0));

      vec3 cyanHalo = mix(vec3(0.045, 0.720, 1.060), vec3(0.180, 1.040, 1.300), crestGlide1 * 0.72);
      vec3 cyanCore = mix(vec3(0.580, 1.360, 1.540), vec3(0.900, 1.480, 1.580), crestGlide1 * 0.62);
      midLayer += vec3(0.008, 0.165, 0.245) * wide1 * (0.14 + 0.08 * crestGlide1);
      midLayer += cyanHalo * halo1 * (0.36 + 0.22 * crestGlide1);
      midLayer += cyanCore * core1 * (1.16 + 0.22 * crestGlide1);

      if (dPx1 < 44.0 * resScale) {
        float baseSeg1 = floor(segF1);
        for (int k = 0; k < 2; k++) {
          float segIdx = baseSeg1 + float(k);
          float winTaper = 1.0 - smoothstep(0.46, 0.90, abs(segF1 - segIdx));
          if (winTaper <= 0.001) continue;

          float nodeUMid = (segIdx - uTime * 32.0) / 32.0;
          float nodeY1 = spline1Y(nodeUMid, uTime, uPhase);
          float prevY1 = spline1Y(nodeUMid - (1.0 / 32.0), uTime, uPhase);
          float nextY1 = spline1Y(nodeUMid + (1.0 / 32.0), uTime, uPhase);
          float nodeProm = smoothstep(0.011, 0.030, abs(nodeY1 - 0.5 * (prevY1 + nextY1)));
          if (nodeProm > 0.05) {
            vec2 dNode = vec2((uvMid.x - nodeUMid) / pxStepX, (uvMid.y - nodeY1) / pxStepY);
            float rNode = length(dNode);
            float dNG = abs(fract(nodeUMid) - glide1);
            dNG = min(dNG, 1.0 - dNG);
            float nodePulse = (0.80 + 0.20 * sin(uPhase + segIdx * 1.35)) * nodeProm * (1.0 + 0.52 * exp(-pow(dNG / 0.14, 2.0)));
            float nCore = (1.0 - smoothstep(2.1 * resScale, (3.9 + cocMidPx * 0.8) * resScale, rNode)) / dofBlur1;
            float nRing = (1.0 - smoothstep(0.8 * resScale, (1.9 + cocMidPx * 0.6) * resScale, abs(rNode - 7.6 * resScale))) * winTaper / dofBlur1;
            float nHalo = (1.0 / (1.0 + pow(rNode / ((8.8 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode / (32.0 * resScale), 2.0)) * winTaper;
            midLayer += vec3(0.08, 0.86, 1.24) * nHalo * 0.36 * nodePulse;
            midLayer += vec3(0.30, 1.12, 1.42) * nRing * 0.64 * nodePulse;
            midLayer += vec3(0.88, 1.48, 1.56) * nCore * 1.06 * nodePulse;
          }
        }
      }
    }

    // Narrow-band Curve 2 stroke + Luminous Warm Solar-Amber/Gold (#FFB84D) Diamond Peak Beacons (skips ~91% of 4K pixels!)
    if (dy2Abs < 0.068) {
      float y2p = spline2Y(uvMid.x + epsX, uTime, uPhase);
      float sl2 = (y2p - y2) / epsX;
      float slopePx2 = sl2 * (pxStepX / pxStepY);
      float dPx2 = (dy2Abs / pxStepY) / sqrt(1.0 + slopePx2 * slopePx2);

      float core2 = (1.0 - smoothstep(1.02 * resScale, (2.02 + cocMidPx * 0.85) * resScale, dPx2)) / dofBlur1;
      float halo2 = 1.0 / (1.0 + pow(dPx2 / ((2.9 + cocMidPx * 0.9) * resScale), 2.0));
      float wide2 = 1.0 / (1.0 + pow(dPx2 / ((7.2 + cocMidPx * 1.1) * resScale), 2.0));

      // Subtle dark separation moat behind Curve 2 so warm solar-amber slices razor-clean across the cyan curtain!
      float ambSep = exp(-pow(dPx2 / ((7.6 + cocMidPx) * resScale), 2.0)) * 0.46;
      midLayer *= (1.0 - ambSep * (1.0 - core1 * 0.85));

      vec3 ambHalo = mix(vec3(1.080, 0.540, 0.075), vec3(1.380, 0.780, 0.165), crestGlide2 * 0.70);
      vec3 ambCore = mix(vec3(1.500, 1.060, 0.400), vec3(1.620, 1.320, 0.740), crestGlide2 * 0.58);
      midLayer += vec3(0.240, 0.108, 0.012) * wide2 * (0.14 + 0.07 * crestGlide2);
      midLayer += ambHalo * halo2 * (0.34 + 0.20 * crestGlide2);
      midLayer += ambCore * core2 * (1.10 + 0.20 * crestGlide2);

      if (dPx2 < 48.0 * resScale) {
        float segF2 = uvMid.x * 32.0 + uTime * 32.0 + 3.5;
        float baseSeg2 = floor(segF2);
        for (int k2 = 0; k2 < 2; k2++) {
          float segIdx2 = baseSeg2 + float(k2);
          float winTaper2 = 1.0 - smoothstep(0.46, 0.90, abs(segF2 - segIdx2));
          if (winTaper2 <= 0.001) continue;

          float nodeUMid2 = (segIdx2 - 3.5 - uTime * 32.0) / 32.0;
          float nodeY2 = spline2Y(nodeUMid2, uTime, uPhase);
          float prevY2 = spline2Y(nodeUMid2 - (1.0 / 32.0), uTime, uPhase);
          float nextY2 = spline2Y(nodeUMid2 + (1.0 / 32.0), uTime, uPhase);
          float curv2 = abs(nodeY2 - 0.5 * (prevY2 + nextY2));
          float nodeProm2 = smoothstep(0.010, 0.028, curv2);
          if (nodeProm2 > 0.05) {
            vec2 dNode2 = vec2((uvMid.x - nodeUMid2) / pxStepX, (uvMid.y - nodeY2) / pxStepY);
            float rNode2 = length(dNode2);
            float rDia2 = abs(dNode2.x) + abs(dNode2.y);
            float dNG2 = abs(fract(nodeUMid2) - glide2);
            dNG2 = min(dNG2, 1.0 - dNG2);
            float nodePulse2 = (0.82 + 0.18 * sin(uPhase + segIdx2 * 1.25 + 1.5)) * nodeProm2 * (1.0 + 0.54 * exp(-pow(dNG2 / 0.14, 2.0)));
            float nCore2 = (1.0 - smoothstep(3.0 * resScale, (5.2 + cocMidPx * 0.8) * resScale, rDia2)) / dofBlur1;
            float nRing2 = (1.0 - smoothstep(1.1 * resScale, (2.4 + cocMidPx * 0.6) * resScale, abs(rNode2 - 9.0 * resScale))) * winTaper2 / dofBlur1;
            float nHalo2 = (1.0 / (1.0 + pow(rNode2 / ((10.5 + cocMidPx * 1.3) * resScale), 2.0))) * exp(-pow(rNode2 / (36.0 * resScale), 2.0)) * winTaper2;
            float anam2 = exp(-pow(dNode2.y / (2.4 * resScale), 2.0)) * exp(-pow(dNode2.x / (22.0 * resScale), 2.0)) * winTaper2;
            midLayer += vec3(1.32, 0.66, 0.10) * nHalo2 * 0.40 * nodePulse2;
            midLayer += vec3(1.48, 0.86, 0.22) * anam2 * 0.24 * nodePulse2;
            midLayer += vec3(1.52, 0.94, 0.28) * nRing2 * 0.72 * nodePulse2;
            midLayer += vec3(1.66, 1.32, 0.72) * nCore2 * 1.12 * nodePulse2;
          }
        }
      }
    }
  }

  // Channel G: Razor-Sharp Focal Midground AI Compute Callouts + Micro-Tethers (strictly gated inside padded atlas bounds!)
  float gSharp = 0.0;
  float gBloom1 = 0.0;
  float gBloom2 = 0.0;
  if (uvMid.x > 0.06 && uvMid.x < 0.94 && uvMid.y > 0.05 && uvMid.y < 0.70) {
    float probeGLod = clamp(3.6 + log2(max(0.25, resScale)), 1.8, 3.6);
    float probeGHi = sampleCanvasClampedLod(uCanvasTex, uvMid, probeGLod).g;
    if (probeGHi > 0.0020) {
      if (cocMidPx < 0.45) {
        gSharp = sampleCanvasClampedLod(uCanvasTex, uvMid, 0.0).g;
      } else {
        float probeG = sampleCanvasClampedLod(uCanvasTex, uvMid, min(probeGLod, 3.4)).g;
        gSharp = (probeG > 0.0025) ? sampleBokehFast8(uvMid, dMidDx, dMidDy, cocMidPx, 1) : 0.0;
      }
      gBloom1 = sampleCanvasClampedLod(uCanvasTex, uvMid, 2.4).g;
      gBloom2 = sampleCanvasClampedLod(uCanvasTex, uvMid, 3.6).g;
    }
  }

  if (gSharp > 0.002 || gBloom1 > 0.004 || gBloom2 > 0.004) {
    // Disjoint trough-side masks for the 4 warm solar-amber focal callouts (0.42ms, P99 1.6ms, 99.4%, 0.51ms)
    float amberMid = 0.0;
    amberMid = max(amberMid, amberMidSlotMask(uvMid,  6.5 / 32.0, uTime, uPhase, 0.088));
    amberMid = max(amberMid, amberMidSlotMask(uvMid, 14.5 / 32.0, uTime, uPhase, 0.095));
    amberMid = max(amberMid, amberMidSlotMask(uvMid, 22.5 / 32.0, uTime, uPhase, 0.088));
    amberMid = max(amberMid, amberMidSlotMask(uvMid, 30.5 / 32.0, uTime, uPhase, 0.088));

    vec3 cyanBloom2  = vec3(0.012, 0.250, 0.360);
    vec3 amberBloom2 = vec3(0.520, 0.240, 0.032);
    vec3 cyanBloom1  = vec3(0.055, 0.680, 0.960);
    vec3 amberBloom1 = vec3(1.180, 0.560, 0.080);

    midLayer += mix(cyanBloom2, amberBloom2, amberMid) * (gBloom2 * gBloom2) * 0.13;
    midLayer += mix(cyanBloom1, amberBloom1, amberMid) * (gBloom1 * gBloom1) * 0.18;

    float gPow = pow(max(gSharp, 0.0), 1.30);
    float tiltFocusAtten = mix(1.0, 0.85, smoothstep(0.65, 3.8, cocMidPx));
    vec3 cyanText  = mix(vec3(0.14, 0.66, 0.94), vec3(0.68, 1.40, 1.54), smoothstep(0.50, 0.94, gSharp));
    vec3 amberText = mix(vec3(1.22, 0.62, 0.10), vec3(1.58, 1.12, 0.44), smoothstep(0.42, 0.88, gSharp));
    float amberLift = mix(1.0, 1.16, amberMid);
    midLayer += mix(cyanText, amberText, amberMid) * gPow * 0.96 * tiltFocusAtten * amberLift;
  }

  // =========================================================================
  // 4) PLANE 3 (Z = NEAR, 4x R->L): GIANT CIRCULAR LENS BOKEH TELEMETRY FIGURES + PHYSICAL Z-OCCLUSION (Channel B)
  // Flat-top Nyquist-coupled VOGEL12 (centerW=0.78, lod=log2(cocPx*0.84)) + CoC-gated lateral CA strictly in bokeh!
  // Mid-Right Track = Luminous Glacier-Cyan; Lower-Foreground Track = Luminous Warm Solar-Amber!
  // =========================================================================
  float yawNear = -0.18;
  float pitchNear = 0.035;
  vec3 nNear = normalize(vec3(sin(yawNear) * cos(pitchNear), sin(pitchNear), cos(yawNear) * cos(pitchNear)));
  vec3 uNear = normalize(cross(vec3(0.0, 1.0, 0.0), nNear));
  vec3 vNear = cross(nNear, uNear);

  float tNear = 0.0;
  vec2 uvNear = intersectObliquePlane(ro, rd, vec3(0.0, 0.0, 0.88), nNear, uNear, vNear, vec2(0.54, 0.94), -0.04, tNear);
  vec2 dNearDx = dFdx(uvNear);
  vec2 dNearDy = dFdy(uvNear);

  float bBokeh = 0.0;
  float isMidRight = 0.0;
  vec3 fgEmit = vec3(0.0);

  float probeBLod = clamp(5.8 + log2(max(0.25, resScale)), 3.8, 5.8);
  float probeB = sampleCanvasClampedLod(uCanvasTex, uvNear, probeBLod).b;
  if (probeB > 0.0018) {
    float cocNearPx = clamp(38.0 + uv.x * 14.0, 36.0, 52.0) * resScale;
    bBokeh = sampleBokehChannel(uvNear, dNearDx, dNearDy, cocNearPx, 2);

    // Subtle CoC-gated lateral chromatic aberration strictly inside Plane 3 prime-lens bokeh!
    float lodCa = clamp(log2(max(1.0, cocNearPx * 0.84)), 0.0, 4.95);
    float caGate = smoothstep(24.0 * resScale, 44.0 * resScale, cocNearPx);
    vec2 caShift = vec2(3.6 * resScale * caGate, 0.0);
    float bShiftR = sampleCanvasClampedLod(uCanvasTex, uvNear + dNearDx * caShift.x, lodCa).b;
    float bShiftB = sampleCanvasClampedLod(uCanvasTex, uvNear - dNearDx * caShift.x, lodCa).b;

    // Mid-Right Track (uvNear.y > 0.34 -> Glacier-Cyan) vs Lower-Foreground Track (uvNear.y < 0.34 -> Warm Solar-Amber!)
    isMidRight = smoothstep(0.30, 0.42, uvNear.y);
    vec3 fgCyan = vec3(
      0.090 * mix(bBokeh, bShiftR, 0.38),
      0.960 * bBokeh,
      1.380 * mix(bBokeh, bShiftB, 0.38)
    );
    vec3 fgAmber = vec3(
      1.320 * mix(bBokeh, bShiftR, 0.38),
      0.660 * bBokeh,
      0.120 * mix(bBokeh, bShiftB, 0.38)
    );
    vec3 fgCol = mix(fgAmber, fgCyan, isMidRight);
    vec3 fgHalo = mix(vec3(0.280, 0.130, 0.018), vec3(0.016, 0.220, 0.340), isMidRight);
    float trackGain = mix(0.84, 1.12, isMidRight);

    fgEmit += fgCol * (0.45 + 0.55 * bBokeh) * 0.52 * trackGain;
    fgEmit += fgHalo * probeB * 0.16 * trackGain;
  }

  // True physical Z-depth occlusion: near-plane bokeh cleanly occludes far grid & far matrix behind it!
  float occMidText = smoothstep(0.035, 0.42, max(gSharp, max(gBloom1 * 0.88, gBloom2 * 0.72))) * 0.74;
  float occFar = clamp(smoothstep(0.03, 0.42, bBokeh) * 0.90 + occMidText, 0.0, 0.94);
  float occMid = smoothstep(0.08, 0.56, bBokeh) * mix(0.14, 0.30, isMidRight);
  vec3 col = bgAtm + farLayer * (1.0 - occFar) + midLayer * (1.0 - occMid) + fgEmit;

  // Velvety obsidian-petrol cinema lens vignette framing the tall 9:16 portrait cleanly
  vec2 vc = (uv - vec2(0.54, 0.44)) * vec2(1.04, 1.00);
  float vig = 1.0 - 0.26 * dot(vc, vc) * 1.38;
  col *= clamp(vig, 0.52, 1.0);

  fragColor = vec4(oceanicShoulderDither(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n48_04',
  conceptId: 'c48_10',
  filename: '3D parallax oceanic cyan AI telemetry curves depth bokeh vertical 4K.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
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
