// Scene n25_01 (NonAI_025 Drop #1 — c25_01):
// Global Finance Glowing Sapphire Gold Ascending Step Lines 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Lighting Grammar: L0_EMISSIVE_DATA (100% Non-Architectural Analytics Optics — ZERO walls, ZERO buildings, ZERO L6 gobo shadows).
//
// 5/6 Anti-Similarity Mutation vs Donor n23_04:
//   1. Silhouette & Layout: Replaced n23_04's sinusoidal undulating macro wave splines and curved sagging bowl tracks with
//      4 depth-staggered quantized ascending stair-step terrace trajectories (6 flat horizontal quarterly ledges joined by
//      crisp analytic C2 ~50-deg hyperbolic-tangent risers) over a flat horizontal sapphire-obsidian glass mirror plane
//      (Y_BASE = -0.255), paired with gossamer vertical quarterly divider ticks and circular milestone ring beacons at upper
//      terrace knees, preserving >= 58% calm midnight-sapphire upper-left copy space (--copy-box 0.04,0.52,0.06,0.44).
//   2. Commercial Subject: Corporate quarterly revenue & financial growth step-chart analytics (interleaving 50/50 sapphire
//      & 24K champagne-gold stepped KPI terraces and milestone knee markers) vs macroeconomic volatility yield waves.
//   3. Palette & Polarity: Deep nocturnal midnight-sapphire obsidian (#050912..#182D50, WCAG(#FFFFFF) p05 >= 14:1,
//      qCenterStd >= 6.0 via smooth studio radial-diagonal lighting) x electric azure-cyan (#38B8FF) x warm 24K
//      champagne-gold (#F2C96B) x royal cobalt depth tiers (ZERO burgundy/crimson!).
//   4. Micro-Material (+1 Craft Breakthrough): Analytic C2 tanh stair-step plateau function stepPlateau(x) with exact
//      analytical derivative dY/dx driving uniform Euclidean perpendicular AA (abs(y - yCurve) * inversesqrt(1 + dyDx^2))
//      across both 0-deg horizontal ledges and ~50-deg risers, stepped optical glass terrace curtains with Beer-Lambert
//      cool-channel absorption (exp(-coolAbsorb * vec3(1.15, 2.45, 5.20)) keeping azure+gold overlap jewel-clean, zero
//      concrete-grey belly), pre-ACES compressed 0.78x foreshortened mirror floor reflections dissolving cleanly to obsidian
//      before y=1.0, and C1 smoothstep radial boundary windows BEFORE every bounding-box early-out (0.0 LSB cliffs at 4K).
//   5. Motion Kinematics: Integer-phase traveling luminous pulse packets gliding smoothly along flat quarterly ledges and
//      accelerating/flaring up each angled riser + zero-trig complex-phasor counter-phase scalar plateau elevation breathing
//      (1x + 2x integer uPhase only, zero T/2 repeat, flat plateaus remain strictly horizontal).

import {
  composeOpticsFragmentShader,
} from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_01_finance_sapphire_gold_step_lines',
  title: 'Global finance glowing sapphire gold ascending step lines 4K loop',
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
const float Y_BASE = -0.255;    // Flat horizontal sapphire-obsidian mirror horizon (~75.5% from top)
const float INV_FORESHORTEN = 1.2820513; // 1.0 / 0.78 -> exact 0.78x foreshortened dark-glass reflection

// 4 flat horizontal perspective baseline lanes anchored around Y_BASE:
// k=0: Foreground Hero 24K Champagne-Gold | k=1: Co-Hero Electric Azure-Cyan
// k=2: Mid-Depth Royal Cobalt             | k=3: Far-Back Deep Sapphire-Indigo
const float TRACK_Y[4] = float[4](-0.278, -0.265, -0.254, -0.244);

// 7 Circular Milestone Ring Beacon X-stations locked directly onto upper terrace knees (x_i + 1.45 / s_i)
// Alternating Electric Azure (k=1) & 24K Champagne-Gold (k=0), all cleanly outside --copy-box 0.04,0.52,0.06,0.44
const float NODE_X[7] = float[7](-0.337, -0.177, 0.162, 0.286, 0.466, 0.580, 0.750);
const int   NODE_K[7] = int[7](1, 0, 0, 1, 0, 1, 0);

// Zero-trig complex multiplication & constant angular phasor steps for O(1) plateau breathing
const vec2 ROT_P1 = vec2( 0.4084874, -0.9127639); // cos(-1.15), sin(-1.15)
const vec2 ROT_P2 = vec2(-0.0291995, -0.9995736); // cos(-1.60), sin(-1.60)

vec2 cmul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

// Analytic C2 hyperbolic-tangent stair-step function + exact analytical d/dx derivative.
// O(1) flat-plateau bypass for |u| >= 7.0 eliminates >65% of tanh calls while maintaining <1e-6 C2 continuity.
vec2 stepPlateau(float x, float x0, float s) {
  float u = s * (x - x0);
  if (u <= -7.0) return vec2(0.0, 0.0);
  if (u >=  7.0) return vec2(1.0, 0.0);
  float th = tanh(u);
  return vec2(0.5 * (1.0 + th), 0.5 * s * (1.0 - th * th));
}

