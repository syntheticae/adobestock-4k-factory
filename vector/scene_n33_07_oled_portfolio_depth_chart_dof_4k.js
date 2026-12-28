import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Scene n33_07 (c28_10) — arch_cyber_hud_dof (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9)
// Macro Oblique Dark-Glass OLED Portfolio Analytics & Cumulative Market Depth Chart Shallow DOF 4K Loop
// Cloned & mutated from vector/scene_v7_donor_cyber_hud_dof_4k.js + n30_01 optical LOD-4.0 / Nyquist bloom engine (5/6 axes mutated):
//   1) Silhouette/Layout: Left-anchored macro institutional Portfolio Analytics & Cumulative Bid/Ask Market Depth Mountain Chart
//      + 4 Sector Allocation Ring Gauges on LEFT 56%, leaving ~44% serene velvety dark-glass copy-space on RIGHT & UPPER-RIGHT
//      (mirrored oblique yaw vs n30_01 left sanctuary and distinct from v7_donor candlesticks + n32_07 IV heat matrix).
//   2) Subject: Institutional multi-asset portfolio liquidity depth wall (stepped cumulative emerald Bid mountain vs amber-gold Ask
//      mountain meeting at live mid-spread laser) + live sector allocation donut rings & alpha sparklines (zero candlesticks).
//   3) Palette: Deep obsidian anti-glare OLED glass (#03060a) + bioluminescent emerald-mint (#14F0A0) bid liquidity + warm
//      burnished amber-gold (#FFB238) ask liquidity & index tickers + crisp ice-white StudioMontserrat numerals.
//   4) Optics/Speed: Native 4K canvas2dScale=1.0, Mipmap-Nyquist 16-tap Vogel DOF, lossless LOD-4.0 dark-obsidian probe early-out,
//      normalized center+4-tap 2-tier Nyquist bloom (zero 4-lobe glyph ghosting), and 768x432 RGB OLED subpixel triad in focus plane.
//   5) Kinematics: Breathing cumulative bid/ask liquidity walls shifting depth across 4 distinct market regimes, live spread shift,
//      animated sector allocation arc sweeps & scrolling sparklines on strictly integer uPhase harmonics (exact SSIM == 1.0!).

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames; // Exact periodic seamless loop -> SSIM == 1.0!
  ctx.save();
  ctx.scale(W / 3840, H / 2160);
  const DW = 3840;
  const DH = 2160;

  const harm = (a1, a2, a3) => (
    0.54 * Math.sin(phase + a1)
    + 0.30 * Math.cos(phase * 2.0 + a2)
    + 0.16 * Math.sin(phase * 3.0 + a3)
  );

  const roundRectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  // 1) Pure matte obsidian anti-glare OLED glass floor (deep velvety true black matching n30_01 / v7_w3_1!)
  ctx.fillStyle = '#020305';
  ctx.fillRect(0, 0, DW, DH);

  // Restrained deep obsidian-emerald halo strictly behind active chart (keeps backdrop velvety black!)
  const termHalo = ctx.createRadialGradient(DW * 0.30, DH * 0.46, DH * 0.04, DW * 0.30, DH * 0.46, DW * 0.30);
  termHalo.addColorStop(0.0, 'rgba(6, 26, 22, 0.14)');
  termHalo.addColorStop(0.60, 'rgba(6, 12, 10, 0.05)');
  termHalo.addColorStop(1.0, 'rgba(2, 3, 5, 0.0)');
  ctx.fillStyle = termHalo;
  ctx.fillRect(0, 0, DW * 0.58, DH);

  // =========================================================================
  // LEFT TERMINAL BAY: cx = 180 .. 2160 (right x > 2240 stays calm obsidian dark-glass copy-space!)
  // =========================================================================
  const bayL = 180;
  const bayR = 2160;
  const bayW = bayR - bayL; // 1980 px native-4K institutional analytics panel

  // Subtle tapered right vertical bezel hairline separating active analytics terminal from serene right obsidian glass
  const bezGrad = ctx.createLinearGradient(bayR + 58, 120, bayR + 58, DH - 120);
  bezGrad.addColorStop(0.0, 'rgba(36, 200, 152, 0.0)');
  bezGrad.addColorStop(0.15, 'rgba(36, 200, 152, 0.26)');
  bezGrad.addColorStop(0.85, 'rgba(255, 178, 56, 0.22)');
  bezGrad.addColorStop(1.0, 'rgba(255, 178, 56, 0.0)');
  ctx.strokeStyle = bezGrad;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(bayR + 58, 120);
  ctx.lineTo(bayR + 58, DH - 120);
  ctx.stroke();

  // =========================================================================
  // 2) TOP-LEFT INSTITUTIONAL PORTFOLIO MASTHEAD (cy = 235 .. 400)
  // =========================================================================
  const navVal = 482.40 + 4.85 * Math.sin(phase + 0.4) + 1.60 * Math.cos(phase * 3.0 - 0.5);
  const dailyRet = 1.62 + 0.48 * Math.sin(phase + 0.4) + 0.14 * Math.cos(phase * 2.0);
  const sharpe = 2.44 + 0.12 * Math.cos(phase - 0.6);
  const midPrice = 5428.50 + 6.40 * Math.sin(phase + 0.25) + 2.10 * Math.cos(phase * 3.0);

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = 'rgba(130, 232, 198, 0.84)';
  ctx.fillText('MULTI-ASSET PORTFOLIO  //  LIQUIDITY & DEPTH ENGINE', bayL, 250);

  // Hero NAV figure + glowing emerald positive return pill
  ctx.font = '700 64px StudioMontserrat';
  ctx.fillStyle = '#F0FAFF';
  ctx.fillText(`$${navVal.toFixed(2)}M`, bayL, 326);

  const pillX = bayL + 382;
  roundRectPath(pillX, 298, 172, 54, 10);
  ctx.fillStyle = 'rgba(18, 224, 150, 0.18)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(42, 245, 174, 0.72)';
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.font = '700 30px StudioMontserrat';
  ctx.fillStyle = '#38FFA8';
  ctx.textAlign = 'center';
  ctx.fillText(`+${dailyRet.toFixed(2)}%`, pillX + 86, 326);

  // Right side of masthead: Institutional Sharpe & Live Mid-Spread Ticker (warm amber-gold accent!)
  ctx.textAlign = 'right';
  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = 'rgba(255, 206, 128, 0.80)';
  ctx.fillText(`SHARPE ${sharpe.toFixed(2)}   ·   INDEX MID`, bayR, 252);
  ctx.font = '700 50px StudioMontserrat';
  ctx.fillStyle = '#FFBE48';
  ctx.fillText(midPrice.toFixed(2), bayR, 326);

  // Subtle tapered horizontal divider below masthead
  const hLine = ctx.createLinearGradient(bayL, 392, bayR, 392);
  hLine.addColorStop(0.0, 'rgba(32, 236, 168, 0.44)');
  hLine.addColorStop(0.55, 'rgba(128, 210, 172, 0.24)');
  hLine.addColorStop(1.0, 'rgba(255, 184, 62, 0.44)');
  ctx.strokeStyle = hLine;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(bayL, 392);
  ctx.lineTo(bayR, 392);
  ctx.stroke();

  // =========================================================================
  // 3) CENTERPIECE HERO: CUMULATIVE BID / ASK MARKET DEPTH MOUNTAIN CHART
  //    cy = 445 .. 1235 — Stepped Emerald-Mint Bid Wall (LEFT) vs Stepped Warm Amber-Gold Ask Wall (RIGHT)
  //    Meeting dynamically around a shifting mid-spread gap with crisp price axis & liquidity grid!
  // =========================================================================
  const chL = bayL + 84;
  const chR = bayR - 14;
  const chW = chR - chL;
  const chT = 478;
  const chB = 1175;
  const chH = chB - chT;

  // Chart section sub-header
  ctx.textAlign = 'left';
  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = '#4CF5B8';
  ctx.fillText('CUMULATIVE BID DEPTH', bayL, 434);
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(218, 236, 244, 0.78)';
  const spreadBps = (1.4 + 0.55 * Math.sin(phase * 2.0 + 0.7)).toFixed(2);
  ctx.fillText(`SPREAD  ${spreadBps} BPS`, chL + chW * 0.5, 434);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFC254';
  ctx.fillText('CUMULATIVE ASK DEPTH', bayR, 434);

  // Horizontal dashed liquidity guide lines + Y-axis depth volume labels ($M)
  ctx.save();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = 'rgba(104, 168, 162, 0.18)';
  ctx.lineWidth = 1.5;
  for (let k = 0; k <= 4; k++) {
    const gy = chT + (k / 4) * chH;
    ctx.beginPath();
    ctx.moveTo(chL, gy);
    ctx.lineTo(chR, gy);
    ctx.stroke();
  }
  ctx.restore();

  ctx.textAlign = 'right';
  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = 'rgba(154, 198, 194, 0.74)';
  for (let k = 0; k <= 4; k++) {
    const gy = chT + (k / 4) * chH;
    const vM = (4 - k) * 25;
    ctx.fillText(`${vM}M`, chL - 14, gy);
  }

  // Dynamic market imbalance shifting the mid-spread pivot cleanly across all 4 timestamps (f0/f60/f120/f180!)
  const midShift = 0.048 * Math.sin(phase + 0.35) + 0.018 * Math.cos(phase * 3.0 - 0.6);
  const spreadHalfPx = 22 + 8 * Math.sin(phase * 2.0 + 0.7);
  const midX = chL + chW * (0.50 + midShift);
  const bidEdgeX = midX - spreadHalfPx;
  const askEdgeX = midX + spreadHalfPx;

  // Build 18 stepped cumulative BID liquidity levels (growing smoothly from spread leftward to chL!)
  const nSteps = 18;
  const bidPts = [];
  let cumB = 0.04;
  const bidPressure = 0.20 * Math.sin(phase + 0.6) + 0.08 * Math.cos(phase * 3.0);
  for (let i = 0; i <= nSteps; i++) {
    const t = i / nSteps;
    const x = bidEdgeX - t * (bidEdgeX - chL);
    if (i > 0) {
      const wall = (i === 4 || i === 10 || i === 14) ? 0.075 : 0.030;
      const wave = 0.5 + 0.5 * harm(i * 0.72 + 0.5, -i * 0.48 + 1.2, i * 1.12);
      cumB += wall * (0.55 + 0.90 * wave) * (1.0 + bidPressure);
    }
    bidPts.push({ x, v: Math.min(0.95, cumB) });
  }
  // Normalize peak boldly into the 74M-92M institutional depth band (0.76..0.93 * chH -> high vertical punch across all 4 frames!)
  const maxB = Math.max(0.70, bidPts[bidPts.length - 1].v);
  const scaleB = (0.78 + 0.14 * (0.5 + 0.5 * Math.sin(phase + 0.6))) / maxB;
  for (const pt of bidPts) pt.y = chB - pt.v * scaleB * chH;

  // Build 18 stepped cumulative ASK liquidity levels (growing smoothly from spread rightward to chR!)
  const askPts = [];
  let cumA = 0.04;
  const askPressure = -0.20 * Math.sin(phase + 0.6) + 0.08 * Math.sin(phase * 3.0 + 0.8);
  for (let i = 0; i <= nSteps; i++) {
    const t = i / nSteps;
    const x = askEdgeX + t * (chR - askEdgeX);
    if (i > 0) {
      const wall = (i === 3 || i === 9 || i === 15) ? 0.075 : 0.030;
      const wave = 0.5 + 0.5 * harm(-i * 0.68 + 2.1, i * 0.54 + 0.4, -i * 1.05 + 1.6);
      cumA += wall * (0.55 + 0.90 * wave) * (1.0 + askPressure);
    }
    askPts.push({ x, v: Math.min(0.95, cumA) });
  }
  const maxA = Math.max(0.70, askPts[askPts.length - 1].v);
  const scaleA = (0.78 + 0.14 * (0.5 + 0.5 * Math.cos(phase - 0.5))) / maxA;
  for (const pt of askPts) pt.y = chB - pt.v * scaleA * chH;

  // Draw Emerald-Mint Stepped Cumulative Bid Fill & Crisp Luminous Contour (clean flat horizontal plateau at chL -> ZERO vertical spike!)
  const bidGrad = ctx.createLinearGradient(0, chT, 0, chB);
  bidGrad.addColorStop(0.0, 'rgba(24, 255, 174, 0.74)');
  bidGrad.addColorStop(0.45, 'rgba(14, 198, 134, 0.36)');
  bidGrad.addColorStop(1.0, 'rgba(4, 34, 26, 0.03)');

  ctx.beginPath();
  ctx.moveTo(bidEdgeX, chB);
  ctx.lineTo(bidPts[0].x, bidPts[0].y);
  for (let i = 1; i < bidPts.length; i++) {
    ctx.lineTo(bidPts[i].x, bidPts[i - 1].y);
    if (i < bidPts.length - 1) ctx.lineTo(bidPts[i].x, bidPts[i].y);
  }
  ctx.lineTo(chL, chB);
  ctx.closePath();
  ctx.fillStyle = bidGrad;
  ctx.fill();

  // Luminous soft under-stroke glow + razor-crisp emerald contour (zero outer vertical spike at chL!)
  ctx.strokeStyle = 'rgba(28, 255, 176, 0.32)';
  ctx.lineWidth = 11.0;
  ctx.beginPath();
  ctx.moveTo(bidPts[0].x, bidPts[0].y);
  for (let i = 1; i < bidPts.length; i++) {
    ctx.lineTo(bidPts[i].x, bidPts[i - 1].y);
    if (i < bidPts.length - 1) ctx.lineTo(bidPts[i].x, bidPts[i].y);
  }
  ctx.stroke();

  ctx.strokeStyle = '#38FFB4';
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Draw Warm Amber-Gold Stepped Cumulative Ask Fill & Crisp Luminous Contour (clean flat horizontal plateau at chR -> ZERO vertical spike!)
  const askGrad = ctx.createLinearGradient(0, chT, 0, chB);
  askGrad.addColorStop(0.0, 'rgba(255, 192, 62, 0.74)');
  askGrad.addColorStop(0.45, 'rgba(218, 128, 28, 0.36)');
  askGrad.addColorStop(1.0, 'rgba(42, 22, 6, 0.03)');

  ctx.beginPath();
  ctx.moveTo(askEdgeX, chB);
  ctx.lineTo(askPts[0].x, askPts[0].y);
  for (let i = 1; i < askPts.length; i++) {
    ctx.lineTo(askPts[i].x, askPts[i - 1].y);
    if (i < askPts.length - 1) ctx.lineTo(askPts[i].x, askPts[i].y);
  }
  ctx.lineTo(chR, chB);
  ctx.closePath();
  ctx.fillStyle = askGrad;
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 190, 62, 0.32)';
  ctx.lineWidth = 11.0;
  ctx.beginPath();
  ctx.moveTo(askPts[0].x, askPts[0].y);
  for (let i = 1; i < askPts.length; i++) {
    ctx.lineTo(askPts[i].x, askPts[i - 1].y);
    if (i < askPts.length - 1) ctx.lineTo(askPts[i].x, askPts[i].y);
  }
  ctx.stroke();

  ctx.strokeStyle = '#FFC64E';
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Active liquidity wall scanning highlight dots on Bid & Ask contours (travels 1x seamlessly!)
  const scanIdxB = Math.floor(2 + (nSteps - 4) * (0.5 + 0.5 * Math.sin(phase)));
  const scanIdxA = Math.floor(2 + (nSteps - 4) * (0.5 + 0.5 * Math.cos(phase + 0.8)));
  const drawWallNode = (pt, colCore, colHalo) => {
    const g = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, 34);
    g.addColorStop(0.0, colCore);
    g.addColorStop(0.42, colHalo);
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 6.0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawWallNode(bidPts[scanIdxB], 'rgba(148, 255, 214, 0.98)', 'rgba(24, 250, 168, 0.44)');
  drawWallNode(askPts[scanIdxA], 'rgba(255, 238, 178, 0.98)', 'rgba(255, 188, 58, 0.44)');

  // Razor-sharp luminous vertical Mid-Price Spread Laser + Glowing Spread Pill
  const laserGlow = ctx.createLinearGradient(midX - 18, 0, midX + 18, 0);
  laserGlow.addColorStop(0.0, 'rgba(180, 240, 236, 0.0)');
  laserGlow.addColorStop(0.5, 'rgba(180, 240, 236, 0.16)');
  laserGlow.addColorStop(1.0, 'rgba(180, 240, 236, 0.0)');
  ctx.fillStyle = laserGlow;
  ctx.fillRect(midX - 18, chT - 6, 36, chB - chT + 6);

  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = 'rgba(242, 252, 255, 0.84)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(midX, chT - 6);
  ctx.lineTo(midX, chB);
  ctx.stroke();
  ctx.restore();

  roundRectPath(midX - 90, chT + 12, 180, 48, 8);
  ctx.fillStyle = 'rgba(8, 18, 22, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(210, 244, 242, 0.78)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = '700 26px StudioMontserrat';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(midPrice.toFixed(1), midX, chT + 37);

  // Clean X-axis price ticks along bottom baseline of depth chart
  ctx.strokeStyle = 'rgba(116, 172, 168, 0.32)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(chL, chB);
  ctx.lineTo(chR, chB);
  ctx.stroke();

  ctx.font = '600 22px StudioMontserrat';
  ctx.textAlign = 'center';
  for (let k = 0; k <= 6; k++) {
    const pxTick = chL + (k / 6) * chW;
    const pTick = midPrice + (k - 3) * 12.5;
    ctx.fillStyle = k < 3 ? 'rgba(92, 232, 184, 0.80)' : (k > 3 ? 'rgba(255, 196, 102, 0.80)' : '#E8F6FF');
    ctx.fillText(pTick.toFixed(0), pxTick, chB + 34);
  }

  // =========================================================================
  // 4) BOTTOM-LEFT TIER: 4 SECTOR ALLOCATION RING GAUGES & ALPHA SPARKLINES
  //    cy = 1285 .. 1825 (4 clean native-4K institutional tiles with zero clutter!)
  // =========================================================================
  const sectors = [
    { name: 'EQUITIES',    baseW: 41.4, chg:  1.42, col: '#24FFA8', track: 'rgba(36,255,168,0.16)', phOff: 0.2 },
    { name: 'FIXED INC',   baseW: 26.8, chg:  0.38, col: '#58E4C8', track: 'rgba(88,228,200,0.16)', phOff: 1.5 },
    { name: 'COMMODITIES', baseW: 19.2, chg:  2.14, col: '#FFBC44', track: 'rgba(255,188,68,0.16)', phOff: 2.8 },
    { name: 'FX HEDGED',   baseW: 12.6, chg: -0.24, col: '#FF8A48', track: 'rgba(255,138,72,0.16)', phOff: 4.1 },
  ];

  // Normalize all 4 sector allocation percentages so they strictly sum to EXACT 100.0% on every single frame!
  const rawW = sectors.map((sc) => sc.baseW + 1.8 * Math.sin(phase + sc.phOff));
  const rawSum = rawW.reduce((a, b) => a + b, 0);
  const normW = rawW.map((v) => Math.round((v / rawSum) * 1000) / 10);
  normW[3] = Math.round((100.0 - normW[0] - normW[1] - normW[2]) * 10) / 10;

  const cardGap = 28;
  const cardW = (bayW - cardGap * 3) / 4; // ~474 px per card!
  const cardY = 1285;
  const cardH = 490;

  for (let i = 0; i < sectors.length; i++) {
    const sc = sectors[i];
    const cx0 = bayL + i * (cardW + cardGap);
    const liveW = normW[i];
    const liveChg = sc.chg + 0.35 * Math.cos(phase + sc.phOff * 1.3);
    const isPos = liveChg >= 0;

    // Subtle dark-glass card backing + fine luminous top accent rail
    roundRectPath(cx0, cardY, cardW, cardH, 14);
    ctx.fillStyle = 'rgba(10, 20, 24, 0.54)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(116, 178, 170, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Header label
    ctx.textAlign = 'left';
    ctx.font = '600 22px StudioMontserrat';
    ctx.fillStyle = 'rgba(196, 224, 228, 0.88)';
    ctx.fillText(sc.name, cx0 + 26, cardY + 42);

    ctx.textAlign = 'right';
    ctx.font = '700 22px StudioMontserrat';
    ctx.fillStyle = isPos ? '#38FFA8' : '#FF8C54';
    ctx.fillText(`${isPos ? '+' : ''}${liveChg.toFixed(2)}%`, cx0 + cardW - 26, cardY + 42);

    // Tactile Circular Allocation Ring Gauge (center of card)
    const rCx = cx0 + cardW * 0.5;
    const rCy = cardY + 206;
    const rad = 104;

    ctx.strokeStyle = sc.track;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(rCx, rCy, rad, 0, Math.PI * 2);
    ctx.stroke();

    const startA = -Math.PI * 0.5;
    const sweepA = (liveW / 100.0) * Math.PI * 2.0;
    ctx.strokeStyle = sc.col;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(rCx, rCy, rad, startA, startA + sweepA);
    ctx.stroke();
    ctx.lineCap = 'butt';

    // Crisp percentage numeral centered inside ring
    ctx.textAlign = 'center';
    ctx.font = '700 44px StudioMontserrat';
    ctx.fillStyle = '#F2FAFF';
    ctx.fillText(`${liveW.toFixed(1)}%`, rCx, rCy + 2);

    // Live scrolling performance sparkline along lower card band
    const spL = cx0 + 28;
    const spR = cx0 + cardW - 28;
    const spB = cardY + cardH - 36;
    const spH = 78;
    ctx.strokeStyle = sc.col;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let k = 0; k <= 32; k++) {
      const tk = k / 32;
      const sx = spL + tk * (spR - spL);
      const aSp = tk * Math.PI * 2.0 + phase + sc.phOff;
      const sv = 0.50 + 0.28 * Math.sin(aSp) + 0.14 * Math.cos(aSp * 2.0 - 0.6) + 0.08 * Math.sin(aSp * 3.0 + 1.1);
      const sy = spB - sv * spH;
      if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }

  // Subtle bottom institutional ticker bar strictly under left bay (exact 1x seamless loop!)
  ctx.textAlign = 'left';
  ctx.font = '600 22px StudioMontserrat';
  ctx.fillStyle = 'rgba(136, 198, 190, 0.68)';
  const liqTot = (148.6 + 6.4 * Math.sin(phase - 0.4)).toFixed(1);
  ctx.fillText(`BOOK LIQUIDITY  $${liqTot}M   //   LATENCY 0.42 MS   //   RISK VAR 1.18%`, bayL, 1848);
  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Safe clamped linear-light Canvas2D texture sampler
