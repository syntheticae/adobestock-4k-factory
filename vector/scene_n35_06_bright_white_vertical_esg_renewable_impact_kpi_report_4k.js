import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10 Vertical Bright Editorial KPI Report — arch_bright_kpi_vertical (clean_energy_esg, L11_EDITORIAL_DAYLIGHT, progressive_utility loop:false, light, 9:16 4K)
// Clean, modern, solid daylight vertical ESG renewable impact performance report (2160x3840 native portrait):
//   - Nordic Mint-Snow 3-tier daylight hierarchy (#E6F0EC Canvas -> #F6FAF8 Board -> #FFFFFF Cards) with generous 7% top/bottom 9:16 social safe margins
//   - Zone A: Editorial top header with Botanical Emerald rule, eyebrow, title & NET-ZERO INDEX solid badge (zero trademarks, zero year-stamps)
//   - Zone B: 2-column synchronized KPI cards (Clean Energy Share 0.0%->78.4% + live progress bar; CO2 Emissions Avoided 0->412 kt + live cumulative sparkline)
//   - Zone C: Full-width grouped satin-matte Solar Amber & Botanical Emerald GWh bars (JAN-JUN) + Deep Slate Teal CO2 Intensity drop spline + dynamic Y-clearance callout pill
//   - Zone D: Renewable Source Mix radial-gradient donut ring (Solar PV 44%, Wind Power 34%, Hydro & BESS 22% = 100.0%, exact 640.0 GWh sum) + crisp breakdown rows
//   - 100% bundled StudioMontserrat typography, WCAG AA+ ink contrast throughout, zero dark mode / zero OLED blur
export function drawCanvas2d(ctx, W, H, frame, totalFrames, _phase) {
  const t = Math.max(0, Math.min(1, frame / Math.max(1, totalFrames - 1)));
  const S = W / 1080; // 2.0 at native 2160x3840 4K portrait (exact 1:1 parity with 16:9 3840/1920)
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const easeOutCubic = (x) => {
    const c = clamp01(x);
    return 1 - Math.pow(1 - c, 3);
  };
  const easeOutQuad = (x) => {
    const c = clamp01(x);
    return 1 - (1 - c) * (1 - c);
  };
  const easeBar = (x) => {
    const c = clamp01(x);
    return 0.48 * c + 0.52 * easeOutQuad(c);
  };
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
  const roundTopRect = (x, y, w, h, r) => {
    const rad = Math.min(r, w * 0.5, Math.max(0, h));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  // =========================================================================
  // 1) NORDIC MINT-SNOW DAYLIGHT STUDIO CANVAS (Tier 1: #E6F0EC -> #D9E7E1)
  // =========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#E8F2EE');
  bgGrad.addColorStop(0.50, '#E0ECE7');
  bgGrad.addColorStop(1.0, '#D7E6DF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Crisp architectural registration dots across open daylight backdrop
  ctx.fillStyle = 'rgba(15, 41, 34, 0.058)';
  const dotStep = 34 * S;
  for (let dy = 22 * S; dy < H; dy += dotStep) {
    for (let dx = 22 * S; dx < W; dx += dotStep) {
      ctx.fillRect(dx, dy, 2.0 * S, 2.0 * S);
    }
  }

  // =========================================================================
  // 2) ELEVATED VERTICAL REPORT BOARD (Tier 2: #F6FAF8 -> #EDF5F1, ~7% Top/Bottom 9:16 Safe Margins)
  // =========================================================================
  const bx = 56 * S;
  const by = 134 * S; // 6.98% open daylight top safe margin
  const bw = W - 112 * S; // 968 * S
  const bh = H - 268 * S; // 1652 * S (6.98% open daylight bottom safe margin)
  const bRad = 26 * S;

  const drawElevationShadow = (x, y, w, h, r, scale = 1.0) => {
    ctx.save();
    ctx.shadowColor = `rgba(15, 41, 34, ${(0.095 * scale).toFixed(3)})`;
    ctx.shadowBlur = 50 * S * scale;
    ctx.shadowOffsetX = 6 * S * scale;
    ctx.shadowOffsetY = 22 * S * scale;
    ctx.fillStyle = '#F6FAF8';
    roundRect(x, y, w, h, r);
    ctx.fill();

    ctx.shadowColor = `rgba(15, 41, 34, ${(0.055 * scale).toFixed(3)})`;
    ctx.shadowBlur = 15 * S * scale;
    ctx.shadowOffsetX = 2 * S * scale;
    ctx.shadowOffsetY = 6 * S * scale;
    roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.restore();
  };

  drawElevationShadow(bx, by, bw, bh, bRad, 1.0);

  const boardGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
  boardGrad.addColorStop(0.0, '#F7FBF9');
  boardGrad.addColorStop(0.55, '#F3F8F5');
  boardGrad.addColorStop(1.0, '#ECF4F0');
  ctx.fillStyle = boardGrad;
  roundRect(bx, by, bw, bh, bRad);
  ctx.fill();

  // Crisp hairline perimeter + 2.0px bright specular white top catchlight
  ctx.strokeStyle = '#C9DDD5';
  ctx.lineWidth = 1.5 * S;
  roundRect(bx, by, bw, bh, bRad);
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bx + bRad, by + 1.2 * S);
  ctx.lineTo(bx + bw - bRad, by + 1.2 * S);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.lineWidth = 2.0 * S;
  ctx.stroke();
  ctx.restore();

  // =========================================================================
  // 3) ZONE A — TOP EDITORIAL HEADER INSIDE ELEVATED BOARD
  // =========================================================================
  const padX = 44 * S;
  const innerX = bx + padX;
  const innerW = bw - padX * 2; // 880 * S
  const headY = by + 40 * S;

  // Botanical Emerald vertical editorial accent bar
  const accentGrad = ctx.createLinearGradient(0, headY, 0, headY + 62 * S);
  accentGrad.addColorStop(0.0, '#059669');
  accentGrad.addColorStop(1.0, '#047857');
  ctx.fillStyle = accentGrad;
  roundRect(innerX, headY + 2 * S, 7.5 * S, 60 * S, 3.8 * S);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B4E42';
  ctx.fillText('ESG RENEWABLE IMPACT', innerX + 22 * S, headY + 19 * S);

  ctx.font = `600 ${Math.round(33 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText('Clean Energy Performance', innerX + 22 * S, headY + 58 * S);

  // Subtle solid pill badge (auto-sized symmetric padding, zero trademarks, zero year-stamps)
  const topPillTxt = 'NET-ZERO INDEX';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  const pillW = Math.round(ctx.measureText(topPillTxt).width + 52 * S);
  const pillH = 36 * S;
  const pillX = innerX + innerW - pillW;
  const pillY = headY + 12 * S;
  ctx.fillStyle = '#ECFDF5';
  ctx.strokeStyle = '#99E6C8';
  ctx.lineWidth = 1.4 * S;
  roundRect(pillX, pillY, pillW, pillH, 18 * S);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#047857';
  ctx.beginPath();
  ctx.arc(pillX + 20 * S, pillY + pillH * 0.5, 4.5 * S, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#065F46';
  ctx.textAlign = 'left';
  ctx.fillText(topPillTxt, pillX + 34 * S, pillY + 22.5 * S);

  // Crisp horizontal divider rule under header
  const divY = headY + 86 * S;
  ctx.strokeStyle = '#D1E2DB';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(innerX, divY);
  ctx.lineTo(innerX + innerW, divY);
  ctx.stroke();

  // =========================================================================
  // 4) EXACT ESG DATASET & STAGGERED 4-STAGE PROGRESSIVE CHOREOGRAPHY
  // =========================================================================
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  // Exact 44.0% Solar / 56.0% Wind & Hydro split in EVERY month -> 0.0 GWh sub-series drift on EVERY frame (f0..f239)!
  const solarGwh = [35.2, 39.6, 44.0, 49.5, 53.9, 59.4];      // Exact sum = 281.6 GWh (44.0% of 640.0)
  const windHydroGwh = [44.8, 50.4, 56.0, 63.0, 68.6, 75.6];  // Exact sum = 358.4 GWh (56.0% = 34% Wind + 22% Hydro & BESS)
  const co2Intensity = [378, 358, 338, 316, 294, 270];        // Exact drop = -28.6% ((270 - 378)/378 = -28.57%)
  const TOTAL_TARGET_GWH = 640.0;                             // 281.6 + 358.4 = 640.0 GWh exact!

  // Composed baseline at f0 (~14%), smoothly sweeping through f60 (~40%), f120 (~82%), and settled 100% by f180
  const baseLift = [0.29, 0.22, 0.16, 0.11, 0.07, 0.04];
  const barProg = months.map((_, i) => {
    const start = i * 0.076 - 0.036;
    const dur = 0.405;
    const p = easeBar((t - start) / dur);
    return baseLift[i] + (1 - baseLift[i]) * p;
  });

  // Derive exact 1-decimal displayed bar values FIRST so every bar, KPI, Donut center & Source Mix row reconciles 100.0% identically!
  const liveSolarDisp = months.map((_, i) => Math.round(solarGwh[i] * barProg[i] * 10) / 10);
  const liveWindHydroDisp = months.map((_, i) => Math.round(windHydroGwh[i] * barProg[i] * 10) / 10);
  const liveSolarTotal = Math.round(liveSolarDisp.reduce((a, b) => a + b, 0) * 10) / 10;
  const liveWindHydroTotal = Math.round(liveWindHydroDisp.reduce((a, b) => a + b, 0) * 10) / 10;
  const dispTotalGwh = Math.round((liveSolarTotal + liveWindHydroTotal) * 10) / 10;

  const overallP = clamp01(dispTotalGwh / TOTAL_TARGET_GWH);
  const curSharePct = 78.4 * overallP;
  const curCo2Avoided = 412.0 * overallP;
  const curDeltaPts = 14.2 * overallP;
  const curIntensityDrop = 28.6 * overallP;
  const lineReveal = clamp01(0.08 + 0.92 * easeBar(t / 0.74));
  const pillAlpha = easeOutCubic((t - 0.08) / 0.14); // Clean 0.0 at f0 (zero ghost/spoiler), solid 1.0 at f60/f120/f180!
  const badgePop = easeOutCubic((t - 0.12) / 0.12); // Zero f0 spoiler, crisp full-opacity live tracker from f60..f180!

  // =========================================================================
  // 5) ZONE B — 2-COLUMN SYNCHRONIZED KPI CARDS ROW
  // =========================================================================
  const kpiY = divY + 24 * S;
  const kpiH = 236 * S;
  const kpiGap = 24 * S;
  const kpiW = (innerW - kpiGap) * 0.5; // 428 * S each

  const drawCardShell = (x, y, w, h, r, shadowScale = 0.52) => {
    drawElevationShadow(x, y, w, h, r, shadowScale);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CFE2DA';
    ctx.lineWidth = 1.35 * S;
    roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.stroke();

    // Crisp 1.4px specular white top catchlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.lineWidth = 1.4 * S;
    ctx.beginPath();
    ctx.moveTo(x + r, y + 1.0 * S);
    ctx.lineTo(x + w - r, y + 1.0 * S);
    ctx.stroke();
  };

  // --- LEFT KPI CARD: CLEAN ENERGY SHARE ---
  const k1X = innerX;
  drawCardShell(k1X, kpiY, kpiW, kpiH, 16 * S, 0.52);

  ctx.fillStyle = '#047857';
  roundRect(k1X + 26 * S, kpiY + 26 * S, 26 * S, 4 * S, 2 * S);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('CLEAN ENERGY SHARE', k1X + 62 * S, kpiY + 32.5 * S);

  // Live hero KPI counter (0.0% -> 78.4%)
  ctx.font = `600 ${Math.round(54 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText(`${curSharePct.toFixed(1)}%`, k1X + 26 * S, kpiY + 106 * S);

  // Live green delta pill (+pts, clean 0 alpha at f0 -> solid crisp at f60/f120/f180, zero f0 spoiler!)
  const d1Y = kpiY + 124 * S;
  if (pillAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = pillAlpha;
    const d1Txt = `▲ +${curDeltaPts.toFixed(1)} pts`;
    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    const d1W = ctx.measureText(d1Txt).width + 26 * S;
    const d1X = k1X + 26 * S;
    ctx.fillStyle = '#ECFDF5';
    ctx.strokeStyle = '#86EFAC';
    ctx.lineWidth = 1.2 * S;
    roundRect(d1X, d1Y, d1W, 28 * S, 14 * S);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#065F46';
    ctx.textAlign = 'center';
    ctx.fillText(d1Txt, d1X + d1W * 0.5, d1Y + 18.5 * S);
    ctx.restore();
  }
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('Grid Mix Share', k1X + kpiW - 26 * S, d1Y + 18.5 * S);

  // Mini live horizontal progress bar
  const trX = k1X + 26 * S;
  const trY = kpiY + kpiH - 36 * S;
  const trW = kpiW - 52 * S;
  const trH = 10 * S;
  ctx.fillStyle = '#E4EFEA';
  roundRect(trX, trY, trW, trH, 5 * S);
  ctx.fill();

  const barFillW = Math.max(10 * S, trW * clamp01(curSharePct / 100));
  const pbGrad = ctx.createLinearGradient(trX, 0, trX + barFillW, 0);
  pbGrad.addColorStop(0.0, '#047857');
  pbGrad.addColorStop(1.0, '#10B981');
  ctx.fillStyle = pbGrad;
  roundRect(trX, trY, barFillW, trH, 5 * S);
  ctx.fill();

  // Subtle 78.4% benchmark target tick on track
  const targX = trX + trW * 0.784;
  ctx.strokeStyle = '#0F2922';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(targX, trY - 4 * S);
  ctx.lineTo(targX, trY + trH + 4 * S);
  ctx.stroke();

  // --- RIGHT KPI CARD: CO2 EMISSIONS AVOIDED ---
  const k2X = innerX + kpiW + kpiGap;
  drawCardShell(k2X, kpiY, kpiW, kpiH, 16 * S, 0.52);

  ctx.fillStyle = '#0D9488';
  roundRect(k2X + 26 * S, kpiY + 26 * S, 26 * S, 4 * S, 2 * S);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('CO2 EMISSIONS AVOIDED', k2X + 62 * S, kpiY + 32.5 * S);

  // Live hero KPI counter (0 -> 412 kt)
  ctx.font = `600 ${Math.round(54 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText(`${Math.round(curCo2Avoided)} kt`, k2X + 26 * S, kpiY + 106 * S);

  // Live teal delta pill (-28.6% INTENSITY, clean 0 alpha at f0 -> solid crisp at f60/f120/f180, zero f0 spoiler!)
  const d2Y = kpiY + 124 * S;
  if (pillAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = pillAlpha;
    const d2Txt = `▼ -${curIntensityDrop.toFixed(1)}% INTENSITY`;
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    const d2W = ctx.measureText(d2Txt).width + 24 * S;
    const d2X = k2X + 26 * S;
    ctx.fillStyle = '#F0FDFA';
    ctx.strokeStyle = '#7EE3D6';
    ctx.lineWidth = 1.2 * S;
    roundRect(d2X, d2Y, d2W, 28 * S, 14 * S);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#115E59';
    ctx.textAlign = 'center';
    ctx.fillText(d2Txt, d2X + d2W * 0.5, d2Y + 18.5 * S);
    ctx.restore();
  }
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('Carbon Offset', k2X + kpiW - 26 * S, d2Y + 18.5 * S);

  // Subtle upward cumulative trend sparkline (synced 1:1 with overallP)
  const spX = k2X + 26 * S;
  const spW = kpiW - 52 * S;
  const spBaseY = kpiY + kpiH - 22 * S;
  const spH = 34 * S;
  const sparkVals = [0.12, 0.26, 0.43, 0.61, 0.80, 1.00];
  const spPts = sparkVals.map((v, idx) => ({
    x: spX + (idx / (sparkVals.length - 1)) * spW,
    y: spBaseY - v * spH,
  }));
  const spRevX = spX + spW * clamp01(0.10 + 0.90 * overallP);

  // Soft baseline rule
  ctx.strokeStyle = '#DCEAE4';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath();
  ctx.moveTo(spX, spBaseY);
  ctx.lineTo(spX + spW, spBaseY);
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.rect(spX - 2 * S, spBaseY - spH - 8 * S, spRevX - spX + 4 * S, spH + 12 * S);
  ctx.clip();

  // Whisper teal wash under sparkline
  ctx.beginPath();
  ctx.moveTo(spPts[0].x, spPts[0].y);
  for (let i = 1; i < spPts.length; i++) {
    const prev = spPts[i - 1];
    const curr = spPts[i];
    const mx = (prev.x + curr.x) * 0.5;
    ctx.quadraticCurveTo(prev.x, prev.y, mx, (prev.y + curr.y) * 0.5);
  }
  ctx.lineTo(spPts[spPts.length - 1].x, spPts[spPts.length - 1].y);
  ctx.lineTo(spPts[spPts.length - 1].x, spBaseY);
  ctx.lineTo(spPts[0].x, spBaseY);
  ctx.closePath();
  const spGrad = ctx.createLinearGradient(0, spBaseY - spH, 0, spBaseY);
  spGrad.addColorStop(0.0, 'rgba(13, 148, 136, 0.22)');
  spGrad.addColorStop(1.0, 'rgba(13, 148, 136, 0.01)');
  ctx.fillStyle = spGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(spPts[0].x, spPts[0].y);
  for (let i = 1; i < spPts.length; i++) {
    const prev = spPts[i - 1];
    const curr = spPts[i];
    const mx = (prev.x + curr.x) * 0.5;
    ctx.quadraticCurveTo(prev.x, prev.y, mx, (prev.y + curr.y) * 0.5);
  }
  ctx.lineTo(spPts[spPts.length - 1].x, spPts[spPts.length - 1].y);
  ctx.strokeStyle = '#0D9488';
  ctx.lineWidth = 3.2 * S;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // Live glowing tip node on sparkline
  const spFrac = clamp01((spRevX - spX) / spW);
  const spSegF = spFrac * (sparkVals.length - 1);
  const spIdx = Math.min(sparkVals.length - 2, Math.floor(spSegF));
  const spLoc = spSegF - spIdx;
  const spTipY = spBaseY - (sparkVals[spIdx] * (1 - spLoc) + sparkVals[spIdx + 1] * spLoc) * spH;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#0D9488';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath();
  ctx.arc(spRevX, spTipY, 4.4 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // =========================================================================
  // 6) ZONE C — FULL-WIDTH MID HERO CARD (RENEWABLE OUTPUT & CARBON DROP)
  // =========================================================================
  const chartY = kpiY + kpiH + 26 * S;
  const chartH = 640 * S;
  drawCardShell(innerX, chartY, innerW, chartH, 18 * S, 0.56);

  // Card Title & Clean Legend (generous vertical spacing, zero collisions!)
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText('RENEWABLE OUTPUT & CARBON DROP', innerX + 32 * S, chartY + 42 * S);

  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('Monthly Clean Generation (GWh) vs. Grid Carbon Intensity (gCO2/kWh)', innerX + 32 * S, chartY + 66 * S);

  // Inline 3-series legend neatly seated on its own editorial bar (synced with rich burnt-amber & emerald!)
  const legY = chartY + 98 * S;
  let legX = innerX + 32 * S;
  const legSpecs = [
    { label: 'Solar GWh', color: '#B8530A', type: 'box' },
    { label: 'Wind & Hydro GWh', color: '#047A59', type: 'box' },
    { label: 'CO2 Intensity', color: '#0F766E', type: 'line' },
  ];
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  for (const lg of legSpecs) {
    if (lg.type === 'box') {
      ctx.fillStyle = lg.color;
      roundRect(legX, legY - 10 * S, 13 * S, 13 * S, 3.5 * S);
      ctx.fill();
      ctx.fillStyle = '#2B423B';
      ctx.textAlign = 'left';
      ctx.fillText(lg.label, legX + 21 * S, legY + 1 * S);
      legX += 21 * S + ctx.measureText(lg.label).width + 32 * S;
    } else {
      ctx.strokeStyle = lg.color;
      ctx.lineWidth = 3.2 * S;
      ctx.beginPath();
      ctx.moveTo(legX, legY - 3.5 * S);
      ctx.lineTo(legX + 22 * S, legY - 3.5 * S);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(legX + 11 * S, legY - 3.5 * S, 4 * S, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2B423B';
      ctx.textAlign = 'left';
      ctx.fillText(lg.label, legX + 30 * S, legY + 1 * S);
      legX += 30 * S + ctx.measureText(lg.label).width + 28 * S;
    }
  }

  // Recessed daylight plot tray (generous 440*S plot height + clean unit header clearance above 160 / 400!)
  const plotL = innerX + 78 * S;
  const plotR = innerX + innerW - 82 * S;
  const plotT = chartY + 142 * S;
  const plotB = chartY + chartH - 58 * S;
  const plotW = plotR - plotL; // 720 * S
  const plotH = plotB - plotT; // 440 * S

  ctx.fillStyle = '#F6FAF8';
  roundRect(plotL, plotT, plotW, plotH, 12 * S);
  ctx.fill();

  // Axis unit headers (clean 20*S vertical clearance above top tick numerals 160 / 400!)
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#334E46';
  ctx.fillText('GWh', plotL - 12 * S, plotT - 20 * S);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F766E';
  ctx.fillText('g/kWh', plotR + 12 * S, plotT - 20 * S);

  // Horizontal hairline gridlines (Left: 0..160 GWh, Right: 0..400 g/kWh — 4 ultra-clean uniform steps!)
  const ySteps = 4;
  for (let gy = 0; gy <= ySteps; gy++) {
    const frac = gy / ySteps;
    const py = plotB - frac * plotH;
    ctx.strokeStyle = gy === 0 ? '#B7CEC5' : '#DFEBE6';
    ctx.lineWidth = (gy === 0 ? 1.8 : 1.1) * S;
    ctx.beginPath();
    ctx.moveTo(plotL, py);
    ctx.lineTo(plotR, py);
    ctx.stroke();

    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#334E46';
    ctx.fillText(`${gy * 40}`, plotL - 12 * S, py + 4.5 * S);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F766E';
    ctx.fillText(`${gy * 100}`, plotR + 12 * S, py + 4.5 * S);
  }

  // Paired Satin-Matte Vertical Columns (Burnt Terracotta-Amber + Botanical Emerald, >= 4.9:1 WCAG AA+ white numerals!)
  const colSlot = plotW / months.length; // 120 * S
  const solW = 40 * S;
  const wndW = 40 * S;
  const pairGap = 7 * S;
  const pairTotal = solW + pairGap + wndW;
  const barCenters = [];
  const barBounds = []; // Track exact top Y per column for dynamic bar-anchored callout clearance!

  for (let i = 0; i < months.length; i++) {
    const cx = plotL + (i + 0.5) * colSlot;
    barCenters.push(cx);
    const x0 = cx - pairTotal * 0.5;

    // Solar GWh column — deepened rich burnt terracotta-amber (#B8530A -> #A64909 -> #8F3D07, >= 4.90:1 WCAG white contrast!)
    const sVal = liveSolarDisp[i];
    const sH = (sVal / 160.0) * plotH;
    const sY = plotB - sH;
    if (sH > 2 * S) {
      const footG = ctx.createLinearGradient(0, plotB - 14 * S, 0, plotB);
      footG.addColorStop(0, 'rgba(15, 41, 34, 0.0)');
      footG.addColorStop(1, 'rgba(15, 41, 34, 0.075)');
      ctx.fillStyle = footG;
      ctx.fillRect(x0 + solW, plotB - 14 * S, 4 * S, 14 * S);

      const sGrad = ctx.createLinearGradient(0, sY, 0, plotB);
      sGrad.addColorStop(0.0, '#B8530A');
      sGrad.addColorStop(0.45, '#A64909');
      sGrad.addColorStop(1.0, '#8F3D07');
      ctx.fillStyle = sGrad;
      roundTopRect(x0, sY, solW, sH, 7 * S);
      ctx.fill();

      // Subtle 1.5px satin inner top catchlight bevel (NO glossy gel cap!)
      ctx.save();
      roundTopRect(x0, sY, solW, sH, 7 * S);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.moveTo(x0 + 5 * S, sY + 1.0 * S);
      ctx.lineTo(x0 + solW - 5 * S, sY + 1.0 * S);
      ctx.stroke();
      ctx.restore();

      // Live-synced numeral rising smoothly with bar (strictly equals liveSolarDisp[i]!)
      if (sH > 38 * S) {
        const aTxt = clamp01((sH - 38 * S) / (24 * S));
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.98 * aTxt).toFixed(3)})`;
        ctx.fillText(sVal.toFixed(1), x0 + solW * 0.5, sY + 21 * S);
      }
    }

    // Wind & Hydro GWh column — rich satin-matte Botanical Emerald (#047A59 -> #046A4D -> #06523D, >= 5.17:1 WCAG white contrast!)
    const wX = x0 + solW + pairGap;
    const wVal = liveWindHydroDisp[i];
    const wH = (wVal / 160.0) * plotH;
    const wY = plotB - wH;
    if (wH > 2 * S) {
      const footG2 = ctx.createLinearGradient(0, plotB - 14 * S, 0, plotB);
      footG2.addColorStop(0, 'rgba(15, 41, 34, 0.0)');
      footG2.addColorStop(1, 'rgba(15, 41, 34, 0.075)');
      ctx.fillStyle = footG2;
      ctx.fillRect(wX + wndW, plotB - 14 * S, 4 * S, 14 * S);

      const wGrad = ctx.createLinearGradient(0, wY, 0, plotB);
      wGrad.addColorStop(0.0, '#047A59');
      wGrad.addColorStop(0.45, '#046A4D');
      wGrad.addColorStop(1.0, '#06523D');
      ctx.fillStyle = wGrad;
      roundTopRect(wX, wY, wndW, wH, 7 * S);
      ctx.fill();

      ctx.save();
      roundTopRect(wX, wY, wndW, wH, 7 * S);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.moveTo(wX + 5 * S, wY + 1.0 * S);
      ctx.lineTo(wX + wndW - 5 * S, wY + 1.0 * S);
      ctx.stroke();
      ctx.restore();

      if (wH > 38 * S) {
        const aTxt = clamp01((wH - 38 * S) / (24 * S));
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.98 * aTxt).toFixed(3)})`;
        ctx.fillText(wVal.toFixed(1), wX + wndW * 0.5, wY + 21 * S);
      }
    }

    barBounds.push({
      cx,
      xMin: x0,
      xMax: wX + wndW,
      topY: Math.min(sY, wY),
      totalVal: Math.round((sVal + wVal) * 10) / 10,
    });

    // Crisp X-axis month label (WCAG AAA dark pine-slate!)
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = (i === months.length - 1 && barProg[i] > 0.92) ? '#047857' : '#2B423B';
    ctx.fillText(months[i], cx, plotB + 28 * S);
  }

  // Smooth Catmull-Rom CO2 Intensity spline (0..400 g/kWh right axis — clean drop from 378 -> 270 g/kWh = -28.6% exact!)
  const co2Pts = months.map((_, i) => ({
    x: barCenters[i],
    y: plotB - (co2Intensity[i] / 400.0) * plotH,
  }));

  const densePts = [];
  const segSub = 20;
  for (let i = 0; i < co2Pts.length - 1; i++) {
    const p0 = co2Pts[Math.max(0, i - 1)];
    const p1 = co2Pts[i];
    const p2 = co2Pts[i + 1];
    const p3 = co2Pts[Math.min(co2Pts.length - 1, i + 2)];
    for (let s = 0; s < segSub; s++) {
      const u = s / segSub;
      const u2 = u * u;
      const u3 = u2 * u;
      const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * u + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);
      const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * u + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3);
      densePts.push({ x, y });
    }
  }
  densePts.push(co2Pts[co2Pts.length - 1]);

  const revealX = co2Pts[0].x + (co2Pts[co2Pts.length - 1].x - co2Pts[0].x) * lineReveal;
  ctx.save();
  ctx.beginPath();
  ctx.rect(plotL, plotT - 12 * S, Math.max(2 * S, revealX - plotL + 2 * S), plotH + 24 * S);
  ctx.clip();

  // Whisper coastal-teal ribbon under CO2 spline (soft, never dulls bars!)
  ctx.beginPath();
  ctx.moveTo(densePts[0].x, densePts[0].y);
  for (let i = 1; i < densePts.length; i++) ctx.lineTo(densePts[i].x, densePts[i].y);
  ctx.lineTo(densePts[densePts.length - 1].x, plotB);
  ctx.lineTo(densePts[0].x, plotB);
  ctx.closePath();
  const areaG = ctx.createLinearGradient(0, plotT, 0, plotB);
  areaG.addColorStop(0.0, 'rgba(15, 118, 110, 0.13)');
  areaG.addColorStop(0.42, 'rgba(15, 118, 110, 0.03)');
  areaG.addColorStop(1.0, 'rgba(15, 118, 110, 0.00)');
  ctx.fillStyle = areaG;
  ctx.fill();

  // Deep Slate Teal spline stroke with subtle floating drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(15, 118, 110, 0.25)';
  ctx.shadowBlur = 10 * S;
  ctx.shadowOffsetY = 5 * S;
  ctx.beginPath();
  ctx.moveTo(densePts[0].x, densePts[0].y);
  for (let i = 1; i < densePts.length; i++) ctx.lineTo(densePts[i].x, densePts[i].y);
  ctx.strokeStyle = '#0F766E';
  ctx.lineWidth = 4.4 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // White-centered teal nodes on revealed CO2 spline points (+ subtle living halo on final JUN node in 7.5-10s hold)
  const holdPulse = t > 0.72 ? 0.5 + 0.5 * Math.sin((t - 0.72) * Math.PI * 6.0) : 0.0;
  for (let i = 0; i < co2Pts.length; i++) {
    const pt = co2Pts[i];
    if (pt.x > revealX + 1 * S) continue;
    const isLast = i === co2Pts.length - 1;
    if (isLast && t > 0.70) {
      const aHalo = easeOutCubic((t - 0.70) / 0.08);
      ctx.fillStyle = `rgba(13, 148, 136, ${((0.14 + 0.09 * holdPulse) * aHalo).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (13.5 + 3.5 * holdPulse) * S, 0, Math.PI * 2);
      ctx.fill();
    }
    const r = (isLast ? 7.2 : 5.4) * S;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = (isLast ? 3.8 : 3.0) * S;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Compute exact interpolated spline leading tip so line NEVER ends as a blunt clipped stub!
  let tipPt = densePts[0];
  for (let i = 0; i < densePts.length; i++) {
    if (densePts[i].x <= revealX) tipPt = densePts[i];
    else break;
  }
  const nearMonthNode = co2Pts.some((pt) => Math.abs(pt.x - tipPt.x) < 10 * S);
  if (!nearMonthNode && lineReveal > 0.04 && lineReveal < 0.995) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 3.2 * S;
    ctx.beginPath();
    ctx.arc(tipPt.x, tipPt.y, 5.8 * S, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Bar-Anchored Dynamic Callout Pill: 100% decoupled from the downward teal CO2 curve!
  // Short clean vertical stem anchors directly to top-center of the active month's rising bar pair,
  // rising monotonically upward as GWh grows (MAR -> MAY -> JUN PEAK) with >= 48px@4K (24*S) clearance from BOTH bars & CO2 curve!
  if (badgePop > 0.02) {
    const tipFrac = clamp01((tipPt.x - barCenters[0]) / (barCenters[months.length - 1] - barCenters[0]));
    const tipMonthIdx = Math.min(months.length - 1, Math.round(tipFrac * (months.length - 1)));
    const activeBar = barBounds[tipMonthIdx];
    const liveTipGwh = activeBar.totalVal;
    const isFinalPeak = t >= 0.72 && tipMonthIdx === months.length - 1;
    const pkLabel = isFinalPeak
      ? `PEAK  ${liveTipGwh.toFixed(1)} GWh`
      : `${months[tipMonthIdx]}  ${liveTipGwh.toFixed(1)} GWh`;

    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    const pkTxtW = ctx.measureText(pkLabel).width;
    const cw = Math.round(pkTxtW + 46 * S);
    const ch = 34 * S;
    const cx = Math.max(plotL + 10 * S, Math.min(plotR - cw - 10 * S, activeBar.cx - cw * 0.5));

    // Scan FULL horizontal span [cx - 10*S, cx + cw + 10*S] for highest bar below AND lowest CO2 curve point above!
    let highestBarTopY = activeBar.topY;
    for (let i = 0; i < barBounds.length; i++) {
      const bb = barBounds[i];
      if (bb.xMax >= cx - 10 * S && bb.xMin <= cx + cw + 10 * S) {
        if (bb.topY < highestBarTopY) highestBarTopY = bb.topY;
      }
    }
    let lowestCo2Y = plotT;
    for (let i = 0; i < densePts.length; i++) {
      const dp = densePts[i];
      if (dp.x <= revealX + 8 * S && dp.x >= cx - 10 * S && dp.x <= cx + cw + 10 * S) {
        if (dp.y > lowestCo2Y) lowestCo2Y = dp.y;
      }
    }

    const minClearance = 24 * S; // 48px @ 4K strict clearance above bars AND below CO2 curve!
    // Position pill directly above active rising bar pair (rising monotonically upward as bars grow!)
    const maxSafeCy = highestBarTopY - ch - minClearance;
    const minSafeCy = lowestCo2Y + minClearance;
    const targetCy = minSafeCy <= maxSafeCy
      ? maxSafeCy
      : Math.max(plotT + 10 * S, Math.min(highestBarTopY, lowestCo2Y) - ch - minClearance);
    const cy = targetCy + (1 - badgePop) * 8 * S;
    const anchorX = activeBar.cx;
    const stemX = Math.max(cx + 16 * S, Math.min(cx + cw - 16 * S, anchorX));
    const anchorY = activeBar.topY - 6 * S;

    ctx.save();
    ctx.globalAlpha = badgePop;

    // Short clean vertical stem + subtle bar-pair cap bracket seated directly above the active rising bar pair!
    ctx.strokeStyle = 'rgba(15, 41, 34, 0.36)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(stemX, cy + ch);
    ctx.lineTo(anchorX, anchorY);
    ctx.stroke();

    // Subtle crisp architectural pair bracket linking the two columns to the GWh stem
    const brHalf = 20 * S;
    ctx.beginPath();
    ctx.moveTo(anchorX - brHalf, anchorY + 3.5 * S);
    ctx.lineTo(anchorX - brHalf, anchorY);
    ctx.lineTo(anchorX + brHalf, anchorY);
    ctx.lineTo(anchorX + brHalf, anchorY + 3.5 * S);
    ctx.stroke();

    // Tiny solid anchor pin at stem-bracket junction
    ctx.fillStyle = isFinalPeak ? '#047A59' : '#B8530A';
    ctx.beginPath();
    ctx.arc(anchorX, anchorY, 3.0 * S, 0, Math.PI * 2);
    ctx.fill();

    drawElevationShadow(cx, cy, cw, ch, 10 * S, 0.36);
    ctx.fillStyle = '#0F2922';
    roundRect(cx, cy, cw, ch, 10 * S);
    ctx.fill();

    ctx.fillStyle = isFinalPeak ? '#34D399' : '#F59E0B';
    ctx.beginPath();
    ctx.arc(cx + 16 * S, cy + ch * 0.5, 4.2 * S, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(pkLabel, cx + 28 * S, cy + 21.5 * S);
    ctx.restore();
  }

  // =========================================================================
  // 7) ZONE D — LOWER HERO CARD (RENEWABLE SOURCE MIX DONUT + BREAKDOWN ROWS)
  // =========================================================================
  const donutY = chartY + chartH + 26 * S;
  const donutH = by + bh - donutY - 38 * S; // ~538 * S
  drawCardShell(innerX, donutY, innerW, donutH, 18 * S, 0.56);

  // Card header
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText('RENEWABLE SOURCE MIX', innerX + 32 * S, donutY + 42 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('CLEAN PORTFOLIO  ·  100% SHARE', innerX + innerW - 32 * S, donutY + 41 * S);

  // Subtle horizontal divider under Zone D header
  ctx.strokeStyle = '#E1EDE8';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath();
  ctx.moveTo(innerX + 32 * S, donutY + 62 * S);
  ctx.lineTo(innerX + innerW - 32 * S, donutY + 62 * S);
  ctx.stroke();

  // Left Half: Radial-Gradient Donut Ring with 1.5px Crisp Inner Bevel Rim (ZERO concentric step lines!)
  const dCx = innerX + 206 * S;
  const dCy = donutY + 62 * S + (donutH - 62 * S) * 0.50;
  const dRad = 128 * S;
  const dThick = 36 * S;

  // Base matte daylight track ring
  ctx.strokeStyle = '#E6F0EC';
  ctx.lineWidth = dThick;
  ctx.beginPath();
  ctx.arc(dCx, dCy, dRad, 0, Math.PI * 2);
  ctx.stroke();

  // Exact renewable source mix (44% + 34% + 22% = 100.0%, exact sum = 640.0 GWh; unified burnt-amber & emerald!)
  const segments = [
    { name: 'Solar PV', sub: 'Utility & Rooftop Arrays', share: 0.44, color: '#C2590A', colorDark: '#9A4108' },
    { name: 'Wind Power', sub: 'Onshore & Offshore Farms', share: 0.34, color: '#047A59', colorDark: '#06523D' },
    { name: 'Hydro & BESS', sub: 'Run-of-River & Storage', share: 0.22, color: '#0D9488', colorDark: '#0F766E' },
  ];

  const donutReveal = overallP; // Locked 1:1 with live total GWh on EVERY frame!
  const totalSweep = Math.PI * 2 * donutReveal;
  let ang = -Math.PI * 0.5;
  const gapAng = 0.044;

  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const segSpan = Math.PI * 2 * seg.share;
    const drawn = Math.max(0, Math.min(segSpan - gapAng, totalSweep - (ang + Math.PI * 0.5)));
    if (drawn > 0.01) {
      // Smooth continuous radial satin gradient across ring thickness (ZERO concentric step lines!)
      const radG = ctx.createRadialGradient(dCx, dCy, dRad - dThick * 0.5, dCx, dCy, dRad + dThick * 0.5);
      radG.addColorStop(0.0, seg.colorDark);
      radG.addColorStop(0.55, seg.color);
      radG.addColorStop(1.0, seg.color);
      ctx.strokeStyle = radG;
      ctx.lineWidth = dThick;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(dCx, dCy, dRad, ang, ang + drawn);
      ctx.stroke();

      // 1.5px crisp inner bevel catchlight rim cleanly along inner arc edge
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.arc(dCx, dCy, dRad - dThick * 0.5 + 1.1 * S, ang, ang + drawn);
      ctx.stroke();
    }
    ang += segSpan;
  }

  // Center Donut Numeral locked 1:1 with exact live sum of all 12 displayed bars (0.0 GWh drift on EVERY frame!)
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#334E46';
  ctx.fillText('TOTAL OUTPUT', dCx, dCy - 28 * S);

  ctx.font = `600 ${Math.round(40 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F2922';
  ctx.fillText(`${dispTotalGwh.toFixed(1)}`, dCx, dCy + 16 * S);

  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#047857';
  ctx.fillText(`GWh  ·  ${Math.round(100 * donutReveal)}%`, dCx, dCy + 42 * S);

  // Subtle vertical hairline divider between Donut and Right Breakdown Rows
  const splitX = innerX + 392 * S;
  ctx.strokeStyle = '#DCEAE4';
  ctx.lineWidth = 1.3 * S;
  ctx.beginPath();
  ctx.moveTo(splitX, donutY + 96 * S);
  ctx.lineTo(splitX, donutY + donutH - 36 * S);
  ctx.stroke();

  // Right Half: 3 Crisp Breakdown Rows derived DIRECTLY from liveSolarTotal & liveWindHydroTotal (0.0 GWh sub-series drift!)
  const rowL = splitX + 34 * S;
  const rowW = innerX + innerW - 34 * S - rowL; // 420 * S
  const rowPitch = 110 * S;
  const rowBaseY = dCy - rowPitch; // Centered vertically with donut center dCy!

  const liveWindAmt = Math.round(liveWindHydroTotal * (34 / 56) * 10) / 10;
  const liveHydroAmt = Math.round((liveWindHydroTotal - liveWindAmt) * 10) / 10;
  const segAmts = [liveSolarTotal, liveWindAmt, liveHydroAmt]; // Exact bit-for-bit reconciliation on EVERY frame f0..f239!

  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const ry = rowBaseY + s * rowPitch;

    // Color swatch + Segment Title
    ctx.fillStyle = seg.color;
    roundRect(rowL, ry - 26 * S, 13 * S, 13 * S, 3.5 * S);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(17 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0F2922';
    ctx.fillText(seg.name, rowL + 22 * S, ry - 14 * S);

    // Exact share percentage (right-aligned) + live partitioned GWh cleanly spaced to its left
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(18 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0F2922';
    ctx.fillText(`${Math.round(seg.share * 100)}%`, rowL + rowW, ry - 14 * S);

    ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#2B4E42';
    ctx.fillText(`${segAmts[s].toFixed(1)} GWh`, rowL + rowW - 66 * S, ry - 14.5 * S);

    // Crisp editorial micro-subtitle
    ctx.textAlign = 'left';
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#334E46';
    ctx.fillText(seg.sub, rowL + 22 * S, ry + 6 * S);

    // Solid horizontal progress track synced 1:1 with donutReveal
    const barY = ry + 18 * S;
    ctx.fillStyle = '#E6F0EC';
    roundRect(rowL, barY, rowW, 10 * S, 5 * S);
    ctx.fill();

    const fillW = Math.max(10 * S, rowW * seg.share * donutReveal);
    const segG = ctx.createLinearGradient(rowL, 0, rowL + fillW, 0);
    segG.addColorStop(0.0, seg.colorDark);
    segG.addColorStop(1.0, seg.color);
    ctx.fillStyle = segG;
    roundRect(rowL, barY, fillW, 10 * S, 5 * S);
    ctx.fill();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float tNorm = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);

  // Subtle steady daylight studio camera micro-push (1.000 -> 1.016) so native 9:16 4K portrait breathes physically
  float zoom = 1.0 + 0.016 * (tNorm * tNorm * (3.0 - 2.0 * tNorm));
  vec2 pUv = (uv - 0.5) / zoom + 0.5;

  // Sharp native 4K Canvas2D sample (linearized for physically accurate L11 overhead softbox lighting)
  vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
  vec3 lin = pow(max(raw, vec3(0.0)), vec3(2.2));

  // L11_EDITORIAL_DAYLIGHT: overhead softbox directional illumination + sweeping diagonal daylight sheen across cards & charts
  float keyGrad = 0.956 + 0.064 * (1.0 - uv.x * 0.44 - (1.0 - uv.y) * 0.56);
  float sweepPos = mix(-0.20, 1.28, tNorm);
  float sheenCoord = (uv.x * 0.54 + (1.0 - uv.y) * 0.62) - sweepPos;
  float softSheen = exp(-sheenCoord * sheenCoord * 13.0) * 0.038;
  float sheenRib  = exp(-pow(sheenCoord - 0.14, 2.0) * 40.0) * 0.017;

  // Subtle studio lens depth vignette (~2.8%) preserving luminous daylight brightness
  vec2 dv = uv - vec2(0.49, 0.51);
  float vig = 1.0 - 0.052 * dot(dv, dv);

  // Fine isotropic 4K cotton-vellum paper micro-tooth (~0.6% amplitude, zero watercolor mottle)
  float tooth = (vnoise(px * 0.36) - 0.5) * 0.0085 + (hash12(floor(px * 0.5) + vec2(5.3, 11.7)) - 0.5) * 0.004;

  vec3 lit = lin * keyGrad * vig + vec3(0.96, 1.01, 0.99) * (softSheen + sheenRib) * (0.42 + 0.58 * dot(lin, vec3(0.2126, 0.7152, 0.0722)));

  // Color-preserving soft highlight shoulder capped strictly below 249/255 (0.000% clip252, crisp luminous daylight whites!)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.950), vec3(0.0)) * 0.55;
  softCap = min(softCap, vec3(0.978));

  // Triangular-PDF 1.25/255 dither -> CAMBI == 0 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_06',
  filename: 'Bright clean white vertical ESG renewable impact KPI report 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'clean_energy_esg',
  archetype: 'arch_bright_kpi_vertical',
  archetypeUsed: 'arch_bright_kpi_vertical',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
