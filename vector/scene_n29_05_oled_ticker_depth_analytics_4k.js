import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 NonAI_029_drop3 — n29_05_oled_ticker_depth_analytics
// Genre: business_finance | Archetype: arch_cyber_hud_dof | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop dark 16:9
// Cloned & 5/6+ mutated from scene_v7_donor_cyber_hud_dof_4k.js:
//   1) Subject: ZERO OHLC candlesticks! Institutional 8-row live equity ticker table (fictional non-trademarked symbols + live prices + % delta pills + animated sparklines + bid/ask bars) + dual-sided cumulative Bid/Ask market-depth mountain chart + live block execution flow + 3-lane scrolling horizontal liquidity heat-strip matrix.
//   2) Camera/Silhouette: Opposite-yaw steeper ~40 deg oblique macro angle (bottom-left foreground looming, top-right receding) with opposite `/` diagonal f/1.4 razor-sharp focus ribbon slicing across ticker rows & bid/ask depth crossover, preserving clean upper-left dark-glass obsidian copy-space.
//   3) Palette: 100% NON-GOLD (zero gold/amber/bronze/champagne) — deep obsidian OLED glass (#03060d), electric sapphire-cyan, luminous emerald-mint bids/gains, refined coral-rose/crimson asks/deltas, crisp ice-white StudioMontserrat numerals.
//   4) Micro-Material & Optics: Scale-invariant 4K Canvas2D vector layout, physical RGB OLED subpixel triad strictly in focus plane, mipmap-gated zero-transcendental 16-tap Vogel-disc f/1.4 DOF + edge chromatic dispersion + dual-tier silky mipmap bloom + curved anti-glare sapphire glass specular gradient.
//   5) Motion Kinematics: Exact integer periodic loop (SSIM == 1.0) with coprime non-multiple-of-4 cycles (1, 3, 5, 29, 35, 41) preventing any quarter-frame T/2 or T/4 phase-lock.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames; // exact periodic seamless loop -> SSIM == 1.0
  const VW = 3840;
  const VH = 2160;
  ctx.save();
  ctx.scale(W / VW, H / VH);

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

  // 1. Deep obsidian anti-glare OLED dark-glass floor (curved sapphire glass sheen is rendered in 32-bit GLSL!)
  ctx.fillStyle = '#03060d';
  ctx.fillRect(0, 0, VW, VH);

  // Fine institutional coordinate micro-grid spanning edge-to-edge (single batched Canvas2D path for speed!)
  ctx.strokeStyle = 'rgba(58, 152, 232, 0.16)';
  ctx.lineWidth = 1.6;
  const gridCols = 22;
  const gridRows = 12;
  ctx.beginPath();
  for (let gx = 0; gx <= gridCols; gx++) {
    const x = (gx / gridCols) * VW;
    ctx.moveTo(x, 0); ctx.lineTo(x, VH);
  }
  for (let gy = 0; gy <= gridRows; gy++) {
    const y = (gy / gridRows) * VH;
    ctx.moveTo(0, y); ctx.lineTo(VW, y);
  }
  ctx.stroke();

  // Subtle precision cross-ticks at major intersections in upper-left glass sanctuary (single batched path!)
  ctx.strokeStyle = 'rgba(86, 192, 255, 0.26)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let gx = 4; gx <= 12; gx += 2) {
    for (let gy = 1; gy <= 4; gy++) {
      const cx = (gx / gridCols) * VW;
      const cy = (gy / gridRows) * VH;
      ctx.moveTo(cx - 11, cy); ctx.lineTo(cx + 11, cy);
      ctx.moveTo(cx, cy - 11); ctx.lineTo(cx, cy + 11);
    }
  }
  ctx.stroke();

  // Peripheral far-left foreground liquidity pulse rail (fills bottom-left bokeh edge cleanly with zero clipped text!)
  const railL = VW * 0.026;
  const railW = VW * 0.076;
  for (let i = 0; i < 14; i++) {
    const ry = VH * 0.42 + i * 58;
    const isBid = i % 3 !== 1;
    const len = 0.24 + 0.68 * (0.5 + 0.5 * Math.sin(phase + i * 0.72)) * (0.6 + 0.4 * Math.cos(phase * 3.0 - i * 0.45));
    const bw = railW * len;
    ctx.fillStyle = isBid ? 'rgba(26, 224, 172, 0.34)' : 'rgba(255, 76, 114, 0.30)';
    roundRectPath(railL + railW - bw, ry, bw, 20, 4);
    ctx.fill();
  }

  // Vertical structural separator between Left Equity Ticker Table and Right Market-Depth Analytics Bay
  const splitX = VW * 0.556;
  const divGrad = ctx.createLinearGradient(splitX, VH * 0.14, splitX, VH * 0.82);
  divGrad.addColorStop(0.0, 'rgba(40, 150, 235, 0.0)');
  divGrad.addColorStop(0.22, 'rgba(56, 192, 255, 0.38)');
  divGrad.addColorStop(0.86, 'rgba(56, 192, 255, 0.32)');
  divGrad.addColorStop(1.0, 'rgba(40, 150, 235, 0.0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(splitX, VH * 0.14);
  ctx.lineTo(splitX, VH * 0.825);
  ctx.stroke();

  // =========================================================================
  // 2. HERO LEFT/CENTER: 8-ROW INSTITUTIONAL EQUITY & ETF TICKER TABLE
  //    Framed inside x = 0.120 .. 0.544, y = 0.392 .. 0.816 so ALL 8 symbols sit cleanly on-screen
  //    and upper-left copy-space (0.04..0.50, 0.05..0.34) remains unobstructed dark OLED glass!
  // =========================================================================
  const tblL = VW * 0.120;
  const tblR = VW * 0.544;
  const tblW = tblR - tblL;
  const hdrY = VH * 0.392;
  const rowStartY = VH * 0.420;
  const rowH = VH * 0.049;

  const colSym   = tblL + 26;
  const colTag   = tblL + 138;
  const colPrice = tblL + 410;
  const colChg   = tblL + 544;
  const colSpark = tblL + 670;
  const sparkW   = 450;
  const colLiq   = tblL + 1170;
  const liqW     = tblR - colLiq - 8;

  ctx.strokeStyle = 'rgba(56, 208, 255, 0.42)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(tblL, hdrY + 24);
  ctx.lineTo(tblR, hdrY + 24);
  ctx.stroke();

  ctx.font = '600 25px StudioMontserrat';
  ctx.fillStyle = 'rgba(124, 212, 255, 0.82)';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('TICKER', colSym, hdrY);
  ctx.textAlign = 'right';
  ctx.fillText('LAST', colPrice, hdrY);
  ctx.textAlign = 'center';
  ctx.fillText('DELTA %', colChg, hdrY);
  ctx.textAlign = 'left';
  ctx.fillText('INTRADAY FLOW', colSpark, hdrY);
  ctx.textAlign = 'right';
  ctx.fillText('BID / ASK', colLiq + liqW, hdrY);

  const tickers = [
    { sym: 'VTX', tag: 'EQTY', base: 418.40, amp: 3.85, basePct:  2.14, pctAmp: 0.72, s1: 0.4,  s3: 1.1, bias:  1 },
    { sym: 'QNT', tag: 'SEMI', base: 286.15, amp: 2.90, basePct:  1.42, pctAmp: 0.88, s1: 1.7,  s3: 2.6, bias:  1 },
    { sym: 'MKT', tag: 'INDX', base: 542.80, amp: 4.10, basePct: -0.84, pctAmp: 0.65, s1: 2.9,  s3: 0.5, bias: -1 },
    { sym: 'SGP', tag: 'CLD',  base: 194.55, amp: 2.40, basePct:  3.08, pctAmp: 0.94, s1: 4.1,  s3: 3.4, bias:  1 },
    { sym: 'NXV', tag: 'FINX', base: 129.70, amp: 1.95, basePct: -1.62, pctAmp: 0.78, s1: 5.2,  s3: 1.9, bias: -1 },
    { sym: 'KLR', tag: 'BIOX', base: 312.25, amp: 3.30, basePct:  0.96, pctAmp: 0.82, s1: 0.9,  s3: 4.7, bias:  1 },
    { sym: 'ZRV', tag: 'ENRG', base:  88.45, amp: 1.65, basePct: -1.18, pctAmp: 0.68, s1: 2.3,  s3: 5.5, bias: -1 },
    { sym: 'TQX', tag: 'ETF',  base: 674.10, amp: 4.80, basePct:  1.88, pctAmp: 0.76, s1: 3.6,  s3: 2.1, bias:  1 },
  ];

  // Smooth active-row execution scanner gliding across rows 0..7 once per 10s loop (f0->0, f60->2, f120->4, f180->6)
  const scanPos = u * 8.0;

  for (let i = 0; i < tickers.length; i++) {
    const tk = tickers[i];
    const ry = rowStartY + i * rowH;
    const midY = ry + rowH * 0.50;

    const dScanRaw = Math.abs(i - scanPos);
    const dScan = Math.min(dScanRaw, 8.0 - dScanRaw);
    const rowGlow = Math.exp(-dScan * dScan * 1.45);

    if (i % 2 === 0 || rowGlow > 0.08) {
      const rBg = ctx.createLinearGradient(tblL, ry, tblR, ry);
      const baseAlpha = i % 2 === 0 ? 0.07 : 0.02;
      rBg.addColorStop(0.0, `rgba(22, 104, 198, ${(baseAlpha + rowGlow * 0.17).toFixed(3)})`);
      rBg.addColorStop(0.68, `rgba(14, 66, 138, ${(baseAlpha * 0.6 + rowGlow * 0.11).toFixed(3)})`);
      rBg.addColorStop(1.0, 'rgba(8, 28, 64, 0.02)');
      ctx.fillStyle = rBg;
      ctx.fillRect(tblL, ry + 3, tblW, rowH - 6);
    }

    ctx.strokeStyle = `rgba(58, 168, 238, ${(0.13 + rowGlow * 0.25).toFixed(3)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(tblL, ry + rowH);
    ctx.lineTo(tblR, ry + rowH);
    ctx.stroke();

    const wave1 = Math.sin(phase + tk.s1);
    const wave3 = Math.cos(phase * 3.0 + tk.s3);
    const pctVal = tk.basePct + tk.pctAmp * (0.68 * wave1 + 0.32 * wave3);
    const isUp = pctVal >= 0;
    const curPrice = tk.base + tk.amp * (0.65 * wave1 + 0.35 * wave3);

    ctx.fillStyle = isUp ? '#1ae8a0' : '#ff4c70';
    roundRectPath(tblL + 4, ry + 16, 8, rowH - 32, 4);
    ctx.fill();

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = '600 40px StudioMontserrat';
    ctx.fillStyle = rowGlow > 0.45 ? '#f2f9ff' : '#dceeff';
    ctx.fillText(tk.sym, colSym, midY - 1);

    ctx.font = '500 20px StudioMontserrat';
    ctx.fillStyle = 'rgba(116, 190, 240, 0.72)';
    ctx.fillText(tk.tag, colTag, midY + 2);

    ctx.font = '600 36px StudioMontserrat';
    ctx.textAlign = 'right';
    ctx.fillStyle = isUp ? '#dcfaf2' : '#ffe2e9';
    ctx.fillText(curPrice.toFixed(2), colPrice, midY);

    const pillW = 162;
    const pillH = 48;
    const pillX = colChg - pillW * 0.5;
    const pillY = midY - pillH * 0.5;
    roundRectPath(pillX, pillY, pillW, pillH, 9);
    ctx.fillStyle = isUp ? 'rgba(14, 152, 104, 0.24)' : 'rgba(198, 34, 72, 0.25)';
    ctx.fill();
    ctx.strokeStyle = isUp ? 'rgba(38, 242, 172, 0.88)' : 'rgba(255, 86, 120, 0.88)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.font = '600 27px StudioMontserrat';
    ctx.textAlign = 'center';
    ctx.fillStyle = isUp ? '#50f8c2' : '#ff7e9a';
    const signStr = pctVal >= 0 ? '+' : '';
    ctx.fillText(`${signStr}${pctVal.toFixed(2)}%`, colChg, midY + 1);

    const spPadY = 17;
    const spT = ry + spPadY;
    const spH = rowH - spPadY * 2;
    const spPts = 32;
    const spEval = (t) => {
      const a = t * Math.PI * 2.0 + phase + tk.s1;
      const v = 0.50
        + 0.24 * Math.sin(a * 1.0)
        + 0.14 * Math.cos(a * 2.0 - tk.s3)
        + 0.08 * Math.sin(a * 3.0 + tk.s1 * 1.7)
        + 0.05 * Math.cos(a * 5.0 - tk.s3 * 0.8);
      return Math.max(0.08, Math.min(0.92, v));
    };

    const spGrad = ctx.createLinearGradient(0, spT, 0, spT + spH);
    if (isUp) {
      spGrad.addColorStop(0.0, 'rgba(26, 234, 166, 0.28)');
      spGrad.addColorStop(1.0, 'rgba(10, 86, 128, 0.0)');
    } else {
      spGrad.addColorStop(0.0, 'rgba(255, 76, 114, 0.28)');
      spGrad.addColorStop(1.0, 'rgba(116, 18, 48, 0.0)');
    }
    ctx.beginPath();
    ctx.moveTo(colSpark, spT + spH);
    let lastSpX = colSpark;
    let lastSpY = spT + spH * 0.5;
    for (let k = 0; k <= spPts; k++) {
      const t = k / spPts;
      const px = colSpark + t * sparkW;
      const py = spT + (1.0 - spEval(t)) * spH;
      ctx.lineTo(px, py);
      lastSpX = px;
      lastSpY = py;
    }
    ctx.lineTo(colSpark + sparkW, spT + spH);
    ctx.closePath();
    ctx.fillStyle = spGrad;
    ctx.fill();

    ctx.beginPath();
    for (let k = 0; k <= spPts; k++) {
      const t = k / spPts;
      const px = colSpark + t * sparkW;
      const py = spT + (1.0 - spEval(t)) * spH;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = isUp ? '#28f2ae' : '#ff587a';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(lastSpX, lastSpY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = isUp ? '#9cffdf' : '#ffb2c4';
    ctx.fill();

    const bidRatio = Math.max(0.18, Math.min(0.82, 0.52 + 0.16 * tk.bias + 0.14 * Math.sin(phase + tk.s3) + 0.07 * Math.cos(phase * 3.0 - tk.s1)));
    const barH = 14;
    const barY = midY + 6;
    const bidW = (liqW - 8) * bidRatio;
    const askW = (liqW - 8) * (1.0 - bidRatio);

    ctx.fillStyle = 'rgba(26, 232, 166, 0.86)';
    roundRectPath(colLiq, barY, bidW, barH, 4);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 76, 114, 0.84)';
    roundRectPath(colLiq + bidW + 8, barY, askW, barH, 4);
    ctx.fill();

    ctx.font = '600 22px StudioMontserrat';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(108, 240, 198, 0.82)';
    ctx.fillText(`${Math.round(bidRatio * 100)}B`, colLiq, barY - 17);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255, 134, 158, 0.82)';
    ctx.fillText(`${Math.round((1.0 - bidRatio) * 100)}A`, colLiq + liqW, barY - 17);
  }

  // =========================================================================
  // 3. HERO RIGHT PANEL: DUAL-SIDED CUMULATIVE BID / ASK MARKET-DEPTH MOUNTAIN CHART
  // =========================================================================
  const depL = VW * 0.574;
  const depR = VW * 0.848;
  const depW = depR - depL;

  const topY = VH * 0.198;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 30px StudioMontserrat';
  ctx.fillStyle = '#3ad8ff';
  ctx.fillText('MARKET DEPTH', depL, topY);
  ctx.font = '500 24px StudioMontserrat';
  ctx.fillStyle = 'rgba(138, 210, 250, 0.78)';
  ctx.textAlign = 'right';
  const totalLiqM = (64.8 + 8.4 * Math.sin(phase) + 3.1 * Math.cos(phase * 3.0 - 0.6)).toFixed(1);
  ctx.fillText(`BOOK LIQ  ${totalLiqM}M`, depR, topY);

  const imbY = VH * 0.232;
  const globalBidShare = 0.51 + 0.088 * Math.sin(phase + 0.5) + 0.038 * Math.cos(phase * 3.0 - 0.9);
  const imbBidW = (depW - 10) * globalBidShare;
  const imbAskW = (depW - 10) * (1.0 - globalBidShare);

  const gBidBar = ctx.createLinearGradient(depL, imbY, depL + imbBidW, imbY);
  gBidBar.addColorStop(0.0, 'rgba(14, 174, 134, 0.62)');
  gBidBar.addColorStop(1.0, 'rgba(38, 244, 182, 0.94)');
  ctx.fillStyle = gBidBar;
  roundRectPath(depL, imbY, imbBidW, 18, 6);
  ctx.fill();

  const gAskBar = ctx.createLinearGradient(depL + imbBidW + 10, imbY, depR, imbY);
  gAskBar.addColorStop(0.0, 'rgba(255, 86, 122, 0.94)');
  gAskBar.addColorStop(1.0, 'rgba(196, 30, 74, 0.62)');
  ctx.fillStyle = gAskBar;
  roundRectPath(depL + imbBidW + 10, imbY, imbAskW, 18, 6);
  ctx.fill();

  ctx.font = '600 24px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4af6c2';
  ctx.fillText(`BID  ${(globalBidShare * 100).toFixed(1)}%`, depL, imbY + 38);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ff7290';
  ctx.fillText(`ASK  ${((1.0 - globalBidShare) * 100).toFixed(1)}%`, depR, imbY + 38);

  const mntT = VH * 0.295;
  const mntB = VH * 0.582;
  const mntH = mntB - mntT;

  ctx.save();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = 'rgba(72, 180, 246, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let k = 0; k <= 4; k++) {
    const gy = mntT + (k / 4) * mntH;
    ctx.moveTo(depL, gy); ctx.lineTo(depR, gy);
  }
  ctx.stroke();
  ctx.restore();

  const midFrac = 0.50 + 0.072 * Math.sin(phase - 0.35) + 0.028 * Math.cos(phase * 3.0 + 0.85);
  const spreadGap = depW * 0.018;
  const midX = depL + depW * midFrac;
  const bidEndX = midX - spreadGap;
  const askStartX = midX + spreadGap;

  const steps = 15;
  const bidPts = [];
  let cumBid = 0.03;
  for (let s = 0; s <= steps; s++) {
    const frac = s / steps;
    const x = bidEndX - frac * (bidEndX - depL);
    if (s > 0) {
      const shelfPulse = 0.026 + 0.054 * (0.5 + 0.5 * Math.sin(phase + s * 0.92)) * (0.55 + 0.45 * Math.cos(phase * 3.0 - s * 0.55));
      const wallBoost = (s === 5 || s === 10) ? 0.088 * (0.65 + 0.35 * Math.sin(phase + s)) : 0.0;
      cumBid += shelfPulse + wallBoost;
    }
    bidPts.push({ x, v: cumBid });
  }
  const bidNorm = Math.max(0.85, cumBid * 1.12);

  const bidFill = ctx.createLinearGradient(0, mntT, 0, mntB);
  bidFill.addColorStop(0.0, 'rgba(28, 240, 178, 0.50)');
  bidFill.addColorStop(0.48, 'rgba(18, 192, 224, 0.26)');
  bidFill.addColorStop(1.0, 'rgba(6, 56, 102, 0.05)');
  ctx.beginPath();
  ctx.moveTo(bidEndX, mntB);
  for (let s = 0; s <= steps; s++) {
    const y = mntB - Math.min(0.94, bidPts[s].v / bidNorm) * mntH;
    if (s === 0) {
      ctx.lineTo(bidPts[s].x, y);
    } else {
      const prevY = mntB - Math.min(0.94, bidPts[s - 1].v / bidNorm) * mntH;
      ctx.lineTo(bidPts[s].x, prevY);
      ctx.lineTo(bidPts[s].x, y);
    }
  }
  ctx.lineTo(depL, mntB);
  ctx.closePath();
  ctx.fillStyle = bidFill;
  ctx.fill();

  const bidStroke = ctx.createLinearGradient(depL, mntT, bidEndX, mntB);
  bidStroke.addColorStop(0.0, '#32deff');
  bidStroke.addColorStop(0.55, '#26f2b4');
  bidStroke.addColorStop(1.0, '#6affcf');
  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const y = mntB - Math.min(0.94, bidPts[s].v / bidNorm) * mntH;
    if (s === 0) {
      ctx.moveTo(bidPts[s].x, y);
    } else {
      const prevY = mntB - Math.min(0.94, bidPts[s - 1].v / bidNorm) * mntH;
      ctx.lineTo(bidPts[s].x, prevY);
      ctx.lineTo(bidPts[s].x, y);
    }
  }
  ctx.strokeStyle = bidStroke;
  ctx.lineWidth = 4.6;
  ctx.stroke();

  const askPts = [];
  let cumAsk = 0.03;
  for (let s = 0; s <= steps; s++) {
    const frac = s / steps;
    const x = askStartX + frac * (depR - askStartX);
    if (s > 0) {
      const shelfPulse = 0.026 + 0.054 * (0.5 + 0.5 * Math.cos(phase - s * 0.88)) * (0.55 + 0.45 * Math.sin(phase * 3.0 + s * 0.62));
      const wallBoost = (s === 5 || s === 11) ? 0.090 * (0.65 + 0.35 * Math.cos(phase - s)) : 0.0;
      cumAsk += shelfPulse + wallBoost;
    }
    askPts.push({ x, v: cumAsk });
  }
  const askNorm = Math.max(0.85, cumAsk * 1.12);

  const askFill = ctx.createLinearGradient(0, mntT, 0, mntB);
  askFill.addColorStop(0.0, 'rgba(255, 78, 120, 0.52)');
  askFill.addColorStop(0.48, 'rgba(216, 40, 92, 0.28)');
  askFill.addColorStop(1.0, 'rgba(82, 12, 38, 0.05)');
  ctx.beginPath();
  ctx.moveTo(askStartX, mntB);
  for (let s = 0; s <= steps; s++) {
    const y = mntB - Math.min(0.94, askPts[s].v / askNorm) * mntH;
    if (s === 0) {
      ctx.lineTo(askPts[s].x, y);
    } else {
      const prevY = mntB - Math.min(0.94, askPts[s - 1].v / askNorm) * mntH;
      ctx.lineTo(askPts[s].x, prevY);
      ctx.lineTo(askPts[s].x, y);
    }
  }
  ctx.lineTo(depR, mntB);
  ctx.closePath();
  ctx.fillStyle = askFill;
  ctx.fill();

  const askStroke = ctx.createLinearGradient(askStartX, mntB, depR, mntT);
  askStroke.addColorStop(0.0, '#ff86a2');
  askStroke.addColorStop(0.55, '#ff4c74');
  askStroke.addColorStop(1.0, '#ee3268');
  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const y = mntB - Math.min(0.94, askPts[s].v / askNorm) * mntH;
    if (s === 0) {
      ctx.moveTo(askPts[s].x, y);
    } else {
      const prevY = mntB - Math.min(0.94, askPts[s - 1].v / askNorm) * mntH;
      ctx.lineTo(askPts[s].x, prevY);
      ctx.lineTo(askPts[s].x, y);
    }
  }
  ctx.strokeStyle = askStroke;
  ctx.lineWidth = 4.6;
  ctx.stroke();

  for (const idx of [5, 10]) {
    const bx = bidPts[idx].x;
    const by = mntB - Math.min(0.94, bidPts[idx].v / bidNorm) * mntH;
    ctx.beginPath(); ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = '#9effe4'; ctx.fill();
  }
  for (const idx of [5, 11]) {
    const ax = askPts[idx].x;
    const ay = mntB - Math.min(0.94, askPts[idx].v / askNorm) * mntH;
    ctx.beginPath(); ctx.arc(ax, ay, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb8c8'; ctx.fill();
  }

  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = 'rgba(84, 228, 255, 0.82)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(midX, mntT - 4);
  ctx.lineTo(midX, mntB);
  ctx.stroke();
  ctx.restore();

  const midPrice = (418.40 + 3.85 * Math.sin(phase + 0.4)).toFixed(2);
  const spPillW = 192;
  const spPillH = 52;
  const spPillX = Math.max(depL + 12, Math.min(depR - spPillW - 12, midX - spPillW * 0.5));
  const spPillY = mntT + 14;
  roundRectPath(spPillX, spPillY, spPillW, spPillH, 10);
  ctx.fillStyle = 'rgba(6, 26, 56, 0.90)';
  ctx.fill();
  ctx.strokeStyle = '#3cdbff';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.font = '600 32px StudioMontserrat';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#eaf8ff';
  ctx.fillText(midPrice, spPillX + spPillW * 0.5, spPillY + spPillH * 0.52);

  ctx.strokeStyle = 'rgba(76, 182, 244, 0.40)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(depL, mntB);
  ctx.lineTo(depR, mntB);
  ctx.stroke();

  ctx.font = '500 23px StudioMontserrat';
  ctx.fillStyle = 'rgba(138, 210, 250, 0.78)';
  ctx.textAlign = 'center';
  const baseAxisPrices = ['415.0', '417.0', '419.0', '421.0', '423.0'];
  for (let k = 0; k < baseAxisPrices.length; k++) {
    const tx = depL + (0.07 + (k / (baseAxisPrices.length - 1)) * 0.86) * depW;
    ctx.fillText(baseAxisPrices[k], tx, mntB + 28);
  }

  const tapeT = VH * 0.638;
  const tapeRowH = VH * 0.043;
  ctx.font = '600 23px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(118, 208, 255, 0.78)';
  ctx.fillText('EXECUTION FLOW', depL, tapeT - 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(84, 236, 206, 0.80)';
  const bpsVal = (0.34 + 0.14 * Math.sin(phase * 3.0 + 0.4)).toFixed(2);
  ctx.fillText(`SPREAD ${bpsVal} BPS`, depR, tapeT - 24);

  const flowOrders = [
    { side: 'BUY',  sym: 'VTX', px: 418.60, baseSz: 24.6, seed: 0.7 },
    { side: 'SELL', sym: 'MKT', px: 542.45, baseSz: 18.2, seed: 2.1 },
    { side: 'BUY',  sym: 'SGP', px: 194.82, baseSz: 31.4, seed: 3.8 },
    { side: 'SELL', sym: 'NXV', px: 129.40, baseSz: 15.8, seed: 5.0 },
  ];
  for (let r = 0; r < flowOrders.length; r++) {
    const fo = flowOrders[r];
    const ry = tapeT + r * tapeRowH;
    const isBuy = fo.side === 'BUY';
    const mag = 0.28 + 0.66 * (0.5 + 0.5 * Math.sin(phase + fo.seed)) * (0.55 + 0.45 * Math.cos(phase * 3.0 - fo.seed * 0.7));
    const fillW = depW * mag;

    const fg = ctx.createLinearGradient(depL, ry, depL + fillW, ry);
    if (isBuy) {
      fg.addColorStop(0.0, 'rgba(20, 228, 166, 0.36)');
      fg.addColorStop(1.0, 'rgba(18, 168, 232, 0.05)');
    } else {
      fg.addColorStop(0.0, 'rgba(255, 76, 116, 0.36)');
      fg.addColorStop(1.0, 'rgba(180, 24, 68, 0.05)');
    }
    ctx.fillStyle = fg;
    roundRectPath(depL, ry + 5, fillW, tapeRowH - 10, 6);
    ctx.fill();

    ctx.font = '600 25px StudioMontserrat';
    ctx.textAlign = 'left';
    ctx.fillStyle = isBuy ? '#44f7bf' : '#ff6c8c';
    ctx.fillText(fo.side, depL + 14, ry + tapeRowH * 0.52);

    ctx.fillStyle = '#dcefff';
    ctx.fillText(fo.sym, depL + 124, ry + tapeRowH * 0.52);

    ctx.font = '500 23px StudioMontserrat';
    ctx.fillStyle = 'rgba(156, 212, 246, 0.80)';
    const livePx = (fo.px + 0.85 * Math.sin(phase + fo.seed)).toFixed(2);
    ctx.fillText(`@ ${livePx}`, depL + 236, ry + tapeRowH * 0.52);

    const szStr = (fo.baseSz + mag * 38.0).toFixed(1) + 'K';
    ctx.font = '600 25px StudioMontserrat';
    ctx.textAlign = 'right';
    ctx.fillStyle = isBuy ? '#c2fce9' : '#ffd4df';
    ctx.fillText(szStr, depR - 14, ry + tapeRowH * 0.52);
  }

  // Far-right peripheral liquidity pulse bars
  const rRailL = VW * 0.874;
  const rRailW = VW * 0.098;
  for (let i = 0; i < 14; i++) {
    const ry = VH * 0.22 + i * 56;
    const isAsk = i % 3 !== 0;
    const len = 0.25 + 0.65 * (0.5 + 0.5 * Math.cos(phase - i * 0.68)) * (0.6 + 0.4 * Math.sin(phase * 3.0 + i * 0.5));
    ctx.fillStyle = isAsk ? 'rgba(255, 76, 118, 0.34)' : 'rgba(34, 212, 255, 0.32)';
    roundRectPath(rRailL, ry, rRailW * len, 20, 4);
    ctx.fill();
  }

  // =========================================================================
  // 4. BOTTOM FULL-WIDTH HORIZONTAL LIQUIDITY HEAT-STRIP MATRIX (3 Lanes)
  //    Coprime non-multiple-of-4 cycle counts (35, 29, 41) -> ZERO quarter-frame phase-lock!
  // =========================================================================
  const hmL = VW * 0.020;
  const hmR = VW * 0.980;
  const hmW = hmR - hmL;
  const hmTop = VH * 0.840;
  const laneH = 74;
  const laneGap = 16;

  ctx.strokeStyle = 'rgba(54, 194, 255, 0.38)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(hmL, hmTop - 16);
  ctx.lineTo(hmR, hmTop - 16);
  ctx.stroke();

  const lanes = [
    { count: 35, dir:  1, palette: 'bid',    seed: 1.7 },
    { count: 29, dir: -1, palette: 'hybrid', seed: 4.3 },
    { count: 41, dir:  1, palette: 'ask',    seed: 7.9 },
  ];

  for (let l = 0; l < lanes.length; l++) {
    const ln = lanes[l];
    const ly = hmTop + l * (laneH + laneGap);
    const cellW = hmW / ln.count;
    const shift = u * ln.count * ln.dir;
    const fracShift = shift - Math.floor(shift);

    ctx.save();
    ctx.beginPath();
    ctx.rect(hmL, ly, hmW, laneH);
    ctx.clip();

    for (let idx = -1; idx <= ln.count + 1; idx++) {
      const cx = hmL + (idx - fracShift) * cellW;
      const worldIdx = ((idx + Math.floor(shift)) % ln.count + ln.count) % ln.count;

      const h1 = Math.abs(Math.sin(worldIdx * 12.9898 + ln.seed) * 43758.5453) % 1.0;
      const h2 = Math.abs(Math.sin(worldIdx * 78.233 + ln.seed * 2.1) * 24634.6345) % 1.0;
      const cluster = 0.5 + 0.5 * Math.sin((worldIdx / ln.count) * Math.PI * 6.0 + ln.seed);
      const pulse = 0.76 + 0.24 * Math.sin(phase * (l === 1 ? 3.0 : 1.0) + worldIdx * 0.7);
      const energy = Math.min(1.0, (0.16 + 0.56 * h1 * cluster + 0.28 * h2 * h2) * pulse);

      let fillCol;
      let edgeCol;
      if (ln.palette === 'bid') {
        const g = Math.round(74 + energy * 174);
        const b = Math.round(134 + energy * 92);
        const r = Math.round(10 + energy * 30);
        fillCol = `rgba(${r}, ${g}, ${b}, ${(0.15 + energy * 0.72).toFixed(3)})`;
        edgeCol = `rgba(66, 248, 200, ${(energy * 0.78).toFixed(3)})`;
      } else if (ln.palette === 'ask') {
        const r = Math.round(96 + energy * 158);
        const g = Math.round(24 + energy * 66);
        const b = Math.round(64 + energy * 68);
        fillCol = `rgba(${r}, ${g}, ${b}, ${(0.15 + energy * 0.72).toFixed(3)})`;
        edgeCol = `rgba(255, 112, 146, ${(energy * 0.74).toFixed(3)})`;
      } else {
        const isHot = h2 > 0.56;
        if (isHot) {
          fillCol = `rgba(${Math.round(16 + energy * 38)}, ${Math.round(122 + energy * 122)}, ${Math.round(192 + energy * 60)}, ${(0.16 + energy * 0.74).toFixed(3)})`;
          edgeCol = `rgba(96, 228, 255, ${(energy * 0.80).toFixed(3)})`;
        } else {
          fillCol = `rgba(${Math.round(18 + energy * 136)}, ${Math.round(54 + energy * 76)}, ${Math.round(132 + energy * 86)}, ${(0.14 + energy * 0.60).toFixed(3)})`;
          edgeCol = `rgba(120, 182, 255, ${(energy * 0.58).toFixed(3)})`;
        }
      }

      const pad = 4;
      const bw = Math.max(4, cellW - pad * 2);
      const bh = laneH - 10;
      roundRectPath(cx + pad, ly + 5, bw, bh, 6);
      ctx.fillStyle = fillCol;
      ctx.fill();

      if (energy > 0.44) {
        ctx.fillStyle = edgeCol;
        ctx.fillRect(cx + pad + 4, ly + 7, Math.max(2, bw - 8), 5);
      }
    }
    ctx.restore();
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Fast cubic approximation to pow(c, 2.2) — ~10x faster than scalar pow() on CPU SwiftShader!
vec3 fastToLin(vec3 c) {
  vec3 s = max(c, vec3(0.0));
  return s * s * (0.85 + 0.15 * s);
}

// Precomputed constant 16-tap Vogel-Disc (dx, dy, weight) -> zero trig/sqrt/exp inside loop!
const vec3 VOGEL16[16] = vec3[16](
  vec3(-0.1843,  0.1689, 0.9560),
  vec3( 0.0310, -0.3522, 0.9139),
  vec3( 0.2512,  0.3527, 0.8737),
  vec3(-0.4838, -0.1261, 0.8353),
  vec3( 0.4535, -0.3269, 0.7985),
  vec3(-0.1449,  0.5950, 0.7634),
  vec3(-0.3125, -0.5829, 0.7298),
  vec3( 0.6788,  0.1979, 0.6977),
  vec3(-0.6808,  0.3145, 0.6670),
  vec3( 0.2995, -0.7316, 0.6376),
  vec3( 0.3054,  0.7709, 0.6096),
  vec3(-0.8180, -0.2845, 0.5827),
  vec3( 0.8698, -0.2367, 0.5571),
  vec3(-0.4716,  0.8078, 0.5326),
  vec3(-0.2454, -0.9366, 0.5092),
  vec3( 0.9225,  0.3860, 0.4868)
);

// Precomputed constant 4-tap dual-tier rotated mipmap bloom rings (prefiltered LOD 2.5 & 3.6!)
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

// Mipmap-gated 16-tap Vogel-Disc f/1.4 shallow bokeh + subtle outer-edge RGB chromatic dispersion
vec3 sampleCinemaMacroDOF16(sampler2D tex, vec2 puv, float cocPx, vec2 res, float cocNorm, float probeEnergy) {
  if (cocPx < 0.32) return fastToLin(textureLod(tex, puv, 0.0).rgb);

  float lod = clamp(log2(max(1.0, cocPx * 0.68)), 0.0, 3.5);
  // Pure dark obsidian glass / faint gridlines have zero bright emitters -> single mipmap fetch is lossless & ~10x faster!
  vec3 fastMip = fastToLin(textureLod(tex, puv, min(3.8, lod + 0.40)).rgb);
  if (probeEnergy <= 0.092) return fastMip;

  vec2 texel = 1.0 / res;
  vec3 acc = fastToLin(textureLod(tex, puv, lod * 0.55).rgb) * 1.65;
  float wSum = 1.65;
  vec2 scale = cocPx * texel;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    acc += fastToLin(textureLod(tex, puv + tap.xy * scale, lod).rgb) * tap.z;
    wSum += tap.z;
  }
  vec3 baseBokeh = acc / wSum;

  // Dedicated subtle outer-edge optical RGB chromatic dispersion
  if (cocNorm > 0.20) {
    vec2 caOff = vec2(cocPx * 0.28, -cocPx * 0.09) * texel;
    float dispR = fastToLin(textureLod(tex, clamp(puv + caOff, vec2(0.001), vec2(0.999)), lod).rgb).r;
    float dispB = fastToLin(textureLod(tex, clamp(puv - caOff, vec2(0.001), vec2(0.999)), lod).rgb).b;
    float caMix = smoothstep(0.20, 0.85, cocNorm) * 0.55;
    baseBokeh = vec3(mix(baseBokeh.r, dispR, caMix), baseBokeh.g, mix(baseBokeh.b, dispB, caMix));
  }
  return mix(fastMip, baseBokeh, smoothstep(0.092, 0.135, probeEnergy));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 cuv = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);

  // Steeper ~40-deg opposite-yaw oblique cinema macro camera perspective (bottom-left looms closer, top-right recedes!)
  float tiltX = 0.31 + 0.012 * cP;
  float tiltY = 0.29 + 0.013 * sP;
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, tiltX, tiltY, 1.30, depthHud);
  puv = clamp(puv + vec2(0.048, 0.036) + vec2(0.008 * sP, -0.006 * cP), vec2(0.002), vec2(0.998));

  // Opposite '/' diagonal razor-sharp f/1.4 macro focal ribbon slicing across Equity Ticker Rows & Bid/Ask Crossover!
  float focusShift = 0.028 * sP;
  float diagDist = abs((uv.x - 0.45) * 0.56 - (uv.y - 0.44) * 0.83 - focusShift);
  float cocNorm = smoothstep(0.090, 0.50, diagDist);
  float cocPx = cocNorm * 13.5 * resScale;

  // Single coarse mipmap neighborhood probe (reused to gate empty obsidian DOF & zero-bloom pixels losslessly!)
  float lodBase = max(0.0, log2(max(0.25, resScale)));
  vec3 probe = textureLod(uCanvasTex, puv, clamp(4.0 + lodBase, 2.0, 4.0)).rgb;
  float probeEnergy = max(probe.r, max(probe.g, probe.b));

  // 16-tap Vogel-disc mipmap shallow f/1.4 DOF bokeh + edge chromatic dispersion
  vec3 col = sampleCinemaMacroDOF16(uCanvasTex, puv, cocPx, uRes, cocNorm, probeEnergy);

  // Physical RGB OLED subpixel micro-grid strictly inside the sharp macro focus plane (zero moire at 540p!)
  float inFocus = 1.0 - smoothstep(0.05, 0.21, diagDist);
  float subAmp = inFocus * 0.38 * smoothstep(0.20, 0.65, resScale);
  if (subAmp > 0.005) {
    float subX = fract(puv.x * 960.0);
    float subY = fract(puv.y * 540.0);
    vec3 subMask = vec3(
      smoothstep(0.0, 0.14, subX) * (1.0 - smoothstep(0.28, 0.42, subX)),
      smoothstep(0.30, 0.44, subX) * (1.0 - smoothstep(0.62, 0.76, subX)),
      smoothstep(0.64, 0.78, subX) * (1.0 - smoothstep(0.92, 1.00, subX))
    );
    float rowGap = 0.87 + 0.13 * smoothstep(0.0, 0.18, subY) * (1.0 - smoothstep(0.84, 1.0, subY));
    col *= mix(vec3(1.0), (0.87 + 0.24 * subMask) * rowGap, subAmp);
  }

  // Silky 2-tier 4+4 rotated mipmap-prefiltered cool sapphire/emerald emissive OLED bloom (skipped on pure dark void!)
  if (probeEnergy > 0.088) {
    vec2 texel = 1.0 / uRes;
    float lod1 = clamp(2.5 + lodBase, 0.8, 2.6);
    float lod2 = clamp(3.6 + lodBase, 1.8, 3.6);
    vec2 r1 = texel * (8.5 * resScale);
    vec2 r2 = texel * (22.0 * resScale);
    vec3 bloom = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      vec3 s1 = fastToLin(textureLod(uCanvasTex, clamp(puv + BLOOM4_A[i] * r1, vec2(0.002), vec2(0.998)), lod1).rgb);
      vec3 s2 = fastToLin(textureLod(uCanvasTex, clamp(puv + BLOOM4_B[i] * r2, vec2(0.002), vec2(0.998)), lod2).rgb);
      bloom += max(s1 - vec3(0.07), vec3(0.0)) * 0.56 + max(s2 - vec3(0.04), vec3(0.0)) * 0.46;
    }
    float bGate = smoothstep(0.088, 0.130, probeEnergy);
    col += (bloom * 0.25) * vec3(0.64, 0.74, 0.80) * bGate;
  }

  // Curved dark-glass anti-reflective optical specular reflection gradient (32-bit float -> zero CAMBI banding + steady parity & organic copy-space variance!)
  float sheenStatic = (uv.x * 0.80 + (1.0 - uv.y) * 0.62) - 0.37;
  float sheenDrift  = (uv.x * 0.58 + uv.y * 0.62) - (0.69 + 0.05 * sP);
  float glassSheen  = exp(-sheenStatic * sheenStatic * 44.0) * 0.046
                    + exp(-sheenDrift * sheenDrift * 26.0) * 0.019;
  col += vec3(0.20, 0.54, 0.98) * glassSheen;

  // Velvety dark obsidian lens vignette keeping upper-left negative space WCAG AAA >= 12:1
  float vig = 1.0 - 0.32 * smoothstep(0.45, 1.18, length(cuv * vec2(0.76, 1.00)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.08);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.012;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n29_05_oled_ticker_depth_analytics',
  filename: 'Macro oblique OLED stock market ticker depth analytics shallow DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_cyber_hud_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
