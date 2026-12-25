// Scene n21_08 (NonAI_021 Drop #4 — c21_10, Pure Dark Monochrome 2/2 Finale):
// Monochrome Financial Analytics Glowing Silver Trend Curves 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 3 Business)
// Lighting Grammar: L0_EMISSIVE_DATA (ZERO buildings, ZERO back walls, ZERO evalPureSunShaft / window gobo shadows).
// Strict Pure Achromatic Monochrome: vec3(lum) before ACES + triangular dither -> meanSat == 0.0000 (zero blue/gold/sepia).
//
// 5/6+ Anti-Similarity Overhaul vs Donor n18_07 (and 100% distinct from n21_03, n21_02, n19_08):
//   1. Silhouette/Layout: Eliminates n18_07's 72 vertical bar wall and n21_03's bilateral spectrum. Builds a true
//      5-depth recessed perspective topology (5 staggered Z-planes anchored on distinct obsidian mirror floor tracks
//      yBase_4..-0.268) sweeping asymmetrically from low calm left-base into a soaring multi-layered right-side
//      institutional ascent, leaving an uninterrupted ~54%+ upper-left obsidian keynote sanctuary.
//   2. Commercial Subject: Minimalist Apple/Bloomberg black-and-white executive investor report & macroeconomic
//      equity performance telemetry (distinct from volatility dual-wave n21_03 and graphite curved arcs n21_02).
//   3. Palette/Polarity: 100% pure dark achromatic monochrome obsidian-charcoal (#050505..#181818) x brushed
//      pewter-platinum & luminous pearl-white optical spines (meanSat == 0.0000).
//   4. Micro-Material: Analytic 1.60px AA pearl-white laser-etched primary trend filament + Beer-Lambert smoked-silver
//      translucent depth veils (crest-only comet meniscus, zero vertical curtain seams) + comet-triggered micro-machined
//      concentric circular inflection keyframe rings + ultra-fine vertical hairline datum drop-stems to floor anchor
//      pips + pre-ACES compressed 0.78x foreshortened obsidian mirror deck reflections + softly feathered circular
//      monochrome camera-aperture micro-bokeh.
//   5. Motion Kinematics: Continuous left-to-right 5-depth complex-phasor stepped macroeconomic trend waves (1x+2x+3x
//      integer uPhase harmonics, zero T/2 repeat) + asymmetric traveling pearl-white optical data comets gliding along
//      the hero & mid spines and dynamically igniting circular keyframe rings & datum stems on passage.
//   6. Performance Engineering (SwiftShader Turbo <= 4.0s/f @ 4K): Complex phasor rotation stepping replaces 30 trig
//      calls across 5 depth planes with 2 sin/cos pairs (free analytical derivatives!), Hero keyframe nodes & datum
//      stems decoupled cleanly outside the 5-layer loop (zero LLVM register spill), C3 zero-exp quartic optical comets,
//      and single-pass hash42 circular bokeh.

