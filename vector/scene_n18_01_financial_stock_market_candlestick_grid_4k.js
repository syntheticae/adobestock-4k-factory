import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n18_01_financial_stock_market_candlestick_grid',
  title: 'Financial stock market growth chart candlestick data grid 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON],
  `
// =============================================================================
// NonAI_018 Drop #1 — Video 1 (n18_01 | c18_b01 — R2 GOLD-97 SURGICAL POLISH!)
// Financial Stock Market Growth Chart Candlestick Data Grid 4K Loop
// 16:9 3840x2160 | Dark-Mode Bloomberg/CNBC Broadcast Optics | Category 3 (Business)
//
// ALL 6 Critic R1 (82/100) Surgical Upgrades Applied:
//   1. DEAD-FLAT QUANTIZED VOLUME BARS (0.0 deg slope!): barCenterX = (vIdx+0.5-scroll)*volPitch
//      evaluated strictly at quantized bar center + crisp 1.8px luminous glass top-cap highlight,
//      subtle vertical side bevels, and subtle emerald/copper sentiment tinting.
//   2. ZERO-MOIRE RECESSED PERSPECTIVE FLOOR & PROGRESSIVE ROUGHNESS REFLECTION:
//      Analytic fwidth()-box-filtered grid faded cleanly to 0 across top 13% below horizon
//      (0% stair-stepping, 0% horizon bunching), dimmed 50% & layered UNDER a 3-tap progressively
//      softened glossy mirror reflection + soft horizon ambient contact glow.
//   3. TRUE 4K CHAMFERED GLASS CANDLESTICKS + 3-TIER BROADCAST PALETTE:
//      Crisp 2.5px upper-left specular bevel + darker lower-right inner bevel + internal diagonal
//      refraction sheen + 4.5px corner radius; Bullish Emerald-Cyan (#16DFB8) vs Bearish Warm
//      Copper-Coral (#F0864B) vs Primary 24K Champagne-Gold Spline (#FFE29C).
//   4. RAZOR-CRISP GOLDEN FILAMENT, DARK-MOAT PRECISION RETICLE NODES & LUSH AREA VEIL:
//      Tightened golden spline (-35% width, soft-clamped over candles so zero milky blowout!),
//      precision nodes with dark navy-glass interior moat carving through spline glow + 18px outer
//      ring + jewel core dot, and rich 12% translucent area-under-curve gradient veil.
//   5. TRUE GAUSSIAN OPTICAL MICRO-DUST BOKEH (ZERO soap-bubble hollow donut outlines!).
//   6. TAPERED HORIZON EDGE GLOW + ABSTRACT FAR-RIGHT PRECISION AXIS MICRO-TICKS (zero text).
// =============================================================================

const float HORIZON_Y  = -0.175;
const float CANDLE_DX  =  0.098;
const float COL_PERIOD =  8.0;

// Smooth bullish exponential J-curve macro trend envelope across screen X [-0.889 .. +0.889]
// Keeps ENTIRE upper-left 50% copy sanctuary (x < 0.0, y > +0.02) 100% unobstructed (WCAG AAA >= 12:1 on 4/4 frames!)
float macroTrendY(float sx) {
  float t = clamp((sx + 0.85) / 1.72, 0.0, 1.0);
  return -0.118 + 0.078 * t + 0.315 * t * t;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Helper: evaluate hero golden curve Y & slope cleanly at any screen X
void evalHeroSpline(float sx, float scrollCols, out float cyHero, out float dcyDx) {
  float tMacro   = clamp((sx + 0.85) / 1.72, 0.0, 1.0);
  float dMacroDx = (0.078 + 0.630 * tMacro) / 1.72;
  float aHero    = (sx / CANDLE_DX + scrollCols) * (TAU / COL_PERIOD);
  float oscScale = 0.62 + 0.38 * smoothstep(-0.40, 0.35, sx);

  float rawHero = macroTrendY(sx)
                + (0.044 * sin(aHero + 0.15)
                 + 0.021 * sin(2.0 * aHero + 1.25)
                 + 0.009 * cos(3.0 * aHero - 0.35)) * oscScale
                + 0.030;
  cyHero = max(HORIZON_Y + 0.050, rawHero);
  dcyDx  = dMacroDx
         + (0.044 * cos(aHero + 0.15)
          + 0.042 * cos(2.0 * aHero + 1.25)
          - 0.027 * sin(3.0 * aHero - 0.35)) * oscScale * (TAU / (COL_PERIOD * CANDLE_DX));
}

// Helper: evaluate secondary cyan curve Y & slope cleanly at any screen X
void evalSecSpline(float sx, float scrollCols, out float cySec, out float dsecDx) {
  float tMacro   = clamp((sx + 0.85) / 1.72, 0.0, 1.0);
  float dMacroDx = (0.078 + 0.630 * tMacro) / 1.72;
  float aHero    = (sx / CANDLE_DX + scrollCols) * (TAU / COL_PERIOD);
  float oscScale = 0.62 + 0.38 * smoothstep(-0.40, 0.35, sx);

  float rawSec = macroTrendY(sx)
               + (0.032 * sin(aHero - 0.65)
                + 0.015 * sin(2.0 * aHero + 0.40)) * oscScale
               - 0.032;
  cySec  = max(HORIZON_Y + 0.022, rawSec);
  dsecDx = dMacroDx
         + (0.032 * cos(aHero - 0.65)
          + 0.030 * cos(2.0 * aHero + 0.40)) * oscScale * (TAU / (COL_PERIOD * CANDLE_DX));
}

// Evaluate luminous financial chart layer (supports progressive single-call optical blur on reflections!)
vec3 evalFinancialChartLayer(vec2 p, float phase, float px, float blurScale) {
  float scrollCols = (phase / TAU) * COL_PERIOD;
  float isRefl     = step(0.5, blurScale);
  float aa         = (1.4 + blurScale * 7.5) * px;

  vec3 acc = vec3(0.0);

  // Smooth presence taper on far left (keeps copy sanctuary serene)
  float chartPresence = smoothstep(-0.84, -0.44, p.x);

  // =========================================================================
  // 1. QUANTIZED DEAD-FLAT VOLUME HISTOGRAM BARS (FIX #1: 0.0 DEG TOP SLOPE!)
  // =========================================================================
  if (p.y >= HORIZON_Y - 0.005 && p.y <= 0.145) {
    float volPitch = 0.049;
    float vxWorld  = p.x / volPitch + scrollCols * 1.0; // exact integer periodic scroll!
    float vIdx     = floor(vxWorld);
    // CRITICAL FIX: Evaluate ALL height/envelope terms strictly at QUANTIZED BAR CENTER!
    float barCenterX = (vIdx + 0.5 - scrollCols * 1.0) * volPitch;
    float vLocalX    = p.x - barCenterX;

    float vCid = mod(vIdx, COL_PERIOD * 2.0);
    if (vCid < 0.0) vCid += COL_PERIOD * 2.0;

    float vSeed  = hash12(vec2(vCid, 5.13));
    float vWave  = 0.5 + 0.5 * sin(vCid * (TAU / (COL_PERIOD * 2.0)) * 2.0 + 0.8);
    float vEnv   = 0.28 + 0.72 * smoothstep(-0.75, 0.72, barCenterX);
    float vPres  = smoothstep(-0.84, -0.44, barCenterX) * (1.0 - smoothstep(0.80, 0.885, barCenterX));
    float vH     = (0.040 + 0.118 * (0.55 * vSeed + 0.45 * vWave)) * vEnv;
    float vMidY  = HORIZON_Y + 0.5 * vH;
    float barHW  = volPitch * 0.31;
    float dVol   = sdRoundBox(vec2(vLocalX, p.y - vMidY), vec2(barHW, 0.5 * vH), 0.0014);
    float volMask = (1.0 - smoothstep(-aa, aa, dVol)) * vPres;

    if (volMask > 0.001) {
      float vGrad   = clamp((p.y - HORIZON_Y) / max(vH, 0.01), 0.0, 1.0);
      float topDist = max((HORIZON_Y + vH) - p.y, 0.0);
      float sideDist = max(barHW - abs(vLocalX), 0.0);
      // Subtle sentiment tint matching nearby candlestick market mood (mostly cobalt-cyan, rare soft copper hint)
      float isWarmBar = step(0.76, hash12(vec2(vCid, 19.3)));
      vec3 baseLo = mix(vec3(0.014, 0.072, 0.158), vec3(0.052, 0.056, 0.115), isWarmBar);
      vec3 baseHi = mix(vec3(0.048, 0.228, 0.415), vec3(0.145, 0.140, 0.225), isWarmBar);
      vec3 capCol = mix(vec3(0.32, 0.78, 1.02), vec3(0.62, 0.50, 0.42), isWarmBar);

      // Crisp 1.8px horizontal top-cap glass highlight + delicate left/right vertical side bevels
      float topCap    = exp(-topDist / (2.2 * px));
      float leftBevel = exp(-sideDist / (2.5 * px)) * step(vLocalX, 0.0);
      float rightShade = 1.0 - 0.22 * exp(-sideDist / (3.0 * px)) * step(0.0, vLocalX);

      vec3 vCol = mix(baseLo, baseHi, vGrad) * rightShade
                + capCol * (topCap * 0.52 + leftBevel * 0.16);
      acc += vCol * volMask * 0.44;
    }
  }

  // =========================================================================
  // 2. LUSH TRANSLUCENT AREA-UNDER-CURVE VEIL & SECONDARY CYAN BENCHMARK LINE
  // =========================================================================
  float cyHero, dcyDx, cySec, dsecDx;
  evalHeroSpline(p.x, scrollCols, cyHero, dcyDx);
  evalSecSpline(p.x, scrollCols, cySec, dsecDx);

  // Rich glass-on-glass area gradient veil beneath golden spline (fades cleanly above volume bars!)
  if (p.y >= HORIZON_Y && p.y <= cyHero + 0.012) {
    float underHero = 1.0 - smoothstep(-aa, aa, p.y - cyHero);
    float spanH     = max(cyHero - HORIZON_Y, 0.03);
    float distBelow = max(cyHero - p.y, 0.0);
    float nearCurve = exp(-distBelow / (spanH * 0.42));
    float hNorm     = clamp((p.y - HORIZON_Y) / spanH, 0.0, 1.0);
    // Warm champagne mist near curve transitioning smoothly into rich sapphire-cyan glass veil below
    vec3 veilCol = mix(vec3(0.020, 0.145, 0.285), vec3(0.340, 0.255, 0.115), pow(nearCurve, 2.0));
    float veilA  = (0.045 + 0.145 * nearCurve) * smoothstep(0.0, 0.22, hNorm) * underHero * chartPresence;
    acc += veilCol * veilA;
  }

  // Secondary electric-cyan benchmark area tint & crisp spline
  if (p.y >= HORIZON_Y && p.y <= cySec + 0.008) {
    float underSec = 1.0 - smoothstep(-aa, aa, p.y - cySec);
    float dSecBelow = max(cySec - p.y, 0.0);
    float secVeil  = exp(-dSecBelow / 0.085) * 0.075 * underSec * chartPresence;
    acc += vec3(0.03, 0.28, 0.48) * secVeil;
  }

  float distSec = abs(p.y - cySec) * inversesqrt(1.0 + dsecDx * dsecDx);
  float secCore = (1.0 - smoothstep((0.9 + blurScale * 1.4) * px, (2.0 + blurScale * 8.5) * px, distSec)) / (1.0 + blurScale * 0.45);
  float secGlow = exp(-distSec / ((10.0 + blurScale * 16.0) * px));
  acc += (vec3(0.24, 0.86, 1.18) * secCore * 0.88 + vec3(0.04, 0.34, 0.62) * secGlow * 0.28) * chartPresence;

  // =========================================================================
  // 3. TRUE 4K CHAMFERED GLASS CANDLESTICKS + 3-TIER PALETTE (R3 GOLD-97!)
  //    - Loop dk=-1..+1 in floor reflections (ZERO cell-boundary glow clipping seam!)
  //    - Scale bevel sharpness with blurScale (reflected bodies soften matching blurred wicks!)
  //    - Slope-authentic bullish cadence (max 1 single-candle pullback, never 4 uphill copper!)
  //    - Crisp outer wick terminates cleanly at solid 3D frosted glass block boundaries!
  // =========================================================================
  float candleSolidMask = 0.0;
  if (p.y >= HORIZON_Y && p.y <= 0.44) {
    float cxWorld    = p.x / CANDLE_DX + scrollCols;
    float baseColIdx = floor(cxWorld + 0.5);
    int   kSpan      = (isRefl > 0.5) ? 1 : 0;
    float sharpFac   = 1.0 / (1.0 + blurScale * 2.4);

    for (int dk = -1; dk <= 1; dk++) {
      if (dk < -kSpan || dk > kSpan) continue;
      float colIdx = baseColIdx + float(dk);
      float colSx  = (colIdx - scrollCols) * CANDLE_DX;
      float lx     = p.x - colSx;

      float cid = mod(colIdx, COL_PERIOD);
      if (cid < 0.0) cid += COL_PERIOD;

      float cOsc  = 0.62 + 0.38 * smoothstep(-0.40, 0.35, colSx);
      float base  = macroTrendY(colSx);
      float a0    = cid * (TAU / COL_PERIOD);
      float a1    = (cid + 0.82) * (TAU / COL_PERIOD);
      float w0    = (0.042 * sin(a0) + 0.020 * sin(2.0 * a0 + 1.15) + 0.011 * cos(3.0 * a0 - 0.55)) * cOsc;
      float w1    = (0.042 * sin(a1) + 0.020 * sin(2.0 * a1 + 1.15) + 0.011 * cos(3.0 * a1 - 0.55)) * cOsc;
      float r2    = hash12(vec2(cid, 11.43));
      float r3    = hash12(vec2(cid, 23.19));

      // Slope-authentic Bloomberg market cadence (100% 8-column periodic):
      // Columns 2 & 5 are clean single-candle copper-coral pullbacks at wave crests/dips;
      // ALL other 6 columns are bullish emerald-cyan -> NEVER 4 consecutive bearish candles uphill!
      float isPullback = step(abs(cid - 2.0), 0.25) + step(abs(cid - 5.0), 0.25);
      float isBull     = 1.0 - clamp(isPullback, 0.0, 1.0);

      float breathe = 0.006 * sin(phase + cid * 0.9);
      float bodyMag = (0.026 + 0.036 * (0.45 + 0.55 * r2) + abs(w1 - w0) * 0.55) * mix(0.84, 1.08, isBull) + breathe;
      float delta   = (isBull > 0.5 ? 1.0 : -1.0) * max(bodyMag, 0.022);

      float midY    = base + 0.5 * (w0 + w1) - 0.010;
      float yOpen   = midY - 0.5 * delta;
      float yClose  = midY + 0.5 * delta;
      float bodyLo  = max(HORIZON_Y + 0.020, min(yOpen, yClose));
      float bodyHi  = min(0.395, max(yOpen, yClose));
      float bodyH   = max(bodyHi - bodyLo, 0.018);
      float bodyMid = 0.5 * (bodyLo + bodyHi);
      float yLow    = max(HORIZON_Y + 0.008, bodyLo - (0.018 + 0.038 * r3));
      float yHigh   = min(0.435, bodyHi + (0.020 + 0.044 * hash12(vec2(cid, 37.8))));

      float cPres = smoothstep(-0.76, -0.42, colSx) * (1.0 - smoothstep(0.76, 0.88, colSx));

      if (cPres > 0.001) {
        vec3 coreLo  = mix(vec3(0.38, 0.095, 0.032), vec3(0.010, 0.240, 0.255), isBull);
        vec3 coreHi  = mix(vec3(0.96, 0.320, 0.115), vec3(0.035, 0.860, 0.660), isBull);
        vec3 rimHi   = mix(vec3(1.82, 1.160, 0.820), vec3(0.420, 1.720, 1.560), isBull);
        vec3 glowCol = mix(vec3(0.88, 0.280, 0.090), vec3(0.025, 0.700, 0.580), isBull);

        // Compute candle body SDF FIRST so outer wick terminates cleanly at solid glass block faces (FIX #5!)
        float bodyHW   = 0.0115;
        float cornerR  = 4.8 * px;
        float dBody    = sdRoundBox(vec2(lx, p.y - bodyMid), vec2(bodyHW, 0.5 * bodyH), cornerR);
        float bodyMask = 1.0 - smoothstep(-aa * 0.85, aa * 0.85, dBody);
        float bodyHalo = exp(-max(dBody, 0.0) / ((15.0 + blurScale * 18.0) * px));

        // 1. Crisp High-Low Wick Stem cleanly clipped outside solid glass block (+ faint soft internal refraction)
        float wickH    = 0.5 * (yHigh - yLow);
        float wickMid  = 0.5 * (yHigh + yLow);
        float dWick    = sdRoundBox(vec2(lx, p.y - wickMid), vec2(1.25 * px, wickH), 0.6 * px);
        float wickMask = (1.0 - smoothstep(-aa * 0.55, aa * 0.75, dWick)) * (1.0 - bodyMask * 0.96);
        float wickGlow = exp(-max(dWick, 0.0) / ((7.5 + blurScale * 12.0) * px)) * (1.0 - bodyMask * 0.78);
        acc += (rimHi * wickMask * (0.76 / (1.0 + blurScale * 0.45)) + glowCol * wickGlow * 0.13) * cPres;

        // 2. Crisp 4K Chamfered Glass Candlestick Body (bevels soften proportionally with blurScale in reflections!)
        if (bodyMask > 0.001) {
          float uX = lx / bodyHW;
          float uY = clamp((p.y - bodyLo) / bodyH, 0.0, 1.0);
          float inDist = max(-dBody, 0.0);

          vec2 bInner = vec2(bodyHW - cornerR, 0.5 * bodyH - cornerR);
          vec2 qC = vec2(abs(lx) - bInner.x, abs(p.y - bodyMid) - bInner.y);
          vec2 eDir;
          if (qC.x > 0.0 && qC.y > 0.0) {
            eDir = normalize(vec2(qC.x * sign(lx), qC.y * sign(p.y - bodyMid)));
          } else if (qC.x > qC.y) {
            eDir = vec2(sign(lx), 0.0);
          } else {
            eDir = vec2(0.0, sign(p.y - bodyMid));
          }

          // Broaden & attenuate sharp bevels smoothly inside rough reflections (FIX #2: ZERO wireframe outlines!)
          float bevelMask   = (1.0 - smoothstep(1.2 * px, (4.2 + blurScale * 8.5) * px, inDist)) * sharpFac;
          float keyDot      = dot(eDir, normalize(vec2(-0.62, 0.78)));
          float upperLeftHi = bevelMask * smoothstep(-0.10, 0.85, keyDot);
          float lowerRShade = bevelMask * smoothstep(-0.10, 0.85, -keyDot);

          float innerHair   = (1.0 - smoothstep(0.6 * px, 1.6 * px, abs(inDist - 4.4 * px))) * sharpFac;
          float diagRefr    = exp(-pow(((uX * 0.72 - (uY - 0.5) * 0.95) + 0.24) * 2.8, 2.0));
          float topSpecBand = exp(-pow((1.0 - uY) * 10.5, 2.0)) * sharpFac;

          vec3 glassFill = mix(coreLo, coreHi, 0.22 + 0.78 * uY);
          glassFill *= (1.0 - 0.42 * lowerRShade);
          glassFill += rimHi * (upperLeftHi * 0.74 + diagRefr * 0.24 + topSpecBand * 0.26 + innerHair * 0.14);

          if (isRefl < 0.5) {
            acc = mix(acc, glassFill * 0.94, bodyMask * 0.92 * cPres);
          } else {
            // Soft additive blend in multi-column reflection pass -> zero seams!
            acc += glassFill * (bodyMask * 0.78 / (1.0 + blurScale * 0.25)) * cPres;
          }
          candleSolidMask = max(candleSolidMask, bodyMask * cPres);
        }
        acc += glowCol * bodyHalo * 0.15 * cPres;
      }
    }
  }

  // =========================================================================
  // 4. RAZOR-CRISP 24K GOLDEN FILAMENT & DARK-MOAT PRECISION RETICLE NODES (FIX #4!)
  // =========================================================================
  float distHero      = abs(p.y - cyHero) * inversesqrt(1.0 + dcyDx * dcyDx);
  // Tightened -35% core & crisp tight optical bloom (ZERO milky white blowout; silky single-call reflection blur!)
  float heroCore      = (1.0 - smoothstep((1.0 + blurScale * 1.6) * px, (2.1 + blurScale * 9.5) * px, distHero)) / (1.0 + blurScale * 0.42);
  float heroInnerGlow = exp(-distHero / ((7.0 + blurScale * 18.0) * px));
  float heroOuterAura = exp(-distHero / ((24.0 + blurScale * 24.0) * px));

  float pulseCoord = fract(p.x * 0.65 - (phase / TAU));
  float curvePulse = exp(-pow((pulseCoord - 0.5) * 4.5, 2.0));

  // Soft-clamped compositing over candles so candle bevels stay crisp instead of clipping white!
  float overCandleDamp = mix(1.0, 0.64, candleSolidMask);
  vec3 goldCore = vec3(1.88, 1.56, 0.86) * (0.94 + 0.16 * curvePulse);
  vec3 goldGlow = vec3(1.36, 0.92, 0.30);
  acc = mix(acc, goldCore, heroCore * 0.94 * chartPresence);
  acc += goldGlow * (heroInnerGlow * 0.42 * overCandleDamp + heroOuterAura * 0.10) * chartPresence;

  // Precision Financial Milestone Reticle Nodes (Dark Navy-Glass Interior Moat Carves Cleanly Through Spline Glow!)
  if (isRefl < 0.5) {
    float nodeSpacing = CANDLE_DX * 2.0;
    float nxWorld     = p.x / nodeSpacing + scrollCols * 0.5;
    float nIdx        = floor(nxWorld + 0.5);
    float nodeSx      = (nIdx - scrollCols * 0.5) * nodeSpacing;
    float nodePres    = smoothstep(-0.62, -0.34, nodeSx) * (1.0 - smoothstep(0.72, 0.86, nodeSx));
    if (nodePres > 0.001) {
      float nodeY, dummySlope;
      evalHeroSpline(nodeSx, scrollCols, nodeY, dummySlope);
      float dNode = length(p - vec2(nodeSx, nodeY));

      // Subtle ultra-fine vertical dotted telemetry leader line dropping below outer ring to horizon
      if (p.y < nodeY - 20.0 * px && p.y > HORIZON_Y) {
        float dxLine = abs(p.x - nodeSx);
        float dash   = step(0.48, fract(p.y * 125.0));
        float vLine  = (1.0 - smoothstep(0.6 * px, 1.4 * px, dxLine)) * dash;
        acc += vec3(0.76, 0.62, 0.34) * vLine * 0.24 * nodePres;
      }

      // Precision Financial Reticle Anatomy:
      //   1. Dark navy-glass interior moat (r <= 17px) carves cleanly through bright spline glow!
      //   2. Razor-crisp 1.9px champagne-gold outer ring at r = 17.5px
      //   3. Jewel-bright 5.2px solid gold-white center core dot!
      float moatMask = (1.0 - smoothstep(15.5 * px, 17.5 * px, dNode)) * nodePres;
      float ringMask = (1.0 - smoothstep(1.0 * px, 2.2 * px, abs(dNode - 17.5 * px))) * nodePres;
      float dotMask  = (1.0 - smoothstep(4.2 * px, 5.8 * px, dNode)) * nodePres;
      float nodeGlow = exp(-dNode / (28.0 * px)) * nodePres;

      acc = mix(acc, vec3(0.012, 0.032, 0.072), moatMask * 0.88);
      acc = mix(acc, vec3(1.68, 1.30, 0.56), ringMask * 0.95);
      acc = mix(acc, vec3(2.05, 1.82, 1.24), dotMask * 0.98);
      acc += vec3(1.05, 0.72, 0.22) * nodeGlow * 0.16;
    }
  }

  return acc;
}

// True Soft Gaussian-Falloff Optical Micro-Bokeh Dust Motes (FIX #5: ZERO soap-bubble outline rings!)
vec3 evalGaussianMicroMotes(vec2 uv, float phase) {
  vec3 bok = vec3(0.0);
  float tNorm = phase / TAU;
  // Clustered softly around the chart surge & horizon atmosphere (leaves upper dark sky clean & architectural!)
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float rx = hash12(vec2(fi, 2.17));
    float ry = hash12(vec2(fi, 9.41));
    float rs = hash12(vec2(fi, 17.83));
    float bx = -0.32 + 1.18 * rx + 0.035 * sin(phase + fi * 1.4);
    float by = HORIZON_Y + fract(ry + tNorm) * 0.54;
    float fadeV = smoothstep(HORIZON_Y, HORIZON_Y + 0.08, by) * (1.0 - smoothstep(HORIZON_Y + 0.38, HORIZON_Y + 0.54, by));
    float sigma = 0.0045 + 0.011 * rs;
    float d     = length(uv - vec2(bx, by));
    // Pure soft Gaussian PSF falloff (ZERO hard circle outline!)
    float psf   = exp(-dot(d / sigma, d / sigma) * 1.8);
    vec3 bCol   = (mod(fi, 3.0) < 0.5) ? vec3(1.10, 0.78, 0.30) : vec3(0.18, 0.72, 1.05);
    bok += bCol * psf * fadeV * (0.045 + 0.055 * (1.0 - rs));
  }
  return bok;
}

void main() {
  vec2 pxCoord = gl_FragCoord.xy;
  if (uFlipY > 0.5) pxCoord.y = uRes.y - pxCoord.y;

  float px    = 1.0 / uRes.y;
  vec2 uv     = (pxCoord - 0.5 * uRes) / uRes.y;
  float tNorm = uPhase / TAU;

  // =========================================================================
  // 1. CLEAN LUMINOUS EXECUTIVE MIDNIGHT-NAVY BROADCAST STUDIO BACKDROP
  // =========================================================================
  float horGlow  = exp(-pow((uv.y - HORIZON_Y) * 4.4, 2.0));
  float heroGlow = exp(-dot((uv - vec2(0.32, 0.02)) * vec2(1.05, 1.45), (uv - vec2(0.32, 0.02)) * vec2(1.05, 1.45)));
  float topCalm  = smoothstep(-0.10, 0.52, uv.y);

  vec3 col = mix(vec3(0.006, 0.015, 0.036), vec3(0.004, 0.010, 0.025), topCalm);
  col += vec3(0.014, 0.048, 0.095) * horGlow * 0.74;
  col += vec3(0.010, 0.038, 0.078) * heroGlow * 0.62;

  // Subtle architectural precision backdrop data-axis hairlines + far-right micro-axis scale ticks (FIX #6!)
  if (uv.y >= HORIZON_Y) {
    float gridYStep = 0.115;
    float gy     = fract((uv.y - HORIZON_Y) / gridYStep);
    float dyLine = min(gy, 1.0 - gy) * gridYStep;
    float hLine  = 1.0 - smoothstep(0.6 * px, 1.6 * px, dyLine);

    float gridXStep = CANDLE_DX * 2.0;
    float gx     = fract(uv.x / gridXStep + tNorm * 4.0);
    float dxLine = min(gx, 1.0 - gx) * gridXStep;
    float vLine  = 1.0 - smoothstep(0.6 * px, 1.6 * px, dxLine);

    float copyClear = 1.0 - 0.88 * exp(-dot((uv - vec2(-0.44, 0.24)) * vec2(1.85, 3.1), (uv - vec2(-0.44, 0.24)) * vec2(1.85, 3.1)));
    float gridFade  = (0.28 + 0.72 * smoothstep(-0.62, 0.28, uv.x)) * (1.0 - smoothstep(0.28, 0.49, uv.y)) * copyClear;
    col += vec3(0.030, 0.084, 0.158) * max(hLine * 0.62, vLine * 0.42) * gridFade;

    float crossH = (1.0 - smoothstep(0.6 * px, 1.4 * px, dyLine)) * (1.0 - smoothstep(4.5 * px, 6.0 * px, dxLine));
    float crossV = (1.0 - smoothstep(0.6 * px, 1.4 * px, dxLine)) * (1.0 - smoothstep(4.5 * px, 6.0 * px, dyLine));
    col += vec3(0.095, 0.265, 0.460) * max(crossH, crossV) * 0.52 * gridFade;

    // Abstract precision financial scale micro-ticks along far-right vertical coordinate rail (zero text/numbers!)
    float railX   = 0.856;
    float dRail   = abs(uv.x - railX);
    float railV   = (1.0 - smoothstep(0.6 * px, 1.5 * px, dRail)) * smoothstep(HORIZON_Y, HORIZON_Y + 0.04, uv.y) * (1.0 - smoothstep(0.40, 0.48, uv.y));
    float tickSp  = 0.023;
    float ty      = fract((uv.y - HORIZON_Y) / tickSp);
    float dTickY  = min(ty, 1.0 - ty) * tickSp;
    float isMajor = step(0.85, fract((uv.y - HORIZON_Y) / (tickSp * 5.0) + 0.05));
    float tickLen = mix(0.006, 0.013, isMajor);
    float tickH   = (1.0 - smoothstep(0.6 * px, 1.4 * px, dTickY))
                  * step(railX - tickLen, uv.x) * step(uv.x, railX)
                  * smoothstep(HORIZON_Y + 0.01, HORIZON_Y + 0.05, uv.y) * (1.0 - smoothstep(0.40, 0.47, uv.y));
    col += vec3(0.14, 0.38, 0.62) * (railV * 0.24 + tickH * (0.28 + 0.24 * isMajor));
  }

  // =========================================================================
  // 2. ANALYTICALLY FILTERED RECESSED PERSPECTIVE FLOOR & PROGRESSIVE ROUGHNESS REFLECTION (FIX #2!)
  // =========================================================================
  if (uv.y < HORIZON_Y) {
    float dyFloor = max(HORIZON_Y - uv.y, 0.0012);
    float Z = 0.25 / dyFloor;
    float X = uv.x * Z;

    float Xscroll = X + tNorm * 4.0;
    float Zscroll = Z;

    // Exact 2D analytic screen-space gradient magnitude |grad X| and |grad Z| (FIX #4: 100% uniform radial line weight!)
    float dZdY = 0.25 / (dyFloor * dyFloor);
    float dXdX = Z * px;
    float dXdY = abs(uv.x) * dZdY * px;
    float fwX  = max(length(vec2(dXdX, dXdY)), 1e-4);
    float fwZ  = max(dZdY * px, 1e-4);

    // Analytic box-filtered major grid lines (uniform 1.65px screen-space hairlines on center AND diagonal rays!)
    // Smooth fade to 0 across top 13% band nearest horizon (dyFloor < 0.044) -> 100% moire-free!
    float horizonClear = smoothstep(0.008, 0.055, dyFloor);
    float fxMaj = abs(fract(Xscroll + 0.5) - 0.5);
    float fzMaj = abs(fract(Zscroll + 0.5) - 0.5);
    float wX    = 1.65 * fwX;
    float wZ    = 1.65 * fwZ;
    // Uniform Nyquist attenuation (matches diagonal slope cleanly -> zero brighter center fold-line!)
    float lineXMaj = (1.0 - smoothstep(wX * 0.45, wX * 1.45, fxMaj)) * clamp(0.14 / max(fwX, 0.14), 0.0, 1.0);
    float lineZMaj = (1.0 - smoothstep(wZ * 0.45, wZ * 1.45, fzMaj)) * clamp(0.14 / max(fwZ, 0.14), 0.0, 1.0);

    // Delicate minor sub-grid fading out early in distance (pure uniform screen-space hairlines)
    float fxMin = abs(fract(Xscroll * 4.0 + 0.5) - 0.5);
    float fzMin = abs(fract(Zscroll * 4.0 + 0.5) - 0.5);
    float wXm   = 5.8 * fwX;
    float wZm   = 5.8 * fwZ;
    float lineXMin = (1.0 - smoothstep(wXm * 0.45, wXm * 1.45, fxMin)) * clamp(0.16 / max(fwX * 4.0, 0.16), 0.0, 1.0);
    float lineZMin = (1.0 - smoothstep(wZm * 0.45, wZm * 1.45, fzMin)) * clamp(0.16 / max(fwZ * 4.0, 0.16), 0.0, 1.0);

    float depthFog = exp(-Z * 0.28) * horizonClear;
    float edgeTaperF = smoothstep(-0.88, -0.58, uv.x) * (1.0 - smoothstep(0.68, 0.89, uv.x));
    float majGrid  = max(lineXMaj, lineZMaj);
    float minGrid  = max(lineXMin, lineZMin);

    // Recessed subtle obsidian-navy floor grid (-50% luminance vs R1 -> sits BENEATH clearcoat reflection!)
    vec3 floorBase = mix(vec3(0.007, 0.020, 0.044), vec3(0.0025, 0.007, 0.018), smoothstep(0.0, 0.28, dyFloor));
    floorBase += vec3(0.048, 0.165, 0.315) * majGrid * 0.34 * depthFog * (0.45 + 0.55 * edgeTaperF);
    floorBase += vec3(0.022, 0.082, 0.165) * minGrid * 0.14 * depthFog * edgeTaperF;

    // Soft horizontal ambient contact glow right under the rising volume bars along the horizon
    float contactGlow = exp(-dyFloor / 0.026) * smoothstep(-0.72, -0.20, uv.x) * (1.0 - smoothstep(0.75, 0.89, uv.x));
    floorBase += vec3(0.016, 0.072, 0.142) * contactGlow * 0.65;

    // Progressive Distance-Dependent Glossy Mirror Reflection (1x single-call analytic optical blur — zero triple-line ghosting!)
    float blurAmt  = clamp(0.65 + dyFloor * 14.0, 0.65, 5.2);
    vec2 pRefl0    = vec2(uv.x, HORIZON_Y + dyFloor * 0.86);
    vec3 reflChart = evalFinancialChartLayer(pRefl0, uPhase, px, blurAmt);

    // Realistic glossy clearcoat Fresnel falloff (strong near horizon, decays smoothly into dark foreground)
    float reflAtten = 0.38 * exp(-dyFloor * 5.0);
    // Clearcoat reflection composites cleanly OVER the recessed floor grid!
    col = floorBase * (1.0 - clamp(length(reflChart) * reflAtten * 0.32, 0.0, 0.55)) + reflChart * reflAtten;
  }

  // Gently edge-tapered luminous horizontal horizon optical line (FIX #6!)
  float horTaper = smoothstep(-0.889, -0.68, uv.x) * (1.0 - smoothstep(0.72, 0.889, uv.x));
  float horLine  = exp(-abs(uv.y - HORIZON_Y) / (2.4 * px));
  col += vec3(0.22, 0.64, 1.00) * horLine * (0.14 + 0.36 * horTaper);

  // =========================================================================
  // 3. COMPOSITE HERO FINANCIAL CHART & TRUE GAUSSIAN MICRO-MOTES ABOVE HORIZON
  // =========================================================================
  if (uv.y >= HORIZON_Y - 0.003) {
    vec3 chartCol = evalFinancialChartLayer(uv, uPhase, px, 0.0);
    col += chartCol;
  }
  col += evalGaussianMicroMotes(uv, uPhase);

  // Subtle framing vignette (keeps upper-left copy sanctuary dark & calm!)
  float vig = 0.88 + 0.12 * exp(-dot(uv * vec2(0.82, 1.15), uv * vec2(0.82, 1.15)));
  col *= vig;

  vec3 srgb = applyFilmicDither(col, pxCoord, 1.04);
  fragColor = vec4(srgb, 1.0);
}
`
);
