import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 Production Scene n33_09 (c33_rep_01 — NonAI_033_drop5, R2 Polish)
// Macro oblique Smart Grid renewable wind solar dispatch OLED 4K loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Dark Mode | Non-Monochrome | Cat 16 Technology
// Archetype: arch_energy_grid_oled | Donor: v9_donor_energy_grid_oled (6/6 axes mutated!)
// Anti-Similarity 6/6 Axes Changed vs 16:9 Donor & vs 9:16 n32_09:
//   1. layout_silhouette: True mirrored 2-column geometry — Hero Radial Mix Donut + KPIs + 4 Corridors on FOREGROUND LEFT,
//      3-layer stacked diurnal chart receding LOWER-RIGHT, spotless editorial copy-space UPPER-RIGHT (--copy-box 0.46,0.95,0.06,0.40).
//   2. optical_angle: True inverted negative-yaw macro perspective (tiltY=-0.22, tiltX=+0.08) so foreground LEFT is closest &
//      100% tack-sharp in Scheimpflug focus while RIGHT chart recedes smoothly into creamy optical macro bokeh.
//   3. widget_architecture: ZERO 4x6 lithium battery cells! Radial Clean Generation Mix Donut with synchronized UTC clock +
//      Carbon Intensity g/kWh + 4 Regional Interconnect Corridors reconciled 1:1 to exact integer MW sums.
//   4. chart_grammar: C-inf smoothstepped 3-layer stacked renewable generation area bands (Hydro/Wind/Solar 0-1500 MW) +
//      Y-axis MW ticks + smooth nighttime solar alpha fade to 0 (zero pale-yellow overdraw on pure azure wind curve).
//   5. palette_atmosphere: Deep obsidian-forest AR glass (#020908) with Electric Cobalt-Azure (#4DA6FF) Wind,
//      Warm Apricot-Coral (#FF9E44) Solar, and Mint-Emerald (#3AE8B0) Hydro (distinct from v9_donor cyan/amber triad).
//   6. commercial_subject: ISO regional renewable wind/solar/hydro dispatch & ESG carbon telemetry with live 49.98-50.02 Hz sync.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // Native 3840x2160 -> S = 2.0
  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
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

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 1 smooth 24h diurnal scrub per 10s (f0=0.14 [03:22], f60=0.39 [09:22], f120=0.64 [15:22], f180=0.89 [21:22])
  const scrubU = (u + 0.14) % 1.0;

  // C-inf smoothstepped regional renewable MW curves (ZERO hard threshold stair-step kinks!)
  const evalHydro = (t) => 270 + 28 * Math.sin(t * Math.PI * 2.0 + 0.4) + 12 * Math.cos(phase + t * 4.0);
  const evalWind  = (t) => 435 + 180 * Math.cos((t - 0.12) * Math.PI * 2.0) + 40 * Math.sin(t * Math.PI * 4.0 - phase) + 16 * Math.sin(phase);
  const evalSolar = (t) => {
    const dayEnv = smoothstep(0.24, 0.37, t) * (1.0 - smoothstep(0.67, 0.80, t));
    if (dayEnv <= 0.0001) return 0.0;
    const bell = Math.exp(-Math.pow((t - 0.52) / 0.165, 2.0));
    const ripple = 1.0 + 0.028 * Math.sin(t * Math.PI * 6.0 + phase);
    return 565.0 * dayEnv * dayEnv * bell * ripple;
  };

  const hMw       = Math.round(evalHydro(scrubU));
  const wMw       = Math.round(evalWind(scrubU));
  const sMw       = Math.round(evalSolar(scrubU));
  const totalMw   = hMw + wMw + sMw;
  const pctWind   = (wMw / totalMw) * 100.0;
  const pctSolar  = (sMw / totalMw) * 100.0;
  const pctHydro  = Math.max(0, 100.0 - pctWind - pctSolar);
  const carbonInt = Math.max(18, Math.round(62 - (totalMw - 680) * 0.055));
  // Trigger SOLAR PEAK strictly when utility solar leads generation mix (e.g. afternoon peak, never 09:22!)
  const isSolarLead = sMw > wMw;
  const totalMins = Math.round(scrubU * 1440) % 1440;
  const utcClock  = `${String(Math.floor(totalMins / 60)).padStart(2, '0')}:${String(totalMins % 60).padStart(2, '0')}`;
  const syncHz    = (50.00 + 0.024 * Math.sin(phase + 0.85) + 0.008 * Math.cos(phase * 3.0)).toFixed(2);

  // =========================================================================
  // 1) FOREGROUND LEFT REGIONAL ISO DISPATCH BAY (TACK-SHARP HERO FOCAL PLANE!)
  // =========================================================================
  const lx = W * 0.138, lw = W * 0.290;

  // Vertical glass divider separating Foreground Left Hero Bay from Right Receding Stacked Chart
  const divX = lx + lw + 22 * S;
  const divG = ctx.createLinearGradient(0, H * 0.13, 0, H * 0.89);
  divG.addColorStop(0.0, 'rgba(98, 198, 178, 0.0)');
  divG.addColorStop(0.14, 'rgba(98, 198, 178, 0.30)');
  divG.addColorStop(0.86, 'rgba(98, 198, 178, 0.30)');
  divG.addColorStop(1.0, 'rgba(98, 198, 178, 0.0)');
  ctx.strokeStyle = divG; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(divX, H * 0.13); ctx.lineTo(divX, H * 0.89); ctx.stroke();

  // Header + Status Badge (100% sharp inside focal plane with generous left/right margin)
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(182, 224, 218, 0.90)';
  ctx.fillText('RENEWABLE DISPATCH  //  ISO-04', lx, H * 0.160);

  const badgeTxt = isSolarLead ? 'SOLAR PEAK' : 'WIND SURPLUS';
  ctx.font = `600 ${Math.round(12.0 * S)}px StudioMontserrat`;
  const pillW = ctx.measureText(badgeTxt).width + 26 * S, pillH = 25 * S;
  const pillX = lx + lw - pillW, pillY = H * 0.141;
  const pRgb = isSolarLead ? '255, 158, 68' : '77, 166, 255';
  ctx.fillStyle = `rgba(${pRgb}, 0.14)`;
  ctx.strokeStyle = `rgba(${pRgb}, 0.88)`; ctx.lineWidth = 1.5 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = isSolarLead ? '#FFA858' : '#6CB6FF';
  ctx.fillText(badgeTxt, pillX + pillW * 0.5, pillY + 17.5 * S);

  // KPI Header Row (razor-sharp 1:1 4K)
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(166, 208, 204, 0.82)';
  ctx.fillText('CLEAN GENERATION', lx, H * 0.214);
  ctx.fillText('CARBON INTENSITY', lx + lw * 0.56, H * 0.214);

  ctx.font = `600 ${Math.round(50 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F2FAFC';
  const mStr = `${totalMw.toLocaleString('en-US')}`;
  ctx.fillText(mStr, lx, H * 0.280);
  const mW = ctx.measureText(mStr).width;
  ctx.font = `500 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#4DA6FF';
  ctx.fillText('MW', lx + mW + 6 * S, H * 0.280);

  ctx.font = `600 ${Math.round(44 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#3AE8B0';
  const cStr = `${carbonInt}`;
  ctx.fillText(cStr, lx + lw * 0.56, H * 0.279);
  const cW = ctx.measureText(cStr).width;
  ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 236, 212, 0.82)';
  ctx.fillText('g/kWh', lx + lw * 0.56 + cW + 6 * S, H * 0.279);

  // =========================================================================
  // 2) HERO RADIAL CLEAN GENERATION MIX RING + LIVE BREAKDOWN PANEL (y: 0.312..0.580)
  // =========================================================================
  const cardT = H * 0.312, cardH = H * 0.268;
  ctx.fillStyle = 'rgba(6, 18, 18, 0.68)';
  ctx.strokeStyle = 'rgba(98, 198, 178, 0.30)'; ctx.lineWidth = 1.4 * S;
  roundRect(lx, cardT, lw, cardH, 10 * S); ctx.fill(); ctx.stroke();

  const dCx = lx + lw * 0.30, dCy = cardT + cardH * 0.51;
  const dRad = cardH * 0.36;

  // Precision outer degree dial ticks (36 ticks)
  for (let tk = 0; tk < 36; tk++) {
    const ang = (tk / 36) * Math.PI * 2.0;
    const isMaj = tk % 3 === 0;
    const r0 = dRad + 12 * S, r1 = dRad + (isMaj ? 20 : 16) * S;
    ctx.strokeStyle = isMaj ? 'rgba(148, 216, 206, 0.44)' : 'rgba(98, 172, 166, 0.22)';
    ctx.lineWidth = (isMaj ? 1.5 : 1.0) * S;
    ctx.beginPath();
    ctx.moveTo(dCx + Math.cos(ang) * r0, dCy + Math.sin(ang) * r0);
    ctx.lineTo(dCx + Math.cos(ang) * r1, dCy + Math.sin(ang) * r1);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(66, 118, 114, 0.24)'; ctx.lineWidth = 18 * S;
  ctx.beginPath(); ctx.arc(dCx, dCy, dRad, 0, Math.PI * 2); ctx.stroke();

  // 3 Live proportional generation arcs (Azure Wind, Apricot-Coral Solar, Mint-Emerald Hydro)
  const startA = -Math.PI * 0.5 + 0.12 * Math.sin(phase);
  const gapA = 0.07;
  const segsMix = [
    { frac: pctWind / 100.0,  hex: '#4DA6FF', name: 'OFFSHORE WIND', pct: pctWind,  mw: wMw },
    { frac: pctSolar / 100.0, hex: '#FF9E44', name: 'UTILITY SOLAR', pct: pctSolar, mw: sMw },
    { frac: pctHydro / 100.0, hex: '#3AE8B0', name: 'HYDRO + GEO',   pct: pctHydro, mw: hMw },
  ];
  let curA = startA;
  ctx.lineWidth = 18 * S; ctx.lineCap = 'butt';
  for (const sm of segsMix) {
    const span = Math.max(0.0, sm.frac * Math.PI * 2.0 - gapA);
    if (span > 0.02) {
      ctx.strokeStyle = sm.hex;
      ctx.beginPath(); ctx.arc(dCx, dCy, dRad, curA, curA + span); ctx.stroke();
    }
    curA += sm.frac * Math.PI * 2.0;
  }

  // Center radial live synchronized UTC diurnal clock
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(28 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F4FAFC';
  ctx.fillText(utcClock, dCx, dCy + 5 * S);
  ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#3AE8B0';
  ctx.fillText('UTC DISPATCH', dCx, dCy + 24 * S);

  // Breakdown legend inside Donut card (100% tack-sharp!)
  const infoX = lx + lw * 0.59;
  for (let i = 0; i < 3; i++) {
    const sm = segsMix[i];
    const iy = cardT + 56 * S + i * 74 * S;
    ctx.fillStyle = sm.hex;
    roundRect(infoX, iy - 11 * S, 10 * S, 10 * S, 2.5 * S); ctx.fill();
    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(182, 220, 218, 0.88)';
    ctx.fillText(sm.name, infoX + 18 * S, iy - 2 * S);
    ctx.font = `600 ${Math.round(23 * S)}px StudioMontserrat`;
    ctx.fillStyle = sm.hex;
    ctx.fillText(`${sm.pct.toFixed(1)}%`, infoX + 18 * S, iy + 25 * S);
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(164, 206, 204, 0.82)';
    ctx.fillText(`${sm.mw} MW`, infoX + 110 * S, iy + 24 * S);
  }

  // =========================================================================
  // 3) LOWER-LEFT 4 REGIONAL INTERCONNECT CORRIDOR TELEMETRY BARS (y: 0.614..0.865)
  // =========================================================================
  const zTop = H * 0.614;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(192, 228, 224, 0.92)';
  ctx.fillText('INTERCONNECT CORRIDORS', lx, zTop);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(77, 166, 255, 0.90)';
  ctx.fillText(`SYNC  ${syncHz} Hz`, lx + lw, zTop);

  const netExportMw = Math.round(totalMw * 0.22);
  const zones = [
    { name: 'NORTH OFFSHORE',  tag: '400kV AC',   mw: wMw,         cap: 680, rgb: '77, 166, 255',  hex: '#4DA6FF' },
    { name: 'COASTAL SOLAR',   tag: '220kV AC',   mw: sMw,         cap: 600, rgb: '255, 158, 68',  hex: '#FF9E44' },
    { name: 'ALPINE HYDRO',    tag: 'BASELOAD',   mw: hMw,         cap: 400, rgb: '58, 232, 176',  hex: '#3AE8B0' },
    { name: 'SUBSEA HVDC TIE', tag: 'NET EXPORT', mw: netExportMw, cap: 340, rgb: '146, 212, 255', hex: '#92D4FF' },
  ];
  const rowStep = 58 * S;
  for (let i = 0; i < 4; i++) {
    const z = zones[i];
    const ry = zTop + 34 * S + i * rowStep;
    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#ECF8FC';
    ctx.fillText(z.name, lx, ry);
    ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(150, 198, 196, 0.76)';
    ctx.fillText(z.tag, lx + lw * 0.44, ry);
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
    ctx.fillStyle = z.hex;
    ctx.fillText(`${z.mw} MW`, lx + lw, ry);

    const segN = 24, bY = ry + 10 * S, bH = 8 * S, gap = 3.2 * S;
    const tW = (lw - gap * (segN - 1)) / segN;
    const lit = Math.max(0, Math.min(segN, Math.round((z.mw / z.cap) * segN)));
    const wPos = ((u * 3.0 + i * 0.23) % 1.0) * segN;
    for (let k = 0; k < segN; k++) {
      const tx = lx + k * (tW + gap);
      const on = k < lit;
      let dW = Math.abs(wPos - k); dW = Math.min(dW, segN - dW);
      const pulse = on ? Math.exp(-dW * dW * 0.55) : 0.0;
      ctx.fillStyle = on ? `rgba(${z.rgb}, ${(0.54 + 0.46 * pulse).toFixed(3)})` : 'rgba(56, 102, 100, 0.26)';
      roundRect(tx, bY, tW, bH, 1.8 * S); ctx.fill();
    }
  }

  // =========================================================================
  // 4) LOWER-RIGHT RECEDING 24H STACKED RENEWABLE GENERATION AREA CHART
  // Upper-Right (x: 0.46..0.96, y: 0.0..0.41) stays 100% spotless dark copy-space!
  // =========================================================================
  const chartL = W * 0.482, chartR = W * 0.955, chartW = chartR - chartL;
  const chartT = H * 0.460, chartB = H * 0.860, chartH = chartB - chartT;

  ctx.lineWidth = 1.15 * S;
  for (let gx = 0; gx <= 12; gx++) {
    const fx = gx / 12;
    const x = chartL + fx * chartW;
    const g = ctx.createLinearGradient(0, chartT, 0, chartB);
    g.addColorStop(0.0, 'rgba(98, 198, 178, 0.0)');
    g.addColorStop(0.18, 'rgba(98, 198, 178, 0.10)');
    g.addColorStop(0.90, 'rgba(98, 198, 178, 0.10)');
    g.addColorStop(1.0, 'rgba(98, 198, 178, 0.03)');
    ctx.strokeStyle = g;
    ctx.beginPath(); ctx.moveTo(x, chartT); ctx.lineTo(x, chartB); ctx.stroke();
  }
  const yTicks = [1500, 1000, 500, 0];
  ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
  for (let gy = 0; gy <= 3; gy++) {
    const fy = gy / 3;
    const y = chartT + fy * chartH;
    ctx.strokeStyle = gy === 3 ? 'rgba(136, 212, 198, 0.36)' : 'rgba(98, 198, 178, 0.12)';
    ctx.beginPath(); ctx.moveTo(chartL, y); ctx.lineTo(chartR, y); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(154, 206, 198, 0.76)';
    ctx.fillText(`${yTicks[gy]}`, chartL - 10 * S, y + 4 * S);
  }

  // Left-aligned near-focal-plane chart title + inline 3-source legend (tack-sharp near divider!)
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(204, 236, 232, 0.92)';
  ctx.fillText('REGIONAL GENERATION STACK   0-1500 MW', chartL, chartT - 30 * S);

  const legItems = [
    { lbl: 'UTILITY SOLAR', hex: '#FF9E44' },
    { lbl: 'OFFSHORE WIND', hex: '#4DA6FF' },
    { lbl: 'HYDRO BASE',    hex: '#3AE8B0' },
  ];
  let legX = chartL;
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  for (let i = 0; i < legItems.length; i++) {
    const it = legItems[i];
    ctx.fillStyle = it.hex;
    ctx.beginPath(); ctx.arc(legX + 5 * S, chartT - 14.5 * S, 4.2 * S, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(182, 218, 214, 0.88)';
    ctx.fillText(it.lbl, legX + 15 * S, chartT - 10 * S);
    legX += ctx.measureText(it.lbl).width + 38 * S;
  }

  // Stacked continuous 24h renewable area bands (Hydro bottom -> +Wind middle -> +Solar top!)
  const segs = 320;
  const maxStack = 1500.0;
  const drawStackedBand = (evalBot, evalTop, fillRgb, strokeRgb, coreRgb, fadeWhenZero) => {
    const grad = ctx.createLinearGradient(0, chartT, 0, chartB);
    grad.addColorStop(0.0, `rgba(${fillRgb}, 0.28)`);
    grad.addColorStop(0.65, `rgba(${fillRgb}, 0.14)`);
    grad.addColorStop(1.0, `rgba(${fillRgb}, 0.03)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const ti = i / segs;
      const x = chartL + ti * chartW;
      const y = chartB - (evalTop(ti) / maxStack) * chartH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let i = segs; i >= 0; i--) {
      const ti = i / segs;
      const x = chartL + ti * chartW;
      const y = chartB - (evalBot(ti) / maxStack) * chartH;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Smoothly fade Solar stroke to 0 wherever solar generation == 0 (ZERO nighttime overdraw on azure Wind curve!)
    const hLine = ctx.createLinearGradient(chartL, 0, chartR, 0);
    for (let k = 0; k <= 32; k++) {
      const tk = k / 32;
      let d = scrubU - tk; if (d < 0) d += 1.0;
      const pulse = Math.exp(-Math.pow(Math.min(d, 1.0 - d) / 0.14, 2));
      const thickness = evalTop(tk) - evalBot(tk);
      const visGate = fadeWhenZero ? smoothstep(2.0, 42.0, thickness) : 1.0;
      const a = (0.50 + 0.50 * pulse) * (0.45 + 0.55 * Math.min(1.0, (1.0 - tk) / 0.06)) * visGate;
      hLine.addColorStop(tk, `rgba(${strokeRgb}, ${a.toFixed(3)})`);
    }
    ctx.strokeStyle = hLine; ctx.lineWidth = 3.0 * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const ti = i / segs;
      const x = chartL + ti * chartW;
      const y = chartB - (evalTop(ti) / maxStack) * chartH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (!fadeWhenZero) {
      ctx.strokeStyle = `rgba(${coreRgb}, 0.40)`; ctx.lineWidth = 1.15 * S; ctx.stroke();
    } else {
      const coreG = ctx.createLinearGradient(chartL, 0, chartR, 0);
      for (let k = 0; k <= 32; k++) {
        const tk = k / 32;
        const thickness = evalTop(tk) - evalBot(tk);
        const a = 0.42 * smoothstep(4.0, 50.0, thickness);
        coreG.addColorStop(tk, `rgba(${coreRgb}, ${a.toFixed(3)})`);
      }
      ctx.strokeStyle = coreG; ctx.lineWidth = 1.15 * S; ctx.stroke();
    }
  };

  drawStackedBand((t) => 0, (t) => evalHydro(t), '58, 232, 176', '58, 232, 176', '210, 255, 240', false);
  drawStackedBand((t) => evalHydro(t), (t) => evalHydro(t) + evalWind(t), '77, 166, 255', '77, 166, 255', '214, 236, 255', false);
  drawStackedBand((t) => evalHydro(t) + evalWind(t), (t) => evalHydro(t) + evalWind(t) + evalSolar(t), '255, 158, 68', '255, 158, 68', '255, 232, 200', true);

  // Luminous vertical diurnal time-scrub needle + live dots (Solar dot smoothly fades to 0 when sMw==0!)
  const cursorX = chartL + scrubU * chartW;
  const bandG = ctx.createLinearGradient(cursorX - 46 * S, 0, cursorX + 20 * S, 0);
  bandG.addColorStop(0.0, 'rgba(77, 166, 255, 0.0)');
  bandG.addColorStop(0.75, 'rgba(77, 166, 255, 0.11)');
  bandG.addColorStop(1.0, 'rgba(77, 166, 255, 0.0)');
  ctx.fillStyle = bandG;
  ctx.fillRect(Math.max(chartL, cursorX - 46 * S), chartT, Math.min(chartR, cursorX + 20 * S) - Math.max(chartL, cursorX - 46 * S), chartH);

  ctx.strokeStyle = 'rgba(206, 240, 255, 0.62)'; ctx.lineWidth = 1.7 * S;
  ctx.beginPath(); ctx.moveTo(cursorX, chartT); ctx.lineTo(cursorX, chartB); ctx.stroke();

  const solarDotAlpha = smoothstep(2.0, 36.0, sMw);
  const pts = [
    { val: hMw,        rgb: '58, 232, 176', a: 1.0 },
    { val: hMw + wMw,  rgb: '77, 166, 255', a: 1.0 },
    { val: totalMw,    rgb: '255, 158, 68', a: solarDotAlpha },
  ];
  for (const pt of pts) {
    if (pt.a <= 0.01) continue;
    const py = chartB - (pt.val / maxStack) * chartH;
    const g = ctx.createRadialGradient(cursorX, py, 0.8 * S, cursorX, py, 13 * S);
    g.addColorStop(0.0, `rgba(255,255,255,${pt.a.toFixed(3)})`);
    g.addColorStop(0.32, `rgba(${pt.rgb}, ${(0.92 * pt.a).toFixed(3)})`);
    g.addColorStop(1.0, `rgba(${pt.rgb}, 0.0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cursorX, py, 13 * S, 0, Math.PI * 2); ctx.fill();
  }

  // Clean 24h X-axis labels
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(162, 206, 202, 0.74)'; ctx.textAlign = 'center';
  for (let hr = 3; hr <= 21; hr += 3) {
    const x = chartL + (hr / 24.0) * chartW;
    ctx.fillText(`${hr < 10 ? '0' + hr : hr}:00`, x, chartB + 22 * S);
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
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase), cP = cos(uPhase), c3 = cos(uPhase * 3.0);

  // TRUE INVERTED OPPOSITE-YAW macro angle (tiltY=-0.22 makes FOREGROUND LEFT closest & RIGHT recede away!)
  // Gentler pitch (tiltX=+0.08) keeps ENTIRE Left Hero Panel (top KPIs -> Donut -> bottom Corridors) 100% tack-sharp!
  float depthOff = 0.0;
  float tiltX =  0.08 + 0.009 * sP;
  float tiltY = -0.22 + 0.011 * cP;
  float zoom  =  1.05 + 0.008 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(-0.020, -0.004) + vec2(0.0055 * sP, 0.0045 * cP);

  // Tack-sharp Scheimpflug focus anchored squarely on Foreground Left Panel (depthOff ~ +0.036..+0.136 -> coc=0.0!)
  // Smooth optical macro bokeh confined cleanly to the receding right half of the stacked chart!
  float focusTarget = 0.086 + 0.008 * sP;
  float coc = smoothstep(0.068, 0.275, abs(depthOff - focusTarget));
  float cocPx = coc * 12.2 * (uRes.x / 3840.0);
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.00);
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
    if (coc > 0.24) {
      float ca = coc * 0.0013;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.24, 0.88, coc) * 0.26;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  float inFocus = smoothstep(2.4, 0.55, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.58 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.020, 0.085, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(pUv.x * 820.0), subY = fract(pUv.y * 462.0);
    vec3 subMask = vec3(
      smoothstep(0.03, 0.14, subX) * (1.0 - smoothstep(0.27, 0.38, subX)),
      smoothstep(0.34, 0.45, subX) * (1.0 - smoothstep(0.59, 0.70, subX)),
      smoothstep(0.66, 0.77, subX) * (1.0 - smoothstep(0.89, 0.97, subX))
    );
    float rowGap = 0.78 + 0.22 * smoothstep(0.04, 0.17, subY) * (1.0 - smoothstep(0.83, 0.96, subY));
    float colGap = 0.89 + 0.11 * smoothstep(0.02, 0.10, subX) * (1.0 - smoothstep(0.90, 0.98, subX));
    col *= mix(vec3(1.0), (0.84 + 0.36 * subMask) * rowGap * colGap, subAmp);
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
    col += (b1 * 0.56 + b2 * 0.44) * 0.36 * smoothstep(0.055, 0.125, probeMax);
  }

  // Deep obsidian-forest AR glass (#020908) with mirrored upper-right editorial glass glaze (distinct from v9_donor!)
  col += vec3(0.00012, 0.00032, 0.00028);
  float curveY = uv.y + 0.14 * pow(uv.x - 0.42, 2.0);
  float arDrift = 0.015 * sP + 0.007 * cP;
  float sheenAxis   = (uv.x * 0.62 + curveY * 0.58) - (0.74 + arDrift);
  float sheenRibbon = (uv.x * 0.62 + curveY * 0.58) - (0.86 + arDrift);
  float sheenCross  = ((1.0 - uv.x) * 0.44 + uv.y * 0.60) - (0.94 + 0.011 * c3);
  float glassGlaze  = exp(-sheenAxis * sheenAxis * 30.0) * 0.0150 + exp(-sheenRibbon * sheenRibbon * 82.0) * 0.0115;
  float glassCross  = exp(-sheenCross * sheenCross * 24.0) * 0.0044;
  vec3 arTint = mix(vec3(0.32, 0.62, 0.54), vec3(0.46, 0.52, 0.64), smoothstep(0.18, 0.85, uv.x));
  float mixSpill  = exp(-pow((uv.x - 0.24) * 3.0, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0044;
  float windSpill = exp(-pow((uv.x - 0.68) * 2.8, 2.0)) * exp(-pow((uv.y - 0.24) * 2.6, 2.0)) * 0.0046;
  col += arTint * (glassGlaze + glassCross) + vec3(0.18, 0.82, 0.64) * mixSpill + vec3(0.24, 0.62, 0.96) * windSpill;

  float vig = 1.0 - 0.34 * dot(uv - vec2(0.48, 0.48), uv - vec2(0.48, 0.48)) * 2.00;
  col *= max(vig, 0.34);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_09',
  filename: 'Macro oblique Smart Grid renewable wind solar dispatch OLED 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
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
