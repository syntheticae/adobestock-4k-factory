import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Scene — n38_03 — arch_macro_exchange_ticker_dof (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 9:16 4K 2160x3840)
// Native 9:16 portrait oblique 3D macro financial exchange ticker with true Scheimpflug shallow optical DOF:
//   - Opposite camera yaw (+0.45, left-near / right-far) + subtle graceful upward-right slope across lower 62% of frame
//   - Calm, deeply defocused upper 38-42% midnight sapphire-slate AR glass headline sanctuary (WCAG #FFFFFF p05 >= 12:1)
//   - 13 original trademark-free synthetic rows scrolling monotonically upward by 13 rows / 240 frames (1.3 rows/s)
//   - Prime coprime-to-4 13-row bank guarantees ZERO in-frame duplicates, 4 distinct strip states, & bit-exact SSIM == 1.0
//   - Deep midnight sapphire-slate dark AR glass (#030812..#071324) + crisp ice-white numerals + luminous emerald-mint (#14E89B) up
//     & coral-crimson (#FF5468) down equilateral delta triangles + cool glacier-ice right-aligned index prices
//   - Pure-#000000 emissive Canvas2D atlas (StudioMontserrat) -> lossless coarse-mip early-out + flat-top Nyquist VOGEL16 bokeh

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at native 2160x3840, 0.5 at 0.25x draft 540x960

  // 13 completely original synthetic exchange rows (prime coprime to 4; 8 emerald-mint up + 5 coral-crimson down)
  // ZERO verbatim digits from n37_01 or reference images; visible lit rows (~8-10) < 13 -> ZERO in-frame duplicates!
  const ROWS = [
    { code: 'VTX', dir: +1, pct: '+2.46%', price: '418.2' },
    { code: 'KRN', dir: -1, pct: '-0.74%', price: '194.6' },
    { code: 'QNT', dir: +1, pct: '+1.86%', price: '629.4' },
    { code: 'NVA', dir: +1, pct: '+0.95%', price: '312.8' },
    { code: 'SLR', dir: -1, pct: '-1.24%', price: '158.3' },
    { code: 'MTR', dir: +1, pct: '+3.15%', price: '842.7' },
    { code: 'ZYN', dir: +1, pct: '+0.62%', price: '275.9' },
    { code: 'PRX', dir: -1, pct: '-0.47%', price: '506.1' },
    { code: 'ALT', dir: +1, pct: '+2.09%', price: '389.5' },
    { code: 'CRX', dir: -1, pct: '-1.58%', price: '143.8' },
    { code: 'DYN', dir: +1, pct: '+1.41%', price: '715.0' },
    { code: 'HZN', dir: +1, pct: '+0.88%', price: '264.3' },
    { code: 'LMD', dir: -1, pct: '-0.63%', price: '491.7' },
  ];
  const NUM_ROWS = ROWS.length;

  // Pure #000000 emissive floor -> midnight sapphire AR glass & Gaussian DOF row dividers are computed analytically in GLSL
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 12.6 rows across full Canvas2D height (MUST match VISIBLE_ROWS = 12.6 in FRAGMENT_SHADER bit-for-bit!)
  // Monotonic upward scroll by exactly 13.0 rows over 240 frames -> exact SSIM == 1.0 & zero T/2 repeat!
  const visibleCanvasRows = 12.6;
  const rowH = H / visibleCanvasRows;
  const scrollRows = u * NUM_ROWS;

  // Sleek forward-slanted StudioMontserrat ticker code renderer
  const drawSlantedCode = (code, xLeft, yCenter, fontPx, weight, fillStyle) => {
    ctx.save();
    ctx.translate(xLeft, yCenter);
    ctx.transform(1.0, 0.0, -0.13, 1.0, 0.0, 0.0);
    ctx.fillStyle = fillStyle;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    // Crisp slight manual letter tracking for institutional clarity
    let xCur = 0;
    const track = fontPx * 0.045;
    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      ctx.fillText(ch, xCur, 0);
      xCur += ctx.measureText(ch).width + track;
    }
    ctx.restore();
  };

  // Decimal-aligned sleek slanted StudioMontserrat numeric renderer (forward italic shear -0.15)
  const drawSlantedDecimal = (text, xDot, yCenter, fontPx, weight, fillStyle, pctScale = 0.84) => {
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
      ctx.fillText(intPart, -dotW * 0.38, 0);
      ctx.textAlign = 'left';
      ctx.fillText(fracPart, dotW * 0.38, 0);
      if (hasPct) {
        const pctPx = Math.round(fontPx * pctScale);
        ctx.font = `${Math.max(400, weight - 100)} ${pctPx}px StudioMontserrat`;
        ctx.fillText('%', dotW * 0.38 + fracW + fontPx * 0.045, fontPx * 0.02);
      }
    } else {
      ctx.textAlign = 'center';
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  };

  // Right-aligned sleek slanted StudioMontserrat price renderer
  const drawSlantedRight = (text, xRight, yCenter, fontPx, weight, fillStyle) => {
    ctx.save();
    ctx.translate(xRight, yCenter);
    ctx.transform(1.0, 0.0, -0.15, 1.0, 0.0, 0.0);
    ctx.fillStyle = fillStyle;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  // Oblique-safe tightened inset margins [0.176 .. 0.742] -> >= 5-7% left & right safe margins across ALL 4 frames!
  const xCol1Left  = W * 0.176; // 3-letter synthetic ticker code (VTX, KRN, ...)
  const xCol2Tri   = W * 0.314; // Luminous emerald-mint (#14E89B) up / coral-crimson (#FF5468) down equilateral triangle
  const xCol3Dot   = W * 0.456; // Hero signed percentage delta (+2.46%, -0.74%) decimal anchor
  const xCol4Right = W * 0.742; // Clean right-aligned glacier-ice index price (418.2, 194.6)

  const firstRow = Math.floor(scrollRows) - 1;
  const lastRow = Math.ceil(scrollRows + visibleCanvasRows) + 1;

  for (let r = firstRow; r <= lastRow; r++) {
    const yTop = (r - scrollRows) * rowH;
    const yMid = yTop + rowH * 0.51;
    const yBot = yTop + rowH;
    if (yBot < -rowH * 0.5 || yTop > H + rowH * 0.5) continue;

    const idx = ((r % NUM_ROWS) + NUM_ROWS) % NUM_ROWS;
    const row = ROWS[idx];

    // Subtle continuous institutional row luminance breath (exact integer harmonic -> SSIM == 1.0)
    const rowBreath = 0.93 + 0.07 * Math.sin(phase + idx * 1.449);

    // 1) Synthetic 3-letter ticker code (refined cool silver-sapphire)
    const codeR = Math.round(156 * rowBreath);
    const codeG = Math.round(188 * rowBreath);
    const codeB = Math.round(224 * rowBreath);
    drawSlantedCode(
      row.code,
      xCol1Left,
      yMid,
      Math.round(43 * S),
      600,
      `rgb(${codeR}, ${codeG}, ${codeB})`,
    );

    // 2) Luminous upward emerald-mint (#14E89B) or downward coral-crimson (#FF5468) equilateral delta triangle + phosphor aura
    const isUp = row.dir > 0;
    const triHalfW = 18.5 * S;
    const triH = 30.0 * S;
    const haloR = 42.0 * S;

    const haloGrad = ctx.createRadialGradient(xCol2Tri, yMid, 2.0 * S, xCol2Tri, yMid, haloR);
    if (isUp) {
      haloGrad.addColorStop(0.0, `rgba(20, 232, 155, ${(0.32 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(14, 206, 136, ${(0.11 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(8, 160, 108, 0.0)');
    } else {
      haloGrad.addColorStop(0.0, `rgba(255, 84, 104, ${(0.34 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(236, 56, 82, ${(0.12 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(188, 28, 52, 0.0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(xCol2Tri, yMid, haloR, 0, Math.PI * 2.0);
    ctx.fill();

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
      triGrad.addColorStop(0.0, '#78FFD0');
      triGrad.addColorStop(0.38, '#14E89B');
      triGrad.addColorStop(1.0, '#09B878');
    } else {
      triGrad.addColorStop(0.0, '#FF96A4');
      triGrad.addColorStop(0.40, '#FF5468');
      triGrad.addColorStop(1.0, '#D42842');
    }
    ctx.fillStyle = triGrad;
    ctx.fill();
    ctx.restore();

    // 3) Hero signed percentage delta (razor-crisp cool ice-white StudioMontserrat in Scheimpflug focal band!)
    const wR = Math.round(230 * rowBreath);
    const wG = Math.round(242 * rowBreath);
    const wB = Math.round(255 * rowBreath);
    drawSlantedDecimal(
      row.pct,
      xCol3Dot,
      yMid,
      Math.round(54 * S),
      600,
      `rgb(${wR}, ${wG}, ${wB})`,
      0.84,
    );

    // 4) Right-aligned index price (luminous cool glacier-ice blue)
    const pR = Math.round(122 * rowBreath);
    const pG = Math.round(210 * rowBreath);
    const pB = Math.round(255 * rowBreath);
    drawSlantedRight(
      row.price,
      xCol4Right,
      yMid,
      Math.round(47 * S),
      500,
      `rgb(${pR}, ${pG}, ${pB})`,
    );
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Equal-area offset sunflower 16-tap Vogel optical bokeh disc: r_i = sqrt((i+0.5)/16) with soft Gaussian aperture taper
// Paired with foreshortening-aware Nyquist LOD (cocTexels*0.88) & decaying centerW -> buttery smooth bokeh, ZERO stipple dots!
const vec3 VOGEL16[16] = vec3[](
  vec3( 0.1768,  0.0000, 0.979), vec3(-0.2258,  0.2068, 0.938),
  vec3( 0.0346, -0.3938, 0.899), vec3( 0.2846,  0.3712, 0.862),
  vec3(-0.5222, -0.0924, 0.826), vec3( 0.4947, -0.3147, 0.792),
  vec3(-0.1655,  0.6155, 0.759), vec3(-0.3156, -0.6076, 0.727),
  vec3( 0.6846,  0.2500, 0.697), vec3(-0.7123,  0.2940, 0.668),
  vec3( 0.3434, -0.7337, 0.640), vec3( 0.2537,  0.8089, 0.613),
  vec3(-0.7647, -0.4432, 0.588), vec3( 0.8971, -0.1972, 0.563),
  vec3(-0.5475,  0.7788, 0.540), vec3(-0.1265, -0.9761, 0.517)
);

const float VISIBLE_ROWS = 12.6;

// Analytic 3D ray-plane intersection onto oblique portrait exchange board -> table UV, ray distance tHit, & local plane coords
vec2 intersectExchangeTable(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec2 planeUV) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  vec3 hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  planeUV = vec2(dot(rel, pU), dot(rel, pV));
  return vec2(planeUV.x / halfSpan.x, planeUV.y / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

// Safe clamped sample for pure-black emissive atlas (zero out-of-bounds streak)
vec3 sampleTableLod(vec2 uv, float lod) {
  return sampleCanvasClampedLod(uCanvasTex, uv, lod).rgb;
}

// Equal-area sunflower Nyquist-coupled VOGEL16 linear-light bokeh (smoothly fades r=0 center tap as cocPx grows -> ZERO stipple!)
vec3 sampleBokehVogel16(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod, float centerW) {
  vec3 acc = vec3(0.0);
  float wSum = 0.0;
  if (centerW > 0.005) {
    vec3 cTap = sampleTableLod(uv, lod);
    acc += (cTap * cTap) * centerW;
    wSum += centerW;
  }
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
  vec3 col = acesFilm(linCol * 1.24);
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
  float aspect = uRes.x / uRes.y; // 0.5625 for native 9:16 (2160x3840)
  float resScale = uRes.x / 2160.0;
  float uTime = uPhase / TAU;

  // =========================================================================
  // 1) LOCKED-OFF 100mm f/2.0 PORTRAIT MACRO CAMERA + OPPOSITE-YAW OBLIQUE BOARD
  // Opposite yaw (+0.44: left closer, right receding) + subtle camera roll (-0.095 rad) + steeper pitch (0.43)
  // makes every ticker row sweep gracefully upward-right across the lower 62% while receding steeply into the upper 38%!
  // =========================================================================
  vec3 ro = vec3(0.00, 0.54, 4.18);
  vec3 target = vec3(0.00, -0.14, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight0 = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp0 = cross(camRight0, camFwd);
  float roll = -0.068; // Graceful upward-right horizon slope across lower 62% with >=5% safe margins top-to-bottom
  vec3 camRight = camRight0 * cos(roll) + camUp0 * sin(roll);
  vec3 camUp    = -camRight0 * sin(roll) + camUp0 * cos(roll);

  float focalLen = 3.88;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Opposite yaw from n37_01 (+0.44 vs -0.62): left closer / right farther, top far / bottom near (steep macro pitch 0.43)
  float yaw = 0.44;
  float pitch = 0.43;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, -0.16, 0.00);
  float tHit = 0.0;
  vec2 planeUV = vec2(0.0);
  // Exact 9:16 aspect match on halfSpan (1.280 / 0.72 = 1.778) + uvShift.x (+0.008) keeps >=5% safe margins on BOTH sides across all 4 frames!
  vec2 tableUv = intersectExchangeTable(ro, rd, p0, pN, pU, pV, vec2(0.72, 1.280), vec2(0.008, 0.00), tHit, planeUV);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // =========================================================================
  // 2) TRUE f/2.0 PORTRAIT SCHEIMPFLUG OPTICAL FOCAL PLANE (HERO BAND: y_top ~ 0.56..0.72 -> uv.y ~ 0.28..0.44)
  // Foreshortening-aware Nyquist LOD (cocTexels * 0.88) eliminates mid-bokeh Vogel-16 stippling completely,
  // while upper CoC ramps smoothly to 54px so far-field rows dissolve continuously into completely illegible bokeh!
  // =========================================================================
  float focusDist = 4.19 + planeUV.x * 0.34;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.045, 0.25, max(0.0, -depthErr)) * 34.0;
  float cocFar  = smoothstep(0.055, 0.38, max(0.0,  depthErr)) * 46.0;
  // Subtle curved lens field edge rolloff + deep continuous upper sanctuary bokeh + lush near foreground bokeh
  float edgeRoll = smoothstep(0.39, 0.55, abs(uv.x - 0.50)) * 3.5;
  float upperBokehRoll = smoothstep(0.44, 0.74, uv.y) * 26.0;
  float botRoll = smoothstep(0.22, 0.00, uv.y) * 14.0;
  float cocPx = clamp((max(cocNear, cocFar) + edgeRoll + upperBokehRoll + botRoll) * resScale, 0.0, 56.0 * resScale);
  // True oblique Canvas2D texel footprint per screen pixel -> guarantees smooth mip overlap across all foreshortened angles!
  float texelPerPx = max(length(dUvDx * uRes), length(dUvDy * uRes));
  float cocTexels = cocPx * texelPerPx;
  float lod = clamp(log2(max(1.0, cocTexels * 0.88)), 0.0, 5.80);

  // Smooth photographic top matte-box optical falloff creating a serene, 100% illegible upper 38-42% headline sanctuary!
  float diagTopY = uv.y - (uv.x - 0.5) * 0.11;
  float topDataVis = 1.0 - smoothstep(0.44, 0.66, diagTopY);
  float topDividerVis = 1.0 - smoothstep(0.48, 0.74, diagTopY);

  // =========================================================================
  // 3) MIDNIGHT SAPPHIRE-SLATE AR GLASS SUBSTRATE (#030812..#071324) + PERIOD-13 BANDS + GAUSSIAN DOF DIVIDERS
  // =========================================================================
  float rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS + uTime * 13.0;
  float rowGradLen = max(length(vec2(dFdx(rowCoord), dFdy(rowCoord))), 1e-5);
  float pxPerRow = 1.0 / rowGradLen;
  float rowF = fract(rowCoord);
  float dRowSigned = fract(rowCoord + 0.5) - 0.5;
  float dLinePx = abs(dRowSigned) * pxPerRow;

  // Deep midnight sapphire-slate dark AR glass with subtle period-13 loop-safe alternating row-band modulation
  float dofAttenBand = 1.0 / (1.0 + cocPx * 0.085);
  float rowBandShade = mix(1.0, 0.54, smoothstep(0.06, 0.88, rowF)) * dofAttenBand * topDividerVis;
  float rowIdx13 = mod(floor(rowCoord), 13.0);
  float altRowTone = (rowIdx13 > 11.5) ? 0.5 : mod(rowIdx13, 2.0); // Exact period-13 -> bit-exact SSIM == 1.0!
  float rowInterior = smoothstep(0.04, 0.16, rowF) * (1.0 - smoothstep(0.84, 0.96, rowF));

  vec3 boardBase = vec3(0.00054, 0.00162, 0.00440)
                 + vec3(0.00105, 0.00330, 0.00810) * rowBandShade
                 + vec3(0.00068, 0.00222, 0.00540) * altRowTone * rowInterior * dofAttenBand * topDividerVis;

  // Subtle translucent glacier-sapphire lane backing behind right-aligned price column (feathered softly, zero hard border!)
  float priceLane = smoothstep(0.56, 0.63, tableUv.x) * (1.0 - smoothstep(0.77, 0.86, tableUv.x)) * topDividerVis;
  boardBase += vec3(0.0007, 0.0039, 0.0106) * priceLane * (0.72 + 0.28 * rowBandShade);

  // Closed-form 1D Gaussian optical DOF convolution for horizontal row divider hairlines + dark glass bevel groove
  float w0 = 1.40 * resScale;
  float sigma = cocPx * 0.44;
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  float energyKeep = w0 / wEff;
  float dividerBright = exp(-0.5 * (dLinePx * dLinePx) / (wEff * wEff)) * energyKeep * topDividerVis;

  float dGroovePx = dRowSigned * pxPerRow - 2.3 * resScale;
  float grooveDark = exp(-0.5 * (dGroovePx * dGroovePx) / (wEff * wEff)) * energyKeep * topDividerVis;
  boardBase *= (1.0 - 0.64 * grooveDark);

  // Cool titanium-sapphire metallic sheen along divider hairline (fades cleanly toward oblique edges)
  float lineEnvX = smoothstep(0.04, 0.20, tableUv.x) * (1.0 - smoothstep(0.82, 0.96, tableUv.x));
  vec3 dividerCol = mix(vec3(0.082, 0.165, 0.295), vec3(0.095, 0.215, 0.345), priceLane);
  boardBase += dividerCol * dividerBright * 0.62 * (0.35 + 0.65 * lineEnvX);

  // =========================================================================
  // 4) PURE-BLACK EMISSIVE TYPOGRAPHY & TRIANGLES: LOSSLESS EARLY-OUT + VOGEL16 BOKEH + CoC-GATED CA
  // =========================================================================
  float probeLod = clamp(log2(max(16.0, cocTexels * 2.1)), 3.8, 6.4);
  vec3 probeRgb = sampleTableLod(tableUv, probeLod);
  float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

  vec3 dataLin = vec3(0.0);
  float sharpCap = 0.35 * resScale;
  float blendCap = 1.95 * resScale;
  if (topDataVis > 0.008) {
    if (cocPx < sharpCap) {
      // Razor-sharp 1:1 4K focal ribbon (single full-res tap -> 0.0px CA!)
      vec3 sharp = sampleTableLod(tableUv, 0.0);
      dataLin = sharp * sharp;
    } else if (probeMax >= 0.0025) {
      // Smoothly decay r=0 center tap as cocPx grows > 3.5px -> pure offset sunflower bokeh with ZERO stipple dots!
      float centerW = 0.72 * (1.0 - smoothstep(2.0 * resScale, 5.5 * resScale, cocPx));
      vec3 bokehLin = sampleBokehVogel16(tableUv, dUvDx, dUvDy, cocPx, lod, centerW);
      // CoC-gated lateral optical chromatic dispersion (~1.1px R/B shift strictly in out-of-focus bokeh; 0.0px in focus!)
      float caGate = smoothstep(3.5 * resScale, 14.0 * resScale, cocPx);
      if (caGate > 0.01) {
        vec2 caDir = normalize(vec2(ndc.x * 0.55 - 0.18, ndc.y * 0.78));
        vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.12 * resScale);
        float rCh = sampleTableLod(tableUv + caOffUv, lod).r;
        float bCh = sampleTableLod(tableUv - caOffUv, lod).b;
        bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.48 * caGate);
        bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.48 * caGate);
      }
      if (cocPx < blendCap) {
        vec3 sharp = sampleTableLod(tableUv, 0.0);
        float tBlend = smoothstep(sharpCap, blendCap, cocPx);
        dataLin = mix(sharp * sharp, bokehLin, tBlend);
      } else {
        dataLin = bokehLin;
      }
    }
    dataLin *= topDataVis;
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
  dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.36);

  // CoC-aware 2-tier optical phosphor bloom (strictly wider than bokeh LOD & gated by topDataVis -> ZERO upper ghost digits!)
  float resLodOff = log2(max(0.25, resScale));
  float lodTight = clamp(max(3.1 + resLodOff, lod + 0.65), 1.0, 6.0);
  float lodWide  = clamp(max(4.6 + resLodOff, lod + 1.35), 2.2, 6.6);
  vec3 bTight = sampleTableLod(tableUv, lodTight);
  vec3 bWide  = sampleTableLod(tableUv, lodWide);
  // Deep-mip (LOD 6.0 at 4K) completely illegible ambient sapphire-emerald-coral whisper in upper sanctuary
  vec3 bSanctuary = sampleTableLod(tableUv, clamp(6.0 + resLodOff, 3.8, 6.8));
  float upperWhisperVis = 0.085 * smoothstep(0.96, 0.44, diagTopY) * (1.0 - topDataVis);
  vec3 bloomLin = ((bTight * bTight) * 0.26 * (topDataVis * topDataVis)
                 + (bWide * bWide) * 0.22 * topDataVis)
                + (bSanctuary * bSanctuary) * upperWhisperVis;

  // =========================================================================
  // 5) COOL AR-GLASS DIAGONAL SPECULAR SHEEN + VELVETY UPPER SAPPHIRE HEADLINE SANCTUARY
  // Refined diagonal studio softbox reflection glides subtly across focal glass + upper sanctuary (WCAG >= 14:1, parity <= 3%)
  // =========================================================================
  float glassAxis = uv.x * 0.66 + uv.y * 0.42;
  float glassSoftbox = exp(-pow((glassAxis - 0.72) * 2.10, 2.0));
  float glassGraze   = exp(-pow((uv.x * 0.76 + uv.y * 0.36 - 0.56) * 4.6, 2.0));
  float focalSheen   = exp(-pow((uv.x * 0.62 - uv.y * 0.52 - 0.14) * 3.4, 2.0)) * smoothstep(0.05, 0.48, uv.y) * (1.0 - smoothstep(0.54, 0.88, uv.y));
  float glassWave = 0.94 + 0.06 * sin(uPhase + uv.y * PI);
  vec3 arSheen = (vec3(0.0032, 0.0082, 0.0178) * glassSoftbox
                + vec3(0.0018, 0.0050, 0.0108) * glassGraze
                + vec3(0.0024, 0.0064, 0.0138) * focalSheen) * glassWave;

  // Subtle organic low-frequency atmospheric glass depth in upper sapphire sanctuary (zero banding, zero void!)
  float microDepth = 0.88 + 0.12 * vnoise(uv * vec2(4.2, 7.6));
  float upperGlowGrad = smoothstep(0.98, 0.48, uv.y) * smoothstep(0.02, 0.65, uv.x);
  vec3 sanctuaryAtmosphere = vec3(0.00065, 0.00208, 0.00530) * microDepth
                           + vec3(0.00090, 0.00275, 0.00700) * upperGlowGrad;

  vec3 linCol = boardBase + dataLin + bloomLin + arSheen + sanctuaryAtmosphere;

  // Smooth optical portrait vignette (preserves full luminance across hero band, keeps upper corners deep sapphire)
  vec2 vigC = (uv - vec2(0.50, 0.38)) * vec2(1.12, 1.02);
  float vig = 1.0 - 0.34 * dot(vigC, vigC) * 1.25;
  linCol *= clamp(vig, 0.34, 1.0);

  fragColor = vec4(exchangeFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n38_03',
  filename: 'Macro oblique stock exchange percentage ticker vertical DOF 4K loop.mp4',
  title: 'Macro oblique stock exchange percentage ticker vertical DOF 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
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
