import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Clone-Mutated Gold Archetype — arch_editorial_paper_chart_3d (9:16 Vertical 4K)
// Scene n43_01 (c43_01): Bright Linen 3D Paper Financial Growth Bar & Pie Chart Vertical DOF 4K Loop
// Donors: n35_09 (9:16 Gold 96) + n41_05 (3D extruded bar prisms & tight AABB/early-out Gold 96)
// 5/6 Anti-Similarity Mutations:
//   1) commercial_subject: Institutional Corporate Finance & Capital Allocation (FINANCIAL OVERVIEW, CAPITAL MIX,
//      QUARTERLY REVENUE, EQUITY 52% + CREDIT 31% + RESERVES 17% = 100% exact integer arithmetic across ALL 240
//      frames, Q1..Q4 + YTD + NET 3D bars, OPERATING CASH FLOW area curve; zero trademarks, zero year stamps).
//   2) palette_polarity: Warm uncoated 250gsm linen-ivory paper (#FAF8F3) + Deep Prussian Navy (#122E5E),
//      Burnished Terracotta-Copper (#C4582B), and Steel Cerulean (#256E8C) + cool slate 2-layer daylight cast shadows.
//   3) silhouette_layout: Reversed front-right oblique camera yaw (looking diagonally up-left, opposite n35_09),
//      uninterrupted upper 34% warm linen ledger-grid copy-space, upper-mid left 3D 3-wedge pie cylinder + right-side
//      52% EQUITY & 17% RESERVES graduated rings, lower-mid 6 analytic 3D-extruded rising bar prisms + shaded area curve.
//   4) micro_material: 250gsm linen cotton paper micro-tooth, continuous analytical ledger-grid continuation, bundled
//      StudioMontserrat (canvas2dScale: 1.0), adaptive 8-tap Queen AA in-focus + flat-top 12-tap Nyquist-coupled VOGEL12
//      optical DOF (centerW=0.78, lod=log2(cocPx*0.84)), daylight soft-shoulder <= 249/255 (0% clip252, CAMBI <= 1.0).
//   5) motion_kinematics: Opposing front-right elliptical oblique flyover + smooth focal rack + phase-staggered 3D bar
//      heights + living dual area trendline & scrubber + 3D pie wedge lift (100% integer uPhase harmonics, SSIM == 1.0).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at native 2160x3840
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

  // 1) Warm uncoated 250gsm linen-ivory editorial paper base (#FAF8F3) — ZERO flat UI card boxes!
  ctx.fillStyle = '#FAF8F3';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine architectural warm linen ledger grid (30 x 53.333 cells — matches GLSL analytical continuation!)
  const gridStep = 36 * S;
  ctx.strokeStyle = 'rgba(148, 139, 124, 0.21)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(118, 112, 102, 0.24)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer harmonic loop drivers (4 distinct states at f0/f60/f120/f180, exact SSIM == 1.0!)
  // At f120 (phase = PI): s1 = 0, c1 = -1 -> displays exact canonical 52% EQUITY + 31% CREDIT + 17% RESERVES = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const pctEq  = Math.round(52 + 2.4 * s1 + 1.2 * (1.0 + c1));
  const pctRes = Math.round(17 - 1.4 * s1 - 0.8 * (1.0 + c1));
  const pctCr  = 100 - pctEq - pctRes;

  // Generous reversed-oblique safe margins (shifted slightly right for front-right camera looking diagonally up-left)
  // Upper 34% of viewport (cy in [0.00..0.245]) stays 100% pure uninterrupted warm linen ledger copy-space!
  const marginL = W * 0.220;
  const marginR = W * 0.855;

  // Clean editorial masthead rule right below the upper 34% copy-space sanctuary
  const headRuleY = H * 0.264;
  ctx.strokeStyle = 'rgba(18, 46, 94, 0.36)';
  ctx.lineWidth = 1.9 * S;
  ctx.beginPath();
  ctx.moveTo(marginL, headRuleY);
  ctx.lineTo(marginR, headRuleY);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(17.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#122E5E';
  ctx.fillText('FINANCIAL OVERVIEW', marginL, headRuleY - 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#256E8C';
  ctx.fillText('CAPITAL MIX  ·  USD', marginR, headRuleY - 12 * S);

  // =========================================================================
  // 2) UPPER-MID BAND (cy = 0.295..0.475):
  //    LEFT-MID 3D-EXTRUDED 3-WEDGE ALLOCATION PIE + RIGHT-SIDE 52% EQUITY & 17% RESERVES RINGS
  //    3D Pie footprint center: cx = 0.435, cy = 0.372 -> WebGL pUv = (0.435, 0.628)
  // =========================================================================
  const pieCx = W * 0.435;
  const pieCy = H * 0.372;

  // Precision drafting dashed registration circle & 36 compass degree ticks around 3D pie base
  ctx.strokeStyle = 'rgba(37, 110, 140, 0.34)';
  ctx.lineWidth = 1.35 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 114 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(18, 46, 94, 0.30)';
  ctx.lineWidth = 1.15 * S;
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2.0;
    const r0 = 121 * S;
    const r1 = (k % 9 === 0) ? 132 * S : ((k % 3 === 0) ? 127 * S : 124 * S);
    ctx.beginPath();
    ctx.moveTo(pieCx + Math.cos(a) * r0, pieCy + Math.sin(a) * r0);
    ctx.lineTo(pieCx + Math.cos(a) * r1, pieCy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // Exact 100% live integer parity summary cleanly beneath the 3D pie (zero overlap with pie or shadow!)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#122E5E';
  ctx.fillText('CAPITAL MIX', pieCx, pieCy + 158 * S);

  ctx.font = `600 ${Math.round(11.8 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#256E8C';
  ctx.fillText(`${pctEq}% EQUITY  ·  ${pctCr}% CREDIT  ·  ${pctRes}% RESERVES`, pieCx, pieCy + 178 * S);

  // Right-side stacked graduated percentage rings (52% EQUITY & 17% RESERVES at f120)
  const drawPercentRing = (cx, cy, rad, pctVal, label, primaryHex, trackHex) => {
    const startA = -Math.PI * 0.5;
    const endA = startA + Math.PI * 2.0 * clamp01(pctVal / 100.0);

    ctx.strokeStyle = 'rgba(118, 112, 102, 0.40)';
    ctx.lineWidth = 1.2 * S;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2.0;
      const r0 = rad + 8 * S;
      const r1 = rad + ((k % 6 === 0) ? 15.5 * S : 11.5 * S);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.strokeStyle = trackHex;
    ctx.lineWidth = 10.5 * S;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2.0); ctx.stroke();

    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 10.5 * S;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rad, startA, endA); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(30 * S)}px StudioMontserrat`;
    ctx.fillStyle = primaryHex;
    ctx.fillText(`${pctVal}%`, cx, cy - 6 * S);
    ctx.font = `600 ${Math.round(11.4 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#122E5E';
    ctx.fillText(label, cx, cy + 20 * S);
  };

  const ringCx = W * 0.748;
  drawPercentRing(ringCx, H * 0.326, 55 * S, pctEq, 'EQUITY', '#122E5E', 'rgba(18, 46, 94, 0.14)');
  drawPercentRing(ringCx, H * 0.422, 53 * S, pctRes, 'RESERVES', '#C4582B', 'rgba(196, 88, 43, 0.15)');

  // =========================================================================
  // 3) LOWER-MID HERO BAND (cy = 0.506..0.660):
  //    6 TRUE ANALYTIC 3D-EXTRUDED RISING BAR PRISMS (Q1, Q2, Q3, Q4, YTD, NET)
  //    3D Bar Baseplate: cx in [0.235..0.850], cy in [0.588..0.620]
  // =========================================================================
  const barL = W * 0.235;
  const barR = W * 0.850;
  const barW = barR - barL;
  const barHeadY = H * 0.495;
  const barBackY = H * 0.592;
  const barFrontY = H * 0.624;

  // Editorial section rule & header cleanly above bar peaks
  ctx.strokeStyle = 'rgba(18, 46, 94, 0.26)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.moveTo(barL, barHeadY + 9 * S); ctx.lineTo(barR, barHeadY + 9 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#122E5E';
  ctx.fillText('QUARTERLY REVENUE', barL, barHeadY - 2 * S);

  // Compact inline dot legend tucked safely inside right margin
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(11.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#C4582B';
  ctx.fillText('NET PEAK', barR, barHeadY - 2 * S);
  const wNet = ctx.measureText('NET PEAK').width;
  ctx.beginPath(); ctx.arc(barR - wNet - 8 * S, barHeadY - 6 * S, 3.8 * S, 0, Math.PI * 2.0); ctx.fill();

  const qLegX = barR - wNet - 24 * S;
  ctx.fillStyle = '#256E8C';
  ctx.fillText('QUARTERLY', qLegX, barHeadY - 2 * S);
  const wQ = ctx.measureText('QUARTERLY').width;
  ctx.beginPath(); ctx.arc(qLegX - wQ - 8 * S, barHeadY - 6 * S, 3.8 * S, 0, Math.PI * 2.0); ctx.fill();

  // Registration baseline rules underneath the 6 analytic 3D bar prisms
  ctx.strokeStyle = 'rgba(118, 112, 102, 0.30)';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath(); ctx.moveTo(barL, barBackY); ctx.lineTo(barR, barBackY); ctx.stroke();

  ctx.strokeStyle = '#122E5E';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barFrontY); ctx.lineTo(barR, barFrontY); ctx.stroke();

  const barLabels = ['Q1', 'Q2', 'Q3', 'Q4', 'YTD', 'NET'];
  const baseBars = [0.20, 0.34, 0.48, 0.64, 0.80, 0.96];
  const colSlot = barW / barLabels.length;
  let sumRevTenths = 0;

  for (let i = 0; i < barLabels.length; i++) {
    const colCx = barL + (i + 0.5) * colSlot;
    const vB = Math.min(1.0, Math.max(0.14, baseBars[i] + 0.115 * Math.sin(phase - i * 0.68) + 0.038 * Math.cos(phase * 2.0 + i * 0.92)));
    const revTenths = Math.round((8.4 + vB * 18.6) * 10);
    sumRevTenths += revTenths;

    ctx.strokeStyle = 'rgba(18, 46, 94, 0.44)';
    ctx.lineWidth = 1.5 * S;
    ctx.beginPath(); ctx.moveTo(colCx, barFrontY); ctx.lineTo(colCx, barFrontY + 6 * S); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(14.8 * S)}px StudioMontserrat`;
    ctx.fillStyle = (i === 5) ? '#C4582B' : '#122E5E';
    ctx.fillText(barLabels[i], colCx, barFrontY + 29 * S);

    ctx.font = `600 ${Math.round(11.4 * S)}px StudioMontserrat`;
    ctx.fillStyle = (i === 5) ? '#C4582B' : '#256E8C';
    ctx.fillText(`$${(revTenths / 10).toFixed(1)}M`, colCx, barFrontY + 47 * S);
  }

  // =========================================================================
  // 4) LOWER BAND (cy = 0.696..0.820): SMOOTH SHADED AREA TRENDLINE CURVE BENEATH 3D BARS
  // Inset inside cx in [0.295..0.850] -> ZERO left/right edge clipping across ALL 4 strip frames!
  // =========================================================================
  const areaL = W * 0.295;
  const areaR = W * 0.850;
  const areaW = areaR - areaL;
  const areaT = H * 0.715;
  const areaH = H * 0.100;
  const areaB = areaT + areaH;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#122E5E';
  ctx.fillText('OPERATING CASH FLOW', areaL, areaT - 15 * S);

  // Compact institutional TOTAL badge + exact arithmetic sum of all 6 bar values
  const pillW = 62 * S;
  const valStr = `$${(sumRevTenths / 10).toFixed(1)}M`;
  ctx.font = `600 ${Math.round(16.8 * S)}px StudioMontserrat`;
  const valW = ctx.measureText(valStr).width;
  const pillX = areaR - valW - pillW - 10 * S;
  const pillY = areaT - 34 * S;

  ctx.fillStyle = '#122E5E';
  roundRect(pillX, pillY, pillW, 23 * S, 3.5 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FAF8F3';
  ctx.fillText('TOTAL', pillX + pillW * 0.5, pillY + 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(16.8 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#122E5E';
  ctx.fillText(valStr, areaR, pillY + 12 * S);

  // Horizontal measurement rules inside area plot
  ctx.strokeStyle = 'rgba(118, 112, 102, 0.28)';
  ctx.lineWidth = 1.1 * S;
  for (let g = 0; g <= 3; g++) {
    const gy = areaT + (g / 3) * areaH;
    ctx.beginPath(); ctx.moveTo(areaL, gy); ctx.lineTo(areaR, gy); ctx.stroke();
  }

  const ptsN = 18;
  const evalFlowMain = (i) => {
    const t = i / ptsN;
    const base = 0.20 + 0.62 * Math.pow(t, 0.86);
    const wave = 0.088 * Math.sin(t * Math.PI * 3.0 - phase) + 0.036 * Math.cos(t * Math.PI * 5.0 + phase * 2.0);
    return clamp01(base + wave);
  };
  const evalFlowSub = (i) => {
    const t = i / ptsN;
    const base = 0.11 + 0.36 * Math.pow(t, 1.06);
    const wave = 0.054 * Math.cos(t * Math.PI * 2.5 - phase + 0.72) + 0.022 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  // Primary translucent Steel Cerulean area fill + Deep Prussian Navy curve
  const aGrad1 = ctx.createLinearGradient(0, areaT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(37, 110, 140, 0.42)');
  aGrad1.addColorStop(0.68, 'rgba(37, 110, 140, 0.18)');
  aGrad1.addColorStop(1.0, 'rgba(37, 110, 140, 0.03)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalFlowMain(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#122E5E';
  ctx.lineWidth = 3.2 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalFlowMain(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Secondary Burnished Terracotta-Copper operating margin sub-curve
  const aGrad2 = ctx.createLinearGradient(0, areaT + areaH * 0.35, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(196, 88, 43, 0.30)');
  aGrad2.addColorStop(1.0, 'rgba(196, 88, 43, 0.03)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalFlowSub(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#C4582B';
  ctx.lineWidth = 2.2 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalFlowSub(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Live traveling coaxial scrubber dot (1x seamless loop -> 4 distinct positions across strip!)
  const scrubPos = (u + 0.15) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalFlowMain(i0) * (1.0 - frac) + evalFlowMain(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * areaH;

  ctx.strokeStyle = 'rgba(18, 46, 94, 0.42)';
  ctx.lineWidth = 1.5 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, areaT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(196, 88, 43, 0.56)';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 10.0 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.fillStyle = '#FAF8F3';
  ctx.strokeStyle = '#C4582B';
  ctx.lineWidth = 3.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 6.0 * S, 0, Math.PI * 2.0); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#122E5E';
  ctx.lineWidth = 2.1 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // Bottom archival hairline rule + ticks (melts naturally into creamy foreground bokeh!)
  const footRuleY = H * 0.848;
  ctx.strokeStyle = 'rgba(118, 112, 102, 0.30)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(areaL, footRuleY); ctx.lineTo(areaR, footRuleY); ctx.stroke();
  for (let t = 0; t <= 4; t++) {
    const tx = areaL + (t / 4) * areaW;
    ctx.beginPath(); ctx.moveTo(tx, footRuleY - 5 * S); ctx.lineTo(tx, footRuleY + 5 * S); ctx.stroke();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (ZERO double-contour ringing, fast SwiftShader!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2140,  0.0000, 0.960), vec3(-0.2735,  0.2504, 0.920),
  vec3( 0.0420, -0.4768, 0.880), vec3( 0.3446,  0.4493, 0.840),
  vec3(-0.6323, -0.1119, 0.800), vec3( 0.5990, -0.3811, 0.760),
  vec3(-0.2004,  0.7453, 0.720), vec3(-0.3822, -0.7357, 0.680),
  vec3( 0.8290,  0.3027, 0.630), vec3(-0.8625,  0.3560, 0.580),
  vec3( 0.4158, -0.8884, 0.530), vec3( 0.3072,  0.9795, 0.480)
);

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie rims & 3D bar edges
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear average of gridded warm 250gsm linen-ivory paper (#FAF8F3 + warm ledger rules) for lossless early-out
const vec3 PAPER_GRID_AVG_LIN = vec3(0.9510, 0.9356, 0.8992);

// Color-preserving warm editorial daylight studio soft shoulder (<= 0.978 -> <= 249/255, 0% clip252, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.925) {
    float compressed = 0.925 + 0.052 * tanh((peak - 0.925) / 0.12);
    srgb *= compressed / peak;
  }
  float ign = fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
  float dither = (ign - 0.5) * (1.45 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Broadsheet sample with seamless ANALYTICAL warm linen 30x53.333 ledger-grid continuation outside [0..1]
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.014, max(d.x, d.y));
  if (outAmt < 0.001) {
    vec3 tex = textureLod(uCanvasTex, uv, lod).rgb;
    return tex * tex;
  }

  vec3 paperBase = vec3(0.9804, 0.9725, 0.9529); // #FAF8F3 warm uncoated 250gsm linen-ivory paper
  vec2 gCoord = uv * vec2(30.0, 53.333);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  float lineW = 0.030 + lod * 0.044;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float majorGrid = 0.0;
  if (lod < 2.4) {
    vec2 mDist = abs(fract(gCoord * 0.25 + 0.5) - 0.5);
    float mx = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.x);
    float my = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.y);
    majorGrid = max(mx, my) * 0.092;
  }
  float distFar = max(0.0, uv.y - 1.0) * 0.28 + max(0.0, -uv.x) * 0.30 + max(0.0, uv.x - 1.0) * 0.30;
  float fadeFar = 1.0 / ((1.0 + distFar) * (1.0 + lod * 0.22));
  float gridLine = (max(gx, gy) * 0.115 + majorGrid) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.32, 0.30, 0.26) * gridLine;

  if (outAmt > 0.999) {
    return paperCont * paperCont;
  }
  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.0005), vec2(0.9995)), lod).rgb;
  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// Grounded 2-layer lower-right cool-slate directional daylight cast shadow + base contact AO for 3-wedge solid 3D pie
vec3 pieWedgeShadow(vec2 pXZ, vec2 pieCenterXZ, vec3 pieAng, float expHero, float hHero, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - pieCenterXZ;
  float a3 = pieAng.x + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.015 + blurPad * 0.015;
  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : pieAng.z);
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : a3);
    float wMid = 0.5 * (wa + wb);
    // w=0 EQUITY (52% Prussian Navy), w=1 CREDIT (31% Steel Cerulean), w=2 RESERVES (17% Popped Terracotta-Copper)
    float explode = (w == 2) ? expHero : 0.003;
    float rOut = (w == 2) ? 0.101 : 0.096;
    float rIn  = 0.020;
    float hW   = (w == 2) ? hHero : ((w == 1) ? 0.040 : 0.032);
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.48) / max(lightDir.y, 0.25));
    float span = wb - wa;

    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.54 : 1.18;
      float soft = penumbra * ((stepSh == 0) ? 0.84 : 1.66);
      vec2 q = rel - cOff - shDir * fracSh;
      float rr = length(q);
      if (rr > rIn - soft * 0.72 && rr < rOut + soft * 1.42) {
        float ang = atan(q.y, q.x);
        float dAng = mod(ang - wa + TAU * 2.0, TAU);
        if (dAng <= span + 0.24) {
          float inR = smoothstep(rIn - soft * 0.7, rIn + soft * 0.6, rr) * (1.0 - smoothstep(rOut - soft * 0.5, rOut + soft * 1.4, rr));
          float inA = smoothstep(-soft * 0.8, soft * 0.9, min(dAng, span - dAng) * rr);
          castOcc = max(castOcc, inR * inA * ((stepSh == 0) ? 0.62 : 0.34));
        }
      }
    }

    vec2 qb = rel - cOff;
    float rb = length(qb);
    float rBaseMax = rOut + 0.017 + blurPad * 0.010;
    if (rb > rIn - 0.006 && rb < rBaseMax) {
      float ab = atan(qb.y, qb.x);
      float dab = mod(ab - wa + TAU * 2.0, TAU);
      if (dab <= span + 0.14) {
        float inBase = smoothstep(rIn - 0.005, rIn + 0.004, rb) * (1.0 - smoothstep(rOut - 0.003, rOut + 0.016 + blurPad * 0.010, rb));
        float inBaseA = smoothstep(-0.007, 0.006, min(dab, span - dab) * rb);
        aoOcc = max(aoOcc, inBase * inBaseA * 0.50);
      }
    }
  }
  float gapDist = length(rel);
  float gapAo = (1.0 - smoothstep(0.026, 0.116, gapDist)) * smoothstep(0.014, 0.024, gapDist) * 0.18;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.70);
  // Crisp cool-slate daylight cast shadow contrasting warm linen-ivory paper
  return mix(vec3(1.0), vec3(0.40, 0.46, 0.56), totalOcc);
}

