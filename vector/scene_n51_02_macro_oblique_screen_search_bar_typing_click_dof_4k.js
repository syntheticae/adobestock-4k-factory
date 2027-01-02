import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 Seed — n51_02 (c50_19) — arch_macro_search_bar_typing_dof
// Genre: social_ui_creator_macro | Grammar: L14_MACRO_SCREEN_UI_DOF | 16:9 4K (3840x2160)
// Mode: light | Profile: progressive_utility | loop: false | canvas2dScale: 1.0
// True steep oblique 3D macro perspective filming a physical 4K matte-glass display:
//   - Distinct swept oblique angle (yaw=+0.46 rad, pitch=-0.33 rad): foreground bottom-left
//     sweeping diagonally upward toward receding upper-right bokeh with smooth 240f macro slider dolly
//   - 100% brand-free minimalist architectural light-mode search portal (#F4F6FA studio canvas, 0% clip)
//   - 4-stage progressive interaction:
//       f24  (1.0s): Early typing "futu|" with glowing cobalt caret + subtle quick-topic pills below
//       f96  (4.0s): Mid typing "future techn|" + clean 3-row autocomplete suggestion panel unfolded
//       f156/162 (6.5s/6.75s): Full query "future technology" + monochrome pointer poised on cobalt "Search" pill
//       f216 (9.0s): Click confirmed! Ripple & spring completed, autocomplete folded into "Showing results for future technology" + skeleton cards
//   - Analytic 3D ray-plane intersection + Scheimpflug tilted optical shallow DOF + 9-tap Nyquist VOGEL8 bokeh
//     + CoC-coupled Gaussian LCD RGB subpixel pitch roll-off + AR-glass diagonal studio reflection + TPDF dither (<=248/255)

