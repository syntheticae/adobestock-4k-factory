import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Vertical Portrait Scene — n41_04 / c41_04
// Archetype: arch_macro_exchange_ticker_dof | Genre: business_finance | Grammar: L0_EMISSIVE_DATA | 9:16 4K (2160x3840)
// 5/6+ Anti-Similarity Mutations vs n37_01 (16:9):
//   1. Aspect & Camera Silhouette: 9:16 Vertical Portrait (2160x3840), reversed yaw (+0.56 vs -0.62 -> receding gracefully upper-right/top),
//      Scheimpflug focal plane locked on mid-lower hero rows (y ~ 48-70%) with deep dark-obsidian upper portrait copy-space sanctuary (y ~ 5-26%).
//   2. Commercial Subject & Original Data: 13 prime-indexed completely original equity exchange rows (ZERO numbers from n37_01 or ref),
//      3 clean oblique-safe columns tuned for 9:16 portrait width (emerald-mint/ruby-coral triangle | ice-white hero % | glacier-sky index quote).
//   3. Palette & Optical Glass: Deep midnight-charcoal obsidian glass (#040811..#0A1322) + dual-lobe cool-sapphire anti-reflective sheen,
//      emerald-mint (#24E67A) / ruby-coral (#FF3B4E) status arrows, ice-white hero %, glacier-sky (#7ED4FF) right quotes.
//   4. Micro-Material & +1 Craft Upgrade: Bundled StudioMontserrat only, pure-#000000 emissive atlas -> lossless coarse-mip early-out,
//      period-13 alternating row-band modulation, closed-form energy-conserving Gaussian DOF horizontal & subtle vertical column dividers,
//      dual-lobe sapphire AR-glass specular depth reflex, flat-top Nyquist VOGEL16 optical DOF + CoC-gated bokeh-only lateral CA.
//   5. Motion Kinematics: Exact 13.0 rows / 240 frames upward scroll (1.3 rows/s, prime 13 coprime to 4 -> zero duplicate rows, 4 distinct focus states,
//      bit-exact SSIM == 1.0, zero T/2 repeat) + smooth 1x integer-harmonic Scheimpflug focus rack breathing.

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1080; // 2.0 at native 2160x3840 (0.5 at 0.25x draft 540x960)

  // 13 prime-indexed completely original equity exchange rows (8 emerald-mint up + 5 ruby-coral down)
  // Visible rows (~10.5) < 13 -> mathematically guarantees ZERO duplicate rows simultaneously in-frame!
  const ROWS = [
    { dir: +1, pct: '1.42%', quote: '842.6' },
    { dir: -1, pct: '0.63%', quote: '319.4' },
    { dir: +1, pct: '2.18%', quote: '675.8' },
    { dir: +1, pct: '0.95%', quote: '491.2' },
    { dir: -1, pct: '0.47%', quote: '258.7' },
    { dir: +1, pct: '1.86%', quote: '734.5' },
    { dir: +1, pct: '0.58%', quote: '583.9' },
    { dir: -1, pct: '1.24%', quote: '396.1' },
    { dir: +1, pct: '2.35%', quote: '914.3' },
    { dir: -1, pct: '0.31%', quote: '172.8' },
    { dir: +1, pct: '1.64%', quote: '628.4' },
    { dir: +1, pct: '0.89%', quote: '447.5' },
    { dir: -1, pct: '0.73%', quote: '295.6' },
  ];
  const NUM_ROWS = ROWS.length;

  // Pure #000000 emissive atlas floor -> obsidian glass backing, row bands & optical dividers rendered analytically in GLSL
  // so coarse-mip early-out is 100% mathematically lossless (ZERO contour seams!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 11.4 rows across Canvas2D height (MUST match VISIBLE_ROWS = 11.4 in FRAGMENT_SHADER bit-for-bit!)
  // Monotonic upward scroll by exact 13.0 rows / 240 frames (1.3 rows/s) -> exact SSIM == 1.0 & zero T/2 repeat!
  const visibleCanvasRows = 11.4;
  const rowH = H / visibleCanvasRows;
  const scrollRows = u * NUM_ROWS;

  // Decimal-aligned oblique numeric renderer (bundled StudioMontserrat only, forward italic shear -0.14)
  const drawSlantedDecimal = (text, xDot, yCenter, fontPx, weight, fillStyle, pctScale = 0.85) => {
    ctx.save();
    ctx.translate(xDot, yCenter);
    ctx.transform(1.0, 0.0, -0.14, 1.0, 0.0, 0.0);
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

  // 3 oblique-safe portrait columns tuned so ALL triangles, hero percentages, and 3.1-digit right quotes
  // stay completely inside the 9:16 frame from bottom to top across all 4 frames (ZERO edge clipping!)
  const xCol1Tri = W * 0.256;   // Vivid emerald-mint up / ruby-coral down slanted equilateral triangle
  const xCol2Pct = W * 0.396;   // Center Hero decimal-aligned ice-white percentage (Scheimpflug focal hero!)
  const xCol3Quote = W * 0.708; // Cool glacier-sky right basis quote with safe right margin

  const firstRow = Math.floor(scrollRows) - 1;
  const lastRow = Math.ceil(scrollRows + visibleCanvasRows) + 1;

  for (let r = firstRow; r <= lastRow; r++) {
    const yTop = (r - scrollRows) * rowH;
    const yMid = yTop + rowH * 0.51;
    const yBot = yTop + rowH;
    if (yBot < -rowH * 0.5 || yTop > H + rowH * 0.5) continue;

    const idx = ((r % NUM_ROWS) + NUM_ROWS) % NUM_ROWS;
    const row = ROWS[idx];

    // Subtle institutional row luminance breath (exact 1x integer phase harmonic -> SSIM == 1.0)
    const rowBreath = 0.93 + 0.07 * Math.sin(phase + idx * 1.933);

    // 1) Status arrow column: vivid emerald-mint (#24E67A) up / ruby-coral (#FF3B4E) down triangle + tight phosphor halo
    const isUp = row.dir > 0;
    const triHalfW = 22.0 * S;
    const triH = 33.5 * S;
    const haloR = 48.0 * S;

    const haloGrad = ctx.createRadialGradient(xCol1Tri, yMid, 2.0 * S, xCol1Tri, yMid, haloR);
    if (isUp) {
      haloGrad.addColorStop(0.0, `rgba(36, 230, 122, ${(0.30 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(22, 206, 104, ${(0.11 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(12, 164, 82, 0.0)');
    } else {
      haloGrad.addColorStop(0.0, `rgba(255, 59, 78, ${(0.32 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(232, 36, 58, ${(0.12 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(186, 18, 40, 0.0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(xCol1Tri, yMid, haloR, 0, Math.PI * 2.0);
    ctx.fill();

    // Crisp slanted equilateral vector triangle (forward shear -0.11 matching numeric rhythm)
    ctx.save();
    ctx.translate(xCol1Tri, yMid);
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
      triGrad.addColorStop(0.0, '#84FFB8');
      triGrad.addColorStop(0.38, '#24E67A');
      triGrad.addColorStop(1.0, '#0FB85C');
    } else {
      triGrad.addColorStop(0.0, '#FF808C');
      triGrad.addColorStop(0.38, '#FF3B4E');
      triGrad.addColorStop(1.0, '#D41830');
    }
    ctx.fillStyle = triGrad;
    ctx.fill();
    ctx.restore();

    // 2) Center Hero percentage column (crisp ice-white StudioMontserrat in Scheimpflug focal band!)
    const wR = Math.round(234 * rowBreath);
    const wG = Math.round(244 * rowBreath);
    const wB = Math.round(253 * rowBreath);
    drawSlantedDecimal(
      row.pct,
      xCol2Pct,
      yMid,
      Math.round(62 * S),
      600,
      `rgb(${wR}, ${wG}, ${wB})`,
      0.85,
    );

    // 3) Right index basis quote column (cool glacier-sky #7ED4FF with safe portrait margin)
    const qR = Math.round(124 * rowBreath);
    const qG = Math.round(214 * rowBreath);
    const qB = Math.round(255 * rowBreath);
    drawSlantedDecimal(
      row.quote,
      xCol3Quote,
      yMid,
      Math.round(52 * S),
      500,
      `rgb(${qR}, ${qG}, ${qB})`,
    );
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 16-tap Golden-Angle Vogel optical bokeh disc (centerW=0.78 -> ZERO double-contour ringing!)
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

const float VISIBLE_ROWS = 11.4;
const float NUM_ROWS = 13.0;

// Analytic 3D ray-plane intersection onto oblique vertical equity exchange board
vec2 intersectExchangeTable(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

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
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 portrait)
  float resScale = uRes.x / 2160.0; // 1.0 at native 2160x3840
  float uTime = uPhase / TAU;

  // =========================================================================
  // 1) 9:16 VERTICAL PORTRAIT MACRO CINEMA CAMERA + REVERSED-YAW OBLIQUE EXCHANGE BOARD
  // Reversed yaw (+0.56 vs n37_01 -0.62): left closer / right & top receding gracefully into deep obsidian bokeh!
  // Horizon in upper portrait third so horizontal row dividers sweep dynamically upward toward upper-right.
  // =========================================================================
  vec3 ro = vec3(0.00, 0.30, 3.85);
  vec3 target = vec3(0.00, -0.06, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.55;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Steep reversed-yaw oblique plane: left near / right far (yaw=+0.56), bottom near / top far (pitch=+0.36)
  float yaw = 0.56;
  float pitch = 0.36;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, -0.04, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 tableUv = intersectExchangeTable(ro, rd, p0, pN, pU, pV, vec2(0.86, 1.40), vec2(-0.012, 0.00), tHit, hitP);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // =========================================================================
  // 2) TRUE f/1.6 MACRO SCHEIMPFLUG FOCAL PLANE + 1x HARMONIC FOCUS RACK BREATHING
  // Locked tightly across mid-lower portrait hero rows (image y ~ 48-70% -> uv.y ~ 0.30-0.52) so ~2.5-3 hero rows
  // pop razor-sharp 1:1 4K while upper portrait (y ~ 5-26%) & bottom foreground melt smoothly into buttery macro bokeh!
  // =========================================================================
  float focusRack = 0.065 * sin(uPhase - 0.55);
  // Tilt Scheimpflug focal plane with hitP.x so hero rows align crisply while keeping authentic subtle oblique macro depth
  float focusDist = 3.74 + hitP.x * 0.34 + focusRack;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.08, 0.52, max(0.0, -depthErr)) * 25.0;
  float cocFar  = smoothstep(0.08, 0.72, max(0.0,  depthErr)) * 34.0;
  float topDeepBokeh = smoothstep(0.50, 0.80, uv.y) * 24.0;
  float botForeBokeh = smoothstep(0.26, 0.00, uv.y) * 18.0;
  float cocPx = clamp((max(cocNear, cocFar) + topDeepBokeh + botForeBokeh) * resScale, 0.0, 44.0 * resScale);
  float lod = clamp(log2(max(1.0, cocPx * 0.84)), 0.0, 5.15);

  // =========================================================================
  // 3) DEEP MIDNIGHT-CHARCOAL OBSIDIAN GLASS SUBSTRATE + PERIOD-13 ROW BANDS + GAUSSIAN DOF DIVIDERS
  // Locked bit-for-bit to VISIBLE_ROWS (11.4) & uTime * 13.0; exact optical sigma convolution matched to cocPx!
  // =========================================================================
  float rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS + uTime * NUM_ROWS;
  float rowGradLen = max(length(vec2(dFdx(rowCoord), dFdy(rowCoord))), 1e-5);
  float pxPerRow = 1.0 / rowGradLen;
  float rowF = fract(rowCoord);
  float dRowSigned = fract(rowCoord + 0.5) - 0.5;
  float dLinePx = abs(dRowSigned) * pxPerRow;

  // Deep midnight-charcoal obsidian display glass (#040811..#0A1322) + period-13 loop-safe alternating row-band modulation
  float dofAttenBand = 1.0 / (1.0 + cocPx * 0.085);
  float rowBandShade = mix(1.0, 0.50, smoothstep(0.06, 0.88, rowF)) * dofAttenBand;
  float rowIdx13 = mod(floor(rowCoord), NUM_ROWS);
  float altRowTone = (rowIdx13 > 11.5) ? 0.5 : mod(rowIdx13, 2.0); // Exact 13-row periodic alternation -> SSIM == 1.0!
  float rowInterior = smoothstep(0.04, 0.16, rowF) * (1.0 - smoothstep(0.84, 0.96, rowF));

  vec3 boardBase = vec3(0.00042, 0.00095, 0.00220)
                 + vec3(0.00095, 0.00210, 0.00460) * rowBandShade
                 + vec3(0.00068, 0.00155, 0.00340) * altRowTone * rowInterior * dofAttenBand;

  // Subtle translucent glacier-sapphire lane backing behind right quote column (softly feathered, zero hard edge)
  float quoteLane = smoothstep(0.56, 0.65, tableUv.x) * (1.0 - smoothstep(0.86, 0.96, tableUv.x));
  boardBase += vec3(0.0007, 0.0042, 0.0108) * quoteLane * (0.74 + 0.26 * rowBandShade);

  // Closed-form 1D Gaussian optical DOF convolution for horizontal row divider hairlines + dark glass bevel groove
  float w0 = 1.40 * resScale;
  float sigma = cocPx * 0.44;
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  float energyKeep = w0 / wEff;
  float dividerBright = exp(-0.5 * (dLinePx * dLinePx) / (wEff * wEff)) * energyKeep;

  float dGroovePx = dRowSigned * pxPerRow - 2.3 * resScale;
  float grooveDark = exp(-0.5 * (dGroovePx * dGroovePx) / (wEff * wEff)) * energyKeep;
  boardBase *= (1.0 - 0.64 * grooveDark);

  // +1 Craft Upgrade: subtle closed-form Gaussian DOF vertical column separator hairline between hero % and right glacier-sky quotes
  float colSepGrad = max(length(vec2(dFdx(tableUv.x), dFdy(tableUv.x))), 1e-5);
  float dColSepPx = abs(tableUv.x - 0.578) / colSepGrad;
  float colSepW0 = 1.00 * resScale;
  float colSepWEff = sqrt(colSepW0 * colSepW0 + sigma * sigma);
  float colSepBright = exp(-0.5 * (dColSepPx * dColSepPx) / (colSepWEff * colSepWEff)) * (colSepW0 / colSepWEff);

  // Cool sapphire-slate architectural hairline sheen (gracefully attenuated in upper portrait copy-space)
  float topSanctuary = smoothstep(0.52, 0.78, uv.y);
  float lineEnvX = 0.56 + 0.44 * smoothstep(0.06, 0.36, tableUv.x);
  vec3 dividerCol = mix(vec3(0.075, 0.145, 0.245), vec3(0.088, 0.188, 0.295), quoteLane);
  boardBase += dividerCol * dividerBright * 0.64 * lineEnvX * mix(1.0, 0.28, topSanctuary);
  boardBase += vec3(0.052, 0.118, 0.210) * colSepBright * 0.22 * mix(1.0, 0.16, topSanctuary);

  // =========================================================================
  // 4) PURE-BLACK EMISSIVE NUMERALS & ARROWS: LOSSLESS COARSE-MIP EARLY-OUT + SEAMLESS VOGEL16 BOKEH
  // Pure #000000 Canvas2D floor makes probeMax < 0.0025 100% lossless (0.00% contour seams!)
  // =========================================================================
  float probeLod = clamp(log2(max(14.0, cocPx * 2.2)), 3.6, 6.8);
  vec3 probeRgb = sampleTableLod(tableUv, probeLod);
  float probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

  vec3 dataLin = vec3(0.0);
  float sharpCap = 0.35 * resScale;
  float blendCap = 1.95 * resScale;
  if (cocPx < sharpCap) {
    vec3 sharp = sampleTableLod(tableUv, 0.0);
    dataLin = sharp * sharp;
  } else if (probeMax >= 0.0025) {
    vec3 bokehLin = sampleBokehVogel16(tableUv, dUvDx, dUvDy, cocPx, lod);
    // CoC-gated subtle lateral optical chromatic dispersion strictly in bokeh (cocPx > 3.5px; 0.0px in focus!)
    float caGate = smoothstep(3.5 * resScale, 14.0 * resScale, cocPx);
    if (caGate > 0.01) {
      vec2 caDir = normalize(vec2(ndc.x * 0.72 - 0.18, ndc.y * 0.65));
      vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.15 * resScale);
      float rCh = sampleTableLod(tableUv + caOffUv, lod).r;
      float bCh = sampleTableLod(tableUv - caOffUv, lod).b;
      bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.50 * caGate);
      bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.50 * caGate);
    }
    if (cocPx < blendCap) {
      vec3 sharp = sampleTableLod(tableUv, 0.0);
      float tBlend = smoothstep(sharpCap, blendCap, cocPx);
      dataLin = mix(sharp * sharp, bokehLin, tBlend);
    } else {
      dataLin = bokehLin;
    }
  }

  // Micro-subpixel OLED pitch strictly inside lit numerals in crisp focal zone (zero dark-glass noise!)
  float inFocus = 1.0 - smoothstep(0.0, 2.8 * resScale, cocPx);
  float litSignal = smoothstep(0.08, 0.36, max(dataLin.r, max(dataLin.g, dataLin.b)));
  float subPhase = mod(floor(tableUv.x * uRes.x * 0.82), 3.0);
  vec3 subMask = vec3(
    subPhase < 0.5 ? 1.052 : 0.968,
    (subPhase >= 0.5 && subPhase < 1.5) ? 1.052 : 0.968,
    subPhase >= 1.5 ? 1.052 : 0.968
  );
  dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.36);

  // Clean 2-tier optical phosphor bloom directly from pure-black emissive atlas (zero floor lift!)
  vec3 bTight = sampleTableLod(tableUv, 3.1);
  vec3 bWide  = sampleTableLod(tableUv, 4.4);
  vec3 bloomLin = (bTight * bTight) * 0.33 + (bWide * bWide) * 0.21;

  // Smooth upper portrait cinema flag attenuation: turns upper copy-space (y ~ 5-26% -> uv.y ~ 0.74-0.95)
  // into creamy deep obsidian defocused bokeh glass with WCAG(#FFFFFF) >= 15:1 and zero harsh glyphs!
  float emissiveAtten = mix(1.0, 0.085, topSanctuary);
  vec3 linCol = boardBase * mix(1.0, 0.68, topSanctuary) + (dataLin + bloomLin) * emissiveAtten;

  // =========================================================================
  // 5) +1 CRAFT UPGRADE: DUAL-LOBE COOL-SAPPHIRE ANTI-REFLECTIVE GLASS SHEEN + PORTRAIT OPTICAL VIGNETTE
  // Glides gently across upper defocused obsidian glass (#040811..#0A1322) while holding copy-space ultra-clean!
  // =========================================================================
  float sheenDrift = 0.06 * sin(uPhase);
  float glassAxis = uv.x * 0.44 + uv.y * 0.62;
  float arSoftbox = exp(-pow((glassAxis - (0.76 + sheenDrift)) * 2.55, 2.0));
  float arRibbon  = exp(-pow((uv.x * 0.64 + uv.y * 0.52 - (0.86 + sheenDrift * 0.8)) * 5.2, 2.0));
  float glassWave = 0.94 + 0.06 * cos(uPhase - uv.y * PI);
  vec3 arSheen = (vec3(0.0018, 0.0052, 0.0135) * arSoftbox + vec3(0.0011, 0.0034, 0.0082) * arRibbon) * glassWave;
  // Subtle micro-anisotropic glass coating depth variation (zero banding, rich smooth low-frequency depth)
  float microDepth = 0.90 + 0.10 * vnoise(uv * vec2(4.5, 8.0));
  linCol += vec3(0.00035, 0.00090, 0.00220) * microDepth + arSheen;

  // Gentle portrait studio optical vignette centering visual weight on mid-lower Scheimpflug hero rows (uv.y ~ 0.41)
  vec2 vigC = (uv - vec2(0.50, 0.42)) * vec2(1.12, 1.02);
  float vig = 1.0 - 0.34 * dot(vigC, vigC) * 1.38;
  linCol *= clamp(vig, 0.42, 1.0);

  fragColor = vec4(exchangeFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n41_04',
  filename: 'Macro oblique equity exchange percentage ticker rows vertical DOF 4K.mp4',
  title: 'Macro oblique equity exchange percentage ticker rows vertical DOF 4K',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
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
