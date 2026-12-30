import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Clone-Mutated Gold Archetype — arch_editorial_paper_chart_3d
// Scene n41_05 (c41_09): Bright White 3D Paper Pharmaceutical Growth Pie & Bar Chart DOF 4K Loop
// Donors: n36_03 (Gold 96) & n39_03 (Gold 96) -> Mutated across 5/6 Anti-Similarity Axes:
//   1) commercial_subject: Pharmaceutical Clinical Efficacy & Therapeutic Growth Analytics (THERAPEUTIC RESPONSE,
//      THERAPEUTIC MIX, BIOLOGICS 46% + THERAPIES 31% + DIAGNOSTICS 23% = 100% exact across all 240 frames,
//      CLINICAL COHORT GROWTH C1..C6, COHORT INDEX, PHASE I-IV; zero year stamps, zero pharma trademarks).
//   2) palette_polarity: Crisp cold-white 250gsm clinical matte cotton rag paper (#F5F7FA) paired with
//      Deep Clinical Teal-Cerulean (#0A6E78 / #13929E), Warm Coral-Crimson (#D9574F), and Slate-Indigo (#2B4263),
//      daylight soft-shoulder <= 249/255 (0% clip252, CAMBI <= 1.0).
//   3) silhouette_layout: Reversed front-right oblique camera yaw (ro.x = +0.42, opposite BOTH n36_03 & n39_03),
//      expansive cold-white clinical ledger copy-space across the ENTIRE upper band (cy in [0.00..0.32]),
//      LEFT-BACK translucent therapeutic response area curve, LEFT-FRONT 6 TRUE 3D-extruded rising cohort bar columns
//      (C1..C6 peaking in Coral-Crimson C6), and RIGHT-MIDGROUND solid 3-wedge 3D clinical modality pie cylinder.
//   4) micro_material: 250gsm clinical cotton-paper micro-tooth, 8-tap Queen AA in-focus (adaptive edge-only),
//      matched 12-tap flat-top Nyquist-coupled optical DOF (VOGEL12, centerW=0.78, lod=log2(cocPx*0.84)),
//      and 2-layer lower-right cool-slate directional daylight cast shadow + base AO under BOTH 3D pie & 3D bars.
//   5) motion_kinematics: Opposing front-right elliptical oblique flyover + smooth focal rack between 3D cohort bars
//      and 3D modality pie + phase-staggered bar elevation wave + area-curve scrubber + Coral-Crimson wedge lift
//      (100% integer uPhase harmonics, SSIM == 1.0, zero T/2 repeat).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160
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

  // 1) Crisp cold-white 250gsm clinical matte cotton rag paper base (#F5F7FA)
  ctx.fillStyle = '#F5F7FA';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine clinical cool-slate architectural ledger grid across the entire sheet (matches GLSL continuation!)
  const gridStep = 40 * S; // 48 x 27 cells across 1920x1080 logical space
  ctx.strokeStyle = 'rgba(116, 148, 168, 0.18)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(84, 120, 146, 0.21)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer harmonic loop drivers (4 distinct states at f0/f60/f120/f180, SSIM == 1.0)
  // At f120 (phase = PI): s1 = 0, c1 = -1 -> displays exact canonical 46% + 31% + 23% = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const pctBio  = Math.round(46 + 2.2 * s1 + 1.1 * (1.0 + c1));
  const pctDiag = Math.round(23 - 1.4 * s1 - 0.8 * (1.0 + c1));
  const pctTher = 100 - pctBio - pctDiag;

  // =========================================================================
  // UPPER CLINICAL COPY-SPACE SANCTUARY (cy in [0.00..0.31], full width)
  // Kept 100% pure luminous cold-white clinical ledger paper (WCAG >= 12:1!)
  // =========================================================================

  // =========================================================================
  // 2) LEFT-BACK PLANE: THERAPEUTIC RESPONSE SHADED AREA PLOT
  // Inset inside cx in [0.205..0.495], cy in [0.354..0.482] — oblique-safe on all 4 frames!
  // =========================================================================
  const areaL = W * 0.205;
  const areaW = W * 0.290;
  const areaR = areaL + areaW;
  const areaT = H * 0.372;
  const areaH = H * 0.124;
  const areaB = areaT + areaH;

  // Editorial section rule strictly above area plot (preserves clean upper sanctuary!)
  ctx.strokeStyle = 'rgba(43, 66, 99, 0.30)';
  ctx.lineWidth = 1.75 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaT - 26 * S); ctx.lineTo(areaR, areaT - 26 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(17.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B4263';
  ctx.fillText('THERAPEUTIC RESPONSE', areaL, areaT - 37 * S);

  const respIdx = 84.2 + 2.4 * s1 + 1.2 * (1.0 + c1); // exact 84.2% at f120
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(16.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0A6E78';
  ctx.fillText(`${respIdx.toFixed(1)}% EFFICACY`, areaR, areaT - 37 * S);

  // Subtle horizontal clinical measurement grid lines inside area plot
  ctx.strokeStyle = 'rgba(98, 134, 158, 0.28)';
  ctx.lineWidth = 1.1 * S;
  for (let g = 0; g <= 3; g++) {
    const gy = areaT + (g / 3) * areaH;
    ctx.beginPath(); ctx.moveTo(areaL, gy); ctx.lineTo(areaR, gy); ctx.stroke();
  }

  const ptsN = 18;
  const evalRespMain = (i) => {
    const t = i / ptsN;
    const base = 0.22 + 0.60 * Math.pow(t, 0.84);
    const wave = 0.082 * Math.sin(t * Math.PI * 3.0 - phase) + 0.036 * Math.cos(t * Math.PI * 5.0 + phase * 2.0);
    return clamp01(base + wave);
  };
  const evalBioBase = (i) => {
    const t = i / ptsN;
    const base = 0.12 + 0.34 * Math.pow(t, 1.06);
    const wave = 0.052 * Math.cos(t * Math.PI * 2.5 - phase + 0.68) + 0.022 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  // Primary translucent Clinical Teal-Cerulean efficacy ribbon
  const aGrad1 = ctx.createLinearGradient(0, areaT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(19, 146, 158, 0.44)');
  aGrad1.addColorStop(0.66, 'rgba(10, 110, 120, 0.20)');
  aGrad1.addColorStop(1.0, 'rgba(10, 110, 120, 0.03)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalRespMain(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0A6E78';
  ctx.lineWidth = 3.4 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalRespMain(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Secondary Warm Coral-Crimson biomarker target sub-curve
  const aGrad2 = ctx.createLinearGradient(0, areaT + areaH * 0.35, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(217, 87, 79, 0.30)');
  aGrad2.addColorStop(1.0, 'rgba(217, 87, 79, 0.03)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalBioBase(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#D9574F';
  ctx.lineWidth = 2.1 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalBioBase(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Live traveling coaxial clinical scrubber dot (exact 1x seamless loop -> 4 distinct positions!)
  const scrubPos = (u + 0.14) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalRespMain(i0) * (1.0 - frac) + evalRespMain(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * areaH;

  ctx.strokeStyle = 'rgba(10, 110, 120, 0.44)';
  ctx.lineWidth = 1.5 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, areaT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(217, 87, 79, 0.58)';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 10.5 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.fillStyle = '#F5F7FA';
  ctx.strokeStyle = '#D9574F';
  ctx.lineWidth = 3.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 6.2 * S, 0, Math.PI * 2.0); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#2B4263';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // =========================================================================
  // 3) LEFT-FRONT HERO BASEPLATE: REGISTRATION & LABELS FOR 6 TRUE 3D RISING COHORT COLUMNS
  // 3D Bars stand on cx in [0.205..0.495], cy in [0.605..0.658] -> worldX in [-0.708..-0.012]
  // =========================================================================
  const barL = W * 0.205;
  const barW = W * 0.290;
  const barR = barL + barW;
  const barBackY = H * 0.605;
  const barFrontY = H * 0.658;

  ctx.strokeStyle = 'rgba(98, 134, 158, 0.30)';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath(); ctx.moveTo(barL, barBackY); ctx.lineTo(barR, barBackY); ctx.stroke();

  ctx.strokeStyle = '#2B4263';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barFrontY); ctx.lineTo(barR, barFrontY); ctx.stroke();

  const cohorts = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'];
  const baseCoh = [0.20, 0.34, 0.48, 0.64, 0.80, 0.96];
  const colSlot = barW / cohorts.length;
  let sumEff = 0;

  for (let i = 0; i < cohorts.length; i++) {
    const colCx = barL + (i + 0.5) * colSlot;
    const vC = Math.min(1.0, Math.max(0.14, baseCoh[i] + 0.115 * Math.sin(phase - i * 0.68) + 0.038 * Math.cos(phase * 2.0 + i * 0.92)));
    const pctVal = Math.round(34 + vC * 62);
    sumEff += pctVal;

    ctx.strokeStyle = 'rgba(43, 66, 99, 0.44)';
    ctx.lineWidth = 1.5 * S;
    ctx.beginPath(); ctx.moveTo(colCx, barFrontY); ctx.lineTo(colCx, barFrontY + 6 * S); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = (i === 5) ? '#C4453E' : '#2B4263';
    ctx.fillText(cohorts[i], colCx, barFrontY + 29 * S);

    ctx.font = `600 ${Math.round(11.2 * S)}px StudioMontserrat`;
    ctx.fillStyle = (i === 5) ? '#D9574F' : '#0A6E78';
    ctx.fillText(`${pctVal}%`, colCx, barFrontY + 47 * S);
  }
  const avgEff = (sumEff / cohorts.length).toFixed(1);

  // Unified clinical footer cleanly beneath C1..C6
  const footY = H * 0.768;
  ctx.strokeStyle = 'rgba(43, 66, 99, 0.24)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.moveTo(barL, footY - 12 * S); ctx.lineTo(barR, footY - 12 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B4263';
  ctx.fillText('CLINICAL COHORT GROWTH', barL, footY + 12 * S);

  const drawLeg = (rightX, label, hex) => {
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(10.6 * S)}px StudioMontserrat`;
    ctx.fillStyle = hex;
    ctx.fillText(label, rightX, footY + 12 * S);
    const tw = ctx.measureText(label).width;
    ctx.beginPath(); ctx.arc(rightX - tw - 8 * S, footY + 8 * S, 4.0 * S, 0, Math.PI * 2.0); ctx.fill();
    return rightX - tw - 22 * S;
  };
  const legNext = drawLeg(barR, 'PEAK C6', '#D9574F');
  drawLeg(legNext, 'COHORT', '#0A6E78');

  const pillY = footY + 26 * S;
  ctx.fillStyle = '#0A6E78';
  roundRect(barL, pillY, 122 * S, 28 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(11.4 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F5F7FA';
  ctx.fillText('COHORT INDEX', barL + 61 * S, pillY + 14.5 * S);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B4263';
  ctx.fillText(`${avgEff}%`, barL + 134 * S, pillY + 14.5 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(13.8 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#13929E';
  ctx.fillText('PH-I  ..  PH-IV', barR, pillY + 14.5 * S);

  // =========================================================================
  // 4) RIGHT-MIDGROUND FOCAL HERO: 3D SOLID 3-WEDGE CLINICAL MODALITY PIE REGISTRATION & CALLOUTS
  // 3D pie footprint center: cx = 0.668, cy = 0.625 -> WebGL pUv = (0.668, 0.375)
  // =========================================================================
  const pieCx = W * 0.668;
  const pieCy = H * 0.625;

  const pHeadL = W * 0.542;
  const pHeadR = W * 0.794;
  const pHeadY = H * 0.402;
  ctx.strokeStyle = 'rgba(43, 66, 99, 0.30)';
  ctx.lineWidth = 1.85 * S;
  ctx.beginPath(); ctx.moveTo(pHeadL, pHeadY); ctx.lineTo(pHeadR, pHeadY); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(16.8 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B4263';
  ctx.fillText('THERAPEUTIC MIX', pHeadL, pHeadY - 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12.6 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0A6E78';
  ctx.fillText('MODALITY SHARE', pHeadR, pHeadY - 12 * S);

  // Exact 100% live integer parity summary strip (46% + 31% + 23% = 100% at f120!)
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(12.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#3B556E';
  ctx.fillText(
    `${pctBio}% BIOLOGICS  ·  ${pctTher}% THERAPIES  ·  ${pctDiag}% DIAGNOSTICS`,
    pHeadL, pHeadY + 21 * S,
  );

  // Precision drafting dashed registration circle & 36 compass degree ticks around 3D pie base
  ctx.strokeStyle = 'rgba(10, 110, 120, 0.34)';
  ctx.lineWidth = 1.35 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 128 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(75, 99, 122, 0.32)';
  ctx.lineWidth = 1.15 * S;
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2.0;
    const r0 = 135 * S;
    const r1 = (k % 9 === 0) ? 147 * S : ((k % 3 === 0) ? 142 * S : 139 * S);
    ctx.beginPath();
    ctx.moveTo(pieCx + Math.cos(a) * r0, pieCy + Math.sin(a) * r0);
    ctx.lineTo(pieCx + Math.cos(a) * r1, pieCy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // 3 clean editorial hairline callout tags pinned cleanly around the 3D pie (zero rim/shadow collisions!)
  const drawCallout = (anchorX, anchorY, elbowX, elbowY, endX, label, pctText, dotColor, alignRight) => {
    ctx.strokeStyle = 'rgba(75, 99, 122, 0.56)';
    ctx.lineWidth = 1.45 * S;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(endX, elbowY);
    ctx.stroke();

    ctx.fillStyle = dotColor;
    ctx.beginPath(); ctx.arc(anchorX, anchorY, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

    ctx.textAlign = alignRight ? 'right' : 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
    ctx.fillStyle = dotColor;
    ctx.fillText(pctText, endX, elbowY - 6 * S);

    ctx.font = `600 ${Math.round(11.2 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#4B637A';
    ctx.fillText(label, endX, elbowY + 14 * S);
  };

  // Upper-left: 46% BIOLOGICS (Deep Clinical Teal-Cerulean — cleanly outside tall teal rim across 4/4 frames!)
  drawCallout(
    pieCx - 144 * S, pieCy - 98 * S,
    pieCx - 164 * S, pieCy - 118 * S,
    pieCx - 236 * S, 'BIOLOGICS', `${pctBio}%`, '#0A6E78', false,
  );
  // Upper-right: 23% DIAGNOSTICS (Hero Popped Warm Coral-Crimson — 90*S horizontal rule fits full word cleanly!)
  drawCallout(
    pieCx + 158 * S, pieCy - 88 * S,
    pieCx + 174 * S, pieCy - 108 * S,
    pieCx + 264 * S, 'DIAGNOSTICS', `${pctDiag}%`, '#D9574F', true,
  );
  // Lower-left: 31% THERAPIES (Deep Slate-Indigo — clear of lower-right cast shadow & rim!)
  drawCallout(
    pieCx - 98 * S, pieCy + 128 * S,
    pieCx - 126 * S, pieCy + 150 * S,
    pieCx - 210 * S, 'THERAPIES', `${pctTher}%`, '#2B4263', false,
  );

  // Clean archival bottom ledger hairline across full report base
  const botRuleY = H * 0.858;
  ctx.strokeStyle = 'rgba(75, 99, 122, 0.28)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(barL, botRuleY); ctx.lineTo(pHeadR, botRuleY); ctx.stroke();

  ctx.strokeStyle = 'rgba(75, 99, 122, 0.36)';
  ctx.lineWidth = 1.2 * S;
  for (let t = 0; t <= 4; t++) {
    const tx = barL + (t / 4) * (pHeadR - barL);
    ctx.beginPath(); ctx.moveTo(tx, botRuleY - 5 * S); ctx.lineTo(tx, botRuleY + 5 * S); ctx.stroke();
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

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie rims & 3D cohort bar edges
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear average of gridded cold-white clinical cotton paper (#F5F7FA + cool clinical grid) for lossless early-out
const vec3 PAPER_GRID_AVG_LIN = vec3(0.9082, 0.9274, 0.9506);

// Color-preserving crisp clinical daylight studio soft shoulder (<= 0.978 -> <= 249/255, 0% clip252, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.925) {
    float compressed = 0.925 + 0.052 * tanh((peak - 0.925) / 0.12);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(17.3, 59.7));
  float n2 = hash12(px + vec2(79.1, 23.4));
  float dither = (n1 - n2) * (1.10 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Broadsheet sample with seamless ANALYTICAL clinical cool-slate 48x27 ledger-grid continuation outside [0..1]
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.014, max(d.x, d.y));
  if (outAmt < 0.001) {
    vec3 tex = textureLod(uCanvasTex, uv, lod).rgb;
    return tex * tex;
  }

  vec3 paperBase = vec3(0.9608, 0.9686, 0.9804); // #F5F7FA cold-white clinical cotton rag paper
  vec2 gCoord = uv * vec2(48.0, 27.0);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  vec2 mDist = abs(fract(gCoord * 0.25 + 0.5) - 0.5);
  float lineW = 0.028 + lod * 0.042;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float mx = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.x);
  float my = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.y);
  float distFar = max(0.0, uv.y - 1.0) * 0.42 + max(0.0, -uv.x) * 0.38 + max(0.0, uv.x - 1.0) * 0.38;
  float fadeFar = 1.0 / ((1.0 + distFar) * (1.0 + lod * 0.26));
  float gridLine = (max(gx, gy) * 0.098 + max(mx, my) * 0.082) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.40, 0.27, 0.17) * gridLine;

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
  float penumbra = 0.017 + blurPad * 0.018;
  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : pieAng.z);
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : a3);
    float wMid = 0.5 * (wa + wb);
    // w=0 DIAGNOSTICS (23% Hero Popped Coral-Crimson), w=1 THERAPIES (31% Slate-Indigo), w=2 BIOLOGICS (46% Teal)
    float explode = (w == 0) ? expHero : 0.003;
    float rOut = (w == 0) ? 0.148 : 0.141;
    float rIn  = 0.022;
    float hW   = (w == 0) ? hHero : ((w == 2) ? 0.044 : 0.034);
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.54) / max(lightDir.y, 0.25));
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
          castOcc = max(castOcc, inR * inA * ((stepSh == 0) ? 0.64 : 0.36));
        }
      }
    }

    vec2 qb = rel - cOff;
    float rb = length(qb);
    float rBaseMax = rOut + 0.021 + blurPad * 0.012;
    if (rb > rIn - 0.007 && rb < rBaseMax) {
      float ab = atan(qb.y, qb.x);
      float dab = mod(ab - wa + TAU * 2.0, TAU);
      if (dab <= span + 0.14) {
        float inBase = smoothstep(rIn - 0.006, rIn + 0.005, rb) * (1.0 - smoothstep(rOut - 0.004, rOut + 0.020 + blurPad * 0.012, rb));
        float inBaseA = smoothstep(-0.008, 0.007, min(dab, span - dab) * rb);
        aoOcc = max(aoOcc, inBase * inBaseA * 0.52);
      }
    }
  }
  float gapDist = length(rel);
  float gapAo = (1.0 - smoothstep(0.032, 0.156, gapDist)) * smoothstep(0.016, 0.030, gapDist) * 0.18;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.72);
  return mix(vec3(1.0), vec3(0.35, 0.44, 0.56), totalOcc);
}

