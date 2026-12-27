import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 Scene n28_05 (c28_05) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 9:16)
// Retro camcorder REC viewfinder frame timecode overlay vertical 4K
// Mutated 6/6 axes vs 35mm countdown donor:
//   1) Silhouette/Layout: 9:16 portrait full-bleed vintage broadcast EVF optical viewfinder (4-corner framing brackets, ground-glass split-prism reticle + breathing AF brackets, blinking crimson REC tally, multi-segment battery, stereo 16-seg VU meters, zoom/EV bars, live SMPTE timecode)
//   2) Subject: Generic pro broadcast camcorder viewfinder OSD (zero trademarks, zero year stamps)
//   3) Palette/Polarity: Deep obsidian-cool charcoal CRT glass + ice-white phosphor HUD + crimson REC tally + emerald/amber/crimson VU phosphors
//   4) Lighting Grammar: L9_ANALOG_OPTICAL_OSD with curved-glass studio sheen, gliding CRT vertical phosphor refresh scan-bar, 2-tier mipmap color-preserving phosphor halation & radial lateral chromatic aberration
//   5) Micro-Material: Native-4K frosted ground-glass micro-etching, Nyquist-safe curved CRT scanlines, subtle eyepiece barrel curvature, cohesive sRGB optical micro-grain
//   6) Kinematics: Non-loop progressive 10.0s live capture (00:00:00:00 -> 00:00:09:23), 1Hz blinking REC tally, organic stereo VU bars w/ peak-hold, smooth telephoto zoom servo push, drifting EV caret & downward rolling CRT refresh bar
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const fMax = Math.max(1, totalFrames - 1);
  const tNorm = Math.max(0, Math.min(1, frame / fMax));
  const tSec = frame / 24.0;

  // Pure black additive phosphor emission backing (native-4K CRT glass & vignette rendered in linear WebGL2!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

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

  // Helper: draw wide-tracked text cleanly with bundled StudioMontserrat
  const drawTrackedText = (text, x, y, tracking, align) => {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let curX = x;
    if (align === 'center') curX = x - totalW * 0.5;
    else if (align === 'right') curX = x - totalW;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], curX, y);
      curX += widths[i] + tracking;
    }
  };

  // =========================================================================
  // 1. OUTER ACTION-SAFE L-BRACKETS + EDGE MIDPOINT FIDUCIALS + INNER SAFE
  // =========================================================================
  const mX = W * 0.056;
  const mY = H * 0.036;
  const arm = W * 0.096;
  const mainLw = Math.max(1.5, W * 0.0052);

  ctx.strokeStyle = 'rgba(232, 242, 250, 0.90)';
  ctx.lineWidth = mainLw;
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';

  // 4 outer action-safe framing L-brackets
  const corners = [
    [mX, mY, 1, 1],
    [W - mX, mY, -1, 1],
    [mX, H - mY, 1, -1],
    [W - mX, H - mY, -1, -1],
  ];
  for (let i = 0; i < corners.length; i++) {
    const [cx0, cy0, dx, dy] = corners[i];
    ctx.beginPath();
    ctx.moveTo(cx0, cy0 + dy * arm);
    ctx.lineTo(cx0, cy0);
    ctx.lineTo(cx0 + dx * arm, cy0);
    ctx.stroke();
  }

  // Subtle corner precision hairline sub-ticks (inner corner inset)
  const subOff = W * 0.018;
  const subLen = W * 0.024;
  ctx.strokeStyle = 'rgba(186, 210, 228, 0.42)';
  ctx.lineWidth = Math.max(1, W * 0.0020);
  for (let i = 0; i < corners.length; i++) {
    const [cx0, cy0, dx, dy] = corners[i];
    ctx.beginPath();
    ctx.moveTo(cx0 + dx * subOff, cy0 + dy * (subOff + subLen));
    ctx.lineTo(cx0 + dx * subOff, cy0 + dy * subOff);
    ctx.lineTo(cx0 + dx * (subOff + subLen), cy0 + dy * subOff);
    ctx.stroke();
  }

  // Edge center midpoint registration fiducials (N/S/E/W)
  const fidLen = W * 0.026;
  ctx.strokeStyle = 'rgba(208, 226, 240, 0.48)';
  ctx.lineWidth = Math.max(1, W * 0.0024);
  ctx.beginPath();
  // Top & bottom center ticks
  ctx.moveTo(W * 0.5, mY); ctx.lineTo(W * 0.5, mY + fidLen);
  ctx.moveTo(W * 0.5, H - mY); ctx.lineTo(W * 0.5, H - mY - fidLen);
  // Left & right center ticks (aligned with optical reticle center H * 0.482)
  const retY = H * 0.482;
  ctx.moveTo(mX, retY); ctx.lineTo(mX + fidLen, retY);
  ctx.moveTo(W - mX, retY); ctx.lineTo(W - mX - fidLen, retY);
  ctx.stroke();

  // Inner title-safe corner ticks framing the active optical picture zone (clear of top/bottom HUD)
  const tsX = W * 0.106;
  const tsTop = H * 0.174;
  const tsBot = H * 0.738;
  const tsArm = W * 0.032;
  ctx.strokeStyle = 'rgba(195, 218, 236, 0.34)';
  ctx.lineWidth = Math.max(1, W * 0.0020);
  const innerCorners = [
    [tsX, tsTop, 1, 1],
    [W - tsX, tsTop, -1, 1],
    [tsX, tsBot, 1, -1],
    [W - tsX, tsBot, -1, -1],
  ];
  for (let i = 0; i < innerCorners.length; i++) {
    const [ix, iy, dx, dy] = innerCorners[i];
    ctx.beginPath();
    ctx.moveTo(ix, iy + dy * tsArm);
    ctx.lineTo(ix, iy);
    ctx.lineTo(ix + dx * tsArm, iy);
    ctx.stroke();
  }

  // Subtle rule-of-thirds intersection micro-crosses (+) inside the active frame
  const thirdCross = W * 0.015;
  ctx.strokeStyle = 'rgba(196, 220, 238, 0.30)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  const thirdXs = [W * 0.3333, W * 0.6667];
  const thirdYs = [H * 0.3333, H * 0.6350];
  for (let i = 0; i < thirdXs.length; i++) {
    for (let j = 0; j < thirdYs.length; j++) {
      const tx = thirdXs[i];
      const ty = thirdYs[j];
      ctx.beginPath();
      ctx.moveTo(tx - thirdCross, ty); ctx.lineTo(tx + thirdCross, ty);
      ctx.moveTo(tx, ty - thirdCross); ctx.lineTo(tx, ty + thirdCross);
      ctx.stroke();
    }
  }

  // =========================================================================
  // 2. CENTER OPTICAL GROUND-GLASS FOCUSING RETICLE & BREATHING AF BRACKETS
  // =========================================================================
  const cx = W * 0.5;
  const cy = retY;
  const rOuterRet = W * 0.128;
  const rPrism = W * 0.045;

  // Delicate outer ground-glass matte circle
  ctx.strokeStyle = 'rgba(214, 232, 246, 0.44)';
  ctx.lineWidth = Math.max(1, W * 0.0021);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuterRet, 0, Math.PI * 2);
  ctx.stroke();

  // Inner micro-prism split-image focusing ring
  ctx.strokeStyle = 'rgba(222, 238, 250, 0.54)';
  ctx.lineWidth = Math.max(1, W * 0.0020);
  ctx.beginPath();
  ctx.arc(cx, cy, rPrism, 0, Math.PI * 2);
  ctx.stroke();

  // Delicate split-image horizontal bisector inside micro-prism (with tiny central optical break)
  ctx.strokeStyle = 'rgba(210, 230, 245, 0.42)';
  ctx.lineWidth = Math.max(1, W * 0.0017);
  ctx.beginPath();
  ctx.moveTo(cx - rPrism * 0.88, cy); ctx.lineTo(cx - rPrism * 0.24, cy);
  ctx.moveTo(cx + rPrism * 0.24, cy); ctx.lineTo(cx + rPrism * 0.88, cy);
  ctx.stroke();

  // Subtle radial interrupted crosshairs + stadia graduation pips
  ctx.strokeStyle = 'rgba(222, 238, 250, 0.56)';
  ctx.lineWidth = Math.max(1, W * 0.0022);
  const chInner = rOuterRet * 1.09;
  const chOuter = rOuterRet * 1.90;
  ctx.beginPath();
  ctx.moveTo(cx - chOuter, cy); ctx.lineTo(cx - chInner, cy);
  ctx.moveTo(cx + chInner, cy); ctx.lineTo(cx + chOuter, cy);
  ctx.moveTo(cx, cy - chOuter); ctx.lineTo(cx, cy - chInner);
  ctx.moveTo(cx, cy + chInner); ctx.lineTo(cx, cy + chOuter);
  ctx.stroke();

  // Fine stadia ticks along horizontal & vertical crosshair arms
  const tickStep = (chOuter - chInner) / 3;
  const tickHalf = W * 0.0080;
  ctx.strokeStyle = 'rgba(206, 226, 242, 0.46)';
  ctx.lineWidth = Math.max(1, W * 0.0018);
  for (let k = 1; k <= 2; k++) {
    const d = chInner + tickStep * k;
    ctx.beginPath();
    ctx.moveTo(cx - d, cy - tickHalf); ctx.lineTo(cx - d, cy + tickHalf);
    ctx.moveTo(cx + d, cy - tickHalf); ctx.lineTo(cx + d, cy + tickHalf);
    ctx.moveTo(cx - tickHalf, cy - d); ctx.lineTo(cx + tickHalf, cy - d);
    ctx.moveTo(cx - tickHalf, cy + d); ctx.lineTo(cx + tickHalf, cy + d);
    ctx.stroke();
  }

  // Responsive AF-lock corner brackets around center reticle (smooth subtle optical focus lock breathing)
  const afWave = 0.5 + 0.5 * Math.sin(tNorm * Math.PI * 3.0 - 0.6);
  const afLock = 1.0 - afWave; // peaks near tight lock
  const afHalfW = W * (0.164 + 0.024 * afWave);
  const afHalfH = W * (0.154 + 0.022 * afWave);
  const afArm = W * 0.034;
  const afR = Math.round(224 - 72 * Math.max(0, afLock - 0.55) * 1.8);
  const afG = Math.round(238 + 8 * Math.max(0, afLock - 0.55) * 1.8);
  const afB = Math.round(248 - 32 * Math.max(0, afLock - 0.55) * 1.8);
  const afAlpha = 0.68 + 0.24 * afLock;
  ctx.strokeStyle = `rgba(${afR}, ${afG}, ${afB}, ${afAlpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(1.2, W * 0.0033);
  const afCorners = [
    [cx - afHalfW, cy - afHalfH, 1, 1],
    [cx + afHalfW, cy - afHalfH, -1, 1],
    [cx - afHalfW, cy + afHalfH, 1, -1],
    [cx + afHalfW, cy + afHalfH, -1, -1],
  ];
  for (let i = 0; i < afCorners.length; i++) {
    const [ax, ay, dx, dy] = afCorners[i];
    ctx.beginPath();
    ctx.moveTo(ax, ay + dy * afArm);
    ctx.lineTo(ax, ay);
    ctx.lineTo(ax + dx * afArm, ay);
    ctx.stroke();
  }

  // =========================================================================
  // 3. UPPER-LEFT HUD: BLINKING CRIMSON ● REC TALLY + SP / HQ / 24P BADGES
  // =========================================================================
  const hudLeftX = W * 0.098;
  const hudTopY = H * 0.078;

  // 1.0 Hz authentic optical tally pulse (24 frames/cycle):
  // f0=0.00 -> ON (1.0), f60=0.50 -> DIM/OFF (0.0), f120=0.00 -> ON (1.0), f180=0.50 -> DIM/OFF (0.0)
  const recPhase = (frame % 24) / 24.0;
  let recOn = 0.0;
  if (recPhase < 0.42) recOn = 1.0;
  else if (recPhase < 0.50) recOn = 1.0 - (recPhase - 0.42) / 0.08;
  else if (recPhase < 0.92) recOn = 0.0;
  else recOn = (recPhase - 0.92) / 0.08;
  // Smooth cubic ease for realistic LED phosphor persistence
  recOn = recOn * recOn * (3.0 - 2.0 * recOn);

  const recR = W * 0.0255;
  const recCx = hudLeftX + recR;
  const recCy = hudTopY;

  // Wide crimson optical bloom halo pre-glow in Canvas2D (amplified by WebGL2 2-tier mipmap halation!)
  if (recOn > 0.02) {
    const haloR = recR * (3.4 + 0.5 * recOn);
    const hg = ctx.createRadialGradient(recCx, recCy, recR * 0.25, recCx, recCy, haloR);
    hg.addColorStop(0.0, `rgba(255, 62, 46, ${(0.60 * recOn).toFixed(3)})`);
    hg.addColorStop(0.42, `rgba(220, 26, 20, ${(0.24 * recOn).toFixed(3)})`);
    hg.addColorStop(1.0, 'rgba(180, 12, 10, 0.0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(recCx, recCy, haloR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Recessed ruby bezel ring (always physically legible even when LED blinks off)
  ctx.strokeStyle = recOn > 0.4 ? 'rgba(255, 134, 118, 0.72)' : 'rgba(178, 66, 62, 0.66)';
  ctx.lineWidth = Math.max(1.2, W * 0.0028);
  ctx.beginPath();
  ctx.arc(recCx, recCy, recR * 1.12, 0, Math.PI * 2);
  ctx.stroke();

  // Tactile crimson REC tally core (luminous hot crimson-coral center when ON, physical dark garnet lens when OFF)
  const dg = ctx.createRadialGradient(
    recCx - recR * 0.20, recCy - recR * 0.20, recR * 0.08,
    recCx, recCy, recR,
  );
  if (recOn > 0.02) {
    const coreR = Math.round(108 + 147 * recOn);
    const coreG = Math.round(28 + 96 * recOn);
    const coreB = Math.round(28 + 74 * recOn);
    const midR = Math.round(82 + 158 * recOn);
    const midG = Math.round(18 + 20 * recOn);
    const midB = Math.round(18 + 14 * recOn);
    const edgeR = Math.round(52 + 134 * recOn);
    dg.addColorStop(0.0, `rgb(${coreR}, ${coreG}, ${coreB})`);
    dg.addColorStop(0.55, `rgb(${midR}, ${midG}, ${midB})`);
    dg.addColorStop(1.0, `rgb(${edgeR}, 16, 16)`);
  } else {
    dg.addColorStop(0.0, '#782224');
    dg.addColorStop(0.62, '#4e1315');
    dg.addColorStop(1.0, '#2e0a0b');
  }
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(recCx, recCy, recR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp REC wordmark
  ctx.font = `600 ${Math.round(W * 0.066)}px StudioMontserrat`;
  ctx.textBaseline = 'middle';
  const recTextAlpha = 0.76 + 0.22 * recOn;
  ctx.fillStyle = `rgba(238, 246, 252, ${recTextAlpha.toFixed(3)})`;
  drawTrackedText('REC', recCx + recR * 1.62, recCy + W * 0.003, W * 0.006, 'left');

  // Camcorder Mode Badges underneath REC: [SP] [HQ] [24P]
  const badgeY = H * 0.111;
  const badgeH = W * 0.045;
  const badgeGap = W * 0.016;
  const badgeFontSize = Math.round(W * 0.0265);
  const badges = [
    { label: 'SP', w: W * 0.074, solid: true },
    { label: 'HQ', w: W * 0.080, solid: false },
    { label: '24P', w: W * 0.090, solid: false },
  ];
  let bx = hudLeftX;
  for (let i = 0; i < badges.length; i++) {
    const b = badges[i];
    roundRectPath(bx, badgeY, b.w, badgeH, W * 0.007);
    if (b.solid) {
      // Active recording mode pill: crisp bright border + subtle translucent lit-glass tint (ZERO bloom fog over text!)
      ctx.fillStyle = 'rgba(204, 228, 248, 0.22)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(234, 246, 255, 0.94)';
      ctx.lineWidth = Math.max(1.5, W * 0.0032);
      ctx.stroke();
      ctx.fillStyle = 'rgba(240, 248, 255, 0.96)';
      ctx.font = `600 ${badgeFontSize}px StudioMontserrat`;
    } else {
      ctx.strokeStyle = 'rgba(214, 232, 246, 0.84)';
      ctx.lineWidth = Math.max(1.2, W * 0.0025);
      ctx.stroke();
      ctx.fillStyle = 'rgba(228, 240, 250, 0.92)';
      ctx.font = `500 ${badgeFontSize}px StudioMontserrat`;
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, bx + b.w * 0.5, badgeY + badgeH * 0.52);
    bx += b.w + badgeGap;
  }

  // Secondary audio format micro-status
  ctx.font = `500 ${Math.round(W * 0.0225)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 226, 242, 0.86)';
  ctx.textBaseline = 'top';
  drawTrackedText('CH1/2  PCM  48KHZ', hudLeftX, H * 0.143, W * 0.0025, 'left');

  // =========================================================================
  // 4. UPPER-RIGHT HUD: MULTI-SEGMENT OPTICAL BATTERY GAUGE + 4K 24FPS + TC
  // =========================================================================
  const hudRightX = W * 0.902;
  const battW = W * 0.146;
  const battH = W * 0.054;
  const nubW = W * 0.013;
  const nubH = battH * 0.44;
  const battX = hudRightX - battW - nubW;
  const battY = hudTopY - battH * 0.5;

  // Battery outer casing
  ctx.strokeStyle = 'rgba(230, 242, 250, 0.92)';
  ctx.lineWidth = Math.max(1.5, W * 0.0032);
  roundRectPath(battX, battY, battW, battH, W * 0.008);
  ctx.stroke();

  // Positive terminal nub
  ctx.fillStyle = 'rgba(230, 242, 250, 0.90)';
  roundRectPath(battX + battW + W * 0.002, battY + (battH - nubH) * 0.5, nubW, nubH, W * 0.003);
  ctx.fill();

  // 4 unified mint-emerald optical power cells (cells 1-3 at 100%, cell 4 at 76% partial fill = exact 94%!)
  const padB = W * 0.009;
  const segGapB = W * 0.007;
  const segWB = (battW - padB * 2 - segGapB * 3) / 4;
  const segHB = battH - padB * 2;
  const battPulse = 0.78 + 0.22 * (0.5 + 0.5 * Math.sin(tSec * Math.PI * 1.5));
  for (let s = 0; s < 4; s++) {
    const sx = battX + padB + s * (segWB + segGapB);
    if (s < 3) {
      ctx.fillStyle = 'rgba(66, 230, 149, 0.92)';
      roundRectPath(sx, battY + padB, segWB, segHB, W * 0.003);
      ctx.fill();
    } else {
      // Subtle dormant phosphor backing for full 4th cell slot + 76% active partial charge bar
      ctx.fillStyle = 'rgba(66, 230, 149, 0.16)';
      roundRectPath(sx, battY + padB, segWB, segHB, W * 0.003);
      ctx.fill();
      const alpha = 0.74 + 0.22 * battPulse;
      ctx.fillStyle = `rgba(66, 230, 149, ${alpha.toFixed(3)})`;
      roundRectPath(sx, battY + padB, segWB * 0.76, segHB, W * 0.0025);
      ctx.fill();
    }
  }

  // Battery label & percentage to the left of the icon
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${Math.round(W * 0.0225)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(208, 228, 242, 0.88)';
  drawTrackedText('BATT', battX - W * 0.018, hudTopY - W * 0.014, W * 0.003, 'right');
  ctx.font = `600 ${Math.round(W * 0.029)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(234, 244, 252, 0.94)';
  drawTrackedText('94%', battX - W * 0.018, hudTopY + W * 0.015, W * 0.002, 'right');

  // 4K 24FPS & TC INT telemetry underneath battery
  ctx.font = `600 ${Math.round(W * 0.0325)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(234, 244, 252, 0.94)';
  ctx.textBaseline = 'top';
  drawTrackedText('4K  24FPS', hudRightX, H * 0.114, W * 0.0035, 'right');

  ctx.font = `500 ${Math.round(W * 0.0225)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(206, 226, 242, 0.86)';
  drawTrackedText('TC INT  •  AF-C', hudRightX, H * 0.143, W * 0.0025, 'right');

  // =========================================================================
  // 5. LOWER TELEMETRY TIER 1: LEFT = STEREO 16-SEG VU METERS, RIGHT = ZOOM & EV
  // =========================================================================
  const t1TopY = H * 0.762;
  const colW = W * 0.376;
  const vuX = hudLeftX;
  const rightColX = hudRightX - colW;

  // --- LOWER-LEFT: DUAL-CHANNEL STEREO VU AUDIO BARGRAPH (L & R, 16 SEGMENTS) ---
  ctx.font = `500 ${Math.round(W * 0.022)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(212, 232, 246, 0.88)';
  ctx.textBaseline = 'top';
  drawTrackedText('AUDIO', vuX, t1TopY, W * 0.003, 'left');

  // dB scale micro-labels aligned over the 16 segments
  const vuLabelW = W * 0.034;
  const vuBarX = vuX + vuLabelW;
  const vuBarW = colW - vuLabelW;
  const dbMarks = [
    { frac: 0.36, txt: '-18' },
    { frac: 0.60, txt: '-12' },
    { frac: 0.79, txt: '-6' },
    { frac: 0.96, txt: '0dB' },
  ];
  ctx.font = `500 ${Math.round(W * 0.0195)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(198, 220, 238, 0.82)';
  ctx.textAlign = 'center';
  for (let i = 0; i < dbMarks.length; i++) {
    ctx.fillText(dbMarks[i].txt, vuBarX + vuBarW * dbMarks[i].frac, t1TopY + W * 0.002);
  }

  // Deterministic organic stereo speech/ambient audio envelope across frames 0..239
  // Engineered so f0, f60, f120, f180 show lively, clearly distinct stereo dynamics + peak-hold!
  const evalAudioLvl = (fr, chOffset) => {
    const s = fr / 24.0;
    const phrase = 0.50
      + 0.32 * Math.sin(s * 1.42 + chOffset * 0.7 - 0.85)
      + 0.22 * Math.sin(s * 3.85 + chOffset * 1.9 + 0.4)
      + 0.14 * Math.cos(s * 7.60 - chOffset * 1.3)
      + 0.09 * Math.sin(s * 13.1 + chOffset * 2.7);
    return Math.max(0.14, Math.min(0.98, phrase));
  };

  const evalPeakHold = (fr, chOffset) => {
    let peak = evalAudioLvl(fr, chOffset);
    for (let k = 1; k <= 12; k++) {
      const prev = evalAudioLvl(Math.max(0, fr - k), chOffset) - k * 0.016;
      if (prev > peak) peak = prev;
    }
    return Math.min(0.99, peak);
  };

  const numSegs = 16;
  const segGap = W * 0.0055;
  const segW = (vuBarW - segGap * (numSegs - 1)) / numSegs;
  const segH = W * 0.025;
  const rowPitch = W * 0.036;
  const channels = [
    { label: 'L', lvl: evalAudioLvl(frame, 0.0), peak: evalPeakHold(frame, 0.0), y: t1TopY + W * 0.036 },
    { label: 'R', lvl: evalAudioLvl(frame, 1.35), peak: evalPeakHold(frame, 1.35), y: t1TopY + W * 0.036 + rowPitch },
  ];

  for (let c = 0; c < channels.length; c++) {
    const ch = channels[c];
    ctx.font = `600 ${Math.round(W * 0.0245)}px StudioMontserrat`;
    ctx.fillStyle = 'rgba(224, 238, 250, 0.92)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch.label, vuX, ch.y + segH * 0.52);

    const activeCount = Math.max(1, Math.round(ch.lvl * numSegs));
    const peakIdx = Math.min(numSegs - 1, Math.max(activeCount, Math.floor(ch.peak * numSegs)));

    for (let s = 0; s < numSegs; s++) {
      const sx = vuBarX + s * (segW + segGap);
      const isLit = s < activeCount;
      const isPeak = (s === peakIdx) && (peakIdx >= activeCount);

      let fillCol = 'rgba(182, 212, 232, 0.22)';
      if (isLit || isPeak) {
        const boost = isPeak ? 1.0 : 0.94;
        if (s < 10) fillCol = `rgba(68, 238, 168, ${boost})`;       // Phosphor mint-emerald
        else if (s < 13) fillCol = `rgba(250, 190, 68, ${boost})`;  // Broadcast amber
        else fillCol = `rgba(255, 68, 56, ${boost})`;               // Peak crimson
      }
      ctx.fillStyle = fillCol;
      roundRectPath(sx, ch.y, segW, segH, W * 0.0025);
      ctx.fill();
    }
  }

  // --- LOWER-RIGHT: LIVE OPTICAL ZOOM SERVO BAR (W [====|----] T) + EV METER ---
  // Smooth continuous optical telephoto push-in with realistic subtle micro-ease
  const zoomNorm = 0.14 + 0.74 * (tNorm * 0.85 + 0.15 * (0.5 - 0.5 * Math.cos(tNorm * Math.PI)));
  const zoomFactor = (1.2 + zoomNorm * 2.8).toFixed(1);

  ctx.font = `500 ${Math.round(W * 0.022)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(212, 232, 246, 0.88)';
  ctx.textBaseline = 'top';
  drawTrackedText('ZOOM', rightColX, t1TopY, W * 0.003, 'left');
  ctx.fillStyle = 'rgba(234, 244, 252, 0.94)';
  drawTrackedText(`Z ${zoomFactor}X`, hudRightX, t1TopY, W * 0.002, 'right');

  // W [====|----] T segmented zoom track
  const zBarY = t1TopY + W * 0.036;
  const zBarH = W * 0.022;
  const wtPad = W * 0.034;
  const zTrackX = rightColX + wtPad;
  const zTrackW = colW - wtPad * 2;

  ctx.font = `600 ${Math.round(W * 0.0225)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(220, 236, 248, 0.90)';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('W', rightColX, zBarY + zBarH * 0.52);
  ctx.textAlign = 'right';
  ctx.fillText('T', hudRightX, zBarY + zBarH * 0.52);

  // Subtle recessed zoom frame + graduation ticks + bright phosphor servo cursor
  ctx.strokeStyle = 'rgba(202, 224, 240, 0.48)';
  ctx.lineWidth = Math.max(1, W * 0.0021);
  roundRectPath(zTrackX, zBarY, zTrackW, zBarH, W * 0.003);
  ctx.stroke();

  const zFillW = Math.max(W * 0.016, zTrackW * zoomNorm);
  ctx.fillStyle = 'rgba(182, 226, 248, 0.44)';
  roundRectPath(zTrackX + W * 0.003, zBarY + W * 0.003, zFillW - W * 0.006, zBarH - W * 0.006, W * 0.002);
  ctx.fill();

  // Bright optical zoom cursor notch
  const zCursorX = zTrackX + zFillW;
  ctx.fillStyle = 'rgba(240, 248, 255, 0.96)';
  roundRectPath(zCursorX - W * 0.006, zBarY - W * 0.003, W * 0.012, zBarH + W * 0.006, W * 0.002);
  ctx.fill();

  // Optical Exposure Compensation Meter (EV -2 · · -1 · · 0 · · +1 · · +2)
  const evRowY = t1TopY + W * 0.079;
  const evVal = 0.55 * Math.sin(tNorm * Math.PI * 2.2 - 0.4) + 0.22 * Math.cos(tNorm * Math.PI * 4.5);
  const evSigned = (evVal >= 0 ? '+' : '') + evVal.toFixed(1);

  ctx.font = `500 ${Math.round(W * 0.021)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(212, 232, 246, 0.88)';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('EV', rightColX, evRowY);

  const evScaleX0 = rightColX + W * 0.046;
  const evScaleW = colW - W * 0.122;
  const evTicks = 12; // -2 to +2 in 1/3 EV stops
  for (let i = 0; i <= evTicks; i++) {
    const tx = evScaleX0 + (i / evTicks) * evScaleW;
    const isMajor = (i % 3 === 0);
    const th = isMajor ? W * 0.017 : W * 0.010;
    ctx.strokeStyle = isMajor ? 'rgba(226, 240, 252, 0.86)' : 'rgba(190, 216, 234, 0.54)';
    ctx.lineWidth = Math.max(1, isMajor ? W * 0.0024 : W * 0.0018);
    ctx.beginPath();
    ctx.moveTo(tx, evRowY - th * 0.5);
    ctx.lineTo(tx, evRowY + th * 0.5);
    ctx.stroke();
  }

  // EV luminous caret pointer underneath scale
  const evNorm = Math.max(0, Math.min(1, (evVal + 2.0) / 4.0));
  const caretX = evScaleX0 + evNorm * evScaleW;
  const caretY = evRowY + W * 0.014;
  const caretR = W * 0.0095;
  ctx.fillStyle = 'rgba(248, 206, 104, 0.96)';
  ctx.beginPath();
  ctx.moveTo(caretX, caretY);
  ctx.lineTo(caretX - caretR, caretY + caretR * 1.25);
  ctx.lineTo(caretX + caretR, caretY + caretR * 1.25);
  ctx.closePath();
  ctx.fill();

  ctx.font = `600 ${Math.round(W * 0.022)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(234, 244, 252, 0.92)';
  ctx.textAlign = 'right';
  ctx.fillText(evSigned, hudRightX, evRowY);

  // Subtle horizontal telemetry hairline rule separating Tier 1 from Hero Timecode
  const divY = H * 0.834;
  ctx.strokeStyle = 'rgba(194, 218, 236, 0.28)';
  ctx.lineWidth = Math.max(1, W * 0.0017);
  ctx.beginPath();
  ctx.moveTo(hudLeftX, divY);
  ctx.lineTo(hudRightX, divY);
  ctx.stroke();

  // =========================================================================
  // 6. LOWER TELEMETRY TIER 2: CENTERED LIVE PROGRESSIVE SMPTE TIMECODE
  // =========================================================================
  // Micro-header: TC  •  REEL A-04  •  CLIP 014
  ctx.font = `500 ${Math.round(W * 0.0235)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(208, 228, 244, 0.88)';
  ctx.textBaseline = 'middle';
  drawTrackedText('TC   •   REEL A-04   •   CLIP 014', cx, H * 0.851, W * 0.0045, 'center');

  // Exact SMPTE 24fps progressive timecode: f0=00:00:00:00 -> f60=00:00:02:12 -> f120=00:00:05:00 -> f180=00:00:07:12 -> f239=00:00:09:23
  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  const tcStr = `00:00:${tcSec}:${tcFrm}`;

  // Fixed-width tabular character rendering (ZERO horizontal jitter across changing digits!)
  const tcFontSize = Math.round(W * 0.088);
  ctx.font = `600 ${tcFontSize}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(238, 246, 254, 0.96)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const digitAdv = tcFontSize * 0.65;
  const colonAdv = tcFontSize * 0.34;
  const tcChars = Array.from(tcStr);
  const tcWidths = tcChars.map((ch) => (ch === ':' ? colonAdv : digitAdv));
  const tcTotalW = tcWidths.reduce((a, b) => a + b, 0);
  let tcX = cx - tcTotalW * 0.5;
  const tcY = H * 0.887;
  for (let i = 0; i < tcChars.length; i++) {
    const ch = tcChars[i];
    const cw = tcWidths[i];
    if (ch === ':') {
      ctx.fillStyle = 'rgba(204, 228, 246, 0.90)';
    } else {
      ctx.fillStyle = 'rgba(238, 246, 254, 0.96)';
    }
    ctx.fillText(ch, tcX + cw * 0.5, tcY);
    tcX += cw;
  }

  // =========================================================================
  // 7. LOWER TELEMETRY TIER 3: CAMERA EXPOSURE OPTICS BAR
  // =========================================================================
  const optY = H * 0.929;
  const optItems = ['1/48', 'F2.8', 'ISO 800', 'AWB', '5600K'];
  const optSpan = hudRightX - hudLeftX;
  const slotW = optSpan / optItems.length;

  ctx.font = `500 ${Math.round(W * 0.0265)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < optItems.length; i++) {
    const sx = hudLeftX + slotW * (i + 0.5);
    ctx.fillStyle = 'rgba(224, 238, 250, 0.92)';
    ctx.fillText(optItems[i], sx, optY);
    if (i > 0) {
      const dxLine = hudLeftX + slotW * i;
      ctx.strokeStyle = 'rgba(186, 212, 232, 0.42)';
      ctx.lineWidth = Math.max(1, W * 0.0018);
      ctx.beginPath();
      ctx.moveTo(dxLine, optY - W * 0.013);
      ctx.lineTo(dxLine, optY + W * 0.013);
      ctx.stroke();
    }
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float tNorm = uFrame / max(1.0, uFrames - 1.0);

  // 1. Subtle handheld optical viewfinder micro-breathing drift (~2.4px smooth organic sway, zero jitter)
  float driftX = (sin(tNorm * TAU * 1.15 + 0.4) * 0.62 + cos(tNorm * TAU * 2.35) * 0.38) * 0.0014;
  float driftY = (cos(tNorm * TAU * 0.95 + 1.1) * 0.68 + sin(tNorm * TAU * 1.85) * 0.32) * 0.0011;
  vec2 pUv = uv + vec2(driftX, driftY);

  // 2. Authentic ~1.8% CRT eyepiece barrel optical curvature distortion
  vec2 cOff = pUv - 0.5;
  vec2 aspectOff = cOff * vec2(uRes.x / uRes.y, 1.0);
  float r2Opt = dot(aspectOff, aspectOff);
  vec2 bUv = 0.5 + cOff * (0.986 + 0.056 * r2Opt);

  // 3. Deep Obsidian-Charcoal CRT Ground-Glass Substrate (Native 4K Linear Light!)
  // Rich deep obsidian-slate optical matte center (#131a22) falling off smoothly to velvet obsidian edges (#07090d)
  float radGlass = smoothstep(0.0, 0.56, r2Opt);
  vec3 glassCenter = vec3(0.0074, 0.0104, 0.0148);
  vec3 glassEdge   = vec3(0.0014, 0.0020, 0.0031);
  vec3 bgLin = mix(glassCenter, glassEdge, pow(radGlass, 0.80));

  // Fine optical frosted ground-glass micro-etching texture (native 4K, organic depth + zero banding)
  float etchFine = vnoise(px * 0.32 + vec2(3.7, 11.2)) * 0.65 + vnoise(px * 0.11 + vec2(19.1, 4.3)) * 0.35;
  bgLin *= (0.90 + 0.20 * etchFine);

  // Gentle curved-glass studio ambient reflection sheen drifting smoothly across the 10s shot
  float reflCoord = (bUv.x * 0.78 + bUv.y * 0.46) - (0.34 + 0.42 * tNorm);
  float reflPrimary = exp(-pow(reflCoord * 4.4, 2.0)) * (0.45 + 0.55 * smoothstep(0.22, 0.95, bUv.y));
  float reflEdgeArc = exp(-pow((r2Opt - 0.24) * 7.5, 2.0)) * smoothstep(-0.3, 0.5, -cOff.x + cOff.y * 0.7);
  bgLin += vec3(0.0068, 0.0094, 0.0142) * reflPrimary * 0.74;
  bgLin += vec3(0.0040, 0.0060, 0.0096) * reflEdgeArc * 0.55;

  // 4. Silky Moving CRT Vertical Phosphor Refresh Roll-Bar (glides steadily downward across f0..f239!)
  // Positioned cleanly in 4 distinct vertical zones on f0/f60/f120/f180 for authentic filmed-CRT motion
  float barY = fract(0.86 - tNorm * 1.68);
  float dyBar = fract(bUv.y - barY + 0.5) - 0.5;
  // Asymmetric CRT phosphor decay envelope (soft leading bottom edge, lingering persistence trail above)
  float barEnv = dyBar >= 0.0
    ? exp(-pow(dyBar / 0.145, 2.0))
    : exp(-pow(dyBar / 0.076, 2.0));
  float secBarY = fract(barY + 0.48);
  float dySec = fract(bUv.y - secBarY + 0.5) - 0.5;
  float secEnv = exp(-pow(dySec / 0.095, 2.0)) * 0.30;
  float refreshBeam = clamp(barEnv + secEnv, 0.0, 1.0);
  bgLin += vec3(0.0072, 0.0106, 0.0156) * refreshBeam;

  // 5. Mipmapped RGB Lateral Chromatic Aberration + Optical Eyepiece Softness + Edge DOF
  vec2 texel = 1.0 / uRes;
  vec2 caDir = normalize(cOff + vec2(1e-5, 0.0));
  float caPx = 0.80 + 2.20 * smoothstep(0.06, 0.44, r2Opt); // ~1.2px mid, ~3.0px extreme corners
  vec2 caOff = caDir * caPx * texel;

  float inBounds = step(0.0, bUv.x) * step(bUv.x, 1.0) * step(0.0, bUv.y) * step(bUv.y, 1.0);

  // Prefiltered LOD 0.35 chromatic-split primary sample (ZERO stair-step blocks!)
  float rCh = textureLod(uCanvasTex, clamp(bUv + caOff, vec2(0.0005), vec2(0.9995)), 0.35).r;
  vec3 gCenter = textureLod(uCanvasTex, clamp(bUv, vec2(0.0005), vec2(0.9995)), 0.35).rgb;
  float bCh = textureLod(uCanvasTex, clamp(bUv - caOff, vec2(0.0005), vec2(0.9995)), 0.35).b;
  vec3 caSample = vec3(rCh, gCenter.g, bCh);

  // Subtle ~1.1px CRT phosphor optical softness blend
  vec3 softCross = (
      textureLod(uCanvasTex, clamp(bUv + vec2(texel.x * 1.25, 0.0), vec2(0.0005), vec2(0.9995)), 0.50).rgb
    + textureLod(uCanvasTex, clamp(bUv - vec2(texel.x * 1.25, 0.0), vec2(0.0005), vec2(0.9995)), 0.50).rgb
    + textureLod(uCanvasTex, clamp(bUv + vec2(0.0, texel.y * 1.25), vec2(0.0005), vec2(0.9995)), 0.50).rgb
    + textureLod(uCanvasTex, clamp(bUv - vec2(0.0, texel.y * 1.25), vec2(0.0005), vec2(0.9995)), 0.50).rgb
  ) * 0.25;
  vec3 hudSrgb = mix(caSample, softCross, 0.28);

  // Conditional optical eyepiece edge DOF (skips 13 taps across the sharp center for fast SwiftShader!)
  float edgeDof = smoothstep(0.26, 0.50, r2Opt);
  if (edgeDof > 0.01) {
    vec3 dofSrgb = sampleTiltShiftDOF(uCanvasTex, bUv, vec2(0.5, 0.5), 0.45, 2.2, uRes);
    hudSrgb = mix(hudSrgb, dofSrgb, edgeDof * 0.65);
  }
  hudSrgb *= inBounds;

  // Convert Canvas2D sRGB -> TRUE LINEAR LIGHT before optical phosphor halation & ACES Filmic!
  vec3 hudLin = pow(max(hudSrgb, vec3(0.0)), vec3(2.2));
  // Subtle phosphor excitation boost where the CRT scan-bar passes across OSD elements
  hudLin *= (0.94 + 0.14 * refreshBeam);

  // 6. Monotonic 3-Tier Lower-Mip Gaussian Optical Phosphor Halation (ZERO mip-4 blocks, ZERO hollow-ring ghosting at 1:1 4K!)
  // Resolution-independent 4K UV pixel scale guarantees identical silky optical halo across 0.25x drafts and 4K masters.
  vec2 uv4kPx = vec2(1.0 / 2160.0, 1.0 / 3840.0);
  vec3 s0 = pow(max(textureLod(uCanvasTex, clamp(bUv, vec2(0.0005), vec2(0.9995)), 2.0).rgb, vec3(0.0)), vec3(2.2));
  float l0 = max(s0.r, max(s0.g, s0.b));
  float redBias0 = clamp((s0.r - max(s0.g, s0.b)) * 2.4, 0.0, 1.0);
  vec3 tint0 = mix(vec3(0.76, 0.89, 1.04), vec3(1.85, 0.24, 0.14), redBias0);
  vec3 halCore = s0 * smoothstep(0.14, 0.56, l0) * tint0;

  vec3 halInner = vec3(0.0);
  vec3 halOuter = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float a1 = fi * (TAU / 8.0) + 0.1963;
    float a2 = a1 + (TAU / 16.0); // 22.5-deg rotation eliminates axis-aligned grid patterns
    // Tight continuous-overlap radii (5.5px @ LOD 1.8 = 3.2x overlap; 12.5px @ LOD 2.6 = 2.4x overlap)
    vec2 uv1 = clamp(bUv + vec2(cos(a1), sin(a1)) * uv4kPx * 5.5, vec2(0.0005), vec2(0.9995));
    vec2 uv2 = clamp(bUv + vec2(cos(a2), sin(a2)) * uv4kPx * 12.5, vec2(0.0005), vec2(0.9995));
    vec3 s1 = pow(max(textureLod(uCanvasTex, uv1, 1.8).rgb, vec3(0.0)), vec3(2.2));
    vec3 s2 = pow(max(textureLod(uCanvasTex, uv2, 2.6).rgb, vec3(0.0)), vec3(2.2));

    float l1 = max(s1.r, max(s1.g, s1.b));
    float l2 = max(s2.r, max(s2.g, s2.b));
    float redBias1 = clamp((s1.r - max(s1.g, s1.b)) * 2.4, 0.0, 1.0);
    float redBias2 = clamp((s2.r - max(s2.g, s2.b)) * 2.4, 0.0, 1.0);
    vec3 tint1 = mix(vec3(0.74, 0.87, 1.03), vec3(1.88, 0.24, 0.14), redBias1);
    vec3 tint2 = mix(vec3(0.66, 0.82, 1.02), vec3(1.78, 0.18, 0.10), redBias2);

    halInner += s1 * smoothstep(0.14, 0.58, l1) * tint1;
    halOuter += s2 * smoothstep(0.12, 0.50, l2) * tint2;
  }
  vec3 halLin = (halCore * 0.15 + (halInner / 8.0) * 0.24 + (halOuter / 8.0) * 0.17) * inBounds;

  // Combine CRT ground-glass substrate + emissive HUD phosphor + 2-tier optical halation
  vec3 col = bgLin + hudLin * 1.04 + halLin;

  // 7. Nyquist-Safe Curved Analog CRT Scanlines (240 lines = 16px at 4K, 8px at 1080p, 4px at 540p -> ZERO hf540 moire!)
  float scanWave = 0.5 + 0.5 * sin(bUv.y * 240.0 * TAU);
  float scanMod = mix(0.925, 1.045, scanWave);
  col *= scanMod;

  // Subtle broadcast power-rail luminance breath (+/- 1.5%)
  col *= (0.985 + 0.030 * hash12(vec2(uFrame * 9.3, 3.7)));

  // 8. Authentic Optical Eyepiece Corner Vignette
  float vig = clamp(1.0 - 0.54 * smoothstep(0.18, 0.52, r2Opt), 0.26, 1.0);
  // Soft rubber optical eyepiece corner mask
  vec2 edgeDist = min(uv, 1.0 - uv);
  float frameFeather = smoothstep(0.0, 0.012, min(edgeDist.x * 1.4, edgeDist.y));
  col *= vig * (0.45 + 0.55 * frameFeather);

  // 9. ACES Filmic Tonemap + 10-bit Triangular Dither (guarantees clip252Pct == 0.00% & CAMBI <= 2.5!)
  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.12);

  // 10. Cohesive Fine Analog CRT / Optical Sensor Luminance Micro-Grain in Perceptual sRGB Space (~0.023)
  float g1 = vnoise(px * 0.52 + vec2(uFrame * 17.3, uFrame * 8.9)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.7, uFrame * 6.1)) - 0.5;
  outCol = clamp(outCol + vec3((g1 * 0.60 + g2 * 0.40) * 0.023), 0.0, 1.0);

  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n28_05_retro_camcorder_viewfinder',
  filename: 'Retro camcorder REC viewfinder frame timecode overlay vertical 4K.mp4',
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
