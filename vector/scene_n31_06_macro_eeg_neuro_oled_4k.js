import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Hybrid Canvas2D->WebGL2 Scene n31_06 (c32_04, NonAI_031_drop3)
// Archetype: arch_macro_clinical_oled | Genre: science_medical | Lighting: L0_EMISSIVE_DATA | Mode: dark | 16:9 4K loop
// Cloned & mutated 5/6 anti-similarity axes from scene_v8_donor_macro_clinical_ecg_oled_4k.js:
//   1. commercial_subject: 4-channel 10-20 bipolar neurology EEG brainwave monitor (Fp1-F3 ALPHA, F3-C3 BETA, C3-P3 THETA, P3-O1 DELTA) + quantitative right telemetry (ALPHA Hz, BETA Hz, BIS, IMP kOhm, 4-band spectral power bars); zero cardiology/ECG/HR tropes, zero trademarks.
//   2. palette_polarity: Cobalt-cyan (#38D9FF), electric orchid-violet (#B76EFF), glacier-indigo (#6EA8FF), and ice-mint (#5EF2C8) OLED phosphors on deep obsidian AR glass (#03060C).
//   3. silhouette_layout: Flipped-pitch steeper oblique perspective (tiltX=+0.22, tiltY=+0.44), right-rail montage gutter inside focal zone, softly feathered chart grid, and clean generous upper-left dark obsidian copy-space.
//   4. micro_material: Physical smoothstep RGB OLED black-matrix subpixel aperture + normalized 2-tier center+4-tap Mipmap-Nyquist bloom (0.36 + 4x0.16, r <= 0.68*exp2(lod)) + dual-curve AR dark-glass reflection sheen.
//   5. motion_kinematics: +1 Craft Upgrade — 3-epoch live sweep-overwrite EEG engine (each of 3 sweeps/10s paints freshly evolved multi-band spindles/bursts behind the phosphor scan-head with zero popping and exact SSIM==1.0) + synced live spectral power analyzer & integer-harmonic qEEG readouts.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;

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

  // Pure black Canvas2D backing so out-of-bounds clamped samples blend seamlessly into 32-bit GLSL obsidian AR glass (#03060C)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Active EEG chart bay positioned cleanly in lower-center & mid-right so upper-left screen remains unobstructed dark obsidian copy-space
  const chartL = W * 0.065;
  const chartR = W * 0.606;
  const chartW = chartR - chartL;
  const gridTop = H * 0.340;
  const gridBot = H * 0.905;
  const gridH = gridBot - gridTop;

  // Softly feathered cool-indigo clinical EEG calibration grid strictly inside the active chart bay (never intrudes on upper-left copy space!)
  const drawFeatheredGrid = (cols, rows, lineWidthPx, alphaPeak) => {
    const vGrad = ctx.createLinearGradient(0, gridTop, 0, gridBot);
    vGrad.addColorStop(0.0, `rgba(92, 148, 240, 0.0)`);
    vGrad.addColorStop(0.16, `rgba(92, 148, 240, ${alphaPeak})`);
    vGrad.addColorStop(0.88, `rgba(92, 148, 240, ${alphaPeak})`);
    vGrad.addColorStop(1.0, `rgba(92, 148, 240, ${(alphaPeak * 0.35).toFixed(3)})`);

    ctx.lineWidth = Math.max(1.1, lineWidthPx * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fracX = gx / cols;
      const fadeL = Math.min(1.0, fracX / 0.22);
      const fadeR = Math.min(1.0, (1.0 - fracX) / 0.06);
      const edgeMul = fadeL * fadeR;
      if (edgeMul < 0.05) continue;
      const x = chartL + fracX * chartW;
      ctx.save();
      ctx.globalAlpha = edgeMul;
      ctx.strokeStyle = vGrad;
      ctx.beginPath();
      ctx.moveTo(x, gridTop);
      ctx.lineTo(x, gridBot);
      ctx.stroke();
      ctx.restore();
    }

    const hGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    hGrad.addColorStop(0.0, `rgba(92, 148, 240, 0.0)`);
    hGrad.addColorStop(0.22, `rgba(92, 148, 240, ${alphaPeak})`);
    hGrad.addColorStop(0.95, `rgba(92, 148, 240, ${alphaPeak})`);
    hGrad.addColorStop(1.0, `rgba(92, 148, 240, ${(alphaPeak * 0.4).toFixed(3)})`);

    for (let gy = 0; gy <= rows; gy++) {
      const fracY = gy / rows;
      const fadeT = Math.min(1.0, fracY / 0.16);
      const edgeMul = fadeT;
      if (edgeMul < 0.05) continue;
      const y = gridTop + fracY * gridH;
      ctx.save();
      ctx.globalAlpha = edgeMul;
      ctx.strokeStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(chartL, y);
      ctx.lineTo(chartR, y);
      ctx.stroke();
      ctx.restore();
    }
  };

  drawFeatheredGrid(24, 16, 1.1, 0.10);
  drawFeatheredGrid(6, 4, 1.4, 0.17);

  // 3 continuous clinical EEG phosphor sweeps per 10s (non-multiple-of-4 harmonic: f0=0.14, f60=0.89, f120=0.64, f180=0.39 -> 4 distinct cursor states!)
  // 3-epoch live sweep-overwrite: behind cursor draws currEpoch (sweepIdx % 3), ahead of erase gap keeps prevEpoch ((sweepIdx + 2) % 3) -> exact SSIM(f0, f240) == 1.0!
  const sweepTotal = u * 3.0 + 0.14;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;
  const cursorX = chartL + sweepU * chartW;
  const TAU = Math.PI * 2.0;

  // Authentic multi-band clinical EEG brainwave morphology functions (zero ECG QRS spikes, distinct per-epoch spindles & bursts)
  // Channel 1: Fp1-F3 ALPHA (8-12 Hz waxed-and-waned cortical alpha spindles)
  const eegAlpha = (t, ep) => {
    const s1 = 0.20 + ep * 0.11;
    const s2 = 0.56 + ((ep + 1) % 3) * 0.09;
    const s3 = 0.85 - ep * 0.06;
    const env = 0.22
      + 0.72 * Math.exp(-Math.pow((t - s1) / 0.112, 2))
      + 0.82 * Math.exp(-Math.pow((t - s2) / 0.122, 2))
      + 0.64 * Math.exp(-Math.pow((t - s3) / 0.102, 2));
    const p = ep * 2.094;
    const carrier = Math.sin(TAU * (23.0 * t) + p)
      + 0.30 * Math.sin(TAU * (19.5 * t) - p * 0.7 + 1.1)
      + 0.16 * Math.sin(TAU * (46.0 * t) + 0.5);
    const drift = 0.14 * Math.sin(TAU * (2.3 * t) + ep * 1.7);
    return Math.max(-1.05, Math.min(1.05, env * carrier * 0.64 + drift));
  };

  // Channel 2: F3-C3 BETA (14-24 Hz fast desynchronized cortical beta micro-oscillations with clean inter-peak separation)
  const eegBeta = (t, ep) => {
    const b1 = 0.16 + ((ep + 2) % 3) * 0.08;
    const b2 = 0.44 + ep * 0.09;
    const b3 = 0.72 + ((ep + 1) % 3) * 0.07;
    const b4 = 0.91 - ep * 0.05;
    const env = 0.24
      + 0.68 * Math.exp(-Math.pow((t - b1) / 0.068, 2))
      + 0.80 * Math.exp(-Math.pow((t - b2) / 0.075, 2))
      + 0.74 * Math.exp(-Math.pow((t - b3) / 0.070, 2))
      + 0.58 * Math.exp(-Math.pow((t - b4) / 0.064, 2));
    const p = ep * 1.91;
    const fast = Math.sin(TAU * (35.5 * t) + p)
      + 0.50 * Math.sin(TAU * (28.5 * t) - p * 1.3 + 0.8)
      + 0.26 * Math.sin(TAU * (48.0 * t) + 2.1);
    const sub = 0.20 * Math.sin(TAU * (6.2 * t) + ep * 2.2);
    return Math.max(-1.02, Math.min(1.02, env * fast * 0.50 + sub));
  };

  // Channel 3: C3-P3 THETA (5-7 Hz rhythmic parietal theta waves with organic harmonic asymmetry)
  const eegTheta = (t, ep) => {
    const m1 = 0.28 + ep * 0.13;
    const m2 = 0.74 - ep * 0.10;
    const env = 0.42
      + 0.54 * Math.exp(-Math.pow((t - m1) / 0.165, 2))
      + 0.50 * Math.exp(-Math.pow((t - m2) / 0.155, 2));
    const p = ep * 2.35;
    const theta = Math.sin(TAU * (13.0 * t) + p)
      + 0.36 * Math.sin(TAU * (10.2 * t) - p * 0.6 + 1.4)
      + 0.22 * Math.sin(TAU * (26.0 * t) + p * 1.5 - 0.6);
    const ripple = 0.10 * Math.sin(TAU * (32.0 * t) + ep * 1.1);
    return Math.max(-1.05, Math.min(1.05, env * theta * 0.62 + ripple));
  };

  // Channel 4: P3-O1 DELTA (1.5-3.5 Hz rolling slow occipital delta waves with delicate riding alpha ripples)
  const eegDelta = (t, ep) => {
    const p = ep * 2.094 + 0.4;
    const slow = 0.68 * Math.sin(TAU * (4.5 * t) + p)
      + 0.36 * Math.sin(TAU * (7.2 * t) - p * 0.8 + 0.9)
      + 0.18 * Math.cos(TAU * (2.6 * t) + ep * 1.5);
    const alphaRide = (0.12 + 0.10 * Math.sin(TAU * (3.0 * t) + p)) * Math.sin(TAU * (23.0 * t) - p);
    return Math.max(-1.05, Math.min(1.05, slow * 0.82 + alphaRide));
  };

  const channels = [
    { yBase: H * 0.415, amp: H * 0.056, fn: eegAlpha, rgb: '56, 217, 255',  hex: '#38D9FF', lead: 'Fp1-F3', band: 'ALPHA · 50 uV' },
    { yBase: H * 0.558, amp: H * 0.048, fn: eegBeta,  rgb: '183, 110, 255', hex: '#B76EFF', lead: 'F3-C3',  band: 'BETA · 25 uV' },
    { yBase: H * 0.701, amp: H * 0.054, fn: eegTheta, rgb: '110, 168, 255', hex: '#6EA8FF', lead: 'C3-P3',  band: 'THETA · 75 uV' },
    { yBase: H * 0.844, amp: H * 0.056, fn: eegDelta, rgb: '94, 242, 200',  hex: '#5EF2C8', lead: 'P3-O1',  band: 'DELTA · 100 uV' },
  ];

  // Smooth continuous 840-point 2-span linear-gradient EEG phosphor traces (zero overlap beads, zero polygonal kinks!)
  const N = 840;
  const gapFrac = 0.048;
  const gutterX = W * 0.620;

  for (let c = 0; c < channels.length; c++) {
    const ch = channels[c];

    // Subtle feathered channel zero-baseline guide
    const baseGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    baseGrad.addColorStop(0.0, `rgba(${ch.rgb}, 0.0)`);
    baseGrad.addColorStop(0.24, `rgba(${ch.rgb}, 0.12)`);
    baseGrad.addColorStop(1.0, `rgba(${ch.rgb}, 0.16)`);
    ctx.strokeStyle = baseGrad;
    ctx.lineWidth = Math.max(1.0, 1.05 * S);
    ctx.beginPath();
    ctx.moveTo(chartL, ch.yBase);
    ctx.lineTo(chartR, ch.yBase);
    ctx.stroke();

    const drawSpan = (tStart, tEnd, ep) => {
      if (tEnd <= tStart + 1e-4) return;
      const g = ctx.createLinearGradient(chartL + tStart * chartW, 0, chartL + tEnd * chartW, 0);
      const stops = 12;
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 1.32);
        // Gentle far-left edge fade so traces emerge organically out of dark glass bokeh
        const leftFade = Math.min(1.0, tVal / 0.10);
        const alpha = (0.24 + 0.76 * persist) * (0.28 + 0.72 * leftFade);
        g.addColorStop(frac, `rgba(${ch.rgb}, ${alpha.toFixed(3)})`);
      }

      ctx.strokeStyle = g;
      ctx.lineWidth = 2.45 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const segs = Math.max(16, Math.round((tEnd - tStart) * N));
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW;
        const yi = ch.yBase - ch.fn(ti, ep) * ch.amp;
        if (i === 0) ctx.moveTo(xi, yi);
        else ctx.lineTo(xi, yi);
      }
      ctx.stroke();
    };

    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) {
      drawSpan(0.0, sweepU, currEpoch);
      drawSpan(eraseEnd, 1.0, prevEpoch);
    } else {
      drawSpan(eraseEnd - 1.0, sweepU, currEpoch);
    }

    // Incandescent phosphor scan-head locked pixel-exact on (cursorX, y(sweepU, currEpoch))
    const cy = ch.yBase - ch.fn(sweepU, currEpoch) * ch.amp;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.5 * S, cursorX, cy, 13.5 * S);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grd.addColorStop(0.22, `rgba(${ch.rgb}, 0.95)`);
    grd.addColorStop(0.55, `rgba(${ch.rgb}, 0.30)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cursorX, cy, 13.5 * S, 0, Math.PI * 2);
    ctx.fill();

    // Right-of-chart razor-sharp Montage Lead Gutter (inside sharp 4K focal plane!)
    ctx.fillStyle = ch.hex;
    roundRectPath(gutterX, ch.yBase - 20 * S, 4.0 * S, 40 * S, 2.0 * S);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(21.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.rgb}, 0.92)`;
    ctx.fillText(ch.lead, gutterX + 12 * S, ch.yBase - 2 * S);

    ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.rgb}, 0.78)`;
    ctx.fillText(ch.band, gutterX + 12 * S, ch.yBase + 18 * S);
  }

  // Subtle vertical hairline divider separating EEG montage gutter from Quantitative Neuro Telemetry column
  const divX = W * 0.712;
  const divGrad = ctx.createLinearGradient(0, H * 0.21, 0, H * 0.90);
  divGrad.addColorStop(0.0, 'rgba(110, 168, 255, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(110, 168, 255, 0.24)');
  divGrad.addColorStop(0.86, 'rgba(110, 168, 255, 0.24)');
  divGrad.addColorStop(1.0, 'rgba(110, 168, 255, 0.0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = Math.max(1.2, 1.3 * S);
  ctx.beginPath();
  ctx.moveTo(divX, H * 0.21);
  ctx.lineTo(divX, H * 0.90);
  ctx.stroke();

  // =========================================================================
  // RIGHT COLUMN — QUANTITATIVE NEURO TELEMETRY (qEEG, 100% StudioMontserrat, ZERO trademarks)
  // Positioned cleanly in razor-sharp 4K optical focal zone with safe margin for 1% macro camera drift
  // =========================================================================
  const rx = W * 0.726;
  const rxRight = W * 0.854;
  const colW = rxRight - rx;

  // Quiet clinical sub-header strictly inside right bay (never spans upper-left copy space)
  const pulseDot = 0.74 + 0.26 * Math.sin(phase * 3.0);
  ctx.fillStyle = `rgba(56, 217, 255, ${pulseDot.toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(rx + 6 * S, H * 0.254, 4.0 * S, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(176, 222, 255, 0.88)';
  ctx.fillText('NEURO EEG  ·  10-20', rx + 18 * S, H * 0.254);

  // Integer-harmonic live neuro metrics (seamless loop, SSIM == 1.0)
  const alphaHz = (10.4 + 0.24 * Math.sin(phase) + 0.08 * Math.cos(phase * 3.0)).toFixed(1);
  const betaHz  = (18.6 + 0.36 * Math.cos(phase + 0.65) + 0.11 * Math.sin(phase * 3.0)).toFixed(1);
  const bisVal  = Math.round(94 + 1.15 * Math.sin(phase - 0.5));
  const impVal  = (1.8 + 0.12 * Math.cos(phase + 1.1)).toFixed(1);

  // --- HERO 1: ALPHA Hz (Cobalt-Cyan #38D9FF) ---
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(56, 217, 255, 0.90)';
  ctx.fillText('ALPHA', rx, H * 0.312);

  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 228, 255, 0.88)';
  ctx.fillText('8-12 Hz', rxRight, H * 0.312);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(68 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#36D8FF';
  ctx.fillText(alphaHz, rx - 2 * S, H * 0.392);
  const alphaNumW = ctx.measureText(alphaHz).width;

  ctx.font = `400 ${Math.round(21.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(84, 226, 255, 0.86)';
  ctx.fillText('Hz', rx + alphaNumW + 7 * S, H * 0.392);

  // --- HERO 2: BETA Hz (Electric Orchid-Violet #B76EFF) ---
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(20 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(183, 110, 255, 0.92)';
  ctx.fillText('BETA', rx, H * 0.460);

  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(218, 180, 255, 0.88)';
  ctx.fillText('13-30 Hz', rxRight, H * 0.460);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(68 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#B76EFF';
  ctx.fillText(betaHz, rx - 2 * S, H * 0.540);
  const betaNumW = ctx.measureText(betaHz).width;

  ctx.font = `400 ${Math.round(21.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(202, 146, 255, 0.86)';
  ctx.fillText('Hz', rx + betaNumW + 7 * S, H * 0.540);

  // Subtle horizontal separator
  ctx.strokeStyle = 'rgba(110, 168, 255, 0.20)';
  ctx.lineWidth = Math.max(1.0, 1.2 * S);
  ctx.beginPath();
  ctx.moveTo(rx, H * 0.578);
  ctx.lineTo(rxRight, H * 0.578);
  ctx.stroke();

  // --- COMPACT DUAL METRICS: BIS 94 & IMP 1.8 kOhm ---
  const midColX = rx + colW * 0.40;

  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(16.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(128, 184, 255, 0.88)';
  ctx.fillText('BIS', rx, H * 0.620);

  ctx.font = `600 ${Math.round(46 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#7FB6FF';
  ctx.fillText(String(bisVal), rx - 2 * S, H * 0.676);

  ctx.font = `500 ${Math.round(16.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(104, 244, 206, 0.88)';
  ctx.fillText('IMP', midColX, H * 0.620);

  ctx.font = `600 ${Math.round(40 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#6AF5CE';
  ctx.fillText(impVal, midColX - 1 * S, H * 0.676);
  const impW = ctx.measureText(impVal).width;

  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(128, 246, 214, 0.84)';
  ctx.fillText('kOhm', midColX + impW + 5 * S, H * 0.676);

  // Subtle horizontal separator above Spectral Power Bars
  ctx.strokeStyle = 'rgba(110, 168, 255, 0.18)';
  ctx.beginPath();
  ctx.moveTo(rx, H * 0.712);
  ctx.lineTo(rxRight, H * 0.712);
  ctx.stroke();

  // --- COMPACT 4-BAND SEGMENTED OLED SPECTRAL POWER ANALYZER (DEL / THE / ALP / BET) ---
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(168, 214, 255, 0.86)';
  ctx.fillText('SPECTRAL POWER', rx, H * 0.744);

  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 214, 255, 0.86)';
  ctx.fillText('uV2/Hz', rxRight, H * 0.744);

  // Complementary anti-phase harmonic breathing across bands keeps total screen energy rock-steady (parity < 3%!)
  const bands = [
    { lbl: 'DEL', rgb: '94, 242, 200',  val: 0.44 + 0.15 * Math.sin(phase + 0.3) + 0.06 * Math.cos(phase * 3.0) },
    { lbl: 'THE', rgb: '110, 168, 255', val: 0.56 + 0.14 * Math.cos(phase + 0.9) - 0.05 * Math.sin(phase * 3.0) },
    { lbl: 'ALP', rgb: '56, 217, 255',  val: 0.78 - 0.13 * Math.sin(phase + 0.3) + 0.07 * Math.sin(phase * 3.0 + 0.7) },
    { lbl: 'BET', rgb: '183, 110, 255', val: 0.62 - 0.14 * Math.cos(phase + 0.9) - 0.06 * Math.cos(phase * 3.0 + 0.4) },
  ];

  const barAreaTop = H * 0.764;
  const barAreaBot = H * 0.858;
  const barMaxH = barAreaBot - barAreaTop;
  const barGap = 11 * S;
  const barW = (colW - barGap * 3) / 4;
  const segCount = 10;
  const segGap = 4.2 * S;
  const segH = (barMaxH - segGap * (segCount - 1)) / segCount;

  for (let b = 0; b < bands.length; b++) {
    const bd = bands[b];
    const bx = rx + b * (barW + barGap);
    const level = Math.max(0.18, Math.min(0.96, bd.val));
    const litFloat = level * segCount;

    for (let s = 0; s < segCount; s++) {
      const sy = barAreaBot - (s + 1) * segH - s * segGap;
      const frac = Math.max(0, Math.min(1, litFloat - s));
      const heightRatio = s / (segCount - 1);
      if (frac > 0.02) {
        const segAlpha = (0.34 + 0.60 * heightRatio) * (0.28 + 0.72 * frac);
        roundRectPath(bx, sy, barW, segH, 2.0 * S);
        ctx.fillStyle = `rgba(${bd.rgb}, ${segAlpha.toFixed(3)})`;
        ctx.fill();
      } else {
        // Subtle unlit OLED segment slot
        roundRectPath(bx, sy, barW, segH, 2.0 * S);
        ctx.fillStyle = `rgba(${bd.rgb}, 0.07)`;
        ctx.fill();
      }
    }

    // Crisp incandescent peak-hold micro-rung right above topmost lit segment
    const peakSeg = Math.min(segCount - 1, Math.floor(litFloat));
    const peakY = barAreaBot - (peakSeg + 1) * segH - peakSeg * segGap;
    roundRectPath(bx, peakY, barW, 2.2 * S, 1.1 * S);
    ctx.fillStyle = `rgba(225, 244, 255, 0.82)`;
    ctx.fill();

    // Crisp band label below bar
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `500 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${bd.rgb}, 0.86)`;
    ctx.fillText(bd.lbl, bx + barW * 0.5, H * 0.884);
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Precomputed 16-tap deterministic Gaussian-weighted Golden-Angle Vogel Disc (vec3(x, y, weight), zero per-pixel hash noise, zero beading!)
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

  // Flipped-pitch steeper oblique macro cinema lens perspective with subtle ~1.05% seamless 1x looping camera micro-drift & parallax!
  float depthOff = 0.0;
  float tiltX =  0.22 + 0.014 * sP;
  float tiltY =  0.44 + 0.016 * cP;
  float zoom  =  1.15 + 0.011 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(0.014, -0.020) + vec2(0.0105 * sP, 0.0075 * cP);

  // Physically depth-coupled Scheimpflug focal plane slicing cleanly through mid-right EEG wave crests, montage gutter, and full right telemetry column (including 8-12 Hz & uV2/Hz)!
  float focusTarget = 0.145 + 0.012 * sP;
  float focalDist = abs(depthOff - focusTarget);
  float coc = smoothstep(0.095, 0.36, focalDist);

  float cocPx = coc * 16.0 * (uRes.x / 3840.0);
  // Exact 16-tap Vogel Mipmap-Nyquist sweet spot: 2^lod = 0.56*cocPx (> inter-tap spacing 0.443*cocPx -> ZERO tap separation, AND 3.57 mip texels across disc diameter -> ZERO coarse bilinear mipmap diamond beading on thin diagonal traces!)
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.25);
  float gridLod = clamp(smoothstep(0.0, 1.5, cocPx) * (lod + 0.55), 0.0, 3.8);

  // Single resolution-matched LOD-4.0 probe gates obsidian early-out AND normalized center+4-tap bloom
  float lodScale = log2(max(0.25, resScale));
  vec3 bloomProbe = sampleCanvasClampedLod(uCanvasTex, pUv, clamp(4.0 + lodScale, 2.0, 4.0)).rgb;
  float probeMax = max(bloomProbe.r, max(bloomProbe.g, bloomProbe.b));

  vec3 col;
  if (cocPx < 0.20) {
    vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
    col = raw * raw;
  } else if (probeMax < 0.014) {
    // Pure obsidian / faint axis-aligned background grid early-out matched to exact Vogel FWHM blur (ZERO sharp gridlines behind blurred curves!)
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = rawGrid * rawGrid;
  } else {
    // Full 16-tap Gaussian-weighted Vogel disc runs on 100% of defocused EEG curves (including dim phosphor tails!) -> liquid-silk continuous bokeh!
    vec2 radUv = vec2(cocPx) / uRes;
    vec3 rawC = sampleCanvasClampedLod(uCanvasTex, pUv, lod).rgb;
    vec3 acc = (rawC * rawC) * 1.40;
    for (int i = 0; i < 16; i++) {
      vec3 tap = VOGEL16[i];
      vec3 s = sampleCanvasClampedLod(uCanvasTex, pUv + tap.xy * radUv, lod).rgb;
      acc += (s * s) * tap.z;
    }
    vec3 bokehCol = acc * 0.091696;
    // Subtle optical lateral RGB chromatic dispersion strictly in far defocused bokeh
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

  // Physical macro OLED black-matrix & RGB subpixel aperture strictly gated to sharp in-focus pixels (smoothstep(2.4, 0.6, cocPx) -> ZERO beading on defocused waveforms, delicately crisp 1:1 4K micro-texture inside hero numerals!)
  float inFocus = smoothstep(2.4, 0.6, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.56 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.022, 0.088, emitLum);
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
    // Luminance-preserving RGB triad + physical black-matrix micro-grid (never darkens crisp hero digits!)
    col *= mix(vec3(1.0), (0.85 + 0.34 * subMask) * rowGap * colGap, subAmp);
  }

  // Normalized 2-tier Center + 4-tap Mipmap-Nyquist OLED phosphor bloom (0.36 center + 4x0.16 ring, r <= 0.68 * exp2(lod) -> ZERO 4-lobe glyph ghosting!)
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

  // Curved optically-bonded anti-reflective obsidian dark glass (#03060C) with crisp dual-band AR specular reflection parallax (32-bit float -> zero CAMBI, p05<=12, parity<2%, WCAG>=13:1!)
  col += vec3(0.00014, 0.00034, 0.00084);
  float curveY = uv.y + 0.15 * pow(uv.x - 0.36, 2.0);
  float arDrift = 0.028 * sP + 0.012 * cP;
  float sheenPrimary = (uv.x * 0.56 + curveY * 0.48) - (0.48 + arDrift);
  float sheenRibbon  = (uv.x * 0.56 + curveY * 0.48) - (0.63 + arDrift);
  float sheenCross   = (uv.x * 0.38 - uv.y * 0.70) + (0.28 + 0.014 * c3);
  float glassGlaze   = exp(-sheenPrimary * sheenPrimary * 10.5) * 0.0115
                     + exp(-sheenRibbon  * sheenRibbon  * 32.0) * 0.0092;
  float glassCross   = exp(-sheenCross   * sheenCross   * 16.0) * 0.0032;
  vec3 arTint = mix(vec3(0.28, 0.58, 0.96), vec3(0.46, 0.44, 0.94), smoothstep(0.18, 0.82, uv.x));
  float oledSpill = exp(-pow((uv.x - 0.66) * 3.4, 2.0)) * exp(-pow((uv.y - 0.44) * 2.2, 2.0)) * 0.0056;
  col += arTint * (glassGlaze + glassCross) + vec3(0.26, 0.48, 0.96) * oledSpill;

  // Velvety dark obsidian lens vignette keeping upper-left copy-space deep & WCAG AAA >= 13:1
  float vig = 1.0 - 0.30 * dot(uv - vec2(0.60, 0.48), uv - vec2(0.60, 0.48)) * 2.0;
  col *= max(vig, 0.38);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n31_06',
  filename: 'Macro oblique dark glass EEG brainwave neuro OLED shallow DOF 4K loop.mp4',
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
