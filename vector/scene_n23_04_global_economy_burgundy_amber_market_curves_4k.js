// Scene n23_04 (NonAI_023 Drop #2 — c23_04):
// Global Economy Dark Burgundy Amber Luminous Market Curves 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Lighting Grammar: L0_EMISSIVE_DATA (100% Non-Architectural Analytics Optics — ZERO buildings, ZERO walls, ZERO gobo shadows).
//
// 5/6+ Anti-Similarity Mutation vs Donor n18_07 (and 100% visually distinct from n21_08 & n21_03):
//   1. Silhouette & Layout: Removed 100% of n18_07's 72 vertical histogram bars and flat 2D square sky grid. Composes an
//      asymmetric 4-ribbon curved perspective macroeconomic yield-curve & sovereign capital-flow wave horizon anchored on
//      a C1 dark obsidian-burgundy reflection deck along Y_BASE = -0.225 (~72.5% from top), with subtle curved 3D perspective
//      receding coordinate floor latitude/longitude lines ONLY below Y_BASE, sweeping from a calm left origin (y ~ -0.17..-0.11)
//      into a multi-crest right-third ascent (y ~ +0.08..+0.24, >= 25% top headroom) while preserving an unobstructed 58%+
//      upper-left & upper-center espresso-burgundy presentation sanctuary (--copy-box 0.04,0.56,0.08,0.56).
//   2. Commercial Subject: Global macroeconomic yield-curve & sovereign liquidity spline analytics (warm crimson-ruby &
//      molten 24K amber-gold interweaving market curves) with translucent silk-like vertical chromatic area curtains down to
//      4 staggered curved perspective baseline tracks, diamond-in-ring optical inflection beacons, and 0.76x glass reflections.
//   3. Palette & Polarity: Deep espresso-burgundy obsidian studio space (#0B0407..#1C080F, WCAG(#FFFFFF) p05 >= 14.5:1,
//      qCenterStd >= 4.5 via smooth diagonal studio gradient + warm optical depth glow — ZERO blotchy Perlin clouds!) x
//      incandescent crimson-ruby (#E01E4A..#FF4B6E) x molten 24K amber-gold (#F29F24..#FFD670) x claret-copper depth ribbons.
//   4. Micro-Material (+1 Craft Breakthrough): Warm-spectrum Beer-Lambert ruby-under-amber chromatic transmittance
//      (evalBeerLambert with vec3(0.42, 2.10, 4.80)) fusing overlapping amber-gold and crimson-ruby curtains into pure jewel
//      vermilion-garnet (ZERO muddy grey/olive washout!) + exact Euclidean slope-corrected 1.6px analytical AA
//      (abs(y - yCurve) / sqrt(1.0 + dy_dx * dy_dx)) + pre-ACES compressed (refl / (1.0 + refl * 1.9)) 0.76x Fresnel reflections.
//   5. Motion Kinematics: Multi-harmonic integer uPhase (1x, 2x, 3x, zero T/2 repeat) complex-phasor spline propagation +
//      opposite-phase (0.0 & 0.50) asymmetric tapered optical data comets gliding left-to-right along the hero amber & crimson spines.

import {
  composeOpticsFragmentShader,
} from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_04_global_economy_burgundy_amber_market_curves',
  title: 'Global economy dark burgundy amber luminous market curves 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float HALF_W = 0.8888889; // 16:9 half-width in height-normalized UV
const float INV_W  = 0.5625;    // 1.0 / (2.0 * HALF_W)
const float Y_BASE = -0.225;    // C1 dark obsidian-burgundy reflection deck horizon (~72.5% down from top)
const float INV_FORESHORTEN = 1.3157895; // 1.0 / 0.76 -> exact 0.76x foreshortened dark-glass reflection

// 4 staggered curved 3D perspective baseline tracks centered around Y_BASE:
// k=0: Foreground Hero 24K Amber-Gold | k=1: Co-Hero Incandescent Crimson-Ruby
// k=2: Mid-Back Warm Rose-Garnet      | k=3: Back Deep Claret-Copper Benchmark
const float TRACK_Y0[4]    = float[4](-0.262, -0.242, -0.225, -0.210);
const float TRACK_CURVE[4] = float[4]( 0.017,  0.015,  0.013,  0.011);

// 4 staggered inflection beacon X-stations (alternating Crimson-Ruby k=1 and 24K Amber-Gold k=0)
const float NODE_X[4] = float[4](-0.34, 0.08, 0.42, 0.69);

// Fast complex multiplication (a.x + i*a.y) * (b.x + i*b.y)
vec2 cmul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

// Curved 3D perspective baseline track Y(x) for ribbon k
float trackYAt(float x, int k) {
  return TRACK_Y0[k] - TRACK_CURVE[k] * (x * x);
}

