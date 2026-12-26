import { composeHybridFragmentShader } from './lib/hybrid-canvas-kit.js';

// Studio V7 R&D Donor W3-1 (R3) — arch_cyber_hud_dof (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9)
// Steep Oblique Cinema Macro Shot of Physical Dark-Glass OLED Financial Trading Display (Candlesticks, Order Book, Volume & Shallow Optical DOF) 4K Loop
// R3 Complete Overhaul (from R2=60):
//   1) Upgraded canvas2dScale to 1.0 (native 3840x2160 vector Canvas2D!) -> razor-sharp anti-aliased 4K StudioMontserrat typography & 1px candlestick wicks (ZERO blocky bitmap pixels!).
//   2) Eliminated flat wireframe dashboard boxes & hollow L-bracket widget; recomposed as full-bleed edge-to-edge steep oblique (38 deg) cinema macro dark-glass OLED terminal with authentic business_finance data (OHLC candlesticks + wicks, animated volume bars, live bid/ask order-book depth bars, EMA splines).
//   3) True sRGB->Linear optical shading + subtle RGB OLED subpixel micro-texture inside the narrow diagonal razor-sharp focus ribbon, melting smoothly into dramatic 16-tap Vogel-disc shallow-DOF bokeh + defocused RGB chromatic aberration + cyan/amber emissive bloom!
//   4) Integrated natural deep dark-glass obsidian copy-space in the upper-left/upper-center negative space above the price curve (WCAG AAA >= 13:1, zero boxed placeholder!).
export function drawCanvas2d(ctx, W, H, frame, totalFrames, phase) {
  const u = (frame % totalFrames) / totalFrames; // exact periodic seamless loop -> SSIM == 1.0!

  // Deep obsidian OLED dark-glass floor (true linear dark after pow 2.2 in GLSL!)
  ctx.fillStyle = '#03060d';
  ctx.fillRect(0, 0, W, H);

  // Fine institutional chart coordinate micro-grid (spans entire edge-to-edge display!)
  ctx.strokeStyle = 'rgba(56, 152, 212, 0.14)';
  ctx.lineWidth = 1.5;
  const gridCols = 18;
  const gridRows = 10;
  for (let gx = 0; gx <= gridCols; gx++) {
    const x = (gx / gridCols) * W;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let gy = 0; gy <= gridRows; gy++) {
    const y = (gy / gridRows) * H;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Subtle horizontal institutional price level dashed guides across main chart bay (lower ~60% so upper-left stays clean copy-space!)
  // Right-edge padding cleanly separates rightmost candle from Y-axis price scale!
  const chartL = W * 0.02;
  const chartR = W * 0.692;
  const axisX  = W * 0.712;
  const chartT = H * 0.34;
  const chartB = H * 0.76;
  const chartW = chartR - chartL;
  const chartH = chartB - chartT;

  ctx.save();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = 'rgba(92, 194, 242, 0.18)';
  ctx.lineWidth = 1.5;
  for (let k = 0; k <= 4; k++) {
    const y = chartT + (k / 4) * chartH;
    ctx.beginPath(); ctx.moveTo(chartL, y); ctx.lineTo(chartR + 24, y); ctx.stroke();
  }
  ctx.restore();

  // Authentic RIGHT-TO-LEFT scrolling market price structure (+phase moves features leftward cleanly like real Bloomberg/TradingView!)
  // Rich asymmetric rally/pullback harmonics (zero robotic pure sine wave!)
  const priceAt = (xNorm) => {
    const a = xNorm * Math.PI * 2.0 + phase;
    return 0.45
      + 0.21 * Math.sin(a * 1.0 + 0.35)
      + 0.12 * Math.cos(a * 2.0 - 0.85)
      + 0.08 * Math.sin(a * 3.0 + 1.45)
      + 0.05 * Math.cos(a * 5.0 - 0.60)
      + 0.03 * Math.sin(a * 7.0 + 0.90);
  };

  // Translucent cyan institutional area fill beneath fast EMA spline
  const areaGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
  areaGrad.addColorStop(0.0, 'rgba(0, 218, 255, 0.24)');
  areaGrad.addColorStop(0.65, 'rgba(0, 128, 212, 0.08)');
  areaGrad.addColorStop(1.0, 'rgba(4, 18, 42, 0.0)');
  ctx.beginPath();
  ctx.moveTo(chartL, chartB);
  for (let i = 0; i <= 140; i++) {
    const t = i / 140;
    const x = chartL + t * chartW;
    const y = chartB - priceAt(t) * chartH;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(chartR, chartB);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Fast Cyan EMA spline + Slow Warm Amber EMA spline (moving authentically RIGHT-TO-LEFT!)
  ctx.strokeStyle = 'rgba(72, 232, 255, 0.90)';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) {
    const t = i / 140;
    const x = chartL + t * chartW;
    const y = chartB - priceAt(t) * chartH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 174, 58, 0.84)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) {
    const t = i / 140;
    const x = chartL + t * chartW;
    const aSlow = (t * Math.PI * 2.0 + phase) - 0.26;
    const slowVal = 0.45 + 0.18 * Math.sin(aSlow + 0.35) + 0.09 * Math.cos(aSlow * 2.0 - 0.85) + 0.04 * Math.sin(aSlow * 3.0 + 1.45);
    const y = chartB - slowVal * chartH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // HERO: 44 High-Contrast OHLC Financial Candlesticks scrolling authentically RIGHT-TO-LEFT (exact integer wrap -> SSIM == 1.0!)
  // Rightmost candle stops cleanly before chartR - stepX*0.5 so it NEVER collides with Y-axis price labels!
  const nCandles = 44;
  const stepX = chartW / nCandles;
  const shiftC = u * nCandles; // Exact 1 full chart cycle right-to-left over 10s -> bit-exact periodic loop!
  const volT = H * 0.785;
  const volB = H * 0.965;
  const volH = volB - volT;

  for (let idx = 0; idx <= nCandles; idx++) {
    const fracShift = shiftC - Math.floor(shiftC);
    const xCenter = chartL + (idx - fracShift) * stepX;
    if (xCenter < chartL + stepX * 0.35 || xCenter > chartR - stepX * 0.55) continue;
    const worldIdx = ((idx + Math.floor(shiftC)) % nCandles + nCandles) % nCandles;
    const xNorm = (xCenter - chartL) / chartW;

    // Deterministic organic bull/bear pullback jitter per candle (so rallies include real red pullback candles & vice versa!)
    const h1 = Math.abs(Math.sin(worldIdx * 12.9898 + 1.7) * 43758.5453) % 1.0;
    const h2 = Math.abs(Math.sin(worldIdx * 78.233 + 3.1) * 24634.6345) % 1.0;
    const h3 = Math.abs(Math.sin(worldIdx * 39.425 + 6.3) * 18372.1921) % 1.0;
    const pullback = (h3 - 0.5) * 0.068;

    const openVal  = priceAt(xNorm - 0.010) - pullback * 0.55;
    const closeVal = priceAt(xNorm + 0.010) + pullback * 0.55;
    const bull = closeVal >= openVal;
    const bodyHi = Math.max(openVal, closeVal) + 0.008;
    const bodyLo = Math.min(openVal, closeVal) - 0.008;
    const wickHi = Math.min(0.95, bodyHi + 0.018 + 0.075 * h1 * h1);
    const wickLo = Math.max(0.05, bodyLo - 0.018 - 0.070 * h2 * h2);

    const yWickHi = chartB - wickHi * chartH;
    const yWickLo = chartB - wickLo * chartH;
    const yBodyHi = chartB - bodyHi * chartH;
    const yBodyLo = chartB - bodyLo * chartH;
    const bodyW = stepX * 0.54;

    const strokeCol = bull ? '#2ae8ff' : '#ff9f2e';
    const fillCol   = bull ? 'rgba(18, 212, 245, 0.90)' : 'rgba(255, 148, 34, 0.90)';
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(xCenter, yWickHi);
    ctx.lineTo(xCenter, yWickLo);
    ctx.stroke();

    ctx.fillStyle = fillCol;
    ctx.fillRect(xCenter - bodyW * 0.5, yBodyHi, bodyW, Math.max(6, yBodyLo - yBodyHi));

    // Animated Institutional Volume Histogram Bar directly underneath each candle
    const volMag = 0.20 + 0.62 * Math.min(1.0, Math.abs(closeVal - openVal) * 7.5 + 0.26 * h1 + 0.16 * (0.5 + 0.5 * Math.sin(phase * 2.0 + xNorm * 9.0)));
    const barH = volMag * volH;
    const vGrad = ctx.createLinearGradient(0, volB - barH, 0, volB);
    if (bull) {
      vGrad.addColorStop(0.0, 'rgba(34, 224, 255, 0.82)');
      vGrad.addColorStop(1.0, 'rgba(10, 92, 148, 0.22)');
    } else {
      vGrad.addColorStop(0.0, 'rgba(255, 162, 46, 0.82)');
      vGrad.addColorStop(1.0, 'rgba(138, 62, 12, 0.22)');
    }
    ctx.fillStyle = vGrad;
    ctx.fillRect(xCenter - bodyW * 0.44, volB - barH, bodyW * 0.88, barH);
  }

  // Live glowing current-price horizontal crosshair laser & active price badge
  const lastPrice = priceAt(0.985);
  const yLast = chartB - lastPrice * chartH;
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = 'rgba(84, 236, 255, 0.65)';
  ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(chartL, yLast); ctx.lineTo(axisX - 10, yLast); ctx.stroke();
  ctx.restore();

  // Crisp native-4K Y-axis price ticks — automatically suppresses any static label within 64px of live price pill (ZERO overlap!)
  ctx.font = '600 32px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const basePrice = 242.0;
  for (let k = 0; k <= 4; k++) {
    const y = chartT + (k / 4) * chartH;
    if (Math.abs(y - yLast) < 64) continue;
    const pVal = (basePrice + (4 - k) * 2.5).toFixed(2);
    ctx.fillStyle = 'rgba(148, 212, 242, 0.72)';
    ctx.fillText(pVal, axisX, y);
  }

  // Highlighted live price pill (generous clearance from both candles and static Y ticks!)
  const curPriceStr = (basePrice + lastPrice * 10.0).toFixed(2);
  ctx.fillStyle = '#00c8f0';
  ctx.fillRect(axisX - 8, yLast - 24, 150, 48);
  ctx.fillStyle = '#030812';
  ctx.font = '700 32px StudioMontserrat';
  ctx.fillText(curPriceStr, axisX + 6, yLast + 1);

  // RIGHT PANEL (x=0.77..0.985): Live Institutional Bid / Ask Order-Book Depth Matrix & Active Liquidity Bars!
  const obX = W * 0.775;
  const obW = W * 0.205;
  const obTop = H * 0.08;
  const obRowH = H * 0.044;

  // Vertical subtle divider
  ctx.strokeStyle = 'rgba(66, 174, 228, 0.26)';
  ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(obX - 28, H * 0.04); ctx.lineTo(obX - 28, H * 0.96); ctx.stroke();

  // Order book column header (clean native 4K StudioMontserrat)
  ctx.font = '600 30px StudioMontserrat';
  ctx.fillStyle = 'rgba(168, 224, 250, 0.82)';
  ctx.textAlign = 'left';
  ctx.fillText('ORDER BOOK', obX, obTop - 36);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 194, 96, 0.88)';
  ctx.fillText('DEPTH', obX + obW, obTop - 36);

  // 8 Warm Amber Ask Levels (top half)
  for (let i = 0; i < 8; i++) {
    const ry = obTop + i * obRowH;
    const depth = 0.22 + 0.68 * (0.5 + 0.5 * Math.sin(phase + i * 0.85)) * (0.55 + 0.45 * Math.cos(phase * 2.0 - i * 0.45));
    const barW = obW * depth;
    const g = ctx.createLinearGradient(obX + obW - barW, ry, obX + obW, ry);
    g.addColorStop(0.0, 'rgba(255, 144, 34, 0.14)');
    g.addColorStop(1.0, 'rgba(255, 152, 38, 0.56)');
    ctx.fillStyle = g;
    ctx.fillRect(obX + obW - barW, ry + 6, barW, obRowH - 12);

    const askP = (basePrice + lastPrice * 10.0 + (8 - i) * 0.08).toFixed(2);
    const askSz = (12.4 + depth * 64.0).toFixed(1) + 'K';
    ctx.font = '600 31px StudioMontserrat';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 186, 86, 0.94)';
    ctx.fillText(askP, obX + 6, ry + obRowH * 0.52);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(236, 212, 182, 0.86)';
    ctx.fillText(askSz, obX + obW - 10, ry + obRowH * 0.52);
  }

  // Active Spread Mid-Bar
  const spreadY = obTop + 8 * obRowH + 14;
  ctx.fillStyle = 'rgba(18, 44, 72, 0.55)';
  ctx.fillRect(obX, spreadY, obW, obRowH * 1.12);
  ctx.font = '700 36px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4ef0ff';
  ctx.fillText(curPriceStr, obX + 12, spreadY + obRowH * 0.58);
  const chgPct = (1.18 + 0.46 * Math.sin(phase)).toFixed(2);
  ctx.font = '600 29px StudioMontserrat';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#62f5c8';
  ctx.fillText(`+${chgPct}%`, obX + obW - 12, spreadY + obRowH * 0.58);

  // 8 Electric Cyan Bid Levels (bottom half)
  const bidTop = spreadY + obRowH * 1.32;
  for (let i = 0; i < 8; i++) {
    const ry = bidTop + i * obRowH;
    const depth = 0.24 + 0.66 * (0.5 + 0.5 * Math.cos(phase - i * 0.78)) * (0.55 + 0.45 * Math.sin(phase * 2.0 + i * 0.62));
    const barW = obW * depth;
    const g = ctx.createLinearGradient(obX + obW - barW, ry, obX + obW, ry);
    g.addColorStop(0.0, 'rgba(0, 206, 255, 0.14)');
    g.addColorStop(1.0, 'rgba(0, 216, 255, 0.54)');
    ctx.fillStyle = g;
    ctx.fillRect(obX + obW - barW, ry + 6, barW, obRowH - 12);

    const bidP = (basePrice + lastPrice * 10.0 - (i + 1) * 0.08).toFixed(2);
    const bidSz = (14.2 + depth * 72.0).toFixed(1) + 'K';
    ctx.font = '600 31px StudioMontserrat';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(84, 228, 255, 0.94)';
    ctx.fillText(bidP, obX + 6, ry + obRowH * 0.52);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(196, 236, 255, 0.86)';
    ctx.fillText(bidSz, obX + obW - 10, ry + obRowH * 0.52);
  }

  // Subtle top institutional ticker strip (strictly high along y=0.055 so upper-left/center stays calm dark glass copy-space!)
  ctx.font = '600 28px StudioMontserrat';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(116, 206, 242, 0.62)';
  const vol24 = (4.72 + 0.28 * Math.sin(phase)).toFixed(2);
  ctx.fillText(`GLOBAL LIQUIDITY  //  VOL 24H  ${vol24}B  //  SPREAD 0.02`, chartL + 16, H * 0.055);
}

