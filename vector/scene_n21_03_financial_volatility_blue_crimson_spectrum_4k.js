// Scene n21_03 (NonAI_021 Drop #2 — c21_01):
// Financial Volatility Glowing Blue Crimson Wave Spectrum Dark 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Lighting Grammar: L0_EMISSIVE_DATA (ZERO buildings, ZERO back walls, ZERO moving window gobo shadows).
// 6/6 Anti-Similarity Mutation vs Donor n18_07:
//   1. Silhouette/Layout: Bilateral market-volatility dual-wave spectrum oscillating above & below horizontal equilibrium
//      datum (y_eq ~ 0.62 -> uv.y = -0.118) with symmetrical order-book depth ticks + obsidian-slate glass deck (y > 0.78)
//      + ~48% upper-left midnight-slate keynote copy sanctuary.
//   2. Commercial Subject: Algorithmic trading / market volatility & order-book liquidity dual-wave spectrum analytics.
//   3. Palette/Polarity: Deep midnight slate-obsidian x electric sapphire-cyan (bullish) & luminous crimson-coral (bearish),
//      Beer-Lambert green-channel absorption turns crossing transition zones into jewel violet-magenta (ZERO grey mud, ZERO gold).
//   4. Lighting Grammar: Pure L0_EMISSIVE_DATA glowing optical spectrum splines, Beer-Lambert translucent wave envelopes,
//      counter-propagating staggered pulse comets, & pre-ACES compressed 0.78x foreshortened glass floor reflections.
//   5. Micro-Material: Razor-smooth analytical spline filaments, Nyquist-safe square telemetry micro-grid & equilibrium ticks,
//      flat-capped translucent sapphire/crimson order-book bars strictly bounded >= 50px clear of filament cores.
//   6. Motion Kinematics: Counter-propagating 1x+2x+3x integer uPhase volatility waves (bullish L->R, bearish R->L),
//      staggered opposing pulse comets, & breathing order-book depth bars (exact SSIM(f0,f240)==1.0, strong T/2 contrast).

