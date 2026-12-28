import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V8 NonAI_032_drop4 — n32_07_oled_options_volatility_matrix_dof
// Genre: business_finance | Archetype: arch_cyber_hud_dof | Lighting: L0_EMISSIVE_DATA | Profile: pbr_loop dark 16:9
// Cloned & 5/6+ mutated from scene_n31_03_oled_bond_yield_curve_dof_4k.js & scene_v7_donor_cyber_hud_dof_4k.js (ZERO Similar Content risk):
//   1) Silhouette & Camera Obliquity: Flipped pitch & positive clockwise Dutch roll (tiltX = +0.34, tiltY = +0.22, roll = +0.082 —
//      top-right looming foreground, bottom-left receding) with a spotless integrated LOWER-LEFT obsidian-sapphire copy-space sanctuary
//      (copy-box 0.04..0.44, 0.56..0.95) and a physically depth-coupled '\' Scheimpflug focal plane sweeping across an upper-left-to-center
//      Strike x Expiry IV Heat-Grid Matrix, upper-right 3D-Perspective IV Smile Surface Mesh, and lower-right Greeks & Gamma Exposure Deck.
//   2) Commercial Subject: Institutional Equity Options Implied Volatility (IV) Matrix (6 strikes 4850..5350 x 6 expiries 7D..1Y) +
//      synchronized 3D-perspective Implied Volatility Smile / Skew Surface Mesh + Delta/Gamma/Vega/25D-Skew Telemetry & 30-bar Gamma Exposure
//      (GEX) Profile. ZERO candlesticks, ZERO bond yield curves, ZERO forex order books, ZERO stock ticker tape, ZERO trademarks.
//   3) Palette (4-Stop Volatility Thermal Spectrum, Distinct from n31_03/n30_01/v7): Deep midnight-obsidian sapphire matte glass (#03060B),
//      luminous mint-emerald (#18E09B) low-IV call wing, electric ice-cobalt/sapphire (#26A6FF) ATM core & surface mesh, warm coral-amber
//      (#FF8C38) elevated-IV put-skew wing, ruby-crimson (#FF4066) deep OTM put-skew tail, and crisp platinum-white (#ECF4FF) StudioMontserrat numerals.
//   4) Micro-Material & Optics: Native 4K canvas2dScale: 1.0, bundled StudioMontserrat ONLY (weights 400/500/600), pre-baked Gaussian VOGEL16
//      shallow telephoto DOF (lod = clamp(log2(max(1.0, cocPx*0.56)), 0.0, 3.25)) with lossless LOD-4.0 linear dark-obsidian early-out
//      (probeMax < 0.014 using identical Nyquist lod floor -> zero sharp grid leakage under blurred text), strictly normalized 2-tier
//      center+4-tap Mipmap-Nyquist bloom (0.36 center + 4*0.16 ring, lod1=3.15/r1=5.4px, lod2=4.35/r2=13.8px -> zero 4-lobe glyph ghosting),
//      in-focus RGB OLED subpixel aperture mask, and sapphire anti-reflective optical glass coating sheen.
//   5) Motion Kinematics: Bit-exact seamless periodic loop (SSIM(f0, f240) == 1.0) using strictly integer non-multiple-of-4 harmonics
//      (1x, 3x, 5x — ZERO multiples of 4) driving undulating 3D IV smile wave, shifting volatility matrix heat cells, sweeping active
//      strike x expiry reticle visiting 4 distinct cells across f0/f60/f120/f180, synchronized active 3D smile slice, animated Greeks & GEX bars,
//      and subtle 1.0% telephoto camera drift.

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const VW = 3840;
  const VH = 2160;
  ctx.save();
  ctx.scale(W / VW, H / VH);

  const roundRectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, Math.max(0, w * 0.5), Math.max(0, h * 0.5));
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

  // Strictly integer non-multiple-of-4 harmonics (1x, 3x, 5x -> zero T/2 or T/4 phase lock!)
  const harm = (s1, s3, s5) => (
    0.54 * Math.sin(phase + s1)
    + 0.30 * Math.cos(phase * 3.0 + s3)
    + 0.16 * Math.sin(phase * 5.0 + s5)
  );

  // Smooth 4-stop options implied volatility thermal color ramp:
  //   14.2%..17.6% -> Mint-Emerald (#18E09B)
  //   17.6%..20.4% -> Electric Ice-Cobalt (#26A6FF)
  //   20.4%..23.6% -> Warm Coral-Amber (#FF8C38)
  //   23.6%..30.0% -> Ruby-Crimson (#FF4066)
  const ivColorRGB = (iv) => {
    const stops = [
      { v: 14.2, r: 24,  g: 224, b: 155 }, // #18E09B Mint-Emerald
      { v: 17.5, r: 28,  g: 196, b: 228 }, // Emerald-Cobalt bridge
      { v: 20.2, r: 38,  g: 166, b: 255 }, // #26A6FF Ice-Cobalt
      { v: 23.0, r: 255, g: 140, b: 56  }, // #FF8C38 Coral-Amber
      { v: 26.2, r: 255, g: 64,  b: 102 }, // #FF4066 Ruby-Crimson
    ];
    if (iv <= stops[0].v) return stops[0];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = stops[i + 1];
      if (iv <= b.v) {
        const t = (iv - a.v) / (b.v - a.v);
        const s = t * t * (3 - 2 * t);
        return {
          r: Math.round(a.r + (b.r - a.r) * s),
          g: Math.round(a.g + (b.g - a.g) * s),
          b: Math.round(a.b + (b.b - a.b) * s),
        };
      }
    }
    return stops[stops.length - 1];
  };

  // 1. Deep midnight-obsidian sapphire matte OLED floor (#03060B)
  //    (Curved anti-reflective sapphire glass sheen & DOF-coupled micro-grid are evaluated in 32-bit GLSL!)
  ctx.fillStyle = '#03060B';
  ctx.fillRect(0, 0, VW, VH);

  // =========================================================================
  // 2. SYNCHRONIZED EQUITY OPTIONS IMPLIED VOLATILITY SURFACE MODEL
  //    uS in [0..1] maps strike 4850 (deep OTM Put) -> 5350 (OTM Call), ATM = 5050 (uS = 0.40)
  //    uE in [0..1] maps expiry 7D -> 1Y
  // =========================================================================
  const levelRegime = 0.95 * Math.sin(phase + 0.62) + 0.48 * Math.cos(phase * 3.0 - 0.88);
  const skewRegime  = 1.00 * Math.cos(phase - 0.55) + 0.44 * Math.sin(phase * 3.0 + 1.15);
  const termTilt    = 0.85 * Math.sin(phase + 2.08) + 0.38 * Math.cos(phase * 5.0 + 0.44);

  const evalIV = (uS, uE) => {
    const m = uS - 0.44; // negative = OTM put wing (steep skew!), positive = OTM call wing
    const shortEnd = Math.exp(-uE * 2.1);
    const baseTerm = 18.8 + 1.20 * uE + 1.10 * shortEnd * (0.45 + 0.55 * Math.sin(phase + 0.48)) + levelRegime * 0.55;
    // Asymmetric institutional equity put-skew smile (steeper at short-dated expiries -> unmistakable coral-amber to ruby-crimson put ridge!)
    const putWing = Math.max(0, -m);
    const callWing = Math.max(0, m);
    const putSkew = (29.0 + 5.8 * skewRegime) * Math.pow(putWing, 1.44) * (1.26 - 0.44 * uE);
    const callSmile = (5.4 + 2.5 * termTilt) * Math.pow(callWing, 1.72) * (1.06 - 0.24 * uE);
    // Call-wing volatility compression in upper-right calls so luminous mint-emerald zone stays crisp across all 4 frames!
    const callDip = -3.65 * Math.exp(-Math.pow((uS - 0.86) * 3.2, 2.0)) * (0.76 + 0.24 * uE);
    // Traveling non-multiple-of-4 volatility wave across strike x expiry surface
    const wave = 1.42 * Math.sin(phase + uS * 4.6 - uE * 3.1)
      + 0.72 * Math.cos(phase * 3.0 - uS * 5.4 + uE * 3.8)
      + 0.36 * Math.sin(phase * 5.0 + uS * 3.3 + uE * 4.7);
    return Math.max(13.8, Math.min(31.8, baseTerm + putSkew + callSmile + callDip + wave));
  };

  // Sweeping active focus coordinates (strictly 1x & 3x integer harmonics -> visits 4 totally distinct rows & cols at f0/f60/f120/f180:
  //   f0: 5150x90D | f60: 5350x1Y | f120 (hero): 5050 ATM x 60D | f180: 4850 PUT x 7D!)
  const activeColF = Math.max(0.08, Math.min(4.92,
    2.50 + 2.05 * Math.sin(phase - 0.20) + 0.85 * Math.cos(phase * 3.0 + 0.25)
  ));
  const activeRowF = Math.max(0.08, Math.min(4.92,
    2.50 - 0.80 * Math.cos(phase) - 1.55 * Math.sin(phase)
    + 0.35 * Math.cos(phase * 3.0) + 0.65 * Math.sin(phase * 3.0)
  ));
  const activeColIdx = Math.round(activeColF);
  const activeRowIdx = Math.round(activeRowF);

  const strikes = [
    { strike: 5350, uS: 1.00, tag: 'CALL' },
    { strike: 5250, uS: 0.80, tag: 'CALL' },
    { strike: 5150, uS: 0.60, tag: 'CALL' },
    { strike: 5050, uS: 0.40, tag: 'ATM'  },
    { strike: 4950, uS: 0.20, tag: 'PUT'  },
    { strike: 4850, uS: 0.00, tag: 'PUT'  },
  ];
  const expiries = [
    { label: '7D',   uE: 0.00 },
    { label: '30D',  uE: 0.20 },
    { label: '60D',  uE: 0.40 },
    { label: '90D',  uE: 0.60 },
    { label: '180D', uE: 0.80 },
    { label: '1Y',   uE: 1.00 },
  ];

  // Key benchmark metrics derived directly from live volatility surface
  const atm30IV = evalIV(0.40, 0.20);
  const put25IV = evalIV(0.15, 0.20);
  const call25IV = evalIV(0.75, 0.20);
  const skew25D = put25IV - call25IV;
  const ivChg30 = 1.45 * Math.sin(phase + 0.62) + 0.55 * Math.cos(phase * 3.0 - 0.88);
  const spotPrice = 5054.20 + 28.4 * Math.sin(phase - 0.35) + 11.2 * Math.cos(phase * 3.0 + 0.72);

  // =========================================================================
  // 3. TOP INSTITUTIONAL MASTHEAD (cx = 470 .. 2880, cy = 368 .. 462)
  //    Cleanly inside visible top screen border (zero edge clipping!)
  // =========================================================================
  const mastL = 470;
  const mastR = 2880;
  const mastY = 408;

  // OPTIONS live status pill
  roundRectPath(mastL, mastY - 21, 178, 42, 7);
  ctx.fillStyle = 'rgba(26, 122, 232, 0.22)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(38, 166, 255, 0.82)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  const liveDotAlpha = 0.60 + 0.40 * Math.sin(phase * 3.0 + 0.5);
  ctx.beginPath();
  ctx.arc(mastL + 22, mastY, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(24, 224, 155, ${liveDotAlpha.toFixed(3)})`;
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 18px StudioMontserrat';
  ctx.fillStyle = '#8AE2FF';
  ctx.fillText('OPTIONS', mastL + 38, mastY + 1);

  ctx.font = '600 42px StudioMontserrat';
  ctx.fillStyle = '#ECF4FF';
  ctx.fillText('EQX OPTIONS VOLATILITY', mastL + 198, mastY + 2);

  // Subtle sub-masthead institutional tag line
  ctx.font = '500 18px StudioMontserrat';
  ctx.fillStyle = 'rgba(150, 194, 230, 0.82)';
  ctx.fillText(`SPOT ${spotPrice.toFixed(2)}   ·   IMPLIED VOLATILITY MATRIX   ·   3D SMILE SURFACE`, mastL, mastY + 46);

  // Right-aligned live 30D ATM IV benchmark + delta pill (strictly <= mastR = 2880)
  const pillW = 148;
  const pillH = 42;
  const pillX = mastR - pillW;
  const pillY = mastY - 21;
  const chgUp = ivChg30 >= 0;
  roundRectPath(pillX, pillY, pillW, pillH, 7);
  ctx.fillStyle = chgUp ? 'rgba(255, 140, 56, 0.22)' : 'rgba(24, 224, 155, 0.22)';
  ctx.fill();
  ctx.strokeStyle = chgUp ? 'rgba(255, 140, 56, 0.88)' : 'rgba(24, 224, 155, 0.86)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.font = '600 21px StudioMontserrat';
  ctx.textAlign = 'center';
  ctx.fillStyle = chgUp ? '#FFB273' : '#6AF5C2';
  ctx.fillText(`${chgUp ? '+' : ''}${ivChg30.toFixed(2)} IV`, pillX + pillW * 0.5, mastY + 1);

  const atmStr = `${atm30IV.toFixed(2)}%`;
  ctx.textAlign = 'right';
  ctx.font = '600 46px StudioMontserrat';
  const atmW = ctx.measureText(atmStr).width;
  ctx.fillStyle = '#5EC8FF';
  ctx.fillText(atmStr, pillX - 18, mastY + 2);

  ctx.font = '600 20px StudioMontserrat';
  ctx.fillStyle = '#9BC6E8';
  ctx.fillText('30D ATM', pillX - 18 - atmW - 14, mastY + 5);

  ctx.font = '500 18px StudioMontserrat';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFA45E';
  ctx.fillText(`25D PUT-CALL SKEW  +${skew25D.toFixed(2)} VOL`, mastR, mastY + 46);

  // Subtle tapered hairline divider beneath masthead
  const mastLine = ctx.createLinearGradient(mastL - 20, 474, mastR + 20, 474);
  mastLine.addColorStop(0.0, 'rgba(38, 166, 255, 0.0)');
  mastLine.addColorStop(0.08, 'rgba(38, 166, 255, 0.36)');
  mastLine.addColorStop(0.92, 'rgba(38, 166, 255, 0.34)');
  mastLine.addColorStop(1.0, 'rgba(38, 166, 255, 0.0)');
  ctx.strokeStyle = mastLine;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(mastL - 20, 474);
  ctx.lineTo(mastR + 20, 474);
  ctx.stroke();

  // =========================================================================
  // 4. HERO #1 — STRIKE x EXPIRY IMPLIED VOLATILITY (IV) HEAT MATRIX
  //    cx = 470 .. 1872, cy = 496 .. 1082
  //    Strictly ABOVE the lower-left copy-space sanctuary (cy_copy >= 1183)!
  // =========================================================================
  const matL = 470;
  const matR = 1872;
  const strikeColW = 148;
  const gridL = matL + strikeColW + 10;
  const gridW = matR - gridL; // 1244 px for 6 expiry columns (~207 px each!)
  const colW = gridW / expiries.length;

  // Matrix section header + thermal legend bar (generous 72px clearance before vertical divider!)
  const matHdrY = 508;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 19px StudioMontserrat';
  ctx.fillStyle = '#88CFFF';
  ctx.fillText('STRIKE × EXPIRY IMPLIED VOLATILITY MATRIX', matL, matHdrY);

  // Compact 4-stop thermal spectrum bar cleanly inset left of matR
  const legW = 224;
  const legX = matR - legW - 48;
  const specGrad = ctx.createLinearGradient(legX, matHdrY, legX + legW, matHdrY);
  specGrad.addColorStop(0.00, '#18E09B');
  specGrad.addColorStop(0.36, '#26A6FF');
  specGrad.addColorStop(0.70, '#FF8C38');
  specGrad.addColorStop(1.00, '#FF4066');
  roundRectPath(legX, matHdrY - 5, legW, 10, 5);
  ctx.fillStyle = specGrad;
  ctx.fill();

  ctx.font = '600 15px StudioMontserrat';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#62ECC0';
  ctx.fillText('14%', legX - 10, matHdrY + 1);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FF6A88';
  ctx.fillText('30%', legX + legW + 10, matHdrY + 1);

  // Column expiry headers (cy = 554)
  const colHdrY = 554;
  ctx.textAlign = 'left';
  ctx.font = '600 17px StudioMontserrat';
  ctx.fillStyle = 'rgba(148, 192, 228, 0.80)';
  ctx.fillText('STRIKE', matL + 8, colHdrY);

  for (let c = 0; c < expiries.length; c++) {
    const cxMid = gridL + (c + 0.5) * colW;
    const isActC = (c === activeColIdx);
    ctx.textAlign = 'center';
    ctx.font = isActC ? '600 22px StudioMontserrat' : '600 20px StudioMontserrat';
    ctx.fillStyle = isActC ? '#9CE4FF' : 'rgba(162, 206, 238, 0.86)';
    ctx.fillText(expiries[c].label, cxMid, colHdrY);
    if (isActC) {
      ctx.fillStyle = '#48C8FF';
      roundRectPath(cxMid - 30, colHdrY + 15, 60, 3.8, 2);
      ctx.fill();
    }
  }

  // 6 Strike Rows x 6 Expiry Columns = 36 Luminous Heat-Mapped OLED Volatility Cells
  const gridTop = 582;
  const rowH = 82;
  const cellPadX = 6;
  const cellPadY = 6;

  // Subtle vertical translucent column highlight behind active expiry column
  roundRectPath(gridL + activeColIdx * colW + 2, gridTop + 2, colW - 4, strikes.length * rowH - 4, 8);
  ctx.fillStyle = 'rgba(38, 166, 255, 0.055)';
  ctx.fill();

  for (let r = 0; r < strikes.length; r++) {
    const st = strikes[r];
    const ry = gridTop + r * rowH;
    const midY = ry + rowH * 0.5;
    const isActR = (r === activeRowIdx);
    const isAtm = (st.tag === 'ATM');

    // Subtle sweeping active row veil across the active strike row
    if (isActR) {
      roundRectPath(matL, ry + 2, matR - matL, rowH - 4, 8);
      ctx.fillStyle = 'rgba(56, 178, 255, 0.055)';
      ctx.fill();
    }

    // Strike header pill
    if (isActR || isAtm) {
      roundRectPath(matL, ry + cellPadY, strikeColW, rowH - cellPadY * 2, 7);
      ctx.fillStyle = isActR ? 'rgba(38, 166, 255, 0.22)' : 'rgba(38, 166, 255, 0.09)';
      ctx.fill();
      if (isActR) {
        ctx.strokeStyle = 'rgba(116, 218, 255, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    }

    // Left vertical polarity indicator tick for strike row
    ctx.fillStyle = isAtm ? '#48C8FF' : (st.tag === 'CALL' ? '#18E09B' : '#FF7248');
    roundRectPath(matL + 4, ry + 18, 4.5, rowH - 36, 2);
    ctx.fill();

    // Strike numeral
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = isActR || isAtm ? '600 25px StudioMontserrat' : '600 23px StudioMontserrat';
    ctx.fillStyle = isActR ? '#ECF4FF' : (isAtm ? '#8EE0FF' : '#C8DDF0');
    ctx.fillText(String(st.strike), matL + 18, midY - (isAtm ? 6 : 0));

    // Compact ATM / CALL / PUT sub-tag
    if (isAtm) {
      ctx.font = '600 14px StudioMontserrat';
      ctx.fillStyle = '#56D0FF';
      ctx.fillText('ATM', matL + 18, midY + 17);
    } else {
      ctx.font = '500 13px StudioMontserrat';
      ctx.fillStyle = st.tag === 'CALL' ? 'rgba(46, 224, 168, 0.78)' : 'rgba(255, 134, 88, 0.80)';
      ctx.fillText(st.tag, matL + 96, midY + 1);
    }

    // Heat-mapped IV cells across 6 expiries
    for (let c = 0; c < expiries.length; c++) {
      const ex = expiries[c];
      const iv = evalIV(st.uS, ex.uE);
      const colRgb = ivColorRGB(iv);
      const ivNorm = Math.max(0.0, Math.min(1.0, (iv - 14.0) / 14.5));

      const distCell = Math.hypot((c - activeColF) * 0.9, (r - activeRowF) * 0.9);
      const cellFocus = Math.exp(-distCell * distCell * 1.45);
      const isExactActive = (r === activeRowIdx && c === activeColIdx);

      const cx0 = gridL + c * colW + cellPadX;
      const cy0 = ry + cellPadY;
      const cw = colW - cellPadX * 2;
      const ch = rowH - cellPadY * 2;

      // Rich obsidian-tinted glowing cell background gradient
      const fillAlphaTop = 0.24 + 0.34 * ivNorm + 0.20 * cellFocus;
      const fillAlphaBot = 0.10 + 0.18 * ivNorm + 0.12 * cellFocus;
      const cGrad = ctx.createLinearGradient(cx0, cy0, cx0, cy0 + ch);
      cGrad.addColorStop(0.0, `rgba(${colRgb.r}, ${colRgb.g}, ${colRgb.b}, ${fillAlphaTop.toFixed(3)})`);
      cGrad.addColorStop(1.0, `rgba(${Math.round(colRgb.r * 0.45)}, ${Math.round(colRgb.g * 0.45)}, ${Math.round(colRgb.b * 0.55)}, ${fillAlphaBot.toFixed(3)})`);
      roundRectPath(cx0, cy0, cw, ch, 7);
      ctx.fillStyle = cGrad;
      ctx.fill();

      // Crisp emissive cell border
      ctx.strokeStyle = isExactActive
        ? 'rgba(236, 244, 255, 0.95)'
        : `rgba(${colRgb.r}, ${colRgb.g}, ${colRgb.b}, ${(0.36 + 0.32 * ivNorm + 0.22 * cellFocus).toFixed(3)})`;
      ctx.lineWidth = isExactActive ? 2.6 : 1.45;
      ctx.stroke();

      // Top luminous micro-bar keyed to local IV intensity
      const topBarW = Math.max(24, (cw - 16) * (0.28 + 0.72 * ivNorm));
      ctx.fillStyle = `rgba(${Math.min(255, colRgb.r + 38)}, ${Math.min(255, colRgb.g + 38)}, ${Math.min(255, colRgb.b + 38)}, ${(0.70 + 0.25 * cellFocus).toFixed(3)})`;
      roundRectPath(cx0 + 8, cy0 + 5, topBarW, 4.0, 2);
      ctx.fill();

      // Primary crisp StudioMontserrat IV percentage numeral (left-center)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = isExactActive ? '600 28px StudioMontserrat' : '600 26px StudioMontserrat';
      ctx.fillStyle = isExactActive ? '#FFFFFF' : '#ECF4FF';
      ctx.fillText(iv.toFixed(1), cx0 + 16, cy0 + ch * 0.56);

      // Right-aligned live vol delta sub-readout (clean >= 16px, zero mud!)
      const dVol = 0.95 * harm(r * 0.74 + c * 0.52 + 0.4, -r * 0.61 + c * 0.89 + 1.2, r * 0.45 - c * 0.68);
      const dPos = dVol >= 0;
      ctx.textAlign = 'right';
      ctx.font = '500 16px StudioMontserrat';
      ctx.fillStyle = dPos ? 'rgba(255, 186, 128, 0.92)' : 'rgba(116, 246, 200, 0.92)';
      ctx.fillText(`${dPos ? '+' : ''}${dVol.toFixed(1)}`, cx0 + cw - 13, cy0 + ch * 0.57);

      // Precision optical corner ticks on active cursor cell
      if (isExactActive) {
        const tk = 14;
        ctx.strokeStyle = '#ECF4FF';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(cx0 - 2, cy0 + tk); ctx.lineTo(cx0 - 2, cy0 - 2); ctx.lineTo(cx0 + tk, cy0 - 2);
        ctx.moveTo(cx0 + cw - tk, cy0 - 2); ctx.lineTo(cx0 + cw + 2, cy0 - 2); ctx.lineTo(cx0 + cw + 2, cy0 + tk);
        ctx.moveTo(cx0 - 2, cy0 + ch - tk); ctx.lineTo(cx0 - 2, cy0 + ch + 2); ctx.lineTo(cx0 + tk, cy0 + ch + 2);
        ctx.moveTo(cx0 + cw - tk, cy0 + ch + 2); ctx.lineTo(cx0 + cw + 2, cy0 + ch + 2); ctx.lineTo(cx0 + cw + 2, cy0 + ch - tk);
        ctx.stroke();
      }
    }
  }

  // =========================================================================
  // 5. HERO #2 — 3D-PERSPECTIVE IMPLIED VOLATILITY SMILE / SKEW SURFACE MESH
  //    cx = 1942 .. 2945, cy = 496 .. 1170 (generous 55px clearance above Greeks divider!)
  //    Synchronized 1:1 with evalIV() + active expiry smile slice + translucent perimeter skirts!
  // =========================================================================
  const surfL = 1942;
  const surfR = 2945;

  // Vertical glass divider between IV Matrix and 3D Surface
  const vDiv = ctx.createLinearGradient(1908, 492, 1908, 1175);
  vDiv.addColorStop(0.0, 'rgba(38, 166, 255, 0.0)');
  vDiv.addColorStop(0.12, 'rgba(38, 166, 255, 0.30)');
  vDiv.addColorStop(0.86, 'rgba(38, 166, 255, 0.24)');
  vDiv.addColorStop(1.0, 'rgba(38, 166, 255, 0.0)');
  ctx.strokeStyle = vDiv;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(1908, 492);
  ctx.lineTo(1908, 1175);
  ctx.stroke();

  // 3D Surface section header
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 19px StudioMontserrat';
  ctx.fillStyle = '#88CFFF';
  ctx.fillText('IV SURFACE  ·  3D VOLATILITY SMILE MESH', surfL, matHdrY);

  ctx.textAlign = 'right';
  ctx.font = '500 17px StudioMontserrat';
  ctx.fillStyle = '#FFA45E';
  ctx.fillText(`ACTIVE SLICE  ${expiries[activeColIdx].label}`, surfR - 95, matHdrY);

  // True 3D perspective projection for surface (elevated cleanly above cy = 1170!)
  const ivFloor = 12.0;
  const ivSpan = 20.5;
  const surfYaw = 0.045 * Math.sin(phase + 0.55); // gentle 2.5 deg optical breathing of 3D mesh!
  const cosY = Math.cos(surfYaw);
  const sinY = Math.sin(surfYaw);

  const project3D = (uS, uE, ivVal) => {
    const x3 = (uS - 0.50) * 1.18;       // strike axis
    const z3 = (uE - 0.50) * 1.00;       // expiry depth axis (0=7D front, 1=1Y back)
    const y3 = (ivVal - ivFloor) / ivSpan;
    const rx = x3 * cosY - z3 * sinY;
    const rz = x3 * sinY + z3 * cosY;
    const camZ = 2.68 + rz * 0.70 + rx * 0.14;
    const persp = 2.68 / camZ;
    const sx = 2445 + (rx * 505 + rz * 218) * persp;
    const sy = 986 + (-y3 * 385 - rz * 124 + rx * 72) * persp;
    return { x: sx, y: sy, depth: camZ };
  };

  // 5A. Subtle 3D floor reference grid & crisp vertical back-left IV axis spine
  const nS = 18;
  const nE = 10;

  ctx.strokeStyle = 'rgba(46, 146, 232, 0.24)';
  ctx.lineWidth = 1.25;
  for (let i = 0; i <= 6; i++) {
    const uS = i / 6;
    const pA = project3D(uS, 0, ivFloor);
    const pB = project3D(uS, 1, ivFloor);
    ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
  }
  for (let j = 0; j <= 5; j++) {
    const uE = j / 5;
    const pA = project3D(0, uE, ivFloor);
    const pB = project3D(1, uE, ivFloor);
    ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
  }

  // Crisp left vertical IV% axis spine + dashed reference planes
  const pAxisBot = project3D(0, 0, ivFloor);
  const pAxisTop = project3D(0, 0, 31.5);
  ctx.strokeStyle = 'rgba(72, 178, 248, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pAxisBot.x, pAxisBot.y);
  ctx.lineTo(pAxisTop.x, pAxisTop.y);
  ctx.stroke();

  const ivTicks = [15, 22, 29];
  for (let k = 0; k < ivTicks.length; k++) {
    const tv = ivTicks[k];
    const p0 = project3D(0, 0, tv);
    const pBack = project3D(0, 1, tv);
    ctx.strokeStyle = 'rgba(56, 152, 232, 0.18)';
    ctx.lineWidth = 1.1;
    ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(pBack.x, pBack.y); ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = '600 16px StudioMontserrat';
    ctx.fillStyle = 'rgba(162, 210, 242, 0.88)';
    ctx.fillText(`${tv}%`, p0.x - 10, p0.y);
  }

  // 5B. Precompute 3D surface vertices
  const surfGrid = [];
  for (let j = 0; j <= nE; j++) {
    const row = [];
    const uE = j / nE;
    for (let i = 0; i <= nS; i++) {
      const uS = i / nS;
      const iv = evalIV(uS, uE);
      const pt = project3D(uS, uE, iv);
      row.push({ x: pt.x, y: pt.y, iv, uS, uE });
    }
    surfGrid.push(row);
  }

  // 5C. Painter's-algorithm back-to-front translucent luminous surface facets (j = nE-1 down to 0)
  const activeUE = activeColF / (expiries.length - 1);
  for (let j = nE - 1; j >= 0; j--) {
    const uEMid = (j + 0.5) / nE;
    const sliceDist = Math.abs(uEMid - activeUE);
    const sliceGlow = Math.exp(-sliceDist * sliceDist * 38.0);
    for (let i = 0; i < nS; i++) {
      const p00 = surfGrid[j][i];
      const p10 = surfGrid[j][i + 1];
      const p11 = surfGrid[j + 1][i + 1];
      const p01 = surfGrid[j + 1][i];
      const avgIV = (p00.iv + p10.iv + p11.iv + p01.iv) * 0.25;
      const rgb = ivColorRGB(avgIV);
      const ivN = Math.max(0, Math.min(1, (avgIV - 14.0) / 14.5));
      const depthShade = 0.64 + 0.36 * (1.0 - j / nE);
      const alpha = (0.16 + 0.26 * ivN + 0.18 * sliceGlow) * depthShade;

      ctx.beginPath();
      ctx.moveTo(p00.x, p00.y);
      ctx.lineTo(p10.x, p10.y);
      ctx.lineTo(p11.x, p11.y);
      ctx.lineTo(p01.x, p01.y);
      ctx.closePath();
      ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  // 5C-bis. Translucent luminous front-edge drop skirt (anchors 3D IV smile cleanly onto the 3D floor grid!)
  for (let i = 0; i < nS; i++) {
    const p0 = surfGrid[0][i];
    const p1 = surfGrid[0][i + 1];
    const f0 = project3D(p0.uS, 0, ivFloor);
    const f1 = project3D(p1.uS, 0, ivFloor);
    const rgb = ivColorRGB((p0.iv + p1.iv) * 0.5);
    const sGrad = ctx.createLinearGradient(0, Math.min(p0.y, p1.y), 0, Math.max(f0.y, f1.y));
    sGrad.addColorStop(0.0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.24)`);
    sGrad.addColorStop(1.0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.02)`);
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(f1.x, f1.y);
    ctx.lineTo(f0.x, f0.y);
    ctx.closePath();
    ctx.fillStyle = sGrad;
    ctx.fill();
  }

  // 5D. Glowing iso-strike term-structure ribs (along expiry uE)
  for (let i = 0; i <= nS; i += 2) {
    ctx.beginPath();
    for (let j = 0; j <= nE; j++) {
      const p = surfGrid[j][i];
      if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    const isAtmRib = (i === 8);
    ctx.strokeStyle = isAtmRib ? 'rgba(92, 212, 255, 0.78)' : 'rgba(64, 174, 248, 0.36)';
    ctx.lineWidth = isAtmRib ? 2.5 : 1.35;
    ctx.stroke();
  }

  // 5E. Glowing iso-expiry volatility smile curves (along strike uS, colored per segment by local IV!)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let j = nE; j >= 0; j--) {
    const depthAlpha = 0.44 + 0.54 * (1.0 - j / nE);
    const isFront = (j === 0);
    for (let i = 0; i < nS; i++) {
      const p0 = surfGrid[j][i];
      const p1 = surfGrid[j][i + 1];
      const rgb = ivColorRGB((p0.iv + p1.iv) * 0.5);
      ctx.strokeStyle = `rgba(${Math.min(255, rgb.r + 24)}, ${Math.min(255, rgb.g + 24)}, ${Math.min(255, rgb.b + 24)}, ${depthAlpha.toFixed(3)})`;
      ctx.lineWidth = isFront ? 3.4 : 2.0;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
  }

  // 5F. Synchronized Active Expiry Smile Highlight Curve + Glowing Active Strike Beacon Node!
  const actSlicePts = [];
  for (let i = 0; i <= 36; i++) {
    const uS = i / 36;
    const iv = evalIV(uS, activeUE);
    actSlicePts.push({ ...project3D(uS, activeUE, iv), iv });
  }
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < actSlicePts.length; i++) {
    if (i === 0) ctx.moveTo(actSlicePts[i].x, actSlicePts[i].y);
    else ctx.lineTo(actSlicePts[i].x, actSlicePts[i].y);
  }
  ctx.strokeStyle = 'rgba(72, 206, 255, 0.36)';
  ctx.lineWidth = 13.5;
  ctx.stroke();
  ctx.strokeStyle = '#6EE2FF';
  ctx.lineWidth = 4.8;
  ctx.stroke();
  ctx.strokeStyle = '#ECF4FF';
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.restore();

  // Active (strike, expiry) 3D beacon node + vertical drop-line to 3D floor
  const activeUS = 1.0 - (activeRowF / (strikes.length - 1));
  const activeIVVal = evalIV(activeUS, activeUE);
  const beaconPt = project3D(activeUS, activeUE, activeIVVal);
  const beaconFloor = project3D(activeUS, activeUE, ivFloor);
  const beaconRgb = ivColorRGB(activeIVVal);

  ctx.save();
  ctx.setLineDash([5, 6]);
  ctx.strokeStyle = 'rgba(220, 242, 255, 0.58)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(beaconPt.x, beaconPt.y);
  ctx.lineTo(beaconFloor.x, beaconFloor.y);
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(beaconPt.x, beaconPt.y, 17, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${beaconRgb.r}, ${beaconRgb.g}, ${beaconRgb.b}, 0.30)`;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(beaconPt.x, beaconPt.y, 9.5, 0, Math.PI * 2);
  ctx.fillStyle = '#071222';
  ctx.fill();
  ctx.strokeStyle = '#ECF4FF';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(beaconPt.x, beaconPt.y, 4.2, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Clean 3D floor axis labels (generous 55px+ breathing gap above horizontal Greeks divider at cy=1222!)
  ctx.textBaseline = 'middle';
  ctx.font = '600 17px StudioMontserrat';
  ctx.fillStyle = 'rgba(164, 210, 242, 0.88)';
  const pStrikeL = project3D(0.02, 0.0, ivFloor);
  const pStrikeM = project3D(0.44, 0.0, ivFloor);
  const pStrikeR = project3D(0.96, 0.0, ivFloor);
  ctx.textAlign = 'center';
  ctx.fillText('4850 PUT', pStrikeL.x, pStrikeL.y + 22);
  ctx.fillStyle = '#7CE0FF';
  ctx.fillText('5050 ATM', pStrikeM.x, pStrikeM.y + 22);
  ctx.fillStyle = '#5AE6B6';
  ctx.fillText('5350 CALL', pStrikeR.x, pStrikeR.y + 22);

  const pExp0 = project3D(1.0, 0.28, ivFloor);
  const pExp1 = project3D(1.0, 0.94, ivFloor);
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(154, 200, 234, 0.84)';
  ctx.fillText('7D', pExp0.x + 20, pExp0.y - 2);
  ctx.fillText('1Y', pExp1.x + 20, pExp1.y - 4);

  // =========================================================================
  // 6. HERO #3 — LOWER-RIGHT GREEKS TELEMETRY & GAMMA EXPOSURE (GEX) DECK
  //    cx = 1938 .. 3205, cy = 1236 .. 1768
  //    Strictly RIGHT of lower-left copy-space sanctuary (cx >= 1938 > 1716)!
  // =========================================================================
  const deckL = 1938;
  const deckR = 3205;
  const deckW = deckR - deckL; // 1267 px

  // Sleek tapered horizontal separator above Lower-Right Greeks Deck
  const deckLine = ctx.createLinearGradient(deckL - 18, 1222, deckR, 1222);
  deckLine.addColorStop(0.0, 'rgba(38, 166, 255, 0.0)');
  deckLine.addColorStop(0.10, 'rgba(38, 166, 255, 0.36)');
  deckLine.addColorStop(0.92, 'rgba(38, 166, 255, 0.32)');
  deckLine.addColorStop(1.0, 'rgba(38, 166, 255, 0.0)');
  ctx.strokeStyle = deckLine;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(deckL - 18, 1222);
  ctx.lineTo(deckR, 1222);
  ctx.stroke();

  // 6A. 4 Institutional Options Greeks Telemetry Tiles (DELTA, GAMMA, VEGA, 25D SKEW)
  const gDelta = 0.518 + 0.082 * harm(0.45, 1.80, 2.75);
  const gGamma = 0.0428 + 0.0105 * harm(1.90, 0.65, 3.85);
  const gVega  = 0.294 + 0.058 * harm(3.15, 2.40, 1.15);
  const gSkew  = skew25D;

  const greekCards = [
    {
      label: 'NET DELTA',
      valStr: `+${gDelta.toFixed(3)}`,
      sub: 'HEDGE RATIO',
      norm: Math.max(0.18, Math.min(0.94, gDelta)),
      rgb: { r: 38, g: 166, b: 255 }, // Electric Ice-Cobalt
      hex: '#68D0FF',
    },
    {
      label: 'GAMMA',
      valStr: gGamma.toFixed(4),
      sub: 'CONVEXITY',
      norm: Math.max(0.18, Math.min(0.94, (gGamma - 0.024) / 0.036)),
      rgb: { r: 24, g: 224, b: 155 }, // Luminous Mint-Emerald
      hex: '#5BF0BC',
    },
    {
      label: 'VEGA',
      valStr: gVega.toFixed(3),
      sub: 'VOL SENSITIVITY',
      norm: Math.max(0.18, Math.min(0.94, (gVega - 0.16) / 0.24)),
      rgb: { r: 255, g: 140, b: 56 }, // Warm Coral-Amber
      hex: '#FFA866',
    },
    {
      label: '25D SKEW',
      valStr: `+${gSkew.toFixed(2)}`,
      sub: 'PUT PREMIUM',
      norm: Math.max(0.18, Math.min(0.94, (gSkew - 2.0) / 10.5)),
      rgb: { r: 255, g: 64, b: 102 }, // Ruby-Crimson
      hex: '#FF6E8E',
    },
  ];

  const cardGap = 18;
  const cardW = (deckW - cardGap * 3) / 4; // ~303 px
  const cardTop = 1244;
  const cardH = 166;

  for (let i = 0; i < greekCards.length; i++) {
    const gc = greekCards[i];
    const cx0 = deckL + i * (cardW + cardGap);
    const { r, g, b } = gc.rgb;

    // Translucent dark obsidian-glass tile
    const cardGrad = ctx.createLinearGradient(cx0, cardTop, cx0, cardTop + cardH);
    cardGrad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.18)`);
    cardGrad.addColorStop(1.0, `rgba(${Math.round(r * 0.35)}, ${Math.round(g * 0.35)}, ${Math.round(b * 0.45)}, 0.05)`);
    roundRectPath(cx0, cardTop, cardW, cardH, 8);
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.56)`;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Glowing top accent hairline
    ctx.fillStyle = gc.hex;
    roundRectPath(cx0 + 14, cardTop + 3, cardW * (0.30 + 0.56 * gc.norm), 4.4, 2);
    ctx.fill();

    // Card title
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = '600 18px StudioMontserrat';
    ctx.fillStyle = gc.hex;
    ctx.fillText(gc.label, cx0 + 18, cardTop + 31);

    // Bold primary Greek readout
    ctx.font = '600 38px StudioMontserrat';
    ctx.fillStyle = '#ECF4FF';
    ctx.fillText(gc.valStr, cx0 + 18, cardTop + 82);

    // Micro sub-caption
    ctx.font = '500 14px StudioMontserrat';
    ctx.fillStyle = 'rgba(164, 202, 232, 0.84)';
    ctx.fillText(gc.sub, cx0 + 18, cardTop + 118);

    // Sleek animated progress bar gauge along bottom of tile
    const barX = cx0 + 18;
    const barY = cardTop + 140;
    const barW = cardW - 36;
    roundRectPath(barX, barY, barW, 8.5, 4);
    ctx.fillStyle = 'rgba(18, 42, 74, 0.72)';
    ctx.fill();

    const fillW = Math.max(16, barW * gc.norm);
    const barGrad = ctx.createLinearGradient(barX, barY, barX + fillW, barY);
    barGrad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.58)`);
    barGrad.addColorStop(1.0, gc.hex);
    roundRectPath(barX, barY, fillW, 8.5, 4);
    ctx.fillStyle = barGrad;
    ctx.fill();
  }

  // 6B. Strike-by-Strike Net Gamma Exposure (GEX) & Vega Skew Profile (30 bi-directional bars)
  const gexTop = 1442;
  const gexHdrY = 1456;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 19px StudioMontserrat';
  ctx.fillStyle = '#88CFFF';
  ctx.fillText('GAMMA EXPOSURE (GEX) & VEGA SKEW PROFILE', deckL, gexHdrY);

  ctx.textAlign = 'right';
  ctx.font = '500 16px StudioMontserrat';
  ctx.fillStyle = 'rgba(154, 198, 232, 0.80)';
  ctx.fillText('CALL +GEX   ·   PUT −GEX', deckR, gexHdrY);

  const gexZeroY = 1612;
  const gexMaxH = 112;
  const gexBars = 30;
  const gexSlotW = deckW / gexBars;
  const gexBarW = gexSlotW - 9.0;

  // Horizontal zero-GEX baseline
  const gzGrad = ctx.createLinearGradient(deckL, gexZeroY, deckR, gexZeroY);
  gzGrad.addColorStop(0.0, 'rgba(38, 166, 255, 0.14)');
  gzGrad.addColorStop(0.14, 'rgba(38, 166, 255, 0.46)');
  gzGrad.addColorStop(0.90, 'rgba(38, 166, 255, 0.46)');
  gzGrad.addColorStop(1.0, 'rgba(38, 166, 255, 0.14)');
  ctx.strokeStyle = gzGrad;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(deckL, gexZeroY);
  ctx.lineTo(deckR, gexZeroY);
  ctx.stroke();

  // Active strike laser indicator coupled to activeRowF
  const activeStrikeX = deckL + activeUS * deckW;
  const lasGrad = ctx.createLinearGradient(activeStrikeX, gexTop + 34, activeStrikeX, gexZeroY + gexMaxH + 14);
  lasGrad.addColorStop(0.0, 'rgba(110, 226, 255, 0.0)');
  lasGrad.addColorStop(0.22, 'rgba(110, 226, 255, 0.56)');
  lasGrad.addColorStop(0.78, 'rgba(110, 226, 255, 0.42)');
  lasGrad.addColorStop(1.0, 'rgba(110, 226, 255, 0.0)');
  ctx.strokeStyle = lasGrad;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(activeStrikeX, gexTop + 34);
  ctx.lineTo(activeStrikeX, gexZeroY + gexMaxH + 14);
  ctx.stroke();

  for (let b = 0; b < gexBars; b++) {
    const tNorm = b / (gexBars - 1); // 0 = 4850 Put wing, 1 = 5350 Call wing
    const bx = deckL + b * gexSlotW + 4.5;

    // Dealer GEX signature: negative put gamma below ATM (tNorm < 0.44), positive call gamma peaking around ATM-to-upside calls!
    const structGex = -0.72 * Math.exp(-Math.pow((tNorm - 0.22) * 3.8, 2.0))
      + 0.88 * Math.exp(-Math.pow((tNorm - 0.66) * 3.4, 2.0))
      + 0.20 * Math.sin(tNorm * Math.PI * 2.0 - 0.8);
    const wave = 0.36 * harm(b * 0.38 + 0.7, -b * 0.31 + 1.5, b * 0.53 + 2.1);
    const val = Math.max(-0.95, Math.min(0.95, structGex + wave));
    const dCur = Math.abs(tNorm - activeUS);
    const pulse = Math.exp(-dCur * dCur * 28.0);
    const bh = Math.max(10, Math.abs(val) * gexMaxH);

    if (val >= 0) {
      const by = gexZeroY - bh;
      const bGrad = ctx.createLinearGradient(bx, by, bx, gexZeroY);
      bGrad.addColorStop(0.0, `rgba(24, 224, 155, ${(0.76 + 0.18 * pulse).toFixed(3)})`);
      bGrad.addColorStop(0.55, `rgba(38, 166, 255, ${(0.56 + 0.14 * pulse).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(18, 92, 192, ${(0.24 + 0.12 * pulse).toFixed(3)})`);
      roundRectPath(bx, by, gexBarW, bh - 2, 4);
      ctx.fillStyle = bGrad;
      ctx.fill();
      ctx.fillStyle = pulse > 0.35 ? '#C4FFE8' : '#58F2BE';
      ctx.fillRect(bx + 2, by, gexBarW - 4, 3.8);
    } else {
      const by = gexZeroY + 2;
      const bGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
      bGrad.addColorStop(0.0, `rgba(255, 140, 56, ${(0.76 + 0.16 * pulse).toFixed(3)})`);
      bGrad.addColorStop(0.55, `rgba(255, 64, 102, ${(0.58 + 0.16 * pulse).toFixed(3)})`);
      bGrad.addColorStop(1.0, `rgba(164, 24, 58, ${(0.24 + 0.12 * pulse).toFixed(3)})`);
      roundRectPath(bx, by, gexBarW, bh, 4);
      ctx.fillStyle = bGrad;
      ctx.fill();
      ctx.fillStyle = pulse > 0.35 ? '#FFC8D4' : '#FF6C8C';
      ctx.fillRect(bx + 2, by + bh - 3.8, gexBarW - 4, 3.8);
    }
  }

  // Crisp calibrated strike ruler beneath GEX profile
  const rulerY = 1736;
  ctx.strokeStyle = 'rgba(54, 160, 232, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(deckL, rulerY);
  ctx.lineTo(deckR, rulerY);
  for (let t = 0; t <= 30; t++) {
    const tx = deckL + (t / 30) * deckW;
    const maj = (t % 6 === 0);
    ctx.moveTo(tx, rulerY);
    ctx.lineTo(tx, rulerY + (maj ? 14 : 7));
  }
  ctx.stroke();

  const rulerLabels = ['4850', '4950', '5050 ATM', '5150', '5250', '5350'];
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.font = '600 17px StudioMontserrat';
  for (let k = 0; k < rulerLabels.length; k++) {
    const lx = deckL + (k / (rulerLabels.length - 1)) * deckW;
    ctx.fillStyle = (k === 2) ? '#7CE0FF' : 'rgba(154, 198, 232, 0.80)';
    ctx.fillText(rulerLabels[k], Math.min(deckR - 26, Math.max(deckL + 26, lx)), rulerY + 26);
  }

  // =========================================================================
  // 7. SUBTLE FAR-RIGHT OUT-OF-FOCUS LOOMING BOKEH TELEMETRY BARS (ZERO TEXT -> ZERO CLIP!)
  // =========================================================================
  for (let i = 0; i < 12; i++) {
    const ry = 370 + i * 74;
    const h = 0.5 + 0.5 * harm(i * 0.68 + 0.7, -i * 0.84 + 1.3, i * 1.07);
    const bw = 42 + 165 * h;
    ctx.fillStyle = (i % 4 === 0)
      ? `rgba(255, 140, 56, ${(0.16 + 0.22 * h).toFixed(3)})`
      : (i % 4 === 2)
        ? `rgba(24, 224, 155, ${(0.16 + 0.22 * h).toFixed(3)})`
        : `rgba(38, 166, 255, ${(0.16 + 0.22 * h).toFixed(3)})`;
    roundRectPath(3015, ry, bw, 14, 4);
    ctx.fill();
  }

  ctx.restore();
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Fast cubic approximation to pow(c, 2.2) — ~10x faster than scalar pow() on CPU SwiftShader
vec3 fastToLin(vec3 c) {
  vec3 s = max(c, vec3(0.0));
  return s * s * (0.85 + 0.15 * s);
}

// Safe midnight-obsidian sapphire Canvas2D texture fetch (returns exact #03060B floor smoothly outside [0..1] -> zero edge smearing!)
vec3 sampleCanvasSafe(sampler2D tex, vec2 uv, float lod) {
  const vec3 OBSIDIAN_LIN = vec3(0.00012, 0.00047, 0.00159);
  vec2 d = min(uv, 1.0 - uv);
  float edge = smoothstep(0.000, 0.006, min(d.x, d.y));
  if (edge <= 0.001) return OBSIDIAN_LIN;
  vec3 s = fastToLin(textureLod(tex, clamp(uv, vec2(0.001), vec2(0.999)), lod).rgb);
  return mix(OBSIDIAN_LIN, s, edge);
}

// Precomputed constant 16-tap Gaussian-weighted Golden-Angle Vogel-Disc (dx, dy, weight) -> zero trig/sqrt/exp inside loop!
const vec3 VOGEL16[16] = vec3[16](
  vec3(-0.1843,  0.1689, 0.9560),
  vec3( 0.0310, -0.3522, 0.9139),
  vec3( 0.2512,  0.3527, 0.8737),
  vec3(-0.4838, -0.1261, 0.8353),
  vec3( 0.4535, -0.3269, 0.7985),
  vec3(-0.1449,  0.5950, 0.7634),
  vec3(-0.3125, -0.5829, 0.7298),
  vec3( 0.6788,  0.1979, 0.6977),
  vec3(-0.6808,  0.3145, 0.6670),
  vec3( 0.2995, -0.7316, 0.6376),
  vec3( 0.3054,  0.7709, 0.6096),
  vec3(-0.8180, -0.2845, 0.5827),
  vec3( 0.8698, -0.2367, 0.5571),
  vec3(-0.4716,  0.8078, 0.5326),
  vec3(-0.2454, -0.9366, 0.5092),
  vec3( 0.9225,  0.3860, 0.4868)
);

// Precomputed constant 4-tap dual-tier rotated mipmap bloom rings
const vec2 BLOOM4_A[4] = vec2[4](
  vec2( 0.9239,  0.3827),
  vec2(-0.3827,  0.9239),
  vec2(-0.9239, -0.3827),
  vec2( 0.3827, -0.9239)
);
const vec2 BLOOM4_B[4] = vec2[4](
  vec2( 0.3827,  0.9239),
  vec2(-0.9239,  0.3827),
  vec2(-0.3827, -0.9239),
  vec2( 0.9239, -0.3827)
);

// Gaussian-weighted VOGEL16 shallow telephoto DOF + lossless LOD-4.0 dark-obsidian early-out (identical Nyquist lod floor!)
vec3 sampleCinemaMacroDOF16(sampler2D tex, vec2 puv, float cocPx, vec2 res, float cocNorm, float probeMax) {
  if (cocPx < 0.30) return sampleCanvasSafe(tex, puv, 0.0);

  float lod = clamp(log2(max(1.0, cocPx * 0.56)), 0.0, 3.25);
  // Lossless dark-obsidian early-out using the EXACT same Nyquist lod floor (zero sharp grid leakage under blurred text!)
  vec3 fastMip = sampleCanvasSafe(tex, puv, lod);
  if (probeMax < 0.014) return fastMip;

  vec2 texel = 1.0 / res;
  vec3 acc = sampleCanvasSafe(tex, puv, lod * 0.52) * 1.65;
  float wSum = 1.65;
  vec2 scale = cocPx * texel;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    acc += sampleCanvasSafe(tex, puv + tap.xy * scale, lod) * tap.z;
    wSum += tap.z;
  }
  vec3 baseBokeh = acc / wSum;

  // Subtle outer-edge optical RGB chromatic dispersion strictly outside focal band
  if (cocNorm > 0.22) {
    vec2 caOff = vec2(cocPx * 0.22, -cocPx * 0.08) * texel;
    float dispR = sampleCanvasSafe(tex, puv + caOff, lod).r;
    float dispB = sampleCanvasSafe(tex, puv - caOff, lod).b;
    float caMix = smoothstep(0.22, 0.88, cocNorm) * 0.44;
    baseBokeh = vec3(mix(baseBokeh.r, dispR, caMix), baseBokeh.g, mix(baseBokeh.b, dispB, caMix));
  }
  return mix(fastMip, baseBokeh, smoothstep(0.014, 0.030, probeMax));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  float resScale = uRes.y / 2160.0;
  float sP = sin(uPhase);
  float cP = cos(uPhase);
  float c3 = cos(uPhase * 3.0);

  // Opposite cinema macro pitch & clockwise Dutch roll (+4.7 deg) vs n31_03 (-5.2 deg, tiltX = -0.38)!
  // Top-right looms closest foreground; bottom-left recedes into deep dark-obsidian sapphire glass copy-space sanctuary!
  float roll = 0.082 + 0.004 * sP;
  float cR = cos(roll);
  float sR = sin(roll);
  float asp = uRes.y / uRes.x;
  vec2 dUv = vec2(uv.x - 0.5, (uv.y - 0.5) * asp);
  vec2 uvRot = vec2(dUv.x * cR - dUv.y * sR, (dUv.x * sR + dUv.y * cR) / asp) + 0.5;

  float tiltX = 0.29 + 0.008 * cP;
  float tiltY = 0.20 + 0.008 * sP;
  float zoom  = 1.18 + 0.006 * cP;
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uvRot, tiltX, tiltY, zoom, depthHud);
  // Subtle ~1.0% telephoto camera micro-drift + exact panel framing
  puv += vec2(-0.012, 0.016) + vec2(0.004 * cP, -0.003 * sP);

  // Physically depth-coupled '\' Scheimpflug focal plane sweeping across IV Matrix, 3D Smile Surface & Lower-Right Greeks!
  float focusTarget = 0.036 + 0.014 * sP + 0.005 * c3;
  float focusDist = abs(depthHud - focusTarget);
  float cocNorm = smoothstep(0.052, 0.215, focusDist);
  float cocPx = cocNorm * 15.5 * resScale;

  // Single coarse LOD-4.0 linear-space neighborhood probe for lossless dark-obsidian DOF & bloom early-out
  float lodBase = max(0.0, log2(max(0.25, resScale)));
  vec2 dBound = min(puv, 1.0 - puv);
  float inCanvas = step(0.001, min(dBound.x, dBound.y));
  vec3 probeLin = fastToLin(textureLod(uCanvasTex, clamp(puv, vec2(0.002), vec2(0.998)), clamp(4.0 + lodBase, 2.0, 4.0)).rgb) * inCanvas;
  float probeMax = max(probeLin.r, max(probeLin.g, probeLin.b));

  // Gaussian-weighted VOGEL16 shallow telephoto DOF + subtle outer chromatic dispersion
  vec3 col = sampleCinemaMacroDOF16(uCanvasTex, puv, cocPx, uRes, cocNorm, probeMax);

  // Analytical 32-bit DOF-coupled etched sapphire-obsidian glass micro-grid (whispers smoothly across lower-left sanctuary!)
  vec2 gridCoord = puv * vec2(26.0, 15.0);
  vec2 gridCell = abs(fract(gridCoord + 0.5) - 0.5);
  float gridBlur = 0.011 + cocNorm * 0.095;
  float gLineX = 1.0 - smoothstep(0.002, gridBlur, gridCell.x);
  float gLineY = 1.0 - smoothstep(0.002, gridBlur, gridCell.y);
  float gEnergy = 0.011 / gridBlur;
  // Tapers softly into serene dark sapphire obsidian toward lower-left copy-space (puv.x < 0.45, puv.y < 0.46)
  float lowerLeftFade = smoothstep(-0.05, 0.58, puv.x) * 0.52 + smoothstep(0.04, 0.64, puv.y) * 0.48;
  float gridMask = max(gLineX, gLineY) * (0.22 + 0.78 * gEnergy) * (0.26 + 0.74 * clamp(lowerLeftFade, 0.0, 1.0));
  col += vec3(0.0020, 0.0068, 0.0155) * gridMask;

  // Luminance- & chroma-gated physical macro OLED RGB subpixel aperture strictly inside razor-sharp focal band!
  // Pitch 768x432 -> ~5.5 screen px per OLED pixel at 4K (~1.8px per R/G/B phosphor bar), zero 540p moire!
  float inFocus = 1.0 - smoothstep(0.046, 0.136, focusDist);
  float emitLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float cMax = max(col.r, max(col.g, col.b));
  float cMin = min(col.r, min(col.g, col.b));
  float chroma = clamp((cMax - cMin) / max(cMax, 0.001), 0.0, 1.0);
  float triadGain = mix(0.32, 0.44, smoothstep(0.18, 0.64, chroma));
  float subAmp = inFocus * 0.45 * smoothstep(0.24, 0.72, resScale) * smoothstep(0.007, 0.048, emitLum);
  if (subAmp > 0.004) {
    float subX = fract(puv.x * 768.0);
    float subY = fract(puv.y * 432.0);
    vec3 subMask = vec3(
      smoothstep(0.03, 0.14, subX) * (1.0 - smoothstep(0.27, 0.38, subX)),
      smoothstep(0.34, 0.45, subX) * (1.0 - smoothstep(0.59, 0.70, subX)),
      smoothstep(0.65, 0.76, subX) * (1.0 - smoothstep(0.90, 0.98, subX))
    );
    float rowAperture = 0.80 + 0.20 * smoothstep(0.04, 0.17, subY) * (1.0 - smoothstep(0.83, 0.96, subY));
    col *= mix(vec3(1.0), (0.79 + triadGain * subMask) * rowAperture, subAmp);
  }

  // Strictly normalized 2-tier center+4-tap Mipmap-Nyquist bloom (0.36 center + 4*0.16 ring, lod1=3.15/r1=5.4px, lod2=4.35/r2=13.8px) -> ZERO 4-lobe glyph ghosting!
  if (probeMax > 0.014) {
    vec2 texel = 1.0 / uRes;
    float lod1 = clamp(3.15 + lodBase, 1.4, 3.25);
    float lod2 = clamp(4.35 + lodBase, 2.4, 4.45);
    vec2 r1 = texel * (5.4 * resScale);
    vec2 r2 = texel * (13.8 * resScale);
    vec3 b1 = max(sampleCanvasSafe(uCanvasTex, puv, lod1) - vec3(0.11), vec3(0.0)) * 0.36;
    vec3 b2 = max(sampleCanvasSafe(uCanvasTex, puv, lod2) - vec3(0.065), vec3(0.0)) * 0.36;
    for (int i = 0; i < 4; i++) {
      vec3 s1 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_A[i] * r1, lod1);
      vec3 s2 = sampleCanvasSafe(uCanvasTex, puv + BLOOM4_B[i] * r2, lod2);
      b1 += max(s1 - vec3(0.11), vec3(0.0)) * 0.16;
      b2 += max(s2 - vec3(0.065), vec3(0.0)) * 0.16;
    }
    vec3 bloom = b1 * 0.56 + b2 * 0.44;
    float bGate = smoothstep(0.014, 0.036, probeMax);
    col += bloom * 0.32 * vec3(0.84, 0.91, 0.98) * bGate;
  }

  // Curved sapphire anti-reflective optical glass coating sheen + subtle matrix/surface light-spill onto lower-left dark glass!
  // 32-bit analytical float -> zero CAMBI banding + rich qCenterStd >= 6.5 inside lower-left copy-box while keeping WCAG p05 >= 12.5:1!
  float sheenPrimary = (uv.x * 0.68 + uv.y * 0.74) - (0.37 + 0.020 * sP);
  float sheenSec     = (uv.x * 0.84 - uv.y * 0.46) - (0.14 + 0.016 * c3);
  float glassSheenA  = exp(-sheenPrimary * sheenPrimary * 13.5) * 0.052;
  float glassSheenB  = exp(-sheenSec * sheenSec * 16.0) * 0.016;
  // Subtle ambient optical light-spill from IV Matrix (above) and Greeks Deck (right) onto adjacent dark sapphire glass
  float matrixSpill  = exp(-pow((uv.x - 0.36) * 3.0, 2.0) - pow((uv.y - 0.43) * 4.2, 2.0)) * 0.018;
  // Sapphire anti-reflective coating viewing-angle tint shift (deep electric sapphire -> cool indigo-cobalt whisper)
  vec3 arTintA = mix(vec3(0.18, 0.44, 0.90), vec3(0.24, 0.58, 0.94), smoothstep(0.05, 0.65, uv.x));
  vec3 arTintB = vec3(0.28, 0.48, 0.86);
  col += arTintA * glassSheenA + arTintB * glassSheenB + vec3(0.22, 0.52, 0.88) * matrixSpill;

  // Velvety dark midnight-sapphire optical lens vignette keeping lower-left corner deep & copy-space WCAG AAA >= 12.5:1
  float vig = 1.0 - 0.52 * smoothstep(0.32, 1.12, length((uv - vec2(0.58, 0.56)) * vec2(1.18, 1.02)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.05);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.010;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'n32_07',
  filename: 'Macro oblique OLED equity options volatility matrix shallow DOF 4K.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_cyber_hud_dof',
  archetypeUsed: 'arch_cyber_hud_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
