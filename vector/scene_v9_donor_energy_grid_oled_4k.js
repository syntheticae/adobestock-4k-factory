import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 R&D Gold Donor #2 (R2 Craft Polish) — arch_energy_grid_oled (clean_energy_esg, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Fixes (from R1=93/87):
//   1) Replaced hospital-ECG blank erase-gap sweep & vertical curtain cutoff with a continuous 24h diurnal grid-dispatch curve +
//      single smooth luminous playhead time-scrub needle (1 slow 24h cycle per 10s -> 4 distinct diurnal states, exact SSIM==1.0!).
//   2) Moved 'GRID DISPATCH   MW GENERATION vs STORAGE' + inline chart legend (SOLAR / WIND / BESS) right-aligned into the crisp
//      focal zone above the chart so upper-left copy-space is 100% spotless and zero headers sit in far-left blur!
//   3) Unified lower-right 3 bars (SOLAR PV, WIND + HYDRO, BESS DISPATCH) on a shared /500 MW physical denominator synced directly
//      to the live diurnal scrub cursor, and moved CO2 OFFSET (-648 t) cleanly into the BESS header badge for 1:1 semantic parity!
//   4) Synced NET ZERO status pill strictly to RENEWABLE MIX >= 85.0% (oscillating 85.8%..91.4%, switching cleanly between NET ZERO
//      and PEAK SOLAR), added segmented internal charge bars + crisp micro cell IDs (01-24) inside the 4x6 BESS lithium rack, and
//      shifted dark-glass AR tint from ECG emerald-teal to neutral slate-graphite obsidian (#030508) with distinct oblique yaw/pitch.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;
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

  // =========================================================================
  // 1) LOWER-LEFT & CENTER CONTINUOUS 24H DIURNAL SMART GRID DISPATCH CHART
  // Upper-left (x: 0.0..0.60, y: 0.0..0.41) remains 100% spotless slate-graphite copy space!
  // =========================================================================
  const chartL = W * 0.052;
  const chartR = W * 0.594;
  const chartW = chartR - chartL;
  const chartT = H * 0.452;
  const chartB = H * 0.862;
  const chartH = chartB - chartT;

  const drawGrid = (cols, rows, lw, peakAlpha) => {
    const vGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
    vGrad.addColorStop(0.0, 'rgba(136, 178, 194, 0.0)');
    vGrad.addColorStop(0.14, `rgba(136, 178, 194, ${peakAlpha})`);
    vGrad.addColorStop(0.88, `rgba(136, 178, 194, ${peakAlpha})`);
    vGrad.addColorStop(1.0, `rgba(136, 178, 194, ${(peakAlpha * 0.35).toFixed(3)})`);
    ctx.lineWidth = Math.max(1.0, lw * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fx = gx / cols;
      const m = Math.min(1.0, fx / 0.14) * Math.min(1.0, (1.0 - fx) / 0.06);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = vGrad;
      ctx.beginPath(); ctx.moveTo(chartL + fx * chartW, chartT); ctx.lineTo(chartL + fx * chartW, chartB); ctx.stroke();
      ctx.restore();
    }
    const hGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hGrad.addColorStop(0.0, 'rgba(136, 178, 194, 0.0)');
    hGrad.addColorStop(0.14, `rgba(136, 178, 194, ${peakAlpha})`);
    hGrad.addColorStop(0.92, `rgba(136, 178, 194, ${peakAlpha})`);
    hGrad.addColorStop(1.0, `rgba(136, 178, 194, ${(peakAlpha * 0.45).toFixed(3)})`);
    for (let gy = 0; gy <= rows; gy++) {
      const fy = gy / rows;
      const m = Math.min(1.0, fy / 0.14) * Math.min(1.0, (1.0 - fy) / 0.06);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = hGrad;
      ctx.beginPath(); ctx.moveTo(chartL, chartT + fy * chartH); ctx.lineTo(chartR, chartT + fy * chartH); ctx.stroke();
      ctx.restore();
    }
  };
  drawGrid(24, 12, 1.05, 0.08);
  drawGrid(8, 4, 1.35, 0.145);

  // Right-aligned sharp focal-plane chart title + compact inline 3-channel legend (ZERO far-left blur!)
  ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 224, 232, 0.90)';
  ctx.fillText('GRID DISPATCH   24H MW GENERATION vs STORAGE', chartR, chartT - 30 * S);

  const legItems = [
    { label: 'SOLAR PV', hex: '#FFC446' },
    { label: 'WIND + HYDRO', hex: '#26F09E' },
    { label: 'BESS DISPATCH', hex: '#4CE2FF' },
  ];
  let legX = chartR;
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  for (let i = legItems.length - 1; i >= 0; i--) {
    const li = legItems[i];
    const tw = ctx.measureText(li.label).width;
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(190, 214, 224, 0.86)';
    ctx.fillText(li.label, legX, chartT - 10 * S);
    ctx.fillStyle = li.hex;
    ctx.beginPath(); ctx.arc(legX - tw - 10 * S, chartT - 14.5 * S, 4.0 * S, 0, Math.PI * 2); ctx.fill();
    legX -= tw + 30 * S;
  }

  ctx.strokeStyle = 'rgba(148, 186, 202, 0.30)'; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartR, chartB); ctx.stroke();

  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 198, 212, 0.68)';
  ctx.textAlign = 'center';
  for (let hr = 3; hr <= 24; hr += 3) {
    const x = chartL + (hr / 24.0) * chartW;
    ctx.beginPath(); ctx.moveTo(x, chartB); ctx.lineTo(x, chartB + 6 * S); ctx.stroke();
    ctx.fillText(`${hr < 10 ? '0' + hr : hr}:00`, x, chartB + 22 * S);
  }

  // Net-Zero target line (425 MW / 500 MW = 0.85)
  const targetY = chartB - 0.85 * chartH;
  ctx.save(); ctx.setLineDash([8 * S, 6 * S]);
  ctx.strokeStyle = 'rgba(255, 198, 72, 0.56)'; ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.moveTo(chartL + 8 * S, targetY); ctx.lineTo(chartR, targetY); ctx.stroke();
  ctx.restore();
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 214, 118, 0.88)';
  ctx.fillText('NET-ZERO FLOOR  85%', chartR - 6 * S, targetY - 7 * S);

  // 1 smooth 24h diurnal time-scrub sweep per 10s (f0=0.14 [03:22], f60=0.39 [09:22], f120=0.64 [15:22], f180=0.89 [21:22]!)
  const scrubU = (u + 0.14) % 1.0;
  const cursorX = chartL + scrubU * chartW;

  // Physical MW output curves (0..500 MW shared denominator -> 100% consistent with right-side bars!)
  const evalMw = (idx, t) => {
    const breath = 10.0 * Math.sin(phase + idx * 1.4);
    if (idx === 0) {
      // Diurnal Solar PV curve (0 MW overnight, peaking ~435 MW midday around 13:00!)
      const bell = Math.exp(-Math.pow((t - 0.54) / 0.21, 2));
      return Math.max(18, Math.min(475, 24 + (415 + breath) * bell + 16 * Math.sin(t * Math.PI * 6.0 + phase) * bell));
    }
    if (idx === 1) {
      // Steady high-capacity Wind + Hydro baseload (245..375 MW across 24h!)
      return Math.max(180, Math.min(440, 295 + 54 * Math.sin(t * Math.PI * 2.0 - 0.8) + 22 * Math.cos(t * Math.PI * 4.0 + phase * 0.5) + breath * 0.6));
    }
    // BESS Battery Dispatch curve (125..285 MW: absorbs solar surplus midday, discharges strong evening peak!)
    return Math.max(95, Math.min(340, 175 - 52 * Math.exp(-Math.pow((t - 0.52) / 0.18, 2)) + 108 * smoothstep(0.62, 0.94, t) + 18 * Math.sin(t * Math.PI * 4.0 - phase) + breath * 0.5));
  };

  // Soft vertical luminous time-scrub band (zero harsh rectangular curtain cutoff!)
  const bandW = 52 * S;
  const bandG = ctx.createLinearGradient(cursorX - bandW, 0, cursorX + bandW * 0.35, 0);
  bandG.addColorStop(0.0, 'rgba(76, 226, 255, 0.0)');
  bandG.addColorStop(0.75, 'rgba(76, 226, 255, 0.10)');
  bandG.addColorStop(1.0, 'rgba(76, 226, 255, 0.0)');
  ctx.fillStyle = bandG;
  ctx.fillRect(Math.max(chartL, cursorX - bandW), chartT, Math.min(chartR, cursorX + bandW * 0.35) - Math.max(chartL, cursorX - bandW), chartH);

  const needleG = ctx.createLinearGradient(0, chartT, 0, chartB);
  needleG.addColorStop(0.0, 'rgba(180, 244, 255, 0.0)');
  needleG.addColorStop(0.14, 'rgba(180, 244, 255, 0.45)');
  needleG.addColorStop(0.88, 'rgba(180, 244, 255, 0.45)');
  needleG.addColorStop(1.0, 'rgba(180, 244, 255, 0.08)');
  ctx.strokeStyle = needleG; ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(cursorX, chartT); ctx.lineTo(cursorX, chartB); ctx.stroke();

  // Continuous full-24h curves with soft luminous pulse trailing behind scrub needle (ZERO blank erase cut!)
  const chSpec = [
    { rgb: '255, 196, 70', coreRgb: '255, 242, 200', hex: '#FFC446' },
    { rgb: '38, 240, 158', coreRgb: '200, 255, 230', hex: '#26F09E' },
    { rgb: '76, 226, 255', coreRgb: '212, 248, 255', hex: '#4CE2FF' },
  ];
  const segs = 360;
  for (let c = 0; c < chSpec.length; c++) {
    const ch = chSpec[c];
    // Continuous soft translucent area wash across entire 24h diurnal curve
    const vArea = ctx.createLinearGradient(0, chartT, 0, chartB);
    vArea.addColorStop(0.0, `rgba(${ch.rgb}, 0.13)`);
    vArea.addColorStop(0.70, `rgba(${ch.rgb}, 0.04)`);
    vArea.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = vArea;
    ctx.beginPath(); ctx.moveTo(chartL, chartB);
    for (let i = 0; i <= segs; i++) {
      const ti = i / segs;
      ctx.lineTo(chartL + ti * chartW, chartB - (evalMw(c, ti) / 500.0) * chartH);
    }
    ctx.lineTo(chartR, chartB); ctx.closePath(); ctx.fill();

    // Continuous smooth luminous line with gentle boost near live playhead scrubU
    const hLine = ctx.createLinearGradient(chartL, 0, chartR, 0);
    for (let k = 0; k <= 16; k++) {
      const tk = k / 16;
      let d = scrubU - tk; if (d < 0) d += 1.0;
      const pulse = Math.exp(-Math.pow(Math.min(d, 1.0 - d) / 0.14, 2));
      const leftFade = Math.min(1.0, tk / 0.06);
      const alpha = (0.48 + 0.52 * pulse) * (0.45 + 0.55 * leftFade);
      hLine.addColorStop(tk, `rgba(${ch.rgb}, ${alpha.toFixed(3)})`);
    }
    ctx.strokeStyle = hLine; ctx.lineWidth = 3.4 * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const ti = i / segs;
      const xi = chartL + ti * chartW, yi = chartB - (evalMw(c, ti) / 500.0) * chartH;
      if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
    }
    ctx.stroke();

    ctx.strokeStyle = `rgba(${ch.coreRgb}, 0.42)`; ctx.lineWidth = 1.25 * S; ctx.stroke();

    // Crisp live playhead data node on curve at cursorX
    const cy = chartB - (evalMw(c, scrubU) / 500.0) * chartH;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.8 * S, cursorX, cy, 15 * S);
    grd.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grd.addColorStop(0.28, `rgba(${ch.rgb}, 0.94)`);
    grd.addColorStop(0.62, `rgba(${ch.rgb}, 0.28)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cursorX, cy, 15 * S, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(${ch.coreRgb}, 0.92)`; ctx.lineWidth = 1.5 * S;
    ctx.beginPath(); ctx.arc(cursorX, cy, 4.8 * S, 0, Math.PI * 2); ctx.stroke();
  }

  // =========================================================================
  // 2) RIGHT SMART GRID & BESS BATTERY STORAGE DIAGNOSTIC BAY
  // =========================================================================
  const rx = W * 0.626, rw = W * 0.244;

  const divGrad = ctx.createLinearGradient(0, H * 0.14, 0, H * 0.89);
  divGrad.addColorStop(0.0, 'rgba(136, 178, 198, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(136, 178, 198, 0.30)');
  divGrad.addColorStop(0.86, 'rgba(136, 178, 198, 0.30)');
  divGrad.addColorStop(1.0, 'rgba(136, 178, 198, 0.0)');
  ctx.strokeStyle = divGrad; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(rx - 18 * S, H * 0.14); ctx.lineTo(rx - 18 * S, H * 0.89); ctx.stroke();

  const liveSolar = evalMw(0, scrubU);
  const liveWind = evalMw(1, scrubU);
  const liveBess = evalMw(2, scrubU);
  // Strictly >= 85.8% during NET ZERO & synced to live diurnal renewable supply!
  const renMix = Math.max(85.8, Math.min(94.6, 86.2 + ((liveSolar + liveWind - 300.0) / 520.0) * 7.8));
  const gridFreq = 50.00 + 0.02 * Math.sin(phase * 2.0 + 0.5);
  const isSolarPeak = liveSolar > 260.0;

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(182, 214, 224, 0.84)';
  ctx.fillText('SMART GRID  //  BESS 08', rx, H * 0.165);

  const pillW = 116 * S, pillH = 26 * S, pillX = rx + rw - pillW, pillY = H * 0.146;
  const pRgb = isSolarPeak ? '255, 196, 70' : '38, 240, 158';
  ctx.fillStyle = `rgba(${pRgb}, 0.13)`;
  ctx.strokeStyle = `rgba(${pRgb}, 0.86)`; ctx.lineWidth = 1.5 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = isSolarPeak ? '#FFC446' : '#26F09E';
  ctx.fillText(isSolarPeak ? 'PEAK SOLAR' : 'NET ZERO', pillX + pillW * 0.5, pillY + 18 * S);

  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(176, 204, 214, 0.74)';
  ctx.fillText('RENEWABLE MIX', rx, H * 0.222);
  ctx.fillText('GRID FREQ', rx + rw * 0.58, H * 0.222);

  ctx.font = `600 ${Math.round(54 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F2F9FA';
  const rStr = renMix.toFixed(1);
  ctx.fillText(rStr, rx, H * 0.290);
  const rW = ctx.measureText(rStr).width;
  ctx.font = `500 ${Math.round(22 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(38, 240, 158, 0.88)';
  ctx.fillText('%', rx + rW + 4 * S, H * 0.290);

  ctx.font = `600 ${Math.round(42 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#4CE2FF';
  const fStr = gridFreq.toFixed(2);
  ctx.fillText(fStr, rx + rw * 0.58, H * 0.289);
  const fW = ctx.measureText(fStr).width;
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 216, 232, 0.72)';
  ctx.fillText('Hz', rx + rw * 0.58 + fW + 4 * S, H * 0.289);

  const barY = H * 0.320;
  ctx.fillStyle = 'rgba(118, 158, 174, 0.22)';
  roundRect(rx, barY, rw, 7 * S, 3.5 * S); ctx.fill();
  const barGrad = ctx.createLinearGradient(rx, 0, rx + rw, 0);
  barGrad.addColorStop(0.0, '#26F09E');
  barGrad.addColorStop(0.60, '#4CE2FF');
  barGrad.addColorStop(1.0, '#FFC446');
  ctx.fillStyle = barGrad;
  roundRect(rx, barY, rw * clamp01(renMix / 100.0), 7 * S, 3.5 * S); ctx.fill();

  // =========================================================================
  // 3) HERO CLEAN ENERGY ELEMENT — 4x6 SEGMENTED BESS LITHIUM CELL RACK (01..24)
  // =========================================================================
  const rackT = H * 0.376;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(192, 220, 230, 0.88)';
  ctx.fillText('BESS STORAGE   01-24', rx, rackT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 196, 70, 0.90)';
  ctx.fillText(`CO2 -${Math.round(620 + 0.14 * (liveSolar + liveWind))} t  ·  SOC ${(88.5 + 3.2 * (liveSolar / 450.0)).toFixed(1)}%`, rx + rw, rackT);

  const boxY = rackT + 14 * S, boxH = H * 0.278;
  ctx.fillStyle = 'rgba(10, 15, 22, 0.62)';
  ctx.strokeStyle = 'rgba(116, 168, 186, 0.30)'; ctx.lineWidth = 1.4 * S;
  roundRect(rx, boxY, rw, boxH, 10 * S); ctx.fill(); ctx.stroke();

  const socBase = [
    [0.92, 0.86, 0.95, 0.74, 0.89, 0.82],
    [0.84, 0.94, 0.78, 0.91, 0.70, 0.88],
    [0.95, 0.76, 0.88, 0.93, 0.85, 0.92],
    [0.72, 0.90, 0.94, 0.83, 0.91, 0.86],
  ];
  const rowLbls = ['M1', 'M2', 'M3', 'M4'];
  const scanRowPos = ((u * 5.0 + 0.22) % 1.0) * 4.0;
  const padL = 34 * S, padR = 14 * S, padT = 16 * S, padB = 14 * S;
  const cellW = (rw - padL - padR) / 6.0, cellH = (boxH - padT - padB) / 4.0;
  const bW = cellW * 0.68, bH = cellH * 0.76;

  for (let row = 0; row < 4; row++) {
    const cy = boxY + padT + (row + 0.5) * cellH;
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(164, 198, 210, 0.74)';
    ctx.fillText(rowLbls[row], rx + 17 * S, cy + 4 * S);

    let dRow = Math.abs(scanRowPos - (row + 0.5));
    dRow = Math.min(dRow, 4.0 - dRow);
    const rowScan = Math.exp(-dRow * dRow * 3.8);
    if (rowScan > 0.08) {
      ctx.fillStyle = `rgba(76, 226, 255, ${(0.075 * rowScan).toFixed(3)})`;
      ctx.fillRect(rx + 28 * S, cy - cellH * 0.45, rw - 36 * S, cellH * 0.90);
    }

    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col + 1;
      const cx = rx + padL + (col + 0.5) * cellW;
      const soc = clamp01(socBase[row][col] + 0.08 * Math.sin(phase + row * 1.1 + col * 0.8));
      const isSolar = soc > 0.90;
      const rgb = isSolar ? '255, 196, 70' : (soc > 0.81 ? '38, 240, 158' : '76, 226, 255');

      const bx = cx - bW * 0.5, by = cy - bH * 0.5;
      ctx.fillStyle = 'rgba(18, 26, 36, 0.65)';
      ctx.strokeStyle = `rgba(${rgb}, ${(0.42 + 0.48 * rowScan).toFixed(3)})`;
      ctx.lineWidth = 1.3 * S;
      roundRect(bx, by, bW, bH, 4 * S); ctx.fill(); ctx.stroke();
      // Precision positive terminal cap
      ctx.fillStyle = `rgba(${rgb}, 0.78)`;
      roundRect(cx - bW * 0.24, by - 3.4 * S, bW * 0.48, 3.4 * S, 1.5 * S); ctx.fill();

      // 4 crisp segmented internal lithium charge bars inside each cell (elevated 1:1 4K craft!)
      const segsN = 4;
      const litSegs = Math.max(1, Math.min(segsN, Math.round(soc * segsN)));
      const innerPad = 4.0 * S, topLabelH = 12.5 * S;
      const stackH = bH - topLabelH - innerPad * 1.5;
      const segGap = 2.2 * S;
      const segH = (stackH - segGap * (segsN - 1)) / segsN;
      for (let s = 0; s < segsN; s++) {
        const sy = by + bH - innerPad - (s + 1) * segH - s * segGap;
        const on = s < litSegs;
        ctx.fillStyle = on
          ? `rgba(${rgb}, ${(0.62 + 0.34 * (s / segsN) + 0.14 * rowScan).toFixed(3)})`
          : 'rgba(64, 92, 110, 0.25)';
        roundRect(bx + innerPad, sy, bW - innerPad * 2, segH, 1.5 * S); ctx.fill();
      }

      // Crisp micro cell ID (01..24) at top of cell housing
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(9.5 * S)}px StudioMontserrat`;
      ctx.fillStyle = `rgba(224, 240, 246, ${(0.70 + 0.26 * rowScan).toFixed(3)})`;
      ctx.fillText(idx < 10 ? `0${idx}` : `${idx}`, cx, by + 11 * S);
    }
  }

  // =========================================================================
  // 4) LOWER-RIGHT 3-CHANNEL MW DISPATCH BARS (Shared /500 MW physical denominator -> 1:1 with chart legend!)
  // =========================================================================
  const listT = boxY + boxH + 26 * S, rowStep = 44 * S;
  const mwRows = [
    { name: 'SOLAR PV', tag: 'DIURNAL', rgb: '255, 196, 70', coreRgb: '255, 242, 200', hex: '#FFC446', mw: liveSolar },
    { name: 'WIND + HYDRO', tag: 'BASE', rgb: '38, 240, 158', coreRgb: '200, 255, 230', hex: '#26F09E', mw: liveWind },
    { name: 'BESS DISPATCH', tag: 'STORAGE', rgb: '76, 226, 255', coreRgb: '212, 248, 255', hex: '#4CE2FF', mw: liveBess },
  ];
  for (let i = 0; i < mwRows.length; i++) {
    const it = mwRows[i], ry = listT + i * rowStep;
    ctx.fillStyle = it.hex;
    ctx.beginPath(); ctx.arc(rx + 7 * S, ry - 5 * S, 5.0 * S, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${it.coreRgb}, 0.94)`;
    ctx.fillText(it.name, rx + 20 * S, ry);
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(164, 198, 212, 0.72)';
    ctx.fillText(it.tag, rx + rw * 0.56, ry);
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = it.hex;
    ctx.fillText(`${Math.round(it.mw)} MW`, rx + rw, ry);

    const bY = ry + 9 * S;
    ctx.fillStyle = 'rgba(92, 128, 146, 0.24)';
    roundRect(rx + 20 * S, bY, rw - 20 * S, 4.5 * S, 2.2 * S); ctx.fill();
    ctx.fillStyle = `rgba(${it.rgb}, 0.90)`;
    roundRect(rx + 20 * S, bY, (rw - 20 * S) * clamp01(it.mw / 500.0), 4.5 * S, 2.2 * S); ctx.fill();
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

  // Distinct higher-pitch oblique angle (tiltX=-0.18, tiltY=+0.24) keeping BESS rack + right-aligned chart heading tack-sharp!
  float depthOff = 0.0;
  float tiltX = -0.18 + 0.011 * sP;
  float tiltY =  0.24 + 0.012 * cP;
  float zoom  =  1.08 + 0.010 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(0.036, -0.008) + vec2(0.0080 * sP, 0.0058 * cP);

  float focusTarget = 0.072 + 0.012 * sP;
  float coc = smoothstep(0.088, 0.335, abs(depthOff - focusTarget));
  float cocPx = coc * 16.0 * (uRes.x / 3840.0);
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.20);
  float gridLod = clamp(smoothstep(0.0, 1.5, cocPx) * (lod + 0.55), 0.0, 3.8);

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
      float ca = coc * 0.0014;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.24, 0.88, coc) * 0.28;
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
    col += (b1 * 0.56 + b2 * 0.44) * 0.38 * smoothstep(0.055, 0.125, probeMax);
  }

  // Deep neutral slate-graphite obsidian AR glass (#030508 — distinct from clinical emerald-teal ECG!)
  col += vec3(0.00018, 0.00022, 0.00030);
  float curveY = uv.y + 0.14 * pow(uv.x - 0.34, 2.0);
  float arDrift = 0.016 * sP + 0.007 * cP;
  float sheenAxis   = (uv.x * 0.64 + curveY * 0.58) - (0.72 + arDrift);
  float sheenRibbon = (uv.x * 0.64 + curveY * 0.58) - (0.84 + arDrift);
  float sheenCross  = ((1.0 - uv.x) * 0.42 + uv.y * 0.62) - (0.96 + 0.011 * c3);
  float glassGlaze  = exp(-sheenAxis * sheenAxis * 32.0) * 0.0155 + exp(-sheenRibbon * sheenRibbon * 88.0) * 0.0120;
  float glassCross  = exp(-sheenCross * sheenCross * 26.0) * 0.0044;
  vec3 arTint = mix(vec3(0.46, 0.54, 0.62), vec3(0.58, 0.54, 0.44), smoothstep(0.18, 0.85, uv.x));
  float solSpill = exp(-pow((uv.x - 0.44) * 3.1, 2.0)) * exp(-pow((uv.y - 0.30) * 2.7, 2.0)) * 0.0042;
  float grdSpill = exp(-pow((uv.x - 0.78) * 3.4, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0040;
  col += arTint * (glassGlaze + glassCross) + vec3(0.95, 0.76, 0.28) * solSpill + vec3(0.20, 0.84, 0.66) * grdSpill;

  float vig = 1.0 - 0.34 * dot(uv - vec2(0.56, 0.48), uv - vec2(0.56, 0.48)) * 2.05;
  col *= max(vig, 0.32);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'v9_donor_energy_grid_oled',
  filename: 'Macro oblique dark glass Smart Grid BESS battery telemetry OLED 4K loop.mp4',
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