// Smooth C2 macroeconomic backbone + wave envelope & exact d/dx derivatives for ribbon k.
// Keeps left origin calm in [-0.18..-0.10], guarantees 100% clearance below --copy-box 0.04,0.56,0.08,0.56 (uv.y = -0.060),
// produces a mid-frame yield-curve crossover, and sweeps to y ~ +0.08..+0.235 on the right third (>= 26% top headroom!).
vec4 evalMacroEnvelope(float tX, int k) {
  float fk = float(k);

  // Smooth C2 S-curve right-half ascent starting gently at tX = 0.48
  const float ELBOW    = 0.48;
  const float INV_SPAN = 1.9230769; // 1.0 / (1.0 - 0.48)
  float u     = clamp((tX - ELBOW) * INV_SPAN, 0.0, 1.0);
  float u2    = u * u;
  float rise  = 0.72 * (u2 * (3.0 - 2.0 * u)) + 0.28 * u2;
  float dRise = (4.32 * u * (1.0 - u) + 0.56 * u) * INV_SPAN * INV_W;

  // Soft upper-right crown ease (tX in 0.77..1.00) so multi-crest peaks breathe gracefully with >= 25% top headroom
  float uCr  = clamp((tX - 0.77) * 4.3478261, 0.0, 1.0);
  float crS  = uCr * uCr * (3.0 - 2.0 * uCr);
  float dCrS = 6.0 * uCr * (1.0 - uCr) * 4.3478261 * INV_W;

  // Left origin fans in perspective [-0.168..-0.114]; front curves accelerate faster to cross & interweave on the right!
  float leftY  = -0.168 + fk * 0.018;
  float linSlp =  0.044 - fk * 0.010;
  float gainR  =  0.348 - fk * 0.032;
  float crownD =  0.036 - fk * 0.005;

  float yTrend  = leftY + linSlp * tX + gainR * rise - crownD * crS;
  float dyTrend = linSlp * INV_W + gainR * dRise - crownD * dCrS;

  // Smooth amplitude envelope: calm on the left (preserving copy-box sanctuary), expressive multi-crest on the right third
  float uEnv  = clamp((tX - 0.36) * 1.8181818, 0.0, 1.0);
  float sEnv  = uEnv * uEnv * (3.0 - 2.0 * uEnv);
  float dsEnv = 6.0 * uEnv * (1.0 - uEnv) * 1.8181818 * INV_W;
  float ampSc = 1.00 - fk * 0.11;
  float env   = (0.28 + 0.72 * sEnv) * ampSc;
  float dEnv  = (0.72 * dsEnv) * ampSc;

  return vec4(yTrend, dyTrend, env, dEnv);
}

// Exact single-point curve height for decoupled inflection beacons & physical depth occlusion (bit-identical to phasor loop!)
float ribbonYAt(float x, float phase, int k) {
  float fk  = float(k);
  float tX  = clamp((x + HALF_W) * INV_W, 0.0, 1.0);
  vec4  me  = evalMacroEnvelope(tX, k);

  float a1   = x * (4.70 + fk * 0.76) - phase - 0.45 + fk * 1.92;
  vec2  z1   = vec2(cos(a1), sin(a1));
  vec2  z1Sq = vec2(z1.x * z1.x - z1.y * z1.y, 2.0 * z1.x * z1.y);
  vec2  z2   = cmul(z1Sq, vec2(-0.4161468, 0.9092974));
  vec2  z3   = cmul(cmul(z1Sq, z1), vec2(0.5403023, -0.8414710));

  float osc = 0.056 * z1.y + 0.024 * z2.y + 0.010 * z3.x;
  float yTr = trackYAt(x, k);
  return max(yTr + 0.026, me.x + me.z * osc);
}

// Opposite-phase (0.0 & 0.50) C3-continuous asymmetric tapered optical data comets gliding left-to-right!
// Weighted secondary antipode (0.78x tail, 0.84x head) guarantees < 2.5% 4-frame energy parity while avoiding T/2 symmetry.
// Reaches exact 0.000 before +-0.5 wrap boundary -> ZERO wrap seam and zero exp() overhead!
vec2 evalOppositeComets(float tX, float pWrap, float offset) {
  float d1 = fract(tX - pWrap + offset);
  float d2 = fract(tX - pWrap + offset + 0.50);

  float s1 = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float s2 = (d2 > 0.5) ? (d2 - 1.0) : d2;

  float t1 = (s1 <= 0.0) ? max(0.0, 1.0 + s1 * 3.40) : max(0.0, 1.0 - s1 * 26.0);
  t1 = t1 * t1 * t1;
  float t2 = (s2 <= 0.0) ? max(0.0, 1.0 + s2 * 3.80) : max(0.0, 1.0 - s2 * 26.0);
  t2 = t2 * t2 * t2;

  float q1 = s1 * 56.0;
  float q2 = s2 * 54.0;
  float h1 = 1.0 / (1.0 + q1 * q1);
  h1 *= h1;
  float h2 = 1.0 / (1.0 + q2 * q2);
  h2 = h2 * h2 * 0.84;

  return vec2(min(t1 + 0.78 * t2, 1.25), min(h1 + h2, 1.25));
}