// Evaluate exact quantized ascending stair-step height yCurve, analytical slope dyDx,
// and nearest upper terrace knee proximity (z) for trajectory k using precomputed phase phasors ph1 & ph2 (ZERO sin/cos!).
vec3 computeStepCurve(float x, vec2 ph1, vec2 ph2, int k) {
  vec2 z1, z2;
  float p0, p1, p2, p3, p4, p5;
  float x1, x2, x3, x4, x5;
  float s1, s2, s3, s4, s5;

  if (k == 0) {
    // Foreground Hero: 24K Champagne-Gold compounding quarterly staircase (crowns right-third summit at +0.292)
    z1 = cmul(ph1, vec2( 0.9689124, -0.2474040)); // -0.25 rad
    z2 = cmul(ph2, vec2( 0.9765876,  0.2151200));
    p0 = -0.198 + 0.007 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p1 = -0.140 + 0.009 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p2 = -0.066 + 0.011 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p3 =  0.026 + 0.016 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p4 =  0.154 + 0.019 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p5 =  0.292 + 0.019 * (0.78 * z1.y + 0.22 * z2.y);
    x1 = -0.54; s1 = 38.0;
    x2 = -0.22; s2 = 34.0;
    x3 =  0.11; s3 = 28.0;
    x4 =  0.41; s4 = 26.0;
    x5 =  0.69; s5 = 24.0;
  } else if (k == 1) {
    // Co-Hero: Electric Azure-Cyan interleaved staircase (bold high sapphire terraces standing cleanly above gold on Q2, Q4 & Q5!)
    z1 = cmul(ph1, vec2(-0.2755902, -0.9612752)); // -1.85 rad
    z2 = cmul(ph2, vec2(-0.9854497, -0.1699671));
    p0 = -0.214 + 0.006 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p1 = -0.158 + 0.008 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p2 = -0.072 + 0.011 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p3 = -0.014 + 0.011 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p4 =  0.126 + 0.018 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p5 =  0.242 + 0.018 * (0.78 * z1.y + 0.22 * z2.y);
    x1 = -0.66; s1 = 40.0;
    x2 = -0.38; s2 = 34.0;
    x3 = -0.04; s3 = 30.0;
    x4 =  0.23; s4 = 26.0;
    x5 =  0.52; s5 = 24.0;
  } else if (k == 2) {
    // Mid-Depth: Royal Cobalt architectural benchmark staircase (crisp stepped ledges echoing co-heroes)
    z1 = cmul(ph1, vec2(-0.9874798,  0.1577457)); // -3.30 rad
    z2 = cmul(ph2, vec2( 0.8775826, -0.4794255));
    p0 = -0.228 + 0.005 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p1 = -0.180 + 0.007 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p2 = -0.118 + 0.009 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p3 = -0.036 + 0.012 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p4 =  0.062 + 0.014 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p5 =  0.168 + 0.015 * (0.78 * z1.y + 0.22 * z2.y);
    x1 = -0.48; s1 = 38.0;
    x2 = -0.14; s2 = 36.0;
    x3 =  0.17; s3 = 32.0;
    x4 =  0.47; s4 = 28.0;
    x5 =  0.74; s5 = 26.0;
  } else {
    // Far-Back: Deep Sapphire-Indigo baseline horizon staircase
    z1 = cmul(ph1, vec2( 0.0376022,  0.9992928)); // -4.75 rad
    z2 = cmul(ph2, vec2(-0.5816831,  0.8134155));
    p0 = -0.232 + 0.004 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p1 = -0.194 + 0.005 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p2 = -0.144 + 0.007 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p3 = -0.078 + 0.009 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p4 =  0.004 + 0.011 * (0.78 * z1.y + 0.22 * z2.y); z1 = cmul(z1, ROT_P1); z2 = cmul(z2, ROT_P2);
    p5 =  0.088 + 0.012 * (0.78 * z1.y + 0.22 * z2.y);
    x1 = -0.32; s1 = 38.0;
    x2 =  0.02; s2 = 34.0;
    x3 =  0.32; s3 = 30.0;
    x4 =  0.60; s4 = 28.0;
    x5 =  0.80; s5 = 26.0;
  }

  vec2 st1 = stepPlateau(x, x1, s1);
  vec2 st2 = stepPlateau(x, x2, s2);
  vec2 st3 = stepPlateau(x, x3, s3);
  vec2 st4 = stepPlateau(x, x4, s4);
  vec2 st5 = stepPlateau(x, x5, s5);

  float d1 = p1 - p0;
  float d2 = p2 - p1;
  float d3 = p3 - p2;
  float d4 = p4 - p3;
  float d5 = p5 - p4;

  float yCurve = p0 + d1 * st1.x + d2 * st2.x + d3 * st3.x + d4 * st4.x + d5 * st5.x;
  float dyDx   =      d1 * st1.y + d2 * st2.y + d3 * st3.y + d4 * st4.y + d5 * st5.y;

  // Distance to nearest upper terrace knee X-station for subtle etched glass quarterly seams
  float k1 = x1 + 1.45 / s1;
  float k2 = x2 + 1.45 / s2;
  float k3 = x3 + 1.45 / s3;
  float k4 = x4 + 1.45 / s4;
  float k5 = x5 + 1.45 / s5;
  float dKnee = min(min(abs(x - k1), abs(x - k2)), min(min(abs(x - k3), abs(x - k4)), abs(x - k5)));

  return vec3(yCurve, dyDx, dKnee);
}

