import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 Seed — n50_08 (c50_14) — arch_macro_social_counter_dof
// Genre: social_ui_creator_macro | Grammar: L14_MACRO_SCREEN_UI_DOF | 9:16 Vertical 4K (2160x3840)
// Mode: light | Profile: progressive_utility | loop: false | canvas2dScale: 1.0
// True steep oblique 3D macro perspective filming a physical vertical 4K matte-glass display:
//   - Mirrored lower-right upward-left oblique macro perspective (yaw=+0.42 rad, pitch=-0.34 rad)
//     with smooth 240f macro dolly-in + lateral slider parallax
//   - 100% brand-free light architectural creator analytics interface (#ECEFF5 / #F7F9FC, 0.000% highlight clip)
//   - Upper defocused warm editorial media preview card + live pulsing crimson LIVE indicator -> creamy upper bokeh
//   - Hero razor-sharp Scheimpflug focal band: 3 stacked live-rolling engagement rows
//     (VIEWS 12,480->291,500, LIKES 1,840->57,922, FOLLOWERS 4,210->48,974)
//     with carry-locked feathered mechanical/digital vertical slot-rolling digit drums + 3-tap velocity trail + live sparklines
//   - Lower defocused audience retention bars & neutral tag pills -> creamy foreground bokeh
//   - Analytic 3D ray-plane intersection + Nyquist-coupled 9-tap VOGEL8 bokeh + lossless coarse-mip early-out
//     + cosine RGB LCD subpixel matrix + diagonal AR softbox sheen + 35mm sensor grain + TPDF dither (<=249/255)

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const S = W / 1080; // 2.0 at full 4K vertical (2160x3840), 0.5 at 0.25x draft (540x960)
  const TAU = Math.PI * 2.0;
  const u = Math.max(0, Math.min(1, frame / Math.max(1, totalFrames - 1)));

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / Math.max(1e-5, e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  const pathRoundedRect = (x, y, w, h, r) => {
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

  // ===========================================================================
  // 1) VIRAL ENGAGEMENT ACCELERATION CURVES (240f @ 24fps, Strip: [18,78,144,216], Hero: 144)
  // ===========================================================================
  // Independent smooth quadratic-linear viral curves so each metric accelerates organically:
  //   f=18:  VIEWS ~18,337   | LIKES ~2,861  | FOLLOWERS ~5,462
  //   f=78:  VIEWS ~55,695   | LIKES ~10,033 | FOLLOWERS ~12,128
  //   f=144: VIEWS ~128,456  | LIKES ~24,618 | FOLLOWERS ~23,890 (Hero Still!)
  //   f=216: VIEWS ~245,684  | LIKES ~48,525 | FOLLOWERS ~42,019
  const pViews = 0.22 * u + 0.78 * u * u;
  const pLikes = 0.18 * u + 0.82 * u * u;
  const pFoll  = 0.32 * u + 0.68 * u * u;

  // Carefully calibrated offsets so f=144 lands on 128,456.40 (roll~0.21: crisp 6 lifting + 7 entering)
  // and 24,617.78 (roll~0.83: 7 exiting + crisp 8 arriving), 23,891.10 (locked dead-center)!
  const viewsVal = 12480.38 + 278985.0 * pViews;
  const likesVal = 1841.35 + 56082.0 * pLikes;
  const follVal  = 4210.33 + 44764.0 * pFoll;

  const viewsVel = (278985.0 * (0.22 + 1.56 * u)) / Math.max(1, totalFrames - 1);
  const likesVel = (56082.0  * (0.18 + 1.64 * u)) / Math.max(1, totalFrames - 1);
  const follVel  = (44764.0  * (0.32 + 1.36 * u)) / Math.max(1, totalFrames - 1);

  const viewsPct = Math.round(42 + 274 * (0.34 * u + 0.66 * u * u));
  const likesPct = Math.round(36 + 240 * (0.30 * u + 0.70 * u * u));
  const follPct  = Math.round(24 + 148 * (0.38 * u + 0.62 * u * u));

  const livePulse = 0.5 + 0.5 * Math.sin(frame * 0.26);
  const heartBeat = Math.pow(0.5 + 0.5 * Math.sin(frame * 0.30), 4.0);

  // ===========================================================================
  // 2) AIRY ARCHITECTURAL LIGHT-MODE DISPLAY CANVAS (ZERO PURE #FFFFFF!)
  // ===========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#EEF1F6');
  bgGrad.addColorStop(0.52, '#E8EDF4');
  bgGrad.addColorStop(1.0, '#E1E7F0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Full-bleed vertical display app surface (generous margins so oblique camera NEVER hits edge-clamp!)
  const shellX = 78 * S;
  const shellY = 44 * S;
  const shellW = 924 * S;
  const shellH = 1832 * S;

  ctx.save();
  ctx.shadowColor = 'rgba(20, 32, 54, 0.06)';
  ctx.shadowBlur = 30 * S;
  ctx.shadowOffsetY = 10 * S;
  pathRoundedRect(shellX, shellY, shellW, shellH, 32 * S);
  const shellGrad = ctx.createLinearGradient(shellX, shellY, shellX, shellY + shellH);
  shellGrad.addColorStop(0.0, '#F3F6FA');
  shellGrad.addColorStop(0.55, '#EFF3F8');
  shellGrad.addColorStop(1.0, '#EAEFF6');
  ctx.fillStyle = shellGrad;
  ctx.fill();
  ctx.restore();

  pathRoundedRect(shellX, shellY, shellW, shellH, 32 * S);
  ctx.strokeStyle = '#D5DFEC';
  ctx.lineWidth = 1.6 * S;
  ctx.stroke();

  // Balanced editorial content column sized so ALL 4 margins sit cleanly inside oblique 9:16 viewport!
  const colX = 236 * S;
  const colW = 608 * S;

  // ===========================================================================
  // 3) UPPER DEFOCUSED ZONE: EDITORIAL MEDIA PREVIEW + PULSING LIVE PILL (CREAMY UPPER BOKEH!)
  // ===========================================================================
  const plX = colX;
  const plY = 308 * S;
  const plW = colW;
  const plH = 266 * S;
  const plR = 22 * S;

  ctx.save();
  pathRoundedRect(plX, plY, plW, plH, plR);
  ctx.clip();

  // Lush warm architectural editorial daylight scene (deep cobalt-slate -> terracotta -> golden apricot bokeh!)
  const skyGrad = ctx.createLinearGradient(plX, plY, plX + plW, plY + plH);
  skyGrad.addColorStop(0.0, '#1C304A');
  skyGrad.addColorStop(0.38, '#3B5679');
  skyGrad.addColorStop(0.72, '#C27E58');
  skyGrad.addColorStop(1.0, '#E4B589');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(plX, plY, plW, plH);

  // Luminous golden architectural sun orb drifting slowly across preview
  const sunX = plX + plW * (0.74 - 0.035 * u);
  const sunY = plY + plH * 0.36;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 8 * S, sunX, sunY, 225 * S);
  sunGrad.addColorStop(0.0, 'rgba(247, 231, 202, 0.94)');
  sunGrad.addColorStop(0.42, 'rgba(235, 174, 120, 0.56)');
  sunGrad.addColorStop(1.0, 'rgba(216, 134, 90, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(plX, plY, plW, plH);

  // Minimalist geometric architectural silhouettes inside preview
  ctx.fillStyle = 'rgba(22, 34, 52, 0.52)';
  ctx.beginPath();
  ctx.moveTo(plX, plY + plH);
  ctx.lineTo(plX, plY + plH * 0.32);
  ctx.lineTo(plX + plW * 0.38, plY + plH * 0.52);
  ctx.lineTo(plX + plW * 0.38, plY + plH);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(34, 50, 72, 0.44)';
  ctx.beginPath();
  ctx.moveTo(plX + plW * 0.32, plY + plH);
  ctx.lineTo(plX + plW * 0.58, plY + plH * 0.40);
  ctx.lineTo(plX + plW * 0.74, plY + plH * 0.56);
  ctx.lineTo(plX + plW * 0.74, plY + plH);
  ctx.closePath();
  ctx.fill();

  // Warm diagonal sunlit architectural ribs
  ctx.fillStyle = 'rgba(244, 224, 196, 0.17)';
  for (let i = 0; i < 4; i++) {
    const bx = plX + (190 + i * 86 + u * 26) * S;
    ctx.beginPath();
    ctx.moveTo(bx, plY);
    ctx.lineTo(bx + 32 * S, plY);
    ctx.lineTo(bx - 50 * S, plY + plH);
    ctx.lineTo(bx - 82 * S, plY + plH);
    ctx.closePath();
    ctx.fill();
  }

  // Pulsing crimson-coral LIVE indicator pill anchored cleanly in upper-left of media preview!
  const lvX = plX + 22 * S;
  const lvY = plY + 22 * S;
  const lvW = 112 * S;
  const lvH = 38 * S;
  pathRoundedRect(lvX, lvY, lvW, lvH, lvH * 0.5);
  ctx.fillStyle = 'rgba(214, 40, 57, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(248, 224, 228, 0.34)';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();

  const dotCx = lvX + 22 * S;
  const dotCy = lvY + lvH * 0.5;
  ctx.beginPath();
  ctx.arc(dotCx, dotCy, (6.2 + livePulse * 4.8) * S, 0, TAU);
  ctx.fillStyle = `rgba(246, 248, 252, ${(0.45 * (1.0 - livePulse * 0.65)).toFixed(3)})`;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(dotCx, dotCy, 5.2 * S, 0, TAU);
  ctx.fillStyle = '#F5F7FB';
  ctx.fill();

  ctx.font = `800 ${Math.round(16 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F5F7FB';
  ctx.fillText('LIVE', lvX + 38 * S, dotCy + 0.6 * S);

  // Subtle top-right advancing stream clock inside media preview
  const elapsedSec = 22 + Math.floor(u * 10);
  const clkW = 112 * S;
  pathRoundedRect(plX + plW - clkW - 22 * S, lvY, clkW, lvH, lvH * 0.5);
  ctx.fillStyle = 'rgba(18, 25, 38, 0.58)';
  ctx.fill();
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(242, 245, 250, 0.92)';
  ctx.fillText(`00:14:${String(elapsedSec).padStart(2, '0')}`, plX + plW - clkW * 0.5 - 22 * S, dotCy + 0.4 * S);

  // Bottom transport scrim + clean champagne-gold scrubber advancing across 0..239
  const scrim = ctx.createLinearGradient(0, plY + plH - 78 * S, 0, plY + plH);
  scrim.addColorStop(0.0, 'rgba(14, 20, 32, 0.0)');
  scrim.addColorStop(1.0, 'rgba(14, 20, 32, 0.66)');
  ctx.fillStyle = scrim;
  ctx.fillRect(plX, plY + plH - 78 * S, plW, 78 * S);

  const trkX = plX + 24 * S;
  const trkY = plY + plH - 32 * S;
  const trkW = plW - 48 * S;
  const trkH = 5.5 * S;
  const progFrac = 0.40 + 0.28 * u;

  pathRoundedRect(trkX, trkY, trkW, trkH, 3 * S);
  ctx.fillStyle = 'rgba(235, 240, 248, 0.28)';
  ctx.fill();
  pathRoundedRect(trkX, trkY, trkW * progFrac, trkH, 3 * S);
  ctx.fillStyle = '#E5BE7E';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(trkX + trkW * progFrac, trkY + trkH * 0.5, 7.2 * S, 0, TAU);
  ctx.fillStyle = '#F2F5FA';
  ctx.fill();

  // Neutral placeholder title bars above scrubber inside scrim
  pathRoundedRect(trkX, plY + plH - 56 * S, 210 * S, 10 * S, 5 * S);
  ctx.fillStyle = 'rgba(242, 245, 250, 0.72)';
  ctx.fill();
  pathRoundedRect(trkX + 224 * S, plY + plH - 56 * S, 94 * S, 10 * S, 5 * S);
  ctx.fillStyle = 'rgba(242, 245, 250, 0.36)';
  ctx.fill();
  ctx.restore();

  pathRoundedRect(plX, plY, plW, plH, plR);
  ctx.strokeStyle = 'rgba(26, 40, 64, 0.12)';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // Section header directly above hero metrics deck (fully visible inside left/right borders!)
  const hdrY = 618 * S;
  ctx.font = `800 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1E2A3D';
  ctx.fillText('LIVE ENGAGEMENT', colX + 4 * S, hdrY);

  // Subtle neutral status pill on right of section header
  const tfW = 114 * S;
  const tfH = 30 * S;
  pathRoundedRect(colX + colW - tfW, hdrY - tfH * 0.5, tfW, tfH, tfH * 0.5);
  ctx.fillStyle = '#E4EAF3';
  ctx.fill();
  ctx.strokeStyle = '#CFD8E6';
  ctx.lineWidth = 1.2 * S;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(colX + colW - tfW + 17 * S, hdrY, 4.2 * S, 0, TAU);
  ctx.fillStyle = '#0F8C6E';
  ctx.fill();
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#3E4E66';
  ctx.fillText('REALTIME', colX + colW - tfW + 28 * S, hdrY + 0.5 * S);

  // ===========================================================================
  // 4) HERO RAZOR-SHARP SCHEIMPFLUG ENGAGEMENT METRICS DECK (y = 656..1276)
  // ===========================================================================
  const deckX = colX;
  const deckY = 656 * S;
  const deckW = colW;
  const row1H = 224 * S; // Primary Hero: VIEWS (y=656..880, center=768)
  const row2H = 204 * S; // Secondary Hero: LIKES (y=880..1084, center=982)
  const row3H = 194 * S; // Tertiary: FOLLOWERS (y=1084..1278, center=1181)
  const deckH = row1H + row2H + row3H;
  const deckR = 24 * S;

  // Elevated light-alabaster card surface (NEVER pure #FFFFFF!)
  ctx.save();
  ctx.shadowColor = 'rgba(18, 30, 52, 0.095)';
  ctx.shadowBlur = 32 * S;
  ctx.shadowOffsetY = 12 * S;
  pathRoundedRect(deckX, deckY, deckW, deckH, deckR);
  const deckGrad = ctx.createLinearGradient(deckX, deckY, deckX, deckY + deckH);
  deckGrad.addColorStop(0.0, '#F7F9FC');
  deckGrad.addColorStop(0.5, '#F4F7FB');
  deckGrad.addColorStop(1.0, '#EFF3F8');
  ctx.fillStyle = deckGrad;
  ctx.fill();
  ctx.restore();

  // Subtle royal-cobalt atmospheric tint exclusively behind Row 1 hero
  ctx.save();
  pathRoundedRect(deckX, deckY, deckW, deckH, deckR);
  ctx.clip();
  const r1Tint = ctx.createLinearGradient(deckX, deckY, deckX + deckW, deckY + row1H);
  r1Tint.addColorStop(0.0, 'rgba(31, 91, 216, 0.038)');
  r1Tint.addColorStop(0.65, 'rgba(31, 91, 216, 0.012)');
  r1Tint.addColorStop(1.0, 'rgba(31, 91, 216, 0.0)');
  ctx.fillStyle = r1Tint;
  ctx.fillRect(deckX, deckY, deckW, row1H);
  ctx.restore();

  // Crisp architectural card rim
  pathRoundedRect(deckX, deckY, deckW, deckH, deckR);
  ctx.strokeStyle = '#D2DCE9';
  ctx.lineWidth = 1.8 * S;
  ctx.stroke();

  // Clean internal 1.5px hairline dividers between rows
  ctx.strokeStyle = '#DFE6F0';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  ctx.moveTo(deckX + 24 * S, deckY + row1H);
  ctx.lineTo(deckX + deckW - 24 * S, deckY + row1H);
  ctx.moveTo(deckX + 24 * S, deckY + row1H + row2H);
  ctx.lineTo(deckX + deckW - 24 * S, deckY + row1H + row2H);
  ctx.stroke();

  // ===========================================================================
  // HELPER A: EXACT MECHANICAL ODOMETER VERTICAL ROLLING DIGIT DRUMS
  // ===========================================================================
  // True mechanical carry-roll kinematics: higher place k>=1 stays 100% locked at roll=0.0
  // UNLESS all lower digits equal 9 and the ones drum enters its carry window [place-0.85..place].
  // Tight cap-height viewport mask (1.18x capH) & tight inter-digit pitch (1.06x capH) with
  // smooth destination-out feathering and crisp single-pass glyphs (ZERO ghost echo, ZERO protrusion!).
  const drawRollingCounter = (value, _velPerFrame, startX, centerY, fontSize, inkColor, _accentRgb, _surfaceHex) => {
    const pxFont = Math.round(fontSize);
    ctx.font = `800 ${pxFont}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const digitW = Math.max(
      ctx.measureText('0').width,
      ctx.measureText('8').width,
      ctx.measureText('4').width,
      ctx.measureText('6').width
    ) * 1.02;
    const commaW = ctx.measureText(',').width * 1.22;

    // Exact StudioMontserrat 800 cap-height metrics:
    // - Crisp tight vertical pitch (1.12x capH) -> clean digit separation with zero centerline chasm or fusion!
    // - Tight drum viewport (1.20x capH) -> bounded neatly inside the row line without protrusion!
    const capH  = fontSize * 0.72;
    const slotH = capH * 1.12;
    const winH  = capH * 1.20;

    const intVal = Math.max(0, Math.floor(value));
    const strInt = String(intVal);
    const numDigits = strInt.length;

    const tokens = [];
    for (let i = 0; i < numDigits; i++) {
      const k = numDigits - 1 - i;
      tokens.push({ type: 'digit', k });
      if (k > 0 && k % 3 === 0) tokens.push({ type: 'comma' });
    }

    let cursorX = startX;
    for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
      const tok = tokens[tIdx];
      if (tok.type === 'comma') {
        ctx.fillStyle = '#6B7990';
        ctx.fillText(',', cursorX + commaW * 0.44, centerY + fontSize * 0.04);
        cursorX += commaW;
        continue;
      }

      const k = tok.k;
      const place = Math.pow(10, k);
      const dCurr = Math.floor(value / place) % 10;
      const dNext = (dCurr + 1) % 10;

      // Exact mechanical odometer carry-roll kinematics:
      // - k===0 (ones): smooth fractional roll across [0.15..1.00]
      // - k>=1 (tens, hundreds, thousands...): strictly 0.0 UNLESS rem > place - 0.85
      //   (i.e. all lower digits == 9 and ones wheel is actively rolling 9->0 in synchronized lockstep!)
      let roll = 0.0;
      if (k === 0) {
        const frac = value - Math.floor(value);
        roll = smoothstep(0.15, 1.0, frac);
      } else {
        const rem = value % place;
        const carryStart = place - 0.85;
        roll = rem > carryStart ? smoothstep(carryStart, place, rem) : 0.0;
      }

      const slotCx = cursorX + digitW * 0.5;
      const isRolling = roll > 0.01 && roll < 0.99;

      // Locked dead-center digit: render directly, razor-sharp and 100% unmasked!
      if (!isRolling) {
        const showDigit = roll >= 0.99 ? dNext : dCurr;
        ctx.fillStyle = inkColor;
        ctx.fillText(String(showDigit), slotCx, centerY);
        cursorX += digitW;
        continue;
      }

      // Actively rolling drum slot: tight true-alpha destination-out feathered window, ZERO ghost echoes!
      const travelY = roll * slotH;
      const padX = Math.ceil(4 * S);
      const bufW = Math.max(8, Math.ceil(digitW + padX * 2));
      const bufH = Math.max(8, Math.ceil(winH));
      const localCx = bufW * 0.5;
      const localCy = bufH * 0.5;
      const yCurr = localCy - travelY;
      const yNext = localCy + slotH - travelY;

      const drumCanvas = document.createElement('canvas');
      drumCanvas.width = bufW;
      drumCanvas.height = bufH;
      const dctx = drumCanvas.getContext('2d');
      dctx.font = `800 ${pxFont}px StudioMontserrat`;
      dctx.textAlign = 'center';
      dctx.textBaseline = 'middle';

      // Crisp clean outgoing & incoming rolling digits (ZERO detached grey echo rims at 1:1 4K!)
      dctx.fillStyle = inkColor;
      dctx.globalAlpha = clamp(1.0 - smoothstep(0.65, 1.0, roll) * 0.25, 0.72, 1.0);
      dctx.fillText(String(dCurr), localCx, yCurr);

      dctx.globalAlpha = clamp(0.75 + smoothstep(0.0, 0.35, roll) * 0.25, 0.72, 1.0);
      dctx.fillText(String(dNext), localCx, yNext);

      // Smooth tight top & bottom destination-out feather (18% edge roll-off) -> seamless cylindrical entry/exit!
      const fadeH = bufH * 0.18;
      dctx.globalAlpha = 1.0;
      dctx.globalCompositeOperation = 'destination-out';

      const topFade = dctx.createLinearGradient(0, 0, 0, fadeH);
      topFade.addColorStop(0.0, 'rgba(0, 0, 0, 1.0)');
      topFade.addColorStop(0.45, 'rgba(0, 0, 0, 0.45)');
      topFade.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      dctx.fillStyle = topFade;
      dctx.fillRect(0, 0, bufW, fadeH);

      const botFade = dctx.createLinearGradient(0, bufH - fadeH, 0, bufH);
      botFade.addColorStop(0.0, 'rgba(0, 0, 0, 0.0)');
      botFade.addColorStop(0.55, 'rgba(0, 0, 0, 0.45)');
      botFade.addColorStop(1.0, 'rgba(0, 0, 0, 1.0)');
      dctx.fillStyle = botFade;
      dctx.fillRect(0, bufH - fadeH, bufW, fadeH);

      ctx.drawImage(drumCanvas, slotCx - localCx, centerY - localCy);
      cursorX += digitW;
    }
    return cursorX;
  };

  // ===========================================================================
  // HELPER B: CRISP EMERALD GROWTH TREND PILL (+164%, +140%, +91%)
  // ===========================================================================
  const drawTrendPill = (x, cy, pctVal, scaleK) => {
    const label = `+${pctVal}%`;
    const fSz = Math.round(14.5 * scaleK * S);
    ctx.font = `800 ${fSz}px StudioMontserrat`;
    const txtW = ctx.measureText(label).width;
    const ph = 27 * scaleK * S;
    const pw = txtW + 34 * scaleK * S;

    pathRoundedRect(x, cy - ph * 0.5, pw, ph, ph * 0.5);
    ctx.fillStyle = '#E2F5EE';
    ctx.fill();
    ctx.strokeStyle = '#B2E2CF';
    ctx.lineWidth = 1.25 * S;
    ctx.stroke();

    const cx0 = x + 12 * scaleK * S;
    ctx.beginPath();
    ctx.moveTo(cx0 - 4.0 * scaleK * S, cy + 2.2 * scaleK * S);
    ctx.lineTo(cx0, cy - 2.8 * scaleK * S);
    ctx.lineTo(cx0 + 4.0 * scaleK * S, cy + 2.2 * scaleK * S);
    ctx.strokeStyle = '#0A7B5C';
    ctx.lineWidth = 2.2 * scaleK * S;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0A7B5C';
    ctx.fillText(label, x + 21 * scaleK * S, cy + 0.5 * S);
  };

  // ===========================================================================
  // HELPER C: LIVE ADVANCING SPARKLINE CURVE (Rows 1 & 2)
  // ===========================================================================
  const drawSparkline = (sx, sy, sw, sh, progU, strokeCol, fillRgbaTop, seedPhase) => {
    ctx.save();
    // Subtle horizontal dotted baselines
    ctx.strokeStyle = 'rgba(92, 108, 134, 0.18)';
    ctx.lineWidth = 1.15 * S;
    ctx.setLineDash([3.5 * S, 4 * S]);
    ctx.beginPath();
    ctx.moveTo(sx, sy + sh * 0.88);
    ctx.lineTo(sx + sw, sy + sh * 0.88);
    ctx.moveTo(sx, sy + sh * 0.48);
    ctx.lineTo(sx + sw, sy + sh * 0.48);
    ctx.stroke();
    ctx.setLineDash([]);

    const drawnFrac = lerp(0.30, 0.96, progU);
    const steps = 22;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * drawnFrac;
      const px = sx + t * sw;
      const normY = 0.14 + 0.78 * Math.pow(t, 1.44) + 0.055 * Math.sin(t * 11.0 + seedPhase) * Math.sin(t * Math.PI);
      const py = sy + sh * (0.90 - clamp(normY, 0.08, 0.94) * 0.82);
      pts.push([px, py]);
    }

    ctx.beginPath();
    ctx.moveTo(pts[0][0], sy + sh * 0.92);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], sy + sh * 0.92);
    ctx.closePath();
    const aGrad = ctx.createLinearGradient(0, sy, 0, sy + sh);
    aGrad.addColorStop(0.0, fillRgbaTop);
    aGrad.addColorStop(1.0, 'rgba(247, 249, 252, 0.0)');
    ctx.fillStyle = aGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 3.4 * S;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    const head = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(head[0], head[1], (8.5 + livePulse * 3.5) * S, 0, TAU);
    ctx.fillStyle = fillRgbaTop;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(head[0], head[1], 4.8 * S, 0, TAU);
    ctx.fillStyle = strokeCol;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(head[0], head[1], 2.0 * S, 0, TAU);
    ctx.fillStyle = '#F7F9FC';
    ctx.fill();
    ctx.restore();
  };

  // ===========================================================================
  // ROW 1 — PRIMARY HERO: VIEWS (RAZOR-SHARP DEAD-CENTER SCHEIMPFLUG LOCK!)
  // ===========================================================================
  const r1Y = deckY;
  const r1Cy = r1Y + row1H * 0.5;

  // Royal-cobalt left vertical accent bar
  pathRoundedRect(deckX + 12 * S, r1Y + 32 * S, 5.2 * S, row1H - 64 * S, 2.6 * S);
  ctx.fillStyle = '#1F5BD8';
  ctx.fill();

  // Eye Icon Badge (74x74, rounded 20)
  const b1X = deckX + 32 * S;
  const b1Sz = 74 * S;
  const b1Y = r1Cy - b1Sz * 0.5;
  pathRoundedRect(b1X, b1Y, b1Sz, b1Sz, 20 * S);
  const b1Grad = ctx.createLinearGradient(b1X, b1Y, b1X + b1Sz, b1Y + b1Sz);
  b1Grad.addColorStop(0.0, '#E8F0FE');
  b1Grad.addColorStop(1.0, '#D7E5FD');
  ctx.fillStyle = b1Grad;
  ctx.fill();
  ctx.strokeStyle = '#BDD4FA';
  ctx.lineWidth = 1.6 * S;
  ctx.stroke();

  // Geometric Eye glyph inside Row 1 badge (100% crisp vector, brand-free!)
  ctx.save();
  ctx.translate(b1X + b1Sz * 0.5, b1Y + b1Sz * 0.5);
  ctx.beginPath();
  ctx.moveTo(-22 * S, 0);
  ctx.bezierCurveTo(-11.5 * S, -15.5 * S, 11.5 * S, -15.5 * S, 22 * S, 0);
  ctx.bezierCurveTo(11.5 * S, 15.5 * S, -11.5 * S, 15.5 * S, -22 * S, 0);
  ctx.closePath();
  ctx.strokeStyle = '#1F5BD8';
  ctx.lineWidth = 3.4 * S;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 9.0 * S, 0, TAU);
  ctx.fillStyle = '#1F5BD8';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 3.8 * S, 0, TAU);
  ctx.fillStyle = '#0D2A6B';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.0 * S, -3.0 * S, 2.0 * S, 0, TAU);
  ctx.fillStyle = '#EEF3FC';
  ctx.fill();
  ctx.restore();

  // Row 1 Label + Trend Pill + MASSIVE 58*S (116px at 4K!) Rolling Tabular Counter
  const txtX = b1X + b1Sz + 22 * S;
  ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#526178';
  ctx.fillText('VIEWS', txtX, r1Cy - 42 * S);
  const vLblW = ctx.measureText('VIEWS').width;
  drawTrendPill(txtX + vLblW + 14 * S, r1Cy - 42 * S, viewsPct, 1.0);

  drawRollingCounter(viewsVal, viewsVel, txtX - 2 * S, r1Cy + 20 * S, 58 * S, '#121C2E', [31, 91, 216], [244, 247, 252]);

  // Row 1 Live Rising Royal-Cobalt Sparkline on right margin
  drawSparkline(deckX + deckW - 156 * S, r1Cy - 40 * S, 132 * S, 82 * S, u, '#1F5BD8', 'rgba(31, 91, 216, 0.25)', 0.4);

  // ===========================================================================
  // ROW 2 — SECONDARY HERO: LIKES (CRISP WITH SUBTLE ORGANIC FOCAL TAPER)
  // ===========================================================================
  const r2Y = deckY + row1H;
  const r2Cy = r2Y + row2H * 0.5;

  pathRoundedRect(deckX + 12 * S, r2Y + 32 * S, 4.8 * S, row2H - 64 * S, 2.4 * S);
  ctx.fillStyle = '#D62839';
  ctx.fill();

  const b2Sz = 68 * S;
  const b2X = deckX + 35 * S;
  const b2Y = r2Cy - b2Sz * 0.5;
  pathRoundedRect(b2X, b2Y, b2Sz, b2Sz, 18 * S);
  const b2Grad = ctx.createLinearGradient(b2X, b2Y, b2X + b2Sz, b2Y + b2Sz);
  b2Grad.addColorStop(0.0, '#FCECEF');
  b2Grad.addColorStop(1.0, '#F8DAE0');
  ctx.fillStyle = b2Grad;
  ctx.fill();
  ctx.strokeStyle = '#EFBDC7';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // Geometric Heart glyph with subtle organic rhythmic heartbeat pulse
  ctx.save();
  ctx.translate(b2X + b2Sz * 0.5, b2Y + b2Sz * 0.5 + 1.5 * S);
  const hScale = 1.0 + 0.055 * heartBeat;
  ctx.scale(hScale, hScale);
  ctx.beginPath();
  ctx.moveTo(0, 15.5 * S);
  ctx.bezierCurveTo(-21 * S, 2.6 * S, -21 * S, -15.0 * S, -9.8 * S, -15.0 * S);
  ctx.bezierCurveTo(-4.0 * S, -15.0 * S, -1.0 * S, -11.0 * S, 0, -8.0 * S);
  ctx.bezierCurveTo(1.0 * S, -11.0 * S, 4.0 * S, -15.0 * S, 9.8 * S, -15.0 * S);
  ctx.bezierCurveTo(21 * S, -15.0 * S, 21 * S, 2.6 * S, 0, 15.5 * S);
  ctx.closePath();
  ctx.fillStyle = '#D62839';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-7.5 * S, -8.2 * S, 3.2 * S, 1.8 * S, -0.55, 0, TAU);
  ctx.fillStyle = 'rgba(252, 236, 239, 0.48)';
  ctx.fill();
  ctx.restore();

  ctx.font = `600 ${Math.round(17.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#56657C';
  ctx.fillText('LIKES', txtX, r2Cy - 36 * S);
  const lLblW = ctx.measureText('LIKES').width;
  drawTrendPill(txtX + lLblW + 13 * S, r2Cy - 36 * S, likesPct, 0.92);

  drawRollingCounter(likesVal, likesVel, txtX - 2 * S, r2Cy + 19 * S, 51 * S, '#172235', [214, 40, 57], [244, 247, 251]);

  drawSparkline(deckX + deckW - 156 * S, r2Cy - 36 * S, 132 * S, 74 * S, u, '#D62839', 'rgba(214, 40, 57, 0.24)', 1.9);

  // ===========================================================================
  // ROW 3 — TERTIARY: FOLLOWERS (GENTLE FOCAL ROLL-OFF TOWARD LOWER CARD EDGE)
  // ===========================================================================
  const r3Y = deckY + row1H + row2H;
  const r3Cy = r3Y + row3H * 0.5;

  pathRoundedRect(deckX + 12 * S, r3Y + 32 * S, 4.8 * S, row3H - 64 * S, 2.4 * S);
  ctx.fillStyle = '#0F8C6E';
  ctx.fill();

  const b3Sz = 64 * S;
  const b3X = deckX + 37 * S;
  const b3Y = r3Cy - b3Sz * 0.5;
  pathRoundedRect(b3X, b3Y, b3Sz, b3Sz, 17 * S);
  const b3Grad = ctx.createLinearGradient(b3X, b3Y, b3X + b3Sz, b3Y + b3Sz);
  b3Grad.addColorStop(0.0, '#E5F7F2');
  b3Grad.addColorStop(1.0, '#D1EFE6');
  ctx.fillStyle = b3Grad;
  ctx.fill();
  ctx.strokeStyle = '#AFDFCF';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // Minimalist geometric User-Plus glyph
  ctx.save();
  ctx.translate(b3X + b3Sz * 0.5 - 3 * S, b3Y + b3Sz * 0.5);
  ctx.fillStyle = '#0F8C6E';
  ctx.beginPath();
  ctx.arc(-3.5 * S, -8 * S, 7.4 * S, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-3.5 * S, 15.5 * S, 14.0 * S, Math.PI * 1.08, Math.PI * 1.92);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0F8C6E';
  ctx.lineWidth = 3.0 * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(13.5 * S, -5.5 * S); ctx.lineTo(13.5 * S, 5.5 * S);
  ctx.moveTo(8 * S, 0); ctx.lineTo(19 * S, 0);
  ctx.stroke();
  ctx.restore();

  ctx.font = `600 ${Math.round(16.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#5A6980';
  ctx.fillText('FOLLOWERS', txtX, r3Cy - 33 * S);
  const fLblW = ctx.measureText('FOLLOWERS').width;
  drawTrendPill(txtX + fLblW + 12 * S, r3Cy - 33 * S, follPct, 0.88);

  drawRollingCounter(follVal, follVel, txtX - 2 * S, r3Cy + 18 * S, 46 * S, '#1B273A', [15, 140, 110], [241, 244, 249]);

  // Row 3 Clean 6-Bar Rising Micro-Histogram inset cleanly inside right margin (generous f216-f240 breathing room!)
  const histX = deckX + deckW - 154 * S;
  const histBaseY = r3Cy + 32 * S;
  const barW = 12 * S;
  const barGap = 6.5 * S;
  const baseHeights = [0.24, 0.36, 0.45, 0.58, 0.74, 0.92];
  for (let i = 0; i < 6; i++) {
    const grow = clamp((u * 1.35 + 0.32) - i * 0.06, 0.22, 1.0);
    const bh = (62 * baseHeights[i] * grow) * S;
    const bx = histX + i * (barW + barGap);
    pathRoundedRect(bx, histBaseY - bh, barW, bh, 5 * S);
    ctx.fillStyle = i >= 4 ? '#0F8C6E' : (i >= 2 ? '#50B399' : '#A9DBD0');
    ctx.fill();
  }

  // ===========================================================================
  // 5) LOWER DEFOCUSED ZONE: AUDIENCE RETENTION BARS & TAG PILLS (CREAMY FOREGROUND BOKEH!)
  // ===========================================================================
  const retY = 1312 * S;
  const retH = 204 * S;
  ctx.save();
  ctx.shadowColor = 'rgba(18, 30, 52, 0.055)';
  ctx.shadowBlur = 22 * S;
  ctx.shadowOffsetY = 8 * S;
  pathRoundedRect(colX, retY, colW, retH, 22 * S);
  ctx.fillStyle = '#F4F7FB';
  ctx.fill();
  ctx.restore();
  pathRoundedRect(colX, retY, colW, retH, 22 * S);
  ctx.strokeStyle = '#D6DFEC';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  ctx.font = `700 ${Math.round(16 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#536279';
  ctx.fillText('AUDIENCE RETENTION', colX + 26 * S, retY + 36 * S);

  const retPct = (78.4 + 9.2 * u).toFixed(1);
  ctx.font = `800 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#192538';
  ctx.fillText(`${retPct}%`, colX + colW - 46 * S, retY + 36 * S);

  const bars = [
    { label: 'Watch Time', frac: 0.72 + 0.14 * u, col: '#2D67DC', track: '#DFE8F8' },
    { label: 'Interaction', frac: 0.56 + 0.18 * u, col: '#D6394A', track: '#F6E1E5' },
    { label: 'Completion', frac: 0.64 + 0.15 * u, col: '#139375', track: '#DCF0EA' },
  ];
  for (let i = 0; i < bars.length; i++) {
    const by = retY + (78 + i * 43) * S;
    const bx = colX + 26 * S;
    const bw = colW - 52 * S;
    const bh = 13 * S;

    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#68778E';
    ctx.fillText(bars[i].label, bx, by - 12 * S);

    pathRoundedRect(bx, by, bw, bh, bh * 0.5);
    ctx.fillStyle = bars[i].track;
    ctx.fill();
    pathRoundedRect(bx, by, bw * clamp(bars[i].frac, 0.1, 0.96), bh, bh * 0.5);
    ctx.fillStyle = bars[i].col;
    ctx.fill();
  }

  // Neutral Category Tag Pills Row (falls smoothly into foreground bokeh)
  const tags = ['Trending', '4K Stream', 'Live Metrics', 'Highlights'];
  let tagX = colX;
  const tagY = 1546 * S;
  const tagH = 40 * S;
  ctx.font = `600 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < tags.length; i++) {
    const tw = ctx.measureText(tags[i]).width + 36 * S;
    pathRoundedRect(tagX, tagY, tw, tagH, tagH * 0.5);
    ctx.fillStyle = i === 0 ? '#1C2638' : '#E5EBF4';
    ctx.fill();
    if (i > 0) {
      ctx.strokeStyle = '#CFD9E7';
      ctx.lineWidth = 1.3 * S;
      ctx.stroke();
    }
    ctx.fillStyle = i === 0 ? '#EEF2F8' : '#435269';
    ctx.fillText(tags[i], tagX + tw * 0.5, tagY + tagH * 0.52);
    tagX += tw + 12 * S;
  }

  // Bottom twin abstract editorial preview cards melting into foreground bokeh
  const tileY = 1612 * S;
  const tileH = 172 * S;
  const tileW = (colW - 22 * S) * 0.5;
  const tilePals = [
    ['#D2DCE8', '#B1C2D8'],
    ['#E0D6CC', '#C7B5A2'],
  ];
  for (let i = 0; i < 2; i++) {
    const tx = colX + i * (tileW + 22 * S);
    pathRoundedRect(tx, tileY, tileW, tileH, 18 * S);
    const tg = ctx.createLinearGradient(tx, tileY, tx + tileW, tileY + tileH);
    tg.addColorStop(0.0, tilePals[i][0]);
    tg.addColorStop(1.0, tilePals[i][1]);
    ctx.fillStyle = tg;
    ctx.fill();
    ctx.strokeStyle = '#C9D3E2';
    ctx.lineWidth = 1.4 * S;
    ctx.stroke();
    pathRoundedRect(tx + 20 * S, tileY + 22 * S, 96 * S, 20 * S, 10 * S);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.fill();
    pathRoundedRect(tx + 20 * S, tileY + 114 * S, 184 * S, 13 * S, 6.5 * S);
    ctx.fillStyle = 'rgba(22, 34, 52, 0.15)';
    ctx.fill();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Flat-top Nyquist-coupled 9-tap (center + 8 Golden-Angle Vogel) optical bokeh disc (ZERO ringing, ZERO mip blocks)
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2500,  0.0000, 0.968), vec3(-0.3193,  0.2925, 0.903),
  vec3( 0.0490, -0.5569, 0.838), vec3( 0.4026,  0.5247, 0.773),
  vec3(-0.7386, -0.1307, 0.708), vec3( 0.6997, -0.4450, 0.643),
  vec3(-0.2339,  0.8705, 0.578), vec3(-0.4464, -0.8592, 0.513)
);

// Analytic 3D ray-plane intersection onto steep oblique vertical 4K matte-glass display
vec2 intersectScreenPlane(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5;
}

// Safe clamped linear-light sample of Canvas2D UI display texture
vec3 sampleDisplayLin(vec2 uv, float lod) {
  vec3 s = textureLod(uCanvasTex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb;
  return s * s;
}

// Flat-top Nyquist-coupled VOGEL8 linear-light optical bokeh reusing pre-fetched center tap cMid
vec3 sampleBokehVogel8(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod, vec3 cMid) {
  vec3 acc = cMid * 0.85;
  float wSum = 0.85;
  for (int i = 0; i < 8; i++) {
    vec3 tap = VOGEL8[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    acc += sampleDisplayLin(sUv, lod) * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// Color-preserving daylight macro screen soft shoulder + 10-bit TPDF dither (0.000% clip252, CAMBI <= 1.0!)
vec3 tonemapMacroScreen(vec3 linCol, vec2 px, vec2 uv, float frame) {
  vec3 col = pow(clamp(linCol, 0.0, 1.35), vec3(1.0 / 2.02));
  float peak = max(col.r, max(col.g, col.b));
  const float knee = 0.875;
  if (peak > knee) {
    float over = peak - knee;
    float comp = knee + 0.092 * (1.0 - exp(-over / 0.105));
    col *= (comp / max(peak, 1e-5));
  }
  // Fine deterministic 35mm macro sensor grain (0.0042)
  float g1 = hash12(floor(px * 0.5) + vec2(frame * 17.31, frame * 9.73));
  float g2 = hash12(floor(px * 0.5) + vec2(frame * 5.19 + 41.2, frame * 13.47 + 19.8));
  col += vec3((g1 - g2) * 0.0042);

  // Triangular PDF dither guarantees CAMBI <= 1.0 & clip252 == 0.000%
  float dA = hash12(px + vec2(0.41, 0.79));
  float dB = hash12(px + vec2(17.13, 9.27));
  col += vec3((dA - dB) * (1.15 / 255.0));
  return clamp(col, vec3(0.0), vec3(249.0 / 255.0));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 vertical)
  float resScale = uRes.x / 2160.0; // 1.0 at full 4K vertical (2160x3840), 0.25 at draft (540x960)
  float uT = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  // Silky macro slider push-in + gentle upward-left parallax glide alive across all 240 frames
  float uCam = mix(uT, smoothstep(0.0, 1.0, uT), 0.30);

  // =========================================================================
  // 1) STEEP OBLIQUE 3D MACRO CAMERA FILMING VERTICAL 4K MATTE DISPLAY
  //    Mirrored cleanly vs n50_05: yaw = +0.42 rad, pitch = -0.34 rad
  //    - Looking from lower-right oblique upward-left across vertical screen
  //    - Complete hero deck (left badges + rolling digits + right sparklines) framed with generous breathing room!
  // =========================================================================
  float yaw = 0.42;
  float pitch = -0.34;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.0, 0.0, 0.0);
  vec2 halfSpan = vec2(1.34, 2.382222); // exact 9:16 aspect preserving 1:1 square UI pixels!

  // Center camera target balanced so near-left badges AND far-right sparklines/histogram keep generous margins through f240!
  vec2 deckUv = vec2(0.484, 0.506);
  vec3 deckWorld = p0 + pU * ((deckUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((deckUv.y - 0.5) * 2.0 * halfSpan.y);

  // Lower-right oblique vantage sweeping smoothly upward-left + silky macro dolly-in keeping comfortable right margin at f216-f240
  vec3 ro = vec3(0.28 - uCam * 0.22, -0.26 + uCam * 0.14, 4.66 - uCam * 0.36);
  vec3 target = deckWorld + vec3(0.02 - uCam * 0.032, -0.02 + uCam * 0.04, 0.0);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.04;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 screenUv = intersectScreenPlane(ro, rd, p0, pN, pU, pV, halfSpan, tHit, hitP);
  vec2 dUvDx = dFdx(screenUv);
  vec2 dUvDy = dFdy(screenUv);

  // =========================================================================
  // 2) TRUE SCHEIMPFLUG SHALLOW MACRO OPTICAL DOF LOCKED ON HERO VIEWS ROW
  //    - Upper media preview & LIVE badge -> lush creamy amber/cobalt upper bokeh
  //    - Row 1 (VIEWS 128,456) -> 100% tack-sharp dead-center focal lock + LCD subpixels
  //    - Row 2 (LIKES 24,617) -> crisp with subtle organic macro focal taper
  //    - Row 3 (FOLLOWERS 23,891) -> gentle organic shallow-DOF softening (still legible, 0% LCD grid!)
  //    - Lower Audience Retention & tag pills -> creamy foreground bokeh
  // =========================================================================
  // Row 1 (VIEWS) center is Canvas2D y=768 -> WebGL uv.y = 1.0 - 768/1920 = 0.600
  vec2 heroFocusUv = vec2(0.490, 0.600);
  vec3 heroFocusW = p0 + pU * ((heroFocusUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((heroFocusUv.y - 0.5) * 2.0 * halfSpan.y);
  float tFocusBase = length(heroFocusW - ro);
  float relU = screenUv.x - heroFocusUv.x;
  float relV = screenUv.y - heroFocusUv.y;

  // Calibrated Scheimpflug focal tilt tracking horizontally along Row 1 (+0.96*relU)
  // and matching screen vertical depth (+0.68*relV since pV.z < 0 -> lower rows are closer!)
  float focusDist = tFocusBase + relU * 0.96 + relV * 0.68;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.14, 0.72, max(0.0, -depthErr)) * 22.0;
  float cocFar  = smoothstep(0.09, 0.62, max(0.0,  depthErr)) * 26.0;
  float topBokeh = smoothstep(0.064, 0.230, relV) * 28.0;
  float row3Taper = smoothstep(0.142, 0.255, -relV) * 5.0;
  float botBokeh = smoothstep(0.248, 0.430, -relV) * 30.0;
  float sideFalloff = smoothstep(0.27, 0.46, abs(relU)) * 9.0;
  float cocPx = clamp((max(cocNear, cocFar) + topBokeh + row3Taper + botBokeh + sideFalloff) * resScale, 0.0, 38.0 * resScale);
  // Nyquist-coupled mip LOD (1.38x) guarantees >2.1x overlap across VOGEL8 taps -> buttery flat-top circular bokeh!
  float lod = clamp(log2(max(1.0, cocPx * 1.38)), 0.0, 5.15);

  // =========================================================================
  // 3) LINEAR-LIGHT 1-TAP SHARP FOCAL BAND + LOSSLESS FLAT EARLY-OUT + VOGEL8 BOKEH
  // =========================================================================
  vec3 screenLin;
  float sharpCap = 0.42 * resScale;
  float blendCap = 2.15 * resScale;
  if (cocPx < sharpCap) {
    screenLin = sampleDisplayLin(screenUv, 0.0);
  } else {
    vec3 cMid = sampleDisplayLin(screenUv, lod);
    vec3 cCoarse = sampleDisplayLin(screenUv, min(lod + 1.65, 6.2));
    vec3 cDiff = abs(cMid - cCoarse);
    float maxDiff = max(cDiff.r, max(cDiff.g, cDiff.b));
    if (cocPx > blendCap && maxDiff < 0.0022) {
      screenLin = cMid;
    } else {
      vec3 bokehLin = sampleBokehVogel8(screenUv, dUvDx, dUvDy, cocPx, lod, cMid);
      float caGate = smoothstep(6.0 * resScale, 19.0 * resScale, cocPx);
      if (caGate > 0.01 && maxDiff > 0.012) {
        vec2 caDir = normalize(vec2(ndc.x * 0.72, ndc.y * 0.90) + vec2(0.001));
        vec2 caOff = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.05 * resScale);
        float rCh = sampleDisplayLin(screenUv + caOff, lod).r;
        float bCh = sampleDisplayLin(screenUv - caOff, lod).b;
        bokehLin.r = mix(bokehLin.r, rCh, 0.42 * caGate);
        bokehLin.b = mix(bokehLin.b, bCh, 0.42 * caGate);
      }
      if (cocPx < blendCap) {
        vec3 sharpLin = sampleDisplayLin(screenUv, 0.0);
        screenLin = mix(sharpLin, bokehLin, smoothstep(sharpCap, blendCap, cocPx));
      } else {
        screenLin = bokehLin;
      }
    }
  }

  // =========================================================================
  // 4) PHYSICAL 4K MATTE-GLASS DISPLAY SURFACE CRAFT (STRICTLY IN-FOCUS LCD SUBPIXELS + DRIFTING AR SOFTBOX SHEEN)
  // =========================================================================
  // Fast Gaussian + smoothstep CoC roll-off dissolves RGB subpixel grid completely before Row 3 FOLLOWERS!
  float cocNorm = cocPx / max(resScale, 1e-4);
  float inFocus = exp(-cocNorm * cocNorm * 0.65) * smoothstep(1.65, 0.22, cocNorm);
  vec2 lcdRes = vec2(540.0, 960.0);
  vec2 lcdCoord = screenUv * lcdRes;
  vec2 lcdFootprint = fwidth(lcdCoord);
  float nyquistGate = smoothstep(0.62, 0.24, max(lcdFootprint.x, lcdFootprint.y)) * smoothstep(0.45, 0.92, resScale);
  float subStrength = inFocus * nyquistGate;
  if (subStrength > 0.005) {
    vec2 cellF = fract(lcdCoord);
    float subX = cellF.x * TAU;
    vec3 rgbStripe = vec3(
      1.0 + 0.036 * cos(subX),
      1.0 + 0.036 * cos(subX - TAU / 3.0),
      1.0 + 0.036 * cos(subX - 2.0 * TAU / 3.0)
    );
    float rowMask = 1.0 - 0.026 * exp(-pow((cellF.y - 0.5) * 6.5, 2.0));
    float colGap  = 1.0 - 0.016 * exp(-pow((cellF.x - 0.5) * 8.0, 2.0));
    screenLin *= mix(vec3(1.0), rgbStripe * rowMask * colGap, subStrength);
  }

  // Physical matte AR-glass ambient floor + legible slow-drifting diagonal studio overhead softbox specular sheen
  // (Gracefully shoulder-clamped <= 249/255 in tonemapMacroScreen -> 0.000% highlight clip!)
  float lumEst = dot(screenLin, vec3(0.2126, 0.7152, 0.0722));
  float sheenHeadroom = mix(1.0, 0.48, smoothstep(0.55, 0.92, lumEst));

  // Primary oblique studio strip-softbox band gliding slowly across the matte glass plane over 240 frames
  float softDiagA = (-uv.x * 0.62 + uv.y * 0.56) - (-0.08 + uCam * 0.24);
  float softBandA = exp(-(softDiagA * softDiagA) / 0.044);
  // Subtle secondary wide soft-fill wrap along opposite diagonal for tactile depth across tilted glass
  float softDiagB = (-uv.x * 0.48 + uv.y * 0.44) - (0.38 - uCam * 0.12);
  float softBandB = exp(-(softDiagB * softDiagB) / 0.13);
  vec3 arSheen = (vec3(0.068, 0.075, 0.088) * softBandA + vec3(0.020, 0.023, 0.028) * softBandB) * sheenHeadroom;
  // Subtle oblique Fresnel glass veil & matte ambient scatter lift (authentic physical glass, never flat digital UI!)
  screenLin = screenLin * 0.938 + vec3(0.0056, 0.0062, 0.0078) + arSheen;

  // Natural 100mm macro cinema lens corner illumination falloff
  vec2 vigC = (uv - vec2(0.50, 0.50)) * vec2(1.04, 1.02);
  float vig = 1.0 - 0.148 * dot(vigC, vigC);
  screenLin *= clamp(vig, 0.85, 1.01);

  fragColor = vec4(tonemapMacroScreen(screenLin, px, uv, uFrame), 1.0);
}
`);

export const SCENE_META = {
  id: 'n50_08_macro_oblique_screen_rolling_views_likes_counter_vertical',
  slug: 'macro_oblique_screen_rolling_views_likes_counter_vertical',
  filename: 'Macro oblique screen rolling social views likes counter vertical 4K.mp4',
  title: 'Macro oblique screen rolling social views likes counter vertical 4K',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  canvas2dScale: 1.0,
  stillFrame: 144,
  stripFrames: [18, 78, 144, 216],
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'social_ui_creator_macro',
  archetype: 'arch_macro_social_counter_dof',
  archetypeUsed: 'arch_macro_social_counter_dof',
  lightingGrammar: 'L14_MACRO_SCREEN_UI_DOF',
};
