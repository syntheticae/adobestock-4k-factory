import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V12 — n53_01 (c53_01) — arch_macro_ui_button_click (5/6 Anti-Similarity Clone-Mutation of n50_05)
// Genre: social_ui_creator_macro | Grammar: L14_MACRO_SCREEN_UI_DOF | 16:9 4K (3840x2160)
// Mode: light | Profile: progressive_utility | loop: false | canvas2dScale: 1.0
// True steep opposite-yaw oblique 3D macro perspective filming a physical 4K matte-glass display:
//   - 100% brand-free minimalist e-commerce product page on ceramic-alabaster studio surface (#F4F7FA)
//   - Opposite camera yaw (+0.46 rad: lower-left foreground bokeh -> upper-right background bokeh)
//   - 4-stage progressive conversion choreography:
//       f24:  Idle Obsidian-Navy "Add to Cart" pill + crisp white pointer approaching from lower-left foreground
//       f96:  Tactile hover & spring depression (~0.954) on right-center shoulder + expanding optical click ring ripple
//       f144: Vibrant Emerald-Mint "Added" morph + drawn-in circled checkmark + emerald/gold micro-burst + cart badge 0->1
//       f216: Clean confirmed "Added" hold + emerald cart badge "1" + pointer gracefully retreated to lower-left foreground
//   - Analytic 3D ray-plane intersection + Flat-Top Nyquist-Coupled VOGEL8 Optical Bokeh + Lossless Flat Early-Out
//     + Gaussian CoC-Coupled Nyquist-Safe LCD RGB Subpixel Micro-Grid + Cool AR-Glass Reflection & Subtle Optical Vignette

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

  const drawStar5 = (cx, cy, outerR, innerR) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5.0;
      const rad = i % 2 === 0 ? outerR : innerR;
      const sx = cx + Math.cos(ang) * rad;
      const sy = cy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
  };

  // ===========================================================================
  // 1) CONVERSION INTERACTION TIMELINE (240f @ 24fps — Strip: [24, 96, 144, 216])
  // ===========================================================================
  // Idle approach: f0..f86 (pointer glides cleanly from lower-left foreground to pill right-center shoulder)
  // Hover & tactile press: f87..f118 (micro-spring scale ~0.954, compressed drop shadow, optical ripple at f96!)
  // Active confirmed: f119..f239 (Emerald-Mint morph, circled checkmark draw-in, micro-burst, cart badge 0->1,
  //   pointer poise through f158 for iconic hero f144, then graceful retreat to lower-left foreground by f216!)
  const hoverT = smoothstep(66, 84, frame) * (1.0 - smoothstep(166, 184, frame));
  const pressDown = smoothstep(88, 95, frame);
  const pressRelease = smoothstep(112, 119, frame);
  const pressAmt = clamp(pressDown * (1.0 - pressRelease), 0, 1);

  const clickState = smoothstep(115.0, 123.5, frame); // 0 = Obsidian-Navy "Add to Cart", 1 = Emerald-Mint "Added"
  const postDt = Math.max(0, frame - 117.5);
  const springRebound = frame >= 117.5
    ? 0.044 * Math.exp(-postDt * 0.125) * Math.sin(postDt * 0.42)
    : 0.0;
  const buttonScale = 1.0 + 0.010 * hoverT * (1.0 - clickState) - 0.052 * pressAmt + springRebound;
  const buttonPressY = 3.4 * S * pressAmt;

  // Tactile press click ripple (active squarely across f92..f128 -> unmistakable ring expansion at f96!)
  const pressRippleT = clamp((frame - 91.5) / 34.0, 0, 1);
  const pressRippleActive = frame >= 91.5 && frame <= 128.0;

  // Secondary emerald confirmation halo pulse (delicate optical ring expanding across f118..f162 -> glows softly at f144!)
  const confirmHaloT = clamp((frame - 118.0) / 44.0, 0, 1);
  const confirmHaloActive = frame >= 118.0 && frame <= 164.0;

  // Circled checkmark animated stroke draw-in + subtle spring pop (f118..f136)
  const checkDrawT = easeOutCubic(clamp((frame - 119.0) / 16.0, 0, 1));
  const checkPop = frame >= 118.0
    ? 1.0 + 0.14 * Math.exp(-(frame - 118.0) * 0.16) * Math.sin((frame - 118.0) * 0.48)
    : 0.85;

  // Refined emerald & warm-gold micro-burst particles radiating from checkmark/pill crown (peaks right around f134..f152!)
  const burstNorm = clamp((frame - 119.0) / 52.0, 0, 1);
  const burstVisible = frame >= 119.0 && frame <= 172.0;

  // Mini cart counter badge slot-roll: "0" -> "1" across f119..f139 + emerald confirmation spring
  const cartRollT = easeInOutCubic(clamp((frame - 119.0) / 19.0, 0, 1));
  const cartPop = frame >= 120.0
    ? 1.0 + 0.11 * Math.exp(-(frame - 120.0) * 0.15) * Math.sin((frame - 120.0) * 0.46)
    : 1.0;

  // ===========================================================================
  // 2) SEAMLESS CERAMIC-ALABASTER STUDIO E-COMMERCE SURFACE (ZERO FLAT SAAS BOXES, ZERO #FFFFFF)
  // ===========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.0, '#F5F7FA');
  bgGrad.addColorStop(0.52, '#F1F5F9');
  bgGrad.addColorStop(1.0, '#E8EEF5');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient architectural page header tint above hairline (zero boxy cards!)
  const topTint = ctx.createLinearGradient(0, 0, 0, 260 * S);
  topTint.addColorStop(0.0, 'rgba(222, 230, 240, 0.42)');
  topTint.addColorStop(1.0, 'rgba(241, 245, 249, 0.0)');
  ctx.fillStyle = topTint;
  ctx.fillRect(0, 0, W, 260 * S);

  // Top minimal store navigation bar (recedes into soft upper bokeh)
  const navY = 178 * S;
  ctx.strokeStyle = '#DCE4EE';
  ctx.lineWidth = 1.4 * S;
  ctx.beginPath();
  ctx.moveTo(120 * S, navY + 42 * S);
  ctx.lineTo(1800 * S, navY + 42 * S);
  ctx.stroke();

  // Brand-free minimal geometric store mark + "ATELIER OBJECTS"
  ctx.save();
  ctx.translate(152 * S, navY);
  ctx.strokeStyle = '#1D293D';
  ctx.lineWidth = 2.6 * S;
  ctx.beginPath();
  ctx.arc(0, 0, 14 * S, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 5.5 * S, 0, TAU);
  ctx.fillStyle = '#0E8F64';
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.round(21 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#192438';
  ctx.fillText('ATELIER OBJECTS', 180 * S, navY);

  ctx.font = `500 ${Math.round(17 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#6B7A90';
  ctx.fillText('Collection        Lighting        Ceramics        Living', 580 * S, navY);

  // ===========================================================================
  // 3) LEFT EDITORIAL PRODUCT PHOTOGRAPHY COLUMN (Melts into Lush Warm Linen & Brass Bokeh!)
  // ===========================================================================
  // No SaaS card border or drop-shadow box — pure editorial gallery photo panel with subtle 1px matte frame
  const phX = 112 * S;
  const phY = 232 * S;
  const phW = 432 * S;
  const phH = 720 * S;
  const phR = 20 * S;

  ctx.save();
  pathRoundedRect(phX, phY, phW, phH, phR);
  ctx.clip();

  // Warm sunlit travertine-linen studio backdrop (rich tonal warmth contrasting cool ceramic-alabaster UI!)
  const phBg = ctx.createLinearGradient(phX, phY, phX + phW, phY + phH);
  phBg.addColorStop(0.0, '#E9E0D3');
  phBg.addColorStop(0.45, '#DCD0BE');
  phBg.addColorStop(1.0, '#C7B6A0');
  ctx.fillStyle = phBg;
  ctx.fillRect(phX, phY, phW, phH);

  // Warm architectural sun glow pool shifted toward visible right portion of photo for lush golden bokeh!
  const lampGlowX = phX + phW * (0.74 + 0.02 * u);
  const lampGlowY = phY + phH * 0.44;
  const lampGlow = ctx.createRadialGradient(lampGlowX, lampGlowY, 18 * S, lampGlowX, lampGlowY, 310 * S);
  lampGlow.addColorStop(0.0, 'rgba(248, 232, 200, 0.92)');
  lampGlow.addColorStop(0.44, 'rgba(232, 186, 130, 0.48)');
  lampGlow.addColorStop(1.0, 'rgba(202, 152, 102, 0.0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(phX, phY, phW, phH);

  // Sculptural tabletop plinth
  ctx.fillStyle = '#B7A48E';
  ctx.fillRect(phX, phY + phH * 0.72, phW, phH * 0.28);
  const plinthHighlight = ctx.createLinearGradient(phX, phY + phH * 0.72, phX, phY + phH * 0.80);
  plinthHighlight.addColorStop(0.0, 'rgba(245, 236, 222, 0.58)');
  plinthHighlight.addColorStop(1.0, 'rgba(183, 164, 142, 0.0)');
  ctx.fillStyle = plinthHighlight;
  ctx.fillRect(phX, phY + phH * 0.72, phW, phH * 0.08);

  // Minimalist geometric ceramic desk lamp silhouette positioned so its warm dome & navy base peek richly into frame!
  const lCx = phX + phW * 0.70;
  const lBaseY = phY + phH * 0.74;

  // Soft cast shadow on plinth
  ctx.beginPath();
  ctx.ellipse(lCx - 12 * S, lBaseY + 6 * S, 96 * S, 18 * S, 0, 0, TAU);
  ctx.fillStyle = 'rgba(72, 54, 38, 0.24)';
  ctx.fill();

  // Deep obsidian-navy stoneware cylinder base
  const baseW = 104 * S;
  const baseH = 172 * S;
  const baseGrad = ctx.createLinearGradient(lCx - baseW * 0.5, lBaseY - baseH, lCx + baseW * 0.5, lBaseY);
  baseGrad.addColorStop(0.0, '#2B3A4E');
  baseGrad.addColorStop(0.42, '#43556E');
  baseGrad.addColorStop(0.75, '#1D293B');
  baseGrad.addColorStop(1.0, '#162030');
  pathRoundedRect(lCx - baseW * 0.5, lBaseY - baseH, baseW, baseH, 32 * S);
  ctx.fillStyle = baseGrad;
  ctx.fill();

  // Brushed brass stem collar
  const stemGrad = ctx.createLinearGradient(lCx - 14 * S, 0, lCx + 14 * S, 0);
  stemGrad.addColorStop(0.0, '#A87932');
  stemGrad.addColorStop(0.45, '#E4BC74');
  stemGrad.addColorStop(1.0, '#8A6024');
  ctx.fillStyle = stemGrad;
  ctx.fillRect(lCx - 13 * S, lBaseY - baseH - 44 * S, 26 * S, 48 * S);

  // Sculptural warm alabaster dome shade
  const domeY = lBaseY - baseH - 40 * S;
  const domeRx = 132 * S;
  const domeRy = 106 * S;
  const shadeGrad = ctx.createRadialGradient(lCx + 24 * S, domeY - 46 * S, 14 * S, lCx, domeY - 12 * S, 162 * S);
  shadeGrad.addColorStop(0.0, '#F5EFE6');
  shadeGrad.addColorStop(0.55, '#E5D8C6');
  shadeGrad.addColorStop(1.0, '#BCA992');
  ctx.beginPath();
  ctx.ellipse(lCx, domeY, domeRx, domeRy, 0, Math.PI, TAU);
  ctx.quadraticCurveTo(lCx + domeRx, domeY + 18 * S, lCx, domeY + 20 * S);
  ctx.quadraticCurveTo(lCx - domeRx, domeY + 18 * S, lCx - domeRx, domeY);
  ctx.closePath();
  ctx.fillStyle = shadeGrad;
  ctx.fill();

  // Soft warm inner light underside glow of lamp dome
  ctx.beginPath();
  ctx.ellipse(lCx, domeY + 6 * S, domeRx * 0.86, 15 * S, 0, 0, TAU);
  ctx.fillStyle = 'rgba(248, 224, 174, 0.80)';
  ctx.fill();

  ctx.restore();

  // Subtle 1px hairline border around editorial product photo
  pathRoundedRect(phX, phY, phW, phH, phR);
  ctx.strokeStyle = 'rgba(28, 42, 66, 0.08)';
  ctx.lineWidth = 1.4 * S;
  ctx.stroke();

  // ===========================================================================
  // 4) EDITORIAL PRODUCT CONTEXT ABOVE HERO CTA (y = 290..512*S -> Soft Background DOF!)
  // ===========================================================================
  const colX = 592 * S;

  // Minimal category breadcrumb
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#73839A';
  ctx.fillText('HOME   /   OBJECTS   /   LIGHTING', colX, 300 * S);

  // Clean minimalist product title
  ctx.font = `800 ${Math.round(35 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#141E2F';
  ctx.fillText('Minimal Ceramic Desk Lamp', colX, 354 * S);

  // Subtle descriptive subline
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#5D6C82';
  ctx.fillText('Matte Stoneware  ·  Warm Brass Diffuser  ·  Edition 04', colX, 395 * S);

  // --- PRICE + 5 GOLDEN STARS + EMERALD "In Stock" STATUS ROW (y = 456*S, softly blurred above hero!) ---
  const priceY = 456 * S;
  ctx.font = `800 ${Math.round(36 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#131D2E';
  const priceStr = '$149.00';
  ctx.fillText(priceStr, colX, priceY);
  const priceW = ctx.measureText(priceStr).width;

  // Vertical hairline separator
  const sep1X = colX + priceW + 26 * S;
  ctx.strokeStyle = '#CFD9E6';
  ctx.lineWidth = 1.8 * S;
  ctx.beginPath();
  ctx.moveTo(sep1X, priceY - 15 * S);
  ctx.lineTo(sep1X, priceY + 15 * S);
  ctx.stroke();

  // 5 Golden Review Stars (#D99422)
  const starsStartX = sep1X + 28 * S;
  const starGap = 27 * S;
  for (let i = 0; i < 5; i++) {
    const sx = starsStartX + i * starGap;
    drawStar5(sx, priceY - 1 * S, 11.2 * S, 4.9 * S);
    ctx.fillStyle = '#D99422';
    ctx.fill();
  }

  // Review rating numeral
  const ratingX = starsStartX + 5 * starGap + 6 * S;
  ctx.font = `600 ${Math.round(19 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#2B384E';
  ctx.fillText('4.9', ratingX, priceY + 1 * S);
  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#6C7B91';
  ctx.fillText('(128)', ratingX + 38 * S, priceY + 1 * S);

  // Subtle emerald availability indicator dot + "In Stock"
  const stockX = ratingX + 114 * S;
  // Soft emerald aura around dot
  ctx.beginPath();
  ctx.arc(stockX, priceY, 9.5 * S, 0, TAU);
  ctx.fillStyle = 'rgba(14, 143, 100, 0.16)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(stockX, priceY, 5.2 * S, 0, TAU);
  ctx.fillStyle = '#0E8F64';
  ctx.fill();

  ctx.font = `600 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#0C7B56';
  ctx.fillText('In Stock', stockX + 16 * S, priceY + 1 * S);

  // Clean architectural 1px #D9E2EC hairline dividers extending seamlessly past right frame edge
  ctx.strokeStyle = '#D8E1EC';
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(colX, 514 * S);
  ctx.lineTo(1860 * S, 514 * S);
  ctx.moveTo(colX, 704 * S);
  ctx.lineTo(1860 * S, 704 * S);
  ctx.stroke();

  // ===========================================================================
  // 5) HERO E-COMMERCE CONVERSION BAR (y_center = 609*S — RAZOR-SHARP FOCAL PLANE!)
  // ===========================================================================
  const barY = 609 * S;

  // --- 5A. MINIMALIST QUANTITY STEPPER PILL ("-  1  +") ON LEFT SIDE OF BAR ---
  const qtyX = colX;
  const qtyW = 148 * S;
  const qtyH = 88 * S;
  const qtyY = barY - qtyH * 0.5;
  const qtyR = qtyH * 0.5;

  ctx.save();
  ctx.shadowColor = 'rgba(19, 29, 46, 0.05)';
  ctx.shadowBlur = 10 * S;
  ctx.shadowOffsetY = 3 * S;
  pathRoundedRect(qtyX, qtyY, qtyW, qtyH, qtyR);
  ctx.fillStyle = '#F3F6FA';
  ctx.fill();
  ctx.restore();

  pathRoundedRect(qtyX, qtyY, qtyW, qtyH, qtyR);
  ctx.strokeStyle = '#C7D3E3';
  ctx.lineWidth = 2.0 * S;
  ctx.stroke();

  // Minus glyph, numeral "1", Plus glyph
  ctx.strokeStyle = '#4B5B73';
  ctx.lineWidth = 2.6 * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(qtyX + 28 * S, barY);
  ctx.lineTo(qtyX + 42 * S, barY);
  ctx.moveTo(qtyX + qtyW - 42 * S, barY);
  ctx.lineTo(qtyX + qtyW - 28 * S, barY);
  ctx.moveTo(qtyX + qtyW - 35 * S, barY - 7 * S);
  ctx.lineTo(qtyX + qtyW - 35 * S, barY + 7 * S);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(25 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#182438';
  ctx.fillText('1', qtyX + qtyW * 0.5, barY + 1 * S);

  // --- 5B. HERO CTA PILL: Obsidian-Navy "Add to Cart" -> Emerald-Mint "Added" ---
  // Generous macro scale: 376*S x 94*S (752px x 188px on 4K!) centered at x=954*S, y=609*S
  const pillCx = 954 * S;
  const pillCy = barY + buttonPressY;
  const pillW = 376 * S;
  const pillH = 94 * S;
  const pillR = pillH * 0.5;

  // Pointer cursor trajectory — OPPOSITE QUADRANT vs n50_05 (approaches cleanly from lower-left foreground!)
  // Lands cleanly on open right-center shoulder (1104*S, 631*S -> localX = +150*S), wide clearance from "t"!
  // Start/end kept cleanly inside visible lower-left bokeh over open ceramic surface (zero frame-edge chop at f216!)
  let curX, curY, curTilt;
  if (frame <= 80) {
    const tA = easeInOutCubic(frame / 80.0);
    curX = cubicBez(822, 902, 1024, 1104, tA) * S;
    curY = cubicBez(794, 766, 700, 631, tA) * S;
    curTilt = lerp(0.10, -0.02, tA);
  } else if (frame <= 160) {
    const settle = Math.sin((frame - 80) * 0.055) * 1.1;
    curX = (1104 + settle * 0.45) * S;
    curY = (631 + settle * 0.35 + pressAmt * 4.4) * S;
    curTilt = -0.02 - pressAmt * 0.075;
  } else {
    const tR = easeInOutCubic((frame - 160.0) / 76.0);
    curX = cubicBez(1104, 1028, 910, 826, tR) * S;
    curY = cubicBez(631, 696, 756, 774, tR) * S;
    curTilt = lerp(-0.02, 0.11, tR);
  }

  // Helper: Universal crisp geometric Shopping-Cart glyph (100% brand-free!)
  const drawShoppingCart = (cx, cy, sc, color) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3.0;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Handle + chassis + angled trapezoidal basket
    ctx.beginPath();
    ctx.moveTo(-17.5, -11.5);
    ctx.lineTo(-11.8, -11.5);
    ctx.lineTo(-7.2, 6.2);
    ctx.lineTo(12.2, 6.2);
    ctx.lineTo(16.2, -5.8);
    ctx.lineTo(-9.6, -5.8);
    ctx.stroke();

    // Crisp subtle middle rail line for tactile macro clarity
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-8.2, 0.2);
    ctx.lineTo(13.8, 0.2);
    ctx.stroke();

    // Two solid precision circular wheels
    ctx.beginPath();
    ctx.arc(-4.8, 12.6, 2.7, 0, TAU);
    ctx.arc(10.0, 12.6, 2.7, 0, TAU);
    ctx.fill();
    ctx.restore();
  };

  // Helper: Clean Circled Checkmark glyph with smooth progressive stroke draw-in
  const drawCircledCheck = (cx, cy, sc, drawProg, color) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);

    // Translucent soft emerald-mint luminous ring fill
    ctx.beginPath();
    ctx.arc(0, 0, 18.2, 0, TAU);
    ctx.fillStyle = 'rgba(242, 248, 245, 0.18)';
    ctx.fill();

    // Crisp outer ring
    ctx.beginPath();
    ctx.arc(0, 0, 18.2, 0, TAU);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Progressive two-segment checkmark draw-in (p0 -> p1 -> p2)
    const p0x = -8.2, p0y = 0.6;
    const p1x = -2.2, p1y = 6.6;
    const p2x = 9.0,  p2y = -6.2;
    const seg1 = clamp(drawProg / 0.42, 0, 1);
    const seg2 = clamp((drawProg - 0.36) / 0.64, 0, 1);

    if (seg1 > 0.01) {
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.lineTo(lerp(p0x, p1x, seg1), lerp(p0y, p1y, seg1));
      if (seg2 > 0.01) {
        ctx.lineTo(lerp(p1x, p2x, seg2), lerp(p1y, p2y, seg2));
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    ctx.restore();
  };

  // Soft optical emerald confirmation aura expanding behind pill (luminous feathered halo, zero harsh wireframe!)
  if (confirmHaloActive) {
    const hGrow = easeOutCubic(confirmHaloT);
    const hAlpha = (1.0 - smoothstep(0.12, 1.0, confirmHaloT)) * 0.24;
    const padX = (4 + hGrow * 26) * S;
    const padY = (4 + hGrow * 22) * S;
    ctx.save();
    ctx.shadowColor = `rgba(14, 152, 106, ${(hAlpha * 1.35).toFixed(3)})`;
    ctx.shadowBlur = 18 * S;
    pathRoundedRect(
      pillCx - pillW * 0.5 - padX,
      pillCy - pillH * 0.5 - padY,
      pillW + padX * 2,
      pillH + padY * 2,
      pillR + padY
    );
    ctx.strokeStyle = `rgba(16, 158, 110, ${hAlpha.toFixed(3)})`;
    ctx.lineWidth = lerp(5.0, 1.8, confirmHaloT) * S;
    ctx.stroke();
    ctx.restore();
  }

  // Draw Hero CTA Pill with micro-spring scaling, elevation shadow, bevel sheen & inner click wave
  ctx.save();
  ctx.translate(pillCx, pillCy);
  ctx.scale(buttonScale, buttonScale);

  const px0 = -pillW * 0.5;
  const py0 = -pillH * 0.5;

  // Multi-layered realistic elevation shadow (tightens cleanly during tactile press detent!)
  ctx.save();
  const shBlur = lerp(lerp(24, 9, pressAmt), 20, clickState) * S;
  const shOffY = lerp(lerp(11, 3, pressAmt), 9, clickState) * S;
  const shAlpha = lerp(lerp(0.24, 0.16, pressAmt), 0.25, clickState);
  ctx.shadowColor = clickState < 0.5
    ? `rgba(14, 22, 38, ${shAlpha.toFixed(3)})`
    : `rgba(10, 118, 82, ${shAlpha.toFixed(3)})`;
  ctx.shadowBlur = shBlur;
  ctx.shadowOffsetY = shOffY;

  // Surface color morph:
  // Idle: Deep Obsidian-Navy (#1C2940 -> #131D2E; ymin safe >= 25 after AR glass lift!)
  // Hover/Press: Slight refined navy depth shift
  // Confirmed: Vibrant Emerald-Mint (#11A070 -> #0B7C56, rich #0E8F64 midtone!)
  const hoverLift = hoverT * 0.09 - pressAmt * 0.12;
  const navyTop = [
    Math.round(clamp(28 * (1 + hoverLift), 20, 42)),
    Math.round(clamp(41 * (1 + hoverLift), 30, 56)),
    Math.round(clamp(64 * (1 + hoverLift), 48, 82)),
  ];
  const navyBot = [
    Math.round(clamp(19 * (1 + hoverLift), 15, 30)),
    Math.round(clamp(29 * (1 + hoverLift), 22, 42)),
    Math.round(clamp(46 * (1 + hoverLift), 35, 62)),
  ];
  const emerTop = [18, 162, 114];
  const emerBot = [11, 124, 86];

  const pillGrad = ctx.createLinearGradient(0, py0, 0, py0 + pillH);
  pillGrad.addColorStop(0.0, mixRgb(navyTop, emerTop, clickState));
  pillGrad.addColorStop(1.0, mixRgb(navyBot, emerBot, clickState));

  pathRoundedRect(px0, py0, pillW, pillH, pillR);
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.restore();

  // Clipped interior top-rim specular bevel sheen + internal expanding click wave
  ctx.save();
  pathRoundedRect(px0, py0, pillW, pillH, pillR);
  ctx.clip();

  const topSheen = ctx.createLinearGradient(0, py0, 0, py0 + pillH * 0.48);
  topSheen.addColorStop(0.0, `rgba(242, 248, 255, ${lerp(0.15, 0.22, clickState).toFixed(3)})`);
  topSheen.addColorStop(1.0, 'rgba(242, 248, 255, 0.0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(px0, py0, pillW, pillH * 0.48);

  // Subtle internal radial light wave emanating from exact pointer click point
  if (pressRippleActive) {
    const localTipX = (curX - pillCx) / Math.max(0.5, buttonScale);
    const localTipY = (curY - pillCy) / Math.max(0.5, buttonScale);
    const waveR = (16 + easeOutCubic(pressRippleT) * 320) * S;
    const waveAlpha = (1.0 - smoothstep(0.14, 1.0, pressRippleT)) * 0.34;
    const waveGrad = ctx.createRadialGradient(localTipX, localTipY, waveR * 0.32, localTipX, localTipY, waveR);
    waveGrad.addColorStop(0.0, 'rgba(230, 244, 252, 0.0)');
    waveGrad.addColorStop(0.74, `rgba(230, 244, 252, ${waveAlpha.toFixed(3)})`);
    waveGrad.addColorStop(1.0, 'rgba(230, 244, 252, 0.0)');
    ctx.fillStyle = waveGrad;
    ctx.beginPath();
    ctx.arc(localTipX, localTipY, waveR, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Crisp subtle architectural inset rim border
  pathRoundedRect(px0 + 1.2 * S, py0 + 1.2 * S, pillW - 2.4 * S, pillH - 2.4 * S, pillR - 1.2 * S);
  ctx.strokeStyle = mixRgb([54, 72, 102], [44, 188, 140], clickState);
  ctx.lineWidth = 1.6 * S;
  ctx.stroke();

  // --- Pill Foreground Content: Shopping-Cart + "Add to Cart" -> Circled Checkmark + "Added" ---
  // Generous open right shoulder (+150*S cursor tip leaves ~50*S / 100px 4K breathing room past "t"!)
  if (clickState < 0.995) {
    const outAlpha = 1.0 - smoothstep(0.12, 0.68, clickState);
    const slideUp = -10 * S * smoothstep(0.0, 0.72, clickState);
    ctx.save();
    ctx.globalAlpha = outAlpha;
    drawShoppingCart(-128 * S, slideUp, 1.04 * S, '#F0F4F8');
    ctx.font = `800 ${Math.round(30 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F0F4F8';
    ctx.fillText('Add to Cart', -94 * S, 1.5 * S + slideUp);
    ctx.restore();
  }

  if (clickState > 0.005) {
    const inAlpha = smoothstep(0.24, 0.80, clickState);
    const slideIn = 10 * S * (1.0 - smoothstep(0.20, 0.85, clickState));
    ctx.save();
    ctx.globalAlpha = inAlpha;
    drawCircledCheck(-70 * S, slideIn, 1.04 * S * checkPop, checkDrawT, '#F2F7F5');
    ctx.font = `800 ${Math.round(32 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F2F7F5';
    ctx.fillText('Added', -36 * S, 1.5 * S + slideIn);
    ctx.restore();
  }
  ctx.restore(); // end hero pill transform

  // --- 5C. CELEBRATORY EMERALD & WARM-GOLD MICRO-BURST PARTICLES (Peaks at Hero f144, ZERO Clip!) ---
  if (burstVisible) {
    const burstCx = pillCx + (-70 * S) * buttonScale;
    const burstCy = pillCy;
    const fadeIn = smoothstep(0.0, 0.16, burstNorm);
    const fadeOut = 1.0 - smoothstep(0.66, 1.0, burstNorm);
    const spAlpha = fadeIn * fadeOut;
    const spTravel = easeOutCubic(Math.min(1.0, burstNorm * 1.15));

    const BURST = [
      { ang: -2.35, r0: 48, r1: 82, col: '#0E8F64', type: 'tick', sz: 1.10 },
      { ang: -1.86, r0: 50, r1: 86, col: '#D99422', type: 'dot',  sz: 1.05 },
      { ang: -1.36, r0: 50, r1: 82, col: '#0E8F64', type: 'dia',  sz: 1.08 },
      { ang: -0.92, r0: 50, r1: 78, col: '#18A878', type: 'tick', sz: 1.00 },
      { ang:  2.36, r0: 48, r1: 80, col: '#D99422', type: 'dot',  sz: 1.02 },
      { ang:  1.88, r0: 50, r1: 85, col: '#0E8F64', type: 'tick', sz: 1.08 },
      { ang:  1.38, r0: 50, r1: 82, col: '#18A878', type: 'dia',  sz: 1.04 },
      { ang:  0.94, r0: 50, r1: 78, col: '#D99422', type: 'dot',  sz: 0.96 },
    ];

    ctx.save();
    for (let i = 0; i < BURST.length; i++) {
      const sp = BURST[i];
      const rad = lerp(sp.r0, sp.r1, spTravel) * S;
      const sx = burstCx + Math.cos(sp.ang) * rad;
      const sy = burstCy + Math.sin(sp.ang) * rad;
      const sc = sp.sz * S * lerp(0.76, 1.0, fadeIn) * lerp(1.0, 0.56, smoothstep(0.64, 1.0, burstNorm));

      ctx.save();
      ctx.globalAlpha = spAlpha * 0.92;
      ctx.translate(sx, sy);
      ctx.rotate(sp.ang);
      ctx.fillStyle = sp.col;

      if (sp.type === 'tick') {
        const len = lerp(14, 9, burstNorm) * sc;
        const thk = 3.5 * sc;
        pathRoundedRect(-len * 0.5, -thk * 0.5, len, thk, thk * 0.5);
        ctx.fill();
      } else if (sp.type === 'dia') {
        const d = 5.4 * sc;
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(0, d * 0.72);
        ctx.lineTo(-d, 0);
        ctx.lineTo(0, -d * 0.72);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 4.1 * sc, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // --- 5D. MINI CART COUNTER PILL ("[bag]  0 -> 1") RIGHT BESIDE HERO PILL ---
  const mcX = 1172 * S;
  const mcW = 166 * S;
  const mcH = 88 * S;
  const mcY = barY - mcH * 0.5;
  const mcR = mcH * 0.5;

  ctx.save();
  ctx.shadowColor = clickState > 0.4
    ? `rgba(14, 143, 100, ${(0.14 * clickState).toFixed(3)})`
    : 'rgba(19, 29, 46, 0.06)';
  ctx.shadowBlur = 12 * S;
  ctx.shadowOffsetY = 3 * S;
  pathRoundedRect(mcX, mcY, mcW, mcH, mcR);
  ctx.fillStyle = mixRgb([243, 246, 250], [233, 246, 241], clickState);
  ctx.fill();
  ctx.restore();

  pathRoundedRect(mcX, mcY, mcW, mcH, mcR);
  ctx.strokeStyle = mixRgb([198, 210, 226], [34, 166, 122], clickState);
  ctx.lineWidth = lerp(2.0, 2.4, clickState) * S;
  ctx.stroke();

  // Crisp minimalist shopping-bag icon on left half of mini cart pill
  const bagCx = mcX + 52 * S;
  const bagCy = barY + 2 * S;
  ctx.save();
  ctx.translate(bagCx, bagCy);
  ctx.strokeStyle = mixRgb([30, 43, 64], [12, 122, 85], clickState);
  ctx.lineWidth = 2.6 * S;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Bag body
  pathRoundedRect(-12 * S, -8 * S, 24 * S, 21 * S, 4 * S);
  ctx.stroke();
  // Arched handle
  ctx.beginPath();
  ctx.arc(0, -8 * S, 6.2 * S, Math.PI, TAU);
  ctx.stroke();
  ctx.restore();

  // Live slot-rolling circular numeral badge ("0" -> "1") with subtle spring pop!
  const badgeCx = mcX + 114 * S;
  const badgeCy = barY;
  const badgeR = 23 * S;

  ctx.save();
  ctx.translate(badgeCx, badgeCy);
  ctx.scale(cartPop, cartPop);
  ctx.beginPath();
  ctx.arc(0, 0, badgeR, 0, TAU);
  ctx.fillStyle = mixRgb([214, 222, 234], [14, 143, 100], clickState);
  ctx.fill();

  // Clipped vertical slot-roll strictly inside circular badge ("0" -> "1")
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, badgeR - 2 * S, 0, TAU);
  ctx.clip();
  const rollSpan = 34 * S;
  const rollDy = cartRollT * rollSpan;
  ctx.font = `800 ${Math.round(23 * S)}px StudioMontserrat`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (cartRollT < 0.999) {
    ctx.fillStyle = `rgba(34, 46, 66, ${(1.0 - cartRollT * 0.85).toFixed(3)})`;
    ctx.fillText('0', 0, 1 * S - rollDy);
  }
  if (cartRollT > 0.001) {
    ctx.fillStyle = `rgba(244, 249, 246, ${Math.min(1, cartRollT * 1.25).toFixed(3)})`;
    ctx.fillText('1', 0, 1 * S + rollSpan - rollDy);
  }
  ctx.restore();
  ctx.restore();

  // Subtle minimalist save/bookmark circle button to far right (falls smoothly into oblique right bokeh!)
  const favCx = 1398 * S;
  const favR = 44 * S;
  ctx.beginPath();
  ctx.arc(favCx, barY, favR, 0, TAU);
  ctx.fillStyle = '#F3F6FA';
  ctx.fill();
  ctx.strokeStyle = '#C7D3E3';
  ctx.lineWidth = 2.0 * S;
  ctx.stroke();

  // Minimal geometric bookmark ribbon icon
  ctx.save();
  ctx.translate(favCx, barY);
  ctx.strokeStyle = '#33425A';
  ctx.lineWidth = 2.5 * S;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-9 * S, -12 * S);
  ctx.lineTo(9 * S, -12 * S);
  ctx.lineTo(9 * S, 13 * S);
  ctx.lineTo(0, 6.5 * S);
  ctx.lineTo(-9 * S, 13 * S);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // ===========================================================================
  // 6) LOWER TRUST MICRO-ROW & MATERIAL SWATCHES (Melts Smoothly into Foreground Bokeh!)
  // ===========================================================================
  const trY = 746 * S;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // Subtle geometric shipping package icon + "Fast Shipping"
  const drawMiniBox = (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#4B5B73';
    ctx.lineWidth = 2.0 * S;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -10 * S);
    ctx.lineTo(9.5 * S, -5 * S);
    ctx.lineTo(9.5 * S, 5.5 * S);
    ctx.lineTo(0, 10.5 * S);
    ctx.lineTo(-9.5 * S, 5.5 * S);
    ctx.lineTo(-9.5 * S, -5 * S);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-9.5 * S, -5 * S);
    ctx.lineTo(0, 0);
    ctx.lineTo(9.5 * S, -5 * S);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 10.5 * S);
    ctx.stroke();
    ctx.restore();
  };

  // Subtle geometric shield-check icon + "Secure Checkout"
  const drawMiniShield = (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#0E8F64';
    ctx.lineWidth = 2.0 * S;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -10.5 * S);
    ctx.lineTo(9 * S, -6.8 * S);
    ctx.lineTo(8.2 * S, 2.5 * S);
    ctx.quadraticCurveTo(5.8 * S, 8.2 * S, 0, 10.8 * S);
    ctx.quadraticCurveTo(-5.8 * S, 8.2 * S, -8.2 * S, 2.5 * S);
    ctx.lineTo(-9 * S, -6.8 * S);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3.5 * S, 0.2 * S);
    ctx.lineTo(-0.8 * S, 3.2 * S);
    ctx.lineTo(4.2 * S, -2.8 * S);
    ctx.stroke();
    ctx.restore();
  };

  drawMiniBox(colX + 12 * S, trY);
  ctx.font = `600 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#4B5B73';
  ctx.fillText('Fast Shipping', colX + 34 * S, trY + 1 * S);

  ctx.fillStyle = '#9BA8BC';
  ctx.fillText('·', colX + 188 * S, trY + 1 * S);

  drawMiniShield(colX + 220 * S, trY);
  ctx.fillStyle = '#4B5B73';
  ctx.fillText('Secure Checkout', colX + 242 * S, trY + 1 * S);

  ctx.fillStyle = '#9BA8BC';
  ctx.fillText('·', colX + 422 * S, trY + 1 * S);

  ctx.font = `500 ${Math.round(18 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#5D6C82';
  ctx.fillText('30-Day Returns', colX + 444 * S, trY + 1 * S);

  // Subtle architectural finish swatch selector row below trust bar (spaced cleanly below cursor rest zone!)
  const swY = 852 * S;
  ctx.font = `600 ${Math.round(15 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#73839A';
  ctx.fillText('FINISH', colX, swY);

  const swatches = [
    { col: '#223148', label: 'Obsidian Navy', active: true },
    { col: '#DDD4C6', label: 'Matte Stone', active: false },
    { col: '#C49A64', label: 'Warm Brass', active: false },
  ];
  let swX = colX + 94 * S;
  for (let i = 0; i < swatches.length; i++) {
    const sw = swatches[i];
    if (sw.active) {
      ctx.beginPath();
      ctx.arc(swX, swY, 17 * S, 0, TAU);
      ctx.strokeStyle = '#182438';
      ctx.lineWidth = 2.0 * S;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(swX, swY, 12.2 * S, 0, TAU);
    ctx.fillStyle = sw.col;
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 30, 48, 0.14)';
    ctx.lineWidth = 1.2 * S;
    ctx.stroke();

    ctx.font = `${sw.active ? 600 : 500} ${Math.round(16 * S)}px StudioMontserrat`;
    ctx.fillStyle = sw.active ? '#1B273C' : '#65748A';
    ctx.fillText(sw.label, swX + 26 * S, swY + 1 * S);
    swX += 196 * S;
  }

  // Soft minimal product copy lines at bottom shelf (pure creamy bokeh anchor)
  ctx.font = `500 ${Math.round(16 * S)}px StudioMontserrat`;
  ctx.fillStyle = '#7A889D';
  ctx.fillText('Hand-glazed architectural stoneware body with integrated warm-dimming optical diffuser.', colX, 910 * S);
  ctx.fillText('Includes braided fabric cord, tactile brass dimmer dial, and universal low-voltage adapter.', colX, 940 * S);

  // ===========================================================================
  // 7) DELICATE EXPANDING OPTICAL CLICK-RING RIPPLE AT FINGERTIP (Peak Visibility at f96!)
  // ===========================================================================
  if (pressRippleActive) {
    const rOuter = (14 + easeOutCubic(pressRippleT) * 116) * S;
    const rInner = (7 + easeOutCubic(Math.min(1, pressRippleT * 1.32)) * 68) * S;
    const aOuter = (1.0 - smoothstep(0.16, 1.0, pressRippleT)) * 0.84;
    const aInner = (1.0 - smoothstep(0.06, 0.82, pressRippleT)) * 0.62;

    ctx.save();
    // Outer optical ring shifts gracefully from crisp slate-emerald toward emerald-mint!
    ctx.beginPath();
    ctx.arc(curX, curY, rOuter, 0, TAU);
    ctx.strokeStyle = `rgba(16, 152, 108, ${aOuter.toFixed(3)})`;
    ctx.lineWidth = lerp(4.4, 1.3, pressRippleT) * S;
    ctx.stroke();

    // Inner bright alabaster highlight ring
    ctx.beginPath();
    ctx.arc(curX, curY, rInner, 0, TAU);
    ctx.strokeStyle = `rgba(242, 248, 252, ${aInner.toFixed(3)})`;
    ctx.lineWidth = lerp(3.2, 1.0, pressRippleT) * S;
    ctx.stroke();
    ctx.restore();
  }

  // ===========================================================================
  // 8) CRISP WHITE MONOCHROME HAND POINTER CURSOR (Sculpted Alabaster Fill + Obsidian-Navy Contour)
  // ===========================================================================
  const drawWhiteHandPointer = (x, y, scale, tilt, press) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    const sc = scale * (1.0 - 0.062 * press);
    ctx.scale(sc, sc);

    // Sleek pointing-hand silhouette (index fingertip anchored precisely at 0, 0!)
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

    // Soft realistic cast shadow on physical matte display (compresses tightly during click!)
    ctx.save();
    ctx.shadowColor = `rgba(14, 22, 36, ${lerp(0.36, 0.24, press).toFixed(3)})`;
    ctx.shadowBlur = lerp(15, 6, press);
    ctx.shadowOffsetX = lerp(-4.2, -1.6, press);
    ctx.shadowOffsetY = lerp(9.5, 3.4, press);
    traceHand();
    ctx.fillStyle = '#151F30';
    ctx.fill();
    ctx.restore();

    // Crisp deep Obsidian-Navy outer contour stroke (razor-sharp legibility on both light & dark UI!)
    traceHand();
    ctx.strokeStyle = '#141E2F';
    ctx.lineWidth = 5.4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Crisp sculpted alabaster-white fill (never raw #FFFFFF -> zero clip!)
    const handGrad = ctx.createLinearGradient(-14, 0, 26, 52);
    handGrad.addColorStop(0.0, '#F2F5FA');
    handGrad.addColorStop(0.65, '#EAEFF6');
    handGrad.addColorStop(1.0, '#DCE3EE');
    ctx.fillStyle = handGrad;
    ctx.fill();

    // Delicate inner finger-separation hairlines for authentic 4K macro OS cursor clarity
    ctx.strokeStyle = 'rgba(20, 30, 47, 0.34)';
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4.8, 22.0);  ctx.lineTo(4.8, 31.4);
    ctx.moveTo(13.8, 24.2); ctx.lineTo(13.8, 32.4);
    ctx.moveTo(22.0, 26.8); ctx.lineTo(22.0, 33.8);
    ctx.stroke();

    ctx.restore();
  };

  drawWhiteHandPointer(curX, curY, 1.48 * S, curTilt, pressAmt);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// non-loop-progressive

// Flat-top Nyquist-coupled 9-tap (center + 8 Golden-Angle Vogel) optical bokeh disc (ZERO ringing, ZERO mip blocks, <=3.5s/f SwiftShader!)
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

// Color-preserving daylight macro screen soft shoulder + 10-bit TPDF dither (0.000% clip252, ymax <= 242, CAMBI <= 1.0!)
vec3 tonemapMacroScreen(vec3 linCol, vec2 px, vec2 uv, float frame) {
  // Natural daylight studio contrast preserving crisp Obsidian-Navy, vibrant Emerald-Mint & bright Ceramic-Alabaster
  vec3 col = pow(clamp(linCol, 0.0, 1.35), vec3(1.0 / 2.02));
  // Smooth luminance-preserving highlight shoulder strictly keeping ymax <= 242/255 (ZERO highlight clip!)
  float peak = max(col.r, max(col.g, col.b));
  const float knee = 0.855;
  if (peak > knee) {
    float over = peak - knee;
    float comp = knee + 0.088 * (1.0 - exp(-over / 0.105));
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
  return clamp(col, vec3(0.0), vec3(242.0 / 255.0));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 ndcRaw = (uv - 0.5) * 2.0;
  // Delicate physical 100mm macro prime barrel distortion (imperceptible optical curvature, zero harsh warp)
  float r2 = dot(ndcRaw, ndcRaw);
  vec2 ndc = ndcRaw * (1.0 + 0.011 * r2);

  float aspect = uRes.x / uRes.y; // 1.7778 (16:9)
  float resScale = uRes.y / 2160.0; // 1.0 at full 4K (3840x2160), 0.25 at draft
  float uT = clamp(uFrame / max(1.0, uFrames - 1.0), 0.0, 1.0);
  // Silky macro slider dolly-in + opposite right-to-left parallax arc alive across all 240 frames
  float uCam = mix(uT, smoothstep(0.0, 1.0, uT), 0.30);

  // =========================================================================
  // 1) OPPOSITE-YAW STEEP OBLIQUE 3D MACRO CAMERA FILMING PHYSICAL 4K DISPLAY
  //    yaw = +0.46 rad (flipped opposite to n50_05's -0.44 rad!), pitch = -0.30 rad:
  //    - Lower-left (pointer entry/exit + product lamp photo) advances closer into creamy foreground bokeh
  //    - Hero Obsidian-Navy "Add to Cart" -> Emerald-Mint "Added" pill sits dead-sharp in Scheimpflug plane
  //    - Upper-right ($149.00 + 5 golden stars + In Stock + nav) recedes away into creamy background bokeh
  // =========================================================================
  float yaw = 0.46;
  float pitch = -0.30;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.0, 0.0, 0.0);
  vec2 halfSpan = vec2(2.38, 1.33875); // exact 16:9 preserving 1:1 square UI pixels

  // Target world point balanced across warm lamp gallery edge, hero "Add to Cart" pill & mini cart badge
  // Canvas y=609 -> uv.y = 1.0 - 609/1080 = 0.4361; pillCx=954 -> uv.x = 0.4969
  vec2 heroUv = vec2(0.478, 0.448);
  vec3 heroWorld = p0 + pU * ((heroUv.x - 0.5) * 2.0 * halfSpan.x) + pV * ((heroUv.y - 0.5) * 2.0 * halfSpan.y);

  // Smooth cinema macro slider push-in + opposite right-to-left horizontal parallax arc!
  vec3 ro = vec3(0.14 - uCam * 0.24, 0.16 - uCam * 0.06, 2.74 - uCam * 0.26);
  vec3 target = heroWorld + vec3(0.02 - uCam * 0.05, 0.03 - uCam * 0.02, 0.0);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.24;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 screenUv = intersectScreenPlane(ro, rd, p0, pN, pU, pV, halfSpan, tHit, hitP);
  vec2 dUvDx = dFdx(screenUv);
  vec2 dUvDy = dFdy(screenUv);

  // =========================================================================
  // 2) TRUE SCHEIMPFLUG SHALLOW MACRO OPTICAL DOF ALIGNED TO HERO CTA PILL
  // =========================================================================
  vec3 pillCenterW = p0 + pU * ((0.4969 - 0.5) * 2.0 * halfSpan.x) + pV * ((0.4361 - 0.5) * 2.0 * halfSpan.y);
  float tFocusBase = length(pillCenterW - ro);
  float pillRelU = screenUv.x - 0.4969;
  float pillRelV = screenUv.y - 0.4361;
  // Positive Scheimpflug slope (+1.68 * pillRelU) matches flipped yaw (+0.46 rad where +pU recedes away):
  // - Hero "Add to Cart" / "Added" pill + white pointer fingertip sit at cocPx=0 (100% razor-sharp 1-tap!)
  // - Quantity pill (- 1 +) and mini cart badge (0 -> 1) stay crisply legible with delicate oblique roll-off
  // - $149.00 + 5 golden stars + In Stock above & Fast Shipping · Secure Checkout below melt smoothly into creamy bokeh!
  float focusDist = tFocusBase + pillRelU * 1.68;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.07, 0.48, max(0.0, -depthErr)) * 26.0;
  float cocFar  = smoothstep(0.08, 0.62, max(0.0,  depthErr)) * 30.0;
  // Calibrated vertical shallow-DOF aperture falloff cleanly isolating the horizontal hero conversion row
  float topBokeh = smoothstep(0.068, 0.26, pillRelV) * 24.0;
  float botBokeh = smoothstep(0.064, 0.26, -pillRelV) * 24.0;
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
  // 4) PHYSICAL 4K MATTE-GLASS DISPLAY SURFACE CRAFT (GAUSSIAN CoC LCD SUBPIXELS + COOL AR SHEEN)
  // =========================================================================
  // A) Gaussian CoC-coupled RGB LCD subpixel grid strictly inside razor-sharp Scheimpflug focus band (ZERO moire!)
  float cocNorm = cocPx / max(1.20 * resScale, 1e-4);
  float inFocus = exp(-0.5 * cocNorm * cocNorm);
  vec2 lcdRes = vec2(960.0, 540.0);
  vec2 lcdCoord = screenUv * lcdRes;
  vec2 lcdFootprint = fwidth(lcdCoord);
  float nyquistGate = smoothstep(0.62, 0.24, max(lcdFootprint.x, lcdFootprint.y)) * smoothstep(0.45, 0.92, resScale);
  float subStrength = inFocus * nyquistGate;
  if (subStrength > 0.005) {
    vec2 cellF = fract(lcdCoord);
    // Bandlimited cosine RGB subpixel triad filter -> zero aliasing in 1:1 4K crop or 540p downscale
    float subX = cellF.x * TAU;
    vec3 rgbStripe = vec3(
      1.0 + 0.038 * cos(subX),
      1.0 + 0.038 * cos(subX - TAU / 3.0),
      1.0 + 0.038 * cos(subX - 2.0 * TAU / 3.0)
    );
    // Subtle dark pixel-row matrix gap & vertical subpixel septum
    float rowMask = 1.0 - 0.028 * exp(-pow((cellF.y - 0.5) * 6.5, 2.0));
    float colGap  = 1.0 - 0.017 * exp(-pow((cellF.x - 0.5) * 8.0, 2.0));
    screenLin *= mix(vec3(1.0), rgbStripe * rowMask * colGap, subStrength);
  }

  // B) Cool anti-reflective (AR) coated matte-glass diagonal studio reflection sheen + physical dark pill floor
  //    (Gracefully attenuated over bright alabaster UI so highlight clip remains strictly 0.000% & ymax <= 242!)
  float lumEst = dot(screenLin, vec3(0.2126, 0.7152, 0.0722));
  float sheenHeadroom = mix(1.0, 0.20, smoothstep(0.52, 0.90, lumEst));

  // Opposite-diagonal cool AR studio reflection band gliding smoothly across flipped oblique glass plane
  float arDiag = (-uv.x * 0.60 + uv.y * 0.56) + (0.04 + uCam * 0.09);
  float arBandA = exp(-(arDiag * arDiag) / 0.088);
  float arBandB = exp(-pow((uv.x * 0.44 + uv.y * 0.36 - 0.58), 2.0) / 0.13);
  vec3 arSheen = (vec3(0.018, 0.025, 0.034) * arBandA + vec3(0.009, 0.012, 0.017) * arBandB) * sheenHeadroom;
  // Physical matte-glass ambient floor keeps deep Obsidian-Navy rich & >= 25/255 (authentic glass, zero crushed black!)
  screenLin = screenLin * 0.962 + vec3(0.0046, 0.0052, 0.0066) + arSheen;

  // C) Natural 100mm macro cinema lens corner illumination vignette (airy light-mode, never gloomy)
  vec2 vigC = (uv - vec2(0.50, 0.49)) * vec2(1.03, 1.06);
  float vig = 1.0 - 0.155 * dot(vigC, vigC);
  screenLin *= clamp(vig, 0.84, 1.01);

  fragColor = vec4(tonemapMacroScreen(screenLin, px, uv, uFrame), 1.0);
}
`);

export const SCENE_META = {
  id: 'n53_01_macro_oblique_screen_add_to_cart_click_dof',
  slug: 'macro_oblique_screen_add_to_cart_click_dof',
  filename: 'Macro oblique screen cursor clicking Add to Cart button DOF 4K.mp4',
  title: 'Macro oblique screen cursor clicking Add to Cart button DOF 4K',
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
