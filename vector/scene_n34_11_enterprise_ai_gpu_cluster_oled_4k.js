import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 Production Scene n34_11 (c34_rep_03 — NonAI_034_drop6, Odd-Slot Final Backfill Video #11/11!)
// Macro oblique Enterprise AI GPU cluster tensor telemetry OLED 4K loop
// Native 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s, SSIM == 1.0) | Dark Mode | Cat 16 Technology
// Archetype: arch_cyber_soc_oled | Donor: v9_donor_cyber_soc_oled (6/6 axes mutated!)
// Anti-Similarity 6/6 Axes Changed vs Donor v9_donor_cyber_soc_oled & vs n33_09:
//   1. layout_silhouette: Mirrored 2-column architecture — Hero 8x4 Tensor Core Node Cluster Array (32 nodes T01-T32) +
//      KPIs on FOREGROUND RIGHT, Inference Throughput/Latency curves + 4 Optical Fabric Links LOWER-LEFT, spotless copy-space UPPER-LEFT.
//   2. optical_angle: Opposite positive-yaw macro perspective (tiltY=+0.21, tiltX=+0.08) anchoring razor-sharp Scheimpflug
//      focus across the ENTIRE Foreground Right AI Cluster Panel while receding left curves melt into creamy optical bokeh.
//   3. widget_architecture: 8x4 Tensor Compute Node Thermal/Utilization Grid (T01..T32 with live % load bars & hot-node thermal
//      reticles) + Dual Token Throughput / P99 Latency Splines + 4x 800G Optical Fabric Interconnect Bars (ZERO vendor trademarks!).
//   4. palette_atmosphere: Deep obsidian-ultraviolet AR glass (#05040D) with Electric Violet-Indigo (#8E6EFF), Ice-Cyan (#38E8FF),
//      and Warm Thermal Amber (#FFB443) peak load accents (distinct from cobalt/crimson SOC donor & emerald/azure ESG).
//   5. commercial_subject: Enterprise AI inference GPU cluster, tensor core utilization, token throughput & optical fabric telemetry.
//   6. motion_kinematics: Non-4x wave propagation across 32 compute nodes (1x/2x/3x) + 3-cycle continuous scrolling inference splines.
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // Native 3840x2160 -> S = 2.0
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

  // Live Enterprise AI Inference Curve (3 cycles/10s -> exact SSIM=1.0, 4 distinct states!)
  // Right-edge endpoint evalTokNorm(1.0) locks 100% directly to CLUSTER THROUGHPUT KPI on 50K..200K Y-axis!
  const evalTokNorm = (t) => {
    const a = t * Math.PI * 4.0 + phase * 3.0;
    return clamp01(0.62 + 0.17 * Math.sin(a + 0.55) + 0.10 * Math.cos(a * 1.5 - phase + 0.25) + 0.05 * Math.sin(a * 2.0 + 1.1));
  };
  const evalDecodeNorm = (t) => {
    const a = t * Math.PI * 4.0 + phase * 3.0;
    return clamp01(0.34 + 0.11 * Math.cos(a - 0.65) + 0.05 * Math.sin(a * 2.0 + phase));
  };

  // Exact reconciled CLUSTER THROUGHPUT (50K..200K axis => 50 + norm*150), P99 LATENCY & global cluster load swing!
  const liveTokNorm = evalTokNorm(1.0);
  const tokPerSec   = 50.0 + liveTokNorm * 150.0;
  const loadSwing   = (liveTokNorm - 0.62); // dynamic +/- ~0.24 global load breathing synced across ALL telemetry!
  const p99Ms       = Math.max(11.2, 18.2 - loadSwing * 14.5 + 0.8 * Math.cos(phase * 2.0));
  const isBurst     = tokPerSec > 152.0;

  // Compute 32 individual tensor node utilizations (8 cols x 4 rows):
  //   - Exact 4-quadrant phase balance keeps 4-6 bright amber hotspots rotating smoothly across ALL 4 frames (parityP95 < 5%)
  //   - Coupled global loadSwing moves header UTIL % (72%..84%) and temp (61°C..68°C) in lockstep with throughput & kW!
  const nodeUtil = [];
  let utilSum = 0;
  for (let idx = 0; idx < 32; idx++) {
    const col = idx % 8, row = Math.floor(idx / 8);
    const waveA = Math.sin(phase + col * (Math.PI * 0.25) - row * (Math.PI * 0.5));
    const waveB = Math.cos(phase * 2.0 - col * (Math.PI * 0.5) + row * 1.15);
    const waveC = Math.sin(phase * 3.0 + col * 0.785 + row * 1.571);
    const val = clamp01(0.77 + loadSwing * 0.28 + 0.125 * waveA + 0.060 * waveB + 0.042 * waveC);
    nodeUtil.push(val);
    utilSum += val;
  }
  const avgUtilPct = (utilSum / 32.0) * 100.0;
  const avgTempC   = 60.5 + (avgUtilPct - 70.0) * 0.58;

  // =========================================================================
  // 1) LOWER-LEFT RECEDING INFERENCE THROUGHPUT CURVES + 4 FABRIC LINKS
  // Upper-Left (x: 0.04..0.52, y: 0.05..0.41) stays 100% spotless deep obsidian-ultraviolet copy-space!
  // =========================================================================
  const chartL = W * 0.066, chartR = W * 0.494, chartW = chartR - chartL;
  const chartT = H * 0.452, chartB = H * 0.706, chartH = chartB - chartT;

  ctx.lineWidth = 1.1 * S;
  for (let gx = 0; gx <= 10; gx++) {
    const x = chartL + (gx / 10) * chartW;
    const g = ctx.createLinearGradient(0, chartT, 0, chartB);
    g.addColorStop(0.0, 'rgba(142, 110, 255, 0.0)');
    g.addColorStop(0.18, 'rgba(142, 110, 255, 0.10)');
    g.addColorStop(0.88, 'rgba(142, 110, 255, 0.10)');
    g.addColorStop(1.0, 'rgba(142, 110, 255, 0.03)');
    ctx.strokeStyle = g;
    ctx.beginPath(); ctx.moveTo(x, chartT); ctx.lineTo(x, chartB); ctx.stroke();
  }
  const yLbls = ['200K', '150K', '100K', '50K'];
  ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
  for (let gy = 0; gy <= 3; gy++) {
    const y = chartT + (gy / 3) * chartH;
    ctx.strokeStyle = gy === 3 ? 'rgba(164, 140, 255, 0.34)' : 'rgba(142, 110, 255, 0.12)';
    ctx.beginPath(); ctx.moveTo(chartL, y); ctx.lineTo(chartR, y); ctx.stroke();
    // Generous 24px gap right of glowing endpoint dots so 150K/100K NEVER collide with live markers!
    ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(176, 166, 232, 0.78)';
    ctx.fillText(yLbls[gy], chartR + 22 * S, y + 4 * S);
  }

  // Right-aligned near-focal-plane chart header & matching TOK/S legend (both curves validly share 50K-200K axis!)
  ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(214, 206, 255, 0.92)';
  ctx.fillText('INFERENCE THROUGHPUT  //  TOK/S', chartR, chartT - 28 * S);

  const legItems = [
    { lbl: 'CLUSTER TOK/S', hex: '#8E6EFF' },
    { lbl: 'DECODE TOK/S',  hex: '#38E8FF' },
  ];
  let legX = chartR;
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  for (let i = legItems.length - 1; i >= 0; i--) {
    const it = legItems[i];
    const tw = ctx.measureText(it.lbl).width;
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(186, 182, 238, 0.86)';
    ctx.fillText(it.lbl, legX, chartT - 10 * S);
    ctx.fillStyle = it.hex;
    ctx.beginPath(); ctx.arc(legX - tw - 10 * S, chartT - 14 * S, 4 * S, 0, Math.PI * 2); ctx.fill();
    legX -= tw + 30 * S;
  }

  // Translucent ultraviolet area beneath Token Throughput curve
  const areaG = ctx.createLinearGradient(0, chartT, 0, chartB);
  areaG.addColorStop(0.0, 'rgba(142, 110, 255, 0.30)');
  areaG.addColorStop(0.65, 'rgba(142, 110, 255, 0.10)');
  areaG.addColorStop(1.0, 'rgba(142, 110, 255, 0.01)');
  ctx.fillStyle = areaG;
  ctx.beginPath();
  ctx.moveTo(chartL, chartB);
  for (let i = 0; i <= 180; i++) {
    const ti = i / 180;
    ctx.lineTo(chartL + ti * chartW, chartB - evalTokNorm(ti) * chartH);
  }
  ctx.lineTo(chartR, chartB);
  ctx.closePath();
  ctx.fill();

  // Subtle vertical batch-dispatch micro-bars inside lower chart band
  const nBars = 36, bStep = chartW / nBars;
  const shiftB = u * 3.0 * nBars, fracB = shiftB - Math.floor(shiftB);
  for (let bi = 0; bi <= nBars; bi++) {
    const bx = chartL + (bi - fracB) * bStep;
    if (bx < chartL + 6 * S || bx > chartR - 6 * S) continue;
    const tn = (bx - chartL) / chartW;
    const val = evalTokNorm(tn);
    const bh = val * chartH * 0.24;
    ctx.fillStyle = val > 0.78 ? 'rgba(255, 180, 67, 0.42)' : 'rgba(142, 110, 255, 0.24)';
    ctx.fillRect(bx - bStep * 0.26, chartB - bh, bStep * 0.52, bh);
  }

  // Main Violet Throughput Spline + Ice-Cyan P99 Latency Spline
  const strokeSpline = (fn, colHex, coreHex, w) => {
    ctx.strokeStyle = colHex; ctx.lineWidth = w * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const ti = i / 180;
      const x = chartL + ti * chartW, y = chartB - fn(ti) * chartH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = coreHex; ctx.lineWidth = 1.1 * S; ctx.stroke();
  };
  strokeSpline(evalTokNorm, '#9B7CFF', 'rgba(232, 224, 255, 0.55)', 3.2);
  strokeSpline(evalDecodeNorm, '#38E8FF', 'rgba(218, 250, 255, 0.48)', 2.4);

  // Live rightmost glowing pulse endpoints synced 1:1 with CLUSTER THROUGHPUT & DECODE TOK/S (22px clear of Y-axis labels!)
  for (const ep of [
    { v: evalTokNorm(1.0),    rgb: '155, 124, 255' },
    { v: evalDecodeNorm(1.0), rgb: '56, 232, 255' },
  ]) {
    const ey = chartB - ep.v * chartH;
    const eg = ctx.createRadialGradient(chartR, ey, 1 * S, chartR, ey, 13 * S);
    eg.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    eg.addColorStop(0.35, `rgba(${ep.rgb}, 0.92)`);
    eg.addColorStop(1.0, `rgba(${ep.rgb}, 0.0)`);
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(chartR, ey, 13 * S, 0, Math.PI * 2); ctx.fill();
  }

  // Lower-Left 4x 800G Optical Interconnect Fabric Links (y: 0.742..0.880)
  const fabT = H * 0.746;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 196, 248, 0.88)';
  ctx.fillText('OPTICAL FABRIC INTERCONNECT', chartL, fabT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#38E8FF';
  ctx.fillText('800G RDMA MESH', chartR, fabT);

  const fabrics = [
    { name: 'FABRIC-A  //  RING 0', gbps: 684 + 54 * Math.sin(phase + 0.3), rgb: '142, 110, 255', hex: '#A488FF' },
    { name: 'FABRIC-B  //  RING 1', gbps: 642 + 62 * Math.cos(phase - 0.5), rgb: '56, 232, 255',  hex: '#4CEBFF' },
    { name: 'FABRIC-C  //  ALLREDUCE', gbps: 712 + 48 * Math.sin(phase * 2.0 + 0.8), rgb: '255, 180, 67', hex: '#FFC05C' },
    { name: 'FABRIC-D  //  KV CACHE', gbps: 590 + 58 * Math.cos(phase * 2.0 - 0.4), rgb: '92, 182, 255', hex: '#7AC2FF' },
  ];
  for (let i = 0; i < 4; i++) {
    const f = fabrics[i];
    const fy = fabT + 26 * S + i * 36 * S;
    ctx.textAlign = 'left';
    ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(216, 214, 248, 0.84)';
    ctx.fillText(f.name, chartL, fy);
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = f.hex;
    ctx.fillText(`${Math.round(f.gbps)} Gbps`, chartR, fy);

    const bY = fy + 7 * S, bH = 5.5 * S;
    ctx.fillStyle = 'rgba(92, 86, 152, 0.24)';
    roundRect(chartL, bY, chartW, bH, 2.5 * S); ctx.fill();
    const bw = chartW * clamp01(f.gbps / 800.0);
    const fg = ctx.createLinearGradient(chartL, 0, chartL + bw, 0);
    fg.addColorStop(0.0, `rgba(${f.rgb}, 0.42)`);
    fg.addColorStop(1.0, `rgba(${f.rgb}, 0.96)`);
    ctx.fillStyle = fg;
    roundRect(chartL, bY, bw, bH, 2.5 * S); ctx.fill();
  }

  // =========================================================================
  // 2) FOREGROUND RIGHT HERO AI GPU CLUSTER BAY (TACK-SHARP FOCAL PLANE!)
  // =========================================================================
  const rx = W * 0.568, rw = W * 0.302;

  const divX = rx - 22 * S;
  const divG = ctx.createLinearGradient(0, H * 0.13, 0, H * 0.89);
  divG.addColorStop(0.0, 'rgba(142, 110, 255, 0.0)');
  divG.addColorStop(0.14, 'rgba(142, 110, 255, 0.32)');
  divG.addColorStop(0.86, 'rgba(142, 110, 255, 0.32)');
  divG.addColorStop(1.0, 'rgba(142, 110, 255, 0.0)');
  ctx.strokeStyle = divG; ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(divX, H * 0.13); ctx.lineTo(divX, H * 0.89); ctx.stroke();

  // Header + Dynamic Compute Mode Pill (100% tack-sharp inside generous margin!)
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 192, 255, 0.92)';
  ctx.fillText('AI TENSOR CLUSTER  //  POD-08', rx, H * 0.160);

  const badgeTxt = isBurst ? 'PEAK COMPUTE' : 'FP8 OPTIMAL';
  ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
  const pillW = ctx.measureText(badgeTxt).width + 24 * S, pillH = 25 * S;
  const pillX = rx + rw - pillW, pillY = H * 0.141;
  const pRgb = isBurst ? '255, 180, 67' : '56, 232, 255';
  ctx.fillStyle = `rgba(${pRgb}, 0.14)`;
  ctx.strokeStyle = `rgba(${pRgb}, 0.88)`; ctx.lineWidth = 1.5 * S;
  roundRect(pillX, pillY, pillW, pillH, 5 * S); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = isBurst ? '#FFC466' : '#58EEFF';
  ctx.fillText(badgeTxt, pillX + pillW * 0.5, pillY + 17.5 * S);

  // KPI Header Row: THROUGHPUT | P99 LATENCY
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(176, 174, 224, 0.80)';
  ctx.fillText('CLUSTER THROUGHPUT', rx, H * 0.214);
  ctx.fillText('P99 LATENCY', rx + rw * 0.60, H * 0.214);

  ctx.font = `600 ${Math.round(48 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F4F2FF';
  const tStr = tokPerSec.toFixed(1);
  ctx.fillText(tStr, rx, H * 0.279);
  const tW = ctx.measureText(tStr).width;
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#9E80FF';
  ctx.fillText('K/s', rx + tW + 6 * S, H * 0.279);

  ctx.font = `600 ${Math.round(44 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#38E8FF';
  const lStr = p99Ms.toFixed(1);
  ctx.fillText(lStr, rx + rw * 0.60, H * 0.278);
  const lW = ctx.measureText(lStr).width;
  ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 234, 248, 0.82)';
  ctx.fillText('ms', rx + rw * 0.60 + lW + 5 * S, H * 0.278);

  // =========================================================================
  // 3) HERO 8x4 TENSOR CORE COMPUTE NODE ARRAY (T01..T32) — THERMAL & UTILIZATION MATRIX
  // =========================================================================
  const matLblY = H * 0.326;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(196, 188, 250, 0.90)';
  ctx.fillText('TENSOR NODE MATRIX   T01-T32', rx, matLblY);
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#A88EFF';
  ctx.fillText(`${avgUtilPct.toFixed(1)}% UTIL   ${avgTempC.toFixed(1)}\u00B0C`, rx + rw, matLblY);

  const gridT = H * 0.342, gridH = H * 0.362;
  const cols = 8, rows = 4, gGap = 8 * S;
  const cellW = (rw - gGap * (cols - 1)) / cols;
  const cellH = (gridH - gGap * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const util = nodeUtil[idx];
      const cx = rx + c * (cellW + gGap);
      const cy = gridT + r * (cellH + gGap);
      const isHot = util > 0.905;
      const isHigh = util > 0.815;
      const rgb = isHot ? '255, 180, 67' : (isHigh ? '56, 232, 255' : '142, 110, 255');
      const hex = isHot ? '#FFC466' : (isHigh ? '#4EEBFF' : '#A488FF');

      ctx.fillStyle = `rgba(${rgb}, ${(0.06 + 0.16 * clamp01((util - 0.55) / 0.45)).toFixed(3)})`;
      ctx.strokeStyle = `rgba(${rgb}, ${(isHot ? 0.92 : 0.42).toFixed(3)})`;
      ctx.lineWidth = (isHot ? 1.6 : 1.1) * S;
      roundRect(cx, cy, cellW, cellH, 5 * S); ctx.fill(); ctx.stroke();

      // Crisp Node ID (01..32) + live % readout + bottom load bar
      ctx.textAlign = 'left';
      ctx.font = `600 ${Math.round(10.5 * S)}px StudioMontserrat`;
      ctx.fillStyle = isHot ? '#FFE4B0' : 'rgba(206, 206, 244, 0.84)';
      ctx.fillText(`T${String(idx + 1).padStart(2, '0')}`, cx + 6 * S, cy + 16 * S);

      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(16 * S)}px StudioMontserrat`;
      ctx.fillStyle = hex;
      ctx.fillText(`${Math.round(util * 100)}`, cx + cellW * 0.5, cy + cellH * 0.58);

      const lbX = cx + 6 * S, lbW = cellW - 12 * S, lbY = cy + cellH - 13 * S, lbH = 5.5 * S;
      ctx.fillStyle = 'rgba(48, 44, 88, 0.50)';
      roundRect(lbX, lbY, lbW, lbH, 2 * S); ctx.fill();
      ctx.fillStyle = hex;
      roundRect(lbX, lbY, lbW * util, lbH, 2 * S); ctx.fill();
    }
  }

  // =========================================================================
  // 4) LOWER-RIGHT TELEMETRY SUMMARY STRIP (HBM MEMORY | PRECISION | LIQUID COOLING)
  // =========================================================================
  const sumT = H * 0.736;
  ctx.fillStyle = 'rgba(12, 10, 28, 0.68)';
  ctx.strokeStyle = 'rgba(142, 110, 255, 0.28)'; ctx.lineWidth = 1.3 * S;
  roundRect(rx, sumT, rw, H * 0.144, 9 * S); ctx.fill(); ctx.stroke();

  const hbmPctVal = 84.2 + loadSwing * 22.0 + 2.4 * Math.sin(phase - 0.4);
  const hbmTbSec  = ((hbmPctVal / 100.0) * 3.84).toFixed(2);
  const pflops    = (12.8 + loadSwing * 8.2).toFixed(2);
  const pwrKw     = (38.4 + loadSwing * 16.5).toFixed(1);
  const cards = [
    { lbl: 'HBM3E BANDWIDTH', val: `${hbmPctVal.toFixed(1)}%`, sub: `${hbmTbSec} TB/s`, col: '#A488FF' },
    { lbl: 'TENSOR COMPUTE',  val: `${pflops}`,                sub: 'FP8 PFLOPS',       col: '#38E8FF' },
    { lbl: 'RACK LIQUID PWR', val: `${pwrKw}`,                 sub: 'kW DRAW',          col: '#FFC466' },
  ];
  const cStep = rw / 3;
  for (let i = 0; i < 3; i++) {
    const cx = rx + 18 * S + i * cStep;
    if (i > 0) {
      ctx.strokeStyle = 'rgba(142, 110, 255, 0.20)'; ctx.lineWidth = 1.1 * S;
      ctx.beginPath(); ctx.moveTo(rx + i * cStep, sumT + 18 * S); ctx.lineTo(rx + i * cStep, sumT + H * 0.144 - 18 * S); ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.font = `500 ${Math.round(10.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(176, 174, 224, 0.76)';
    ctx.fillText(cards[i].lbl, cx, sumT + 34 * S);
    ctx.font = `600 ${Math.round(30 * S)}px StudioMontserrat`;
    ctx.fillStyle = cards[i].col;
    ctx.fillText(cards[i].val, cx, sumT + 74 * S);
    ctx.font = `500 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(196, 200, 236, 0.74)';
    ctx.fillText(cards[i].sub, cx, sumT + 100 * S);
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

  // Positive-yaw macro perspective (tiltY=+0.21 makes FOREGROUND RIGHT closest & LEFT chart recede away!)
  // Gentle pitch (tiltX=+0.08) keeps ENTIRE Right Tensor Cluster Panel 100% tack-sharp!
  float depthOff = 0.0;
  float tiltX =  0.08 + 0.009 * sP;
  float tiltY =  0.21 + 0.011 * cP;
  float zoom  =  1.05 + 0.008 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(-0.022, -0.004) + vec2(0.0055 * sP, 0.0045 * cP);

  // Tack-sharp Scheimpflug focus anchored squarely on Foreground Right Panel; ~25% gentler far-left CoC
  // keeps OPTICAL FABRIC INTERCONNECT labels smoothly shallow-DOF yet cleanly legible (zero blur ghosting)!
  float focusTarget = 0.080 + 0.008 * sP;
  float coc = smoothstep(0.080, 0.315, abs(depthOff - focusTarget));
  float cocPx = coc * 9.0 * (uRes.x / 3840.0);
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

  // Deep obsidian-ultraviolet AR glass (#05040D) with diagonal studio glaze over Upper-Left copy-space
  col += vec3(0.00022, 0.00016, 0.00046);
  float curveY = uv.y + 0.14 * pow(uv.x - 0.58, 2.0);
  float arDrift = 0.015 * sP + 0.007 * cP;
  float sheenAxis   = ((1.0 - uv.x) * 0.62 + curveY * 0.58) - (0.74 + arDrift);
  float sheenRibbon = ((1.0 - uv.x) * 0.62 + curveY * 0.58) - (0.86 + arDrift);
  float sheenCross  = (uv.x * 0.44 + uv.y * 0.60) - (0.94 + 0.011 * c3);
  float glassGlaze  = exp(-sheenAxis * sheenAxis * 26.0) * 0.0195 + exp(-sheenRibbon * sheenRibbon * 74.0) * 0.0145;
  float glassCross  = exp(-sheenCross * sheenCross * 22.0) * 0.0058;
  vec3 arTint = mix(vec3(0.48, 0.42, 0.78), vec3(0.36, 0.62, 0.76), smoothstep(0.18, 0.85, uv.x));
  float gpuSpill = exp(-pow((uv.x - 0.74) * 3.0, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0046;
  float infSpill = exp(-pow((uv.x - 0.32) * 2.8, 2.0)) * exp(-pow((uv.y - 0.24) * 2.6, 2.0)) * 0.0044;
  col += arTint * (glassGlaze + glassCross) + vec3(0.56, 0.40, 0.98) * gpuSpill + vec3(0.22, 0.78, 0.96) * infSpill;

  float vig = 1.0 - 0.34 * dot(uv - vec2(0.52, 0.48), uv - vec2(0.52, 0.48)) * 2.00;
  col *= max(vig, 0.34);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_11',
  filename: 'Macro oblique Enterprise AI GPU cluster tensor telemetry OLED 4K loop.mp4',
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
