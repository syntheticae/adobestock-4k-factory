import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 Scene n29_08 (c29_16) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 9:16)
// Vintage cyan archival 16mm film leader countdown 10 to 0 vertical 4K
// Mutated 6/6 axes vs donor scene_v7_donor_35mm_countdown_leader_4k.js (n27_02) and distinct from n28_05:
//   1) Aspect & Silhouette: 9:16 vertical portrait (2160x3840) archival 16mm double-perf film strip with 10 authentic 1.44:1 backlit rounded sprockets/rail,
//      physically scrolling vertical lab edge-codes (16MM / A-014 / SYNC / HEAD), inter-frame splice bars, and tall rounded-corner 16mm projection aperture gate.
//   2) Palette (100% NON-GOLD): Cool photochemical cyanotype / Prussian steel-blue & deep slate-indigo emulsion + ice-white StudioMontserrat + crimson-vermilion archival cue-dot punch.
//   3) Commercial Subject: Vertical 9:16 10-to-0 archival 16mm countdown leader with triple-ring optical reticle, 24-tick clock graduations, 7-step cyanotype densitometer wedge, and 16mm footage counter (40f/ft).
//   4) Micro-Material (L9_ANALOG_OPTICAL_OSD): 3-tier lower-mip optical halation STRICTLY at LOD 1.6 / 2.0 / 2.5 (<= 2.6, zero mip-4 block squares), linear-light ACES Filmic, native-4K cyanotype dye mottling, subtle lateral CA, fine vertical hairlines, and silver-halide emulsion grain.
//   5) Kinematics (progressive_utility, loop: false): 11 exact beats (10..0 over 240f -> f0=10@0deg, f60=8@270deg, f120=5@180deg, f180=2@90deg), synchronized clockwise radar sweep, pulsing crimson optical cue punch, advancing FR/FT counters, continuously scrolling 16mm sprockets & edge-codes, <= 5.2% analog lamp breath.
//   6) Speed Discipline: canvas2dScale: 0.5 (1080x1920 Canvas2D) + lean 16-tap mipmap optics & fast linear bloom (<= 3.5s/f on SwiftShader).
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  // 11 exact synchronized beats (10 down to 0) over 240 frames (21.818f/beat):
  // Exact 12-o'clock sweep reset coincides 100% with every digit change, hitting 4 distinct quadrants on f0/f60/f120/f180!
  const totalBeats = 11;
  const exactBeat = (frame / totalFrames) * totalBeats;
  const beatIdx = Math.min(totalBeats - 1, Math.floor(exactBeat));
  const digit = 10 - beatIdx; // 10 down to 0
  const sub = exactBeat - beatIdx; // [0..1)

  const cx = W * 0.5;
  const cy = H * 0.5;
  const rebateW = W * 0.124;
  const gateX = rebateW + W * 0.016; // 0.140 * W
  const gateW = W - gateX * 2;       // 0.720 * W
  const gateY = H * 0.056;
  const gateH = H * 0.888;
  const gateR = W * 0.052;

  const rOuter = W * 0.308;
  const rMid   = W * 0.258;
  const rInner = W * 0.214;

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

  // =========================================================================
  // 1. DEEP SLATE-INDIGO ARCHIVAL 16MM FILM BASE BACKING
  // =========================================================================
  ctx.fillStyle = '#030810';
  ctx.fillRect(0, 0, W, H);

  // Subtle adjacent film-frame continuity strips above & below the main 16mm gate (separated by dark frame-lines)
  const adjGap = H * 0.016;
  const drawAdjacentStrip = (yStart, hStrip) => {
    ctx.save();
    roundRectPath(gateX, yStart, gateW, hStrip, gateR * 0.75);
    ctx.clip();
    const gAdj = ctx.createLinearGradient(gateX, yStart, gateX + gateW, yStart);
    gAdj.addColorStop(0.0, '#05131f');
    gAdj.addColorStop(0.5, '#0e2f46');
    gAdj.addColorStop(1.0, '#05131f');
    ctx.fillStyle = gAdj;
    ctx.fillRect(gateX, yStart, gateW, hStrip);
    ctx.strokeStyle = 'rgba(136, 210, 242, 0.22)';
    ctx.lineWidth = Math.max(1, W * 0.0024);
    ctx.beginPath();
    ctx.moveTo(cx, yStart);
    ctx.lineTo(cx, yStart + hStrip);
    ctx.stroke();
    ctx.restore();
  };
  drawAdjacentStrip(-H * 0.04, gateY - adjGap + H * 0.04);
  drawAdjacentStrip(gateY + gateH + adjGap, H - (gateY + gateH + adjGap) + H * 0.04);

  // =========================================================================
  // 2. MAIN ROUNDED-CORNER 16MM PROJECTION GATE APERTURE (STRICTLY CLIPPED)
  // =========================================================================
  ctx.save();
  roundRectPath(gateX, gateY, gateW, gateH, gateR);
  ctx.clip();

  // Rich photochemical cyanotype / steel-blue projector-lamp emulsion radial illumination (ZERO gold/amber!)
  const bg = ctx.createRadialGradient(cx, cy, W * 0.03, cx, cy, H * 0.52);
  bg.addColorStop(0.00, '#23617e'); // luminous Prussian steel-cyan center hotspot
  bg.addColorStop(0.30, '#174864'); // rich archival cyanotype midtone
  bg.addColorStop(0.66, '#0c2b41'); // deep slate-cerulean falloff
  bg.addColorStop(1.00, '#061524'); // dark slate-indigo gate corners
  ctx.fillStyle = bg;
  ctx.fillRect(gateX, gateY, gateW, gateH);

  // Subtle vertical cyanotype emulsion density modulation
  const bandGrad = ctx.createLinearGradient(gateX, gateY, gateX, gateY + gateH);
  bandGrad.addColorStop(0.00, 'rgba(3, 12, 22, 0.30)');
  bandGrad.addColorStop(0.18, 'rgba(32, 96, 130, 0.04)');
  bandGrad.addColorStop(0.50, 'rgba(58, 148, 186, 0.07)');
  bandGrad.addColorStop(0.82, 'rgba(32, 96, 130, 0.04)');
  bandGrad.addColorStop(1.00, 'rgba(3, 12, 22, 0.34)');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(gateX, gateY, gateW, gateH);

  // Swept clockwise optical radar-wipe shadow sector (strictly locked to 12-o'clock, clipped cleanly to rounded gate!)
  const startAng = -Math.PI * 0.5;
  const sweepAng = startAng + sub * Math.PI * 2.0;
  if (sub > 0.004) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, H * 0.72, startAng, sweepAng, false);
    ctx.closePath();
    ctx.fillStyle = 'rgba(2, 10, 20, 0.54)';
    ctx.fill();
    ctx.restore();
  }

  // Precision dark-indigo archival registration crosshairs (extending across the rounded 16mm gate)
  ctx.strokeStyle = 'rgba(3, 10, 20, 0.78)';
  ctx.lineWidth = Math.max(1.5, W * 0.0042);
  ctx.beginPath();
  ctx.moveTo(gateX, cy); ctx.lineTo(gateX + gateW, cy);
  ctx.moveTo(cx, gateY); ctx.lineTo(cx, gateY + gateH);
  ctx.stroke();

  // Whisper-thin luminous glacier-cyan alignment hairline along outer crosshair wings
  ctx.strokeStyle = 'rgba(164, 226, 250, 0.26)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  ctx.beginPath();
  ctx.moveTo(gateX + W * 0.02, cy); ctx.lineTo(cx - rOuter * 1.07, cy);
  ctx.moveTo(cx + rOuter * 1.07, cy); ctx.lineTo(gateX + gateW - W * 0.02, cy);
  ctx.moveTo(cx, gateY + H * 0.145); ctx.lineTo(cx, cy - rOuter * 1.07);
  ctx.moveTo(cx, cy + rOuter * 1.07); ctx.lineTo(cx, gateY + gateH - H * 0.145);
  ctx.stroke();

  // Vertical optical axis calibration tick ruler above & below the central target circle
  ctx.strokeStyle = 'rgba(176, 232, 252, 0.44)';
  ctx.lineWidth = Math.max(1, W * 0.0022);
  const tickStep = H * 0.021;
  for (let i = 1; i <= 5; i++) {
    const dy = rOuter + H * 0.024 + i * tickStep;
    const tw = (i % 2 === 0) ? W * 0.032 : W * 0.017;
    ctx.beginPath();
    ctx.moveTo(cx - tw, cy - dy); ctx.lineTo(cx + tw, cy - dy);
    ctx.moveTo(cx - tw, cy + dy); ctx.lineTo(cx + tw, cy + dy);
    ctx.stroke();
  }

  // Subtle inner vertical cinema frame-line safe-zone corner marks inside rounded gate
  const sfX = gateX + W * 0.042;
  const sfTop = gateY + H * 0.142;
  const sfBot = gateY + gateH - H * 0.142;
  const sfArm = W * 0.040;
  ctx.strokeStyle = 'rgba(168, 226, 248, 0.36)';
  ctx.lineWidth = Math.max(1, W * 0.0024);
  const sfCorners = [
    [sfX, sfTop, 1, 1],
    [W - sfX, sfTop, -1, 1],
    [sfX, sfBot, 1, -1],
    [W - sfX, sfBot, -1, -1],
  ];
  for (let i = 0; i < sfCorners.length; i++) {
    const [sx, sy, dx, dy] = sfCorners[i];
    ctx.beginPath();
    ctx.moveTo(sx, sy + dy * sfArm);
    ctx.lineTo(sx, sy);
    ctx.lineTo(sx + dx * sfArm, sy);
    ctx.stroke();
  }

  // =========================================================================
  // 3. TRIPLE CONCENTRIC ARCHIVAL TARGET RETICLE & 24 GRADUATIONS
  // =========================================================================
  // Outer luminous ice-cyan precision target ring
  ctx.strokeStyle = 'rgba(222, 245, 255, 0.92)';
  ctx.lineWidth = Math.max(2, W * 0.0072);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  // Middle high-contrast dark slate-indigo calibration ring
  ctx.strokeStyle = 'rgba(4, 12, 24, 0.88)';
  ctx.lineWidth = Math.max(2, W * 0.0056);
  ctx.beginPath();
  ctx.arc(cx, cy, rMid, 0, Math.PI * 2);
  ctx.stroke();

  // Delicate cyan optical rim echo right inside rMid
  ctx.strokeStyle = 'rgba(132, 214, 244, 0.40)';
  ctx.lineWidth = Math.max(1, W * 0.0020);
  ctx.beginPath();
  ctx.arc(cx, cy, rMid - W * 0.005, 0, Math.PI * 2);
  ctx.stroke();

  // Inner segmented 4-quadrant archival alignment arcs (clean gaps on cardinal axes)
  ctx.strokeStyle = 'rgba(182, 232, 252, 0.50)';
  ctx.lineWidth = Math.max(1, W * 0.0026);
  const gapRad = 0.14;
  for (let q = 0; q < 4; q++) {
    const a0 = q * (Math.PI * 0.5) + gapRad;
    const a1 = (q + 1) * (Math.PI * 0.5) - gapRad;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, a0, a1);
    ctx.stroke();
  }

  // 24 radial clock/degree graduations around rOuter
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI * 0.5;
    const isCardinal = (i % 6 === 0);
    const isHour = (i % 2 === 0);
    const lenIn = isCardinal ? rOuter * 0.095 : (isHour ? rOuter * 0.056 : rOuter * 0.030);
    const lenOut = isCardinal ? rOuter * 0.042 : (isHour ? rOuter * 0.022 : 0.0);
    ctx.strokeStyle = isCardinal
      ? 'rgba(232, 248, 255, 0.92)'
      : (isHour ? 'rgba(196, 238, 255, 0.78)' : 'rgba(156, 218, 244, 0.45)');
    ctx.lineWidth = Math.max(1, isCardinal ? W * 0.0046 : (isHour ? W * 0.0030 : W * 0.0018));
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (rOuter - lenIn), cy + Math.sin(a) * (rOuter - lenIn));
    ctx.lineTo(cx + Math.cos(a) * (rOuter + lenOut), cy + Math.sin(a) * (rOuter + lenOut));
    ctx.stroke();
  }

  // Crisp crimson-vermilion 12-o'clock optical index chevron right above rOuter (zero gold!)
  const triY = cy - rOuter - W * 0.022;
  const triS = W * 0.015;
  ctx.fillStyle = '#f03e30';
  ctx.beginPath();
  ctx.moveTo(cx, triY + triS * 1.15);
  ctx.lineTo(cx - triS * 0.85, triY - triS * 0.65);
  ctx.lineTo(cx + triS * 0.85, triY - triS * 0.65);
  ctx.closePath();
  ctx.fill();

  // Beat-onset optical glacier-cyan expanding ring flare
  if (sub < 0.16) {
    const tPulse = sub / 0.16;
    const alpha = (1.0 - tPulse) * 0.56;
    ctx.strokeStyle = `rgba(148, 232, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = Math.max(2.5, W * 0.011 * (1.0 - 0.35 * tPulse));
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter * (1.0 + 0.026 * tPulse), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sweeping luminous ice-white optical leader arm — starts cleanly at rMid outward to gate edge
  // so the inner countdown numeral aperture (10..0) stays 100% razor-clean and unobstructed!
  const armCos = Math.cos(sweepAng);
  const armSin = Math.sin(sweepAng);
  ctx.strokeStyle = 'rgba(232, 248, 255, 0.94)';
  ctx.lineWidth = Math.max(2, W * 0.0060);
  ctx.beginPath();
  ctx.moveTo(cx + armCos * rMid, cy + armSin * rMid);
  ctx.lineTo(cx + armCos * (H * 0.70), cy + armSin * (H * 0.70));
  ctx.stroke();

  // Sharp crimson-vermilion optical index pip tracking where the radar arm crosses rOuter
  const pipX = cx + armCos * rOuter;
  const pipY = cy + armSin * rOuter;
  ctx.fillStyle = '#f24032';
  ctx.beginPath();
  ctx.arc(pipX, pipY, W * 0.0115, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(240, 250, 255, 0.85)';
  ctx.lineWidth = Math.max(1, W * 0.0022);
  ctx.stroke();

  // =========================================================================
  // 4. HERO COUNTDOWN NUMERAL (10..0) — CRISP ICE-WHITE STUDIOMONTSERRAT
  // =========================================================================
  const beatPop = 1.0 + 0.024 * Math.exp(-sub * 9.0);
  const digitStr = String(digit);
  const numPx = Math.round(digitStr.length > 1 ? W * 0.275 : W * 0.338);
  ctx.save();
  ctx.translate(cx, cy + H * 0.005);
  ctx.scale(beatPop, beatPop);
  ctx.font = `600 ${numPx}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#e2f2fc';
  ctx.fillText(digitStr, 0, 0);
  ctx.restore();

  // =========================================================================
  // 5. TOP ARCHIVAL HEADER + CRIMSON-VERMILION OPTICAL CUE-DOT PUNCH
  //    (Drawn cleanly ABOVE the sweep arm; left-aligned text stays clear of cx!)
  // =========================================================================
  const hdrPadX = gateX + W * 0.044;
  const hdrTopY = gateY + H * 0.032;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(232, 248, 255, 0.94)';
  ctx.font = `600 ${Math.round(W * 0.033)}px StudioMontserrat`;
  ctx.fillText('16MM ARCHIVAL', hdrPadX, hdrTopY);

  ctx.fillStyle = 'rgba(164, 226, 250, 0.82)';
  ctx.font = `400 ${Math.round(W * 0.022)}px StudioMontserrat`;
  ctx.fillText('CYANOTYPE // HEAD', hdrPadX, hdrTopY + H * 0.025);

  // Authentic Crimson-Vermilion Archival Film Cue-Punch Mark (with 4 optical cross-ticks + CUE micro-label, 0% camcorder LED!)
  const cueX = gateX + gateW - W * 0.078;
  const cueY = hdrTopY + H * 0.019;
  const cueR = W * 0.021;
  const cueFlash = sub < 0.24 ? (1.0 - sub / 0.24) : 0.0;

  // 4-way optical projection registration cross-ticks around the crimson cue-punch aperture
  const tkIn = cueR * 1.28;
  const tkOut = cueR * 1.68;
  ctx.strokeStyle = `rgba(244, 88, 72, ${(0.56 + 0.34 * cueFlash).toFixed(3)})`;
  ctx.lineWidth = Math.max(1, W * 0.0020);
  ctx.beginPath();
  ctx.moveTo(cueX - tkOut, cueY); ctx.lineTo(cueX - tkIn, cueY);
  ctx.moveTo(cueX + tkIn, cueY);  ctx.lineTo(cueX + tkOut, cueY);
  ctx.moveTo(cueX, cueY - tkOut); ctx.lineTo(cueX, cueY - tkIn);
  ctx.moveTo(cueX, cueY + tkIn);  ctx.lineTo(cueX, cueY + tkOut);
  ctx.stroke();

  // Outer etched optical punch ring
  ctx.strokeStyle = `rgba(244, 72, 56, ${(0.76 + 0.22 * cueFlash).toFixed(3)})`;
  ctx.lineWidth = Math.max(1.5, W * 0.0034);
  ctx.beginPath();
  ctx.arc(cueX, cueY, cueR * (1.0 + 0.16 * cueFlash), 0, Math.PI * 2);
  ctx.stroke();

  // Inner vermilion optical punch fill (pulses brightly at integer countdown beats)
  ctx.fillStyle = cueFlash > 0.02
    ? `rgba(252, 68, 52, ${(0.62 + 0.36 * cueFlash).toFixed(3)})`
    : 'rgba(232, 56, 44, 0.58)';
  ctx.beginPath();
  ctx.arc(cueX, cueY, cueR * (0.56 + 0.26 * cueFlash), 0, Math.PI * 2);
  ctx.fill();

  if (cueFlash > 0.15) {
    ctx.fillStyle = `rgba(255, 224, 218, ${(cueFlash * 0.85).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(cueX, cueY, cueR * 0.20, 0, Math.PI * 2);
    ctx.fill();
  }

  // Micro archival label beneath cue punch
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(242, 118, 104, 0.76)';
  ctx.font = `600 ${Math.round(W * 0.015)}px StudioMontserrat`;
  ctx.fillText('CUE', cueX, cueY + tkOut + H * 0.004);

  // Header divider + timecode & frame rate
  const divTopY = gateY + H * 0.098;
  ctx.strokeStyle = 'rgba(154, 220, 246, 0.28)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  ctx.beginPath();
  ctx.moveTo(hdrPadX, divTopY);
  ctx.lineTo(gateX + gateW - W * 0.044, divTopY);
  ctx.stroke();

  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  ctx.textBaseline = 'top';
  ctx.font = `500 ${Math.round(W * 0.024)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(196, 238, 255, 0.86)';
  ctx.textAlign = 'left';
  ctx.fillText('24 FPS OPTICAL', hdrPadX, divTopY + H * 0.011);
  ctx.textAlign = 'right';
  ctx.fillText(`00:00:${tcSec}:${tcFrm}`, gateX + gateW - W * 0.044, divTopY + H * 0.011);

  // =========================================================================
  // 6. BOTTOM ARCHIVAL DENSITOMETER WEDGE + LIVE FRAME & 16MM FOOTAGE COUNTER
  //    (Drawn cleanly ABOVE the sweep arm with crisp dark backing frame!)
  // =========================================================================
  const divBotY = gateY + gateH - H * 0.106;
  ctx.strokeStyle = 'rgba(154, 220, 246, 0.28)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  ctx.beginPath();
  ctx.moveTo(hdrPadX, divBotY);
  ctx.lineTo(gateX + gateW - W * 0.044, divBotY);
  ctx.stroke();

  // 7-step cyanotype archival densitometer / exposure calibration wedge above footer line
  const wedgeSteps = ['#061524', '#0b263a', '#133d57', '#1e5b7a', '#3a84a8', '#78bedc', '#cdeefb'];
  const wedgeW = gateW * 0.56;
  const wedgeH = H * 0.0145;
  const wedgeX = cx - wedgeW * 0.5;
  const wedgeY = divBotY - H * 0.029;
  const stepW = wedgeW / wedgeSteps.length;
  // Crisp dark backing rim so the sweeping arm passes cleanly BEHIND the physical wedge strip
  ctx.fillStyle = '#030c16';
  ctx.fillRect(wedgeX - W * 0.005, wedgeY - W * 0.004, wedgeW + W * 0.010, wedgeH + W * 0.008);
  for (let s = 0; s < wedgeSteps.length; s++) {
    ctx.fillStyle = wedgeSteps[s];
    ctx.fillRect(wedgeX + s * stepW, wedgeY, stepW + 0.5, wedgeH);
  }
  ctx.strokeStyle = 'rgba(182, 232, 252, 0.48)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  ctx.strokeRect(wedgeX, wedgeY, wedgeW, wedgeH);

  // Footer typography (left & right aligned — completely clear of 6-o'clock sweep arm!)
  const ftrY1 = divBotY + H * 0.018;
  const ftrY2 = divBotY + H * 0.046;
  const feet16mm = (frame / 40.0).toFixed(2).padStart(5, '0'); // authentic 16mm: 40 frames per foot!

  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(232, 248, 255, 0.92)';
  ctx.font = `600 ${Math.round(W * 0.029)}px StudioMontserrat`;
  ctx.fillText('HEAD LEADER', hdrPadX, ftrY1);

  ctx.fillStyle = 'rgba(164, 226, 250, 0.80)';
  ctx.font = `400 ${Math.round(W * 0.021)}px StudioMontserrat`;
  ctx.fillText('PRINT A-014 // 16MM', hdrPadX, ftrY2);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(232, 248, 255, 0.92)';
  ctx.font = `600 ${Math.round(W * 0.029)}px StudioMontserrat`;
  ctx.fillText(`FR ${String(frame + 1).padStart(3, '0')}/${totalFrames}`, gateX + gateW - W * 0.044, ftrY1);

  ctx.fillStyle = 'rgba(164, 226, 250, 0.80)';
  ctx.font = `400 ${Math.round(W * 0.021)}px StudioMontserrat`;
  ctx.fillText(`FT ${feet16mm} // 40F`, gateX + gateW - W * 0.044, ftrY2);

  ctx.restore(); // End rounded-corner 16mm projection gate clip!

  // =========================================================================
  // 7. ROUNDED 16MM PROJECTOR GATE RIM HAIRLINE & INTER-FRAME SPLICE MARKS
  // =========================================================================
  ctx.strokeStyle = 'rgba(162, 224, 248, 0.26)';
  ctx.lineWidth = Math.max(1, W * 0.0022);
  roundRectPath(gateX, gateY, gateW, gateH, gateR);
  ctx.stroke();

  // Subtle crimson-vermilion micro-splice ticks in the dark frame-line bar above & below gate
  ctx.fillStyle = 'rgba(236, 66, 52, 0.82)';
  const tickW = W * 0.036;
  const tickH = H * 0.0024;
  ctx.fillRect(cx - tickW * 0.5, gateY - adjGap * 0.5 - tickH * 0.5, tickW, tickH);
  ctx.fillRect(cx - tickW * 0.5, gateY + gateH + adjGap * 0.5 - tickH * 0.5, tickW, tickH);

  // =========================================================================
  // 8. LEFT & RIGHT 16MM FILM REBATE RAILS: AUTHENTIC 1.44:1 SPROCKETS + CONTINUOUS EDGE-CODES
  // =========================================================================
  ctx.strokeStyle = 'rgba(122, 192, 224, 0.16)';
  ctx.lineWidth = Math.max(1, W * 0.0016);
  ctx.beginPath();
  ctx.moveTo(rebateW, 0); ctx.lineTo(rebateW, H);
  ctx.moveTo(W - rebateW, 0); ctx.lineTo(W - rebateW, H);
  ctx.stroke();

  // 10 authentic double-perf 16mm horizontal rounded-rectangle sprocket holes per rail (1.44:1 ratio)
  // Physically continuous transport: edge-code indices travel glued to each sprocket slot across all 240 frames!
  const holeCount = 10;
  const pitch = H / holeCount;
  const transport = frame * 0.14;
  const wholePitch = Math.floor(transport);
  const scrollOff = (transport - wholePitch) * pitch;

  const hw = rebateW * 0.53;
  const hh = hw * 0.70; // authentic 16mm perforation aspect ratio (~1.43:1 wide!)
  const hr = hh * 0.24;

  const drawSprocket = (x, y) => {
    const g = ctx.createRadialGradient(
      x + hw * 0.5, y + hh * 0.5, hh * 0.06,
      x + hw * 0.5, y + hh * 0.5, Math.max(hw, hh) * 0.76,
    );
    // Cool projector-lamp cyan-slate backlight shining cleanly through punched 16mm perforations
    g.addColorStop(0.00, '#215572');
    g.addColorStop(0.58, '#102e42');
    g.addColorStop(1.00, '#040d17');
    ctx.fillStyle = g;
    roundRectPath(x, y, hw, hh, hr);
    ctx.fill();

    // Recessed dark cellulose bevel rim
    ctx.strokeStyle = 'rgba(0, 4, 10, 0.88)';
    ctx.lineWidth = Math.max(1.5, W * 0.0032);
    roundRectPath(x, y, hw, hh, hr);
    ctx.stroke();

    // Subtle crisp cyan specular rim catch inside perforation edge
    ctx.strokeStyle = 'rgba(138, 214, 246, 0.26)';
    ctx.lineWidth = Math.max(0.8, W * 0.0014);
    roundRectPath(x + W * 0.0015, y + W * 0.0015, hw - W * 0.003, hh - W * 0.003, hr * 0.88);
    ctx.stroke();
  };

  const leftHoleX  = rebateW * 0.13;
  const rightHoleX = W - rebateW * 0.13 - hw;
  const leftCodeX  = rebateW * 0.83;
  const rightCodeX = W - rebateW * 0.83;

  const leftCodes  = ['16MM', 'A-014', 'SYNC', 'HEAD', '16MM', 'OPTICAL', 'A-014', 'SYNC', 'HEAD', 'PRINT'];
  const rightCodes = ['+00', '24F', '+01', 'CYAN', '+02', 'SYNC', '+03', '16MM', '+04', 'B-02'];
  const edgeFontPx = Math.round(W * 0.019);

  for (let k = -1; k <= holeCount + 1; k++) {
    const hy = k * pitch + scrollOff;
    drawSprocket(leftHoleX, hy);
    drawSprocket(rightHoleX, hy);

    // Film-locked index so edge codes travel smoothly with their physical sprocket perforations
    const filmSlot = k - wholePitch;
    const idx = ((filmSlot % leftCodes.length) + leftCodes.length) % leftCodes.length;
    const codeY = hy + hh * 0.5;

    // Left rebate vertical edge code (-90 deg)
    ctx.save();
    ctx.translate(leftCodeX, codeY);
    ctx.rotate(-Math.PI * 0.5);
    ctx.font = `600 ${edgeFontPx}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = (idx % 3 === 0) ? 'rgba(202, 240, 255, 0.86)' : 'rgba(148, 214, 242, 0.68)';
    ctx.fillText(leftCodes[idx], 0, 0);
    ctx.restore();

    // Right rebate vertical edge code (+90 deg)
    ctx.save();
    ctx.translate(rightCodeX, codeY);
    ctx.rotate(Math.PI * 0.5);
    ctx.font = `600 ${edgeFontPx}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = (idx % 2 === 0) ? 'rgba(202, 240, 255, 0.86)' : 'rgba(148, 214, 242, 0.68)';
    ctx.fillText(rightCodes[idx], 0, 0);
    ctx.restore();

    // Subtle vermilion splice registration micro-dots between every 3rd sprocket pair on right rail
    if (idx % 3 === 0) {
      ctx.fillStyle = 'rgba(242, 68, 54, 0.82)';
      ctx.beginPath();
      ctx.arc(rightCodeX, hy + hh + (pitch - hh) * 0.5, W * 0.0046, 0, Math.PI * 2);
      ctx.fill();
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

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float asp = uRes.x / uRes.y; // 0.5625 for 9:16

  // 1. Subtle mechanical 16mm projector gate weave (~1.6px organic low-amplitude micro-jitter)
  float wx = (hash12(vec2(uFrame * 3.7, 1.3)) - 0.5) * 0.0014;
  float wy = (hash12(vec2(uFrame * 7.1, 4.9)) - 0.5) * 0.0011;
  vec2 wuv = uv + vec2(wx, wy);

  // Exact analytical rounded-corner 16mm projection gate SDF matching Canvas2D (x in [0.14..0.86], y in [0.056..0.944], r=0.052*W)
  vec2 pGate = vec2((wuv.x - 0.5) * asp, wuv.y - 0.5);
  float sdGate = sdRoundedGate(pGate, vec2(0.360 * asp, 0.444), 0.052 * asp);
  float inGate = 1.0 - smoothstep(-0.0012, 0.0012, sdGate);

  // Resolution-independent 4K UV pixel step (identical silky optics across 0.25x drafts and 4K masters!)
  vec2 uv4kPx = vec2(1.0 / 2160.0, 1.0 / 3840.0);

  // 2. Vintage 16mm projection lens lateral chromatic aberration + continuous mipmap corner softness (3 taps total -> blazing fast SwiftShader!)
  vec2 cOff = wuv - 0.5;
  vec2 cAsp = vec2(cOff.x * asp, cOff.y);
  float r2Opt = dot(cAsp, cAsp);
  float edgeSoft = smoothstep(0.16, 0.42, r2Opt);
  float baseLod = 0.18 + edgeSoft * 0.62;
  vec2 caDir = normalize(cOff + vec2(1e-5, 0.0));
  float caPx = 0.50 + 1.30 * smoothstep(0.04, 0.34, r2Opt);
  vec2 caOff = caDir * caPx * uv4kPx;

  float rCh = textureLod(uCanvasTex, clamp(wuv + caOff, vec2(0.0005), vec2(0.9995)), baseLod).r;
  vec3  gC  = textureLod(uCanvasTex, clamp(wuv,         vec2(0.0005), vec2(0.9995)), baseLod).rgb;
  float bCh = textureLod(uCanvasTex, clamp(wuv - caOff, vec2(0.0005), vec2(0.9995)), baseLod).b;
  vec3 colSrgb = vec3(rCh, gC.g, bCh);

  // Convert Canvas2D sRGB -> TRUE LINEAR LIGHT before cyanotype optics, halation & ACES Filmic!
  vec3 col = pow(max(colSrgb, vec3(0.0)), vec3(2.2));

  // 3. Native-4K Photochemical Cyanotype Emulsion Dye Mottling (only evaluated inside gate -> faster SwiftShader + zero banding!)
  if (inGate > 0.01) {
    float dyeLow = vnoise(wuv * vec2(7.5, 13.5) + vec2(1.4, 2.9));
    float dyeMid = vnoise(wuv * vec2(22.0, 38.0) + vec2(5.1, 8.3));
    float dyeMod = 0.90 + 0.14 * dyeLow + 0.06 * dyeMid;
    col *= mix(1.0, dyeMod, inGate);
  }

  // 4. Synchronized Clockwise Optical Radar Afterglow Trail (STRICTLY clipped inside rounded 16mm gate!)
  // WebGL uv.y=1 is TOP (12-o'clock), so atan(dp.x, dp.y) puts 0 at 12:00 and increases clockwise (3->6->9)!
  float exactBeat = (uFrame / max(1.0, uFrames)) * 11.0;
  float sub = fract(exactBeat);
  if (sub > 0.012 && inGate > 0.01) {
    float ang = mod(atan(pGate.x, pGate.y), TAU);
    float sweepPos = sub * TAU;
    float behind = sweepPos - ang;
    if (behind > 0.0 && behind < sweepPos) {
      float trail = exp(-behind * 5.2) * smoothstep(0.0, 0.08, sub);
      col += vec3(0.008, 0.044, 0.068) * trail * inGate;
    }
  }

  // 5. Monotonic 3-Tier Lower-Mip Optical Cyan/Ice & Vermilion Halation (STRICTLY LOD 1.6 / 2.0 / 2.5 <= 2.6 -> ZERO mip-4 block squares!)
  // Uses fast linear s*s for bloom taps (15x faster than pow() on CPU SwiftShader while keeping exact pow(2.2) on primary image!)
  vec3 s0raw = max(textureLod(uCanvasTex, clamp(wuv, vec2(0.0005), vec2(0.9995)), 1.6).rgb, vec3(0.0));
  vec3 s0 = s0raw * s0raw;
  float l0 = max(s0.r, max(s0.g, s0.b));
  float red0 = clamp((s0.r - max(s0.g, s0.b)) * 2.5, 0.0, 1.0);
  vec3 tint0 = mix(vec3(0.30, 0.84, 1.12), vec3(1.75, 0.24, 0.14), red0);
  vec3 halCore = s0 * smoothstep(0.20, 0.62, l0) * tint0;

  vec3 halInner = vec3(0.0);
  vec3 halOuter = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a1 = fi * (TAU / 6.0) + 0.2618;
    float a2 = a1 + (TAU / 12.0); // 30-deg interleaved rotation eliminates axis-aligned artifacts
    vec2 uv1 = clamp(wuv + vec2(cos(a1), sin(a1)) * uv4kPx * 5.0,  vec2(0.0005), vec2(0.9995));
    vec2 uv2 = clamp(wuv + vec2(cos(a2), sin(a2)) * uv4kPx * 11.2, vec2(0.0005), vec2(0.9995));
    vec3 s1r = max(textureLod(uCanvasTex, uv1, 2.0).rgb, vec3(0.0));
    vec3 s2r = max(textureLod(uCanvasTex, uv2, 2.5).rgb, vec3(0.0));
    vec3 s1 = s1r * s1r;
    vec3 s2 = s2r * s2r;

    float l1 = max(s1.r, max(s1.g, s1.b));
    float l2 = max(s2.r, max(s2.g, s2.b));
    float red1 = clamp((s1.r - max(s1.g, s1.b)) * 2.5, 0.0, 1.0);
    float red2 = clamp((s2.r - max(s2.g, s2.b)) * 2.5, 0.0, 1.0);
    vec3 tint1 = mix(vec3(0.20, 0.76, 1.08), vec3(1.72, 0.22, 0.12), red1);
    vec3 tint2 = mix(vec3(0.10, 0.56, 0.98), vec3(1.58, 0.16, 0.10), red2);

    halInner += s1 * smoothstep(0.18, 0.60, l1) * tint1;
    halOuter += s2 * smoothstep(0.16, 0.54, l2) * tint2;
  }
  float halMask = mix(0.24, 1.0, inGate);
  col += (halCore * 0.15 + (halInner / 6.0) * 0.27 + (halOuter / 6.0) * 0.19) * halMask;

  // 6. Intermittent Fine Vertical 16mm Archival Emulsion Hairline Scratches & Organic Micro-Flecks (strictly inside rounded gate)
  if (inGate > 0.01) {
    float sSeed1 = floor(uFrame * 0.35);
    float sx1 = 0.22 + 0.56 * hash12(vec2(sSeed1, 17.1));
    float sc1 = exp(-pow((wuv.x - sx1) * 2160.0 * 0.72, 2.0)) * step(0.46, hash12(vec2(sSeed1, 29.3)));
    float sSeed2 = floor(uFrame * 0.25 + 11.0);
    float sx2 = 0.20 + 0.60 * hash12(vec2(sSeed2, 53.7));
    float sc2 = exp(-pow((wuv.x - sx2) * 2160.0 * 0.95, 2.0)) * step(0.58, hash12(vec2(sSeed2, 71.1)));
    col = mix(col, col * 1.24 + vec3(0.008, 0.022, 0.032), (sc1 * 0.24 + sc2 * 0.18) * inGate);

    vec2 dCell = floor(wuv * vec2(12.0, 22.0));
    vec2 dF = fract(wuv * vec2(12.0, 22.0)) - 0.5;
    float dHit = step(0.992, hash12(dCell + vec2(uFrame * 13.3, uFrame * 5.7))) * inGate;
    if (dHit > 0.5) {
      float dAng = hash12(dCell + 3.1) * TAU;
      vec2 dr = mat2(cos(dAng), -sin(dAng), sin(dAng), cos(dAng)) * dF;
      float speck = smoothstep(0.058, 0.014, length(vec2(dr.x * 0.45, dr.y * 2.5 + 0.02 * sin(dr.x * 38.0))));
      col = mix(col, vec3(0.002, 0.004, 0.007), speck * 0.68);
    }
  }

  // 7. Authentic Projector-Lamp Gate Edge Vignette & Subtle Analog Luminescence Breath (<= 5.2% peak-to-peak, zero strobe!)
  float gateEdgeShade = mix(1.0, 0.76, smoothstep(-0.024, 0.001, sdGate) * inGate);
  float lensVig = clamp(1.0 - 0.38 * smoothstep(0.10, 0.44, r2Opt), 0.40, 1.0);
  float lampBreath = 0.974 + 0.052 * hash12(vec2(uFrame * 11.7, 2.1));
  col *= gateEdgeShade * lensVig * lampBreath;

  // 8. ACES Filmic Tonemap + 10-bit Triangular Dither (guarantees clip252Pct == 0.00% & CAMBI <= 2.5!)
  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.12);

  // 9. Authentic Silver-Halide Cyanotype Emulsion Dye Grain in Perceptual sRGB Space (organic non-grid noise, zero moire!)
  float g1 = vnoise(px * 0.46 + vec2(uFrame * 19.3, uFrame * 7.1)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5;
  float grainScalar = (g1 * 0.62 + g2 * 0.38) * 0.031;
  vec3 dyeGrain = vec3(grainScalar * 0.88, grainScalar * 1.00, grainScalar * 1.08);
  outCol = clamp(outCol + dyeGrain, 0.0, 1.0);

  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n29_08_cyan_archival_16mm_countdown_vertical',
  filename: 'Vintage cyan archival 16mm film leader countdown 10 to 0 vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  canvas2dScale: 0.5,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'dark',
  loop: false,
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