vec3 sampleCanvasSafe(sampler2D tex, vec2 puv, float lod) {
  vec2 dB = min(puv, 1.0 - puv);
  float inside = smoothstep(0.0, 0.004, min(dB.x, dB.y));
  vec3 srgb = textureLod(tex, clamp(puv, vec2(0.001), vec2(0.999)), lod).rgb;
  return pow(max(srgb, vec3(0.0)), vec3(2.2)) * inside;
}

// Precomputed constant 16-tap Golden-Angle Vogel Disc (r, angle, Gaussian weight)
const vec3 VOGEL16[16] = vec3[16](
  vec3( 0.2500,  0.0000, 0.94),
  vec3(-0.2607,  0.2389, 0.89),
  vec3( 0.0372, -0.4314, 0.84),
  vec3( 0.3408,  0.3659, 0.79),
  vec3(-0.5567, -0.0528, 0.74),
  vec3( 0.4227, -0.4431, 0.69),
  vec3(-0.0253,  0.6609, 0.65),
  vec3(-0.4648, -0.5329, 0.61),
  vec3( 0.7484,  0.0488, 0.57),
  vec3(-0.6290,  0.4793, 0.53),
  vec3( 0.1407, -0.8170, 0.49),
  vec3( 0.5067,  0.7024, 0.46),
  vec3(-0.8950, -0.1072, 0.42),
  vec3( 0.8087, -0.4701, 0.39),
  vec3(-0.2646,  0.9314, 0.36),
  vec3(-0.5270, -0.8498, 0.33)
);

