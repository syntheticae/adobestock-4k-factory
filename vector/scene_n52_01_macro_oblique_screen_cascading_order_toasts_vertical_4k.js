import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 Seed #8 of 10 — n52_01 (c51_02) — arch_macro_notification_toast_dof
// Genre: social_ui_creator_macro | Grammar: L14_MACRO_SCREEN_UI_DOF | 9:16 Vertical 4K (2160x3840)
// Mode: light | Profile: progressive_utility | loop: false | canvas2dScale: 1.0
// True steep oblique 3D macro perspective filming a physical vertical 4K matte-glass display:
//   - Distinct opposite oblique macro vantage vs n50_08: yaw=-0.51 rad (~-29.2 deg), pitch=-0.34 rad (~-19.5 deg)
//     sweeping smoothly rightward & closer across 240 frames (ZERO sin(t) rocking wiggle!)
//   - 100% brand-free minimalist light-mode commerce storefront surface (#EEF2F7 -> #E4EAF3, 0% clip)
//   - Upper defocused dark-navy-to-teal storefront revenue summary banner -> creamy high-contrast upper bokeh
//   - Crisp LIVE ACTIVITY header with live unread counter pill updating 1 -> 2 -> 3 in sync with arrivals
//   - 3 Hero elevated notification toasts cascading top-to-bottom into razor-sharp Scheimpflug focal band:
//       f28:  Toast 1 locked in ("New Order Confirmed" · "+$148.00" · "Just now"), unread badge 1
//       f98:  Toast 2 cascades into center focal slot ("Payment Received" · "+$320.50"), unread badge 2
//       f160: Toast 3 locks into lower-hero slot ("Daily Goal Reached" · "125% Target" + glowing dot), badge 3
//       f218: All 3 toasts settled with updated timestamps (5s/3s/2s ago), shimmer sweep & oblique camera glide
//   - Analytic 3D ray-plane intersection + exact analytic Scheimpflug dtDu/dtDv + 9-tap Nyquist VOGEL8 bokeh
//     + CoC-coupled Gaussian LCD RGB subpixel pitch roll-off + drifting AR softbox sheen + TPDF dither (<=248/255)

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

  // Critically-damped smooth tactile spring overshoot entrance (ZERO jittery wiggle!)
  const evalToastEnter = (startF, durF) => {
    const rawT = (frame - startF) / durF;
    if (rawT <= 0) return { vis: 0, yOff: -44 * S, scale: 0.945, glow: 0 };
    const t = clamp(rawT, 0, 1);
    const damped = 1.0 - Math.exp(-6.0 * t) * Math.cos(t * Math.PI * 1.42);
    const settle = lerp(damped, 1.0, smoothstep(0.76, 1.0, t));
    const vis = smoothstep(0.0, 0.24, t);
    const yOff = (1.0 - settle) * -44.0 * S;
    const scale = lerp(0.945, 1.0, settle);
    const glow = smoothstep(0.04, 0.30, t) * (1.0 - smoothstep(0.58, 1.0, t));
    return { vis, yOff, scale, glow };
  };

  // ===========================================================================
  // 1) PROGRESSIVE CASCADE TIMELINE (240f @ 24fps | Strip: [28,98,160,218] | Still: 160)
  // ===========================================================================
  const t1 = evalToastEnter(6, 26);    // Locked crisp by f28
  const t2 = evalToastEnter(70, 28);   // Locked crisp by f98
  const t3 = evalToastEnter(128, 30);  // Locked crisp by f160 (Hero Still!)

  // Gentle fresh-arrival accent rim glow peaking softly right around arrival & fading cleanly by f218
  const t3HeroAura = smoothstep(134, 154, frame) * (1.0 - smoothstep(172, 206, frame));

  const unreadCount = frame >= 130 ? 3 : (frame >= 72 ? 2 : (frame >= 8 ? 1 : 0));
  const badgePop =
    (frame >= 8 && frame < 24 ? Math.sin(clamp((frame - 8) / 14, 0, 1) * Math.PI) * 0.14 : 0) +
    (frame >= 72 && frame < 88 ? Math.sin(clamp((frame - 72) / 14, 0, 1) * Math.PI) * 0.14 : 0) +
    (frame >= 130 && frame < 146 ? Math.sin(clamp((frame - 130) / 14, 0, 1) * Math.PI) * 0.14 : 0);

  // Live revenue counter updating seamlessly in upper defocused storefront banner
  const revAdd1 = smoothstep(8, 28, frame) * 148.0;
  const revAdd2 = smoothstep(72, 94, frame) * 320.5;
  const revAdd3 = smoothstep(155, 228, frame) * 124.0;
  const liveRev = 4820.0 + revAdd1 + revAdd2 + revAdd3;
  const revFmt = `$${liveRev.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const livePulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  // Chronological timestamp transitions across f28 -> f98 -> f160 -> f218
  const ts1 = frame < 84 ? 'Just now' : (frame < 176 ? '2s ago' : '5s ago');
  const ts2 = frame < 134 ? 'Just now' : (frame < 192 ? '1s ago' : '3s ago');
  const ts3 = frame < 196 ? 'Now' : '2s ago';

  // Gentle diagonal pearl specular shimmer gliding across settled toasts (f182..238 -> vivid at f218!)
  const shimmerProg = clamp((frame - 182) / 54, 0, 1);
  const shimmerAlpha = smoothstep(0.0, 0.20, shimmerProg) * (1.0 - smoothstep(0.80, 1.0, shimmerProg));

  // ===========================================================================
  // 2) SEAMLESS LIGHT-MODE STUDIO STOREFRONT DISPLAY CANVAS (ZERO PURE #FFFFFF!)
  // ===========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#EFF3F8');
  bgGrad.addColorStop(0.50, '#E9EFF6');
  bgGrad.addColorStop(1.0, '#E1E8F2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient architectural sky-emerald glow softly lifting center hero zone
  const ambGlow = ctx.createRadialGradient(540 * S, 940 * S, 60 * S, 540 * S, 940 * S, 620 * S);
  ambGlow.addColorStop(0.0, 'rgba(248, 250, 253, 0.55)');
  ambGlow.addColorStop(0.55, 'rgba(236, 243, 252, 0.16)');
  ambGlow.addColorStop(1.0, 'rgba(236, 243, 252, 0.0)');
  ctx.fillStyle = ambGlow;
  ctx.fillRect(0, 0, W, H);

  // Balanced architectural viewport content column (generous left & right breathing margins through f240!)
  const colX = 230 * S;
  const colW = 620 * S;

  // Faint peripheral desktop/tablet screen divider hairlines extending off-column so tilted edges never look empty
  ctx.strokeStyle = 'rgba(182, 196, 216, 0.34)';
  ctx.lineWidth = 1.2 * S;
  ctx.beginPath();
  ctx.moveTo(0, 322 * S);
  ctx.lineTo(W, 322 * S);
  ctx.stroke();

  // ===========================================================================
  // 3) UPPER DEFOCUSED STOREFRONT CONTEXT (y=252..540 -> RICH HIGH-CONTRAST UPPER BOKEH!)
  // ===========================================================================
  // Minimal brand-free storefront top nav bar (deeply defocused upper context)
  const topNavY = 286 * S;
  ctx.save();
  pathRoundedRect(colX, topNavY - 18 * S, 36 * S, 36 * S, 10 * S);
  ctx.fillStyle = '#13243B';
  ctx.fill();
  // Minimalist geometric storefront arch glyph (100% brand-free)
  ctx.strokeStyle = '#E8F0FA';
  ctx.lineWidth = 2.4 * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(colX + 18 * S, topNavY - 2 * S, 7.2 * S, Math.PI, TAU);
  ctx.stroke();
  pathRoundedRect(colX + 10 * S, topNavY - 2 * S, 16 * S, 11 * S, 2.5 * S);
  ctx.fillStyle = '#34D399';
  ctx.fill();
  ctx.restore();

  ctx.font = `800 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#182438';
  ctx.fillText('COMMERCE HUB', colX + 48 * S, topNavY - 5 * S);
  ctx.font = `500 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#62738B';
  ctx.fillText('Storefront Overview', colX + 48 * S, topNavY + 13 * S);

  // Right neutral utility status pill in top nav
  const navPillW = 112 * S;
  pathRoundedRect(colX + colW - navPillW, topNavY - 15 * S, navPillW, 30 * S, 15 * S);
  ctx.fillStyle = '#E1EAE7';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(colX + colW - navPillW + 17 * S, topNavY, 4.2 * S, 0, TAU);
  ctx.fillStyle = '#0D946B';
  ctx.fill();
  ctx.font = `600 ${Math.round(12.5 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0F5C44';
  ctx.fillText('ONLINE', colX + colW - navPillW + 29 * S, topNavY + 0.5 * S);

  // Upper Dark-Navy-to-Teal Revenue Summary Banner (y=342..534 -> dissolves into lush cinema upper bokeh!)
  const banX = colX;
  const banY = 342 * S;
  const banW = colW;
  const banH = 192 * S;
  const banR = 24 * S;

  ctx.save();
  ctx.shadowColor = 'rgba(14, 28, 48, 0.14)';
  ctx.shadowBlur = 28 * S;
  ctx.shadowOffsetY = 10 * S;
  pathRoundedRect(banX, banY, banW, banH, banR);
  const banGrad = ctx.createLinearGradient(banX, banY, banX + banW, banY + banH);
  banGrad.addColorStop(0.0, '#10213A');
  banGrad.addColorStop(0.54, '#183757');
  banGrad.addColorStop(1.0, '#1E5466');
  ctx.fillStyle = banGrad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathRoundedRect(banX, banY, banW, banH, banR);
  ctx.clip();

  // Warm champagne-amber bokeh highlight orb drifting gently across upper-right of banner
  const orbX = banX + banW * (0.82 - 0.04 * u);
  const orbY = banY + banH * 0.30;
  const orbGrad = ctx.createRadialGradient(orbX, orbY, 8 * S, orbX, orbY, 195 * S);
  orbGrad.addColorStop(0.0, 'rgba(246, 198, 118, 0.42)');
  orbGrad.addColorStop(0.45, 'rgba(52, 211, 153, 0.16)');
  orbGrad.addColorStop(1.0, 'rgba(20, 42, 68, 0.0)');
  ctx.fillStyle = orbGrad;
  ctx.fillRect(banX, banY, banW, banH);

  // Rising emerald revenue sparkline inside right half of banner
  const spX = banX + banW * 0.48;
  const spW = banW * 0.46;
  const spBot = banY + banH - 26 * S;
  const spTop = banY + 52 * S;
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const f = i / 14;
    const gx = spX + f * spW;
    const gy = lerp(spBot - 14 * S, spTop + 12 * S, Math.pow(f, 1.32) * (0.76 + 0.24 * u) + 0.06 * Math.sin(f * 8.0));
    pts.push([gx, gy]);
  }
  ctx.beginPath();
  ctx.moveTo(pts[0][0], spBot + 16 * S);
  for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineTo(pts[pts.length - 1][0], spBot + 16 * S);
  ctx.closePath();
  const areaG = ctx.createLinearGradient(0, spTop, 0, spBot + 16 * S);
  areaG.addColorStop(0.0, 'rgba(52, 211, 153, 0.34)');
  areaG.addColorStop(1.0, 'rgba(52, 211, 153, 0.0)');
  ctx.fillStyle = areaG;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = '#4ADE80';
  ctx.lineWidth = 3.2 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Banner text telemetry (live updating revenue figure!)
  ctx.font = `600 ${Math.round(14 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(203, 222, 240, 0.78)';
  ctx.fillText('TODAY\'S NET SALES', banX + 30 * S, banY + 46 * S);

  ctx.font = `800 ${Math.round(42 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#F3F7FC';
  ctx.fillText(revFmt, banX + 28 * S, banY + 102 * S);

  // Subtle emerald growth pill inside banner
  pathRoundedRect(banX + 30 * S, banY + 138 * S, 134 * S, 28 * S, 14 * S);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
  ctx.fill();
  ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#6EE7B7';
  ctx.fillText('+24.8% vs avg', banX + 46 * S, banY + 152.5 * S);
  ctx.restore();

  pathRoundedRect(banX, banY, banW, banH, banR);
  ctx.strokeStyle = 'rgba(216, 232, 248, 0.18)';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();

  // ===========================================================================
  // 4) SECTION HEADER + LIVE UNREAD COUNTER PILL (y=592 -> UPDATES 1 -> 2 -> 3!)
  // ===========================================================================
  const hdrY = 592 * S;

  // Pulsing live emerald dot + bold section title
  ctx.beginPath();
  ctx.arc(colX + 10 * S, hdrY, (6.5 + livePulse * 3.5) * S, 0, TAU);
  ctx.fillStyle = `rgba(16, 185, 129, ${(0.24 * (1.0 - livePulse * 0.5)).toFixed(3)})`;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(colX + 10 * S, hdrY, 4.6 * S, 0, TAU);
  ctx.fillStyle = '#0D946B';
  ctx.fill();

  ctx.font = `800 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#182438';
  ctx.fillText('LIVE ORDER STREAM', colX + 26 * S, hdrY + 0.5 * S);

  // Right-aligned Live Unread Counter Pill ("1 Unread" -> "2 Unread" -> "3 Unread") with balanced padding & arrival pop!
  const pillW = 152 * S;
  const pillH = 38 * S;
  const pillCx = colX + colW - pillW * 0.5;
  const pillCy = hdrY;

  ctx.save();
  ctx.translate(pillCx, pillCy);
  const pScale = 1.0 + badgePop;
  ctx.scale(pScale, pScale);

  ctx.save();
  ctx.shadowColor = 'rgba(15, 28, 52, 0.08)';
  ctx.shadowBlur = 12 * S;
  ctx.shadowOffsetY = 4 * S;
  pathRoundedRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
  ctx.fillStyle = '#F6F9FC';
  ctx.fill();
  ctx.restore();

  pathRoundedRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
  ctx.strokeStyle = unreadCount >= 3 ? '#9ADCC4' : '#CCD8E8';
  ctx.lineWidth = 1.5 * S;
  ctx.stroke();

  // Crisp minimalist bell vector glyph on left of unread pill
  const blX = -pillW * 0.5 + 24 * S;
  ctx.strokeStyle = '#334660';
  ctx.lineWidth = 2.0 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.arc(blX, -2.5 * S, 5.5 * S, Math.PI, TAU);
  ctx.lineTo(blX + 6.8 * S, 5.2 * S);
  ctx.lineTo(blX - 6.8 * S, 5.2 * S);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(blX, 7.2 * S, 1.8 * S, 0, Math.PI);
  ctx.stroke();

  // Bold circular live unread badge updating 1 -> 2 -> 3
  const cntCx = blX + 27 * S;
  ctx.beginPath();
  ctx.arc(cntCx, 0, 12.5 * S, 0, TAU);
  ctx.fillStyle = unreadCount >= 3 ? '#0D946B' : (unreadCount === 2 ? '#1D56E0' : '#13243B');
  ctx.fill();

  ctx.font = `800 ${Math.round(14.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F5F8FC';
  ctx.fillText(String(Math.max(1, unreadCount)), cntCx, 0.8 * S);

  ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#25354D';
  ctx.fillText('Unread', cntCx + 20 * S, 0.5 * S);
  ctx.restore();

  // ===========================================================================
  // 5) SUBTLE MUTED STOREFRONT ACTIVITY SURFACE BEHIND FLOATING TOAST STACK (y=626..1250)
  //    Clean genuine architectural storefront summary rows (ZERO skeleton slop!),
  //    recessed gently behind the wider floating notification toasts for layered Z-elevation!
  // ===========================================================================
  const bgCardY = 628 * S;
  const bgCardH = 616 * S;
  pathRoundedRect(colX + 12 * S, bgCardY, colW - 24 * S, bgCardH, 22 * S);
  ctx.fillStyle = 'rgba(244, 247, 251, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(202, 214, 229, 0.46)';
  ctx.lineWidth = 1.3 * S;
  ctx.stroke();

  // Soft muted background storefront summary rows (clean context visible at f28 & f98 beneath floating toasts!)
  const bgRows = [
    { tag: 'RECENT DISPATCH', title: 'Standard Parcel · #4089', sub: 'Warehouse A · Confirmed', val: '$94.00', col: '#90A8C2' },
    { tag: 'HOURLY VELOCITY', title: 'Checkout Queue · 42 Active', sub: 'Avg Basket · $124.80', val: '+18.4%', col: '#8BA8C6' },
    { tag: 'STORE TRAFFIC', title: 'Active Visitors · 1,420', sub: 'Direct Channel · Live Sync', val: '98.4% Up', col: '#96B0A8' },
  ];
  for (let r = 0; r < bgRows.length; r++) {
    const ry = bgCardY + (22 + r * 204) * S;
    const br = bgRows[r];
    if (r > 0) {
      ctx.strokeStyle = 'rgba(205, 217, 232, 0.62)';
      ctx.lineWidth = 1.2 * S;
      ctx.beginPath();
      ctx.moveTo(colX + 34 * S, ry - 10 * S);
      ctx.lineTo(colX + colW - 34 * S, ry - 10 * S);
      ctx.stroke();
    }
    // Soft muted circular glyph disc
    ctx.beginPath();
    ctx.arc(colX + 62 * S, ry + 84 * S, 24 * S, 0, TAU);
    ctx.fillStyle = 'rgba(216, 226, 239, 0.72)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(colX + 62 * S, ry + 84 * S, 9 * S, 0, TAU);
    ctx.fillStyle = br.col;
    ctx.fill();

    // Subtle muted architectural labels
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(11.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#8A9BB2';
    ctx.fillText(br.tag, colX + 106 * S, ry + 54 * S);
    ctx.font = `600 ${Math.round(19.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#6B7E96';
    ctx.fillText(br.title, colX + 106 * S, ry + 86 * S);
    ctx.font = `500 ${Math.round(14.5 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#8A9BB2';
    ctx.fillText(br.sub, colX + 106 * S, ry + 116 * S);

    ctx.font = `600 ${Math.round(16 * S)}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#73869E';
    ctx.fillText(br.val, colX + colW - 38 * S, ry + 86 * S);
  }

  // ===========================================================================
  // 6) LOWER FOREGROUND BOKEH ZONE (y=1278..1720 -> CREAMY FOREGROUND BOKEH!)
  //    Drawn BEFORE hero toasts so Toast 3 casts its physical elevation shadow cleanly onto it!
  // ===========================================================================
  const footY = 1280 * S;
  const footH = 208 * S;
  ctx.save();
  ctx.shadowColor = 'rgba(16, 28, 48, 0.055)';
  ctx.shadowBlur = 22 * S;
  ctx.shadowOffsetY = 8 * S;
  pathRoundedRect(colX, footY, colW, footH, 22 * S);
  ctx.fillStyle = '#F5F8FC';
  ctx.fill();
  ctx.restore();
  pathRoundedRect(colX, footY, colW, footH, 22 * S);
  ctx.strokeStyle = '#D3DDE9';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();

  ctx.font = `800 ${Math.round(15.5 * S)}px StudioMontserrat`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#3F5068';
  ctx.fillText('FULFILLMENT & CONVERSION', colX + 28 * S, footY + 36 * S);

  const convVal = (84.2 + 6.4 * u).toFixed(1);
  ctx.font = `800 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#142034';
  ctx.fillText(`${convVal}%`, colX + colW - 28 * S, footY + 36 * S);

  const fBars = [
    { label: 'Express Checkout', frac: 0.78 + 0.12 * u, col: '#0D946B', track: '#DDF1EA' },
    { label: 'Verified Payments', frac: 0.68 + 0.16 * u, col: '#1D56E0', track: '#DFE9FC' },
    { label: 'Daily Target Pace', frac: 0.72 + 0.18 * u, col: '#D97706', track: '#FAECD5' },
  ];
  for (let i = 0; i < fBars.length; i++) {
    const by = footY + (78 + i * 44) * S;
    const bx = colX + 28 * S;
    const bw = colW - 56 * S;
    const bh = 12 * S;
    ctx.font = `600 ${Math.round(13.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#5F7088';
    ctx.fillText(fBars[i].label, bx, by - 12 * S);
    pathRoundedRect(bx, by, bw, bh, bh * 0.5);
    ctx.fillStyle = fBars[i].track;
    ctx.fill();
    pathRoundedRect(bx, by, bw * clamp(fBars[i].frac, 0.15, 0.96), bh, bh * 0.5);
    ctx.fillStyle = fBars[i].col;
    ctx.fill();
  }

  // Twin bottom storefront KPI channel tiles melting into soft foreground bokeh
  const subY = 1514 * S;
  const subH = 166 * S;
  const subW = (colW - 22 * S) * 0.5;
  const subPals = [
    { c0: '#DCE6F4', c1: '#B8CBE4', tag: 'DIRECT STORE', val: '186 Orders', ink: '#183358' },
    { c0: '#ECE4D8', c1: '#D5C3AC', tag: 'REPEAT RATE', val: '41.6%', ink: '#4A341C' },
  ];
  for (let i = 0; i < 2; i++) {
    const tx = colX + i * (subW + 22 * S);
    const sp = subPals[i];
    pathRoundedRect(tx, subY, subW, subH, 20 * S);
    const tg = ctx.createLinearGradient(tx, subY, tx + subW, subY + subH);
    tg.addColorStop(0.0, sp.c0);
    tg.addColorStop(1.0, sp.c1);
    ctx.fillStyle = tg;
    ctx.fill();
    ctx.strokeStyle = '#C7D3E3';
    ctx.lineWidth = 1.4 * S;
    ctx.stroke();

    ctx.font = `600 ${Math.round(13 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = sp.ink;
    ctx.fillText(sp.tag, tx + 24 * S, subY + 40 * S);
    ctx.font = `800 ${Math.round(30 * S)}px StudioMontserrat`;
    ctx.fillText(sp.val, tx + 24 * S, subY + 104 * S);
  }

  // ===========================================================================
  // 7) 3 HERO ELEVATED NOTIFICATION TOASTS CASCADING INTO RAZOR-SHARP FOCAL PLANE
  // ===========================================================================
  const cardW = colW;
  const cardH = 188 * S;
  const cardGap = 24 * S;
  const cardR = 26 * S;
  const baseToastY = 630 * S;

  const drawHeroToast = (slotIndex, anim, cfg) => {
    if (anim.vis <= 0.004) return;
    const cy = baseToastY + slotIndex * (cardH + cardGap) + cardH * 0.5 + anim.yOff;
    const cx = colX + cardW * 0.5;
    const x0 = -cardW * 0.5;
    const y0 = -cardH * 0.5;

    ctx.save();
    ctx.globalAlpha = anim.vis;
    ctx.translate(cx, cy);
    ctx.scale(anim.scale, anim.scale);

    // Elevation Pass 1: Wide multi-directional ambient + studio key shadow onto underlying screen
    ctx.save();
    ctx.shadowColor = 'rgba(13, 24, 44, 0.135)';
    ctx.shadowBlur = 40 * S;
    ctx.shadowOffsetX = -6 * S;
    ctx.shadowOffsetY = 18 * S;
    pathRoundedRect(x0, y0, cardW, cardH, cardR);
    const cGrad = ctx.createLinearGradient(0, y0, 0, y0 + cardH);
    cGrad.addColorStop(0.0, '#FAFBFD');
    cGrad.addColorStop(0.55, '#F6F9FC');
    cGrad.addColorStop(1.0, '#EFF4FA');
    ctx.fillStyle = cGrad;
    ctx.fill();
    ctx.restore();

    // Elevation Pass 2: Tight crisp physical contact shadow directly beneath card lip
    ctx.save();
    ctx.shadowColor = 'rgba(13, 24, 44, 0.068)';
    ctx.shadowBlur = 10 * S;
    ctx.shadowOffsetY = 4 * S;
    pathRoundedRect(x0, y0, cardW, cardH, cardR);
    ctx.fillStyle = '#F8FAFD';
    ctx.fill();
    ctx.restore();

    // Clipped subtle top frosted glass rim highlight + gentle settled specular sheen sweep (f176..236)
    ctx.save();
    pathRoundedRect(x0, y0, cardW, cardH, cardR);
    ctx.clip();

    // Top studio rim highlight (gives tactile physical floating-glass depth!)
    const topRim = ctx.createLinearGradient(0, y0, 0, y0 + 22 * S);
    topRim.addColorStop(0.0, 'rgba(255, 255, 255, 0.72)');
    topRim.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = topRim;
    ctx.fillRect(x0, y0, cardW, 22 * S);

    // Subtle colored atmospheric corner whisper behind circular icon badge
    const iconWash = ctx.createRadialGradient(x0 + 62 * S, 0, 12 * S, x0 + 62 * S, 0, 170 * S);
    iconWash.addColorStop(0.0, cfg.washRgba);
    iconWash.addColorStop(1.0, 'rgba(248, 250, 253, 0.0)');
    ctx.fillStyle = iconWash;
    ctx.fillRect(x0, y0, 240 * S, cardH);

    // Gentle diagonal pearl glass shimmer gliding smoothly across all 3 toasts around f218
    if (shimmerAlpha > 0.005) {
      const shOffset = lerp(-cardW * 0.85, cardW * 0.95, clamp(shimmerProg * 1.25 - slotIndex * 0.14, 0, 1));
      ctx.save();
      ctx.translate(shOffset, 0);
      ctx.rotate(-0.32);
      const sg = ctx.createLinearGradient(-72 * S, 0, 72 * S, 0);
      sg.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
      sg.addColorStop(0.5, `rgba(255, 255, 255, ${(0.42 * shimmerAlpha).toFixed(3)})`);
      sg.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      ctx.fillStyle = sg;
      ctx.fillRect(-72 * S, -cardH, 144 * S, cardH * 2);
      ctx.restore();
    }
    ctx.restore();

    // Single crisp 1.5px hairline border (delicately tinted on arrival, settling to refined slate #CBD6E6)
    pathRoundedRect(x0, y0, cardW, cardH, cardR);
    ctx.strokeStyle = mixRgb([201, 212, 228], cfg.accentRgb, Math.max(anim.glow * 0.55, cfg.extraAura || 0));
    ctx.lineWidth = 1.5 * S;
    ctx.stroke();

    // --- LEFT CIRCULAR ICON BADGE ---
    const icCx = x0 + 56 * S;
    const icCy = 0;
    const outerR = 34 * S;
    const innerR = 24 * S;

    ctx.beginPath();
    ctx.arc(icCx, icCy, outerR, 0, TAU);
    const haloG = ctx.createLinearGradient(icCx - outerR, icCy - outerR, icCx + outerR, icCy + outerR);
    haloG.addColorStop(0.0, cfg.haloTop);
    haloG.addColorStop(1.0, cfg.haloBot);
    ctx.fillStyle = haloG;
    ctx.fill();
    ctx.strokeStyle = cfg.haloStroke;
    ctx.lineWidth = 1.5 * S;
    ctx.stroke();

    // Inner deep jewel circular medallion with studio top bevel sheen
    ctx.save();
    ctx.shadowColor = cfg.medShadow;
    ctx.shadowBlur = 12 * S;
    ctx.shadowOffsetY = 4 * S;
    ctx.beginPath();
    ctx.arc(icCx, icCy, innerR, 0, TAU);
    const medG = ctx.createLinearGradient(icCx, icCy - innerR, icCx, icCy + innerR);
    medG.addColorStop(0.0, cfg.medTop);
    medG.addColorStop(1.0, cfg.medBot);
    ctx.fillStyle = medG;
    ctx.fill();
    ctx.restore();

    // Tactile top-inner glass enamel specular crescent inside medallion (micro-craft at 1:1 4K crop!)
    ctx.save();
    ctx.beginPath();
    ctx.arc(icCx, icCy, innerR - 1.5 * S, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.lineWidth = 2.0 * S;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Draw crisp geometric vector glyph inside medallion
    cfg.drawGlyph(icCx, icCy);

    // Optional glowing emerald status dot on Toast 3 badge lower-right rim!
    if (cfg.statusDot) {
      const dotX = icCx + 22 * S;
      const dotY = icCy + 22 * S;
      ctx.beginPath();
      ctx.arc(dotX, dotY, (11.0 + livePulse * 3.8) * S, 0, TAU);
      ctx.fillStyle = `rgba(16, 185, 129, ${(0.30 * (1.0 - livePulse * 0.45)).toFixed(3)})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dotX, dotY, 7.8 * S, 0, TAU);
      ctx.fillStyle = '#F7FAFD';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dotX, dotY, 5.4 * S, 0, TAU);
      ctx.fillStyle = '#10B981';
      ctx.fill();
    }

    // --- CENTER TYPOGRAPHY COLUMN (Kicker + Bold Title + Clean Subtitle) ---
    const tx = x0 + 106 * S;
    const rightEdge = x0 + cardW - 22 * S;

    // Top micro-kicker + right-aligned timestamp
    ctx.beginPath();
    ctx.arc(tx + 4.2 * S, y0 + 44 * S, 3.6 * S, 0, TAU);
    ctx.fillStyle = cfg.kickerCol;
    ctx.fill();

    ctx.font = `600 ${Math.round(12 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = cfg.kickerCol;
    ctx.fillText(cfg.kicker, tx + 14 * S, y0 + 44.5 * S);

    ctx.font = `500 ${Math.round(14 * S)}px StudioMontserrat`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#5F7088';
    ctx.fillText(cfg.timestamp, rightEdge - 2 * S, y0 + 44.5 * S);

    // Subtle live emerald pulse dot beside "Now" on Toast 3
    if (cfg.timestamp === 'Now') {
      const nw = ctx.measureText('Now').width;
      ctx.beginPath();
      ctx.arc(rightEdge - nw - 12 * S, y0 + 44.5 * S, 3.4 * S, 0, TAU);
      ctx.fillStyle = '#10B981';
      ctx.fill();
    }

    // Bold dark obsidian-slate headline (anchors tonal floor cleanly at ymin ~ 25..38!)
    ctx.font = `800 ${Math.round(23.5 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0B1324';
    ctx.fillText(cfg.title, tx, y0 + 91 * S);

    // Clean subtitle
    ctx.font = `500 ${Math.round(16.8 * S)}px StudioMontserrat`;
    ctx.fillStyle = '#475870';
    ctx.fillText(cfg.subtitle, tx, y0 + 132 * S);

    // --- RIGHT-ALIGNED BOLD COLOR-CODED VALUE PILL ---
    const pillFsz = Math.round((cfg.pillFont || 19.5) * S);
    ctx.font = `800 ${pillFsz}px StudioMontserrat`;
    const pTxtW = ctx.measureText(cfg.pillText).width;
    const vpW = pTxtW + 26 * S;
    const vpH = 44 * S;
    const vpX = rightEdge - vpW;
    const vpY = y0 + 109 * S - vpH * 0.5;

    pathRoundedRect(vpX, vpY, vpW, vpH, vpH * 0.5);
    ctx.fillStyle = cfg.pillBg;
    ctx.fill();
    ctx.strokeStyle = cfg.pillStroke;
    ctx.lineWidth = 1.4 * S;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = cfg.pillInk;
    ctx.fillText(cfg.pillText, vpX + vpW * 0.5, vpY + vpH * 0.52);

    ctx.restore();
  };

  // Toast 1: Emerald-Teal Checkmark — "New Order Confirmed" (+$148.00)
  drawHeroToast(0, t1, {
    kicker: 'ORDER ALERT',
    kickerCol: '#0B8560',
    timestamp: ts1,
    title: 'New Order Confirmed',
    subtitle: 'Express Checkout · 3 Items',
    pillText: '+$148.00',
    pillBg: '#DFF6ED',
    pillStroke: '#96DAC1',
    pillInk: '#076E4E',
    accentRgb: [13, 148, 107],
    washRgba: 'rgba(16, 185, 129, 0.085)',
    haloTop: '#DFF7EE',
    haloBot: '#C4EEDF',
    haloStroke: '#96DFC5',
    medShadow: 'rgba(8, 118, 84, 0.28)',
    medTop: '#10A87A',
    medBot: '#087A57',
    statusDot: false,
    drawGlyph: (cx, cy) => {
      ctx.strokeStyle = '#F5F8FC';
      ctx.lineWidth = 4.2 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 10.5 * S, cy + 0.8 * S);
      ctx.lineTo(cx - 2.6 * S, cy + 8.6 * S);
      ctx.lineTo(cx + 11.4 * S, cy - 7.6 * S);
      ctx.stroke();
    },
  });

  // Toast 2: Sapphire-Cobalt Shopping Bag — "Payment Received" (+$320.50)
  drawHeroToast(1, t2, {
    kicker: 'SETTLEMENT',
    kickerCol: '#1A52D8',
    timestamp: ts2,
    title: 'Payment Received',
    subtitle: 'Verified Settlement · #4092',
    pillText: '+$320.50',
    pillBg: '#E2ECFE',
    pillStroke: '#A4C3FA',
    pillInk: '#1544BC',
    accentRgb: [29, 86, 224],
    washRgba: 'rgba(37, 99, 235, 0.085)',
    haloTop: '#E2EDFE',
    haloBot: '#C9DCFD',
    haloStroke: '#A3C2FA',
    medShadow: 'rgba(21, 64, 181, 0.28)',
    medTop: '#2563EB',
    medBot: '#1542B8',
    statusDot: false,
    drawGlyph: (cx, cy) => {
      // Crisp brand-free geometric payment/shopping bag glyph
      ctx.strokeStyle = '#F5F8FC';
      ctx.lineWidth = 3.0 * S;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy - 6.5 * S, 5.8 * S, Math.PI, TAU);
      ctx.stroke();
      pathRoundedRect(cx - 11.0 * S, cy - 5.2 * S, 22.0 * S, 17.6 * S, 3.8 * S);
      ctx.stroke();
      // Subtle crisp receipt/clasp horizontal accent inside bag
      ctx.beginPath();
      ctx.moveTo(cx - 4.2 * S, cy + 2.2 * S);
      ctx.lineTo(cx + 4.2 * S, cy + 2.2 * S);
      ctx.stroke();
    },
  });

  // Toast 3: Warm Amber-Gold Milestone Star + Glowing Emerald Status Dot — "Daily Goal Reached" (125% Target)
  drawHeroToast(2, t3, {
    kicker: 'MILESTONE',
    kickerCol: '#B66006',
    timestamp: ts3,
    title: 'Daily Goal Reached',
    subtitle: 'Store Conversion · +24.8%',
    pillText: '125% Target',
    pillFont: 17.5,
    pillBg: '#FDF0D7',
    pillStroke: '#ECC17C',
    pillInk: '#964B05',
    accentRgb: [217, 119, 6],
    extraAura: t3HeroAura * 0.22,
    washRgba: 'rgba(217, 119, 6, 0.088)',
    haloTop: '#FEF2DC',
    haloBot: '#FBE2B6',
    haloStroke: '#F0C67F',
    medShadow: 'rgba(180, 83, 9, 0.28)',
    medTop: '#E58A0C',
    medBot: '#B85906',
    statusDot: true,
    drawGlyph: (cx, cy) => {
      // Crisp 5-point geometric achievement star
      const outer = 12.2 * S;
      const inner = 5.4 * S;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outer : inner;
        const px = cx + Math.cos(ang) * r;
        const py = cy + 0.8 * S + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = '#FAF7F0';
      ctx.fill();
    },
  });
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

// Flat-top Nyquist-coupled VOGEL8 linear-light optical bokeh reusing pre-fetched center tap cMid (centerW = 0.78)
vec3 sampleBokehVogel8(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod, vec3 cMid) {
  vec3 acc = cMid * 0.78;
  float wSum = 0.78;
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
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 vertical)
  float resScale = uRes.x / 2160.0; // 1.0 at full 4K vertical (2160x3840), 0.25 at draft (540x960)
  float uT = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  // Silky macro cinema dolly-in + smooth lateral slider glide (ZERO sin(t) rocking wiggle!)
  float uCam = mix(uT, smoothstep(0.0, 1.0, uT), 0.30);

  // =========================================================================
  // 1) STEEP OBLIQUE 3D MACRO CAMERA FILMING VERTICAL 4K MATTE DISPLAY
  //    yaw = -0.50 rad (-28.6 deg), pitch = -0.34 rad (-19.5 deg) -> mirrored opposite n50_08!
  //    - Generous horizontal margins on BOTH left & right across all 240 frames (0% edge clipping!)
  // =========================================================================
  float yaw = -0.50;
  float pitch = -0.34;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.0, 0.0, 0.0);
  vec2 halfSpan = vec2(1.34, 2.382222); // exact 9:16 aspect preserving 1:1 square UI pixels!

  // Balanced center target over hero toast cascade (x=540 -> u=0.500, y=932 -> v=0.515)
  vec2 deckUv = vec2(0.500, 0.516);
  vec3 deckWorld = p0 + pU * ((deckUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((deckUv.y - 0.5) * 2.0 * halfSpan.y);

  // Smooth continuous oblique macro glide rightward & closer (ZERO oscillation!)
  vec3 ro = vec3(-0.28 + uCam * 0.24, -0.22 + uCam * 0.14, 5.10 - uCam * 0.34);
  vec3 target = deckWorld + vec3(-0.01 + uCam * 0.015, 0.05 - uCam * 0.075, 0.0);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.02;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 screenUv = intersectScreenPlane(ro, rd, p0, pN, pU, pV, halfSpan, tHit, hitP);
  vec2 dUvDx = dFdx(screenUv);
  vec2 dUvDy = dFdy(screenUv);

  // =========================================================================
  // 2) EXACT ANALYTIC SCHEIMPFLUG SHALLOW MACRO DOF TRACKING CASCADE HERO
  //    - f28:  focusV ~ 0.602 -> Toast 1 & unread badge razor-sharp
  //    - f98:  focusV ~ 0.532 -> Toast 2 razor-sharp center lock, unread badge cleanly readable
  //    - f160: focusV ~ 0.518 -> Toast 2 tack-sharp + crisp macro taper on Toast 1/3 + readable badge 3
  //    - Upper dark-navy revenue banner & entire lower fulfillment card -> buttery cinema bokeh!
  // =========================================================================
  float focusV = mix(0.604, 0.518, smoothstep(0.08, 0.56, uT));
  vec2 heroFocusUv = vec2(0.500, focusV);
  vec3 heroFocusW = p0 + pU * ((heroFocusUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((heroFocusUv.y - 0.5) * 2.0 * halfSpan.y);
  vec3 focusVec = heroFocusW - ro;
  float tFocusBase = length(focusVec);
  vec3 focusRayDir = focusVec / max(tFocusBase, 1e-4);
  float relU = screenUv.x - heroFocusUv.x;
  float relV = screenUv.y - heroFocusUv.y;

  // First-order analytic Scheimpflug plane derivatives along horizontal toast width (pU) & vertical cascade (pV)
  float dtDu = dot(pU * (2.0 * halfSpan.x), focusRayDir);
  float dtDv = dot(pV * (2.0 * halfSpan.y), focusRayDir);
  float focusDist = tFocusBase + relU * (dtDu * 0.95) + relV * (dtDv * 0.58);
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.11, 0.64, max(0.0, -depthErr)) * 22.0;
  float cocFar  = smoothstep(0.09, 0.58, max(0.0,  depthErr)) * 26.0;
  float topBokeh = smoothstep(0.175, 0.315, relV) * 28.0;
  float midTaper = smoothstep(0.105, 0.190, abs(relV)) * 2.2;
  float botBokeh = smoothstep(0.135, 0.295, -relV) * 30.0;
  float sideFalloff = smoothstep(0.32, 0.50, abs(relU)) * 9.0;
  float cocPx = clamp((max(cocNear, cocFar) + topBokeh + midTaper + botBokeh + sideFalloff) * resScale, 0.0, 36.0 * resScale);

  // Nyquist-coupled mip LOD guarantees silky flat-top VOGEL8 bokeh with ZERO mip blocks or ringing!
  float texPerPx = clamp(0.5 * (length(dUvDx * uRes) + length(dUvDy * uRes)), 0.32, 1.45);
  float lod = clamp(log2(max(1.0, cocPx * max(0.84, texPerPx * 1.12))), 0.0, 4.75);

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
      screenLin = cMid;
    } else {
      vec3 bokehLin = sampleBokehVogel8(screenUv, dUvDx, dUvDy, cocPx, lod, cMid);
      // CoC-gated subtle lateral optical chromatic aberration strictly in high-contrast far bokeh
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
  // 4) CoC-COUPLED GAUSSIAN LCD RGB SUBPIXEL PITCH ROLL-OFF + DRIFTING AR STUDIO SHEEN
  // =========================================================================
  float cocNorm = cocPx / max(resScale, 1e-4);
  float inFocus = exp(-cocNorm * cocNorm * 0.65) * smoothstep(1.70, 0.20, cocNorm);
  vec2 lcdRes = vec2(540.0, 960.0);
  vec2 lcdCoord = screenUv * lcdRes;
  vec2 lcdFootprint = fwidth(lcdCoord);
  float nyquistGate = smoothstep(0.62, 0.24, max(lcdFootprint.x, lcdFootprint.y)) * smoothstep(0.45, 0.92, resScale);
  float subStrength = inFocus * nyquistGate;
  if (subStrength > 0.005) {
    vec2 cellF = fract(lcdCoord);
    float subX = cellF.x * TAU;
    vec3 rgbStripe = vec3(
      1.0 + 0.038 * cos(subX),
      1.0 + 0.038 * cos(subX - TAU / 3.0),
      1.0 + 0.038 * cos(subX - 2.0 * TAU / 3.0)
    );
    float rowMask = 1.0 - 0.028 * exp(-pow((cellF.y - 0.5) * 6.5, 2.0));
    float colGap  = 1.0 - 0.017 * exp(-pow((cellF.x - 0.5) * 8.0, 2.0));
    screenLin *= mix(vec3(1.0), rgbStripe * rowMask * colGap, subStrength);
  }

  // Physical AR-coated matte-glass reflection & calibrated contrast floor (ymin ~ 25..38, 0% clip!)
  float lumEst = dot(screenLin, vec3(0.2126, 0.7152, 0.0722));
  float sheenHeadroom = mix(1.0, 0.38, smoothstep(0.44, 0.88, lumEst));

  // Primary sweeping diagonal studio overhead softbox specular band gliding across tilted glass
  float softDiagA = (uv.x * 0.58 + uv.y * 0.54) - (0.34 + uCam * 0.28);
  float softCoreA = exp(-(softDiagA * softDiagA) / 0.012);
  float softHaloA = exp(-(softDiagA * softDiagA) / 0.062);
  float softDiagB = (uv.x * 0.44 - uv.y * 0.46) - (-0.16 + uCam * 0.12);
  float softBandB = exp(-(softDiagB * softDiagB) / 0.12);
  float inkAnchor = mix(0.42, 1.0, smoothstep(0.004, 0.034, lumEst));
  vec3 arSheen = (
    vec3(0.068, 0.076, 0.092) * softCoreA
    + vec3(0.022, 0.025, 0.031) * softHaloA
    + vec3(0.014, 0.016, 0.020) * softBandB
  ) * sheenHeadroom * inkAnchor;

  screenLin = screenLin * 0.936 + vec3(0.0020, 0.0023, 0.0029) + arSheen;

  // Natural 100mm macro cinema lens optical edge vignette falloff
  vec2 vigC = (uv - vec2(0.50, 0.50)) * vec2(1.05, 1.03);
  float vig = 1.0 - 0.185 * dot(vigC, vigC);
  screenLin *= clamp(vig, 0.80, 1.01);

  fragColor = vec4(tonemapMacroScreen(screenLin, px, uv, uFrame), 1.0);
}
`);

export const SCENE_META = {
  id: 'n52_01_macro_oblique_screen_cascading_order_toasts_vertical',
  slug: 'macro_oblique_screen_cascading_order_toasts_vertical',
  filename: 'Macro oblique screen cascading live order toasts vertical DOF 4K.mp4',
  title: 'Macro oblique screen cascading live order toasts vertical DOF 4K',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  canvas2dScale: 1.0,
  stillFrame: 160,
  stripFrames: [28, 98, 160, 218],
  profile: 'progressive_utility',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: false,
  genre: 'social_ui_creator_macro',
  archetype: 'arch_macro_notification_toast_dof',
  archetypeUsed: 'arch_macro_notification_toast_dof',
  lightingGrammar: 'L14_MACRO_SCREEN_UI_DOF',
};
