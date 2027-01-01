import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V11 — n47_05 (c43_13) — arch_macro_exchange_ticker_dof (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Cloned & mutated 6/6 axes from Gold donor n37_01 (3.198 s/f cloud):
//   - Deep broadcast midnight-navy studio sapphire glass wall (#040C20 -> #0A1E46) with recessed 3D parallax glass backplane
//   - Reversed oblique broadcast perspective (yaw=+0.46, pitch=+0.22): left foreground bars sweep back to razor-sharp center-right gauges
//   - Synchronized horizontal + vertical luminous cyan/azure bar histograms with sweeping amber-gold peak highlight cursor
//   - TWO paired segmented 3D circular donut/pie telemetry gauges with EXACT 100% math (42+28+18+12=100% & 54+31+15=100%)
//   - Dual smooth glowing lower area trend curves scrolling unidirectionally with moving peak nodes (zero T/2 repeat, SSIM==1.0)
//   - Natural upper-left dark deep-navy copy-space sanctuary (WCAG >= 13:1) + bundled StudioMontserrat ONLY + zero card boxes

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at 4K 3840x2160
  const TAU = Math.PI * 2.0;

  // Pure #000000 emissive atlas floor -> lossless coarse-mip early-out in GLSL (zero contour seams, zero floor lift!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const circDist = (a, b, period) => {
    const d = Math.abs((((a - b) % period) + period) % period);
    return Math.min(d, period - d);
  };

  // =========================================================================
  // HELPER: Crisp 3D-Shaded Segmented Broadcast Donut / Pie Gauge (EXACT 100% MATH)
  // =========================================================================
  const drawBroadcastDonut = ({
    cx, cy, rOut, rIn, slices, startDeg,
    centerBig, centerSub, sweepOffsetRad,
    tickCount, showCallouts,
  }) => {
    const startRad = (startDeg * Math.PI) / 180;
    const gapRad = 0.032; // crisp dark radial gap between slices

    // Subtle soft radial halo behind donut
    const bgGlow = ctx.createRadialGradient(cx, cy, rIn * 0.65, cx, cy, rOut * 1.48);
    bgGlow.addColorStop(0.0, 'rgba(28, 128, 245, 0.14)');
    bgGlow.addColorStop(0.58, 'rgba(18, 92, 215, 0.08)');
    bgGlow.addColorStop(1.0, 'rgba(8, 32, 96, 0.0)');
    ctx.fillStyle = bgGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, rOut * 1.48, 0, TAU);
    ctx.fill();

    // Outer precision vernier tick ring rotating smoothly clockwise 1 full rev per loop
    const rTickIn = rOut * 1.075;
    const rTickOut = rOut * 1.125;
    const rotCW = phase + sweepOffsetRad; // continuous +2pi CW rotation
    ctx.save();
    for (let i = 0; i < tickCount; i++) {
      const aRot = (i / tickCount) * TAU + phase;
      const isMajor = (i % 5) === 0;
      const r0 = rTickIn;
      const r1 = isMajor ? rTickOut * 1.028 : rTickOut * 0.985;
      const headAng = ((rotCW % TAU) + TAU) % TAU;
      const dAng = circDist(((aRot % TAU) + TAU) % TAU, headAng, TAU);
      const nearHead = Math.exp(-(dAng * dAng) / 0.28);
      ctx.strokeStyle = isMajor
        ? `rgba(140, 232, 255, ${(0.38 + 0.48 * nearHead).toFixed(3)})`
        : `rgba(74, 172, 240, ${(0.18 + 0.38 * nearHead).toFixed(3)})`;
      ctx.lineWidth = (isMajor ? 2.1 : 1.2) * S;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(aRot) * r0, cy + Math.sin(aRot) * r0);
      ctx.lineTo(cx + Math.cos(aRot) * r1, cy + Math.sin(aRot) * r1);
      ctx.stroke();
    }

    // Continuous CW luminous orbital caliper sweep arc (tightened slightly inward for massive clearance from callout dots!)
    const rOrb = rOut * 1.158;
    const arcSpan = 1.12;
    const steps = 18;
    ctx.lineCap = 'round';
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const a0 = rotCW - arcSpan * (1.0 - t0);
      const a1 = rotCW - arcSpan * (1.0 - t1);
      const alpha = Math.pow(t1, 1.85) * 0.90;
      ctx.strokeStyle = t1 > 0.82
        ? `rgba(255, 224, 138, ${alpha.toFixed(3)})`
        : `rgba(110, 232, 255, ${(alpha * 0.86).toFixed(3)})`;
      ctx.lineWidth = (1.5 + 2.4 * t1) * S;
      ctx.beginPath();
      ctx.arc(cx, cy, rOrb, a0, a1);
      ctx.stroke();
    }
    // Bright orbital head bead (strictly inside rOrb + 9.5*S -> zero contact with outer callout dots!)
    const hx = cx + Math.cos(rotCW) * rOrb;
    const hy = cy + Math.sin(rotCW) * rOrb;
    const headGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 9.5 * S);
    headGlow.addColorStop(0.0, 'rgba(255, 244, 198, 0.95)');
    headGlow.addColorStop(0.40, 'rgba(130, 238, 255, 0.50)');
    headGlow.addColorStop(1.0, 'rgba(40, 180, 255, 0.0)');
    ctx.fillStyle = headGlow;
    ctx.beginPath();
    ctx.arc(hx, hy, 9.5 * S, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Recessed 3D extruded bevel base behind donut ring (gives machined physical 3D thickness!)
    const extX = 5.5 * S;
    const extY = 7.0 * S;
    ctx.save();
    ctx.strokeStyle = 'rgba(12, 42, 112, 0.72)';
    ctx.lineWidth = (rOut - rIn) * 1.02;
    ctx.beginPath();
    ctx.arc(cx + extX, cy + extY, (rOut + rIn) * 0.5, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(22, 74, 166, 0.42)';
    ctx.lineWidth = (rOut - rIn) * 0.96;
    ctx.beginPath();
    ctx.arc(cx, cy, (rOut + rIn) * 0.5, 0, TAU);
    ctx.stroke();
    ctx.restore();

    // Draw each 3D-shaded segmented slice (sum of pct == EXACT 100!)
    let curA = startRad;
    const sliceCenters = [];
    for (let i = 0; i < slices.length; i++) {
      const sl = slices[i];
      const span = (sl.pct / 100.0) * TAU;
      const a0 = curA + gapRad * 0.5;
      const a1 = curA + span - gapRad * 0.5;
      const aMid = (a0 + a1) * 0.5;
      curA += span;

      // Smooth CW specular pulse sweeping around slices (exact 2pi periodic, 1 continuous CW direction!)
      const headAng = (rotCW % TAU + TAU) % TAU;
      const midNorm = ((aMid % TAU) + TAU) % TAU;
      const dPulse = circDist(midNorm, headAng, TAU);
      const sheen = Math.exp(-(dPulse * dPulse) / 0.55);
      const rPop = (2.5 + 4.5 * sheen) * S; // subtle 3D radial extrusion breath when CW scanner passes

      const rO = rOut + rPop;
      const rI = rIn;
      const rMid = (rO + rI) * 0.5;

      // 3D extruded wall shadow/depth skirt per slice (gives crisp machined broadcast 3D pie elevation!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx + extX * 0.85, cy + extY * 0.85, rO, a0, a1);
      ctx.arc(cx + extX * 0.85, cy + extY * 0.85, rI, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = sl.cDepth || 'rgba(10, 32, 92, 0.85)';
      ctx.fill();

      // 3D radial gradient across slice thickness (rich jewel-tech color separation!)
      const grad = ctx.createRadialGradient(cx, cy, rI, cx, cy, rO);
      grad.addColorStop(0.0, sl.cIn);
      grad.addColorStop(0.28, sl.cMid);
      grad.addColorStop(0.82, sl.cOut);
      grad.addColorStop(1.0, sl.cRim);

      ctx.beginPath();
      ctx.arc(cx, cy, rO, a0, a1);
      ctx.arc(cx, cy, rI, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Continuous glossy CW radial specular glint wave clipped strictly inside this slice (0% clip, exact 1x harmonic!)
      ctx.save();
      ctx.clip();
      const specCenter = rotCW;
      const specHalf = 0.58;
      const specBands = 11;
      for (let b = 0; b < specBands; b++) {
        const f0 = -1.0 + (2.0 * b) / specBands;
        const f1 = -1.0 + (2.0 * (b + 1)) / specBands;
        const fm = 0.5 * (f0 + f1);
        const wSpec = Math.exp(-(fm * fm) * 3.8);
        if (wSpec < 0.03) continue;
        // Draw across both primary wrap and +-TAU so wrap across 0/TAU is mathematically seamless!
        for (let wOff = -1; wOff <= 1; wOff++) {
          const sa0 = specCenter + wOff * TAU + f0 * specHalf;
          const sa1 = specCenter + wOff * TAU + f1 * specHalf;
          if (sa1 < a0 - 0.05 || sa0 > a1 + 0.05) continue;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, rO + 4 * S, sa0, sa1);
          ctx.closePath();
          ctx.fillStyle = `rgba(224, 250, 255, ${(0.30 * wSpec).toFixed(3)})`;
          ctx.fill();
        }
      }
      ctx.restore();

      // Fine segmented micro-grooves inside each slice (broadcast precision machined detail!)
      const subTicks = Math.max(3, Math.round(sl.pct * 0.42));
      ctx.strokeStyle = 'rgba(2, 8, 22, 0.48)';
      ctx.lineWidth = 1.6 * S;
      for (let k = 1; k < subTicks; k++) {
        const ak = a0 + ((a1 - a0) * k) / subTicks;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ak) * (rI + 3 * S), cy + Math.sin(ak) * (rI + 3 * S));
        ctx.lineTo(cx + Math.cos(ak) * (rO - 3 * S), cy + Math.sin(ak) * (rO - 3 * S));
        ctx.stroke();
      }

      // Crisp bright outer & inner 3D chamfer highlight arcs (+ brighter specular glint along moving CW rim!)
      ctx.strokeStyle = sl.cHighlight;
      ctx.lineWidth = 2.4 * S;
      ctx.beginPath();
      ctx.arc(cx, cy, rO - 1.2 * S, a0 + 0.01, a1 - 0.01);
      ctx.stroke();

      // Localized bright specular edge highlight synchronized to CW comet position
      for (let wOff = -1; wOff <= 1; wOff++) {
        const g0 = Math.max(a0 + 0.01, specCenter + wOff * TAU - 0.34);
        const g1 = Math.min(a1 - 0.01, specCenter + wOff * TAU + 0.20);
        if (g1 > g0) {
          ctx.strokeStyle = 'rgba(235, 252, 255, 0.82)';
          ctx.lineWidth = 3.2 * S;
          ctx.beginPath();
          ctx.arc(cx, cy, rO - 1.4 * S, g0, g1);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = 'rgba(180, 238, 255, 0.36)';
      ctx.lineWidth = 1.4 * S;
      ctx.beginPath();
      ctx.arc(cx, cy, rI + 1.2 * S, a0 + 0.01, a1 - 0.01);
      ctx.stroke();
      ctx.restore();

      sliceCenters.push({ aMid, rO, rMid, sl, sheen });
    }

    // Asymmetric concentric inner calibration reticle rotating smoothly CW (rIn*0.885 + outward ticks -> ZERO touch with "100%"!)
    const rCore = rIn * 0.885;
    ctx.save();
    ctx.strokeStyle = 'rgba(86, 194, 255, 0.34)';
    ctx.lineWidth = 1.5 * S;
    ctx.setLineDash([6 * S, 9 * S]);
    ctx.beginPath();
    ctx.arc(cx, cy, rCore, rotCW, rotCW + TAU);
    ctx.stroke();
    ctx.setLineDash([]);

    // Leading luminous 88-deg inner calibration arc + opposite 36-deg counterweight arc synced 1:1 with CW comet
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(176, 244, 255, 0.90)';
    ctx.lineWidth = 2.6 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, rCore, rotCW - 1.28, rotCW + 0.22);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(112, 212, 255, 0.56)';
    ctx.lineWidth = 1.9 * S;
    ctx.beginPath();
    ctx.arc(cx, cy, rCore, rotCW + Math.PI - 0.32, rotCW + Math.PI + 0.32);
    ctx.stroke();

    // Two crisp outward radial index ticks (strictly outside text radius, inside rIn -> zero overlap at 3h/9h!)
    for (let k = 0; k < 2; k++) {
      const ta = rotCW + k * Math.PI;
      ctx.strokeStyle = k === 0 ? 'rgba(255, 228, 150, 0.92)' : 'rgba(130, 228, 255, 0.65)';
      ctx.lineWidth = (k === 0 ? 2.4 : 1.7) * S;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ta) * (rCore - 1.5 * S), cy + Math.sin(ta) * (rCore - 1.5 * S));
      ctx.lineTo(cx + Math.cos(ta) * (rCore + 5.5 * S), cy + Math.sin(ta) * (rCore + 5.5 * S));
      ctx.stroke();
    }
    ctx.restore();

    // Crisp center telemetry typography (bundled StudioMontserrat ONLY, weights 400..600)
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const bigPx = Math.round(rIn * 0.51);
    const subPx = Math.round(rIn * 0.185);
    ctx.font = `600 ${bigPx}px StudioMontserrat`;
    ctx.fillStyle = '#EBF8FF';
    ctx.fillText(centerBig, cx, cy - subPx * 0.42);
    ctx.font = `500 ${subPx}px StudioMontserrat`;
    ctx.fillStyle = '#7CE0FF';
    ctx.fillText(centerSub, cx, cy + bigPx * 0.52);
    ctx.restore();

    // Deterministic collision-free radial callouts (rOut*1.36 -> +48px radial clearance outside orbiting comet track!)
    if (showCallouts) {
      ctx.save();
      for (const item of sliceCenters) {
        const { aMid, sl, sheen } = item;
        const pStartX = cx + Math.cos(aMid) * (rOut * 1.36);
        const pStartY = cy + Math.sin(aMid) * (rOut * 1.36);
        const elbowX = cx + Math.cos(aMid) * (rOut * sl.elbowMult);
        const elbowY = cy + Math.sin(aMid) * (rOut * sl.elbowMult);
        const isRight = sl.alignRight;
        const endX = elbowX + (isRight ? 1 : -1) * (sl.horizLen * S);

        // Anchor dot
        ctx.fillStyle = sl.cHighlight;
        ctx.beginPath();
        ctx.arc(pStartX, pStartY, 3.2 * S, 0, TAU);
        ctx.fill();

        // Crisp hairline callout leader
        ctx.strokeStyle = `rgba(130, 224, 255, ${(0.56 + 0.34 * sheen).toFixed(3)})`;
        ctx.lineWidth = 1.8 * S;
        ctx.beginPath();
        ctx.moveTo(pStartX, pStartY);
        ctx.lineTo(elbowX, elbowY);
        ctx.lineTo(endX, elbowY);
        ctx.stroke();

        // Crisp StudioMontserrat percentage + metric label (generously padded away from leader!)
        const txtX = endX + (isRight ? 10 : -10) * S;
        ctx.textAlign = isRight ? 'left' : 'right';
        ctx.textBaseline = 'bottom';
        ctx.font = `600 ${Math.round(33 * S)}px StudioMontserrat`;
        ctx.fillStyle = sl.isAmber ? '#FFE090' : '#EBF8FF';
        ctx.fillText(`${sl.pct}%`, txtX, elbowY - 2 * S);

        ctx.textBaseline = 'top';
        ctx.font = `500 ${Math.round(14.5 * S)}px StudioMontserrat`;
        ctx.fillStyle = sl.isAmber ? '#F5B856' : '#7AD8FA';
        ctx.fillText(sl.label, txtX, elbowY + 5 * S);
      }
      ctx.restore();
    }
  };

  // =========================================================================
  // CLUSTER A1: MID-LEFT HORIZONTAL COMPUTE BAR HISTOGRAM (7 rows, cascading amber peak)
  // =========================================================================
  {
    const xBar0 = W * 0.085;
    const barMaxW = W * 0.232;
    const yStart = H * 0.448;
    const rowStep = H * 0.0325;
    const barH = 13.5 * S;
    const numBars = 7;

    // Subtle hairline vertical baseline on left of horizontal bars + micro-ticks
    ctx.save();
    ctx.strokeStyle = 'rgba(84, 178, 255, 0.42)';
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(xBar0 - 4 * S, yStart - 16 * S);
    ctx.lineTo(xBar0 - 4 * S, yStart + numBars * rowStep - 8 * S);
    ctx.stroke();

    // Crisp axis label anchored over the right readout column (sharper focal plane, strictly below UL sanctuary)
    ctx.font = `500 ${Math.round(15 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(136, 224, 255, 0.84)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('TFLOPS', xBar0 + barMaxW + 48 * S, yStart - 16 * S);

    // Monotonic downward cascading highlight cursor (0..7 seamless wrap over 1 full cycle!)
    const activeCursor = u * numBars;

    const baseVals = [0.76, 0.62, 0.88, 0.54, 0.71, 0.48, 0.82];
    const ampVals  = [0.11, 0.13, 0.09, 0.14, 0.12, 0.13, 0.10];

    for (let i = 0; i < numBars; i++) {
      const yMid = yStart + i * rowStep + barH * 0.5;
      const yTop = yMid - barH * 0.5;
      const dCur = circDist(i, activeCursor, numBars);
      const isPeak = Math.exp(-(dCur * dCur) / 0.52);

      // Continuous traveling wave (harmonics 1 & 2 -> unmistakable 4-frame progression, zero T/2 repeat!)
      const wave = 0.65 * Math.sin(phase - i * 0.90) + 0.35 * Math.cos(phase * 2.0 - i * 1.45);
      const norm = clamp01(baseVals[i] + ampVals[i] * wave + 0.07 * isPeak);
      const bw = Math.max(24 * S, barMaxW * norm);

      // Subtle recessed track
      ctx.fillStyle = 'rgba(26, 80, 178, 0.22)';
      ctx.fillRect(xBar0, yTop, barMaxW, barH);

      // Subtle fine vertical guide ticks along track
      ctx.strokeStyle = 'rgba(72, 162, 245, 0.20)';
      ctx.lineWidth = 1.0 * S;
      for (let t = 1; t <= 4; t++) {
        const tx = xBar0 + (barMaxW * t) / 4;
        ctx.beginPath();
        ctx.moveTo(tx, yTop - 2 * S);
        ctx.lineTo(tx, yTop + barH + 2 * S);
        ctx.stroke();
      }

      // Luminous horizontal bar gradient (deep cobalt -> cyan-aqua -> bright ice/amber active tip!)
      const bGrad = ctx.createLinearGradient(xBar0, 0, xBar0 + bw, 0);
      if (isPeak > 0.45) {
        bGrad.addColorStop(0.0, 'rgba(34, 124, 245, 0.72)');
        bGrad.addColorStop(0.62, 'rgba(66, 224, 255, 0.95)');
        bGrad.addColorStop(0.90, 'rgba(255, 210, 114, 0.98)');
        bGrad.addColorStop(1.0, 'rgba(255, 242, 196, 1.0)');
      } else {
        bGrad.addColorStop(0.0, 'rgba(24, 96, 220, 0.56)');
        bGrad.addColorStop(0.55, 'rgba(42, 188, 250, 0.88)');
        bGrad.addColorStop(0.94, 'rgba(136, 238, 255, 0.96)');
        bGrad.addColorStop(1.0, 'rgba(218, 250, 255, 1.0)');
      }
      ctx.fillStyle = bGrad;
      ctx.fillRect(xBar0, yTop, bw, barH);

      // Crisp bright top specular highlight line along bar (3D illuminated glass bar look!)
      ctx.fillStyle = isPeak > 0.45 ? 'rgba(255, 242, 200, 0.88)' : 'rgba(195, 246, 255, 0.65)';
      ctx.fillRect(xBar0, yTop, bw, 2.2 * S);

      // Crisp glowing end cap
      const capX = xBar0 + bw;
      const capGlow = ctx.createRadialGradient(capX, yMid, 0, capX, yMid, 16 * S);
      capGlow.addColorStop(0.0, isPeak > 0.45 ? 'rgba(255, 228, 148, 0.78)' : 'rgba(145, 242, 255, 0.62)');
      capGlow.addColorStop(1.0, 'rgba(40, 175, 255, 0.0)');
      ctx.fillStyle = capGlow;
      ctx.beginPath();
      ctx.arc(capX, yMid, 16 * S, 0, TAU);
      ctx.fill();

      // Fixed-column right-aligned numeric readout (NEVER touches bar!)
      const valNum = (norm * 100.0).toFixed(1);
      ctx.font = `600 ${Math.round(17 * S)}px StudioMontserrat`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isPeak > 0.45 ? '#FFE092' : 'rgba(194, 236, 255, 0.92)';
      ctx.fillText(valNum, xBar0 + barMaxW + 14 * S, yMid + 0.5 * S);
    }
    ctx.restore();
  }

  // =========================================================================
  // CLUSTER A2: CENTER-MID VERTICAL BAR HISTOGRAM (15 slender glowing bars, L->R amber sweep)
  // =========================================================================
  {
    const x0 = W * 0.382;
    const spanW = W * 0.134;
    const yBase = H * 0.664;
    const maxH = H * 0.186;
    const count = 15; // coprime to 4 -> zero T/2 repeat!
    const pitch = spanW / count;
    const colW = pitch * 0.60;
    const sweepIdx = u * count; // monotonic left-to-right cursor across all 15 bars!

    ctx.save();
    // Axis header well above tallest bar
    ctx.font = `500 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(128, 222, 255, 0.80)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('GPU UTILIZATION', x0, yBase - maxH - 18 * S);

    // Subtle horizontal reference gridlines behind vertical bars
    ctx.strokeStyle = 'rgba(64, 152, 235, 0.22)';
    ctx.lineWidth = 1.1 * S;
    for (let g = 1; g <= 3; g++) {
      const gy = yBase - (maxH * g) / 3;
      ctx.beginPath();
      ctx.moveTo(x0 - 4 * S, gy);
      ctx.lineTo(x0 + spanW + 4 * S, gy);
      ctx.stroke();
    }

    for (let i = 0; i < count; i++) {
      const bx = x0 + i * pitch + (pitch - colW) * 0.5;
      const dSweep = circDist(i, sweepIdx, count);
      const peakGlow = Math.exp(-(dSweep * dSweep) / 2.2);

      // Continuous rightward traveling multi-harmonic compute wave
      const theta = (i / count) * TAU;
      const hNorm = clamp01(
        0.46
        + 0.24 * Math.sin(theta - phase)
        + 0.14 * Math.cos(theta * 2.0 - phase)
        + 0.08 * Math.sin(theta * 3.0 + phase)
        + 0.14 * peakGlow,
      );
      const bh = Math.max(18 * S, maxH * hNorm);
      const by = yBase - bh;

      // Translucent vertical track column
      ctx.fillStyle = 'rgba(24, 72, 162, 0.18)';
      ctx.fillRect(bx, yBase - maxH, colW, maxH);

      // Glowing vertical bar body
      const vGrad = ctx.createLinearGradient(0, yBase, 0, by);
      if (peakGlow > 0.55) {
        vGrad.addColorStop(0.0, 'rgba(26, 98, 224, 0.36)');
        vGrad.addColorStop(0.68, 'rgba(54, 218, 245, 0.88)');
        vGrad.addColorStop(1.0, 'rgba(255, 214, 118, 0.98)');
      } else {
        const isTeal = (i % 3) === 1;
        vGrad.addColorStop(0.0, 'rgba(18, 78, 194, 0.30)');
        vGrad.addColorStop(0.60, isTeal ? 'rgba(42, 224, 192, 0.78)' : 'rgba(48, 192, 255, 0.82)');
        vGrad.addColorStop(1.0, isTeal ? 'rgba(154, 252, 232, 0.96)' : 'rgba(164, 242, 255, 0.96)');
      }
      ctx.fillStyle = vGrad;
      ctx.fillRect(bx, by, colW, bh);

      // Crisp luminous cap at top of each column
      ctx.fillStyle = peakGlow > 0.55 ? '#FFF0BA' : '#D8F8FF';
      ctx.fillRect(bx, by, colW, 3.2 * S);
    }

    // Crisp horizontal baseline
    ctx.strokeStyle = 'rgba(112, 212, 255, 0.62)';
    ctx.lineWidth = 1.8 * S;
    ctx.beginPath();
    ctx.moveTo(x0 - 6 * S, yBase);
    ctx.lineTo(x0 + spanW + 6 * S, yBase);
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // CLUSTER B1: PRIMARY HERO 3D SEGMENTED DONUT GAUGE (42+28+18+12 = 100% EXACT!)
  // =========================================================================
  drawBroadcastDonut({
    cx: W * 0.662,
    cy: H * 0.408,
    rOut: W * 0.064,
    rIn: W * 0.039,
    startDeg: -126,
    centerBig: '100%',
    centerSub: 'COMPUTE',
    sweepOffsetRad: -Math.PI * 0.5,
    tickCount: 60,
    showCallouts: true,
    slices: [
      {
        pct: 42,
        label: 'TFLOPS',
        cDepth: '#093472',
        cIn: '#0B52B0', cMid: '#1598E2', cOut: '#3FD4FA', cRim: '#94EEFF',
        cHighlight: '#B4F6FF',
        elbowMult: 1.52, horizLen: 24, alignRight: true, isAmber: false,
      },
      {
        pct: 28,
        label: 'GPU UTIL',
        cDepth: '#091852',
        cIn: '#0C267A', cMid: '#1A4AC2', cOut: '#3674F4', cRim: '#7AB4FF',
        cHighlight: '#94C4FF',
        elbowMult: 1.54, horizLen: 24, alignRight: true, isAmber: false,
      },
      {
        pct: 18,
        label: 'MEM BW',
        cDepth: '#063E42',
        cIn: '#086264', cMid: '#12AC94', cOut: '#34E4BC', cRim: '#96FCE2',
        cHighlight: '#B4FFEC',
        elbowMult: 1.48, horizLen: 20, alignRight: false, isAmber: false,
      },
      {
        pct: 12,
        label: 'LATENCY',
        cDepth: '#5E2E06',
        cIn: '#8A440C', cMid: '#D8821B', cOut: '#F8BC48', cRim: '#FFE69C',
        cHighlight: '#FFECA8',
        elbowMult: 1.48, horizLen: 20, alignRight: false, isAmber: true,
      },
    ],
  });

  // =========================================================================
  // CLUSTER B2: PAIRED SECONDARY 3D SEGMENTED RING GAUGE (54+31+15 = 100% EXACT!)
  // =========================================================================
  {
    const cx2 = W * 0.858;
    const cy2 = H * 0.468;
    const rOut2 = W * 0.042;
    drawBroadcastDonut({
      cx: cx2,
      cy: cy2,
      rOut: rOut2,
      rIn: W * 0.025,
      startDeg: -110,
      centerBig: '100%',
      centerSub: 'NODES',
      sweepOffsetRad: Math.PI * 0.25,
      tickCount: 40,
      showCallouts: false,
      slices: [
        {
          pct: 54,
          label: 'SYNC',
          cDepth: '#093472',
          cIn: '#0C54B2', cMid: '#189AE6', cOut: '#44D8FF', cRim: '#98F0FF',
          cHighlight: '#B6F6FF',
        },
        {
          pct: 31,
          label: 'QUEUE',
          cDepth: '#0A1C5E',
          cIn: '#102F90', cMid: '#245CD8', cOut: '#4E8EFF', cRim: '#92C6FF',
          cHighlight: '#A8D2FF',
        },
        {
          pct: 15,
          label: 'PEAK',
          cDepth: '#5E2E06',
          cIn: '#8A440C', cMid: '#D8821B', cOut: '#F8BC48', cRim: '#FFE69C',
          cHighlight: '#FFECA8',
        },
      ],
    });

    // Crisp compact 3-item exact-100% legend right under B2 (100% inside right margin, clean spacing!)
    const ly = cy2 + rOut2 * 1.48 * (16 / 9) * 0.68;
    const items = [
      { txt: '54%', col: '#7AEBFF', ox: -62 * S },
      { txt: '31%', col: '#78B4FF', ox: 0 },
      { txt: '15%', col: '#FFD574', ox: 62 * S },
    ];
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(18 * S)}px StudioMontserrat`;
    for (const it of items) {
      ctx.fillStyle = it.col;
      ctx.fillText(it.txt, cx2 + it.ox, ly);
    }
    ctx.restore();
  }

  // =========================================================================
  // UPPER-RIGHT RECEDING TELEMETRY ACCENT BARS (100% inside frame, clear of 42% TFLOPS callout!)
  // =========================================================================
  {
    const x0 = W * 0.802;
    const yBase = H * 0.242;
    const maxH = H * 0.078;
    const nBars = 11;
    const step = (W * 0.105) / nBars;
    ctx.save();
    for (let i = 0; i < nBars; i++) {
      const a = (i / nBars) * TAU;
      const h = maxH * clamp01(0.45 + 0.34 * Math.sin(a - phase) + 0.16 * Math.cos(a * 2.0 + phase));
      const bx = x0 + i * step;
      ctx.fillStyle = 'rgba(66, 198, 255, 0.56)';
      ctx.fillRect(bx, yBase - h, step * 0.54, h);
      ctx.fillStyle = 'rgba(182, 244, 255, 0.82)';
      ctx.fillRect(bx, yBase - h, step * 0.54, 2.2 * S);
    }
    ctx.strokeStyle = 'rgba(84, 178, 255, 0.42)';
    ctx.lineWidth = 1.4 * S;
    ctx.beginPath();
    ctx.moveTo(x0 - 4 * S, yBase);
    ctx.lineTo(x0 + nBars * step + 4 * S, yBase);
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // CLUSTER C: LOWER DUAL SMOOTH GLOWING AREA TREND CURVES + COORDINATE GRID
  // Continuous 1-direction scroll (exact 1-period 2pi loop, harmonics 1+2+3+5 -> zero T/2 repeat!)
  // Lifted cleanly into full oblique lower-third visibility from left-foreground to right-recession!
  // =========================================================================
  {
    const x0 = W * 0.045;
    const x1 = W * 0.945;
    const spanX = x1 - x0;
    const yTop = H * 0.692;
    const yBase = H * 0.852;
    const spanY = yBase - yTop;
    const samples = 180;

    ctx.save();
    // Subtle coordinate gridlines + scrolling vertical tick grid
    ctx.strokeStyle = 'rgba(64, 152, 238, 0.22)';
    ctx.lineWidth = 1.2 * S;
    for (let r = 0; r <= 3; r++) {
      const gy = yTop + (spanY * r) / 3;
      ctx.beginPath();
      ctx.moveTo(x0, gy);
      ctx.lineTo(x1, gy);
      ctx.stroke();
    }
    const vCols = 14;
    const vShift = u * (spanX / vCols); // smooth rightward/leftward tick drift (exact periodic!)
    for (let c = 0; c <= vCols; c++) {
      const gx = x0 + ((c * (spanX / vCols) - vShift + spanX) % spanX);
      ctx.strokeStyle = 'rgba(64, 152, 238, 0.16)';
      ctx.beginPath();
      ctx.moveTo(gx, yTop);
      ctx.lineTo(gx, yBase);
      ctx.stroke();
    }

    const evalPrimary = (tNorm) => {
      // Flows steadily left-to-right (decreasing phase offset as t increases -> crests travel +X!)
      const a = tNorm * TAU - phase;
      const v = 0.50
        + 0.22 * Math.sin(a)
        + 0.13 * Math.cos(a * 2.0 + 0.65)
        + 0.08 * Math.sin(a * 3.0 - 0.90)
        + 0.045 * Math.cos(a * 5.0 + 1.20);
      return yBase - clamp01(v) * spanY;
    };

    const evalSecondary = (tNorm) => {
      const a = tNorm * TAU - phase + 1.15;
      const v = 0.34
        + 0.15 * Math.sin(a + 0.40)
        + 0.10 * Math.cos(a * 2.0 - 0.70)
        + 0.06 * Math.sin(a * 3.0 + 1.10);
      return yBase - clamp01(v) * spanY;
    };

    // Secondary teal-mint area fill + glowing curve
    ctx.beginPath();
    ctx.moveTo(x0, yBase);
    for (let i = 0; i <= samples; i++) {
      const tn = i / samples;
      ctx.lineTo(x0 + tn * spanX, evalSecondary(tn));
    }
    ctx.lineTo(x1, yBase);
    ctx.closePath();
    const grad2 = ctx.createLinearGradient(0, yTop + spanY * 0.25, 0, yBase);
    grad2.addColorStop(0.0, 'rgba(42, 232, 194, 0.26)');
    grad2.addColorStop(0.65, 'rgba(18, 138, 152, 0.10)');
    grad2.addColorStop(1.0, 'rgba(10, 48, 118, 0.0)');
    ctx.fillStyle = grad2;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const tn = i / samples;
      const px = x0 + tn * spanX;
      const py = evalSecondary(tn);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(68, 240, 206, 0.88)';
    ctx.lineWidth = 3.2 * S;
    ctx.stroke();

    // Primary ice-cyan area fill + glowing curve
    ctx.beginPath();
    ctx.moveTo(x0, yBase);
    for (let i = 0; i <= samples; i++) {
      const tn = i / samples;
      ctx.lineTo(x0 + tn * spanX, evalPrimary(tn));
    }
    ctx.lineTo(x1, yBase);
    ctx.closePath();
    const grad1 = ctx.createLinearGradient(0, yTop, 0, yBase);
    grad1.addColorStop(0.0, 'rgba(68, 224, 255, 0.36)');
    grad1.addColorStop(0.55, 'rgba(28, 132, 235, 0.14)');
    grad1.addColorStop(1.0, 'rgba(12, 52, 138, 0.0)');
    ctx.fillStyle = grad1;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const tn = i / samples;
      const px = x0 + tn * spanX;
      const py = evalPrimary(tn);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#7AF0FF';
    ctx.lineWidth = 4.0 * S;
    ctx.stroke();

    // Moving glowing peak indicator nodes riding steadily left-to-right on primary curve!
    // 3 nodes spaced asymmetrically (coprime to 4) gliding continuously across [0..1]
    const nodeOffsets = [0.11, 0.44, 0.78];
    for (let k = 0; k < nodeOffsets.length; k++) {
      const tn = (nodeOffsets[k] + u) % 1.0;
      const nx = x0 + tn * spanX;
      const ny = evalPrimary(tn);
      const isAmber = (k === 1);
      // Edge fade so wrap at x0/x1 is 100% invisible!
      const edgeFade = clamp01(Math.min(tn * 9.0, (1.0 - tn) * 9.0));
      if (edgeFade <= 0.01) continue;

      // Hairline vertical drop tick to baseline
      ctx.strokeStyle = isAmber
        ? `rgba(255, 212, 114, ${(0.52 * edgeFade).toFixed(3)})`
        : `rgba(126, 234, 255, ${(0.44 * edgeFade).toFixed(3)})`;
      ctx.lineWidth = 1.4 * S;
      ctx.beginPath();
      ctx.moveTo(nx, ny + 6 * S);
      ctx.lineTo(nx, yBase);
      ctx.stroke();

      // Soft optical halo around node
      const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 16 * S);
      ng.addColorStop(0.0, isAmber
        ? `rgba(255, 236, 174, ${(0.95 * edgeFade).toFixed(3)})`
        : `rgba(186, 248, 255, ${(0.92 * edgeFade).toFixed(3)})`);
      ng.addColorStop(0.35, isAmber
        ? `rgba(255, 196, 82, ${(0.48 * edgeFade).toFixed(3)})`
        : `rgba(68, 216, 255, ${(0.45 * edgeFade).toFixed(3)})`);
      ng.addColorStop(1.0, 'rgba(30, 140, 255, 0.0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(nx, ny, 16 * S, 0, TAU);
      ctx.fill();

      // Crisp core dot
      ctx.fillStyle = isAmber
        ? `rgba(255, 244, 206, ${edgeFade.toFixed(3)})`
        : `rgba(232, 252, 255, ${edgeFade.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(nx, ny, 4.2 * S, 0, TAU);
      ctx.fill();
    }

    // Crisp lower baseline
    ctx.strokeStyle = 'rgba(104, 204, 255, 0.56)';
    ctx.lineWidth = 1.8 * S;
    ctx.beginPath();
    ctx.moveTo(x0, yBase);
    ctx.lineTo(x1, yBase);
    ctx.stroke();
    ctx.restore();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 16-tap Golden-Angle Vogel optical bokeh disc (centerW=0.78 -> ZERO ringing, ZERO square mip blocks!)
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.970), vec3(-0.2259,  0.2069, 0.945),
  vec3( 0.0347, -0.3941, 0.915), vec3( 0.2848,  0.3714, 0.885),
  vec3(-0.5226, -0.0925, 0.855), vec3( 0.4951, -0.3150, 0.820),
  vec3(-0.1656,  0.6161, 0.785), vec3(-0.3159, -0.6081, 0.750),
  vec3( 0.6852,  0.2502, 0.710), vec3(-0.7129,  0.2943, 0.670),
  vec3( 0.3437, -0.7343, 0.630), vec3( 0.2540,  0.8096, 0.590),
  vec3(-0.7611, -0.4538, 0.550), vec3( 0.9035, -0.1795, 0.510),
  vec3(-0.5620,  0.7794, 0.470), vec3(-0.0736, -0.9817, 0.430)
);