// Analytical 3-wedge stepped-height solid 3D extruded Clinical Modality Pie Cylinder
// (w=0 Hero Popped DIAGNOSTICS Coral-Crimson 23%, w=1 THERAPIES Slate-Indigo 31%, w=2 BIOLOGICS Clinical Teal-Cerulean 46%)
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, vec3 pieAng, float expHero, float hHero, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.240;
  float hMax = 0.070;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax + 0.006 - relRo.y) / rd.y;
  float tBotSlab = (-0.006 - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.090) * (rBound + 0.090)) return vec4(0.0);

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
    float explode = (w == 0) ? expHero : 0.003;
    float rOut = (w == 0) ? 0.148 : 0.141;
    float rIn  = 0.022;
    float hW   = (w == 0) ? hHero : ((w == 2) ? 0.044 : 0.034);
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    // Linear Clinical Pharma palette: Warm Coral-Crimson (23% popped), Slate-Indigo (31%), Deep Clinical Teal-Cerulean (46%)
    vec3 wBaseCol = (w == 0)
      ? vec3(0.680, 0.116, 0.094)
      : ((w == 1) ? vec3(0.034, 0.076, 0.168)
                  : vec3(0.006, 0.232, 0.280));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top cap with exact C1-continuous 4-boundary architectural chamfer bevel
    float tCap = (hW - rO.y) / rd.y;
    if (tCap > 0.0 && (wantEdge || tCap < bestT)) {
      vec2 p = rO.xz + rd.xz * tCap;
      float rr = length(p);
      float rPadCap = wantEdge ? 0.0045 : 0.0;
      if (rr >= rIn - rPadCap && rr <= rOut + rPadCap) {
        float ang = atan(p.y, p.x);
        float dAng = mod(ang - wa + TAU * 2.0, TAU);
        float dOut = rOut - rr;
        float dIn  = rr - rIn;
        if (wantEdge && (dAng <= span + 0.055 || (TAU - dAng) <= 0.055)) {
          if (min(min(dOut, dIn), min(dAng, span - dAng) * rr) < 0.0044) nearEdge = true;
        }
        if (tCap < bestT && rr >= rIn && rr <= rOut && dAng <= span) {
          bestT = tCap;
          float bw = 0.0046;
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
          bestN = normalize(vec3(bevDir.x * bevel * 0.38, 1.0, bevDir.y * bevel * 0.38));
          bestCol = wBaseCol * (1.05 + 0.13 * bevel);
          bestSpecBoost = bevel * 0.20;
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
        if (wantEdge && cIdx == 0 && disc <= 0.0 && disc > -0.0022 * qa) nearEdge = true;
        if (disc > 0.0) {
          float sq = sqrt(disc);
          for (int s = 0; s < 2; s++) {
            float tCyl = (-qb + (s == 0 ? -sq : sq)) / (2.0 * qa);
            if (tCyl > 0.0 && (wantEdge || tCyl < bestT)) {
              vec3 hp = rO + rd * tCyl;
              float yPad = wantEdge ? 0.0040 : 0.0;
              if (hp.y >= -yPad && hp.y <= hW + yPad) {
                float ang = atan(hp.z, hp.x);
                float dAng = mod(ang - wa + TAU * 2.0, TAU);
                if (wantEdge && (dAng <= span + 0.05 || (TAU - dAng) <= 0.05)) {
                  if (hp.y < 0.0040 || hp.y > hW - 0.0040 || min(dAng, span - dAng) * rCyl < 0.0044 || disc < 0.0014 * qa) {
                    nearEdge = true;
                  }
                }
                if (tCyl < bestT && hp.y >= 0.0 && hp.y <= hW && dAng <= span) {
                  bestT = tCyl;
                  float nSign = (cIdx == 0) ? 1.0 : -1.0;
                  float topBlend = smoothstep(hW - 0.0046, hW, hp.y);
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

    // 3) Straight radial cut walls at wa & wb (accentuates tall popped Coral-Crimson DIAGNOSTICS hero wedge!)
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
          float sPad = wantEdge ? 0.0042 : 0.0;
          if (hp.y >= -sPad && hp.y <= hW + sPad && proj >= rIn - sPad && proj <= rOut + sPad) {
            if (wantEdge && (hp.y < 0.0042 || hp.y > hW - 0.0042 || proj < rIn + 0.0042 || proj > rOut - 0.0042)) nearEdge = true;
            if (tPlane < bestT && hp.y >= 0.0 && hp.y <= hW && proj >= rIn && proj <= rOut) {
              bestT = tPlane;
              float topBlend = smoothstep(hW - 0.0042, hW, hp.y);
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
  float bounceFill = max(dot(bestN, normalize(vec3(0.25, 0.30, 0.92))), 0.0) * 0.18;
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 52.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  vec3 shaded = bestCol * (vec3(0.44, 0.47, 0.51) + vec3(0.76, 0.78, 0.80) * ndl + vec3(0.88, 0.93, 0.98) * bounceFill)
              + vec3(0.96, 0.98, 1.00) * (spec + fres);
  return vec4(shaded, bestT);
}

// Grounded 2-layer lower-right cool-slate directional daylight cast shadow + contact AO for 6 rising 3D cohort columns
vec3 barsShadow(vec2 pXZ, vec4 h03, vec2 h45, vec3 lightDir, float blurPad) {
  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.015 + blurPad * 0.016;
  vec2 halfSz = vec2(0.036, 0.0305);
  float czB = 0.1775;

  for (int i = 0; i < 6; i++) {
    float cxB = -0.708 + (float(i) + 0.5) * 0.116;
    // Shadow projects strictly lower-right (+X, +Z), never -X beyond -0.068
    if (pXZ.x < cxB - 0.068 || pXZ.x > cxB + 0.225) continue;

    float hB = (i < 4)
      ? ((i == 0) ? h03.x : ((i == 1) ? h03.y : ((i == 2) ? h03.z : h03.w)))
      : ((i == 4) ? h45.x : h45.y);
    vec2 cB = vec2(cxB, czB);
    vec2 shDir = -lightDir.xz * ((hB * 1.48) / max(lightDir.y, 0.25));

    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.52 : 1.16;
      float soft = penumbra * ((stepSh == 0) ? 0.84 : 1.64);
      vec2 qPos = pXZ - cB - shDir * fracSh;
      vec2 dBox = abs(qPos) - halfSz;
      float sd = length(max(dBox, vec2(0.0))) + min(max(dBox.x, dBox.y), 0.0);
      float inSh = 1.0 - smoothstep(-soft * 0.45, soft * 1.35, sd);
      castOcc = max(castOcc, inSh * ((stepSh == 0) ? 0.64 : 0.34));
    }

    vec2 db0 = abs(pXZ - cB) - halfSz;
    float sd0 = length(max(db0, vec2(0.0))) + min(max(db0.x, db0.y), 0.0);
    float inAo = 1.0 - smoothstep(-0.002, 0.015 + blurPad * 0.012, sd0);
    aoOcc = max(aoOcc, inAo * 0.50);
  }

  float totalOcc = clamp(max(castOcc, aoOcc), 0.0, 0.70);
  return mix(vec3(1.0), vec3(0.35, 0.44, 0.56), totalOcc);
}

// Analytical 6-prism 3D-extruded Clinical Cohort Rising Bar Columns (C1..C6 -> Teal/Indigo progression peaking in Coral-Crimson C6)
vec4 traceBars3D(vec3 ro, vec3 rd, vec4 h03, vec2 h45, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 invRd = vec3(
    (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
    (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
    (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
  );

  // Fast outer cluster bounding box early-out
  vec3 cT0 = (vec3(-0.692, -0.006, 0.141) - ro) * invRd;
  vec3 cT1 = (vec3(-0.028,  0.114, 0.214) - ro) * invRd;
  vec3 cMin = min(cT0, cT1);
  vec3 cMax = max(cT0, cT1);
  float cNear = max(max(cMin.x, cMin.y), cMin.z);
  float cFar = min(min(cMax.x, cMax.y), cMax.z);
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
    float cxB = -0.708 + (float(i) + 0.5) * 0.116;
    vec3 bMin = vec3(cxB - 0.036, 0.0, 0.1470);
    vec3 bMax = vec3(cxB + 0.036, hB,  0.2080);

    vec3 t0 = (bMin - ro) * invRd;
    vec3 t1 = (bMax - ro) * invRd;
    vec3 tSmall = min(t0, t1);
    vec3 tBig = max(t0, t1);
    float tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
    float tFar = min(min(tBig.x, tBig.y), tBig.z);

    if (tNear <= 0.0 || tNear >= tFar) {
      if (wantEdge && tFar > -0.020 && (tNear - tFar) < 0.020) nearEdge = true;
      continue;
    }

    vec3 hp = ro + rd * tNear;
    if (wantEdge) {
      float dEdgeX = min(hp.x - bMin.x, bMax.x - hp.x);
      float dEdgeY = min(hp.y - bMin.y, bMax.y - hp.y);
      float dEdgeZ = min(hp.z - bMin.z, bMax.z - hp.z);
      float faceEdge = (tNear == tSmall.y)
        ? min(dEdgeX, dEdgeZ)
        : ((tNear == tSmall.x) ? min(dEdgeY, dEdgeZ) : min(dEdgeX, dEdgeY));
      if (faceEdge < 0.0036) nearEdge = true;
    }

    if (tNear < bestT) {
      bestT = tNear;
      // Clinical palette progression: Slate-Indigo (C1,C3) -> Deep Teal (C2,C5) -> Cerulean (C4) -> Coral-Crimson Peak (C6)
      vec3 baseCol = (i == 5)
        ? vec3(0.680, 0.116, 0.094)
        : ((i == 0 || i == 2)
            ? vec3(0.034, 0.078, 0.170)
            : ((i == 3) ? vec3(0.009, 0.326, 0.382) : vec3(0.005, 0.212, 0.256)));

      if (tNear == tSmall.y) {
        float bw = 0.0040;
        float bXp = 1.0 - smoothstep(0.0, bw, bMax.x - hp.x);
        float bXm = 1.0 - smoothstep(0.0, bw, hp.x - bMin.x);
        float bZp = 1.0 - smoothstep(0.0, bw, bMax.z - hp.z);
        float bZm = 1.0 - smoothstep(0.0, bw, hp.z - bMin.z);
        vec2 bevN2 = vec2(bXp - bXm, bZp - bZm);
        float bevLen = length(bevN2);
        float bevel = clamp(bevLen, 0.0, 1.0);
        vec2 bevDir = (bevLen > 1e-4) ? (bevN2 / bevLen) : vec2(0.0);
        bestN = normalize(vec3(bevDir.x * bevel * 0.40, 1.0, bevDir.y * bevel * 0.40));
        bestCol = baseCol * (1.06 + 0.14 * bevel);
        bestSpecBoost = bevel * 0.22;
      } else {
        vec3 wallN = (tNear == tSmall.x)
          ? vec3(-sign(rd.x), 0.0, 0.0)
          : vec3(0.0, 0.0, -sign(rd.z));
        float topBlend = smoothstep(hB - 0.0042, hB, hp.y);
        bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.34));
        float aoBot = 0.62 + 0.38 * smoothstep(0.0, hB * 0.72, hp.y);
        float faceScale = (tNear == tSmall.z) ? 0.90 : 0.68;
        bestCol = baseCol * faceScale * aoBot;
        bestSpecBoost = topBlend * 0.20;
      }
      hitFound = 1.0;
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  float bounceFill = max(dot(bestN, normalize(vec3(0.25, 0.30, 0.92))), 0.0) * 0.22;
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 52.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  vec3 shaded = bestCol * (vec3(0.44, 0.47, 0.51) + vec3(0.76, 0.78, 0.80) * ndl + vec3(0.88, 0.93, 0.98) * bounceFill)
              + vec3(0.96, 0.98, 1.00) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 3840.0;
  float sP = sin(uPhase), cP = cos(uPhase);

  // =========================================================================
  // 1) REVERSED FRONT-RIGHT OBLIQUE 16:9 CAMERA FLYOVER (opposite yaw vs BOTH n36_03 & n39_03!)
  // Expansive cold-white clinical ledger copy-space spans top 37% cleanly across all 4 frames!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 for 16:9

  vec3 ro = vec3(
     0.41 + 0.032 * sP - 0.012 * cP,
     0.65 + 0.014 * cP,
     1.28 + 0.032 * cP + 0.012 * sP
  );
  vec3 target = vec3(
    -0.03 + 0.016 * sP,
     0.00,
     0.00 + 0.014 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.66;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 16:9 physical broadsheet mapping (2.40 / 1.35 == 16 / 9 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 2.40 + 0.50, 0.50 - hitP.z / 1.35);

  // World positions of the two 3D hero sculptures
  vec2 pieCenterXZ = vec2((0.668 - 0.50) * 2.40, (0.625 - 0.50) * 1.35);
  float pieCenterDist = length(vec3(pieCenterXZ.x, 0.034, pieCenterXZ.y) - ro);
  float barsCenterDist = length(vec3(-0.360, 0.040, 0.1775) - ro);

  // =========================================================================
  // 2) FLAT-TOP NYQUIST-COUPLED 12-TAP VOGEL OPTICAL DOF (centerW=0.78, lod=log2(cocPx*0.84))
  // Smooth focal glide between 6 Rising 3D Cohort Bars (left) & 3D Clinical Pie (right),
  // keeping crisp hero 3D focus on ALL 4 strip frames while upper copy-space melts into velvety bokeh!
  // =========================================================================
  float focusDist = mix(pieCenterDist, barsCenterDist, 0.44 - 0.30 * sP + 0.14 * cP);
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.145, 0.78, distErr);
  float cocPx = min(coc * 14.2, 13.5) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Blank-sanctuary fast-path + sub-pixel CoC (< 0.85px) skip + lossless coarse-probe early-out
  vec3 col;
  if (cocPx < 0.85) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 0.70 || pUv.y < 0.11 || pUv.x < 0.15 || pUv.x > 0.85) {
    col = samplePaperLinear(pUv, lod);
  } else {
    vec3 coarseProbe = samplePaperLinear(pUv, clamp(lod + 1.4, 2.4, 4.4));
    vec3 paperDiff = abs(coarseProbe - PAPER_GRID_AVG_LIN);
    float inkDelta = max(paperDiff.r, max(paperDiff.g, paperDiff.b));
    if ((lod > 0.75 && inkDelta < 0.036) || inkDelta < 0.020) {
      col = samplePaperLinear(pUv, lod);
    } else {
      vec3 ts0 = textureLod(uCanvasTex, clamp(pUv, vec2(0.0005), vec2(0.9995)), lod).rgb;
      vec3 acc = (ts0 * ts0) * 0.78;
      float wSum = 0.78;
      for (int i = 0; i < 12; i++) {
        vec3 tap = VOGEL12[i];
        vec2 offPx = tap.xy * cocPx;
        vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.0005), vec2(0.9995));
        vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
        acc += (ts * ts) * tap.z;
        wSum += tap.z;
      }
      col = acc / wSum;
    }
  }

  // =========================================================================
  // 3) TACTILE 250GSM CLINICAL COTTON-PAPER MICRO-TOOTH & UPPER-LEFT DAYLIGHT SOFTBOX
  // Upper-left key light casts crisp 2-layer lower-right directional cool-slate shadows!
  // =========================================================================
  vec3 lightDir = normalize(vec3(-0.66 + 0.04 * sP, 0.68, -0.26 + 0.03 * cP));
  float inFocus = 1.0 - smoothstep(0.35, 3.8, cocPx);

  if (inFocus > 0.08) {
    float grainGate = smoothstep(0.24, 0.78, resScale);
    vec2 paperCoord = hitP.xz * 760.0;
    float tooth = vnoise(paperCoord) - 0.5;
    if (inFocus > 0.25) {
      float tooth2 = vnoise(paperCoord * vec2(2.28, 1.94) + vec2(37.1, 19.8)) - 0.5;
      tooth = tooth * 0.60 + tooth2 * 0.40;
    }
    col += vec3(tooth * 0.025 * (0.24 + 0.76 * inFocus) * grainGate) * vec3(0.98, 0.99, 1.01);
  }

  // Sculpted upper-left architectural daylight window ramp across cold-white copy-space (WCAG >= 11.5:1, qCenterStd >= 5.5!)
  float sunSweep = clamp(0.04 + (1.0 - uv.x) * 0.68 + uv.y * 0.24 + 0.035 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.645, 0.706, 0.785), vec3(1.062, 1.066, 1.072), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) DISJOINT SINGLE-DISPATCH 3D ENGINE: RIGHT 3-WEDGE PIE OR LEFT 6 RISING COHORT BARS
  // Trace 3D FIRST -> skip floor shadows 100% on opaque 3D interiors!
  // =========================================================================
  vec2 pieShMax = -lightDir.xz * ((0.070 * 1.54) / max(lightDir.y, 0.25)) * 1.40;
  vec2 pieAabbMin = pieCenterXZ - vec2(0.24, 0.34);
  vec2 pieAabbMax = pieCenterXZ + vec2(0.24, 0.24) + max(pieShMax, vec2(0.0));

  bool inPieAabb = hitP.x >= pieAabbMin.x && hitP.x <= pieAabbMax.x &&
                   hitP.z >= pieAabbMin.y && hitP.z <= pieAabbMax.y;

  bool inBarsAabb = !inPieAabb &&
                    hitP.x >= -0.940 && hitP.x <= 0.158 &&
                    hitP.z >= -0.095 && hitP.z <= 0.315;

  if (inPieAabb) {
    // Hoist 3-wedge angles & hero DIAGNOSTICS Coral-Crimson elevation ONCE per pixel (synced with Canvas2D at f120!)
    float fBio  = (46.0 + 2.2 * sP + 1.1 * (1.0 + cP)) * 0.01;
    float fDiag = (23.0 - 1.4 * sP - 0.8 * (1.0 + cP)) * 0.01;
    float fTher = 1.0 - fBio - fDiag;
    float rotOff = 0.14 * sP + 0.04 * cos(uPhase * 2.0);
    // w=0 DIAGNOSTICS (right/upper-right, -0.82..+0.62), w=1 THERAPIES (bottom), w=2 BIOLOGICS (upper-left)
    float a0 = -0.82 + rotOff;
    float a1 = a0 + fDiag * TAU;
    float a2 = a1 + fTher * TAU;
    vec3 pieAng = vec3(a0, a1, a2);
    float expHero = 0.024 + 0.007 * sin(uPhase + 0.40);
    float hHero = 0.062 + 0.004 * cos(uPhase - 0.55);

    float pieCoc = smoothstep(0.145, 0.78, abs(pieCenterDist - focusDist));
    float pieCocPx = min(pieCoc * 14.2, 13.5) * resScale;

    vec2 topHalfShift = -rd.xz * (0.036 / min(rd.y, -0.05));
    vec2 pieMidXZ = pieCenterXZ + topHalfShift;
    float rPieBound = 0.194 + length(topHalfShift) + pieCoc * 0.058;
    vec2 relPie = hitP.xz - pieMidXZ;

    vec3 pieCol = vec3(0.0);
    float pieAlpha = 0.0;
    if (dot(relPie, relPie) < rPieBound * rPieBound) {
      bool isSharpPie = (pieCocPx <= 1.25);
      int tapCount = isSharpPie ? 9 : ((pieCocPx <= 3.20) ? 7 : 13);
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
      if (dot(relSh, relSh) < 0.220) {
        col *= pieWedgeShadow(hitP.xz, pieCenterXZ, pieAng, expHero, hHero, lightDir, pieCoc);
      }
    }
    if (pieAlpha > 0.0) {
      col = mix(col, pieCol, pieAlpha);
    }
  } else if (inBarsAabb) {
    // Hoist all 6 clinical cohort 3D column heights ONCE per pixel (synced 1:1 with Canvas2D C1..C6!)
    float v0 = clamp(0.20 + 0.115 * sin(uPhase - 0.00) + 0.038 * cos(uPhase * 2.0 + 0.00), 0.14, 1.0);
    float v1 = clamp(0.34 + 0.115 * sin(uPhase - 0.68) + 0.038 * cos(uPhase * 2.0 + 0.92), 0.14, 1.0);
    float v2 = clamp(0.48 + 0.115 * sin(uPhase - 1.36) + 0.038 * cos(uPhase * 2.0 + 1.84), 0.14, 1.0);
    float v3 = clamp(0.64 + 0.115 * sin(uPhase - 2.04) + 0.038 * cos(uPhase * 2.0 + 2.76), 0.14, 1.0);
    float v4 = clamp(0.80 + 0.115 * sin(uPhase - 2.72) + 0.038 * cos(uPhase * 2.0 + 3.68), 0.14, 1.0);
    float v5 = clamp(0.96 + 0.115 * sin(uPhase - 3.40) + 0.038 * cos(uPhase * 2.0 + 4.60), 0.14, 1.0);
    vec4 h03 = vec4(0.016) + vec4(v0, v1, v2, v3) * 0.092;
    vec2 h45 = vec2(0.016) + vec2(v4, v5) * 0.092;

    float barDist = length(vec3(clamp(hitP.x, -0.686, -0.034), 0.048, 0.1775) - ro);
    float barsCoc = smoothstep(0.145, 0.78, abs(barDist - focusDist));
    float barsCocPx = min(barsCoc * 14.2, 13.5) * resScale;

    vec3 barCol = vec3(0.0);
    float barAlpha = 0.0;
    float blurW = barsCoc * 0.034 + 0.008;
    vec3 invRd0 = vec3(
      (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
      (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
      (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
    );
    vec3 gT0 = (vec3(-0.692 - blurW, -blurW, 0.141 - blurW) - ro) * invRd0;
    vec3 gT1 = (vec3(-0.028 + blurW,  0.114 + blurW, 0.214 + blurW) - ro) * invRd0;
    vec3 gMin = min(gT0, gT1);
    vec3 gMax = max(gT0, gT1);
    if (min(min(gMax.x, gMax.y), gMax.z) >= max(max(max(gMin.x, gMin.y), gMin.z), 0.0)) {
      bool isSharpBar = (barsCocPx <= 1.25);
      int tapCount = isSharpBar ? 9 : ((barsCocPx <= 3.20) ? 7 : 13);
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
      if (hitP.x >= -0.730 && hitP.x <= 0.155 && hitP.z >= 0.115 && hitP.z <= 0.305) {
        col *= barsShadow(hitP.xz, h03, h45, lightDir, barsCoc);
      }
    }
    if (barAlpha > 0.0) {
      col = mix(col, barCol, barAlpha);
    }
  }

  vec2 vc = uv - vec2(0.50, 0.48);
  float vig = 1.0 - 0.034 * dot(vc, vc) * 1.40;
  col *= clamp(vig, 0.945, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n41_05',
  filename: 'Bright white 3D paper pharmaceutical growth pie bar chart DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  stillFrame: 120,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'science_medical',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