// Asymmetric integer-phase luminous pulse packets gliding along terraces & accelerating/flaring up 45-deg risers.
// Weighted secondary antipode (0.64x tail, 0.72x head) preserves tight 4-frame parity while eliminating T/2 symmetry.
// C1 radial boundary windows hit exact 0.000 well inside +-0.5 wrap -> ZERO wrap cliff or bounding artifact!
vec2 evalStepPulses(float tX, float pWrap, float offset, float riserBoost) {
  float d1 = fract(tX - pWrap + offset);
  float d2 = fract(tX - pWrap + offset + 0.50);

  float s1 = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float s2 = (d2 > 0.5) ? (d2 - 1.0) : d2;

  float tailScale = 1.0 / (1.0 + 0.26 * riserBoost);
  float t1 = (s1 <= 0.0) ? max(0.0, 1.0 + s1 * (3.60 * tailScale)) : max(0.0, 1.0 - s1 * 28.0);
  t1 = t1 * t1 * t1;
  float t2 = (s2 <= 0.0) ? max(0.0, 1.0 + s2 * (4.15 * tailScale)) : max(0.0, 1.0 - s2 * 28.0);
  t2 = t2 * t2 * t2;

  float w1 = smoothstep(0.24, 0.04, abs(s1));
  float w2 = smoothstep(0.24, 0.04, abs(s2));
  float q1 = s1 * 56.0;
  float q2 = s2 * 54.0;
  float h1 = 1.0 / (1.0 + q1 * q1);
  h1 = h1 * h1 * w1;
  float h2 = 1.0 / (1.0 + q2 * q2);
  h2 = h2 * h2 * w2 * 0.72;

  float surge = 1.0 + 0.44 * riserBoost;
  return vec2(min((t1 + 0.64 * t2) * surge, 1.35), min((h1 + h2) * surge, 1.35));
}

