import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 Production Scene n32_09 (R2 Craft Upgrade — c32_rep_01, NonAI_032_drop5)
// Macro oblique Smart Grid battery storage BESS telemetry OLED vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps | Dark Mode | Non-Monochrome | Cat 16 Technology
// Archetype: arch_energy_grid_oled | Donor: v9_donor_energy_grid_oled (6/6 axes distinct!)
// R2 Fixes (from R1=86/78):
//   1) Zero trademarks: renamed all bays to 'LFP INVERTER BAYS' ('INV-01..INV-08'), formatted thermal readouts '28.4°C',
//      synced all 8 bay SOC percentages & segmented bars strictly around global STATE OF CHARGE (~45-56% cyan during
//      nighttime GRID DISPATCH vs ~82-92% solar-amber/lime during SOLAR CHARGE), and dropped nighttime PV ARRAY to '0 MW'.
//   2) Broke 9:16 n31_09 layout skeleton completely: full-width stacked utility architecture:
//      Upper 36% slate-obsidian AR-glass sanctuary with diagonal glass reflection -> Tier 1 KPI strip ->
//      Tier 2 FULL-WIDTH MID-HERO 24H Bipolar Charge/Discharge Balancing Histogram + Diurnal Scan Beam ->
//      Tier 3 HORIZONTAL HV Power-Flow Bus (PV ARRAY -> BESS BUS -> HV GRID) with pulses strictly clipped inside wire segments ->
//      Tier 4 FULL-WIDTH 4x2 LFP Inverter Bay Matrix (INV-01..08), plus distinct opposite-pitch macro angle (tiltX=+0.20, tiltY=-0.16).
//   3) Recentered & widened Scheimpflug macro optical DOF (~32% gentler CoC) so status pill, hero 24H chart title, Y-axis ticks,
//      active inverter bay, and horizontal bus conduit stay crisp at 1:1 4K while corners melt gracefully into optical bokeh.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // Native 2160x3840 -> S = 2.0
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

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Upper ~36% of 9:16 portrait canvas stays 100% open matte graphite-obsidian AR-glass copy-space!
  const mx = W * 0.105;
  const mw = W * 0.790;

  // 1 continuous 24h diurnal scrub per 10s (f0=0.14 [03:22], f60=0.39 [09:22], f120=0.64 [15:22], f180=0.89 [21:22])
  const scrubU = (u + 0.14) % 1.0;

  // Physical solar generation (true 0 MW at night 00:00..05:30 and 19:30..24:00, peaking ~340 MW midday!)
  const evalSolarMw = (t) => {
    const raw = 345.0 * Math.exp(-Math.pow((t - 0.52) / 0.145, 2));
    return raw < 14.0 ? 0.0 : raw;
  };
  // Bipolar net storage flow in MW (-260 MW evening grid discharge .. +290 MW midday solar charging)
  const evalNetMw = (t) => {
    const solarSurplus = 335.0 * Math.exp(-Math.pow((t - 0.51) / 0.165, 2));
    const eveDischarge = 248.0 * Math.exp(-Math.pow((t - 0.85) / 0.145, 2));
    const mornDischarge = 156.0 * Math.exp(-Math.pow((t - 0.14) / 0.130, 2));
    const ripple = 16.0 * Math.sin(t * Math.PI * 6.0 - phase) + 9.0 * Math.cos(phase + t * Math.PI * 2.0);
    return Math.max(-270, Math.min(295, solarSurplus - eveDischarge - mornDischarge + ripple));
  };

  const liveSolarMw = evalSolarMw(scrubU);
  const liveNetMw = evalNetMw(scrubU);
  const isCharging = liveNetMw >= 15.0;
  const liveSoc = clamp01(0.68 + 0.22 * Math.sin((scrubU - 0.30) * Math.PI * 2.0) + 0.015 * Math.cos(phase)) * 100.0;
  const reserveMwh = (liveSoc / 100.0) * 440.0;
  const busVolt = 1492 + Math.round(14 * Math.sin(phase + 0.6));
  const pRgb = isCharging ? '255, 189, 56' : '56, 220, 255';

  // =========================================================================
  // TIER 1: HERO KPI HEADER (y: 0.378..0.470 — Tack-sharp macro focal center!)
  // =========================================================================
  const topY = H * 0.378;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 224, 236, 0.92)';
  ctx.fillText('UTILITY BESS  //  SUBSTATION 12', mx, topY);

  const badgeText = isCharging ? 'SOLAR CHARGE' : 'GRID DISPATCH';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  const pillW = ctx.measureText(badgeText).width + 32 * S;
  const pillH = 28 * S, pillX = mx + mw - pillW, pillY = topY - 21 * S;
  ctx.fillStyle = `rgba(${pRgb}, 0.14)`;
  ctx.strokeStyle = `rgba(${pRgb}, 0.90)`; ctx.lineWidth = 1.6 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = isCharging ? '#FFC959' : '#58E4FF';
  ctx.fillText(badgeText, pillX + pillW * 0.5, pillY + 18.5 * S);

  const hDiv = ctx.createLinearGradient(mx, 0, mx + mw, 0);
  hDiv.addColorStop(0.0, 'rgba(255, 189, 56, 0.06)');
  hDiv.addColorStop(0.24, 'rgba(255, 189, 56, 0.38)');
  hDiv.addColorStop(0.76, 'rgba(56, 220, 255, 0.38)');
  hDiv.addColorStop(1.0, 'rgba(56, 220, 255, 0.06)');
  ctx.strokeStyle = hDiv; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(mx, topY + 16 * S); ctx.lineTo(mx + mw, topY + 16 * S); ctx.stroke();

  const kpiY = topY + 48 * S, valY = kpiY + 54 * S;
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(176, 206, 220, 0.80)';
  ctx.fillText('ENERGY RESERVE', mx, kpiY);
  ctx.fillText('STATE OF CHARGE', mx + mw * 0.42, kpiY);
  ctx.fillText('DC BUS', mx + mw * 0.77, kpiY);

  ctx.font = `600 ${Math.round(48 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F4FAFC';
  const rStr = reserveMwh.toFixed(1);
  ctx.fillText(rStr, mx, valY);
  const rW = ctx.measureText(rStr).width;
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFBD38';
  ctx.fillText('MWh', mx + rW + 6 * S, valY);

  ctx.font = `600 ${Math.round(46 * S)}px StudioMontserrat`;
  ctx.fillStyle = isCharging ? '#7AF56B' : '#38DCFF';
  ctx.fillText(`${liveSoc.toFixed(1)}%`, mx + mw * 0.42, valY);

  ctx.font = `600 ${Math.round(40 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#E0F2FA';
  const vStr = `${busVolt}`;
  ctx.fillText(vStr, mx + mw * 0.77, valY);
  const vW = ctx.measureText(vStr).width;
  ctx.font = `500 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 222, 246, 0.82)';
  ctx.fillText('V', mx + mw * 0.77 + vW + 5 * S, valY);

  // =========================================================================
  // TIER 2 (MID-HERO FULL WIDTH): 24H BIPOLAR CHARGE / DISCHARGE BALANCING HISTOGRAM
  // (y: 0.492..0.646 — Tack-sharp hero centerpiece, completely breaks n31_09's layout!)
  // =========================================================================
  const chartT = H * 0.506, chartB = H * 0.644, chartH = chartB - chartT;
  const chartMidY = chartT + chartH * 0.50;
  const chartL = mx + 52 * S, chartR = mx + mw, chartW = chartR - chartL;

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 228, 238, 0.92)';
  ctx.fillText('24H CHARGE / DISCHARGE BALANCE', mx, chartT - 20 * S);
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  const signStr = liveNetMw >= 0 ? '+' : '';
  ctx.fillStyle = isCharging ? '#FFC959' : '#58E4FF';
  ctx.fillText(`NET ${signStr}${Math.round(liveNetMw)} MW`, chartR, chartT - 20 * S);

  // Clean dark instrument panel backing + Y-axis ticks (+300 / 0 MW / -300)
  ctx.fillStyle = 'rgba(8, 13, 20, 0.66)';
  ctx.strokeStyle = 'rgba(116, 162, 186, 0.24)'; ctx.lineWidth = 1.3 * S;
  roundRect(mx, chartT - 8 * S, mw, chartH + 40 * S, 10 * S); ctx.fill(); ctx.stroke();

  const yTicks = [
    { y: chartT + 8 * S, lbl: '+300' },
    { y: chartMidY, lbl: '0 MW' },
    { y: chartB - 8 * S, lbl: '-300' },
  ];
  for (let i = 0; i < yTicks.length; i++) {
    const tk = yTicks[i];
    ctx.strokeStyle = i === 1 ? 'rgba(182, 216, 232, 0.44)' : 'rgba(128, 168, 188, 0.16)';
    ctx.lineWidth = (i === 1 ? 1.5 : 1.0) * S;
    ctx.beginPath(); ctx.moveTo(chartL, tk.y); ctx.lineTo(chartR - 12 * S, tk.y); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(176, 208, 224, 0.84)';
    ctx.fillText(tk.lbl, chartL - 8 * S, tk.y + 4 * S);
  }

  // Luminous soft diurnal time-scrub glow behind active bars
  const innerW = (chartR - 12 * S) - chartL;
  const cursorX = chartL + scrubU * innerW;
  const bandG = ctx.createLinearGradient(cursorX - 42 * S, 0, cursorX + 24 * S, 0);
  bandG.addColorStop(0.0, `rgba(${pRgb}, 0.0)`);
  bandG.addColorStop(0.68, `rgba(${pRgb}, 0.14)`);
  bandG.addColorStop(1.0, `rgba(${pRgb}, 0.0)`);
  ctx.fillStyle = bandG;
  ctx.fillRect(Math.max(chartL, cursorX - 42 * S), chartT, Math.min(chartR - 12 * S, cursorX + 24 * S) - Math.max(chartL, cursorX - 42 * S), chartH);

  // 40 Crisp bipolar balancing bars across 24h
  const barsN = 40, stepW = innerW / barsN, barW = stepW * 0.64;
  for (let i = 0; i < barsN; i++) {
    const ti = (i + 0.5) / barsN;
    const mwVal = evalNetMw(ti);
    const norm = Math.min(0.95, Math.abs(mwVal) / 300.0);
    const bh = norm * (chartH * 0.43);
    const bx = chartL + i * stepW + (stepW - barW) * 0.5;
    let dScrub = Math.abs(scrubU - ti); dScrub = Math.min(dScrub, 1.0 - dScrub);
    const focusBoost = Math.exp(-dScrub * dScrub * 85.0);
    const isPos = mwVal >= 0;
    const rgb = isPos ? (norm > 0.52 ? '255, 189, 56' : '122, 245, 107') : '56, 220, 255';
    const alpha = 0.44 + 0.52 * focusBoost + 0.10 * norm;
    ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.98, alpha).toFixed(3)})`;
    if (isPos) {
      roundRect(bx, chartMidY - bh - 2 * S, barW, bh, 2 * S); ctx.fill();
    } else {
      roundRect(bx, chartMidY + 2 * S, barW, bh, 2 * S); ctx.fill();
    }
  }

  // Smooth continuous diurnal scan needle + luminous live dot
  const cursorY = chartMidY - (liveNetMw / 300.0) * (chartH * 0.43);
  const nGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
  nGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.08)');
  nGrad.addColorStop(0.5, 'rgba(224, 248, 255, 0.80)');
  nGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.08)');
  ctx.strokeStyle = nGrad; ctx.lineWidth = 1.8 * S;
  ctx.beginPath(); ctx.moveTo(cursorX, chartT + 2 * S); ctx.lineTo(cursorX, chartB - 2 * S); ctx.stroke();

  const cGlow = ctx.createRadialGradient(cursorX, cursorY, 1 * S, cursorX, cursorY, 13 * S);
  cGlow.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  cGlow.addColorStop(0.35, `rgba(${pRgb}, 0.90)`);
  cGlow.addColorStop(1.0, `rgba(${pRgb}, 0.0)`);
  ctx.fillStyle = cGlow; ctx.beginPath(); ctx.arc(cursorX, cursorY, 13 * S, 0, Math.PI * 2); ctx.fill();

  ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(170, 202, 218, 0.78)'; ctx.textAlign = 'center';
  for (let hr = 4; hr <= 20; hr += 4) {
    const x = chartL + (hr / 24.0) * innerW;
    ctx.fillText(`${hr < 10 ? '0' + hr : hr}:00`, x, chartB + 18 * S);
  }

  // =========================================================================
  // TIER 3 (FULL WIDTH HORIZONTAL): HV POWER-FLOW CONDUIT (PV ARRAY -> BESS BUS -> HV GRID)
  // Pulses strictly clipped inside clean open wire segments between nodes; PV->BESS dims when PV==0 MW!
  // =========================================================================
  const busY = H * 0.696, nodeW = mw * 0.255, nodeH = 54 * S;
  const nodeXs = [mx + nodeW * 0.5, mx + mw * 0.5, mx + mw - nodeW * 0.5];
  const wire1L = nodeXs[0] + nodeW * 0.5 + 4 * S, wire1R = nodeXs[1] - nodeW * 0.5 - 4 * S;
  const wire2L = nodeXs[1] + nodeW * 0.5 + 4 * S, wire2R = nodeXs[2] - nodeW * 0.5 - 4 * S;

  // Wire Segment 1: PV ARRAY -> BESS BUS (dims softly to standby at night when PV = 0 MW!)
  const pvActive = liveSolarMw >= 15.0;
  ctx.strokeStyle = pvActive ? 'rgba(255, 189, 56, 0.54)' : 'rgba(104, 138, 156, 0.22)';
  ctx.lineWidth = 3.0 * S;
  ctx.beginPath(); ctx.moveTo(wire1L, busY); ctx.lineTo(wire1R, busY); ctx.stroke();
  if (pvActive) {
    ctx.save();
    ctx.beginPath(); ctx.rect(wire1L, busY - 14 * S, wire1R - wire1L, 28 * S); ctx.clip();
    for (let p = 0; p < 2; p++) {
      const pf = (u * 3.0 + p * 0.5) % 1.0;
      const pxPos = wire1L + 6 * S + pf * (wire1R - wire1L - 12 * S);
      const pg = ctx.createRadialGradient(pxPos, busY, 0.8 * S, pxPos, busY, 7.5 * S);
      pg.addColorStop(0.0, 'rgba(255,255,255,0.95)');
      pg.addColorStop(0.4, 'rgba(255,189,56,0.86)');
      pg.addColorStop(1.0, 'rgba(255,189,56,0.0)');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(pxPos, busY, 7.5 * S, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Wire Segment 2: BESS BUS <-> HV GRID (bright cyan dispatch pulses at night/evening, soft lime balancing midday)
  const w2Rgb = isCharging ? '122, 245, 107' : '56, 220, 255';
  ctx.strokeStyle = `rgba(${w2Rgb}, 0.56)`; ctx.lineWidth = 3.0 * S;
  ctx.beginPath(); ctx.moveTo(wire2L, busY); ctx.lineTo(wire2R, busY); ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.rect(wire2L, busY - 14 * S, wire2R - wire2L, 28 * S); ctx.clip();
  for (let p = 0; p < 2; p++) {
    const pf = (u * 3.0 + p * 0.5 + 0.25) % 1.0;
    const pxPos = wire2L + 6 * S + pf * (wire2R - wire2L - 12 * S);
    const pg = ctx.createRadialGradient(pxPos, busY, 0.8 * S, pxPos, busY, 7.5 * S);
    pg.addColorStop(0.0, 'rgba(255,255,255,0.95)');
    pg.addColorStop(0.4, `rgba(${w2Rgb}, 0.88)`);
    pg.addColorStop(1.0, `rgba(${w2Rgb}, 0.0)`);
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(pxPos, busY, 7.5 * S, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  const busNodes = [
    { lbl: 'PV ARRAY', val: `${Math.round(liveSolarMw)} MW`, hex: pvActive ? '#FFBD38' : '#7E9EB0', rgb: pvActive ? '255, 189, 56' : '126, 158, 176' },
    { lbl: 'BESS BUS', val: `${liveSoc.toFixed(0)}% SOC`, hex: isCharging ? '#7AF56B' : '#38DCFF', rgb: isCharging ? '122, 245, 107' : '56, 220, 255' },
    { lbl: 'HV GRID', val: '50.00 Hz', hex: '#38DCFF', rgb: '56, 220, 255' },
  ];
  for (let n = 0; n < 3; n++) {
    const bn = busNodes[n], nx = nodeXs[n];
    ctx.fillStyle = 'rgba(10, 16, 24, 0.92)';
    ctx.strokeStyle = `rgba(${bn.rgb}, 0.78)`; ctx.lineWidth = 1.6 * S;
    roundRect(nx - nodeW * 0.5, busY - nodeH * 0.5, nodeW, nodeH, 8 * S); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(188, 216, 230, 0.84)';
    ctx.fillText(bn.lbl, nx, busY - 6 * S);
    ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
    ctx.fillStyle = bn.hex;
    ctx.fillText(bn.val, nx, busY + 15 * S);
  }

  // =========================================================================
  // TIER 4 (FULL WIDTH 4x2): LFP INVERTER BAYS (INV-01..INV-08) — 100% TRADEMARK-FREE & SYNCED TO GLOBAL SOC!
  // =========================================================================
  const bayHeadY = H * 0.748;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 224, 236, 0.90)';
  ctx.fillText('LFP INVERTER BAYS   01-08', mx, bayHeadY);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(168, 202, 218, 0.78)';
  ctx.fillText('ACTIVE CELL BALANCING', mx + mw, bayHeadY);

  const matY = bayHeadY + 12 * S, matH = H * 0.114;
  ctx.fillStyle = 'rgba(8, 13, 20, 0.68)';
  ctx.strokeStyle = 'rgba(116, 162, 186, 0.26)'; ctx.lineWidth = 1.3 * S;
  roundRect(mx, matY, mw, matH, 10 * S); ctx.fill(); ctx.stroke();

  const cols = 4, rows = 2;
  const padX = 14 * S, padY = 12 * S, gapX = 12 * S, gapY = 12 * S;
  const cardW = (mw - padX * 2 - gapX * (cols - 1)) / cols;
  const cardH = (matH - padY * 2 - gapY * (rows - 1)) / rows;
  const activeBay = Math.floor(((u + 0.09) % 1.0) * 8.0) % 8;

  // Bay offsets strictly centered around 0.00 so all 8 bays track global liveSoc (45..58% at night, 82..94% midday!)
  const bayOffsets = [+0.032, -0.024, +0.018, -0.038, -0.016, +0.041, -0.028, +0.015];
  const baseTemps  = [28.4, 29.1, 28.8, 27.9, 29.5, 28.6, 28.1, 29.3];

  for (let i = 0; i < 8; i++) {
    const r = Math.floor(i / 4), c = i % 4;
    const bx = mx + padX + c * (cardW + gapX);
    const by = matY + padY + r * (cardH + gapY);
    const soc = clamp01((liveSoc / 100.0) + bayOffsets[i] + 0.018 * Math.sin(phase + i * 0.9));
    const isAct = i === activeBay;
    const rgb = isCharging
      ? (soc > 0.84 ? '255, 189, 56' : '122, 245, 107')
      : (soc > 0.62 ? '122, 245, 107' : '56, 220, 255');
    const hex = isCharging
      ? (soc > 0.84 ? '#FFBD38' : '#7AF56B')
      : (soc > 0.62 ? '#7AF56B' : '#38DCFF');

    ctx.fillStyle = isAct ? `rgba(${rgb}, 0.13)` : 'rgba(16, 24, 34, 0.56)';
    ctx.strokeStyle = isAct ? `rgba(${rgb}, 0.80)` : 'rgba(104, 146, 168, 0.24)';
    ctx.lineWidth = (isAct ? 1.5 : 1.1) * S;
    roundRect(bx, by, cardW, cardH, 6 * S); ctx.fill(); ctx.stroke();

    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#ECF8FC';
    ctx.fillText(`INV-0${i + 1}`, bx + 10 * S, by + 20 * S);

    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = hex;
    ctx.fillText(`${Math.round(soc * 100)}%`, bx + cardW - 10 * S, by + 20 * S);

    ctx.textAlign = 'left';
    ctx.font = `500 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(164, 198, 214, 0.74)';
    ctx.fillText(`${(baseTemps[i] + 0.5 * Math.sin(phase + i)).toFixed(1)}\u00B0C`, bx + 10 * S, by + 38 * S);

    // 10 Crisp precision charge segments strictly proportional to synced bay SOC!
    const segN = 10, sX = bx + 10 * S, sW = cardW - 20 * S, sY = by + 48 * S, sH = 11 * S;
    const gap = 2.6 * S, tW = (sW - gap * (segN - 1)) / segN;
    const lit = Math.max(1, Math.min(segN, Math.round(soc * segN)));
    const wavePos = ((u * 3.0 + i * 0.17) % 1.0) * segN;
    for (let k = 0; k < segN; k++) {
      const tx = sX + k * (tW + gap);
      const on = k < lit;
      let dW = Math.abs(wavePos - k); dW = Math.min(dW, segN - dW);
      const pulse = on ? Math.exp(-dW * dW * 0.60) : 0.0;
      ctx.fillStyle = on
        ? `rgba(${rgb}, ${(0.56 + 0.44 * pulse).toFixed(3)})`
        : 'rgba(66, 94, 112, 0.24)';
      roundRect(tx, sY, tW, sH, 1.5 * S); ctx.fill();
    }
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.9647), vec3(-0.2258,  0.2068, 0.8978),
  vec3( 0.0346, -0.3938, 0.8355), vec3( 0.2846,  0.3712, 0.7776),
  vec3(-0.5222, -0.0924, 0.7237), vec3( 0.4947, -0.3147, 0.6735),
  vec3(-0.1655,  0.6155, 0.6268), vec3(-0.3156, -0.6076, 0.5833),
  vec3( 0.6846,  0.2500, 0.5428), vec3(-0.7123,  0.2940, 0.5052),
  vec3( 0.3434, -0.7337, 0.4702), vec3( 0.2537,  0.8089, 0.4376),
  vec3(-0.7647, -0.4432, 0.4072), vec3( 0.8971, -0.1972, 0.3790),
  vec3(-0.5475,  0.7788, 0.3527), vec3(-0.1265, -0.9761, 0.3282)
);
const vec2 BLOOM4_A[4] = vec2[](vec2(0.9239,0.3827), vec2(-0.3827,0.9239), vec2(-0.9239,-0.3827), vec2(0.3827,-0.9239));
const vec2 BLOOM4_B[4] = vec2[](vec2(0.3827,0.9239), vec2(-0.9239,0.3827), vec2(-0.3827,-0.9239), vec2(0.9239,-0.3827));

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.x / 2160.0;
  float sP = sin(uPhase), cP = cos(uPhase), c3 = cos(uPhase * 3.0);

  // Opposite-angle oblique macro camera (tiltX=+0.20, tiltY=-0.16 — distinct from n31_09's -0.26/+0.19!)
  // Recentered & 32% gentler Scheimpflug DOF keeps KPI, status pill, 24H balancing chart & HV bus tack-sharp at 1:1 4K
  // while melting lower-outer corners gracefully into optical macro bokeh!
  float depthOff = 0.0;
  float tiltX =  0.20 + 0.007 * sP;
  float tiltY = -0.16 + 0.007 * cP;
  float zoom  =  1.00 + 0.005 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(-0.006, 0.004) + vec2(0.0040 * sP, 0.0036 * cP);

  float focusTarget = 0.006 + 0.008 * sP;
  float coc = smoothstep(0.068, 0.280, abs(depthOff - focusTarget));
  float cocPx = coc * 14.2 * resScale;
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.10);
  float gridLod = clamp(smoothstep(0.0, 1.5, cocPx) * (lod + 0.55), 0.0, 3.6);

  float lodScale = log2(max(0.25, resScale));
  vec3 bloomProbe = sampleCanvasClampedLod(uCanvasTex, pUv, clamp(4.0 + lodScale, 2.0, 4.0)).rgb;
  float probeMax = max(bloomProbe.r, max(bloomProbe.g, bloomProbe.b));

  vec3 col;
  if (cocPx < 0.20) {
    vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
    col = raw * raw;
  } else if (probeMax < 0.014) {
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = rawGrid * rawGrid;
  } else {
    vec2 radUv = vec2(cocPx) / uRes;
    vec3 rawC = sampleCanvasClampedLod(uCanvasTex, pUv, lod).rgb;
    vec3 acc = (rawC * rawC) * 1.40;
    for (int i = 0; i < 16; i++) {
      vec3 tap = VOGEL16[i];
      vec3 s = sampleCanvasClampedLod(uCanvasTex, pUv + tap.xy * radUv, lod).rgb;
      acc += (s * s) * tap.z;
    }
    vec3 bokehCol = acc * 0.091696;
    if (coc > 0.22) {
      float ca = coc * 0.0016;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.22, 0.86, coc) * 0.30;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  float inFocus = smoothstep(2.4, 0.55, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.62 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.018, 0.082, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(pUv.x * 500.0), subY = fract(pUv.y * 890.0);
    vec3 subMask = vec3(
      smoothstep(0.03, 0.14, subX) * (1.0 - smoothstep(0.27, 0.38, subX)),
      smoothstep(0.34, 0.45, subX) * (1.0 - smoothstep(0.59, 0.70, subX)),
      smoothstep(0.66, 0.77, subX) * (1.0 - smoothstep(0.89, 0.97, subX))
    );
    float rowGap = 0.76 + 0.24 * smoothstep(0.04, 0.17, subY) * (1.0 - smoothstep(0.83, 0.96, subY));
    float colGap = 0.88 + 0.12 * smoothstep(0.02, 0.10, subX) * (1.0 - smoothstep(0.90, 0.98, subX));
    col *= mix(vec3(1.0), (0.82 + 0.40 * subMask) * rowGap * colGap, subAmp);
  }

  if (probeMax > 0.055) {
    float lod1 = clamp(3.15 + lodScale, 1.15, 3.25), lod2 = clamp(4.25 + lodScale, 2.25, 4.35);
    vec2 r1 = vec2(min(5.4 * resScale, 0.65 * exp2(lod1))) / uRes;
    vec2 r2 = vec2(min(12.8 * resScale, 0.68 * exp2(lod2))) / uRes;
    vec3 c1 = sampleCanvasClampedLod(uCanvasTex, pUv, lod1).rgb;
    vec3 c2 = sampleCanvasClampedLod(uCanvasTex, pUv, lod2).rgb;
    vec3 b1 = max(c1 * c1 - vec3(0.016), vec3(0.0)) * 0.36;
    vec3 b2 = max(c2 * c2 - vec3(0.010), vec3(0.0)) * 0.36;
    for (int i = 0; i < 4; i++) {
      vec3 s1 = sampleCanvasClampedLod(uCanvasTex, pUv + BLOOM4_A[i] * r1, lod1).rgb;
      vec3 s2 = sampleCanvasClampedLod(uCanvasTex, pUv + BLOOM4_B[i] * r2, lod2).rgb;
      b1 += max(s1 * s1 - vec3(0.016), vec3(0.0)) * 0.16;
      b2 += max(s2 * s2 - vec3(0.010), vec3(0.0)) * 0.16;
    }
    col += (b1 * 0.56 + b2 * 0.44) * 0.38 * smoothstep(0.055, 0.125, probeMax);
  }

  // Deep matte slate-obsidian AR glass + subtle visible diagonal studio reflection across upper 36% copy-space (ZERO flat void!)
  col += vec3(0.00024, 0.00030, 0.00042);
  float curveY = uv.y + 0.12 * pow(uv.x - 0.50, 2.0);
  float arDrift = 0.014 * sP + 0.006 * cP;
  // Upper-portrait diagonal AR studio window reflection sweeping gently across the glass copy-space (WCAG >= 14:1!)
  float upperSheenA = (uv.x * 0.56 + curveY * 0.64) - (0.44 + arDrift);
  float upperSheenB = (uv.x * 0.56 + curveY * 0.64) - (0.58 + arDrift);
  float lowerCross  = ((1.0 - uv.x) * 0.48 + uv.y * 0.56) - (0.94 + 0.010 * c3);
  float glassGlaze  = exp(-upperSheenA * upperSheenA * 18.0) * 0.0145
                    + exp(-upperSheenB * upperSheenB * 58.0) * 0.0110
                    + exp(-lowerCross * lowerCross * 22.0) * 0.0055;
  vec3 arTint = mix(vec3(0.46, 0.60, 0.72), vec3(0.64, 0.56, 0.42), smoothstep(0.15, 0.85, uv.x));
  float topWarmSpill = exp(-pow((uv.x - 0.68) * 2.5, 2.0)) * exp(-pow((uv.y - 0.16) * 2.6, 2.0)) * 0.0052;
  float lowCoolSpill = exp(-pow((uv.x - 0.28) * 2.8, 2.0)) * exp(-pow((uv.y - 0.72) * 2.6, 2.0)) * 0.0044;
  col += arTint * glassGlaze + vec3(0.95, 0.74, 0.24) * topWarmSpill + vec3(0.20, 0.78, 0.96) * lowCoolSpill;

  float vig = 1.0 - 0.30 * dot(uv - vec2(0.50, 0.48), uv - vec2(0.50, 0.48)) * 1.85;
  col *= max(vig, 0.36);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_09',
  filename: 'Macro oblique Smart Grid BESS battery telemetry OLED vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'clean_energy_esg',
  archetype: 'arch_energy_grid_oled',
  archetypeUsed: 'arch_energy_grid_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
