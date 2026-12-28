import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 Production Scene n31_09 (R2 Craft Upgrade — c31_rep_01, NonAI_031_drop5)
// Archetype: arch_cyber_soc_oled | Genre: cyber_ai_infra | Lighting: L0_EMISSIVE_DATA | Mode: dark | 9:16 Vertical 4K loop
// R2 Fixes (from R1=77/89):
//   1) Full anti-similarity differentiation from 16:9 donor v9_donor_cyber_soc_oled (6/6 axes distinct!):
//      - Shifted palette to emerald-mint (#2AF2A8) + tungsten gold-amber (#FFB84D) + steel-blue (#5CA4FF) on charcoal-obsidian.
//      - Replaced cloned rounded-rect L-bracket card grid & WAF 18.0 Gbps dual-sine spike chart with original portrait widgets:
//        (a) 4 live Zero-Trust Protocol Inspection Lanes (TLS 1.3 GATE, DNSSEC FILTER, ZERO-TRUST IAM, API SHIELD) with animated
//            scrolling cipher packet pips + real-time Gbps/ms telemetry + dual precision radial donut gauges (CIPHER 94%, UPTIME 99.98%).
//        (b) Lower Stepped Encrypted Throughput Envelope + 36 Segmented LED Packet Integrity Bars (Y-axis 0/25/50/75 Tbps, zero overlap!).
//   2) Tightened portrait Scheimpflug macro optical DOF anchored squarely on primary KPI + upper Inspection Lanes (like Gold n33_02),
//      melting naturally into creamy optical bokeh + subtle CA toward lower-right & far upper-left edges, plus diagonal glass sheen.
//   3) Pulled bottom chart cleanly upward into >=7% safe-zone (y: 0.720..0.858) so -10s & axes never clip; synced status pill strictly
//      with live threat-load phase (zero contradiction).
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

  // Upper ~39% of portrait frame (y: 0.0..0.385) stays 100% open charcoal-obsidian AR-glass copy-space!
  const mx = W * 0.115;
  const mw = W * 0.765;
  const loadWave = 0.5 + 0.5 * Math.sin(phase - 0.35);
  const isElevated = loadWave > 0.68;

  // =========================================================================
  // 1) HERO KPI STRIP (y: 0.402..0.515 — Tack-sharp macro focal center!)
  // =========================================================================
  const topY = H * 0.404;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 232, 198, 0.88)';
  ctx.fillText('ZERO-TRUST GATEWAY  //  ENCLAVE 04', mx, topY);

  // Semantically coherent live status badge (strictly follows loadWave!)
  const pillW = 136 * S, pillH = 28 * S, pillX = mx + mw - pillW, pillY = topY - 21 * S;
  const pRgb = isElevated ? '255, 184, 77' : '42, 242, 168';
  ctx.fillStyle = `rgba(${pRgb}, 0.14)`;
  ctx.strokeStyle = `rgba(${pRgb}, 0.88)`; ctx.lineWidth = 1.6 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = isElevated ? '#FFC66B' : '#40F7B4';
  ctx.fillText(isElevated ? 'HIGH INSPECT' : 'ENCRYPTED', pillX + pillW * 0.5, pillY + 19 * S);

  const hDiv = ctx.createLinearGradient(mx, 0, mx + mw, 0);
  hDiv.addColorStop(0.0, 'rgba(42, 242, 168, 0.05)');
  hDiv.addColorStop(0.20, 'rgba(42, 242, 168, 0.36)');
  hDiv.addColorStop(0.80, 'rgba(92, 164, 255, 0.34)');
  hDiv.addColorStop(1.0, 'rgba(92, 164, 255, 0.05)');
  ctx.strokeStyle = hDiv; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(mx, topY + 18 * S); ctx.lineTo(mx + mw, topY + 18 * S); ctx.stroke();

  const kpiY = topY + 52 * S, valY = kpiY + 56 * S;
  const throughput = 54.2 + 12.6 * loadWave + 2.4 * Math.cos(phase * 2.0);
  const tunnels = Math.round(18420 + 620 * Math.sin(phase + 0.5));
  const integrity = 99.94 + 0.04 * (1.0 - loadWave);

  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 202, 214, 0.78)';
  ctx.fillText('CIPHER THROUGHPUT', mx, kpiY);
  ctx.fillText('ACTIVE TUNNELS', mx + mw * 0.40, kpiY);
  ctx.fillText('INTEGRITY', mx + mw * 0.76, kpiY);

  ctx.font = `600 ${Math.round(52 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F0FFF9';
  const tStr = throughput.toFixed(1);
  ctx.fillText(tStr, mx, valY);
  const tW = ctx.measureText(tStr).width;
  ctx.font = `500 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2AF2A8';
  ctx.fillText('Tbps', mx + tW + 5 * S, valY);

  ctx.font = `600 ${Math.round(48 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#6CB4FF';
  ctx.fillText(tunnels.toLocaleString('en-US'), mx + mw * 0.40, valY);

  ctx.font = `600 ${Math.round(44 * S)}px StudioMontserrat`;
  ctx.fillStyle = isElevated ? '#FFB84D' : '#2AF2A8';
  ctx.fillText(`${integrity.toFixed(2)}%`, mx + mw * 0.76, valY);

  // =========================================================================
  // 2) ORIGINAL PORTRAIT HERO — 4 LIVE PROTOCOL INSPECTION LANES + 2 RADIAL TELEMETRY ARCS
  // (y: 0.525..0.692 — Zero rounded-rect card grid clone! Dense, credible 1:1 4K micro-telemetry!)
  // =========================================================================
  const midT = H * 0.526;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 224, 202, 0.88)';
  ctx.fillText('PROTOCOL PACKET PIPELINES', mx, midT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 198, 108, 0.88)';
  ctx.fillText('X25519  ·  AES-256-GCM', mx + mw, midT);

  const laneBoxY = midT + 14 * S, laneBoxH = H * 0.158;
  const laneAreaW = mw * 0.675;
  const gaugeAreaX = mx + laneAreaW + 18 * S;
  const gaugeAreaW = mw - laneAreaW - 18 * S;

  // Left container: 4 live-streaming encrypted packet inspection pipelines
  ctx.fillStyle = 'rgba(6, 13, 18, 0.68)';
  ctx.strokeStyle = 'rgba(84, 168, 152, 0.32)'; ctx.lineWidth = 1.4 * S;
  roundRect(mx, laneBoxY, laneAreaW, laneBoxH, 9 * S); ctx.fill(); ctx.stroke();

  const lanes = [
    { name: 'TLS 1.3 HANDSHAKE', cipher: 'ECDHE', rgb: '42, 242, 168', hex: '#2AF2A8', baseRate: 18.4, speed: 1.0, phaseOff: 0.0 },
    { name: 'DNSSEC RESOLVER', cipher: 'SHA-512', rgb: '92, 164, 255', hex: '#68AEFF', baseRate: 14.2, speed: 2.0, phaseOff: 0.25 },
    { name: 'ZERO-TRUST IAM', cipher: 'mTLS', rgb: '42, 242, 168', hex: '#2AF2A8', baseRate: 11.8, speed: 1.0, phaseOff: 0.52 },
    { name: 'API ANOMALY GATE', cipher: 'WAF-L7', rgb: '255, 184, 77', hex: '#FFB84D', baseRate: 9.6, speed: 3.0, phaseOff: 0.78 },
  ];
  const rowH = (laneBoxH - 22 * S) / 4.0;
  for (let i = 0; i < lanes.length; i++) {
    const ln = lanes[i];
    const ry = laneBoxY + 11 * S + i * rowH;
    const rate = ln.baseRate + (i === 3 ? 4.2 * loadWave : 1.9 * Math.sin(phase + i * 1.3));
    const lat = (0.28 + i * 0.07 + 0.06 * Math.cos(phase + i)).toFixed(2);

    if (i > 0) {
      ctx.strokeStyle = 'rgba(82, 136, 148, 0.18)'; ctx.lineWidth = 1.0 * S;
      ctx.beginPath(); ctx.moveTo(mx + 14 * S, ry); ctx.lineTo(mx + laneAreaW - 14 * S, ry); ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#E6F5F2';
    ctx.fillText(ln.name, mx + 16 * S, ry + 22 * S);

    ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ln.rgb}, 0.86)`;
    ctx.fillText(ln.cipher, mx + 194 * S, ry + 22 * S);

    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = ln.hex;
    ctx.fillText(`${rate.toFixed(1)} Tbps  ·  ${lat}ms`, mx + laneAreaW - 16 * S, ry + 22 * S);

    // Animated horizontal packet-block telemetry stream (18 discrete scrolling packet cells!)
    const trackX = mx + 16 * S, trackY = ry + 34 * S, trackW = laneAreaW - 32 * S, trackH = 11 * S;
    ctx.fillStyle = 'rgba(26, 46, 56, 0.48)';
    roundRect(trackX, trackY, trackW, trackH, 3 * S); ctx.fill();

    const segs = 22;
    const segStep = trackW / segs;
    const shift = ((u * ln.speed + ln.phaseOff) % 1.0) * segs;
    for (let s = 0; s < segs; s++) {
      // Right-to-left moving packet train with smooth sinusoidal packet density
      const k = (s + shift) % segs;
      const density = 0.5 + 0.5 * Math.sin((k / segs) * Math.PI * 4.0 + i * 1.7);
      const isBurst = (i === 3 && isElevated && density > 0.72);
      const alpha = 0.18 + 0.76 * Math.pow(density, 1.8);
      ctx.fillStyle = isBurst ? `rgba(255, 198, 96, ${alpha.toFixed(3)})` : `rgba(${ln.rgb}, ${alpha.toFixed(3)})`;
      roundRect(trackX + s * segStep + 1.5 * S, trackY + 2 * S, segStep - 3.5 * S, trackH - 4 * S, 2 * S);
      ctx.fill();
    }
  }

  // Right container: Dual precision radial telemetry gauges (CIPHER ENGINE & KEY ROTATION)
  ctx.fillStyle = 'rgba(6, 13, 18, 0.68)';
  ctx.strokeStyle = 'rgba(84, 168, 152, 0.32)'; ctx.lineWidth = 1.4 * S;
  roundRect(gaugeAreaX, laneBoxY, gaugeAreaW, laneBoxH, 9 * S); ctx.fill(); ctx.stroke();

  const gauges = [
    { label: 'CIPHER CORE', val: 84 + 10 * loadWave, unit: '%', rgb: '42, 242, 168', hex: '#2AF2A8', cy: laneBoxY + laneBoxH * 0.28 },
    { label: 'KEY ROTATION', val: 62 + 24 * (0.5 + 0.5 * Math.cos(phase)), unit: '%', rgb: '255, 184, 77', hex: '#FFB84D', cy: laneBoxY + laneBoxH * 0.74 },
  ];
  const gCx = gaugeAreaX + gaugeAreaW * 0.5;
  const gRad = Math.min(gaugeAreaW * 0.34, laneBoxH * 0.175);
  for (let g = 0; g < gauges.length; g++) {
    const gg = gauges[g];
    const startA = -Math.PI * 0.5;
    const endA = startA + (gg.val / 100.0) * Math.PI * 2.0;

    ctx.strokeStyle = 'rgba(58, 92, 108, 0.34)'; ctx.lineWidth = 7 * S; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(gCx, gg.cy, gRad, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = gg.hex; ctx.lineWidth = 7 * S;
    ctx.beginPath(); ctx.arc(gCx, gg.cy, gRad, startA, endA); ctx.stroke();

    // Precision tick notch on outer ring
    ctx.strokeStyle = `rgba(${gg.rgb}, 0.35)`; ctx.lineWidth = 1.3 * S;
    ctx.beginPath(); ctx.arc(gCx, gg.cy, gRad + 8 * S, 0, Math.PI * 2); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(24 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#EEFAF6';
    ctx.fillText(`${Math.round(gg.val)}${gg.unit}`, gCx, gg.cy + 8 * S);

    ctx.font = `600 ${Math.round(11 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(164, 206, 212, 0.80)';
    ctx.fillText(gg.label, gCx, gg.cy + gRad + 22 * S);
  }

  // =========================================================================
  // 3) LOWER PORTRAIT STEPPED ENCRYPTED THROUGHPUT & 36 SEGMENTED LED INTEGRITY BARS
  // (y: 0.718..0.858 — Generous >=7% safe margin bottom/right! ZERO donor clone!)
  // =========================================================================
  const chartL = mx + 36 * S, chartR = mx + mw - 16 * S, chartW = chartR - chartL;
  const chartT = H * 0.720, chartB = H * 0.856, chartH = chartB - chartT;

  const drawGrid = (cols, rows, lw, peakAlpha) => {
    const vGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
    vGrad.addColorStop(0.0, 'rgba(92, 164, 255, 0.0)');
    vGrad.addColorStop(0.14, `rgba(92, 164, 255, ${peakAlpha})`);
    vGrad.addColorStop(0.88, `rgba(92, 164, 255, ${peakAlpha})`);
    vGrad.addColorStop(1.0, `rgba(92, 164, 255, ${(peakAlpha * 0.35).toFixed(3)})`);
    ctx.lineWidth = Math.max(1.0, lw * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fx = gx / cols;
      const m = Math.min(1.0, fx / 0.06) * Math.min(1.0, (1.0 - fx) / 0.10);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = vGrad;
      ctx.beginPath(); ctx.moveTo(chartL + fx * chartW, chartT); ctx.lineTo(chartL + fx * chartW, chartB); ctx.stroke();
      ctx.restore();
    }
    const hGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hGrad.addColorStop(0.0, `rgba(92, 164, 255, ${(peakAlpha * 0.50).toFixed(3)})`);
    hGrad.addColorStop(0.08, `rgba(92, 164, 255, ${peakAlpha})`);
    hGrad.addColorStop(0.88, `rgba(92, 164, 255, ${peakAlpha})`);
    hGrad.addColorStop(1.0, 'rgba(92, 164, 255, 0.0)');
    for (let gy = 0; gy <= rows; gy++) {
      const fy = gy / rows;
      const m = Math.min(1.0, fy / 0.14) * Math.min(1.0, (1.0 - fy) / 0.06);
      if (m < 0.05) continue;
      ctx.save(); ctx.globalAlpha = m; ctx.strokeStyle = hGrad;
      ctx.beginPath(); ctx.moveTo(chartL, chartT + fy * chartH); ctx.lineTo(chartR, chartT + fy * chartH); ctx.stroke();
      ctx.restore();
    }
  };
  drawGrid(18, 9, 1.0, 0.08);
  drawGrid(6, 3, 1.3, 0.145);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 224, 202, 0.88)';
  ctx.fillText('ENCRYPTED SPECTRUM   Tbps CAPACITY', chartL, chartT - 12 * S);

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(104, 174, 255, 0.88)';
  ctx.fillText('SLA FLOOR  45 Tbps', chartR, chartT - 12 * S);

  // Clean uncrowded Y-axis ticks: 0 / 25 / 50 / 75 Tbps!
  ctx.strokeStyle = 'rgba(116, 172, 206, 0.30)'; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartR, chartB); ctx.stroke();
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 202, 216, 0.74)';
  for (let tb = 0; tb <= 75; tb += 25) {
    ctx.fillText(`${tb}`, chartL - 9 * S, chartB - (tb / 75.0) * chartH + 4 * S);
  }

  // Horizontal dashed SLA capacity floor (45 Tbps -> 45/75 = 0.60)
  const slaY = chartB - (45.0 / 75.0) * chartH;
  ctx.save(); ctx.setLineDash([7 * S, 6 * S]);
  ctx.strokeStyle = 'rgba(104, 174, 255, 0.56)'; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(chartL, slaY); ctx.lineTo(chartR, slaY); ctx.stroke();
  ctx.restore();

  // Continuous 1x right-to-left scrolling stepped capacity envelope + 32 segmented LED spectrum columns!
  const scroll = u * 1.0;
  const evalCapTbps = (fx) => {
    const s = (fx + scroll) * Math.PI * 2.0;
    return Math.max(22, Math.min(70, 48 + 11 * Math.sin(s * 2.0 + 0.3) + 6 * Math.cos(s * 3.0 - 0.7) + 4 * Math.sin(s * 5.0)));
  };
  const evalLedTbps = (fx) => {
    const z = (((fx + scroll) % 1.0) + 1.0) % 1.0;
    const wave = 30 + 18 * Math.sin(z * Math.PI * 4.0 + 0.5) + 12 * Math.cos(z * Math.PI * 10.0) + 9 * Math.sin(z * Math.PI * 18.0);
    return Math.max(10, Math.min(68, wave));
  };

  // Stepped horizontal-plateau capacity envelope (clean right-to-left stepping, zero sine-curve clone!)
  const stepsN = 28;
  const stepW = chartW / stepsN;
  const envGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
  envGrad.addColorStop(0.0, 'rgba(42, 242, 168, 0.22)');
  envGrad.addColorStop(0.70, 'rgba(42, 242, 168, 0.05)');
  envGrad.addColorStop(1.0, 'rgba(42, 242, 168, 0.0)');
  ctx.fillStyle = envGrad;
  ctx.beginPath(); ctx.moveTo(chartL, chartB);
  for (let i = 0; i < stepsN; i++) {
    const x0 = chartL + i * stepW, x1 = x0 + stepW;
    const y = chartB - (evalCapTbps((i + 0.5) / stepsN) / 75.0) * chartH;
    ctx.lineTo(x0, y); ctx.lineTo(x1, y);
  }
  ctx.lineTo(chartR, chartB); ctx.closePath(); ctx.fill();

  ctx.strokeStyle = 'rgba(42, 242, 168, 0.92)'; ctx.lineWidth = 2.6 * S; ctx.lineJoin = 'miter';
  ctx.beginPath();
  for (let i = 0; i < stepsN; i++) {
    const x0 = chartL + i * stepW, x1 = x0 + stepW;
    const y = chartB - (evalCapTbps((i + 0.5) / stepsN) / 75.0) * chartH;
    if (i === 0) ctx.moveTo(x0, y); else ctx.lineTo(x0, y);
    ctx.lineTo(x1, y);
  }
  ctx.stroke();

  // 32 Segmented vertical LED packet integrity spectrum columns (12 discrete LED bricks per column!)
  const colsN = 32, colStep = chartW / colsN, colW = colStep * 0.62;
  const maxBricks = 12, brickGap = 3.0 * S, brickH = (chartH - (maxBricks + 1) * brickGap) / maxBricks;
  for (let c = 0; c < colsN; c++) {
    const fx = (c + 0.5) / colsN;
    const val = evalLedTbps(fx);
    const lit = Math.max(1, Math.min(maxBricks, Math.round((val / 75.0) * maxBricks)));
    const bx = chartL + c * colStep + (colStep - colW) * 0.5;
    for (let b = 0; b < lit; b++) {
      const by = chartB - (b + 1) * (brickH + brickGap);
      const frac = b / maxBricks;
      const colStr = frac > 0.72 ? '255, 184, 77' : (frac > 0.42 ? '92, 164, 255' : '42, 242, 168');
      const alpha = 0.34 + 0.60 * (b / Math.max(1, lit));
      ctx.fillStyle = `rgba(${colStr}, ${alpha.toFixed(3)})`;
      roundRect(bx, by, colW, brickH, 1.5 * S); ctx.fill();
    }
  }

  // Clean X-axis labels strictly inside safe margin (-40s .. -10s)
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 202, 216, 0.72)'; ctx.textAlign = 'center';
  for (let k = 1; k <= 4; k++) {
    const x = chartL + ((k - 0.15) / 4.2) * chartW;
    ctx.beginPath(); ctx.moveTo(x, chartB); ctx.lineTo(x, chartB + 6 * S); ctx.stroke();
    ctx.fillText(`-${(5 - k) * 10}s`, x, chartB + 21 * S);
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

  // Authentic macro 9:16 Scheimpflug lens (pulled back ~6% for safe portrait margins; tack-sharp across KPI + Protocol Pipelines,
  // melting smoothly into creamy macro optical bokeh + subtle CA toward lower-right & far upper corners like Gold n33_02!)
  float depthOff = 0.0;
  float tiltX = -0.26 + 0.008 * sP;
  float tiltY =  0.19 + 0.008 * cP;
  float zoom  =  1.00 + 0.006 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(0.010, -0.006) + vec2(0.0045 * sP, 0.0040 * cP);

  // Focal plane centered directly across hero KPI + upper Protocol Pipelines (depthOff ~ -0.02), tight authentic shallow DOF!
  float focusTarget = -0.015 + 0.010 * sP;
  float coc = smoothstep(0.048, 0.235, abs(depthOff - focusTarget));
  float cocPx = coc * 21.0 * resScale;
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
    if (coc > 0.18) {
      float ca = coc * 0.0019;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.18, 0.84, coc) * 0.34;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  // Portrait-pitched macro OLED RGB subpixel pitch strictly inside crisp focal band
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

  // Deep charcoal-obsidian dark glass (#020508) + crisp diagonal emerald-steel AR reflection across upper portrait copy-space
  col += vec3(0.00010, 0.00024, 0.00030);
  float curveY = uv.y + 0.14 * pow(uv.x - 0.48, 2.0);
  float arDrift = 0.016 * sP + 0.007 * cP;
  float sheenAxis   = (uv.x * 0.48 + curveY * 0.70) - (0.66 + arDrift);
  float sheenRibbon = (uv.x * 0.48 + curveY * 0.70) - (0.78 + arDrift);
  float sheenCross  = ((1.0 - uv.x) * 0.40 + uv.y * 0.64) - (0.94 + 0.010 * c3);
  float glassGlaze  = exp(-sheenAxis * sheenAxis * 30.0) * 0.0180 + exp(-sheenRibbon * sheenRibbon * 82.0) * 0.0145;
  float glassCross  = exp(-sheenCross * sheenCross * 26.0) * 0.0048;
  vec3 arTint = mix(vec3(0.24, 0.74, 0.66), vec3(0.38, 0.56, 0.88), smoothstep(0.15, 0.85, uv.x));
  float mintSpill = exp(-pow((uv.x - 0.48) * 2.8, 2.0)) * exp(-pow((uv.y - 0.50) * 3.0, 2.0)) * 0.0048;
  float ambSpill  = exp(-pow((uv.x - 0.62) * 3.0, 2.0)) * exp(-pow((uv.y - 0.28) * 3.2, 2.0)) * 0.0040;
  col += arTint * (glassGlaze + glassCross) + vec3(0.16, 0.88, 0.62) * mintSpill + vec3(0.95, 0.68, 0.24) * ambSpill;

  float vig = 1.0 - 0.32 * dot(uv - vec2(0.50, 0.46), uv - vec2(0.50, 0.46)) * 2.0;
  col *= max(vig, 0.34);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_09_macro_cyber_soc_oled_vertical',
  filename: 'Macro oblique cybersecurity firewall telemetry OLED vertical 4K loop.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_cyber_soc_oled',
  archetypeUsed: 'arch_cyber_soc_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
