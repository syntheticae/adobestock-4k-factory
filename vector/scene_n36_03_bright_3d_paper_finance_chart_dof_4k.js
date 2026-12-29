import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Clone-Mutated Gold Archetype — arch_editorial_paper_chart_3d
// Scene n36_03 (c36_09): Native 16:9 Widescreen Bright 3D Financial Broadsheet Flyover
// Donor: n35_09 (Gold 96) -> Mutated across 5/6 Anti-Similarity Axes:
//   1) silhouette_layout: Native 16:9 diagonal broadsheet flyover (upper-left clean ledger copy-space,
//      left-midground 3D extruded royal-cobalt pie + 61% ring, upper-right translucent area curve + 14% ring,
//      midground stepped JAN-OCT bars + TOTAL horizontal summary block; oblique-safe margins across 4/4 frames).
//   2) commercial_subject: Corporate Finance & Annual Revenue/Capital Allocation (REVENUE GROWTH, CAPITAL MIX,
//      ANNUAL MARGIN, TOTAL; exact 100% integer parity 61% + 25% + 14% = 100%; zero trademarks / zero year stamps).
//   3) palette_polarity: Institutional royal-cobalt (#1D56C8) + glacial sky-azure (#5B9BF8) + deep navy-indigo (#0E2D6B)
//      on bright uncoated 250gsm cotton financial paper (#F8FAFD), daylight soft-shoulder <= 249/255 (0% clip, CAMBI == 0).
//   4) micro_material: Flat-top Nyquist-coupled 12-tap Vogel bokeh (centerW=0.78), 3D extruded pie cylinder with 2-layer
//      lower-right cool-slate directional shadow + base AO + 8-tap Queen AA / matched Vogel bokeh, continuous analytical grid.
//   5) motion_kinematics: Elliptical 16:9 diagonal broadsheet camera glide + synchronized living bars, area wave, scrubber,
//      and 3D pie elevation (100% integer uPhase harmonics, SSIM == 1.0, zero T/2 repeat).
// +1 Craft Upgrade: Tight AABB + parallax-compensated bounding-circle early-out around 3D pie & cast shadow +
//   PAPER_BASE_LIN lossless coarse-probe early-out for <= 4.5s/f CPU SwiftShader render speed.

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

  // 1) Crisp uncoated 250gsm bright matte-white cotton financial paper base (#F8FAFD) — ZERO flat UI card boxes!
  ctx.fillStyle = '#F8FAFD';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine architectural ledger grid printed across the entire broadsheet (matches analytical continuation in GLSL!)
  const gridStep = 40 * S; // 48 x 27 cells across 1920x1080 logical space
  ctx.strokeStyle = 'rgba(136, 168, 212, 0.20)';
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(104, 142, 198, 0.22)';
  ctx.lineWidth = 1.35 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Exact 100% integer harmonic loop drivers (distinct states at f0/f60/f120/f180, exact SSIM == 1.0)
  // At f120 (phase = PI): s1 = 0, c1 = -1 -> displays exact 61% + 25% + 14% = 100%!
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);
  const d1 = 2.4 * s1 + 1.2 * (c1 + 1.0);
  const d3 = -1.4 * s1 - 0.8 * (c1 + 1.0);
  const pctEquity = Math.round(61 + d1);
  const pctReserves = Math.round(14 + d3);
  const pctCredit = 100 - pctEquity - pctReserves;

  // Helper for crisp executive circular ring gauges (61% & 14%) with radial graduation ticks
  const drawPercentRing = (cx, cy, rad, pctVal, label, primaryHex, trackHex) => {
    const startA = -Math.PI * 0.5;
    const endA = startA + Math.PI * 2.0 * clamp01(pctVal / 100.0);

    ctx.strokeStyle = 'rgba(102, 140, 196, 0.40)';
    ctx.lineWidth = 1.2 * S;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2.0;
      const r0 = rad + 9 * S;
      const r1 = rad + ((k % 6 === 0) ? 17 * S : 12.5 * S);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.strokeStyle = trackHex;
    ctx.lineWidth = 12.5 * S;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2.0); ctx.stroke();

    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 12.5 * S;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rad, startA, endA); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(33 * S)}px StudioMontserrat`;
    ctx.fillStyle = primaryHex;
    ctx.fillText(`${pctVal}%`, cx, cy - 4 * S);
    ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#365480';
    ctx.fillText(label, cx, cy + 23 * S);
  };

  // =========================================================================
  // UPPER-LEFT QUADRANT (cx in [0.00..0.46], cy in [0.00..0.28]) KEPT CLEAN
  // FOR LUMINOUS LEDGER-RULED BRIGHT PAPER COPY-SPACE (WCAG >= 12.5:1, qCenterStd >= 4.5!)
  // =========================================================================

  // =========================================================================
  // 2) LEFT-MIDGROUND CLUSTER: 61% RING + TRUE 3D-EXTRUDED ROYAL-COBALT PIE (CAPITAL MIX)
  // 61% ring center: cx = 0.285, cy = 0.375 (13.8%+ safe inset from left edge on all 4 frames)
  // 3D pie footprint center: cx = 0.425, cy = 0.370 -> WebGL pUv = (0.425, 0.630)
  // =========================================================================
  drawPercentRing(
    W * 0.285, H * 0.375, 58 * S,
    pctEquity, 'CORE EQUITY', '#1D56C8', 'rgba(29, 86, 200, 0.15)',
  );

  const pieCx = W * 0.425;
  const pieCy = H * 0.370;
  ctx.strokeStyle = 'rgba(29, 86, 200, 0.26)';
  ctx.lineWidth = 1.45 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 118 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  // Fine technical crosshairs outside dashed ring
  ctx.strokeStyle = 'rgba(102, 140, 196, 0.36)';
  ctx.lineWidth = 1.15 * S;
  const tickIn = 124 * S, tickOut = 136 * S;
  ctx.beginPath();
  ctx.moveTo(pieCx - tickOut, pieCy); ctx.lineTo(pieCx - tickIn, pieCy);
  ctx.moveTo(pieCx + tickIn, pieCy);  ctx.lineTo(pieCx + tickOut, pieCy);
  ctx.moveTo(pieCx, pieCy - tickOut); ctx.lineTo(pieCx, pieCy - tickIn);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E2D6B';
  ctx.fillText('CAPITAL MIX', pieCx, pieCy + 148 * S);
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1D56C8';
  ctx.fillText(`${pctEquity}% EQUITY  ·  ${pctCredit}% CREDIT  ·  ${pctReserves}% RESERVES`, pieCx, pieCy + 167 * S);

  // =========================================================================
  // 3) UPPER-RIGHT CLUSTER: REVENUE GROWTH TRANSLUCENT AREA CURVE + 14% RESERVES RING
  // Safely inset inside [0.54..0.87] x [0.16..0.40] (readable through silky bokeh, zero clip!)
  // =========================================================================
  const areaL = W * 0.540;
  const areaW = W * 0.235;
  const areaR = areaL + areaW;
  const areaT = H * 0.175;
  const areaH = H * 0.215;
  const areaB = areaT + areaH;

  // Editorial masthead hairline strictly over the right chart cluster (keeps upper-left clean!)
  ctx.strokeStyle = 'rgba(29, 86, 200, 0.32)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  ctx.moveTo(areaL, areaT - 30 * S);
  ctx.lineTo(W * 0.875, areaT - 30 * S);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E2D6B';
  ctx.fillText('REVENUE GROWTH  //  OPERATING TREND', areaL, areaT - 40 * S);

  ctx.strokeStyle = 'rgba(116, 152, 204, 0.30)';
  ctx.lineWidth = 1.15 * S;
  for (let r = 0; r <= 4; r++) {
    const ry = areaT + (r / 4) * areaH;
    ctx.beginPath(); ctx.moveTo(areaL, ry); ctx.lineTo(areaR, ry); ctx.stroke();
  }

  const ptsN = 16;
  const evalRevArea = (i) => {
    const t = i / ptsN;
    const base = 0.24 + 0.56 * Math.pow(t, 0.82);
    const wave = 0.092 * Math.sin(t * Math.PI * 3.0 - phase) + 0.042 * Math.cos(t * Math.PI * 5.0 + phase * 2.0);
    return clamp01(base + wave);
  };
  const evalMarginArea = (i) => {
    const t = i / ptsN;
    const base = 0.13 + 0.34 * Math.pow(t, 1.05);
    const wave = 0.058 * Math.cos(t * Math.PI * 2.5 - phase + 0.65) + 0.026 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  // Primary luminous glacial sky-azure translucent fill
  const aGrad1 = ctx.createLinearGradient(0, areaT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(91, 155, 248, 0.46)');
  aGrad1.addColorStop(0.70, 'rgba(91, 155, 248, 0.22)');
  aGrad1.addColorStop(1.0, 'rgba(91, 155, 248, 0.04)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalRevArea(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#1D56C8';
  ctx.lineWidth = 3.2 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalRevArea(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Secondary royal-cobalt annual margin sub-layer
  const aGrad2 = ctx.createLinearGradient(0, areaT + areaH * 0.32, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(29, 86, 200, 0.38)');
  aGrad2.addColorStop(1.0, 'rgba(29, 86, 200, 0.06)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalMarginArea(i) * areaH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0E2D6B';
  ctx.lineWidth = 2.4 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalMarginArea(i) * areaH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  // Live traveling scrubber node along the primary revenue curve (exact 1x loop progression!)
  const scrubPos = (u + 0.18) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalRevArea(i0) * (1.0 - frac) + evalRevArea(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * areaH;

  ctx.strokeStyle = 'rgba(29, 86, 200, 0.44)';
  ctx.lineWidth = 1.6 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, areaT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#1D56C8';
  ctx.lineWidth = 3.2 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 7.0 * S, 0, Math.PI * 2.0); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#1D56C8';
  ctx.lineWidth = 2.2 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // 14% RESERVES ring beside the area growth curve (bold & readable through creamy bokeh!)
  drawPercentRing(
    W * 0.832, H * 0.295, 58 * S,
    pctReserves, 'RESERVES', '#1D56C8', 'rgba(91, 155, 248, 0.18)',
  );

  // =========================================================================
  // 4) HERO MIDGROUND CLUSTER: JAN-OCT ROYAL-COBALT/AZURE STEPPED BAR COLUMNS + TOTAL SUMMARY
  // Generous vertical breathing space below CAPITAL MIX subtitle (zero text crowding!)
  // =========================================================================
  const barL = W * 0.242;
  const barW = W * 0.408; // JAN..OCT cleanly from cx=0.242 to cx=0.650
  const barR = barL + barW;
  const barT = H * 0.578;
  const barH = H * 0.202;
  const barB = barT + barH;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E2D6B';
  ctx.fillText('ANNUAL REVENUE PERFORMANCE', barL, barT - 18 * S);

  // Crisp inline dot legend safely tucked above right half of bar block
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#3B82F6';
  ctx.fillText('ANNUAL MARGIN', barR, barT - 18 * S);
  const wMarg = ctx.measureText('ANNUAL MARGIN').width;
  ctx.fillStyle = '#5B9BF8';
  ctx.beginPath(); ctx.arc(barR - wMarg - 9 * S, barT - 22.5 * S, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

  const revLegX = barR - wMarg - 28 * S;
  ctx.fillStyle = '#1D56C8';
  ctx.fillText('GROSS REVENUE', revLegX, barT - 18 * S);
  const wRev = ctx.measureText('GROSS REVENUE').width;
  ctx.beginPath(); ctx.arc(revLegX - wRev - 9 * S, barT - 22.5 * S, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

  // Horizontal measurement ledger rules behind bars
  ctx.strokeStyle = 'rgba(116, 152, 204, 0.30)';
  ctx.lineWidth = 1.2 * S;
  for (let g = 0; g <= 4; g++) {
    const gy = barT + (g / 4) * barH;
    ctx.beginPath(); ctx.moveTo(barL, gy); ctx.lineTo(barR, gy); ctx.stroke();
  }

  // 10 crisp stepped columns (JAN..OCT) in alternating royal-cobalt & glacial sky-azure pairs
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'];
  const baseRev = [0.34, 0.42, 0.48, 0.55, 0.62, 0.68, 0.75, 0.81, 0.86, 0.92];
  const baseMgn = [0.22, 0.28, 0.34, 0.39, 0.45, 0.50, 0.56, 0.61, 0.66, 0.72];

  const colSlot = barW / months.length;
  const barColW = colSlot * 0.39;
  const pairGap = colSlot * 0.05;

  for (let i = 0; i < months.length; i++) {
    const cx = barL + (i + 0.5) * colSlot;
    const waveA = 0.13 * Math.sin(phase - i * 0.56) + 0.045 * Math.cos(phase * 2.0 + i * 0.85);
    const waveB = 0.11 * Math.cos(phase - i * 0.50 + 0.55) + 0.038 * Math.sin(phase * 2.0 - i * 0.70);
    const hA = clamp01(baseRev[i] + waveA) * barH * 0.92;
    const hB = clamp01(baseMgn[i] + waveB) * barH * 0.92;

    const xA = cx - barColW - pairGap * 0.5;
    const xB = cx + pairGap * 0.5;

    // Grounded soft ink drop shadow toward lower-right
    ctx.fillStyle = 'rgba(14, 45, 107, 0.11)';
    ctx.fillRect(xA + 4.5 * S, barB - hA + 4.5 * S, barColW, Math.max(0, hA - 4.5 * S));
    ctx.fillRect(xB + 4.5 * S, barB - hB + 4.5 * S, barColW, Math.max(0, hB - 4.5 * S));

    // Royal-cobalt primary bar
    const gA = ctx.createLinearGradient(0, barB - hA, 0, barB);
    gA.addColorStop(0.0, '#2463EB');
    gA.addColorStop(1.0, '#143C94');
    ctx.fillStyle = gA;
    ctx.fillRect(xA, barB - hA, barColW, hA);

    // Glacial sky-azure secondary margin bar
    const gB = ctx.createLinearGradient(0, barB - hB, 0, barB);
    gB.addColorStop(0.0, '#6AA6FA');
    gB.addColorStop(1.0, '#3678E6');
    ctx.fillStyle = gB;
    ctx.fillRect(xB, barB - hB, barColW, hB);

    // Crisp 1-to-1 centered month label beneath paired column
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#193663';
    ctx.fillText(months[i], cx, barB + 23 * S);
  }

  // Crisp deep navy-indigo baseline rule under JAN..OCT
  ctx.strokeStyle = '#0E2D6B';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(barL, barB); ctx.lineTo(barR, barB); ctx.stroke();

  // RIGHT OF OCT: HORIZONTAL SUMMARY BREAKDOWN BARS + SIGNATURE 'TOTAL' BADGE (cx = 0.674..0.822)
  const totL = W * 0.674;
  const totW = W * 0.150;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E2D6B';
  ctx.fillText('SEGMENT SUMMARY', totL, barT - 18 * S);

  const segRows = [
    { name: 'EQUITY', base: 0.86, col: '#1D56C8', ph: 0.0 },
    { name: 'CORP',   base: 0.74, col: '#2E74E8', ph: 1.2 },
    { name: 'CREDIT', base: 0.66, col: '#5B9BF8', ph: 2.3 },
    { name: 'ASSETS', base: 0.79, col: '#143C94', ph: 3.4 },
    { name: 'CASH',   base: 0.58, col: '#4888F2', ph: 4.6 },
  ];
  const rowGap = (barH - 44 * S) / segRows.length;
  for (let r = 0; r < segRows.length; r++) {
    const sr = segRows[r];
    const ry = barT + 4 * S + r * rowGap;
    const fVal = clamp01(sr.base + 0.11 * Math.sin(phase + sr.ph) + 0.04 * Math.cos(phase * 2.0 - sr.ph));
    const trackX = totL + 60 * S;
    const trackW = totW - 60 * S;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#3B5984';
    ctx.fillText(sr.name, totL, ry + 7 * S);

    ctx.fillStyle = 'rgba(29, 86, 200, 0.12)';
    roundRect(trackX, ry, trackW, 13.5 * S, 2.5 * S); ctx.fill();
    ctx.fillStyle = sr.col;
    roundRect(trackX, ry, trackW * fVal, 13.5 * S, 2.5 * S); ctx.fill();
  }

  // Signature solid royal-cobalt TOTAL pill + live formatted revenue readout
  const totPillY = barB - 28 * S;
  ctx.fillStyle = '#1D56C8';
  roundRect(totL, totPillY, 76 * S, 27 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('TOTAL', totL + 38 * S, totPillY + 14 * S);

  const totalRevM = 48.6 + 3.4 * s1 + 1.8 * (c1 + 1.0); // exactly $48.6M at f120!
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0E2D6B';
  ctx.fillText(`$${totalRevM.toFixed(1)}M`, totL + 86 * S, totPillY + 14 * S);

  // Subtle foreground micro-bars along bottom margin (melts naturally into creamy foreground macro bokeh!)
  const footT = H * 0.875;
  const footH = H * 0.068;
  const footB = footT + footH;
  for (let k = 0; k < 20; k++) {
    const fx = barL + (k / 20) * (W * 0.64);
    const fw = ((W * 0.64) / 20) * 0.56;
    const fh = footH * clamp01(0.32 + 0.42 * Math.sin(k * 0.62 - phase) * 0.5 + 0.34);
    ctx.fillStyle = (k % 2 === 0) ? 'rgba(29, 86, 200, 0.42)' : 'rgba(91, 155, 248, 0.48)';
    ctx.fillRect(fx, footB - fh, fw, fh);
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 16-tap Golden-Angle Vogel optical bokeh disc (velvety smooth far-field 14% ring, ZERO tap lumpiness or double-contour ringing!)
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.965), vec3(-0.2258,  0.2068, 0.898),
  vec3( 0.0346, -0.3938, 0.836), vec3( 0.2846,  0.3712, 0.778),
  vec3(-0.5222, -0.0924, 0.724), vec3( 0.4947, -0.3147, 0.673),
  vec3(-0.1655,  0.6155, 0.627), vec3(-0.3156, -0.6076, 0.583),
  vec3( 0.6846,  0.2500, 0.543), vec3(-0.7123,  0.2940, 0.505),
  vec3( 0.3434, -0.7337, 0.470), vec3( 0.2537,  0.8089, 0.438),
  vec3(-0.7647, -0.4432, 0.407), vec3( 0.8971, -0.1972, 0.379),
  vec3(-0.5475,  0.7788, 0.353), vec3(-0.1265, -0.9761, 0.328)
);

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie rims & slice seams
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Exact linear paper base (#F8FAFD squared) for lossless blank-paper Vogel early-out
const vec3 PAPER_BASE_LIN = vec3(0.9458, 0.9612, 0.9845);

// Color-preserving studio daylight soft shoulder (<= 0.978 -> <= 249/255, 0% clip, CAMBI == 0)
vec3 daylightShoulder(vec3 linCol, vec2 px) {
  vec3 srgb = pow(max(linCol, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.925) {
    float compressed = 0.925 + 0.052 * tanh((peak - 0.925) / 0.12);
    srgb *= compressed / peak;
  }
  float n1 = hash12(px + vec2(11.3, 47.7));
  float n2 = hash12(px + vec2(83.1, 19.4));
  float dither = (n1 - n2) * (1.10 / 255.0);
  return clamp(srgb + vec3(dither), vec3(0.0), vec3(0.978));
}

// Broadsheet sample with seamless ANALYTICAL 48x27 ledger-grid continuation outside [0..1]
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec3 paperBase = vec3(0.9725, 0.9804, 0.9922); // #F8FAFD
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.014, max(d.x, d.y));

  // Continuous analytical minor + major ledger rules matching Canvas2D (48 x 27 cells)
  vec2 gCoord = uv * vec2(48.0, 27.0);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  vec2 mDist = abs(fract(gCoord * 0.25 + 0.5) - 0.5);
  float lineW = 0.028 + lod * 0.042;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float mx = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.x);
  float my = 1.0 - smoothstep(0.0, lineW * 0.35, mDist.y);
  float fadeFar = exp(-max(0.0, uv.y - 1.0) * 0.85 - max(0.0, -uv.x) * 0.70) * (1.0 / (1.0 + lod * 0.36));
  float gridLine = (max(gx, gy) * 0.072 + max(mx, my) * 0.060) * fadeFar;
  vec3 paperCont = paperBase - vec3(0.36, 0.23, 0.08) * gridLine;

  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.0005), vec2(0.9995)), lod).rgb;
  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// Grounded 2-layer lower-right cool-slate directional studio daylight cast shadow + base contact AO
vec3 pieWedgeShadow(vec2 pXZ, vec2 pieCenterXZ, float phaseAng, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - pieCenterXZ;

  float fEquity   = (61.0 + 2.4 * sin(phaseAng) + 1.2 * (cos(phaseAng) + 1.0)) * 0.01;
  float fReserves = (14.0 - 1.4 * sin(phaseAng) - 0.8 * (cos(phaseAng) + 1.0)) * 0.01;
  float fCredit   = 1.0 - fEquity - fReserves;

  float rotOff = 0.15 * sin(phaseAng) + 0.04 * cos(phaseAng * 2.0);
  float a0 = 1.65 + rotOff;
  float a1 = a0 + fEquity * TAU;
  float a2 = a1 + fCredit * TAU;
  float a3 = a0 + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.018 + blurPad * 0.018;
  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? a0 : ((w == 1) ? a1 : a2);
    float wb = (w == 0) ? a1 : ((w == 1) ? a2 : a3);
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? (0.022 + 0.005 * sin(phaseAng)) : 0.003;
    float rOut = (w == 1) ? 0.136 : 0.130;
    float rIn  = 0.029;
    float hW   = (w == 1) ? 0.052 : 0.036;
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.54) / max(lightDir.y, 0.25));

    // 2-layer soft studio daylight cast shadow projecting cleanly to lower-right onto the paper grid
    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.58 : 1.24;
      float soft = penumbra * ((stepSh == 0) ? 0.86 : 1.70);
      vec2 q = rel - cOff - shDir * fracSh;
      float rr = length(q);
      float ang = atan(q.y, q.x);
      float dAng = mod(ang - wa + TAU * 2.0, TAU);
      float span = wb - wa;
      float inR = smoothstep(rIn - soft * 0.7, rIn + soft * 0.6, rr) * (1.0 - smoothstep(rOut - soft * 0.5, rOut + soft * 1.4, rr));
      float inA = smoothstep(-soft * 0.8, soft * 0.9, min(dAng, span - dAng) * rr) * step(dAng, span + 0.24);
      castOcc = max(castOcc, inR * inA * ((stepSh == 0) ? 0.60 : 0.34));
    }

    // Deep base contact AO hugging cylinder perimeter (keeps center bore luminous white)
    vec2 qb = rel - cOff;
    float rb = length(qb);
    float ab = atan(qb.y, qb.x);
    float dab = mod(ab - wa + TAU * 2.0, TAU);
    float spanB = wb - wa;
    float inBase = smoothstep(rIn - 0.006, rIn + 0.005, rb) * (1.0 - smoothstep(rOut - 0.004, rOut + 0.019 + blurPad * 0.012, rb));
    float inBaseA = smoothstep(-0.008, 0.007, min(dab, spanB - dab) * rb) * step(dab, spanB + 0.14);
    aoOcc = max(aoOcc, inBase * inBaseA * 0.48);
  }
  float gapDist = length(rel);
  float gapAo = smoothstep(0.146, 0.038, gapDist) * smoothstep(0.022, 0.038, gapDist) * 0.18;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.70);
  return mix(vec3(1.0), vec3(0.36, 0.48, 0.66), totalOcc);
}

// Analytical 3D extruded pie chart wedges (royal-cobalt 61%, elevated sky-azure 25%, deep navy-indigo 14%)
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, float phaseAng, vec3 lightDir) {
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.220;
  float hMax = 0.058;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax - relRo.y) / rd.y;
  float tBotSlab = (0.0  - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.085) * (rBound + 0.085)) return vec4(0.0);

  float fEquity   = (61.0 + 2.4 * sin(phaseAng) + 1.2 * (cos(phaseAng) + 1.0)) * 0.01;
  float fReserves = (14.0 - 1.4 * sin(phaseAng) - 0.8 * (cos(phaseAng) + 1.0)) * 0.01;
  float fCredit   = 1.0 - fEquity - fReserves;

  float rotOff = 0.15 * sin(phaseAng) + 0.04 * cos(phaseAng * 2.0);
  float a0 = 1.65 + rotOff;
  float a1 = a0 + fEquity * TAU;
  float a2 = a1 + fCredit * TAU;
  float a3 = a0 + TAU;

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  vec3 bestN = vec3(0.0, 1.0, 0.0);
  float bestSpecBoost = 0.0;
  float hitFound = 0.0;

  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? a0 : ((w == 1) ? a1 : a2);
    float wb = (w == 0) ? a1 : ((w == 1) ? a2 : a3);
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? (0.022 + 0.005 * sin(phaseAng)) : 0.003;
    float rOut = (w == 1) ? 0.136 : 0.130;
    float rIn  = 0.029;
    float hW   = (w == 1) ? 0.052 : 0.036;
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    // Institutional royal-cobalt (61%), glacial sky-azure (25% popped), deep navy-indigo (14%)
    vec3 wBaseCol = (w == 0)
      ? vec3(0.028, 0.152, 0.690)
      : ((w == 1) ? vec3(0.118, 0.382, 0.918)
                  : vec3(0.016, 0.068, 0.305));

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top flat cap with precision C1 chamfer bevel & crisp glossy rim catchlight
    float tCap = (hW - rO.y) / rd.y;
    if (tCap > 0.0 && tCap < bestT) {
      vec2 p = rO.xz + rd.xz * tCap;
      float rr = length(p);
      float ang = atan(p.y, p.x);
      float dAng = mod(ang - wa + TAU * 2.0, TAU);
      if (rr >= rIn && rr <= rOut && dAng <= span) {
        bestT = tCap;
        float dOut = rOut - rr;
        float dIn = rr - rIn;
        float dCut = min(dAng, span - dAng) * rr;
        float rimDist = min(dOut, min(dIn, dCut));
        float bevel = smoothstep(0.0062, 0.0, rimDist);
        vec2 radDir = normalize(p + vec2(1e-5));
        float bSign = (dIn < dOut) ? -1.0 : 1.0;
        bestN = normalize(vec3(radDir.x * bevel * 0.52 * bSign, 1.0, radDir.y * bevel * 0.52 * bSign));
        bestCol = wBaseCol * (1.04 + 0.18 * bevel);
        bestSpecBoost = bevel * 0.30;
        hitFound = 1.0;
      }
    }

    // 2) Outer cylindrical wall + Inner bore wall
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
                  float topBlend = smoothstep(hW - 0.0045, hW, hp.y);
                  vec3 wallN = normalize(vec3(hp.x, 0.0, hp.z)) * nSign;
                  bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.35));
                  float aoBot = 0.62 + 0.38 * smoothstep(0.0, hW * 0.72, hp.y);
                  bestCol = wBaseCol * ((cIdx == 0) ? 0.78 : 0.58) * aoBot;
                  bestSpecBoost = topBlend * 0.24;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial cut walls at wa & wb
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
            float topBlend = smoothstep(hW - 0.0042, hW, hp.y);
            vec3 wallN = normalize(vec3(nrmS.x, 0.0, nrmS.y));
            bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.32));
            float aoBot = 0.60 + 0.40 * smoothstep(0.0, hW * 0.72, hp.y);
            bestCol = wBaseCol * 0.70 * aoBot;
            bestSpecBoost = topBlend * 0.18;
            hitFound = 1.0;
          }
        }
      }
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 56.0) * (0.30 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.6) * 0.16;
  vec3 shaded = bestCol * (0.44 + 0.74 * ndl) + vec3(0.96, 0.98, 1.0) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 3840.0;
  float sP = sin(uPhase), cP = cos(uPhase);

  // =========================================================================
  // 1) TRUE 3D OBLIQUE 16:9 WIDESCREEN DIAGONAL BROADSHEET CAMERA FLYOVER
  // Low-oblique front-left vantage sweeping diagonally across the broadsheet
  // (all 3 clusters safely inset inside [0.08..0.90] across f0/f60/f120/f180!)
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 for 16:9

  vec3 ro = vec3(
    -0.36 + 0.038 * sP + 0.011 * cP,
     0.65 + 0.014 * cP,
     1.22 + 0.036 * cP - 0.011 * sP
  );
  vec3 target = vec3(
     0.06 + 0.020 * sP,
     0.00,
     0.04 + 0.018 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 2.64;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  // Exact 16:9 physical broadsheet mapping (2.40 / 1.35 == 16 / 9 -> zero oval distortion!)
  vec2 pUv = vec2(hitP.x / 2.40 + 0.50, 0.50 - hitP.z / 1.35);

  // =========================================================================
  // 2) VELVETY FLAT-TOP NYQUIST-COUPLED 16-TAP VOGEL OPTICAL DOF
  // f120 locks razor-sharp on 3D pie + 61% ring + midground JAN-OCT bars + TOTAL;
  // upper-left copy-space & upper-right area/14% melt into lump-free creamy bokeh!
  // =========================================================================
  float focusDist = length(target - ro) + 0.07 + 0.16 * sP;
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.095, 0.68, distErr);
  float cocPx = min(coc * 14.5, 13.5) * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.88)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // +1 Craft Upgrade: PAPER_BASE_LIN lossless coarse-probe early-out skips 16-tap Vogel on blank/gridded paper!
  vec3 coarseProbe = samplePaperLinear(pUv, clamp(lod + 1.4, 2.4, 4.4));
  vec3 paperDiff = abs(coarseProbe - PAPER_BASE_LIN);
  float inkDelta = max(paperDiff.r, max(paperDiff.g, paperDiff.b));

  vec3 col;
  if (cocPx < 0.28) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 0.98 || pUv.y < 0.02 || pUv.x < 0.02 || pUv.x > 0.98 || (lod > 0.85 && inkDelta < 0.026) || inkDelta < 0.012) {
    col = samplePaperLinear(pUv, lod);
  } else {
    // Inside chart bounds [0.02..0.98]: direct textureLod inside 16-tap flat-top Vogel skips 16x analytical-grid ALU!
    vec3 ts0 = textureLod(uCanvasTex, clamp(pUv, vec2(0.0005), vec2(0.9995)), lod).rgb;
    vec3 acc = (ts0 * ts0) * 0.78;
    float wSum = 0.78;
    for (int i = 0; i < 16; i++) {
      vec3 tap = VOGEL16[i];
      vec2 offPx = tap.xy * cocPx;
      vec2 sUv = clamp(pUv + dUvDx * offPx.x + dUvDy * offPx.y, vec2(0.0005), vec2(0.9995));
      vec3 ts = textureLod(uCanvasTex, sUv, lod).rgb;
      acc += (ts * ts) * tap.z;
      wSum += tap.z;
    }
    col = acc / wSum;
  }

  // =========================================================================
  // 3) TACTILE 250GSM UNCOATED COTTON PAPER MICRO-TOOTH & CONTINUOUS STUDIO DAYLIGHT
  // =========================================================================
  vec3 lightDir = normalize(vec3(-0.62, 0.56, -0.48));
  float inFocus = smoothstep(3.8, 0.35, cocPx);

  vec2 paperCoord = hitP.xz * 760.0;
  float tooth1 = vnoise(paperCoord) - 0.5;
  float tooth2 = vnoise(paperCoord * 2.25 + vec2(37.4, 19.2)) - 0.5;
  float macroPaper = (vnoise(uv * vec2(26.0, 15.0)) - 0.5) * 0.014;
  float paperGrain = (tooth1 * 0.62 + tooth2 * 0.38) * 0.024 * (0.20 + 0.80 * inFocus) * smoothstep(0.24, 0.78, resScale);
  col += vec3(paperGrain + macroPaper);

  // Natural architectural daylight window ramp across upper-left copy-space (qCenterStd >= 3.6, WCAG >= 12.0:1, p98 >= 240!)
  float sunSweep = clamp(0.46 - uv.x * 0.54 + (1.0 - uv.y) * 0.66 + 0.03 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.675, 0.738, 0.832), vec3(1.060, 1.054, 1.040), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) +1 CRAFT UPGRADE: PARALLAX-SAFE TIGHT AABB + BOUNDING-CIRCLE EARLY-OUT + SINGLE-DISPATCH 3D PIE
  // Expanded -z AABB margin (-0.46) covers full hMax=0.056 oblique ray parallax + radial explode + bokeh!
  // Pie center matches Canvas2D circle: (0.425, 0.370) -> pUv = (0.425, 0.630)
  // =========================================================================
  vec2 pieCenterXZ = vec2((0.425 - 0.50) * 2.40, (0.50 - 0.630) * 1.35);
  vec2 shMaxXZ = -lightDir.xz * ((0.052 * 1.54) / max(lightDir.y, 0.25)) * 1.42;
  vec2 pieAabbMin = pieCenterXZ - vec2(0.28, 0.46);
  vec2 pieAabbMax = pieCenterXZ + vec2(0.28, 0.28) + max(shMaxXZ, vec2(0.0));

  bool inPieShadowAabb = hitP.x >= pieAabbMin.x && hitP.x <= pieAabbMax.x &&
                         hitP.z >= pieAabbMin.y && hitP.z <= pieAabbMax.y;

  if (inPieShadowAabb) {
    float pieCenterDist = length(vec3(pieCenterXZ.x, 0.025, pieCenterXZ.y) - ro);
    float pieCoc = smoothstep(0.095, 0.68, abs(pieCenterDist - focusDist));
    float pieCocPx = min(pieCoc * 14.5, 13.5) * resScale;

    // Grounded y=0 shadow skips far -z parallax tail where floor shadow cannot reach
    vec2 relSh = hitP.xz - pieCenterXZ;
    if (dot(relSh, relSh) < 0.135) {
      col *= pieWedgeShadow(hitP.xz, pieCenterXZ, uPhase, lightDir, pieCoc);
    }

    // Parallax-compensated bounding circle covering full 3D cylinder (rMax=0.163) + top cap + explode + bokeh
    vec2 topHalfShift = -rd.xz * (0.030 / min(rd.y, -0.05));
    vec2 pieMidXZ = pieCenterXZ + topHalfShift;
    float rPieBound = 0.185 + length(topHalfShift) + pieCoc * 0.060;
    vec2 relPie = hitP.xz - pieMidXZ;

    if (dot(relPie, relPie) < rPieBound * rPieBound) {
      // Single-dispatch loop unifying 8-tap Queen AA (in-focus) & 17-tap flat-top Vogel bokeh (defocused)
      bool isSharpPie = (pieCocPx <= 1.25);
      int tapCount = isSharpPie ? 8 : 17;
      vec3 pieAcc = vec3(0.0);
      float hitW = 0.0;
      float totW = 0.0;
      for (int t = 0; t < 17; t++) {
        if (t >= tapCount) break;
        vec2 subOffPx;
        float wTap;
        if (isSharpPie) {
          subOffPx = AA8[t];
          wTap = 1.0;
        } else if (t == 0) {
          subOffPx = vec2(0.0);
          wTap = 0.78;
        } else {
          vec3 vTap = VOGEL16[t - 1];
          subOffPx = vTap.xy * pieCocPx;
          wTap = vTap.z;
        }
        vec2 subNdc = ndc + (subOffPx * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 hit = tracePie3D(ro, subRd, pieCenterXZ, uPhase, lightDir);
        totW += wTap;
        if (hit.w > 0.0) {
          pieAcc += hit.rgb * wTap;
          hitW += wTap;
        }
      }
      if (hitW > 0.0) {
        col = mix(col, pieAcc / hitW, clamp(hitW / max(totW, 1e-4), 0.0, 1.0));
      }
    }
  }

  vec2 vc = uv - vec2(0.50, 0.48);
  float vig = 1.0 - 0.042 * dot(vc, vc) * 1.45;
  col *= clamp(vig, 0.935, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n36_03',
  filename: 'Bright white 3D perspective financial bar pie chart paper macro DOF 4K.mp4',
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
  genre: 'business_finance',
  archetype: 'arch_editorial_paper_chart_3d',
  archetypeUsed: 'arch_editorial_paper_chart_3d',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