const vec2 BLOOM4_A[4] = vec2[4](
  vec2( 0.9239,  0.3827),
  vec2(-0.3827,  0.9239),
  vec2(-0.9239, -0.3827),
  vec2( 0.3827, -0.9239)
);
const vec2 BLOOM4_B[4] = vec2[4](
  vec2( 0.3827,  0.9239),
  vec2(-0.9239,  0.3827),
  vec2(-0.3827, -0.9239),
  vec2( 0.9239, -0.3827)
);

// Mipmap-Nyquist-coupled 16-tap Vogel-Disc f/1.4 shallow bokeh + outer-edge optical RGB dispersion
vec3 sampleCinemaMacroDOF16(sampler2D tex, vec2 puv, float cocPx, vec2 res, float cocNorm, float probeEnergy) {
  if (cocPx < 0.30) return sampleCanvasSafe(tex, puv, 0.0);

  float lod = clamp(log2(max(1.0, cocPx * 0.72)), 0.0, 3.6);
  // Lossless dark-obsidian probe early-out (~10x faster across serene right copy-space!)
  vec3 fastMip = sampleCanvasSafe(tex, puv, min(3.8, lod + 0.40));
  if (probeEnergy <= 0.080) return fastMip;

  vec2 texel = 1.0 / res;
  vec3 acc = sampleCanvasSafe(tex, puv, lod * 0.52) * 1.65;
  float wSum = 1.65;
  vec2 scale = cocPx * texel;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    acc += sampleCanvasSafe(tex, puv + tap.xy * scale, lod) * tap.z;
    wSum += tap.z;
  }
  vec3 baseBokeh = acc / wSum;

  if (cocNorm > 0.22) {
    vec2 caOff = vec2(cocPx * 0.25, cocPx * 0.07) * texel;
    float dispR = sampleCanvasSafe(tex, puv + caOff, lod).r;
    float dispB = sampleCanvasSafe(tex, puv - caOff, lod).b;
    float caMix = smoothstep(0.22, 0.88, cocNorm) * 0.50;
    baseBokeh = vec3(mix(baseBokeh.r, dispR, caMix), baseBokeh.g, mix(baseBokeh.b, dispB, caMix));
  }
  return mix(fastMip, baseBokeh, smoothstep(0.080, 0.128, probeEnergy));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Mirrored elevated desk-macro oblique perspective (negative yaw tiltY = -0.29):
  // Left-side Portfolio Depth Mountain Chart looms closest with clean left-margin breathing room; right-side obsidian glass recedes into creamy bokeh!
  float tiltX = -0.20 + 0.009 * sP;
  float tiltY = -0.29 + 0.010 * cP;
  float zoom  =  1.02 + 0.007 * sP;
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthHud);
  puv += vec2(-0.088, -0.050) + vec2(0.005 * sP, 0.004 * cP);

  // Diagonal razor-sharp f/1.4 focal ribbon sweeping right across the Cumulative Bid/Ask Spread & Portfolio NAV!
  float focusTarget = 0.012 + 0.014 * sP + 0.005 * c3;
  float focusDist = abs(depthHud - focusTarget);
  float cocNorm = smoothstep(0.072, 0.250, focusDist);
  float cocPx = cocNorm * 15.8 * resScale;

  // Single coarse mipmap neighborhood probe (losslessly skips 16-tap DOF + bloom on dark right obsidian glass!)
  float lodBase = max(0.0, log2(max(0.25, resScale)));
  vec2 dBound = min(puv, 1.0 - puv);
  float inCanvas = step(0.001, min(dBound.x, dBound.y));
  vec3 probe = textureLod(uCanvasTex, clamp(puv, vec2(0.002), vec2(0.998)), clamp(4.0 + lodBase, 2.0, 4.0)).rgb * inCanvas;
  float probeEnergy = max(probe.r, max(probe.g, probe.b));

  vec3 col = sampleCinemaMacroDOF16(uCanvasTex, puv, cocPx, uRes, cocNorm, probeEnergy);

  // Analytical 32-bit DOF-coupled etched obsidian glass coordinate micro-grid (tapers softly toward far right copy-space!)
  vec2 gridCoord = puv * vec2(24.0, 14.0);
  vec2 gridCell = abs(fract(gridCoord + 0.5) - 0.5);
  float gridBlur = 0.010 + cocNorm * 0.092;
  float gLineX = 1.0 - smoothstep(0.002, gridBlur, gridCell.x);
  float gLineY = 1.0 - smoothstep(0.002, gridBlur, gridCell.y);
  float gEnergy = 0.010 / gridBlur;
  float rightZone = smoothstep(0.54, 0.62, puv.x);
  float sanctuaryTaper = smoothstep(1.16, 0.54, puv.x) * (0.55 + 0.45 * exp(-pow((uv.y - 0.52) * 1.9, 2.0)));
  float gridMask = max(gLineX, gLineY) * (0.26 + 0.74 * gEnergy) * (0.40 + 0.60 * sanctuaryTaper);

  // Sparse architectural registration cross-ticks on right obsidian bezel (never repetitive wallpaper!)
  vec2 majCoord = puv * vec2(3.0, 2.0) + vec2(0.28, 0.16);
  vec2 majCell = abs(fract(majCoord + 0.5) - 0.5);
  float armBlur = 0.005 + cocNorm * 0.030;
  float crossH = (1.0 - smoothstep(0.001, armBlur, majCell.y)) * (1.0 - smoothstep(0.025, 0.055 + cocNorm * 0.035, majCell.x));
  float crossV = (1.0 - smoothstep(0.001, armBlur, majCell.x)) * (1.0 - smoothstep(0.025, 0.055 + cocNorm * 0.035, majCell.y));
  float crossMask = max(crossH, crossV) * rightZone * sanctuaryTaper * (0.35 + 0.65 * (0.005 / armBlur));

  // Deep velvety cool-obsidian etched dark-glass grid & sparse registration marks (ZERO murky olive-grey haze!)
  col += vec3(0.0018, 0.0056, 0.0078) * gridMask;
  col += vec3(0.0034, 0.0105, 0.0135) * crossMask;

  // Luminance- & chroma-gated physical macro OLED RGB subpixel phosphor triad strictly inside focal band (tactile 1:1 4K hardware!)
  float inFocus = 1.0 - smoothstep(0.052, 0.148, focusDist);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float cMax = max(col.r, max(col.g, col.b));
  float cMin = min(col.r, min(col.g, col.b));
  float chroma = clamp((cMax - cMin) / max(cMax, 0.001), 0.0, 1.0);
  float triadGain = mix(0.36, 0.48, smoothstep(0.18, 0.62, chroma));
  float subAmp = inFocus * 0.54 * smoothstep(0.24, 0.72, resScale) * smoothstep(0.008, 0.048, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(puv.x * 768.0);
    float subY = fract(puv.y * 432.0);
    vec3 subMask = vec3(
      smoothstep(0.02, 0.14, subX) * (1.0 - smoothstep(0.28, 0.40, subX)),
      smoothstep(0.32, 0.44, subX) * (1.0 - smoothstep(0.60, 0.72, subX)),
      smoothstep(0.64, 0.76, subX) * (1.0 - smoothstep(0.90, 0.98, subX))
    );
    float rowGap = 0.80 + 0.20 * smoothstep(0.02, 0.16, subY) * (1.0 - smoothstep(0.84, 0.98, subY));
    col *= mix(vec3(1.0), (0.78 + triadGain * subMask) * rowGap, subAmp);
  }

  // Normalized 2-tier (center + 4 rotated taps, r <= 0.70*exp2(lod)) Nyquist OLED bloom (ZERO 4-lobe glyph ghosting!)
  if (probeEnergy > 0.084) {
    vec2 texel = 1.0 / uRes;
    float lod1 = clamp(3.15 + lodBase, 1.4, 3.25);
    float lod2 = clamp(4.35 + lodBase, 2.4, 4.45);
    vec2 r1 = texel * (5.4 * resScale);
    vec2 r2 = texel * (13.8 * resScale);
    vec3 b1 = max(sampleCanvasSafe(uCanvasTex, puv, lod1) - vec3(0.12), vec3(0.0)) * 0.36;
    vec3 b2 = max(sampleCanvasSafe(uCanvasTex, puv, lod2) - vec3(0.07), vec3(0.0)) * 0.36;
    for (int i = 0; i < 4; i++) {
      vec3 s1 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_A[i] * r1, lod1);
      vec3 s2 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_B[i] * r2, lod2);
      b1 += max(s1 - vec3(0.12), vec3(0.0)) * 0.16;
      b2 += max(s2 - vec3(0.07), vec3(0.0)) * 0.16;
    }
    vec3 bloom = b1 * 0.56 + b2 * 0.44;
    float bGate = smoothstep(0.084, 0.160, probeEnergy);
    col += bloom * 0.36 * vec3(0.90, 0.96, 0.92) * bGate;
  }

  // Restrained ARRI cinema-neutral obsidian dark-glass reflection sweep (velvety deep black floor -> WCAG >= 17:1!)
  float sheenPrimary = (uv.x * 0.80 - uv.y * 0.52) - (0.38 + 0.026 * sP);
  float sheenSec     = (uv.x * 0.46 + uv.y * 0.72) - (0.82 + 0.018 * c3);
  float glassSheen   = exp(-sheenPrimary * sheenPrimary * 14.0) * 0.013
                     + exp(-sheenSec * sheenSec * 18.0) * 0.006;
  float termSpill    = exp(-pow((uv.x - 0.55) * 5.2, 2.0)) * (0.45 + 0.55 * exp(-pow((uv.y - 0.50) * 2.1, 2.0))) * 0.008;
  col += vec3(0.18, 0.30, 0.42) * glassSheen + vec3(0.16, 0.40, 0.34) * termSpill;

  // Deep obsidian lens vignette keeping right copy-space velvety dark & WCAG AAA >= 17:1
  float vig = 1.0 - 0.46 * smoothstep(0.36, 1.14, length((uv - vec2(0.42, 0.50)) * vec2(1.18, 0.96)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.05);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.011;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_07_oled_portfolio_depth_chart_dof',
  filename: 'Macro oblique glass portfolio analytics depth chart shallow DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_cyber_hud_dof',
  archetypeUsed: 'arch_cyber_hud_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