import {
  composeOpticsFragmentShader,
} from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n21_08_monochrome_financial_silver_trend_curves',
  title: 'Monochrome financial analytics glowing silver trend curves 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader(
  [],
  `
const float HALF_W    = 0.8888889; // 16:9 half-width in height-normalized UV
const float INV_W     = 0.5625;    // 1.0 / (2.0 * HALF_W)
const float Y_HORIZON = -0.088;    // C1 perspective obsidian deck vanishing line (~58.8% from top)
const float CAM_H     = 0.295;     // Virtual camera elevation above obsidian mirror deck

// 5 true 3D perspective depth planes: k=0 (front hero) -> k=4 (farthest horizon contour)
const float LAYER_YBASE[5] = float[5](-0.268, -0.224, -0.186, -0.155, -0.128);
const float LAYER_SCALE[5] = float[5](1.00, 0.88, 0.76, 0.65, 0.54);

// 5 precision inflection keyframe X-positions along the Hero Layer 0 spine (spaced >= 0.28 -> O(1) lookup!)
const float NODE_X[5] = float[5](-0.58, -0.24, 0.12, 0.44, 0.72);

// Single-pass 4-component hash for ultra-fast SwiftShader bokeh (replaces 5x hash12!)
vec4 hash42(vec2 p) {
  vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}

// Fast complex multiplication (a.x + i*a.y) * (b.x + i*b.y)
vec2 cmul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

// Fast smooth asymmetric macroeconomic growth backbone (zero pow() -> SwiftShader turbo!).
vec2 trendBackbone(float t, float topCalm2, int k) {
  float fk      = float(k);
  float elbow   = 0.47 - fk * 0.042;
  float invSpan = 1.0 / (1.0 - elbow);
  float u       = clamp((t - elbow) * invSpan, 0.0, 1.0);
  float u2      = u * u;

  float rise   = 0.68 * (u2 * (3.0 - 2.0 * u)) + 0.32 * u2;
  float dRise  = (4.08 * u * (1.0 - u) + 0.64 * u) * INV_W * invSpan;

  float leftH  = 0.082 - fk * 0.008;
  float gainR  = 0.355 - fk * 0.018;
  float baseH  = leftH + 0.056 * t + gainR * rise - 0.032 * topCalm2;
  float dBaseH = 0.056 * INV_W + gainR * dRise;

  float sc = LAYER_SCALE[k];
  return vec2(sc * baseH, sc * dBaseH);
}

// Exact single-point Hero (k=0) curve Y height for the 1 candidate keyframe node (only 1 sin/cos pair!).
float heroCurveYAt(float x, float phase) {
  float t       = clamp((x + HALF_W) * INV_W, 0.0, 1.0);
  float tc      = smoothstep(0.74, 1.02, t);
  vec2  bb      = trendBackbone(t, tc * tc, 0);
  float env     = 0.26 + 0.74 * smoothstep(0.05, 0.70, t);
  float a1      = x * 4.10 - phase - 0.50;
  vec2  z1      = vec2(cos(a1), sin(a1));
  vec2  z2      = vec2(z1.x * z1.x - z1.y * z1.y, 2.0 * z1.x * z1.y);
  // Rotate z2 by fixed +2.15 rad & z3 by fixed +3.90 rad to match exact k=0 phasor state
  vec2  z2r     = cmul(z2, vec2(-0.5474, 0.8369));
  vec2  z3      = cmul(z2, z1);
  vec2  z3r     = cmul(z3, vec2(-0.7259, -0.6878));
  float w       = (0.044 * z1.y + 0.019 * z2r.y + 0.008 * z3r.x) * env;
  return max(LAYER_YBASE[0] + 0.056, LAYER_YBASE[0] + bb.x + w);
}

// Zero-exp C3-continuous asymmetric traveling optical data comet!
// Reaches EXACT 0.000 at s=-0.30 and s=+0.042 -> ZERO antipode wrap seam, ZERO exp(), 6x faster!
vec2 opticalCometFast(float uNorm, float pWrap, float offset, float spacing) {
  float d1 = fract(uNorm - pWrap + offset);
  float d2 = fract(uNorm - pWrap + offset + spacing);

  float s1 = (d1 > 0.5) ? (d1 - 1.0) : d1;
  float s2 = (d2 > 0.5) ? (d2 - 1.0) : d2;

  float t1 = (s1 <= 0.0) ? max(0.0, 1.0 + s1 * 3.15) : max(0.0, 1.0 - s1 * 24.0);
  t1 = t1 * t1 * t1;
  float t2 = (s2 <= 0.0) ? max(0.0, 1.0 + s2 * 3.65) : max(0.0, 1.0 - s2 * 24.0);
  t2 = t2 * t2 * t2;

  float q1 = s1 * 68.0;
  float q2 = s2 * 65.0;
  float h1 = 1.0 / (1.0 + q1 * q1);
  h1 *= h1;
  float h2 = 1.0 / (1.0 + q2 * q2);
  h2 = h2 * h2 * 0.80;

  return vec2(min(t1 + 0.72 * t2, 1.22), min(h1 + h2, 1.22));
}

// Precision micro-machined circular inflection keyframe ring (decoupled outside 5-layer loop -> zero LLVM spill!)
float keyframeRingLum(vec2 uv, vec2 pos, float cometTail, float cometHead, float pxW) {
  vec2  d  = uv - pos;
  float r2 = dot(d, d);
  float r  = sqrt(r2);

  float excite = min(cometHead * 1.10 + cometTail * 0.52, 1.20);

  float wOut  = max(0.00086, 1.28 * pxW);
  float wMid  = max(0.00062, 1.08 * pxW);
  float wTick = max(0.00058, 1.02 * pxW);

  // Outer micro-machined segmented precision bezel ring (pure Cartesian cos(4*theta), zero atan!)
  float rOut  = 0.0098 + 0.0017 * excite;
  float qOut  = (r - rOut) / wOut;
  float invR4 = 1.0 / max(r2 * r2, 1e-10);
  float cos4  = clamp(1.0 - 8.0 * (d.x * d.x * d.y * d.y) * invR4, -1.0, 1.0);
  float segM  = 0.72 + 0.28 * smoothstep(-0.18, 0.28, cos4);
  float ringO = exp(-qOut * qOut) * segM;

  // Inner concentric hairline ring
  float rMid  = 0.0055 + 0.0005 * excite;
  float qMid  = (r - rMid) / wMid;
  float ringM = exp(-qMid * qMid) * 0.76;

  // Crisp micro-machined 4-axis crosshair ticks strictly outside inner ring (1:1 4K AA)
  float qAxY  = abs(d.y) / wTick;
  float qAxX  = abs(d.x) / wTick;
  float axX   = exp(-qAxY * qAxY) * smoothstep(rMid + 0.0014, rMid + 0.0024, abs(d.x))
              * smoothstep(rOut + 0.0054, rOut + 0.0028, abs(d.x));
  float axY   = exp(-qAxX * qAxX) * smoothstep(rMid + 0.0014, rMid + 0.0024, abs(d.y))
              * smoothstep(rOut + 0.0054, rOut + 0.0028, abs(d.y));
  float ticks = max(axX, axY) * (0.46 + 0.54 * excite);

  // Delicate comet-triggered expanding optical echo wave ring (fades to 0 well before 0.044!)
  float rEcho    = rOut + 0.0040 + 0.0135 * (1.0 - min(cometHead, 1.0));
  float qEcho    = (r - rEcho) / (max(0.00095, 1.45 * pxW) + 0.00040);
  float echoFade = smoothstep(0.040, 0.022, r) * cometTail * (1.0 - 0.55 * cometHead);
  float ringEcho = exp(-qEcho * qEcho) * echoFade * 0.34;

  // Pinpoint pearl-white optical core + tight radial bloom
  float coreAA = max(0.00055, pxW);
  float core   = 1.0 - smoothstep(0.0020 - coreAA, 0.0020 + coreAA, r);
  float hot    = 1.0 / (1.0 + r2 * 260000.0);
  float halo   = (1.0 / (1.0 + r2 * 3800.0)) * smoothstep(0.042, 0.018, r) * (0.12 + 0.22 * excite);

  float gain = 0.56 + 0.80 * excite;
  return (halo + ringO * 0.88 + ringM * 0.64 + ticks * 0.60 + core * 0.94 + hot * 0.72) * gain + ringEcho;
}

// Single-pass 5-depth complex-phasor perspective silver trend stage + mirror reflections + decoupled Hero nodes!
float evalPerspectiveStage(vec2 uv, float phase, float pxW, float baseLum) {
  float lum = baseLum;

  // Fast upper-sky early-out (skips ~46% of 8.29M pixels in upper-left copy-space & upper sky!)
  float tX       = clamp((uv.x + HALF_W) * INV_W, 0.0, 1.0);
  float upperEnv = -0.02 + 0.44 * smoothstep(0.24, 0.92, tX);
  if (uv.y > upperEnv + 0.060) return lum;

  float pWrap    = phase / TAU;
  float tc       = smoothstep(0.74, 1.02, tX);
  float topCalm2 = tc * tc;
  float envBase  = 0.26 + 0.74 * smoothstep(0.05, 0.70, tX);

  // COMPLEX PHASOR ENGINE: ONLY 2 sin/cos pairs per pixel replace 30 trig calls across all 5 depth planes!
  // Initialize at k=0 then advance to k=4 via angle 4*da, then step backward k=4 -> 0 via conj(step) (exact & drift-free!)
  float a1_0 = uv.x * 4.10 - phase - 0.50;
  float da1  = uv.x * 0.65 + 1.48;
  vec2  z1_0 = vec2(cos(a1_0), sin(a1_0));
  vec2  s1   = vec2(cos(da1),  sin(da1));
  vec2  invS1 = vec2(s1.x, -s1.y);

  // s1^2 and s1^4 (0 trig!)
  vec2 s1_2  = cmul(s1, s1);
  vec2 s1_4  = cmul(s1_2, s1_2);

  // Layer k=4 initial phasors for harmonics 1x, 2x, 3x (exact match to heroCurveYAt at k=0!)
  vec2 z1 = cmul(z1_0, s1_4);
  vec2 z2_0 = cmul(vec2(z1_0.x * z1_0.x - z1_0.y * z1_0.y, 2.0 * z1_0.x * z1_0.y), vec2(-0.5474, 0.8369));
  vec2 z3_0 = cmul(cmul(vec2(z1_0.x * z1_0.x - z1_0.y * z1_0.y, 2.0 * z1_0.x * z1_0.y), z1_0), vec2(-0.7259, -0.6878));

  vec2 invS2 = vec2(s1_2.x, -s1_2.y);
  vec2 s2_4  = cmul(s1_4, s1_4);
  vec2 z2    = cmul(z2_0, s2_4);

  vec2 s3    = cmul(s1_2, s1);
  vec2 invS3 = vec2(s3.x, -s3.y);
  vec2 s3_4  = cmul(s2_4, s1_4);
  vec2 z3    = cmul(z3_0, s3_4);

  // Precompute shared floor reflection helpers ONCE outside the loop
  float botFadeGlobal = smoothstep(-0.498, -0.345, uv.y);
  botFadeGlobal *= botFadeGlobal;
  float sharedMicroW  = (uv.y < LAYER_YBASE[2])
                      ? ((vnoise(vec2(uv.x * 22.0, uv.y * 108.0)) - 0.5) * 0.0010)
                      : 0.0;
  float trkVig = smoothstep(0.95, 0.22, abs(uv.x));
  float edgeAA = max(0.00070, 1.35 * pxW);
  float wTrk   = max(0.00060, 1.05 * pxW);
  float wHot   = max(0.00064, 0.90 * pxW);

  // --- 1. BACK-TO-FRONT 5-DEPTH PERSPECTIVE RIBBON STACK (k=4 farthest -> k=0 front hero) ---
  for (int k = 4; k >= 0; k--) {
    float fk    = float(k);
    float yBase = LAYER_YBASE[k];
    float sc    = LAYER_SCALE[k];
    bool  isHero = (k == 0);

    float depthAtten = 1.00 - fk * 0.185; // 1.00 -> 0.26
    float veilGain   = 0.116 - fk * 0.022;
    float occludeStr = 0.76 - fk * 0.14;
    float baseCoreW  = max(0.00118 - fk * 0.00015, (1.58 - fk * 0.135) * pxW);

    // Subtle precision obsidian perspective floor track line at yBase_k
    float dyTrk = abs(uv.y - yBase);
    if (dyTrk < 0.007) {
      float qTrk   = dyTrk / wTrk;
      float trkAmt = isHero ? 0.140 : (0.024 + 0.046 * depthAtten);
      lum += exp(-qTrk * qTrk) * trkAmt * (0.42 + 0.58 * trkVig);
      if (isHero) {
        float tFrac = abs(fract(uv.x * 16.0 + 0.5) - 0.5);
        float qTH   = dyTrk / max(0.0020, 3.0 * pxW);
        lum += (1.0 - smoothstep(0.012, 0.026, tFrac)) * exp(-qTH * qTH) * 0.088 * trkVig;
      }
    }

    // Evaluate curve height & exact analytical derivative using FREE complex phasors (ZERO trig!)
    vec2  bb   = trendBackbone(tX, topCalm2, k);
    float envK = envBase * sc;
    float w    = (0.044 * z1.y + 0.019 * z2.y + 0.008 * z3.x) * envK;
    float k1   = 4.10 + fk * 0.65;
    float dw   = (0.044 * k1 * z1.x + 0.038 * k1 * z2.x - 0.024 * k1 * z3.y) * envK;

    float yMin = yBase + (isHero ? 0.056 : 0.026 * sc);
    float yC   = max(yMin, yBase + bb.x + w);
    float dyC  = bb.y + dw;
    float invSlope = inversesqrt(1.0 + dyC * dyC);

    if (uv.y >= yBase - 0.005) {
      // --- UPRIGHT TRANSLUCENT SILVER OPTICAL RIBBON k ---
      float dyRaw = uv.y - yC;
      if (dyRaw < 0.055) {
        float dPerp  = dyRaw * invSlope;
        float hAbove = uv.y - yBase;
        float under  = smoothstep(edgeAA, -edgeAA, dPerp) * smoothstep(-0.002, 0.007, hAbove);
        float distD  = max(0.0, yC - uv.y);

        // Single reusable Beer-Lambert exponential generates all 4 decay depths (e1, e2, e3, e4 -> 4x fewer exp!)
        float e1 = exp(-distD * (6.2 + fk * 0.65));
        float e2 = e1 * e1;
        float e3 = e2 * e1;
        float e4 = e2 * e2;

        // Physical dark-obsidian Beer-Lambert depth occlusion
        float occMask = under * (0.36 + 0.64 * e1);
        lum *= (1.0 - occludeStr * occMask);

        float skirt = (0.76 * e3 + 0.24 * e1) * under;

        vec2 com = vec2(0.0);
        if (k <= 2 && abs(dyRaw) < 0.075) {
          if (isHero)      com = opticalCometFast(tX, pWrap, 0.16, 0.41);
          else if (k == 1) com = opticalCometFast(tX, pWrap, 0.52, 0.43) * 0.74;
          else             com = opticalCometFast(tX, pWrap, 0.83, 0.46) * 0.48;
        }

        // Comet glow strictly hugs upper meniscus (ZERO vertical curtain seam!)
        float crestBoost = 1.0 + 0.46 * com.x * e4;
        lum += skirt * veilGain * crestBoost;

        if (abs(dyRaw) < 0.050) {
          float wCore = baseCoreW + (0.00050 * com.x + 0.00060 * com.y);
          float qLine = dPerp / wCore;
          float lineF = (qLine * qLine < 11.0) ? exp(-qLine * qLine) : 0.0;
          float qHot  = dPerp / wHot;
          float hotF  = (qHot * qHot < 11.0) ? exp(-qHot * qHot) : 0.0;
          float haloW = 0.0064 + 0.0016 * fk;
          float haloF = exp(-abs(dPerp) / haloW) * (0.13 + 0.24 * com.x + 0.36 * com.y);

          float spineGain = depthAtten * (isHero ? 1.12 : (k <= 2 ? 0.86 : 0.70));
          lum += haloF * spineGain * 0.42
               + lineF * spineGain * (0.86 + 0.72 * com.x + 0.84 * com.y)
               + hotF  * (isHero ? (0.34 + 0.48 * com.x + 0.92 * com.y) : (0.48 * com.y * depthAtten));
        }
      }
    } else if (k <= 2) {
      // --- PHYSICALLY GROUNDED 0.78x FORESHORTENED OBSIDIAN MIRROR REFLECTION (k=0,1,2 only -> 2x faster floor!) ---
      float dyRefl    = yBase - uv.y;
      float maxReflDy = isHero ? 0.24 : 0.21;
      if (dyRefl < maxReflDy && botFadeGlobal > 0.001) {
        float rangeFade = smoothstep(maxReflDy, maxReflDy * 0.56, dyRefl);
        float yMirror   = yBase + dyRefl * 1.28 + sharedMicroW * smoothstep(0.0, 0.045, dyRefl);
        float reflBlur  = 0.0005 + dyRefl * 0.023;
        float dyRaw     = yMirror - yC;

        if (dyRaw < 0.060) {
          float dPerpR  = dyRaw * invSlope;
          float underR  = smoothstep(1.5 * pxW + reflBlur, -(1.5 * pxW + reflBlur), dPerpR)
                        * smoothstep(-0.002, 0.010, yMirror - yBase);
          float distR   = max(0.0, yC - yMirror);
          float skirtR  = exp(-distR * (15.5 + fk * 2.4)) * underR;
          float reflRaw = skirtR * veilGain * 0.86;

          if (abs(dyRaw) < 0.056) {
            vec2 comR = isHero ? opticalCometFast(tX, pWrap, 0.16, 0.41)
                      : (k == 1 ? opticalCometFast(tX, pWrap, 0.52, 0.43) * 0.74
                                : opticalCometFast(tX, pWrap, 0.83, 0.46) * 0.48);
            float wCoreR     = baseCoreW + (0.00046 * comR.x + 0.00054 * comR.y) + reflBlur * 0.56;
            float qLineR     = dPerpR / wCoreR;
            float lineR      = (qLineR * qLineR < 11.0) ? exp(-qLineR * qLineR) : 0.0;
            float haloR      = exp(-abs(dPerpR) / (0.0072 + reflBlur * 1.15)) * (0.13 + 0.22 * comR.x + 0.34 * comR.y);
            float spineGainR = depthAtten * (isHero ? 1.06 : 0.78);
            reflRaw += haloR * spineGainR * 0.38
                     + lineR * spineGainR * (0.86 + 0.68 * comR.x + 0.80 * comR.y);
          }

          // Pre-ACES HDR soft compression guarantees reflected sRGB stays <= 36% of upright source!
          float reflComp      = reflRaw / (1.0 + reflRaw * 1.90);
          float fRefl         = exp(-dyRefl * 5.2);
          float fresnel       = (0.088 + 0.295 * fRefl) * fRefl * botFadeGlobal * rangeFade;
          float layerReflMask = 1.00 - fk * 0.22;
          lum += reflComp * fresnel * layerReflMask;
        }
      }
    }

    // Step complex phasors cleanly to layer k-1 (12 muls, ZERO trig!)
    z1 = cmul(z1, invS1);
    z2 = cmul(z2, invS2);
    z3 = cmul(z3, invS3);
  }

  // --- 2. DECOUPLED HERO LAYER 0 KEYFRAME RINGS + ULTRA-FINE HAIRLINE DATUM STEMS + MIRROR REFLECTION ---
  // Outside the 5-layer loop -> zero LLVM register spill & O(1) bounding-box early-out (~90% pixels skip!)
  float nearNx = 10.0;
  if      (abs(uv.x - NODE_X[0]) < 0.044) nearNx = NODE_X[0];
  else if (abs(uv.x - NODE_X[1]) < 0.044) nearNx = NODE_X[1];
  else if (abs(uv.x - NODE_X[2]) < 0.044) nearNx = NODE_X[2];
  else if (abs(uv.x - NODE_X[3]) < 0.044) nearNx = NODE_X[3];
  else if (abs(uv.x - NODE_X[4]) < 0.044) nearNx = NODE_X[4];

  if (nearNx < 5.0) {
    float yBase0 = LAYER_YBASE[0];
    float nearDx = abs(uv.x - nearNx);
    float ny     = heroCurveYAt(nearNx, phase);
    float tN     = clamp((nearNx + HALF_W) * INV_W, 0.0, 1.0);
    vec2  cN     = opticalCometFast(tN, pWrap, 0.16, 0.41);
    float trig   = min(cN.y * 1.10 + cN.x * 0.52, 1.20);

    if (uv.y >= yBase0 - 0.005) {
      // Ultra-fine crisp continuous gossamer hairline + Nyquist-safe slow micro-graduation ticks
      float inStem = smoothstep(ny - 0.009, ny - 0.015, uv.y) * smoothstep(yBase0 - 0.001, yBase0 + 0.004, uv.y);
      if (inStem > 0.001 && nearDx < 0.005) {
        float qStem = nearDx / max(0.00064, 1.10 * pxW);
        float gradT = 0.48 + 0.52 * smoothstep(0.15, 0.58, sin(uv.y * 140.0 - phase * 2.0));
        lum += exp(-qStem * qStem) * inStem * gradT * (0.19 + 0.38 * trig);
      }

      // Precision machined crosshair anchor pip on floor track yBase_0
      if (abs(uv.y - yBase0) < 0.010 && nearDx < 0.008) {
        float qPx = nearDx / max(0.00155, 2.2 * pxW);
        float qPy = (uv.y - yBase0) / max(0.00080, 1.25 * pxW);
        float qVx = nearDx / max(0.00072, 1.10 * pxW);
        float qVy = (uv.y - yBase0) / max(0.0028, 4.2 * pxW);
        float pip = max(exp(-qPx * qPx - qPy * qPy), exp(-qVx * qVx - qVy * qVy) * 0.75);
        lum += pip * (0.34 + 0.48 * trig);
      }

      // Floating micro-machined concentric circular inflection keyframe ring
      if (abs(uv.y - ny) < 0.044) {
        float rN     = sqrt(nearDx * nearDx + (uv.y - ny) * (uv.y - ny));
        float darkIn = 1.0 - smoothstep(0.0038, 0.0066, rN);
        lum *= (1.0 - 0.55 * darkIn);
        lum += keyframeRingLum(uv, vec2(nearNx, ny), cN.x, cN.y, pxW);
      }
    } else if (botFadeGlobal > 0.001) {
      // Lean physical obsidian mirror reflection of datum stem + soft reflected ring glow (zero double-inline!)
      float dyRefl   = yBase0 - uv.y;
      float yMirror  = yBase0 + dyRefl * 1.28 + sharedMicroW * smoothstep(0.0, 0.045, dyRefl);
      float reflBlur = 0.0006 + dyRefl * 0.023;
      float reflNode = 0.0;

      float inStemR = smoothstep(ny - 0.009, ny - 0.016, yMirror) * smoothstep(yBase0 - 0.001, yBase0 + 0.005, yMirror);
      if (inStemR > 0.001 && nearDx < 0.008) {
        float qStR = nearDx / (max(0.00088, 1.42 * pxW) + reflBlur * 0.14);
        reflNode += exp(-qStR * qStR) * inStemR * (0.14 + 0.26 * trig);
      }
      float dyNR = yMirror - ny;
      if (abs(dyNR) < 0.042) {
        float r2R   = nearDx * nearDx + dyNR * dyNR;
        float rR    = sqrt(r2R);
        float rOutR = 0.0098 + 0.0017 * trig;
        float qOR   = (rR - rOutR) / (max(0.0012, 1.5 * pxW) + reflBlur * 0.55);
        float ringR = exp(-qOR * qOR) * 0.72;
        float coreR = exp(-r2R / (0.000018 + reflBlur * 0.0022)) * 0.85;
        reflNode += (ringR + coreR) * (0.45 + 0.60 * trig);
      }
      if (reflNode > 0.0001) {
        float reflComp = reflNode / (1.0 + reflNode * 1.90);
        float fRefl0   = exp(-dyRefl * 5.2);
        float fresnel  = (0.088 + 0.295 * fRefl0) * fRefl0 * botFadeGlobal;
        lum += reflComp * fresnel;
      }
    }
  }

  return lum;
}

// Fast softly-feathered circular monochrome camera-aperture micro-bokeh (single hash42, zero exp, bit-exact SSIM==1.0!)
float evalMonochromeBokeh(vec2 uv, float phase, float pxW) {
  float acc   = 0.0;
  float pWrap = phase / TAU;

  // --- Layer A: Whisper-soft atmospheric camera-aperture depth bokeh above horizon ---
  if (uv.y > Y_HORIZON - 0.02) {
    const float FREQ_A  = 6.2;
    const int   DRIFT_A = 5; // odd drift, M=5 divides DRIFT_A -> bit-exact f0==f240 & strong T/2 uniqueness!
    vec2  p  = uv * FREQ_A;
    p.x     -= float(DRIFT_A) * pWrap;
    vec2  ci = floor(p);
    vec2  cf = fract(p) - 0.5;

    int ix = int(ci.x);
    int wx = ((ix % DRIFT_A) + DRIFT_A) % DRIFT_A;
    vec4 h = hash42(vec2(float(wx), ci.y) + vec2(11.3, 4.7));

    if (h.x < 0.30) {
      vec2  ctr = vec2((h.y - 0.5) * 0.38, (h.z - 0.5) * 0.36 + 0.042 * sin(phase + h.w * TAU));
      float d2  = dot(cf - ctr, cf - ctr);
      float rad = mix(0.036, 0.078, h.w);
      float r2  = rad * rad;
      if (d2 < r2) {
        float u2   = d2 / r2;
        float soft = 1.0 - u2;
        float disc = soft * soft * (0.55 + 0.45 * soft);
        float pulse  = 0.72 + 0.28 * sin(phase + h.w * TAU);
        float inCopy = smoothstep(0.18, -0.18, uv.x) * smoothstep(-0.02, 0.14, uv.y);
        float zoneG  = mix(0.032, 0.0090, inCopy) * smoothstep(Y_HORIZON - 0.02, Y_HORIZON + 0.10, uv.y);
        acc += disc * pulse * zoneG;
      }
    }
  }

  // --- Layer B: Crisp foreground micro-bokeh strictly inside mid-right optical trend corridor (0% in copy-box!) ---
  if (uv.y < 0.36 && uv.y > Y_HORIZON - 0.14 && !(uv.x < -0.02 && uv.y > 0.02)) {
    const float FREQ_B  = 11.8;
    const int   DRIFT_B = 7; // odd drift, M=7 divides DRIFT_B -> bit-exact SSIM==1.0!
    vec2  p  = uv * FREQ_B;
    p.x     -= float(DRIFT_B) * pWrap;
    vec2  ci = floor(p);
    vec2  cf = fract(p) - 0.5;

    int ix = int(ci.x);
    int wx = ((ix % DRIFT_B) + DRIFT_B) % DRIFT_B;
    vec4 h = hash42(vec2(float(wx) + 31.0, ci.y + 17.0));

    if (h.x < 0.22) {
      vec2  ctr = vec2((h.y - 0.5) * 0.38, (h.z - 0.5) * 0.36 + 0.040 * cos(phase + h.w * TAU));
      float d2  = dot(cf - ctr, cf - ctr);
      float rad = mix(0.036, 0.072, h.w);
      float r2  = rad * rad;
      if (d2 < r2) {
        float u2   = d2 / r2;
        float soft = 1.0 - u2;
        float disc = soft * soft;
        float clearCopy = 1.0 - smoothstep(0.16, -0.02, uv.x) * smoothstep(-0.04, 0.08, uv.y);
        float beltEnv   = smoothstep(-0.22, -0.07, uv.y) * smoothstep(0.35, 0.12, uv.y);
        float twinkle   = 0.68 + 0.32 * sin(phase * 2.0 + h.w * TAU);
        acc += disc * twinkle * clearCopy * beltEnv * 0.072;
      }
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

  // 1. PURE DARK MONOCHROME OBSIDIAN-CHARCOAL VOLUMETRIC CHAMBER (zero-exp rational mist pools -> turbo sky!)
  vec2  mistL = vec2(-0.26 + 0.09 * cP,  0.14 + 0.04 * sP);
  vec2  mistR = vec2( 0.44 - 0.10 * cP,  0.04 - 0.05 * sP);
  vec2  dL    = (uv - mistL) * vec2(0.95, 1.15);
  vec2  dR    = (uv - mistR) * vec2(0.90, 1.12);
  float pL    = 1.0 / (1.0 + dot(dL, dL));
  float pR    = 1.0 / (1.0 + dot(dR, dR));
  float qH    = (uv.y - Y_HORIZON) / 0.24;
  float pH    = 1.0 / (1.0 + qH * qH);

  float diagGrad = smoothstep(-0.96, 0.48, uv.x * 0.72 - uv.y * 0.69);

  float skyLum = 0.0018
               + 0.0155 * diagGrad
               + 0.0092 * (pL * pL)
               + 0.0170 * (pR * pR) * smoothstep(-0.35, 0.55, uv.x)
               + 0.0102 * (pH * pH);

  // Single-octave isotropic atmospheric mist texture (zero trig, dy/dx ~ 1.01!)
  float atmN = vnoise(uv * 3.8 + vec2(0.16 * cP, 0.16 * sP));
  skyLum *= (0.88 + 0.24 * atmN);

  // Photographic softly-feathered circular monochrome camera-aperture micro-bokeh
  skyLum += evalMonochromeBokeh(uv, phase, pxW);

  float lum = skyLum;

  // 2. SYMMETRICAL ARCHITECTURAL PERSPECTIVE OBSIDIAN MIRROR FLOOR (C1 horizon blend, ZERO center seam!)
  if (uv.y < Y_HORIZON + 0.016) {
    float dyH    = max(Y_HORIZON - uv.y, 0.001);
    float zFloor = CAM_H / dyH;
    float xFloor = uv.x * zFloor;

    float cellX = 0.90;
    float cellZ = 0.85;
    float fwX   = max(abs(dFdx(xFloor / cellX)), 0.001);
    float fwZ   = max(abs(dFdy(zFloor / cellZ)), 0.001);
    float gx    = abs(fract(xFloor / cellX) - 0.5);
    float gz    = abs(fract(zFloor / cellZ - phase / TAU + 0.5) - 0.5);
    float aaX   = clamp(1.0 - smoothstep(0.0, fwX * 1.45, gx), 0.0, 1.0) * smoothstep(0.42, 0.08, fwX);
    float aaZ   = clamp(1.0 - smoothstep(0.0, fwZ * 1.45, gz), 0.0, 1.0) * smoothstep(0.42, 0.08, fwZ);
    float deckG = max(aaX * 0.90, aaZ * 0.62);
    float fogA  = 1.0 / (1.0 + zFloor * 0.18);
    fogA *= fogA;
    float edgeF = 0.45 + 0.55 * smoothstep(0.95, 0.22, abs(uv.x));

    float fS        = 1.0 / (1.0 + dyH * 5.0);
    float deckSheen = 0.0020 + 0.0046 * (fS * fS) * (0.45 + 0.55 * smoothstep(-0.70, 0.65, uv.x));
    float deckLum   = deckSheen + deckG * 0.0185 * fogA * edgeF;

    float deckBlend = smoothstep(Y_HORIZON + 0.014, Y_HORIZON - 0.014, uv.y) * (0.30 + 0.70 * fogA);
    lum = mix(skyLum, deckLum, deckBlend);
  }

  // 3. SINGLE-DISPATCH 5-DEPTH PERSPECTIVE SILVER TREND TOPOLOGY + MIRROR REFLECTIONS + KEYFRAME NODES
  lum = evalPerspectiveStage(uv, phase, pxW, lum);

  // Gentle studio edge vignette
  float vig = 1.0 - 0.16 * dot(uv * vec2(0.68, 0.90), uv * vec2(0.68, 0.90));
  lum *= clamp(vig, 0.78, 1.0);

  // Smooth highlight shoulder locks ymax cleanly <= 242 (clip252Pct == 0.0000%!)
  lum = lum / (1.0 + lum * 0.40);

  // STRICT PURE ACHROMATIC MONOCHROME OUTPUT (R == G == B -> meanSat == 0.0000!)
  fragColor = vec4(applyFilmicDither(vec3(lum), px, 0.99), 1.0);
}
`
);