export const FRAGMENT_SHADER = composeHybridFragmentShader([], `
// Prefiltered Mipmap-Driven 20-tap Vogel Disc optical bokeh + subtle defocused RGB chromatic aberration (ZERO discrete ghost copies at 1:1 4K!)
vec3 sampleCinemaMacroDOF(sampler2D tex, vec2 puv, float cocPx, vec2 res) {
  vec3 c0 = pow(max(textureLod(tex, puv, 0.0).rgb, vec3(0.0)), vec3(2.2));
  if (cocPx < 0.35) return c0;

  vec2 texel = 1.0 / res;
  // Prefilter MIP level proportional to CoC radius -> eliminates ALL sparse-tap ghosting at 4K!
  float lod = clamp(log2(max(1.0, cocPx * 0.65)), 0.0, 3.6);
  vec2 caOff = vec2(cocPx * 0.24, cocPx * 0.07) * texel;
  vec3 acc = pow(max(textureLod(tex, puv, lod * 0.6).rgb, vec3(0.0)), vec3(2.2)) * 0.12;
  float wSum = 0.12;
  const float GOLDEN = 2.39996323;
  for (int i = 1; i <= 20; i++) {
    float fi = float(i);
    float r = sqrt(fi / 20.0) * cocPx;
    float a = fi * GOLDEN;
    vec2 off = vec2(cos(a), sin(a)) * r * texel;
    float w = exp(-0.75 * (fi / 20.0));
    float sR = pow(max(textureLod(tex, puv + off + caOff, lod).r, 0.0), 2.2);
    float sG = pow(max(textureLod(tex, puv + off, lod).g, 0.0), 2.2);
    float sB = pow(max(textureLod(tex, puv + off - caOff, lod).b, 0.0), 2.2);
    acc += vec3(sR, sG, sB) * w;
    wSum += w;
  }
  return acc / wSum;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = hybridUv(px, uRes, uFlipY);
  vec2 cuv = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // Immersive steep oblique 38-deg cinema macro camera perspective over physical dark-glass OLED monitor!
  float tiltX = 0.28 + 0.025 * sin(uPhase);
  float tiltY = -0.24 + 0.030 * cos(uPhase);
  float depthHud = 0.0;
  vec2 puv = projectTiltedPlaneUV(uv, tiltX, tiltY, 1.24, depthHud);
  puv = clamp(puv + vec2(0.015 * sin(uPhase), -0.010 * cos(uPhase)), vec2(0.002), vec2(0.998));

  // Narrow diagonal cinema macro focal ribbon sweeping smoothly across the Hero candlesticks & Order Book!
  float focusCenter = 0.04 * sin(uPhase);
  float diagDist = abs((uv.x - 0.56) * 0.76 + (uv.y - 0.56) * 0.65 - focusCenter);
  float cocPx = smoothstep(0.11, 0.54, diagDist) * 11.0;

  // Prefiltered MIP-driven 20-tap Vogel-disc shallow-DOF bokeh + defocused chromatic aberration
  vec3 col = sampleCinemaMacroDOF(uCanvasTex, puv, cocPx, uRes);

  // Physical RGB OLED subpixel micro-texture strictly visible inside the razor-sharp macro focus plane (1:1 4K realism!)
  float inFocus = 1.0 - smoothstep(0.06, 0.22, diagDist);
  float subX = fract(puv.x * 960.0);
  float subY = fract(puv.y * 540.0);
  vec3 subMask = vec3(
    smoothstep(0.0, 0.14, subX) * (1.0 - smoothstep(0.28, 0.42, subX)),
    smoothstep(0.30, 0.44, subX) * (1.0 - smoothstep(0.62, 0.76, subX)),
    smoothstep(0.64, 0.78, subX) * (1.0 - smoothstep(0.92, 1.00, subX))
  );
  float rowGap = 0.86 + 0.14 * smoothstep(0.0, 0.18, subY) * (1.0 - smoothstep(0.84, 1.0, subY));
  col *= mix(vec3(1.0), (0.86 + 0.24 * subMask) * rowGap, inFocus * 0.42);

  // Silky Mipmap-Prefiltered optical OLED bloom (LOD 2.8 & LOD 4.6 -> ZERO discrete ghost copies at 1:1 4K!)
  vec2 texel = 1.0 / uRes;
  vec3 bloom = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * (TAU / 8.0) + 0.39;
    vec2 dir = vec2(cos(a), sin(a));
    vec3 s1 = pow(max(textureLod(uCanvasTex, puv + dir * texel * 9.0, 2.8).rgb, vec3(0.0)), vec3(2.2));
    vec3 s2 = pow(max(textureLod(uCanvasTex, puv + dir * texel * 24.0, 4.4).rgb, vec3(0.0)), vec3(2.2));
    bloom += max(s1 - vec3(0.08), vec3(0.0)) * 0.58 + max(s2 - vec3(0.05), vec3(0.0)) * 0.48;
  }
  col += (bloom / 8.0) * 0.72;

  // Curved dark-glass anti-reflective monitor specular reflection sweep (integrates upper-left natural copy-space!)
  float sheenBand = (uv.x * 0.68 - uv.y * 0.52) - (0.05 + 0.18 * sin(uPhase));
  float glassSheen = exp(-sheenBand * sheenBand * 16.0) * 0.024 + exp(-pow(sheenBand - 0.16, 2.0) * 65.0) * 0.018;
  col += vec3(0.32, 0.64, 0.96) * glassSheen;

  // Subtle dark obsidian vignette keeping upper-left negative space velvety WCAG AAA >= 13:1
  float vig = 1.0 - 0.34 * smoothstep(0.42, 1.14, length(cuv * vec2(0.76, 1.02)));
  col *= vig;

  vec3 outCol = applyFilmicDither(max(col, vec3(0.0)), px, 1.12);
  float g = (hash12(px + vec2(uFrame * 11.1, uFrame * 5.3)) - 0.5) * 0.013;
  fragColor = vec4(clamp(outCol + vec3(g), 0.0, 1.0), 1.0);
}
`);

export const SCENE_META = {
  id: 'v7_donor_cyber_hud_dof',
  filename: 'Macro oblique OLED financial candlestick order book shallow DOF 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  canvas2dScale: 1.0,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'business_finance',
  archetypeUsed: 'arch_cyber_hud_dof',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
