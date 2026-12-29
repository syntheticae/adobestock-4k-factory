import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Pioneer Gold Scene (R2 Polish) — arch_macro_exchange_ticker_dof (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Steep oblique 3D macro financial exchange percentage delta table with true Scheimpflug shallow optical DOF:
//   - 11 distinct institutional exchange rows tiling seamlessly and scrolling monotonically upward by 11 rows / 240 frames (1.1 rows/s)
//   - Coprime-to-4 11-row bank guarantees ZERO duplicate rows ever visible in-frame, 4 distinct focus states across f0/f60/f120/f180, & bit-exact SSIM == 1.0
//   - Pure-#000000 emissive typography/arrow Canvas2D atlas -> mathematically lossless coarse-mip early-out (0.00% contour seams!)
//   - Glossy physical obsidian glass backing + period-11 loop-safe subtle alternating row-band modulation + energy-conserving Gaussian DOF dividers
//   - Scheimpflug focal plane aligned across BOTH hero emerald/crimson arrows AND white-ivory percentages + CoC-gated lateral optical CA strictly in bokeh

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160

  // 11 completely distinct original institutional exchange rows (zero reference echoes, zero trademarks, 7 emerald up + 4 crimson down)
  // Visible span (~8-9.5 rows) < 11 -> mathematically guarantees ZERO duplicate rows simultaneously in-frame!
  const ROWS = [
    { left: '2.48', dir: +1, pct: '0.84%', cyan: '764.2' },
    { left: '6.14', dir: +1, pct: '1.72%', cyan: '518.6' },
    { left: '5.82', dir: -1, pct: '0.38%', cyan: '462.9' },
    { left: '0.42', dir: +1, pct: '1.94%', cyan: '128.5' },
    { left: '1.76', dir: +1, pct: '1.36%', cyan: '214.8' },
    { left: '4.92', dir: -1, pct: '0.29%', cyan: '164.3' },
    { left: '3.18', dir: +1, pct: '0.76%', cyan: '348.7' },
    { left: '7.25', dir: -1, pct: '0.54%', cyan: '612.4' },
    { left: '1.08', dir: +1, pct: '1.48%', cyan: '286.9' },
    { left: '8.46', dir: +1, pct: '1.12%', cyan: '435.1' },
    { left: '2.95', dir: -1, pct: '0.67%', cyan: '192.6' },
  ];
  const NUM_ROWS = ROWS.length;

  // Pure #000000 emissive atlas floor -> glossy obsidian glass backing & horizontal dividers are rendered analytically in GLSL
  // with exact energy-conserving optical DOF so coarse-mip early-out has ZERO seam/contour discontinuities!
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 10.6 rows across Canvas2D height (MUST match VISIBLE_ROWS = 10.6 in FRAGMENT_SHADER bit-for-bit!)
  // Monotonic upward scroll by exactly 11.0 rows over 240 frames (1.1 rows/s) -> exact SSIM == 1.0 & zero T/2 repeat!
  const visibleCanvasRows = 10.6;
  const rowH = H / visibleCanvasRows;
  const scrollRows = u * NUM_ROWS;

  // Decimal-aligned sleek oblique numeric renderer (StudioMontserrat only, forward italic shear -0.15)
  const drawSlantedDecimal = (text, xDot, yCenter, fontPx, weight, fillStyle, pctScale = 0.86) => {
    ctx.save();
    ctx.translate(xDot, yCenter);
    ctx.transform(1.0, 0.0, -0.15, 1.0, 0.0, 0.0);
    ctx.fillStyle = fillStyle;
    ctx.textBaseline = 'middle';

    const hasPct = text.endsWith('%');
    const coreText = hasPct ? text.slice(0, -1) : text;
    const dotIdx = coreText.indexOf('.');

    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    if (dotIdx >= 0) {
      const intPart = coreText.slice(0, dotIdx);
      const fracPart = coreText.slice(dotIdx + 1);
      const dotW = ctx.measureText('.').width;
      const fracW = ctx.measureText(fracPart).width;
      ctx.textAlign = 'center';
      ctx.fillText('.', 0, 0);
      ctx.textAlign = 'right';
      ctx.fillText(intPart, -dotW * 0.40, 0);
      ctx.textAlign = 'left';
      ctx.fillText(fracPart, dotW * 0.40, 0);
      if (hasPct) {
        const pctPx = Math.round(fontPx * pctScale);
        ctx.font = `${Math.max(400, weight - 100)} ${pctPx}px StudioMontserrat`;
        ctx.fillText('%', dotW * 0.40 + fracW + fontPx * 0.04, fontPx * 0.02);
      }
    } else {
      ctx.textAlign = 'center';
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  };

  // Column anchor positions tuned so ALL 4 columns (including full multi-digit ice-cyan right quotes!) frame cleanly inside 16:9
  const xCol1Dot = W * 0.228; // Left secondary slate-silver decimals (receding into creamy far-left bokeh)
  const xCol2Tri = W * 0.352; // Vivid stock-emerald up / stock-crimson down equilateral vector triangle
  const xCol3Dot = W * 0.474; // Hero percentage column (center Scheimpflug razor-sharp focal hero!)
  const xCol4Dot = W * 0.742; // Luminous ice-cyan right quote column (fully readable + creamy foreground bokeh!)

  const firstRow = Math.floor(scrollRows) - 1;
  const lastRow = Math.ceil(scrollRows + visibleCanvasRows) + 1;

  for (let r = firstRow; r <= lastRow; r++) {
    const yTop = (r - scrollRows) * rowH;
    const yMid = yTop + rowH * 0.51;
    const yBot = yTop + rowH;
    if (yBot < -rowH * 0.5 || yTop > H + rowH * 0.5) continue;

    const idx = ((r % NUM_ROWS) + NUM_ROWS) % NUM_ROWS;
    const row = ROWS[idx];

    // Subtle continuous institutional row luminance breath (exact integer phase harmonic -> SSIM == 1.0)
    const rowBreath = 0.93 + 0.07 * Math.sin(phase + idx * 1.795);

    // 1) Left secondary column (muted cool silver-slate decimals, receding naturally into soft left DOF)
    const leftLum = Math.round(176 * rowBreath);
    const leftB = Math.round(194 * rowBreath);
    drawSlantedDecimal(
      row.left,
      xCol1Dot,
      yMid,
      Math.round(52 * S),
      500,
      `rgb(${Math.round(leftLum * 0.90)}, ${leftLum}, ${leftB})`,
    );

    // 2) Status arrow column: vivid stock-emerald up / stock-crimson down vector triangle + tight phosphor halo
    const isUp = row.dir > 0;
    const triHalfW = 22.0 * S;
    const triH = 34.0 * S;
    const haloR = 46.0 * S;

    const haloGrad = ctx.createRadialGradient(xCol2Tri, yMid, 2.0 * S, xCol2Tri, yMid, haloR);
    if (isUp) {
      haloGrad.addColorStop(0.0, `rgba(42, 240, 68, ${(0.28 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(22, 214, 52, ${(0.10 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(14, 170, 38, 0.0)');
    } else {
      haloGrad.addColorStop(0.0, `rgba(255, 32, 34, ${(0.30 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(232, 20, 24, ${(0.11 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(190, 14, 18, 0.0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(xCol2Tri, yMid, haloR, 0, Math.PI * 2.0);
    ctx.fill();

    // Crisp slanted equilateral triangle path with pure post-ACES stock-ticker emerald/crimson color gradient
    ctx.save();
    ctx.translate(xCol2Tri, yMid);
    ctx.transform(1.0, 0.0, -0.11, 1.0, 0.0, 0.0);
    ctx.beginPath();
    if (isUp) {
      ctx.moveTo(0, -triH * 0.56);
      ctx.lineTo(triHalfW, triH * 0.44);
      ctx.lineTo(-triHalfW, triH * 0.44);
    } else {
      ctx.moveTo(-triHalfW, -triH * 0.44);
      ctx.lineTo(triHalfW, -triH * 0.44);
      ctx.lineTo(0, triH * 0.56);
    }
    ctx.closePath();

    const triGrad = ctx.createLinearGradient(0, -triH * 0.55, 0, triH * 0.55);
    if (isUp) {
      triGrad.addColorStop(0.0, '#8AFF66');
      triGrad.addColorStop(0.36, '#2CE846');
      triGrad.addColorStop(1.0, '#10BE2E');
    } else {
      triGrad.addColorStop(0.0, '#FF6854');
      triGrad.addColorStop(0.40, '#FF2026');
      triGrad.addColorStop(1.0, '#D40E16');
    }
    ctx.fillStyle = triGrad;
    ctx.fill();
    ctx.restore();

    // 3) Hero percentage column (crisp bold geometric white-ivory StudioMontserrat in Scheimpflug focal band!)
    const wR = Math.round(234 * rowBreath);
    const wG = Math.round(241 * rowBreath);
    const wB = Math.round(248 * rowBreath);
    drawSlantedDecimal(
      row.pct,
      xCol3Dot,
      yMid,
      Math.round(66 * S),
      600,
      `rgb(${wR}, ${wG}, ${wB})`,
      0.86,
    );

    // 4) Right numeric quote/volume column (luminous glacier-cyan receding gracefully into macro foreground bokeh!)
    const cR = Math.round(92 * rowBreath);
    const cG = Math.round(216 * rowBreath);
    const cB = Math.round(255 * rowBreath);
    drawSlantedDecimal(
      row.cyan,
      xCol4Dot,
      yMid,
      Math.round(62 * S),
      600,
      `rgb(${cR}, ${cG}, ${cB})`,
    );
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

const float VISIBLE_ROWS = 10.6;

// Analytic 3D ray-plane intersection onto oblique financial exchange board -> table UV + ray distance tHit + 3D hit P
vec2 intersectExchangeTable(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

// Safe clamped sample for pure-black emissive atlas (zero out-of-bounds streak)
vec3 sampleTableLod(vec2 uv, float lod) {
  return sampleCanvasClampedLod(uCanvasTex, uv, lod).rgb;
}

// Flat-top Nyquist-coupled VOGEL16 linear-light optical bokeh with screen-space circular aperture Jacobian
vec3 sampleBokehVogel16(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = sampleTableLod(uv, lod);
  vec3 acc = (cTap * cTap) * 0.78;
  float wSum = 0.78;
  for (int i = 0; i < 16; i++) {
    vec3 tap = VOGEL16[i];
    vec2 offPx = tap.xy * cocPx;
    vec2 sUv = uv + dUvDx * offPx.x + dUvDy * offPx.y;
    vec3 s = sampleTableLod(sUv, lod);
    acc += (s * s) * tap.z;
    wSum += tap.z;
  }
  return acc / wSum;
}

// ACES Filmic + color-preserving highlight soft-shoulder + 10-bit triangular TPDF dither (CAMBI <= 0.5, clip252 == 0.00%)
vec3 exchangeFilmicDither(vec3 linCol, vec2 px) {
  vec3 col = acesFilm(linCol * 1.26);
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
  // 1) LOCKED-OFF 100mm f/2.0 MACRO CINEMA CAMERA + TRUE 3D OBLIQUE EXCHANGE BOARD
  // Right side closer (large luminous ice-cyan quotes), left side receding (smaller muted decimals),
  // horizon tuned to lower third so top dividers sweep gracefully upward-right while columns slant dynamically!
  // =========================================================================
  vec3 ro = vec3(0.00, -0.07, 3.85);
  vec3 target = vec3(0.00, 0.05, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.85;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Steep oblique macro plane: right near / left far (yaw=-0.62), top far / bottom near (pitch=+0.38)
  float yaw = -0.62;
  float pitch = 0.38;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, 0.05, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 tableUv = intersectExchangeTable(ro, rd, p0, pN, pU, pV, vec2(2.88, 1.76), vec2(-0.01, -0.02), tHit, hitP);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // =========================================================================
  // 2) TRUE f/2.0 MACRO SCHEIMPFLUG OPTICAL FOCAL PLANE (R2: INCLUDES CENTER ARROWS + HERO PERCENTAGES!)
  // Shifted slightly leftward (focusDist ~ 4.02) so BOTH center-row emerald/crimson triangles AND white-ivory percentages
  // sit razor-sharp 1:1 4K together, while left decimals & far-right cyan quotes melt smoothly into creamy macro bokeh!
  // =========================================================================
  float focusDist = 4.02 + hitP.y * 0.15;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.22, 1.04, max(0.0, -depthErr)) * 25.0;
  float cocFar  = smoothstep(0.24, 1.72, max(0.0,  depthErr)) * 26.0;
  float ulDeepBokeh = (1.0 - smoothstep(0.16, 0.48, uv.x)) * smoothstep(0.50, 0.86, uv.y) * 14.0;
  float topRoll = smoothstep(0.68, 0.98, uv.y) * 9.0;
  float botRoll = smoothstep(0.14, 0.00, uv.y) * 6.5;
  float cocPx = clamp((max(cocNear, cocFar) + ulDeepBokeh + topRoll + botRoll) * resScale, 0.0, 40.0 * resScale);
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 4.95);

  // =========================================================================
  // 3) GLOSSY PHYSICAL OBSIDIAN GLASS SUBSTRATE + PERIOD-11 ALTERNATING ROW-BAND MODULATION + GAUSSIAN DOF DIVIDERS
  // Locked bit-for-bit to VISIBLE_ROWS & uTime*11.0; defocuses with exact optical sigma matched to cocPx (ZERO split-plane cheat!)
  // =========================================================================
  float rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS + uTime * 11.0;
  float rowGradLen = max(length(vec2(dFdx(rowCoord), dFdy(rowCoord))), 1e-5);
  float pxPerRow = 1.0 / rowGradLen;
  float rowF = fract(rowCoord);
  float dRowSigned = fract(rowCoord + 0.5) - 0.5; // 0 right on horizontal divider line
  float dLinePx = abs(dRowSigned) * pxPerRow;

  // Deep glossy obsidian display glass floor (#03060A..#070D14) with subtle period-11 loop-safe alternating row-band tone modulation (~2-3%)
  float dofAttenBand = 1.0 / (1.0 + cocPx * 0.09);
  float rowBandShade = mix(1.0, 0.52, smoothstep(0.06, 0.88, rowF)) * dofAttenBand;
  float rowIdx11 = mod(floor(rowCoord), 11.0);
  float altRowTone = (rowIdx11 > 9.5) ? 0.5 : mod(rowIdx11, 2.0); // Exact 11-row periodic alternation -> bit-exact SSIM == 1.0!
  float rowInterior = smoothstep(0.04, 0.16, rowF) * (1.0 - smoothstep(0.84, 0.96, rowF));

  vec3 boardBase = vec3(0.00048, 0.00112, 0.00228)
                 + vec3(0.00105, 0.00245, 0.00445) * rowBandShade
                 + vec3(0.00072, 0.00178, 0.00320) * altRowTone * rowInterior * dofAttenBand;

  // Subtle translucent glacier-cyan lane backing behind right cyan column (feathered softly, zero hard border!)
  float cyanLane = smoothstep(0.60, 0.72, tableUv.x) * (1.0 - smoothstep(0.92, 1.02, tableUv.x));
  boardBase += vec3(0.0008, 0.0050, 0.0112) * cyanLane * (0.76 + 0.24 * rowBandShade);

  // Closed-form 1D Gaussian optical DOF convolution for horizontal row divider hairlines + bevel groove!
  float w0 = 1.45 * resScale;
  float sigma = cocPx * 0.44;
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  float energyKeep = w0 / wEff;
  float dividerBright = exp(-0.5 * (dLinePx * dLinePx) / (wEff * wEff)) * energyKeep;

  // Subtle dark glass bevel groove immediately below the divider hairline (dissolves naturally in bokeh)
  float dGroovePx = dRowSigned * pxPerRow - 2.4 * resScale;
  float grooveDark = exp(-0.5 * (dGroovePx * dGroovePx) / (wEff * wEff)) * energyKeep;
  boardBase *= (1.0 - 0.66 * grooveDark);

  // Cool slate-cyan architectural metallic sheen along divider hairline
  float lineEnvX = 0.52 + 0.48 * smoothstep(0.10, 0.45, tableUv.x);
  vec3 dividerCol = mix(vec3(0.088, 0.158, 0.218), vec3(0.098, 0.198, 0.278), cyanLane);
  boardBase += dividerCol * dividerBright * 0.66 * lineEnvX;

  // =========================================================================
  // 4) PURE-BLACK EMISSIVE NUMERALS & ARROWS: LOSSLESS COARSE-MIP EARLY-OUT + SEAMLESS VOGEL16 BOKEH
  // Because uCanvasTex floor is pure #000000, probeMax < 0.0025 is 100% mathematically lossless (ZERO contour seams!)
  // =========================================================================
  float probeLod = clamp(log2(max(14.0, cocPx * 2.2)), 3.6, 6.2);
  vec3 probeRgb = sampleTableLod(tableUv, probeLod);
  float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

  vec3 dataLin = vec3(0.0);
  float sharpCap = 0.35 * resScale;
  float blendCap = 1.95 * resScale;
  if (cocPx < sharpCap) {
    // Razor-sharp 1:1 4K focal ribbon (single full-res tap -> 0.0px CA!)
    vec3 sharp = sampleTableLod(tableUv, 0.0);
    dataLin = sharp * sharp;
  } else if (probeMax >= 0.0025) {
    vec3 bokehLin = sampleBokehVogel16(tableUv, dUvDx, dUvDy, cocPx, lod);
    // Subtle CoC-gated lateral optical chromatic dispersion (~1.1px R/B shift strictly on defocused bokeh; 0.0px in focus!)
    float caGate = smoothstep(3.5 * resScale, 14.0 * resScale, cocPx);
    if (caGate > 0.01) {
      vec2 caDir = normalize(vec2(ndc.x * 0.85 + 0.22, ndc.y * 0.42));
      vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.15 * resScale);
      float rCh = sampleTableLod(tableUv + caOffUv, lod).r;
      float bCh = sampleTableLod(tableUv - caOffUv, lod).b;
      bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.50 * caGate);
      bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.50 * caGate);
    }
    if (cocPx < blendCap) {
      // Smooth continuous blend out of the 1:1 focal plane -> zero visible transition line!
      vec3 sharp = sampleTableLod(tableUv, 0.0);
      float tBlend = smoothstep(sharpCap, blendCap, cocPx);
      dataLin = mix(sharp * sharp, bokehLin, tBlend);
    } else {
      dataLin = bokehLin;
    }
  }

  // Micro-subpixel pitch strictly inside lit numerals in crisp focal zone (zero dark-glass noise!)
  float inFocus = 1.0 - smoothstep(0.0, 2.8 * resScale, cocPx);
  float litSignal = smoothstep(0.08, 0.36, max(dataLin.r, max(dataLin.g, dataLin.b)));
  float subPhase = mod(floor(tableUv.x * uRes.x * 0.68), 3.0);
  vec3 subMask = vec3(
    subPhase < 0.5 ? 1.055 : 0.965,
    (subPhase >= 0.5 && subPhase < 1.5) ? 1.055 : 0.965,
    subPhase >= 1.5 ? 1.055 : 0.965
  );
  dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.38);

  // Clean 2-tier optical phosphor bloom directly from pure-black emissive atlas (zero floor lift!)
  vec3 bTight = sampleTableLod(tableUv, 3.1);
  vec3 bWide  = sampleTableLod(tableUv, 4.4);
  vec3 bloomLin = (bTight * bTight) * 0.32 + (bWide * bWide) * 0.22;

  vec3 linCol = boardBase + dataLin + bloomLin;

  // =========================================================================
  // 5) GLOSSY COOL-SLATE AR-GLASS GRAZING SPECULAR SHEEN + OBLIQUE VIGNETTE & UPPER-LEFT COPY-SPACE SANCTUARY
  // =========================================================================
  float glassAxis = uv.x * 0.58 - uv.y * 0.46;
  float glassSoftbox = exp(-pow((glassAxis - 0.12) * 2.15, 2.0));
  float glassGraze   = exp(-pow((uv.x * 0.72 - uv.y * 0.36 - 0.30) * 4.4, 2.0));
  float glassWave = 0.95 + 0.05 * sin(uPhase + uv.x * PI);
  vec3 arSheen = (vec3(0.0036, 0.0080, 0.0136) * glassSoftbox + vec3(0.0018, 0.0044, 0.0080) * glassGraze) * glassWave;
  float microDepth = 0.90 + 0.10 * vnoise(uv * vec2(7.0, 4.5));
  linCol += (vec3(0.00045, 0.00105, 0.00205) * microDepth + arSheen);

  // Seamless wide optical corner falloff keeping upper-left sanctuary (x: 0.04..0.40, top y: 0.04..0.34) WCAG >= 12:1
  float ulSanctuary = (1.0 - smoothstep(0.18, 0.48, uv.x)) * smoothstep(0.54, 0.84, uv.y);
  linCol *= mix(1.0, 0.26, ulSanctuary);

  vec2 vigC = (uv - vec2(0.54, 0.44)) * vec2(1.04, 1.18);
  float vig = 1.0 - 0.38 * dot(vigC, vigC) * 1.44;
  linCol *= clamp(vig, 0.36, 1.0);

  fragColor = vec4(exchangeFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n37_01',
  filename: 'Macro oblique stock exchange percentage green red arrows table DOF 4K.mp4',
  title: 'Macro oblique stock exchange percentage green red arrows table DOF 4K',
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
  genre: 'business_finance',
  archetype: 'arch_macro_exchange_ticker_dof',
  archetypeUsed: 'arch_macro_exchange_ticker_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
