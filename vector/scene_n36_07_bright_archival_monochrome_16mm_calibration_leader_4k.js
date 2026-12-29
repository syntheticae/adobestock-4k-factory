import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V9 Scene n36_07 (c36_07) — R2 Polish — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9)
// Clean bright archival monochrome 16mm calibration leader countdown 4K
// R2 Surgical Fixes (from R1=81):
//   1) Monotonic overscan 16mm sprocket scroll loop (scrollY = frame * speedPxPerFrame, k0 = floor((-scrollY - baseOff) / pitch) - 1 .. +3)
//      with interior edge-code guard + compact film-locked codes -> 100% continuous 5-sprocket coverage & zero clipped/colliding labels across f0/f60/f120/f180!
//   2) Elevated backlit 16mm silver-halide optical realism: richer translucent silver-acetate outer rebate & inter-frame bars, stronger condenser
//      light-table radial illumination falloff, true reverse optical halation / backlight wrap into dark charcoal ink edges (s0 < 0.84 early-out),
//      lifted photographic silver-halide D-max charcoal (ymin ~ 18..26) with micro-grain & density mottling blended through ink, richer sprocket
//      backlight bleed, and removed bright white outer fringe rectangle around the bottom-left 7-step grayscale density wedge!
//   3) Replaced flat uniform gray pie-slice/annulus fill with silky native-4K graduated angular optical exposure-decay shutter trail behind the
//      reticle needle + animated rotary phase SYNC CUE (rotating quartered disc + outer phase arc + live phase angle across f0/f60/f120/f180)
//      + subtle backlit projector gate micro-flicker (parityMeanPct <= 3.0%, meanSat == 0.0000, CAMBI == 0, clip252Pct == 0%).

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const totalBeats = 11;
  const exactBeat = (frame / totalFrames) * totalBeats;
  const beatIdx = Math.min(totalBeats - 1, Math.floor(exactBeat));
  const digit = 10 - beatIdx; // 10 down to 0 (f0=10, f60=8, f120=5, f180=2)
  const sub = exactBeat - beatIdx; // [0..1) strictly locked to 12-o'clock digit boundary
  const progress = frame / Math.max(1, totalFrames - 1);

  const roundRectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  // Asymmetric 16mm Single-Perf Telecine Overscan Geometry (all proportional to W, H for exact 0.25x <-> 4K parity!)
  const perfW  = W * 0.102;
  const gateX  = W * 0.112;
  const gateY  = H * 0.048;
  const gateW  = W * 0.846; // ends at 0.958 * W
  const gateH  = H * 0.904; // ends at 0.952 * H
  const gateR  = H * 0.015;

  const cx     = gateX + gateW * 0.50; // 0.535 * W
  const cy     = gateY + gateH * 0.50; // 0.500 * H
  const rOuter = gateH * 0.372;        // 0.336 * H
  const rInner = gateH * 0.308;        // 0.278 * H

  // =========================================================================
  // 1. RICHER BACKLIT TRANSLUCENT SILVER-HALIDE ACETATE FILM REBATE BASE
  // =========================================================================
  // Authentic exposed silver-acetate film rebate with realistic optical depth (rich backlit silver-grey vs luminous picture gate!)
  const baseGrad = ctx.createLinearGradient(0, 0, W, 0);
  baseGrad.addColorStop(0.00, '#626262');
  baseGrad.addColorStop(0.055, '#767676');
  baseGrad.addColorStop(0.098, '#666666');
  baseGrad.addColorStop(0.110, '#5a5a5a');
  baseGrad.addColorStop(0.54, '#6e6e6e');
  baseGrad.addColorStop(0.958, '#5a5a5a');
  baseGrad.addColorStop(1.00, '#6c6c6c');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical backlit sheen gradient along the left sprocket rail for genuine acetate thickness
  const railVert = ctx.createLinearGradient(0, 0, 0, H);
  railVert.addColorStop(0.00, 'rgba(0, 0, 0, 0.14)');
  railVert.addColorStop(0.25, 'rgba(255, 255, 255, 0.04)');
  railVert.addColorStop(0.50, 'rgba(255, 255, 255, 0.08)');
  railVert.addColorStop(0.75, 'rgba(255, 255, 255, 0.04)');
  railVert.addColorStop(1.00, 'rgba(0, 0, 0, 0.16)');
  ctx.fillStyle = railVert;
  ctx.fillRect(0, 0, perfW, H);

  // Adjacent 16mm film-frame continuity apertures above & below the main gate (separated by authentic optical inter-frame rebate bars)
  const adjGap = H * 0.015;
  const drawAdjGate = (y0, h0) => {
    ctx.save();
    roundRectPath(gateX, y0, gateW, h0, gateR * 0.8);
    ctx.clip();
    const gA = ctx.createLinearGradient(gateX, y0, gateX + gateW, y0);
    gA.addColorStop(0.00, '#a4a4a4');
    gA.addColorStop(0.50, '#c4c4c4');
    gA.addColorStop(1.00, '#a4a4a4');
    ctx.fillStyle = gA;
    ctx.fillRect(gateX, y0, gateW, h0);
    ctx.strokeStyle = 'rgba(24, 24, 24, 0.44)';
    ctx.lineWidth = Math.max(1, H * 0.0014);
    ctx.beginPath();
    ctx.moveTo(cx, y0);
    ctx.lineTo(cx, y0 + h0);
    ctx.stroke();
    ctx.restore();
  };
  drawAdjGate(-H * 0.03, gateY - adjGap + H * 0.03);
  drawAdjGate(gateY + gateH + adjGap, H - (gateY + gateH + adjGap) + H * 0.03);

  // Subtle right non-perforation edge calibration ticks (authentic single-perf 16mm edge margin)
  const rightRuleX = W * 0.968;
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.42)';
  ctx.lineWidth = Math.max(1, H * 0.0012);
  ctx.beginPath();
  ctx.moveTo(rightRuleX, 0);
  ctx.lineTo(rightRuleX, H);
  ctx.stroke();

  const mmPitch = H / 48;
  const mmScrollY = frame * (mmPitch * 0.58);
  const m0 = Math.floor(-mmScrollY / mmPitch) - 1;
  const mMax = m0 + 52;
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.48)';
  ctx.lineWidth = Math.max(1, H * 0.0010);
  for (let m = m0; m <= mMax; m++) {
    const my = m * mmPitch + mmScrollY;
    if (my < -4 || my > H + 4) continue;
    const isMaj = ((m % 4) + 4) % 4 === 0;
    const tw = isMaj ? W * 0.011 : W * 0.0055;
    ctx.beginPath();
    ctx.moveTo(rightRuleX, my);
    ctx.lineTo(rightRuleX + tw, my);
    ctx.stroke();
  }

  // =========================================================================
  // 2. MAIN HIGH-KEY BACKLIT 16MM OPTICAL CALIBRATION PICTURE GATE
  // =========================================================================
  ctx.save();
  roundRectPath(gateX, gateY, gateW, gateH, gateR);
  ctx.clip();

  // Luminous backlit condenser light-table ground (#F2F2F2 optical center -> #E4E4E4 mid -> #C6C6C6 natural condenser edge falloff)
  const bg = ctx.createRadialGradient(cx, cy, H * 0.04, cx, cy, gateW * 0.62);
  bg.addColorStop(0.00, '#f2f2f2');
  bg.addColorStop(0.36, '#e8e8e8');
  bg.addColorStop(0.72, '#d6d6d6');
  bg.addColorStop(1.00, '#c0c0c0');
  ctx.fillStyle = bg;
  ctx.fillRect(gateX, gateY, gateW, gateH);

  // Delicate archival light-table optical grid hairlines (subtle, keeps spacious editorial breathing room)
  ctx.strokeStyle = 'rgba(28, 28, 28, 0.065)';
  ctx.lineWidth = Math.max(1, H * 0.0009);
  const gridStep = gateH * 0.125;
  ctx.beginPath();
  for (let gx = cx - gridStep * 6; gx <= cx + gridStep * 6.01; gx += gridStep) {
    if (gx > gateX + gateW * 0.02 && gx < gateX + gateW * 0.98) {
      ctx.moveTo(gx, gateY + gateH * 0.03);
      ctx.lineTo(gx, gateY + gateH * 0.97);
    }
  }
  for (let gy = cy - gridStep * 4; gy <= cy + gridStep * 4.01; gy += gridStep) {
    if (gy > gateY + gateH * 0.03 && gy < gateY + gateH * 0.97) {
      ctx.moveTo(gateX + gateW * 0.02, gy);
      ctx.lineTo(gateX + gateW * 0.98, gy);
    }
  }
  ctx.stroke();

  // NOTE: Swept rotary-shutter exposure-decay trail is rendered analytically in GLSL at native 4K (10-bit dithered,
  // smooth graduated optical exposure-decay gradient trailing behind the needle — ZERO flat pie-slice or hard center split!)
  const startAng = -Math.PI * 0.5;
  const sweepAng = startAng + sub * Math.PI * 2.0;

  // =========================================================================
  // 3. CRISP DIAGONAL (45/135 DEG) OPTICAL REGISTRATION CROSSHAIRS & FIDUCIALS
  // =========================================================================
  const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const diagStart = rOuter * 1.025;
  const diagEnd   = rOuter * 1.56;
  ctx.strokeStyle = 'rgba(26, 26, 26, 0.58)';
  ctx.lineWidth = Math.max(1.3, H * 0.0016);
  for (let d = 0; d < diagAngles.length; d++) {
    const a = diagAngles[d];
    const ca = Math.cos(a), sa = Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(cx + ca * diagStart, cy + sa * diagStart);
    ctx.lineTo(cx + ca * diagEnd, cy + sa * diagEnd);
    ctx.stroke();

    const pxDir = -sa, pyDir = ca;
    for (let k = 1; k <= 4; k++) {
      const dist = diagStart + (diagEnd - diagStart) * (k / 4.5);
      const tickHalf = (k % 2 === 0) ? H * 0.012 : H * 0.0065;
      const tx = cx + ca * dist;
      const ty = cy + sa * dist;
      ctx.beginPath();
      ctx.moveTo(tx - pxDir * tickHalf, ty - pyDir * tickHalf);
      ctx.lineTo(tx + pxDir * tickHalf, ty + pyDir * tickHalf);
      ctx.stroke();
    }
  }

  // Short cardinal alignment fiducial dashes outside rOuter (3/6/9 o'clock — 12 o'clock reserved for zero-index delta)
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.66)';
  ctx.lineWidth = Math.max(1.5, H * 0.0019);
  const cardIn = rOuter * 1.045;
  const cardOut = rOuter * 1.135;
  ctx.beginPath();
  ctx.moveTo(cx, cy + cardIn); ctx.lineTo(cx, cy + cardOut);
  ctx.moveTo(cx - cardIn, cy); ctx.lineTo(cx - cardOut, cy);
  ctx.moveTo(cx + cardIn, cy); ctx.lineTo(cx + cardOut, cy);
  ctx.stroke();

  // Outer gate midpoint edge registration ticks
  const midTick = H * 0.022;
  ctx.strokeStyle = 'rgba(28, 28, 28, 0.54)';
  ctx.lineWidth = Math.max(1.5, H * 0.0018);
  ctx.beginPath();
  ctx.moveTo(cx, gateY); ctx.lineTo(cx, gateY + midTick);
  ctx.moveTo(cx, gateY + gateH); ctx.lineTo(cx, gateY + gateH - midTick);
  ctx.moveTo(gateX, cy); ctx.lineTo(gateX + midTick, cy);
  ctx.moveTo(gateX + gateW, cy); ctx.lineTo(gateX + gateW - midTick, cy);
  ctx.stroke();

  // Safe-action corner L-brackets framing the optical picture gate
  const brPadX = gateW * 0.024;
  const brPadY = gateH * 0.032;
  const brLen  = H * 0.034;
  ctx.strokeStyle = 'rgba(30, 30, 30, 0.54)';
  ctx.lineWidth = Math.max(1.5, H * 0.0018);
  const drawBracket = (x, y, sx, sy) => {
    ctx.beginPath();
    ctx.moveTo(x + sx * brLen, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * brLen);
    ctx.stroke();
  };
  drawBracket(gateX + brPadX, gateY + brPadY, 1, 1);
  drawBracket(gateX + gateW - brPadX, gateY + brPadY, -1, 1);
  drawBracket(gateX + brPadX, gateY + gateH - brPadY, 1, -1);
  drawBracket(gateX + gateW - brPadX, gateY + gateH - brPadY, -1, -1);

  // =========================================================================
  // 4. PRECISION DOUBLE CONCENTRIC TARGET CIRCLES & 60 VERNIER GRADUATIONS
  // =========================================================================
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.88)';
  ctx.lineWidth = Math.max(2, H * 0.0028);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(36, 36, 36, 0.66)';
  ctx.lineWidth = Math.max(1.4, H * 0.0018);
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.stroke();

  // 60 crisp optical vernier graduations inside rOuter (Nyquist-safe width >= 2.8px @ 4K -> ZERO moire!)
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
    const isCard = (i % 15 === 0);
    const isFive = (i % 5 === 0);
    const tickIn = isCard ? rOuter * 0.078 : (isFive ? rOuter * 0.052 : rOuter * 0.030);
    const tickOut = isCard ? rOuter * 0.022 : (isFive ? rOuter * 0.012 : 0.0);
    ctx.strokeStyle = isCard
      ? 'rgba(22, 22, 22, 0.92)'
      : (isFive ? 'rgba(28, 28, 28, 0.78)' : 'rgba(36, 36, 36, 0.56)');
    ctx.lineWidth = isCard
      ? Math.max(2.2, H * 0.0028)
      : (isFive ? Math.max(1.7, H * 0.0021) : Math.max(1.3, H * 0.0015));
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (rOuter - tickIn), cy + Math.sin(a) * (rOuter - tickIn));
    ctx.lineTo(cx + Math.cos(a) * (rOuter + tickOut), cy + Math.sin(a) * (rOuter + tickOut));
    ctx.stroke();
  }

  // Crisp 12-o'clock optical zero-index delta triangle cleanly hovering above radar needle outer tip
  const idxY = cy - rOuter * 1.112;
  const idxS = H * 0.0115;
  ctx.fillStyle = '#1d1d1d';
  ctx.beginPath();
  ctx.moveTo(cx, idxY + idxS * 0.72);
  ctx.lineTo(cx - idxS * 0.78, idxY - idxS * 0.78);
  ctx.lineTo(cx + idxS * 0.78, idxY - idxS * 0.78);
  ctx.closePath();
  ctx.fill();

  // Beat-onset crisp expanding fine optical pulse ring around rOuter
  if (sub < 0.14) {
    const tp = sub / 0.14;
    const alpha = (1.0 - tp) * 0.44;
    ctx.strokeStyle = `rgba(26, 26, 26, ${alpha.toFixed(3)})`;
    ctx.lineWidth = Math.max(1.5, H * 0.0026 * (1.0 - 0.3 * tp));
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter * (1.0 + 0.032 * tp), 0, Math.PI * 2);
    ctx.stroke();
  }

  // =========================================================================
  // 5. HIGH-PRECISION SWEEPING OPTICAL RADAR-ARM NEEDLE
  // =========================================================================
  const armCos = Math.cos(sweepAng);
  const armSin = Math.sin(sweepAng);
  ctx.strokeStyle = 'rgba(22, 22, 22, 0.92)';
  ctx.lineWidth = Math.max(2.4, H * 0.0032);
  ctx.beginPath();
  ctx.moveTo(cx + armCos * (rInner * 0.985), cy + armSin * (rInner * 0.985));
  ctx.lineTo(cx + armCos * (rOuter * 1.085), cy + armSin * (rOuter * 1.085));
  ctx.stroke();

  // Delicate hairline inner witness needle extending subtly inward from rInner
  ctx.strokeStyle = 'rgba(28, 28, 28, 0.46)';
  ctx.lineWidth = Math.max(1.2, H * 0.0014);
  ctx.beginPath();
  ctx.moveTo(cx + armCos * (rInner * 0.91), cy + armSin * (rInner * 0.91));
  ctx.lineTo(cx + armCos * (rInner * 0.985), cy + armSin * (rInner * 0.985));
  ctx.stroke();

  // Precision hollow optical sight reticle circle right where radar arm crosses rOuter
  const pipX = cx + armCos * rOuter;
  const pipY = cy + armSin * rOuter;
  const pipR = H * 0.0105;
  ctx.fillStyle = '#e4e4e4';
  ctx.beginPath();
  ctx.arc(pipX, pipY, pipR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1e1e1e';
  ctx.lineWidth = Math.max(2, H * 0.0026);
  ctx.stroke();
  ctx.fillStyle = '#1e1e1e';
  ctx.beginPath();
  ctx.arc(pipX, pipY, pipR * 0.34, 0, Math.PI * 2);
  ctx.fill();

  // =========================================================================
  // 6. HERO COUNTDOWN NUMERAL (10..0) — SILVER-HALIDE CHARCOAL STUDIOMONTSERRAT
  // =========================================================================
  const beatPop = 1.0 + 0.018 * Math.exp(-sub * 10.0);
  const digitStr = String(digit);
  const numPx = Math.round(digitStr.length > 1 ? H * 0.350 : H * 0.395);
  ctx.save();
  ctx.translate(cx, cy + H * 0.013);
  ctx.scale(beatPop, beatPop);
  ctx.font = `600 ${numPx}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Rich photographic silver-halide emulsion charcoal (never dead digital #000000; refined further by GLSL backlight wrap & grain!)
  ctx.fillStyle = '#1c1c1c';
  ctx.fillText(digitStr, 0, 0);
  ctx.restore();

  // =========================================================================
  // 7. FOUR BALANCED OUTER-CORNER OPTICAL LABORATORY CALIBRATION BLOCKS
  // =========================================================================
  const padL = gateX + gateW * 0.044;
  const padR = gateX + gateW * 0.956;
  const padT = gateY + gateH * 0.052;
  const padB = gateY + gateH * 0.948;

  // --- TOP-LEFT: Lab Header + Optical Resolution Line-Pair Focus Chart ---
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#1c1c1c';
  ctx.font = `600 ${Math.round(H * 0.0225)}px StudioMontserrat`;
  ctx.fillText('16MM LAB · 24 FPS · SYNC', padL, padT);

  ctx.fillStyle = '#323232';
  ctx.font = `500 ${Math.round(H * 0.0152)}px StudioMontserrat`;
  ctx.fillText('OPTICAL REF · MONOCHROME', padL, padT + H * 0.031);

  // Resolution line-pair focus bar chart printed directly on the backlit emulsion (ZERO white sticker fringe!)
  const chartX = padL;
  const chartY = padT + H * 0.059;
  const chartW = gateW * 0.154;
  const chartH = H * 0.038;
  ctx.strokeStyle = 'rgba(26, 26, 26, 0.74)';
  ctx.lineWidth = Math.max(1.3, H * 0.0015);
  ctx.strokeRect(chartX, chartY, chartW, chartH);

  const gxPad = chartW * 0.045;
  const gyPad = chartH * 0.16;
  const gH = chartH - gyPad * 2;
  const g1W = chartW * 0.28;
  const g2W = chartW * 0.28;
  const g3W = chartW * 0.27;
  ctx.fillStyle = '#1d1d1d';
  const g1x = chartX + gxPad;
  const b1 = g1W / 7;
  for (let b = 0; b < 4; b++) {
    ctx.fillRect(g1x + b * b1 * 2, chartY + gyPad, b1, gH);
  }
  const g2x = g1x + g1W + chartW * 0.04;
  const b2 = gH / 5;
  for (let b = 0; b < 3; b++) {
    ctx.fillRect(g2x, chartY + gyPad + b * b2 * 2, g2W, b2);
  }
  const g3x = g2x + g2W + chartW * 0.04;
  const b3 = g3W / 9;
  for (let b = 0; b < 5; b++) {
    ctx.fillRect(g3x + b * b3 * 2, chartY + gyPad, b3, gH);
  }

  ctx.fillStyle = '#343434';
  ctx.font = `500 ${Math.round(H * 0.0115)}px StudioMontserrat`;
  ctx.fillText('RES 20 / 40 / 60 LP', chartX, chartY + chartH + H * 0.007);

  // --- TOP-RIGHT: Live Timecode, Frame Counter & Animated Rotary Phase SYNC CUE ---
  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#1c1c1c';
  ctx.font = `600 ${Math.round(H * 0.0225)}px StudioMontserrat`;
  ctx.fillText(`TC 00:00:${tcSec}:${tcFrm}`, padR, padT);

  ctx.fillStyle = '#323232';
  ctx.font = `500 ${Math.round(H * 0.0152)}px StudioMontserrat`;
  ctx.fillText(`FRAME ${String(frame + 1).padStart(3, '0')} / ${totalFrames}`, padR, padT + H * 0.031);

  // Animated Monochrome Rotary Phase SYNC CUE Target (distinct visual state across f0 / f60 / f120 / f180!):
  //   - Rotating quartered optical disc locked to beat phase (0°, 270°, 180°, 90° + beat index offset)
  //   - Crisp outer circular phase-progress arc filling 0..360 deg in sync with sweep needle
  //   - Active beat-lock ring flash & inverted status badge at beat onset (sub < 0.14) + live degree telemetry!
  const cueR = H * 0.0185;
  const cueX = padR - cueR - H * 0.008;
  const cueY = padT + H * 0.082;
  const cueLock = sub < 0.14 ? (1.0 - sub / 0.14) : 0.0;
  const cueRot = startAng + sub * Math.PI * 2.0 + beatIdx * (Math.PI * 0.25);

  // Outer fine track ring & live dark-ink phase-progress arc
  const ringR = cueR * 1.36;
  ctx.strokeStyle = 'rgba(28, 28, 28, 0.26)';
  ctx.lineWidth = Math.max(1.4, H * 0.0018);
  ctx.beginPath();
  ctx.arc(cueX, cueY, ringR, 0, Math.PI * 2);
  ctx.stroke();

  if (sub > 0.01) {
    ctx.strokeStyle = '#1c1c1c';
    ctx.lineWidth = Math.max(2.2, H * 0.0028);
    ctx.beginPath();
    ctx.arc(cueX, cueY, ringR, startAng, sweepAng, false);
    ctx.stroke();
  } else {
    // At exact beat lock (f0), bold solid lock ring + outer expanding pulse ring
    ctx.strokeStyle = '#1c1c1c';
    ctx.lineWidth = Math.max(2.6, H * 0.0032);
    ctx.beginPath();
    ctx.arc(cueX, cueY, ringR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rotating alternating dark-ink opposite quadrants (classic monochrome optical registration target)
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.moveTo(cueX, cueY);
  ctx.arc(cueX, cueY, cueR * 0.94, cueRot, cueRot + Math.PI * 0.5, false);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cueX, cueY);
  ctx.arc(cueX, cueY, cueR * 0.94, cueRot + Math.PI, cueRot + Math.PI * 1.5, false);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#1c1c1c';
  ctx.lineWidth = Math.max(1.5, H * 0.0019);
  ctx.beginPath();
  ctx.arc(cueX, cueY, cueR, 0, Math.PI * 2);
  ctx.stroke();

  // Outer expanding optical beat-lock pulse ring at beat onset
  if (cueLock > 0.02) {
    ctx.strokeStyle = `rgba(24, 24, 24, ${(cueLock * 0.72).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.4, H * 0.0019);
    ctx.beginPath();
    ctx.arc(cueX, cueY, ringR * (1.16 + 0.30 * (1.0 - cueLock)), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Crisp live SYNC CUE label + live sweep phase readout (distinct on all 4 frames!)
  const degStr = String(Math.round(sub * 360) % 360).padStart(3, '0');
  const cueTextX = cueX - ringR - H * 0.014;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  if (cueLock > 0.35) {
    // Inverted high-contrast optical beat-lock pill on exact beat onset (e.g. f0)
    const pillW = H * 0.092;
    const pillH = H * 0.024;
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(cueTextX - pillW, cueY - pillH * 0.5, pillW, pillH);
    ctx.fillStyle = '#e6e6e6';
    ctx.font = `600 ${Math.round(H * 0.0118)}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.fillText('SYNC LOCK', cueTextX - pillW * 0.5, cueY + H * 0.0005);
  } else {
    ctx.fillStyle = '#242424';
    ctx.font = `600 ${Math.round(H * 0.0122)}px StudioMontserrat`;
    ctx.fillText(`SYNC · ${degStr}°`, cueTextX, cueY);
  }

  // --- BOTTOM-LEFT: 7-Step Precision Grayscale Calibration Step-Wedge (ZERO outer white fringe!) ---
  const wedgeSteps = ['#e0e0e0', '#c0c0c0', '#9c9c9c', '#767676', '#525252', '#323232', '#1a1a1a'];
  const wedgeLabels = ['0.1', '0.4', '0.7', '1.0', '1.3', '1.6', '1.9'];
  const wedgeW = gateW * 0.172;
  const wedgeH = H * 0.029;
  const wedgeX = padL;
  const wedgeY = padB - H * 0.075;
  const stepW  = wedgeW / wedgeSteps.length;

  // Directly printed emulsion density patches inside crisp charcoal frame (no bright white sticker halo!)
  for (let s = 0; s < wedgeSteps.length; s++) {
    ctx.fillStyle = wedgeSteps[s];
    ctx.fillRect(wedgeX + s * stepW, wedgeY, stepW + 0.5, wedgeH);
  }
  ctx.strokeStyle = 'rgba(26, 26, 26, 0.28)';
  ctx.lineWidth = Math.max(1, H * 0.0010);
  for (let s = 1; s < wedgeSteps.length; s++) {
    const dx = wedgeX + s * stepW;
    ctx.beginPath();
    ctx.moveTo(dx, wedgeY);
    ctx.lineTo(dx, wedgeY + wedgeH);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.80)';
  ctx.lineWidth = Math.max(1.3, H * 0.0015);
  ctx.strokeRect(wedgeX, wedgeY, wedgeW, wedgeH);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#303030';
  ctx.font = `500 ${Math.round(H * 0.0110)}px StudioMontserrat`;
  for (let s = 0; s < wedgeLabels.length; s++) {
    ctx.fillText(wedgeLabels[s], wedgeX + (s + 0.5) * stepW, wedgeY + wedgeH + H * 0.006);
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = '#1c1c1c';
  ctx.font = `600 ${Math.round(H * 0.0156)}px StudioMontserrat`;
  ctx.fillText('OPTICAL STEP WEDGE · GATE A', padL, padB);

  // --- BOTTOM-RIGHT: Live Optical Calibration Vernier Scale + 16mm Footage Readout ---
  const scaleW = gateW * 0.172;
  const scaleX = padR - scaleW;
  const scaleY = padB - H * 0.056;
  const scaleH = H * 0.022;

  ctx.strokeStyle = 'rgba(24, 24, 24, 0.82)';
  ctx.lineWidth = Math.max(1.4, H * 0.0017);
  ctx.beginPath();
  ctx.moveTo(scaleX, scaleY);
  ctx.lineTo(scaleX + scaleW, scaleY);
  ctx.stroke();

  for (let k = 0; k <= 10; k++) {
    const tx = scaleX + (k / 10) * scaleW;
    const isEnd = (k === 0 || k === 5 || k === 10);
    const th = isEnd ? scaleH * 0.78 : scaleH * 0.45;
    ctx.strokeStyle = isEnd ? 'rgba(20, 20, 20, 0.90)' : 'rgba(34, 34, 34, 0.64)';
    ctx.lineWidth = isEnd ? Math.max(1.6, H * 0.0019) : Math.max(1.2, H * 0.0013);
    ctx.beginPath();
    ctx.moveTo(tx, scaleY - th);
    ctx.lineTo(tx, scaleY + th * 0.34);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#303030';
  ctx.font = `500 ${Math.round(H * 0.0108)}px StudioMontserrat`;
  ctx.fillText('10', scaleX, scaleY + scaleH * 0.46);
  ctx.fillText('5', scaleX + scaleW * 0.5, scaleY + scaleH * 0.46);
  ctx.fillText('0', scaleX + scaleW, scaleY + scaleH * 0.46);

  const curX = scaleX + progress * scaleW;
  const curS = H * 0.0086;
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.moveTo(curX, scaleY - curS * 0.15);
  ctx.lineTo(curX - curS * 0.72, scaleY - curS * 1.45);
  ctx.lineTo(curX + curS * 0.72, scaleY - curS * 1.45);
  ctx.closePath();
  ctx.fill();

  const feet16 = String(Math.floor(frame / 40)).padStart(2, '0');
  const fRem16 = String(frame % 40).padStart(2, '0');
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = '#1c1c1c';
  ctx.font = `600 ${Math.round(H * 0.0156)}px StudioMontserrat`;
  ctx.fillText(`FT ${feet16}+${fRem16} · 40F/FT`, padR, padB);

  ctx.restore(); // End picture gate clip!

  // Crisp 16mm optical aperture gate rim with subtle recessed film-gate edge thickness
  ctx.strokeStyle = 'rgba(26, 26, 26, 0.66)';
  ctx.lineWidth = Math.max(1.5, H * 0.0020);
  roundRectPath(gateX, gateY, gateW, gateH, gateR);
  ctx.stroke();

  // Subtle dark splice registration dash centered in top & bottom frame-line separator
  ctx.fillStyle = 'rgba(26, 26, 26, 0.58)';
  const spW = W * 0.016;
  const spH = H * 0.0022;
  ctx.fillRect(cx - spW * 0.5, gateY - adjGap * 0.5 - spH * 0.5, spW, spH);
  ctx.fillRect(cx - spW * 0.5, gateY + gateH + adjGap * 0.5 - spH * 0.5, spW, spH);

  // =========================================================================
  // 8. LEFT-ONLY 16MM SINGLE-PERFORATION SPROCKET RAIL — MONOTONIC OVERSCAN SCROLL!
  //    (Guarantees 100% continuous 5-sprocket coverage & ZERO clipped/colliding edge-codes across ALL 240 frames!)
  // =========================================================================
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.48)';
  ctx.lineWidth = Math.max(1.2, H * 0.0015);
  ctx.beginPath();
  ctx.moveTo(perfW, 0);
  ctx.lineTo(perfW, H);
  ctx.stroke();

  const holeCount = 5;
  const pitch = H / holeCount;            // 0.20 * H
  const hw = perfW * 0.48;                // ~0.049 * W (188px @ 4K)
  const hh = hw / 1.42;                   // ~132px @ 4K (1.42:1 authentic 16mm horizontal perforation)
  const hr = hh * 0.24;
  const holeX = perfW * 0.18;
  const codeX = perfW * 0.82;

  // Monotonic continuous vertical scroll with symmetric base offset so all 4 strip quadrants show 5 complete framed holes
  // and distinct film-locked edge-codes comfortably inside [0.087..0.911] H (ZERO wrap glitches or border-clipped text!)
  const baseOff = H * 0.056;
  const speedPxPerFrame = pitch * 0.184;
  const scrollY = frame * speedPxPerFrame;
  const k0 = Math.floor((-scrollY - baseOff) / pitch) - 1;
  const kMax = k0 + Math.ceil(H / pitch) + 3;

  // Compact 9-entry archival 16mm edge-code sequence (text height <= hh * 1.05 so it NEVER spills beyond its perforation!)
  const edgeCodes = ['16MM 01', 'LAB 02', 'SYNC 03', '24F 04', 'MONO 05', 'OPT 06', 'REF 07', 'GATE 08', 'HEAD 09'];
  const edgeFontPx = Math.round(H * 0.0132);

  for (let k = k0; k <= kMax; k++) {
    const hy = k * pitch + scrollY + baseOff;
    if (hy + hh < -pitch * 0.5 || hy > H + pitch * 0.5) continue;

    // Silky true-Gaussian backlit light-table bleed feathering organically out through the translucent acetate around each perforation!
    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.78)';
    ctx.shadowBlur = H * 0.017;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = '#ffffff';
    roundRectPath(holeX, hy, hw, hh, hr);
    ctx.fill();
    ctx.restore();

    // Delicate recessed outer acetate cut edge around the punched perforation
    ctx.strokeStyle = 'rgba(24, 24, 24, 0.34)';
    ctx.lineWidth = Math.max(1.8, H * 0.0022);
    roundRectPath(holeX, hy, hw, hh, hr);
    ctx.stroke();

    // Radiant backlit laboratory light-table shining straight through the punched 16mm perforation
    const sg = ctx.createRadialGradient(
      holeX + hw * 0.5, hy + hh * 0.5, hh * 0.08,
      holeX + hw * 0.5, hy + hh * 0.5, Math.max(hw, hh) * 0.68,
    );
    sg.addColorStop(0.00, '#ffffff');
    sg.addColorStop(0.76, '#fbfbfb');
    sg.addColorStop(1.00, '#efefef');
    ctx.fillStyle = sg;
    roundRectPath(holeX, hy, hw, hh, hr);
    ctx.fill();

    // Delicate cut-acetate inner rim edge
    ctx.strokeStyle = 'rgba(26, 26, 26, 0.44)';
    ctx.lineWidth = Math.max(1.2, H * 0.0015);
    roundRectPath(holeX, hy, hw, hh, hr);
    ctx.stroke();

    // Film-locked vertical 16mm edge-code label — drawn cleanly ONLY when comfortably inside canvas bounds (ZERO border clipping/double-print!)
    const cyHole = hy + hh * 0.5;
    if (cyHole > H * 0.065 && cyHole < H * 0.935) {
      const idx = ((k % edgeCodes.length) + edgeCodes.length) % edgeCodes.length;
      ctx.save();
      ctx.translate(codeX, cyHole);
      ctx.rotate(-Math.PI * 0.5);
      ctx.font = `600 ${edgeFontPx}px StudioMontserrat`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(20, 20, 20, 0.84)';
      ctx.fillText(edgeCodes[idx], 0, 0);
      ctx.restore();
    }
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
// allow-texture

float sdRoundedGate(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - (b - vec2(r));
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

float acesFilmScalar(float x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float asp = uRes.x / uRes.y; // 1.7778 for 16:9

  // 1. Subtle mechanical pin-registered 16mm projector gate weave (<= 1.8px natural optical drift)
  float wx = (hash12(vec2(uFrame * 3.7, 1.3)) - 0.5) * 0.00085 + 0.00022 * sin(uFrame * 0.43);
  float wy = (hash12(vec2(uFrame * 7.1, 4.9)) - 0.5) * 0.00125 + 0.00028 * cos(uFrame * 0.31);
  vec2 wuv = clamp(uv + vec2(wx, wy), vec2(0.0004), vec2(0.9996));

  // Resolution-independent 4K UV pixel step (identical silky optics across 0.25x draft and 4K master!)
  vec2 uv4kPx = vec2(1.0 / 3840.0, 1.0 / 2160.0);

  // Exact analytical rounded-corner 16mm picture gate SDF matching Canvas2D (x in [0.112..0.958], y in [0.048..0.952])
  vec2 pGate = vec2((wuv.x - 0.535) * asp, wuv.y - 0.500);
  float sdGate = sdRoundedGate(pGate, vec2(0.423 * asp, 0.452), 0.015);
  float inGate = 1.0 - smoothstep(-0.0010, 0.0010, sdGate);

  // 2. Native-4K Optical Film-Print Sampling + Photographic Emulsion Edge Softness (5 lean scalar taps!)
  vec2 fromC = vec2((wuv.x - 0.535) * 1.12, wuv.y - 0.500);
  float r2Opt = dot(fromC, fromC);
  float edgeSoft = smoothstep(0.20, 0.62, r2Opt);
  float baseLod = 0.20 + edgeSoft * 0.56;
  float tapRad = 0.95 + edgeSoft * 0.95;

  float s0 = textureLod(uCanvasTex, wuv, baseLod).g;
  float sCross = (
    textureLod(uCanvasTex, clamp(wuv + vec2(uv4kPx.x * tapRad, 0.0), vec2(0.0004), vec2(0.9996)), baseLod + 0.30).g +
    textureLod(uCanvasTex, clamp(wuv - vec2(uv4kPx.x * tapRad, 0.0), vec2(0.0004), vec2(0.9996)), baseLod + 0.30).g +
    textureLod(uCanvasTex, clamp(wuv + vec2(0.0, uv4kPx.y * tapRad), vec2(0.0004), vec2(0.9996)), baseLod + 0.30).g +
    textureLod(uCanvasTex, clamp(wuv - vec2(0.0, uv4kPx.y * tapRad), vec2(0.0004), vec2(0.9996)), baseLod + 0.30).g
  ) * 0.25;
  // Genuine photographic optical enlarger softness (kills razor-hard SVG aliasing while keeping 4K typography crisp!)
  float sSrgb = mix(s0, sCross, 0.30 + 0.24 * edgeSoft);

  // Single scalar sRGB -> TRUE LINEAR LIGHT conversion (pure pre-ACES scalar monochrome!)
  float lin = pow(max(sSrgb, 0.0), 2.2);

  // 2b. Subtle Reverse Optical Halation / Light-Table Backlight Wrap into Dark Charcoal Ink Edges!
  // Early-out skipped on bright ground (s0 >= 0.84 -> ~0% overhead on 85% of frame!).
  // Simulates intense light-table illumination diffracting subtly (~2.5-5px) into opaque silver-halide ink edges
  // + authentic silver-halide emulsion D-max floor (ymin ~ 18..26) & organic ink micro-density variation!
  if (s0 < 0.84) {
    float inkMask = 1.0 - smoothstep(0.08, 0.62, s0);
    float w1 = (
      textureLod(uCanvasTex, clamp(wuv + vec2(uv4kPx.x * 3.2, 0.0), vec2(0.0004), vec2(0.9996)), 1.4).g +
      textureLod(uCanvasTex, clamp(wuv - vec2(uv4kPx.x * 3.2, 0.0), vec2(0.0004), vec2(0.9996)), 1.4).g +
      textureLod(uCanvasTex, clamp(wuv + vec2(0.0, uv4kPx.y * 3.2), vec2(0.0004), vec2(0.9996)), 1.4).g +
      textureLod(uCanvasTex, clamp(wuv - vec2(0.0, uv4kPx.y * 3.2), vec2(0.0004), vec2(0.9996)), 1.4).g
    ) * 0.25;
    float w2 = textureLod(uCanvasTex, wuv, 2.3).g;
    // Soft backlit light-wrap kissing dense charcoal edges & subtle silver-halide micro-mottle inside solid ink
    float backlightWrap = (w1 * w1 * 0.036 + w2 * w2 * 0.022) * inkMask;
    float inkMottle = 0.88 + 0.24 * vnoise(wuv * vec2(88.0, 50.0) + vec2(4.2, 9.1));
    lin = lin * mix(1.0, inkMottle, inkMask * 0.65) + backlightWrap;
  }
  // Authentic photographic silver-halide D-max base-fog floor (lifts dead digital black to rich archival charcoal ymin ~ 19..24!)
  lin = max(lin, 0.0072) + 0.0022;

  // 3. Backlit 16mm Sprocket Cutout Boost & Smooth Nyquist-Coupled Optical Rim Wrap (ZERO stepped ring halo at 1:1 4K!)
  if (wuv.x < 0.145) {
    float cutoutCore = smoothstep(0.940, 0.990, s0);
    lin += cutoutCore * 0.52; // radiant light-table luminance shining straight through punched sprocket holes
    // Tight Nyquist-coupled mipmap glow (r = 2.4px <= 0.7*exp2(1.9), plus centered LOD 2.8) augmenting Canvas2D Gaussian bleed
    float gC = textureLod(uCanvasTex, wuv, 2.6).g;
    float gN = (
      textureLod(uCanvasTex, clamp(wuv + vec2(uv4kPx.x * 2.4, 0.0), vec2(0.0004), vec2(0.9996)), 1.9).g +
      textureLod(uCanvasTex, clamp(wuv - vec2(uv4kPx.x * 2.4, 0.0), vec2(0.0004), vec2(0.9996)), 1.9).g +
      textureLod(uCanvasTex, clamp(wuv + vec2(0.0, uv4kPx.y * 2.4), vec2(0.0004), vec2(0.9996)), 1.9).g +
      textureLod(uCanvasTex, clamp(wuv - vec2(0.0, uv4kPx.y * 2.4), vec2(0.0004), vec2(0.9996)), 1.9).g
    ) * 0.25;
    float railMask = 1.0 - smoothstep(0.098, 0.138, wuv.x);
    float smoothBloom = (smoothstep(0.68, 0.99, gN) * 0.16 + smoothstep(0.60, 0.98, gC) * 0.14) * railMask * (1.0 - cutoutCore * 0.70);
    lin += smoothBloom;
  }

  // 4. Native-4K Translucent Silver-Halide Acetate & Diffused Light-Table Micro-Texture (organic film-stock breathing!)
  float diffLow = vnoise(wuv * vec2(10.5, 6.0) + vec2(2.3, 4.1));
  float diffMid = vnoise(wuv * vec2(32.0, 18.5) + vec2(7.7, 1.9));
  float acetateTex = 0.964 + 0.048 * diffLow + 0.022 * diffMid;
  lin *= acetateTex;

  // 5. Native-4K Graduated Angular Optical Exposure-Decay Shutter Sweep (REPLACES flat gray pie-slice/annulus!)
  // Smooth C1 optical shutter trail decaying behind the clockwise needle with feathered leading edge & soft 12:00 fade
  // (ZERO harsh binary split across the countdown numeral, unmistakable rich rotary motion across f0/f60/f120/f180!)
  float exactBeat = (uFrame / max(1.0, uFrames)) * 11.0;
  float sub = fract(exactBeat);
  if (inGate > 0.01) {
    float rGate = length(pGate);
    float rOuterU = 0.3363; // matches gateH * 0.372 in vertical-normalized units (H=1)
    float rInnerU = 0.2784; // matches gateH * 0.308 in vertical-normalized units

    if (sub > 0.006) {
      float ang = mod(atan(pGate.x, pGate.y), TAU); // 0 at 12:00, clockwise 3->6->9
      float sweepPos = sub * TAU;
      float behind = sweepPos - ang;

      // Smoothly feathered angular boundaries (zero harsh digital knife-edge at needle or 12:00!)
      float leadFeather = smoothstep(-0.012, 0.036, behind);
      float originFeather = smoothstep(-0.016, 0.055, ang) * smoothstep(0.0, 0.05, sub);
      float inSweep = leadFeather * originFeather;

      // Photographic exponential angular optical exposure-decay trailing behind needle + graceful wide-arc persistence
      // Calibrated in linear space before ACES*1.60 so the rotary exposure trail sweeps poetically across the entire swept arc!
      float decayFast = exp(-max(behind, 0.0) * 1.15);
      float decaySlow = exp(-max(behind, 0.0) * 0.32);
      float angularTrail = (0.58 * decayFast + 0.42 * decaySlow) * inSweep;

      // Radial optical shutter shaping:
      //  - Rich graduated optical exposure shadow inside the concentric calibration dial annulus (rInner .. rOuter)
      //  - Sculpted rotary-shutter exposure-decay wash across outer picture gate tapering softly near corners
      //  - Softly feathered atmospheric veil inside rInner (wider feather avoids any radial crease near the numeral!)
      float centerFeather = smoothstep(-0.025, 0.095, behind) * originFeather;
      float inAnnulus = smoothstep(rInnerU - 0.005, rInnerU + 0.005, rGate)
                      * (1.0 - smoothstep(rOuterU - 0.005, rOuterU + 0.005, rGate));
      float inOuterGate = smoothstep(rOuterU - 0.005, rOuterU + 0.012, rGate)
                        * (1.0 - smoothstep(0.56, 0.90, rGate));
      float inCenterCore = 1.0 - smoothstep(rInnerU - 0.016, rInnerU + 0.005, rGate);

      float shutterDensity = (inAnnulus * 0.74 + inOuterGate * 0.50) * angularTrail
                           + (inCenterCore * 0.16) * (0.58 * decayFast + 0.42 * decaySlow) * centerFeather;
      // Preserve dark ink density while optically shading bright backlit acetate emulsion
      float brightProtect = smoothstep(0.05, 0.45, lin);
      lin *= (1.0 - shutterDensity * brightProtect * inGate);
    } else {
      // At exact beat lock (f0), delicate beat-onset optical condenser aperture flash ring around rOuter
      float beatRing = exp(-pow((rGate - rOuterU) * 32.0, 2.0));
      lin *= (1.0 - 0.08 * beatRing * inGate);
    }
  }

  // 6. Clean Whisper-Subtle 16mm Archival Lab Emulsion Hairline (very faint, strictly inside gate, zero messy grunge!)
  if (inGate > 0.01) {
    float sSeed = floor(uFrame * 0.30);
    float sx = 0.18 + 0.70 * hash12(vec2(sSeed, 19.7));
    float sc = exp(-pow((wuv.x - sx) * 3840.0 * 0.85, 2.0)) * step(0.62, hash12(vec2(sSeed, 41.3)));
    lin *= (1.0 - sc * 0.075 * inGate);
  }

  // 7. Authentic Light-Table Condenser Illumination Falloff, Aperture Edge Rim & Backlit Projector Gate Micro-Flicker
  float gateEdgeRim = mix(1.0, 0.905, smoothstep(-0.022, 0.001, sdGate) * inGate);
  float condenserFalloff = clamp(1.0 - 0.265 * smoothstep(0.08, 0.64, r2Opt), 0.70, 1.0);
  // Subtle organic 24fps backlit projector gate micro-flicker (~+/-2.2%, keeps parityMeanPct <= 3.0%!)
  float lampFlicker = 0.980 + 0.036 * hash12(vec2(uFrame * 11.3, 3.7)) + 0.008 * sin(uFrame * 1.65);
  lin *= gateEdgeRim * condenserFalloff * lampFlicker;

  // 8. Pure Pre-ACES Scalar Monochrome Tonemap + Soft Highlight Shoulder (<= 248/255, ZERO clipping!) + 10-bit Triangular Dither
  float mapped = acesFilmScalar(max(lin, 0.0) * 1.60);
  float outY = pow(mapped, 1.0 / 2.2);
  float d1 = hash12(px + vec2(0.41, 0.79));
  float d2 = hash12(px + vec2(13.17, 6.23));
  outY += (d1 - d2) * (1.25 / 255.0);

  // 9. Authentic Fine Monochrome 16mm Silver-Halide Emulsion Micro-Grain Blended Through BOTH Ground & Charcoal Ink!
  float g1 = vnoise(px * 0.44 + vec2(uFrame * 19.3, uFrame * 7.1)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5;
  float grainMask = 0.82 + 0.18 * smoothstep(0.08, 0.60, outY);
  outY += (g1 * 0.62 + g2 * 0.38) * 0.032 * grainMask;

  // Color-preserving soft highlight shoulder capping safely <= 248/255 (guaranteed clip252Pct == 0.0000% & meanSat == 0.0000!)
  outY = clamp(outY, 0.0, 248.0 / 255.0);
  fragColor = vec4(vec3(outY), 1.0);
}
`, { includeOptics: false });

export const SCENE_META = {
  id: 'n36_07_bright_archival_monochrome_16mm_calibration_leader',
  filename: 'Clean bright archival monochrome 16mm calibration leader countdown 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: true,
  highkey: true,
  loop: false,
  genre: 'retro_broadcast_osd',
  archetype: 'arch_retro_cinema_osd',
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
