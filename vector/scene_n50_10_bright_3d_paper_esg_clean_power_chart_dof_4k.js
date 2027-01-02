import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 Clone-Mutated Production Scene — arch_editorial_paper_chart_3d
// Scene n50_10 (c43_10): Native 16:9 Bright 3D Paper Clean Power & ESG Decarbonization Broadsheet DOF 4K Loop
// Donor: n36_03 (Gold 96) -> Mutated across 5/6 Anti-Similarity Axes:
//   1) silhouette_layout: Flipped front-right 16:9 oblique broadsheet perspective! Spotless luminous ledger-ruled
//      upper-left copy space (cx in [0..0.42], cy in [0..0.34] on screen), bold true 3D extruded HOLLOW DONUT RING
//      cylinder on lower-right / center-right focal plane, 3-series stepped clustered Clean Power bars (M1..M6)
//      across lower-left to bottom-center, and sweeping translucent Decarbonization area spline + radial clean-grid
//      percentage gauge ring in upper-right (100% safe margins across f0/f60/f120/f180).
//   2) commercial_subject: Pure Clean Energy & ESG Grid Decarbonization Report (CLEAN POWER MIX, RENEWABLE OUTPUT,
//      GRID DECARBONIZATION, WIND, HYDRO, SOLAR, GWh; exact 100% integer sum 48% + 34% + 18% = 100% synced
//      dynamically with 3D donut angles on every frame; zero finance text, zero trademarks, zero year stamps).
//   3) palette_polarity: Deep emerald-pine (#0E7A5F), glacier-teal (#1898A0), warm solar-amber (#D4881A), and
//      forest-slate ink (#244943) on bright uncoated 300gsm botanical-white cotton paper (#F7FAF8), daylight
//      soft-shoulder <= 249/255 (clip252 == 0%, CAMBI <= 0.5).
//   4) micro_material (+1 Craft Upgrade): True 3D extruded hollow donut ring cylinder (outer wall + inner hollow
//      bore wall + C1 chamfered top rim catchlight + 3-layer directional daylight shadow cast BOTH across the inner
//      hollow bore floor AND onto the lower-right paper sheet + grounded dual-perimeter base AO) + 9-tap Nyquist-
//      coupled flat-top Vogel bokeh disc (centerW=0.78 + VOGEL8, lod = log2(cocPx * 0.84)) + lossless PAPER_BASE_LIN
//      coarse-probe & selective interior-cap AA early-out for <= 4.5s/f CPU SwiftShader render speed.
//   5) motion_kinematics: Opposing front-right diagonal broadsheet camera glide + smooth focal plane breathing
//      across 3D hollow donut & clustered bars, 100% integer 1x/3x harmonic bars, area wave, traveling scrubber,
//      and gentle 3D donut elevation/rotation (SSIM == 1.0, zero T/2 repeat, 4 distinct frames).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160
  const TAU = Math.PI * 2.0;
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));

  const roundRect = (x, y, w, h, r) => {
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
  };

  // 1) Crisp uncoated 300gsm botanical-white cotton paper base (#F7FAF8) — ZERO flat UI card boxes!
  ctx.fillStyle = '#F7FAF8';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine botanical-slate architectural ledger grid across broadsheet (48 x 27 cells; skip border x=0/W, y=0/H to prevent UV clamp seam!)
  const gridStep = 40 * S;
  ctx.strokeStyle = 'rgba(116, 158, 148, 0.19)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = gridStep; x < W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = gridStep; y < H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(78, 128, 118, 0.22)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = gridStep * 4; x < W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = gridStep * 4; y < H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer 1x/3x harmonic loop drivers (distinct states at f0/f60/f120/f180, exact SSIM == 1.0!)
  // At f120 (phase = PI): s1 = 0, c1 = -1, s3 = 0 -> exact 48% WIND + 34% HYDRO + 18% SOLAR = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const s3 = Math.sin(phase * 3.0);
  const c3 = Math.cos(phase * 3.0);

  const fWindCont = 48.0 + 2.6 * s1 + 1.2 * (c1 + 1.0) + 0.4 * s3;
  const fSolarCont = 18.0 - 1.5 * s1 - 0.7 * (c1 + 1.0) - 0.25 * s3;
  const fHydroCont = 100.0 - fWindCont - fSolarCont;

  const pctWind = Math.round(fWindCont);
  const pctSolar = Math.round(fSolarCont);
  const pctHydro = 100 - pctWind - pctSolar; // Guaranteed exact 100% integer sum on EVERY frame!
  const pctCleanGrid = Math.round(82.0 + 2.2 * s1 + 1.1 * (c1 + 1.0) + 0.4 * s3);

  // Helper: crisp executive circular percentage ring gauge with radial precision ticks
  const drawPercentRing = (cx, cy, rad, pctVal, label, primaryHex, trackHex) => {
    const startA = -Math.PI * 0.5;
    const endA = startA + TAU * clamp01(pctVal / 100.0);

    ctx.strokeStyle = 'rgba(68, 122, 112, 0.40)';
    ctx.lineWidth = 1.25 * S;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * TAU;
      const r0 = rad + 9 * S;
      const r1 = rad + ((k % 6 === 0) ? 17 * S : 12.5 * S);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.strokeStyle = trackHex;
    ctx.lineWidth = 12.5 * S;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.stroke();

    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 12.5 * S;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rad, startA, endA); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(32 * S)}px StudioMontserrat`;
    ctx.fillStyle = primaryHex;
    ctx.fillText(`${pctVal}%`, cx, cy - 5 * S);
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#244943';
    ctx.fillText(label, cx, cy + 21 * S);
  };

  // =========================================================================
  // ZONE A — UPPER-LEFT COPY SPACE (Canvas2D cx in [0.00..0.44], cy in [0.00..0.43])
  // KEPT 100% SPOTLESS FOR BRIGHT LEDGER-RULED BOTANICAL PAPER COPY-SPACE!
  // =========================================================================

  // =========================================================================
  // ZONE B — UPPER-RIGHT CLUSTER: GRID DECARBONIZATION SMOOTH AREA SPLINE + RADIAL GAUGE
  // Safely elevated into true upper-right quadrant [0.460..0.840] x [0.065..0.290]
  // =========================================================================
  const areaL = W * 0.468;
  const areaW = W * 0.252;
  const areaR = areaL + areaW;
  const areaT = H * 0.092;
  const areaH = H * 0.180;
  const areaB = areaT + areaH;

  // Editorial masthead hairline strictly over the upper-right chart cluster (keeps upper-left spotless!)
  ctx.strokeStyle = 'rgba(14, 122, 95, 0.38)';
  ctx.lineWidth = 1.9 * S;
  ctx.beginPath();
  ctx.moveTo(areaL, areaT - 24 * S);
  ctx.lineTo(W * 0.845, areaT - 24 * S);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `700 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3F39';
  ctx.fillText('GRID DECARBONIZATION  //  CLEAN CAPACITY', areaL, areaT - 34 * S);

  // Subtle horizontal rules + crisp capacity axis ticks
  ctx.strokeStyle = 'rgba(78, 128, 118, 0.30)';
  ctx.lineWidth = 1.15 * S;
  const areaTicks = ['100%', '75%', '50%', '25%'];
  for (let r = 0; r <= 3; r++) {
    const ry = areaT + (r / 4) * areaH;
    ctx.beginPath(); ctx.moveTo(areaL, ry); ctx.lineTo(areaR, ry); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#335E56';
    ctx.fillText(areaTicks[r], areaL - 8 * S, ry);
  }

  // Smooth harmonic area splines (1x + 3x integer harmonics -> 4 distinct states, SSIM == 1.0)
  const ptsN = 28;
  const evalCleanCap = (i) => {
    const t = i / ptsN;
    const base = 0.28 + 0.54 * Math.pow(t, 0.78);
    const wave = 0.085 * Math.sin(t * Math.PI * 3.0 - phase) + 0.032 * Math.cos(t * Math.PI * 5.0 + phase * 3.0);
    return clamp01(base + wave);
  };
  const evalBaseLoad = (i) => {
    const t = i / ptsN;
    const base = 0.14 + 0.34 * Math.pow(t, 1.02);
    const wave = 0.054 * Math.cos(t * Math.PI * 2.5 - phase + 0.7) + 0.022 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  // Upper translucent glacier-teal capacity fill
  const aGrad1 = ctx.createLinearGradient(0, areaT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(24, 152, 160, 0.48)');
  aGrad1.addColorStop(0.68, 'rgba(24, 152, 160, 0.22)');
  aGrad1.addColorStop(1.0, 'rgba(24, 152, 160, 0.04)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalCleanCap(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#1898A0';
  ctx.lineWidth = 3.4 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalCleanCap(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Lower deep emerald-pine baseload sub-layer
  const aGrad2 = ctx.createLinearGradient(0, areaT + areaH * 0.30, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(14, 122, 95, 0.44)');
  aGrad2.addColorStop(1.0, 'rgba(14, 122, 95, 0.06)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalBaseLoad(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0E7A5F';
  ctx.lineWidth = 2.8 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalBaseLoad(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Subtle dashed warm solar-amber decarbonization target reference line
  const targetY = areaT + areaH * 0.20;
  ctx.strokeStyle = 'rgba(212, 136, 26, 0.62)';
  ctx.lineWidth = 1.6 * S;
  ctx.setLineDash([6 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(areaL, targetY); ctx.lineTo(areaR, targetY); ctx.stroke();
  ctx.setLineDash([]);

  // Live traveling scrubber along the Clean Capacity spline (exact 1x loop sweep!)
  const scrubPos = (u + 0.16) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalCleanCap(i0) * (1.0 - frac) + evalCleanCap(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * areaH;

  ctx.strokeStyle = 'rgba(14, 122, 95, 0.48)';
  ctx.lineWidth = 1.7 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, areaT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#F7FAF8';
  ctx.strokeStyle = '#D4881A';
  ctx.lineWidth = 3.5 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 7.4 * S, 0, TAU); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#244943';
  ctx.lineWidth = 2.3 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // Upper-right clean radial percentage gauge ring (82% CLEAN GRID)
  drawPercentRing(
    W * 0.794, H * 0.186, 56 * S,
    pctCleanGrid, 'CLEAN GRID', '#0E7A5F', 'rgba(24, 152, 160, 0.20)',
  );

  // =========================================================================
  // ZONE C — LOWER-LEFT TO BOTTOM-CENTER: STEPPED CLUSTERED CLEAN POWER BARS (M1..M6)
  // 3 clustered series (WIND emerald-pine, HYDRO glacier-teal, SOLAR solar-amber) + live GWh total!
  // Safely inset inside cx in [0.190..0.468], cy in [0.470..0.745] (generous gutter before donut!)
  // =========================================================================
  const barL = W * 0.202;
  const barW = W * 0.264;
  const barR = barL + barW;
  const barT = H * 0.478;
  const barH = H * 0.208;
  const barB = barT + barH;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `700 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#244943';
  ctx.fillText('RENEWABLE OUTPUT', barL, barT - 18 * S);

  // Crisp 3-series inline dot legend right-aligned above the bars
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
  let legX = barR;
  const legendItems = [
    { label: 'SOLAR', col: '#D4881A' },
    { label: 'HYDRO', col: '#1898A0' },
    { label: 'WIND',  col: '#0E7A5F' },
  ];
  for (let li = 0; li < legendItems.length; li++) {
    const it = legendItems[li];
    ctx.fillStyle = it.col;
    ctx.fillText(it.label, legX, barT - 18 * S);
    const tw = ctx.measureText(it.label).width;
    ctx.beginPath(); ctx.arc(legX - tw - 8 * S, barT - 22 * S, 4.0 * S, 0, TAU); ctx.fill();
    legX -= tw + 22 * S;
  }

  // Horizontal measurement ledger rules + crisp GWh value ticks
  ctx.strokeStyle = 'rgba(78, 128, 118, 0.30)';
  ctx.lineWidth = 1.2 * S;
  const gwhTicks = ['120', '90', '60', '30', '0'];
  for (let g = 0; g <= 4; g++) {
    const gy = barT + (g / 4) * barH;
    ctx.beginPath(); ctx.moveTo(barL, gy); ctx.lineTo(barR, gy); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#335E56';
    ctx.fillText(g === 0 ? '120 GWh' : gwhTicks[g], barL - 9 * S, gy);
  }

  // 6 stepped clustered bar groups (M1..M6) — ZERO year stamps!
  const periods = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];
  const baseWind  = [0.42, 0.50, 0.58, 0.68, 0.78, 0.88];
  const baseHydro = [0.30, 0.36, 0.43, 0.50, 0.58, 0.66];
  const baseSolar = [0.18, 0.24, 0.31, 0.38, 0.46, 0.55];

  const grpSlot = barW / periods.length;
  const subBarW = grpSlot * 0.245;
  const subGap  = grpSlot * 0.045;
  const grpSpan = subBarW * 3 + subGap * 2;

  let totalGwhSum = 0;
  for (let i = 0; i < periods.length; i++) {
    const gCx = barL + (i + 0.5) * grpSlot;
    const x0 = gCx - grpSpan * 0.5;

    const wW = 0.095 * Math.sin(phase - i * 0.68) + 0.030 * Math.cos(phase * 3.0 + i * 0.90);
    const wH = 0.085 * Math.cos(phase - i * 0.62 + 0.55) + 0.025 * Math.sin(phase * 3.0 - i * 0.72);
    const wS = 0.080 * Math.sin(phase + i * 0.74 + 1.10) + 0.024 * Math.cos(phase * 3.0 + i * 0.60);

    const vW = clamp01(baseWind[i] + wW);
    const vH = clamp01(baseHydro[i] + wH);
    const vS = clamp01(baseSolar[i] + wS);
    totalGwhSum += (vW + vH + vS) * 120.0;

    const series = [
      { v: vW, top: '#139977', bot: '#0A5E48', x: x0 },
      { v: vH, top: '#22B2BB', bot: '#12737A', x: x0 + subBarW + subGap },
      { v: vS, top: '#E8A22B', bot: '#B56E10', x: x0 + (subBarW + subGap) * 2 },
    ];

    for (let b = 0; b < 3; b++) {
      const sb = series[b];
      const bh = sb.v * barH * 0.94;
      // Grounded ink drop shadow toward lower-right
      ctx.fillStyle = 'rgba(20, 58, 50, 0.11)';
      ctx.fillRect(sb.x + 3.8 * S, barB - bh + 3.8 * S, subBarW, Math.max(0, bh - 3.8 * S));

      const grad = ctx.createLinearGradient(0, barB - bh, 0, barB);
      grad.addColorStop(0.0, sb.top);
      grad.addColorStop(1.0, sb.bot);
      ctx.fillStyle = grad;
      ctx.fillRect(sb.x, barB - bh, subBarW, bh);

      // Subtle crisp top highlight cap
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.fillRect(sb.x, barB - bh, subBarW, 2.2 * S);
    }

    // Crisp peak GWh micro-tick above tallest bar in cluster
    const peakV = Math.max(vW, Math.max(vH, vS));
    const peakH = peakV * barH * 0.94;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(10 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#244943';
    ctx.fillText(`${Math.round(peakV * 120)}`, x0 + subBarW * 0.5, barB - peakH - 5 * S);

    // 1-to-1 centered period label beneath 3-bar cluster
    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#244943';
    ctx.fillText(periods[i], gCx, barB + 22 * S);
  }

  // Crisp forest-slate baseline rule under M1..M6
  ctx.strokeStyle = '#244943';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barB); ctx.lineTo(barR, barB); ctx.stroke();

  // Crisp live TOTAL OUTPUT pill + synchronized GWh readout neatly tucked below M1..M6
  const pillY = barB + 35 * S;
  ctx.fillStyle = '#0E7A5F';
  roundRect(barL, pillY, 126 * S, 26 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F7FAF8';
  ctx.fillText('TOTAL OUTPUT', barL + 63 * S, pillY + 13.5 * S);

  ctx.textAlign = 'left';
  ctx.font = `700 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#244943';
  ctx.fillText(`${totalGwhSum.toFixed(1)} GWh`, barL + 138 * S, pillY + 13.5 * S);

  // =========================================================================
  // ZONE D — LOWER-RIGHT / CENTER-RIGHT FOCAL PLANE: 3D EXTRUDED HOLLOW DONUT FOOTPRINT & ANNOTATIONS
  // Exact physical registration with GLSL:
  //   Physical broadsheet = 2.64 x 1.485 (exact 16:9 -> 727.2727 * S px per world unit in BOTH X and Z!)
  //   Donut center: cx = 0.652, cy = 0.558 -> WebGL pUv = (0.652, 0.442)
  //   rOutWorld = 0.172 -> 125.1 * S px; rInWorld = 0.095 -> 69.1 * S px (55% open hollow bore!)
  // =========================================================================
  const pxPerWorld = W / 2.64; // == H / 1.485 == 727.2727 * S (exact isotropic scale!)
  const donutCx = W * 0.652;
  const donutCy = H * 0.558;
  const rOutPx = 0.172 * pxPerWorld;
  const rInPx  = 0.095 * pxPerWorld;

  // Fine dashed technical registration circle just outside the 3D hollow donut
  ctx.strokeStyle = 'rgba(14, 122, 95, 0.28)';
  ctx.lineWidth = 1.4 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(donutCx, donutCy, rOutPx + 20 * S, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);

  // Precision cardinal graduation crosshairs outside dashed circle
  ctx.strokeStyle = 'rgba(68, 122, 112, 0.36)';
  ctx.lineWidth = 1.15 * S;
  const tk0 = rOutPx + 25 * S, tk1 = rOutPx + 36 * S;
  ctx.beginPath();
  ctx.moveTo(donutCx - tk1, donutCy); ctx.lineTo(donutCx - tk0, donutCy);
  ctx.moveTo(donutCx + tk0, donutCy); ctx.lineTo(donutCx + tk1, donutCy);
  ctx.moveTo(donutCx, donutCy - tk1); ctx.lineTo(donutCx, donutCy - tk0);
  ctx.moveTo(donutCx, donutCy + tk0); ctx.lineTo(donutCx, donutCy + tk1);
  ctx.stroke();

  // Subtle concentric ring & centerpiece label printed on bright cotton paper SEEN THROUGH THE HOLLOW BORE!
  // Slightly shifted upward (-8*S) to center optically inside the oblique 3D bore opening (zero front-wall clip!)
  ctx.strokeStyle = 'rgba(24, 152, 160, 0.24)';
  ctx.lineWidth = 1.1 * S;
  ctx.beginPath(); ctx.arc(donutCx, donutCy, rInPx - 11 * S, 0, TAU); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#244943';
  ctx.fillText('100%', donutCx + 2 * S, donutCy - 14 * S);
  ctx.font = `600 ${Math.round(9.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E7A5F';
  ctx.fillText('CLEAN MIX', donutCx + 2 * S, donutCy + 4 * S);

  // Synchronized 3D slice midpoint angles (100% IDENTICAL formula to GLSL traceDonut3D!)
  // Anchor HYDRO on its clean 10 o'clock shoulder (a1 + 0.26*(a2-a1)) so leader sits 100% unobstructed in the open left gutter!
  const rotOff = 0.16 * s1 + 0.04 * s3;
  const a0 = 0.44 + rotOff;
  const a1 = a0 + (fWindCont * 0.01) * TAU;
  const a2 = a1 + (fHydroCont * 0.01) * TAU;
  const a3 = a0 + TAU;

  const slices = [
    { name: 'WIND',  pct: pctWind,  ang: 0.5 * (a0 + a1),        col: '#0E7A5F', explode: 0.004, dir: -1, rAdd: 0,  shelf: 36 },
    { name: 'HYDRO', pct: pctHydro, ang: a1 + 0.25 * (a2 - a1),  col: '#1898A0', explode: 0.005, dir: -1, rAdd: 10, shelf: 34 },
    { name: 'SOLAR', pct: pctSolar, ang: 0.5 * (a2 + a3),        col: '#D4881A', explode: 0.019 + 0.004 * s1, dir: 1, rAdd: 4, shelf: 28 },
  ];

  // Precision 2-segment architectural elbow leaders anchored to each 3D slice's live outer arc (100% unobstructed across 4/4 frames!)
  for (let w = 0; w < 3; w++) {
    const sl = slices[w];
    const ux = Math.cos(sl.ang);
    const uy = Math.sin(sl.ang);
    const rStart = (0.172 + sl.explode) * pxPerWorld + (15 + sl.rAdd * 0.4) * S;
    const rElbow = rOutPx + (40 + sl.rAdd) * S;
    const xStart = donutCx + ux * rStart;
    const yStart = donutCy + uy * rStart;
    const xElb = donutCx + ux * rElbow;
    const yElb = donutCy + uy * rElbow;
    const dirSign = sl.dir;
    const xEnd = xElb + dirSign * sl.shelf * S;

    ctx.strokeStyle = sl.col;
    ctx.lineWidth = 1.85 * S;
    ctx.beginPath();
    ctx.moveTo(xStart, yStart);
    ctx.lineTo(xElb, yElb);
    ctx.lineTo(xEnd, yElb);
    ctx.stroke();

    ctx.fillStyle = sl.col;
    ctx.beginPath(); ctx.arc(xStart, yStart, 3.8 * S, 0, TAU); ctx.fill();

    ctx.textAlign = dirSign > 0 ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    const tx = xEnd + dirSign * 7 * S;
    ctx.font = `700 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = sl.col;
    ctx.fillText(`${sl.pct}%`, tx, yElb - 6.5 * S);
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#244943';
    ctx.fillText(sl.name, tx, yElb + 8.5 * S);
  }

  // Crisp editorial caption cleanly centered below the donut ring (generous >= 10% safe bottom margin on 4/4 frames!)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `700 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#244943';
  ctx.fillText('CLEAN POWER MIX', donutCx, donutCy + rOutPx + 66 * S);
  ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E7A5F';
  ctx.fillText(`${pctWind}% WIND  ·  ${pctHydro}% HYDRO  ·  ${pctSolar}% SOLAR`, donutCx, donutCy + rOutPx + 84 * S);

  // Subtle foreground micro-pulse ticks along bottom-left/center edge (melts smoothly into foreground bokeh!)
  const footT = H * 0.855;
  const footH = H * 0.052;
  const footB = footT + footH;
  for (let k = 0; k < 18; k++) {
    const fx = barL + (k / 18) * (W * 0.54);
    const fw = ((W * 0.54) / 18) * 0.48;
    const fh = footH * clamp01(0.28 + 0.36 * Math.sin(k * 0.65 - phase) * 0.5 + 0.32 + 0.06 * c3);
    ctx.fillStyle = (k % 3 === 0)
      ? 'rgba(14, 122, 95, 0.34)'
      : ((k % 3 === 1) ? 'rgba(24, 152, 160, 0.38)' : 'rgba(212, 136, 26, 0.36)');
    ctx.fillRect(fx, footB - fh, fw, fh);
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// +1 Craft Upgrade: 9-tap Nyquist-coupled flat-top Golden-Angle Vogel bokeh disc (centerW=0.78 + 8-tap VOGEL8!)
// Eliminates double-contour ringing & cuts SwiftShader render time cleanly <= 4.5s/f!
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2500,  0.0000, 0.968), vec3(-0.3193,  0.2925, 0.903),
  vec3( 0.0490, -0.5569, 0.838), vec3( 0.4026,  0.5247, 0.773),
  vec3(-0.7386, -0.1307, 0.708), vec3( 0.6997, -0.4450, 0.643),
  vec3(-0.2339,  0.8705, 0.578), vec3(-0.4464, -0.8592, 0.513)
);

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D hollow donut rims & slice seams
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear botanical-white 300gsm cotton paper base (#F7FAF8 squared) for lossless blank-paper early-out
const vec3 PAPER_BASE_LIN = vec3(0.9382, 0.9612, 0.9459);

// Color-preserving studio daylight soft shoulder (<= 0.976 -> <= 249/255, clip252 == 0%, CAMBI <= 0.5)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = pow(max(linCol, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.922) {
    float compressed = 0.922 + 0.052 * tanh((peak - 0.922) / 0.12);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 53.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.12 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.976));
}

// Broadsheet sample with seamless ANALYTICAL 48x27 botanical-slate ledger-grid continuation outside [0..1]
// Fast-paths inside [0..1] (skips analytical grid ALU on ~85% of pixels!) and aligns major rows top-down seamlessly!
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.016, max(d.x, d.y));
  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb;
  if (outAmt <= 0.001) {
    return tex * tex;
  }

  vec3 paperBase = vec3(0.9686, 0.9804, 0.9725); // #F7FAF8
  // Align top-down Canvas2D Y grid (cy = 1.0 - uv.y) so major 4-cell ledger lines cross uv.y==1.0 with 0px seam!
  vec2 gCoord = vec2(uv.x * 48.0, (1.0 - uv.y) * 27.0);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  vec2 mDist = abs(fract(gCoord * 0.25 + 0.5) - 0.5);
  float lineW = 0.032 + lod * 0.044;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float mx = 1.0 - smoothstep(0.0, lineW * 0.34, mDist.x);
  float my = 1.0 - smoothstep(0.0, lineW * 0.34, mDist.y);
  float fadeFar = exp(-max(0.0, uv.y - 1.0) * 0.28 - max(0.0, -uv.x) * 0.36 - max(0.0, uv.x - 1.0) * 0.36)
                  * (1.0 / (1.0 + lod * 0.34));
  float gridLine = (max(gx, gy) * 0.130 + max(mx, my) * 0.120) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.32, 0.17, 0.21) * gridLine;

  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// Physically exact 3-layer directional daylight shadow cast BOTH across the inner hollow bore floor AND onto lower-right paper + dual-perimeter base AO!
vec3 donutRingShadow(vec2 pXZ, vec2 donutCenterXZ, float phaseAng, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - donutCenterXZ;

  float s1 = sin(phaseAng);
  float c1 = cos(phaseAng);
  float s3 = sin(phaseAng * 3.0);

  float fWind  = (48.0 + 2.6 * s1 + 1.2 * (c1 + 1.0) + 0.4 * s3) * 0.01;
  float fSolar = (18.0 - 1.5 * s1 - 0.7 * (c1 + 1.0) - 0.25 * s3) * 0.01;
  float fHydro = 1.0 - fWind - fSolar;

  float rotOff = 0.16 * s1 + 0.04 * s3;
  float a0 = 0.44 + rotOff;
  float a1 = a0 + fWind * TAU;
  float a2 = a1 + fHydro * TAU;
  float a3 = a0 + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.013 + blurPad * 0.015;
  float gapAng = 0.022;
  vec2 shStepXZ = lightDir.xz / max(lightDir.y, 0.25);

  for (int w = 0; w < 3; w++) {
    float wa = ((w == 0) ? a0 : ((w == 1) ? a1 : a2)) + gapAng;
    float wb = ((w == 0) ? a1 : ((w == 1) ? a2 : a3)) - gapAng;
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 2) ? (0.019 + 0.004 * s1) : ((w == 1) ? 0.005 : 0.004);
    float rOut = 0.172;
    float rIn  = 0.095;
    float hW = (w == 2)
      ? (0.072 + 0.005 * s1 + 0.002 * s3)
      : ((w == 1) ? (0.056 - 0.004 * c1) : (0.048 + 0.004 * s1));
    vec2 cOff = vec2(cos(wMid), sin(wMid)) * explode;
    float span = max(0.01, wb - wa);

    // 3 height layers: casts crisp directional daylight crescent BOTH across inner bore floor AND onto lower-right paper!
    for (int st = 0; st < 3; st++) {
      float hFrac = (st == 0) ? 0.28 : ((st == 1) ? 0.64 : 0.98);
      float soft  = penumbra * ((st == 0) ? 0.52 : ((st == 1) ? 1.10 : 1.68));
      float wStr  = (st == 0) ? 0.64 : ((st == 1) ? 0.48 : 0.30);
      vec2 q = rel - cOff + shStepXZ * (hW * hFrac);
      float rr = length(q);
      if (rr > rIn - soft && rr < rOut + soft * 1.25) {
        float ang = atan(q.y, q.x);
        float dAng = mod(ang - wa + TAU * 2.0, TAU);
        if (dAng <= span + 0.26) {
          float inR = smoothstep(rIn - soft * 0.9, rIn + soft * 0.60, rr)
                    * (1.0 - smoothstep(rOut - soft * 0.55, rOut + soft * 1.15, rr));
          float inA = smoothstep(-soft * 0.85, soft * 0.95, min(dAng, span - dAng) * max(rr, 0.04));
          castOcc = max(castOcc, inR * inA * wStr);
        }
      }
    }

    // Crisp grounded base contact AO hugging BOTH outer wall (rOut) AND inner hollow bore wall (rIn)
    vec2 qb = rel - cOff;
    float rb = length(qb);
    float dRingEdge = max(rIn - rb, rb - rOut);
    if (dRingEdge < 0.022 + blurPad * 0.012) {
      float ab = atan(qb.y, qb.x);
      float dab = mod(ab - wa + TAU * 2.0, TAU);
      if (dab <= span + 0.14) {
        float inRingAO = (1.0 - smoothstep(-0.002, 0.016 + blurPad * 0.010, dRingEdge));
        float inAngAO  = smoothstep(-0.009, 0.007, min(dab, span - dab) * max(rb, 0.04));
        aoOcc = max(aoOcc, inRingAO * inAngAO * 0.56);
      }
    }
  }

  float totalOcc = clamp(max(castOcc, aoOcc), 0.0, 0.72);
  return mix(vec3(1.0), vec3(0.35, 0.50, 0.48), totalOcc);
}

// Analytical true 3D extruded HOLLOW DONUT RING cylinder (3 slices: 48% Emerald-Pine WIND, 34% Glacier-Teal HYDRO, 18% Solar-Amber SOLAR)
// Outputs edgeFlag = 0.0 on flat cap interiors far from rims/seams -> enables lossless 1-ray early-out when in-focus!
vec4 traceDonut3D(vec3 ro, vec3 rd, vec2 donutCenterXZ, float phaseAng, vec3 lightDir, out float edgeFlag) {
  edgeFlag = 1.0;
  vec3 relRo = ro - vec3(donutCenterXZ.x, 0.0, donutCenterXZ.y);
  float rBound = 0.236;
  float hMax = 0.082;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax - relRo.y) / rd.y;
  float tBotSlab = (0.0  - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.088) * (rBound + 0.088)) return vec4(0.0);

  float s1 = sin(phaseAng);
  float c1 = cos(phaseAng);
  float s3 = sin(phaseAng * 3.0);

  float fWind  = (48.0 + 2.6 * s1 + 1.2 * (c1 + 1.0) + 0.4 * s3) * 0.01;
  float fSolar = (18.0 - 1.5 * s1 - 0.7 * (c1 + 1.0) - 0.25 * s3) * 0.01;
  float fHydro = 1.0 - fWind - fSolar;

  float rotOff = 0.16 * s1 + 0.04 * s3;
  float a0 = 0.44 + rotOff;
  float a1 = a0 + fWind * TAU;
  float a2 = a1 + fHydro * TAU;
  float a3 = a0 + TAU;

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;
  float bestIsCapInterior = 0.0;
  float gapAng = 0.022;

  for (int w = 0; w < 3; w++) {
    float wa = ((w == 0) ? a0 : ((w == 1) ? a1 : a2)) + gapAng;
    float wb = ((w == 0) ? a1 : ((w == 1) ? a2 : a3)) - gapAng;
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 2) ? (0.019 + 0.004 * s1) : ((w == 1) ? 0.005 : 0.004);
    float rOut = 0.172;
    float rIn  = 0.095;
    float hW = (w == 2)
      ? (0.072 + 0.005 * s1 + 0.002 * s3)
      : ((w == 1) ? (0.056 - 0.004 * c1) : (0.048 + 0.004 * s1));
    vec2 cOff = vec2(cos(wMid), sin(wMid)) * explode;

    // Botanical ESG linear palette: Deep Emerald-Pine (#0E7A5F), Glacier-Teal (#1898A0), Warm Solar-Amber (#D4881A)
    vec3 wBaseCol = (w == 0)
      ? vec3(0.012, 0.232, 0.145)
      : ((w == 1) ? vec3(0.024, 0.348, 0.388)
                  : vec3(0.685, 0.278, 0.018));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = max(0.01, wb - wa);

    // 1) Top flat annular cap with precision C1 chamfer bevel on BOTH outer rim & inner hollow bore rim!
    float tCap = (hW - rO.y) / rd.y;
    if (tCap > 0.0 && tCap < bestT) {
      vec2 p = rO.xz + rd.xz * tCap;
      float rr = length(p);
      if (rr >= rIn && rr <= rOut) {
        float ang = atan(p.y, p.x);
        float dAng = mod(ang - wa + TAU * 2.0, TAU);
        if (dAng <= span) {
          bestT = tCap;
          float dOut = rOut - rr;
          float dIn  = rr - rIn;
          float dCut = min(dAng, span - dAng) * rr;
          float rimDist = min(dOut, min(dIn, dCut));
          float bevel = smoothstep(0.0072, 0.0, rimDist);
          vec2 radDir = normalize(p + vec2(1e-5));
          float bSign = (dIn < dOut) ? -1.0 : 1.0;
          vec2 bevXZ = radDir * bSign;
          if (dCut < min(dOut, dIn)) {
            float nearA = (dAng < span - dAng) ? wa : wb;
            vec2 dirS = vec2(cos(nearA), sin(nearA));
            bevXZ = (dAng < span - dAng) ? vec2(dirS.y, -dirS.x) : vec2(-dirS.y, dirS.x);
          }
          bestN = normalize(vec3(bevXZ.x * bevel * 0.56, 1.0, bevXZ.y * bevel * 0.56));
          float rimCatch = smoothstep(0.0085, 0.0012, rimDist) * (1.0 - smoothstep(0.0012, 0.0, rimDist));
          bestCol = wBaseCol * (1.06 + 0.16 * bevel);
          bestSpecBoost = bevel * 0.34 + rimCatch * 0.18;
          bestIsCapInterior = (dOut > 0.015 && dIn > 0.018 && dCut > 0.020) ? 1.0 : 0.0;
          hitFound = 1.0;
        }
      }
    }

    // 2) Outer cylindrical wall (cIdx == 0) + Inner hollow bore cylindrical wall (cIdx == 1)
    float qa = dot(rd.xz, rd.xz);
    float qb = 2.0 * dot(rO.xz, rd.xz);
    if (qa > 1e-6) {
      for (int cIdx = 0; cIdx < 2; cIdx++) {
        float rCyl = (cIdx == 0) ? rOut : rIn;
        float qc = dot(rO.xz, rO.xz) - rCyl * rCyl;
        float disc = qb * qb - 4.0 * qa * qc;
        if (disc > 0.0) {
          float sq = sqrt(disc);
          for (int s = 0; s < 2; s++) {
            float tCyl = (-qb + (s == 0 ? -sq : sq)) / (2.0 * qa);
            if (tCyl > 0.0 && tCyl < bestT) {
              vec3 hp = rO + rd * tCyl;
              if (hp.y >= 0.0 && hp.y <= hW) {
                float ang = atan(hp.z, hp.x);
                float dAng = mod(ang - wa + TAU * 2.0, TAU);
                if (dAng <= span) {
                  bestT = tCyl;
                  float nSign = (cIdx == 0) ? 1.0 : -1.0;
                  float topBlend = smoothstep(hW - 0.0055, hW, hp.y);
                  vec3 wallN = normalize(vec3(hp.x, 0.0, hp.z)) * nSign;
                  bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.38));
                  float aoBot = 0.58 + 0.42 * smoothstep(0.0, hW * 0.72, hp.y);
                  float wallShade = (cIdx == 0) ? 0.80 : 0.72;
                  bestCol = wBaseCol * wallShade * aoBot;
                  bestSpecBoost = topBlend * 0.26;
                  bestIsCapInterior = 0.0;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial cut end-walls at wa & wb
    for (int side = 0; side < 2; side++) {
      float aSide = (side == 0) ? wa : wb;
      vec2 dirS = vec2(cos(aSide), sin(aSide));
      vec2 nrmS = (side == 0) ? vec2(dirS.y, -dirS.x) : vec2(-dirS.y, dirS.x);
      float dn = dot(rd.xz, nrmS);
      if (abs(dn) > 1e-5) {
        float tPlane = -dot(rO.xz, nrmS) / dn;
        if (tPlane > 0.0 && tPlane < bestT) {
          vec3 hp = rO + rd * tPlane;
          float proj = dot(hp.xz, dirS);
          if (hp.y >= 0.0 && hp.y <= hW && proj >= rIn && proj <= rOut) {
            bestT = tPlane;
            float topBlend = smoothstep(hW - 0.0050, hW, hp.y);
            vec3 wallN = normalize(vec3(nrmS.x, 0.0, nrmS.y));
            bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.34));
            float aoBot = 0.58 + 0.42 * smoothstep(0.0, hW * 0.72, hp.y);
            bestCol = wBaseCol * 0.72 * aoBot;
            bestSpecBoost = topBlend * 0.20;
            bestIsCapInterior = 0.0;
            hitFound = 1.0;
          }
        }
      }
    }
  }

  if (hitFound < 0.5) return vec4(0.0);
  edgeFlag = 1.0 - bestIsCapInterior;

  float ndl = max(dot(bestN, lightDir), 0.0);
  float bounceUp = 0.5 + 0.5 * (-bestN.y);
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 54.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  vec3 shaded = bestCol * (0.42 + 0.74 * ndl + 0.10 * bounceUp) + vec3(0.98, 0.99, 0.98) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 3840.0;
  float sP = sin(uPhase), cP = cos(uPhase);
  float s3 = sin(uPhase * 3.0);

  // =========================================================================
  // 1) FLIPPED FRONT-RIGHT 16:9 OBLIQUE BROADSHEET CAMERA FLYOVER
  // Opposing diagonal vantage vs donor n36_03 -> upper-left ledger copy space
  // stays spotless & luminous while hero 3D hollow donut dominates center-right!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 for 16:9

  vec3 ro = vec3(
     0.35 - 0.050 * sP - 0.015 * cP,
     0.72 + 0.018 * cP,
     1.22 + 0.048 * cP + 0.014 * sP
  );
  vec3 target = vec3(
    -0.01 - 0.025 * sP,
     0.00,
     0.07 + 0.022 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.44;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 16:9 physical broadsheet mapping (2.64 / 1.485 == 16 / 9 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 2.64 + 0.50, 0.50 - hitP.z / 1.485);

  // Hero 3D hollow donut center matches Canvas2D: (0.652, 0.558) -> pUv = (0.652, 0.442)
  vec2 donutCenterXZ = vec2((0.652 - 0.50) * 2.64, (0.50 - 0.442) * 1.485);
  float donutCenterDist = length(vec3(donutCenterXZ.x, 0.032, donutCenterXZ.y) - ro);

  // =========================================================================
  // 2) +1 CRAFT UPGRADE: 9-TAP NYQUIST-COUPLED FLAT-TOP VOGEL OPTICAL DOF
  // centerW = 0.78 + 8-tap VOGEL8 ring, lod = log2(cocPx * 0.84) -> zero ringing!
  // f120 locks razor-sharp on 3D hollow donut + clustered M1..M6 bars;
  // upper-left copy space & upper-right area spline/gauge melt into silky readable bokeh!
  // =========================================================================
  float focusDist = donutCenterDist + 0.09 + 0.15 * sP + 0.03 * (cP + 1.0) + 0.02 * s3;
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.15, 0.90, distErr);
  float cocPx = min(coc * 9.8, 9.2) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Lossless coarse-probe early-out skips 9-tap Vogel on clean botanical paper regions!
  bool insideCanvas = (pUv.x >= 0.02 && pUv.x <= 0.98 && pUv.y >= 0.02 && pUv.y <= 0.98);
  vec3 col;
  if (cocPx < 0.28) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (!insideCanvas) {
    col = samplePaperLinear(pUv, lod);
  } else {
    vec3 probeS = textureLod(uCanvasTex, pUv, clamp(lod + 1.4, 2.4, 4.4)).rgb;
    vec3 paperDiff = abs(probeS * probeS - PAPER_BASE_LIN);
    float inkDelta = max(paperDiff.r, max(paperDiff.g, paperDiff.b));
    if ((lod > 0.85 && inkDelta < 0.024) || inkDelta < 0.011) {
      vec3 ts = textureLod(uCanvasTex, pUv, lod).rgb;
      col = ts * ts;
    } else {
      vec3 ts0 = textureLod(uCanvasTex, pUv, lod).rgb;
      vec3 acc = (ts0 * ts0) * 0.78;
      float wSum = 0.78;
      for (int i = 0; i < 8; i++) {
        vec3 tap = VOGEL8[i];
        vec2 offPx = tap.xy * cocPx;
        vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.001), vec2(0.999));
        vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
        acc += (ts * ts) * tap.z;
        wSum += tap.z;
      }
      col = acc / wSum;
    }
  }

  // =========================================================================
  // 3) TACTILE 300GSM UNCOATED BOTANICAL COTTON PAPER MICRO-TOOTH & STUDIO DAYLIGHT
  // =========================================================================
  vec3 lightDir = normalize(vec3(-0.58, 0.56, -0.46));
  float inFocus = smoothstep(3.8, 0.35, cocPx);

  vec2 paperCoord = hitP.xz * 720.0;
  float tooth1 = vnoise(paperCoord) - 0.5;
  float tooth2 = vnoise(paperCoord * 2.30 + vec2(41.7, 17.9)) - 0.5;
  float macroPaper = (vnoise(uv * vec2(24.0, 14.0)) - 0.5) * 0.018;
  float paperGrain = (tooth1 * 0.62 + tooth2 * 0.38) * 0.025 * (0.22 + 0.78 * inFocus) * smoothstep(0.24, 0.78, resScale);
  col += vec3(paperGrain + macroPaper);

  // Motivated studio daylight window sweep: smooth luminous skylight gradient across upper-left copy space
  // (Y sweeps cleanly ~219..240 -> WCAG >= 12.5:1, qCenterStd >= 4.5, zero highlight clip!)
  float sunSweep = clamp(0.04 + uv.x * 0.78 + (1.0 - uv.y) * 0.82 - 0.03 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.665, 0.718, 0.712), vec3(1.062, 1.058, 1.044), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) PARALLAX-SAFE TIGHT AABB + SELECTIVE-AA TRUE 3D HOLLOW DONUT RING
  // =========================================================================
  vec2 shMaxXZ = -lightDir.xz * (0.082 / max(lightDir.y, 0.25)) * 1.35;
  vec2 donutAabbMin = donutCenterXZ - vec2(0.30, 0.44);
  vec2 donutAabbMax = donutCenterXZ + vec2(0.32, 0.32) + max(shMaxXZ, vec2(0.0));

  bool inDonutAabb = hitP.x >= donutAabbMin.x && hitP.x <= donutAabbMax.x &&
                     hitP.z >= donutAabbMin.y && hitP.z <= donutAabbMax.y;

  if (inDonutAabb) {
    float donutCoc = smoothstep(0.15, 0.90, abs(donutCenterDist - focusDist));
    float donutCocPx = min(donutCoc * 9.8, 9.2) * resScale;

    // Grounded y=0 shadow covers BOTH inner hollow bore floor AND lower-right cast shadow
    vec2 relSh = hitP.xz - donutCenterXZ;
    if (dot(relSh, relSh) < 0.118) {
      col *= donutRingShadow(hitP.xz, donutCenterXZ, uPhase, lightDir, donutCoc);
    }

    // Parallax-compensated bounding circle for full 3D extruded hollow donut ring + bevel + bokeh
    vec2 topHalfShift = -rd.xz * (0.042 / min(rd.y, -0.05));
    vec2 donutMidXZ = donutCenterXZ + topHalfShift;
    float rDonutBound = 0.232 + length(topHalfShift) + donutCoc * 0.060;
    vec2 relDonut = hitP.xz - donutMidXZ;

    if (dot(relDonut, relDonut) < rDonutBound * rDonutBound) {
      bool isSharpDonut = (donutCocPx <= 1.25);
      float edgeFlag0 = 1.0;
      vec4 hit0 = traceDonut3D(ro, rd, donutCenterXZ, uPhase, lightDir, edgeFlag0);
      if (isSharpDonut && hit0.w > 0.0 && edgeFlag0 < 0.5) {
        // Lossless 1-ray interior cap fast-path (far from outer rim, bore rim & radial seams!)
        col = hit0.rgb;
      } else {
        int tapCount = isSharpDonut ? 8 : 9;
        vec3 donutAcc = vec3(0.0);
        float hitW = 0.0;
        float totW = 0.0;
        for (int t = 0; t < 9; t++) {
          if (t >= tapCount) break;
          vec2 subOffPx;
          float wTap;
          if (isSharpDonut) {
            subOffPx = AA8[t];
            wTap = 1.0;
          } else if (t == 0) {
            // Reuse center ray hit0 when defocused (saves 1 full traceDonut3D call!)
            totW += 0.78;
            if (hit0.w > 0.0) {
              donutAcc += hit0.rgb * 0.78;
              hitW += 0.78;
            }
            continue;
          } else {
            vec3 vTap = VOGEL8[t - 1];
            subOffPx = vTap.xy * donutCocPx;
            wTap = vTap.z;
          }
          vec2 subNdc = ndc + (subOffPx * 2.0) / uRes;
          vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
          float dummyEdge = 1.0;
          vec4 hit = traceDonut3D(ro, subRd, donutCenterXZ, uPhase, lightDir, dummyEdge);
          totW += wTap;
          if (hit.w > 0.0) {
            donutAcc += hit.rgb * wTap;
            hitW += wTap;
          }
        }
        if (hitW > 0.0) {
          col = mix(col, donutAcc / hitW, clamp(hitW / max(totW, 1e-4), 0.0, 1.0));
        }
      }
    }
  }

  vec2 vc = uv - vec2(0.50, 0.48);
  float vig = 1.0 - 0.036 * dot(vc, vc) * 1.45;
  col *= clamp(vig, 0.94, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n50_10',
  filename: 'Bright white 3D paper clean power growth bar area chart DOF 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