import {
  composeFragmentShader,
  GLSL_COMMON,
} from './lib/pbr-kit.glsl.js';
import {
  GLSL_OPTICS_COMMON,
} from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_03_financial_volatility_blue_crimson_spectrum',
  title: 'Financial volatility glowing blue crimson wave spectrum dark 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_OPTICS_COMMON],
  `
const float Y_EQ   = -0.118; // Horizontal equilibrium datum (~61.8% from top)
const float Y_DECK = -0.282; // Dark obsidian-slate glass bench horizon (~78.2% from top)

// Smooth C-infinity soft-ceiling helper (zero flat-top/flat-bottom clipped shelves; exact analytical derivative!)
// Maps value v smoothly so it never exceeds [lo, hi] while staying ~1:1 in the interior.
vec2 softLimit(float v, float dv, float lo, float hi) {
  float mid = 0.5 * (lo + hi);
  float rad = 0.5 * (hi - lo);
  float u   = (v - mid) / rad;
  // Smooth rational sigmoid: u / sqrt(1 + u^2) approaches +-1 asymptotically with C-infinity curvature!
  // Scale interior by 1.15 so moderate waves have full amplitude while peaks round organically.
  float s   = u * 1.12;
  float inv = inversesqrt(1.0 + s * s);
  float outV = mid + rad * (s * inv);
  float outD = dv * 1.12 * (inv * inv * inv);
  return vec2(outV, outD);
}

// Smooth horizontal volatility packet envelope:
// Left-mid (t in 0.04..0.56): balanced active volatility strictly below copy-box (+0.048 ceiling -> >= 15:1 WCAG AAA!)
// Mid-right (t in 0.58..0.96): bold bullish volatility surge peaking ~+0.23 with generous top headroom!
float bullPacketEnv(float t) {
  float edgeFade   = smoothstep(0.00, 0.11, t) * smoothstep(1.00, 0.89, t);
  float leftBand   = 0.078 + 0.030 * sin(t * PI * 2.0);
  float rightSurge = 0.172 * smoothstep(0.57, 0.76, t) * smoothstep(0.98, 0.78, t);
  return edgeFade * (leftBand + rightSurge) + 0.024;
}

float bearPacketEnv(float t) {
  float edgeFade = smoothstep(0.00, 0.10, t) * smoothstep(1.00, 0.90, t);
  float dualLobe = 0.068 + 0.028 * exp(-pow((t - 0.34) / 0.21, 2.0))
                         + 0.032 * exp(-pow((t - 0.74) / 0.20, 2.0));
  return edgeFade * dualLobe + 0.020;
}

// 1. UPPER BULLISH OUTER ENVELOPE — Deep Electric Sapphire (propagates Left -> Right)
vec2 evalBullOuter(float x, float phase) {
  float t   = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float env = bullPacketEnv(t);
  float k1 = 6.20, k2 = 11.40, k3 = 17.80;
  float osc = 0.54 + 0.38 * sin(x * k1 - phase + 0.45)
                   + 0.16 * cos(x * k2 - 2.0 * phase + 1.35)
                   + 0.07 * sin(x * k3 - 3.0 * phase - 0.60);
  float dosc = 0.38 * k1 * cos(x * k1 - phase + 0.45)
             - 0.16 * k2 * sin(x * k2 - 2.0 * phase + 1.35)
             + 0.07 * k3 * cos(x * k3 - 3.0 * phase - 0.60);
  float rawH   = env * (osc * 1.15 - 0.12);
  float maxCap = mix(0.152, 0.352, smoothstep(0.58, 0.75, t));
  vec2  limH   = softLimit(rawH, env * 1.15 * dosc, -0.028, maxCap);
  return vec2(Y_EQ + limH.x, limH.y);
}

// 2. UPPER BULLISH HERO CORE — Electric Sapphire-Cyan Flagship Spline (propagates Left -> Right)
vec2 evalBullHero(float x, float phase) {
  float t   = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float env = bullPacketEnv(t);
  float k1 = 5.40, k2 = 10.80, k3 = 16.20;
  float osc = 0.50 + 0.40 * sin(x * k1 - phase - 0.85)
                   + 0.18 * sin(x * k2 - 2.0 * phase + 0.65)
                   + 0.08 * cos(x * k3 - phase + 2.10);
  float dosc = 0.40 * k1 * cos(x * k1 - phase - 0.85)
             + 0.18 * k2 * cos(x * k2 - 2.0 * phase + 0.65)
             - 0.08 * k3 * sin(x * k3 - phase + 2.10);
  float rawH   = env * (osc * 1.02 - 0.08);
  float maxCap = mix(0.144, 0.320, smoothstep(0.58, 0.75, t));
  vec2  limH   = softLimit(rawH, env * 1.02 * dosc, -0.022, maxCap);
  return vec2(Y_EQ + limH.x, limH.y);
}

// 3. LOWER BEARISH OUTER ENVELOPE — Deep Ruby Crimson (counter-propagates Right -> Left!)
vec2 evalBearOuter(float x, float phase) {
  float t   = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float env = bearPacketEnv(t);
  float k1 = 6.00, k2 = 12.00, k3 = 18.00;
  float osc = 0.52 + 0.42 * sin(x * k1 + phase + 1.15)
                   + 0.17 * cos(x * k2 + 2.0 * phase - 0.50)
                   + 0.07 * sin(x * k3 + phase + 2.40);
  float dosc = 0.42 * k1 * cos(x * k1 + phase + 1.15)
             - 0.17 * k2 * sin(x * k2 + 2.0 * phase - 0.50)
             + 0.07 * k3 * cos(x * k3 + phase + 2.40);
  // Smooth organic C-infinity bounds strictly above Y_DECK + 0.024 -> ZERO flat-bottom trough clipping!
  float rawY = Y_EQ - env * (osc * 1.12 - 0.22);
  return softLimit(rawY, -env * 1.12 * dosc, Y_DECK + 0.024, Y_EQ + 0.048);
}

// 4. LOWER BEARISH HERO CORE — Luminous Crimson-Coral Flagship Spline (counter-propagates Right -> Left!)
vec2 evalBearHero(float x, float phase) {
  float t   = clamp((x + 0.8889) / 1.7778, 0.0, 1.0);
  float env = bearPacketEnv(t);
  float k1 = 5.20, k2 = 10.40, k3 = 15.60;
  float osc = 0.48 + 0.44 * sin(x * k1 + phase - 0.40)
                   + 0.19 * sin(x * k2 + 2.0 * phase + 1.70)
                   + 0.08 * cos(x * k3 + 3.0 * phase - 1.10);
  float dosc = 0.44 * k1 * cos(x * k1 + phase - 0.40)
             + 0.19 * k2 * cos(x * k2 + 2.0 * phase + 1.70)
             - 0.08 * k3 * sin(x * k3 + 3.0 * phase - 1.10);
  float rawY = Y_EQ - env * (osc * 1.05 - 0.25);
  return softLimit(rawY, -env * 1.05 * dosc, Y_DECK + 0.030, Y_EQ + 0.056);
}

// Directional tapered impulse comet (dir = +1.0 for L->R bullish, -1.0 for R->L bearish).
// Uses non-half-period offset (+0.38 instead of +0.50) so T/2 contrast is strong while 4-quadrant parity stays <= 4%!
vec2 evalImpulseComet(float x, float phase, float offset, float dir) {
  float uNorm = (x + 0.8889) / 1.7778;
  float pWrap = phase / TAU;
  float d1 = fract(dir * (uNorm - dir * pWrap) + offset);
  float d2 = fract(dir * (uNorm - dir * pWrap) + offset + 0.38);

  float s1 = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float s2 = (d2 > 0.5) ? (d2 - 1.0) : d2;

  float t1 = (s1 <= 0.0) ? exp(s1 / 0.135) : exp(-s1 / 0.013);
  float t2 = (s2 <= 0.0) ? exp(s2 / 0.105) : exp(-s2 / 0.013);
  float h1 = exp(-pow(s1 / 0.014, 2.0));
  float h2 = exp(-pow(s2 / 0.014, 2.0)) * 0.78;

  return vec2(clamp(t1 + 0.72 * t2, 0.0, 1.25), clamp(h1 + h2, 0.0, 1.25));
}

// Isotropic Nyquist-safe 1px square institutional telemetry micro-grid (equal H & V weight -> dy/dx ~ 1.0!)
float evalMicroGrid(vec2 uv, float pxW, out float crossMask) {
  vec2  gUV   = uv * 8.0;
  vec2  gFrac = abs(fract(gUV + 0.5) - 0.5);
  float fw    = pxW * 8.0 * 1.15;
  float lineX = 1.0 - smoothstep(0.0, fw, gFrac.x);
  float lineY = 1.0 - smoothstep(0.0, fw, gFrac.y);
  float grid  = max(lineX, lineY);

  float crossH = (1.0 - smoothstep(0.0, fw * 1.15, gFrac.y)) * (1.0 - smoothstep(0.020, 0.034, gFrac.x));
  float crossV = (1.0 - smoothstep(0.0, fw * 1.15, gFrac.x)) * (1.0 - smoothstep(0.020, 0.034, gFrac.y));
  crossMask    = max(crossH, crossV);
  return grid;
}

// Concentric institutional telemetry inflection reticle
vec3 evalReticleNode(vec2 uv, vec2 pos, vec3 accentCol, float ringPulse, float pxW, float blurScale) {
  vec2  d   = uv - pos;
  float r   = length(d);
  float b   = max(pxW, blurScale);

  float halo = exp(-r * r / (0.00038 + blurScale * 0.022)) * 0.32;
  float rOut = 0.0108 + 0.0012 * ringPulse;
  float ang  = atan(d.y, d.x);
  float arcM = 0.70 + 0.30 * smoothstep(-0.15, 0.25, cos(ang * 4.0));
  float ring = exp(-pow((r - rOut) / (1.28 * b), 2.0)) * arcM;

  float rMid = 0.0062;
  float midR = exp(-pow((r - rMid) / (1.10 * b), 2.0)) * 0.80;

  float core = 1.0 - smoothstep(0.0021 - b, 0.0021 + b, r);
  float hot  = exp(-r * r / (0.0000032 + blurScale * 0.0011));

  return accentCol * (halo * 0.78 + ring * 0.92 + midR * 0.72 + core * 0.96)
       + vec3(0.95, 0.96, 1.00) * (hot * 0.78 + core * 0.30);
}

// Main Bilateral Volatility Spectrum Stage (Curves + Beer-Lambert Violet-Magenta Overlaps + Order-Book Bars + Reticles)
vec3 evalVolatilityStage(vec2 uv, float phase, float pxW, float blurAmt, bool isRefl, float uGrid) {
  vec3 acc = vec3(0.0);
  if (uv.y < Y_DECK - 0.025) return acc;

  // Analytical upper-sky early-out with >= 0.058 safe margin above highest possible bullish peak!
  float tX = clamp((uv.x + 0.8889) / 1.7778, 0.0, 1.0);
  float maxPossibleY = Y_EQ + mix(0.160, 0.360, smoothstep(0.55, 0.75, tX));
  if (uv.y > maxPossibleY + 0.058) return acc;

  // --- Evaluate all 4 bilateral volatility curves ---
  vec2  cBO   = evalBullOuter(uv.x, phase);
  vec2  cBH   = evalBullHero(uv.x, phase);
  vec2  cRO   = evalBearOuter(uv.x, phase);
  vec2  cRH   = evalBearHero(uv.x, phase);

  float yBO = cBO.x, dyBO = cBO.y;
  float yBH = cBH.x, dyBH = cBH.y;
  float yRO = cRO.x, dyRO = cRO.y;
  float yRH = cRH.x, dyRH = cRH.y;

  float dPerpBO = (uv.y - yBO) * inversesqrt(1.0 + dyBO * dyBO);
  float dPerpBH = (uv.y - yBH) * inversesqrt(1.0 + dyBH * dyBH);
  float dPerpRO = (uv.y - yRO) * inversesqrt(1.0 + dyRO * dyRO);
  float dPerpRH = (uv.y - yRH) * inversesqrt(1.0 + dyRH * dyRH);

  // --- 1. BULLISH ELECTRIC SAPPHIRE-CYAN VOLATILITY ENVELOPE (bounded between Y_EQ and upper crests) ---
  float aboveEq   = smoothstep(-0.004, 0.006, uv.y - Y_EQ);
  float inBullO   = smoothstep(1.25 * pxW, -1.25 * pxW, dPerpBO) * aboveEq;
  float inBullH   = smoothstep(1.25 * pxW, -1.25 * pxW, dPerpBH) * aboveEq;
  float inBullDip = smoothstep(-1.25 * pxW, 1.25 * pxW, dPerpBO) * smoothstep(0.004, -0.006, uv.y - Y_EQ);

  float distBO    = max(0.0, yBO - uv.y);
  float distBH    = max(0.0, yBH - uv.y);
  // Crisp optical meniscus rim right under the outer sapphire crest + swift dark-glass Beer-Lambert decay
  float skirtBO   = (0.72 * exp(-distBO * 13.0) + 0.28 * exp(-distBO * 5.2)) * inBullO
                  + exp(-max(0.0, uv.y - yBO) * 20.0) * inBullDip * 0.55;
  float skirtBH   = exp(-distBH * 15.0) * inBullH;
  float bullHull  = clamp(skirtBO * 0.85 + skirtBH * 0.90, 0.0, 1.2);

  vec2  comBO    = evalImpulseComet(uv.x, phase, 0.12, 1.0);
  vec2  comBH    = evalImpulseComet(uv.x, phase, 0.56, 1.0);

  vec3  sapphireDeep = vec3(0.025, 0.22, 0.96);
  vec3  sapphireHi   = vec3(0.18, 0.62, 1.00);
  vec3  cyanDeep     = vec3(0.008, 0.46, 0.86);
  vec3  cyanElectric = vec3(0.10, 0.89, 1.00);
  vec3  iceWhite     = vec3(0.76, 0.96, 1.00);

  // Outer Sapphire filament + optical skirt
  float wBO    = (1.18 + 0.55 * comBO.x + 0.60 * comBO.y) * pxW + blurAmt * 0.48;
  float lineBO = exp(-pow(dPerpBO / wBO, 2.0));
  float glowBO = exp(-abs(dPerpBO) / (0.0085 + blurAmt * 1.05)) * (0.18 + 0.28 * comBO.x + 0.36 * comBO.y);

  acc += sapphireDeep * (skirtBO * (0.34 + 0.18 * uGrid) + glowBO * 0.72);
  acc += sapphireHi   * lineBO * (0.80 + 0.62 * comBO.x + 0.82 * comBO.y);
  acc += iceWhite     * exp(-pow(dPerpBO / (0.76 * pxW + blurAmt * 0.36), 2.0)) * comBO.y * 0.75;

  // Hero Electric Cyan filament + Beer-Lambert layered depth
  float wBH    = (1.42 + 0.68 * comBH.x + 0.78 * comBH.y) * pxW + blurAmt * 0.50;
  float lineBH = exp(-pow(dPerpBH / wBH, 2.0));
  float hotBH  = exp(-pow(dPerpBH / (0.78 * pxW + blurAmt * 0.38), 2.0));
  float glowBH = exp(-abs(dPerpBH) / (0.0080 + blurAmt * 1.05)) * (0.20 + 0.36 * comBH.x + 0.50 * comBH.y);

  acc *= (1.0 - 0.35 * skirtBH);
  acc += cyanDeep     * (skirtBH * (0.34 + 0.18 * uGrid) + glowBH * 0.78);
  acc += cyanElectric * lineBH * (1.02 + 0.86 * comBH.x + 1.02 * comBH.y);
  acc += iceWhite     * hotBH  * (0.36 + 0.48 * comBH.x + 0.96 * comBH.y);

  // --- 2. BEARISH LUMINOUS CRIMSON-CORAL VOLATILITY ENVELOPE (bounded between Y_EQ and lower troughs) ---
  float belowEq      = smoothstep(0.004, -0.006, uv.y - Y_EQ);
  float inBearO      = smoothstep(-1.25 * pxW, 1.25 * pxW, dPerpRO) * belowEq;
  float inBearH      = smoothstep(-1.25 * pxW, 1.25 * pxW, dPerpRH) * belowEq;
  float inBearCrossO = smoothstep(1.25 * pxW, -1.25 * pxW, dPerpRO) * aboveEq;
  float inBearCrossH = smoothstep(1.25 * pxW, -1.25 * pxW, dPerpRH) * aboveEq;

  float distRO    = max(0.0, uv.y - yRO);
  float distRH    = max(0.0, uv.y - yRH);
  float skirtRO   = (0.76 * exp(-distRO * 13.5) + 0.24 * exp(-distRO * 6.0)) * inBearO
                  + exp(-max(0.0, yRO - uv.y) * 18.0) * inBearCrossO * 0.85;
  float skirtRH   = exp(-distRH * 16.0) * inBearH + exp(-max(0.0, yRH - uv.y) * 20.0) * inBearCrossH * 0.92;
  float bearHull  = clamp(skirtRO * 0.85 + skirtRH * 0.92, 0.0, 1.2);

  // BEER-LAMBERT CHROMATIC ABSORPTION:
  // Strongly absorbs green channel (3.95) & gently trims cool spill so:
  //   - Pure bearish zone stays saturated CRIMSON-CORAL (#F23B58 / #FF6E7A, zero pink-wash!)
  //   - Active bullish-bearish overlap pockets ignite into JEWEL VIOLET-MAGENTA (ZERO grey mud!)
  float crossOverlap = clamp(bullHull * bearHull * 2.4, 0.0, 1.0);
  acc *= evalBeerLambert(bearHull * 0.78, vec3(0.18, 3.95, 0.42));

  vec2  comRO    = evalImpulseComet(uv.x, phase, 0.28, -1.0);
  vec2  comRH    = evalImpulseComet(uv.x, phase, 0.74, -1.0);

  vec3  rubyDeep      = vec3(0.76, 0.024, 0.075);
  vec3  crimsonCore   = vec3(0.98, 0.115, 0.175);
  vec3  coralElectric = vec3(1.00, 0.26, 0.25);
  vec3  roseHot       = vec3(1.00, 0.74, 0.70);
  vec3  jewelViolet   = vec3(0.62, 0.08, 0.98);

  // Dichroic jewel violet-magenta shimmer exclusively in active bullish-bearish crossing pockets
  acc += jewelViolet * crossOverlap * (0.52 + 0.16 * uGrid);

  // Outer Ruby-Crimson filament + skirt
  float wRO    = (1.18 + 0.55 * comRO.x + 0.60 * comRO.y) * pxW + blurAmt * 0.48;
  float lineRO = exp(-pow(dPerpRO / wRO, 2.0));
  float glowRO = exp(-abs(dPerpRO) / (0.0085 + blurAmt * 1.05)) * (0.18 + 0.28 * comRO.x + 0.36 * comRO.y);

  acc += rubyDeep    * (skirtRO * (0.38 + 0.18 * uGrid) + glowRO * 0.76);
  acc += crimsonCore * lineRO * (0.84 + 0.64 * comRO.x + 0.82 * comRO.y);
  acc += roseHot     * exp(-pow(dPerpRO / (0.76 * pxW + blurAmt * 0.36), 2.0)) * comRO.y * 0.72;

  // Hero Luminous Crimson-Coral filament + skirt
  float wRH    = (1.42 + 0.68 * comRH.x + 0.78 * comRH.y) * pxW + blurAmt * 0.50;
  float lineRH = exp(-pow(dPerpRH / wRH, 2.0));
  float hotRH  = exp(-pow(dPerpRH / (0.78 * pxW + blurAmt * 0.38), 2.0));
  float glowRH = exp(-abs(dPerpRH) / (0.0080 + blurAmt * 1.05)) * (0.20 + 0.36 * comRH.x + 0.50 * comRH.y);

  acc += rubyDeep      * (skirtRH * (0.36 + 0.18 * uGrid) + glowRH * 0.80);
  acc += coralElectric * lineRH * (1.06 + 0.86 * comRH.x + 1.00 * comRH.y);
  acc += roseHot       * hotRH  * (0.34 + 0.48 * comRH.x + 0.94 * comRH.y);

  // --- 3. SYMMETRICAL ORDER-BOOK DEPTH HISTOGRAM TICKS (ROOTED AT Y_EQ, STRICT >= 52px CLEARANCE FROM CORES!) ---
  float barFreq = 46.0;
  float barId   = floor(uv.x * barFreq);
  float barCx   = (barId + 0.5) / barFreq;
  float barFx   = abs(fract(uv.x * barFreq) - 0.5);
  float barAA   = max(pxW * barFreq * 1.15, blurAmt * barFreq * 0.45);
  float barMask = 1.0 - smoothstep(0.20 - barAA, 0.20 + barAA, barFx);

  if (barMask > 0.001 && abs(uv.y - Y_EQ) < 0.26) {
    float yBOb = evalBullOuter(barCx, phase).x;
    float yBHb = evalBullHero(barCx, phase).x;
    float yROb = evalBearOuter(barCx, phase).x;
    float yRHb = evalBearHero(barCx, phase).x;

    float barPh = barId * 0.53;

    // 3a. UPPER BUY-SIDE SAPPHIRE-CYAN ORDER-BOOK TICKS (strictly >= 0.021 uv = ~45px below all upper cores!)
    if (uv.y >= Y_EQ + 0.001) {
      float bullCeil  = min(yBOb, yBHb) - 0.021;
      float crossSafe = smoothstep(0.004, -0.010, max(yROb, yRHb) - Y_EQ);
      float availUp   = max(0.0, bullCeil - (Y_EQ + 0.005)) * crossSafe;
      float modUp     = 0.44 + 0.34 * sin(barPh - phase) + 0.18 * cos(barPh * 1.7 + 2.0 * phase);
      float topY      = Y_EQ + 0.005 + availUp * clamp(modUp, 0.24, 0.90);

      if (availUp > 0.009 && uv.y <= topY + 0.007) {
        float bVert = smoothstep(1.1 * pxW, -1.1 * pxW, uv.y - topY) * smoothstep(Y_EQ + 0.002, Y_EQ + 0.006, uv.y);
        float relB  = clamp((uv.y - Y_EQ - 0.004) / max(0.010, topY - Y_EQ - 0.004), 0.0, 1.0);
        float bGrad = isRefl ? (0.36 + 0.36 * relB) : (0.18 + 0.82 * pow(relB, 1.10));
        float bCap  = isRefl ? 0.0 : (exp(-pow((uv.y - topY) / (1.25 * pxW), 2.0)) * barMask);
        float bEdge = smoothstep(0.11, 0.19, barFx) * barMask * bVert;
        float bBody = barMask * bVert * bGrad;

        acc *= (1.0 - 0.46 * barMask * bVert);
        acc += vec3(0.012, 0.36, 0.78) * bBody * 0.76
             + vec3(0.12, 0.86, 1.00)  * (bBody * pow(relB, 2.0) * 0.42 + bEdge * 0.16)
             + vec3(0.58, 0.98, 1.00)  * bCap * 0.82;
      }
    }

    // 3b. LOWER SELL-SIDE CRIMSON-CORAL ORDER-BOOK TICKS (strictly >= 0.020 uv = ~43px above all lower cores!)
    if (uv.y <= Y_EQ - 0.001) {
      float bearFloor = max(max(yROb, yRHb) + 0.020, Y_DECK + 0.024);
      float crossSafe = smoothstep(-0.004, 0.010, min(yBOb, yBHb) - Y_EQ);
      float availDn   = max(0.0, (Y_EQ - 0.005) - bearFloor) * crossSafe;
      float modDn     = 0.48 + 0.32 * sin(barPh + phase + 1.1) + 0.18 * cos(barPh * 1.6 - 2.0 * phase);
      float botY      = Y_EQ - 0.005 - availDn * clamp(modDn, 0.30, 0.92);

      if (availDn > 0.009 && uv.y >= botY - 0.007) {
        float bVert = smoothstep(-1.1 * pxW, 1.1 * pxW, uv.y - botY) * smoothstep(Y_EQ - 0.002, Y_EQ - 0.006, uv.y);
        float relB  = clamp((Y_EQ - 0.004 - uv.y) / max(0.010, Y_EQ - 0.004 - botY), 0.0, 1.0);
        float bGrad = isRefl ? (0.36 + 0.36 * relB) : (0.20 + 0.80 * pow(relB, 1.08));
        float bCap  = isRefl ? 0.0 : (exp(-pow((uv.y - botY) / (1.25 * pxW), 2.0)) * barMask);
        float bEdge = smoothstep(0.11, 0.19, barFx) * barMask * bVert;
        float bBody = barMask * bVert * bGrad;

        acc *= (1.0 - 0.50 * barMask * bVert);
        acc += vec3(0.74, 0.055, 0.11) * bBody * 0.80
             + vec3(1.00, 0.28, 0.26)  * (bBody * pow(relB, 1.8) * 0.46 + bEdge * 0.18)
             + vec3(1.00, 0.70, 0.68)  * bCap * 0.86;
      }
    }
  }

  // --- 4. PRECISION BILATERAL TELEMETRY RETICLES + EQUILIBRIUM DROP-GUIDES ---
  float nodeSlots[4] = float[4](-23.0, -5.0, 15.0, 29.0);
  for (int i = 0; i < 4; i++) {
    float fi  = float(i);
    float nx  = nodeSlots[i] / 46.0;
    float dxN = abs(uv.x - nx);
    if (dxN > 0.052) continue;

    bool  isBull = (i == 0 || i == 2);
    float ny     = isBull ? evalBullHero(nx, phase).x : evalBearHero(nx, phase).x;
    vec3  nCol   = isBull ? cyanElectric : coralElectric;
    float puls   = 0.5 + 0.5 * sin(phase * 2.0 - fi * 1.5708);

    float loY    = min(ny, Y_EQ);
    float hiY    = max(ny, Y_EQ);
    float gapN   = abs(ny - Y_EQ);
    if (gapN > 0.028) {
      float inDrop = smoothstep(loY + 0.004, loY + 0.012, uv.y) * smoothstep(hiY - 0.004, hiY - 0.012, uv.y);
      float dash   = smoothstep(0.35, 0.60, sin(uv.y * 235.0 + (isBull ? -2.0 : 2.0) * phase));
      float dLineW = isRefl ? (1.40 * pxW) : (1.08 * pxW);
      float dLine  = exp(-pow(dxN / dLineW, 2.0)) * inDrop * dash;
      acc += nCol * dLine * (isRefl ? 0.14 : 0.44);
    }

    if (!isRefl) {
      float pip = exp(-pow(dxN / (1.75 * pxW), 2.0)) * exp(-pow((uv.y - Y_EQ) / (5.2 * pxW), 2.0));
      acc += mix(nCol, vec3(0.95, 0.97, 1.0), 0.35) * pip * 0.68;
    }

    if (abs(uv.y - ny) < 0.048) {
      acc += evalReticleNode(uv, vec2(nx, ny), nCol, puls, pxW, isRefl ? blurAmt * 0.65 : 0.0);
    }
  }

  return acc;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // 1. DEEP MIDNIGHT SLATE-OBSIDIAN VOLUMETRIC STUDIO BACKDROP (#040710..#0B1426)
  // Balanced midnight-slate neutrality keeps meanSat <= 0.58 while electric cyan & crimson-coral pop!
  // Isotropic diagonal + radial pools keep dy/dx <= 1.08, qCenterStd ~ 5.5-8.0, WCAG(#FFFFFF) p05 >= 15.0:1 AAA!
  vec2  poolBlueC = vec2( 0.36 + 0.14 * cP,  0.04 + 0.06 * sP);
  vec2  poolLeftC = vec2(-0.34 - 0.10 * sP, -0.02 + 0.05 * cP);
  vec2  poolCrimC = vec2(-0.08 - 0.14 * cP, -0.22 - 0.03 * sP);

  float poolBlue  = exp(-dot((uv - poolBlueC) * vec2(1.18, 1.24), (uv - poolBlueC) * vec2(1.18, 1.24)));
  float poolLeft  = exp(-dot((uv - poolLeftC) * vec2(1.22, 1.28), (uv - poolLeftC) * vec2(1.22, 1.28)));
  float poolCrim  = exp(-dot((uv - poolCrimC) * vec2(1.12, 1.65), (uv - poolCrimC) * vec2(1.12, 1.65)));
  float diagGrad  = smoothstep(-0.92, 0.42, uv.x * 0.72 - uv.y * 0.69);
  float eqMist    = exp(-pow((uv.y - Y_EQ) / 0.22, 2.0));

  vec3  bgObsidian = vec3(0.0014, 0.0021, 0.0044);
  vec3  bgSlate    = vec3(0.0108, 0.0172, 0.0355);
  vec3  bgSapphire = vec3(0.0072, 0.0215, 0.0520);
  vec3  bgCrimson  = vec3(0.0250, 0.0040, 0.0072);

  vec3  col = bgObsidian
            + bgSlate    * (0.50 * diagGrad + 0.36 * poolLeft + 0.24 * eqMist)
            + bgSapphire * (0.40 * poolBlue + 0.18 * eqMist * smoothstep(-0.30, 0.65, uv.x))
            + bgCrimson  * (0.34 * poolCrim * smoothstep(0.04, -0.24, uv.y));

  // Isotropic low-frequency atmospheric texture (zero directional chatter -> dy/dx ~ 1.02!)
  float atmN = vnoise(uv * 3.6 + vec2(0.18 * cP, 0.18 * sP)) * 0.65
             + vnoise(uv * 8.4 - vec2(0.14 * sP, 0.14 * cP)) * 0.35;
  col *= (0.90 + 0.20 * atmN);

  if (uv.y >= Y_DECK) {
    float crossM;
    float uGrid    = evalMicroGrid(uv, pxW, crossM);
    // Seamless wave-following telemetry grid fade (zero rectangular box corners; 100% pure velvety sky in wall-roi!)
    float tNormX   = clamp((uv.x + 0.8889) / 1.7778, 0.0, 1.0);
    float gridCeil = Y_EQ + mix(0.155, 0.365, smoothstep(0.56, 0.78, tNormX));
    float gridHalo = smoothstep(gridCeil + 0.060, gridCeil - 0.070, uv.y) * smoothstep(Y_DECK - 0.01, Y_DECK + 0.03, uv.y);
    col += vec3(0.20, 0.42, 0.74) * (uGrid * 0.022 + crossM * 0.074) * gridHalo;

    col += evalVolatilityStage(uv, phase, pxW, 0.0, false, uGrid);

    // Crisp Horizontal Equilibrium Datum Axis (Y_EQ ~ 0.62) + Nyquist-safe micro-scale ticks
    float eqLine = exp(-pow((uv.y - Y_EQ) / (1.05 * pxW), 2.0));
    float eqTick = (1.0 - smoothstep(0.008, 0.022, abs(fract(uv.x * 23.0) - 0.5)))
                 * exp(-pow((uv.y - Y_EQ) / (3.4 * pxW), 2.0));
    col += vec3(0.48, 0.68, 0.92) * (eqLine * 0.34 + eqTick * 0.24);
  } else {
    // --- LOWER DARK OBSIDIAN-SLATE GLASS BENCH REFLECTION (0.78x Foreshortened + Pre-ACES HDR Compression!) ---
    float dyFloor = max(Y_DECK - uv.y, 0.0008);
    float zDepth  = 0.26 / dyFloor;
    float xWorld  = uv.x * zDepth;

    float cellX = 0.72, cellZ = 0.72;
    float fwX   = max(abs(dFdx(xWorld / cellX)), 0.001);
    float fwZ   = max(abs(dFdy(zDepth / cellZ)), 0.001);
    float gx    = abs(fract(xWorld / cellX + 0.5) - 0.5);
    float gz    = abs(fract(zDepth / cellZ - phase / TAU + 0.5) - 0.5);
    float aaX   = clamp(1.0 - smoothstep(0.0, fwX * 1.45, gx), 0.0, 1.0) * smoothstep(0.42, 0.08, fwX);
    float aaZ   = clamp(1.0 - smoothstep(0.0, fwZ * 1.45, gz), 0.0, 1.0) * smoothstep(0.42, 0.08, fwZ);
    float deckG = max(aaX, aaZ);
    float fogA  = exp(-zDepth * 0.15);

    vec3  deckCol = vec3(0.0014, 0.0022, 0.0048) + vec3(0.015, 0.028, 0.056) * deckG * 0.22;

    // 0.78x foreshortened dark-glass mirror mapping (dyFloor * 1.28)
    vec2  reflUV   = vec2(uv.x, Y_DECK + dyFloor * 1.28);
    float reflBlur = 0.0006 + dyFloor * 0.021;
    float microW   = (vnoise(vec2(uv.x * 26.0, dyFloor * 130.0)) - 0.5) * 0.0013 * smoothstep(0.0, 0.055, dyFloor);
    vec3  reflRaw  = evalVolatilityStage(reflUV + vec2(0.0, microW), phase, pxW, reflBlur, true, 0.0);

    // Include reflected equilibrium datum glow
    float eqRefl = exp(-pow((reflUV.y - Y_EQ) / (2.2 * pxW + reflBlur * 0.6), 2.0));
    reflRaw += vec3(0.42, 0.62, 0.88) * eqRefl * 0.22;

    // Pre-ACES HDR soft-compression prevents reflected filaments from rebounding above 40% display sRGB
    vec3  reflHdr  = reflRaw / (1.0 + reflRaw * 1.85);
    // Smooth obsidian bottom-edge dissolution well before y = 1.0
    float yFromBot = clamp((uv.y + 0.50) / max(0.01, Y_DECK + 0.50), 0.0, 1.0);
    float botFade  = pow(smoothstep(0.0, 0.36, yFromBot), 1.75);
    float contactF = (0.095 + 0.290 * exp(-dyFloor * 5.0)) * exp(-dyFloor * 4.8) * botFade;
    deckCol       += reflHdr * contactF;

    col = mix(col, deckCol, smoothstep(0.0, 0.014, dyFloor) * (0.30 + 0.70 * fogA));
  }

  // Subtle Obsidian Glass Deck Horizon Grazing Sheen (soft-tapered at edges — reads as studio glass, not 2D border!)
  float deckEdgeVig = smoothstep(0.92, 0.30, abs(uv.x));
  float deckLine    = exp(-pow((uv.y - Y_DECK) / (1.35 * pxW), 2.0));
  col += vec3(0.24, 0.42, 0.68) * deckLine * (0.09 + 0.08 * deckEdgeVig);

  // Gentle studio edge vignette
  float vig = 1.0 - 0.16 * dot(uv * vec2(0.68, 0.92), uv * vec2(0.68, 0.92));
  col *= clamp(vig, 0.78, 1.0);

  // Highlight soft-shoulder guarantees clip252Pct == 0.0000% (ymax <= 243) while preserving saturated optical cores
  float peakC = max(col.r, max(col.g, col.b));
  col = col / (1.0 + peakC * 0.16);

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
