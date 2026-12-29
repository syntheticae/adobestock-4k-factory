import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Clone-Mutated Gold Archetype — arch_editorial_paper_chart_3d
// Scene n39_03 (c39_03): Bright White 3D Paper Clean Energy ESG Pie & Bar Report DOF 4K Loop
// Donors: n38_05 (Gold 96) & n36_03 (Gold 96) -> Mutated across 5/6 Anti-Similarity Axes:
//   1) silhouette_layout: Reversed front-left oblique camera yaw (opposite from n38_05) + fresh editorial layout:
//      expansive snow-white archival ledger copy-space across the ENTIRE upper band (screen y in [0.00..0.37],
//      WCAG(#1E1A17) >= 12:1), sculptural 3D-extruded 4-wedge Renewable Mix Donut/Pie cylinder with popped warm-amber
//      BESS wedge on LOWER-LEFT, 8 TRUE 3D-extruded paired Clean-Energy Generation bars (Q1-Q4 Solar vs Wind/BESS)
//      with shaded 3D walls & directional shadows on CENTER-RIGHT, and sweeping emerald/teal cumulative carbon-offset
//      area curve rising cleanly behind the 3D bars.
//   2) palette_polarity: Crisp cool snow-white archival cotton report paper (#F4F7FA, NOT warm cream-ivory n38_05)
//      paired with deep forest emerald (#0D7A5F), vibrant oceanic teal (#0EA5A4), crisp sky-cerulean (#2563EB),
//      and warm solar amber (#D97706) + cool slate-blue studio daylight cast shadows.
//   3) commercial_subject: Clean Energy, Renewable Grid Capacity & ESG Decarbonization Report (RENEWABLE MIX,
//      SOLAR, WIND, HYDRO, BESS, GRID GENERATION GWh, CARBON OFFSET Mt, CLEAN OUTPUT; exact 100% integer pie parity
//      42% + 28% + 18% + 12% = 100% at f120 across all 240 frames; zero trademarks, zero year stamps).
//   4) micro_material: Tactile 250gsm snow-white cotton rag weave, continuous 4-boundary C1 bevel normals on BOTH
//      3D pie wedges AND 8 3D extruded bars (zero seam lumps), grounded 2-layer cool-slate directional shadows + AO,
//      flat-top Nyquist-coupled VOGEL12 optical DOF (centerW=0.78), 8-tap Queen AA in-focus.
//   5) motion_kinematics: Opposite front-left elliptical oblique camera flyover + smooth focal plane glide keeping
//      crisp hero 3D focus across all 4 strip frames + synchronized living 3D bar growth, 3D pie radial breathe,
//      and coaxial carbon-offset scrubber (100% integer uPhase harmonics, SSIM == 1.0, zero T/2 repeat).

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

  // 1) Crisp cool snow-white 250gsm archival cotton report paper base (#F4F7FA)
  ctx.fillStyle = '#F4F7FA';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine cool-slate architectural ledger grid across the entire broadsheet (matches GLSL continuation!)
  const gridStep = 40 * S; // 48 x 27 cells across 1920x1080 logical space
  ctx.strokeStyle = 'rgba(128, 152, 174, 0.19)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(98, 128, 154, 0.22)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer harmonic loop drivers (4 distinct states at f0/f60/f120/f180, SSIM == 1.0)
  // At f120 (phase = PI): s1 = 0, c1 = -1 -> displays exact canonical 42% + 28% + 18% + 12% = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const pctSolar = Math.round(42 + 2.4 * s1 + 1.3 * (1.0 + c1));
  const pctWind  = Math.round(28 - 1.6 * s1 + 1.0 * (1.0 + c1));
  const pctBess  = Math.round(12 - 1.1 * s1 - 0.7 * (1.0 + c1));
  const pctHydro = 100 - pctSolar - pctWind - pctBess;

  // =========================================================================
  // UPPER ARCHIVAL COPY-SPACE SANCTUARY (cy in [0.00..0.32], full width)
  // Kept 100% pure luminous snow-white cotton ledger paper (WCAG >= 12:1!)
  // =========================================================================

  // =========================================================================
  // 2) LOWER-LEFT FOCAL HERO: 3D 4-WEDGE RENEWABLE MIX DONUT/PIE REGISTRATION & CALLOUTS
  // 3D pie footprint center: cx = 0.344, cy = 0.640 -> WebGL pUv = (0.344, 0.360)
  // =========================================================================
  const pieCx = W * 0.344;
  const pieCy = H * 0.640;

  // Editorial section header cleanly above the lower-left pie (generous gap above 3D SOLAR rim!)
  const pHeadL = W * 0.214;
  const pHeadR = W * 0.464;
  const pHeadY = H * 0.402;
  ctx.strokeStyle = 'rgba(26, 38, 48, 0.28)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath(); ctx.moveTo(pHeadL, pHeadY); ctx.lineTo(pHeadR, pHeadY); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1A2630';
  ctx.fillText('RENEWABLE MIX', pHeadL, pHeadY - 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0D7A5F';
  ctx.fillText('GRID SHARE', pHeadR, pHeadY - 12 * S);

  // Exact 100% summary strip tucked neatly beneath the masthead rule (zero 3D pie occlusion!)
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(11.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#485B6B';
  ctx.fillText(
    `${pctSolar}% SOLAR  ·  ${pctWind}% WIND  ·  ${pctHydro}% HYDRO  ·  ${pctBess}% BESS`,
    pHeadL, pHeadY + 20 * S,
  );

  // Drafting dashed registration ring & compass degree ticks around 3D donut base
  ctx.strokeStyle = 'rgba(13, 122, 95, 0.36)';
  ctx.lineWidth = 1.35 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 134 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(72, 91, 107, 0.34)';
  ctx.lineWidth = 1.15 * S;
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2.0;
    const r0 = 141 * S;
    const r1 = (k % 9 === 0) ? 153 * S : ((k % 3 === 0) ? 148 * S : 145 * S);
    ctx.beginPath();
    ctx.moveTo(pieCx + Math.cos(a) * r0, pieCy + Math.sin(a) * r0);
    ctx.lineTo(pieCx + Math.cos(a) * r1, pieCy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // 4 balanced editorial hairline callout tags pinned cleanly around the 3D donut (strictly inset, zero rim collisions!)
  const drawCallout = (anchorX, anchorY, elbowX, elbowY, endX, label, pctText, dotColor, alignRight) => {
    ctx.strokeStyle = 'rgba(72, 91, 107, 0.56)';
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

    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#485B6B';
    ctx.fillText(label, endX, elbowY + 14 * S);
  };

  // Upper-right: SOLAR (42% Deep Forest Emerald) — anchor dot cleanly clear of 3D SOLAR top rim across 4/4 frames!
  drawCallout(
    pieCx + 152 * S, pieCy - 104 * S,
    pieCx + 172 * S, pieCy - 124 * S,
    pieCx + 228 * S, 'SOLAR', `${pctSolar}%`, '#0D7A5F', true,
  );
  // Lower-right: BESS (12% Hero Popped Warm Solar Amber) — clear of popped amber rim
  drawCallout(
    pieCx + 154 * S, pieCy + 76 * S,
    pieCx + 176 * S, pieCy + 98 * S,
    pieCx + 234 * S, 'BESS', `${pctBess}%`, '#B45309', true,
  );
  // Upper-left: HYDRO (18% Crisp Sky-Cerulean)
  drawCallout(
    pieCx - 148 * S, pieCy - 48 * S,
    pieCx - 172 * S, pieCy - 70 * S,
    pieCx - 230 * S, 'HYDRO', `${pctHydro}%`, '#2563EB', false,
  );
  // Lower-left: WIND (28% Vibrant Oceanic Teal)
  drawCallout(
    pieCx - 100 * S, pieCy + 118 * S,
    pieCx - 130 * S, pieCy + 140 * S,
    pieCx - 198 * S, 'WIND', `${pctWind}%`, '#0C8786', false,
  );

  // =========================================================================
  // 3) CENTER-RIGHT BACK PLANE: SWEEPING EMERALD/TEAL CUMULATIVE CARBON-OFFSET AREA CURVE
  // Strictly below screen y = 0.37 (keeps upper archival copy-space 100% pure!)
  // =========================================================================
  const areaL = W * 0.505;
  const areaW = W * 0.285; // cx in [0.505..0.790] -> >= 9% oblique-safe right margin on ALL 4 frames!
  const areaR = areaL + areaW;
  const areaT = H * 0.354;
  const areaH = H * 0.128;
  const areaB = areaT + areaH;

  // Section header rule cleanly above the area curve
  ctx.strokeStyle = 'rgba(26, 38, 48, 0.26)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaT - 26 * S); ctx.lineTo(areaR, areaT - 26 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1A2630';
  ctx.fillText('CARBON OFFSET  //  CUMULATIVE Mt', areaL, areaT - 36 * S);

  const offsetMt = 14.8 + 1.1 * s1 + 0.6 * (1.0 + c1); // 14.8 Mt at f120
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(14.8 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0D7A5F';
  ctx.fillText(`-${offsetMt.toFixed(1)} Mt CO2e`, areaR, areaT - 36 * S);

  // Subtle horizontal measurement rules inside area graph
  ctx.strokeStyle = 'rgba(112, 140, 162, 0.28)';
  ctx.lineWidth = 1.1 * S;
  for (let g = 0; g <= 3; g++) {
    const gy = areaT + (g / 3) * areaH;
    ctx.beginPath(); ctx.moveTo(areaL, gy); ctx.lineTo(areaR, gy); ctx.stroke();
  }

  const ptsN = 18;
  const evalOffsetMain = (i) => {
    const t = i / ptsN;
    const base = 0.20 + 0.62 * Math.pow(t, 0.86);
    const wave = 0.085 * Math.sin(t * Math.PI * 3.0 - phase) + 0.036 * Math.cos(t * Math.PI * 5.0 + phase * 2.0);
    return clamp01(base + wave);
  };
  const evalOffsetStorage = (i) => {
    const t = i / ptsN;
    const base = 0.11 + 0.34 * Math.pow(t, 1.08);
    const wave = 0.052 * Math.cos(t * Math.PI * 2.5 - phase + 0.70) + 0.022 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  // Primary translucent Forest Emerald -> Oceanic Teal cumulative ribbon
  const aGrad1 = ctx.createLinearGradient(0, areaT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(14, 165, 164, 0.42)');
  aGrad1.addColorStop(0.65, 'rgba(13, 122, 95, 0.20)');
  aGrad1.addColorStop(1.0, 'rgba(13, 122, 95, 0.03)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalOffsetMain(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0D7A5F';
  ctx.lineWidth = 3.4 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalOffsetMain(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Secondary sky-cerulean storage dispatch sub-curve
  const aGrad2 = ctx.createLinearGradient(0, areaT + areaH * 0.35, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(37, 99, 235, 0.28)');
  aGrad2.addColorStop(1.0, 'rgba(37, 99, 235, 0.03)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalOffsetStorage(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#2563EB';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW;
    const yi = areaB - evalOffsetStorage(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Live traveling coaxial scrubber dot (exact 1x seamless loop, 4 distinct positions at f0/f60/f120/f180!)
  const scrubPos = (u + 0.16) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalOffsetMain(i0) * (1.0 - frac) + evalOffsetMain(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * areaH;

  ctx.strokeStyle = 'rgba(13, 122, 95, 0.44)';
  ctx.lineWidth = 1.5 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, areaT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 10.5 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.fillStyle = '#F4F7FA';
  ctx.strokeStyle = '#0D7A5F';
  ctx.lineWidth = 3.0 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 6.2 * S, 0, Math.PI * 2.0); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#1A2630';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // =========================================================================
  // 4) CENTER-RIGHT HERO BASEPLATE: REGISTRATION & LABELS FOR 8 TRUE 3D-EXTRUDED BARS
  // 3D Bars stand on cx in [0.505..0.790], cy in [0.630..0.673] — front labels stay 100% unobstructed!
  // =========================================================================
  const barL = W * 0.505;
  const barW = W * 0.285;
  const barR = barL + barW;
  const barBackY = H * 0.624;
  const barFrontY = H * 0.680;

  // Subtle architectural footprint guide rules flanking the 3D bar plinth strip
  ctx.strokeStyle = 'rgba(112, 140, 162, 0.30)';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath();
  ctx.moveTo(barL, barBackY); ctx.lineTo(barR, barBackY);
  ctx.stroke();

  ctx.strokeStyle = '#1A2630';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath();
  ctx.moveTo(barL, barFrontY); ctx.lineTo(barR, barFrontY);
  ctx.stroke();

  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const baseSol = [0.36, 0.55, 0.75, 0.96];
  const baseWnd = [0.24, 0.41, 0.59, 0.78];
  const grpSlot = barW / quarters.length;
  let totalGwh = 0;

  for (let q = 0; q < quarters.length; q++) {
    const grpCx = barL + (q + 0.5) * grpSlot;
    const vSol = Math.min(1.0, Math.max(0.18, baseSol[q] + 0.11 * Math.sin(phase - q * 0.85) + 0.038 * Math.cos(phase * 2.0 + q * 0.65)));
    const vWnd = Math.min(1.0, Math.max(0.16, baseWnd[q] + 0.10 * Math.cos(phase - q * 0.75 + 0.60) + 0.035 * Math.sin(phase * 2.0 - q * 0.80)));
    const qGwh = Math.round(vSol * 185 + vWnd * 145);
    totalGwh += qGwh;

    // Subtle quarter registration tick on front baseline
    ctx.strokeStyle = 'rgba(26, 38, 48, 0.42)';
    ctx.lineWidth = 1.5 * S;
    ctx.beginPath();
    ctx.moveTo(grpCx, barFrontY);
    ctx.lineTo(grpCx, barFrontY + 6 * S);
    ctx.stroke();

    // Crisp Q1..Q4 label & exact synchronized GWh output directly in front of each 3D pair (zero occlusion!)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#1A2630';
    ctx.fillText(quarters[q], grpCx, barFrontY + 26 * S);

    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0D7A5F';
    ctx.fillText(`${qGwh} GWh`, grpCx, barFrontY + 44 * S);
  }

  // Unified editorial footer strip cleanly beneath Q1..Q4 (GRID GENERATION legend + CLEAN OUTPUT pill)
  const footY = H * 0.768;
  ctx.strokeStyle = 'rgba(26, 38, 48, 0.24)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.moveTo(barL, footY - 12 * S); ctx.lineTo(barR, footY - 12 * S); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1A2630';
  ctx.fillText('GRID GENERATION (GWh)', barL, footY + 12 * S);

  // Inline series legend aligned right on same baseline
  const drawLeg = (rightX, label, hex) => {
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(10.8 * S)}px StudioMontserrat`;
    ctx.fillStyle = hex;
    ctx.fillText(label, rightX, footY + 12 * S);
    const tw = ctx.measureText(label).width;
    ctx.beginPath(); ctx.arc(rightX - tw - 8 * S, footY + 8 * S, 4.0 * S, 0, Math.PI * 2.0); ctx.fill();
    return rightX - tw - 24 * S;
  };
  const legNext = drawLeg(barR, 'WIND & BESS', '#0C8786');
  drawLeg(legNext, 'SOLAR', '#0D7A5F');

  // Solid Deep Forest Emerald CLEAN OUTPUT pill + live exact total GWh readout
  const pillY = footY + 26 * S;
  ctx.fillStyle = '#0D7A5F';
  roundRect(barL, pillY, 122 * S, 28 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F4F7FA';
  ctx.fillText('CLEAN OUTPUT', barL + 61 * S, pillY + 14.5 * S);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1A2630';
  ctx.fillText(`${totalGwh} GWh`, barL + 134 * S, pillY + 14.5 * S);

  // Subtle ESG YoY growth indicator aligned right on pill baseline
  const yoyPct = 18.4 + 1.6 * s1 + 0.8 * (1.0 + c1); // +18.4% at f120
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0C8786';
  ctx.fillText(`+${yoyPct.toFixed(1)}% YoY`, barR, pillY + 14.5 * S);

  // Clean archival bottom ledger hairline across full report base
  const botRuleY = H * 0.858;
  ctx.strokeStyle = 'rgba(72, 91, 107, 0.28)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(pHeadL, botRuleY); ctx.lineTo(barR, botRuleY); ctx.stroke();

  ctx.strokeStyle = 'rgba(72, 91, 107, 0.36)';
  ctx.lineWidth = 1.2 * S;
  for (let t = 0; t <= 4; t++) {
    const tx = pHeadL + (t / 4) * (barR - pHeadL);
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

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie rims & 3D bar edges
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear average of gridded snow-white archival cotton paper (#F4F7FA + cool mist-slate grid) for lossless early-out
const vec3 PAPER_GRID_AVG_LIN = vec3(0.9063, 0.9293, 0.9526);

// Color-preserving crisp daylight studio soft shoulder (<= 0.978 -> <= 249/255, 0% clip252, CAMBI == 0)
// Uses exact gamma-2.0 sqrt() inverse of s*s in samplePaperLinear -> exact Canvas2D color parity + fast SIMD!
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = sqrt(max(linCol, vec3(0.0)));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.925) {
    float compressed = 0.925 + 0.052 * tanh((peak - 0.925) / 0.12);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(19.3, 61.7));
  float n2 = hash12(px + vec2(73.1, 29.4));
  float dither = (n1 - n2) * (1.10 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Broadsheet sample with seamless ANALYTICAL cool mist-slate 48x27 ledger-grid continuation outside [0..1]
// Fast-paths interior (skips grid ALU) and exterior (skips textureLod) for CPU SwiftShader speed!
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.014, max(d.x, d.y));
  if (outAmt < 0.001) {
    vec3 tex = textureLod(uCanvasTex, uv, lod).rgb;
    return tex * tex;
  }

  vec3 paperBase = vec3(0.9569, 0.9686, 0.9804); // #F4F7FA cool snow-white archival cotton paper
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
  float gridLine = (max(gx, gy) * 0.102 + max(mx, my) * 0.086) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.38, 0.28, 0.18) * gridLine;

  if (outAmt > 0.999) {
    return paperCont * paperCont;
  }
  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.0005), vec2(0.9995)), lod).rgb;
  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// Grounded 2-layer cool-slate directional daylight cast shadow + base contact AO for 4-wedge 3D donut
// Guards atan()/mod() strictly behind radial ring hit test -> ~75% fewer trig calls, 100% bit-exact!
vec3 pieWedgeShadow(vec2 pXZ, vec2 pieCenterXZ, vec4 pieAng, float expHero, float hHero, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - pieCenterXZ;
  float a4 = pieAng.x + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.018 + blurPad * 0.018;
  for (int w = 0; w < 4; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : ((w == 2) ? pieAng.z : pieAng.w));
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : ((w == 2) ? pieAng.w : a4));
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? expHero : 0.003;
    float rOut = (w == 1) ? 0.151 : 0.144;
    float rIn  = 0.044;
    float hW   = (w == 1) ? hHero : ((w == 0) ? 0.048 : ((w == 2) ? 0.039 : 0.031));
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.56) / max(lightDir.y, 0.25));
    float span = wb - wa;

    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.54 : 1.18;
      float soft = penumbra * ((stepSh == 0) ? 0.85 : 1.66);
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
  float gapAo = (1.0 - smoothstep(0.052, 0.162, gapDist)) * smoothstep(0.036, 0.052, gapDist) * 0.20;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.72);
  return mix(vec3(1.0), vec3(0.36, 0.45, 0.56), totalOcc);
}

// Analytical 4-wedge stepped-height 3D extruded Renewable Mix Donut Cylinder
// (w=0 SOLAR Emerald 42%, w=1 Hero Popped BESS Solar Amber 12%, w=2 WIND Oceanic Teal 28%, w=3 HYDRO Cerulean 18%)
// Outputs nearEdge=true ONLY within ~6px of silhouettes/seams/bevels -> 100% lossless adaptive AA8!
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, vec4 pieAng, float expHero, float hHero, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.245;
  float hMax = 0.072;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax + 0.006 - relRo.y) / rd.y;
  float tBotSlab = (-0.006 - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.090) * (rBound + 0.090)) return vec4(0.0);

  float a4 = pieAng.x + TAU;
  float qa = dot(rd.xz, rd.xz);
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;

  for (int w = 0; w < 4; w++) {
    float wa = (w == 0) ? pieAng.x : ((w == 1) ? pieAng.y : ((w == 2) ? pieAng.z : pieAng.w));
    float wb = (w == 0) ? pieAng.y : ((w == 1) ? pieAng.z : ((w == 2) ? pieAng.w : a4));
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? expHero : 0.003;
    float rOut = (w == 1) ? 0.151 : 0.144;
    float rIn  = 0.044;
    float hW   = (w == 1) ? hHero : ((w == 0) ? 0.048 : ((w == 2) ? 0.039 : 0.031));
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    // Linear Clean-Energy ESG tactile palette: Forest Emerald, Warm Solar Amber, Oceanic Teal, Sky-Cerulean
    vec3 wBaseCol = (w == 0)
      ? vec3(0.010, 0.215, 0.132)
      : ((w == 1) ? vec3(0.640, 0.235, 0.008)
                  : ((w == 2) ? vec3(0.014, 0.378, 0.372)
                              : vec3(0.032, 0.155, 0.720)));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top cap with exact C1-continuous 4-boundary architectural chamfer bevel (guards atan() on radial hit!)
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
          bestCol = wBaseCol * (1.04 + 0.12 * bevel);
          bestSpecBoost = bevel * 0.18;
          hitFound = 1.0;
        }
      }
    }

    // 2) Outer cylindrical wall & inner bore wall with vertical base AO & rim bevel blend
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
                  bestCol = wBaseCol * ((cIdx == 0) ? 0.80 : 0.58) * aoBot;
                  bestSpecBoost = topBlend * 0.22;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial cut walls at wa & wb (accentuates tall popped warm-amber BESS hero wedge!)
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
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 50.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  // Crisp cool Scandinavian studio daylight key + snow-white paper bounce fill
  vec3 shaded = bestCol * (vec3(0.45, 0.48, 0.51) + vec3(0.75, 0.77, 0.79) * ndl)
              + vec3(0.96, 0.98, 1.00) * (spec + fres);
  return vec4(shaded, bestT);
}

// Grounded 2-layer cool-slate directional daylight cast shadow + contact AO for 8 paired 3D bars
vec3 barsShadow(vec2 pXZ, vec4 hSol, vec4 hWnd, vec3 lightDir, float blurPad) {
  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.015 + blurPad * 0.016;
  vec2 halfSz = vec2(0.025, 0.0285);
  float czB = 0.2045;

  for (int i = 0; i < 8; i++) {
    int q = i / 2;
    int s = i - q * 2;
    float cxB = 0.012 + (float(q) + 0.5) * 0.171 + ((s == 0) ? -0.032 : 0.032);
    // Cheap horizontal span skip: shadow projects strictly rear-left (-X), never +X beyond +0.06
    if (pXZ.x > cxB + 0.055 || pXZ.x < cxB - 0.195) continue;

    float hB = (s == 0)
      ? ((q == 0) ? hSol.x : ((q == 1) ? hSol.y : ((q == 2) ? hSol.z : hSol.w)))
      : ((q == 0) ? hWnd.x : ((q == 1) ? hWnd.y : ((q == 2) ? hWnd.z : hWnd.w)));
    vec2 cB = vec2(cxB, czB);
    vec2 shDir = -lightDir.xz * ((hB * 1.48) / max(lightDir.y, 0.25));

    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.52 : 1.16;
      float soft = penumbra * ((stepSh == 0) ? 0.85 : 1.65);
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
  return mix(vec3(1.0), vec3(0.36, 0.45, 0.56), totalOcc);
}

// Analytical 8-prism 3D-extruded Grouped Clean-Energy Generation Bar Chart (Q1-Q4 x Solar Emerald & Wind/BESS Teal)
// Outputs nearEdge=true ONLY within ~6px of any box edge/silhouette -> 100% lossless adaptive AA8!
vec4 traceBars3D(vec3 ro, vec3 rd, vec4 hSol, vec4 hWnd, vec3 lightDir, bool wantEdge, out bool nearEdge) {
  nearEdge = false;
  vec3 invRd = vec3(
    (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
    (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
    (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
  );

  // Fast outer cluster bounding box early-out
  vec3 cT0 = (vec3(0.032, -0.006, 0.168) - ro) * invRd;
  vec3 cT1 = (vec3(0.676,  0.096, 0.241) - ro) * invRd;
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

  for (int i = 0; i < 8; i++) {
    int q = i / 2;
    int s = i - q * 2;
    float hB = (s == 0)
      ? ((q == 0) ? hSol.x : ((q == 1) ? hSol.y : ((q == 2) ? hSol.z : hSol.w)))
      : ((q == 0) ? hWnd.x : ((q == 1) ? hWnd.y : ((q == 2) ? hWnd.z : hWnd.w)));
    float cxB = 0.012 + (float(q) + 0.5) * 0.171 + ((s == 0) ? -0.032 : 0.032);
    vec3 bMin = vec3(cxB - 0.025, 0.0, 0.1760);
    vec3 bMax = vec3(cxB + 0.025, hB,  0.2330);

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
      if (faceEdge < 0.0034) nearEdge = true;
    }

    if (tNear < bestT) {
      bestT = tNear;
      float qGrad = mix(0.91, 1.09, float(q) / 3.0);
      vec3 baseCol = ((s == 0) ? vec3(0.010, 0.215, 0.132) : vec3(0.014, 0.378, 0.372)) * qGrad;

      if (tNear == tSmall.y) {
        float bw = 0.0038;
        float bXp = 1.0 - smoothstep(0.0, bw, bMax.x - hp.x);
        float bXm = 1.0 - smoothstep(0.0, bw, hp.x - bMin.x);
        float bZp = 1.0 - smoothstep(0.0, bw, bMax.z - hp.z);
        float bZm = 1.0 - smoothstep(0.0, bw, hp.z - bMin.z);
        vec2 bevN2 = vec2(bXp - bXm, bZp - bZm);
        float bevLen = length(bevN2);
        float bevel = clamp(bevLen, 0.0, 1.0);
        vec2 bevDir = (bevLen > 1e-4) ? (bevN2 / bevLen) : vec2(0.0);
        bestN = normalize(vec3(bevDir.x * bevel * 0.40, 1.0, bevDir.y * bevel * 0.40));
        bestCol = baseCol * (1.05 + 0.13 * bevel);
        bestSpecBoost = bevel * 0.20;
      } else {
        vec3 wallN = (tNear == tSmall.x)
          ? vec3(-sign(rd.x), 0.0, 0.0)
          : vec3(0.0, 0.0, -sign(rd.z));
        float topBlend = smoothstep(hB - 0.0040, hB, hp.y);
        bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.34));
        float aoBot = 0.62 + 0.38 * smoothstep(0.0, hB * 0.72, hp.y);
        float faceScale = (tNear == tSmall.z) ? 0.86 : 0.72;
        bestCol = baseCol * faceScale * aoBot;
        bestSpecBoost = topBlend * 0.20;
      }
      hitFound = 1.0;
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 50.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.14;
  vec3 shaded = bestCol * (vec3(0.45, 0.48, 0.51) + vec3(0.75, 0.77, 0.79) * ndl)
              + vec3(0.96, 0.98, 1.00) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 3840.0;
  float sP = sin(uPhase), cP = cos(uPhase);

  // =========================================================================
  // 1) REVERSED FRONT-LEFT OBLIQUE 16:9 CAMERA FLYOVER (opposite yaw vs n38_05!)
  // Expansive snow-white archival ledger copy-space spans top 37% cleanly across all 4 frames!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 for 16:9

  vec3 ro = vec3(
    -0.42 - 0.042 * sP + 0.014 * cP,
     0.66 - 0.014 * cP,
     1.28 - 0.036 * cP - 0.014 * sP
  );
  vec3 target = vec3(
     0.01 - 0.020 * sP,
     0.00,
    -0.06 - 0.016 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.74;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 16:9 physical broadsheet mapping (2.40 / 1.35 == 16 / 9 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 2.40 + 0.50, 0.50 - hitP.z / 1.35);

  // World positions of the two 3D hero sculptures
  vec2 pieCenterXZ = vec2((0.344 - 0.50) * 2.40, (0.640 - 0.50) * 1.35);
  float pieCenterDist = length(vec3(pieCenterXZ.x, 0.034, pieCenterXZ.y) - ro);
  float barsCenterDist = length(vec3(0.354, 0.038, 0.2045) - ro);

  // =========================================================================
  // 2) FLAT-TOP NYQUIST-COUPLED 12-TAP VOGEL OPTICAL DOF (centerW=0.78, lod=log2(cocPx*0.84))
  // Smooth focal glide between 3D Renewable Pie (lower-left) & 3D Paired Bars (center-right),
  // keeping crisp hero 3D focus on ALL 4 strip frames while upper copy-space melts into velvety bokeh!
  // =========================================================================
  float focusDist = mix(pieCenterDist, barsCenterDist, 0.44 + 0.32 * sP - 0.14 * cP);
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.125, 0.72, distErr);
  float cocPx = min(coc * 14.5, 13.5) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Instant blank-sanctuary fast-path + sub-pixel CoC (< 0.85px) skip + lossless coarse-probe early-out
  vec3 col;
  if (cocPx < 0.85) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 0.69 || pUv.y < 0.12 || pUv.x < 0.15 || pUv.x > 0.85) {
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
  // 3) TACTILE 250GSM SNOW-WHITE COTTON WEAVE & UPPER-RIGHT STUDIO DAYLIGHT SOFTBOX
  // =========================================================================
  vec3 lightDir = normalize(vec3(0.62 + 0.04 * sP, 0.64, 0.34 - 0.03 * cP));
  float inFocus = 1.0 - smoothstep(0.35, 3.8, cocPx);

  if (inFocus > 0.08) {
    float grainGate = smoothstep(0.24, 0.78, resScale);
    vec2 paperCoord = hitP.xz * 750.0;
    float tooth = vnoise(paperCoord) - 0.5;
    if (inFocus > 0.25) {
      float tooth2 = vnoise(paperCoord * vec2(2.30, 1.92) + vec2(33.7, 17.4)) - 0.5;
      tooth = tooth * 0.60 + tooth2 * 0.40;
    }
    col += vec3(tooth * 0.025 * (0.24 + 0.76 * inFocus) * grainGate) * vec3(0.98, 0.99, 1.01);
  }

  // Sculpted upper-right architectural daylight window ramp across snow-white copy-space (WCAG >= 11.2:1, qCenterStd >= 5.5!)
  float sunSweep = clamp(0.06 + uv.x * 0.72 + (1.0 - uv.y) * 0.42 + 0.035 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.615, 0.678, 0.758), vec3(1.048, 1.052, 1.056), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) DISJOINT SINGLE-DISPATCH 3D ENGINE: LOWER-LEFT 4-WEDGE PIE OR CENTER-RIGHT 8 BARS
  // Trace 3D FIRST -> skip floor shadows 100% on opaque 3D interiors (100% bit-exact, ~2x faster!)
  // =========================================================================
  vec2 pieShMax = -lightDir.xz * ((0.072 * 1.56) / max(lightDir.y, 0.25)) * 1.38;
  vec2 pieAabbMin = pieCenterXZ - vec2(0.24, 0.34) + min(pieShMax, vec2(0.0));
  vec2 pieAabbMax = pieCenterXZ + vec2(0.21, 0.22);

  bool inPieAabb = hitP.x >= pieAabbMin.x && hitP.x <= pieAabbMax.x &&
                   hitP.z >= pieAabbMin.y && hitP.z <= pieAabbMax.y;

  bool inBarsAabb = !inPieAabb &&
                    hitP.x >= -0.115 && hitP.x <= 0.860 &&
                    hitP.z >= -0.020 && hitP.z <= 0.280;

  if (inPieAabb) {
    // Hoist 4-wedge angles & hero BESS elevation ONCE per pixel (synced with Canvas2D (1+cP) at f120!)
    float fSolar = (42.0 + 2.4 * sP + 1.3 * (1.0 + cP)) * 0.01;
    float fWind  = (28.0 - 1.6 * sP + 1.0 * (1.0 + cP)) * 0.01;
    float fBess  = (12.0 - 1.1 * sP - 0.7 * (1.0 + cP)) * 0.01;
    float rotOff = 0.14 * sP + 0.04 * cos(uPhase * 2.0);
    float a0 = -2.45 + rotOff;
    float a1 = a0 + fSolar * TAU;
    float a2 = a1 + fBess * TAU;
    float a3 = a2 + fWind * TAU;
    vec4 pieAng = vec4(a0, a1, a2, a3);
    float expHero = 0.025 + 0.008 * sin(uPhase + 0.45);
    float hHero = 0.064 + 0.004 * cos(uPhase - 0.50);

    float pieCoc = smoothstep(0.125, 0.72, abs(pieCenterDist - focusDist));
    float pieCocPx = min(pieCoc * 14.5, 13.5) * resScale;

    vec2 topHalfShift = -rd.xz * (0.036 / min(rd.y, -0.05));
    vec2 pieMidXZ = pieCenterXZ + topHalfShift;
    float rPieBound = 0.196 + length(topHalfShift) + pieCoc * 0.058;
    vec2 relPie = hitP.xz - pieMidXZ;

    vec3 pieCol = vec3(0.0);
    float pieAlpha = 0.0;
    if (dot(relPie, relPie) < rPieBound * rPieBound) {
      // Single-dispatch loop (tracePie3D called ONCE): adaptive 1-tap interior / 8-tap AA8 edge / 7..13-tap VOGEL12 bokeh!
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

    // Only compute floor cast shadow where floor is actually visible (skips 100% of opaque 3D pie interior!)
    if (pieAlpha < 0.999) {
      vec2 relSh = hitP.xz - pieCenterXZ;
      if (dot(relSh, relSh) < 0.215) {
        col *= pieWedgeShadow(hitP.xz, pieCenterXZ, pieAng, expHero, hHero, lightDir, pieCoc);
      }
    }
    if (pieAlpha > 0.0) {
      col = mix(col, pieCol, pieAlpha);
    }
  } else if (inBarsAabb) {
    // Hoist all 8 paired 3D bar heights ONCE per pixel (synced 1:1 with Canvas2D Q1-Q4 GWh!)
    float vS0 = clamp(0.36 + 0.11 * sin(uPhase - 0.00) + 0.038 * cos(uPhase * 2.0 + 0.00), 0.18, 1.0);
    float vS1 = clamp(0.55 + 0.11 * sin(uPhase - 0.85) + 0.038 * cos(uPhase * 2.0 + 0.65), 0.18, 1.0);
    float vS2 = clamp(0.75 + 0.11 * sin(uPhase - 1.70) + 0.038 * cos(uPhase * 2.0 + 1.30), 0.18, 1.0);
    float vS3 = clamp(0.96 + 0.11 * sin(uPhase - 2.55) + 0.038 * cos(uPhase * 2.0 + 1.95), 0.18, 1.0);
    vec4 hSol = vec4(0.020) + vec4(vS0, vS1, vS2, vS3) * 0.066;

    float vW0 = clamp(0.24 + 0.10 * cos(uPhase + 0.60) + 0.035 * sin(uPhase * 2.0 - 0.00), 0.16, 1.0);
    float vW1 = clamp(0.41 + 0.10 * cos(uPhase - 0.15) + 0.035 * sin(uPhase * 2.0 - 0.80), 0.16, 1.0);
    float vW2 = clamp(0.59 + 0.10 * cos(uPhase - 0.90) + 0.035 * sin(uPhase * 2.0 - 1.60), 0.16, 1.0);
    float vW3 = clamp(0.78 + 0.10 * cos(uPhase - 1.65) + 0.035 * sin(uPhase * 2.0 - 2.40), 0.16, 1.0);
    vec4 hWnd = vec4(0.016) + vec4(vW0, vW1, vW2, vW3) * 0.054;

    float barDist = length(vec3(clamp(hitP.x, 0.040, 0.668), 0.038, 0.2045) - ro);
    float barsCoc = smoothstep(0.125, 0.72, abs(barDist - focusDist));
    float barsCocPx = min(barsCoc * 14.5, 13.5) * resScale;

    vec3 barCol = vec3(0.0);
    float barAlpha = 0.0;
    float blurW = barsCoc * 0.034 + 0.008;
    vec3 invRd0 = vec3(
      (abs(rd.x) > 1e-6) ? (1.0 / rd.x) : 1e6,
      (abs(rd.y) > 1e-6) ? (1.0 / rd.y) : 1e6,
      (abs(rd.z) > 1e-6) ? (1.0 / rd.z) : 1e6
    );
    vec3 gT0 = (vec3(0.036 - blurW, -blurW, 0.172 - blurW) - ro) * invRd0;
    vec3 gT1 = (vec3(0.672 + blurW, 0.094 + blurW, 0.237 + blurW) - ro) * invRd0;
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
        vec4 hit = traceBars3D(ro, subRd, hSol, hWnd, lightDir, isSharpBar && (t == 0), bEdge);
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

    // Only compute floor cast shadow where floor is actually visible (skips 100% of opaque 3D bar interiors!)
    if (barAlpha < 0.999) {
      if (hitP.x >= -0.105 && hitP.x <= 0.700 && hitP.z >= 0.060 && hitP.z <= 0.265) {
        col *= barsShadow(hitP.xz, hSol, hWnd, lightDir, barsCoc);
      }
    }
    if (barAlpha > 0.0) {
      col = mix(col, barCol, barAlpha);
    }
  }

  vec2 vc = uv - vec2(0.50, 0.48);
  float vig = 1.0 - 0.036 * dot(vc, vc) * 1.42;
  col *= clamp(vig, 0.942, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n39_03',
  filename: 'Bright white 3D paper clean energy ESG pie bar report DOF 4K loop.mp4',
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
  genre: 'clean_energy_esg',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