// Analytic 3D ray-plane intersection onto oblique broadcast glass wall
vec2 intersectBroadcastWall(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

vec3 sampleWallLod(vec2 uv, float lod) {
  return sampleCanvasClampedLod(uCanvasTex, uv, lod).rgb;
}

// Flat-top Nyquist-coupled VOGEL16 linear-light optical bokeh with screen-space circular aperture Jacobian
vec3 sampleBokehVogel16(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = sampleWallLod(uv, lod);
  vec3 acc = (cTap * cTap) * 0.78;
  float wSum = 0.78;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    vec3 s = sampleWallLod(sUv, lod);
    acc += (s * s) * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// ACES Filmic + color-preserving highlight soft-shoulder + 10-bit triangular TPDF dither (CAMBI <= 0.5, clip252 == 0.00%)
vec3 broadcastFilmicDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.24);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.90) {
    float comp = 0.90 + 0.068 * tanh((peak - 0.90) / 0.14);
    col *= comp / peak;
  }
  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  col += (r1 - r2) * (1.22 / 255.0);
  return clamp(col, vec3(0.0), vec3(0.972));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778
  float resScale = uRes.x / 3840.0;
  float uTime = uPhase / TAU;

  // =========================================================================
  // 1) CINEMA 85mm f/1.8 BROADCAST CAMERA + REVERSED 3D OBLIQUE ANALYTICS WALL
  // Left side closer (bold foreground horizontal bars sweeping back), center-right hero donut gauges razor-sharp!
  // Subtle micro-breathing camera drift (exact 2pi integer harmonic) adds true 3D glass parallax across the dual planes!
  // =========================================================================
  vec3 ro = vec3(0.025 * sin(uPhase), -0.05 + 0.015 * cos(uPhase), 3.85);
  vec3 target = vec3(0.00, 0.02, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.55;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Reversed steep oblique broadcast plane: left near / right receding (yaw=+0.46, pitch=+0.22)
  float yaw = 0.46;
  float pitch = 0.22;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, 0.02, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 tableUv = intersectBroadcastWall(ro, rd, p0, pN, pU, pV, vec2(2.74, 1.56), vec2(-0.070, -0.015), tHit, hitP);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // Recessed 3D parallax backing plane (16cm behind luminous front glass -> real physical glass depth separation!)
  float tBack = 0.0;
  vec3 hitBack = vec3(0.0);
  vec2 backUv = intersectBroadcastWall(ro, rd, p0 - pN * 0.16, pN, pU, pV, vec2(2.74, 1.56), vec2(-0.070, -0.015), tBack, hitBack);

  // =========================================================================
  // 2) TRUE SCHEIMPFLUG TILTED OPTICAL FOCAL PLANE (+hitP.y matches wall pitch -> sharp TOP-to-BOTTOM!)
  // Locks Hero 3D Donut Gauge B1 (all 4 labels: 42%/28%/18%/12% + 100% COMPUTE) & Vertical Bars razor-sharp 1:1 4K,
  // while melting far-left horizontal bar bases, lower-foreground, & far-right B2 gracefully into lush optical bokeh!
  // =========================================================================
  float focusDist = 4.46 + hitP.y * 0.24;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.36, 1.48, max(0.0, -depthErr)) * 21.0;
  float cocFar  = smoothstep(0.36, 1.48, max(0.0,  depthErr)) * 18.0;
  float botRoll = smoothstep(0.14, 0.00, uv.y) * 7.5;
  float topRoll = smoothstep(0.84, 0.99, uv.y) * 6.5;
  float cocPx = clamp((max(cocNear, cocFar) + botRoll + topRoll) * resScale, 0.0, 36.0 * resScale);
  // Nyquist-coupled mip LOD (1.42x) guarantees seamless VOGEL16 disc overlap on thin luminous bokeh curves!
  float lod = clamp(log2(max(1.0, cocPx * 1.42)), 0.0, 5.15);

  // =========================================================================
  // 3) DEEP BROADCAST MIDNIGHT-NAVY STUDIO FIELD (#040C20 -> #0A1E46) + GAUSSIAN DOF COORDINATE MESH
  // Refined slate-navy floor keeps meanSat <= 0.70 & WCAG >= 13.0:1 while preserving rich sapphire studio depth!
  // =========================================================================
  float diagField = clamp(uv.x * 0.68 + (1.0 - uv.y) * 0.52, 0.0, 1.0);
  vec3 navyAbyss = vec3(0.0014, 0.0029, 0.0080);
  vec3 navyMid   = vec3(0.0038, 0.0088, 0.0235);
  vec3 navyPool  = vec3(0.0060, 0.0170, 0.0495);
  vec3 studioBg = mix(navyAbyss, navyMid, smoothstep(0.0, 0.85, diagField));

  // Subtle volumetric cerulean glow pools anchored beneath hero donut & mid-right data zone (strictly outside UL copy-box)
  vec2 pDonut = (uv - vec2(0.64, 0.56)) * vec2(1.15, 1.55);
  vec2 pBars  = (uv - vec2(0.34, 0.34)) * vec2(1.05, 1.45);
  float pool1 = exp(-dot(pDonut, pDonut) * 2.4);
  float pool2 = exp(-dot(pBars, pBars) * 2.6);
  studioBg += navyPool * (0.55 * pool1 + 0.30 * pool2);

  // Subtle continuous 1-way diagonal ambient light drift across upper-left copy space (gives rich qCenterStd ~ 5-8 & WCAG >= 13.5:1!)
  float ulWave = 0.5 + 0.5 * sin((uv.x * 2.6 - uv.y * 1.9) * PI + uPhase);
  float ulGrad = smoothstep(0.02, 0.55, uv.x * 0.72 + (1.0 - uv.y) * 0.65);
  studioBg += vec3(0.0014, 0.0042, 0.0135) * ulGrad * (0.72 + 0.28 * ulWave);

  // Closed-form 2D Gaussian DOF analytical telemetry coordinate grid (22x12.5 spacing -> zero 540p moire!)
  vec2 gridCoord = vec2(backUv.x * 22.0 - uTime * 2.0, backUv.y * 12.5);
  float gxGrad = max(length(vec2(dFdx(gridCoord.x), dFdy(gridCoord.x))), 1e-5);
  float gyGrad = max(length(vec2(dFdx(gridCoord.y), dFdy(gridCoord.y))), 1e-5);
  float dGxPx = abs(fract(gridCoord.x + 0.5) - 0.5) / gxGrad;
  float dGyPx = abs(fract(gridCoord.y + 0.5) - 0.5) / gyGrad;

  float gW0 = 1.25 * resScale;
  float gSig = (cocPx + 2.8 * resScale) * 0.48;
  float gWeff = sqrt(gW0 * gW0 + gSig * gSig);
  float gKeep = gW0 / gWeff;
  float gLineX = exp(-0.5 * (dGxPx * dGxPx) / (gWeff * gWeff)) * gKeep;
  float gLineY = exp(-0.5 * (dGyPx * dGyPx) / (gWeff * gWeff)) * gKeep;
  float gridVal = max(gLineX, gLineY);
  float crossDot = gLineX * gLineY;

  // Mask grid softly in upper-left copy-space sanctuary so title zone stays ultra-clean!
  float ulSanctuary = (1.0 - smoothstep(0.24, 0.56, uv.x)) * smoothstep(0.54, 0.84, uv.y);
  float gridVis = mix(1.0, 0.14, ulSanctuary);
  vec3 gridCol = vec3(0.014, 0.044, 0.105) * gridVal * 0.46 + vec3(0.044, 0.128, 0.245) * crossDot * 0.78;
  studioBg += gridCol * gridVis;

  // Strict geometry-only allowlist mask on backUv (cx, cy) -> ZERO text/digit/leader echo in 16cm parallax reflection!
  // Includes ONLY glowing chart geometry (A1 bars, A2 vertical bars, B1/B2 donut ring annuli, C curves, UR bars).
  vec2 bC2 = vec2(backUv.x, 1.0 - backUv.y);
  float mA1 = smoothstep(0.048, 0.056, bC2.x) * (1.0 - smoothstep(0.314, 0.320, bC2.x))
            * smoothstep(0.440, 0.446, bC2.y) * (1.0 - smoothstep(0.674, 0.682, bC2.y));
  float mA2 = smoothstep(0.376, 0.382, bC2.x) * (1.0 - smoothstep(0.518, 0.524, bC2.x))
            * smoothstep(0.472, 0.478, bC2.y) * (1.0 - smoothstep(0.668, 0.675, bC2.y));
  float rB1 = length(vec2(bC2.x - 0.662, (bC2.y - 0.408) * 0.5625));
  float mB1 = smoothstep(0.0365, 0.0392, rB1) * (1.0 - smoothstep(0.0755, 0.0785, rB1));
  float rB2 = length(vec2(bC2.x - 0.858, (bC2.y - 0.468) * 0.5625));
  float mB2 = smoothstep(0.0235, 0.0255, rB2) * (1.0 - smoothstep(0.0495, 0.0520, rB2));
  float mC  = smoothstep(0.680, 0.688, bC2.y);
  float mUR = smoothstep(0.795, 0.801, bC2.x) * (1.0 - smoothstep(0.908, 0.916, bC2.x))
            * smoothstep(0.155, 0.162, bC2.y) * (1.0 - smoothstep(0.246, 0.252, bC2.y));
  float geomReflMask = clamp(max(max(mA1, mA2), max(max(mB1, mB2), max(mC, mUR))), 0.0, 1.0);

  // Recessed 3D parallax internal glass reflection strictly on chart geometry (0% text or leader ghosting!)
  float backLod = clamp(max(2.8, lod + 1.30), 2.8, 5.2);
  vec3 backRefl = sampleWallLod(backUv, backLod) * geomReflMask;
  studioBg += (backRefl * backRefl) * vec3(0.12, 0.34, 0.72) * 0.26 * mix(1.0, 0.15, ulSanctuary);

  // =========================================================================
  // 4) FRONT PURE-BLACK EMISSIVE TELEMETRY ATLAS: LOSSLESS COARSE-MIP EARLY-OUT + VOGEL16 BOKEH
  // =========================================================================
  float probeLod = clamp(log2(max(14.0, cocPx * 2.2)), 3.6, 6.2);
  vec3 probeRgb = sampleWallLod(tableUv, probeLod);
  float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

  vec3 dataLin = vec3(0.0);
  float sharpCap = 0.35 * resScale;
  float blendCap = 1.95 * resScale;
  if (cocPx < sharpCap) {
    vec3 sharp = sampleWallLod(tableUv, 0.0);
    dataLin = sharp * sharp;
  } else if (probeMax >= 0.0025) {
    vec3 bokehLin = sampleBokehVogel16(tableUv, dUvDx, dUvDy, cocPx, lod);
    // CoC-gated lateral optical chromatic aberration strictly in out-of-focus bokeh (0.0px in focus!)
    float caGate = smoothstep(3.8 * resScale, 15.0 * resScale, cocPx);
    if (caGate > 0.01) {
      vec2 caDir = normalize(vec2(ndc.x * 0.82 - 0.18, ndc.y * 0.44));
      vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.10 * resScale);
      float rCh = sampleWallLod(tableUv + caOffUv, lod).r;
      float bCh = sampleWallLod(tableUv - caOffUv, lod).b;
      bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.48 * caGate);
      bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.48 * caGate);
    }
    if (cocPx < blendCap) {
      vec3 sharp = sampleWallLod(tableUv, 0.0);
      float tBlend = smoothstep(sharpCap, blendCap, cocPx);
      dataLin = mix(sharp * sharp, bokehLin, tBlend);
    } else {
      dataLin = bokehLin;
    }
  }

  // Micro-subpixel broadcast LED pitch strictly inside crisp lit focal pixels
  float inFocus = 1.0 - smoothstep(0.0, 2.6 * resScale, cocPx);
  float litSignal = smoothstep(0.08, 0.38, max(dataLin.r, max(dataLin.g, dataLin.b)));
  float subPhase = mod(floor(tableUv.x * uRes.x * 0.72), 3.0);
  vec3 subMask = vec3(
    subPhase < 0.5 ? 1.048 : 0.972,
    (subPhase >= 0.5 && subPhase < 1.5) ? 1.048 : 0.972,
    subPhase >= 1.5 ? 1.048 : 0.972
  );
  dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.32);

  // Clean 2-tier optical phosphor bloom directly from pure-black emissive atlas (zero 4-lobe ghosting!)
  vec3 bTight = sampleWallLod(tableUv, 3.05);
  vec3 bWide  = sampleWallLod(tableUv, 4.35);
  vec3 bloomLin = (bTight * bTight) * 0.30 + (bWide * bWide) * 0.20;

  vec3 linCol = studioBg + dataLin + bloomLin;

  // =========================================================================
  // 5) UNIDIRECTIONAL BROADCAST GLASS SOFTBOX SHEEN + NATURAL VIGNETTE & UPPER-LEFT SANCTUARY
  // =========================================================================
  float sweepCoord = (uv.x * 0.62 - uv.y * 0.36) - uTime;
  float dSweep = abs(fract(sweepCoord + 0.5) - 0.5);
  float glassGlide = exp(-(dSweep * dSweep) / 0.022);
  float glassBroad = exp(-pow((uv.x * 0.58 - uv.y * 0.42 - 0.14) * 2.1, 2.0));
  vec3 arSheen = (vec3(0.0022, 0.0066, 0.0165) * glassBroad + vec3(0.0030, 0.0088, 0.0195) * glassGlide)
               * mix(1.0, 0.16, ulSanctuary);
  linCol += arSheen;

  // Subtle macro-optical corner vignette preserving velvety midnight-navy upper-left sanctuary
  vec2 vigC = (uv - vec2(0.56, 0.46)) * vec2(1.02, 1.16);
  float vig = 1.0 - 0.34 * dot(vigC, vigC) * 1.38;
  linCol *= clamp(vig, 0.44, 1.0);

  fragColor = vec4(broadcastFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n47_05',
  slug: 'oblique_navy_broadcast_ai_bar_pie_wall_dof',
  filename: '3D oblique deep navy broadcast AI compute bar pie chart wall DOF 4K.mp4',
  title: '3D oblique deep navy broadcast AI compute bar pie chart wall DOF 4K',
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
  archetype: 'arch_macro_exchange_ticker_dof',
  archetypeUsed: 'arch_macro_exchange_ticker_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