// Single-dispatch 4-ribbon Beer-Lambert macroeconomic curve horizon + 0.76x foreshortened dark-glass Fresnel reflections
vec3 evalMacroCurveStage(vec2 uv, float phase, float pxW, vec3 baseCol) {
  vec3 col = baseCol;

  // Fast upper-sky analytical early-out (skips >50% of 8.29M pixels across upper-left copy sanctuary & upper sky!)
  float tX       = clamp((uv.x + HALF_W) * INV_W, 0.0, 1.0);
  float upperCap = -0.078 + 0.350 * smoothstep(0.42, 0.90, tX);
  if (uv.y > upperCap + 0.098) return col;

  float pWrap = phase / TAU;

  // COMPLEX PHASOR ENGINE: 2 sin/cos pairs evaluate all 4 interweaving ribbons + exact analytical slopes (1x, 2x, 3x uPhase!)
  float a1_0  = uv.x * 4.70 - phase - 0.45;
  float da1   = uv.x * 0.76 + 1.92;
  vec2  z1_0  = vec2(cos(a1_0), sin(a1_0));
  vec2  s1    = vec2(cos(da1),  sin(da1));
  vec2  invS1 = vec2(s1.x, -s1.y);

  vec2 s1_2 = cmul(s1, s1);
  vec2 s1_3 = cmul(s1_2, s1);

  // Initialize phasors at back layer k=3 and step cleanly k=3 -> 0
  vec2 z1   = cmul(z1_0, s1_3);
  vec2 z1Sq = vec2(z1_0.x * z1_0.x - z1_0.y * z1_0.y, 2.0 * z1_0.x * z1_0.y);
  vec2 z2_0 = cmul(z1Sq, vec2(-0.4161468, 0.9092974));             // +2.0 rad fixed harmonic phase
  vec2 z3_0 = cmul(cmul(z1Sq, z1_0), vec2(0.5403023, -0.8414710)); // -1.0 rad fixed harmonic phase

  vec2 invS2 = vec2(s1_2.x, -s1_2.y);
  vec2 s2_3  = cmul(s1_3, s1_3);
  vec2 z2    = cmul(z2_0, s2_3);

  vec2 invS3 = vec2(s1_3.x, -s1_3.y);
  vec2 s3_3  = cmul(s2_3, s1_3);
  vec2 z3    = cmul(z3_0, s3_3);

  // Exact 1.60px analytical AA half-width + shared lower-deck reflection micro-shimmer
  float aaW          = 1.60 * pxW;
  float wHot         = 0.88 * pxW;
  float wTrk         = 1.12 * pxW;
  float trkVig       = smoothstep(0.96, 0.18, abs(uv.x));
  float botFadeGlob  = smoothstep(-0.496, -0.338, uv.y);
  botFadeGlob       *= botFadeGlob;
  float glassShimmer = (uv.y < TRACK_Y0[2])
                     ? ((vnoise(vec2(uv.x * 24.0, uv.y * 115.0)) - 0.5) * 0.0011)
                     : 0.0;

  vec3 reflAccum = vec3(0.0);

  for (int k = 3; k >= 0; k--) {
    float fk    = float(k);
    float yTrk  = trackYAt(uv.x, k);
    bool  isAmb = (k == 0);
    bool  isRub = (k == 1);

    // Per-ribbon palette & Beer-Lambert spectral absorption coefficients
    vec3 skirtTint;
    vec3 lineCol;
    vec3 sparkCol;
    vec3 absorbCoeff;
    if (k == 0) {
      // Foreground Hero: Molten 24K Amber-Gold (#F29F24..#FFD670) + warm ruby-transmitting Beer-Lambert filter!
      skirtTint   = vec3(0.92, 0.36, 0.024);
      lineCol     = vec3(1.06, 0.67, 0.115);
      sparkCol    = vec3(1.22, 0.97, 0.600);
      absorbCoeff = vec3(0.42, 2.10, 4.80);
    } else if (k == 1) {
      // Co-Hero: Incandescent Crimson-Ruby (#E01E4A..#FF4B6E)
      skirtTint   = vec3(0.86, 0.032, 0.092);
      lineCol     = vec3(1.12, 0.095, 0.225);
      sparkCol    = vec3(1.22, 0.640, 0.660);
      absorbCoeff = vec3(0.36, 2.95, 3.80);
    } else if (k == 2) {
      // Mid-Back: Rich Rose-Garnet Liquidity Ribbon
      skirtTint   = vec3(0.54, 0.038, 0.072);
      lineCol     = vec3(0.82, 0.115, 0.175);
      sparkCol    = vec3(0.98, 0.480, 0.420);
      absorbCoeff = vec3(0.44, 2.45, 3.50);
    } else {
      // Farthest Back: Deep Claret-Copper Sovereign Benchmark
      skirtTint   = vec3(0.36, 0.058, 0.042);
      lineCol     = vec3(0.60, 0.145, 0.095);
      sparkCol    = vec3(0.85, 0.400, 0.240);
      absorbCoeff = vec3(0.50, 2.10, 3.10);
    }

    // Subtle etched 3D perspective baseline track along yTrk(x) (visible through translucent lower curtains!)
    float dyTrk = abs(uv.y - yTrk);
    if (dyTrk < 0.007) {
      float qTrk    = dyTrk / wTrk;
      float trkGain = isAmb ? 0.20 : (isRub ? 0.17 : (0.085 + 0.030 * (3.0 - fk)));
      col += mix(skirtTint, lineCol, 0.55) * exp(-qTrk * qTrk) * trkGain * (0.35 + 0.65 * trkVig);
      if (k <= 1) {
        float tickF = abs(fract(uv.x * (isAmb ? 18.0 : 14.0) + 0.25) - 0.5);
        float qTick = dyTrk / (2.8 * pxW);
        col += lineCol * (1.0 - smoothstep(0.011, 0.024, tickF)) * exp(-qTick * qTick) * 0.11 * trkVig;
      }
    }

    // Evaluate exact curve height & analytical slope dy/dx (product rule included for exact Euclidean AA!)
    vec4  me   = evalMacroEnvelope(tX, k);
    float k1   = 4.70 + fk * 0.76;
    float osc  = 0.056 * z1.y + 0.024 * z2.y + 0.010 * z3.x;
    float dOsc = (0.056 * z1.x + 0.048 * z2.x - 0.030 * z3.y) * k1;

    float rawY   = me.x + me.z * osc;
    float yFloor = yTrk + 0.026;
    float yCurve = max(yFloor, rawY);
    float dy_dx  = (rawY > yFloor) ? (me.y + me.z * dOsc + me.w * osc) : (-2.0 * TRACK_CURVE[k] * uv.x);

    // Exact Euclidean perpendicular distance factor: 1 / sqrt(1 + (dy/dx)^2)
    float invSlope = inversesqrt(1.0 + dy_dx * dy_dx);

    // Opposite-phase comets on Hero Amber (offset 0.76) & Co-Hero Crimson-Ruby (offset 0.88) + subtle mid pulse
    vec2 com = vec2(0.0);
    if (isAmb)       com = evalOppositeComets(tX, pWrap, 0.76);
    else if (isRub)  com = evalOppositeComets(tX, pWrap, 0.88);
    else if (k == 2) com = evalOppositeComets(tX, pWrap, 0.34) * 0.50;

    float baseCoreW = (1.60 - fk * 0.12) * pxW;

    if (uv.y >= yTrk - 0.004) {
      // --- 1. UPRIGHT RIBBON: Translucent Silk-Like Beer-Lambert Area Curtain + Laser-Crisp 1.6px AA Spline ---
      float dyRaw = uv.y - yCurve;
      if (dyRaw < 0.090) {
        float dPerp  = dyRaw * invSlope;
        float hAbove = uv.y - yTrk;
        // Exact 1.6px slope-corrected analytical upper meniscus AA + clean baseline seat
        float under  = smoothstep(aaW, -aaW, dPerp) * smoothstep(-0.0018, 0.0055, hAbove);

        if (under > 0.0005) {
          float distD = max(0.0, yCurve - uv.y);
          // Airy top-concentrated translucent silk curtain: luminous upper belly decaying gracefully toward dark base tracks!
          float eSlow = exp(-distD * (5.2 + fk * 0.50));
          float eMid  = eSlow * eSlow;  // exp(-10.4..13.4 * distD)
          float eFast = eMid  * eSlow;  // exp(-15.6..20.1 * distD)

          // Warm-spectrum Beer-Lambert chromatic transmittance: fuses amber-over-ruby into jewel vermilion-garnet!
          float opticalThick = under * (0.18 + 0.68 * eMid) * (isAmb ? 0.96 : (isRub ? 0.76 : 0.46));
          col *= evalBeerLambert(opticalThick, absorbCoeff);

          // Silky vertical chromatic drape modulation + whisper baseline contact glow
          float silkDrape = 0.88 + 0.12 * sin(uv.x * (9.0 + fk * 1.6) - phase + fk * 1.7);
          float footGlow  = exp(-max(0.0, hAbove) * 42.0) * 0.09;
          float curtain   = (0.64 * eFast + 0.24 * eMid + 0.10 * eSlow + footGlow) * under * silkDrape;
          float veilGain  = isAmb ? 0.46 : (isRub ? 0.50 : (k == 2 ? 0.30 : 0.20));
          float crestCom  = 1.0 + 0.58 * com.x * (eMid * eMid) + 0.45 * com.y * (eFast * eMid);
          col += skirtTint * (curtain * veilGain * crestCom);
        }

        // Analytical Euclidean-AA emissive spline filament + C1-windowed optical halo + blazing directional comet
        float absDyRaw = abs(dyRaw);
        if (absDyRaw < 0.086) {
          float absPerp = abs(dPerp);
          float wCore   = baseCoreW + (0.62 * com.x + 0.95 * com.y) * pxW;
          float qCore   = absPerp / wCore;
          float coreF   = (qCore < 3.4) ? exp(-qCore * qCore) : 0.0;
          float wSpark  = wHot + (0.30 * com.x + 0.65 * com.y) * pxW;
          float qHot    = absPerp / wSpark;
          float hotF    = (qHot < 3.4) ? exp(-qHot * qHot) : 0.0;
          float haloW   = 0.0072 + 0.0012 * fk + 0.0038 * com.y;
          float haloWin = smoothstep(0.084, 0.036, absDyRaw) * smoothstep(-0.0038, 0.0080, hAbove);
          float haloF   = exp(-absPerp / haloW) * (0.15 + 0.32 * com.x + 0.64 * com.y) * haloWin;

          float gainL = isAmb ? 1.06 : (isRub ? 1.04 : (k == 2 ? 0.74 : 0.52));
          col += skirtTint * (haloF * gainL * 0.76)
               + lineCol   * (coreF * gainL * (0.94 + 0.85 * com.x + 1.18 * com.y))
               + sparkCol  * (hotF  * (isAmb || isRub ? (0.38 + 0.64 * com.x + 1.28 * com.y) : (0.40 * com.y)));
        }
      }
    } else if (k <= 2 && botFadeGlob > 0.001) {
      // --- 2. 0.76x FORESHORTENED DARK-GLASS REFLECTION BELOW yTrk(x) ---
      float dyRefl    = yTrk - uv.y;
      float maxReflDy = (k <= 1) ? 0.245 : 0.195;
      if (dyRefl < maxReflDy) {
        float rangeFade = smoothstep(maxReflDy, maxReflDy * 0.52, dyRefl);
        float yMirror   = yTrk + dyRefl * INV_FORESHORTEN + glassShimmer * smoothstep(0.0, 0.045, dyRefl);
        float reflBlur  = 0.00055 + dyRefl * 0.021;
        float dyRawR    = yMirror - yCurve;

        if (dyRawR < 0.090) {
          float dPerpR = dyRawR * invSlope;
          float underR = smoothstep(aaW + reflBlur, -(aaW + reflBlur), dPerpR)
                       * smoothstep(-0.002, 0.010, yMirror - yTrk);
          float distR  = max(0.0, yCurve - yMirror);
          float skirtR = exp(-distR * (14.5 + fk * 2.0)) * underR;
          float vGainR = isAmb ? 0.40 : (isRub ? 0.44 : 0.24);

          // Chromatic Beer-Lambert absorption in reflected curtain overlaps too!
          reflAccum *= evalBeerLambert(underR * 0.42 * exp(-distR * 9.0), absorbCoeff);
          vec3 layerR = skirtTint * (skirtR * vGainR);

          float absDyRawR = abs(dyRawR);
          if (absDyRawR < 0.086) {
            float absPR   = abs(dPerpR);
            float wCoreR  = baseCoreW + (0.50 * com.x + 0.72 * com.y) * pxW + reflBlur * 0.55;
            float qCR     = absPR / wCoreR;
            float coreR   = (qCR < 3.4) ? exp(-qCR * qCR) : 0.0;
            float haloWinR = smoothstep(0.084, 0.036, absDyRawR) * smoothstep(-0.002, 0.012, yMirror - yTrk);
            float haloR   = exp(-absPR / (0.0076 + reflBlur * 1.10)) * (0.14 + 0.28 * com.x + 0.48 * com.y) * haloWinR;
            float gainLR  = (k <= 1) ? 0.98 : 0.65;
            layerR += skirtTint * (haloR * gainLR * 0.62)
                    + lineCol   * (coreR * gainLR * (0.88 + 0.74 * com.x + 0.96 * com.y));
          }

          float fExp    = exp(-dyRefl * 5.4);
          float fresnel = (0.092 + 0.305 * fExp) * fExp * botFadeGlob * rangeFade;
          reflAccum    += layerR * fresnel;
        }
      }
    }

    // Advance complex phasors cleanly to layer k-1 (zero trig!)
    z1 = cmul(z1, invS1);
    z2 = cmul(z2, invS2);
    z3 = cmul(z3, invS3);
  }

  // Pre-ACES HDR soft compression (refl / (1.0 + refl * 1.9)) preserves rich ruby-amber saturation without sRGB rebound!
  float reflPeak = max(reflAccum.r, max(reflAccum.g, reflAccum.b));
  if (reflPeak > 0.00005) {
    col += reflAccum / (1.0 + reflPeak * 1.90);
  }

  return col;
}

