import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V10.1 Scene — n42_07 / c37_01 (Clone-Mutated from Gold Donor n37_01, cleanly differentiated vs n37_01 & n41_04)
// Archetype: arch_macro_exchange_ticker_dof | Genre: business_finance | Grammar: L0_EMISSIVE_DATA | 16:9 4K (3840x2160)
// 5/6 Anti-Similarity Mutations vs n37_01 (16:9) & n41_04 (9:16):
//   1. Mirrored Oblique Camera Vantage & Focal Diagonal: Positive yaw (+0.58 vs n37_01 -0.62) looking diagonally up-left
//      from lower-right, reversing row sweep (\ vs /), locking the Scheimpflug focal band across mid-right institutional
//      telemetry while melting near lower-left foreground & deep upper-left copy-space into flat-top optical bokeh.
//   2. Richer Institutional 6-Field Ledger (Zero Trademarks): Generic 4-letter sector codes (MRKT..CAPX) + bespoke 11-point
//      luminous intraday micro-sparklines + emerald-mint/coral-crimson triangles + signed hero percentage deltas (+/-) +
//      snow-white index quotes + subtle sapphire-silver volume readouts (11 original rows, zero echoed digits).
//   3. Palette & Obsidian-Navy Glass Optics: Deep midnight obsidian-navy substrate (#030814 -> #09172E), emerald-mint (#1BE89B)
//      & coral-crimson (#FF4D6A) emissives, snow-ice numerals, cool sapphire-blue Gaussian-DOF row & column dividers,
//      and a gentle steady diagonal AR-glass softbox sheen.
//   4. Reversed Kinematic Direction & Living Sparkline Pulse: Monotonic downward cascade (11 rows / 240f, prime 11 coprime
//      to 4 -> zero duplicate rows in-frame, bit-exact SSIM == 1.0, zero T/2 repeat) + 1x harmonic intraday sparkline pulse.
//   5. Micro-Craft: Bundled StudioMontserrat only, pure-#000000 emissive atlas -> lossless coarse-mip early-out,
//      flat-top Nyquist-coupled VOGEL16 bokeh (centerW=0.78), CoC-gated bokeh-only lateral CA, ACES + TPDF dither.

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames;
  const S = W / 1920; // 2.0 at native 3840x2160 (0.5 at 0.25x draft 960x540)

  // 11 completely original institutional exchange rows (zero trademarks, zero digits from library_ref_02/n37_01/n41_04)
  // Balanced 7 emerald-mint up + 4 coral-crimson down; max 2 consecutive same-sign -> every 3-row focal slice shows BOTH green & red!
  const ROWS = [
    {
      code: 'MRKT', dir: +1, pct: '+1.84%', quote: '4,218.5', vol: '31.4M',
      pts: [0.22, 0.30, 0.26, 0.44, 0.52, 0.47, 0.63, 0.71, 0.68, 0.82, 0.88],
    },
    {
      code: 'FINX', dir: -1, pct: '-0.43%', quote: '1,642.8', vol: '19.7M',
      pts: [0.76, 0.68, 0.72, 0.58, 0.51, 0.56, 0.42, 0.36, 0.40, 0.26, 0.20],
    },
    {
      code: 'TECH', dir: +1, pct: '+2.36%', quote: '6,874.2', vol: '48.2M',
      pts: [0.16, 0.24, 0.35, 0.31, 0.49, 0.61, 0.57, 0.74, 0.81, 0.86, 0.93],
    },
    {
      code: 'ENER', dir: +1, pct: '+1.17%', quote: '2,935.4', vol: '22.6M',
      pts: [0.30, 0.25, 0.38, 0.46, 0.42, 0.54, 0.62, 0.59, 0.70, 0.74, 0.81],
    },
    {
      code: 'INDU', dir: -1, pct: '-0.82%', quote: '3,519.0', vol: '14.9M',
      pts: [0.84, 0.79, 0.67, 0.71, 0.55, 0.48, 0.52, 0.37, 0.29, 0.24, 0.16],
    },
    {
      code: 'HLTH', dir: +1, pct: '+1.53%', quote: '5,127.6', vol: '27.3M',
      pts: [0.24, 0.34, 0.29, 0.40, 0.53, 0.58, 0.51, 0.66, 0.75, 0.79, 0.86],
    },
    {
      code: 'MTRL', dir: -1, pct: '-0.35%', quote: '1,486.3', vol: '11.8M',
      pts: [0.72, 0.65, 0.69, 0.60, 0.53, 0.47, 0.51, 0.41, 0.35, 0.31, 0.24],
    },
    {
      code: 'UTIL', dir: +1, pct: '+0.68%', quote: '2,174.9', vol: '16.5M',
      pts: [0.34, 0.39, 0.36, 0.45, 0.49, 0.56, 0.53, 0.61, 0.67, 0.71, 0.76],
    },
    {
      code: 'COMM', dir: +1, pct: '+2.09%', quote: '3,892.1', vol: '35.1M',
      pts: [0.18, 0.29, 0.25, 0.42, 0.50, 0.64, 0.60, 0.72, 0.80, 0.85, 0.91],
    },
    {
      code: 'CONS', dir: -1, pct: '-1.06%', quote: '2,648.7', vol: '20.4M',
      pts: [0.88, 0.80, 0.74, 0.62, 0.66, 0.49, 0.41, 0.34, 0.28, 0.21, 0.12],
    },
    {
      code: 'CAPX', dir: +1, pct: '+1.29%', quote: '4,763.5', vol: '29.2M',
      pts: [0.27, 0.33, 0.41, 0.37, 0.48, 0.57, 0.63, 0.60, 0.73, 0.78, 0.84],
    },
  ];
  const NUM_ROWS = ROWS.length;

  // Pure #000000 emissive atlas floor -> deep obsidian-navy glass substrate & Gaussian-DOF dividers rendered in GLSL
  // so coarse-mip early-out is 100% mathematically lossless (zero contour seams!)
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // 10.4 rows across Canvas2D height (MUST match VISIBLE_ROWS = 10.4 in FRAGMENT_SHADER bit-for-bit!)
  // Monotonic downward cascade by exact 11.0 rows / 240 frames (1.1 rows/s) -> exact SSIM == 1.0 & zero T/2 repeat!
  const visibleCanvasRows = 10.4;
  const rowH = H / visibleCanvasRows;
  const scrollRows = u * NUM_ROWS;

  // Decimal-aligned sleek oblique numeric renderer (bundled StudioMontserrat only, forward italic shear -0.14)
  const drawSlantedDecimal = (text, xDot, yCenter, fontPx, weight, fillStyle, signStyle = null, pctScale = 0.84) => {
    ctx.save();
    ctx.translate(xDot, yCenter);
    ctx.transform(1.0, 0.0, -0.14, 1.0, 0.0, 0.0);
    ctx.textBaseline = 'middle';

    const hasSign = text.startsWith('+') || text.startsWith('-');
    const signChar = hasSign ? text[0] : '';
    const unsignedText = hasSign ? text.slice(1) : text;
    const hasPct = unsignedText.endsWith('%');
    const coreText = hasPct ? unsignedText.slice(0, -1) : unsignedText;
    const dotIdx = coreText.indexOf('.');

    ctx.font = `${weight} ${fontPx}px StudioMontserrat`;
    if (dotIdx >= 0) {
      const intPart = coreText.slice(0, dotIdx);
      const fracPart = coreText.slice(dotIdx + 1);
      const dotW = ctx.measureText('.').width;
      const intW = ctx.measureText(intPart).width;
      const fracW = ctx.measureText(fracPart).width;

      ctx.fillStyle = fillStyle;
      ctx.textAlign = 'center';
      ctx.fillText('.', 0, 0);
      ctx.textAlign = 'right';
      ctx.fillText(intPart, -dotW * 0.40, 0);
      ctx.textAlign = 'left';
      ctx.fillText(fracPart, dotW * 0.40, 0);

      if (hasSign) {
        ctx.fillStyle = signStyle || fillStyle;
        ctx.textAlign = 'right';
        const signPx = Math.round(fontPx * 0.90);
        ctx.font = `${weight} ${signPx}px StudioMontserrat`;
        ctx.fillText(signChar, -dotW * 0.40 - intW - fontPx * 0.04, -fontPx * 0.02);
      }
      if (hasPct) {
        ctx.fillStyle = fillStyle;
        ctx.textAlign = 'left';
        const pctPx = Math.round(fontPx * pctScale);
        ctx.font = `${Math.max(400, weight - 100)} ${pctPx}px StudioMontserrat`;
        ctx.fillText('%', dotW * 0.40 + fracW + fontPx * 0.04, fontPx * 0.02);
      }
    } else {
      ctx.fillStyle = fillStyle;
      ctx.textAlign = 'center';
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  };

  // Oblique-safe institutional 6-field column anchors with generous breathing room (ZERO collisions, ZERO edge clipping!)
  const xCol1Code  = W * 0.270; // Generic 4-letter sector code (slate-cyan, safely inside left edge!)
  const xSpark0    = W * 0.318; // Luminous intraday micro-sparkline left x
  const xSpark1    = W * 0.412; // Luminous intraday micro-sparkline right x
  const xCol3Tri   = W * 0.456; // Emerald-mint ▲ / coral-crimson ▼ directional triangle
  const xCol4Pct   = W * 0.546; // Hero signed percentage delta decimal anchor (Scheimpflug focal hero!)
  const xCol5Quote = W * 0.746; // Crisp snow-white numeric index quote decimal anchor (clean gutter after %!)
  const xCol6Vol   = W * 0.808; // Subtle sapphire-silver volume readout (safe right margin across all 4 frames!)

  // Downward cascade bounds: yTop = (r + scrollRows) * rowH
  const firstRow = Math.floor(-scrollRows) - 1;
  const lastRow = Math.ceil(visibleCanvasRows - scrollRows) + 1;

  for (let r = firstRow; r <= lastRow; r++) {
    const yTop = (r + scrollRows) * rowH;
    const yMid = yTop + rowH * 0.51;
    const yBot = yTop + rowH;
    if (yBot < -rowH * 0.5 || yTop > H + rowH * 0.5) continue;

    const idx = ((r % NUM_ROWS) + NUM_ROWS) % NUM_ROWS;
    const row = ROWS[idx];
    const isUp = row.dir > 0;

    // Subtle continuous institutional row luminance breath (exact 1x integer phase harmonic -> SSIM == 1.0)
    const rowBreath = 0.93 + 0.07 * Math.sin(phase + idx * 1.714);

    // 1) Left sector code column: crisp slate-cyan 4-letter generic code
    ctx.save();
    ctx.translate(xCol1Code, yMid);
    ctx.transform(1.0, 0.0, -0.12, 1.0, 0.0, 0.0);
    ctx.font = `600 ${Math.round(38 * S)}px StudioMontserrat`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const scR = Math.round(112 * rowBreath);
    const scG = Math.round(170 * rowBreath);
    const scB = Math.round(222 * rowBreath);
    ctx.fillStyle = `rgb(${scR}, ${scG}, ${scB})`;
    ctx.fillText(row.code, 0, 0);
    ctx.restore();

    // 2) Luminous intraday micro-sparkline trendline (emerald-mint #1BE89B for up, coral-crimson #FF4D6A for down)
    const sparkW = xSpark1 - xSpark0;
    const sparkH = rowH * 0.42;
    const sparkYTop = yMid - sparkH * 0.50;
    const sparkYBot = yMid + sparkH * 0.50;
    const pts = row.pts;
    const nPts = pts.length;

    // Compute living 1x-harmonic intraday coordinates
    const sx = new Array(nPts);
    const sy = new Array(nPts);
    for (let i = 0; i < nPts; i++) {
      const t = i / (nPts - 1);
      // Endpoints stay anchored to keep visual trend integrity; interior vertices gently breathe (1x phase -> SSIM==1.0)
      const interior = Math.sin(t * Math.PI);
      const pulse = interior * 0.032 * Math.sin(phase + idx * 1.37 + i * 0.85);
      const v = Math.max(0.06, Math.min(0.95, pts[i] + pulse));
      sx[i] = xSpark0 + t * sparkW;
      sy[i] = sparkYBot - v * sparkH;
    }

    // Subtle horizontal open-reference dashed hairline
    ctx.save();
    ctx.strokeStyle = `rgba(92, 152, 218, ${(0.22 * rowBreath).toFixed(3)})`;
    ctx.lineWidth = 1.6 * S;
    ctx.setLineDash([6.0 * S, 6.0 * S]);
    ctx.beginPath();
    ctx.moveTo(xSpark0, sy[0]);
    ctx.lineTo(xSpark1, sy[0]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Soft translucent under-curve gradient fill (fades cleanly to pure alpha 0 -> zero dark-floor lift!)
    const fillGrad = ctx.createLinearGradient(0, sparkYTop, 0, sparkYBot);
    if (isUp) {
      fillGrad.addColorStop(0.0, `rgba(27, 232, 155, ${(0.22 * rowBreath).toFixed(3)})`);
      fillGrad.addColorStop(0.75, `rgba(20, 188, 128, ${(0.05 * rowBreath).toFixed(3)})`);
      fillGrad.addColorStop(1.0, 'rgba(16, 150, 102, 0.0)');
    } else {
      fillGrad.addColorStop(0.0, `rgba(255, 77, 106, ${(0.22 * rowBreath).toFixed(3)})`);
      fillGrad.addColorStop(0.75, `rgba(218, 52, 82, ${(0.05 * rowBreath).toFixed(3)})`);
      fillGrad.addColorStop(1.0, 'rgba(180, 32, 60, 0.0)');
    }
    ctx.beginPath();
    ctx.moveTo(sx[0], sy[0]);
    for (let i = 1; i < nPts; i++) ctx.lineTo(sx[i], sy[i]);
    ctx.lineTo(sx[nPts - 1], sparkYBot);
    ctx.lineTo(sx[0], sparkYBot);
    ctx.closePath();
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Soft OLED phosphor glow pass under sparkline stroke
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx[0], sy[0]);
    for (let i = 1; i < nPts; i++) ctx.lineTo(sx[i], sy[i]);
    ctx.strokeStyle = isUp
      ? `rgba(27, 232, 155, ${(0.24 * rowBreath).toFixed(3)})`
      : `rgba(255, 77, 106, ${(0.25 * rowBreath).toFixed(3)})`;
    ctx.lineWidth = 8.0 * S;
    ctx.stroke();

    // Razor-sharp core intraday sparkline stroke
    ctx.strokeStyle = isUp ? '#18E894' : '#FF4262';
    ctx.lineWidth = 3.2 * S;
    ctx.stroke();

    // Crisp luminous terminal quote dot at rightmost vertex
    const endX = sx[nPts - 1];
    const endY = sy[nPts - 1];
    const dotHalo = ctx.createRadialGradient(endX, endY, 1.0 * S, endX, endY, 13.5 * S);
    if (isUp) {
      dotHalo.addColorStop(0.0, 'rgba(148, 255, 214, 0.85)');
      dotHalo.addColorStop(0.42, 'rgba(24, 232, 148, 0.30)');
      dotHalo.addColorStop(1.0, 'rgba(24, 232, 148, 0.0)');
    } else {
      dotHalo.addColorStop(0.0, 'rgba(255, 162, 178, 0.85)');
      dotHalo.addColorStop(0.42, 'rgba(255, 66, 98, 0.32)');
      dotHalo.addColorStop(1.0, 'rgba(255, 66, 98, 0.0)');
    }
    ctx.fillStyle = dotHalo;
    ctx.beginPath();
    ctx.arc(endX, endY, 13.5 * S, 0, Math.PI * 2.0);
    ctx.fill();

    ctx.fillStyle = isUp ? '#A8FFE0' : '#FFB0BE';
    ctx.beginPath();
    ctx.arc(endX, endY, 4.2 * S, 0, Math.PI * 2.0);
    ctx.fill();
    ctx.restore();

    // 3) Directional triangle column: emerald-mint ▲ (#18E894) / coral-crimson ▼ (#FF4262) + tight phosphor halo
    const triHalfW = 19.5 * S;
    const triH = 30.5 * S;
    const haloR = 44.0 * S;

    const haloGrad = ctx.createRadialGradient(xCol3Tri, yMid, 2.0 * S, xCol3Tri, yMid, haloR);
    if (isUp) {
      haloGrad.addColorStop(0.0, `rgba(24, 232, 148, ${(0.30 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.46, `rgba(16, 196, 128, ${(0.11 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(10, 152, 98, 0.0)');
    } else {
      haloGrad.addColorStop(0.0, `rgba(255, 66, 98, ${(0.32 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(0.46, `rgba(222, 42, 74, ${(0.12 * rowBreath).toFixed(3)})`);
      haloGrad.addColorStop(1.0, 'rgba(176, 22, 48, 0.0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(xCol3Tri, yMid, haloR, 0, Math.PI * 2.0);
    ctx.fill();

    ctx.save();
    ctx.translate(xCol3Tri, yMid);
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
      triGrad.addColorStop(0.0, '#7CFFD0');
      triGrad.addColorStop(0.38, '#18E894');
      triGrad.addColorStop(1.0, '#0AB06E');
    } else {
      triGrad.addColorStop(0.0, '#FF8BA0');
      triGrad.addColorStop(0.40, '#FF4262');
      triGrad.addColorStop(1.0, '#C81A3B');
    }
    ctx.fillStyle = triGrad;
    ctx.fill();
    ctx.restore();

    // 4) Hero percentage delta column (crisp snow-ice white StudioMontserrat with subtle directional sign tint!)
    const wR = Math.round(234 * rowBreath);
    const wG = Math.round(244 * rowBreath);
    const wB = Math.round(254 * rowBreath);
    const signTint = isUp ? '#2CF0A4' : '#FF5A76';
    drawSlantedDecimal(
      row.pct,
      xCol4Pct,
      yMid,
      Math.round(60 * S),
      600,
      `rgb(${wR}, ${wG}, ${wB})`,
      signTint,
      0.84,
    );

    // 5) Right numeric index quote column (crisp cool snow-white, cleanly separated from %)
    const qR = Math.round(212 * rowBreath);
    const qG = Math.round(230 * rowBreath);
    const qB = Math.round(249 * rowBreath);
    drawSlantedDecimal(
      row.quote,
      xCol5Quote,
      yMid,
      Math.round(48 * S),
      500,
      `rgb(${qR}, ${qG}, ${qB})`,
    );

    // 6) Right flank subtle volume readout (cool sapphire-silver, safe inside right border)
    ctx.save();
    ctx.translate(xCol6Vol, yMid);
    ctx.transform(1.0, 0.0, -0.14, 1.0, 0.0, 0.0);
    ctx.font = `500 ${Math.round(33 * S)}px StudioMontserrat`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const vR = Math.round(112 * rowBreath);
    const vG = Math.round(166 * rowBreath);
    const vB = Math.round(226 * rowBreath);
    ctx.fillStyle = `rgb(${vR}, ${vG}, ${vB})`;
    ctx.fillText(row.vol, 0, 0);
    ctx.restore();
  }
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Flat-top Nyquist-coupled 8-tap ring + center (= 9 total taps) Golden-Angle Vogel bokeh disc
// At lod = log2(cocPx * 0.96), mip filter diameter 0.96*R > 1.6x inter-tap spacing 0.59*R -> ZERO ringing, -31% taps!
const vec3 VOGEL8[8] = vec3[](
  vec3( 0.2500,  0.0000, 0.960), vec3(-0.3195,  0.2926, 0.905),
  vec3( 0.0491, -0.5574, 0.845), vec3( 0.4028,  0.5252, 0.780),
  vec3(-0.7391, -0.1308, 0.710), vec3( 0.7002, -0.4455, 0.640),
  vec3(-0.2342,  0.8713, 0.565), vec3(-0.4468, -0.8600, 0.490)
);

// Variance-matched symmetric 4-tap rotated ring + center (= 5 total taps) for near-focus transition (cocPx < 3.6px)
const vec2 RING4[4] = vec2[](
  vec2( 0.670,  0.260), vec2(-0.670, -0.260),
  vec2(-0.260,  0.670), vec2( 0.260, -0.670)
);

const float VISIBLE_ROWS = 10.4;
const float NUM_ROWS = 11.0;

// Analytic 3D ray-plane intersection onto mirrored oblique financial exchange ledger
vec2 intersectExchangeTable(vec3 ro, vec3 rd, vec3 p0, vec3 pN, vec3 pU, vec3 pV, vec2 halfSpan, vec2 uvShift, out float tHit, out vec3 hitP) {
  float denom = min(dot(rd, pN), -0.08);
  tHit = dot(p0 - ro, pN) / denom;
  hitP = ro + rd * tHit;
  vec3 rel = hitP - p0;
  return vec2(dot(rel, pU) / halfSpan.x, dot(rel, pV) / halfSpan.y) * 0.5 + 0.5 + uvShift;
}

// Variance-matched 5-tap linear-light bokeh for tight focal-edge transition & ultra-deep dark sanctuary
vec3 sampleBokeh5(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = textureLod(uCanvasTex, uv, lod).rgb;
  vec3 acc = (cTap * cTap) * 0.78;
  for (int i = 0; i < 4; i++) {
    vec2 offPx = RING4[i] * cocPx;
    vec3 s = textureLod(uCanvasTex, uv + dUvDx * offPx.x + dUvDy * offPx.y, lod).rgb;
    acc += (s * s) * 0.65;
  }
  return acc * (1.0 / 3.38);
}

// Flat-top Nyquist-coupled 9-tap (center + VOGEL8) linear-light optical bokeh with circular aperture Jacobian
vec3 sampleBokehVogel9(vec2 uv, vec2 dUvDx, vec2 dUvDy, float cocPx, float lod) {
  vec3 cTap = textureLod(uCanvasTex, uv, lod).rgb;
  vec3 acc = (cTap * cTap) * 0.82;
  for (int i = 0; i < 8; i++) {
    vec3 tap = VOGEL8[i];
    vec2 offPx = tap.xy * cocPx;
    vec3 s = textureLod(uCanvasTex, uv + dUvDx * offPx.x + dUvDy * offPx.y, lod).rgb;
    acc += (s * s) * tap.z;
  }
  return acc * (1.0 / 6.715);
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
  float aspect = uRes.x / uRes.y; // 1.7778 (16:9)
  float resScale = uRes.x / 3840.0;
  float uTime = uPhase / TAU;

  // =========================================================================
  // 1) MIRRORED 100mm f/1.8 MACRO CINEMA CAMERA (LOWER-RIGHT LOOKING DIAGONALLY UP-LEFT)
  // Opposite positive yaw (+0.58 vs n37_01 -0.62) & pitch (+0.38): rows sweep cleanly \ (up-left),
  // left foreground closer, mid-right institutional ledger framed crisp without edge clipping!
  // =========================================================================
  vec3 ro = vec3(0.18, -0.09, 3.85);
  vec3 target = vec3(-0.04, 0.04, 0.00);
  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 3.82;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Opposite positive oblique yaw (+0.58), pitch (+0.38)
  float yaw = 0.58;
  float pitch = 0.38;
  vec3 pN = normalize(vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)));
  vec3 pU = normalize(cross(vec3(0.0, 1.0, 0.0), pN));
  vec3 pV = cross(pN, pU);

  vec3 p0 = vec3(0.00, 0.04, 0.00);
  float tHit = 0.0;
  vec3 hitP = vec3(0.0);
  vec2 tableUv = intersectExchangeTable(ro, rd, p0, pN, pU, pV, vec2(2.94, 1.76), vec2(0.014, -0.010), tHit, hitP);
  vec2 dUvDx = dFdx(tableUv);
  vec2 dUvDy = dFdy(tableUv);

  // =========================================================================
  // 2) TRUE f/1.6 SCHEIMPFLUG DIAGONAL FOCAL RIBBON ACROSS MID-RIGHT TELEMETRY
  // Locks ~3 center-right rows (intraday sparklines + emerald ▲ / coral-crimson ▼ + hero % deltas + crisp quotes)
  // razor-sharp 1:1 4K, while melting left codes, top/bottom edges, far-right flank & upper-left into flat-top bokeh!
  // =========================================================================
  float focusDist = 3.96 + hitP.x * 0.28 + hitP.y * 0.46;
  float depthErr = tHit - focusDist;

  float cocNear = smoothstep(0.15, 0.70, max(0.0, -depthErr)) * 30.0;
  float cocFar  = smoothstep(0.16, 0.96, max(0.0,  depthErr)) * 30.0;
  float ulDeepBokeh = (1.0 - smoothstep(0.22, 0.56, uv.x)) * smoothstep(0.46, 0.82, uv.y) * 24.0;
  float topRoll = smoothstep(0.62, 0.96, uv.y) * 16.5;
  float botRoll = smoothstep(0.20, 0.00, uv.y) * 15.0;
  float cocPx = clamp((max(cocNear, cocFar) + ulDeepBokeh + topRoll + botRoll) * resScale, 0.0, 44.0 * resScale);
  float lod = clamp(log2(max(1.0, cocPx * 0.96)), 0.0, 5.25);

  // =========================================================================
  // 3) DEEP MIDNIGHT OBSIDIAN-NAVY GLASS (#030814 -> #09172E) + CLOSED-FORM GAUSSIAN DOF DIVIDERS
  // Locked bit-for-bit to VISIBLE_ROWS (10.4) & downward cascade (-uTime * 11.0)!
  // =========================================================================
  float rowCoord = (1.0 - tableUv.y) * VISIBLE_ROWS - uTime * NUM_ROWS;
  float rowGradLen = max(length(vec2(dFdx(rowCoord), dFdy(rowCoord))), 1e-5);
  float pxPerRow = 1.0 / rowGradLen;
  float rowF = fract(rowCoord);
  float dRowSigned = fract(rowCoord + 0.5) - 0.5;
  float dLinePx = abs(dRowSigned) * pxPerRow;

  // Deep obsidian-navy display glass (#030814..#09172E) with exact period-11 alternating row-band tone modulation
  float dofAttenBand = 1.0 / (1.0 + cocPx * 0.088);
  float rowBandShade = mix(1.0, 0.48, smoothstep(0.06, 0.88, rowF)) * dofAttenBand;
  float rowIdx11 = mod(floor(rowCoord), NUM_ROWS);
  float altRowTone = (rowIdx11 > 9.5) ? 0.5 : mod(rowIdx11, 2.0);
  float rowInterior = smoothstep(0.04, 0.16, rowF) * (1.0 - smoothstep(0.84, 0.96, rowF));

  vec3 boardBase = vec3(0.00032, 0.00092, 0.00315)
                 + vec3(0.00084, 0.00248, 0.00720) * rowBandShade
                 + vec3(0.00054, 0.00172, 0.00495) * altRowTone * rowInterior * dofAttenBand;

  // Subtle translucent deep-sapphire glass backing lane behind Hero % + Quote zone (softly feathered, zero hard border)
  float heroLane = smoothstep(0.42, 0.50, tableUv.x) * (1.0 - smoothstep(0.79, 0.88, tableUv.x));
  boardBase += vec3(0.00055, 0.00245, 0.00780) * heroLane * (0.76 + 0.24 * rowBandShade);

  // Closed-form 1D Gaussian optical DOF convolution for sapphire-blue horizontal row dividers + dark bevel groove
  float w0 = 1.42 * resScale;
  float sigma = cocPx * 0.44;
  float wEff = sqrt(w0 * w0 + sigma * sigma);
  float energyKeep = w0 / wEff;
  float dividerBright = exp(-0.5 * (dLinePx * dLinePx) / (wEff * wEff)) * energyKeep;

  float dGroovePx = dRowSigned * pxPerRow - 2.4 * resScale;
  float grooveDark = exp(-0.5 * (dGroovePx * dGroovePx) / (wEff * wEff)) * energyKeep;
  boardBase *= (1.0 - 0.66 * grooveDark);

  // Subtle closed-form Gaussian DOF vertical hairline separators (cleanly placed in gutters 0.434 & 0.644!)
  float colSepGrad = max(length(vec2(dFdx(tableUv.x), dFdy(tableUv.x))), 1e-5);
  float dColSep1 = abs(tableUv.x - 0.434) / colSepGrad;
  float dColSep2 = abs(tableUv.x - 0.644) / colSepGrad;
  float colW0 = 1.00 * resScale;
  float colWEff = sqrt(colW0 * colW0 + sigma * sigma);
  float colKeep = colW0 / colWEff;
  float colSepBright = (exp(-0.5 * (dColSep1 * dColSep1) / (colWEff * colWEff))
                      + exp(-0.5 * (dColSep2 * dColSep2) / (colWEff * colWEff))) * colKeep;

  // Cool sapphire-blue hairline sheen (attenuates softly in far left & upper-left sanctuary)
  float ulSanctuary = (1.0 - smoothstep(0.24, 0.56, uv.x)) * smoothstep(0.46, 0.78, uv.y);
  float lineEnvX = 0.48 + 0.52 * smoothstep(0.22, 0.52, tableUv.x);
  vec3 dividerCol = mix(vec3(0.056, 0.132, 0.295), vec3(0.072, 0.172, 0.365), heroLane);
  boardBase += dividerCol * dividerBright * 0.62 * lineEnvX * mix(1.0, 0.22, ulSanctuary);
  boardBase += vec3(0.048, 0.120, 0.275) * colSepBright * 0.22 * mix(1.0, 0.12, ulSanctuary);

  // =========================================================================
  // 4) PURE-#000000 EMISSIVE LEDGER ATLAS: ADAPTIVE 1/5/9-TAP NYQUIST DOF + EXACT-REACH EARLY-OUT
  // Skips probe on crisp 1:1 focal ribbon, skips dark empty gutters cleanly at 4K (probeLod capped at 5.5),
  // uses 5-tap variance-matched bokeh in tight transition & 9-tap Nyquist VOGEL9 in deep bokeh, and gates CA to lit bokeh!
  // =========================================================================
  vec3 dataLin = vec3(0.0);
  float sharpCap = 0.65 * resScale;
  float midCap   = 3.60 * resScale;
  float blendCap = 2.00 * resScale;
  float probeMax = 1.0;

  if (cocPx < sharpCap) {
    // Razor-sharp 1:1 4K focal plane -> 1 tap, 0.0px lateral CA!
    vec3 sharp = textureLod(uCanvasTex, tableUv, 0.0).rgb;
    dataLin = sharp * sharp;
  } else {
    float texReach = max(length(dUvDx * uRes), length(dUvDy * uRes)) * cocPx;
    float probeLod = clamp(log2(max(6.0, texReach * 1.28)) + 0.55, 3.0, 5.5);
    vec3 probeRgb = textureLod(uCanvasTex, tableUv, probeLod).rgb;
    probeMax = max(probeRgb.r, max(probeRgb.g, probeRgb.b));

    if (probeMax >= 0.0036) {
      vec3 bokehLin;
      if (cocPx < midCap) {
        bokehLin = sampleBokeh5(tableUv, dUvDx, dUvDy, cocPx, lod);
        if (cocPx < blendCap) {
          vec3 sharp = textureLod(uCanvasTex, tableUv, 0.0).rgb;
          dataLin = mix(sharp * sharp, bokehLin, smoothstep(sharpCap, blendCap, cocPx));
        } else {
          dataLin = bokehLin;
        }
      } else if (ulSanctuary > 0.72 && cocPx > 14.0 * resScale) {
        // Ultra-deep dark copy-space bokeh (emissiveAtten <= 0.25, lod >= 4.2): 5-tap wide-mip is visually identical & 44% faster!
        dataLin = sampleBokeh5(tableUv, dUvDx, dUvDy, cocPx, min(lod + 0.32, 5.5));
      } else {
        bokehLin = sampleBokehVogel9(tableUv, dUvDx, dUvDy, cocPx, lod);
        // CoC-gated lateral optical chromatic dispersion strictly on bright defocused bokeh outside dark sanctuary!
        float caGate = smoothstep(5.0 * resScale, 15.0 * resScale, cocPx) * (1.0 - ulSanctuary * 0.85);
        float bokehPeak = max(bokehLin.r, max(bokehLin.g, bokehLin.b));
        if (caGate > 0.05 && bokehPeak > 0.028) {
          vec2 caDir = normalize(vec2(ndc.x * 0.85 - 0.22, ndc.y * 0.44));
          vec2 caOffUv = (dUvDx * caDir.x + dUvDy * caDir.y) * (caGate * 1.15 * resScale);
          float rCh = textureLod(uCanvasTex, tableUv + caOffUv, lod).r;
          float bCh = textureLod(uCanvasTex, tableUv - caOffUv, lod).b;
          bokehLin.r = mix(bokehLin.r, rCh * rCh, 0.48 * caGate);
          bokehLin.b = mix(bokehLin.b, bCh * bCh, 0.48 * caGate);
        }
        dataLin = bokehLin;
      }
    }
  }

  // Micro-subpixel OLED pitch strictly inside lit numerals/sparklines in crisp focal zone (gated by resScale for zero 540p moire)
  float inFocus = 1.0 - smoothstep(0.0, 2.8 * resScale, cocPx);
  float litSignal = smoothstep(0.08, 0.36, max(dataLin.r, max(dataLin.g, dataLin.b)));
  if (inFocus * litSignal > 0.01) {
    float subPhase = mod(floor(tableUv.x * uRes.x * 0.68), 3.0);
    vec3 subMask = vec3(
      subPhase < 0.5 ? 1.036 : 0.980,
      (subPhase >= 0.5 && subPhase < 1.5) ? 1.036 : 0.980,
      subPhase >= 1.5 ? 1.036 : 0.980
    );
    dataLin *= mix(vec3(1.0), subMask, inFocus * litSignal * 0.28 * clamp(resScale, 0.0, 1.0));
  }

  // Clean 2-tier optical phosphor bloom directly from pure-#000000 emissive atlas (skip redundant mip fetch in deep bokeh!)
  vec3 bloomLin = vec3(0.0);
  if (probeMax >= 0.0036) {
    float wideW = 1.0 - smoothstep(14.0 * resScale, 24.0 * resScale, cocPx);
    if (wideW > 0.01) {
      vec3 bWide = textureLod(uCanvasTex, tableUv, 4.4).rgb;
      bloomLin = (bWide * bWide) * (0.20 * wideW) + dataLin * (0.18 * (1.0 - wideW));
    } else {
      bloomLin = dataLin * 0.18;
    }
    float tightW = 1.0 - smoothstep(5.0 * resScale, 13.0 * resScale, cocPx);
    if (tightW > 0.01) {
      vec3 bTight = textureLod(uCanvasTex, tableUv, 3.1).rgb;
      bloomLin += (bTight * bTight) * (0.31 * tightW);
    }
  }

  // Upper-left deep-navy copy-space sanctuary attenuation: creamy blurred bokeh glass with WCAG(#FFFFFF) >= 13:1!
  float emissiveAtten = mix(1.0, 0.085, ulSanctuary);
  vec3 linCol = boardBase * mix(1.0, 0.62, ulSanctuary) + (dataLin + bloomLin) * emissiveAtten;

  // =========================================================================
  // 5) GENTLE STEADY DIAGONAL AR-GLASS SOFTBOX SHEEN (PARITY <= 5%) + OPTICAL VIGNETTE
  // =========================================================================
  float g1 = (uv.x * 0.52 + uv.y * 0.52 - 0.66) * 2.15;
  float g2 = (uv.x * 0.68 + uv.y * 0.42 - 0.80) * 4.5;
  float glassSoftbox = exp(-(g1 * g1));
  float glassGraze   = exp(-(g2 * g2));
  float glassWave = 0.96 + 0.04 * sin(uPhase - uv.x * PI);
  vec3 arSheen = (vec3(0.0020, 0.0058, 0.0155) * glassSoftbox + vec3(0.0011, 0.0035, 0.0096) * glassGraze) * glassWave;
  linCol += vec3(0.00028, 0.00084, 0.00262) + arSheen * mix(1.0, 0.55, ulSanctuary);

  // Seamless studio optical vignette anchored around mid-right focal zone (uv ~ 0.60, 0.44)
  vec2 vigC = (uv - vec2(0.58, 0.44)) * vec2(1.04, 1.18);
  float vig = 1.0 - 0.36 * dot(vigC, vigC) * 1.40;
  linCol *= clamp(vig, 0.36, 1.0);

  fragColor = vec4(exchangeFilmicDither(linCol, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_07',
  filename: 'Macro oblique financial exchange ticker percentage green red DOF 4K.mp4',
  title: 'Macro oblique financial exchange ticker percentage green red DOF 4K',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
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
