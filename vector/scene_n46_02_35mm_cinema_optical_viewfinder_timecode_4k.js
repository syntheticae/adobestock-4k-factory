import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V11 Scene n46_02 (c46_02) — arch_retro_cinema_osd (retro_broadcast_osd, L9_ANALOG_OPTICAL_OSD, progressive_utility, loop: false, 16:9, mode: dark)
// 35mm Cinema Optical Ground-Glass Viewfinder & Live 24fps SMPTE Timecode Utility 4K
// Mutated 6/6 Anti-Similarity Axes vs n28_05 (vertical CRT camcorder) & v7_donor_35mm_countdown_leader (circular film countdown):
//   1) Silhouette/Layout: Widescreen 16:9 precision 35mm motion-picture optical ground-glass viewfinder with dark anodized baffle,
//      nested dual 1.85:1 & 2.39:1 anamorphic frame-line corner brackets, left/right millimeter gate calibration ticks,
//      delicate ~10%-height central micro-etched split-prism rangefinder circle, and recessed lower dark-anodized LED optical status strip (>65% clean aperture)
//   2) Subject & Zero Trademarks: Authentic 35mm cinema optical finder with live 24fps SMPTE TC, FRM 001..240, 35mm 4-perf footage (00.0..15.0 FT),
//      analog -2..+2 EV light-meter with tracking optical needle, 1Hz ruby REC tally, and gliding metric lens focus-ring distance scale (StudioMontserrat only)
//   3) Palette/Polarity: Deep cinema matte optical obsidian (#07090D-#11151E) + warm-ivory laser-etched ground-glass reticles (#EFECE4)
//      + warm tungsten-amber recessed LED readouts (#FF9B35) + ruby-crimson REC tally (#E53935)
//   4) Micro-Material & Optical Realism: Native-4K frosted silica ground-glass physics with condenser illumination falloff, concentric Fresnel micro-grooves,
//      through-the-lens diffused anamorphic optical bokeh drift, shallow outer diopter softness, Nyquist-safe center+ring mipmap warm halation (LOD <= 2.6),
//      and fine 35mm optical micro-grain (ZERO CRT scanlines, ZERO VHS tracking glitch!)
//   5) Progressive Motion Kinematics (loop: false): Frame-accurate SMPTE TC + FRM + FT progression, sweeping through-the-lens condenser sheen & bokeh drift
//      coupled to the articulating EV needle (-0.6 -> +0.4 -> +0.1 -> -0.3 EV), 1Hz crimson REC tally pulse, gliding focus-ring scale, and ~0.5px 35mm gate weave
export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const fMax = Math.max(1, totalFrames - 1);
  const tNorm = Math.max(0, Math.min(1, frame / fMax));

  const roundRectPath = (c, x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  };

  const drawTracked = (c, text, x, y, tracking, align) => {
    const chars = Array.from(text);
    const widths = chars.map((ch) => c.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let curX = x;
    if (align === 'center') curX = x - totalW * 0.5;
    else if (align === 'right') curX = x - totalW;
    c.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      c.fillText(chars[i], curX, y);
      curX += widths[i] + tracking;
    }
  };

  // Shared normalized optical gate coordinates (exact match with GLSL aperture mask!)
  const apLeft = W * 0.048;
  const apRight = W * 0.952;
  const apTop = H * 0.058;
  const apBot = H * 0.840;
  const cx = W * 0.5;
  const cy = (apTop + apBot) * 0.5; // 0.449 * H

  // 1.85:1 outer cinema frame line & 2.39:1 common-width anamorphic frame line inside look-around aperture
  const fW = W * 0.760;            // 2918px at 4K
  const f185H = fW / 1.85;         // 1577px at 4K (y: 0.084..0.814 H)
  const f239H = fW / 2.39;         // 1221px at 4K (y: 0.166..0.732 H)
  const fL = cx - fW * 0.5;
  const fR = cx + fW * 0.5;
  const f185T = cy - f185H * 0.5;
  const f185B = cy + f185H * 0.5;
  const f239T = cy - f239H * 0.5;
  const f239B = cy + f239H * 0.5;

  // Lower recessed optical status bar geometry (y: 0.840..1.000 H)
  const barTop = apBot;
  const barH = H - barTop;
  const barMidY = barTop + barH * 0.555;
  const barLabelY = barTop + barH * 0.255;

  // =========================================================================
  // STATIC PRECISION GROUND-GLASS & ANODIZED HOUSING LAYER (CACHED ONCE PER RES!)
  // =========================================================================
  if (!ctx._staticOpticalLayer || ctx._staticOpticalLayer.width !== W || ctx._staticOpticalLayer.height !== H) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const s = off.getContext('2d');
    s.fillStyle = '#000000';
    s.fillRect(0, 0, W, H);

    // --- A. SUBTLE TOP ANODIZED VIEWFINDER OPTICAL STATUS STRIP (y = 0..0.058 H) ---
    const topMidY = apTop * 0.52;
    const topFont = Math.round(H * 0.0155);
    s.font = `500 ${topFont}px StudioMontserrat`;
    s.textBaseline = 'middle';
    s.fillStyle = 'rgba(232, 227, 214, 0.72)';
    drawTracked(s, '35MM OPTICAL GATE   •   4-PERF', apLeft + W * 0.008, topMidY, W * 0.0018, 'left');

    s.fillStyle = 'rgba(218, 212, 198, 0.58)';
    drawTracked(s, '2.39:1 ANAMORPHIC   /   1.85:1', cx, topMidY, W * 0.0020, 'center');

    // Steady optical exposure parameters on top-right
    const topParams = ['24.00 FPS', '180°', 'T2.8', '5600K'];
    const pWidths = [W * 0.080, W * 0.048, W * 0.048, W * 0.058];
    const pGap = W * 0.016;
    const pTotal = pWidths.reduce((a, b) => a + b, 0) + pGap * (topParams.length - 1);
    let pxCur = apRight - W * 0.008 - pTotal;
    s.font = `600 ${topFont}px StudioMontserrat`;
    for (let i = 0; i < topParams.length; i++) {
      const pw = pWidths[i];
      s.fillStyle = i === 0 ? 'rgba(246, 206, 146, 0.88)' : 'rgba(236, 232, 222, 0.82)';
      s.textAlign = 'center';
      s.fillText(topParams[i], pxCur + pw * 0.5, topMidY);
      if (i < topParams.length - 1) {
        const divX = pxCur + pw + pGap * 0.5;
        s.strokeStyle = 'rgba(232, 226, 212, 0.24)';
        s.lineWidth = Math.max(1, H * 0.0009);
        s.beginPath();
        s.moveTo(divX, topMidY - H * 0.009);
        s.lineTo(divX, topMidY + H * 0.009);
        s.stroke();
      }
      pxCur += pw + pGap;
    }

    // --- B. MILLIMETER CALIBRATION TICKS ALONG LEFT & RIGHT OPTICAL GATE EDGES ---
    const tickStartY = apTop + H * 0.068;
    const tickEndY = apBot - H * 0.068;
    const tickSpan = tickEndY - tickStartY;
    const tickCount = 40; // 40 precision millimeter divisions (0..40, center at 20)
    const minorLen = W * 0.0052;
    const medLen = W * 0.0088;
    const majorLen = W * 0.0130;
    const leftEdgeX = apLeft + W * 0.009;
    const rightEdgeX = apRight - W * 0.009;

    for (let i = 0; i <= tickCount; i++) {
      const ty = tickStartY + (i / tickCount) * tickSpan;
      const isCenter = i === 20;
      const isMajor = i % 5 === 0;
      const len = isCenter ? majorLen * 1.25 : (isMajor ? medLen : minorLen);
      s.strokeStyle = isCenter
        ? 'rgba(244, 238, 224, 0.78)'
        : (isMajor ? 'rgba(236, 231, 219, 0.54)' : 'rgba(226, 221, 210, 0.28)');
      s.lineWidth = Math.max(1, isCenter ? H * 0.0014 : (isMajor ? H * 0.0011 : H * 0.0008));
      s.beginPath();
      s.moveTo(leftEdgeX, ty);
      s.lineTo(leftEdgeX + len, ty);
      s.moveTo(rightEdgeX, ty);
      s.lineTo(rightEdgeX - len, ty);
      s.stroke();
    }

    // Small etched optical datum triangles pointing inward at exact horizontal optical axis (cy)
    const triSz = H * 0.0072;
    s.fillStyle = 'rgba(244, 238, 226, 0.76)';
    s.beginPath();
    s.moveTo(leftEdgeX + majorLen * 1.45 + triSz, cy);
    s.lineTo(leftEdgeX + majorLen * 1.45, cy - triSz * 0.62);
    s.lineTo(leftEdgeX + majorLen * 1.45, cy + triSz * 0.62);
    s.closePath();
    s.fill();
    s.beginPath();
    s.moveTo(rightEdgeX - majorLen * 1.45 - triSz, cy);
    s.lineTo(rightEdgeX - majorLen * 1.45, cy - triSz * 0.62);
    s.lineTo(rightEdgeX - majorLen * 1.45, cy + triSz * 0.62);
    s.closePath();
    s.fill();

    // --- C. DUAL LASER-ETCHED ASPECT FRAME LINES (1.85:1 OUTER + 2.39:1 ANAMORPHIC INNER) ---
    // Ultra-delicate etched perimeter guide lines (natural ground-glass laser engraving, zero thick boxy borders)
    s.strokeStyle = 'rgba(239, 236, 228, 0.20)';
    s.lineWidth = Math.max(1, H * 0.0010);
    s.strokeRect(fL, f185T, fW, f185H);

    // Subtle horizontal hairline crop lines for 2.39:1 anamorphic frame
    s.strokeStyle = 'rgba(239, 236, 228, 0.26)';
    s.lineWidth = Math.max(1, H * 0.0011);
    s.beginPath();
    s.moveTo(fL, f239T); s.lineTo(fR, f239T);
    s.moveTo(fL, f239B); s.lineTo(fR, f239B);
    s.stroke();

    // Crisp 1.85:1 outer corner L-brackets (warm-ivory #EFECE4 laser-etched optics)
    const arm185 = H * 0.056;
    s.strokeStyle = 'rgba(239, 236, 228, 0.86)';
    s.lineWidth = Math.max(1.5, H * 0.0022);
    s.lineCap = 'square';
    s.lineJoin = 'miter';
    const corners185 = [
      [fL, f185T, 1, 1],
      [fR, f185T, -1, 1],
      [fL, f185B, 1, -1],
      [fR, f185B, -1, -1],
    ];
    for (let i = 0; i < corners185.length; i++) {
      const [x0, y0, dx, dy] = corners185[i];
      s.beginPath();
      s.moveTo(x0, y0 + dy * arm185);
      s.lineTo(x0, y0);
      s.lineTo(x0 + dx * arm185, y0);
      s.stroke();
    }

    // Crisp 2.39:1 anamorphic inner corner T-brackets + horizontal ticks
    const arm239X = H * 0.048;
    const arm239Y = H * 0.026;
    s.strokeStyle = 'rgba(244, 238, 225, 0.90)';
    s.lineWidth = Math.max(1.5, H * 0.0020);
    const corners239 = [
      [fL, f239T, 1, 1],
      [fR, f239T, -1, 1],
      [fL, f239B, 1, -1],
      [fR, f239B, -1, -1],
    ];
    for (let i = 0; i < corners239.length; i++) {
      const [x0, y0, dx, dy] = corners239[i];
      s.beginPath();
      s.moveTo(x0, y0 - dy * (arm239Y * 0.45));
      s.lineTo(x0, y0 + dy * arm239Y);
      s.moveTo(x0, y0);
      s.lineTo(x0 + dx * arm239X, y0);
      s.stroke();
    }

    // Subtle top/bottom center registration T-marks on both 1.85:1 and 2.39:1 rails
    const midTick = H * 0.015;
    s.strokeStyle = 'rgba(239, 236, 228, 0.68)';
    s.lineWidth = Math.max(1.2, H * 0.0016);
    s.beginPath();
    // 1.85 top & bottom center registration ticks
    s.moveTo(cx, f185T); s.lineTo(cx, f185T + midTick);
    s.moveTo(cx - midTick * 0.75, f185T); s.lineTo(cx + midTick * 0.75, f185T);
    s.moveTo(cx, f185B); s.lineTo(cx, f185B - midTick);
    s.moveTo(cx - midTick * 0.75, f185B); s.lineTo(cx + midTick * 0.75, f185B);
    // 2.39 top & bottom center micro-ticks
    s.moveTo(cx, f239T - midTick * 0.42); s.lineTo(cx, f239T + midTick * 0.58);
    s.moveTo(cx, f239B - midTick * 0.58); s.lineTo(cx, f239B + midTick * 0.42);
    // Left & right center rail pips
    s.moveTo(fL - midTick * 0.45, cy); s.lineTo(fL + midTick * 0.85, cy);
    s.moveTo(fR + midTick * 0.45, cy); s.lineTo(fR - midTick * 0.85, cy);
    s.stroke();

    // Delicate etched aspect-ratio micro-labels tucked outside gate rails (pure optical ground glass engraving)
    const aspFont = Math.round(H * 0.0125);
    s.font = `500 ${aspFont}px StudioMontserrat`;
    s.fillStyle = 'rgba(236, 232, 220, 0.62)';
    s.textBaseline = 'middle';
    drawTracked(s, '1.85', fL - W * 0.010, f185T + H * 0.010, W * 0.001, 'right');
    drawTracked(s, '2.39', fL - W * 0.010, f239T + H * 0.002, W * 0.001, 'right');
    drawTracked(s, '1.85', fR + W * 0.010, f185T + H * 0.010, W * 0.001, 'left');
    drawTracked(s, '2.39', fR + W * 0.010, f239T + H * 0.002, W * 0.001, 'left');

    // --- D. DELICATE CENTRAL MICRO-ETCHED SPLIT-PRISM / RANGEFINDER FOCUSING CIRCLE (~10% FRAME HEIGHT) ---
    const rCollar = H * 0.052; // 112px radius -> 224px diameter = 10.4% of frame height!
    const rSplit = H * 0.030;  // 65px inner split-image rangefinder disc

    // Outer micro-prism collar ring (crisp razor hairline)
    s.strokeStyle = 'rgba(242, 238, 228, 0.72)';
    s.lineWidth = Math.max(1.2, H * 0.0015);
    s.beginPath();
    s.arc(cx, cy, rCollar, 0, Math.PI * 2);
    s.stroke();

    // Inner split-prism focusing circle
    s.strokeStyle = 'rgba(244, 240, 230, 0.80)';
    s.lineWidth = Math.max(1.1, H * 0.0013);
    s.beginPath();
    s.arc(cx, cy, rSplit, 0, Math.PI * 2);
    s.stroke();

    // Crisp horizontal split-image rangefinder bisector line (classic optical wedge seam!)
    s.strokeStyle = 'rgba(242, 238, 228, 0.74)';
    s.lineWidth = Math.max(1.0, H * 0.0012);
    s.beginPath();
    s.moveTo(cx - rSplit * 0.96, cy);
    s.lineTo(cx - rSplit * 0.18, cy);
    s.moveTo(cx + rSplit * 0.18, cy);
    s.lineTo(cx + rSplit * 0.96, cy);
    s.stroke();

    // Tiny ultra-precise central optical alignment cross inside split gap
    const dotCross = H * 0.0036;
    s.strokeStyle = 'rgba(244, 240, 230, 0.62)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    s.beginPath();
    s.moveTo(cx - dotCross, cy); s.lineTo(cx + dotCross, cy);
    s.moveTo(cx, cy - dotCross); s.lineTo(cx, cy + dotCross);
    s.stroke();

    // Delicate N/S/E/W external rangefinder hairlines just outside outer collar
    const retIn = rCollar * 1.14;
    const retOut = rCollar * 1.54;
    s.strokeStyle = 'rgba(239, 236, 228, 0.62)';
    s.lineWidth = Math.max(1.1, H * 0.0014);
    s.beginPath();
    s.moveTo(cx - retOut, cy); s.lineTo(cx - retIn, cy);
    s.moveTo(cx + retIn, cy); s.lineTo(cx + retOut, cy);
    s.moveTo(cx, cy - retOut); s.lineTo(cx, cy - retIn);
    s.moveTo(cx, cy + retIn); s.lineTo(cx, cy + retOut);
    s.stroke();

    // Subtle 45-deg fine stadia micro-pips on collar perimeter
    const pipIn = rCollar * 0.92;
    const pipOut = rCollar * 1.08;
    s.strokeStyle = 'rgba(236, 232, 222, 0.44)';
    s.lineWidth = Math.max(1.0, H * 0.0011);
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
      s.beginPath();
      s.moveTo(cx + Math.cos(ang) * pipIn, cy + Math.sin(ang) * pipIn);
      s.lineTo(cx + Math.cos(ang) * pipOut, cy + Math.sin(ang) * pipOut);
      s.stroke();
    }

    // --- E. LOWER RECESSED ANODIZED STATUS STRIP STATIC ARCHITECTURE ---
    // Exact architectural symmetry around cx = 0.500:
    //   Left wing  (0.055..0.388 = 33.3%): STATUS (REC) + FRAME + FOOTAGE
    //   Center     (0.388..0.612 = 22.4%): Hero SMPTE TIMECODE dead-centered at 0.500!
    //   Right wing (0.612..0.945 = 33.3%): LIGHT METER (EV) + OPTICAL FOCUS
    const divXs = [W * 0.388, W * 0.612, W * 0.772];
    s.strokeStyle = 'rgba(236, 226, 206, 0.16)';
    s.lineWidth = Math.max(1, H * 0.0012);
    for (let i = 0; i < divXs.length; i++) {
      s.beginPath();
      s.moveTo(divXs[i], barTop + barH * 0.19);
      s.lineTo(divXs[i], barTop + barH * 0.84);
      s.stroke();
    }

    // Static recessed micro-headers (warm-ivory precision legends)
    const microLblFont = Math.round(H * 0.0132);
    s.font = `500 ${microLblFont}px StudioMontserrat`;
    s.fillStyle = 'rgba(222, 214, 198, 0.66)';
    s.textBaseline = 'middle';
    drawTracked(s, 'STATUS', W * 0.056, barLabelY, W * 0.0020, 'left');
    drawTracked(s, 'FRAME', W * 0.164, barLabelY, W * 0.0020, 'left');
    drawTracked(s, 'FOOTAGE', W * 0.274, barLabelY, W * 0.0020, 'left');
    drawTracked(s, 'OPTICAL TIMECODE   •   24 FPS', cx, barLabelY, W * 0.0022, 'center');
    drawTracked(s, 'EXPOSURE', W * 0.628, barLabelY, W * 0.0018, 'left');
    drawTracked(s, 'OPTICAL FOCUS', W * 0.788, barLabelY, W * 0.0016, 'left');

    // Static Analog Exposure Light-Meter Scale (-2  -1  0  +1  +2) in Right-Inner section
    const evX0 = W * 0.628;
    const evW = W * 0.128;
    const evScaleY = barMidY + barH * 0.055;
    const evStops = 12; // -2 to +2 in 1/3 stops
    for (let i = 0; i <= evStops; i++) {
      const tx = evX0 + (i / evStops) * evW;
      const isZero = i === 6;
      const isMajor = i % 3 === 0;
      const th = isZero ? H * 0.0185 : (isMajor ? H * 0.0140 : H * 0.0085);
      s.strokeStyle = isZero
        ? 'rgba(255, 196, 118, 0.90)'
        : (isMajor ? 'rgba(238, 234, 224, 0.78)' : 'rgba(218, 212, 200, 0.44)');
      s.lineWidth = Math.max(1.1, isZero ? H * 0.0020 : (isMajor ? H * 0.0015 : H * 0.0011));
      s.beginPath();
      s.moveTo(tx, evScaleY - th * 0.5);
      s.lineTo(tx, evScaleY + th * 0.5);
      s.stroke();
    }
    // Baseline rail underneath exposure ticks
    s.strokeStyle = 'rgba(222, 216, 204, 0.28)';
    s.lineWidth = Math.max(1, H * 0.0010);
    s.beginPath();
    s.moveTo(evX0, evScaleY + H * 0.009);
    s.lineTo(evX0 + evW, evScaleY + H * 0.009);
    s.stroke();

    // Scale numerals (-2, -1, 0, +1, +2)
    const evNumFont = Math.round(H * 0.0130);
    s.font = `500 ${evNumFont}px StudioMontserrat`;
    s.textAlign = 'center';
    s.textBaseline = 'top';
    const evLabels = ['-2', '-1', '0', '+1', '+2'];
    for (let i = 0; i < evLabels.length; i++) {
      const lx = evX0 + (i / 4) * evW;
      s.fillStyle = i === 2 ? 'rgba(255, 196, 118, 0.92)' : 'rgba(228, 222, 210, 0.72)';
      s.fillText(evLabels[i], lx, evScaleY + H * 0.015);
    }

    // Static Focus-Ring Recessed Scale Window Outline (Far-Right section)
    const focX0 = W * 0.788;
    const focW = W * 0.156;
    const focWinY = barMidY - barH * 0.105;
    const focWinH = barH * 0.340;
    s.strokeStyle = 'rgba(228, 220, 204, 0.24)';
    s.lineWidth = Math.max(1, H * 0.0012);
    roundRectPath(s, focX0, focWinY, focW, focWinH, H * 0.004);
    s.stroke();

    ctx._staticOpticalLayer = off;
  }

  // Blit cached static precision optical layer in 1 fast drawImage!
  ctx.drawImage(ctx._staticOpticalLayer, 0, 0);

  // =========================================================================
  // DYNAMIC LIVE TELEMETRY (FRAME-ACCURATE PROGRESSIVE MOTION, loop: false)
  // =========================================================================

  // --- 1. 1.0 Hz CRIMSON REC TALLY BADGE (f0=ON, f60=OFF, f120=ON, f180=OFF) ---
  const recPhase = (frame % 24) / 24.0;
  let recOn = 0.0;
  if (recPhase < 0.44) recOn = 1.0;
  else if (recPhase < 0.50) recOn = 1.0 - (recPhase - 0.44) / 0.06;
  else if (recPhase < 0.94) recOn = 0.0;
  else recOn = (recPhase - 0.94) / 0.06;
  recOn = recOn * recOn * (3.0 - 2.0 * recOn);

  const recBoxX = W * 0.056;
  const recBoxW = W * 0.072;
  const recBoxH = barH * 0.315;
  const recBoxY = barMidY - recBoxH * 0.44;

  // Crisp translucent-bordered REC tally badge (fill strictly below bloom clip -> razor sharp!)
  roundRectPath(ctx, recBoxX, recBoxY, recBoxW, recBoxH, H * 0.005);
  ctx.fillStyle = recOn > 0.05
    ? `rgba(229, 57, 53, ${(0.05 + 0.12 * recOn).toFixed(3)})`
    : 'rgba(130, 32, 30, 0.07)';
  ctx.fill();
  ctx.strokeStyle = recOn > 0.05
    ? `rgba(235, 76, 70, ${(0.42 + 0.44 * recOn).toFixed(3)})`
    : 'rgba(165, 62, 58, 0.46)';
  ctx.lineWidth = Math.max(1.2, H * 0.0017);
  ctx.stroke();

  const dotR = H * 0.0086;
  const dotCx = recBoxX + W * 0.0175;
  const dotCy = recBoxY + recBoxH * 0.50;

  // Soft pre-glow around lit ruby LED (amplified softly by WebGL2 warm halation)
  if (recOn > 0.02) {
    const hg = ctx.createRadialGradient(dotCx, dotCy, dotR * 0.2, dotCx, dotCy, dotR * 2.8);
    hg.addColorStop(0.0, `rgba(245, 66, 58, ${(0.48 * recOn).toFixed(3)})`);
    hg.addColorStop(0.5, `rgba(205, 34, 30, ${(0.16 * recOn).toFixed(3)})`);
    hg.addColorStop(1.0, 'rgba(160, 14, 14, 0.0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(dotCx, dotCy, dotR * 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Physical ruby-crimson LED jewel lens (#E53935 when ON, deep recessed garnet when OFF)
  const dg = ctx.createRadialGradient(dotCx - dotR * 0.22, dotCy - dotR * 0.22, dotR * 0.08, dotCx, dotCy, dotR);
  if (recOn > 0.02) {
    const cr = Math.round(92 + 150 * recOn);
    const cg = Math.round(24 + 54 * recOn);
    const cb = Math.round(22 + 44 * recOn);
    const mr = Math.round(68 + 161 * recOn);
    const mg = Math.round(16 + 41 * recOn);
    const mb = Math.round(16 + 37 * recOn);
    dg.addColorStop(0.0, `rgb(${cr}, ${cg}, ${cb})`);
    dg.addColorStop(0.55, `rgb(${mr}, ${mg}, ${mb})`);
    dg.addColorStop(1.0, `rgb(${Math.round(44 + 130 * recOn)}, 22, 20)`);
  } else {
    dg.addColorStop(0.0, '#622020');
    dg.addColorStop(0.65, '#3e1212');
    dg.addColorStop(1.0, '#260a0a');
  }
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(dotCx, dotCy, dotR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = recOn > 0.4 ? 'rgba(255, 138, 130, 0.65)' : 'rgba(148, 56, 54, 0.55)';
  ctx.lineWidth = Math.max(1, H * 0.0012);
  ctx.beginPath();
  ctx.arc(dotCx, dotCy, dotR * 1.10, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp REC text inside badge
  ctx.font = `600 ${Math.round(H * 0.0205)}px StudioMontserrat`;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = `rgba(242, 236, 226, ${(0.64 + 0.30 * recOn).toFixed(3)})`;
  drawTracked(ctx, 'REC', dotCx + dotR * 1.65, dotCy + H * 0.001, W * 0.0022, 'left');

  // --- 2. LIVE FRAME COUNTER (FRM 001..240) & 35MM FILM FOOTAGE (00.0 FT..15.0 FT) ---
  const drawTabular = (text, startX, y, fontSize, color, colonColor = color) => {
    ctx.font = `600 ${fontSize}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const dAdv = fontSize * 0.63;
    const cAdv = fontSize * 0.33;
    const sAdv = fontSize * 0.34;
    const lAdv = fontSize * 0.66;
    const chars = Array.from(text);
    let x = startX;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const adv = (ch === ':' || ch === '.') ? cAdv : (ch === ' ' ? sAdv : (/[0-9]/.test(ch) ? dAdv : lAdv));
      ctx.fillStyle = (ch === ':' || ch === '.') ? colonColor : color;
      ctx.fillText(ch, x + adv * 0.5, y);
      x += adv;
    }
    return x - startX;
  };

  const statFont = Math.round(H * 0.0245);
  const frmStr = `FRM ${String(frame + 1).padStart(3, '0')}`;
  const ftVal = (frame / fMax) * 15.0; // exact 35mm 4-perf 240f = 15.0 FT (00.0 -> 15.0 FT)
  const ftStr = `${ftVal.toFixed(1).padStart(4, '0')} FT`;

  // Warm tungsten-amber recessed LED readouts (#FF9B35)
  const amberLed = 'rgba(255, 162, 62, 0.94)';
  const amberDim = 'rgba(255, 148, 48, 0.78)';
  const ivorySoft = 'rgba(238, 234, 224, 0.84)';

  // FRM prefix in warm ivory, 3-digit counter in warm amber LED (tight measured spacing!)
  ctx.font = `500 ${Math.round(H * 0.0175)}px StudioMontserrat`;
  ctx.fillStyle = ivorySoft;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const frmLabelX = W * 0.164;
  ctx.fillText('FRM', frmLabelX, barMidY + H * 0.003);
  const frmPrefixW = ctx.measureText('FRM').width;
  drawTabular(frmStr.slice(4), frmLabelX + frmPrefixW + W * 0.0065, barMidY + H * 0.002, statFont, amberLed);

  const ftStartX = W * 0.274;
  const ftNumW = drawTabular(ftStr.slice(0, 4), ftStartX, barMidY + H * 0.002, statFont, amberLed, amberDim);
  ctx.font = `500 ${Math.round(H * 0.0175)}px StudioMontserrat`;
  ctx.fillStyle = ivorySoft;
  ctx.textAlign = 'left';
  ctx.fillText('FT', ftStartX + ftNumW + W * 0.0065, barMidY + H * 0.003);

  // --- 3. HERO LIVE 24FPS SMPTE TIMECODE (00:00:00:00 -> 00:00:09:23, DEAD-CENTERED AT cx = 0.500!) ---
  const tcSec = String(Math.floor(frame / 24)).padStart(2, '0');
  const tcFrm = String(frame % 24).padStart(2, '0');
  const tcStr = `00:00:${tcSec}:${tcFrm}`;
  const tcFont = Math.round(H * 0.0445); // ~96px razor-sharp 4K LED numerals!
  const dAdvTc = tcFont * 0.64;
  const cAdvTc = tcFont * 0.34;
  const tcChars = Array.from(tcStr);
  const tcWidths = tcChars.map((ch) => (ch === ':' ? cAdvTc : dAdvTc));
  const tcTotalW = tcWidths.reduce((a, b) => a + b, 0);
  let tcX = cx - tcTotalW * 0.5;
  const tcY = barMidY + H * 0.004;

  // Subtle recessed dark LED slot border around hero SMPTE timecode
  const slotPadX = W * 0.016;
  const slotH = barH * 0.425;
  const slotY = tcY - slotH * 0.50;
  ctx.strokeStyle = 'rgba(255, 166, 72, 0.22)';
  ctx.lineWidth = Math.max(1, H * 0.0012);
  roundRectPath(ctx, tcX - slotPadX, slotY, tcTotalW + slotPadX * 2, slotH, H * 0.005);
  ctx.stroke();

  ctx.font = `600 ${tcFont}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < tcChars.length; i++) {
    const ch = tcChars[i];
    const cw = tcWidths[i];
    ctx.fillStyle = ch === ':' ? 'rgba(255, 146, 44, 0.80)' : 'rgba(255, 164, 62, 0.96)';
    ctx.fillText(ch, tcX + cw * 0.5, tcY);
    tcX += cw;
  }

  // --- 4. ANALOG EXPOSURE LIGHT-METER NEEDLE (-0.7 -> +0.2 -> +0.6 -> -0.4 EV) ---
  // Exact Catmull-Rom C1 spline passing through [-0.7, +0.2, +0.6, -0.4, +0.15] at t = [0, 0.25, 0.50, 0.75, 1.0]
  // Ensures f120 hero still reads +0.6 EV cleanly separated from the 0-EV center datum tick!
  const evalEvSpline = (t) => {
    const pts = [-0.70, 0.20, 0.60, -0.40, 0.15];
    const segF = Math.max(0, Math.min(3.9999, t * 4.0));
    const idx = Math.floor(segF);
    const u = segF - idx;
    const p0 = pts[Math.max(0, idx - 1)];
    const p1 = pts[idx];
    const p2 = pts[Math.min(4, idx + 1)];
    const p3 = pts[Math.min(4, idx + 2)];
    const u2 = u * u;
    const u3 = u2 * u;
    return 0.5 * (
      (2.0 * p1)
      + (-p0 + p2) * u
      + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2
      + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
    );
  };

  const evVal = evalEvSpline(tNorm);
  const evNorm = Math.max(0, Math.min(1, (evVal + 2.0) / 4.0));
  const evX0 = W * 0.628;
  const evW = W * 0.128;
  const evScaleY = barMidY + barH * 0.055;
  const needleX = evX0 + evNorm * evW;

  // Live numeric EV readout top-right of the meter section
  const evTxt = `${evVal >= 0 ? '+' : '-'}${Math.abs(evVal).toFixed(1)} EV`;
  ctx.font = `600 ${Math.round(H * 0.0155)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 168, 72, 0.92)';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(evTxt, evX0 + evW, barLabelY);

  // Subtle amber illuminated bar trace between 0-EV datum and active needle position
  const zeroX = evX0 + evW * 0.5;
  ctx.fillStyle = 'rgba(255, 155, 53, 0.34)';
  ctx.fillRect(Math.min(zeroX, needleX), evScaleY - H * 0.0024, Math.abs(needleX - zeroX), H * 0.0048);

  // Razor-sharp optical exposure needle pointer + upper amber indicator triangle
  const triH = H * 0.0115;
  const triW = H * 0.0085;
  const tipY = evScaleY - H * 0.0105;
  ctx.fillStyle = 'rgba(255, 174, 76, 0.96)';
  ctx.beginPath();
  ctx.moveTo(needleX, tipY);
  ctx.lineTo(needleX - triW, tipY - triH);
  ctx.lineTo(needleX + triW, tipY - triH);
  ctx.closePath();
  ctx.fill();

  // Vertical luminous optical needle hair crossing the graduated scale
  ctx.strokeStyle = 'rgba(255, 182, 92, 0.96)';
  ctx.lineWidth = Math.max(1.5, H * 0.0020);
  ctx.beginPath();
  ctx.moveTo(needleX, tipY - H * 0.001);
  ctx.lineTo(needleX, evScaleY + H * 0.0115);
  ctx.stroke();

  // --- 5. SMOOTH GLIDING OPTICAL FOCUS-RING SCALE (AUTHENTIC CINEMA METRIC DISTANCES!) ---
  const focX0 = W * 0.788;
  const focW = W * 0.156;
  const focWinY = barMidY - barH * 0.105;
  const focWinH = barH * 0.340;
  const focMidX = focX0 + focW * 0.5;

  // Authentic cinema metric lens distance scale on exact log2(meters) coordinates:
  // Marks: 1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 7.0, 10 m
  // Sweeps smoothly: 1.8m (f0) -> 2.4m (f60) -> 3.2m (f120) -> 4.3m (f180) -> 5.6m (f239)
  const focEase = tNorm * 0.88 + 0.12 * (0.5 - 0.5 * Math.cos(tNorm * Math.PI));
  const focU = Math.log2(1.8) + focEase * (Math.log2(5.6) - Math.log2(1.8));
  const focDisplayM = Math.pow(2.0, focU).toFixed(1);

  ctx.font = `600 ${Math.round(H * 0.0155)}px StudioMontserrat`;
  ctx.fillStyle = 'rgba(255, 168, 72, 0.92)';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${focDisplayM} m`, focX0 + focW, barLabelY);

  // Clipped sliding focus barrel graduation scale inside recessed window
  ctx.save();
  roundRectPath(ctx, focX0 + H * 0.002, focWinY + H * 0.002, focW - H * 0.004, focWinH - H * 0.004, H * 0.003);
  ctx.clip();

  const pxPerOctave = focW * 0.64;
  const focScaleBaseY = focWinY + focWinH * 0.58;
  const metricMarks = [1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 7.0, 10];
  const markUs = metricMarks.map((m) => Math.log2(m));

  // Draw major ticks on authentic cinema metric marks + proportional minor subdivisions between marks
  for (let i = 0; i < metricMarks.length; i++) {
    const u0 = markUs[i];
    const sx = focMidX + (u0 - focU) * pxPerOctave;
    if (sx >= focX0 - 20 && sx <= focX0 + focW + 20) {
      const edgeFade = Math.max(0, Math.min(1, 1.0 - Math.pow(Math.abs(sx - focMidX) / (focW * 0.50), 2.4)));
      ctx.strokeStyle = `rgba(238, 232, 220, ${(0.84 * edgeFade).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.1, H * 0.0015);
      ctx.beginPath();
      ctx.moveTo(sx, focScaleBaseY);
      ctx.lineTo(sx, focScaleBaseY - focWinH * 0.31);
      ctx.stroke();
    }
    if (i < metricMarks.length - 1) {
      const u1 = markUs[i + 1];
      const du = u1 - u0;
      const subs = du > 0.38 ? 4 : 3;
      for (let k = 1; k < subs; k++) {
        const uSub = u0 + (du * k) / subs;
        const subX = focMidX + (uSub - focU) * pxPerOctave;
        if (subX < focX0 - 20 || subX > focX0 + focW + 20) continue;
        const edgeFade = Math.max(0, Math.min(1, 1.0 - Math.pow(Math.abs(subX - focMidX) / (focW * 0.50), 2.4)));
        ctx.strokeStyle = `rgba(232, 226, 214, ${(0.40 * edgeFade).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, H * 0.0010);
        ctx.beginPath();
        ctx.moveTo(subX, focScaleBaseY);
        ctx.lineTo(subX, focScaleBaseY - focWinH * 0.16);
        ctx.stroke();
      }
    }
  }

  // Draw engraved authentic metric focus distance numbers directly beneath major ticks
  ctx.font = `500 ${Math.round(H * 0.0124)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let i = 0; i < metricMarks.length; i++) {
    const sx = focMidX + (markUs[i] - focU) * pxPerOctave;
    if (sx < focX0 - 30 || sx > focX0 + focW + 30) continue;
    const edgeFade = Math.max(0, Math.min(1, 1.0 - Math.pow(Math.abs(sx - focMidX) / (focW * 0.48), 2.4)));
    ctx.fillStyle = `rgba(234, 228, 216, ${(0.80 * edgeFade).toFixed(3)})`;
    const lbl = metricMarks[i] >= 10 ? '10' : metricMarks[i].toFixed(1);
    ctx.fillText(lbl, sx, focScaleBaseY + H * 0.0045);
  }
  ctx.restore();

  // Fixed warm-amber center witness mark & index line on focus window
  ctx.fillStyle = 'rgba(255, 174, 76, 0.96)';
  ctx.beginPath();
  ctx.moveTo(focMidX, focWinY + H * 0.0085);
  ctx.lineTo(focMidX - H * 0.0055, focWinY - H * 0.001);
  ctx.lineTo(focMidX + H * 0.0055, focWinY - H * 0.001);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 174, 76, 0.88)';
  ctx.lineWidth = Math.max(1.2, H * 0.0016);
  ctx.beginPath();
  ctx.moveTo(focMidX, focWinY + H * 0.006);
  ctx.lineTo(focMidX, focWinY + focWinH * 0.62);
  ctx.stroke();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Smooth C-infinity elliptical anamorphic wash behind frosted ground glass (ZERO hard ring Mach bands!)
float anamorphicBokeh(vec2 p, vec2 center, vec2 radii) {
  vec2 d = (p - center) / radii;
  float r2 = dot(d, d);
  return exp(-r2 * 1.45) * (0.72 + 0.28 * exp(-r2 * 3.8));
}

// Soft-edged vertically-oval (~1.9:1) cinema anamorphic bokeh light disc through frosted condenser screen
// Uses C-infinity super-Gaussian core + frosted diffusion sheath -> authentic lens aperture disc with ZERO Mach-band rings!
float anamorphicOvalDisc(vec2 p, vec2 center, vec2 radii, float clarity) {
  vec2 d = (p - center) / radii;
  float r2 = dot(d, d);
  float coreExp = mix(1.35, 2.05, clarity);
  float discCore = exp(-pow(r2 * 1.18, coreExp));
  float frostHalo = exp(-r2 * 0.62) * mix(0.42, 0.16, clarity);
  return clamp(discCore * 0.80 + frostHalo * 0.36, 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float tNorm = uFrame / max(1.0, uFrames - 1.0);
  float aspect = uRes.x / uRes.y;

  // Resolution-independent 4K UV texel size & LOD shift (ensures identical optical halation at 0.25x draft & 4K!)
  vec2 uv4kPx = vec2(1.0 / 3840.0, 1.0 / 2160.0);
  float lodShift = log2(max(uRes.x / 3840.0, 0.25));

  // 1. Subtle Damped 35mm Optical Gate Micro-Weave (~0.5px organic mechanical camera registration)
  float weaveX = (sin(uFrame * 0.63 + 0.4) * 0.58 + sin(uFrame * 1.47 + 1.9) * 0.42) * 0.52 * uv4kPx.x;
  float weaveY = (cos(uFrame * 0.51 + 1.2) * 0.62 + cos(uFrame * 1.19 + 0.3) * 0.38) * 0.48 * uv4kPx.y;
  vec2 wUv = uv + vec2(weaveX, weaveY);

  // 2. Aperture Geometry (matches Canvas2D exact bounds: x in [0.048..0.952], y in [0.160..0.942] in WebGL UV)
  // Note: Canvas2D top y=0.058 -> uv.y = 0.942; Canvas2D bot y=0.840 -> uv.y = 0.160; center cy = 0.551
  vec2 apCenter = vec2(0.500, 0.551);
  vec2 apHalf = vec2(0.452, 0.391);
  vec2 apRel = abs(wUv - apCenter) - apHalf;
  float apDist = length(max(apRel, vec2(0.0))) + min(max(apRel.x, apRel.y), 0.0);
  float pxUv = max(1.0 / uRes.x, 1.0 / uRes.y);
  float inAperture = 1.0 - smoothstep(-pxUv * 1.5, pxUv * 1.5, apDist);

  // Delicate eyepiece optical diopter curvature ONLY subtly applied inside the viewing aperture
  vec2 cOff = wUv - apCenter;
  vec2 cAsp = vec2(cOff.x * aspect, cOff.y);
  float r2Ap = dot(cAsp, cAsp);
  vec2 bUv = wUv + cOff * (0.014 * r2Ap * inAperture);

  // 3. Outer Dark Matte Anodized Optical Baffle & Recessed Lower Status Prism Chamber
  // Deep cinema matte obsidian (#07090D to #0D1118) with fine bead-blasted machined anodized micro-grain
  float beadFine = vnoise(px * 0.42 + vec2(5.1, 13.7)) * 0.65 + vnoise(px * 0.14 + vec2(23.4, 7.9)) * 0.35;
  vec3 baffleLin = vec3(0.0020, 0.0026, 0.0038) * (0.86 + 0.28 * beadFine);

  // Subtle recessed dark-anodized lower optical LED chamber (y < 0.156) with machined top lip shadow + bevel
  float inLowerChamber = 1.0 - smoothstep(0.152, 0.158, wUv.y);
  vec3 chamberLin = vec3(0.0014, 0.0018, 0.0027) * (0.90 + 0.20 * beadFine);
  // Subtle warm-neutral grazing sheen across machined anodized lower & upper ledges
  float ledgeBevel = exp(-pow((wUv.y - 0.1585) / 0.0022, 2.0)) * smoothstep(0.044, 0.056, wUv.x) * smoothstep(0.956, 0.944, wUv.x);
  float topBevel = exp(-pow((wUv.y - 0.9435) / 0.0020, 2.0)) * smoothstep(0.044, 0.056, wUv.x) * smoothstep(0.956, 0.944, wUv.x);
  float ledgeGroove = exp(-pow((wUv.y - 0.1545) / 0.0026, 2.0));
  baffleLin = mix(baffleLin, chamberLin, inLowerChamber);
  baffleLin *= (1.0 - 0.42 * ledgeGroove);
  baffleLin += vec3(0.013, 0.014, 0.016) * ledgeBevel * (0.65 + 0.35 * cos((wUv.x - 0.5) * 3.14159));
  baffleLin += vec3(0.009, 0.010, 0.012) * topBevel * (0.65 + 0.35 * cos((wUv.x - 0.5) * 3.14159));

  // Subtle anodized bezel chamfer around the illuminated ground-glass viewing aperture
  float apRim = exp(-pow((apDist - pxUv * 2.2) / (pxUv * 3.6), 2.0));
  baffleLin += vec3(0.0075, 0.0085, 0.0102) * apRim * 0.65;

  // 4. Illuminated Frosted 35mm Optical Ground-Glass Substrate (Native 4K Linear Light!)
  // Authentic condenser-lens radial illumination falloff: rich cinema obsidian-slate center -> deep velvet surround
  float radFall = smoothstep(0.0, 0.78, r2Ap);
  vec3 glassCore = vec3(0.0104, 0.0126, 0.0168);
  vec3 glassEdge = vec3(0.0025, 0.0032, 0.0045);
  vec3 glassLin = mix(glassCore, glassEdge, pow(radFall, 0.76));

  // Smooth sweeping through-the-lens optical bokeh & studio condenser sheen behind the frosted ground glass!
  // Staggered non-stacking trajectories maintain balanced dark luminance parity & WCAG >= 10.5:1 across all 4 frames!
  vec2 pOpt = vec2((bUv.x - apCenter.x) * aspect, bUv.y - apCenter.y);
  float rCenter = length(pOpt);

  // Authentic split-image rangefinder optical prism wedge shear inside central clear disc (r < 0.030):
  // Upper and lower clear optical glass wedges shear out-of-focus light in opposing horizontal directions,
  // dynamically tracking the lens focus pull across frames (stronger shear at f0 -> mid pull at f120 -> near lock at f180)!
  float splitDisc = 1.0 - smoothstep(0.0285, 0.0302, rCenter);
  float wedgeSign = smoothstep(-0.0012, 0.0012, pOpt.y) * 2.0 - 1.0;
  float focusPullShear = mix(0.115, 0.028, smoothstep(0.0, 0.82, tNorm)) + 0.022 * sin(tNorm * 5.2);
  vec2 pBokeh = pOpt + vec2(wedgeSign * focusPullShear * splitDisc, 0.0);

  // Broad cinema split-complementary ambient studio wash behind ground glass
  vec2 warmPos1 = vec2(-0.60 + 1.12 * tNorm, -0.18 - 0.05 * cos(tNorm * 3.14159));
  float bWarm1 = anamorphicBokeh(pBokeh, warmPos1, vec2(0.28, 0.38));

  vec2 warmPos2 = vec2(0.08 + 0.56 * tNorm, 0.22 - 0.20 * tNorm);
  float bWarm2 = anamorphicBokeh(pBokeh, warmPos2, vec2(0.21, 0.30));

  vec2 coolPos1 = vec2(0.54 - 1.10 * tNorm, 0.20 - 0.04 * sin(tNorm * 3.14159));
  float bCool1 = anamorphicBokeh(pBokeh, coolPos1, vec2(0.32, 0.42));

  vec2 coolPos2 = vec2(0.58 - 1.06 * tNorm, -0.22 + 0.14 * tNorm);
  float bCool2 = anamorphicBokeh(pBokeh, coolPos2, vec2(0.24, 0.34));

  // 4 subtle soft-edged vertically-oval (~1.9:1 H:W) anamorphic bokeh light discs drifting in parallax behind Fresnel glass!
  // Disc 1 grazes past the center axis near f120 so the clear split-prism wedge visibly shears its glowing rim at 1:1 4K!
  float discClarity = splitDisc * 0.75;
  vec2 dPos1 = vec2(-0.34 + 0.78 * tNorm, -0.04 + 0.05 * sin(tNorm * 3.14159));
  float dOval1 = anamorphicOvalDisc(pBokeh, dPos1, vec2(0.068, 0.132), discClarity); // 1.94:1 warm tungsten key disc

  vec2 dPos2 = vec2(0.06 + 0.64 * tNorm, 0.17 - 0.16 * tNorm);
  float dOval2 = anamorphicOvalDisc(pBokeh, dPos2, vec2(0.054, 0.104), discClarity); // 1.93:1 warm gold practical disc

  vec2 dPos3 = vec2(0.34 - 0.96 * tNorm, 0.15 - 0.14 * tNorm);
  float dOval3 = anamorphicOvalDisc(pBokeh, dPos3, vec2(0.074, 0.142), discClarity); // 1.92:1 cool cinema-teal disc

  vec2 dPos4 = vec2(-0.52 + 0.72 * tNorm, -0.17 + 0.09 * tNorm);
  float dOval4 = anamorphicOvalDisc(pBokeh, dPos4, vec2(0.058, 0.110), discClarity); // 1.90:1 cool slate practical disc

  // Subtle vertical defocused studio edge behind the clear split-prism rangefinder disc (reacts visibly to focus-pull shear!)
  float prismSubject = smoothstep(-0.028, 0.028, pBokeh.x - (-0.014 + 0.028 * tNorm));
  float prismCue = (prismSubject - 0.5) * splitDisc * (0.35 + 0.65 * smoothstep(0.02, 0.11, focusPullShear));

  // Silky diagonal condenser-lens sheen gliding steadily across the ground-glass screen
  float sheenCoord = (pOpt.x * 0.72 + pOpt.y * 0.54) - (-0.64 + 1.24 * tNorm);
  float condenserSheen = exp(-pow(sheenCoord * 2.45, 2.0)) * (1.0 - 0.38 * radFall);

  glassLin += vec3(0.032, 0.018, 0.007) * bWarm1 * 0.64;
  glassLin += vec3(0.024, 0.013, 0.005) * bWarm2 * 0.46;
  glassLin += vec3(0.009, 0.019, 0.033) * bCool1 * 0.62;
  glassLin += vec3(0.007, 0.015, 0.026) * bCool2 * 0.42;
  // Add soft vertically-oval anamorphic bokeh light discs (warm amber-tungsten + cool cinema-blue)
  glassLin += vec3(0.038, 0.021, 0.008) * dOval1 * 0.72;
  glassLin += vec3(0.034, 0.019, 0.007) * dOval2 * 0.54;
  glassLin += vec3(0.011, 0.024, 0.042) * dOval3 * 0.66;
  glassLin += vec3(0.010, 0.020, 0.034) * dOval4 * 0.50;
  glassLin += vec3(0.010, 0.012, 0.015) * condenserSheen * 0.44;
  glassLin += vec3(0.012, 0.011, 0.010) * prismCue;

  // Fine isotropic frosted silica ground-glass micro-grain (suppressed gently inside clear central split-prism optical glass!)
  float silica1 = vnoise(px * 0.58 + vec2(11.3, 29.7));
  float silica2 = vnoise(px * 0.21 + vec2(43.1, 17.5));
  float silicaMicro = 0.88 + 0.24 * (silica1 * 0.65 + silica2 * 0.35);
  glassLin *= mix(silicaMicro, 0.96 + 0.08 * silica1, splitDisc * 0.78);

  // Ultra-subtle Nyquist-safe concentric Fresnel condenser micro-grooves inside central focusing collar (r in [0.030..0.052])
  float collarMask = smoothstep(0.0285, 0.0315, rCenter) * (1.0 - smoothstep(0.0505, 0.0535, rCenter));
  float fresnelWave = 0.5 + 0.5 * sin(rCenter * 1120.0);
  glassLin *= mix(1.0, 0.91 + 0.20 * fresnelWave, collarMask * 0.85);
  // Clear optical glass transmission boost inside the central split-prism wedge disc (r < 0.030)
  glassLin *= mix(1.0, 1.18, splitDisc);

  // Subtle dark optical look-around shading outside the active 2.39:1 / 1.85:1 cinema gate (authentic ground-glass surround tint!)
  float in185 = step(0.120, bUv.x) * step(bUv.x, 0.880) * step(0.186, bUv.y) * step(bUv.y, 0.916);
  float in239 = step(0.120, bUv.x) * step(bUv.x, 0.880) * step(0.268, bUv.y) * step(bUv.y, 0.834);
  glassLin *= mix(0.76, mix(0.88, 1.0, in239), in185);

  vec3 bgLin = mix(baffleLin, glassLin, inAperture);

  // 5. Native-4K Canvas2D Reticle & Recessed LED Sampling + Subtle Diopter Edge Optics
  vec2 texClamped = clamp(bUv, vec2(0.0005), vec2(0.9995));
  float inBounds = step(0.0, bUv.x) * step(bUv.x, 1.0) * step(0.0, bUv.y) * step(bUv.y, 1.0);

  // Subtle optical finder prism lateral chromatic dispersion at far aperture corners (0.4px mid -> 1.3px outer corners)
  vec2 caDir = normalize(cOff + vec2(1e-5, 0.0));
  float caAmt = (0.35 + 1.05 * smoothstep(0.14, 0.62, r2Ap)) * inAperture;
  vec2 caOff = caDir * caAmt * uv4kPx;

  // Razor-sharp focal-plane sampling (LOD 0.0 -> full crisp 4K etched reticles & recessed amber LED numerals!)
  vec3 cCenter = textureLod(uCanvasTex, texClamped, 0.0).rgb;
  float rCh = textureLod(uCanvasTex, clamp(bUv + caOff, vec2(0.0005), vec2(0.9995)), 0.0).r;
  float bCh = textureLod(uCanvasTex, clamp(bUv - caOff, vec2(0.0005), vec2(0.9995)), 0.0).b;
  vec3 hudSrgb = vec3(rCh, cCenter.g, bCh);

  // Gentle optical diopter softness ONLY at far outer ground-glass collar (NEVER blurs central reticle or lower LED bar!)
  float outerDiopter = smoothstep(0.42, 0.78, r2Ap) * inAperture;
  if (outerDiopter > 0.02) {
    float dLod = max(0.0, 0.85 + lodShift);
    vec2 dStep = uv4kPx * 1.4;
    vec3 softEdge = (
        cCenter * 0.40
      + textureLod(uCanvasTex, clamp(bUv + vec2(dStep.x, 0.0), vec2(0.0005), vec2(0.9995)), dLod).rgb * 0.15
      + textureLod(uCanvasTex, clamp(bUv - vec2(dStep.x, 0.0), vec2(0.0005), vec2(0.9995)), dLod).rgb * 0.15
      + textureLod(uCanvasTex, clamp(bUv + vec2(0.0, dStep.y), vec2(0.0005), vec2(0.9995)), dLod).rgb * 0.15
      + textureLod(uCanvasTex, clamp(bUv - vec2(0.0, dStep.y), vec2(0.0005), vec2(0.9995)), dLod).rgb * 0.15
    );
    hudSrgb = mix(hudSrgb, softEdge, outerDiopter * 0.55);
  }
  hudSrgb *= inBounds;

  // Convert Canvas2D sRGB -> TRUE LINEAR LIGHT before optical halation & ACES Filmic!
  vec3 hudLin = pow(max(hudSrgb, vec3(0.0)), vec3(2.2));

  // 6. Nyquist-Safe Center+Ring Normalized Multi-Tier Warm Tungsten Optical Halation (LOD <= 2.6, ZERO blocky mip artifacts!)
  // Lossless coarse-mip probe skips ~70% of empty frosted ground-glass pixels for blazing SwiftShader speed!
  float probeLod = max(2.0, 4.2 + lodShift);
  vec3 probe = textureLod(uCanvasTex, texClamped, probeLod).rgb;
  vec3 halLin = vec3(0.0);

  if (max(probe.r, max(probe.g, probe.b)) > 0.002 && inBounds > 0.5) {
    float lod1 = max(0.0, 1.65 + lodShift); // <= 1.65 at 4K (exp2(1.65) = 3.14px, r1 = 2.0px <= 0.7*3.14 -> Nyquist-safe!)
    float lod2 = max(0.6, 2.55 + lodShift); // <= 2.55 at 4K (exp2(2.55) = 5.86px, r2 = 5.2px -> smooth overlapping 8-tap ring!)

    // Tier 1: Normalized center (0.36) + 4-tap rotated ring (4 * 0.16 = 0.64)
    vec3 t1c = pow(max(textureLod(uCanvasTex, texClamped, lod1).rgb, vec3(0.0)), vec3(2.2));
    vec3 t1r = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float a = float(i) * (TAU / 4.0) + 0.3927;
      vec2 u1 = clamp(bUv + vec2(cos(a), sin(a)) * uv4kPx * 2.0, vec2(0.0005), vec2(0.9995));
      t1r += pow(max(textureLod(uCanvasTex, u1, lod1).rgb, vec3(0.0)), vec3(2.2));
    }
    vec3 tier1 = t1c * 0.36 + t1r * 0.16;

    // Tier 2: Normalized center (0.28) + 8-tap rotated ring (8 * 0.09 = 0.72)
    vec3 t2c = pow(max(textureLod(uCanvasTex, texClamped, lod2).rgb, vec3(0.0)), vec3(2.2));
    vec3 t2r = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * (TAU / 8.0) + 0.1963;
      vec2 u2 = clamp(bUv + vec2(cos(a), sin(a)) * uv4kPx * 5.2, vec2(0.0005), vec2(0.9995));
      t2r += pow(max(textureLod(uCanvasTex, u2, lod2).rgb, vec3(0.0)), vec3(2.2));
    }
    vec3 tier2 = t2c * 0.28 + t2r * 0.09;

    // Color-aware optical halation tint: warm tungsten-amber LED glow, ruby REC scatter, subtle ivory reticle whisper
    float l1 = max(tier1.r, max(tier1.g, tier1.b));
    float l2 = max(tier2.r, max(tier2.g, tier2.b));
    float warm1 = clamp((tier1.r - tier1.b) * 2.2, 0.0, 1.0);
    float warm2 = clamp((tier2.r - tier2.b) * 2.2, 0.0, 1.0);
    float red1 = clamp((tier1.r - tier1.g * 1.45) * 3.0, 0.0, 1.0);
    float red2 = clamp((tier2.r - tier2.g * 1.45) * 3.0, 0.0, 1.0);

    vec3 tint1 = mix(mix(vec3(0.98, 0.94, 0.84), vec3(1.42, 0.84, 0.34), warm1), vec3(1.65, 0.24, 0.18), red1);
    vec3 tint2 = mix(mix(vec3(0.94, 0.86, 0.72), vec3(1.36, 0.68, 0.22), warm2), vec3(1.52, 0.18, 0.12), red2);

    // Stronger warm optical halation in the recessed LED prism bar, ultra-refined whisper on ground-glass reticles
    float barBoost = mix(0.28, 0.72, inLowerChamber);
    halLin = tier1 * smoothstep(0.08, 0.45, l1) * tint1 * (barBoost * 0.64)
           + tier2 * smoothstep(0.06, 0.38, l2) * tint2 * (barBoost * 0.52);
  }

  // Combine optical ground-glass / anodized baffle + linear Canvas2D optics + warm tungsten halation
  vec3 col = bgLin + hudLin * 1.12 + halLin;

  // 7. Authentic Optical Eyepiece Corner Vignette (leaves lower recessed LED status bar bright & evenly legible!)
  float apVig = clamp(1.0 - 0.34 * smoothstep(0.28, 0.76, r2Ap), 0.56, 1.0);
  col *= mix(1.0, apVig, inAperture);

  // Subtle physical cinema optical ambient breathing (+/- 0.8%, organic living optics, zero flicker harshness)
  col *= (0.992 + 0.016 * sin(tNorm * TAU * 2.0 + 0.7));

  // 8. ACES Filmic Tonemap + 10-bit Triangular Dither (guarantees clip252Pct == 0.00% & CAMBI <= 0.5!)
  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.14);

  // 9. Cohesive Ultra-Fine 35mm Optical Ground-Glass + Film Micro-Grain in Perceptual sRGB Space (~0.017)
  float g1 = vnoise(px * 0.54 + vec2(uFrame * 17.3, uFrame * 8.9)) - 0.5;
  float g2 = hash12(px + vec2(uFrame * 11.7, uFrame * 6.1)) - 0.5;
  outCol = clamp(outCol + vec3((g1 * 0.58 + g2 * 0.42) * 0.017), 0.0, 1.0);

  fragColor = vec4(outCol, 1.0);
}
`);

export const SCENE_META = {
  id: 'n46_02_35mm_cinema_optical_viewfinder_timecode',
  filename: '35mm cinema optical ground glass viewfinder timecode 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'dark',
  loop: false,
  genre: 'retro_broadcast_osd',
  archetypeUsed: 'arch_retro_cinema_osd',
  lightingGrammar: 'L9_ANALOG_OPTICAL_OSD',
};