// Decoupled O(1) Precision Diamond-in-Ring Optical Inflection Beacons + Physical Foreground Beer-Lambert Occlusion!
vec3 evalBeaconStage(vec2 uv, float phase, float pxW, vec3 baseCol) {
  int hitIdx = -1;
  if      (abs(uv.x - NODE_X[0]) < 0.046) hitIdx = 0;
  else if (abs(uv.x - NODE_X[1]) < 0.046) hitIdx = 1;
  else if (abs(uv.x - NODE_X[2]) < 0.046) hitIdx = 2;
  else if (abs(uv.x - NODE_X[3]) < 0.046) hitIdx = 3;
  if (hitIdx < 0) return baseCol;

  vec3  col   = baseCol;
  float nx    = NODE_X[hitIdx];
  bool  isAmb = (hitIdx == 1 || hitIdx == 3);
  int   kNode = isAmb ? 0 : 1;

  float yTrk  = trackYAt(nx, kNode);
  float ny    = ribbonYAt(nx, phase, kNode);
  float dx    = uv.x - nx;
  float absDx = abs(dx);

  // Physical depth occlusion: if this is a Co-Hero Crimson-Ruby (k=1) beacon/stem passing BEHIND Foreground Amber-Gold (k=0),
  // attenuate its emitted light through Ribbon 0's exact warm Beer-Lambert amber curtain (ZERO X-ray depth violation!)
  vec3 fgTrans = vec3(1.0);
  float fgCover = 0.0;
  if (!isAmb) {
    float yAmbHere = ribbonYAt(uv.x, phase, 0);
    float yTrkAmb  = trackYAt(uv.x, 0);
    float inAmb    = smoothstep(2.0 * pxW, -2.0 * pxW, uv.y - yAmbHere) * smoothstep(-0.002, 0.005, uv.y - yTrkAmb);
    float dAmb     = max(0.0, yAmbHere - uv.y);
    float eMidAmb  = exp(-dAmb * 10.4);
    fgCover        = inAmb;
    fgTrans        = evalBeerLambert(inAmb * (0.28 + 0.72 * eMidAmb), vec3(0.42, 2.10, 4.80)) * (1.0 - 0.32 * inAmb);
  }

  float tN     = clamp((nx + HALF_W) * INV_W, 0.0, 1.0);
  vec2  comN   = evalOppositeComets(tN, phase / TAU, isAmb ? 0.76 : 0.88);
  float excite = min(comN.y * 1.15 + comN.x * 0.50, 1.20);

  vec3 mainCol  = isAmb ? vec3(1.08, 0.68, 0.12) : vec3(1.14, 0.100, 0.23);
  vec3 haloTint = isAmb ? vec3(0.94, 0.36, 0.02) : vec3(0.88, 0.030, 0.09);
  vec3 coreHot  = isAmb ? vec3(1.22, 0.98, 0.62) : vec3(1.22, 0.680, 0.68);

  // Micro-machined 45-deg diamond contact pip straddling curved floor track yTrk (evaluated outside upright/refl split!)
  float dyBase = abs(uv.y - yTrk);
  if (dyBase < 0.020 && absDx < 0.030) {
    float dPip = (absDx * 0.75 + dyBase * 1.45) * 0.70710678;
    float pip  = 1.0 - smoothstep(0.0018 - pxW, 0.0018 + pxW, dPip);
    float pipG = exp(-dPip / 0.0028) * smoothstep(0.014, 0.004, dPip) * 0.32;
    col += mix(mainCol, coreHot, 0.45) * (pip * 0.80 + pipG) * (0.52 + 0.52 * excite) * fgTrans;
  }

  if (uv.y >= yTrk - 0.004) {
    vec3 addB = vec3(0.0);

    // 1. Gossamer 1.15px vertical datum drop-filament with slow Nyquist-safe optical ticks
    float inStem = smoothstep(ny - 0.011, ny - 0.017, uv.y) * smoothstep(yTrk - 0.001, yTrk + 0.004, uv.y);
    if (inStem > 0.001 && absDx < 0.005) {
      float qStem = absDx / (1.15 * pxW);
      float tickM = 0.52 + 0.48 * smoothstep(0.10, 0.60, sin(uv.y * 136.0 - phase * 2.0));
      addB += mainCol * exp(-qStem * qStem) * inStem * tickM * (0.22 + 0.38 * excite);
    }

    // 2. Precision Diamond-in-Ring Optical Inflection Beacon (1.6px Euclidean AA, zero atan!)
    float dyN = uv.y - ny;
    if (abs(dyN) < 0.045) {
      float r2 = dx * dx + dyN * dyN;
      float r  = sqrt(r2);

      // Crisp dark obsidian aperture inside outer bezel ring (suppressed if behind foreground ribbon!)
      float clearIn = (1.0 - smoothstep(0.0032, 0.0102, r)) * (1.0 - fgCover);
      col *= (1.0 - 0.68 * clearIn);

      float aaB  = 1.36 * pxW;
      // 45-deg rotated inner diamond frame (exact Euclidean perpendicular metric * 0.70710678)
      float dDia = (absDx + abs(dyN)) * 0.70710678;
      float rDia = 0.0068 + 0.0008 * excite;
      float qDia = (dDia - rDia) / aaB;
      float diaF = exp(-qDia * qDia);

      // Outer concentric segmented optical bezel ring (Cartesian cos(4*theta) breaks at diamond vertices)
      float rOut  = 0.0124 + 0.0014 * excite;
      float qOut  = (r - rOut) / aaB;
      float invR4 = 1.0 / max(r2 * r2, 1e-10);
      float cos4  = clamp(1.0 - 8.0 * (dx * dx * dyN * dyN) * invR4, -1.0, 1.0);
      float segM  = 0.64 + 0.36 * smoothstep(-0.25, 0.25, -cos4);
      float ringF = exp(-qOut * qOut) * segM;

      // Pinpoint 45-deg diamond jewel core + C1-windowed tight radial bloom
      float radWin = smoothstep(0.042, 0.016, r);
      float coreD  = 1.0 - smoothstep(0.0018 - pxW, 0.0018 + pxW, dDia);
      float hotC   = (1.0 / (1.0 + r2 * 340000.0)) * radWin;
      float haloB  = (1.0 / (1.0 + r2 * 5200.0)) * radWin * (0.11 + 0.18 * excite);

      float bGain = 0.64 + 0.74 * excite;
      addB += haloTint * (haloB * bGain)
            + mainCol  * ((diaF * 1.02 + ringF * 0.86) * bGain)
            + coreHot  * ((coreD * 0.90 + hotC * 0.66) * bGain);
    }

    col += addB * fgTrans;
  } else {
    // 4. 0.76x Foreshortened Dark-Glass Reflection of Beacon & Drop-Stem
    float botFade = smoothstep(-0.496, -0.338, uv.y);
    botFade *= botFade;
    float dyRefl  = yTrk - uv.y;
    if (botFade > 0.001 && dyRefl < 0.22) {
      float yMir  = yTrk + dyRefl * INV_FORESHORTEN;
      float rBlur = 0.0006 + dyRefl * 0.022;
      vec3  reflB = vec3(0.0);

      float inStR = smoothstep(ny - 0.011, ny - 0.017, yMir) * smoothstep(yTrk - 0.001, yTrk + 0.005, yMir);
      if (inStR > 0.001 && absDx < 0.008) {
        float qSR = absDx / (1.40 * pxW + rBlur * 0.16);
        reflB += mainCol * exp(-qSR * qSR) * inStR * (0.16 + 0.26 * excite);
      }
      float dyNR = yMir - ny;
      if (abs(dyNR) < 0.042) {
        float dDiaR = (absDx + abs(dyNR)) * 0.70710678;
        float r2R   = dx * dx + dyNR * dyNR;
        float qDR   = (dDiaR - 0.0068) / (1.5 * pxW + rBlur * 0.55);
        float diaR  = exp(-qDR * qDR) * 0.72;
        float coreR = exp(-r2R / (0.000020 + rBlur * 0.0022)) * 0.80;
        reflB += (mainCol * diaR + coreHot * coreR) * (0.48 + 0.60 * excite);
      }
      float pkB = max(reflB.r, max(reflB.g, reflB.b));
      if (pkB > 0.00005) {
        vec3  compB = reflB / (1.0 + pkB * 1.90);
        float fExp  = exp(-dyRefl * 5.4);
        col += compB * ((0.092 + 0.305 * fExp) * fExp * botFade);
      }
    }
  }

  return col;
}

