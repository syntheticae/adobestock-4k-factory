import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 R&D Gold Donor #2 — arch_energy_grid_oled (clean_energy_esg, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Right-tilted macro cinema perspective (tiltX=-0.15, tiltY=+0.29): crisp 4K focal plane across lower-center renewable
// dispatch curves & right 4x6 BESS battery energy storage rack, leaving spotless ~54% UPPER-LEFT dark-slate copy space.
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
  // 1) LOWER-LEFT & CENTER SMART GRID RENEWABLE DISPATCH CURVE BAY
  // Upper-left (x: 0.0..0.60, y: 0.0..0.41) remains 100% open slate-obsidian copy space!
  // =========================================================================
  const chartL = W * 0.044;
  const chartR = W * 0.594;
  const chartW = chartR - chartL;
  const chartT = H * 0.445;
  const chartB = H * 0.862;
  const chartH = chartB - chartT;

  const drawGrid = (cols, rows, lw, peakAlpha) => {
    const vGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
    vGrad.addColorStop(0.0, 'rgba(64, 198, 152, 0.0)');
    vGrad.addColorStop(0.14, `rgba(64, 198, 152, ${peakAlpha})`);
    vGrad.addColorStop(0.88, `rgba(64, 198, 152, ${peakAlpha})`);
    vGrad.addColorStop(1.0, `rgba(64, 198, 152, ${(peakAlpha * 0.35).toFixed(3)})`);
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
    hGrad.addColorStop(0.0, 'rgba(64, 198, 152, 0.0)');
    hGrad.addColorStop(0.14, `rgba(64, 198, 152, ${peakAlpha})`);
    hGrad.addColorStop(0.92, `rgba(64, 198, 152, ${peakAlpha})`);
    hGrad.addColorStop(1.0, `rgba(64, 198, 152, ${(peakAlpha * 0.45).toFixed(3)})`);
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
  drawGrid(8, 4, 1.35, 0.155);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(130, 236, 194, 0.84)';
  ctx.fillText('GRID DISPATCH   MW GENERATION vs STORAGE', chartL + 16 * S, chartT - 12 * S);

  ctx.strokeStyle = 'rgba(104, 212, 174, 0.30)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartR, chartB); ctx.stroke();

  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 214, 192, 0.68)';
  ctx.textAlign = 'center';
  for (let hr = 3; hr <= 24; hr += 3) {
    const x = chartL + (hr / 24.0) * chartW;
    ctx.beginPath(); ctx.moveTo(x, chartB); ctx.lineTo(x, chartB + 6 * S); ctx.stroke();
    ctx.fillText(`${hr < 10 ? '0' + hr : hr}:00`, x, chartB + 22 * S);
  }

  // Net-Zero dispatch target line (85% -> yFrac = 0.72)
  const targetY = chartB - 0.72 * chartH;
  ctx.save();
  ctx.setLineDash([8 * S, 6 * S]);
  ctx.strokeStyle = 'rgba(255, 198, 72, 0.56)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath(); ctx.moveTo(chartL + 8 * S, targetY); ctx.lineTo(chartR, targetY); ctx.stroke();
  ctx.restore();
  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 214, 118, 0.88)';
  ctx.fillText('NET-ZERO TARGET  85%', chartR - 6 * S, targetY - 7 * S);

  // 3 continuous telemetry sweeps per 10s (f0=0.16, f60=0.91, f120=0.66, f180=0.41 -> zero T/2 repeat!)
  const sweepTotal = u * 3.0 + 0.16;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;
  const cursorX = chartL + sweepU * chartW;

  const gridChannels = [
    { name: 'SOLAR PV', unit: 'MW', rgb: '255, 196, 70', coreRgb: '255, 240, 194', hex: '#FFC446', baseVal: 412, epShift: [0.0, 0.04, -0.03] },
    { name: 'WIND + HYDRO', unit: 'MW', rgb: '38, 240, 158', coreRgb: '198, 255, 228', hex: '#26F09E', baseVal: 328, epShift: [0.0, -0.03, 0.04] },
    { name: 'BESS BUFFER', unit: 'MWh', rgb: '76, 226, 255', coreRgb: '208, 248, 255', hex: '#4CE2FF', baseVal: 186, epShift: [0.0, 0.03, -0.02] },
  ];

  const evalCurve = (idx, t, ep) => {
    const sh = gridChannels[idx].epShift[ep];
    if (idx === 0) {
      // Smooth diurnal solar generation bell peaking at midday with realistic cloud modulation
      const bell = Math.exp(-Math.pow((t - 0.56) / 0.24, 2));
      return clamp01(0.08 + (0.76 + sh) * bell + 0.035 * Math.sin(t * Math.PI * 6.0 + ep * 1.4) * bell);
    }
    if (idx === 1) {
      // Steady high-capacity wind + hydro baseload rising strongly in evening hours
      return clamp01(0.34 + 0.22 * Math.sin(t * Math.PI * 2.0 - 0.9) + 0.08 * Math.cos(t * Math.PI * 4.0 + ep) + 0.16 * smoothstep(0.55, 0.95, t) + sh);
    }
    // BESS battery dispatch smoothing curve (charges midday, discharges peak evening)
    return clamp01(0.24 + 0.14 * Math.cos(t * Math.PI * 2.0 - 0.4) + 0.18 * smoothstep(0.62, 0.96, t) + 0.04 * Math.sin(t * Math.PI * 6.0 + ep * 1.7) + sh);
  };

  const curGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
  curGrad.addColorStop(0.0, 'rgba(116, 246, 198, 0.0)');
  curGrad.addColorStop(0.18, 'rgba(116, 246, 198, 0.24)');
  curGrad.addColorStop(0.85, 'rgba(116, 246, 198, 0.24)');
  curGrad.addColorStop(1.0, 'rgba(116, 246, 198, 0.04)');
  ctx.strokeStyle = curGrad;
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath(); ctx.moveTo(cursorX, chartT); ctx.lineTo(cursorX, chartB); ctx.stroke();

  const N = 720, gapFrac = 0.046;
  for (let c = 0; c < gridChannels.length; c++) {
    const ch = gridChannels[c];
    const drawSpan = (tStart, tEnd, ep) => {
      if (tEnd <= tStart + 1e-4) return;
      const x0 = chartL + tStart * chartW, x1 = chartL + tEnd * chartW;
      const segs = Math.max(16, Math.round((tEnd - tStart) * N));
      const areaG = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= 12; k++) {
        const frac = k / 12, tVal = tStart + frac * (tEnd - tStart);
        let d = sweepU - tVal; if (d < 0) d += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - d / (1.0 - gapFrac)), 1.6);
        const feather = smoothstep(0.0, 0.09, frac) * smoothstep(0.0, 0.05, 1.0 - frac);
        areaG.addColorStop(frac, `rgba(${ch.rgb}, ${((0.014 + 0.092 * persist) * feather).toFixed(4)})`);
      }
      ctx.fillStyle = areaG;
      ctx.beginPath(); ctx.moveTo(x0, chartB);
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        ctx.lineTo(chartL + ti * chartW, chartB - evalCurve(c, ti, ep) * chartH);
      }
      ctx.lineTo(x1, chartB); ctx.closePath(); ctx.fill();

      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= 14; k++) {
        const frac = k / 14, tVal = tStart + frac * (tEnd - tStart);
        let d = sweepU - tVal; if (d < 0) d += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - d / (1.0 - gapFrac)), 1.25);
        const leftFade = Math.min(1.0, tVal / 0.06);
        g.addColorStop(frac, `rgba(${ch.rgb}, ${((0.34 + 0.66 * persist) * (0.35 + 0.65 * leftFade)).toFixed(3)})`);
      }
      ctx.strokeStyle = g; ctx.lineWidth = 3.6 * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW, yi = chartB - evalCurve(c, ti, ep) * chartH;
        if (i === 0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
      }
      ctx.stroke();

      const gCore = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= 14; k++) {
        const frac = k / 14, tVal = tStart + frac * (tEnd - tStart);
        let d = sweepU - tVal; if (d < 0) d += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - d / (1.0 - gapFrac)), 2.2);
        gCore.addColorStop(frac, `rgba(${ch.coreRgb}, ${(0.62 * persist).toFixed(3)})`);
      }
      ctx.strokeStyle = gCore; ctx.lineWidth = 1.35 * S; ctx.stroke();
    };
    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) { drawSpan(0.0, sweepU, currEpoch); drawSpan(eraseEnd, 1.0, prevEpoch); }
    else { drawSpan(eraseEnd - 1.0, sweepU, currEpoch); }

    const cy = chartB - evalCurve(c, sweepU, currEpoch) * chartH;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.6 * S, cursorX, cy, 15 * S);
    grd.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grd.addColorStop(0.24, `rgba(${ch.rgb}, 0.95)`);
    grd.addColorStop(0.56, `rgba(${ch.rgb}, 0.32)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cursorX, cy, 15 * S, 0, Math.PI * 2); ctx.fill();
  }