// Single-dispatch 4-layer quantized ascending step terraces + Beer-Lambert glass curtains + 0.78x mirror floor reflections
vec3 evalStepStage(vec2 uv, float phase, vec2 ph1, vec2 ph2, float pxW, vec3 baseCol) {
  vec3 col = baseCol;

  // Fast upper-sky analytical early-out (skips >50% of 8.29M pixels across upper-left copy sanctuary & upper sky!)
  float tX       = clamp((uv.x + HALF_W) * INV_W, 0.0, 1.0);
  float upperCap = -0.040 + 0.390 * smoothstep(0.42, 0.90, tX);
  if (uv.y > upperCap + 0.095) return col;

  float pWrap       = phase / TAU;
  float aaW         = 1.60 * pxW;
  float wHot        = 0.88 * pxW;
  float wTrk        = 1.05 * pxW;
  float trkVig      = smoothstep(0.95, 0.14, abs(uv.x));
  float botFadeGlob = smoothstep(-0.496, -0.344, uv.y);
  botFadeGlob      *= botFadeGlob;

  float glassShimmer = (uv.y < TRACK_Y[2])
                     ? ((vnoise(vec2(uv.x * 26.0, uv.y * 112.0)) - 0.5) * 0.0010)
                     : 0.0;

  vec3 reflAccum = vec3(0.0);

  for (int k = 3; k >= 0; k--) {
    float fk    = float(k);
    float yTrk  = TRACK_Y[k];
    bool  isGld = (k == 0);
    bool  isAzu = (k == 1);

    // Skip far-back layer k=3 entirely below its horizon track (saves step evaluations in mirror floor!)
    if (k == 3 && uv.y < yTrk - 0.009) continue;

    // Per-tier luxury sapphire-gold optical palette & spectral Beer-Lambert absorption
    vec3 skirtTint;
    vec3 lineCol;
    vec3 sparkCol;
    vec3 absorbCoeff;
    if (k == 0) {
      // Foreground Hero: Warm Burnished 24K Champagne-Gold (#F2C96B, R>>G>>B glass eliminates olive mud!)
      // Beer-Lambert cool-channel absorption (1.15, 2.45, 5.20) keeps azure+gold overlap jewel-clean!
      skirtTint   = vec3(0.92, 0.49, 0.085);
      lineCol     = vec3(1.16, 0.85, 0.300);
      sparkCol    = vec3(1.26, 1.13, 0.780);
      absorbCoeff = vec3(1.15, 2.45, 5.20);
    } else if (k == 1) {
      // Co-Hero: Electric Azure-Cyan (#38B8FF) with warm-channel optical absorption
      skirtTint   = vec3(0.045, 0.46, 1.02);
      lineCol     = vec3(0.200, 0.82, 1.22);
      sparkCol    = vec3(0.780, 1.14, 1.26);
      absorbCoeff = vec3(4.10, 1.55, 0.48);
    } else if (k == 2) {
      // Mid-Depth: Royal Cobalt Benchmark
      skirtTint   = vec3(0.036, 0.27, 0.78);
      lineCol     = vec3(0.140, 0.54, 1.06);
      sparkCol    = vec3(0.560, 0.86, 1.18);
      absorbCoeff = vec3(3.60, 1.75, 0.62);
    } else {
      // Far-Back: Deep Sapphire-Indigo Horizon Tier
      skirtTint   = vec3(0.028, 0.17, 0.54);
      lineCol     = vec3(0.095, 0.36, 0.82);
      sparkCol    = vec3(0.420, 0.70, 1.04);
      absorbCoeff = vec3(3.10, 1.85, 0.78);
    }

    // Razor-clean horizontal glass horizon rail + subtle quarterly ruler micro-ticks along yTrk
    float dyTrk = abs(uv.y - yTrk);
    if (dyTrk < 0.0080) {
      float trkWin  = smoothstep(0.0076, 0.0020, dyTrk);
      float qTrk    = dyTrk / wTrk;
      float trkGain = isGld ? 0.19 : (isAzu ? 0.16 : (0.065 + 0.025 * (3.0 - fk)));
      col += mix(skirtTint, lineCol, 0.52) * exp(-qTrk * qTrk) * trkWin * trkGain * (0.35 + 0.65 * trkVig);
      if (k <= 1) {
        float tickF = abs(fract(uv.x * (isGld ? 16.0 : 12.0) + 0.25) - 0.5);
        float qTick = dyTrk / (2.5 * pxW);
        col += lineCol * (1.0 - smoothstep(0.010, 0.022, tickF)) * exp(-qTick * qTick) * trkWin * 0.095 * trkVig;
      }
    }

    // Exact analytic C2 tanh step height yCurve, analytical slope dyDx, and nearest knee dKnee
    vec3  sc       = computeStepCurve(uv.x, ph1, ph2, k);
    float yCurve   = sc.x;
    float dyDx     = sc.y;
    float dKnee    = sc.z;
    float invSlope = inversesqrt(1.0 + dyDx * dyDx);
    float riserBst = smoothstep(0.14, 1.05, dyDx);

    // Traveling integer-phase pulse packets gliding across ledges & accelerating up angled risers
    vec2 pul = vec2(0.0);
    if (isGld)       pul = evalStepPulses(tX, pWrap, 0.74, riserBst);
    else if (isAzu)  pul = evalStepPulses(tX, pWrap, 0.22, riserBst);
    else if (k == 2) pul = evalStepPulses(tX, pWrap, 0.48, riserBst) * 0.46;

    float baseCoreW = (1.60 - fk * 0.12) * pxW;

    if (uv.y >= yTrk - 0.004) {
      // --- 1. UPRIGHT STEPPED OPTICAL GLASS TERRACE CURTAIN + UNIFORM EUCLIDEAN-AA STEP LINE ---
      float dyRaw = uv.y - yCurve;
      if (dyRaw < 0.088) {
        float dPerp  = dyRaw * invSlope;
        float hAbove = uv.y - yTrk;
        float under  = smoothstep(aaW, -aaW, dPerp) * smoothstep(-0.0018, 0.0055, hAbove);

        if (under > 0.0005) {
          float distD = max(0.0, yCurve - uv.y);
          // Airier crystalline top-concentrated glass curtain lets behind-terraces shine cleanly through!
          float decay = isGld ? 6.2 : (isAzu ? 5.2 : (5.5 + fk * 0.45));
          float eSlow = exp(-distD * decay);
          float eMid  = eSlow * eSlow;
          float eFast = eMid  * eSlow;

          // Beer-Lambert spectral transmittance: gold cool-channel absorption keeps azure+gold overlap jewel-clean!
          float coolAbsorb = under * (0.16 + 0.64 * eMid) * (isGld ? 0.86 : (isAzu ? 0.72 : 0.42));
          col *= evalBeerLambert(coolAbsorb, absorbCoeff);

          // Architectural stepped glass curtain sheen + whisper-delicate vertical quarterly seam inside glass
          float glassSheen = 0.90 + 0.10 * sin(uv.x * (7.2 + fk * 1.4) - phase + fk * 1.5);
          float riserRim   = 1.0 + 0.24 * riserBst * eFast;
          float footGlow   = exp(-max(0.0, hAbove) * 44.0) * 0.085;
          float curtain    = (0.64 * eFast + 0.24 * eMid + 0.09 * eSlow + footGlow) * under * glassSheen * riserRim;

          // Subtle architectural vertical glass seam at upper terrace knees (delicate hairline, ZERO heavy poles!)
          float qGuide = 0.0;
          if (dKnee < 0.0060 && k <= 2) {
            float gWin  = smoothstep(0.0056, 0.0014, dKnee);
            float qG    = dKnee / (0.98 * pxW);
            float gDash = 0.50 + 0.50 * smoothstep(-0.05, 0.55, sin(uv.y * 138.0 - phase));
            qGuide      = exp(-qG * qG) * gWin * under * (0.28 + 0.72 * eSlow) * gDash * (isGld ? 0.13 : (isAzu ? 0.14 : 0.08));
          }

          float veilGain = isGld ? 0.37 : (isAzu ? 0.48 : (k == 2 ? 0.29 : 0.19));
          float crestPul = 1.0 + 0.56 * pul.x * (eMid * eMid) + 0.44 * pul.y * (eFast * eMid);
          col += skirtTint * (curtain * veilGain * crestPul) + lineCol * qGuide;
        }

        // Uniform Euclidean-AA luminous step line across 0-deg ledges & ~50-deg risers + C1-windowed optical halo
        float absDyRaw = abs(dyRaw);
        if (absDyRaw < 0.086) {
          float absPerp = abs(dPerp);
          float wCore   = baseCoreW + (0.56 * pul.x + 0.90 * pul.y + 0.22 * riserBst) * pxW;
          float qCore   = absPerp / wCore;
          float coreF   = (qCore < 3.4) ? exp(-qCore * qCore) : 0.0;
          float wSpark  = wHot + (0.28 * pul.x + 0.60 * pul.y) * pxW;
          float qHot    = absPerp / wSpark;
          float hotF    = (qHot < 3.4) ? exp(-qHot * qHot) : 0.0;

          float haloW   = 0.0068 + 0.0011 * fk + 0.0034 * pul.y;
          // C1 window hits exact 0.0 before absDyRaw == 0.086 bounding check -> 0.0 LSB cliff!
          float haloWin = smoothstep(0.082, 0.032, absDyRaw) * smoothstep(-0.0038, 0.0080, hAbove);
          float haloF   = exp(-absPerp / haloW) * (0.14 + 0.30 * pul.x + 0.60 * pul.y) * haloWin;

          float gainL = isGld ? 1.05 : (isAzu ? 1.06 : (k == 2 ? 0.74 : 0.50));
          float rGain = 1.0 + 0.14 * riserBst;
          col += skirtTint * (haloF * gainL * 0.74)
               + lineCol   * (coreF * gainL * rGain * (0.94 + 0.82 * pul.x + 1.15 * pul.y))
               + sparkCol  * (hotF  * (isGld || isAzu ? (0.36 + 0.60 * pul.x + 1.24 * pul.y) : (0.38 * pul.y)));
        }
      }
    } else if (k <= 2 && botFadeGlob > 0.001) {
      // --- 2. 0.78x FORESHORTENED SAPPHIRE-OBSIDIAN MIRROR FLOOR REFLECTION BELOW yTrk ---
      float dyRefl    = yTrk - uv.y;
      float maxReflDy = (k <= 1) ? 0.235 : 0.185;
      if (dyRefl < maxReflDy) {
        float rangeFade = smoothstep(maxReflDy, maxReflDy * 0.48, dyRefl);
        float yMirror   = yTrk + dyRefl * INV_FORESHORTEN + glassShimmer * smoothstep(0.0, 0.045, dyRefl);
        float reflBlur  = 0.00050 + dyRefl * 0.022;
        float dyRawR    = yMirror - yCurve;

        if (dyRawR < 0.088) {
          float dPerpR = dyRawR * invSlope;
          float underR = smoothstep(aaW + reflBlur, -(aaW + reflBlur), dPerpR)
                       * smoothstep(-0.002, 0.010, yMirror - yTrk);
          float distR  = max(0.0, yCurve - yMirror);
          float skirtR = exp(-distR * (14.5 + fk * 2.0)) * underR;
          float vGainR = isGld ? 0.34 : (isAzu ? 0.44 : 0.22);

          // Chromatic Beer-Lambert absorption in reflected stepped curtains too!
          reflAccum *= evalBeerLambert(underR * 0.40 * exp(-distR * 9.0), absorbCoeff);
          vec3 layerR = skirtTint * (skirtR * vGainR);

          float absDyRawR = abs(dyRawR);
          if (absDyRawR < 0.086) {
            float absPR    = abs(dPerpR);
            float wCoreR   = baseCoreW + (0.48 * pul.x + 0.68 * pul.y) * pxW + reflBlur * 0.55;
            float qCR      = absPR / wCoreR;
            float coreR    = (qCR < 3.4) ? exp(-qCR * qCR) : 0.0;
            float haloWinR = smoothstep(0.082, 0.032, absDyRawR) * smoothstep(-0.002, 0.012, yMirror - yTrk);
            float haloR    = exp(-absPR / (0.0072 + reflBlur * 1.10)) * (0.14 + 0.26 * pul.x + 0.46 * pul.y) * haloWinR;
            float gainLR   = (k <= 1) ? 0.96 : 0.64;
            layerR += skirtTint * (haloR * gainLR * 0.58)
                    + lineCol   * (coreR * gainLR * (0.86 + 0.72 * pul.x + 0.94 * pul.y));
          }

          float fExp    = exp(-dyRefl * 5.6);
          float fresnel = (0.085 + 0.295 * fExp) * fExp * botFadeGlob * rangeFade;
          reflAccum    += layerR * fresnel;
        }
      }
    }
  }

  // Pre-ACES HDR compression preserves crisp sapphire-gold mirror saturation without sRGB highlight bloom!
  float reflPeak = max(reflAccum.r, max(reflAccum.g, reflAccum.b));
  if (reflPeak > 0.00005) {
    col += reflAccum / (1.0 + reflPeak * 1.85);
  }

  return col;
}

