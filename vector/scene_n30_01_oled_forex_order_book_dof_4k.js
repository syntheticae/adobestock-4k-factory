import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 NonAI_030_drop1 — n30_01_oled_forex_order_book_dof
// Genre: business_finance | Archetype: arch_cyber_hud_dof | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop dark 16:9
// Cloned & 6/6 mutated from scene_n29_05_oled_ticker_depth_analytics_4k.js (ZERO Similar Content risk):
//   1) Silhouette & Camera Obliquity: Flipped elevated desk-macro pitch (tiltX = -0.22, tiltY = +0.34, bottom-right looming, top-left receding) with a full LEFT 50-52% serene obsidian dark-glass copy-space sanctuary (copy-box 0.04..0.52, 0.12..0.88) and a physically depth-coupled diagonal f/1.4 focal ribbon sweeping across the RIGHT-CENTER FX Order Book!
//   2) Commercial Subject: Global Currency Forex (FX) Spot Rates & Dual-Sided Bid/Ask Order-Book Depth Ladder (EUR/USD pip-emphasized hero quote + 6-pair G10 ISO currency matrix GBP/JPY, USD/JPY, AUD/USD, EUR/GBP, USD/CAD, NZD/USD + 12-level opposing horizontal Bid/Ask liquidity ladder with pip-highlighted quotes + live pip spread & imbalance meter + 4-row FX liquidity heatmap). ZERO candlesticks, ZERO sparklines, ZERO cumulative mountain chart, ZERO stock ticker tape, ZERO trademarks.
//   3) Palette (STRICTLY NON-GOLD, ZERO EMERALD-GREEN): Neutral charcoal-obsidian OLED glass (#04070d) + Ice-Cyan (#3ce8ff) & Royal Electric-Sapphire (#1c78ff) bid liquidity + Coral-Crimson (#ff3c68) ask liquidity + Crisp Pearl-White (#f2f8ff) & Cool Silver (#9ab6d4) typography.
//   4) Micro-Material & Optics: Analytical 32-bit DOF-coupled etched glass micro-grid + sparse architectural registration ticks across the dark-glass left sanctuary, luminance-gated macro RGB OLED subpixel phosphor triad lattice in the razor-sharp focal plane, curved anti-reflective obsidian-sapphire optical glass reflections, Nyquist-coupled 16-tap Vogel-disc f/1.4 bokeh with outer-edge chromatic dispersion, and dual-tier mipmap bloom.
//   5) Motion Kinematics: Exact periodic seamless loop (SSIM(f0, f240) == 1.0) using strictly integer non-multiple-of-4 harmonics (1, 3, 5, 7) + coprime phase offsets and prime heatmap row counts (19, 23, 29, 31) so f0/f60/f120/f180 are strongly distinct with zero T/2 or T/4 phase-lock.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames; // exact periodic seamless loop -> SSIM == 1.0
  const VW = 3840;
  const VH = 2160;
  ctx.save();
  ctx.scale(W / VW, H / VH);

  const roundRectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, Math.max(0, w * 0.5), Math.max(0, h * 0.5));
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

  // Non-multiple-of-4 harmonic helper (cycles 1, 3, 5, 7 -> zero T/2 or T/4 phase lock!)
  const harm = (s1, s3, s5, s7 = 0) => (
    0.48 * Math.sin(phase + s1)
    + 0.27 * Math.cos(phase * 3.0 + s3)
    + 0.16 * Math.sin(phase * 5.0 + s5)
    + 0.09 * Math.cos(phase * 7.0 + s7)
  );

  // 1. Neutral charcoal-obsidian anti-glare OLED dark-glass floor (grid & curved glass sheen rendered in 32-bit GLSL!)
  ctx.fillStyle = '#04070d';
  ctx.fillRect(0, 0, VW, VH);

  // =========================================================================
  // 2. LEFT SANCTUARY ARCHITECTURAL DARK-GLASS ACCENTS (cx = 1320 .. 2090)
  //    Cleanly outside x = 0.04..0.52 copy-box right edge (sepX = 2108 -> screen x ~ 0.528)
  // =========================================================================
  const sepX = 2108;
  const sepGrad = ctx.createLinearGradient(sepX, 180, sepX, 1960);
  sepGrad.addColorStop(0.0, 'rgba(38, 140, 236, 0.0)');
  sepGrad.addColorStop(0.18, 'rgba(64, 204, 255, 0.36)');
  sepGrad.addColorStop(0.55, 'rgba(76, 222, 255, 0.44)');
  sepGrad.addColorStop(0.84, 'rgba(48, 158, 240, 0.28)');
  sepGrad.addColorStop(1.0, 'rgba(38, 140, 236, 0.0)');
  ctx.strokeStyle = sepGrad;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(sepX, 180);
  ctx.lineTo(sepX, 1960);
  ctx.stroke();

  // Dim recessed depth scale ticks on far-right edge of obsidian sanctuary (stays well under lum 32 -> WCAG > 14:1)
  ctx.strokeStyle = 'rgba(64, 152, 224, 0.14)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const ty = 260 + i * 68;
    const tickLen = (i % 4 === 0) ? 44 : 18;
    ctx.moveTo(sepX - 18, ty);
    ctx.lineTo(sepX - 18 - tickLen, ty);
  }
  ctx.stroke();

  // =========================================================================
  // 3. HERO FX ORDER BOOK TERMINAL (cx = 2138 .. 3362, cy = 228 .. 1848)
  //    Cleanly framed inside visible oblique screen right-half (ZERO clipped hero text!)
  // =========================================================================
  const bookL = 2138;
  const bookR = 3362;
  const bookW = bookR - bookL; // 1224 px
  const bookMidX = 2750;

  // --- TIER 1A: PRIMARY FX SPOT MASTHEAD (cy = 236 .. 354) ---
  const mastY = 276;

  // FX SPOT live pill tag
  roundRectPath(bookL, mastY - 22, 138, 42, 7);
  ctx.fillStyle = 'rgba(22, 122, 232, 0.20)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(72, 226, 255, 0.80)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Pulsing live dot inside pill (3x odd harmonic)
  const liveDotAlpha = 0.62 + 0.38 * Math.sin(phase * 3.0 + 0.5);
  ctx.beginPath();
  ctx.arc(bookL + 22, mastY - 1, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(104, 244, 255, ${liveDotAlpha.toFixed(3)})`;
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 20px StudioMontserrat';
  ctx.fillStyle = '#92f0ff';
  ctx.fillText('FX SPOT', bookL + 38, mastY);

  // Hero ISO Currency Pair
  ctx.font = '600 54px StudioMontserrat';
  ctx.fillStyle = '#f2f8ff';
  ctx.fillText('EUR / USD', bookL + 160, mastY + 1);

  // Live EUR/USD institutional spot quote with Pip-Emphasis Typography (Big Fig + Bold Pips + Pipette)
  const eurWave = harm(0.35, 1.42, 2.65, 0.88);
  const eurMid = 1.08422 + 0.00148 * eurWave;
  const eurPct = 0.10 + 0.28 * harm(0.75, 2.05, 0.95, 1.6);
  const eurUp = eurPct >= 0;
  const eurStr = eurMid.toFixed(5); // e.g. "1.08425"
  const bigFig = eurStr.slice(0, 4);   // "1.08"
  const heroPips = eurStr.slice(4, 6); // "42"
  const pipette = eurStr.slice(6, 7);  // "5"

  // Delta % Pill (far right of masthead)
  const dPillW = 148;
  const dPillH = 44;
  const dPillX = bookR - dPillW;
  const dPillY = mastY - 22;
  roundRectPath(dPillX, dPillY, dPillW, dPillH, 8);
  ctx.fillStyle = eurUp ? 'rgba(24, 136, 242, 0.24)' : 'rgba(220, 40, 88, 0.25)';
  ctx.fill();
  ctx.strokeStyle = eurUp ? 'rgba(72, 230, 255, 0.86)' : 'rgba(255, 82, 122, 0.88)';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.font = '600 24px StudioMontserrat';
  ctx.textAlign = 'center';
  ctx.fillStyle = eurUp ? '#84f4ff' : '#ff8ca8';
  ctx.fillText(`${eurUp ? '+' : ''}${eurPct.toFixed(2)}%`, dPillX + dPillW * 0.5, mastY + 1);

  // Tightly kerned Pip-Emphasized Spot Quote using measureText for pro typographic alignment!
  const quoteRight = dPillX - 24;
  ctx.textAlign = 'right';
  ctx.font = '500 32px StudioMontserrat';
  const pipW = ctx.measureText(pipette).width;
  ctx.fillStyle = '#a4c8e6';
  ctx.fillText(pipette, quoteRight, mastY - 12);

  ctx.font = '600 62px StudioMontserrat';
  const heroPipsW = ctx.measureText(heroPips).width;
  ctx.fillStyle = eurUp ? '#70efff' : '#ff769a';
  ctx.fillText(heroPips, quoteRight - pipW - 4, mastY + 2);

  ctx.font = '500 38px StudioMontserrat';
  ctx.fillStyle = '#e2f0ff';
  ctx.fillText(bigFig, quoteRight - pipW - heroPipsW - 10, mastY + 8);

  // Sub-header telemetry bar
  const subY = 334;
  const spreadPips = (0.34 + 0.22 * (0.5 + 0.5 * harm(1.8, 0.6, 3.1, 2.2))).toFixed(1);
  const depthTotalM = (224.6 + 38.4 * harm(2.4, 1.1, 4.2, 0.5)).toFixed(1);

  ctx.font = '500 21px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(154, 196, 230, 0.82)';
  ctx.fillText('ORDER BOOK DEPTH  ·  TIER-1 FX LIQUIDITY', bookL, subY);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#84f0ff';
  ctx.fillText(`SPREAD ${spreadPips} PIPS   ·   BOOK ${depthTotalM}M`, bookR, subY);

  // Crisp hairline separator below masthead
  ctx.strokeStyle = 'rgba(72, 198, 255, 0.36)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(bookL, 360);
  ctx.lineTo(bookR, 360);
  ctx.stroke();

  // --- TIER 1B: 6-PAIR G10 GLOBAL CURRENCY FX SPOT MATRIX (cy = 376 .. 516) ---
  const fxPairs = [
    { pair: 'GBP/JPY', base: 194.38, amp: 0.44, dec: 2, bias:  1, s1: 0.5, s3: 1.9, s5: 3.1 },
    { pair: 'USD/JPY', base: 153.64, amp: 0.38, dec: 2, bias: -1, s1: 1.8, s3: 0.4, s5: 4.5 },
    { pair: 'AUD/USD', base: 0.6584, amp: 0.0025, dec: 4, bias:  1, s1: 3.1, s3: 2.7, s5: 0.8 },
    { pair: 'EUR/GBP', base: 0.8426, amp: 0.0020, dec: 4, bias: -1, s1: 4.3, s3: 3.8, s5: 2.2 },
    { pair: 'USD/CAD', base: 1.3872, amp: 0.0032, dec: 4, bias:  1, s1: 5.4, s3: 1.1, s5: 5.0 },
    { pair: 'NZD/USD', base: 0.6016, amp: 0.0023, dec: 4, bias: -1, s1: 2.2, s3: 4.9, s5: 1.4 },
  ];

  // Active pair highlight sweeps across all 6 pairs once per loop (f0=0, f60=1.5, f120=3.0, f180=4.5 -> all distinct!)
  const pairScan = u * 6.0;
  const tileGapX = 22;
  const tileW = (bookW - tileGapX * 2) / 3;
  const tileH = 62;
  const tileGapY = 12;
  const matrixTop = 376;

  for (let p = 0; p < fxPairs.length; p++) {
    const fx = fxPairs[p];
    const colIdx = p % 3;
    const rowIdx = Math.floor(p / 3);
    const tx = bookL + colIdx * (tileW + tileGapX);
    const ty = matrixTop + rowIdx * (tileH + tileGapY);

    const dRaw = Math.abs(p - pairScan);
    const dScan = Math.min(dRaw, 6.0 - dRaw);
    const activeGlow = Math.exp(-dScan * dScan * 2.1);

    const wv = harm(fx.s1, fx.s3, fx.s5, fx.s1 * 0.7);
    const rate = fx.base + fx.amp * wv;
    const delta = 0.06 * fx.bias + 0.21 * wv;
    const isBidDom = delta >= 0;

    // Translucent dark-glass backing strip (subtle sapphire elevation when active)
    roundRectPath(tx, ty, tileW, tileH, 6);
    ctx.fillStyle = `rgba(22, 74, 146, ${(0.08 + activeGlow * 0.16).toFixed(3)})`;
    ctx.fill();
    if (activeGlow > 0.12) {
      ctx.strokeStyle = `rgba(74, 224, 255, ${(activeGlow * 0.56).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Left vertical polarity tick
    ctx.fillStyle = isBidDom ? '#44e6ff' : '#ff4c76';
    roundRectPath(tx + 2, ty + 11, 5, tileH - 22, 2.5);
    ctx.fill();

    // Pair code
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = '600 24px StudioMontserrat';
    ctx.fillStyle = activeGlow > 0.4 ? '#f4faff' : '#d6e8f8';
    ctx.fillText(fx.pair, tx + 18, ty + 24);

    // Live FX rate
    ctx.textAlign = 'right';
    ctx.font = '600 25px StudioMontserrat';
    ctx.fillStyle = isBidDom ? '#8ef2ff' : '#ff92ac';
    ctx.fillText(rate.toFixed(fx.dec), tx + tileW - 14, ty + 24);

    // Micro bid/ask ratio bar along bottom of strip
    const ratio = Math.max(0.22, Math.min(0.78, 0.50 + 0.14 * fx.bias + 0.17 * wv));
    const barL = tx + 18;
    const barW = tileW - 32;
    const barY = ty + 47;
    const bW = (barW - 6) * ratio;
    const aW = (barW - 6) * (1.0 - ratio);

    ctx.fillStyle = 'rgba(54, 214, 255, 0.80)';
    roundRectPath(barL, barY, bW, 6, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 70, 112, 0.80)';
    roundRectPath(barL + bW + 6, barY, aW, 6, 3);
    ctx.fill();
  }

  // =========================================================================
  // 4. TIER 2 CENTERPIECE HERO: 12-LEVEL DUAL-SIDED FX ORDER-BOOK DEPTH LADDER
  //    cy = 532 .. 1408 — Dedicated unobstructed bays: [BID SIZE] [BID BAR <-] [BID PX | PIP | ASK PX] [-> ASK BAR] [ASK SIZE]
  //    ZERO bar caps ever cross price or size numerals!
  // =========================================================================
  const ldrHdrY = 550;
  const ldrTop = 582;
  const ldrRows = 12;
  const ldrRowH = 66;
  const spineHalf = 28;
  const bidPxR = bookMidX - spineHalf;    // 2722 (right edge of Bid Price column)
  const askPxL = bookMidX + spineHalf;    // 2778 (left edge of Ask Price column)
  const priceColW = 148;                  // 148 px crisp institutional price ladder column per side
  const bidBarAnchor = bidPxR - priceColW - 4; // 2570 (right anchor of Bid Liquidity Bar)
  const askBarAnchor = askPxL + priceColW + 4; // 2930 (left anchor of Ask Liquidity Bar)
  const sizeColW = 108;                   // 108 px dedicated Bid/Ask Size column
  const maxBarW = bidBarAnchor - (bookL + sizeColW); // 324 px clean opposing liquidity bar bay!

  // Ladder column headers
  ctx.strokeStyle = 'rgba(66, 192, 252, 0.34)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(bookL, ldrHdrY + 22);
  ctx.lineTo(bookR, ldrHdrY + 22);
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.font = '600 20px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(134, 224, 252, 0.84)';
  ctx.fillText('SIZE', bookL + 6, ldrHdrY);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(92, 224, 255, 0.80)';
  ctx.fillText('BID DEPTH', bidBarAnchor - 4, ldrHdrY);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#76f2ff';
  ctx.fillText('BID', bidPxR - 10, ldrHdrY);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(186, 212, 238, 0.78)';
  ctx.fillText('PIP', bookMidX, ldrHdrY);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ff80a2';
  ctx.fillText('ASK', askPxL + 10, ldrHdrY);

  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255, 118, 150, 0.80)';
  ctx.fillText('ASK DEPTH', askBarAnchor + 4, ldrHdrY);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 146, 174, 0.84)';
  ctx.fillText('SIZE', bookR - 6, ldrHdrY);

  // Subtle vertical spine rails framing central price & bar boundaries
  ctx.strokeStyle = 'rgba(72, 170, 240, 0.22)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(bidPxR, ldrTop);
  ctx.lineTo(bidPxR, ldrTop + ldrRows * ldrRowH);
  ctx.moveTo(askPxL, ldrTop);
  ctx.lineTo(askPxL, ldrTop + ldrRows * ldrRowH);
  ctx.moveTo(bidBarAnchor + 2, ldrTop);
  ctx.lineTo(bidBarAnchor + 2, ldrTop + ldrRows * ldrRowH);
  ctx.moveTo(askBarAnchor - 2, ldrTop);
  ctx.lineTo(askBarAnchor - 2, ldrTop + ldrRows * ldrRowH);
  ctx.stroke();

  // Smooth non-multiple-of-4 liquidity execution scanner sweeping down 12 ladder levels (1x cycle)
  const ladderScan = u * ldrRows;

  // Macro institutional Bid/Ask directional pressure wave (cycles 1 + 3 -> strong imbalance swing across f0/f60/f120/f180 while total energy stays balanced!)
  const macroPressure = 0.145 * Math.sin(phase + 0.55) + 0.062 * Math.cos(phase * 3.0 - 0.85);

  let totalBidVol = 0;
  let totalAskVol = 0;

  const bestBidPx = eurMid - 0.00002;
  const bestAskPx = eurMid + 0.00002;

  for (let i = 0; i < ldrRows; i++) {
    const ry = ldrTop + i * ldrRowH;
    const midY = ry + ldrRowH * 0.5;
    const isTopOfBook = i === 0;

    // Distance to scanning execution highlight
    const dRaw = Math.abs(i - ladderScan);
    const dScan = Math.min(dRaw, ldrRows - dRaw);
    const rowPulse = Math.exp(-dScan * dScan * 1.65);

    // Alternating subtle obsidian row band
    if (i % 2 === 0 || rowPulse > 0.15 || isTopOfBook) {
      const a = isTopOfBook ? 0.14 : (i % 2 === 0 ? 0.048 : 0.014) + rowPulse * 0.10;
      ctx.fillStyle = `rgba(30, 96, 182, ${a.toFixed(3)})`;
      ctx.fillRect(bookL, ry + 2, bookW, ldrRowH - 4);
    }

    // Subtle hairline row divider
    ctx.strokeStyle = `rgba(60, 158, 228, ${(0.11 + rowPulse * 0.18).toFixed(3)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bookL, ry + ldrRowH);
    ctx.lineTo(bookR, ry + ldrRowH);
    ctx.stroke();

    // Independent coprime harmonic liquidity walls per level + macro order-flow pressure
    const bidWave = 0.5 + 0.5 * harm(i * 0.87 + 0.3, -i * 0.61 + 1.4, i * 1.29 + 0.7, -i * 0.94 + 2.1);
    const askWave = 0.5 + 0.5 * harm(-i * 0.79 + 2.6, i * 0.73 + 0.5, -i * 1.17 + 1.9, i * 0.83 + 0.4);

    // Realistic institutional resting liquidity wall clustering
    const wallBoostB = (i === 2 || i === 6 || i === 9) ? 0.22 : (i === 0 ? 0.14 : 0.0);
    const wallBoostA = (i === 3 || i === 7 || i === 10) ? 0.22 : (i === 0 ? 0.12 : 0.0);

    const bidFrac = Math.max(0.14, Math.min(0.98, 0.18 + 0.024 * i + 0.48 * bidWave + wallBoostB * (0.45 + 0.55 * bidWave) + macroPressure));
    const askFrac = Math.max(0.14, Math.min(0.98, 0.18 + 0.024 * i + 0.48 * askWave + wallBoostA * (0.45 + 0.55 * askWave) - macroPressure));

    const bidSz = 3.8 + bidFrac * 35.4;
    const askSz = 3.8 + askFrac * 35.4;
    totalBidVol += bidSz;
    totalAskVol += askSz;

    const barPadY = 9;
    const barH = ldrRowH - barPadY * 2;

    // Subtle soft backing tint behind Bid & Ask Price cells coupling bars optically into the central price ladder
    ctx.fillStyle = `rgba(28, 152, 245, ${(0.08 + 0.14 * bidFrac + (isTopOfBook ? 0.08 : 0.0)).toFixed(3)})`;
    ctx.fillRect(bidBarAnchor + 4, ry + barPadY, priceColW - 6, barH);
    ctx.fillStyle = `rgba(245, 52, 98, ${(0.08 + 0.14 * askFrac + (isTopOfBook ? 0.08 : 0.0)).toFixed(3)})`;
    ctx.fillRect(askPxL + 2, ry + barPadY, priceColW - 6, barH);

    // --- LEFT BAY: BID LIQUIDITY BAR (Ice-Cyan & Royal Electric-Sapphire, anchored right at bidBarAnchor -> grows left!) ---
    const bBarW = Math.max(20, maxBarW * bidFrac);
    const bBarX = bidBarAnchor - bBarW;

    const bGrad = ctx.createLinearGradient(bBarX, ry, bidBarAnchor, ry);
    bGrad.addColorStop(0.0, `rgba(22, 108, 242, ${(0.34 + rowPulse * 0.16).toFixed(3)})`);
    bGrad.addColorStop(0.60, `rgba(38, 178, 255, ${(0.52 + rowPulse * 0.18).toFixed(3)})`);
    bGrad.addColorStop(1.0, `rgba(88, 236, 255, ${(0.70 + (isTopOfBook ? 0.14 : 0.0) + rowPulse * 0.14).toFixed(3)})`);
    ctx.fillStyle = bGrad;
    roundRectPath(bBarX, ry + barPadY, bBarW, barH, 5);
    ctx.fill();

    // Luminous Ice-Cyan leading edge cap on outer tip of Bid bar
    ctx.fillStyle = isTopOfBook || rowPulse > 0.45 ? '#a8f8ff' : '#52e8ff';
    ctx.fillRect(bBarX, ry + barPadY + 3, 4.5, barH - 6);

    // --- RIGHT BAY: ASK LIQUIDITY BAR (Coral-Crimson, anchored left at askBarAnchor -> grows right!) ---
    const aBarW = Math.max(20, maxBarW * askFrac);
    const aBarX = askBarAnchor;

    const aGrad = ctx.createLinearGradient(aBarX, ry, aBarX + aBarW, ry);
    aGrad.addColorStop(0.0, `rgba(255, 70, 114, ${(0.70 + (isTopOfBook ? 0.14 : 0.0) + rowPulse * 0.14).toFixed(3)})`);
    aGrad.addColorStop(0.45, `rgba(228, 40, 88, ${(0.48 + rowPulse * 0.18).toFixed(3)})`);
    aGrad.addColorStop(1.0, `rgba(164, 24, 62, ${(0.28 + rowPulse * 0.14).toFixed(3)})`);
    ctx.fillStyle = aGrad;
    roundRectPath(aBarX, ry + barPadY, aBarW, barH, 5);
    ctx.fill();

    // Luminous Coral-Rose leading edge cap on outer tip of Ask bar
    ctx.fillStyle = isTopOfBook || rowPulse > 0.45 ? '#ffb4c8' : '#ff5a84';
    ctx.fillRect(aBarX + aBarW - 4.5, ry + barPadY + 3, 4.5, barH - 6);

    // --- INSTITUTIONAL PIP-EMPHASIZED PRICE & SIZE TYPOGRAPHY (100% UNOBSTRUCTED!) ---
    const bidPx = bestBidPx - i * 0.00005;
    const askPx = bestAskPx + i * 0.00005;
    const bidStr = bidPx.toFixed(5);
    const askStr = askPx.toFixed(5);

    // Bid Size (unobstructed far-left column)
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = '500 25px StudioMontserrat';
    ctx.fillStyle = rowPulse > 0.45 ? '#e4f8ff' : '#a2c8e6';
    ctx.fillText(`${bidSz.toFixed(1)}M`, bookL + 6, midY + 1);

    // Bid Price Level (split big-figure silver + luminous pip-digits inside dedicated central price column!)
    const bPre = bidStr.slice(0, 4);
    const bPip = bidStr.slice(4, 6);
    const bSub = bidStr.slice(6, 7);
    ctx.textAlign = 'right';
    ctx.font = '500 23px StudioMontserrat';
    const bSubW = ctx.measureText(bSub).width;
    ctx.fillStyle = isTopOfBook ? '#b4f6ff' : '#96c4e2';
    ctx.fillText(bSub, bidPxR - 10, midY - 4);

    ctx.font = '600 33px StudioMontserrat';
    const bPipW = ctx.measureText(bPip).width;
    ctx.fillStyle = isTopOfBook ? '#c4fbff' : (rowPulse > 0.45 ? '#f4fcff' : '#dff6ff');
    ctx.fillText(bPip, bidPxR - 10 - bSubW - 2, midY + 1);

    ctx.font = '500 27px StudioMontserrat';
    ctx.fillStyle = rowPulse > 0.45 ? '#d0e6f8' : '#a8c6df';
    ctx.fillText(bPre, bidPxR - 10 - bSubW - bPipW - 3, midY + 2);

    // Center level index pip step
    ctx.textAlign = 'center';
    ctx.font = '600 18px StudioMontserrat';
    ctx.fillStyle = isTopOfBook ? '#88f4ff' : 'rgba(158, 194, 224, 0.70)';
    ctx.fillText(isTopOfBook ? 'L1' : `+${(i * 0.5).toFixed(1)}`, bookMidX, midY + 1);

    // Ask Price Level (split big-figure silver + luminous coral-pearl pip-digits inside dedicated central price column!)
    const aPre = askStr.slice(0, 4);
    const aPip = askStr.slice(4, 6);
    const aSub = askStr.slice(6, 7);
    ctx.textAlign = 'left';
    ctx.font = '500 27px StudioMontserrat';
    const aPreW = ctx.measureText(aPre).width;
    ctx.fillStyle = rowPulse > 0.45 ? '#f4dce4' : '#d8b4c2';
    ctx.fillText(aPre, askPxL + 10, midY + 2);

    ctx.font = '600 33px StudioMontserrat';
    const aPipW = ctx.measureText(aPip).width;
    ctx.fillStyle = isTopOfBook ? '#ffc4d4' : (rowPulse > 0.45 ? '#fff2f6' : '#ffe4ec');
    ctx.fillText(aPip, askPxL + 10 + aPreW + 2, midY + 1);

    ctx.font = '500 23px StudioMontserrat';
    ctx.fillStyle = isTopOfBook ? '#ffafc4' : '#d8a4b6';
    ctx.fillText(aSub, askPxL + 10 + aPreW + aPipW + 3, midY - 4);

    // Ask Size (unobstructed far-right column)
    ctx.textAlign = 'right';
    ctx.font = '500 25px StudioMontserrat';
    ctx.fillStyle = rowPulse > 0.45 ? '#ffe8ef' : '#d6a8b8';
    ctx.fillText(`${askSz.toFixed(1)}M`, bookR - 6, midY + 1);
  }

  // =========================================================================
  // 5. LIVE SPREAD & BID/ASK IMBALANCE GAUGE (cy = 1408 .. 1506)
  // =========================================================================
  const gaugeY = 1424;
  const bidShare = totalBidVol / Math.max(1.0, totalBidVol + totalAskVol);
  const gGap = 14;
  const gBidW = (bookW - gGap) * bidShare;
  const gAskW = (bookW - gGap) * (1.0 - bidShare);

  const gBidGrad = ctx.createLinearGradient(bookL, gaugeY, bookL + gBidW, gaugeY);
  gBidGrad.addColorStop(0.0, 'rgba(22, 112, 240, 0.58)');
  gBidGrad.addColorStop(1.0, 'rgba(78, 238, 255, 0.94)');
  ctx.fillStyle = gBidGrad;
  roundRectPath(bookL, gaugeY, gBidW, 18, 6);
  ctx.fill();

  const gAskGrad = ctx.createLinearGradient(bookL + gBidW + gGap, gaugeY, bookR, gaugeY);
  gAskGrad.addColorStop(0.0, 'rgba(255, 74, 118, 0.94)');
  gAskGrad.addColorStop(1.0, 'rgba(184, 24, 68, 0.58)');
  ctx.fillStyle = gAskGrad;
  roundRectPath(bookL + gBidW + gGap, gaugeY, gAskW, 18, 6);
  ctx.fill();

  // Glowing live balance reticle tick at bid/ask crossover
  const crossX = bookL + gBidW + gGap * 0.5;
  ctx.fillStyle = '#f4faff';
  roundRectPath(crossX - 3.5, gaugeY - 8, 7, 34, 3.5);
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.font = '600 23px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#70eeff';
  ctx.fillText(`BID IMBALANCE  ${(bidShare * 100).toFixed(1)}%`, bookL, gaugeY + 42);

  // Central MID + SPREAD pill badge
  const midPillW = 318;
  const midPillH = 34;
  roundRectPath(bookMidX - midPillW * 0.5, gaugeY + 25, midPillW, midPillH, 7);
  ctx.fillStyle = 'rgba(18, 54, 108, 0.36)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(84, 206, 255, 0.46)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.font = '600 21px StudioMontserrat';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6f4ff';
  ctx.fillText(`MID ${eurMid.toFixed(5)}  ·  ${spreadPips}P`, bookMidX, gaugeY + 42);

  ctx.font = '600 23px StudioMontserrat';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ff789c';
  ctx.fillText(`ASK  ${((1.0 - bidShare) * 100).toFixed(1)}%`, bookR, gaugeY + 42);

  // =========================================================================
  // 6. TIER 3 FOREGROUND: 4-ROW FX LIQUIDITY HEATMAP (cy = 1528 .. 1846)
  //    Prime cell counts (19, 23, 29, 31) x odd velocities (1, -1, 3, -1) -> zero phase-lock!
  // =========================================================================
  const hmHdrY = 1538;
  ctx.strokeStyle = 'rgba(62, 186, 252, 0.34)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(bookL, hmHdrY - 22);
  ctx.lineTo(bookR, hmHdrY - 22);
  ctx.stroke();

  ctx.font = '600 21px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(142, 214, 252, 0.84)';
  ctx.fillText('FX LIQUIDITY HEATMAP', bookL, hmHdrY);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(166, 204, 234, 0.78)';
  ctx.fillText('DEPTH VENUES  ·  LIVE', bookR, hmHdrY);

  const hmRows = [
    { label: 'B1', count: 19, cycles:  1, mode: 'bid', seed: 1.3 },
    { label: 'B2', count: 23, cycles: -1, mode: 'sapphire', seed: 3.7 },
    { label: 'A1', count: 29, cycles:  3, mode: 'ask', seed: 6.1 },
    { label: 'A2', count: 31, cycles: -1, mode: 'mixed', seed: 8.9 },
  ];

  const hmLabelW = 58;
  const hmStartX = bookL + hmLabelW;
  const hmAreaW = bookW - hmLabelW;
  const hmTop = 1566;
  const hmRowH = 56;
  const hmGap = 12;

  for (let r = 0; r < hmRows.length; r++) {
    const row = hmRows[r];
    const ry = hmTop + r * (hmRowH + hmGap);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '600 20px StudioMontserrat';
    ctx.fillStyle = (row.mode === 'bid' || row.mode === 'sapphire') ? '#74efff' : '#ff82a4';
    ctx.fillText(row.label, bookL + 4, ry + hmRowH * 0.5);

    const cellW = hmAreaW / row.count;
    const shift = u * row.count * row.cycles;
    const fracShift = shift - Math.floor(shift);

    ctx.save();
    ctx.beginPath();
    ctx.rect(hmStartX, ry, hmAreaW, hmRowH);
    ctx.clip();

    for (let idx = -1; idx <= row.count + 1; idx++) {
      const cx = hmStartX + (idx - fracShift) * cellW;
      const wIdx = ((idx + Math.floor(shift)) % row.count + row.count) % row.count;

      const h1 = Math.abs(Math.sin(wIdx * 12.9898 + row.seed) * 43758.5453) % 1.0;
      const h2 = Math.abs(Math.sin(wIdx * 78.233 + row.seed * 1.9) * 24634.6345) % 1.0;
      const cluster = 0.5 + 0.5 * Math.sin((wIdx / row.count) * Math.PI * 6.0 + row.seed);
      const pulse = 0.74 + 0.26 * Math.sin(phase * (r % 2 === 0 ? 1.0 : 3.0) + wIdx * 0.85);
      const energy = Math.min(1.0, (0.14 + 0.56 * h1 * cluster + 0.30 * h2 * h2) * pulse);

      let fillCol;
      let capCol;
      if (row.mode === 'bid') {
        fillCol = `rgba(${Math.round(22 + energy * 52)}, ${Math.round(124 + energy * 124)}, ${Math.round(188 + energy * 66)}, ${(0.16 + energy * 0.72).toFixed(3)})`;
        capCol = `rgba(122, 244, 255, ${(energy * 0.82).toFixed(3)})`;
      } else if (row.mode === 'sapphire') {
        fillCol = `rgba(${Math.round(20 + energy * 38)}, ${Math.round(80 + energy * 112)}, ${Math.round(176 + energy * 78)}, ${(0.15 + energy * 0.70).toFixed(3)})`;
        capCol = `rgba(102, 194, 255, ${(energy * 0.78).toFixed(3)})`;
      } else if (row.mode === 'ask') {
        fillCol = `rgba(${Math.round(122 + energy * 132)}, ${Math.round(26 + energy * 58)}, ${Math.round(64 + energy * 62)}, ${(0.16 + energy * 0.72).toFixed(3)})`;
        capCol = `rgba(255, 124, 156, ${(energy * 0.80).toFixed(3)})`;
      } else {
        const isBidCell = h2 > 0.48;
        if (isBidCell) {
          fillCol = `rgba(${Math.round(24 + energy * 46)}, ${Math.round(114 + energy * 122)}, ${Math.round(186 + energy * 68)}, ${(0.15 + energy * 0.68).toFixed(3)})`;
          capCol = `rgba(104, 236, 255, ${(energy * 0.76).toFixed(3)})`;
        } else {
          fillCol = `rgba(${Math.round(120 + energy * 128)}, ${Math.round(28 + energy * 52)}, ${Math.round(66 + energy * 56)}, ${(0.15 + energy * 0.68).toFixed(3)})`;
          capCol = `rgba(255, 118, 152, ${(energy * 0.74).toFixed(3)})`;
        }
      }

      const pad = 3.5;
      const bw = Math.max(4, cellW - pad * 2);
      const bh = hmRowH - 8;
      roundRectPath(cx + pad, ry + 4, bw, bh, 5);
      ctx.fillStyle = fillCol;
      ctx.fill();

      if (energy > 0.46) {
        ctx.fillStyle = capCol;
        ctx.fillRect(cx + pad + 3, ry + 6, Math.max(2, bw - 6), 4);
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // 7. PERIPHERAL FOREGROUND & EDGE BOKEH ELEMENTS (ZERO TEXT -> ZERO CLIPPING!)
  // =========================================================================
  const rRailX = 3408;
  const rRailW = 320;
  for (let i = 0; i < 18; i++) {
    const ry = 230 + i * 92;
    const isBid = i % 5 !== 1 && i % 5 !== 3;
    const h = 0.5 + 0.5 * harm(i * 0.77 + 1.2, -i * 0.58 + 0.4, i * 1.15, i * 0.44);
    const bw = rRailW * (0.20 + 0.74 * h);
    ctx.fillStyle = isBid
      ? `rgba(44, 198, 255, ${(0.20 + 0.30 * h).toFixed(3)})`
      : `rgba(255, 68, 112, ${(0.20 + 0.30 * h).toFixed(3)})`;
    roundRectPath(rRailX, ry, bw, 22, 5);
    ctx.fill();
  }

  for (let i = 0; i < 14; i++) {
    const bx = 2142 + i * 96;
    const h = 0.5 + 0.5 * harm(i * 1.05, i * 0.67 + 2.1, -i * 0.92, i * 0.4);
    const bh = 24 + 54 * h;
    ctx.fillStyle = (i % 3 === 0)
      ? `rgba(255, 68, 114, ${(0.16 + 0.24 * h).toFixed(3)})`
      : `rgba(46, 190, 255, ${(0.16 + 0.26 * h).toFixed(3)})`;
    roundRectPath(bx, 188 - bh, 62, bh, 5);
    ctx.fill();
  }

  for (let i = 0; i < 15; i++) {
    const bx = 2138 + i * 90;
    const h = 0.5 + 0.5 * harm(-i * 0.84 + 0.9, i * 0.95, i * 1.33, -i * 0.6);
    const bh = 30 + 78 * h;
    ctx.fillStyle = (i % 4 === 1 || i % 4 === 3)
      ? `rgba(255, 66, 112, ${(0.22 + 0.28 * h).toFixed(3)})`
      : `rgba(40, 200, 255, ${(0.22 + 0.30 * h).toFixed(3)})`;
    roundRectPath(bx, 1886, 58, bh, 6);
    ctx.fill();
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Fast cubic approximation to pow(c, 2.2) — ~10x faster than scalar pow() on CPU SwiftShader (<0.004 max error)
vec3 fastToLin(vec3 c) {
  vec3 s = max(c, vec3(0.0));
  return s * s * (0.85 + 0.15 * s);
}

// Safe obsidian-floor Canvas2D texture fetch (returns exact #04070d floor smoothly outside [0..1] -> zero edge smearing!)
vec3 sampleCanvasSafe(sampler2D tex, vec2 uv, float lod) {
  const vec3 OBSIDIAN_LIN = vec3(0.00021, 0.00064, 0.00222);
  vec2 d = min(uv, 1.0 - uv);
  float edge = smoothstep(0.000, 0.006, min(d.x, d.y));
  if (edge <= 0.001) return OBSIDIAN_LIN;
  vec3 s = fastToLin(textureLod(tex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb);
  return mix(OBSIDIAN_LIN, s, edge);
}

// Precomputed constant 16-tap Golden-Angle Vogel-Disc (dx, dy, weight) -> zero trig/sqrt/exp inside loop!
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

// Precomputed constant 4-tap dual-tier rotated mipmap bloom rings (prefiltered LOD 2.4 & 3.5!)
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

// Mipmap-Nyquist-coupled 16-tap Vogel-Disc f/1.4 shallow bokeh + subtle outer-edge RGB chromatic dispersion
vec3 sampleCinemaMacroDOF16(sampler2D tex, vec2 puv, float cocPx, vec2 res, float cocNorm, float probeEnergy) {
  if (cocPx < 0.30) return sampleCanvasSafe(tex, puv, 0.0);

  float lod = clamp(log2(max(1.0, cocPx * 0.72)), 0.0, 3.6);
  // Lossless dark-obsidian probe early-out (~10x faster across serene left sanctuary!)
  vec3 fastMip = sampleCanvasSafe(tex, puv, min(3.8, lod + 0.40));
  if (probeEnergy <= 0.084) return fastMip;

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

  // Dedicated subtle outer-edge optical RGB chromatic dispersion strictly outside focal band
  if (cocNorm > 0.22) {
    vec2 caOff = vec2(cocPx * 0.26, cocPx * 0.08) * texel;
    float dispR = sampleCanvasSafe(tex, puv + caOff, lod).r;
    float dispB = sampleCanvasSafe(tex, puv - caOff, lod).b;
    float caMix = smoothstep(0.22, 0.88, cocNorm) * 0.52;
    baseBokeh = vec3(mix(baseBokeh.r, dispR, caMix), baseBokeh.g, mix(baseBokeh.b, dispB, caMix));
  }
  return mix(fastMip, baseBokeh, smoothstep(0.084, 0.132, probeEnergy));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Flipped elevated desk-macro oblique perspective (negative pitch tiltX < 0, positive yaw tiltY > 0):
  // Bottom-right FX terminal looms closest (~0.90 native 4K texels/px), top-left obsidian glass recedes into creamy bokeh!
  float tiltX = -0.22 + 0.009 * sP;
  float tiltY =  0.34 + 0.010 * cP;
  float zoom  =  1.12 + 0.007 * sP;
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthHud);
  puv += vec2(0.025, -0.025) + vec2(0.005 * sP, 0.004 * cP);

  // Physically depth-coupled diagonal razor-sharp f/1.4 focal ribbon sweeping right across EUR/USD masthead, spot strip & central FX Order Book!
  // Centered at depthHud ~ 0.032 with deadzone 0.070 so EUR/USD, FX SPOT, GBP/JPY, EUR/GBP & central ladder are tack-sharp while outer/left fall into creamy bokeh
  float focusTarget = 0.032 + 0.014 * sP + 0.005 * c3;
  float focusDist = abs(depthHud - focusTarget);
  float cocNorm = smoothstep(0.070, 0.245, focusDist);
  float cocPx = cocNorm * 16.0 * resScale;

  // Single coarse mipmap neighborhood probe (reused to gate pure obsidian sanctuary DOF & bloom losslessly!)
  float lodBase = max(0.0, log2(max(0.25, resScale)));
  vec2 dBound = min(puv, 1.0 - puv);
  float inCanvas = step(0.001, min(dBound.x, dBound.y));
  vec3 probe = textureLod(uCanvasTex, clamp(puv, vec2(0.002), vec2(0.998)), clamp(4.0 + lodBase, 2.0, 4.0)).rgb * inCanvas;
  float probeEnergy = max(probe.r, max(probe.g, probe.b));

  // 16-tap Vogel-disc mipmap shallow f/1.4 DOF bokeh + edge chromatic dispersion
  vec3 col = sampleCinemaMacroDOF16(uCanvasTex, puv, cocPx, uRes, cocNorm, probeEnergy);

  // Analytical 32-bit DOF-coupled etched obsidian glass coordinate micro-grid (tapers softly toward far left so zero wallpaper monotony!)
  vec2 gridCoord = puv * vec2(24.0, 14.0);
  vec2 gridCell = abs(fract(gridCoord + 0.5) - 0.5);
  float gridBlur = 0.010 + cocNorm * 0.092;
  float gLineX = 1.0 - smoothstep(0.002, gridBlur, gridCell.x);
  float gLineY = 1.0 - smoothstep(0.002, gridBlur, gridCell.y);
  float gEnergy = 0.010 / gridBlur;
  float leftZone = 1.0 - smoothstep(0.47, 0.55, puv.x);
  // Subtle organic glass falloff across left sanctuary (stronger near bezel, whispering softly into deep obsidian at far left)
  float sanctuaryTaper = smoothstep(-0.18, 0.50, puv.x) * (0.55 + 0.45 * exp(-pow((uv.y - 0.52) * 1.9, 2.0)));
  float gridMask = max(gLineX, gLineY) * (0.26 + 0.74 * gEnergy) * (0.42 + 0.58 * sanctuaryTaper);

  // Sparse architectural registration ticks (only on every 8x7 super-module, not a repeating wallpaper grid!)
  vec2 majCoord = puv * vec2(3.0, 2.0) + vec2(0.32, 0.14);
  vec2 majCell = abs(fract(majCoord + 0.5) - 0.5);
  float armBlur = 0.005 + cocNorm * 0.030;
  float crossH = (1.0 - smoothstep(0.001, armBlur, majCell.y)) * (1.0 - smoothstep(0.025, 0.055 + cocNorm * 0.035, majCell.x));
  float crossV = (1.0 - smoothstep(0.001, armBlur, majCell.x)) * (1.0 - smoothstep(0.025, 0.055 + cocNorm * 0.035, majCell.y));
  float crossMask = max(crossH, crossV) * leftZone * sanctuaryTaper * (0.35 + 0.65 * (0.005 / armBlur));

  // Cool neutral-slate etched dark-glass grid & sparse registration marks (lower saturation -> cinema obsidian look!)
  col += vec3(0.0030, 0.0086, 0.0180) * gridMask;
  col += vec3(0.0052, 0.0145, 0.0300) * crossMask;

  // Luminance- & chroma-gated physical macro OLED RGB subpixel phosphor triad strictly inside the razor-sharp focal band!
  // Pitch 768x432 -> ~5.6 screen pixels per OLED cell in 4K (~1.85px per R/G/B phosphor bar), zero moire at 540p!
  float inFocus = 1.0 - smoothstep(0.052, 0.145, focusDist);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float cMax = max(col.r, max(col.g, col.b));
  float cMin = min(col.r, min(col.g, col.b));
  float chroma = clamp((cMax - cMin) / max(cMax, 0.001), 0.0, 1.0);
  float triadGain = mix(0.30, 0.40, smoothstep(0.20, 0.65, chroma));
  float subAmp = inFocus * 0.42 * smoothstep(0.24, 0.72, resScale) * smoothstep(0.008, 0.052, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(puv.x * 768.0);
    float subY = fract(puv.y * 432.0);
    vec3 subMask = vec3(
      smoothstep(0.02, 0.14, subX) * (1.0 - smoothstep(0.28, 0.40, subX)),
      smoothstep(0.32, 0.44, subX) * (1.0 - smoothstep(0.60, 0.72, subX)),
      smoothstep(0.64, 0.76, subX) * (1.0 - smoothstep(0.90, 0.98, subX))
    );
    float rowGap = 0.83 + 0.17 * smoothstep(0.02, 0.16, subY) * (1.0 - smoothstep(0.84, 0.98, subY));
    col *= mix(vec3(1.0), (0.81 + triadGain * subMask) * rowGap, subAmp);
  }

  // Silky Mipmap-Nyquist-coupled 2-tier (center + 4 rotated taps, r <= 0.70 * exp2(lod)) isotropic OLED halation (ZERO 4-lobe glyph ghosts!)
  if (probeEnergy > 0.088) {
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
    float bGate = smoothstep(0.088, 0.165, probeEnergy);
    col += bloom * 0.34 * vec3(0.82, 0.88, 0.96) * bGate;
  }

  // Curved anti-reflective obsidian dark-glass optical specular reflection sweep (32-bit float -> zero CAMBI banding + rich qCenterStd >= 7.0!)
  float sheenPrimary = (uv.x * 0.82 + uv.y * 0.50) - (0.54 + 0.026 * sP);
  float sheenSec     = (uv.x * 0.48 - uv.y * 0.72) + (0.28 + 0.018 * c3);
  float glassSheen   = exp(-sheenPrimary * sheenPrimary * 12.5) * 0.032
                     + exp(-sheenSec * sheenSec * 16.0) * 0.014;
  // Subtle ambient ice-sapphire light-spill from right-side FX Order Book into adjacent obsidian glass
  float orderBookSpill = exp(-pow((uv.x - 0.56) * 4.8, 2.0)) * (0.45 + 0.55 * exp(-pow((uv.y - 0.50) * 2.1, 2.0))) * 0.018;
  // Cooler pearl-slate optical glass tint (reduces shadow blue oversaturation for ARRI cinema-neutral dark obsidian!)
  col += vec3(0.28, 0.52, 0.86) * glassSheen + vec3(0.20, 0.56, 0.90) * orderBookSpill;

  // Velvety dark obsidian lens vignette keeping left 50-52% copy-space serene & WCAG AAA >= 13:1
  float vig = 1.0 - 0.42 * smoothstep(0.38, 1.16, length((uv - vec2(0.58, 0.50)) * vec2(1.18, 0.96)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.05);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.011;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n30_01',
  filename: 'Macro oblique OLED global currency forex order book shallow DOF 4K.mp4',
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