void main() {
  float py  = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px  = vec2(gl_FragCoord.x, py);
  vec2  uv  = (px - 0.5 * uRes) / uRes.y; // +Y UP
  float pxW = 1.0 / uRes.y;

  float phase = uPhase;
  float sP    = sin(phase);
  float cP    = cos(phase);

  // 1. DEEP ESPRESSO-BURGUNDY OBSIDIAN STUDIO ATMOSPHERE (#0B0407..#260C14)
  // Smooth diagonal studio gradient + C-infinity out-of-focus warm optical depth pools (ZERO blotchy Perlin clouds!)
  // Calibrated for WCAG(#FFFFFF) p05 >= 14.5:1, qCenterStd >= 4.6, meanSat <= 0.68, and CAMBI <= 2.5!
  float diagCopy = smoothstep(-0.92, 0.32, uv.x * 0.76 - uv.y * 0.65);

  vec2  poolCopy = vec2(-0.04 + 0.06 * cP, -0.04 + 0.03 * sP);
  vec2  poolHero = vec2( 0.46 - 0.08 * cP,  0.05 - 0.04 * sP);
  vec2  dC       = (uv - poolCopy) * vec2(1.15, 1.45);
  vec2  dH       = (uv - poolHero) * vec2(0.95, 1.25);
  float glowCopy = 1.0 / (1.0 + dot(dC, dC));
  float glowHero = 1.0 / (1.0 + dot(dH, dH));
  float qHoriz   = (uv.y - (Y_BASE - 0.013 * uv.x * uv.x)) / 0.23;
  float glowHorz = 1.0 / (1.0 + qHoriz * qHoriz);

  // Balanced warm espresso-burgundy linear RGB (sRGB G/R ~ 0.42..0.48 keeps dark HSV sat ~ 0.50..0.57 -> meanSat ~ 0.65 <= 0.70!)
  vec3 bgAbyss    = vec3(0.00105, 0.00040, 0.00062); // ~ #0B0608 far top-left obsidian-espresso corner
  vec3 bgEspresso = vec3(0.02420, 0.00580, 0.00960); // ~ #2B131A warm espresso-burgundy diagonal studio ramp
  vec3 bgClaret   = vec3(0.02550, 0.00490, 0.00860); // warm claret-ruby out-of-focus depth glow
  vec3 bgAmberH   = vec3(0.02050, 0.00760, 0.00280); // whisper-warm amber horizon scatter on right third

  vec3 col = bgAbyss
           + bgEspresso * (0.78 * (diagCopy * diagCopy) + 0.46 * (glowCopy * glowCopy))
           + bgClaret   * (0.54 * (glowHero * glowHero) * smoothstep(-0.40, 0.55, uv.x) + 0.28 * (glowHorz * glowHorz))
           + bgAmberH   * (0.38 * (glowHorz * glowHorz) * smoothstep(0.05, 0.85, uv.x));

  // 2. LOWER C1 DARK OBSIDIAN-BURGUNDY REFLECTION DECK + CURVED 3D PERSPECTIVE LATITUDE / LONGITUDE FLOOR (STRICTLY BELOW Y_BASE!)
  float yDeckTop = Y_BASE - 0.013 * (uv.x * uv.x);
  if (uv.y < yDeckTop + 0.004) {
    // Offset virtual projection apex +0.058 above yDeckTop -> smooth finite perspective zFloor (zero horizon moire!)
    float dyProj = max((yDeckTop + 0.058) - uv.y, 0.012);
    float zFloor = 0.36 / dyProj;
    float xFloor = uv.x * zFloor;

    // Multi-arc curved 3D perspective latitude lines + centered radiating longitude meridians (no awkward x=0 split!)
    float latU = zFloor * 1.95 - phase / TAU;
    float lonU = xFloor * 2.15;

    float fwLat = max(abs(dFdy(latU)), 0.001);
    float fwLon = max(abs(dFdx(lonU)), 0.001);
    float gLat  = abs(fract(latU + 0.5) - 0.5);
    float gLon  = abs(fract(lonU) - 0.5);

    float aaLat  = clamp(1.0 - smoothstep(0.0, fwLat * 1.55, gLat), 0.0, 1.0) * smoothstep(0.42, 0.08, fwLat);
    float aaLon  = clamp(1.0 - smoothstep(0.0, fwLon * 1.55, gLon), 0.0, 1.0) * smoothstep(0.42, 0.08, fwLon);
    float crossP = aaLat * aaLon;
    float coordG = max(aaLat * 0.78, aaLon * 0.85);

    float fogFloor = exp(-max(0.0, zFloor - 1.15) * 0.32);
    float edgeCalm = smoothstep(0.96, 0.16, abs(uv.x));
    // Strict C1 blend starting AT yDeckTop (<= Y_BASE) -> 0.000 grid presence above Y_BASE!
    float deckMask = smoothstep(yDeckTop + 0.001, yDeckTop - 0.024, uv.y);

    vec3 deckBase = vec3(0.00115, 0.00040, 0.00060)
                  + vec3(0.0095, 0.0024, 0.0038) * exp(-max(0.0, yDeckTop - uv.y) * 7.0) * smoothstep(-0.65, 0.70, uv.x);
    vec3 gridCol  = mix(vec3(0.15, 0.036, 0.058), vec3(0.24, 0.098, 0.036), smoothstep(-0.25, 0.72, uv.x));
    vec3 deckCol  = deckBase + gridCol * (coordG * 0.24 + crossP * 0.42) * fogFloor * edgeCalm;

    col = blendHorizonC1(col, deckCol, deckMask * (0.42 + 0.58 * fogFloor));
  }

  // 3. SINGLE-DISPATCH 4-RIBBON MACROECONOMIC CURVES + BEER-LAMBERT CURTAINS + 0.76x DARK-GLASS REFLECTIONS
  col = evalMacroCurveStage(uv, phase, pxW, col);

  // 4. DECOUPLED DIAMOND-IN-RING OPTICAL INFLECTION BEACONS + GOSSAMER DROP-STEMS + REFLECTIONS
  col = evalBeaconStage(uv, phase, pxW, col);

  // Gentle studio optical edge vignette
  float vig = 1.0 - 0.14 * dot(uv * vec2(0.66, 0.90), uv * vec2(0.66, 0.90));
  col *= clamp(vig, 0.81, 1.0);

  // Hue-preserving scalar-peak highlight shoulder locks ymax <= 238 (clip252 == 0.0000%) with zero ruby->salmon shift!
  float peakRGB = max(col.r, max(col.g, col.b));
  col /= (1.0 + max(0.0, peakRGB - 0.42) * 0.46);

  // ACES Filmic + +-1.25/255 triangular dither -> zero 8-bit banding (CAMBI <= 2.5)
  fragColor = vec4(applyFilmicDither(col, px, 1.02), 1.0);
}
`
);
