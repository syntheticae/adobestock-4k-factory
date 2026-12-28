import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 Hybrid Canvas2D->WebGL2 Scene n33_02 (c32_05, NonAI_033_drop1)
// Archetype: arch_macro_clinical_oled | Genre: science_medical | Lighting: L0_EMISSIVE_DATA | Mode: dark | 9:16 Vertical 4K loop
// Cloned & mutated 5/6 anti-similarity axes from scene_n32_02_macro_respiratory_oled_4k.js, scene_v8_donor_macro_clinical_ecg_oled_4k.js, & scene_n31_06:
//   1. silhouette_layout: True vertical 9:16 (2160x3840) steep positive-pitch oblique portrait framing (tiltX=+0.45, tiltY=+0.16) placing the multiparameter ICU cardiology monitor in the lower ~54% while opening a spotless integrated dark-obsidian clinical glass copy-space sanctuary across the upper ~44% (copy-box 0.06,0.94,0.04,0.44); Scheimpflug focal band locks squarely onto Hero HR/SpO2 numerals + Lead-II ECG trace and rolls smoothly into creamy bokeh toward the lower edges.
//   2. commercial_subject: Vertical ICU Cardiology & Hemodynamics Telemetry Monitor — Lead-II ECG (HR 72 BPM + synchronized live R-wave heartbeat bar), Pulse Oximetry Plethysmograph (SpO2 99% + live systolic pulse bar), Arterial Blood Pressure (ABP 118/76 mmHg, MAP 90 with sharp dicrotic notch), and Precordial Lead-V1 (rS complex + PI 4.2, ST +0.1 mV) under non-trademarked synthetic header "ICU CARDIAC · TELEMETRY".
//   3. palette_polarity: Deep dark-obsidian smoked clinical sapphire glass (#03070D) paired with sterile snow-white (#EFF6FF) StudioMontserrat hero numerals and 4 distinct clinical phosphor channels — surgical mint-emerald (#19E89C) Lead-II ECG, luminous ice-cyan (#28C8FF) SpO2 plethysmograph, warm coral-rose (#FF5470) ABP arterial line, and soft amber (#FFB347) Lead-V1.
//   4. micro_material: Native vertical 4K canvas2dScale=1.0 (2160x3840) bundled StudioMontserrat typography, 2-span linear-gradient continuous phosphor splines (zero overlap beads), portrait-isotropic square RGB OLED black-matrix aperture (472x840 pitch), Gaussian-weighted VOGEL16 shallow telephoto DOF with unified Nyquist gridLod early-out (probeMax < 0.014), normalized center+4-tap Mipmap-Nyquist bloom, and curved sapphire-tinted AR clinical glass glaze.
//   5. motion_kinematics: 3-epoch live sweep-overwrite cardiac traces (3 sweeps/10s -> 4 distinct cursor positions 0.12/0.87/0.62/0.37, zero T/2 repeat, exact SSIM==1.0) + beat-locked R-wave & plethysmograph segmented bars + 1x physiological vital modulation + 1.0% vertical telephoto parallax & focus breathing drift.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at full 2160x3840 4K, 0.5 at 0.25x draft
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

  // Pure black Canvas2D backing so clamped samples blend seamlessly into 32-bit GLSL smoked obsidian sapphire glass (#03070D)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // VERTICAL PORTRAIT ICU MONITOR LAYOUT BOUNDS (Lower ~54% of 9:16 screen!)
  // Upper Canvas2D [0.00 .. 0.415*H] remains 100% pure black -> spotless upper 44% obsidian copy-space sanctuary!
  // =========================================================================
  const bayL = W * 0.145;
  const bayR = W * 0.855;
  const bayW = bayR - bayL;

  const chartL = W * 0.138;
  const chartR = W * 0.862;
  const chartW = chartR - chartL;
  const gridTop = H * 0.588;
  const gridBot = H * 0.958;
  const gridH = gridBot - gridTop;

  // Delicate feathered clinical ECG millimeter grid strictly bounded to lower waveform bay
  // Smooth feathering on all 4 edges -> ZERO sharp border lines or copy-space intrusion!
  const drawFeatheredGrid = (cols, rows, lineWidthPx, alphaPeak) => {
    const vGrad = ctx.createLinearGradient(0, gridTop, 0, gridBot);
    vGrad.addColorStop(0.0, 'rgba(66, 178, 212, 0.0)');
    vGrad.addColorStop(0.10, `rgba(66, 178, 212, ${alphaPeak})`);
    vGrad.addColorStop(0.86, `rgba(66, 178, 212, ${alphaPeak})`);
    vGrad.addColorStop(1.0, 'rgba(66, 178, 212, 0.0)');

    ctx.lineWidth = Math.max(1.0, lineWidthPx * S);
    for (let gx = 0; gx <= cols; gx++) {
      const fracX = gx / cols;
      const fadeL = Math.min(1.0, fracX / 0.10);
      const fadeR = Math.min(1.0, (1.0 - fracX) / 0.10);
      const edgeMul = fadeL * fadeR;
      if (edgeMul < 0.04) continue;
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
    hGrad.addColorStop(0.0, 'rgba(66, 178, 212, 0.0)');
    hGrad.addColorStop(0.10, `rgba(66, 178, 212, ${alphaPeak})`);
    hGrad.addColorStop(0.90, `rgba(66, 178, 212, ${alphaPeak})`);
    hGrad.addColorStop(1.0, 'rgba(66, 178, 212, 0.0)');

    for (let gy = 0; gy <= rows; gy++) {
      const fracY = gy / rows;
      const fadeT = Math.min(1.0, fracY / 0.10);
      const fadeB = Math.min(1.0, (1.0 - fracY) / 0.12);
      const edgeMul = fadeT * fadeB;
      if (edgeMul < 0.04) continue;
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

  drawFeatheredGrid(20, 20, 0.95, 0.088);
  drawFeatheredGrid(5, 5, 1.30, 0.155);

  // =========================================================================
  // 3-EPOCH CONTINUOUS SWEEP-OVERWRITE KINEMATICS (3 sweeps/10s, exact SSIM==1.0!)
  // offset = 0.12 -> f0=0.12, f60=0.87, f120=0.62 (Hero still!), f180=0.37 -> ZERO T/2 repeat!
  // =========================================================================
  const sweepTotal = u * 3.0 + 0.12;
  const sweepIdx = Math.floor(sweepTotal);
  const sweepU = sweepTotal - sweepIdx;
  const currEpoch = ((sweepIdx % 3) + 3) % 3;
  const prevEpoch = (((sweepIdx - 1) % 3) + 3) % 3;
  const cursorX = chartL + sweepU * chartW;

  // Authentic cardiac cycle coordinate (3.25 beats across portrait sweep width -> large bold P-QRS-T morphology!)
  // Subtle physiological beat-to-beat respiratory sinus modulation per epoch (exact mod-3 closure -> SSIM==1.0!)
  // Calibrated so hero frame f120 (sweepU=0.62, ep=1) places the blazing scan-head right on the Lead-II R-peak crest!
  const cardiacCoord = (t, ep) => {
    const shift = ep * 0.44;
    const raw = t * 3.25 + shift - 0.147;
    const idx = Math.floor(raw);
    const x = raw - idx;
    const ampMod = 1.0 + 0.048 * Math.sin(idx * 2.15 + ep * 2.094);
    return { x, idx, ampMod };
  };

  // Channel 1: LEAD-II ECG — Authentic clinical P-wave, sharp Q-dip, tall crisp R-peak, S-dip, smooth asymmetric T-wave
  const ecgLeadII = (t, ep) => {
    const { x, ampMod } = cardiacCoord(t, ep);
    const pWave = 0.13 * Math.exp(-Math.pow((x - 0.155) / 0.036, 2));
    const qDip  = -0.15 * Math.exp(-Math.pow((x - 0.272) / 0.011, 2));
    const rPeak = 0.98 * Math.exp(-Math.pow((x - 0.302) / 0.014, 2));
    const sDip  = -0.26 * Math.exp(-Math.pow((x - 0.336) / 0.014, 2));
    const stElev = 0.032 * smoothstep(0.355, 0.405, x) * (1.0 - smoothstep(0.455, 0.515, x));
    const tWave = 0.27 * Math.exp(-Math.pow((x - 0.545) / 0.056, 2));
    return (pWave + qDip + rPeak + sDip + stElev + tWave) * ampMod;
  };

  // Channel 2: SpO2 PLETHYSMOGRAPH — Pulse transit delay (~0.17 cycle after QRS), brisk systolic crest & smooth dicrotic runoff
  const spo2Pleth = (t, ep) => {
    const { x, ampMod } = cardiacCoord(t - 0.052, ep);
    const sys = 0.86 * Math.exp(-Math.pow((x - 0.30) / 0.102, 2));
    const dic = 0.39 * Math.exp(-Math.pow((x - 0.51) / 0.138, 2));
    const base = -0.20;
    return (sys + dic + base) * (0.95 + 0.05 * ampMod);
  };

  // Channel 3: ABP ARTERIAL BLOOD PRESSURE — Sharp systolic anacrotic peak, crisp aortic valve dicrotic incisura & exponential diastole
  const abpArterial = (t, ep) => {
    const { x, ampMod } = cardiacCoord(t - 0.032, ep);
    const anacrotic = smoothstep(0.14, 0.205, x);
    const sysPeak = 0.90 * Math.exp(-Math.pow((x - 0.232) / 0.068, 2));
    const notchDip = -0.17 * Math.exp(-Math.pow((x - 0.372) / 0.024, 2));
    const dicWave = 0.48 * Math.exp(-Math.pow((x - 0.455) / 0.132, 2));
    const runoff = x > 0.455 ? 0.16 * Math.exp(-(x - 0.455) / 0.24) * (1.0 - smoothstep(0.88, 0.98, x)) : 0.0;
    const raw = (anacrotic * (sysPeak + notchDip + dicWave) + runoff) - 0.22;
    return raw * (0.94 + 0.06 * ampMod);
  };

  // Channel 4: LEAD-V1 PRECORDIAL — Distinct right-precordial rS morphology (small initial r-wave, deep crisp negative S-wave, subtle biphasic T)
  const ecgLeadV1 = (t, ep) => {
    const { x, ampMod } = cardiacCoord(t, ep);
    const pBiphasic = 0.09 * Math.exp(-Math.pow((x - 0.142) / 0.026, 2))
                    - 0.07 * Math.exp(-Math.pow((x - 0.184) / 0.024, 2));
    const rSmall = 0.28 * Math.exp(-Math.pow((x - 0.284) / 0.014, 2));
    const sDeep  = -0.88 * Math.exp(-Math.pow((x - 0.320) / 0.017, 2));
    const tMild  = 0.18 * Math.exp(-Math.pow((x - 0.540) / 0.058, 2));
    return (pBiphasic + rSmall + sDeep + tMild) * ampMod;
  };

  // Live integer-harmonic physiological vitals (1x odd harmonic -> f120 hero reads 72 BPM / 99% / 118/76 MAP 90 / PI 4.2, exact SSIM==1.0!)
  const hrVal  = Math.round(72 + 1.15 * Math.sin(phase));
  const spoVal = Math.round(99 - 0.58 * Math.max(0, Math.sin(phase + 0.1)));
  const sysVal = Math.round(118 + 1.25 * Math.sin(phase));
  const diaVal = Math.round(76 + 1.05 * Math.sin(phase + 0.12));
  const mapVal = Math.round((sysVal + 2 * diaVal) / 3);
  const piVal  = (4.2 + 0.14 * Math.sin(phase)).toFixed(1);

  // =========================================================================
  // 1. SUBTLE CLINICAL TELEMETRY HEADER (y = 0.436*H -> sits below upper 44% copy-space!)
  // =========================================================================
  const headY = H * 0.436;
  // Live R-wave beat energy right at the active Lead-II cursor + gentle odd-harmonic cardiac carrier
  const liveEcgAtCursor = Math.max(0, ecgLeadII(sweepU, currEpoch));
  const livePlethAtCursor = clamp01((spo2Pleth(sweepU, currEpoch) + 0.25) / 1.05);
  const beatFlash = clamp01(0.24 + 0.76 * Math.pow(Math.min(1.0, liveEcgAtCursor * 1.15), 0.70) + 0.14 * (0.5 + 0.5 * Math.sin(phase * 3.0 + 0.4)));
  const plethLevel = clamp01(0.24 + 0.76 * livePlethAtCursor);

  // Subtle surgical mint-emerald live cardiac pulse dot
  const dotGrd = ctx.createRadialGradient(bayL + 7 * S, headY, 1.0 * S, bayL + 7 * S, headY, 13 * S);
  dotGrd.addColorStop(0.0, `rgba(186, 255, 232, ${(0.55 + 0.45 * beatFlash).toFixed(3)})`);
  dotGrd.addColorStop(0.35, `rgba(25, 232, 156, ${(0.40 + 0.50 * beatFlash).toFixed(3)})`);
  dotGrd.addColorStop(1.0, 'rgba(25, 232, 156, 0.0)');
  ctx.fillStyle = dotGrd;
  ctx.beginPath();
  ctx.arc(bayL + 7 * S, headY, 13 * S, 0, TAU);
  ctx.fill();

  ctx.fillStyle = '#19E89C';
  ctx.beginPath();
  ctx.arc(bayL + 7 * S, headY, 3.8 * S, 0, TAU);
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(218, 238, 252, 0.88)';
  ctx.fillText('ICU CARDIAC  ·  TELEMETRY', bayL + 20 * S, headY);

  ctx.textAlign = 'right';
  ctx.font = `400 ${Math.round(13.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(154, 206, 232, 0.72)';
  ctx.fillText('25 mm/s  ·  II / V1', bayR, headY);

  // Subtle feathered hairline divider beneath header
  const topLineGrad = ctx.createLinearGradient(bayL, 0, bayR, 0);
  topLineGrad.addColorStop(0.0, 'rgba(96, 188, 224, 0.04)');
  topLineGrad.addColorStop(0.15, 'rgba(96, 188, 224, 0.24)');
  topLineGrad.addColorStop(0.85, 'rgba(96, 188, 224, 0.24)');
  topLineGrad.addColorStop(1.0, 'rgba(96, 188, 224, 0.04)');
  ctx.strokeStyle = topLineGrad;
  ctx.lineWidth = Math.max(1.0, 1.15 * S);
  ctx.beginPath();
  ctx.moveTo(bayL, H * 0.452);
  ctx.lineTo(bayR, H * 0.452);
  ctx.stroke();

  // =========================================================================
  // 2. HERO VITALS TELEMETRY DECK (y = 0.464*H .. 0.568*H — DEAD-CENTER OF RAZOR-SHARP 4K FOCAL PLANE!)
  // Sterile Snow-White (#EFF6FF) StudioMontserrat hero numerals + colored clinical accents & live beat bars
  // =========================================================================
  const leftColX = bayL;
  const rightColX = bayL + bayW * 0.535;
  const colW = bayW * 0.465;

  // --- LEFT HERO: HR 72 BPM (Surgical Mint-Emerald #19E89C accent + #EFF6FF hero numeral) ---
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#19E89C';
  roundRectPath(leftColX, H * 0.468, 4.2 * S, 18 * S, 2.0 * S);
  ctx.fill();

  ctx.font = `600 ${Math.round(18.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#19E89C';
  ctx.fillText('HR', leftColX + 12 * S, H * 0.478);

  ctx.font = `400 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 244, 212, 0.72)';
  ctx.fillText('SINUS  60-100', leftColX + 48 * S, H * 0.478);

  // Huge razor-sharp sterile snow-white StudioMontserrat numeral "72"
  ctx.font = `600 ${Math.round(100 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#EFF6FF';
  ctx.fillText(String(hrVal), leftColX - 3 * S, H * 0.535);
  const hrW = ctx.measureText(String(hrVal)).width;

  ctx.font = `500 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(25, 232, 156, 0.92)';
  ctx.fillText('BPM', leftColX + hrW + 10 * S, H * 0.535);

  // Live Synchronized R-Wave Heartbeat Segmented Bar (10 crisp OLED segments)
  const barY = H * 0.548;
  const barH = 10.5 * S;
  const segN = 10;
  const segGap = 4.2 * S;
  const barW = colW * 0.86;
  const segW = (barW - segGap * (segN - 1)) / segN;
  const hrLit = (0.30 + 0.70 * beatFlash) * segN;

  for (let s = 0; s < segN; s++) {
    const sx = leftColX + s * (segW + segGap);
    const frac = clamp01(hrLit - s);
    const ratio = s / (segN - 1);
    roundRectPath(sx, barY, segW, barH, 2.0 * S);
    if (frac > 0.02) {
      const a = (0.38 + 0.60 * ratio) * (0.28 + 0.72 * frac);
      ctx.fillStyle = `rgba(25, 232, 156, ${a.toFixed(3)})`;
    } else {
      ctx.fillStyle = 'rgba(25, 232, 156, 0.10)';
    }
    ctx.fill();
  }

  // Subtle vertical hairline divider between HR and SpO2 hero columns
  const midDivX = bayL + bayW * 0.498;
  const midDivGrad = ctx.createLinearGradient(0, H * 0.465, 0, H * 0.562);
  midDivGrad.addColorStop(0.0, 'rgba(96, 188, 224, 0.0)');
  midDivGrad.addColorStop(0.20, 'rgba(96, 188, 224, 0.22)');
  midDivGrad.addColorStop(0.80, 'rgba(96, 188, 224, 0.22)');
  midDivGrad.addColorStop(1.0, 'rgba(96, 188, 224, 0.0)');
  ctx.strokeStyle = midDivGrad;
  ctx.lineWidth = Math.max(1.0, 1.15 * S);
  ctx.beginPath();
  ctx.moveTo(midDivX, H * 0.465);
  ctx.lineTo(midDivX, H * 0.562);
  ctx.stroke();

  // --- RIGHT HERO: SpO2 99 % (Luminous Ice-Cyan #28C8FF accent + #EFF6FF hero numeral) ---
  ctx.fillStyle = '#28C8FF';
  roundRectPath(rightColX, H * 0.468, 4.2 * S, 18 * S, 2.0 * S);
  ctx.fill();

  ctx.font = `600 ${Math.round(18.0 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#28C8FF';
  ctx.fillText('SpO2', rightColX + 12 * S, H * 0.478);

  ctx.font = `400 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(164, 232, 255, 0.72)';
  ctx.fillText('PLETH  95-100', rightColX + 70 * S, H * 0.478);

  // Huge razor-sharp sterile snow-white StudioMontserrat numeral "99"
  ctx.font = `600 ${Math.round(100 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#EFF6FF';
  ctx.fillText(String(spoVal), rightColX - 3 * S, H * 0.535);
  const spoW = ctx.measureText(String(spoVal)).width;

  ctx.font = `500 ${Math.round(24 * S)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(40, 200, 255, 0.92)';
  ctx.fillText('%', rightColX + spoW + 9 * S, H * 0.535);

  // Live Synchronized Pulse Oximetry Perfusion Segmented Bar
  const spoLit = (0.30 + 0.70 * plethLevel) * segN;
  for (let s = 0; s < segN; s++) {
    const sx = rightColX + s * (segW + segGap);
    const frac = clamp01(spoLit - s);
    const ratio = s / (segN - 1);
    roundRectPath(sx, barY, segW, barH, 2.0 * S);
    if (frac > 0.02) {
      const a = (0.38 + 0.60 * ratio) * (0.28 + 0.72 * frac);
      ctx.fillStyle = `rgba(40, 200, 255, ${a.toFixed(3)})`;
    } else {
      ctx.fillStyle = 'rgba(40, 200, 255, 0.10)';
    }
    ctx.fill();
  }

  // Subtle horizontal divider above 4-channel waveform bay
  ctx.strokeStyle = topLineGrad;
  ctx.lineWidth = Math.max(1.0, 1.15 * S);
  ctx.beginPath();
  ctx.moveTo(bayL, H * 0.576);
  ctx.lineTo(bayR, H * 0.576);
  ctx.stroke();

  // =========================================================================
  // 3. 4-CHANNEL LIVE CARDIOLOGY & HEMODYNAMICS WAVEFORM BAY (y = 0.588*H .. 0.955*H)
  // Channel 1 (Lead-II ECG) in razor-sharp 4K focal plane -> Channels 2..4 glide smoothly into telephoto bokeh!
  // =========================================================================
  const channels = [
    {
      yBase: H * 0.656,
      amp: H * 0.047,
      fn: ecgLeadII,
      rgb: '25, 232, 156',
      coreRgb: '188, 255, 232',
      hex: '#19E89C',
      label: 'ECG  II',
      unit: '1.0 mV',
      headerY: H * 0.600,
      rightMetric: 'QRS 84 ms',
      rightValue: '',
      rightColor: 'rgba(164, 244, 212, 0.78)',
      lineW: 3.40,
    },
    {
      yBase: H * 0.742,
      amp: H * 0.033,
      fn: spo2Pleth,
      rgb: '40, 200, 255',
      coreRgb: '192, 244, 255',
      hex: '#28C8FF',
      label: 'PLETH  SpO2',
      unit: 'PULSE',
      headerY: H * 0.696,
      rightMetric: 'PI',
      rightValue: piVal,
      rightUnit: '%',
      rightColor: 'rgba(164, 232, 255, 0.82)',
      lineW: 3.15,
    },
    {
      yBase: H * 0.834,
      amp: H * 0.035,
      fn: abpArterial,
      rgb: '255, 84, 112',
      coreRgb: '255, 204, 214',
      hex: '#FF5470',
      label: 'ABP  ART',
      unit: 'mmHg',
      headerY: H * 0.788,
      rightMetric: `MAP ${mapVal}  ·`,
      rightValue: `${sysVal}/${diaVal}`,
      rightUnit: '',
      rightColor: 'rgba(255, 166, 180, 0.86)',
      lineW: 3.20,
    },
    {
      yBase: H * 0.908,
      amp: H * 0.035,
      fn: ecgLeadV1,
      rgb: '255, 179, 71',
      coreRgb: '255, 234, 184',
      hex: '#FFB347',
      label: 'LEAD  V1',
      unit: 'PRECORDIAL',
      headerY: H * 0.878,
      rightMetric: 'ST',
      rightValue: '+0.1',
      rightUnit: 'mV',
      rightColor: 'rgba(255, 214, 146, 0.84)',
      lineW: 3.10,
    },
  ];

  // Continuous 2-span linear-gradient phosphor waveforms (720 pts, ZERO overlap bead at wrap seam!)
  const N = 720;
  const gapFrac = 0.056;

  for (let c = 0; c < channels.length; c++) {
    const ch = channels[c];

    // Subtle feathered baseline guide
    const baseGrad = ctx.createLinearGradient(chartL, 0, chartR, 0);
    baseGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0.0)');
    baseGrad.addColorStop(0.08, `rgba(${ch.rgb}, 0.22)`);
    baseGrad.addColorStop(0.92, `rgba(${ch.rgb}, 0.18)`);
    baseGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.strokeStyle = baseGrad;
    ctx.lineWidth = Math.max(1.0, 1.1 * S);
    ctx.beginPath();
    ctx.moveTo(chartL, ch.yBase);
    ctx.lineTo(chartR, ch.yBase);
    ctx.stroke();

    // Left channel tag + unit
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = ch.hex;
    roundRectPath(bayL, ch.headerY - 12 * S, 3.6 * S, 13.5 * S, 1.8 * S);
    ctx.fill();

    ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.rgb}, 0.94)`;
    ctx.fillText(ch.label, bayL + 11 * S, ch.headerY);

    const lblW = ctx.measureText(ch.label).width;
    ctx.font = `400 ${Math.round(13.0 * S)}px StudioMontserrat`;
    ctx.fillStyle = `rgba(${ch.coreRgb}, 0.70)`;
    ctx.fillText(ch.unit, bayL + 21 * S + lblW, ch.headerY);

    // Right inline clinical telemetry readout (sterile snow-white #EFF6FF numerals + tinted clinical units!)
    ctx.textAlign = 'right';
    if (ch.rightValue) {
      let curX = bayR;
      if (ch.rightUnit) {
        ctx.font = `400 ${Math.round(13.5 * S)}px StudioMontserrat`;
        ctx.fillStyle = ch.rightColor;
        ctx.fillText(ch.rightUnit, curX, ch.headerY);
        curX -= ctx.measureText(ch.rightUnit).width + 4 * S;
      }
      ctx.font = `600 ${Math.round((c === 2 ? 25.0 : 19.5) * S)}px StudioMontserrat`;
      ctx.fillStyle = '#EFF6FF';
      ctx.fillText(ch.rightValue, curX, ch.headerY);
      curX -= ctx.measureText(ch.rightValue).width + 10 * S;

      ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
      ctx.fillStyle = ch.rightColor;
      ctx.fillText(ch.rightMetric, curX, ch.headerY);
    } else if (ch.rightMetric) {
      ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
      ctx.fillStyle = ch.rightColor;
      ctx.fillText(ch.rightMetric, bayR, ch.headerY);
    }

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
        // Gentle optical edge feather on both portrait margins
        const edgeFade = Math.min(1.0, tVal / 0.045) * Math.min(1.0, (1.0 - tVal) / 0.055);
        const alpha = (0.30 + 0.70 * persist) * (0.28 + 0.72 * edgeFade);
        g.addColorStop(frac, `rgba(${ch.rgb}, ${alpha.toFixed(3)})`);
      }

      ctx.strokeStyle = g;
      ctx.lineWidth = ch.lineW * S;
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

      // Incandescent phosphor inner core filament on fresh half behind scan-head for razor-sharp 4K OLED clarity
      const gCore = ctx.createLinearGradient(x0, 0, x1, 0);
      for (let k = 0; k <= stops; k++) {
        const frac = k / stops;
        const tVal = tStart + frac * (tEnd - tStart);
        let distBehind = sweepU - tVal;
        if (distBehind < 0) distBehind += 1.0;
        const persist = Math.pow(Math.max(0, 1.0 - distBehind / (1.0 - gapFrac)), 2.25);
        const edgeFade = Math.min(1.0, tVal / 0.045) * Math.min(1.0, (1.0 - tVal) / 0.055);
        const alpha = (0.60 * persist) * (0.25 + 0.75 * edgeFade);
        gCore.addColorStop(frac, `rgba(${ch.coreRgb}, ${alpha.toFixed(3)})`);
      }
      ctx.strokeStyle = gCore;
      ctx.lineWidth = 1.30 * S;
      ctx.stroke();
    };

    const eraseEnd = sweepU + gapFrac;
    if (eraseEnd <= 1.0) {
      drawSpan(0.0, sweepU, currEpoch);
      drawSpan(eraseEnd, 1.0, prevEpoch);
    } else {
      drawSpan(eraseEnd - 1.0, sweepU, currEpoch);
    }

    // Crisp incandescent phosphor scan-head anchored pixel-exact on (cursorX, y(sweepU, currEpoch))
    const cy = ch.yBase - ch.fn(sweepU, currEpoch) * ch.amp;
    const grd = ctx.createRadialGradient(cursorX, cy, 0.5 * S, cursorX, cy, 15.0 * S);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grd.addColorStop(0.22, `rgba(${ch.coreRgb}, 0.96)`);
    grd.addColorStop(0.52, `rgba(${ch.rgb}, 0.38)`);
    grd.addColorStop(1.0, `rgba(${ch.rgb}, 0.0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(cursorX, cy, 15.0 * S, 0, TAU);
    ctx.fill();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Inherited R1 Gold 16-tap deterministic Gaussian-weighted Golden-Angle Vogel Disc (vec3(x, y, weight), zero per-pixel hash noise!)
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
  // Portrait 9:16 (2160x3840) resolution scale: 1.0 at full 4K, 0.25 at 0.25x draft
  float resScale = uRes.x / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Steep positive-pitch oblique 100mm telephoto macro perspective for vertical 9:16 ICU monitor:
  // Upper dark-obsidian clinical glass recedes gently backward; lower waveform deck leans toward foreground lens into creamy bokeh!
  // Seamless 1.0% vertical telephoto breathing parallax drift (exact integer uPhase -> SSIM == 1.0!)
  float depthOff = 0.0;
  float tiltX =  0.48 + 0.012 * sP;
  float tiltY =  0.14 + 0.013 * cP;
  float zoom  =  1.26 + 0.011 * sP;
  vec2 pUv = projectTiltedPlaneUV(uv, tiltX, tiltY, zoom, depthOff);
  pUv += vec2(0.016, 0.072) + vec2(0.0068 * sP, 0.0096 * cP);

  // Physically depth-coupled Scheimpflug focal band landing squarely across Hero 72 BPM / 99% SpO2 vitals & Lead-II ECG trace,
  // rolling continuously into liquid-silk telephoto bokeh across ABP / Lead-V1 toward BOTH lower edges!
  float focusTarget = -0.048 + 0.011 * sP;
  float focalDist = abs(depthOff - focusTarget);
  float coc = smoothstep(0.052, 0.200, focalDist);

  float cocPx = coc * 20.0 * resScale;
  // Exact 16-tap Vogel Mipmap-Nyquist sweet spot (ZERO tap separation, ZERO coarse mipmap beading!)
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
    // Unified Nyquist gridLod on dark-glass early-out -> calibration grid blurs identically to defocused waveforms!
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = rawGrid * rawGrid;
  } else {
    // Full 16-tap Gaussian-weighted Vogel disc across defocused SpO2/ABP/V1 traces & readouts -> liquid-silk bokeh!
    vec2 radUv = vec2(cocPx) / uRes;
    vec3 rawC = sampleCanvasClampedLod(uCanvasTex, pUv, lod).rgb;
    vec3 acc = (rawC * rawC) * 1.40;
    for (int i = 0; i < 16; i++) {
      vec3 tap = VOGEL16[i];
      vec3 s = sampleCanvasClampedLod(uCanvasTex, pUv + tap.xy * radUv, lod).rgb;
      acc += (s * s) * tap.z;
    }
    vec3 bokehCol = acc * 0.091696;
    // Subtle lateral optical RGB dispersion strictly in deep lower bokeh
    if (coc > 0.24) {
      float ca = coc * 0.0018;
      float sRch = sampleCanvasClampedLod(uCanvasTex, pUv + vec2(ca, 0.0), lod).r;
      float sBch = sampleCanvasClampedLod(uCanvasTex, pUv - vec2(ca, 0.0), lod).b;
      float caMix = smoothstep(0.24, 0.88, coc) * 0.28;
      bokehCol.r = mix(bokehCol.r, sRch * sRch, caMix);
      bokehCol.b = mix(bokehCol.b, sBch * sBch, caMix);
    }
    vec3 rawGrid = sampleCanvasClampedLod(uCanvasTex, pUv, gridLod).rgb;
    col = mix(rawGrid * rawGrid, bokehCol, smoothstep(0.014, 0.028, probeMax));
  }

  // Portrait-isotropic physical macro OLED RGB subpixel & black-matrix aperture strictly inside razor-sharp focal zone
  // 472x840 pitch -> exact 4.57px square OLED pixels on 2160x3840 4K portrait canvas (crisp at 1:1 4K, zero bokeh beading!)
  float inFocus = smoothstep(2.4, 0.6, cocPx);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float subAmp = inFocus * 0.56 * smoothstep(0.32, 0.80, resScale) * smoothstep(0.022, 0.088, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(pUv.x * 472.0);
    float subY = fract(pUv.y * 840.0);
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
    col += bloom * 0.36 * bGate;
  }

  // Deep dark-obsidian smoked clinical sapphire OLED glass (#03070D) + curved hospital overhead AR glass reflection glaze
  // Arcs organically across the spotless upper 44% copy-space sanctuary (WCAG p05 >= 14:1, qCenterStd >= 5.5, parity < 4%, CAMBI ~ 0!)
  col += vec3(0.00018, 0.00046, 0.00125);
  float curveX = uv.x + 0.16 * pow(uv.y - 0.72, 2.0);
  float arDrift = 0.018 * sP + 0.008 * cP;
  float sheenAxis   = (curveX * 0.58 + uv.y * 0.62) - (0.74 + arDrift);
  float sheenRibbon = (curveX * 0.58 + uv.y * 0.62) - (0.88 + arDrift);
  float sheenCross  = ((1.0 - uv.x) * 0.46 + uv.y * 0.58) - (0.86 + 0.012 * c3);
  float glassGlaze  = exp(-sheenAxis   * sheenAxis   * 30.0) * 0.0185
                    + exp(-sheenRibbon * sheenRibbon * 82.0) * 0.0145;
  float glassCross  = exp(-sheenCross  * sheenCross  * 26.0) * 0.0052;
  vec3 sapphireTint = mix(vec3(0.16, 0.48, 0.94), vec3(0.14, 0.62, 0.88), smoothstep(0.22, 0.86, uv.y));

  // Subtle internal OLED phosphor subsurface scatter beneath the lower active cardiology traces (emerald + ice-cyan + coral whisper)
  float emSpill  = exp(-pow((uv.x - 0.44) * 2.5, 2.0)) * exp(-pow((uv.y - 0.35) * 3.2, 2.0)) * 0.0046;
  float cySpill  = exp(-pow((uv.x - 0.62) * 2.6, 2.0)) * exp(-pow((uv.y - 0.24) * 3.4, 2.0)) * 0.0042;
  float corSpill = exp(-pow((uv.x - 0.48) * 2.4, 2.0)) * exp(-pow((uv.y - 0.14) * 3.8, 2.0)) * 0.0038;
  col += sapphireTint * (glassGlaze + glassCross)
       + vec3(0.10, 0.88, 0.60) * emSpill
       + vec3(0.15, 0.76, 0.96) * cySpill
       + vec3(0.95, 0.28, 0.42) * corSpill;

  // Velvety dark obsidian lens vignette keeping upper portrait copy-space deep smoked clinical sapphire glass (WCAG AAA >= 14:1)
  vec2 vD = (uv - vec2(0.48, 0.42)) * vec2(1.0, 1.05);
  float vig = 1.0 - 0.34 * dot(vD, vD) * 2.05;
  col *= max(vig, 0.34);

  fragColor = vec4(applyFilmicDither(col, px, 1.30), 1.0);
}
`);

export const SCENE_META = {
  id: 'n33_02',
  filename: 'Macro oblique clinical ICU ECG vital signs OLED vertical DOF 4K loop.mp4',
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
  genre: 'science_medical',
  archetype: 'arch_macro_clinical_oled',
  archetypeUsed: 'arch_macro_clinical_oled',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
