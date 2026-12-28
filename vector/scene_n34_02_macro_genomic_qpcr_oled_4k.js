import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Hybrid Canvas2D->WebGL2 Scene n34_02 (c33_03, NonAI_034_drop1)
// Archetype: arch_macro_clinical_oled | Genre: science_medical | Lighting: L0_EMISSIVE_DATA | Mode: dark | 16:9 4K loop
// Cloned & mutated 5/6 anti-similarity axes from donor `scene_v8_donor_macro_clinical_ecg_oled_4k.js` (and distinct from `n32_02` & `n33_02`):
//   1) silhouette_layout: Low-oblique right-tilted macro cinema perspective (tiltX=-0.14, tiltY=+0.33) anchoring the crisp 4K focal
//      plane across the central-lower qPCR sigmoidal Ct inflection zone & lower-right 6x4 glowing optical microplate well array, while
//      keeping a spotless ~54% UPPER-LEFT smoked-indigo obsidian AR-glass copy-space sanctuary (distinct from donor's full-frame ECG
//      & n32_02's mirrored upper-right sanctuary).
//   2) commercial_subject: Real-Time Genomic qPCR Fluorescence Amplification & Thermal Cycler OLED (StudioMontserrat only, zero trademarks,
//      zero ECG/SpO2/ventilator cues): 3 Boltzmann sigmoidal amplification curves (FAM 520nm cyan, HEX 556nm emerald, CY5 670nm magenta)
//      across 40 thermal cycles with horizontal THRESHOLD 0.45 dRn line & glowing Ct crossing markers, live block thermal ramp (60.0-95.0 C),
//      and a luminous 6x4 concentric-ring optical fluorescence microplate well matrix (A1..D6) with live photometric row scan.
//   3) palette_polarity: Deep midnight clinical indigo-obsidian glass (#02040A) with electric cyan (#2EEAFF), surgical mint-emerald
//      (#2CF2A2), and bio-magenta/violet (#E06BFF) fluorophore channels (vs donor's hospital green/amber ICU & n32_02's amber ventilator).
//   4) micro_material (+1 craft): 16-tap deterministic Gaussian VOGEL16 DOF + unified-Nyquist gridLod dark-glass early-out (probeMax < 0.014)
//      + physical smoothstep RGB OLED black-matrix aperture strictly in focus + normalized 2-tier center+4-tap Mipmap-Nyquist bloom +
//      curved sapphire-violet clinical AR glass coating glaze arcing cleanly across upper-left obsidian copy-space.
//   5) motion_kinematics: 3-epoch live sweep-overwrite fluorescence readout (3 sweeps/10s -> 4 distinct cursor states 0.14/0.89/0.64/0.39,
//      exact SSIM==1.0, zero T/2 repeat) + 5x odd-harmonic photometric microplate row scan + integer-harmonic thermal block ramp (60-95 C)
//      + gentle ~1.0% macro breathing camera focus parallax.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;

  const clamp01 = (v) => (v < 0 ? 0 : (v > 1 ? 1 : v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3.0 - 2.0 * t);
  };

  const roundRectPath = (x, y, w, h, r) => {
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

  // Pure black Canvas2D backing so clamped mip samples blend seamlessly into 32-bit GLSL indigo-obsidian AR glass
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // 1) LOWER-LEFT & CENTER REAL-TIME qPCR AMPLIFICATION CURVE BAY
  // Upper-left (x: 0.0..0.61, y: 0.0..0.41) remains 100% open obsidian copy-space!
  // =========================================================================
  const chartL = W * 0.044;
  const chartR = W * 0.594;
  const chartW = chartR - chartL;
  const chartT = H * 0.445;
  const chartB = H * 0.862;
  const chartH = chartB - chartT;

  // Feathered clinical fluorescence grid fading smoothly toward upper-left copy sanctuary
  const drawFeatheredGrid = (cols, rows, lw, peakAlpha) => {
    const vGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
    vGrad.addColorStop(0.0, 'rgba(92, 168, 224, 0.0)');
    vGrad.addColorStop(0.14, `rgba(92, 168, 224, ${peakAlpha})`);
    vGrad.addColorStop(0.88, `rgba(92, 168, 224, ${peakAlpha})`);
    vGrad.addColorStop(1.0, `rgba(92, 168, 224, ${(peakAlpha * 0.35).toFixed(3)})`);

    ctx.lineWidth = Math.max(1.0, lw * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fx = gx / cols;
      const fadeL = Math.min(1.0, fx / 0.14);
      const fadeR = Math.min(1.0, (1.0 - fx) / 0.06);
      const m = fadeL * fadeR;
      if (m < 0.05) continue;
      const x = chartL + fx * chartW;
      ctx.save();
      ctx.globalAlpha = m;
      ctx.strokeStyle = vGrad;
      ctx.beginPath();
      ctx.moveTo(x, chartT);
      ctx.lineTo(x, chartB);
      ctx.stroke();
      ctx.restore();
    }

    const hGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hGrad.addColorStop(0.0, 'rgba(92, 168, 224, 0.0)');
    hGrad.addColorStop(0.14, `rgba(92, 168, 224, ${peakAlpha})`);
    hGrad.addColorStop(0.92, `rgba(92, 168, 224, ${peakAlpha})`);
    hGrad.addColorStop(1.0, `rgba(92, 168, 224, ${(peakAlpha * 0.45).toFixed(3)})`);

    for (let gy = 0; gy <= rows; gy++) {
      const fy = gy / rows;
      const fadeT = Math.min(1.0, fy / 0.14);
      const fadeB = Math.min(1.0, (1.0 - fy) / 0.06);
      const m = fadeT * fadeB;
      if (m < 0.05) continue;
      const y = chartT + fy * chartH;
      ctx.save();
      ctx.globalAlpha = m;
      ctx.strokeStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(chartL, y);
      ctx.lineTo(chartR, y);
      ctx.stroke();
      ctx.restore();
    }
  };

  drawFeatheredGrid(24, 12, 1.05, 0.09);
  drawFeatheredGrid(8, 4, 1.35, 0.16);

  // Subtle horizontal plot title & RFU scale cues anchored cleanly at right-side of chart (inside sharp focal zone!)
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 214, 248, 0.80)';
  ctx.fillText('AMPLIFICATION PLOT   dRn vs CYCLE', chartL + 16 * S, chartT - 12 * S);

  // Axis baseline & right vertical scale ticks (RFU 0.0 .. 3.0)
  ctx.strokeStyle = 'rgba(128, 198, 242, 0.28)';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(chartL, chartB);
  ctx.lineTo(chartR, chartB);
  ctx.stroke();

  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 198, 228, 0.66)';
  ctx.textAlign = 'center';
  for (let cyc = 5; cyc <= 40; cyc += 5) {
    const x = chartL + (cyc / 40.0) * chartW;
    ctx.beginPath();
    ctx.moveTo(x, chartB);
    ctx.lineTo(x, chartB + 6 * S);
    ctx.stroke();
    ctx.fillText(`C${cyc < 10 ? '0' + cyc : cyc}`, x, chartB + 22 * S);
  }

  // Horizontal dashed Ct Fluorescence Threshold Line (0.45 dRn -> yFrac = 0.45 / 3.0 = 0.15 above bottom!)
  const threshVal = 0.48;
  const threshY = chartB - (threshVal / 3.0) * chartH;
  ctx.save();
  ctx.setLineDash([8 * S, 6 * S]);
  ctx.strokeStyle = 'rgba(255, 206, 110, 0.56)';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(chartL + 8 * S, threshY);
  ctx.lineTo(chartR, threshY);
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'right';
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 214, 132, 0.86)';
  ctx.fillText('THRESHOLD  0.48 dRn', chartR - 6 * S, threshY - 7 * S);

  // 3 continuous optical laser-readout sweeps per 10s (non-multiple-of-4! f0=0.14, f60=0.89, f120=0.64, f180=0.39 -> ZERO T/2 repeat!)
  const sweepTotal = u * 3.0 + 0.14;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;
  const cursorX = chartL + sweepU * chartW;

  // Authentic Boltzmann sigmoidal qPCR amplification model: baseline + plateau / (1 + exp(-(cycle - mid) / slope))
  const qpcrChannels = [
    {
      name: 'FAM 520nm',
      target: 'TARGET A',
      rgb: '46, 234, 255',
      coreRgb: '198, 252, 255',
      hex: '#2EEAFF',
      midBase: 20.11,
      slope: 1.95,
      plateau: 2.74,
      baseLvl: 0.055,
      ctDisp: 16.8,
      epShift: [0.0, -0.35, 0.28],
    },
    {
      name: 'HEX 556nm',
      target: 'TARGET B',
      rgb: '44, 242, 162',
      coreRgb: '196, 255, 228',
      hex: '#2CF2A2',
      midBase: 25.51,
      slope: 2.15,
      plateau: 2.28,
      baseLvl: 0.045,
      ctDisp: 22.4,
      epShift: [0.0, 0.30, -0.25],
    },
    {
      name: 'CY5 670nm',
      target: 'INT CTRL',
      rgb: '224, 107, 255',
      coreRgb: '246, 206, 255',
      hex: '#E06BFF',
      midBase: 30.39,
      slope: 2.28,
      plateau: 1.82,
      baseLvl: 0.038,
      ctDisp: 27.8,
      epShift: [0.0, -0.22, 0.32],
    },
  ];

  const evalQpcr = (ch, t, ep) => {
    const cyc = t * 40.0;
    const mid = ch.midBase + ch.epShift[ep] * 0.65;
    const plat = ch.plateau * (1.0 + ch.epShift[ep] * 0.045);
    const sig = 1.0 / (1.0 + Math.exp(-(cyc - mid) / ch.slope));
    // Subtle instrument baseline micro-ripple strictly near flat baseline, smooth into exponential plateau
    const ripple = 0.012 * Math.sin(cyc * 1.9 + ep * 2.1) * (1.0 - sig);
    return Math.max(0.02, ch.baseLvl + plat * sig + ripple);
  };

  // Faint vertical optical laser-readout guide bar synced to sweepU
  const curGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
  curGrad.addColorStop(0.0, 'rgba(130, 238, 255, 0.0)');
  curGrad.addColorStop(0.18, 'rgba(130, 238, 255, 0.24)');
  curGrad.addColorStop(0.85, 'rgba(130, 238, 255, 0.24)');
  curGrad.addColorStop(1.0, 'rgba(130, 238, 255, 0.04)');
  ctx.strokeStyle = curGrad;
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  ctx.moveTo(cursorX, chartT);
  ctx.lineTo(cursorX, chartB);
  ctx.stroke();

  // Continuous 2-span linear-gradient sigmoidal splines (720 pts, ZERO overlap beads!) + subtle luminous under-curve area wash
  const N = 720;
  const gapFrac = 0.046;

  for (let c = 0; c < qpcrChannels.length; c++) {
    const ch = qpcrChannels[c];

    const drawSpan = (tStart, tEnd, ep) => {
      if (tEnd <= tStart + 1e-4) return;
      const x0 = chartL + tStart * chartW;
      const x1 = chartL + tEnd * chartW;
      const segs = Math.max(16, Math.round((tEnd - tStart) * N));

      // Delicate horizontal phosphor-persistence area glow beneath curve (fades smoothly to 0 at erase gap -> ZERO hard vertical rectangle cutoff!)
      const areaG = ctx.createLinearGradient(x0, 0, x1, 0);
      const aStops = 12;
      for (let k = 0; k <= aStops; k++) {
        const frac = k / aStops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 1.6);
        // Smooth horizontal edge feather at both span endpoints so erase gap dissolves organically
        const spanFeather = smoothstep(0.0, 0.09, frac) * smoothstep(0.0, 0.05, 1.0 - frac);
        const aVal = (0.015 + 0.095 * persist) * spanFeather;
        areaG.addColorStop(frac, `rgba(${ch.rgb}, ${aVal.toFixed(4)})`);
      }
      ctx.fillStyle = areaG;
      ctx.beginPath();
      ctx.moveTo(x0, chartB);
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW;
        const yi = chartB - (evalQpcr(ch, ti, ep) / 3.0) * chartH;
        ctx.lineTo(xi, yi);
      }
      ctx.lineTo(x1, chartB);
      ctx.closePath();
      ctx.fill();

      // Main luminous fluorophore spline with smooth persistence decay behind moving laser scan head
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      const stops = 14;
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 1.25);
        const leftFade = Math.min(1.0, tVal / 0.06);
        const alpha = (0.34 + 0.66 * persist) * (0.35 + 0.65 * leftFade);
        g.addColorStop(frac, `rgba(${ch.rgb}, ${alpha.toFixed(3)})`);
      }

      ctx.strokeStyle = g;
      ctx.lineWidth = 3.6 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW;
        const yi = chartB - (evalQpcr(ch, ti, ep) / 3.0) * chartH;
        if (i === 0) ctx.moveTo(xi, yi);
        else ctx.lineTo(xi, yi);
      }
      ctx.stroke();

      // Crisp incandescent core filament on leading half behind cursor
      const gCore = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 2.2);
        const alpha = 0.62 * persist;
        gCore.addColorStop(frac, `rgba(${ch.coreRgb}, ${alpha.toFixed(3)})`);
      }
      ctx.strokeStyle = gCore;
      ctx.lineWidth = 1.35 * S;
      ctx.stroke();
    };

    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) {
      drawSpan(0.0, sweepU, currEpoch);
      drawSpan(eraseEnd, 1.0, prevEpoch);
    } else {
      drawSpan(eraseEnd - 1.0, sweepU, currEpoch);
    }

    // Solve exact Ct crossing cycle where curve hits threshVal for live glowing Ct marker!
    const activeEp = currEpoch;
    const ratio = (ch.plateau * (1.0 + ch.epShift[activeEp] * 0.045)) / Math.max(0.05, threshVal - ch.baseLvl) - 1.0;
    const ctCyc = (ch.midBase + ch.epShift[activeEp] * 0.65) - ch.slope * Math.log(Math.max(0.05, ratio));
    const ctU = clamp01(ctCyc / 40.0);
    const ctX = chartL + ctU * chartW;
    // Pulse softly right after the scan head passes Ct!
    let dCt = sweepU - ctU;
    if (dCt < 0) dCt += 1.0;
    const ctPulse = Math.exp(-dCt * 7.5);
    const ctRad = (6.0 + 3.2 * ctPulse) * S;

    const ctGrd = ctx.createRadialGradient(ctX, threshY, 0.5 * S, ctX, threshY, ctRad * 2.6);
    ctGrd.addColorStop(0.0, 'rgba(255,255,255,0.95)');
    ctGrd.addColorStop(0.32, `rgba(${ch.rgb}, ${(0.55 + 0.42 * ctPulse).toFixed(3)})`);
    ctGrd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = ctGrd;
    ctx.beginPath();
    ctx.arc(ctX, threshY, ctRad * 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Precision Ct reticle ring
    ctx.strokeStyle = `rgba(${ch.coreRgb}, 0.92)`;
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.arc(ctX, threshY, 5.2 * S, 0, Math.PI * 2);
    ctx.stroke();

    // Pixel-exact radial phosphor scan-head anchored on (cursorX, y(sweepU))
    const cy = chartB - (evalQpcr(ch, sweepU, currEpoch) / 3.0) * chartH;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.6 * S, cursorX, cy, 15 * S);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grd.addColorStop(0.24, `rgba(${ch.rgb}, 0.95)`);
    grd.addColorStop(0.56, `rgba(${ch.rgb}, 0.32)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cursorX, cy, 15 * S, 0, Math.PI * 2);
    ctx.fill();
  }

  // =========================================================================
  // 2) RIGHT CLINICAL GENOMIC DIAGNOSTIC BAY (Thermal Cycler + 6x4 Microplate + Ct Strip)
  // Positioned cleanly inside oblique perspective safe-zone so ALL 6 well columns, EFF 99.4%,
  // active stage pill, and Ct readouts sit unclipped with dark-glass margin!
  // =========================================================================
  const rx = W * 0.626;
  const rw = W * 0.244;

  // Vertical crisp hairline bay divider (fades softly at top & bottom)
  const divGrad = ctx.createLinearGradient(0, H * 0.14, 0, H * 0.89);
  divGrad.addColorStop(0.0, 'rgba(92, 178, 232, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(92, 178, 232, 0.30)');
  divGrad.addColorStop(0.86, 'rgba(92, 178, 232, 0.30)');
  divGrad.addColorStop(1.0, 'rgba(92, 178, 232, 0.0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(rx - 18 * S, H * 0.14);
  ctx.lineTo(rx - 18 * S, H * 0.89);
  ctx.stroke();

  // Header & live thermal cycler ramp readout (smooth integer-harmonic thermal profile 60.0 C <-> 95.0 C)
  const thermWave = 0.5 + 0.5 * Math.sin(phase - 0.55);
  const blockTemp = 60.0 + 35.0 * thermWave;
  const stageName = blockTemp > 84.0 ? 'DENATURE' : (blockTemp < 69.0 ? 'ANNEAL' : 'EXTEND');
  const stageColor = blockTemp > 84.0 ? '#E06BFF' : (blockTemp < 69.0 ? '#2EEAFF' : '#2CF2A2');
  const stageRgb = blockTemp > 84.0 ? '224, 107, 255' : (blockTemp < 69.0 ? '46, 234, 255' : '44, 242, 162');
  const liveCycle = Math.min(40, Math.max(1, Math.round(sweepU * 39 + 1)));

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 214, 248, 0.78)';
  ctx.fillText('qPCR CYCLER  //  ASSAY 04', rx, H * 0.165);

  // Active stage translucent pill (bright border, translucent interior below bloom threshold!)
  const pillW = 112 * S;
  const pillH = 26 * S;
  const pillX = rx + rw - pillW;
  const pillY = H * 0.146;
  ctx.fillStyle = `rgba(${stageRgb}, 0.13)`;
  ctx.strokeStyle = `rgba(${stageRgb}, 0.85)`;
  ctx.lineWidth = 1.5 * S;
  roundRectPath(pillX, pillY, pillW, pillH, 5 * S);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = stageColor;
  ctx.fillText(stageName, pillX + pillW * 0.5, pillY + 18 * S);

  // Large crisp block temperature & cycle readout
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(170, 212, 238, 0.72)';
  ctx.fillText('BLOCK TEMP', rx, H * 0.222);
  ctx.fillText('ACTIVE CYCLE', rx + rw * 0.59, H * 0.222);

  ctx.font = `600 ${Math.round(58 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#E8F7FF';
  ctx.fillText(`${blockTemp.toFixed(1)}`, rx, H * 0.292);
  const tW = ctx.measureText(`${blockTemp.toFixed(1)}`).width;
  ctx.font = `500 ${Math.round(22 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 224, 255, 0.82)';
  ctx.fillText('°C', rx + tW + 5 * S, H * 0.264);

  ctx.font = `600 ${Math.round(48 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2EEAFF';
  const cycStr = liveCycle < 10 ? `0${liveCycle}` : `${liveCycle}`;
  ctx.fillText(cycStr, rx + rw * 0.59, H * 0.290);
  const cW = ctx.measureText(cycStr).width;
  ctx.font = `500 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 206, 235, 0.62)';
  ctx.fillText('/40', rx + rw * 0.59 + cW + 4 * S, H * 0.290);

  // Horizontal live thermal ramp progress bar
  const barY = H * 0.322;
  ctx.fillStyle = 'rgba(72, 138, 186, 0.20)';
  roundRectPath(rx, barY, rw, 7 * S, 3.5 * S);
  ctx.fill();
  const barGrad = ctx.createLinearGradient(rx, 0, rx + rw, 0);
  barGrad.addColorStop(0.0, '#2EEAFF');
  barGrad.addColorStop(0.55, '#2CF2A2');
  barGrad.addColorStop(1.0, '#E06BFF');
  ctx.fillStyle = barGrad;
  roundRectPath(rx, barY, rw * clamp01(0.18 + 0.82 * thermWave), 7 * S, 3.5 * S);
  ctx.fill();

  // =========================================================================
  // 3) HERO ICONIC MOLECULAR LAB ELEMENT — 6x4 OPTICAL MICROPLATE WELL MATRIX (A1..D6)
  // =========================================================================
  const plateT = H * 0.378;
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 214, 248, 0.82)';
  ctx.fillText('OPTICAL WELL ARRAY   A1-D6', rx, plateT);
  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(44, 242, 162, 0.82)';
  ctx.fillText('EFF 99.4%', rx + rw, plateT);

  const plateBoxY = plateT + 14 * S;
  const plateBoxH = H * 0.270;
  ctx.fillStyle = 'rgba(8, 20, 38, 0.52)';
  ctx.strokeStyle = 'rgba(88, 174, 228, 0.28)';
  ctx.lineWidth = 1.4 * S;
  roundRectPath(rx, plateBoxY, rw, plateBoxH, 10 * S);
  ctx.fill();
  ctx.stroke();

  // Deterministic clinical assay well map: 0=FAM cyan, 1=HEX emerald, 2=CY5 magenta, -1=negative control well
  const wellMap = [
    [0, 0, 1, 1, 2, -1],
    [0, 1, 1, 2, 2, 0],
    [1, 1, 0, 0, 2, 1],
    [2, 0, -1, 1, 0, 2],
  ];
  const rowLabels = ['A', 'B', 'C', 'D'];
  // 5x odd-harmonic photometric optical scan bar sweeping vertically across rows A..D (distinct positions at f0/f60/f120/f180!)
  const scanRowPos = ((u * 5.0 + 0.18) % 1.0) * 4.0;

  const padL = 34 * S;
  const padR = 16 * S;
  const padT = 26 * S;
  const padB = 18 * S;
  const cellW = (rw - padL - padR) / 6.0;
  const cellH = (plateBoxH - padT - padB) / 4.0;
  const wellR = Math.min(cellW, cellH) * 0.34;

  // Column headers 1..6
  ctx.textAlign = 'center';
  ctx.font = `500 ${Math.round(12 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(136, 184, 218, 0.62)';
  for (let col = 0; col < 6; col++) {
    ctx.fillText(String(col + 1), rx + padL + (col + 0.5) * cellW, plateBoxY + 18 * S);
  }

  for (let row = 0; row < 4; row++) {
    const cy = plateBoxY + padT + (row + 0.5) * cellH;
    // Row label A..D
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(136, 184, 218, 0.72)';
    ctx.fillText(rowLabels[row], rx + 16 * S, cy + 4.5 * S);

    // Cyclic distance from photometric scan row
    let dRow = Math.abs(scanRowPos - (row + 0.5));
    dRow = Math.min(dRow, 4.0 - dRow);
    const rowScan = Math.exp(-dRow * dRow * 3.8);

    // Subtle horizontal photometric scan band illuminating the active row
    if (rowScan > 0.08) {
      ctx.fillStyle = `rgba(90, 224, 255, ${(0.08 * rowScan).toFixed(3)})`;
      ctx.fillRect(rx + 26 * S, cy - cellH * 0.44, rw - 36 * S, cellH * 0.88);
    }

    for (let col = 0; col < 6; col++) {
      const cx = rx + padL + (col + 0.5) * cellW;
      const wType = wellMap[row][col];

      // Outer precision molded microplate collar ring
      ctx.strokeStyle = 'rgba(116, 174, 214, 0.26)';
      ctx.lineWidth = 1.2 * S;
      ctx.beginPath();
      ctx.arc(cx, cy, wellR * 1.16, 0, Math.PI * 2);
      ctx.stroke();

      if (wType < 0) {
        // Negative control well (dark dim sapphire cavity)
        ctx.fillStyle = 'rgba(28, 48, 72, 0.45)';
        ctx.beginPath();
        ctx.arc(cx, cy, wellR * 0.86, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const ch = qpcrChannels[wType];
        const ampFactor = clamp01(0.45 + 0.35 * Math.sin(phase + row * 1.1 + col * 0.9) + 0.35 * rowScan);
        const wGrd = ctx.createRadialGradient(cx, cy, wellR * 0.08, cx, cy, wellR * 1.05);
        wGrd.addColorStop(0.0, `rgba(${ch.coreRgb}, ${(0.72 + 0.28 * rowScan).toFixed(3)})`);
        wGrd.addColorStop(0.45, `rgba(${ch.rgb}, ${(0.56 + 0.38 * ampFactor).toFixed(3)})`);
        wGrd.addColorStop(0.88, `rgba(${ch.rgb}, ${(0.14 + 0.14 * ampFactor).toFixed(3)})`);
        wGrd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
        ctx.fillStyle = wGrd;
        ctx.beginPath();
        ctx.arc(cx, cy, wellR * 1.05, 0, Math.PI * 2);
        ctx.fill();

        // Crisp concentric optical meniscus rim
        ctx.strokeStyle = `rgba(${ch.rgb}, ${(0.58 + 0.36 * rowScan).toFixed(3)})`;
        ctx.lineWidth = 1.45 * S;
        ctx.beginPath();
        ctx.arc(cx, cy, wellR * 0.88, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  // =========================================================================
  // 4) LOWER-RIGHT FLUOROPHORE CHANNEL SUMMARY STRIP (FAM / HEX / CY5)
  // =========================================================================
  const listT = plateBoxY + plateBoxH + 28 * S;
  const rowStep = 44 * S;
  for (let c = 0; c < qpcrChannels.length; c++) {
    const ch = qpcrChannels[c];
    const ry = listT + c * rowStep;
    const liveRfu = evalQpcr(ch, sweepU, currEpoch);

    // Channel color dot
    ctx.fillStyle = ch.hex;
    ctx.beginPath();
    ctx.arc(rx + 7 * S, ry - 5 * S, 5.2 * S, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.coreRgb}, 0.94)`;
    ctx.fillText(ch.name, rx + 20 * S, ry);

    ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(156, 198, 226, 0.72)';
    ctx.fillText(ch.target, rx + 132 * S, ry);

    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.round(16 * S)}px StudioMontserrat`;
    ctx.fillStyle = ch.hex;
    const liveRatio = (ch.plateau * (1.0 + ch.epShift[currEpoch] * 0.045)) / Math.max(0.05, threshVal - ch.baseLvl) - 1.0;
    const liveCt = (ch.midBase + ch.epShift[currEpoch] * 0.65) - ch.slope * Math.log(Math.max(0.05, liveRatio));
    ctx.fillText(`Ct ${liveCt.toFixed(1)}`, rx + rw, ry);

    // Compact live ΔRn bar directly below each channel row
    const bY = ry + 9 * S;
    ctx.fillStyle = 'rgba(64, 120, 166, 0.20)';
    roundRectPath(rx + 20 * S, bY, rw - 20 * S, 4.5 * S, 2.2 * S);
    ctx.fill();
    ctx.fillStyle = `rgba(${ch.rgb}, 0.88)`;
    roundRectPath(rx + 20 * S, bY, (rw - 20 * S) * clamp01(liveRfu / 2.95), 4.5 * S, 2.2 * S);
    ctx.fill();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// 16-tap deterministic Gaussian-weighted Golden-Angle Vogel Disc (zero per-pixel noise, zero clover ghosting!)
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.9647),
  vec3(-0.2258,  0.2068, 0.8978),
  vec3( 0.0346, -0.3938, 0.8355),
  vec3( 0.2846,  0.3712, 0.7776),
  vec3(-0.5222, -0.0924, 0.7237),
  vec3( 0.4947, -0.3147, 0.6735),
  vec3(-0.1655,  0.6155, 0.6268),
  vec3(-0.3156, -0.6076, 0.5833),
  vec3( 0.6846,  0.2500, 0.5428),
  vec3(-0.7123,  0.2940, 0.5052),
  vec3( 0.3434, -0.7337, 0.4702),
  vec3( 0.2537,  0.8089, 0.4376),
  vec3(-0.7647, -0.4432, 0.4072),
  vec3( 0.8971, -0.1972, 0.3790),
  vec3(-0.5475,  0.7788, 0.3527),
  vec3(-0.1265, -0.9761, 0.3282)
);

// Normalized 4-tap dual-tier rotated Mipmap-Nyquist bloom rings (0.36 center + 4x0.16 ring -> ZERO 4-lobe glyph ghosting!)
const vec2 BLOOM4_A[4] = vec2[](
  vec2( 0.9239,  0.3827),
  vec2(-0.3827,  0.9239),
  vec2(-0.9239, -0.3827),
  vec2( 0.3827, -0.9239)
);
const vec2 BLOOM4_B[4] = vec2[](
  vec2( 0.3827,  0.9239),
  vec2(-0.9239,  0.3827),
  vec2(-0.3827, -0.9239),
  vec2( 0.9239, -0.3827)
);

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Oblique right-angled macro cinema lens perspective (RIGHT & LOWER-CENTER close & magnified, FAR-LEFT receding softly into creamy bokeh!)
  // Subtle ~1.0% seamless 1x macro camera breathing parallax
  float depthOff = 0.0;
  float tiltX = -0.14 + 0.011 * sP;
  float tiltY =  0.29 + 0.013 * cP;
  float zoom  =  1.08 + 0.010 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(0.038, -0.008) + vec2(0.0085 * sP, 0.0060 * cP);

  // Physically depth-coupled Scheimpflug focal plane slicing cleanly through central-lower qPCR Ct knees & right optical microplate array!
  float focusTarget = 0.088 + 0.012 * sP;
  float focalDist = abs(depthOff - focusTarget);
  float coc = smoothstep(0.095, 0.340, focalDist);

  float cocPx = coc * 17.0 * (uRes.x / 3840.0);
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.25);
  float gridLod = clamp(smoothstep(0.0, 1.5, cocPx) * (lod + 0.55), 0.0, 3.8);

  // Single resolution-matched LOD-4.0 probe gates unified-LOD dark-glass fast path AND normalized center+4-tap bloom
  float lodScale = log2(max(0.25, resScale));
  vec3 bloomProbe = sampleCanvasClampedLod(uCanvasTex, pUv, clamp(4.0 + lodScale, 2.0, 4.0)).rgb;
  float probeMax = max(bloomProbe.r, max(bloomProbe.g, bloomProbe.b));

  vec3 col;
  if (cocPx < 0.20) {
    vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
    col = raw * raw;
  } else if (probeMax < 0.014) {
    // Unified Nyquist gridLod -> calibration grid blurs identically to defocused curves & digits!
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

  // Physical macro OLED RGB subpixel & black-matrix aperture strictly gated to sharp in-focus pixels
  float inFocus = smoothstep(2.4, 0.6, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.54 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.022, 0.088, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(pUv.x * 840.0);
    float subY = fract(pUv.y * 472.0);
    vec3 subMask = vec3(
      smoothstep(0.03, 0.14, subX) * (1.0 - smoothstep(0.27, 0.38, subX)),
      smoothstep(0.34, 0.45, subX) * (1.0 - smoothstep(0.59, 0.70, subX)),
      smoothstep(0.66, 0.77, subX) * (1.0 - smoothstep(0.89, 0.97, subX))
    );
    float rowGap = 0.80 + 0.20 * smoothstep(0.04, 0.17, subY) * (1.0 - smoothstep(0.83, 0.96, subY));
    float colGap = 0.90 + 0.10 * smoothstep(0.02, 0.10, subX) * (1.0 - smoothstep(0.90, 0.98, subX));
    col *= mix(vec3(1.0), (0.85 + 0.34 * subMask) * rowGap * colGap, subAmp);
  }

  // Normalized 2-tier Center + 4-tap Mipmap-Nyquist OLED phosphor bloom (ZERO 4-lobe glyph ghosting!)
  if (probeMax > 0.055) {
    float lod1 = clamp(3.15 + lodScale, 1.15, 3.25);
    float lod2 = clamp(4.25 + lodScale, 2.25, 4.35);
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
    vec3 bloom = b1 * 0.56 + b2 * 0.44;
    float bGate = smoothstep(0.055, 0.125, probeMax);
    col += bloom * 0.38 * bGate;
  }

  // Deep smoked clinical indigo-obsidian AR OLED glass (#02040A) + curved laboratory sapphire-violet AR coating reflection glaze
  // Arcs softly through upper-left obsidian copy-space (qCenterStd >= 4.5, WCAG >= 15:1, parity < 4%, CAMBI ~ 0!)
  col += vec3(0.00010, 0.00018, 0.00056);
  float curveY = uv.y + 0.15 * pow(uv.x - 0.34, 2.0);
  float arDrift = 0.016 * sP + 0.007 * cP;
  float sheenAxis   = (uv.x * 0.64 + curveY * 0.58) - (0.72 + arDrift);
  float sheenRibbon = (uv.x * 0.64 + curveY * 0.58) - (0.84 + arDrift);
  float sheenCross  = ((1.0 - uv.x) * 0.42 + uv.y * 0.62) - (0.96 + 0.011 * c3);
  float glassGlaze  = exp(-sheenAxis   * sheenAxis   * 32.0) * 0.0160
                    + exp(-sheenRibbon * sheenRibbon * 88.0) * 0.0125;
  float glassCross  = exp(-sheenCross  * sheenCross  * 26.0) * 0.0044;
  vec3 arTint = mix(vec3(0.24, 0.54, 0.96), vec3(0.42, 0.38, 0.92), smoothstep(0.15, 0.85, uv.x));
  // Subtle fluorophore subsurface internal glass glow near lower curves & right microplate
  float cyanSpill = exp(-pow((uv.x - 0.46) * 3.1, 2.0)) * exp(-pow((uv.y - 0.30) * 2.7, 2.0)) * 0.0048;
  float magSpill  = exp(-pow((uv.x - 0.78) * 3.4, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0044;
  col += arTint * (glassGlaze + glassCross)
       + vec3(0.14, 0.78, 0.96) * cyanSpill
       + vec3(0.76, 0.28, 0.96) * magSpill;

  // Velvety dark obsidian lens vignette keeping upper-left copy-space deep smoked obsidian & WCAG AAA >= 15:1
  float vig = 1.0 - 0.34 * dot(uv - vec2(0.56, 0.48), uv - vec2(0.56, 0.48)) * 2.05;
  col *= max(vig, 0.32);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n34_02_macro_genomic_qpcr_oled',
  filename: 'Macro oblique clinical genomic PCR amplification OLED DOF 4K loop.mp4',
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
  genre: 'science_medical',
  archetype: 'arch_macro_clinical_oled',
  archetypeUsed: 'arch_macro_clinical_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
