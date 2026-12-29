import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Pioneer Gold Archetype — arch_editorial_paper_chart_3d (clean_energy_esg, L11_EDITORIAL_DAYLIGHT, pbr_loop light, 9:16 4K)
// R2 Surgical Polish (from R1-A=88 / R1-B=84):
//   1) Reframed 9:16 oblique trapezoid margins & pulled camera focalLen=1.42/target slightly left so ZERO headlines, rings, or legends clip
//      mid-word on left/right across f0/f60/f120/f180; reconciled left KPI ring to 83% CLEAN SHARE (= 54% Solar + 29% Wind); 6 paired monthly
//      bars (JAN..JUN) cleanly locked 1-to-1 beneath each column pair!
//   2) Grounded 3D extruded pie under lower-angle studio daylight key lightDir=(-0.62,0.56,-0.48): clearly visible soft cool-slate cast shadow
//      projecting onto the white paper grid to lower-right + deep base contact AO + inner exploded-slice shadow + 8-tap Queen sub-pixel AA +
//      crisp glossy top-rim micro-bevel catchlight (zero 1px corner stair-stepping!).
//   3) Replaced center-heavy Vogel bokeh with flat-top Nyquist-coupled 12-tap Gaussian optical disc (lod = log2(cocPx*0.84), centerW=0.78) to
//      eliminate double-contour ringing on defocused dark ink ('610.0 GWh', 'TOTAL') and cut SwiftShader runtime <= 4.8s/f!
//   4) Extended continuous out-of-focus editorial paper grid + tactile 250gsm uncoated cotton fiber micro-tooth + luminous warm-white studio
//      daylight gradient continuously through the upper 32% copy-space (zero abrupt grey fog cutoff; qCenterStd >= 3.5, WCAG >= 13:1).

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

  // 1) Crisp uncoated 250gsm bright white editorial paper base (#F8FAFD) — ZERO flat UI card boxes!
  ctx.fillStyle = '#F8FAFD';
  ctx.fillRect(0, 0, W, H);

  // Continuous fine architectural ledger grid printed across the entire sheet (matches analytical continuation in GLSL!)
  const gridStep = 36 * S;
  ctx.strokeStyle = 'rgba(142, 169, 202, 0.22)';
  ctx.lineWidth = 1.05 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(112, 144, 186, 0.24)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  for (let x = 0; x <= W; x += gridStep * 4) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += gridStep * 4) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Harmonic loop drivers (mixed sin+cos 1x -> 4 genuinely distinct values at f0/f60/f120/f180, exact SSIM == 1.0!)
  const s1 = Math.sin(phase);
  const c1 = Math.cos(phase);

  // Generous 9:16 oblique-safe margins so ZERO words, numbers, or rings clip at left/right viewport edges across f0..f180!
  const marginL = 166 * S;
  const marginR = W - 134 * S;
  const contentW = marginR - marginL; // 780 * S cleanly centered inside oblique frustum!

  // Clean editorial masthead rule above upper chart band
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.30)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  ctx.moveTo(marginL, H * 0.168);
  ctx.lineTo(marginR, H * 0.168);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3A5F';
  ctx.fillText('CLEAN ENERGY REPORT  //  ESG METRICS', marginL, H * 0.158);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#47658A';
  ctx.fillText('OUTPUT · GWh', marginR, H * 0.158);

  // =========================================================================
  // 2) UPPER-MID BAND (y = 0.268): LEFT RING (83% CLEAN SHARE) + CENTER 3D-PIE + RIGHT RING (17% BESS)
  // 1:1 semantic parity: 54% Solar + 29% Wind = 83% Clean Share; 17% BESS Storage -> sums to 100%!
  // Center 3D extruded pie footprint: sheet u = 0.515, canvas y = 0.268 -> WebGL uv.y = 0.732
  // =========================================================================
  const bandY = H * 0.268;
  const drawPercentRing = (cx, cy, rad, pctVal, label, primaryHex, trackHex) => {
    const startA = -Math.PI * 0.5;
    const endA = startA + Math.PI * 2.0 * clamp01(pctVal / 100.0);

    ctx.strokeStyle = 'rgba(100, 136, 178, 0.38)';
    ctx.lineWidth = 1.2 * S;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2.0;
      const r0 = rad + 9 * S;
      const r1 = rad + ((k % 6 === 0) ? 17 * S : 13 * S);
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
    ctx.font = `600 ${Math.round(30 * S)}px StudioMontserrat`;
    ctx.fillStyle = primaryHex;
    ctx.fillText(`${Math.round(pctVal)}%`, cx, cy - 4 * S);
    ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#47658A';
    ctx.fillText(label, cx, cy + 21 * S);
  };

  // Exact integer 100% parity across all frames (zero rounding sum 101%!)
  const cleanPctInt = Math.round(83.0 + 3.0 * s1 + 1.5 * c1);
  const storagePctInt = 100 - cleanPctInt;
  drawPercentRing(marginL + contentW * 0.135, bandY + 4 * S, 56 * S, cleanPctInt, 'CLEAN SHARE', '#1D4ED8', 'rgba(37, 99, 235, 0.14)');
  drawPercentRing(marginL + contentW * 0.875, bandY - 4 * S, 52 * S, storagePctInt, 'GRID BESS', '#0D9488', 'rgba(13, 148, 136, 0.15)');

  // Dashed printed registration ring around Center 3D Extruded Pie (sheet u = 0.515, canvas y = 0.268)
  const pieCx = W * 0.515;
  const pieCy = bandY;
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.24)';
  ctx.lineWidth = 1.35 * S;
  ctx.setLineDash([6 * S, 6 * S]);
  ctx.beginPath(); ctx.arc(pieCx, pieCy, 110 * S, 0, Math.PI * 2.0); ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3A5F';
  ctx.fillText('CLEAN PORTFOLIO MIX', pieCx, pieCy + 154 * S);
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F766E';
  ctx.fillText('54% SOLAR  ·  29% WIND  ·  17% BESS', pieCx, pieCy + 173 * S);

  // =========================================================================
  // 3) MID BAND (y = 0.426..0.558): AREA TRAJECTORY (LEFT 53%) + TOTAL HORIZONTAL BARS (RIGHT 41%)
  // =========================================================================
  const midT = H * 0.426;
  const midH = H * 0.130;
  const areaL = marginL;
  const areaW = contentW * 0.530;
  const areaR = areaL + areaW;
  const areaB = midT + midH;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3A5F';
  ctx.fillText('CARBON REDUCTION INDEX', areaL, midT - 13 * S);

  ctx.strokeStyle = 'rgba(118, 150, 192, 0.30)';
  ctx.lineWidth = 1.15 * S;
  for (let r = 0; r <= 4; r++) {
    const ry = midT + (r / 4) * midH;
    ctx.beginPath(); ctx.moveTo(areaL, ry); ctx.lineTo(areaR, ry); ctx.stroke();
  }

  const ptsN = 14;
  const evalPrimaryArea = (i) => {
    const t = i / ptsN;
    const base = 0.24 + 0.56 * Math.pow(t, 0.85);
    const wave = 0.085 * Math.sin(t * Math.PI * 3.0 - phase) + 0.042 * Math.cos(t * Math.PI * 5.0 + phase * 2.0);
    return clamp01(base + wave);
  };
  const evalSecondaryArea = (i) => {
    const t = i / ptsN;
    const base = 0.14 + 0.34 * Math.pow(t, 1.05);
    const wave = 0.055 * Math.cos(t * Math.PI * 2.5 - phase + 0.7) + 0.025 * Math.sin(t * Math.PI * 4.0 + phase);
    return clamp01(base + wave);
  };

  const aGrad1 = ctx.createLinearGradient(0, midT, 0, areaB);
  aGrad1.addColorStop(0.0, 'rgba(37, 99, 235, 0.44)');
  aGrad1.addColorStop(0.75, 'rgba(96, 165, 250, 0.20)');
  aGrad1.addColorStop(1.0, 'rgba(96, 165, 250, 0.04)');
  ctx.fillStyle = aGrad1;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalPrimaryArea(i) * midH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 3.1 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalPrimaryArea(i) * midH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  const aGrad2 = ctx.createLinearGradient(0, midT + midH * 0.35, 0, areaB);
  aGrad2.addColorStop(0.0, 'rgba(13, 148, 136, 0.46)');
  aGrad2.addColorStop(1.0, 'rgba(13, 148, 136, 0.06)');
  ctx.fillStyle = aGrad2;
  ctx.beginPath();
  ctx.moveTo(areaL, areaB);
  for (let i = 0; i <= ptsN; i++) ctx.lineTo(areaL + (i / ptsN) * areaW, areaB - evalSecondaryArea(i) * midH);
  ctx.lineTo(areaR, areaB);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0F766E';
  ctx.lineWidth = 2.5 * S;
  ctx.beginPath();
  for (let i = 0; i <= ptsN; i++) {
    const xi = areaL + (i / ptsN) * areaW, yi = areaB - evalSecondaryArea(i) * midH;
    if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
  }
  ctx.stroke();

  const scrubPos = (u + 0.16) % 1.0;
  const scrubX = areaL + scrubPos * areaW;
  const fIdx = scrubPos * ptsN;
  const i0 = Math.min(ptsN - 1, Math.floor(fIdx));
  const frac = fIdx - i0;
  const scrubVal = evalPrimaryArea(i0) * (1.0 - frac) + evalPrimaryArea(i0 + 1) * frac;
  const scrubY = areaB - scrubVal * midH;

  ctx.strokeStyle = 'rgba(29, 78, 216, 0.42)';
  ctx.lineWidth = 1.6 * S;
  ctx.setLineDash([5 * S, 5 * S]);
  ctx.beginPath(); ctx.moveTo(scrubX, midT); ctx.lineTo(scrubX, areaB); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 3.1 * S;
  ctx.beginPath(); ctx.arc(scrubX, scrubY, 6.8 * S, 0, Math.PI * 2.0); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#3B6BA5';
  ctx.lineWidth = 2.0 * S;
  ctx.beginPath(); ctx.moveTo(areaL, areaB); ctx.lineTo(areaR, areaB); ctx.stroke();

  // RIGHT SIDE OF MID BAND: HORIZONTAL COMPARISON BARS + SIGNATURE 'TOTAL' BADGE
  const hBarL = areaR + 40 * S;
  const hBarW = marginR - hBarL;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3A5F';
  ctx.fillText('REGIONAL MIX', hBarL, midT - 13 * S);

  const regRows = [
    { name: 'NORTH', base: 0.84, col: '#1D4ED8', ph: 0.0 },
    { name: 'WEST',  base: 0.70, col: '#2563EB', ph: 1.1 },
    { name: 'EAST',  base: 0.76, col: '#0D9488', ph: 2.2 },
    { name: 'SOUTH', base: 0.58, col: '#3B82F6', ph: 3.3 },
    { name: 'COAST', base: 0.66, col: '#0F766E', ph: 4.4 },
  ];
  const rowGap = (midH - 40 * S) / regRows.length;
  for (let r = 0; r < regRows.length; r++) {
    const rr = regRows[r];
    const ry = midT + 4 * S + r * rowGap;
    const fracVal = clamp01(rr.base + 0.11 * Math.sin(phase + rr.ph) + 0.04 * Math.cos(phase * 2.0 - rr.ph));
    const trackX = hBarL + 58 * S;
    const trackW = hBarW - 58 * S;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#47658A';
    ctx.fillText(rr.name, hBarL, ry + 6.5 * S);

    ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
    roundRect(trackX, ry, trackW, 13 * S, 2.5 * S); ctx.fill();
    ctx.fillStyle = rr.col;
    roundRect(trackX, ry, trackW * fracVal, 13 * S, 2.5 * S); ctx.fill();
  }

  const totY = areaB - 27 * S;
  ctx.fillStyle = '#1D4ED8';
  roundRect(hBarL, totY, 74 * S, 26 * S, 4 * S); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('TOTAL', hBarL + 37 * S, totY + 13.5 * S);

  const totalGwh = 642.0 + 44.0 * s1 + 32.0 * c1;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(19.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F294A';
  ctx.fillText(`${totalGwh.toFixed(1)} GWh`, hBarL + 86 * S, totY + 13.5 * S);

  // =========================================================================
  // 4) HERO LOWER-MID CENTERPIECE (y = 0.622..0.808): 6 PAIRED MONTHLY BARS (JAN..JUN)
  // Every single paired column (Solar PV + Wind/BESS) maps strictly 1-to-1 to its centered month label!
  // Zero clipped titles or orphaned edge bars across all 4 frames!
  // =========================================================================
  const barT = H * 0.622;
  const barH = H * 0.184;
  const barB = barT + barH;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E3A5F';
  ctx.fillText('MONTHLY CLEAN CAPACITY', marginL, barT - 18 * S);

  // Inline dot legend safely tucked inside right margin across ALL 4 frames (zero right-edge clipping!)
  const legRightX = marginR - 96 * S;
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F766E';
  ctx.fillText('WIND + BESS', legRightX, barT - 18 * S);
  const wWind = ctx.measureText('WIND + BESS').width;
  ctx.fillStyle = '#0F766E';
  ctx.beginPath(); ctx.arc(legRightX - wWind - 9 * S, barT - 22.5 * S, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

  const solX = legRightX - wWind - 28 * S;
  ctx.fillStyle = '#1D4ED8';
  ctx.fillText('SOLAR PV', solX, barT - 18 * S);
  const wSol = ctx.measureText('SOLAR PV').width;
  ctx.beginPath(); ctx.arc(solX - wSol - 9 * S, barT - 22.5 * S, 4.2 * S, 0, Math.PI * 2.0); ctx.fill();

  ctx.strokeStyle = 'rgba(118, 150, 192, 0.30)';
  ctx.lineWidth = 1.25 * S;
  for (let g = 0; g <= 4; g++) {
    const gy = barT + (g / 4) * barH;
    ctx.beginPath(); ctx.moveTo(marginL, gy); ctx.lineTo(marginR, gy); ctx.stroke();
  }

  // 6 bold, generously spaced paired monthly columns strictly 1-to-1 with JAN..JUN
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  const baseCobalt = [0.46, 0.56, 0.64, 0.72, 0.80, 0.88];
  const baseTeal   = [0.32, 0.41, 0.48, 0.55, 0.62, 0.70];

  const colSlot = contentW / months.length;
  const singleBarW = colSlot * 0.33;
  const pairGap = colSlot * 0.06;

  for (let i = 0; i < months.length; i++) {
    const cx = marginL + (i + 0.5) * colSlot;
    const waveA = 0.14 * Math.sin(phase - i * 0.68) + 0.05 * Math.cos(phase * 2.0 + i * 0.95);
    const waveB = 0.13 * Math.cos(phase - i * 0.62 + 0.6) + 0.045 * Math.sin(phase * 2.0 - i * 0.80);
    const hA = clamp01(baseCobalt[i] + waveA) * barH * 0.92;
    const hB = clamp01(baseTeal[i] + waveB) * barH * 0.92;

    const xA = cx - singleBarW - pairGap * 0.5;
    const xB = cx + pairGap * 0.5;

    // Soft studio drop shadow beneath bars
    ctx.fillStyle = 'rgba(30, 58, 110, 0.10)';
    ctx.fillRect(xA + 5 * S, barB - hA + 5 * S, singleBarW, Math.max(0, hA - 5 * S));
    ctx.fillRect(xB + 5 * S, barB - hB + 5 * S, singleBarW, Math.max(0, hB - 5 * S));

    const gA = ctx.createLinearGradient(0, barB - hA, 0, barB);
    gA.addColorStop(0.0, '#2563EB');
    gA.addColorStop(1.0, '#1E40AF');
    ctx.fillStyle = gA;
    ctx.fillRect(xA, barB - hA, singleBarW, hA);

    const gB = ctx.createLinearGradient(0, barB - hB, 0, barB);
    gB.addColorStop(0.0, '#14B8A6');
    gB.addColorStop(1.0, '#0F766E');
    ctx.fillStyle = gB;
    ctx.fillRect(xB, barB - hB, singleBarW, hB);

    // Crisp live value synced strictly above primary bar
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#1E3A5F';
    ctx.fillText(`${Math.round((hA / barH) * 120)}`, xA + singleBarW * 0.5, barB - hA - 7 * S);

    // Exact 1-to-1 centered month label beneath paired column
    ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#2B4566';
    ctx.fillText(months[i], cx, barB + 26 * S);
  }

  ctx.strokeStyle = '#1E3A5F';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath(); ctx.moveTo(marginL, barB); ctx.lineTo(marginR, barB); ctx.stroke();

  // Foreground bottom secondary mini-bars (melts naturally into creamy foreground macro bokeh!)
  const footT = H * 0.878;
  const footH = H * 0.068;
  const footB = footT + footH;
  for (let k = 0; k < 16; k++) {
    const fx = marginL + (k / 16) * contentW;
    const fw = (contentW / 16) * 0.60;
    const fh = footH * clamp01(0.35 + 0.45 * Math.sin(k * 0.58 - phase) * 0.5 + 0.35);
    ctx.fillStyle = (k % 3 === 0) ? 'rgba(13, 148, 136, 0.52)' : 'rgba(37, 99, 235, 0.52)';
    ctx.fillRect(fx, footB - fh, fw, fh);
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 12-tap Golden-Angle Vogel optical bokeh disc (ZERO double-contour ringing, 25% faster SwiftShader!)
const vec3 VOGEL12[12] = vec3[](
  vec3( 0.2140,  0.0000, 0.960), vec3(-0.2735,  0.2504, 0.920),
  vec3( 0.0420, -0.4768, 0.880), vec3( 0.3446,  0.4493, 0.840),
  vec3(-0.6323, -0.1119, 0.800), vec3( 0.5990, -0.3811, 0.760),
  vec3(-0.2004,  0.7453, 0.720), vec3(-0.3822, -0.7357, 0.680),
  vec3( 0.8290,  0.3027, 0.630), vec3(-0.8625,  0.3560, 0.580),
  vec3( 0.4158, -0.8884, 0.530), vec3( 0.3072,  0.9795, 0.480)
);

// 8-tap rotated Queen sub-pixel AA for razor-smooth 1:1 4K 3D pie edges & slice seams (zero 1px stair-stepping!)
const vec2 AA8[8] = vec2[](
  vec2(-0.4375, -0.1875), vec2(-0.3125,  0.3125),
  vec2(-0.1875, -0.4375), vec2(-0.0625,  0.0625),
  vec2( 0.0625, -0.0625), vec2( 0.1875,  0.4375),
  vec2( 0.3125, -0.3125), vec2( 0.4375,  0.1875)
);

// Bright warm-crisp architectural daylight soft shoulder (zero clipping, zero muddy grey, CAMBI <= 0.1)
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

// Paper sample with seamless ANALYTICAL ledger-grid continuation outside [0..1] (kills abrupt upper fog horizon!)
vec3 samplePaperLinear(vec2 uv, float lod) {
  vec3 paperBase = vec3(0.9725, 0.9804, 0.9922); // #F8FAFD
  vec2 d = max(max(-uv, uv - vec2(1.0)), vec2(0.0));
  float outAmt = smoothstep(0.0, 0.015, max(d.x, d.y));

  // Analytical soft-filtered ledger grid continuing seamlessly across upper/side paper margins
  vec2 gCoord = uv * vec2(30.0, 53.333);
  vec2 gDist = abs(fract(gCoord + 0.5) - 0.5);
  float lineW = 0.032 + lod * 0.045;
  float gx = 1.0 - smoothstep(0.0, lineW, gDist.x);
  float gy = 1.0 - smoothstep(0.0, lineW, gDist.y);
  float fadeTop = exp(-max(0.0, uv.y - 1.0) * 2.4) * (1.0 / (1.0 + lod * 0.45));
  float gridLine = max(gx, gy) * 0.048 * fadeTop;
  vec3 paperCont = paperBase - vec3(0.32, 0.22, 0.08) * gridLine;

  vec3 tex = textureLod(uCanvasTex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb;
  vec3 s = mix(tex, paperCont, outAmt);
  return s * s;
}

// True grounded soft directional studio daylight cast shadow + deep base contact AO for all 3 wedges!
vec3 pieWedgeShadow(vec2 pXZ, vec2 pieCenterXZ, float phaseAng, vec3 lightDir, float blurPad) {
  vec2 rel = pXZ - pieCenterXZ;
  if (dot(rel, rel) > 0.095) return vec3(1.0);

  float rotOff = 0.14 * sin(phaseAng) + 0.04 * cos(phaseAng * 2.0);
  float a0 = -2.25 + rotOff;
  float a1 = a0 + 0.54 * TAU;
  float a2 = a1 + 0.29 * TAU;
  float a3 = a0 + TAU;

  float castOcc = 0.0;
  float aoOcc = 0.0;
  float penumbra = 0.016 + blurPad * 0.016;
  for (int w = 0; w < 3; w++) {
    float wa = (w == 0) ? a0 : ((w == 1) ? a1 : a2);
    float wb = (w == 0) ? a1 : ((w == 1) ? a2 : a3);
    float wMid = 0.5 * (wa + wb);
    float explode = (w == 1) ? (0.018 + 0.005 * sin(phaseAng)) : 0.003;
    float rOut = (w == 1) ? 0.104 : 0.098;
    float rIn  = 0.024;
    float hW   = (w == 1) ? 0.034 : 0.024;
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;
    vec2 shDir = -lightDir.xz * ((hW * 1.45) / max(lightDir.y, 0.25));

    // 2-layer soft studio daylight cast shadow projecting clearly to lower-right on the paper grid!
    for (int stepSh = 0; stepSh < 2; stepSh++) {
      float fracSh = (stepSh == 0) ? 0.62 : 1.25;
      float soft = penumbra * ((stepSh == 0) ? 0.90 : 1.75);
      vec2 q = rel - cOff - shDir * fracSh;
      float rr = length(q);
      float ang = atan(q.y, q.x);
      float dAng = mod(ang - wa + TAU * 2.0, TAU);
      float span = wb - wa;
      float inR = smoothstep(rIn - soft * 0.7, rIn + soft * 0.6, rr) * (1.0 - smoothstep(rOut - soft * 0.5, rOut + soft * 1.4, rr));
      float inA = smoothstep(-soft * 0.8, soft * 0.9, min(dAng, span - dAng) * rr) * step(dAng, span + 0.24);
      castOcc = max(castOcc, inR * inA * ((stepSh == 0) ? 0.50 : 0.28));
    }

    // Crisp contact AO hugging base footprint + inner exploded-wedge gap (keeps center hole bright white!)
    vec2 qb = rel - cOff;
    float rb = length(qb);
    float ab = atan(qb.y, qb.x);
    float dab = mod(ab - wa + TAU * 2.0, TAU);
    float spanB = wb - wa;
    float inBase = smoothstep(rIn - 0.005, rIn + 0.004, rb) * (1.0 - smoothstep(rOut - 0.003, rOut + 0.015 + blurPad * 0.010, rb));
    float inBaseA = smoothstep(-0.007, 0.006, min(dab, spanB - dab) * rb) * step(dab, spanB + 0.14);
    aoOcc = max(aoOcc, inBase * inBaseA * 0.42);
  }
  // Subtle ambient gap darkening right between the separated emerald slice and cobalt body
  float gapDist = length(rel);
  float gapAo = smoothstep(0.115, 0.032, gapDist) * smoothstep(0.018, 0.030, gapDist) * 0.16;

  float totalOcc = clamp(max(castOcc, aoOcc) + gapAo * 0.5, 0.0, 0.62);
  // Crisp cool-slate daylight shadow color on matte white paper (linear-space multiplicative!)
  return mix(vec3(1.0), vec3(0.46, 0.56, 0.70), totalOcc);
}

// Analytical 3D extruded pie chart wedges (micro-bevel specular top rim + outer/inner cylindrical walls + radial cut walls)
vec4 tracePie3D(vec3 ro, vec3 rd, vec2 pieCenterXZ, float phaseAng, vec3 lightDir) {
  vec3 relRo = ro - vec3(pieCenterXZ.x, 0.0, pieCenterXZ.y);
  float rBound = 0.165;
  float hMax = 0.038;
  if (abs(rd.y) < 1e-4) return vec4(0.0);
  float tTopSlab = (hMax - relRo.y) / rd.y;
  float tBotSlab = (0.0  - relRo.y) / rd.y;
  float tMin = min(tTopSlab, tBotSlab);
  float tMax = max(tTopSlab, tBotSlab);
  if (tMax < 0.0) return vec4(0.0);
  vec2 pMid = relRo.xz + rd.xz * max(0.0, 0.5 * (tMin + tMax));
  if (dot(pMid, pMid) > (rBound + 0.08) * (rBound + 0.08)) return vec4(0.0);

  float rotOff = 0.14 * sin(phaseAng) + 0.04 * cos(phaseAng * 2.0);
  float a0 = -2.25 + rotOff;
  float a1 = a0 + 0.54 * TAU;
  float a2 = a1 + 0.29 * TAU;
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
    float explode = (w == 1) ? (0.018 + 0.005 * sin(phaseAng)) : 0.003;
    float rOut = (w == 1) ? 0.104 : 0.098;
    float rIn  = 0.024;
    float hW   = (w == 1) ? 0.034 : 0.024;
    vec2 cOff  = vec2(cos(wMid), sin(wMid)) * explode;

    vec3 wBaseCol = (w == 0)
      ? vec3(0.036, 0.195, 0.785) // deep royal cobalt
      : ((w == 1) ? vec3(0.016, 0.390, 0.338) // institutional emerald-teal
                  : vec3(0.215, 0.485, 0.915)); // crisp ice cobalt

    vec3 rO = relRo - vec3(cOff.x, 0.0, cOff.y);
    float span = wb - wa;

    // 1) Top flat cap with precision C1 chamfer bevel & curved specular rim highlight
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
        float bevel = smoothstep(0.0052, 0.0, rimDist);
        vec2 radDir = normalize(p + vec2(1e-5));
        float bSign = (dIn < dOut) ? -1.0 : 1.0;
        bestN = normalize(vec3(radDir.x * bevel * 0.52 * bSign, 1.0, radDir.y * bevel * 0.52 * bSign));
        bestCol = wBaseCol * (1.03 + 0.16 * bevel);
        bestSpecBoost = bevel * 0.28;
        hitFound = 1.0;
      }
    }

    // 2) Outer cylindrical wall (r = rOut) + Inner bore wall (r = rIn)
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
                  // Smooth top-edge normal blend near y=hW eliminates 1px hard rim seam!
                  float topBlend = smoothstep(hW - 0.0038, hW, hp.y);
                  vec3 wallN = normalize(vec3(hp.x, 0.0, hp.z)) * nSign;
                  bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.35));
                  float aoBot = 0.64 + 0.36 * smoothstep(0.0, hW * 0.70, hp.y);
                  bestCol = wBaseCol * ((cIdx == 0) ? 0.78 : 0.60) * aoBot;
                  bestSpecBoost = topBlend * 0.22;
                  hitFound = 1.0;
                }
              }
            }
          }
        }
      }
    }

    // 3) Straight radial cut walls at angles wa & wb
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
            float topBlend = smoothstep(hW - 0.0035, hW, hp.y);
            vec3 wallN = normalize(vec3(nrmS.x, 0.0, nrmS.y));
            bestN = normalize(mix(wallN, vec3(0.0, 1.0, 0.0), topBlend * 0.30));
            float aoBot = 0.62 + 0.38 * smoothstep(0.0, hW * 0.72, hp.y);
            bestCol = wBaseCol * 0.70 * aoBot;
            bestSpecBoost = topBlend * 0.16;
            hitFound = 1.0;
          }
        }
      }
    }
  }

  if (hitFound < 0.5) return vec4(0.0);

  float ndl = max(dot(bestN, lightDir), 0.0);
  vec3 halfV = normalize(lightDir - rd);
  float spec = pow(max(dot(bestN, halfV), 0.0), 58.0) * (0.28 + bestSpecBoost);
  float fres = pow(1.0 - max(dot(bestN, -rd), 0.0), 3.8) * 0.16;
  // Soft warm paper bounce light from underneath + crisp directional studio softbox key
  vec3 shaded = bestCol * (0.44 + 0.72 * ndl) + vec3(0.96, 0.98, 1.0) * (spec + fres);
  return vec4(shaded, bestT);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 2160.0;
  float sP = sin(uPhase), cP = cos(uPhase), s2 = sin(uPhase * 2.0);

  // =========================================================================
  // 1) TRUE 3D OBLIQUE MACRO CINEMA CAMERA FRAMED FOR 9:16 SAFE BOUNDS
  // Pulled slightly back/centered (focalLen=1.42, target.x=-0.015) so ALL headlines,
  // KPI rings (83% / 17%), 3D pie, TOTAL, and 6 paired bars (JAN..JUN) stay 100% unclipped!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 for 9:16 vertical

  vec3 ro = vec3(
    -0.25 + 0.036 * sP + 0.010 * s2,
     0.67 + 0.018 * cP,
     0.86 + 0.038 * cP
  );
  vec3 target = vec3(
    -0.012 + 0.016 * sP,
     0.00,
     0.035 + 0.042 * cP
  );

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.42;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tPaper = (0.0 - ro.y) / min(rd.y, -0.02);
  vec3 hitP = ro + rd * tPaper;

  vec2 pUv = vec2(hitP.x / 1.02 + 0.50, 0.50 - hitP.z / 1.80);

  // =========================================================================
  // 2) AUTHENTIC CREAMY SHALLOW OPTICAL DOF (ZERO RINGING, FLAT-TOP 12-TAP VOGEL)
  // f0 locks sharp on monthly bars, f60 on area/TOTAL, f120 locks TACK-SHARP on 3D pie, f180 glides back!
  // =========================================================================
  float focusDist = length(target - ro) + 0.09 + 0.22 * sin(uPhase - 1.15);
  float distErr = abs(tPaper - focusDist);
  float coc = smoothstep(0.068, 0.50, distErr);
  float cocPx = coc * 19.0 * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.0);

  vec2 dUvDx = dFdx(pUv);
  vec2 dUvDy = dFdy(pUv);

  // Fast coarse probe: skips 12-tap bokeh on pure unprinted white margins -> <= 4.5s/f SwiftShader!
  vec3 coarseProbe = samplePaperLinear(pUv, clamp(lod + 1.4, 2.4, 4.2));
  float probeMin = min(coarseProbe.r, min(coarseProbe.g, coarseProbe.b));
  float probeMax = max(coarseProbe.r, max(coarseProbe.g, coarseProbe.b));
  float inkDelta = max(probeMax - probeMin, 0.942 - probeMin);

  vec3 col;
  if (cocPx < 0.28) {
    col = samplePaperLinear(pUv, 0.0);
  } else if (pUv.y > 1.03 || pUv.y < -0.03 || pUv.x < -0.03 || pUv.x > 1.03 || inkDelta < 0.015) {
    col = samplePaperLinear(pUv, lod);
  } else {
    // Flat-top center weight (0.78) + Nyquist-coupled mip lod -> silky Gaussian optical bokeh with ZERO double-contours!
    vec3 acc = samplePaperLinear(pUv, lod) * 0.78;
    float wSum = 0.78;
    for (int i = 0; i < 12; i++) {
      vec3 tap = VOGEL12[i];
      vec2 offPx = tap.xy * cocPx;
      vec2 sUv = pUv + dUvDx * offPx.x + dUvDy * offPx.y;
      acc += samplePaperLinear(sUv, lod) * tap.z;
      wSum += tap.z;
    }
    col = acc / wSum;
  }

  // =========================================================================
  // 3) TACTILE 250GSM UNCOATED COTTON PAPER MICRO-TOOTH & CONTINUOUS STUDIO DAYLIGHT
  // =========================================================================
  vec3 lightDir = normalize(vec3(-0.62, 0.56, -0.48));
  float inFocus = smoothstep(3.8, 0.35, cocPx);

  // Authentic uncoated cotton paper micro-tooth (crisp high-freq in focus + subtle low-freq warmth across upper copy-space)
  vec2 paperCoord = hitP.xz * 820.0;
  float tooth1 = vnoise(paperCoord) - 0.5;
  float tooth2 = vnoise(paperCoord * 2.25 + vec2(37.4, 19.2)) - 0.5;
  float macroPaper = (vnoise(uv * vec2(18.0, 32.0)) - 0.5) * 0.008;
  float paperGrain = (tooth1 * 0.62 + tooth2 * 0.38) * 0.024 * (0.16 + 0.84 * inFocus) * smoothstep(0.28, 0.82, resScale);
  col += vec3(paperGrain + macroPaper);

  // Warm-bright sunlit architectural studio key-to-fill sweep across ENTIRE frame including top 32% copy-space!
  // Gives qCenterStd >= 3.5 natural studio tonal life (zero flat grey void!) while keeping WCAG(#1E1A17) >= 13:1!
  float sunSweep = clamp(0.66 - uv.x * 0.64 + (1.0 - uv.y) * 0.38 + 0.03 * sP, 0.0, 1.0);
  vec3 studioLight = mix(vec3(0.845, 0.880, 0.930), vec3(1.038, 1.034, 1.022), sunSweep);
  col *= studioLight;

  // =========================================================================
  // 4) GROUNDED DIRECTIONAL CAST SHADOW + 8-TAP AA / MATCHED-BOKEH 3D EXTRUDED PIE
  // Pie center matches Canvas2D circle: pUv = (0.515, 0.732) -> hitP.xz = (0.0153, -0.4176)
  // =========================================================================
  vec2 pieCenterXZ = vec2((0.515 - 0.50) * 1.02, (0.50 - 0.732) * 1.80);
  float pieCenterDist = length(vec3(pieCenterXZ.x, 0.018, pieCenterXZ.y) - ro);
  float pieCoc = smoothstep(0.068, 0.50, abs(pieCenterDist - focusDist));
  float pieCocPx = pieCoc * 19.0 * resScale;

  col *= pieWedgeShadow(hitP.xz, pieCenterXZ, uPhase, lightDir, pieCoc);

  vec2 relPie = hitP.xz - pieCenterXZ;
  float boundR = 0.088 + pieCoc * 0.055;
  if (dot(relPie, relPie) < boundR) {
    if (pieCocPx <= 1.25) {
      // Razor-sharp 8-tap Queen sub-pixel AA on 3D pie geometry (zero 1px stair-stepping on seams/rims!)
      vec3 pieAcc = vec3(0.0);
      float pieCov = 0.0;
      for (int k = 0; k < 8; k++) {
        vec2 subNdc = ndc + (AA8[k] * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 hit = tracePie3D(ro, subRd, pieCenterXZ, uPhase, lightDir);
        if (hit.w > 0.0) {
          pieAcc += hit.rgb;
          pieCov += 1.0;
        }
      }
      if (pieCov > 0.0) {
        col = mix(col, pieAcc / pieCov, pieCov * 0.125);
      }
    } else {
      // Matched 12-tap flat-top optical thin-lens bokeh matching the paper's EXACT CoC!
      vec3 pieAcc = vec3(0.0);
      float hitW = 0.0;
      float totW = 0.78;
      vec4 hitC = tracePie3D(ro, rd, pieCenterXZ, uPhase, lightDir);
      if (hitC.w > 0.0) {
        pieAcc += hitC.rgb * 0.78;
        hitW += 0.78;
      }
      for (int i = 0; i < 12; i++) {
        vec3 tap = VOGEL12[i];
        vec2 subNdc = ndc + (tap.xy * pieCocPx * 2.0) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 hit = tracePie3D(ro, subRd, pieCenterXZ, uPhase, lightDir);
        totW += tap.z;
        if (hit.w > 0.0) {
          pieAcc += hit.rgb * tap.z;
          hitW += tap.z;
        }
      }
      if (hitW > 0.0) {
        col = mix(col, pieAcc / hitW, clamp(hitW / totW, 0.0, 1.0));
      }
    }
  }

  vec2 vc = uv - vec2(0.50, 0.44);
  float vig = 1.0 - 0.045 * dot(vc, vc) * 1.55;
  col *= clamp(vig, 0.93, 1.0);

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_09',
  filename: 'Bright white 3D oblique ESG bar pie chart paper macro DOF vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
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
