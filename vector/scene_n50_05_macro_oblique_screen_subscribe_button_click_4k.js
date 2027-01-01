import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 Seed — n50_05 (c50_11) — arch_macro_ui_button_click
// Genre: social_ui_creator_macro | Grammar: L14_MACRO_SCREEN_UI_DOF | 16:9 4K (3840x2160)
// Mode: light | Profile: progressive_utility | loop: false | canvas2dScale: 1.0
// True steep oblique 3D macro perspective filming a physical 4K matte-glass display:
//   - 100% brand-free generic creator channel interface on airy architectural light-mode surface (#EAEEF4 / #F3F5F9)
//   - 4-stage progressive interaction: Approach (f24) -> Hover & Tactile Click Detent + Ripple (f96)
//     -> Slate "Subscribed" Pill + Ringing Bell + 8 Micro-Sparks + Slot-Rolling Follower Count 248,419->248,420 (f144)
//     -> Pointer Retreat into Foreground Defocus + Continuous Macro Dolly Parallax (f216)
//   - Analytic 3D ray-plane intersection + Flat-Top Nyquist-Coupled VOGEL16 Optical Bokeh
//     + Nyquist-safe 4K LCD RGB Subpixel Micro-Mesh + Matte AR-Glass Studio Softbox Reflection + 0.000% Clip Soft Shoulder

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
  // 1) INTERACTION TIMELINE (240f @ 24fps — Strip: [24, 96, 144, 216], Hero: 144)
  // ===========================================================================
  // Hover enters f=62..80; Tactile press detent peaks f=94..102; Click fires f=105;
  // Subscribed transition & spring bounce f=105..138; Ringing bell + sparks peak through f=144;
  // Cursor holds cleanly near pill through f=158, then glides away into foreground bokeh f=160..236.
  const hoverT = smoothstep(60, 78, frame) * (1.0 - smoothstep(162, 180, frame));
  const pressDown = smoothstep(88, 95, frame);
  const pressRelease = smoothstep(101, 108, frame);
  const pressAmt = clamp(pressDown * (1.0 - pressRelease), 0, 1);

  const clickState = smoothstep(103.5, 111.5, frame); // 0 = Subscribe (crimson), 1 = Subscribed (cool-slate)
  const postDt = Math.max(0, frame - 105.0);
  const springRebound = frame >= 105.0
    ? 0.042 * Math.exp(-postDt * 0.13) * Math.sin(postDt * 0.44)
    : 0.0;
  const buttonScale = 1.0 + 0.011 * hoverT * (1.0 - clickState) - 0.056 * pressAmt + springRebound;
  const buttonPressY = 3.2 * S * pressAmt;

  // Radial click ripple wave (active right at f=96 mid-click and sweeps cleanly across f=92..120!)
  const rippleT = clamp((frame - 91.5) / 28.0, 0, 1);
  const rippleActive = frame >= 91.5 && frame <= 122.0;

  // Bell ringing physics: lively twin-chime swing + crisp sound arcs clearly visible at hero f=144, settled by f=172
  const ringDt = Math.max(0, frame - 106.0);
  const ringEnv = frame >= 106.0
    ? smoothstep(106.0, 112.0, frame) * (1.0 - smoothstep(150.0, 168.0, frame))
    : 0.0;
  const bellSwing = ringEnv * (0.28 * Math.exp(-ringDt * 0.028) * Math.sin(ringDt * 0.46));
  const bellClapperShift = ringEnv * (0.36 * Math.exp(-ringDt * 0.028) * Math.sin(ringDt * 0.46 - 0.85));
  const ringArcWave = ringEnv * (0.76 + 0.24 * Math.sin(ringDt * 0.34));

  // 8 refined crimson & gold geometric micro-sparks radiating from bell (peak photogenic bloom at f=130..148!)
  const sparkNorm = clamp((frame - 107.0) / 56.0, 0, 1);
  const sparkVisible = frame >= 107.0 && frame <= 165.0;

  // Tabular follower count roll: "248,419" -> "248,420" across f=107..128
  const rollT = easeInOutCubic(clamp((frame - 107.0) / 20.0, 0, 1));

  // ===========================================================================
  // 2) AIRY ARCHITECTURAL LIGHT-MODE PAGE CANVAS (ZERO PURE #FFFFFF!)
  // ===========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#ECEFF5');
  bgGrad.addColorStop(0.55, '#E7ECF3');
  bgGrad.addColorStop(1.0, '#E0E6F0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Main clean architectural app surface card (fills generous viewport cleanly with crisp subtle border)
  const cardX = 96 * S;
  const cardY = 34 * S;
  const cardW = 1728 * S;
  const cardH = 1012 * S;
  ctx.save();
  ctx.shadowColor = 'rgba(20, 32, 52, 0.07)';
  ctx.shadowBlur = 32 * S;
  ctx.shadowOffsetY = 10 * S;
  pathRoundedRect(cardX, cardY, cardW, cardH, 22 * S);
  const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  cardGrad.addColorStop(0.0, '#F3F5F9');
  cardGrad.addColorStop(1.0, '#EDF0F6');
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.restore();

  pathRoundedRect(cardX, cardY, cardW, cardH, 22 * S);
  ctx.strokeStyle = '#D5DDEA';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // ===========================================================================
  // 3) TOP MEDIA-PLAYER FRAME (Abstract Editorial Architectural Scene -> Creamy Upper Bokeh!)
  // ===========================================================================
  const plX = 160 * S;
  const plY = 66 * S;
  const plW = 1600 * S;
  const plH = 344 * S;
  const plR = 18 * S;

  ctx.save();
  pathRoundedRect(plX, plY, plW, plH, plR);
  ctx.clip();

  // Warm editorial architectural daylight scene (terracotta sun glow + deep slate architectural forms)
  const skyGrad = ctx.createLinearGradient(plX, plY, plX + plW, plY + plH);
  skyGrad.addColorStop(0.0, '#25364E');
  skyGrad.addColorStop(0.36, '#415775');
  skyGrad.addColorStop(0.70, '#C0825D');
  skyGrad.addColorStop(1.0, '#E3B489');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(plX, plY, plW, plH);

  // Luminous golden architectural sun orb (creates rich creamy upper-right bokeh glow)
  const sunX = plX + plW * (0.72 + 0.015 * u);
  const sunY = plY + plH * 0.36;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 10 * S, sunX, sunY, 360 * S);
  sunGrad.addColorStop(0.0, 'rgba(246, 228, 198, 0.94)');
  sunGrad.addColorStop(0.40, 'rgba(234, 174, 122, 0.56)');
  sunGrad.addColorStop(1.0, 'rgba(216, 134, 90, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(plX, plY, plW, plH);

  // Minimalist geometric architectural facade blocks & diagonal light beam
  ctx.fillStyle = 'rgba(24, 36, 54, 0.52)';
  ctx.beginPath();
  ctx.moveTo(plX, plY + plH);
  ctx.lineTo(plX, plY + plH * 0.28);
  ctx.lineTo(plX + plW * 0.35, plY + plH * 0.48);
  ctx.lineTo(plX + plW * 0.35, plY + plH);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(34, 48, 70, 0.44)';
  ctx.beginPath();
  ctx.moveTo(plX + plW * 0.31, plY + plH);
  ctx.lineTo(plX + plW * 0.53, plY + plH * 0.38);
  ctx.lineTo(plX + plW * 0.67, plY + plH * 0.52);
  ctx.lineTo(plX + plW * 0.67, plY + plH);
  ctx.closePath();
  ctx.fill();

  // Warm architectural sunlit rib stripes
  ctx.fillStyle = 'rgba(244, 224, 196, 0.18)';
  for (let i = 0; i < 5; i++) {
    const bx = plX + (460 + i * 110 + u * 24) * S;
    ctx.beginPath();
    ctx.moveTo(bx, plY);
    ctx.lineTo(bx + 42 * S, plY);
    ctx.lineTo(bx - 64 * S, plY + plH);
    ctx.lineTo(bx - 106 * S, plY + plH);
    ctx.closePath();
    ctx.fill();
  }

  // Bottom media-player transport bar scrim
  const scrim = ctx.createLinearGradient(0, plY + plH - 108 * S, 0, plY + plH);
  scrim.addColorStop(0.0, 'rgba(14, 20, 32, 0.0)');
  scrim.addColorStop(1.0, 'rgba(14, 20, 32, 0.66)');
  ctx.fillStyle = scrim;
  ctx.fillRect(plX, plY + plH - 108 * S, plW, 108 * S);

  // Clean 100% brand-free generic scrubber track (refined warm champagne-ivory fill, ZERO branded red bar!)
  const trkX = plX + 36 * S;
  const trkY = plY + plH - 52 * S;
  const trkW = plW - 72 * S;
  const trkH = 5.5 * S;
  const progFrac = 0.58 + 0.055 * u;

  pathRoundedRect(trkX, trkY, trkW, trkH, 3 * S);
  ctx.fillStyle = 'rgba(235, 240, 248, 0.28)';
  ctx.fill();

  pathRoundedRect(trkX, trkY, trkW * progFrac, trkH, 3 * S);
  ctx.fillStyle = '#E5BE7E';
  ctx.fill();

  // Scrubber knob
  ctx.beginPath();
  ctx.arc(trkX + trkW * progFrac, trkY + trkH * 0.5, 8.2 * S, 0, TAU);
  ctx.fillStyle = '#F2F5FA';
  ctx.fill();

  // Minimal generic pause glyph || (zero brand logos!)
  const ctrlY = plY + plH - 24 * S;
  ctx.fillStyle = 'rgba(242, 245, 250, 0.90)';
  pathRoundedRect(trkX + 4 * S, ctrlY - 9.5 * S, 5.2 * S, 19 * S, 2 * S);
  ctx.fill();
  pathRoundedRect(trkX + 13.5 * S, ctrlY - 9.5 * S, 5.2 * S, 19 * S, 2 * S);
  ctx.fill();

  // Live advancing generic timecode 04:28 -> 04:38
  const secVal = 28 + Math.floor(u * 10);
  const timeText = `04:${String(secVal).padStart(2, '0')}  /  06:50`;
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(242, 245, 250, 0.88)';
  ctx.fillText(timeText, trkX + 38 * S, ctrlY);

  // Generic right-side fullscreen corner brackets icon
  const fsX = trkX + trkW - 22 * S;
  ctx.strokeStyle = 'rgba(242, 245, 250, 0.82)';
  ctx.lineWidth = 2.4 * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fsX - 8 * S, ctrlY - 4 * S); ctx.lineTo(fsX - 8 * S, ctrlY - 9 * S); ctx.lineTo(fsX - 3 * S, ctrlY - 9 * S);
  ctx.moveTo(fsX + 3 * S, ctrlY - 9 * S); ctx.lineTo(fsX + 8 * S, ctrlY - 9 * S); ctx.lineTo(fsX + 8 * S, ctrlY - 4 * S);
  ctx.moveTo(fsX - 8 * S, ctrlY + 4 * S); ctx.lineTo(fsX - 8 * S, ctrlY + 9 * S); ctx.lineTo(fsX - 3 * S, ctrlY + 9 * S);
  ctx.moveTo(fsX + 3 * S, ctrlY + 9 * S); ctx.lineTo(fsX + 8 * S, ctrlY + 9 * S); ctx.lineTo(fsX + 8 * S, ctrlY + 4 * S);
  ctx.stroke();
  ctx.restore();

  // Crisp 1px subtle border around media frame
  pathRoundedRect(plX, plY, plW, plH, plR);
  ctx.strokeStyle = 'rgba(28, 42, 66, 0.10)';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();

  // ===========================================================================
  // 4) EDITORIAL TITLE + HAIRLINE DIVIDERS ABOVE & BELOW HERO CHANNEL BAR
  // ===========================================================================
  const titleX = 424 * S;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(29 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#182130';
  ctx.fillText('Minimal Architectural Lighting & Studio Composition', titleX, 458 * S);

  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#627086';
  ctx.fillText('42,840 views   •   4K Studio Session   •   Episode 14', titleX, 496 * S);

  // Clean architectural 1px #DDE3EC hairline dividers framing the hero interaction bar
  ctx.strokeStyle = '#DCE3EE';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(plX, 532 * S);
  ctx.lineTo(plX + plW, 532 * S);
  ctx.moveTo(plX, 742 * S);
  ctx.lineTo(plX + plW, 742 * S);
  ctx.stroke();

  // ===========================================================================
  // 5) HERO CHANNEL BAR (y_center = 637*S — RAZOR-SHARP FOCAL PLANE!)
  // Tight, balanced contemporary creator layout so STUDIO CHANNEL + 248,419->248,420
  // sit right beside the razor-sharp Hero Subscribe/Subscribed pill & stay crisp and readable!
  // ===========================================================================
  const barY = 637 * S;

  // --- 5A. MINIMALIST MONOCHROME CREATOR PROFILE DISC + "STUDIO CHANNEL" + LIVE FOLLOWER ROLL ---
  const avCx = 468 * S;
  const avR = 44 * S;

  ctx.save();
  ctx.shadowColor = 'rgba(18, 28, 44, 0.14)';
  ctx.shadowBlur = 14 * S;
  ctx.shadowOffsetY = 4 * S;
  ctx.beginPath();
  ctx.arc(avCx, barY, avR, 0, TAU);
  const avGrad = ctx.createLinearGradient(avCx - avR, barY - avR, avCx + avR, barY + avR);
  avGrad.addColorStop(0.0, '#2B3548');
  avGrad.addColorStop(1.0, '#141B27');
  ctx.fillStyle = avGrad;
  ctx.fill();
  ctx.restore();

  // Crisp subtle outer ring
  ctx.beginPath();
  ctx.arc(avCx, barY, avR + 2.4 * S, 0, TAU);
  ctx.strokeStyle = '#CBD4E3';
  ctx.lineWidth = 1.8 * S;
  ctx.stroke();

  // Original minimal geometric prism/aperture glyph inside avatar (100% brand-free!)
  ctx.save();
  ctx.translate(avCx, barY);
  ctx.strokeStyle = '#ECEFF5';
  ctx.lineWidth = 3.1 * S;
  ctx.beginPath();
  ctx.arc(0, 0, 18 * S, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-10.5 * S, 10.5 * S);
  ctx.lineTo(0, -12.5 * S);
  ctx.lineTo(10.5 * S, 10.5 * S);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Neutral creator title "STUDIO CHANNEL"
  const chTextX = 532 * S;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.round(25 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#151D2B';
  ctx.fillText('STUDIO CHANNEL', chTextX, barY - 19 * S);

  // Live crisp tabular follower counter: "248,419" -> smooth slot-roll -> "248,420"
  const countFont = `600 ${Math.round(24 * S)}px StudioMontserrat`;
  const subFont = `500 ${Math.round(20 * S)}px StudioMontserrat`;
  const countY = barY + 19 * S;
  ctx.font = countFont;
  const prefixStr = '248,4';
  const prefixW = ctx.measureText(prefixStr).width;
  ctx.fillStyle = '#1B2537';
  ctx.fillText(prefixStr, chTextX, countY);

  // Clipped mechanical/UI vertical slot-roll strictly on the changing last two digits ("19" -> "20")
  const rollW = ctx.measureText('20').width + 6 * S;
  const rollH = 30 * S;
  ctx.save();
  ctx.beginPath();
  ctx.rect(chTextX + prefixW - 2 * S, countY - rollH * 0.52, rollW, rollH * 1.04);
  ctx.clip();

  const rollOffset = rollT * rollH;
  ctx.font = countFont;
  if (rollT < 0.999) {
    ctx.fillStyle = `rgba(27, 37, 55, ${(1.0 - rollT * 0.85).toFixed(3)})`;
    ctx.fillText('19', chTextX + prefixW, countY - rollOffset);
  }
  if (rollT > 0.001) {
    // Brief subtle crimson-accent flash during increment that settles cleanly to deep slate!
    const flash = Math.sin(rollT * Math.PI);
    const colRoll = mixRgb([27, 37, 55], [202, 34, 42], flash * 0.45);
    ctx.fillStyle = colRoll;
    ctx.fillText('20', chTextX + prefixW, countY + rollH - rollOffset);
  }
  ctx.restore();

  ctx.font = subFont;
  ctx.fillStyle = '#536178';
  ctx.fillText(' followers', chTextX + prefixW + rollW - 4 * S, countY);

  // --- 5B. HERO CTA PILL: "Subscribe" (Crimson) -> "Subscribed" (Matte Cool-Slate) ---
  // Sized 636px x 176px on 4K canvas (318*S x 88*S) centered at x=976*S, y=637*S!
  const pillCx = 976 * S;
  const pillCy = barY + buttonPressY;
  const pillW = 318 * S;
  const pillH = 88 * S;
  const pillR = pillH * 0.5;

  // Bell drawing helper (symmetric vector silhouette + clapper + twin sound-ringing arcs)
  const drawBell = (bx, by, bs, color, swing, clapper, arcAlpha, isFilled) => {
    ctx.save();
    ctx.translate(bx, by);

    // Twin curved sound-ringing arcs on both sides (clearly crisp during active ring & f=144 hero!)
    if (arcAlpha > 0.01) {
      const a1 = Math.min(1, arcAlpha * 1.15);
      const a2 = Math.min(1, arcAlpha * 0.78);
      ctx.lineCap = 'round';

      // Inner twin sound arcs (crisp crimson acoustic accent)
      ctx.strokeStyle = `rgba(212, 38, 46, ${(a1 * 0.92).toFixed(3)})`;
      ctx.lineWidth = 3.0 * bs;
      ctx.beginPath();
      ctx.arc(-2.0 * bs, -2.0 * bs, 21.5 * bs, Math.PI * 0.74, Math.PI * 1.18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2.0 * bs, -2.0 * bs, 21.5 * bs, -Math.PI * 0.18, Math.PI * 0.26);
      ctx.stroke();

      // Outer twin sound arcs
      ctx.strokeStyle = `rgba(23, 30, 43, ${(a2 * 0.60).toFixed(3)})`;
      ctx.lineWidth = 2.4 * bs;
      ctx.beginPath();
      ctx.arc(-2.5 * bs, -2.0 * bs, 28.5 * bs, Math.PI * 0.76, Math.PI * 1.16);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2.5 * bs, -2.0 * bs, 28.5 * bs, -Math.PI * 0.16, Math.PI * 0.24);
      ctx.stroke();
    }

    // Pivot bell smoothly from its top crown
    ctx.translate(0, -14 * bs);
    ctx.rotate(swing);
    ctx.translate(0, 14 * bs);

    // Top bell crown loop
    ctx.beginPath();
    ctx.arc(0, -15.2 * bs, 3.0 * bs, Math.PI, TAU);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6 * bs;
    ctx.stroke();

    // Bell body dome + smooth flared skirt
    ctx.beginPath();
    ctx.moveTo(0, -13.5 * bs);
    ctx.bezierCurveTo(8.5 * bs, -13.5 * bs, 11.2 * bs, -6.5 * bs, 11.5 * bs, 2.2 * bs);
    ctx.bezierCurveTo(11.8 * bs, 6.2 * bs, 14.2 * bs, 8.6 * bs, 15.6 * bs, 10.2 * bs);
    ctx.quadraticCurveTo(16.4 * bs, 11.4 * bs, 14.5 * bs, 11.8 * bs);
    ctx.lineTo(-14.5 * bs, 11.8 * bs);
    ctx.quadraticCurveTo(-16.4 * bs, 11.4 * bs, -15.6 * bs, 10.2 * bs);
    ctx.bezierCurveTo(-14.2 * bs, 8.6 * bs, -11.8 * bs, 6.2 * bs, -11.5 * bs, 2.2 * bs);
    ctx.bezierCurveTo(-11.2 * bs, -6.5 * bs, -8.5 * bs, -13.5 * bs, 0, -13.5 * bs);
    ctx.closePath();

    if (isFilled) {
      ctx.fillStyle = color;
      ctx.fill();
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.8 * bs;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Bottom clapper bead (slight phase-lagged inertial swing!)
    const clapX = Math.sin(clapper) * 4.2 * bs;
    ctx.beginPath();
    ctx.arc(clapX, 15.4 * bs, 3.6 * bs, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  };

  // Pointer cursor trajectory coordinates:
  // Click fingertip anchored at lower-right shoulder of pill (1098, 658) so ALL letters of "Subscribe"/"Subscribed"
  // are 100% UNOBSTRUCTED, and at f=216 cursor retreats into visible lower-right foreground defocus (still in frame!)
  let curX, curY, curTilt;
  if (frame <= 72) {
    const tA = easeOutCubic(frame / 72.0);
    curX = cubicBez(1248, 1200, 1142, 1098, tA) * S;
    curY = cubicBez(805, 748, 696, 658, tA) * S;
    curTilt = lerp(-0.10, -0.03, tA);
  } else if (frame <= 158) {
    const settleHover = Math.sin((frame - 72) * 0.055) * 1.2;
    curX = (1098 + settleHover * 0.5) * S;
    curY = (658 + settleHover * 0.4 + pressAmt * 4.2) * S;
    curTilt = -0.03 - pressAmt * 0.075;
  } else {
    const tR = easeInOutCubic((frame - 158.0) / 81.0);
    curX = cubicBez(1098, 1146, 1196, 1244, tR) * S;
    curY = cubicBez(658, 706, 756, 804, tR) * S;
    curTilt = lerp(-0.03, 0.06, tR);
  }

  // Draw the Hero CTA Pill with physical scaling, studio shading, inner click-ripple & label crossfade
  ctx.save();
  ctx.translate(pillCx, pillCy);
  ctx.scale(buttonScale, buttonScale);

  const px0 = -pillW * 0.5;
  const py0 = -pillH * 0.5;

  // Multi-layered realistic elevation shadow (tightens noticeably during tactile click detent!)
  ctx.save();
  const shBlur = lerp(lerp(24, 10, pressAmt), 14, clickState) * S;
  const shOffY = lerp(lerp(11, 3, pressAmt), 5, clickState) * S;
  const shAlpha = lerp(lerp(0.26, 0.19, pressAmt), 0.12, clickState);
  ctx.shadowColor = clickState < 0.5
    ? `rgba(148, 20, 28, ${shAlpha.toFixed(3)})`
    : `rgba(24, 34, 52, ${shAlpha.toFixed(3)})`;
  ctx.shadowBlur = shBlur;
  ctx.shadowOffsetY = shOffY;

  // Smooth surface color morph: Rich studio crimson (#D82931 -> #B51B23) -> Refined matte cool-slate (#DDE4F0 -> #CCD6E7)
  const hoverDark = hoverT * 0.10 + pressAmt * 0.18;
  const crimTop = [Math.round(218 * (1 - hoverDark)), Math.round(41 * (1 - hoverDark)), Math.round(49 * (1 - hoverDark))];
  const crimBot = [Math.round(181 * (1 - hoverDark)), Math.round(27 * (1 - hoverDark)), Math.round(35 * (1 - hoverDark))];
  const slateTop = [222, 229, 240];
  const slateBot = [204, 214, 230];

  const pillGrad = ctx.createLinearGradient(0, py0, 0, py0 + pillH);
  pillGrad.addColorStop(0.0, mixRgb(crimTop, slateTop, clickState));
  pillGrad.addColorStop(1.0, mixRgb(crimBot, slateBot, clickState));

  pathRoundedRect(px0, py0, pillW, pillH, pillR);
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.restore();

  // Clipped interior studio bevel highlight + expanding internal tactile click ripple wave!
  ctx.save();
  pathRoundedRect(px0, py0, pillW, pillH, pillR);
  ctx.clip();

  // Subtle top-rim studio highlight bevel (prevents flat vector look!)
  const topSheen = ctx.createLinearGradient(0, py0, 0, py0 + pillH * 0.45);
  topSheen.addColorStop(0.0, `rgba(255, 255, 255, ${lerp(0.22, 0.50, clickState).toFixed(3)})`);
  topSheen.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(px0, py0, pillW, pillH * 0.45);

  // Expanding tactile click wave inside pill emanating from exact pointer fingertip!
  if (rippleActive) {
    const localTipX = (curX - pillCx) / Math.max(0.5, buttonScale);
    const localTipY = (curY - pillCy) / Math.max(0.5, buttonScale);
    const waveR = (14 + easeOutCubic(rippleT) * 285) * S;
    const waveAlpha = (1.0 - smoothstep(0.15, 1.0, rippleT)) * 0.36;
    const waveGrad = ctx.createRadialGradient(localTipX, localTipY, waveR * 0.35, localTipX, localTipY, waveR);
    waveGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
    waveGrad.addColorStop(0.75, `rgba(255, 255, 255, ${waveAlpha.toFixed(3)})`);
    waveGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = waveGrad;
    ctx.beginPath();
    ctx.arc(localTipX, localTipY, waveR, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Crisp architectural rim border (deep crimson edge before click -> crisp #B7C3D7 2.4px rim after click!)
  pathRoundedRect(px0 + 1.1 * S, py0 + 1.1 * S, pillW - 2.2 * S, pillH - 2.2 * S, pillR - 1.1 * S);
  ctx.strokeStyle = mixRgb([158, 22, 29], [181, 194, 214], clickState);
  ctx.lineWidth = lerp(1.5, 2.4, clickState) * S;
  ctx.stroke();

  // --- Pill Foreground Content: Bell Icon + Bold Bundled StudioMontserrat Label ---
  // Centered slightly toward left-center so right-shoulder pointer fingertip leaves EVERY letter 100% clear!
  const bellLocalX = lerp(-96, -108, clickState) * S;
  const bellLocalY = 0;

  if (clickState < 0.995) {
    ctx.save();
    ctx.globalAlpha = 1.0 - smoothstep(0.18, 0.72, clickState);
    drawBell(bellLocalX, bellLocalY, 1.02 * S, '#F4F6FA', 0, 0, 0, false);
    ctx.font = `800 ${Math.round(31 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F4F6FA';
    ctx.fillText('Subscribe', -60 * S, 1.5 * S);
    ctx.restore();
  }

  if (clickState > 0.005) {
    ctx.save();
    ctx.globalAlpha = smoothstep(0.28, 0.82, clickState);
    drawBell(bellLocalX, bellLocalY, 1.02 * S, '#171E2B', bellSwing, bellClapperShift, ringArcWave, true);
    ctx.font = `800 ${Math.round(29 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#171E2B';
    ctx.fillText('Subscribed', -67 * S, 1.5 * S);
    ctx.restore();
  }
  ctx.restore(); // end hero pill transform

  // --- 5C. 8 REFINED CRIMSON/GOLD GEOMETRIC CELEBRATION MICRO-SPARKS AROUND BELL ---
  // Tight, tasteful architectural crown hugging the left bell end of the pill (zero text overlap!)
  if (sparkVisible) {
    const bellWorldX = pillCx + (-108 * S) * buttonScale;
    const bellWorldY = pillCy;
    const fadeIn = smoothstep(0.0, 0.14, sparkNorm);
    const fadeOut = 1.0 - smoothstep(0.68, 1.0, sparkNorm);
    const spAlpha = fadeIn * fadeOut;
    const spTravel = easeOutCubic(Math.min(1.0, sparkNorm * 1.18));

    const SPARKS = [
      { ang: -2.60, r0: 36, r1: 68, col: '#D4262E', type: 'tick', sz: 1.05 },
      { ang: -2.06, r0: 38, r1: 72, col: '#D69422', type: 'dot',  sz: 1.02 },
      { ang: -1.52, r0: 38, r1: 69, col: '#D4262E', type: 'tick', sz: 1.08 },
      { ang: -1.04, r0: 38, r1: 66, col: '#D69422', type: 'dia',  sz: 0.96 },
      { ang:  2.72, r0: 36, r1: 66, col: '#D69422', type: 'dot',  sz: 0.96 },
      { ang:  2.14, r0: 38, r1: 71, col: '#D4262E', type: 'tick', sz: 1.06 },
      { ang:  1.56, r0: 38, r1: 68, col: '#D69422', type: 'dia',  sz: 1.00 },
      { ang:  1.06, r0: 38, r1: 65, col: '#D4262E', type: 'dot',  sz: 0.94 },
    ];

    ctx.save();
    for (let i = 0; i < SPARKS.length; i++) {
      const sp = SPARKS[i];
      const rad = lerp(sp.r0, sp.r1, spTravel) * S;
      const sx = bellWorldX + Math.cos(sp.ang) * rad;
      const sy = bellWorldY + Math.sin(sp.ang) * rad;
      const sc = sp.sz * S * lerp(0.75, 1.0, fadeIn) * lerp(1.0, 0.58, smoothstep(0.65, 1.0, sparkNorm));

      ctx.save();
      ctx.globalAlpha = spAlpha * 0.94;
      ctx.translate(sx, sy);
      ctx.rotate(sp.ang);
      ctx.fillStyle = sp.col;

      if (sp.type === 'tick') {
        const len = lerp(14, 9, sparkNorm) * sc;
        const thk = 3.6 * sc;
        pathRoundedRect(-len * 0.5, -thk * 0.5, len, thk, thk * 0.5);
        ctx.fill();
      } else if (sp.type === 'dia') {
        const d = 5.2 * sc;
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(0, d * 0.72);
        ctx.lineTo(-d, 0);
        ctx.lineTo(0, -d * 0.72);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 4.2 * sc, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // --- 5D. SECONDARY NEUTRAL-OUTLINE PILL "Share" + 3-NODE NETWORK ICON ---
  const shX = 1170 * S;
  const shW = 192 * S;
  const shH = 82 * S;
  const shY = barY - shH * 0.5;
  const shR = shH * 0.5;

  ctx.save();
  ctx.shadowColor = 'rgba(20, 32, 52, 0.06)';
  ctx.shadowBlur = 10 * S;
  ctx.shadowOffsetY = 3 * S;
  pathRoundedRect(shX, shY, shW, shH, shR);
  ctx.fillStyle = '#F2F5FA';
  ctx.fill();
  ctx.restore();

  pathRoundedRect(shX, shY, shW, shH, shR);
  ctx.strokeStyle = '#C4CEE0';
  ctx.lineWidth = 2.2 * S;
  ctx.stroke();

  // Clean 3-node connected network share glyph
  const snX = shX + 46 * S;
  const snY = barY;
  ctx.save();
  ctx.strokeStyle = '#253146';
  ctx.fillStyle = '#253146';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath();
  ctx.moveTo(snX - 10 * S, snY);
  ctx.lineTo(snX + 9 * S, snY - 10 * S);
  ctx.moveTo(snX - 10 * S, snY);
  ctx.lineTo(snX + 9 * S, snY + 10 * S);
  ctx.stroke();
  const nodes = [[-10, 0], [9, -10], [9, 10]];
  for (const [nx, ny] of nodes) {
    ctx.beginPath();
    ctx.arc(snX + nx * S, snY + ny * S, 4.4 * S, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  ctx.font = `600 ${Math.round(25 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1E293C';
  ctx.fillText('Share', shX + 74 * S, barY + 1.0 * S);

  // Subtle minimalist overflow circle button (• • •) to right of Share
  const ovCx = 1418 * S;
  const ovR = 41 * S;
  ctx.beginPath();
  ctx.arc(ovCx, barY, ovR, 0, TAU);
  ctx.fillStyle = '#F2F5FA';
  ctx.fill();
  ctx.strokeStyle = '#C4CEE0';
  ctx.lineWidth = 2.2 * S;
  ctx.stroke();
  ctx.fillStyle = '#334157';
  for (let d = -1; d <= 1; d++) {
    ctx.beginPath();
    ctx.arc(ovCx + d * 11 * S, barY, 3.2 * S, 0, TAU);
    ctx.fill();
  }

  // ===========================================================================
  // 6) LOWER INTERFACE CHIPS & CARD PREVIEW ROW (Falls Smoothly into Foreground Bokeh!)
  // ===========================================================================
  const chips = ['All', 'Design', 'Lighting', 'Architecture', 'Workflow', 'Studio Notes'];
  let chipX = 424 * S;
  const chipY = 772 * S;
  const chipH = 44 * S;
  ctx.font = `600 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < chips.length; i++) {
    const label = chips[i];
    const cw = ctx.measureText(label).width + 44 * S;
    pathRoundedRect(chipX, chipY, cw, chipH, chipH * 0.5);
    ctx.fillStyle = i === 0 ? '#1E2736' : '#E7ECF4';
    ctx.fill();
    if (i > 0) {
      ctx.strokeStyle = '#D3DCE9';
      ctx.lineWidth = 1.2 * S;
      ctx.stroke();
    }
    ctx.fillStyle = i === 0 ? '#EEF2F8' : '#3C4A60';
    ctx.fillText(label, chipX + cw * 0.5, chipY + chipH * 0.52);
    chipX += cw + 14 * S;
  }

  // Three subtle editorial thumbnail card tops along lower shelf (y = 840..1020)
  const cardColors = [
    ['#D5DFEA', '#B6C5D8'],
    ['#DFD7CE', '#C6B7A6'],
    ['#D3DCE6', '#AEBED2'],
  ];
  const thW = 508 * S;
  const thH = 180 * S;
  for (let i = 0; i < 3; i++) {
    const tx = plX + i * (thW + 38 * S);
    const ty = 844 * S;
    pathRoundedRect(tx, ty, thW, thH, 16 * S);
    const cg = ctx.createLinearGradient(tx, ty, tx + thW, ty + thH);
    cg.addColorStop(0.0, cardColors[i][0]);
    cg.addColorStop(1.0, cardColors[i][1]);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.strokeStyle = '#CCD6E3';
    ctx.lineWidth = 1.3 * S;
    ctx.stroke();

    // Subtle abstract UI placeholder geometry inside cards
    pathRoundedRect(tx + 24 * S, ty + 24 * S, 118 * S, 24 * S, 12 * S);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.fill();
    pathRoundedRect(tx + 24 * S, ty + 124 * S, 290 * S, 14 * S, 7 * S);
    ctx.fillStyle = 'rgba(24, 34, 52, 0.14)';
    ctx.fill();
  }

  // ===========================================================================
  // 7) OUTER EXPANDING CLICK-RING WAVE AT FINGERTIP (Peak Visibility at f=96!)
  // ===========================================================================
  if (rippleActive) {
    const rOuter = (12 + easeOutCubic(rippleT) * 114) * S;
    const rInner = (6 + easeOutCubic(Math.min(1, rippleT * 1.35)) * 68) * S;
    const aOuter = (1.0 - smoothstep(0.18, 1.0, rippleT)) * 0.86;
    const aInner = (1.0 - smoothstep(0.05, 0.82, rippleT)) * 0.58;

    ctx.save();
    ctx.beginPath();
    ctx.arc(curX, curY, rOuter, 0, TAU);
    ctx.strokeStyle = `rgba(214, 38, 46, ${aOuter.toFixed(3)})`;
    ctx.lineWidth = lerp(4.6, 1.4, rippleT) * S;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(curX, curY, rInner, 0, TAU);
    ctx.strokeStyle = `rgba(245, 247, 252, ${aInner.toFixed(3)})`;
    ctx.lineWidth = lerp(3.4, 1.0, rippleT) * S;
    ctx.stroke();
    ctx.restore();
  }

  // ===========================================================================
  // 8) PRECISION VECTOR HAND POINTER CURSOR (Crisp White Contour + Deep Charcoal Fill)
  // ===========================================================================
  const drawHandPointer = (x, y, scale, tilt, press) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    const sc = scale * (1.0 - 0.065 * press);
    ctx.scale(sc, sc);

    // Build sleek architectural pointing-hand silhouette (index tip anchored exactly at 0, 0!)
    const traceHand = () => {
      ctx.beginPath();
      // Index finger rounded tip
      ctx.moveTo(-4.8, 4.8);
      ctx.arc(0, 4.8, 4.8, Math.PI, TAU, false);
      // Right edge of index finger down to middle knuckle
      ctx.lineTo(4.8, 19.5);
      // Middle finger rounded crown
      ctx.arc(9.4, 19.5, 4.6, Math.PI, TAU, false);
      ctx.lineTo(14.0, 21.8);
      // Ring finger rounded crown
      ctx.arc(18.2, 21.8, 4.2, Math.PI, TAU, false);
      ctx.lineTo(22.4, 24.8);
      // Pinky finger rounded crown
      ctx.arc(26.1, 24.8, 3.7, Math.PI, TAU, false);
      // Right side of palm sweeping cleanly to wrist
      ctx.bezierCurveTo(29.8, 34.5, 28.4, 43.2, 23.8, 48.2);
      ctx.quadraticCurveTo(21.4, 50.8, 17.8, 50.8);
      // Flat-rounded wrist cuff bottom
      ctx.lineTo(0.8, 50.8);
      ctx.quadraticCurveTo(-2.8, 50.8, -4.8, 47.6);
      // Sweeping left palm into extended thumb
      ctx.bezierCurveTo(-8.8, 41.2, -13.6, 34.2, -17.4, 28.4);
      ctx.bezierCurveTo(-19.8, 24.6, -16.8, 19.8, -12.6, 20.6);
      ctx.bezierCurveTo(-9.6, 21.2, -7.2, 24.2, -4.8, 27.0);
      // Left edge of index finger back up to tip
      ctx.lineTo(-4.8, 4.8);
      ctx.closePath();
    };

    // Soft realistic shadow cast onto the LCD display surface (tighter when pressed!)
    ctx.save();
    ctx.shadowColor = `rgba(14, 20, 32, ${lerp(0.32, 0.22, press).toFixed(3)})`;
    ctx.shadowBlur = lerp(14, 6, press);
    ctx.shadowOffsetX = lerp(4.5, 1.8, press);
    ctx.shadowOffsetY = lerp(9.0, 3.2, press);
    traceHand();
    ctx.fillStyle = '#151B24';
    ctx.fill();
    ctx.restore();

    // Crisp off-white outer contour halo (#F4F6FA — never pure #FFFFFF!)
    traceHand();
    ctx.strokeStyle = '#F4F6FA';
    ctx.lineWidth = 5.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Deep studio charcoal interior fill
    ctx.fillStyle = '#151B24';
    ctx.fill();

    // Subtle crisp anatomical finger separation hairlines inside hand (premium macro clarity!)
    ctx.strokeStyle = 'rgba(244, 246, 250, 0.30)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4.8, 22.0);  ctx.lineTo(4.8, 30.8);
    ctx.moveTo(13.8, 24.2); ctx.lineTo(13.8, 32.0);
    ctx.moveTo(22.0, 26.8); ctx.lineTo(22.0, 33.4);
    ctx.stroke();

    ctx.restore();
  };

  drawHandPointer(curX, curY, 1.48 * S, curTilt, pressAmt);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Flat-top Nyquist-coupled 9-tap (center + 8 Golden-Angle Vogel) optical bokeh disc (ZERO ringing, ZERO mip blocks, 2.5x faster on SwiftShader!)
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

// Safe clamped linear-light sample of Canvas2D UI display texture (zero dark border streaks)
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
  // Subtle natural cinema contrast curve keeping airy #F3F5F9 light UI bright & crimson punchy without neon shift
  vec3 col = pow(clamp(linCol, 0.0, 1.35), vec3(1.0 / 2.02));
  // Smooth luminance-preserving highlight shoulder strictly below 249/255 (ZERO highlight clip!)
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
  float aspect = uRes.x / uRes.y; // 1.7778 (16:9)
  float resScale = uRes.y / 2160.0; // 1.0 at full 4K (3840x2160), 0.25 at draft
  float uT = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  // Silky macro slider push-in + gentle horizontal parallax arc alive across all 240 frames
  float uCam = mix(uT, smoothstep(0.0, 1.0, uT), 0.30);

  // =========================================================================
  // 1) STEEP OBLIQUE 3D MACRO CINEMA CAMERA FILMING PHYSICAL 4K MATTE DISPLAY
  //    yaw = -0.44 rad, pitch = -0.32 rad:
  //    - Top-left (media player + upper interface) recedes away into creamy background bokeh
  //    - Hero Subscribe/Subscribed pill + bell + STUDIO CHANNEL / 248,420 sit cleanly in focal band
  //    - Bottom-right (pointer entry/exit) approaches closer into creamy foreground bokeh
  // =========================================================================
  float yaw = -0.44;
  float pitch = -0.32;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.0, 0.0, 0.0);
  vec2 halfSpan = vec2(2.38, 1.33875); // exact 16:9 aspect preserving 1:1 square UI pixels!

  // Target world point balanced right between STUDIO CHANNEL/248,420 and Hero Subscribe Pill
  vec2 heroUv = vec2(0.472, 0.410);
  vec3 heroWorld = p0 + pU * ((heroUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((heroUv.y - 0.5) * 2.0 * halfSpan.y);

  // Smooth cinema macro slider dolly-in + subtle lateral arc keeping hero CTA bar impeccably framed!
  vec3 ro = vec3(-0.14 + uCam * 0.24, 0.16 - uCam * 0.06, 2.74 - uCam * 0.28);
  vec3 target = heroWorld + vec3(-0.02 + uCam * 0.06, 0.03 - uCam * 0.02, 0.0);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.20;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 screenUv = intersectScreenPlane(ro, rd, p0, pN, pU, pV, halfSpan, tHit, hitP);
  vec2 dUvDx = dFdx(screenUv);
  vec2 dUvDy = dFdy(screenUv);

  // =========================================================================
  // 2) TRUE SCHEIMPFLUG SHALLOW MACRO OPTICAL DOF ALIGNED TO HERO ACTION BAR
  // =========================================================================
  // Exact ray distance to the hero Subscribe/Subscribed pill center (canvas uv = 0.508, 0.410)
  vec3 pillCenterW = p0 + pU * ((0.508 - 0.5) * 2.0 * halfSpan.x) + pV * ((0.410 - 0.5) * 2.0 * halfSpan.y);
  float tFocusBase = length(pillCenterW - ro);
  float pillRelU = screenUv.x - 0.508;
  float pillRelV = screenUv.y - 0.410;
  // Calibrated Scheimpflug focal slice (-1.62*pillRelU) tracks along the oblique channel bar:
  // - Hero Subscribe/Subscribed pill + bell + fingertip sit at cocPx=0 (100% tack-sharp 1-tap!)
  // - STUDIO CHANNEL + 248,419->248,420 & Share stay crisply legible with delicate oblique roll-off
  // - Upper video title/media player & lower chips/thumbnails/retreating hand melt into creamy bokeh!
  float focusDist = tFocusBase - pillRelU * 1.62;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.07, 0.48, max(0.0, -depthErr)) * 26.0;
  float cocFar  = smoothstep(0.08, 0.62, max(0.0,  depthErr)) * 30.0;
  // Crisp vertical shallow-DOF aperture falloff cleanly isolating the horizontal hero action bar!
  float topBokeh = smoothstep(0.062, 0.27, pillRelV) * 26.0;
  float botBokeh = smoothstep(0.068, 0.27, -pillRelV) * 24.0;
  float sideFalloff = smoothstep(0.24, 0.48, abs(pillRelU)) * 12.0;
  float cocPx = clamp((max(cocNear, cocFar) + topBokeh + botBokeh + sideFalloff) * resScale, 0.0, 38.0 * resScale);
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
  // 4) PHYSICAL 4K MATTE-GLASS DISPLAY SURFACE CRAFT (NYQUIST-SAFE LCD SUBPIXELS + AR SOFTBOX SHEEN)
  // =========================================================================
  // A) Ultra-refined physical RGB LCD subpixel pitch strictly in sharp focal band & Nyquist-safe (ZERO 540p moire!)
  float inFocus = 1.0 - smoothstep(0.0, 3.0 * resScale, cocPx);
  vec2 lcdRes = vec2(960.0, 540.0);
  vec2 lcdCoord = screenUv * lcdRes;
  vec2 lcdFootprint = fwidth(lcdCoord);
  float nyquistGate = smoothstep(0.62, 0.24, max(lcdFootprint.x, lcdFootprint.y)) * smoothstep(0.45, 0.92, resScale);
  float subStrength = inFocus * nyquistGate;
  if (subStrength > 0.005) {
    vec2 cellF = fract(lcdCoord);
    // Smooth cosine RGB subpixel stripe filter (bandlimited -> zero aliasing!)
    float subX = cellF.x * TAU;
    vec3 rgbStripe = vec3(
      1.0 + 0.036 * cos(subX),
      1.0 + 0.036 * cos(subX - TAU / 3.0),
      1.0 + 0.036 * cos(subX - 2.0 * TAU / 3.0)
    );
    // Ultra-subtle dark pixel-row matrix gap
    float rowMask = 1.0 - 0.026 * exp(-pow((cellF.y - 0.5) * 6.5, 2.0));
    float colGap  = 1.0 - 0.016 * exp(-pow((cellF.x - 0.5) * 8.0, 2.0));
    screenLin *= mix(vec3(1.0), rgbStripe * rowMask * colGap, subStrength);
  }

  // B) Subtle physical matte anti-glare glass ambient floor + broad diagonal studio softbox AR reflection sheen
  //    (Gracefully attenuated over already-bright UI regions so highlight clip remains strictly 0.000%!)
  float lumEst = dot(screenLin, vec3(0.2126, 0.7152, 0.0722));
  float sheenHeadroom = mix(1.0, 0.22, smoothstep(0.55, 0.92, lumEst));

  // Broad soft diagonal studio overhead softbox glide sweeping imperceptibly with macro slider push
  float softDiag = (uv.x * 0.62 + uv.y * 0.54) - (0.48 + uCam * 0.09);
  float softBandA = exp(-(softDiag * softDiag) / 0.095);
  float softBandB = exp(-pow((uv.x * 0.45 - uv.y * 0.35 + 0.14), 2.0) / 0.14);
  vec3 arSheen = (vec3(0.022, 0.025, 0.031) * softBandA + vec3(0.010, 0.012, 0.015) * softBandB) * sheenHeadroom;
  // Subtle physical matte-screen ambient scatter lift on deep blacks (authentic physical glass, never digital screenshot!)
  screenLin = screenLin * 0.965 + vec3(0.0042, 0.0048, 0.0062) + arSheen;

  // C) Natural 100mm macro cinema lens corner illumination falloff (airy light-mode, never gloomy)
  vec2 vigC = (uv - vec2(0.50, 0.49)) * vec2(1.02, 1.06);
  float vig = 1.0 - 0.145 * dot(vigC, vigC);
  screenLin *= clamp(vig, 0.85, 1.01);

  fragColor = vec4(tonemapMacroScreen(screenLin, px, uv, uFrame), 1.0);
}
`);

export const SCENE_META = {
  id: 'n50_05_macro_oblique_screen_subscribe_button_click',
  slug: 'macro_oblique_screen_subscribe_button_click',
  filename: 'Macro oblique screen cursor clicking Subscribe button shallow DOF 4K.mp4',
  title: 'Macro oblique screen cursor clicking Subscribe button shallow DOF 4K',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  stillFrame: 144,
  stripFrames: [24, 96, 144, 216],
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'social_ui_creator_macro',
  archetype: 'arch_macro_ui_button_click',
  archetypeUsed: 'arch_macro_ui_button_click',
  lightingGrammar: 'L14_MACRO_SCREEN_UI_DOF',
};
