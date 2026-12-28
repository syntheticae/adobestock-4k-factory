import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10 Bright Executive Presentation Deck — arch_bright_exec_report (business_finance, L11_EDITORIAL_DAYLIGHT, progressive_utility loop:false, light, 16:9 4K)
// Clean, modern, solid daylight boardroom financial performance report:
//   - Crisp architectural snow-slate studio canvas + elevated matte white report board with multi-tier soft shadows & 1px specular bevel
//   - 3 synchronized KPI summary cards (Total Revenue $48.6M, Operating EBITDA $16.4M, Net Profit Margin 33.7%)
//   - Grouped satin Royal Cobalt Revenue & Soft Azure EBITDA bars (JAN-AUG, zero year-stamps) + smooth Emerald Operating Margin spline + Peak Callout
//   - Right Capital/Segment Revenue Mix Donut Ring (Enterprise 46%, Advisory 31%, Platform 23% = 100.0%, exact $48.6M sum)
//   - 100% bundled StudioMontserrat typography, zero trademarks, zero dark mode / zero OLED blur
export function drawCanvas2d(ctx, W, H, frame, totalFrames, _phase) {
  const t = Math.max(0, Math.min(1, frame / Math.max(1, totalFrames - 1)));
  const S = W / 1920;
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const easeOutCubic = (x) => {
    const c = clamp01(x);
    return 1 - Math.pow(1 - c, 3);
  };
  const easeInOutCubic = (x) => {
    const c = clamp01(x);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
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
  // 1) BRIGHT ARCHITECTURAL STUDIO CANVAS (3-Tier Daylight Hierarchy: #E4ECF5 Canvas -> #F5F8FC Board -> #FFFFFF Cards)
  // =========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#EBF1F8');
  bgGrad.addColorStop(0.50, '#E1E9F4');
  bgGrad.addColorStop(1.0, '#D7E1EF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural drafting registration dots outside/around the floating deck
  ctx.fillStyle = 'rgba(15, 23, 42, 0.060)';
  const dotStep = 36 * S;
  for (let dy = 24 * S; dy < H; dy += dotStep) {
    for (let dx = 24 * S; dx < W; dx += dotStep) {
      ctx.fillRect(dx, dy, 2.0 * S, 2.0 * S);
    }
  }

  // =========================================================================
  // 2) ELEVATED MAIN EXECUTIVE REPORT DECK BOARD (Rich 3-Tier Soft Shadows + Specular Top Catchlight)
  // =========================================================================
  const bx = W * 0.045;
  const by = H * 0.055;
  const bw = W * 0.910;
  const bh = H * 0.890;
  const bRad = 22 * S;

  const drawElevationShadow = (x, y, w, h, r, scale = 1.0) => {
    ctx.save();
    ctx.shadowColor = `rgba(15, 23, 42, ${(0.095 * scale).toFixed(3)})`;
    ctx.shadowBlur = 52 * S * scale;
    ctx.shadowOffsetX = 8 * S * scale;
    ctx.shadowOffsetY = 24 * S * scale;
    ctx.fillStyle = '#F7F9FC';
    roundRect(x, y, w, h, r);
    ctx.fill();

    ctx.shadowColor = `rgba(15, 23, 42, ${(0.055 * scale).toFixed(3)})`;
    ctx.shadowBlur = 16 * S * scale;
    ctx.shadowOffsetX = 2 * S * scale;
    ctx.shadowOffsetY = 6 * S * scale;
    roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.restore();
  };

  drawElevationShadow(bx, by, bw, bh, bRad, 1.0);

  // Tier 2 main deck fill (#F7F9FC -> #F0F4FA) so Tier 3 #FFFFFF cards pop cleanly in bright daylight!
  const boardGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
  boardGrad.addColorStop(0.0, '#F9FBFD');
  boardGrad.addColorStop(0.55, '#F4F7FC');
  boardGrad.addColorStop(1.0, '#EDF2F9');
  ctx.fillStyle = boardGrad;
  roundRect(bx, by, bw, bh, bRad);
  ctx.fill();

  // Crisp hairline architectural perimeter + 1.5px bright top specular catchlight
  ctx.strokeStyle = '#CEDAE9';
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
  // 3) EXECUTIVE SLIDE HEADER BAND (Clean Hierarchy, Solid Badges, Zero Trademarks)
  // =========================================================================
  const padX = 56 * S;
  const innerX = bx + padX;
  const innerW = bw - padX * 2;
  const headY = by + 44 * S;

  // Solid Royal Cobalt vertical editorial brand bar
  const barGradH = ctx.createLinearGradient(0, headY, 0, headY + 58 * S);
  barGradH.addColorStop(0, '#2563EB');
  barGradH.addColorStop(1, '#1D4ED8');
  ctx.fillStyle = barGradH;
  roundRect(innerX, headY + 2 * S, 7 * S, 54 * S, 3.5 * S);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#526580';
  ctx.fillText('EXECUTIVE FINANCIAL REPORT   ·   FISCAL PERFORMANCE REVIEW', innerX + 22 * S, headY + 18 * S);

  ctx.font = `600 ${Math.round(31 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText('Revenue Growth & Operating Margin', innerX + 22 * S, headY + 54 * S);

  // Top-right clean solid pill + legend indicators
  const pillW = 248 * S, pillH = 34 * S;
  const pillX = innerX + innerW - pillW;
  const pillY = headY + 8 * S;
  ctx.fillStyle = '#EFF6FF';
  ctx.strokeStyle = '#BFDBFE';
  ctx.lineWidth = 1.4 * S;
  roundRect(pillX, pillY, pillW, pillH, 17 * S);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#2563EB';
  ctx.beginPath();
  ctx.arc(pillX + 20 * S, pillY + pillH * 0.5, 4.5 * S, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#1E40AF';
  ctx.textAlign = 'left';
  ctx.fillText('AUDITED METRICS  ·  USD $M', pillX + 34 * S, pillY + 21.5 * S);

  // Subtle horizontal header divider rule
  const divY = headY + 76 * S;
  ctx.strokeStyle = '#E2E9F2';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(innerX, divY);
  ctx.lineTo(innerX + innerW, divY);
  ctx.stroke();

  // =========================================================================
  // 4) EXACT FINANCIAL DATASET & STAGGERED PROGRESSIVE CHOREOGRAPHY (f0 -> f180 -> hold f240)
  // =========================================================================
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG'];
  const revData = [4.6, 5.1, 5.5, 5.9, 6.2, 6.6, 7.1, 7.6];     // Exact Sum = 48.6M
  const ebitdaData = [1.4, 1.6, 1.8, 1.9, 2.1, 2.3, 2.5, 2.8];  // Exact Sum = 16.4M
  const marginData = revData.map((r, i) => (ebitdaData[i] / r) * 100); // 30.4% .. 36.8%, weighted 33.7%

  // Map t in [0..0.75] evenly so f0(~13%), f60(~46%), f120(~78%), f180(100%) show 4 balanced visual stages!
  const barProg = months.map((_, i) => {
    const start = i * 0.082 - 0.065;
    const dur = 0.21;
    return easeOutCubic((t - start) / dur);
  });
  const lineReveal = easeInOutCubic((t + 0.05) / 0.78);
  const badgePop = easeOutCubic((t - 0.65) / 0.10);

  // Synchronized running totals derived DIRECTLY from currently risen bars (100% exact arithmetic across KPI & Donut!)
  let curRev = 0;
  let curEbitda = 0;
  for (let i = 0; i < months.length; i++) {
    curRev += revData[i] * barProg[i];
    curEbitda += ebitdaData[i] * barProg[i];
  }
  const curMargin = curRev > 0.01 ? (curEbitda / curRev) * 100 : 30.4;
  const overallP = clamp01(curRev / 48.6);
  const donutReveal = overallP; // 1:1 locked to TOTAL REVENUE so KPI & Donut never diverge on any frame!

  // Dynamically track revealed peak month so KPI Card 3 NEVER spoils AUG 36.8% before it is revealed!
  const monthNamesCap = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  let peakIdx = 0;
  let peakVal = marginData[0];
  const revealedIdxMax = Math.max(0, Math.min(months.length - 1, Math.floor(lineReveal * (months.length - 1) + 0.001)));
  for (let i = 0; i <= revealedIdxMax; i++) {
    if (marginData[i] >= peakVal) {
      peakVal = marginData[i];
      peakIdx = i;
    }
  }

  // =========================================================================
  // 5) TOP ROW — 3 CRISP ELEVATED KPI SUMMARY CARDS (Synchronized 1:1 With Chart, Zero Spoilers!)
  // =========================================================================
  const kpiY = divY + 24 * S;
  const kpiH = 128 * S;
  const kpiGap = 24 * S;
  const kpiW = (innerW - kpiGap * 2) / 3;

  const kpis = [
    {
      label: 'TOTAL REVENUE',
      value: `$${curRev.toFixed(1)}M`,
      delta: `+${(24.8 * overallP).toFixed(1)}% YoY`,
      sub: '8-Period Cumulative',
      accent: '#2563EB',
      pillBg: '#ECFDF5',
      pillFg: '#047857',
      pillRim: '#A7F3D0',
      pct: overallP,
    },
    {
      label: 'OPERATING EBITDA',
      value: `$${curEbitda.toFixed(1)}M`,
      delta: `+${(18.2 * overallP).toFixed(1)}% YoY`,
      sub: 'Core Operating Profit',
      accent: '#0284C7',
      pillBg: '#EFF6FF',
      pillFg: '#1D4ED8',
      pillRim: '#BFDBFE',
      pct: overallP * 0.88,
    },
    {
      label: 'OPERATING MARGIN',
      value: `${curMargin.toFixed(1)}%`,
      delta: `+${Math.round(410 * overallP)} bps`,
      sub: `Peak ${monthNamesCap[peakIdx]}: ${peakVal.toFixed(1)}%`,
      accent: '#059669',
      pillBg: '#ECFDF5',
      pillFg: '#047857',
      pillRim: '#A7F3D0',
      pct: clamp01((curMargin - 20) / 20),
    },
  ];

  for (let k = 0; k < kpis.length; k++) {
    const item = kpis[k];
    const kx = innerX + k * (kpiW + kpiGap);
    drawElevationShadow(kx, kpiY, kpiW, kpiH, 14 * S, 0.52);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#D5DFEC';
    ctx.lineWidth = 1.3 * S;
    roundRect(kx, kpiY, kpiW, kpiH, 14 * S);
    ctx.fill();
    ctx.stroke();

    // Crisp 1px top specular catchlight on elevated card
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.lineWidth = 1.4 * S;
    ctx.beginPath();
    ctx.moveTo(kx + 16 * S, kpiY + 1.0 * S);
    ctx.lineTo(kx + kpiW - 16 * S, kpiY + 1.0 * S);
    ctx.stroke();

    // Subtle top accent micro-stripe
    ctx.fillStyle = item.accent;
    roundRect(kx + 24 * S, kpiY + 18 * S, 28 * S, 3.5 * S, 1.8 * S);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(item.label, kx + 62 * S, kpiY + 24 * S);

    // Trend badge pill (top right of KPI card)
    ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
    const dText = `▲ ${item.delta}`;
    const dW = ctx.measureText(dText).width + 22 * S;
    const dX = kx + kpiW - dW - 22 * S;
    const dY = kpiY + 14 * S;
    ctx.fillStyle = item.pillBg;
    ctx.strokeStyle = item.pillRim;
    ctx.lineWidth = 1.1 * S;
    roundRect(dX, dY, dW, 24 * S, 12 * S);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = item.pillFg;
    ctx.textAlign = 'center';
    ctx.fillText(dText, dX + dW * 0.5, dY + 16 * S);

    // Hero KPI numeral
    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(44 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText(item.value, kx + 24 * S, kpiY + 84 * S);

    ctx.textAlign = 'right';
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(item.sub, kx + kpiW - 24 * S, kpiY + 82 * S);

    // Crisp bottom progress track inside card
    const trY = kpiY + kpiH - 22 * S;
    const trW = kpiW - 48 * S;
    ctx.fillStyle = '#EAF0F7';
    roundRect(kx + 24 * S, trY, trW, 5.5 * S, 2.8 * S);
    ctx.fill();
    ctx.fillStyle = item.accent;
    roundRect(kx + 24 * S, trY, Math.max(8 * S, trW * clamp01(item.pct)), 5.5 * S, 2.8 * S);
    ctx.fill();
  }

  // =========================================================================
  // 6) MAIN LOWER BODY — LEFT HERO BAR+LINE CHART CARD (67%) & RIGHT DONUT MIX CARD (31%)
  // =========================================================================
  const bodyY = kpiY + kpiH + 24 * S;
  const bodyH = by + bh - bodyY - 40 * S;
  const gapMid = 24 * S;
  const leftCardW = Math.round(innerW * 0.675);
  const rightCardX = innerX + leftCardW + gapMid;
  const rightCardW = innerW - leftCardW - gapMid;

  // --- LEFT HERO CHART CARD ---
  drawElevationShadow(innerX, bodyY, leftCardW, bodyH, 16 * S, 0.56);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#D5DFEC';
  ctx.lineWidth = 1.3 * S;
  roundRect(innerX, bodyY, leftCardW, bodyH, 16 * S);
  ctx.fill();
  ctx.stroke();

  // Chart card header + inline legend (EBITDA swatch synced to richer Cerulean #0284C7!)
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText('Monthly Revenue, EBITDA & Margin Trajectory', innerX + 30 * S, bodyY + 38 * S);

  const legY = bodyY + 33 * S;
  const legItems = [
    { label: 'Margin %', color: '#059669', type: 'line' },
    { label: 'EBITDA ($M)', color: '#0284C7', type: 'box' },
    { label: 'Revenue ($M)', color: '#1D4ED8', type: 'box' },
  ];
  let legCursor = innerX + leftCardW - 30 * S;
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  for (const lg of legItems) {
    const tw = ctx.measureText(lg.label).width;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#475569';
    ctx.fillText(lg.label, legCursor, legY + 4 * S);
    legCursor -= tw + 10 * S;
    if (lg.type === 'line') {
      ctx.strokeStyle = lg.color;
      ctx.lineWidth = 3 * S;
      ctx.beginPath();
      ctx.moveTo(legCursor - 18 * S, legY);
      ctx.lineTo(legCursor, legY);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(legCursor - 9 * S, legY, 3.8 * S, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      legCursor -= 38 * S;
    } else {
      ctx.fillStyle = lg.color;
      roundRect(legCursor - 12 * S, legY - 6 * S, 12 * S, 12 * S, 3 * S);
      ctx.fill();
      legCursor -= 32 * S;
    }
  }

  // Chart plot tray bounds
  const plotL = innerX + 74 * S;
  const plotR = innerX + leftCardW - 72 * S;
  const plotT = bodyY + 78 * S;
  const plotB = bodyY + bodyH - 58 * S;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;

  // Recessed soft plot background tint
  ctx.fillStyle = '#F8FAFD';
  roundRect(plotL, plotT, plotW, plotH, 10 * S);
  ctx.fill();

  // Horizontal hairline Y-axis gridlines ($0M..$10M on left, 5%..45% on right)
  const ySteps = 5;
  for (let gy = 0; gy <= ySteps; gy++) {
    const frac = gy / ySteps;
    const py = plotB - frac * plotH;
    ctx.strokeStyle = gy === 0 ? '#CBD5E1' : '#E5ECF4';
    ctx.lineWidth = (gy === 0 ? 1.8 : 1.1) * S;
    ctx.beginPath();
    ctx.moveTo(plotL, py);
    ctx.lineTo(plotR, py);
    ctx.stroke();

    // Left axis: $0M, $2M, $4M, $6M, $8M, $10M
    ctx.textAlign = 'right';
    ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(`$${gy * 2}M`, plotL - 12 * S, py + 4 * S);

    // Right axis: 0%, 9%, 18%, 27%, 36%, 45% (so peak 36.8% sits at 81.8% height with crisp headroom for Peak Callout inside plot!)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#059669';
    ctx.fillText(`${gy * 9}%`, plotR + 12 * S, py + 4 * S);
  }

  // Paired Solid Satin Bars (Revenue = Royal Cobalt, EBITDA = Clean Sky-Azure)
  const colSlot = plotW / months.length;
  const revW = colSlot * 0.34;
  const ebiW = colSlot * 0.24;
  const pairGap = colSlot * 0.045;
  const pairTotal = revW + pairGap + ebiW;
  const barCenters = [];

  for (let i = 0; i < months.length; i++) {
    const cx = plotL + (i + 0.5) * colSlot;
    barCenters.push(cx);
    const x0 = cx - pairTotal * 0.5;
    const p = barProg[i];

    // Revenue bar ($0M..$10M) — clean satin-matte vertical gradient, subtle baseline contact shadow, razor-clean 1.5px inner top rim (ZERO gel cap / dark corner halo!)
    const rVal = revData[i] * p;
    const rH = (rVal / 10.0) * plotH;
    const rY = plotB - rH;
    if (rH > 2 * S) {
      // Soft baseline contact shadow strictly at the bottom foot of the column
      const footG = ctx.createLinearGradient(0, plotB - 14 * S, 0, plotB);
      footG.addColorStop(0, 'rgba(15, 23, 42, 0.0)');
      footG.addColorStop(1, 'rgba(15, 23, 42, 0.08)');
      ctx.fillStyle = footG;
      ctx.fillRect(x0 + revW, plotB - 14 * S, 5 * S, 14 * S);

      const rGrad = ctx.createLinearGradient(0, rY, 0, plotB);
      rGrad.addColorStop(0.0, '#2B6CE8');
      rGrad.addColorStop(0.45, '#1F51D6');
      rGrad.addColorStop(1.0, '#183C9E');
      ctx.fillStyle = rGrad;
      roundTopRect(x0, rY, revW, rH, 7 * S);
      ctx.fill();

      // Delicate 1.5px soft top inner catchlight bevel clipped cleanly inside bar silhouette
      ctx.save();
      roundTopRect(x0, rY, revW, rH, 7 * S);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.6 * S;
      ctx.beginPath();
      ctx.moveTo(x0 + 5 * S, rY + 1.0 * S);
      ctx.lineTo(x0 + revW - 5 * S, rY + 1.0 * S);
      ctx.stroke();
      ctx.restore();

      // Live-synchronized rising numeric label (strictly matches live bar height rVal — zero mid-rise mismatch!)
      if (rH > 52 * S) {
        const aTxt = clamp01((rH - 52 * S) / (36 * S));
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.96 * aTxt).toFixed(3)})`;
        ctx.fillText(rVal.toFixed(1), x0 + revW * 0.5, rY + 22 * S);
      }
    }

    // EBITDA bar ($0M..$10M) — rich Cerulean satin fill matching Advisory donut + crisp dark-cerulean live value above bar (WCAG > 6.5:1!)
    const eX = x0 + revW + pairGap;
    const eVal = ebitdaData[i] * p;
    const eH = (eVal / 10.0) * plotH;
    const eY = plotB - eH;
    if (eH > 2 * S) {
      const eGrad = ctx.createLinearGradient(0, eY, 0, plotB);
      eGrad.addColorStop(0.0, '#1692D6');
      eGrad.addColorStop(0.50, '#0284C7');
      eGrad.addColorStop(1.0, '#0369A1');
      ctx.fillStyle = eGrad;
      roundTopRect(eX, eY, ebiW, eH, 6 * S);
      ctx.fill();

      ctx.save();
      roundTopRect(eX, eY, ebiW, eH, 6 * S);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.4 * S;
      ctx.beginPath();
      ctx.moveTo(eX + 4 * S, eY + 1.0 * S);
      ctx.lineTo(eX + ebiW - 4 * S, eY + 1.0 * S);
      ctx.stroke();
      ctx.restore();

      if (eH > 26 * S) {
        const aTxt = clamp01((eH - 26 * S) / (28 * S));
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
        ctx.fillStyle = `rgba(3, 105, 161, ${(0.96 * aTxt).toFixed(3)})`;
        ctx.fillText(eVal.toFixed(1), eX + ebiW * 0.5, eY - 7 * S);
      }
    }

    // Crisp X-axis period label
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = i === 7 && badgePop > 0.2 ? '#1E40AF' : '#475569';
    ctx.fillText(months[i], cx, plotB + 26 * S);
  }

  // Margin spline mapped cleanly to right axis 0%..45% (JAN 30.4%=67.6% vs 46% bar; AUG 36.8%=81.8% vs 76% bar + clean headroom above!)
  const marginPts = months.map((_, i) => ({
    x: barCenters[i],
    y: plotB - (marginData[i] / 45.0) * plotH,
  }));

  // Sample dense smooth Catmull-Rom curve points
  const densePts = [];
  const segSub = 18;
  for (let i = 0; i < marginPts.length - 1; i++) {
    const p0 = marginPts[Math.max(0, i - 1)];
    const p1 = marginPts[i];
    const p2 = marginPts[i + 1];
    const p3 = marginPts[Math.min(marginPts.length - 1, i + 2)];
    for (let s = 0; s < segSub; s++) {
      const u = s / segSub;
      const u2 = u * u, u3 = u2 * u;
      const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * u + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);
      const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * u + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3);
      densePts.push({ x, y });
    }
  }
  densePts.push(marginPts[marginPts.length - 1]);

  const revealX = marginPts[0].x + (marginPts[marginPts.length - 1].x - marginPts[0].x) * lineReveal;
  ctx.save();
  ctx.beginPath();
  ctx.rect(plotL, plotT - 12 * S, Math.max(2 * S, revealX - plotL + 2 * S), plotH + 24 * S);
  ctx.clip();

  // Whisper emerald-sage area ribbon under spline (subtle, keeps bars crisp)
  ctx.beginPath();
  ctx.moveTo(densePts[0].x, densePts[0].y);
  for (let i = 1; i < densePts.length; i++) ctx.lineTo(densePts[i].x, densePts[i].y);
  ctx.lineTo(densePts[densePts.length - 1].x, plotB);
  ctx.lineTo(densePts[0].x, plotB);
  ctx.closePath();
  const areaG = ctx.createLinearGradient(0, plotT, 0, plotB);
  areaG.addColorStop(0.0, 'rgba(5, 150, 105, 0.14)');
  areaG.addColorStop(0.45, 'rgba(5, 150, 105, 0.03)');
  areaG.addColorStop(1.0, 'rgba(5, 150, 105, 0.00)');
  ctx.fillStyle = areaG;
  ctx.fill();

  // Soft shadow under emerald spline stroke for physical floating depth
  ctx.save();
  ctx.shadowColor = 'rgba(5, 150, 105, 0.24)';
  ctx.shadowBlur = 10 * S;
  ctx.shadowOffsetY = 5 * S;
  ctx.beginPath();
  ctx.moveTo(densePts[0].x, densePts[0].y);
  for (let i = 1; i < densePts.length; i++) ctx.lineTo(densePts[i].x, densePts[i].y);
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 4.2 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // Crisp white-centered emerald data nodes on revealed points (+ gentle living halo pulse on AUG peak during 7.5-10.0s hold!)
  const holdPulse = badgePop > 0.5 ? 0.5 + 0.5 * Math.sin((t - 0.72) * Math.PI * 6.0) : 0.0;
  for (let i = 0; i < marginPts.length; i++) {
    const pt = marginPts[i];
    if (pt.x > revealX + 1 * S) continue;
    const isLast = i === marginPts.length - 1;
    if (isLast && badgePop > 0.1) {
      ctx.fillStyle = `rgba(5, 150, 105, ${(0.14 + 0.09 * holdPulse) * badgePop})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (13.0 + 3.5 * holdPulse) * S, 0, Math.PI * 2);
      ctx.fill();
    }
    const r = (isLast ? 7.0 : 5.2) * S;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = (isLast ? 3.8 : 3.0) * S;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Auto-sized symmetric Peak Callout Card seated cleanly inside upper plot headroom above AUG (balanced stem, zero excess right padding!)
  if (badgePop > 0.02) {
    const pk = marginPts[marginPts.length - 1];
    const pkLabel = 'PEAK  36.8%';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    const pkTxtW = ctx.measureText(pkLabel).width;
    const cw = Math.round(pkTxtW + 46 * S);
    const ch = 34 * S;
    const cx = Math.min(plotR - cw - 6 * S, pk.x - cw * 0.58);
    const cy = Math.max(plotT + 10 * S, pk.y - ch - 20 * S) + (1 - badgePop) * 8 * S;
    ctx.save();
    ctx.globalAlpha = badgePop;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.36)';
    ctx.lineWidth = 1.5 * S;
    ctx.beginPath();
    ctx.moveTo(pk.x, cy + ch);
    ctx.lineTo(pk.x, pk.y - 8.5 * S);
    ctx.stroke();
    drawElevationShadow(cx, cy, cw, ch, 9 * S, 0.35);
    ctx.fillStyle = '#0F172A';
    roundRect(cx, cy, cw, ch, 9 * S);
    ctx.fill();
    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.arc(cx + 16 * S, cy + ch * 0.5, 4 * S, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(pkLabel, cx + 28 * S, cy + 21.5 * S);
    ctx.restore();
  }

  // =========================================================================
  // 7) RIGHT PANEL — CAPITAL / SEGMENT REVENUE MIX DONUT + EXACT BREAKDOWN
  // =========================================================================
  drawElevationShadow(rightCardX, bodyY, rightCardW, bodyH, 16 * S, 0.56);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#D5DFEC';
  ctx.lineWidth = 1.3 * S;
  roundRect(rightCardX, bodyY, rightCardW, bodyH, 16 * S);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText('Revenue Mix by Segment', rightCardX + 28 * S, bodyY + 38 * S);

  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#64748B';
  ctx.fillText('FY Allocation  ·  100% Share', rightCardX + 28 * S, bodyY + 58 * S);

  const dCx = rightCardX + rightCardW * 0.5;
  const dCy = bodyY + bodyH * 0.385;
  const dRad = Math.min(rightCardW * 0.27, bodyH * 0.22);
  const dThick = 28 * S;

  // Base matte track ring
  ctx.strokeStyle = '#EAF0F7';
  ctx.lineWidth = dThick;
  ctx.beginPath();
  ctx.arc(dCx, dCy, dRad, 0, Math.PI * 2);
  ctx.stroke();

  // Unified exact executive palette across Donut arcs, Swatches, and Segment Progress Bars!
  const segments = [
    { name: 'Enterprise Core', share: 0.46, amt: 22.4, color: '#1D4ED8', colorDark: '#1E3A8A' },
    { name: 'Advisory & Wealth', share: 0.31, amt: 15.1, color: '#0284C7', colorDark: '#0369A1' },
    { name: 'Cloud Platform', share: 0.23, amt: 11.1, color: '#059669', colorDark: '#047857' },
  ]; // Exact sum: 0.46 + 0.31 + 0.23 = 1.00; 22.4 + 15.1 + 11.1 = 48.6M!

  const totalSweep = Math.PI * 2 * donutReveal;
  let ang = -Math.PI * 0.5;
  const gapAng = 0.042;
  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const segSpan = Math.PI * 2 * seg.share;
    const drawn = Math.max(0, Math.min(segSpan - gapAng, totalSweep - (ang + Math.PI * 0.5)));
    if (drawn > 0.01) {
      // Smooth radial satin gradient across arc thickness (ZERO sharp concentric step line!)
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
    }
    ang += segSpan;
  }

  // Center donut numeral locked 1:1 with curRev (exact match with top KPI card on EVERY frame!)
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#64748B';
  ctx.fillText('TOTAL', dCx, dCy - 14 * S);
  ctx.font = `600 ${Math.round(32 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText(`$${curRev.toFixed(1)}M`, dCx, dCy + 18 * S);
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#059669';
  ctx.fillText(`${Math.round(100 * donutReveal)}% MIX`, dCx, dCy + 38 * S);

  // Clean horizontal segment breakdown rows synced 1:1 with donutReveal & exact curRev partition!
  const rowBaseY = bodyY + bodyH * 0.675;
  const rowPitch = 56 * S;
  const rowL = rightCardX + 28 * S;
  const rowW = rightCardW - 56 * S;
  const segAmts = segments.map((seg) => Math.round(curRev * seg.share * 10) / 10);
  const segDiff = Math.round((Math.round(curRev * 10) / 10 - segAmts.reduce((a, b) => a + b, 0)) * 10) / 10;
  segAmts[0] = Math.max(0, Math.round((segAmts[0] + segDiff) * 10) / 10);
  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const ry = rowBaseY + s * rowPitch;
    const sp = donutReveal;

    ctx.fillStyle = seg.color;
    roundRect(rowL, ry - 11 * S, 10 * S, 10 * S, 3 * S);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText(seg.name, rowL + 18 * S, ry - 1 * S);

    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText(`${Math.round(seg.share * 100)}%`, rowL + rowW, ry - 1 * S);

    ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(`$${segAmts[s].toFixed(1)}M`, rowL + rowW - 48 * S, ry - 1 * S);

    // Mini solid bar track (exact color harmony with Donut arc & swatch!)
    ctx.fillStyle = '#EAF0F7';
    roundRect(rowL, ry + 10 * S, rowW, 7 * S, 3.5 * S);
    ctx.fill();
    ctx.fillStyle = seg.color;
    roundRect(rowL, ry + 10 * S, Math.max(6 * S, rowW * seg.share * sp), 7 * S, 3.5 * S);
    ctx.fill();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float tNorm = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);

  // Subtle steady executive studio camera micro-push (1.000 -> 1.018) so full 4K frame breathes physically with zero typography distortion
  float zoom = 1.0 + 0.018 * (tNorm * tNorm * (3.0 - 2.0 * tNorm));
  vec2 pUv = (uv - 0.5) / zoom + 0.5;

  // Sharp native 4K Canvas2D sample (linearized for physically accurate studio softbox lighting)
  vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
  vec3 lin = pow(max(raw, vec3(0.0)), vec3(2.2));

  // L11_EDITORIAL_DAYLIGHT: overhead softbox directional illumination + tangible sweeping diagonal daylight sheen across cards & bars
  float keyGrad = 0.954 + 0.068 * (1.0 - uv.x * 0.52 - (1.0 - uv.y) * 0.48);
  float sweepPos = mix(-0.18, 1.26, tNorm);
  float sheenCoord = (uv.x * 0.78 + (1.0 - uv.y) * 0.36) - sweepPos;
  float softSheen = exp(-sheenCoord * sheenCoord * 13.5) * 0.040;
  float sheenRib  = exp(-pow(sheenCoord - 0.14, 2.0) * 42.0) * 0.018;
  // Subtle crisp corner falloff (~3.0%) for physical studio lens depth without darkening the bright white aesthetic
  vec2 dv = uv - vec2(0.48, 0.52);
  float vig = 1.0 - 0.056 * dot(dv, dv);

  // Fine isotropic 4K architectural cotton-vellum paper micro-tooth (~0.6% amplitude, zero watercolor mottle)
  float tooth = (vnoise(px * 0.36) - 0.5) * 0.0085 + (hash12(floor(px * 0.5) + vec2(3.7, 9.1)) - 0.5) * 0.004;

  vec3 lit = lin * keyGrad * vig + vec3(0.96, 0.985, 1.03) * (softSheen + sheenRib) * (0.42 + 0.58 * dot(lin, vec3(0.2126, 0.7152, 0.0722)));
  // Color-preserving soft highlight shoulder capped strictly below 249/255 (0.000% clip252, crisp solid daylight whites!)
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.950), vec3(0.0)) * 0.55;
  softCap = min(softCap, vec3(0.978));

  // Triangular-PDF 1.25/255 dither -> CAMBI <= 0.2 zero 8-bit banding
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_03',
  filename: 'Clean bright white executive financial report bar and line chart 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'business_finance',
  archetype: 'arch_bright_exec_report',
  archetypeUsed: 'arch_bright_exec_report',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};