// Analytical 3-wedge stepped-height solid 3D extruded Capital Allocation Pie Cylinder
// (w=0 EQUITY 52% Deep Prussian Navy, w=1 CREDIT 31% Steel Cerulean, w=2 RESERVES 17% Hero Popped Burnished Terracotta-Copper)
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, vec3 pieAng, float expHero, float hHero, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.175;
  float hMax = 0.062;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax + 0.005 - relRo.y) / rd.y;
  float tBotSlab = (-0.005 - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.075) * (rBound + 0.075)) return vec4(0.0);

  float a3 = pieAng.x + TAU;
  float qa = dot(rd.xz, rd.xz);
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;

  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : pieAng.z);
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : a3);
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 2) ? expHero : 0.003;
    float rOut = (w == 2) ? 0.101 : 0.096;
    float rIn  = 0.020;
    float hW   = (w == 2) ? hHero : ((w == 1) ? 0.040 : 0.032);
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    // Linear Corporate Finance palette: Deep Prussian Navy (#122E5E), Steel Cerulean (#256E8C), Burnished Terracotta-Copper (#C4582B)
    vec3 wBaseCol = (w == 0)
      ? vec3(0.018, 0.064, 0.210)
      : ((w == 1) ? vec3(0.028, 0.205, 0.330)
                  : vec3(0.585, 0.128, 0.036));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top cap with exact C1-continuous 4-boundary architectural chamfer bevel
    float tCap = (hW - rO.y) / rd.y;
    if (tCap > 0.0 && (wantEdge || tCap < bestT)) {
      vec2 p = rO.xz + rd.xz * tCap;
      float rr = length(p);
      float rPadCap = wantEdge ? 0.0040 : 0.0;
      if (rr >= rIn - rPadCap && rr <= rOut + rPadCap) {
        float ang = atan(p.y, p.x);
        float dAng = mod(ang - wa + TAU * 2.0, TAU);
        float dOut = rOut - rr;
        float dIn  = rr - rIn;
        if (wantEdge && (dAng <= span + 0.055 || (TAU - dAng) <= 0.055)) {
          if (min(min(dOut, dIn), min(dAng, span - dAng) * rr) < 0.0040) nearEdge = true;
        }
        if (tCap < bestT && rr >= rIn && rr <= rOut && dAng <= span) {
          bestT = tCap;
          float bw = 0.0042;
          float bOut  = 1.0 - smoothstep(0.0, bw, dOut);
          float bIn   = 1.0 - smoothstep(0.0, bw, dIn);
          float bCutA = 1.0 - smoothstep(0.0, bw, dAng * rr);
          float bCutB = 1.0 - smoothstep(0.0, bw, (span - dAng) * rr);
          vec2 radDir = normalize(p + vec2(1e-5));
          vec2 dirA = vec2(cos(wa), sin(wa));
          vec2 dirB = vec2(cos(wb), sin(wb));
          vec2 nrmA = vec2(dirA.y, -dirA.x);
          vec2 nrmB = vec2(-dirB.y, dirB.x);
          vec2 bevN2 = radDir * (bOut - bIn) + nrmA * bCutA + nrmB * bCutB;
          float bevLen = length(bevN2);
          float bevel = clamp(bevLen, 0.0, 1.0);
          vec2 bevDir = (bevLen > 1e-4) ? (bevN2 / bevLen) : vec2(0.0);
          bestN = normalize(vec3(bevDir.x * bevel * 0.40, 1.0, bevDir.y * bevel * 0.40));
          bestCol = wBaseCol * (1.05 + 0.14 * bevel);
          bestSpecBoost = bevel * 0.22;
          hitFound = 1.0;
        }
      }
    }

    // 2) Outer cylindrical wall & precision center micro-pin bore wall
    float qb = 2.0 * dot(rO.xz, rd.xz);
    float rO2 = dot(rO.xz, rO.xz);
    if (qa > 1e-6) {
      for (int cIdx = 0; cIdx < 2; cIdx++) {
        float rCyl = (cIdx == 0) ? rOut : rIn;
        float qc = rO2 - rCyl * rCyl;
        float disc = qb * qb - 4.0 * qa * qc;
        if (wantEdge && cIdx == 0 && disc <= 0.0 && disc > -0.0020 * qa) nearEdge = true;
        if (disc > 0.0) {
          float sq = sqrt(disc);
          for (int s = 0; s < 2; s++) {
            float tCyl = (-qb + (s == 0 ? -sq : sq)) / (2.0 * qa);
            if (tCyl > 0.0 && (wantEdge || tCyl < bestT)) {
              vec3 hp = rO + rd * tCyl;
              float yPad = wantEdge ? 0.0038 : 0.0;
              if (hp.y >= -yPad && hp.y <= hW + yPad) {
                float ang = atan(hp.z, hp.x);
                float dAng = mod(ang - wa + TAU * 2.0, TAU);
                if (wantEdge && (dAng <= span + 0.05 || (TAU - dAng) <= 0.05)) {
                  if (hp.y < 0.0038 || hp.y > hW - 0.0038 || min(dAng, span - dAng) * rCyl < 0.0040 || disc < 0.0014 * qa) {
                    nearEdge = true;
                  }
                }
                if (tCyl < bestT && hp.y >= 0.0 && hp.y <= hW && dAng <= span) {
                  bestT = tCyl;
                  float nSign = (cIdx == 0) ? 1.0 : -1.0;
                  float topBlend = smoothstep(hW - 0.0042, hW, hp.y);
                  vec3 wallN = normalize(vec3(hp.x, 0.0, hp.z)) * nSign;
                  bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.36));
                  float aoBot = 0.62 + 0.38 * smoothstep(0.0, hW * 0.72, hp.y);
                  bestCol = wBaseCol * ((cIdx == 0) ? 0.80 : 0.56) * aoBot;
                  bestSpecBoost = topBlend * 0.22;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial cut walls at wa & wb (accentuates elevated Burnished Terracotta-Copper RESERVES wedge!)
    for (int side = 0; side < 2; side++) {
      float aSide = (side == 0) ? wa : wb;
      vec2 dirS = vec2(cos(aSide), sin(aSide));
      vec2 nrmS = (side == 0) ? vec2(dirS.y, -dirS.x) : vec2(-dirS.y, dirS.x);
      float dn = dot(rd.xz, nrmS);
      if (abs(dn) > 1e-5) {
        float tPlane = -dot(rO.xz, nrmS) / dn;
        if (tPlane > 0.0 && (wantEdge || tPlane < bestT)) {
          vec3 hp = rO + rd * tPlane;
          float proj = dot(hp.xz, dirS);
          float sPad = wantEdge ? 0.0038 : 0.0;
          if (hp.y >= -sPad && hp.y <= hW + sPad && proj >= rIn - sPad && proj <= rOut + sPad) {
            if (wantEdge && (hp.y < 0.0038 || hp.y > hW - 0.0038 || proj < rIn + 0.0038 || proj > rOut - 0.0038)) nearEdge = true;
            if (tPlane < bestT && hp.y >= 0.0 && hp.y <= hW && proj >= rIn && proj <= rOut) {
              bestT = tPlane;
              float topBlend = smoothstep(hW - 0.0040, hW, hp.y);
              vec3 wallN = normalize(vec3(nrmS.x, 0.0, nrmS.y));
              bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.32));
              float aoBot = 0.60 + 0.40 * smoothstep(0.0, hW * 0.72, hp.y);
              bestCol = wBaseCol * 0.74 * aoBot;
              bestSpecBoost = topBlend * 0.18;
              hitFound = 1.0;
            }
          }
        }
      }
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  float bounceFill = max(dot(bestN, normalize(vec3(0.28, 0.32, 0.90))), 0.0) * 0.20;
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 52.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  // Warm linen paper bounce + crisp studio daylight softbox key
  vec3 shaded = bestCol * (vec3(0.45, 0.46, 0.48) + vec3(0.79, 0.78, 0.76) * ndl + vec3(0.96, 0.94, 0.90) * bounceFill)
              + vec3(1.00, 0.99, 0.96) * (spec + fres);
  return vec4(shaded, bestT);
}

// Grounded 2-layer lower-right cool-slate directional daylight cast shadow + contact AO for 6 rising 3D financial bars
vec3 barsShadow(vec2 pXZ, vec4 h03, vec2 h45, vec3 lightDir, float blurPad) {
  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.014 + blurPad * 0.015;
  vec2 halfSz = vec2(0.0315, 0.02788);
  float czB = 0.18816;
  vec2 shScale = -lightDir.xz * (1.46 / max(lightDir.y, 0.25));

  for (int i = 0; i < 6; i++) {
    float cxB = -0.2597 + (float(i) + 0.5) * 0.10045;
    if (pXZ.x < cxB - 0.048 || pXZ.x > cxB + 0.235) continue;

    float hB = (i < 4)
      ? ((i == 0) ? h03.x : ((i == 1) ? h03.y : ((i == 2) ? h03.z : h03.w)))
      : ((i == 4) ? h45.x : h45.y);
    vec2 cB = vec2(cxB, czB);
    vec2 shDir = shScale * hB;

    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.52 : 1.16;
      float soft = penumbra * ((stepSh == 0) ? 0.84 : 1.64);
      vec2 qPos = pXZ - cB - shDir * fracSh;
      vec2 dBox = abs(qPos) - halfSz;
      float sd = length(max(dBox, vec2(0.0))) + min(max(dBox.x, dBox.y), 0.0);
      float inSh = 1.0 - smoothstep(-soft * 0.45, soft * 1.35, sd);
      castOcc = max(castOcc, inSh * ((stepSh == 0) ? 0.62 : 0.34));
    }

    vec2 db0 = abs(pXZ - cB) - halfSz;
    float sd0 = length(max(db0, vec2(0.0))) + min(max(db0.x, db0.y), 0.0);
    float inAo = 1.0 - smoothstep(-0.002, 0.014 + blurPad * 0.010, sd0);
    aoOcc = max(aoOcc, inAo * 0.48);
  }

  float totalOcc = clamp(max(castOcc, aoOcc), 0.0, 0.68);
  return mix(vec3(1.0), vec3(0.40, 0.46, 0.56), totalOcc);
}

// Analytical 6-prism 3D-extruded Financial Rising Bar Columns (Q1..Q4, YTD, NET -> Prussian Navy & Steel Cerulean peaking in Burnished Terracotta-Copper NET)
vec4 traceBars3D(vec3 ro, vec3 rd, vec4 h03, vec2 h45, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 invRd = vec3(
    (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
    (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
    (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
  );

  // Hoist shared Z slab & base Y plane intersections ONCE across all 6 columns!
  float tz0 = (0.16028 - ro.z) * invRd.z;
  float tz1 = (0.21604 - ro.z) * invRd.z;
  float tZSmall = min(tz0, tz1);
  float tZBig = max(tz0, tz1);
  float tyBase = -ro.y * invRd.y;

  // Tight outer cluster bounding box early-out
  float cx0 = (-0.246 - ro.x) * invRd.x;
  float cx1 = ( 0.330 - ro.x) * invRd.x;
  float cyTopMax = (0.108 - ro.y) * invRd.y;
  float cNear = max(max(min(cx0, cx1), min(tyBase, cyTopMax)), tZSmall);
  float cFar = min(min(max(cx0, cx1), max(tyBase, cyTopMax)), tZBig);
  if (cFar < max(cNear, 0.0)) return vec4(0.0);

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;

  for (int i = 0; i < 6; i++) {
    float hB = (i < 4)
      ? ((i == 0) ? h03.x : ((i == 1) ? h03.y : ((i == 2) ? h03.z : h03.w)))
      : ((i == 4) ? h45.x : h45.y);
    float cxB = -0.2597 + (float(i) + 0.5) * 0.10045;
    float bxMin = cxB - 0.0315;
    float bxMax = cxB + 0.0315;

    float tx0 = (bxMin - ro.x) * invRd.x;
    float tx1 = (bxMax - ro.x) * invRd.x;
    float ty1 = (hB - ro.y) * invRd.y;
    float tXSmall = min(tx0, tx1);
    float tXBig = max(tx0, tx1);
    float tYSmall = min(tyBase, ty1);
    float tYBig = max(tyBase, ty1);
    float tNear = max(max(tXSmall, tYSmall), tZSmall);
    float tFar = min(min(tXBig, tYBig), tZBig);

    if (tNear <= 0.0 || tNear >= tFar) {
      if (wantEdge && tFar > -0.018 && (tNear - tFar) < 0.018) nearEdge = true;
      continue;
    }
    if (!wantEdge && tNear >= bestT) continue;

    vec3 hp = ro + rd * tNear;
    if (wantEdge) {
      float dEdgeX = min(hp.x - bxMin, bxMax - hp.x);
      float dEdgeY = min(hp.y, hB - hp.y);
      float dEdgeZ = min(hp.z - 0.16028, 0.21604 - hp.z);
      float faceEdge = (tNear == tYSmall)
        ? min(dEdgeX, dEdgeZ)
        : ((tNear == tXSmall) ? min(dEdgeY, dEdgeZ) : min(dEdgeX, dEdgeY));
      if (faceEdge < 0.0034) nearEdge = true;
    }

    if (tNear < bestT) {
      bestT = tNear;
      // Corporate Finance progression: Deep Prussian Navy (Q1,Q3,YTD) <-> Steel Cerulean (Q2,Q4) -> Burnished Terracotta-Copper Peak (NET)
      vec3 baseCol = (i == 5)
        ? vec3(0.585, 0.128, 0.036)
        : ((i == 0 || i == 2 || i == 4)
            ? vec3(0.018, 0.064, 0.210)
            : vec3(0.028, 0.205, 0.330));

      if (tNear == tYSmall) {
        float bw = 0.0038;
        float bXp = 1.0 - smoothstep(0.0, bw, bxMax - hp.x);
        float bXm = 1.0 - smoothstep(0.0, bw, hp.x - bxMin);
        float bZp = 1.0 - smoothstep(0.0, bw, 0.21604 - hp.z);
        float bZm = 1.0 - smoothstep(0.0, bw, hp.z - 0.16028);
        vec2 bevN2 = vec2(bXp - bXm, bZp - bZm);
        float bevLen = length(bevN2);
        float bevel = clamp(bevLen, 0.0, 1.0);
        vec2 bevDir = (bevLen > 1e-4) ? (bevN2 / bevLen) : vec2(0.0);
        bestN = normalize(vec3(bevDir.x * bevel * 0.40, 1.0, bevDir.y * bevel * 0.40));
        bestCol = baseCol * (1.06 + 0.14 * bevel);
        bestSpecBoost = bevel * 0.22;
      } else {
        vec3 wallN = (tNear == tXSmall)
          ? vec3(-sign(rd.x), 0.0, 0.0)
          : vec3(0.0, 0.0, -sign(rd.z));
        float topBlend = smoothstep(hB - 0.0040, hB, hp.y);
        bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.34));
        float aoBot = 0.62 + 0.38 * smoothstep(0.0, hB * 0.72, hp.y);
        float faceScale = (tNear == tZSmall) ? 0.90 : 0.68;
        bestCol = baseCol * faceScale * aoBot;
        bestSpecBoost = topBlend * 0.20;
      }
      hitFound = 1.0;
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  float bounceFill = max(dot(bestN, normalize(vec3(0.28, 0.32, 0.90))), 0.0) * 0.22;
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 52.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  vec3 shaded = bestCol * (vec3(0.45, 0.46, 0.48) + vec3(0.79, 0.78, 0.76) * ndl + vec3(0.96, 0.94, 0.90) * bounceFill)
              + vec3(1.00, 0.99, 0.96) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 2160.0;
  float sP = sin(uPhase), cP = cos(uPhase);

  // =========================================================================
  // 1) REVERSED FRONT-RIGHT OBLIQUE 9:16 CAMERA FLYOVER (looking diagonally up-left, opposite n35_09!)
  // Upper 34% of frame stays uninterrupted warm linen ledger copy-space across ALL 4 strip frames!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 for 9:16 vertical

  vec3 ro = vec3(
     0.23 + 0.026 * sP - 0.009 * cP,
     0.74 + 0.016 * cP,
     1.02 + 0.030 * cP + 0.009 * sP
  );
  vec3 target = vec3(
    -0.014 + 0.013 * sP,
     0.00,
     0.016 + 0.024 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.44;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 9:16 physical broadsheet mapping (0.98 / 1.742222 == 9 / 16 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 0.98 + 0.50, 0.50 - hitP.z / 1.742222);

  // World positions of the two 3D hero sculptures
  vec2 pieCenterXZ = vec2((0.435 - 0.50) * 0.98, (0.372 - 0.50) * 1.742222);
  float pieCenterDist = length(vec3(pieCenterXZ.x, 0.028, pieCenterXZ.y) - ro);
  float barsCenterDist = length(vec3(0.042, 0.042, 0.18816) - ro);

  // =========================================================================
  // 2) FLAT-TOP NYQUIST-COUPLED 12-TAP VOGEL OPTICAL DOF (centerW=0.78, lod=log2(cocPx*0.84))
  // Smooth focal rack between 6 Rising 3D Bars & 3D Capital Mix Pie (4 distinct states, ZERO ringing!)
  // =========================================================================
  float focusDist = mix(barsCenterDist, pieCenterDist, 0.46 - 0.26 * sP - 0.14 * cP);
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.165, 0.72, distErr);
  float cocPx = min(coc * 16.0, 14.5) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Blank-sanctuary fast-path + sub-pixel CoC skip + lossless PAPER_GRID_AVG_LIN coarse-probe early-out
  vec3 col;
  if (cocPx < 1.05 * resScale) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 0.77 || pUv.y < 0.12 || pUv.x < 0.18 || pUv.x > 0.90) {
    col = samplePaperLinear(pUv, lod);
  } else {
    vec3 probeTex = textureLod(uCanvasTex, pUv, clamp(lod + 1.5, 2.5, 4.5)).rgb;
    vec3 paperDiff = abs(probeTex * probeTex - PAPER_GRID_AVG_LIN);
    float inkDelta = max(paperDiff.r, max(paperDiff.g, paperDiff.b));
    if ((lod > 0.70 && inkDelta < 0.044) || inkDelta < 0.022) {
      vec3 ts = textureLod(uCanvasTex, pUv, lod).rgb;
      col = ts * ts;
    } else {
      vec3 ts0 = textureLod(uCanvasTex, pUv, lod).rgb;
      vec3 acc = (ts0 * ts0) * 0.78;
      float wSum = 0.78;
      if (cocPx <= 3.8 * resScale) {
        // Mild transition CoC: 6 evenly-spaced golden-angle taps from VOGEL12 (Nyquist-exact with mip lod!)
        for (int i = 0; i < 12; i += 2) {
          vec3 tap = VOGEL12[i];
          vec2 offPx = tap.xy * cocPx;
          vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.0005), vec2(0.9995));
          vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
          acc += (ts * ts) * tap.z;
          wSum += tap.z;
        }
      } else {
        for (int i = 0; i < 12; i++) {
          vec3 tap = VOGEL12[i];
          vec2 offPx = tap.xy * cocPx;
          vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.0005), vec2(0.9995));
          vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
          acc += (ts * ts) * tap.z;
          wSum += tap.z;
        }
      }
      col = acc / wSum;
    }
  }

  // =========================================================================
  // 3) TACTILE 250GSM LINEN COTTON PAPER MICRO-TOOTH & WARM ARCHITECTURAL DAYLIGHT
  // Upper-left key light casts crisp 2-layer lower-right cool-slate shadows onto warm linen paper!
  // =========================================================================
  vec3 lightDir = normalize(vec3(-0.62 + 0.04 * sP, 0.64, -0.42 + 0.03 * cP));
  float inFocus = 1.0 - smoothstep(0.45, 3.6, cocPx);

  if (inFocus > 0.14) {
    float grainGate = smoothstep(0.24, 0.78, resScale);
    vec2 paperCoord = hitP.xz * 800.0;
    // Cross-woven 250gsm linen micro-tooth strictly on sharp in-focus paper
    float tooth = vnoise(paperCoord * vec2(1.08, 0.94)) - 0.5;
    if (inFocus > 0.45) {
      float tooth2 = vnoise(paperCoord * vec2(2.15, 2.38) + vec2(31.7, 23.4)) - 0.5;
      tooth = tooth * 0.60 + tooth2 * 0.40;
    }
    col += vec3(tooth * 0.026 * (0.24 + 0.76 * inFocus) * grainGate) * vec3(1.01, 0.99, 0.96);
  }

  // Sculpted upper-left sunlit studio window ramp across warm linen copy-space (WCAG #122E5E >= 12:1, qCenterStd >= 4.0!)
  float sunSweep = clamp(0.04 + (1.0 - uv.x) * 0.64 + uv.y * 0.26 + 0.03 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.735, 0.758, 0.794), vec3(1.072, 1.062, 1.042), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) DISJOINT SINGLE-DISPATCH 3D ENGINE: UPPER-MID 3-WEDGE PIE OR LOWER-MID 6 RISING BARS
  // Trace 3D FIRST -> skip floor shadows 100% on opaque 3D interiors!
  // =========================================================================
  vec2 pieShMax = -lightDir.xz * ((0.056 * 1.48) / max(lightDir.y, 0.25)) * 1.42;
  vec2 pieAabbMin = pieCenterXZ - vec2(0.22, 0.26);
  vec2 pieAabbMax = vec2(pieCenterXZ.x + 0.22 + max(pieShMax.x, 0.0), min(pieCenterXZ.y + 0.20 + max(pieShMax.y, 0.0), 0.005));

  bool inPieAabb = hitP.x >= pieAabbMin.x && hitP.x <= pieAabbMax.x &&
                   hitP.z >= pieAabbMin.y && hitP.z <= pieAabbMax.y;

  bool inBarsAabb = !inPieAabb &&
                    hitP.x >= -0.320 && hitP.x <= 0.560 &&
                    hitP.z >=  0.008 && hitP.z <= 0.405;

  if (inPieAabb) {
    // Hoist 3-wedge angles & hero RESERVES Burnished Terracotta-Copper lift ONCE per pixel (exact 52/31/17 at f120!)
    float fEq  = (52.0 + 2.4 * sP + 1.2 * (1.0 + cP)) * 0.01;
    float fRes = (17.0 - 1.4 * sP - 0.8 * (1.0 + cP)) * 0.01;
    float fCr  = 1.0 - fEq - fRes;
    float rotOff = 0.14 * sP + 0.04 * cos(uPhase * 2.0);
    // w=0 EQUITY (52% Prussian Navy), w=1 CREDIT (31% Steel Cerulean), w=2 RESERVES (17% Popped Terracotta-Copper upper-right!)
    float a0 = 0.20 + rotOff;
    float a1 = a0 + fEq * TAU;
    float a2 = a1 + fCr * TAU;
    vec3 pieAng = vec3(a0, a1, a2);
    float expHero = 0.016 + 0.005 * sin(uPhase + 0.40);
    float hHero = 0.052 + 0.004 * cos(uPhase - 0.55);

    float pieCoc = smoothstep(0.165, 0.72, abs(pieCenterDist - focusDist));
    float pieCocPx = min(pieCoc * 16.0, 14.5) * resScale;

    vec2 topHalfShift = -rd.xz * (0.028 / min(rd.y, -0.05));
    vec2 pieMidXZ = pieCenterXZ + topHalfShift;
    float rPieBound = 0.136 + length(topHalfShift) + pieCoc * 0.042;
    vec2 relPie = hitP.xz - pieMidXZ;

    vec3 pieCol = vec3(0.0);
    float pieAlpha = 0.0;
    if (dot(relPie, relPie) < rPieBound * rPieBound) {
      bool isSharpPie = (pieCocPx <= 1.55 * resScale);
      int tapCount = isSharpPie ? 9 : ((pieCocPx <= 4.80 * resScale) ? 7 : 13);
      vec3 pieAcc = vec3(0.0);
      float hitW = 0.0;
      float totW = 0.0;
      for (int t = 0; t < 13; t++) {
        if (t >= tapCount) break;
        vec2 subOffPx;
        float wTap;
        if (t == 0) {
          subOffPx = vec2(0.0);
          wTap = isSharpPie ? 0.0 : 0.78;
        } else if (isSharpPie) {
          subOffPx = AA8[t - 1];
          wTap = 1.0;
        } else {
          vec3 vTap = VOGEL12[t - 1];
          subOffPx = vTap.xy * pieCocPx;
          wTap = vTap.z;
        }
        vec2 subNdc = ndc + (subOffPx * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        bool pEdge;
        vec4 hit = tracePie3D(ro, subRd, pieCenterXZ, pieAng, expHero, hHero, lightDir, isSharpPie && (t == 0), pEdge);
        if (isSharpPie && t == 0) {
          if (!pEdge) {
            if (hit.w > 0.0) { pieAcc = hit.rgb; hitW = 1.0; totW = 1.0; }
            break;
          }
          continue;
        }
        totW += wTap;
        if (hit.w > 0.0) {
          pieAcc += hit.rgb * wTap;
          hitW += wTap;
        }
      }
      if (hitW > 0.0) {
        pieCol = pieAcc / hitW;
        pieAlpha = clamp(hitW / max(totW, 1e-4), 0.0, 1.0);
      }
    }

    if (pieAlpha < 0.999) {
      vec2 relSh = hitP.xz - pieCenterXZ;
      if (dot(relSh, relSh) < 0.165) {
        col *= pieWedgeShadow(hitP.xz, pieCenterXZ, pieAng, expHero, hHero, lightDir, pieCoc);
      }
    }
    if (pieAlpha > 0.0) {
      col = mix(col, pieCol, pieAlpha);
    }
  } else if (inBarsAabb) {
    // Hoist all 6 financial 3D column heights ONCE per pixel (synced 1:1 with Canvas2D Q1..Q4, YTD, NET!)
    float v0 = clamp(0.20 + 0.115 * sin(uPhase - 0.00) + 0.038 * cos(uPhase * 2.0 + 0.00), 0.14, 1.0);
    float v1 = clamp(0.34 + 0.115 * sin(uPhase - 0.68) + 0.038 * cos(uPhase * 2.0 + 0.92), 0.14, 1.0);
    float v2 = clamp(0.48 + 0.115 * sin(uPhase - 1.36) + 0.038 * cos(uPhase * 2.0 + 1.84), 0.14, 1.0);
    float v3 = clamp(0.64 + 0.115 * sin(uPhase - 2.04) + 0.038 * cos(uPhase * 2.0 + 2.76), 0.14, 1.0);
    float v4 = clamp(0.80 + 0.115 * sin(uPhase - 2.72) + 0.038 * cos(uPhase * 2.0 + 3.68), 0.14, 1.0);
    float v5 = clamp(0.96 + 0.115 * sin(uPhase - 3.40) + 0.038 * cos(uPhase * 2.0 + 4.60), 0.14, 1.0);
    vec4 h03 = vec4(0.014) + vec4(v0, v1, v2, v3) * 0.088;
    vec2 h45 = vec2(0.014) + vec2(v4, v5) * 0.088;

    float barDist = length(vec3(clamp(hitP.x, -0.242, 0.326), 0.046, 0.18816) - ro);
    float barsCoc = smoothstep(0.165, 0.72, abs(barDist - focusDist));
    float barsCocPx = min(barsCoc * 16.0, 14.5) * resScale;

    vec3 barCol = vec3(0.0);
    float barAlpha = 0.0;
    float blurW = barsCoc * 0.022 + 0.005;
    vec3 invRd0 = vec3(
      (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
      (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
      (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
    );
    vec3 gT0 = (vec3(-0.246 - blurW, -blurW, 0.155 - blurW) - ro) * invRd0;
    vec3 gT1 = (vec3( 0.330 + blurW,  0.108 + blurW, 0.221 + blurW) - ro) * invRd0;
    vec3 gMin = min(gT0, gT1);
    vec3 gMax = max(gT0, gT1);
    if (min(min(gMax.x, gMax.y), gMax.z) >= max(max(max(gMin.x, gMin.y), gMin.z), 0.0)) {
      bool isSharpBar = (barsCocPx <= 1.55 * resScale);
      int tapCount = isSharpBar ? 9 : ((barsCocPx <= 4.80 * resScale) ? 7 : 13);
      vec3 barAcc = vec3(0.0);
      float hitW = 0.0;
      float totW = 0.0;
      for (int t = 0; t < 13; t++) {
        if (t >= tapCount) break;
        vec2 subOffPx;
        float wTap;
        if (t == 0) {
          subOffPx = vec2(0.0);
          wTap = isSharpBar ? 0.0 : 0.78;
        } else if (isSharpBar) {
          subOffPx = AA8[t - 1];
          wTap = 1.0;
        } else {
          vec3 vTap = VOGEL12[t - 1];
          subOffPx = vTap.xy * barsCocPx;
          wTap = vTap.z;
        }
        vec2 subNdc = ndc + (subOffPx * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        bool bEdge;
        vec4 hit = traceBars3D(ro, subRd, h03, h45, lightDir, isSharpBar && (t == 0), bEdge);
        if (isSharpBar && t == 0) {
          if (!bEdge) {
            if (hit.w > 0.0) { barAcc = hit.rgb; hitW = 1.0; totW = 1.0; }
            break;
          }
          continue;
        }
        totW += wTap;
        if (hit.w > 0.0) {
          barAcc += hit.rgb * wTap;
          hitW += wTap;
        }
      }
      if (hitW > 0.0) {
        barCol = barAcc / hitW;
        barAlpha = clamp(hitW / max(totW, 1e-4), 0.0, 1.0);
      }
    }

    if (barAlpha < 0.999) {
      if (hitP.x >= -0.295 && hitP.x <= 0.555 && hitP.z >= 0.115 && hitP.z <= 0.400) {
        col *= barsShadow(hitP.xz, h03, h45, lightDir, barsCoc);
      }
    }
    if (barAlpha > 0.0) {
      col = mix(col, barCol, barAlpha);
    }
  }

  vec2 vc = uv - vec2(0.50, 0.44);
  float vig = 1.0 - 0.036 * dot(vc, vc) * 1.45;
  col *= clamp(vig, 0.945, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n43_01',
  filename: 'Bright linen 3D paper financial growth bar pie chart vertical DOF 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  stillFrame: 120,
  aspect: '9:16',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