export function drawCanvas2d(ctx, W, H, frame, totalFrames) {
  const S = W / 1920; // 2.0 at full 4K (3840x2160), 0.5 at 0.25x draft (960x540)
  const TAU = Math.PI * 2.0;
  const u = Math.max(0, Math.min(1, frame / Math.max(1, totalFrames - 1)));

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / Math.max(1e-5, e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutCubic = (t) => {
    const c = clamp(t, 0, 1);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  };
  const cubicBez = (p0, p1, p2, p3, t) => {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  };
  const mixRgb = (c1, c2, t) => {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r},${g},${b})`;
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
  // 1) 4-STAGE PROGRESSIVE INTERACTION TIMELINE (240f @ 24fps)
  //    Strip: [24, 96, 156, 216] | Hero Still: 162
  // ===========================================================================
  const FULL_QUERY = 'future technology';
  // Organic human keystroke cadence landing cleanly on exact visual milestones:
  //   f24  -> "futu" (4 chars)
  //   f96  -> "future techn" (12 chars)
  //   f126 -> "future technology" (17 chars, complete well before cursor click at f152..165)
  const KEY_FRAMES = [
    5, 11, 16, 21,           // f u t u  (f24 = "futu|")
    31, 37, 45,              // r e ' '
    55, 63, 71, 81, 91,      // t e c h n (f96 = "future techn|")
    100, 106, 112, 119, 126, // o l o g y (f126 = "future technology")
  ];

  let charCount = 0;
  let lastKeyFrame = -100;
  for (let i = 0; i < KEY_FRAMES.length; i++) {
    if (frame >= KEY_FRAMES[i]) {
      charCount = i + 1;
      lastKeyFrame = KEY_FRAMES[i];
    }
  }
  const typedText = FULL_QUERY.slice(0, charCount);
  // Smooth focus-active envelope: active during typing & click, smoothly fades to neutral slate once results load at f216!
  const inputFocusAmt = smoothstep(3, 9, frame) * (1.0 - smoothstep(168, 188, frame));
  const typingActive = frame >= 4 && frame <= 168;

  // Authentic caret physics: solid during keystrokes, crisp through click at f156/f162, cleanly vanishes once results trigger!
  const caretClickOff = 1.0 - smoothstep(165, 171, frame);
  let caretAlpha = 0.0;
  if (frame >= 2 && caretClickOff > 0.001) {
    if (frame - lastKeyFrame < 9) {
      caretAlpha = 1.0;
    } else {
      // Phase aligned at f159 so both f156 and hero f162 display a crisp cobalt caret!
      const blinkWave = Math.cos((frame - 159) * 0.22);
      caretAlpha = smoothstep(-0.22, 0.28, blinkWave);
    }
    caretAlpha *= caretClickOff;
  }

  // Subtle keystroke micro-pulse for input border glow
  const keyPulse = frame >= 5 && frame <= 134 ? Math.exp(-Math.max(0, frame - lastKeyFrame) * 0.32) : 0.0;

  // Autocomplete suggestion dropdown: smoothly unfolds f38..58, stays open through f168, folds cleanly f168..183
  const dropOpen = easeOutCubic(clamp((frame - 38) / 20, 0, 1));
  const dropClose = easeInOutCubic(clamp((frame - 168) / 15, 0, 1));
  const dropVis = clamp(dropOpen * (1.0 - dropClose), 0, 1);

  // Quick-topic pills visible cleanly at f24 before autocomplete unfolds
  const quickPillsVis = 1.0 - smoothstep(34, 48, frame);

  // Cursor hover, tactile press, single click ripple, and spring rebound on "Search" button:
  // Cursor enters f110..146 -> hovers f146..152 -> tactile press detent f152..165 (clearly depressed at BOTH f156 & hero f162!)
  // -> releases f166..172 with spring rebound -> retreats gracefully f178..236
  const hoverT = smoothstep(138, 148, frame) * (1.0 - smoothstep(178, 192, frame));
  const pressDown = smoothstep(151, 156, frame);
  const pressRelease = smoothstep(165, 171, frame);
  const pressAmt = clamp(pressDown * (1.0 - pressRelease), 0, 1);

  const clickFired = frame >= 166;
  const postClickDt = Math.max(0, frame - 166.0);
  const springBounce = clickFired
    ? 0.036 * Math.exp(-postClickDt * 0.16) * Math.sin(postClickDt * 0.50)
    : 0.0;
  const btnScale = 1.0 + 0.012 * hoverT * (1.0 - pressAmt) - 0.052 * pressAmt + springBounce;
  const btnPressY = 3.4 * S * pressAmt;

  // Single clean soft expanding translucent ripple ring (active cleanly across f152..184 -> visible at BOTH f156 & hero f162!)
  const rippleT = clamp((frame - 151.0) / 32.0, 0, 1);
  const rippleActive = frame >= 151.0 && frame <= 184.0;

  // Subtle post-click cobalt loading progress bar gliding cleanly along bottom rim of capsule (f167..190)
  const loadProg = clamp((frame - 167.0) / 21.0, 0, 1);
  const loadAlpha = smoothstep(167, 170, frame) * (1.0 - smoothstep(184, 192, frame));

  // Post-click confirmation bar & clean architectural result skeleton cards (f178..204 -> full settled showcase at f216!)
  const resultsT = easeOutCubic(clamp((frame - 178) / 22, 0, 1));
  const card1T = easeOutCubic(clamp((frame - 184) / 20, 0, 1));
  const card2T = easeOutCubic(clamp((frame - 191) / 20, 0, 1));

  // ===========================================================================
  // 2) AIRY ARCHITECTURAL LIGHT-MODE DISPLAY CANVAS (SEAMLESS FULL-SCREEN, ZERO PURE #FFFFFF!)
  // ===========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#EEF2F7');
  bgGrad.addColorStop(0.52, '#E8EEF6');
  bgGrad.addColorStop(1.0, '#E0E7F1');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural cobalt atmospheric radiance softly illuminating behind the hero search capsule
  const ambHalo = ctx.createRadialGradient(960 * S, 460 * S, 40 * S, 960 * S, 460 * S, 680 * S);
  ambHalo.addColorStop(0.0, `rgba(30, 94, 255, ${(0.048 * (0.45 + 0.55 * inputFocusAmt)).toFixed(3)})`);
  ambHalo.addColorStop(0.55, 'rgba(30, 94, 255, 0.014)');
  ambHalo.addColorStop(1.0, 'rgba(30, 94, 255, 0.0)');
  ctx.fillStyle = ambHalo;
  ctx.fillRect(0, 0, W, H);

  // ===========================================================================
  // 3) UPPER BACKGROUND BOKEH ZONE (Receding Upper-Right Editorial Depth!)
  //    100% Brand-Free minimalist portal header + abstract frosted topic cards
  // ===========================================================================
  const barX = 486 * S;
  const barW = 948 * S;
  const barH = 108 * S;
  const barCy = 462 * S;
  const barY = barCy - barH * 0.5;
  const barR = barH * 0.5;

  // Minimal full-width top workspace navigation bar (deeply defocused upper background context)
  const navY = 92 * S;
  ctx.fillStyle = 'rgba(248, 250, 253, 0.72)';
  ctx.fillRect(0, 0, W, navY + 34 * S);
  ctx.strokeStyle = '#DCE3EE';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(0, navY + 34 * S);
  ctx.lineTo(W, navY + 34 * S);
  ctx.stroke();

  // Left brand-free geometric portal emblem (nested diamond + cobalt core) + neutral label
  const emX = 330 * S;
  ctx.save();
  ctx.translate(emX, navY);
  pathRoundedRect(-17 * S, -17 * S, 34 * S, 34 * S, 9 * S);
  ctx.fillStyle = '#1D56E8';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -9 * S);
  ctx.lineTo(9 * S, 0);
  ctx.lineTo(0, 9 * S);
  ctx.lineTo(-9 * S, 0);
  ctx.closePath();
  ctx.fillStyle = '#F2F5FA';
  ctx.fill();
  ctx.restore();

  ctx.font = `800 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1D283A';
  ctx.fillText('INDEX', emX + 28 * S, navY + 0.5 * S);

  // Neutral skeleton navigation pills along top bar
  const navLabels = ['Discover', 'Research', 'Reports', 'Archive', 'Library'];
  let navPillX = 500 * S;
  ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
  for (let i = 0; i < navLabels.length; i++) {
    const lbl = navLabels[i];
    const nw = ctx.measureText(lbl).width + 30 * S;
    if (i === 0) {
      pathRoundedRect(navPillX, navY - 16 * S, nw, 32 * S, 16 * S);
      ctx.fillStyle = '#E3ECFC';
      ctx.fill();
    }
    ctx.fillStyle = i === 0 ? '#1D56E8' : '#64748B';
    ctx.fillText(lbl, navPillX + 15 * S, navY + 0.5 * S);
    navPillX += nw + 16 * S;
  }

  // Right neutral utility circles (soft light-slate tone so no stray dark dot pokes into upper-right bokeh!)
  const utilX = 1480 * S;
  for (let i = 0; i < 2; i++) {
    const cx = utilX + i * 44 * S;
    ctx.beginPath();
    ctx.arc(cx, navY, 15 * S, 0, TAU);
    ctx.fillStyle = i === 1 ? '#D6DFEC' : '#E5EBF4';
    ctx.fill();
    ctx.strokeStyle = '#CED8E7';
    ctx.lineWidth = 1.4 * S;
    ctx.stroke();
  }

  // Upper abstract featured-editorial strip (y=152..256) -> rich deep-contrast cobalt/amber/teal/slate upper bokeh!
  const stripY = 152 * S;
  const stripH = 104 * S;
  const tileGap = 24 * S;
  const tileW = (barW - tileGap * 2) / 3;
  const upperCards = [
    { c0: '#132442', c1: '#355D96', accent: '#9CC0F7', tag: 'SYSTEMS' },
    { c0: '#1C2F48', c1: '#B37048', accent: '#F2D0A4', tag: 'INSIGHTS' },
    { c0: '#10303D', c1: '#2B727A', accent: '#9EE0D8', tag: 'OPTICS' },
    { c0: '#182436', c1: '#445C7A', accent: '#BCCBE0', tag: 'ARCHIVE' },
  ];
  for (let i = 0; i < upperCards.length; i++) {
    const tx = barX + i * (tileW + tileGap);
    const uc = upperCards[i];
    ctx.save();
    if (i === 3) ctx.globalAlpha = 0.78;
    pathRoundedRect(tx, stripY, tileW, stripH, 16 * S);
    ctx.clip();
    const tg = ctx.createLinearGradient(tx, stripY, tx + tileW, stripY + stripH);
    tg.addColorStop(0.0, uc.c0);
    tg.addColorStop(1.0, uc.c1);
    ctx.fillStyle = tg;
    ctx.fillRect(tx, stripY, tileW, stripH);

    // Subtle luminous orb inside tile for creamy upper bokeh texture
    const ox = tx + tileW * (0.76 - (i % 3) * 0.08 + u * 0.03);
    const oy = stripY + stripH * 0.36;
    const og = ctx.createRadialGradient(ox, oy, 4 * S, ox, oy, 92 * S);
    og.addColorStop(0.0, 'rgba(245, 240, 232, 0.44)');
    og.addColorStop(1.0, 'rgba(245, 240, 232, 0.0)');
    ctx.fillStyle = og;
    ctx.fillRect(tx, stripY, tileW, stripH);

    // Abstract minimal UI caption lines inside tile
    pathRoundedRect(tx + 18 * S, stripY + 18 * S, 68 * S, 18 * S, 9 * S);
    ctx.fillStyle = 'rgba(242, 246, 252, 0.24)';
    ctx.fill();
    pathRoundedRect(tx + 18 * S, stripY + 60 * S, tileW * 0.62, 10 * S, 5 * S);
    ctx.fillStyle = 'rgba(242, 246, 252, 0.72)';
    ctx.fill();
    pathRoundedRect(tx + 18 * S, stripY + 78 * S, tileW * 0.42, 8 * S, 4 * S);
    ctx.fillStyle = 'rgba(242, 246, 252, 0.38)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    if (i === 3) ctx.globalAlpha = 0.78;
    pathRoundedRect(tx, stripY, tileW, stripH, 16 * S);
    ctx.strokeStyle = 'rgba(20, 32, 54, 0.12)';
    ctx.lineWidth = 1.2 * S;
    ctx.stroke();
    ctx.restore();
  }

  // Subtle architectural section header + filter tabs directly above hero search bar (gently rolling into upper bokeh)
  const tabY = 342 * S;
  ctx.font = `600 ${Math.round(28 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#111827';
  ctx.fillText('Knowledge Search', barX + 12 * S, tabY - 12 * S);

  const subTabs = ['All', 'Articles', 'Data', 'Visuals'];
  let stX = barX + barW - 310 * S;
  ctx.font = `600 ${Math.round(16 * S)}px StudioMontserrat`;
  for (let i = 0; i < subTabs.length; i++) {
    const lbl = subTabs[i];
    const lw = ctx.measureText(lbl).width;
    ctx.fillStyle = i === 0 ? '#184ED8' : '#5A6B84';
    ctx.fillText(lbl, stX, tabY - 10 * S);
    if (i === 0) {
      pathRoundedRect(stX - 2 * S, tabY + 8 * S, lw + 4 * S, 3.2 * S, 1.6 * S);
      ctx.fillStyle = '#184ED8';
      ctx.fill();
    }
    stX += lw + 30 * S;
  }

  // Subtle 100% brand-free right-edge widescreen header detail (deeply softened in oblique lateral DOF)
  // Balances the right widescreen margin without intruding near the hero Search pill or cursor!
  const rhDivX = barX + barW + 46 * S;
  const rhCy = tabY - 11 * S;
  ctx.strokeStyle = '#C9D5E6';
  ctx.lineWidth = 1.5 * S;
  ctx.beginPath();
  ctx.moveTo(rhDivX, rhCy - 16 * S);
  ctx.lineTo(rhDivX, rhCy + 16 * S);
  ctx.stroke();

  // Neutral minimalist settings/sliders circle glyph
  const setCx = rhDivX + 48 * S;
  ctx.beginPath();
  ctx.arc(setCx, rhCy, 19 * S, 0, TAU);
  ctx.fillStyle = '#E1E8F3';
  ctx.fill();
  ctx.strokeStyle = '#C5D1E3';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();
  ctx.strokeStyle = '#33445E';
  ctx.lineWidth = 2.0 * S;
  ctx.lineCap = 'round';
  for (let s = -1; s <= 1; s++) {
    const sy = rhCy + s * 6.2 * S;
    ctx.beginPath();
    ctx.moveTo(setCx - 8.5 * S, sy);
    ctx.lineTo(setCx + 8.5 * S, sy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(setCx + (s === 0 ? 3.5 : -3.0) * S, sy, 2.3 * S, 0, TAU);
    ctx.fillStyle = '#33445E';
    ctx.fill();
  }

  // Neutral monochrome user-silhouette profile disc (clean dark tonal anchor in right bokeh)
  const usrCx = setCx + 58 * S;
  ctx.beginPath();
  ctx.arc(usrCx, rhCy, 21 * S, 0, TAU);
  ctx.fillStyle = '#151E2E';
  ctx.fill();
  ctx.strokeStyle = '#C2CFE0';
  ctx.lineWidth = 1.6 * S;
  ctx.stroke();
  ctx.fillStyle = '#EDF1F7';
  ctx.beginPath();
  ctx.arc(usrCx, rhCy - 5.2 * S, 5.4 * S, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(usrCx, rhCy + 11.8 * S, 10.2 * S, Math.PI * 1.14, Math.PI * 1.86);
  ctx.closePath();
  ctx.fill();

  // Crisp subtle hairline divider above hero search zone extending cleanly across widescreen header
  ctx.strokeStyle = '#D2DCEB';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(barX + 8 * S, tabY + 26 * S);
  ctx.lineTo(usrCx + 68 * S, tabY + 26 * S);
  ctx.stroke();

  // ===========================================================================
  // 4) BELOW-BAR CONTEXTUAL CONTENT (3 Clean Choreographed Layers)
  //    Layer 4A (f0..46): Subtle quick-topic pills + soft placeholder deck (prevents empty void at f24!)
  //    Layer 4B (f38..188): Clean 3-row Autocomplete Suggestion Panel (active at f96 & f156/162!)
  //    Layer 4C (f183..239): Results Confirmation Header + 2 Architectural Skeleton Result Cards (active at f216!)
  // ===========================================================================

  // --- LAYER 4A: Subtle Quick-Topic Pills (Visible cleanly at f24!) ---
  if (quickPillsVis > 0.005) {
    ctx.save();
    ctx.globalAlpha = quickPillsVis;
    const qPills = ['Suggested:', 'Technology', 'Architecture', 'Photonics', 'Clean Energy', 'Design'];
    let qx = barX + 16 * S;
    const qy = 562 * S;
    const qh = 40 * S;
    ctx.textBaseline = 'middle';
    for (let i = 0; i < qPills.length; i++) {
      const txt = qPills[i];
      if (i === 0) {
        ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#73839B';
        ctx.fillText(txt, qx, qy);
        qx += ctx.measureText(txt).width + 18 * S;
      } else {
        ctx.font = `600 ${Math.round(15.5 * S)}px StudioMontserrat`;
        ctx.textAlign = 'center';
        const pw = ctx.measureText(txt).width + 34 * S;
        pathRoundedRect(qx, qy - qh * 0.5, pw, qh, qh * 0.5);
        ctx.fillStyle = i === 1 ? '#E6EEFD' : '#EBF0F7';
        ctx.fill();
        ctx.strokeStyle = i === 1 ? '#BDD3FA' : '#D3DCE9';
        ctx.lineWidth = 1.3 * S;
        ctx.stroke();
        ctx.fillStyle = i === 1 ? '#1B50DC' : '#43536B';
        ctx.fillText(txt, qx + pw * 0.5, qy + 0.5 * S);
        qx += pw + 12 * S;
      }
    }

    // Subtle soft architectural preview shelf lower down (melts smoothly into foreground bokeh at f24)
    const shY = 636 * S;
    const shH = 166 * S;
    const shW = (barW - 28 * S) * 0.5;
    for (let i = 0; i < 2; i++) {
      const sx = barX + i * (shW + 28 * S);
      pathRoundedRect(sx, shY, shW, shH, 18 * S);
      ctx.fillStyle = '#F7F9FC';
      ctx.fill();
      ctx.strokeStyle = '#D8E0EC';
      ctx.lineWidth = 1.4 * S;
      ctx.stroke();

      pathRoundedRect(sx + 24 * S, shY + 26 * S, 96 * S, 20 * S, 10 * S);
      ctx.fillStyle = i === 0 ? '#E3ECFC' : '#E5F2EE';
      ctx.fill();
      pathRoundedRect(sx + 24 * S, shY + 64 * S, shW * 0.76, 15 * S, 7.5 * S);
      ctx.fillStyle = '#CED8E7';
      ctx.fill();
      pathRoundedRect(sx + 24 * S, shY + 92 * S, shW * 0.58, 12 * S, 6 * S);
      ctx.fillStyle = '#DDE5F0';
      ctx.fill();
      pathRoundedRect(sx + 24 * S, shY + 116 * S, shW * 0.44, 12 * S, 6 * S);
      ctx.fillStyle = '#E4EAF3';
      ctx.fill();
    }
    ctx.restore();
  }

  // Helper: Crisp minimalist neutral magnifying-glass vector icon
  const drawMagnifier = (cx, cy, radius, strokeColor, lineWidth, withGlint) => {
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(cx - radius * 0.14, cy - radius * 0.14, radius, 0, TAU);
    ctx.stroke();
    // Diagonal handle at 45 deg
    const hStart = radius * 0.71;
    const hEnd = radius * 1.48;
    ctx.beginPath();
    ctx.moveTo(cx - radius * 0.14 + hStart, cy - radius * 0.14 + hStart);
    ctx.lineTo(cx - radius * 0.14 + hEnd, cy - radius * 0.14 + hEnd);
    ctx.stroke();
    if (withGlint) {
      ctx.strokeStyle = 'rgba(29, 86, 232, 0.30)';
      ctx.lineWidth = lineWidth * 0.55;
      ctx.beginPath();
      ctx.arc(cx - radius * 0.14, cy - radius * 0.14, radius * 0.62, Math.PI * 1.12, Math.PI * 1.48);
      ctx.stroke();
    }
    ctx.restore();
  };

  // --- LAYER 4B: Clean Autocomplete Suggestion Panel (Active at f96 & f156/162!) ---
  if (dropVis > 0.005) {
    const dropX = barX;
    const dropW = barW;
    const fullDropH = 266 * S;
    const curDropH = lerp(24 * S, fullDropH, dropVis);
    const dropY = barY + barH + 14 * S;
    const dropR = 24 * S;

    ctx.save();
    ctx.globalAlpha = clamp(dropVis * 1.18, 0, 1);

    // Soft elevated architectural card shadow
    ctx.save();
    ctx.shadowColor = 'rgba(20, 34, 62, 0.088)';
    ctx.shadowBlur = 34 * S;
    ctx.shadowOffsetY = 14 * S;
    pathRoundedRect(dropX, dropY, dropW, curDropH, dropR);
    const dGrad = ctx.createLinearGradient(dropX, dropY, dropX, dropY + fullDropH);
    dGrad.addColorStop(0.0, '#F9FBFD');
    dGrad.addColorStop(1.0, '#F4F7FB');
    ctx.fillStyle = dGrad;
    ctx.fill();
    ctx.restore();

    // Crisp clip inside expanding suggestion container
    ctx.save();
    pathRoundedRect(dropX, dropY, dropW, curDropH, dropR);
    ctx.clip();

    const suggestions = [
      { full: 'future technology trends', tag: 'Popular' },
      { full: 'future technology innovation', tag: 'Research' },
      { full: 'future technology research', tag: 'Archive' },
    ];
    const rowH = 74 * S;
    const rowStartY = dropY + 14 * S;

    for (let i = 0; i < suggestions.length; i++) {
      const rowReveal = smoothstep(0.08 + i * 0.14, 0.50 + i * 0.14, dropVis);
      const ry = rowStartY + i * rowH;
      const rCy = ry + rowH * 0.5;
      const slideY = (1.0 - rowReveal) * 10 * S;

      ctx.save();
      ctx.globalAlpha = rowReveal * clamp(dropVis * 1.18, 0, 1);

      // Subtle active highlight pill on Row 1 during typing/hover
      if (i === 0) {
        pathRoundedRect(dropX + 14 * S, ry + 5 * S + slideY, dropW - 28 * S, rowH - 10 * S, 15 * S);
        ctx.fillStyle = '#EBF2FD';
        ctx.fill();
      }

      // Faint hairline separator between rows 1-2 and 2-3
      if (i > 0) {
        ctx.strokeStyle = '#E5ECF5';
        ctx.lineWidth = 1.2 * S;
        ctx.beginPath();
        ctx.moveTo(dropX + 68 * S, ry + slideY);
        ctx.lineTo(dropX + dropW - 28 * S, ry + slideY);
        ctx.stroke();
      }

      // Left subtle magnifying-glass icon
      drawMagnifier(dropX + 46 * S, rCy + slideY, 9.5 * S, i === 0 ? '#1D56E8' : '#7B8CA4', 2.2 * S, false);

      // Dynamically styled matched prefix (charcoal 600) + autocompleted suffix (cool slate 400)
      const fullStr = suggestions[i].full;
      const matchLen = fullStr.startsWith(typedText) ? typedText.length : 0;
      const matchedPart = fullStr.slice(0, matchLen);
      const restPart = fullStr.slice(matchLen);

      const textX = dropX + 82 * S;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      let advanceX = textX;
      if (matchedPart.length > 0) {
        ctx.font = `600 ${Math.round(25 * S)}px StudioMontserrat`;
        ctx.fillStyle = '#0E141F';
        ctx.fillText(matchedPart, advanceX, rCy + slideY + 0.5 * S);
        advanceX += ctx.measureText(matchedPart).width;
      }
      if (restPart.length > 0) {
        ctx.font = `400 ${Math.round(25 * S)}px StudioMontserrat`;
        ctx.fillStyle = i === 0 ? '#3E5272' : '#5A6B84';
        ctx.fillText(restPart, advanceX, rCy + slideY + 0.5 * S);
      }

      // Subtle right-side category chip + clean upward-left fill vector arrow
      const pillLbl = suggestions[i].tag;
      ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
      const pillW = ctx.measureText(pillLbl).width + 22 * S;
      const pillX = dropX + dropW - 76 * S - pillW;
      pathRoundedRect(pillX, rCy + slideY - 13 * S, pillW, 26 * S, 13 * S);
      ctx.fillStyle = i === 0 ? '#DCE8FC' : '#EEF2F8';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = i === 0 ? '#1C50D8' : '#6A7B93';
      ctx.fillText(pillLbl, pillX + pillW * 0.5, rCy + slideY + 0.5 * S);

      // Crisp upward-left diagonal vector arrow on far right
      const ax = dropX + dropW - 42 * S;
      const ay = rCy + slideY;
      ctx.strokeStyle = i === 0 ? '#1D56E8' : '#90A0B7';
      ctx.lineWidth = 2.0 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ax + 6 * S, ay + 6 * S);
      ctx.lineTo(ax - 6 * S, ay - 6 * S);
      ctx.moveTo(ax - 6 * S, ay + 2 * S);
      ctx.lineTo(ax - 6 * S, ay - 6 * S);
      ctx.lineTo(ax + 2 * S, ay - 6 * S);
      ctx.stroke();

      ctx.restore();
    }

    // Refined footer status line inside dropdown
    const ftY = dropY + fullDropH - 18 * S;
    ctx.strokeStyle = '#E4EBF4';
    ctx.lineWidth = 1.2 * S;
    ctx.beginPath();
    ctx.moveTo(dropX + 24 * S, ftY - 16 * S);
    ctx.lineTo(dropX + dropW - 24 * S, ftY - 16 * S);
    ctx.stroke();
    ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#7E8FA6';
    ctx.fillText('Instant suggestions', dropX + 34 * S, ftY);
    ctx.textAlign = 'right';
    ctx.fillText('Select Search to view archive', dropX + dropW - 34 * S, ftY);

    ctx.restore(); // end dropdown clip

    // Crisp hairline border around dropdown
    pathRoundedRect(dropX, dropY, dropW, curDropH, dropR);
    ctx.strokeStyle = '#D1DBE9';
    ctx.lineWidth = 1.5 * S;
    ctx.stroke();

    ctx.restore();
  }

  // --- LAYER 4C: Post-Click Results Confirmation Bar + Clean Architectural Skeleton Result Cards (f216!) ---
  if (resultsT > 0.005) {
    const resY = barY + barH + 28 * S;
    const slideOff = (1.0 - resultsT) * 16 * S;

    ctx.save();
    ctx.globalAlpha = resultsT;

    // Emerald-teal confirmation badge + "Showing results for future technology"
    const badgeCx = barX + 22 * S;
    const badgeCy = resY + 14 * S + slideOff;
    ctx.beginPath();
    ctx.arc(badgeCx, badgeCy, 12.5 * S, 0, TAU);
    ctx.fillStyle = '#11936E';
    ctx.fill();

    // Crisp white checkmark vector inside badge
    ctx.strokeStyle = '#F4F7FB';
    ctx.lineWidth = 2.6 * S;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(badgeCx - 5.2 * S, badgeCy + 0.5 * S);
    ctx.lineTo(badgeCx - 1.2 * S, badgeCy + 4.4 * S);
    ctx.lineTo(badgeCx + 5.8 * S, badgeCy - 3.8 * S);
    ctx.stroke();

    const preTxt = 'Showing results for ';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${Math.round(21 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#53647D';
    ctx.fillText(preTxt, barX + 46 * S, badgeCy + 0.5 * S);
    const preW = ctx.measureText(preTxt).width;

    ctx.font = `600 ${Math.round(21 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#162030';
    ctx.fillText('future technology', barX + 46 * S + preW, badgeCy + 0.5 * S);

    // Subtle right-aligned count & latency telemetry
    ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#6E7F97';
    ctx.fillText('14,280 entries   ·   0.18s', barX + barW - 12 * S, badgeCy + 0.5 * S);

    // Clean architectural hairline under confirmation header
    ctx.strokeStyle = '#D7E0EC';
    ctx.lineWidth = 1.4 * S;
    ctx.beginPath();
    ctx.moveTo(barX + 8 * S, badgeCy + 26 * S);
    ctx.lineTo(barX + barW - 8 * S, badgeCy + 26 * S);
    ctx.stroke();
    ctx.restore();

    // Helper to draw clean architectural result card with crisp title + sleek skeleton copy lines + abstract thumb
    const drawResultCard = (cy0, revealT, metaTag, tagBg, tagInk, titleStr, crumbStr, thumbA, thumbB) => {
      if (revealT <= 0.005) return;
      const ch = 136 * S;
      const sOff = (1.0 - revealT) * 22 * S;
      const y = cy0 + sOff;

      ctx.save();
      ctx.globalAlpha = revealT;

      ctx.save();
      ctx.shadowColor = 'rgba(20, 34, 62, 0.068)';
      ctx.shadowBlur = 24 * S;
      ctx.shadowOffsetY = 9 * S;
      pathRoundedRect(barX, y, barW, ch, 20 * S);
      ctx.fillStyle = '#F8FAFD';
      ctx.fill();
      ctx.restore();

      pathRoundedRect(barX, y, barW, ch, 20 * S);
      ctx.strokeStyle = '#D3DCE9';
      ctx.lineWidth = 1.5 * S;
      ctx.stroke();

      // Subtle left accent vertical bar
      pathRoundedRect(barX + 12 * S, y + 22 * S, 4.4 * S, ch - 44 * S, 2.2 * S);
      ctx.fillStyle = tagInk;
      ctx.fill();

      // Category pill + neutral breadcrumb
      const innerX = barX + 32 * S;
      ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
      const tw = ctx.measureText(metaTag).width + 20 * S;
      pathRoundedRect(innerX, y + 20 * S, tw, 24 * S, 12 * S);
      ctx.fillStyle = tagBg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = tagInk;
      ctx.fillText(metaTag, innerX + tw * 0.5, y + 32.5 * S);

      ctx.font = `500 ${Math.round(13.5 * S)}px StudioMontserrat`;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#7A8BA3';
      ctx.fillText(crumbStr, innerX + tw + 14 * S, y + 32.5 * S);

      // Clean editorial result title
      ctx.font = `600 ${Math.round(22 * S)}px StudioMontserrat`;
      ctx.fillStyle = '#182233';
      ctx.fillText(titleStr, innerX, y + 66 * S);

      // Clean minimalist skeleton content bars
      pathRoundedRect(innerX, y + 90 * S, 560 * S, 11 * S, 5.5 * S);
      ctx.fillStyle = '#D8E1EE';
      ctx.fill();
      pathRoundedRect(innerX, y + 109 * S, 395 * S, 10 * S, 5 * S);
      ctx.fillStyle = '#E4EBF4';
      ctx.fill();

      // Right-aligned abstract studio preview thumbnail
      const thW = 152 * S;
      const thH = 92 * S;
      const thX = barX + barW - thW - 22 * S;
      const thY = y + (ch - thH) * 0.5;
      ctx.save();
      pathRoundedRect(thX, thY, thW, thH, 13 * S);
      ctx.clip();
      const thg = ctx.createLinearGradient(thX, thY, thX + thW, thY + thH);
      thg.addColorStop(0.0, thumbA);
      thg.addColorStop(1.0, thumbB);
      ctx.fillStyle = thg;
      ctx.fillRect(thX, thY, thW, thH);
      ctx.beginPath();
      ctx.arc(thX + thW * 0.72, thY + thH * 0.34, 28 * S, 0, TAU);
      ctx.fillStyle = 'rgba(246, 248, 252, 0.30)';
      ctx.fill();
      ctx.restore();

      pathRoundedRect(thX, thY, thW, thH, 13 * S);
      ctx.strokeStyle = 'rgba(24, 38, 62, 0.08)';
      ctx.lineWidth = 1.2 * S;
      ctx.stroke();

      ctx.restore();
    };

    drawResultCard(
      resY + 56 * S,
      card1T,
      'OVERVIEW',
      '#E4EDFD',
      '#1D56E8',
      'Next-Generation Computing & Optical Systems Architecture',
      'archive  /  technology  /  systems',
      '#2B4E84',
      '#78A6DC'
    );
    drawResultCard(
      resY + 208 * S,
      card2T,
      'RESEARCH',
      '#E2F4EE',
      '#108867',
      'Autonomous Photonics & Clean Energy Materials Index',
      'archive  /  research  /  photonics',
      '#23575C',
      '#74B8AC'
    );
  }

  // Lower peripheral soft bokeh shelf along very bottom (y=934..1030) so lower bokeh is always rich!
  const botY = 936 * S;
  const botCols = ['#DCE4F0', '#E5DFD7', '#D9E5E3'];
  const botW = (barW - 32 * S) / 3;
  for (let i = 0; i < 3; i++) {
    const bx = barX + i * (botW + 16 * S);
    pathRoundedRect(bx, botY, botW, 82 * S, 16 * S);
    ctx.fillStyle = botCols[i];
    ctx.fill();
    ctx.strokeStyle = '#CED8E6';
    ctx.lineWidth = 1.2 * S;
    ctx.stroke();
    pathRoundedRect(bx + 18 * S, botY + 22 * S, botW * 0.55, 11 * S, 5.5 * S);
    ctx.fillStyle = 'rgba(24, 34, 52, 0.14)';
    ctx.fill();
    pathRoundedRect(bx + 18 * S, botY + 44 * S, botW * 0.36, 9 * S, 4.5 * S);
    ctx.fillStyle = 'rgba(24, 34, 52, 0.09)';
    ctx.fill();
  }

  // ===========================================================================
  // 5) HERO ELEVATED CAPSULE SEARCH BAR (y_center = 462*S — RAZOR-SHARP FOCAL PLANE!)
  //    SINGLE sleek 1.5px hairline border + soft feathered Gaussian outer glow (ZERO stacked blue strokes!)
  //    Active cobalt focus glow smoothly fades back to clean neutral slate once results load at f216.
  // ===========================================================================

  // Pass 1: Soft feathered Gaussian cobalt outer glow while actively typing/clicking (fades cleanly to 0 by f216!)
  const focusGlowAlpha = inputFocusAmt * (0.16 + 0.05 * keyPulse);
  if (focusGlowAlpha > 0.004) {
    ctx.save();
    ctx.shadowColor = `rgba(29, 86, 232, ${focusGlowAlpha.toFixed(3)})`;
    ctx.shadowBlur = 28 * S;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    pathRoundedRect(barX, barY, barW, barH, barR);
    ctx.fillStyle = '#F9FBFD';
    ctx.fill();
    ctx.restore();
  }

  // Pass 2: Multi-layer soft architectural elevation shadow onto studio screen surface
  ctx.save();
  ctx.shadowColor = 'rgba(14, 24, 44, 0.115)';
  ctx.shadowBlur = 36 * S;
  ctx.shadowOffsetY = 14 * S;
  pathRoundedRect(barX, barY, barW, barH, barR);
  const capGrad = ctx.createLinearGradient(0, barY, 0, barY + barH);
  capGrad.addColorStop(0.0, '#FAFBFD');
  capGrad.addColorStop(0.55, '#F8FAFD');
  capGrad.addColorStop(1.0, '#F3F6FA');
  ctx.fillStyle = capGrad;
  ctx.fill();
  ctx.restore();

  // Pass 3: Tight secondary ambient contact shadow for physical dimensional lift
  ctx.save();
  ctx.shadowColor = 'rgba(14, 24, 44, 0.062)';
  ctx.shadowBlur = 9 * S;
  ctx.shadowOffsetY = 3 * S;
  pathRoundedRect(barX, barY, barW, barH, barR);
  ctx.fillStyle = '#F9FBFD';
  ctx.fill();
  ctx.restore();

  // SINGLE sleek 1.5px hairline border: subtle cool cobalt while focused -> clean neutral slate (#CBD5E3) at f216!
  const borderMix = inputFocusAmt * (0.58 + 0.24 * keyPulse);
  pathRoundedRect(barX, barY, barW, barH, barR);
  ctx.strokeStyle = mixRgb([203, 213, 227], [96, 140, 232], borderMix);
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // Clipped subtle post-click cobalt loading progress bar gliding cleanly along bottom rim of capsule
  if (loadAlpha > 0.005) {
    ctx.save();
    pathRoundedRect(barX, barY, barW, barH, barR);
    ctx.clip();
    const progW = barW * easeOutCubic(loadProg);
    ctx.fillStyle = `rgba(29, 86, 232, ${(0.84 * loadAlpha).toFixed(3)})`;
    ctx.fillRect(barX, barY + barH - 4.0 * S, progW, 4.0 * S);
    ctx.restore();
  }

  // --- 5A. Left Crisp Neutral Magnifying-Glass Icon (Deep Royal-Cobalt Active -> Crisp Slate Post-Click) ---
  const magX = barX + 54 * S;
  const magCol = mixRgb([44, 57, 78], [21, 70, 200], inputFocusAmt * 0.85);
  drawMagnifier(magX, barCy, 15.5 * S, magCol, 3.4 * S, true);

  // --- 5B. Crisp Character-by-Character Typed Query ("future technology") + Blinking Cobalt Caret ---
  const textStartX = barX + 100 * S;
  ctx.font = `500 ${Math.round(38 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0E141F';
  if (typedText.length > 0) {
    ctx.fillText(typedText, textStartX, barCy + 1.2 * S);
  }
  const typedW = typedText.length > 0 ? ctx.measureText(typedText).width : 0;

  // Glowing blinking vertical cobalt caret (#1E5EFF)
  if (caretAlpha > 0.005) {
    const caretX = textStartX + typedW + 5.5 * S;
    const caretH = 44 * S;
    const caretW = 3.6 * S;
    ctx.save();
    ctx.globalAlpha = caretAlpha;
    ctx.shadowColor = 'rgba(30, 94, 255, 0.36)';
    ctx.shadowBlur = 10 * S;
    pathRoundedRect(caretX, barCy - caretH * 0.5, caretW, caretH, caretW * 0.5);
    ctx.fillStyle = '#1E5EFF';
    ctx.fill();
    ctx.restore();
  }

  // Subtle neutral "x" clear glyph + fine vertical divider before Search button (appears smoothly once text exists)
  const clearVis = smoothstep(8, 20, frame);
  const divX = barX + barW - 246 * S;
  if (clearVis > 0.01) {
    const clrCx = divX - 30 * S;
    ctx.save();
    ctx.globalAlpha = clearVis * 0.82;
    ctx.beginPath();
    ctx.arc(clrCx, barCy, 14 * S, 0, TAU);
    ctx.fillStyle = '#E6ECF5';
    ctx.fill();
    ctx.strokeStyle = '#53647D';
    ctx.lineWidth = 2.1 * S;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(clrCx - 4.8 * S, barCy - 4.8 * S);
    ctx.lineTo(clrCx + 4.8 * S, barCy + 4.8 * S);
    ctx.moveTo(clrCx + 4.8 * S, barCy - 4.8 * S);
    ctx.lineTo(clrCx - 4.8 * S, barCy + 4.8 * S);
    ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = '#D5DFEC';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(divX, barCy - 22 * S);
  ctx.lineTo(divX, barCy + 22 * S);
  ctx.stroke();

  // --- 5C. Hero Right-Inset Royal-Cobalt "Search" Pill Button ---
  const btnW = 212 * S;
  const btnH = 82 * S;
  const btnR = btnH * 0.5;
  const btnCx = barX + barW - 14 * S - btnW * 0.5;
  const btnCy = barCy + btnPressY;

  // Compute pointer arrow trajectory coordinates (needed for ripple origin inside button!)
  // Arrow tip anchored at (btnCx + 54*S, barCy + 14*S) cleanly inside lower-right of "Search" pill ->
  // 100% of the word "Search" remains completely unobstructed with generous inset from pill edge!
  const hoverTargetX = btnCx + 54 * S;
  const hoverTargetY = barCy + 14 * S;
  let curX, curY, curAlpha, curTilt;
  if (frame < 110) {
    curX = (btnCx + 275 * S);
    curY = (barCy + 310 * S);
    curAlpha = 0.0;
    curTilt = 0.08;
  } else if (frame <= 146) {
    const tIn = easeOutCubic((frame - 110) / 36.0);
    curX = cubicBez(btnCx + 265 * S, btnCx + 210 * S, btnCx + 128 * S, hoverTargetX, tIn);
    curY = cubicBez(barCy + 305 * S, barCy + 210 * S, barCy + 96 * S, hoverTargetY, tIn);
    curAlpha = smoothstep(110, 122, frame);
    curTilt = lerp(0.08, -0.02, tIn);
  } else if (frame <= 176) {
    // Active click detent across f152..165 (clearly depressed at BOTH f156 & hero f162!) then smooth release
    const microFloat = Math.sin((frame - 146) * 0.08) * 0.9 * S * (1.0 - pressAmt);
    curX = hoverTargetX + microFloat * 0.45;
    curY = hoverTargetY + microFloat * 0.35 + pressAmt * 4.2 * S;
    curAlpha = 1.0;
    curTilt = -0.02 - pressAmt * 0.065;
  } else {
    // Graceful retreat slightly down-right into gentle lower bokeh after click confirmed
    const tOut = easeInOutCubic((frame - 176) / 60.0);
    curX = cubicBez(hoverTargetX, hoverTargetX + 48 * S, hoverTargetX + 106 * S, hoverTargetX + 148 * S, tOut);
    curY = cubicBez(hoverTargetY, hoverTargetY + 54 * S, hoverTargetY + 124 * S, hoverTargetY + 186 * S, tOut);
    curAlpha = 1.0;
    curTilt = lerp(-0.02, 0.05, tOut);
  }

  // Draw the "Search" pill with tactile press depression, soft Gaussian elevation glow (ZERO exterior hard rings!), & studio shading
  ctx.save();
  ctx.translate(btnCx, btnCy);
  ctx.scale(btnScale, btnScale);

  const bx0 = -btnW * 0.5;
  const by0 = -btnH * 0.5;

  // Soft Gaussian elevation & hover glow (tightens and deepens cleanly during tactile press detent!)
  ctx.save();
  ctx.shadowColor = `rgba(18, 56, 178, ${lerp(lerp(0.24, 0.34, hoverT), 0.16, pressAmt).toFixed(3)})`;
  ctx.shadowBlur = lerp(lerp(16, 26, hoverT), 7, pressAmt) * S;
  ctx.shadowOffsetY = lerp(7, 1.5, pressAmt) * S;

  // Royal-cobalt surface color: #1D56E8 resting -> #1646C4 hover -> deep tactile pressed #0E339E -> #092374!
  const cTopBase = mixRgb([34, 94, 236], [24, 74, 204], hoverT);
  const cBotBase = mixRgb([22, 72, 206], [16, 56, 172], hoverT);
  const parseRgb = (s) => s.match(/\d+/g).map(Number);
  const topCol = mixRgb(parseRgb(cTopBase), [14, 51, 158], pressAmt);
  const botCol = mixRgb(parseRgb(cBotBase), [9, 35, 116], pressAmt);

  const btnGrad = ctx.createLinearGradient(0, by0, 0, by0 + btnH);
  btnGrad.addColorStop(0.0, topCol);
  btnGrad.addColorStop(1.0, botCol);

  pathRoundedRect(bx0, by0, btnW, btnH, btnR);
  ctx.fillStyle = btnGrad;
  ctx.fill();
  ctx.restore();

  // Clipped interior studio bevel highlight, pressed inner top-recess shadow, & internal click illumination wave
  ctx.save();
  pathRoundedRect(bx0, by0, btnW, btnH, btnR);
  ctx.clip();

  // Subtle top bevel sheen (attenuates on press) + subtle upper inner-depression shadow when clicked!
  const btnSheen = ctx.createLinearGradient(0, by0, 0, by0 + btnH * 0.44);
  btnSheen.addColorStop(0.0, `rgba(246, 250, 255, ${lerp(0.20, 0.04, pressAmt).toFixed(3)})`);
  btnSheen.addColorStop(1.0, 'rgba(246, 250, 255, 0.0)');
  ctx.fillStyle = btnSheen;
  ctx.fillRect(bx0, by0, btnW, btnH * 0.44);

  if (pressAmt > 0.01) {
    const insetSh = ctx.createLinearGradient(0, by0, 0, by0 + 18 * S);
    insetSh.addColorStop(0.0, `rgba(6, 18, 62, ${(0.34 * pressAmt).toFixed(3)})`);
    insetSh.addColorStop(1.0, 'rgba(6, 18, 62, 0.0)');
    ctx.fillStyle = insetSh;
    ctx.fillRect(bx0, by0, btnW, 18 * S);
  }

  // Soft internal translucent click bloom emanating inside pill from cursor tip
  if (rippleActive) {
    const locX = (curX - btnCx) / Math.max(0.5, btnScale);
    const locY = (curY - btnCy) / Math.max(0.5, btnScale);
    const wR = (14 + easeOutCubic(rippleT) * 195) * S;
    const wA = (1.0 - smoothstep(0.20, 1.0, rippleT)) * 0.34;
    const wGrad = ctx.createRadialGradient(locX, locY, 0, locX, locY, wR);
    wGrad.addColorStop(0.0, `rgba(235, 244, 255, ${(wA * 0.35).toFixed(3)})`);
    wGrad.addColorStop(0.68, `rgba(244, 248, 255, ${wA.toFixed(3)})`);
    wGrad.addColorStop(1.0, 'rgba(244, 248, 255, 0.0)');
    ctx.fillStyle = wGrad;
    ctx.beginPath();
    ctx.arc(locX, locY, wR, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Bold crisp bundled StudioMontserrat 600 "Search" label (nudged left -8*S so right-shoulder cursor never crowds 'h'!)
  ctx.font = `600 ${Math.round(28 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F4F7FC';
  ctx.fillText('Search', -8 * S, 1.0 * S);

  ctx.restore(); // end Search pill transform

  // --- 5D. ONE Clean Soft Feathered Translucent Expanding Ripple Ring at Pointer Tip (f151..184) ---
  // Single smooth optical wave (ZERO double concentric hard strokes!) visible at BOTH f156 & hero f162!
  if (rippleActive) {
    const rCenter = (14 + easeOutCubic(rippleT) * 86) * S;
    const bandHalf = lerp(7.5, 13.0, rippleT) * S;
    const rInner = Math.max(0.5, rCenter - bandHalf);
    const rOuter = rCenter + bandHalf;
    const ringAlpha = smoothstep(0.0, 0.08, rippleT) * (1.0 - smoothstep(0.28, 1.0, rippleT)) * 0.44;

    ctx.save();
    const rg = ctx.createRadialGradient(curX, curY, rInner, curX, curY, rOuter);
    rg.addColorStop(0.0, 'rgba(34, 98, 242, 0.0)');
    rg.addColorStop(0.32, `rgba(34, 98, 242, ${(ringAlpha * 0.42).toFixed(3)})`);
    rg.addColorStop(0.50, `rgba(58, 122, 250, ${(ringAlpha * 0.88).toFixed(3)})`);
    rg.addColorStop(0.68, `rgba(34, 98, 242, ${(ringAlpha * 0.42).toFixed(3)})`);
    rg.addColorStop(1.0, 'rgba(34, 98, 242, 0.0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(curX, curY, rOuter, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // ===========================================================================
  // 6) SLEEK MONOCHROME VECTOR POINTER ARROW CURSOR (Deep Obsidian Ink + Crisp Rim + Grounded Shadow)
  // ===========================================================================
  if (curAlpha > 0.005) {
    const drawArrowCursor = (x, y, scale, tilt, press, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(tilt);
      const sc = scale * (1.0 - 0.070 * press);
      ctx.scale(sc, sc);

      // Sleek architectural monochrome arrow cursor (tip anchored cleanly at 0, 0!)
      const traceArrow = () => {
        ctx.beginPath();
        ctx.moveTo(0.0, 0.0);
        ctx.lineTo(0.0, 42.5);
        ctx.lineTo(10.6, 33.4);
        ctx.lineTo(17.8, 49.0);
        ctx.lineTo(24.6, 45.8);
        ctx.lineTo(17.5, 30.2);
        ctx.lineTo(31.2, 30.2);
        ctx.closePath();
      };

      // Physical drop shadow onto the LCD surface (tightens noticeably on click detent!)
      ctx.save();
      ctx.shadowColor = `rgba(8, 14, 26, ${lerp(0.38, 0.28, press).toFixed(3)})`;
      ctx.shadowBlur = lerp(14, 5.5, press);
      ctx.shadowOffsetX = lerp(4.2, 1.4, press);
      ctx.shadowOffsetY = lerp(8.5, 2.6, press);
      traceArrow();
      ctx.fillStyle = '#0B1019';
      ctx.fill();
      ctx.restore();

      // Crisp alabaster outer contour rim (#F5F7FB — never pure #FFFFFF!)
      traceArrow();
      ctx.strokeStyle = '#F5F7FB';
      ctx.lineWidth = 4.5;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();

      // Deep monochrome obsidian charcoal fill (anchors tonal floor cleanly at ymin ~ 25..38!)
      ctx.fillStyle = '#0B1019';
      ctx.fill();

      // Delicate inner metallic-ink highlight edge along leading spine for macro 4K realism
      ctx.strokeStyle = 'rgba(245, 247, 251, 0.18)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(2.4, 6.2);
      ctx.lineTo(2.4, 36.2);
      ctx.stroke();

      ctx.restore();
    };

    drawArrowCursor(curX, curY, 1.38 * S, curTilt, pressAmt, curAlpha);
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Flat-top Nyquist-coupled 9-tap (center + 8 Golden-Angle Vogel) optical bokeh disc (ZERO ringing, ZERO mip blocks, <=3.8s/f!)
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2500,  0.0000, 0.968), vec3(-0.3193,  0.2925, 0.903),
  vec3( 0.0490, -0.5569, 0.838), vec3( 0.4026,  0.5247, 0.773),
  vec3(-0.7386, -0.1307, 0.708), vec3( 0.6997, -0.4450, 0.643),
  vec3(-0.2339,  0.8705, 0.578), vec3(-0.4464, -0.8592, 0.513)
);

// Analytic 3D ray-plane intersection onto steep oblique 4K matte-glass display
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

// Color-preserving daylight macro screen soft shoulder + 10-bit TPDF dither (0.000% clip252, ymax <= 248, CAMBI <= 1.0!)
vec3 tonemapMacroScreen(vec3 linCol, vec2 px, vec2 uv, float frame) {
  vec3 col = pow(clamp(linCol, 0.0, 1.35), vec3(1.0 / 2.02));
  // Smooth luminance-preserving highlight shoulder strictly below 248/255 (ZERO highlight clip!)
  float peak = max(col.r, max(col.g, col.b));
  const float knee = 0.870;
  if (peak > knee) {
    float over = peak - knee;
    float comp = knee + 0.090 * (1.0 - exp(-over / 0.105));
    col *= (comp / max(peak, 1e-5));
  }
  // Fine deterministic 35mm macro sensor grain (0.0040)
  float g1 = hash12(floor(px * 0.5) + vec2(frame * 17.31, frame * 9.73));
  float g2 = hash12(floor(px * 0.5) + vec2(frame * 5.19 + 41.2, frame * 13.47 + 19.8));
  col += vec3((g1 - g2) * 0.0040);

  // Triangular PDF dither guarantees CAMBI <= 1.0 & clip252 == 0.000%
  float dA = hash12(px + vec2(0.41, 0.79));
  float dB = hash12(px + vec2(17.13, 9.27));
  col += vec3((dA - dB) * (1.15 / 255.0));
  return clamp(col, vec3(0.0), vec3(248.0 / 255.0));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778 (16:9)
  float resScale = uRes.y / 2160.0; // 1.0 at full 4K (3840x2160), 0.25 at draft
  float uT = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  // Silky macro cinema slider push-in + gentle horizontal parallax arc alive across all 240 frames
  float uCam = mix(uT, smoothstep(0.0, 1.0, uT), 0.30);

  // =========================================================================
  // 1) DISTINCT STEEP OBLIQUE 3D MACRO CAMERA FILMING PHYSICAL 4K DISPLAY
  //    yaw = +0.48 rad, pitch = -0.34 rad (swept opposite n50_05!):
  //    - Foreground bottom-left sits closest to the 100mm macro lens
  //    - Hero search capsule sweeps diagonally across the frame toward receding upper-right
  //    - Generous 6%+ margins on left & right across all 240 frames (including f216 close-in!)
  // =========================================================================
  float yaw = 0.48;
  float pitch = -0.34;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.0, 0.0, 0.0);
  vec2 halfSpan = vec2(2.38, 1.33875); // exact 16:9 aspect preserving 1:1 square UI pixels!

  // Balanced target centered horizontally over the hero capsule so left edge & emerald checkmark keep generous margin through f240
  vec2 targetUv = vec2(0.476, 0.514);
  vec3 targetWorld = p0 + pU * ((targetUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((targetUv.y - 0.5) * 2.0 * halfSpan.y);

  // Smooth cinema macro slider glide from upper-left oblique sweeping gently rightward & closer
  vec3 ro = vec3(-0.30 + uCam * 0.24, 0.30 - uCam * 0.10, 2.94 - uCam * 0.24);
  vec3 target = targetWorld + vec3(-0.02 + uCam * 0.03, 0.02 - uCam * 0.025, 0.0);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.16;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 screenUv = intersectScreenPlane(ro, rd, p0, pN, pU, pV, halfSpan, tHit, hitP);
  vec2 dUvDx = dFdx(screenUv);
  vec2 dUvDy = dFdy(screenUv);

  // =========================================================================
  // 2) EXACT ANALYTIC SCHEIMPFLUG SHALLOW OPTICAL DOF LOCKED TO HERO CAPSULE
  //    Hero search capsule center: Canvas2D x=960 (u=0.500), y=462 (v = 1.0 - 462/1080 = 0.5722)
  // =========================================================================
  vec2 focusUv = vec2(0.504, 0.572);
  vec3 focusWorld = p0 + pU * ((focusUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((focusUv.y - 0.5) * 2.0 * halfSpan.y);
  vec3 focusVec = focusWorld - ro;
  float tFocusBase = length(focusVec);
  vec3 focusRayDir = focusVec / max(tFocusBase, 1e-4);
  float relU = screenUv.x - focusUv.x;
  float relV = screenUv.y - focusUv.y;

  // Exact first-order analytic Scheimpflug derivative along horizontal search bar axis (pU):
  // locks depthErr == 0.000 uniformly from magnifying glass through "future technology" + caret to "Search" + cursor!
  float dtDu = dot(pU * (2.0 * halfSpan.x), focusRayDir);
  float focusDist = tFocusBase + relU * dtDu;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.075, 0.50, max(0.0, -depthErr)) * 22.0;
  float cocFar  = smoothstep(0.075, 0.54, max(0.0,  depthErr)) * 26.0;
  // Asymmetric vertical shallow-DOF falloff:
  // - Upper header & abstract featured tiles (relV > 0.060) melt smoothly into creamy upper-right bokeh!
  // - Below capsule: Row 1 of autocomplete / confirmation bar stays crisply legible, Row 2 softens gently, Row 3 & bottom melt into buttery foreground bokeh!
  float topBokeh = smoothstep(0.058, 0.250, relV) * 26.0;
  float midDropTaper = smoothstep(0.105, 0.235, -relV) * 4.2;
  float botBokeh = smoothstep(0.190, 0.410, -relV) * 26.0;
  float sideFalloff = smoothstep(0.285, 0.500, abs(relU)) * 10.0;
  float cocPx = clamp((max(cocNear, cocFar) + topBokeh + midDropTaper + botBokeh + sideFalloff) * resScale, 0.0, 36.0 * resScale);

  // Isotropic texel-coupled Nyquist mip LOD: accounts for macro lens magnification (~0.52 texels/px)
  // so VOGEL8 taps maintain silky ~1.8x overlap with ZERO blocky bilinear mip smudges!
  float texPerPx = clamp(0.5 * (length(dUvDx * uRes) + length(dUvDy * uRes)), 0.28, 1.45);
  float lod = clamp(log2(max(1.0, cocPx * texPerPx * 1.12)), 0.0, 4.55);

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
    vec3 cCoarse = sampleDisplayLin(screenUv, min(lod + 1.60, 6.0));
    vec3 cDiff = abs(cMid - cCoarse);
    float maxDiff = max(cDiff.r, max(cDiff.g, cDiff.b));
    if (cocPx > blendCap && maxDiff < 0.0020) {
      // Lossless flat-surface early-out on smooth uniform alabaster UI areas (<0.5/255 error -> zero seams!)
      screenLin = cMid;
    } else {
      vec3 bokehLin = sampleBokehVogel8(screenUv, dUvDx, dUvDy, cocPx, lod, cMid);
      // CoC-gated subtle lateral optical chromatic aberration strictly in high-contrast deep bokeh (0.0px in focus!)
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
  // 4) +1 CRAFT UPGRADE: CoC-COUPLED GAUSSIAN LCD RGB SUBPIXEL PITCH ROLL-OFF
  //    + PHYSICAL AR-GLASS DIAGONAL STUDIO SPECULAR REFLECTION + VIGNETTE
  // =========================================================================
  // Pure Gaussian CoC roll-off exp(-cocNorm^2 * 0.62) ensures sharp vertical R/G/B phosphor triads
  // strictly inside the Scheimpflug focal ribbon, smoothly melting away into defocused bokeh with ZERO moire!
  float cocNorm = cocPx / max(resScale, 1e-4);
  float inFocus = exp(-cocNorm * cocNorm * 0.62) * smoothstep(1.75, 0.20, cocNorm);
  vec2 lcdRes = vec2(960.0, 540.0);
  vec2 lcdCoord = screenUv * lcdRes;
  vec2 lcdFootprint = fwidth(lcdCoord);
  float nyquistGate = smoothstep(0.62, 0.24, max(lcdFootprint.x, lcdFootprint.y)) * smoothstep(0.45, 0.92, resScale);
  float subStrength = inFocus * nyquistGate;
  if (subStrength > 0.005) {
    vec2 cellF = fract(lcdCoord);
    // Smooth cosine-bandlimited R/G/B vertical phosphor triad (zero aliasing!)
    float subX = cellF.x * TAU;
    vec3 rgbStripe = vec3(
      1.0 + 0.038 * cos(subX),
      1.0 + 0.038 * cos(subX - TAU / 3.0),
      1.0 + 0.038 * cos(subX - 2.0 * TAU / 3.0)
    );
    // Delicate dark inter-row & inter-column pixel matrix gap
    float rowMask = 1.0 - 0.028 * exp(-pow((cellF.y - 0.5) * 6.5, 2.0));
    float colGap  = 1.0 - 0.017 * exp(-pow((cellF.x - 0.5) * 8.0, 2.0));
    screenLin *= mix(vec3(1.0), rgbStripe * rowMask * colGap, subStrength);
  }

  // Physical AR-coated matte glass display optics:
  // Deep calibrated matte scatter floor (anchors dark obsidian cursor & charcoal ink cleanly at ymin ~ 25..38, zero milky wash!)
  // + Sculpted sweeping diagonal studio overhead softbox reflection gliding visibly across screen plane & royal-cobalt Search pill!
  float lumEst = dot(screenLin, vec3(0.2126, 0.7152, 0.0722));
  // Preserve full specular legibility over mid/dark elements (Search pill, upper bokeh cards) while keeping bright alabaster 0% clip
  float sheenHeadroom = mix(1.0, 0.34, smoothstep(0.42, 0.88, lumEst));

  // Primary diagonal studio strip-softbox reflection sweeping cleanly across the tilted screen & Search button over 240f
  float softDiagA = (uv.x * 0.62 - uv.y * 0.56) - (0.01 + uCam * 0.17);
  // Crisp-feathered physical softbox window falloff (distinct glossy-matte AR ribbon, never broad muddy haze!)
  float softCoreA = exp(-(softDiagA * softDiagA) / 0.011);
  float softHaloA = exp(-(softDiagA * softDiagA) / 0.055);
  // Subtle secondary wide studio fill wrap along lower-left diagonal for 3D glass plane depth
  float softDiagB = (uv.x * 0.42 + uv.y * 0.40) - (0.34 + uCam * 0.10);
  float softBandB = exp(-(softDiagB * softDiagB) / 0.11);
  // Attenuate broad reflection lift slightly on deepest obsidian ink (lumEst < 0.012) while keeping crisp studio glare across button & glass
  float inkAnchor = mix(0.42, 1.0, smoothstep(0.004, 0.032, lumEst));
  vec3 arSheen = (
    vec3(0.056, 0.064, 0.078) * softCoreA
    + vec3(0.018, 0.021, 0.026) * softHaloA
    + vec3(0.012, 0.014, 0.018) * softBandB
  ) * sheenHeadroom * inkAnchor;

  // Authentic AR-coated matte-glass contrast floor (rich darks ymin ~ 26..36, zero crush, zero washed milky veil)
  screenLin = screenLin * 0.935 + vec3(0.0018, 0.0021, 0.0026) + arSheen;

  // Natural 100mm macro cinema lens optical edge vignette falloff (dimensional framing without gloomy corners)
  vec2 vigC = (uv - vec2(0.49, 0.50)) * vec2(1.06, 1.08);
  float vig = 1.0 - 0.195 * dot(vigC, vigC);
  screenLin *= clamp(vig, 0.79, 1.01);

  fragColor = vec4(tonemapMacroScreen(screenLin, px, uv, uFrame), 1.0);
}
`);

export const SCENE_META = {
  id: 'n51_02_macro_oblique_screen_search_bar_typing_click_dof',
  slug: 'macro_oblique_screen_search_bar_typing_click_dof',
  filename: 'Macro oblique screen minimalist search bar typing click DOF 4K.mp4',
  title: 'Macro oblique screen minimalist search bar typing click DOF 4K',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  stillFrame: 162,
  stripFrames: [24, 96, 156, 216],
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'social_ui_creator_macro',
  archetype: 'arch_macro_search_bar_typing_dof',
  archetypeUsed: 'arch_macro_search_bar_typing_dof',
  lightingGrammar: 'L14_MACRO_SCREEN_UI_DOF',
};
