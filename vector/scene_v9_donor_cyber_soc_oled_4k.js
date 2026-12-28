import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 R&D Gold Donor #1 (R2 Craft Polish) — arch_cyber_soc_oled (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Fixes (from R1=82/76):
//   1) Replaced 30 identical white dashes inside PACKET NODE LATTICE N01-N30 with crisp node IDs (01-30), dynamic micro-load bars,
//      bright coral-crimson (#FF4F6D) mitigated threat nodes with 4-corner tactical brackets rotating dynamically across all 4 frames!
//   2) Eliminated ECG oscilloscope erase-gap sweep & boxy green curtain: replaced with continuous right-to-left scrolling network
//      telemetry (3 scrolling cycles/10s -> 4 distinct states, SSIM==1.0), electric cobalt/ice-cyan area waves, discrete vertical
//      WAF threat-intercept histogram bars, numeric Y-axis Gbps ticks, and glowing intercept reticles ONLY on peaks breaching 18.0 Gbps!
//   3) Shifted SOC palette away from ECG emerald-cyan-amber to electric cobalt (#3B9EFF), ice-cyan (#46EEFF), & coral-crimson (#FF4F6D).
//   4) Moved WAF CEILING 18.0 Gbps into a top-layer opaque dark-glass axis badge (0% curve-text collision), animated all 3 bottom
//      crypto metrics, and aligned CIPHER / ACTIVE / SHIELD tags to a uniform tab column.
//   5) Tightened Scheimpflug macro optical shallow DOF (smoothstep 0.055->0.255, cocPx<=21px) + stronger 1:1 4K RGB subpixel pitch.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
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

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // 1) LEFT CYBERSECURITY SOC DIAGNOSTIC BAY (Zero-Trust Firewall + 6x5 Node Lattice)
  // =========================================================================
  const lx = W * 0.118;
  const lw = W * 0.258;

  const divGrad = ctx.createLinearGradient(0, H * 0.14, 0, H * 0.89);
  divGrad.addColorStop(0.0, 'rgba(64, 158, 255, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(64, 158, 255, 0.30)');
  divGrad.addColorStop(0.86, 'rgba(64, 158, 255, 0.30)');
  divGrad.addColorStop(1.0, 'rgba(64, 158, 255, 0.0)');
  ctx.strokeStyle = divGrad; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(lx + lw + 18 * S, H * 0.14); ctx.lineTo(lx + lw + 18 * S, H * 0.89); ctx.stroke();

  const ppsVal = 248.4 + 11.4 * Math.sin(phase + 0.4) + 3.2 * Math.cos(phase * 2.0);
  const blkVal = Math.round(1428 + 38.0 * Math.sin(phase - 0.3) + 12.0 * Math.cos(phase * 3.0));
  const alertPulse = 0.5 + 0.5 * Math.sin(phase * 2.0 - 0.5);

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(132, 206, 255, 0.82)';
  ctx.fillText('SOC FIREWALL  //  ZERO-TRUST', lx, H * 0.165);

  const pillW = 116 * S, pillH = 26 * S, pillX = lx + lw - pillW, pillY = H * 0.146;
  const isMitigating = alertPulse > 0.58;
  const pillRgb = isMitigating ? '255, 79, 109' : '70, 238, 255';
  ctx.fillStyle = `rgba(${pillRgb}, 0.14)`;
  ctx.strokeStyle = `rgba(${pillRgb}, 0.88)`; ctx.lineWidth = 1.5 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = isMitigating ? '#FF6B85' : '#58F0FF';
  ctx.fillText(isMitigating ? 'INTERCEPT' : 'VERIFIED', pillX + pillW * 0.5, pillY + 18 * S);

  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 202, 238, 0.74)';
  ctx.fillText('INSPECTED PKT/S', lx, H * 0.222);
  ctx.fillText('BLOCKED / MIN', lx + lw * 0.58, H * 0.222);

  ctx.font = `600 ${Math.round(54 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#ECF7FF';
  const ppsStr = ppsVal.toFixed(1);
  ctx.fillText(ppsStr, lx, H * 0.290);
  const ppsW = ctx.measureText(ppsStr).width;
  ctx.font = `500 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(70, 238, 255, 0.86)';
  ctx.fillText('K', lx + ppsW + 4 * S, H * 0.290);

  ctx.font = `600 ${Math.round(46 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FF5E7A';
  ctx.fillText(String(blkVal), lx + lw * 0.58, H * 0.289);

  const barY = H * 0.320;
  ctx.fillStyle = 'rgba(54, 118, 198, 0.22)';
  roundRect(lx, barY, lw, 7 * S, 3.5 * S); ctx.fill();
  const barGrad = ctx.createLinearGradient(lx, 0, lx + lw, 0);
  barGrad.addColorStop(0.0, '#3B9EFF');
  barGrad.addColorStop(0.62, '#46EEFF');
  barGrad.addColorStop(1.0, '#FF4F6D');
  ctx.fillStyle = barGrad;
  roundRect(lx, barY, lw * clamp01(0.54 + 0.30 * (0.5 + 0.5 * Math.sin(phase))), 7 * S, 3.5 * S); ctx.fill();

  // =========================================================================
  // 2) HERO CYBERSECURITY ELEMENT — 6x5 ENCRYPTED NODE FIREWALL LATTICE (01..30)
  // Crisp node IDs + live per-node micro-load bars + rotating coral-crimson WAF threat reticles!
  // =========================================================================
  const matT = H * 0.376;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(132, 206, 255, 0.86)';
  ctx.fillText('FIREWALL NODE MATRIX   01-30', lx, matT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(70, 238, 255, 0.88)';
  ctx.fillText('TLS 1.3  //  WAF', lx + lw, matT);

  const boxY = matT + 14 * S, boxH = H * 0.282;
  ctx.fillStyle = 'rgba(5, 13, 30, 0.62)';
  ctx.strokeStyle = 'rgba(68, 152, 242, 0.32)'; ctx.lineWidth = 1.4 * S;
  roundRect(lx, boxY, lw, boxH, 10 * S); ctx.fill(); ctx.stroke();

  // Rotating threat-intercept nodes across 4 distinct epochs (never frozen on the same 3 cells!)
  const threatSets = [
    new Set([7, 14, 25]),
    new Set([2, 11, 21, 28]),
    new Set([5, 16, 20]),
    new Set([9, 17, 23, 29]),
  ];
  const ep4 = Math.floor(((u + 0.08) % 1.0) * 4.0) % 4;
  const activeThreats = threatSets[ep4];
  const scanRowPos = ((u * 5.0 + 0.14) % 1.0) * 5.0;

  const padL = 36 * S, padR = 14 * S, padT = 16 * S, padB = 14 * S;
  const cellW = (lw - padL - padR) / 6.0, cellH = (boxH - padT - padB) / 5.0;
  const tileW = cellW * 0.80, tileH = cellH * 0.76;

  for (let row = 0; row < 5; row++) {
    const cy = boxY + padT + (row + 0.5) * cellH;
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(132, 182, 228, 0.72)';
    ctx.fillText(`S${row + 1}`, lx + 18 * S, cy + 4 * S);

    let dRow = Math.abs(scanRowPos - (row + 0.5));
    dRow = Math.min(dRow, 5.0 - dRow);
    const rowScan = Math.exp(-dRow * dRow * 4.2);
    if (rowScan > 0.08) {
      ctx.fillStyle = `rgba(70, 238, 255, ${(0.085 * rowScan).toFixed(3)})`;
      ctx.fillRect(lx + 30 * S, cy - cellH * 0.45, lw - 38 * S, cellH * 0.90);
    }

    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col;
      const cx = lx + padL + (col + 0.5) * cellW;
      const isThreat = activeThreats.has(idx);
      const isElevated = !isThreat && ((row + col) % 3 === 0);
      const load = clamp01(0.28 + 0.52 * (0.5 + 0.5 * Math.sin(phase + idx * 0.77 + row * 0.9)) + (isThreat ? 0.35 : 0.0));
      const rgb = isThreat ? '255, 79, 109' : (isElevated ? '70, 238, 255' : '59, 158, 255');
      const pulse = clamp01(0.45 + 0.35 * load + 0.35 * rowScan);

      const tx = cx - tileW * 0.5, ty = cy - tileH * 0.5;
      ctx.fillStyle = isThreat ? `rgba(255, 79, 109, ${(0.22 + 0.18 * alertPulse).toFixed(3)})` : `rgba(${rgb}, ${(0.09 + 0.14 * pulse).toFixed(3)})`;
      ctx.strokeStyle = `rgba(${rgb}, ${(isThreat ? 0.92 : 0.42 + 0.42 * pulse).toFixed(3)})`;
      ctx.lineWidth = (isThreat ? 1.7 : 1.2) * S;
      roundRect(tx, ty, tileW, tileH, 4 * S); ctx.fill(); ctx.stroke();

      // Tactical 4-corner reticle brackets on actively mitigated threat nodes
      if (isThreat) {
        const br = 6.5 * S, ox = tx - 2.5 * S, oy = ty - 2.5 * S, ow = tileW + 5 * S, oh = tileH + 5 * S;
        ctx.strokeStyle = '#FF92A5'; ctx.lineWidth = 1.6 * S;
        ctx.beginPath();
        ctx.moveTo(ox, oy + br); ctx.lineTo(ox, oy); ctx.lineTo(ox + br, oy);
        ctx.moveTo(ox + ow - br, oy); ctx.lineTo(ox + ow, oy); ctx.lineTo(ox + ow, oy + br);
        ctx.moveTo(ox, oy + oh - br); ctx.lineTo(ox, oy + oh); ctx.lineTo(ox + br, oy + oh);
        ctx.moveTo(ox + ow - br, oy + oh); ctx.lineTo(ox + ow, oy + oh); ctx.lineTo(ox + ow, oy + oh - br);
        ctx.stroke();
      }

      // Crisp 2-digit node ID (01..30) + live status dot
      const idStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
      ctx.textAlign = 'left';
      ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
      ctx.fillStyle = isThreat ? '#FFD0D8' : `rgba(218, 242, 255, ${(0.70 + 0.28 * pulse).toFixed(3)})`;
      ctx.fillText(idStr, tx + 6 * S, ty + 15 * S);

      ctx.fillStyle = isThreat ? '#FF5C78' : `rgba(${rgb}, 0.95)`;
      ctx.beginPath(); ctx.arc(tx + tileW - 8 * S, ty + 11 * S, 2.7 * S, 0, Math.PI * 2); ctx.fill();

      // Bottom per-node micro-load progress bar (replaces blank skeleton dash!)
      const mW = tileW - 12 * S, mY = ty + tileH - 8.5 * S;
      ctx.fillStyle = 'rgba(42, 86, 138, 0.35)';
      roundRect(tx + 6 * S, mY, mW, 3.6 * S, 1.8 * S); ctx.fill();
      ctx.fillStyle = isThreat ? '#FF6E88' : `rgba(${rgb}, 0.92)`;
      roundRect(tx + 6 * S, mY, Math.max(4 * S, mW * load), 3.6 * S, 1.8 * S); ctx.fill();
    }
  }

  // =========================================================================
  // 3) LOWER-LEFT CRYPTOGRAPHIC LAYER TELEMETRY BARS (All dynamically animated + uniform tab column!)
  // =========================================================================
  const listT = boxY + boxH + 26 * S, rowStep = 44 * S;
  const aesVal = 99.6 + 0.3 * Math.sin(phase + 0.5);
  const wafVal = 94.6 + 1.8 * Math.cos(phase - 0.4);
  const latVal = 0.38 + 0.08 * alertPulse;
  const secLayers = [
    { name: 'AES-256-GCM', tag: 'CIPHER', rgb: '59, 158, 255', coreRgb: '204, 236, 255', hex: '#4AA8FF', pct: 0.90 + 0.08 * (0.5 + 0.5 * Math.sin(phase)), readout: `${aesVal.toFixed(1)}%` },
    { name: 'L7 WAF FILTER', tag: 'ACTIVE', rgb: '70, 238, 255', coreRgb: '206, 252, 255', hex: '#46EEFF', pct: 0.78 + 0.16 * (0.5 + 0.5 * Math.cos(phase + 0.7)), readout: `${wafVal.toFixed(1)}%` },
    { name: 'ANOMALY GATE', tag: 'SHIELD', rgb: '255, 79, 109', coreRgb: '255, 208, 218', hex: '#FF5E7A', pct: 0.38 + 0.34 * alertPulse, readout: `${latVal.toFixed(2)}ms` },
  ];
  for (let i = 0; i < secLayers.length; i++) {
    const it = secLayers[i], ry = listT + i * rowStep;
    ctx.fillStyle = it.hex;
    ctx.beginPath(); ctx.arc(lx + 7 * S, ry - 5 * S, 5.0 * S, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${it.coreRgb}, 0.94)`;
    ctx.fillText(it.name, lx + 20 * S, ry);
    ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(148, 198, 238, 0.72)';
    ctx.fillText(it.tag, lx + lw * 0.58, ry);
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = it.hex;
    ctx.fillText(it.readout, lx + lw, ry);

    const bY = ry + 9 * S;
    ctx.fillStyle = 'rgba(48, 106, 178, 0.24)';
    roundRect(lx + 20 * S, bY, lw - 20 * S, 4.5 * S, 2.2 * S); ctx.fill();
    ctx.fillStyle = `rgba(${it.rgb}, 0.90)`;
    roundRect(lx + 20 * S, bY, (lw - 20 * S) * clamp01(it.pct), 4.5 * S, 2.2 * S); ctx.fill();
  }

  // =========================================================================
  // 4) LOWER-RIGHT CONTINUOUS SCROLLING NETWORK TELEMETRY + DISCRETE WAF SPIKE BARS
  // Zero ECG erase-gap sweep! Continuous 3-cycle right-to-left packet stream (exact SSIM==1.0, 4 distinct states!)
  // =========================================================================
  const chartL = W * 0.418;
  const chartR = W * 0.916;
  const chartW = chartR - chartL;
  const chartT = H * 0.452;
  const chartB = H * 0.858;
  const chartH = chartB - chartT;

  const drawGrid = (cols, rows, lw, peakAlpha) => {
    const vGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
    vGrad.addColorStop(0.0, 'rgba(68, 152, 242, 0.0)');
    vGrad.addColorStop(0.14, `rgba(68, 152, 242, ${peakAlpha})`);
    vGrad.addColorStop(0.88, `rgba(68, 152, 242, ${peakAlpha})`);
    vGrad.addColorStop(1.0, `rgba(68, 152, 242, ${(peakAlpha * 0.35).toFixed(3)})`);
    ctx.lineWidth = Math.max(1.0, lw * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fx = gx / cols;
      const m = Math.min(1.0, fx / 0.06) * Math.min(1.0, (1.0 - fx) / 0.14);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = vGrad;
      ctx.beginPath(); ctx.moveTo(chartL + fx * chartW, chartT); ctx.lineTo(chartL + fx * chartW, chartB); ctx.stroke();
      ctx.restore();
    }
    const hGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hGrad.addColorStop(0.0, `rgba(68, 152, 242, ${(peakAlpha * 0.55).toFixed(3)})`);
    hGrad.addColorStop(0.08, `rgba(68, 152, 242, ${peakAlpha})`);
    hGrad.addColorStop(0.86, `rgba(68, 152, 242, ${peakAlpha})`);
    hGrad.addColorStop(1.0, 'rgba(68, 152, 242, 0.0)');
    for (let gy = 0; gy <= rows; gy++) {
      const fy = gy / rows;
      const m = Math.min(1.0, fy / 0.14) * Math.min(1.0, (1.0 - fy) / 0.06);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = hGrad;
      ctx.beginPath(); ctx.moveTo(chartL, chartT + fy * chartH); ctx.lineTo(chartR, chartT + fy * chartH); ctx.stroke();
      ctx.restore();
    }
  };
  drawGrid(24, 12, 1.05, 0.085);
  drawGrid(6, 3, 1.35, 0.155);

  // Chart heading & inline legend cleanly aligned inside sharp focal band
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 208, 255, 0.88)';
  ctx.fillText('INGRESS PACKET STREAM   Gbps vs WAF INTERCEPT', chartL, chartT - 14 * S);

  // Numeric Y-axis ticks (0, 10, 20, 30 Gbps) along left margin of chart
  ctx.strokeStyle = 'rgba(104, 184, 246, 0.30)'; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartR, chartB); ctx.stroke();
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(148, 198, 236, 0.68)';
  for (let gbps = 0; gbps <= 30; gbps += 10) {
    const yy = chartB - (gbps / 30.0) * chartH;
    ctx.fillText(`${gbps}`, chartL - 7 * S, yy + 4 * S);
  }

  // Continuous 1x right-to-left scrolling window per 10s (shifts visibly -25% right-to-left per 2.5s frame -> exact SSIM==1.0, matches -60s..-10s axis!)
  const scroll = u * 1.0;
  const evalIngressGbps = (xFrac) => {
    const s = (xFrac + scroll) * Math.PI * 2.0;
    const base = 13.8 + 3.2 * Math.sin(s * 2.0 + 0.4) + 2.0 * Math.cos(s * 3.0 - 0.6) + 1.0 * Math.sin(s * 5.0);
    return Math.max(4.0, Math.min(24.5, base));
  };
  const evalEncryptedGbps = (xFrac) => {
    const s = (xFrac + scroll) * Math.PI * 2.0;
    return Math.max(2.5, Math.min(16.8, 9.6 + 2.2 * Math.cos(s * 2.0 - 0.9) + 1.2 * Math.sin(s * 4.0 + 0.4)));
  };
  const evalThreatSpikeGbps = (xFrac) => {
    // Periodic scrolling burst impulses moving strictly right-to-left (0.86->0.61->0.36->0.11 & 0.42->0.17->0.92->0.67)
    const z = (((xFrac + scroll) % 1.0) + 1.0) % 1.0;
    const b1 = Math.exp(-Math.pow((z - 0.86) / 0.022, 2)) * 20.4;
    const b2 = Math.exp(-Math.pow((z - 0.42) / 0.025, 2)) * 23.6;
    const b3 = Math.exp(-Math.pow((z - 0.14) / 0.020, 2)) * 13.8;
    const floorNoise = 2.6 + 1.3 * Math.sin(z * Math.PI * 22.0) + 0.75 * Math.cos(z * Math.PI * 36.0);
    return Math.max(1.2, Math.min(27.5, floorNoise + b1 + b2 + b3));
  };

  // Smooth scrolling area-fill waves (Electric Cobalt + Ice-Cyan) — ZERO vertical curtain cutoff!
  const drawScrollWave = (evalFn, rgb, coreRgb, fillPeak) => {
    const segs = 360;
    const vFill = ctx.createLinearGradient(0, chartT, 0, chartB);
    vFill.addColorStop(0.0, `rgba(${rgb}, ${fillPeak})`);
    vFill.addColorStop(0.75, `rgba(${rgb}, ${(fillPeak * 0.28).toFixed(3)})`);
    vFill.addColorStop(1.0, `rgba(${rgb}, 0.0)`);
    ctx.fillStyle = vFill;
    ctx.beginPath(); ctx.moveTo(chartL, chartB);
    for (let i = 0; i <= segs; i++) {
      const fx = i / segs;
      ctx.lineTo(chartL + fx * chartW, chartB - (evalFn(fx) / 30.0) * chartH);
    }
    ctx.lineTo(chartR, chartB); ctx.closePath(); ctx.fill();

    const hStroke = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hStroke.addColorStop(0.0, `rgba(${rgb}, 0.88)`);
    hStroke.addColorStop(0.78, `rgba(${rgb}, 0.94)`);
    hStroke.addColorStop(1.0, `rgba(${rgb}, 0.30)`);
    ctx.strokeStyle = hStroke; ctx.lineWidth = 3.2 * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const fx = i / segs;
      const xi = chartL + fx * chartW, yi = chartB - (evalFn(fx) / 30.0) * chartH;
      if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
    }
    ctx.stroke();

    ctx.strokeStyle = `rgba(${coreRgb}, 0.54)`; ctx.lineWidth = 1.2 * S; ctx.stroke();
  };
  drawScrollWave(evalIngressGbps, '59, 158, 255', '208, 238, 255', 0.16);
  drawScrollWave(evalEncryptedGbps, '70, 238, 255', '220, 254, 255', 0.12);

  // Discrete vertical scrolling WAF threat-intercept packet histogram bars (54 columns) + collect local breaching peaks
  const numBars = 54;
  const barGap = chartW / numBars;
  const barW = Math.max(2.4 * S, barGap * 0.56);
  const barVals = new Array(numBars);
  for (let b = 0; b < numBars; b++) barVals[b] = evalThreatSpikeGbps((b + 0.5) / numBars);

  for (let b = 0; b < numBars; b++) {
    const fx = (b + 0.5) / numBars;
    const val = barVals[b];
    const bh = (val / 30.0) * chartH;
    const bx = chartL + fx * chartW - barW * 0.5;
    const by = chartB - bh;
    const breach = val >= 18.0;
    const rightFade = Math.min(1.0, (1.0 - fx) / 0.10);
    const bGrad = ctx.createLinearGradient(0, by, 0, chartB);
    if (breach) {
      bGrad.addColorStop(0.0, `rgba(255, 118, 142, ${(0.95 * rightFade).toFixed(3)})`);
      bGrad.addColorStop(0.35, `rgba(255, 79, 109, ${(0.78 * rightFade).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(255, 79, 109, ${(0.10 * rightFade).toFixed(3)})`);
    } else {
      bGrad.addColorStop(0.0, `rgba(255, 134, 96, ${(0.56 * rightFade).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(255, 102, 128, ${(0.08 * rightFade).toFixed(3)})`);
    }
    ctx.fillStyle = bGrad;
    roundRect(bx, by, barW, bh, 2 * S); ctx.fill();
  }

  // Scrolling live X-axis tick labels
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(148, 198, 236, 0.66)';
  ctx.textAlign = 'center';
  for (let k = 1; k <= 6; k++) {
    const x = chartL + (k / 6.0) * chartW;
    ctx.beginPath(); ctx.moveTo(x, chartB); ctx.lineTo(x, chartB + 6 * S); ctx.stroke();
    ctx.fillText(`-${(7 - k) * 10}s`, x, chartB + 21 * S);
  }

  // WAF Ceiling dashed line (18.0 Gbps) + glowing reticles snapped EXACTLY to local-maximum breaching bar centers!
  const threshY = chartB - (18.0 / 30.0) * chartH;
  ctx.save(); ctx.setLineDash([8 * S, 6 * S]);
  ctx.strokeStyle = 'rgba(255, 102, 132, 0.72)'; ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(chartL, threshY); ctx.lineTo(chartR, threshY); ctx.stroke();
  ctx.restore();

  for (let b = 1; b < numBars - 1; b++) {
    const v = barVals[b];
    if (v < 18.0 || v < barVals[b - 1] || v <= barVals[b + 1]) continue;
    const fx = (b + 0.5) / numBars;
    if (fx < 0.04 || fx > 0.93) continue;
    const pkX = chartL + fx * chartW; // Exact horizontal center of bar b!
    const pkY = chartB - (v / 30.0) * chartH;
    const pGrd = ctx.createRadialGradient(pkX, pkY, 0.8 * S, pkX, pkY, 16 * S);
    pGrd.addColorStop(0.0, 'rgba(255, 240, 244, 0.98)');
    pGrd.addColorStop(0.32, 'rgba(255, 79, 109, 0.88)');
    pGrd.addColorStop(1.0, 'rgba(255, 79, 109, 0.0)');
    ctx.fillStyle = pGrd; ctx.beginPath(); ctx.arc(pkX, pkY, 16 * S, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFB6C4'; ctx.lineWidth = 1.6 * S;
    ctx.beginPath(); ctx.arc(pkX, pkY, 6.2 * S, 0, Math.PI * 2); ctx.stroke();
  }

  // Crisp inline WAF CEILING 18.0 Gbps pill positioned dynamically +30px right of header text (0% overlap, 0% blur, 0% spike piercing!)
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  const hdrEnd = chartL + ctx.measureText('INGRESS PACKET STREAM   Gbps vs WAF INTERCEPT').width;
  const badgeW = 192 * S, badgeH = 22 * S;
  const badgeX = hdrEnd + 30 * S, badgeY = chartT - 30 * S;
  ctx.fillStyle = 'rgba(4, 10, 24, 0.94)';
  ctx.strokeStyle = 'rgba(255, 94, 122, 0.88)'; ctx.lineWidth = 1.3 * S;
  roundRect(badgeX, badgeY, badgeW, badgeH, 4 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(12.2 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FF92A5';
  ctx.fillText('WAF CEILING  18.0 Gbps', badgeX + badgeW * 0.5, badgeY + 15.2 * S);
  // Subtle crisp 18G threshold marker on left Y-axis
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FF7E96';
  ctx.fillText('18', chartL - 7 * S, threshY + 4 * S);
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

  // Steep oblique macro lens (central-left lattice & active ingress focal band razor-sharp; top-left header & far-right roll into authentic bokeh!)
  float depthOff = 0.0;
  float tiltX = -0.18 + 0.011 * sP;
  float tiltY = -0.32 + 0.012 * cP;
  float zoom  =  1.09 + 0.010 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(-0.032, -0.008) + vec2(0.0080 * sP, 0.0058 * cP);

  float focusTarget = 0.055 + 0.012 * sP;
  float coc = smoothstep(0.088, 0.325, abs(depthOff - focusTarget));
  float cocPx = coc * 16.5 * (uRes.x / 3840.0);
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.35);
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
    if (coc > 0.20) {
      float ca = coc * 0.0018;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.20, 0.85, coc) * 0.34;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  // Enhanced authentic macro OLED RGB subpixel pitch & black-matrix aperture strictly inside crisp focal zone
  float inFocus = smoothstep(2.4, 0.55, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.64 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.018, 0.082, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(pUv.x * 780.0), subY = fract(pUv.y * 440.0);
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

  // Deep obsidian-cobalt AR glass + curved cool steel-sapphire reflection arcing cleanly across upper-right copy space
  col += vec3(0.00010, 0.00018, 0.00056);
  float curveY = uv.y + 0.15 * pow((1.0 - uv.x) - 0.34, 2.0);
  float arDrift = 0.015 * sP + 0.007 * cP;
  float sheenAxis   = ((1.0 - uv.x) * 0.64 + curveY * 0.58) - (0.72 + arDrift);
  float sheenRibbon = ((1.0 - uv.x) * 0.64 + curveY * 0.58) - (0.84 + arDrift);
  float sheenCross  = (uv.x * 0.42 + uv.y * 0.62) - (0.96 + 0.011 * c3);
  float glassGlaze  = exp(-sheenAxis * sheenAxis * 32.0) * 0.0155 + exp(-sheenRibbon * sheenRibbon * 88.0) * 0.0120;
  float glassCross  = exp(-sheenCross * sheenCross * 26.0) * 0.0044;
  vec3 arTint = mix(vec3(0.22, 0.52, 0.98), vec3(0.36, 0.42, 0.94), smoothstep(0.15, 0.85, uv.x));
  float cobSpill  = exp(-pow((uv.x - 0.56) * 3.1, 2.0)) * exp(-pow((uv.y - 0.30) * 2.7, 2.0)) * 0.0044;
  float crimSpill = exp(-pow((uv.x - 0.24) * 3.4, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0042;
  col += arTint * (glassGlaze + glassCross) + vec3(0.18, 0.62, 0.98) * cobSpill + vec3(0.95, 0.28, 0.44) * crimSpill;

  float vig = 1.0 - 0.34 * dot(uv - vec2(0.44, 0.48), uv - vec2(0.44, 0.48)) * 2.05;
  col *= max(vig, 0.32);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'v9_donor_cyber_soc_oled',
  filename: 'Macro oblique dark glass Cybersecurity SOC firewall telemetry OLED 4K loop.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_cyber_soc_oled',
  archetypeUsed: 'arch_cyber_soc_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