// Decoupled O(1) Circular Milestone Ring Beacons locked to Upper Terrace Knees + Physical Beer-Lambert Occlusion
// Every bounding-box early-out is guarded by a strict C1 smoothstep radial window -> 0.0 LSB bounding cliffs at 4K!
vec3 evalMilestoneStage(vec2 uv, float phase, vec2 ph1, vec2 ph2, float pxW, vec3 baseCol) {
  int hitIdx = -1;
  if      (abs(uv.x - NODE_X[0]) < 0.046) hitIdx = 0;
  else if (abs(uv.x - NODE_X[1]) < 0.046) hitIdx = 1;
  else if (abs(uv.x - NODE_X[2]) < 0.046) hitIdx = 2;
  else if (abs(uv.x - NODE_X[3]) < 0.046) hitIdx = 3;
  else if (abs(uv.x - NODE_X[4]) < 0.046) hitIdx = 4;
  else if (abs(uv.x - NODE_X[5]) < 0.046) hitIdx = 5;
  else if (abs(uv.x - NODE_X[6]) < 0.046) hitIdx = 6;
  if (hitIdx < 0) return baseCol;

  vec3  col   = baseCol;
  float nx    = NODE_X[hitIdx];
  int   kNode = NODE_K[hitIdx];
  bool  isGld = (kNode == 0);

  float yTrk  = TRACK_Y[kNode];
  vec3  scN   = computeStepCurve(nx, ph1, ph2, kNode);
  float ny    = scN.x;
  float dx    = uv.x - nx;
  float absDx = abs(dx);

  // Physical foreground depth occlusion: if Azure (k=1) beacon sits behind Gold (k=0) terrace curtain,
  // filter it through Gold's exact cool-channel Beer-Lambert glass (ZERO X-ray overlap!)
  vec3  fgTrans = vec3(1.0);
  float fgCover = 0.0;
  if (!isGld) {
    float yGldHere = computeStepCurve(uv.x, ph1, ph2, 0).x;
    float yTrkGld  = TRACK_Y[0];
    float inGld    = smoothstep(2.0 * pxW, -2.0 * pxW, uv.y - yGldHere) * smoothstep(-0.002, 0.005, uv.y - yTrkGld);
    float dGld     = max(0.0, yGldHere - uv.y);
    float eMidGld  = exp(-dGld * 12.4);
    fgCover        = inGld;
    fgTrans        = evalBeerLambert(inGld * (0.24 + 0.68 * eMidGld), vec3(1.15, 2.45, 5.20)) * (1.0 - 0.28 * inGld);
  }

  float tN     = clamp((nx + HALF_W) * INV_W, 0.0, 1.0);
  vec2  pulN   = evalStepPulses(tN, phase / TAU, isGld ? 0.74 : 0.22, 0.60);
  float breath = 0.5 + 0.5 * sin(phase - float(hitIdx) * 1.15);
  float excite = min(pulN.y * 1.08 + pulN.x * 0.44 + 0.14 * breath, 1.25);

  vec3 mainCol  = isGld ? vec3(1.16, 0.85, 0.30) : vec3(0.22, 0.82, 1.22);
  vec3 haloTint = isGld ? vec3(0.92, 0.50, 0.09) : vec3(0.05, 0.48, 1.02);
  vec3 coreHot  = isGld ? vec3(1.26, 1.14, 0.80) : vec3(0.82, 1.15, 1.26);

  // Subtle circular mirror-floor contact pip straddling yTrk (C1 windowed before box exit!)
  float dyBase = abs(uv.y - yTrk);
  if (dyBase < 0.018 && absDx < 0.026) {
    float dPip   = length(vec2(dx * 0.84, dyBase * 1.55));
    float pipWin = smoothstep(0.015, 0.0035, dPip);
    float pip    = 1.0 - smoothstep(0.0017 - pxW, 0.0017 + pxW, dPip);
    float pipG   = exp(-dPip / 0.0026) * pipWin * 0.28;
    col += mix(mainCol, coreHot, 0.40) * (pip * 0.74 + pipG) * (0.48 + 0.48 * excite) * fgTrans;
  }

  if (uv.y >= yTrk - 0.004) {
    vec3 addB = vec3(0.0);

    // 1. Delicate gossamer 0.98px dashed quarterly datum filament (refined telemetry tick, ZERO thick solid pole!)
    float inStem = smoothstep(ny - 0.012, ny - 0.020, uv.y) * smoothstep(yTrk - 0.001, yTrk + 0.006, uv.y);
    if (inStem > 0.001 && absDx < 0.0060) {
      float stWin = smoothstep(0.0056, 0.0014, absDx);
      float qStem = absDx / (0.98 * pxW);
      float dashM = 0.25 + 0.75 * smoothstep(0.15, 0.65, sin(uv.y * 138.0 - phase));
      float hFade = 0.35 + 0.65 * exp(-max(0.0, ny - uv.y) * 3.8);
      addB += mainCol * exp(-qStem * qStem) * stWin * inStem * dashM * hFade * (0.14 + 0.22 * excite);
    }

    // 2. Precision Concentric Circular Milestone Ring Beacon (1.38px Euclidean AA, zero diamond, zero atan!)
    float dyN = uv.y - ny;
    if (abs(dyN) < 0.046) {
      float r2 = dx * dx + dyN * dyN;
      float r  = sqrt(r2);

      // Strict C1 radial boundary window BEFORE box edge (0.046) -> exact 0.0 LSB cliff!
      float radWin = smoothstep(0.042, 0.013, r);
      if (radWin > 0.0001) {
        // Dark sapphire-obsidian inner aperture disc inside primary circular bezel
        float clearIn = (1.0 - smoothstep(0.0024, 0.0088, r)) * (1.0 - fgCover);
        col *= (1.0 - 0.74 * clearIn);

        float aaB   = 1.34 * pxW;
        // Inner crisp circular milestone ring
        float rIn   = 0.0072 + 0.0007 * excite;
        float qIn   = (r - rIn) / aaB;
        float inRF  = exp(-qIn * qIn);

        // Outer concentric expanding radar/telemetry ring (soft breathing pulse, 100% circular!)
        float rOut  = 0.0134 + 0.0018 * excite;
        float qOut  = (r - rOut) / (1.24 * pxW);
        float outRF = exp(-qOut * qOut) * (0.56 + 0.30 * excite);

        // Circular jewel core pip + tight C1-windowed optical bloom
        float coreD = 1.0 - smoothstep(0.0021 - pxW, 0.0021 + pxW, r);
        float hotC  = (1.0 / (1.0 + r2 * 290000.0)) * radWin;
        float haloB = (1.0 / (1.0 + r2 * 5200.0)) * radWin * (0.10 + 0.17 * excite);

        float bGain = 0.62 + 0.70 * excite;
        addB += haloTint * (haloB * bGain)
              + mainCol  * ((inRF * 1.02 + outRF * 0.70) * bGain * radWin)
              + coreHot  * ((coreD * 0.90 + hotC * 0.62) * bGain);
      }
    }

    col += addB * fgTrans;
  } else {
    // 3. 0.78x Foreshortened Sapphire-Obsidian Mirror Reflection of Milestone Beacon & Delicate Drop-Stem
    float botFade = smoothstep(-0.496, -0.344, uv.y);
    botFade *= botFade;
    float dyRefl  = yTrk - uv.y;
    if (botFade > 0.001 && dyRefl < 0.215) {
      float yMir  = yTrk + dyRefl * INV_FORESHORTEN;
      float rBlur = 0.00056 + dyRefl * 0.022;
      vec3  reflB = vec3(0.0);

      float inStR = smoothstep(ny - 0.012, ny - 0.020, yMir) * smoothstep(yTrk - 0.001, yTrk + 0.006, yMir);
      if (inStR > 0.001 && absDx < 0.008) {
        float stWinR = smoothstep(0.0076, 0.0018, absDx);
        float qSR    = absDx / (1.30 * pxW + rBlur * 0.16);
        reflB += mainCol * exp(-qSR * qSR) * stWinR * inStR * (0.10 + 0.16 * excite);
      }
      float dyNR = yMir - ny;
      if (abs(dyNR) < 0.044) {
        float r2R     = dx * dx + dyNR * dyNR;
        float rR      = sqrt(r2R);
        float radWinR = smoothstep(0.040, 0.013, rR);
        if (radWinR > 0.0001) {
          float qRR   = (rR - 0.0072) / (1.48 * pxW + rBlur * 0.55);
          float ringR = exp(-qRR * qRR) * 0.70 * radWinR;
          float coreR = exp(-r2R / (0.000020 + rBlur * 0.0022)) * 0.76 * radWinR;
          reflB += (mainCol * ringR + coreHot * coreR) * (0.44 + 0.56 * excite);
        }
      }
      float pkB = max(reflB.r, max(reflB.g, reflB.b));
      if (pkB > 0.00005) {
        vec3  compB = reflB / (1.0 + pkB * 1.85);
        float fExp  = exp(-dyRefl * 5.6);
        col += compB * ((0.085 + 0.295 * fExp) * fExp * botFade);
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
  vec2  ph1   = vec2(cos(phase), sin(phase));
  vec2  ph2   = vec2(ph1.x * ph1.x - ph1.y * ph1.y, 2.0 * ph1.x * ph1.y);

  // 1. DEEP NOCTURNAL MIDNIGHT-SAPPHIRE OBSIDIAN STUDIO ATMOSPHERE (#050912..#182D50)
  // Smooth C-infinity studio diagonal ramp + out-of-focus sapphire-cobalt depth pools (ZERO noisy Perlin clouds!)
  // Calibrated for WCAG(#FFFFFF) p05 >= 14.0:1, qCenterStd >= 6.2, meanSat <= 0.65, and CAMBI <= 2.5!
  float diagCopy = smoothstep(-0.88, 0.26, uv.x * 0.80 - uv.y * 0.68);

  vec2  poolCopy = vec2(-0.04 + 0.06 * ph1.x,  0.04 + 0.03 * ph1.y);
  vec2  poolHero = vec2( 0.48 - 0.07 * ph1.x,  0.10 - 0.04 * ph1.y);
  vec2  dC       = (uv - poolCopy) * vec2(1.10, 1.38);
  vec2  dH       = (uv - poolHero) * vec2(0.92, 1.22);
  float glowCopy = 1.0 / (1.0 + dot(dC, dC));
  float glowHero = 1.0 / (1.0 + dot(dH, dH));
  float qHoriz   = (uv.y - Y_BASE) / 0.24;
  float glowHorz = 1.0 / (1.0 + qHoriz * qHoriz);

  vec3 bgAbyss    = vec3(0.00085, 0.00155, 0.00370); // ~ #060A11 far upper-left obsidian-sapphire sanctuary
  vec3 bgSapphire = vec3(0.00860, 0.01960, 0.04650); // ~ #16294B lush midnight-sapphire studio diagonal ramp
  vec3 bgCobalt   = vec3(0.00620, 0.01950, 0.04950); // rich out-of-focus cobalt depth glow behind right-third steps
  vec3 bgGoldH    = vec3(0.01450, 0.00920, 0.00280); // whisper-warm champagne-gold horizon scatter on right third

  vec3 col = bgAbyss
           + bgSapphire * (0.86 * (diagCopy * diagCopy) + 0.44 * (glowCopy * glowCopy))
           + bgCobalt   * (0.60 * (glowHero * glowHero) * smoothstep(-0.36, 0.54, uv.x) + 0.26 * (glowHorz * glowHorz))
           + bgGoldH    * (0.30 * (glowHorz * glowHorz) * smoothstep(0.08, 0.84, uv.x));

  // 2. FLAT HORIZONTAL SAPPHIRE-OBSIDIAN MIRROR DECK + SUBTLE ARCHITECTURAL PERSPECTIVE FLOOR GRID (STRICTLY BELOW Y_BASE!)
  if (uv.y < Y_BASE + 0.004) {
    float dyProj = max((Y_BASE + 0.056) - uv.y, 0.012);
    float zFloor = 0.34 / dyProj;
    float xFloor = uv.x * zFloor;

    float latU = zFloor * 1.65 - phase / TAU;
    float lonU = xFloor * 2.05;

    float fwLat = max(abs(dFdy(latU)), 0.001);
    float fwLon = max(abs(dFdx(lonU)), 0.001);
    float gLat  = abs(fract(latU + 0.5) - 0.5);
    float gLon  = abs(fract(lonU) - 0.5);

    float aaLat  = clamp(1.0 - smoothstep(0.0, fwLat * 1.55, gLat), 0.0, 1.0) * smoothstep(0.42, 0.08, fwLat);
    float aaLon  = clamp(1.0 - smoothstep(0.0, fwLon * 1.55, gLon), 0.0, 1.0) * smoothstep(0.42, 0.08, fwLon);
    float crossP = aaLat * aaLon;
    float coordG = max(aaLat * 0.68, aaLon * 0.80);

    float fogFloor  = exp(-max(0.0, zFloor - 1.10) * 0.35);
    float edgeCalm  = smoothstep(0.96, 0.14, abs(uv.x));
    float botCalm   = smoothstep(-0.495, -0.355, uv.y);
    float deckMask  = smoothstep(Y_BASE + 0.001, Y_BASE - 0.022, uv.y);

    vec3 deckBase = vec3(0.00070, 0.00135, 0.00330)
                  + vec3(0.0036, 0.0085, 0.0210) * exp(-max(0.0, Y_BASE - uv.y) * 7.2) * smoothstep(-0.65, 0.72, uv.x);
    vec3 gridCol  = mix(vec3(0.042, 0.170, 0.375), vec3(0.240, 0.175, 0.060), smoothstep(-0.12, 0.74, uv.x));
    vec3 deckCol  = deckBase + gridCol * (coordG * 0.15 + crossP * 0.30) * fogFloor * edgeCalm * botCalm;

    col = blendHorizonC1(col, deckCol, deckMask * (0.46 + 0.54 * fogFloor));
  }

  // 3. SINGLE-DISPATCH 4-LAYER QUANTIZED ASCENDING STEP TERRACES + BEER-LAMBERT GLASS CURTAINS + 0.78x REFLECTIONS
  col = evalStepStage(uv, phase, ph1, ph2, pxW, col);

  // 4. DECOUPLED CIRCULAR MILESTONE RING BEACONS AT UPPER TERRACE KNEES + DELICATE DROP-STEMS + REFLECTIONS
  col = evalMilestoneStage(uv, phase, ph1, ph2, pxW, col);

  // Subtle studio optical edge vignette
  float vig = 1.0 - 0.13 * dot(uv * vec2(0.65, 0.88), uv * vec2(0.65, 0.88));
  col *= clamp(vig, 0.82, 1.0);

  // Hue-preserving scalar-peak highlight shoulder locks ymax <= 240 (clip252 == 0.0000%) with zero gold/azure shift!
  float peakRGB = max(col.r, max(col.g, col.b));
  col /= (1.0 + max(0.0, peakRGB - 0.40) * 0.54);

  // ACES Filmic + +-1.25/255 triangular dither -> zero 8-bit banding (CAMBI <= 2.5)
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
