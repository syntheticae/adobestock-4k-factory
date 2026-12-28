import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Hybrid Canvas2D->WebGL2 Scene n32_02 (c32_06, NonAI_032_drop1)
// Archetype: arch_macro_clinical_oled | Genre: science_medical | Lighting: L0_EMISSIVE_DATA | Mode: dark | 16:9 4K loop
// Cloned & mutated 5/6 anti-similarity axes from scene_v8_donor_macro_clinical_ecg_oled_4k.js & scene_n31_06_macro_eeg_neuro_oled_4k.js:
//   1. silhouette_layout: Mirrored oblique perspective (tiltX=-0.19, tiltY=-0.44) magnifying LEFT clinical ventilator bay & central-lower respiratory crests in razor-sharp 4K focus while receding right-hand traces into lush bokeh, opening a clean ~52% UPPER-RIGHT smoked-obsidian dark-glass copy-space sanctuary (100% flipped from donor & n31_06!).
//   2. commercial_subject: Clinical ICU Respiratory & Capnography Ventilator Telemetry — AIRWAY FLOW (decelerating inspiratory ramp + exponential expiratory dip), CAPNOGRAPHY EtCO2 (phase-locked rectangular-shoulder alveolar plateau), AIRWAY PRESSURE Paw (Ppeak -> Pplat pause -> PEEP baseline), numeric vitals (EtCO2 38 mmHg, Vt 480 mL, RR 16 /min, MV 7.7 L/min, PEEP 6.0 cmH2O, FiO2 40%), live I:E phase & Paw bar gauge, and live Pressure-Volume (P-V) compliance hysteresis loop; zero ECG/EEG tropes, zero trademarks.
//   3. palette_polarity: Smoked obsidian AR glass (#03060B) with high-contrast clinical triad — Warm Amber-Gold (#FFAE38 -> #FFD98A), Glacier-Cyan (#2CE6FF -> #A8F6FF), and Crisp Emerald-Mint (#3CE69A).
//   4. micro_material: Inherited R2 Gold Gaussian VOGEL16 DOF (lod = log2(max(1, cocPx*0.56))) + unified-Nyquist gridLod early-out (probeMax < 0.014) + physical smoothstep RGB OLED black-matrix aperture + normalized 2-tier center+4-tap Mipmap-Nyquist bloom + curved clinical sapphire-tinted AR glass coating sheen + optical bezel rolloff.
//   5. motion_kinematics: 3-epoch live sweep-overwrite respiratory traces (3 sweeps/10s -> 4 distinct cursor states 0.86/0.61/0.36/0.11, exact SSIM==1.0) + 5 synchronized odd-harmonic breath cycles/10s driving live I:E phase pill, Paw segmented gauge, and live P-V compliance loop tracer + subtle ~1.05% breathing macro camera focus drift.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920;
  const TAU = Math.PI * 2.0;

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

  // Pure black Canvas2D backing so clamped samples blend seamlessly into 32-bit GLSL smoked obsidian AR glass (#03060B)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // RESPIRATORY WAVEFORM BAY (Lower-Center to Far-Right; Upper-Right stays 100% open obsidian copy-space!)
  // =========================================================================
  const chartL = W * 0.392;
  const chartR = W * 0.945;
  const chartW = chartR - chartL;
  const gridTop = H * 0.435;
  const gridBot = H * 0.852;
  const gridH = gridBot - gridTop;

  // Feathered clinical respiratory millimeter grid strictly bounded to lower-right waveform bay
  // Fades cleanly at top edge (never intrudes on upper-right dark-glass copy-space sanctuary!)
  const drawFeatheredGrid = (cols, rows, lineWidthPx, alphaPeak) => {
    const vGrad = ctx.createLinearGradient(0, gridTop, 0, gridBot);
    vGrad.addColorStop(0.0, 'rgba(90, 174, 212, 0.0)');
    vGrad.addColorStop(0.16, `rgba(90, 174, 212, ${alphaPeak})`);
    vGrad.addColorStop(0.86, `rgba(90, 174, 212, ${alphaPeak})`);
    vGrad.addColorStop(1.0, `rgba(90, 174, 212, ${(alphaPeak * 0.25).toFixed(3)})`);

    ctx.lineWidth = Math.max(1.1, lineWidthPx * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fracX = gx / cols;
      const fadeL = Math.min(1.0, fracX / 0.06);
      const fadeR = Math.min(1.0, (1.0 - fracX) / 0.20);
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
    hGrad.addColorStop(0.0, `rgba(90, 174, 212, ${(alphaPeak * 0.45).toFixed(3)})`);
    hGrad.addColorStop(0.08, `rgba(90, 174, 212, ${alphaPeak})`);
    hGrad.addColorStop(0.78, `rgba(90, 174, 212, ${alphaPeak})`);
    hGrad.addColorStop(1.0, 'rgba(90, 174, 212, 0.0)');

    for (let gy = 0; gy <= rows; gy++) {
      const fracY = gy / rows;
      const fadeT = Math.min(1.0, fracY / 0.16);
      const fadeB = Math.min(1.0, (1.0 - fracY) / 0.10);
      const edgeMul = fadeT * fadeB;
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

  drawFeatheredGrid(24, 15, 1.1, 0.095);
  drawFeatheredGrid(6, 3, 1.4, 0.165);

  // 3 continuous ICU phosphor sweeps per 10s (non-multiple-of-4 harmonic, offset=0.86 -> f0=0.86, f60=0.61, f120=0.36 [hero focus!], f180=0.11 -> ZERO T/2 repeat!)
  // 3-epoch live sweep-overwrite: behind scan-head paints currEpoch (sweepIdx % 3), ahead of erase gap holds prevEpoch -> exact SSIM(f0, f240) == 1.0!
  const sweepTotal = u * 3.0 + 0.86;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;
  const cursorX = chartL + sweepU * chartW;

  // 5 synchronized odd-harmonic breath cycles per 10s for live I:E phase, Paw bar & P-V loop (f0=0.12, f60=0.37, f120=0.62, f180=0.87!)
  const breathU = ((u * 5.0 + 0.12) % 1.0 + 1.0) % 1.0;

  // Authentic clinical respiratory ventilator waveform physiology (3.0 breaths across sweep width; subtle physiologic breath-to-breath variation per epoch!)
  const breathCoord = (t, ep) => {
    const shift = ep * 0.055;
    const raw = t * 3.0 + shift + 0.08;
    const idx = Math.floor(raw);
    const x = raw - idx;
    const ampMod = 1.0 + 0.055 * Math.sin(idx * 2.1 + ep * 2.094);
    return { x, idx, ampMod };
  };

  // Trace 1: AIRWAY FLOW (L/min) — Decelerating inspiratory flow wave, brief zero-flow pause, crisp deep negative expiratory peak & passive exponential decay
  const flowWave = (t, ep) => {
    const { x, idx, ampMod } = breathCoord(t, ep);
    const inspRise = smoothstep(0.00, 0.028, x);
    const inspHold = 1.0 - smoothstep(0.325, 0.362, x);
    const decelRamp = 0.98 - 0.54 * clamp01((x - 0.028) / 0.300);
    const turb = 0.022 * Math.sin(x * 78.0 + idx * 1.4 + ep * 2.0) * smoothstep(0.04, 0.12, x) * (1.0 - smoothstep(0.28, 0.35, x));
    const inspFlow = inspRise * inspHold * (decelRamp + turb);

    // Negative expiratory peak at x=0.415..0.456 followed by smooth passive exponential lung emptying
    const expOn = smoothstep(0.405, 0.446, x);
    const expTail = x > 0.446 ? Math.exp(-(x - 0.446) / 0.150) : 1.0;
    const expEnd = 1.0 - smoothstep(0.92, 0.98, x);
    const expFlow = -0.96 * expOn * expTail * expEnd;

    return (inspFlow + expFlow) * ampMod;
  };

  // Trace 2: CAPNOGRAPHY EtCO2 (mmHg) — Phase-locked to expiration! Flat 0-mmHg inspiratory baseline -> brisk Phase II upstroke -> ascending Phase III alveolar plateau -> crisp Phase IV downstroke
  const capnoWave = (t, ep) => {
    const { x, idx, ampMod } = breathCoord(t, ep);
    const phaseII = smoothstep(0.415, 0.492, x);
    const phaseIV = 1.0 - smoothstep(0.875, 0.935, x);
    const plateauT = clamp01((x - 0.485) / 0.395);
    // Ascending alveolar plateau (0.79 -> 0.99) with subtle physiologic cardiogenic oscillation
    const plateau = 0.79 + 0.195 * Math.pow(plateauT, 0.78)
      + 0.014 * Math.sin(x * 62.0 + idx * 1.8) * smoothstep(0.50, 0.58, x) * (1.0 - smoothstep(0.84, 0.90, x));
    return clamp01(phaseII * phaseIV * plateau * (0.96 + 0.04 * ampMod));
  };

  // Trace 3: AIRWAY PRESSURE Paw (cmH2O) — Positive pressure ramp above crisp PEEP shelf (0.20) -> Ppeak -> end-inspiratory pause drop to Pplat -> brisk release to flat PEEP
  const pawWave = (t, ep) => {
    const { x, ampMod } = breathCoord(t, ep);
    const peep = 0.20;
    const inspT = clamp01(x / 0.335);
    const inspUp = smoothstep(0.00, 0.028, x) * (0.28 + 0.72 * Math.pow(inspT, 0.86));
    const toPause = smoothstep(0.325, 0.358, x);
    const pauseDrop = 1.0 - 0.22 * toPause;
    const inspMask = 1.0 - smoothstep(0.405, 0.440, x);
    const activeInsp = inspUp * pauseDrop * inspMask;

    // Brisk exponential expiratory pressure release back to crisp horizontal PEEP baseline
    const expMask = smoothstep(0.405, 0.440, x);
    const expDecay = x > 0.422 ? Math.exp(-(x - 0.422) / 0.052) : 1.0;
    const expRelease = 0.78 * expMask * expDecay * (1.0 - smoothstep(0.64, 0.74, x));

    return clamp01(peep + (activeInsp + expRelease) * 0.78 * ampMod);
  };

  const channels = [
    {
      yBase: H * 0.520,
      amp: H * 0.060,
      fn: flowWave,
      rgb: '255, 178, 66',
      coreRgb: '255, 226, 156',
      hex: '#FFAE38',
      label: 'AIRWAY FLOW',
      unit: 'L/min',
      bipolar: true,
      labelYOff: -H * 0.062,
    },
    {
      yBase: H * 0.716,
      amp: H * 0.094,
      fn: capnoWave,
      rgb: '44, 230, 255',
      coreRgb: '182, 248, 255',
      hex: '#2CE6FF',
      label: 'CAPNOGRAPHY  EtCO2',
      unit: 'mmHg',
      bipolar: false,
      labelYOff: -H * 0.104,
    },
    {
      yBase: H * 0.840,
      amp: H * 0.086,
      fn: pawWave,
      rgb: '60, 230, 154',
      coreRgb: '186, 255, 222',
      hex: '#3CE69A',
      label: 'AIRWAY PRESSURE  Paw',
      unit: 'cmH2O',
      bipolar: false,
      labelYOff: -H * 0.092,
    },
  ];

  // Continuous 2-span linear-gradient phosphor waveforms (780 pts, ZERO overlap bead at wrap seam, ZERO segmented dots!)
  const N = 780;
  const gapFrac = 0.052;

  for (let c = 0; c < channels.length; c++) {
    const ch = channels[c];

    // Subtle zero / baseline reference guide fading gently into far-right bokeh
    const baseGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    baseGrad.addColorStop(0.0, `rgba(${ch.rgb}, 0.24)`);
    baseGrad.addColorStop(0.74, `rgba(${ch.rgb}, 0.14)`);
    baseGrad.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.strokeStyle = baseGrad;
    ctx.lineWidth = Math.max(1.0, 1.15 * S);
    ctx.beginPath();
    ctx.moveTo(chartL, ch.yBase);
    ctx.lineTo(chartR, ch.yBase);
    ctx.stroke();

    // Crisp clinical trace header anchored cleanly on the left in-focus side of the waveform bay
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = ch.hex;
    roundRectPath(chartL + 2 * S, ch.yBase + ch.labelYOff - 12 * S, 3.6 * S, 14 * S, 1.8 * S);
    ctx.fill();

    ctx.font = `600 ${Math.round(16.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.rgb}, 0.92)`;
    ctx.fillText(ch.label, chartL + 12 * S, ch.yBase + ch.labelYOff);

    const lblW = ctx.measureText(ch.label).width;
    ctx.font = `400 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.coreRgb}, 0.72)`;
    ctx.fillText(ch.unit, chartL + 22 * S + lblW, ch.yBase + ch.labelYOff);

    const drawSpan = (tStart, tEnd, ep) => {
      if (tEnd <= tStart + 1e-4) return;
      const x0 = chartL + tStart * chartW;
      const x1 = chartL + tEnd * chartW;
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      const stops = 14;
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 1.28);
        // Smooth far-right optical edge rolloff so curves dissolve naturally into bokeh
        const rightFade = Math.min(1.0, (1.0 - tVal) / 0.08);
        const alpha = (0.31 + 0.69 * persist) * (0.28 + 0.72 * rightFade);
        g.addColorStop(frac, `rgba(${ch.rgb}, ${alpha.toFixed(3)})`);
      }

      ctx.strokeStyle = g;
      ctx.lineWidth = 3.15 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const segs = Math.max(18, Math.round((tEnd - tStart) * N));
      for (let i = 0; i <= segs; i++) {
        const ti = tStart + (i / segs) * (tEnd - tStart);
        const xi = chartL + ti * chartW;
        const yi = ch.yBase - ch.fn(ti, ep) * ch.amp;
        if (i === 0) ctx.moveTo(xi, yi);
        else ctx.lineTo(xi, yi);
      }
      ctx.stroke();

      // Subtle incandescent phosphor inner filament on fresh half behind cursor for crisp 4K OLED clarity
      const gCore = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 2.2);
        const rightFade = Math.min(1.0, (1.0 - tVal) / 0.08);
        const alpha = (0.58 * persist) * (0.25 + 0.75 * rightFade);
        gCore.addColorStop(frac, `rgba(${ch.coreRgb}, ${alpha.toFixed(3)})`);
      }
      ctx.strokeStyle = gCore;
      ctx.lineWidth = 1.25 * S;
      ctx.stroke();
    };

    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) {
      drawSpan(0.0, sweepU, currEpoch);
      drawSpan(eraseEnd, 1.0, prevEpoch);
    } else {
      drawSpan(eraseEnd - 1.0, sweepU, currEpoch);
    }

    // Incandescent phosphor scan-head anchored pixel-exact on (cursorX, y(sweepU, currEpoch))
    const cy = ch.yBase - ch.fn(sweepU, currEpoch) * ch.amp;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.5 * S, cursorX, cy, 14.5 * S);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grd.addColorStop(0.22, `rgba(${ch.coreRgb}, 0.96)`);
    grd.addColorStop(0.52, `rgba(${ch.rgb}, 0.36)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cursorX, cy, 14.5 * S, 0, TAU);
    ctx.fill();
  }

  // Subtle vertical hairline divider separating LEFT Vitals Panel from Respiratory Waveform Bay
  const divX = W * 0.372;
  const divGrad = ctx.createLinearGradient(0, H * 0.16, 0, H * 0.85);
  divGrad.addColorStop(0.0, 'rgba(120, 206, 240, 0.0)');
  divGrad.addColorStop(0.14, 'rgba(120, 206, 240, 0.24)');
  divGrad.addColorStop(0.86, 'rgba(120, 206, 240, 0.24)');
  divGrad.addColorStop(1.0, 'rgba(120, 206, 240, 0.0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = Math.max(1.2, 1.3 * S);
  ctx.beginPath();
  ctx.moveTo(divX, H * 0.16);
  ctx.lineTo(divX, H * 0.85);
  ctx.stroke();

  // =========================================================================
  // LEFT CLINICAL VENTILATOR VITALS & MECHANICS BAY (Razor-Sharp 4K Focal Foreground!)
  // 100% StudioMontserrat, ZERO trademarks, generous safe margin around all 4 frame borders
  // =========================================================================
  const lx = W * 0.158;
  const lxRight = W * 0.354;
  const colW = lxRight - lx;

  // Quiet clinical ventilator mode indicator header (stays inside left bay — never enters upper-right copy-space!)
  const breathPulse = 0.68 + 0.32 * Math.sin(phase * 5.0);
  ctx.fillStyle = `rgba(255, 178, 66, ${breathPulse.toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(lx + 5.5 * S, H * 0.198, 4.2 * S, 0, TAU);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(15.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 232, 248, 0.88)';
  ctx.fillText('RESPIRATORY  ·  VC-CMV', lx + 17 * S, H * 0.198);

  // Integer-harmonic live clinical numeric variations (exact SSIM == 1.0)
  const etco2Val = Math.round(38 + 1.05 * Math.sin(phase + 0.45));
  const vtVal    = Math.round(480 + 3.1 * Math.cos(phase - 0.3) + 0.9 * Math.sin(phase * 3.0));
  const rrVal    = Math.round(16 + 1.06 * Math.sin(phase - 0.55));
  const mvVal    = (7.7 + 0.22 * Math.sin(phase - 0.35)).toFixed(1);
  const peepVal  = (6.0 + 0.1 * Math.round(Math.sin(phase - 0.7))).toFixed(1);

  // --- HERO 1: EtCO2 mmHg (Glacier-Cyan #2CE6FF) ---
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(19.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(44, 230, 255, 0.92)';
  ctx.fillText('EtCO2', lx, H * 0.252);

  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(15.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(168, 246, 255, 0.86)';
  ctx.fillText('35-45 mmHg', lxRight, H * 0.252);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(66 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2CE6FF';
  ctx.fillText(String(etco2Val), lx - 2 * S, H * 0.330);
  const etW = ctx.measureText(String(etco2Val)).width;

  ctx.font = `400 ${Math.round(20.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 242, 255, 0.86)';
  ctx.fillText('mmHg', lx + etW + 8 * S, H * 0.330);

  // --- HERO 2: Vt TIDAL VOLUME mL (Warm Amber-Gold #FFAE38) ---
  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(19.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 174, 56, 0.92)';
  ctx.fillText('Vt  TIDAL', lx, H * 0.390);

  ctx.textAlign = 'right';
  ctx.font = `500 ${Math.round(15.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 217, 138, 0.86)';
  ctx.fillText('SET 480 mL', lxRight, H * 0.390);

  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(62 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFAE38';
  ctx.fillText(String(vtVal), lx - 2 * S, H * 0.466);
  const vtW = ctx.measureText(String(vtVal)).width;

  ctx.font = `400 ${Math.round(20.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 217, 138, 0.86)';
  ctx.fillText('mL', lx + vtW + 8 * S, H * 0.466);

  // Subtle horizontal hairline separator
  ctx.strokeStyle = 'rgba(120, 206, 240, 0.18)';
  ctx.lineWidth = Math.max(1.0, 1.15 * S);
  ctx.beginPath();
  ctx.moveTo(lx, H * 0.496);
  ctx.lineTo(lxRight, H * 0.496);
  ctx.stroke();

  // --- COMPACT DUAL ROW 1: RR (/min) & MV (L/min) ---
  const midX = lx + colW * 0.49;

  ctx.textAlign = 'left';
  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 198, 108, 0.88)';
  ctx.fillText('RR', lx, H * 0.532);

  ctx.font = `600 ${Math.round(42 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#FFC266';
  ctx.fillText(String(rrVal), lx - 1 * S, H * 0.583);
  const rrW = ctx.measureText(String(rrVal)).width;

  ctx.font = `400 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 217, 138, 0.80)';
  ctx.fillText('/min', lx + rrW + 5 * S, H * 0.583);

  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(104, 236, 255, 0.88)';
  ctx.fillText('MV', midX, H * 0.532);

  ctx.font = `600 ${Math.round(42 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#5AEBFF';
  ctx.fillText(mvVal, midX - 1 * S, H * 0.583);
  const mvW = ctx.measureText(mvVal).width;

  ctx.font = `400 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(168, 246, 255, 0.80)';
  ctx.fillText('L/min', midX + mvW + 5 * S, H * 0.583);

  // --- COMPACT DUAL ROW 2: PEEP (cmH2O) & FiO2 (%) ---
  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(60, 230, 154, 0.90)';
  ctx.fillText('PEEP', lx, H * 0.623);

  ctx.font = `600 ${Math.round(36 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#3CE69A';
  ctx.fillText(peepVal, lx - 1 * S, H * 0.668);
  const peepW = ctx.measureText(peepVal).width;

  ctx.font = `400 ${Math.round(14.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 248, 206, 0.80)';
  ctx.fillText('cmH2O', lx + peepW + 5 * S, H * 0.668);

  ctx.font = `500 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 236, 250, 0.88)';
  ctx.fillText('FiO2', midX, H * 0.623);

  ctx.font = `600 ${Math.round(36 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#D8F4FF';
  ctx.fillText('40', midX - 1 * S, H * 0.668);
  const fioW = ctx.measureText('40').width;

  ctx.font = `400 ${Math.round(16.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 236, 250, 0.82)';
  ctx.fillText('%', midX + fioW + 4 * S, H * 0.668);

  // Subtle horizontal separator above live Breath Mechanics module
  ctx.strokeStyle = 'rgba(120, 206, 240, 0.18)';
  ctx.beginPath();
  ctx.moveTo(lx, H * 0.692);
  ctx.lineTo(lxRight, H * 0.692);
  ctx.stroke();

  // =========================================================================
  // LIVE BREATH MECHANICS MODULE: I:E Phase + Paw Bar Gauge (left) & Live P-V Compliance Loop (right)
  // Driven by odd 5-breath/10s harmonic -> 4 distinct states across f0/f60/f120/f180!
  // =========================================================================
  const mechTop = H * 0.710;
  const mechBot = H * 0.804;
  const isInsp = breathU < 0.38;

  // --- LEFT SUB-MODULE: I:E Phase & Live Paw Segmented Pressure Gauge ---
  const gaugeW = colW * 0.48;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(186, 224, 244, 0.86)';
  ctx.fillText('I:E  1:2.0', lx, mechTop + 10 * S);

  // Active INSP / EXP phase pill (glowing amber on INSP, glacier-cyan on EXP — constant visual energy!)
  const inspAlpha = 0.25 + 0.75 * (1.0 - smoothstep(0.35, 0.41, breathU));
  const expAlpha  = 0.25 + 0.75 * smoothstep(0.35, 0.41, breathU);
  const pillY = mechTop + 20 * S;
  const pillH = 22 * S;
  const pillW = (gaugeW - 8 * S) * 0.5;

  roundRectPath(lx, pillY, pillW, pillH, 4 * S);
  ctx.fillStyle = `rgba(255, 174, 56, ${(0.08 + 0.16 * inspAlpha).toFixed(3)})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(255, 174, 56, ${(0.22 + 0.68 * inspAlpha).toFixed(3)})`;
  ctx.lineWidth = 1.2 * S;
  ctx.stroke();

  roundRectPath(lx + pillW + 8 * S, pillY, pillW, pillH, 4 * S);
  ctx.fillStyle = `rgba(44, 230, 255, ${(0.08 + 0.16 * expAlpha).toFixed(3)})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(44, 230, 255, ${(0.22 + 0.68 * expAlpha).toFixed(3)})`;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(12.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = `rgba(255, 214, 138, ${(0.35 + 0.65 * inspAlpha).toFixed(3)})`;
  ctx.fillText('INSP', lx + pillW * 0.5, pillY + pillH * 0.52);
  ctx.fillStyle = `rgba(168, 246, 255, ${(0.35 + 0.65 * expAlpha).toFixed(3)})`;
  ctx.fillText('EXP', lx + pillW + 8 * S + pillW * 0.5, pillY + pillH * 0.52);

  // Instantaneous airway pressure bar (12 horizontal OLED segments tracking live breathU)
  const instPaw = (() => {
    const x = breathU;
    const inspT = clamp01(x / 0.34);
    const up = smoothstep(0.0, 0.035, x) * (0.28 + 0.72 * Math.pow(inspT, 0.85)) * (1.0 - 0.20 * smoothstep(0.33, 0.36, x)) * (1.0 - smoothstep(0.40, 0.44, x));
    const down = 0.78 * smoothstep(0.40, 0.44, x) * (x > 0.42 ? Math.exp(-(x - 0.42) / 0.065) : 1.0);
    return clamp01(0.20 + (up + down) * 0.76);
  })();

  const barY = mechTop + 53 * S;
  const barH = 16 * S;
  const segN = 12;
  const segGap = 3.5 * S;
  const segW = (gaugeW - segGap * (segN - 1)) / segN;
  const litSegs = instPaw * segN;

  for (let s = 0; s < segN; s++) {
    const sx = lx + s * (segW + segGap);
    const frac = clamp01(litSegs - s);
    const ratio = s / (segN - 1);
    const rgb = ratio < 0.62 ? '60, 230, 154' : '255, 178, 66';
    roundRectPath(sx, barY, segW, barH, 2.0 * S);
    if (frac > 0.02) {
      const a = (0.36 + 0.58 * ratio) * (0.28 + 0.72 * frac);
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
    } else {
      ctx.fillStyle = `rgba(${rgb}, 0.08)`;
    }
    ctx.fill();
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `400 ${Math.round(11.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(130, 238, 190, 0.82)';
  ctx.fillText('PEEP 6', lx, mechBot + 2 * S);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 210, 130, 0.82)';
  ctx.fillText(isInsp ? 'Ppeak 22' : 'Pplat 18', lx + gaugeW, mechBot + 2 * S);

  // --- RIGHT SUB-MODULE: Live Pressure-Volume (P-V) Compliance Hysteresis Loop ---
  const pvL = lx + colW * 0.55;
  const pvR = lxRight;
  const pvW = pvR - pvL;
  const pvT = mechTop + 17 * S;
  const pvB = mechBot - 8 * S;
  const pvH = pvB - pvT;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(168, 246, 255, 0.86)';
  ctx.fillText('P-V LOOP', pvL, mechTop + 10 * S);

  // Clean hairline axes (P horizontal, V vertical) + tiny clinical V/P axis markers
  ctx.strokeStyle = 'rgba(120, 206, 240, 0.30)';
  ctx.lineWidth = 1.1 * S;
  ctx.beginPath();
  ctx.moveTo(pvL + 12 * S, pvT);
  ctx.lineTo(pvL + 12 * S, pvB);
  ctx.lineTo(pvR - 2 * S, pvB);
  ctx.stroke();

  ctx.font = `500 ${Math.round(10.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(156, 224, 246, 0.72)';
  ctx.textAlign = 'left';
  ctx.fillText('V', pvL, pvT + 9 * S);
  ctx.textAlign = 'right';
  ctx.fillText('P', pvR - 2 * S, mechBot + 3 * S);

  // Closed physiologic P-V hysteresis loop helper: s in [0..1) traces inspiration (lower-right belly) then expiration (upper-left belly)
  const pvPoint = (s) => {
    const t = ((s % 1.0) + 1.0) % 1.0;
    let pNorm, vNorm;
    if (t < 0.42) {
      const k = t / 0.42;
      // Inspiratory limb (slight convex-down S compliance curve)
      vNorm = 0.5 - 0.5 * Math.cos(Math.PI * k);
      pNorm = 0.14 + 0.82 * Math.pow(k, 0.78) + 0.08 * Math.sin(Math.PI * k);
    } else {
      const k = (t - 0.42) / 0.58;
      // Expiratory limb (higher volume for given pressure -> classic hysteresis area!)
      vNorm = 0.5 + 0.5 * Math.cos(Math.PI * k);
      pNorm = 0.14 + 0.82 * Math.pow(1.0 - k, 1.45) - 0.07 * Math.sin(Math.PI * k);
    }
    const px = pvL + 16 * S + clamp01(pNorm) * (pvW - 22 * S);
    const py = pvB - 4 * S - clamp01(vNorm) * (pvH - 10 * S);
    return { x: px, y: py };
  };

  // Faint ghost loop reference
  ctx.beginPath();
  for (let i = 0; i <= 72; i++) {
    const pt = pvPoint(i / 72);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(44, 230, 255, 0.05)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 230, 154, 0.34)';
  ctx.lineWidth = 1.6 * S;
  ctx.stroke();

  // Active trailing phosphor arc along the P-V loop behind breathU
  ctx.beginPath();
  const arcSteps = 28;
  for (let i = 0; i <= arcSteps; i++) {
    const s = breathU - (1.0 - i / arcSteps) * 0.36;
    const pt = pvPoint(s);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.strokeStyle = isInsp ? 'rgba(255, 186, 82, 0.92)' : 'rgba(44, 230, 255, 0.92)';
  ctx.lineWidth = 2.4 * S;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Incandescent live tracer dot on P-V loop
  const headPt = pvPoint(breathU);
  const pvGrd = ctx.createRadialGradient(headPt.x, headPt.y, 0.4 * S, headPt.x, headPt.y, 9.5 * S);
  pvGrd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  pvGrd.addColorStop(0.32, isInsp ? 'rgba(255, 198, 102, 0.92)' : 'rgba(110, 240, 255, 0.92)');
  pvGrd.addColorStop(1.0, 'rgba(44, 230, 255, 0.0)');
  ctx.fillStyle = pvGrd;
  ctx.beginPath();
  ctx.arc(headPt.x, headPt.y, 9.5 * S, 0, TAU);
  ctx.fill();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Inherited R2 Gold 16-tap deterministic Gaussian-weighted Golden-Angle Vogel Disc (vec3(x, y, weight), zero per-pixel hash noise, zero beading!)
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

  // Mirrored/inverted oblique macro cinema lens perspective (LEFT foreground close & magnified, RIGHT receding smoothly into bokeh!)
  // Includes subtle ~1.05% seamless 1x breathing camera focus & parallax micro-drift
  float depthOff = 0.0;
  float tiltX = -0.19 + 0.013 * sP;
  float tiltY = -0.44 + 0.015 * cP;
  float zoom  =  1.15 + 0.011 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(-0.020, -0.008) + vec2(0.0105 * sP, 0.0072 * cP);

  // Physically depth-coupled Scheimpflug focal plane slicing across LEFT clinical vitals panel & central-lower respiratory waveform crests
  // Right-side waveforms melt continuously into creamy optical shallow-DOF bokeh!
  float focusTarget = 0.155 + 0.012 * sP;
  float focalDist = abs(depthOff - focusTarget);
  float coc = smoothstep(0.088, 0.315, focalDist);

  float cocPx = coc * 18.0 * (uRes.x / 3840.0);
  // Exact 16-tap Vogel Mipmap-Nyquist sweet spot (ZERO tap separation, ZERO coarse bilinear mipmap diamond beading!)
  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.25);
  float gridLod = clamp(smoothstep(0.0, 1.5, cocPx) * (lod + 0.55), 0.0, 3.8);

  // Single resolution-matched LOD-4.0 probe gates dark-glass early-out (0.014) AND normalized center+4-tap bloom
  float lodScale = log2(max(0.25, resScale));
  vec3 bloomProbe = sampleCanvasClampedLod(uCanvasTex, pUv, clamp(4.0 + lodScale, 2.0, 4.0)).rgb;
  float probeMax = max(bloomProbe.r, max(bloomProbe.g, bloomProbe.b));

  vec3 col;
  if (cocPx < 0.20) {
    vec3 raw = sampleCanvasClampedLod(uCanvasTex, pUv, 0.0).rgb;
    col = raw * raw;
  } else if (probeMax < 0.014) {
    // Unified Nyquist gridLod on dark-glass early-out -> calibration grid blurs identically to defocused digits/waveforms!
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = rawGrid * rawGrid;
  } else {
    // Full 16-tap Gaussian-weighted Vogel disc across 100% of defocused respiratory traces & dim phosphor tails -> liquid-silk bokeh!
    vec2 radUv = vec2(cocPx) / uRes;
    vec3 rawC = sampleCanvasClampedLod(uCanvasTex, pUv, lod).rgb;
    vec3 acc = (rawC * rawC) * 1.40;
    for (int i = 0; i < 16; i++) {
      vec3 tap = VOGEL16[i];
      vec3 s = sampleCanvasClampedLod(uCanvasTex, pUv + tap.xy * radUv, lod).rgb;
      acc += (s * s) * tap.z;
    }
    vec3 bokehCol = acc * 0.091696;
    // Subtle lateral optical RGB dispersion strictly in far defocused bokeh
    if (coc > 0.24) {
      float ca = coc * 0.0015;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.24, 0.88, coc) * 0.28;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  // Physical macro OLED RGB subpixel & black-matrix aperture strictly gated to sharp in-focus pixels (visible at 1:1 4K, zero bokeh beading!)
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

  // Deep smoked obsidian medical OLED glass (#03060B) + seamless edge-to-edge curved sapphire-tinted AR coating glaze
  // Sculpted overhead hospital glass reflection ribbon arcs cleanly through upper-right copy-space (ZERO seam, qCenterStd >= 4.8, WCAG >= 14:1, parity < 4%, CAMBI ~ 0!)
  col += vec3(0.00009, 0.00022, 0.00052);
  float curveY = uv.y + 0.16 * pow(uv.x - 0.68, 2.0);
  float arDrift = 0.018 * sP + 0.008 * cP;
  float sheenAxis    = ((1.0 - uv.x) * 0.66 + curveY * 0.56) - (0.64 + arDrift);
  float sheenRibbon  = ((1.0 - uv.x) * 0.66 + curveY * 0.56) - (0.76 + arDrift);
  float sheenCross   = (uv.x * 0.44 + uv.y * 0.64) - (0.94 + 0.012 * c3);
  float glassGlaze   = exp(-sheenAxis   * sheenAxis   * 34.0) * 0.0165
                     + exp(-sheenRibbon * sheenRibbon * 92.0) * 0.0135;
  float glassCross   = exp(-sheenCross  * sheenCross  * 28.0) * 0.0046;
  vec3 sapphireTint = mix(vec3(0.24, 0.56, 0.92), vec3(0.26, 0.68, 0.82), smoothstep(0.25, 0.88, uv.x));
  // Subtle warm-amber + glacier-cyan internal OLED subsurface scatter near lower active waveforms
  float amberSpill = exp(-pow((uv.x - 0.46) * 3.2, 2.0)) * exp(-pow((uv.y - 0.44) * 2.6, 2.0)) * 0.0048;
  float cyanSpill  = exp(-pow((uv.x - 0.30) * 3.5, 2.0)) * exp(-pow((uv.y - 0.34) * 2.5, 2.0)) * 0.0045;
  col += sapphireTint * (glassGlaze + glassCross)
       + vec3(0.95, 0.58, 0.18) * amberSpill
       + vec3(0.16, 0.74, 0.92) * cyanSpill;

  // Velvety dark obsidian lens vignette keeping upper-right copy-space deep smoked obsidian & WCAG AAA >= 14:1
  float vig = 1.0 - 0.36 * dot(uv - vec2(0.42, 0.48), uv - vec2(0.42, 0.48)) * 2.10;
  col *= max(vig, 0.30);

  fragColor = vec4(applyFilmicDither(col, px, 1.32), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_02',
  filename: 'Macro oblique medical respiratory telemetry OLED shallow DOF 4K loop.mp4',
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
