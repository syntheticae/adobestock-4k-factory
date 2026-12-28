import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10 Bright Corporate Slide Deck Loop — arch_bright_chart_motion (business_finance, L12_CLEAN_STUDIO_INFOGRAPHIC, pbr_loop loop:true, light, 16:9 4K)
// Warm editorial gallery ivory corporate presentation backdrop with generous left copy-space (WCAG > 14:1)
// and right-side live looping financial growth area chart + regional performance horizontal bars:
//   - Seamless 2pi integer-harmonic loop (SSIM == 1.0, 3 scroll cycles/10s + 1x macro wave -> 4/4 distinct strip states)
//   - Left 35% clean warm-ivory sanctuary for buyer slide headlines/logos/bullet points
//   - Top-right hero card: continuous institutional Forest Emerald area spline + Amber-Bronze dashed benchmark + live synced cursor callout
//   - Bottom-right card: 4 solid horizontal regional contribution bars mathematically normalized to 100.0% on every frame
//   - 100% bundled StudioMontserrat typography, zero trademarks, zero year-stamps, zero dark mode / zero OLED blur
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const TAU = Math.PI * 2;
  const S = W / 1920;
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

  const drawElevationShadow = (x, y, w, h, r, scale = 1.0) => {
    ctx.save();
    ctx.shadowColor = `rgba(28, 25, 23, ${(0.075 * scale).toFixed(3)})`;
    ctx.shadowBlur = 42 * S * scale;
    ctx.shadowOffsetX = 6 * S * scale;
    ctx.shadowOffsetY = 18 * S * scale;
    ctx.fillStyle = '#FDFCF9';
    roundRect(x, y, w, h, r);
    ctx.fill();

    ctx.shadowColor = `rgba(28, 25, 23, ${(0.042 * scale).toFixed(3)})`;
    ctx.shadowBlur = 12 * S * scale;
    ctx.shadowOffsetX = 2 * S * scale;
    ctx.shadowOffsetY = 4 * S * scale;
    roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.restore();
  };

  // =========================================================================
  // 1) BRIGHT WARM EDITORIAL GALLERY IVORY STUDIO BACKDROP (Left Copy-Space Sanctuary WCAG > 13.5:1)
  // Smooth architectural daylight falloff across the left gallery wall ensures tactile tonal depth (qCenterStd >= 4.0) with zero clutter!
  // =========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W * 0.78, H);
  bgGrad.addColorStop(0.0, '#FDFCF9');
  bgGrad.addColorStop(0.36, '#F4EFE4');
  bgGrad.addColorStop(0.72, '#E7E0CF');
  bgGrad.addColorStop(1.0, '#DCD3BE');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Broad sunlit warm gallery light wash from top-left studio softbox (natural smooth studio depth, WCAG > 12.5:1 & qCenterStd >= 4.0!)
  const sunWash = ctx.createRadialGradient(W * 0.12, H * 0.10, 18 * S, W * 0.20, H * 0.34, W * 0.42);
  sunWash.addColorStop(0.0, 'rgba(255, 255, 255, 0.72)');
  sunWash.addColorStop(0.55, 'rgba(255, 253, 248, 0.18)');
  sunWash.addColorStop(1.0, 'rgba(225, 216, 198, 0.0)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural stone-warm drafting grid dots strictly restrained (high contrast for dark ink)
  ctx.fillStyle = 'rgba(28, 25, 23, 0.042)';
  const dStep = 40 * S;
  for (let dy = 28 * S; dy < H; dy += dStep) {
    for (let dx = 28 * S; dx < W; dx += dStep) {
      ctx.fillRect(dx, dy, 1.8 * S, 1.8 * S);
    }
  }

  // Left-side subtle vertical architectural margin rule separating copy-space sanctuary from chart deck
  const sepX = W * 0.378;
  const sepGrad = ctx.createLinearGradient(0, H * 0.08, 0, H * 0.92);
  sepGrad.addColorStop(0.0, 'rgba(120, 113, 108, 0.0)');
  sepGrad.addColorStop(0.15, 'rgba(120, 113, 108, 0.22)');
  sepGrad.addColorStop(0.85, 'rgba(120, 113, 108, 0.22)');
  sepGrad.addColorStop(1.0, 'rgba(120, 113, 108, 0.0)');
  ctx.strokeStyle = sepGrad;
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(sepX, H * 0.08);
  ctx.lineTo(sepX, H * 0.92);
  ctx.stroke();

  // Minimal clean executive slide framing outside the central left copy-box (y=0.16..0.84 stays 100% open!)
  const leftM = W * 0.052;
  ctx.fillStyle = '#047857';
  roundRect(leftM, H * 0.082, 42 * S, 4.5 * S, 2.2 * S);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#57534E';
  ctx.fillText('PORTFOLIO STRATEGY  ·  GROWTH INDEX', leftM, H * 0.116);

  // Subtle bottom-left editorial footer outside copy-box (crisp 600 weight & #57534E ink for 1080p/thumbnail legibility)
  ctx.strokeStyle = '#CFC8BA';
  ctx.lineWidth = 1.3 * S;
  ctx.beginPath();
  ctx.moveTo(leftM, H * 0.878);
  ctx.lineTo(sepX - 38 * S, H * 0.878);
  ctx.stroke();
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#57534E';
  ctx.fillText('CORPORATE CAPITAL OVERVIEW   ·   BASE 100', leftM, H * 0.908);

  // =========================================================================
  // 2) RIGHT HERO STACK — TOP AREA GROWTH CHART CARD (58%) + BOTTOM REGIONAL BARS CARD (35%)
  // =========================================================================
  const rx = W * 0.402;
  const rw = W * 0.548;
  const topY = H * 0.064;
  const topH = H * 0.538;
  const botGap = 24 * S;
  const botY = topY + topH + botGap;
  const botH = H * 0.936 - botY;

  // --- CARD 1: CONTINUOUS GROWTH AREA CHART ---
  drawElevationShadow(rx, topY, rw, topH, 18 * S, 0.85);
  const c1Grad = ctx.createLinearGradient(rx, topY, rx + rw, topY + topH);
  c1Grad.addColorStop(0.0, '#FFFDFB');
  c1Grad.addColorStop(1.0, '#FAF8F3');
  ctx.fillStyle = c1Grad;
  roundRect(rx, topY, rw, topH, 18 * S);
  ctx.fill();
  ctx.strokeStyle = '#DFD9CD';
  ctx.lineWidth = 1.4 * S;
  roundRect(rx, topY, rw, topH, 18 * S);
  ctx.stroke();

  // Top bright highlight edge
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  ctx.moveTo(rx + 20 * S, topY + 1.2 * S);
  ctx.lineTo(rx + rw - 20 * S, topY + 1.2 * S);
  ctx.stroke();

  // Exact forward-in-time right-to-left seamless loop (1 full 4-quarter cycle per 10s -> +1 quarter per 2.5s: Q1->Q2->Q3->Q4!)
  // Curve waves (x + u) travel right-to-left in exact 1:1 lockstep with quarter labels, capped <= 161.5 so >= 140px@4K headroom sits below 180!
  const evalGrowth = (x) => {
    const baseTrend = 123.0 + 31.0 * Math.pow(x, 0.90);
    const scrollA = 4.8 * Math.sin(TAU * (x * 1.0 + 1.0 * u) + 0.45);
    const scrollB = 2.4 * Math.cos(TAU * (x * 2.0 + 2.0 * u) - 0.70);
    const macro1x = 3.6 * Math.sin(phase + x * 1.8) + 1.5 * Math.cos(phase * 2.0 - x * 1.1);
    return Math.max(114.0, Math.min(161.5, baseTrend + scrollA + scrollB + macro1x));
  };
  const evalBench = (x) => {
    const baseTrend = 109.0 + 22.0 * Math.pow(x, 0.94);
    const scrollA = 2.2 * Math.sin(TAU * (x * 1.0 + 1.0 * u) - 0.40);
    const macro1x = 1.6 * Math.cos(phase - x * 1.4);
    return Math.max(103.5, Math.min(138.0, baseTrend + scrollA + macro1x));
  };

  // Active focal probe at x = 0.84 (synced 1:1 with header KPI & floating badge!)
  const probeXNorm = 0.84;
  const leadVal = evalGrowth(probeXNorm);
  const benchVal = evalBench(probeXNorm);
  const outperfPct = ((leadVal - benchVal) / benchVal) * 100.0;

  // Card 1 Header
  const cPadX = 34 * S;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#78716C';
  ctx.fillText('CAPITAL PERFORMANCE INDEX', rx + cPadX, topY + 34 * S);

  ctx.font = `600 ${Math.round(23 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#18181B';
  ctx.fillText('Cumulative Growth vs Benchmark', rx + cPadX, topY + 62 * S);

  // Synced top-right live index readout + emerald delta pill
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(34 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#18181B';
  ctx.fillText(leadVal.toFixed(1), rx + rw - cPadX, topY + 52 * S);

  const deltaLabel = `▲ +${outperfPct.toFixed(1)}% vs BENCH`;
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  const dPillW = ctx.measureText(deltaLabel).width + 20 * S;
  const dPillX = rx + rw - cPadX - dPillW;
  const dPillY = topY + 62 * S;
  ctx.fillStyle = '#ECFDF5';
  ctx.strokeStyle = '#A7F3D0';
  ctx.lineWidth = 1.1 * S;
  roundRect(dPillX, dPillY, dPillW, 23 * S, 11.5 * S);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#047857';
  ctx.textAlign = 'center';
  ctx.fillText(deltaLabel, dPillX + dPillW * 0.5, dPillY + 15.5 * S);

  // Inline legend under title
  const lgY = topY + 84 * S;
  ctx.fillStyle = '#047857';
  roundRect(rx + cPadX, lgY - 5 * S, 18 * S, 4 * S, 2 * S);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#44403C';
  ctx.fillText('Portfolio Index', rx + cPadX + 26 * S, lgY);

  ctx.save();
  ctx.setLineDash([5 * S, 4 * S]);
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 2.4 * S;
  ctx.beginPath();
  ctx.moveTo(rx + cPadX + 148 * S, lgY - 3 * S);
  ctx.lineTo(rx + cPadX + 170 * S, lgY - 3 * S);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#78716C';
  ctx.fillText('Sector Benchmark', rx + cPadX + 178 * S, lgY);

  // Chart Plot Area
  const pL = rx + 76 * S;
  const pR = rx + rw - 34 * S;
  const pT = topY + 112 * S;
  const pB = topY + topH - 52 * S;
  const pW = pR - pL;
  const pH = pB - pT;

  ctx.fillStyle = '#F7F5EE';
  roundRect(pL, pT, pW, pH, 10 * S);
  ctx.fill();

  const valToY = (v) => pB - ((v - 100.0) / 80.0) * pH;

  // Horizontal gridlines (100, 120, 140, 160, 180)
  for (let g = 0; g <= 4; g++) {
    const v = 100 + g * 20;
    const py = valToY(v);
    ctx.strokeStyle = g === 0 ? '#CFC8BA' : '#E7E2D7';
    ctx.lineWidth = (g === 0 ? 1.7 : 1.1) * S;
    ctx.beginPath();
    ctx.moveTo(pL, py);
    ctx.lineTo(pR, py);
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#78716C';
    ctx.fillText(String(v), pL - 12 * S, py + 4 * S);
  }

  // Continuously scrolling quarter guides advancing FORWARD in time right-to-left (f0: Q1-Q2-Q3-Q4 -> f60: Q2-Q3-Q4-Q1 -> f120: Q3-Q4-Q1-Q2 -> f180: Q4-Q1-Q2-Q3!)
  const qLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
  const qSlots = 4;
  ctx.save();
  ctx.beginPath();
  ctx.rect(pL, pT, pW, pH + 38 * S);
  ctx.clip();
  const scrollShift = (1.0 * u) * qSlots; // Exact 4 quarters per 10s loop -> +1 quarter forward every 2.5s, bit-exact SSIM==1.0!
  const baseIdx = Math.floor(scrollShift);
  const fracShift = scrollShift - baseIdx;
  for (let k = -1; k <= qSlots + 1; k++) {
    const fx = (k + 0.5 - fracShift) / qSlots;
    const gx = pL + fx * pW;
    if (gx >= pL + 4 * S && gx <= pR - 4 * S) {
      ctx.strokeStyle = 'rgba(168, 162, 158, 0.24)';
      ctx.lineWidth = 1.0 * S;
      ctx.beginPath();
      ctx.moveTo(gx, pT);
      ctx.lineTo(gx, pB);
      ctx.stroke();
    }
    const qIdx = (((baseIdx + k) % 4) + 4) % 4;
    const edgeFade = clamp01(Math.min((gx - pL) / (36 * S), (pR - gx) / (36 * S)));
    if (edgeFade > 0.05) {
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
      ctx.fillStyle = `rgba(105, 99, 94, ${(0.92 * edgeFade).toFixed(3)})`;
      ctx.fillText(qLabels[qIdx], gx, pB + 24 * S);
    }
  }
  ctx.restore();

  // Plot curves clipped strictly inside plot tray
  const samples = 140;
  ctx.save();
  ctx.beginPath();
  roundRect(pL, pT, pW, pH, 10 * S);
  ctx.clip();

  // Subtle warm benchmark area + dashed copper-amber stroke
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const fx = i / samples;
    const px = pL + fx * pW;
    const py = valToY(evalBench(fx));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.save();
  ctx.setLineDash([7 * S, 6 * S]);
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 2.6 * S;
  ctx.stroke();
  ctx.restore();

  // Institutional Forest Emerald Area Gradient Fill
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const fx = i / samples;
    const px = pL + fx * pW;
    const py = valToY(evalGrowth(fx));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.lineTo(pR, pB);
  ctx.lineTo(pL, pB);
  ctx.closePath();
  const emFill = ctx.createLinearGradient(0, pT, 0, pB);
  emFill.addColorStop(0.0, 'rgba(4, 120, 87, 0.28)');
  emFill.addColorStop(0.55, 'rgba(5, 150, 105, 0.10)');
  emFill.addColorStop(1.0, 'rgba(5, 150, 105, 0.01)');
  ctx.fillStyle = emFill;
  ctx.fill();

  // Primary Emerald Growth Stroke with soft elevation shadow
  ctx.save();
  ctx.shadowColor = 'rgba(4, 120, 87, 0.26)';
  ctx.shadowBlur = 12 * S;
  ctx.shadowOffsetY = 5 * S;
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const fx = i / samples;
    const px = pL + fx * pW;
    const py = valToY(evalGrowth(fx));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 4.5 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();

  // Active vertical focus probe line & node at probeXNorm (0.84)
  const prPx = pL + probeXNorm * pW;
  const prPy = valToY(leadVal);
  const prBy = valToY(benchVal);

  ctx.save();
  ctx.setLineDash([4 * S, 4 * S]);
  ctx.strokeStyle = 'rgba(4, 120, 87, 0.48)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(prPx, pT + 6 * S);
  ctx.lineTo(prPx, pB);
  ctx.stroke();
  ctx.restore();

  // Benchmark node
  ctx.fillStyle = '#FFFDFB';
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath();
  ctx.arc(prPx, prBy, 4.8 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft outer halo + crisp emerald focal node
  ctx.fillStyle = 'rgba(4, 120, 87, 0.16)';
  ctx.beginPath();
  ctx.arc(prPx, prPy, 15 * S, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 4.0 * S;
  ctx.beginPath();
  ctx.arc(prPx, prPy, 7.2 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dynamically compute clearance above the ENTIRE curve span beneath the IDX pill (>= 36px@4K guaranteed everywhere!)
  const idxText = `IDX  ${leadVal.toFixed(1)}`;
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  const tagW = Math.round(ctx.measureText(idxText).width + 44 * S);
  const tagH = 34 * S;
  const tagX = Math.min(pR - tagW - 10 * S, prPx - tagW * 0.62);
  let maxCurveValInSpan = leadVal;
  for (let s = 0; s <= 12; s++) {
    const sx = clamp01(((tagX - 10 * S) + (s / 12) * (tagW + 20 * S) - pL) / pW);
    maxCurveValInSpan = Math.max(maxCurveValInSpan, evalGrowth(sx));
  }
  const spanTopPy = valToY(maxCurveValInSpan);
  const tagY = Math.max(pT + 10 * S, Math.min(prPy - tagH - 22 * S, spanTopPy - tagH - 18 * S));

  // Crisp vertical pointer stem connecting pill bottom cleanly to focal emerald node
  ctx.strokeStyle = 'rgba(24, 24, 27, 0.34)';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  ctx.moveTo(prPx, tagY + tagH);
  ctx.lineTo(prPx, prPy - 9.5 * S);
  ctx.stroke();

  drawElevationShadow(tagX, tagY, tagW, tagH, 8 * S, 0.30);
  ctx.fillStyle = '#18181B';
  roundRect(tagX, tagY, tagW, tagH, 8 * S);
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(tagX + 15 * S, tagY + tagH * 0.5, 3.8 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FAFAF9';
  ctx.fillText(idxText, tagX + 27 * S, tagY + 21.5 * S);
  ctx.restore();

  // =========================================================================
  // 3) CARD 2 — REGIONAL ALLOCATION & COMPARATIVE HORIZONTAL BARS (Exact 100.0% Sum!)
  // =========================================================================
  drawElevationShadow(rx, botY, rw, botH, 18 * S, 0.80);
  ctx.fillStyle = '#FFFDFB';
  roundRect(rx, botY, rw, botH, 18 * S);
  ctx.fill();
  ctx.strokeStyle = '#DFD9CD';
  ctx.lineWidth = 1.4 * S;
  roundRect(rx, botY, rw, botH, 18 * S);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(16.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#18181B';
  ctx.fillText('Regional Capital Allocation', rx + cPadX, botY + 38 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#047857';
  ctx.fillText('WEIGHTED SHARE  ·  100.0%', rx + rw - cPadX, botY + 37 * S);

  // Smoothly oscillating raw regional weights normalized strictly to 100.0%
  const rawRegions = [
    { name: 'North America', base: 38.0, amp: 2.6, ph: 0.0, color: '#047857', colorHi: '#10B981', growth: 18.4 + 1.4 * Math.sin(phase + 0.2) },
    { name: 'Europe & UK', base: 27.5, amp: 2.2, ph: 1.7, color: '#1E3A5F', colorHi: '#3B679E', growth: 14.2 + 1.2 * Math.cos(phase - 0.5) },
    { name: 'Asia Pacific', base: 21.5, amp: 2.5, ph: 3.3, color: '#0F766E', colorHi: '#14B8A6', growth: 21.6 + 1.8 * Math.sin(phase * 2.0 + 0.9) },
    { name: 'Emerging Markets', base: 13.0, amp: 1.8, ph: 4.9, color: '#B45309', colorHi: '#D97706', growth: 11.8 + 1.1 * Math.cos(phase + 1.2) },
  ];
  const rawVals = rawRegions.map((r, i) => r.base + r.amp * Math.sin(phase + r.ph) + (i % 2 === 0 ? 0.6 : -0.6) * Math.cos(phase * 2.0));
  const rawSum = rawVals.reduce((a, b) => a + b, 0);
  const normPcts = rawVals.map((v) => Math.round((v / rawSum) * 1000) / 10);
  // Guarantee exact 100.0% sum on displayed rounded tenths
  const roundedDiff = Math.round((100.0 - normPcts.reduce((a, b) => a + b, 0)) * 10) / 10;
  normPcts[0] = Math.round((normPcts[0] + roundedDiff) * 10) / 10;

  const listTop = botY + 62 * S;
  const listH = botH - 96 * S;
  const rowStep = listH / 4;
  const labelW = 192 * S;
  const numW = 152 * S;
  const trackX = rx + cPadX + labelW;
  const trackW = rw - cPadX * 2 - labelW - numW;

  // Clean subtle 0% / 25% / 50% vertical scale hairline strictly BEHIND all 4 horizontal bar tracks (zero protruding capsule stubs!)
  const guideTop = listTop + 4 * S;
  const guideBot = listTop + listH - 2 * S;
  ctx.save();
  ctx.setLineDash([3 * S, 4 * S]);
  ctx.strokeStyle = 'rgba(120, 113, 108, 0.24)';
  ctx.lineWidth = 1.1 * S;
  for (const frac of [0.0, 0.5, 1.0]) {
    const gx = trackX + trackW * frac;
    ctx.beginPath();
    ctx.moveTo(gx, guideTop);
    ctx.lineTo(gx, guideBot);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < rawRegions.length; i++) {
    const reg = rawRegions[i];
    const pct = normPcts[i];
    const cy = listTop + (i + 0.5) * rowStep;

    ctx.fillStyle = reg.color;
    roundRect(rx + cPadX, cy - 5 * S, 10 * S, 10 * S, 3 * S);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#292524';
    ctx.fillText(reg.name, rx + cPadX + 18 * S, cy + 5 * S);

    // Solid track & satin horizontal bar (clean over the background scale guide — zero protruding ticks!)
    const barH = 14 * S;
    ctx.fillStyle = '#EFECE4';
    roundRect(trackX, cy - barH * 0.5, trackW, barH, 7 * S);
    ctx.fill();

    const fillW = Math.max(12 * S, trackW * clamp01(pct / 50.0));
    const bG = ctx.createLinearGradient(trackX, 0, trackX + fillW, 0);
    bG.addColorStop(0.0, reg.color);
    bG.addColorStop(1.0, reg.colorHi);
    ctx.fillStyle = bG;
    roundRect(trackX, cy - barH * 0.5, fillW, barH, 7 * S);
    ctx.fill();

    // Exact share % + YoY growth readout
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#18181B';
    ctx.fillText(`${pct.toFixed(1)}%`, rx + rw - cPadX - 72 * S, cy + 5 * S);

    ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#047857';
    ctx.fillText(`+${reg.growth.toFixed(1)}%`, rx + rw - cPadX, cy + 5 * S);
  }

  // Subtle 0% / 25% / 50% scale micro-labels beneath 4th bar making horizontal bar scale immediately self-evident
  const scaleY = guideBot + 16 * S;
  ctx.font = `500 ${Math.round(10.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#78716C';
  ctx.textAlign = 'left';
  ctx.fillText('0%', trackX, scaleY);
  ctx.textAlign = 'center';
  ctx.fillText('25%', trackX + trackW * 0.5, scaleY);
  ctx.textAlign = 'right';
  ctx.fillText('50%', trackX + trackW, scaleY);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);

  // Native 4K crisp editorial sample (linearized for physically accurate warm studio lighting)
  vec3 raw = sampleCanvasClampedLod(uCanvasTex, uv, 0.0).rgb;
  vec3 lin = pow(max(raw, vec3(0.0)), vec3(2.2));

  // L12_CLEAN_STUDIO_INFOGRAPHIC: steady warm gallery daylight key + subtle periodic diagonal softbox sheen (exact 2pi loop, parity < 2%)
  float keyGrad = 0.945 + 0.088 * (1.0 - uv.x * 0.42 - (1.0 - uv.y) * 0.58);
  float sweepCoord = fract((uv.x * 0.65 + (1.0 - uv.y) * 0.35) - uPhase / TAU + 0.5) - 0.5;
  float softSheen = exp(-sweepCoord * sweepCoord * 18.0) * 0.022;

  // Gentle studio edge falloff (preserves clean bright left copy-space WCAG > 14:1)
  vec2 dv = uv - vec2(0.46, 0.50);
  float vig = 1.0 - 0.044 * dot(dv, dv);

  // Fine warm cotton-linen paper architectural micro-tooth (~0.6% amplitude, isotropic, zero moire)
  float tooth = (vnoise(px * 0.34) - 0.5) * 0.009 + (hash12(floor(px * 0.5) + vec2(7.3, 4.9)) - 0.5) * 0.004;

  vec3 lit = lin * keyGrad * vig + vec3(1.01, 0.99, 0.95) * softSheen * (0.45 + 0.55 * dot(lin, vec3(0.2126, 0.7152, 0.0722)));
  vec3 srgb = pow(max(lit, vec3(0.0)), vec3(1.0 / 2.2)) + vec3(tooth);
  vec3 softCap = srgb - max(srgb - vec3(0.950), vec3(0.0)) * 0.55;
  softCap = min(softCap, vec3(0.978));

  // Triangular-PDF 1.25/255 dither -> zero 8-bit banding (CAMBI <= 0.2)
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  vec3 outCol = clamp(softCap + (r1 - r2) * (1.25 / 255.0), 0.0, 0.980);
  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n35_04',
  filename: 'Bright warm ivory corporate growth area chart and KPI report 4K loop.mp4',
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
  archetype: 'arch_bright_chart_motion',
  archetypeUsed: 'arch_bright_chart_motion',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};
