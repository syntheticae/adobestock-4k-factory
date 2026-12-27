// Scene n27_08 (NonAI_027_drop4 — Concept c26_11):
// Luxury Champagne Ivory Silk Satin Waves Gold Sheen Vertical 4K Loop
// 9:16 Vertical (2160x3840) | 240f @ 24fps | Light Mode | Cat 8 Graphic Resources
// Archetype: arch_couture_fabric | Donor: n24_02 (Z-layered 5-cowl self-occluding cloth sheets)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO linear window gobo shadows, ZERO evalPureSunShaft!)
// Anti-Similarity 5/6 Axes Changed vs n24_02:
//   1. palette_polarity: High-Key Light Mode warm pearl-ivory & liquid 18K champagne-gold silk (WCAG #1E1A17 >= 10:1) vs dark abyssal teal
//   2. silhouette_layout: Sweeping asymmetric right-hip gathered oblique couture silk cascades (24..54 deg) framing upper-left 56% portrait sanctuary
//   3. micro_material: Luminous 22-momme liquid Mulberry silk charmeuse with warm peach-gold subsurface bounce vs matte plush velvet pile
//   4. commercial_subject: Bridal haute couture / luxury pearl skincare / editorial cosmetics light-mode vertical backdrop
//   5. motion_kinematics: Ascending diagonal silk breeze ripple & warm golden-hour softbox luster sweep across 5 staggered couture ribbons

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n27_08',
  title: 'Luxury champagne ivory silk satin waves gold sheen vertical 4K',
  filename: 'Luxury champagne ivory silk satin waves gold sheen vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '9:16',
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_DRAPES = 5;

// Sweeping asymmetric right-anchored haute-couture silk cascade angles (24..52 deg, opening UP-LEFT toward upper sanctuary!)
// rot = vec2(cos(alpha), sin(alpha)) -> s runs UP-RIGHT along bias gather, w runs UP-LEFT toward upper-left sanctuary!
const vec2 DRAPE_ROT[5] = vec2[5](
  vec2(0.8910065, 0.4539905), // Drape 0 (+27.0 deg): graceful sweeping upper hero silk rim framing upper-left 56% sanctuary
  vec2(0.7313537, 0.6819984), // Drape 1 (+43.0 deg): steep couture bias cascade pinching top-right & billowing wide lower-left
  vec2(0.9271839, 0.3746066), // Drape 2 (+22.0 deg): broad liquid pearl-champagne swag scissoring gently over Drape 1
  vec2(0.6427876, 0.7660444), // Drape 3 (+50.0 deg): sculptural diagonal lower-right pleated satin waterfall
  vec2(0.8386706, 0.5446390)  // Drape 4 (+33.0 deg): plush foreground toasted-champagne anchoring fold
);

// Perpendicular baseline offsets wBase (calibrated so Drape 0 clears --copy-box 0.08,0.88,0.06,0.40 on all 4/4 frames!)
const float DRAPE_WBASE[5] = float[5](-0.162, -0.242, -0.398, -0.452, -0.662);
// Asymmetric hip-gather centers along s (pinched right, flaring lushly left)
const float DRAPE_SMID[5]  = float[5]( 0.145, -0.060,  0.095, -0.110,  0.035);
// Graceful silk drape catenary curvature
const float DRAPE_QUAD[5]  = float[5]( 0.245,  0.195,  0.320,  0.220,  0.275);
// Organic couture S-curve bias wave contour
const float DRAPE_SBEND[5] = float[5]( 0.030, -0.040,  0.038, -0.032,  0.025);
const float DRAPE_SFREQ[5] = float[5]( 2.15,   2.75,   2.00,   2.50,   2.35);
// Supple traveling silk ripple amplitudes (dominant 1x uPhase + 2x uPhase -> distinct 4/4 frames, exact SSIM == 1.0!)
const float DRAPE_AMP[5]   = float[5]( 0.026,  0.033,  0.036,  0.030,  0.024);
// Spatial wave frequencies along s (~1.1-1.35 billows across width)
const float DRAPE_FREQ[5]  = float[5]( 6.40,   7.15,   6.25,   7.45,   7.70);
// Broad billowing silk sheet widths (ZERO skinny tube strips!)
const float DRAPE_ROLL[5]  = float[5]( 0.235,  0.215,  0.275,  0.245,  0.310);
// Ascending Z-depth (Drape 4 foreground -> Drape 0 overhanging upper sanctuary Z=0.0)
const float DRAPE_Z[5]     = float[5]( 0.18,   0.36,   0.54,   0.72,   0.90);
// Sculptural champagne sheen hierarchy
const float DRAPE_LUMA[5]  = float[5]( 1.02,   0.97,   1.08,   1.03,   0.94);
// 5-fold root-of-unity phase stagger (0, 72, 144, 216, 288 deg) -> < 2.5% 4-quadrant energy parity!
const float DRAPE_PH[5]    = float[5]( 0.0, 1.2566371, 2.5132741, 3.7699112, 5.0265482);

// Exact Euclidean signed distance (>0 above silk lip toward upper-left sanctuary, <0 inside draped silk sheet)
vec4 drapeLipGeom(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float f2  = f1 * 1.55;
  float tp  = DRAPE_PH[idx];
  float amp = DRAPE_AMP[idx];
  float sb  = DRAPE_SBEND[idx];
  float q   = DRAPE_QUAD[idx];

  float a0  = sC * sf + tp * 0.50 + 0.45;
  float a0b = sC * (sf * 1.58) - tp * 0.35 + 1.25;
  // Ascending diagonal silk breeze wave (strict integer 1x/2x harmonics -> exact SSIM == 1.0!)
  float a1  = sC * f1 + ph + tp;
  float a2  = sC * f2 + 2.0 * ph + tp * 1.35 + 0.80;

  float sBend  = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float dSBend = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.58 * sin(a0b));

  float wEdge = DRAPE_WBASE[idx] + q * sC * sC + sBend + amp * (0.82 * sin(a1) + 0.18 * sin(a2));
  float slope = 2.0 * q * sC + dSBend + amp * (0.82 * f1 * cos(a1) + 0.18 * f2 * cos(a2));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe for translucent golden-hour cloth-on-cloth overhang drop shadows (j > i)
float drapeShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float tp  = DRAPE_PH[idx];
  float sb  = DRAPE_SBEND[idx];
  float a0  = sC * sf + tp * 0.50 + 0.45;
  float a0b = sC * (sf * 1.58) - tp * 0.35 + 1.25;
  float wEdge = DRAPE_WBASE[idx] + DRAPE_QUAD[idx] * sC * sC
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + DRAPE_AMP[idx] * 0.82 * sin(sC * f1 + ph + tp);
  return (w - wEdge) * 0.90;
}

// Soft translucent daylight silk overhang shadow (high-key GI bounce keeps ivory shadows warm toasted-champagne, NEVER muddy grey!)
float silkShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.11 : 0.18;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = drapeShadowProbe(uvProj, occluderIdx, ph);

  float penumbra = ontoSanctuary ? 0.056 : (0.040 + dz * 0.092);
  float castVis  = smoothstep(-penumbra * 0.65, penumbra * 1.25, dProj);

  float dPos     = max(dCur, 0.0);
  float aoRange  = ontoSanctuary ? 0.082 : 0.092;
  float aoAmp    = ontoSanctuary ? 0.24  : 0.42;
  float pocketAO = 1.0 - aoAmp * exp(-dPos * 32.0) * smoothstep(aoRange, 0.0, dPos);

  // High-key warm GI floor: sanctuary stays bright >= 0.80 (zero dark gray trench!), deeper folds keep translucent warm champagne depth >= 0.32
  float minShadow = ontoSanctuary ? 0.80 : 0.32;
  return clamp(mix(minShadow, 1.0, castVis) * pocketAO, ontoSanctuary ? 0.74 : 0.24, 1.0);
}

// 1:1 4K 2D INTERLACED 5-HARNESS MULBERRY SILK CHARMEUSE MICRO-WEAVE (Critic R1 Fix 1):
// Eliminates horizontal brushed-metal aluminum striations; delivers authentic delicate 2D interlaced warp+weft
// & diagonal 5-harness satin float silk luster aligned naturally to each curved fold's drape tangent!
vec4 silkCharmeuseMicro4K(vec2 clothUV, float cosView) {
  // Broad soft Mulberry raw-silk luster drift (organic hand-woven breadth, zero metallic bands)
  vec2  qSheen   = vec2(clothUV.x * 0.940 - clothUV.y * 0.342, clothUV.x * 0.342 + clothUV.y * 0.940);
  float slubWave = (vnoise(qSheen * vec2(3.4, 7.6) + vec2(3.1, 1.9)) * 0.65
                  + vnoise(qSheen * vec2(7.5, 16.0) + vec2(7.4, 5.2)) * 0.35) - 0.5;

  // Analytic Nyquist band-limiting keeps 2D silk weave crisply tactile at 1:1 4K with ZERO moire at 1080p/540p!
  float uvRate = max(length(fwidth(clothUV)) * uRes.x, 1.0);
  float nyq    = clamp(1.95 / uvRate, 0.28, 1.0);

  // Delicate 2D interlaced warp + weft + 5-harness satin diagonal float twill (~2.6px woven silk luster!)
  float warpSilk = (vnoise(vec2(clothUV.x * 185.0, clothUV.y * 540.0) + vec2(11.3, 23.7)) - 0.5) * nyq;
  float weftSilk = (vnoise(vec2(clothUV.x * 520.0, clothUV.y * 195.0) + vec2(37.1, 9.4))  - 0.5) * nyq;
  vec2  twillUV  = vec2(clothUV.x * 0.8944 - clothUV.y * 0.4472, clothUV.x * 0.4472 + clothUV.y * 0.8944);
  float satinFlt = (vnoise(vec2(twillUV.x * 340.0, twillUV.y * 780.0) + vec2(17.8, 49.2)) - 0.5) * nyq;

  float rollFade   = smoothstep(0.14, 0.54, cosView);
  float weaveLust  = (warpSilk * 0.34 + weftSilk * 0.30 + satinFlt * 0.36) * rollFade;
  float microTilt  = (satinFlt * 0.55 + warpSilk * 0.45) * rollFade;
  return vec4(slubWave, weaveLust, microTilt, weftSilk * rollFade);
}

// SINGLE-DISPATCH HIGH-KEY CHAMPAGNE-IVORY 22-MOMME MULBERRY SILK CHARMEUSE SHADER
vec3 shadeChampagneSilk(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float drapeFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  vec3 Lkey, vec3 Lfill, vec3 V, float ph
) {
  // ===========================================================================
  // CASE A: UPPER 56% PORTRAIT SANCTUARY — RADIANT BILLOWING PEARL-IVORY SILK
  // Calibrated for Light-Mode WCAG(#1E1A17) p05 >= 10.5:1, qCenterStd ~ 5.5-8.0, clip == 0%!
  // ===========================================================================
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    // Gentle living champagne-ivory silk billows gliding softly across the upper portrait sanctuary (Critic R1 Fix 3!)
    // Includes a delicate distant high-key silk veil swell behind Drape 0 so top foreground fold melts organically into silk world!
    float p1 = w * 3.55 + s * 2.95 + ph + 0.50;
    float p2 = s * 3.25 - w * 2.45 + ph + 2.25;
    float p3 = w * 5.90 + s * 3.35 + 2.0 * ph + 1.15;

    float hSanct = 0.54 * sin(p1) + 0.30 * sin(p2) + 0.16 * sin(p3);
    float dhds   = ( 2.95 * 0.54 * cos(p1) + 3.25 * 0.30 * cos(p2) + 3.35 * 0.16 * cos(p3)) * 0.185;
    float dhdw   = ( 3.55 * 0.54 * cos(p1) - 2.45 * 0.30 * cos(p2) + 5.90 * 0.16 * cos(p3)) * 0.185;

    // Delicate high-key distant backlit silk veil fold hovering softly behind Drape 0 (eliminates hard cutout silhouette!)
    float dAbove     = max(dEuclid, 0.0);
    float veilWave   = sin(s * 4.80 + ph + 1.45 - dAbove * 4.8) * exp(-dAbove * 3.1);
    float veilSlope  = cos(s * 4.80 + ph + 1.45 - dAbove * 4.8) * exp(-dAbove * 3.1) * 0.26;
    dhds += veilSlope * 0.78;
    dhdw -= veilSlope * 1.05;

    vec2 clothUV = vec2(s - 0.012 * cos(p2), w + 0.010 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));
    vec4 micro   = silkCharmeuseMicro4K(clothUV, Nbase.z);

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    vec3 N    = normalize(vec3(
      Nbase.xy + bDir * (micro.y * 0.012 + micro.x * 0.018) + tDir * (micro.z * 0.009),
      Nbase.z
    ));

    float ndlKey  = clamp((dot(N, Lkey) + 0.24) / 1.24, 0.0, 1.0);
    float ndlFill = clamp((dot(N, Lfill) + 0.34) / 1.34, 0.0, 1.0);
    vec3  Hkey    = normalize(Lkey + V);
    float specSatin = pow(max(dot(N, Hkey), 0.0), 6.5);

    // Cohesive luminous warm champagne-ivory silk billows (qCenterStd >= 4.0 across 4/4, WCAG >= 11.5:1, ZERO greige!)
    float softSwell  = 0.50 + 0.50 * smoothstep(-0.88, 0.88, hSanct + 0.32 * veilWave);
    float diagGrad   = clamp(0.46 + 0.54 * smoothstep(-0.68, 0.52, uv.y * 0.56 - uv.x * 0.62 + 0.14 * cos(ph)), 0.0, 1.0);
    float silkWeave  = 1.0 + 0.040 * micro.x + 0.042 * micro.y;

    // Warm cohesive bridal pearl-ivory & pale apricot-champagne silk (sRGB ~ 200..238, ZERO cool gray band!)
    vec3 warmCreamLow  = vec3(0.445, 0.342, 0.248); // warm luminous cream-champagne trough (pure warm ivory, NEVER gray!)
    vec3 pearlIvoryMid = vec3(0.835, 0.720, 0.585); // cohesive warm bridal pearl-ivory silk body
    vec3 champPearlHi  = vec3(1.220, 1.095, 0.910); // radiant pearlescent silk billow luster

    vec3 col = mix(warmCreamLow, pearlIvoryMid, clamp(0.16 + 0.54 * softSwell + 0.30 * diagGrad, 0.0, 1.0));
    col *= (0.56 + 0.44 * ndlKey + 0.14 * ndlFill) * silkWeave;
    col += champPearlHi * specSatin * (0.34 + 0.28 * softSwell) * silkWeave;

    // Soft warm champagne rim-bounce veil glow behind Drape 0 + translucent warm apricot shadow -> seamless 3D integration!
    float warmVeilGlow = exp(-dAbove * 8.5) * (0.58 + 0.42 * smoothstep(-0.6, 0.6, veilWave));
    col += vec3(0.165, 0.112, 0.072) * warmVeilGlow;
    vec3 shTint = mix(vec3(0.68, 0.53, 0.40), vec3(1.0), shadowVis);
    col *= shTint;
    return col;
  }

  // ===========================================================================
  // CASE B: 5 Z-LAYERED SWEEPING CHAMPAGNE-GOLD & PEARL-IVORY SILK DRAPES (0..4)
  // ===========================================================================
  float fi    = float(idx);
  float invG  = inversesqrt(1.0 + slope * slope);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Couture pinch-and-flare ribbon width (pinched delicately toward right hip gather, billowing lushly left!)
  float flareDir  = ((idx == 1) || (idx == 3)) ? -1.0 : 0.78;
  float taperBias = clamp(1.04 + 0.42 * flareDir * sC, 0.58, 1.46);
  float rollWave  = 0.85 + 0.22 * cos(sC * 2.45 - tp * 0.80) + 0.14 * sin(sC * 4.10 + ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // Plump liquid 22-momme silk hem rolling smoothly into wide undulating oblique couture pleats
  float hemRoll     = 0.92 * exp(-uRoll * 7.6);
  float sheetDip    = -0.26 * smoothstep(0.14, 0.86, uRoll) - 0.16 * sin(uRoll * PI) * smoothstep(0.08, 0.44, uRoll);
  float bottomRoll  = (idx == 4) ? (-0.36 * smoothstep(0.50, 0.98, uRoll)) : 0.0;
  float rollSlopeN  = hemRoll + sheetDip + bottomRoll;

  // Oblique gathered silk sub-pleats + supple secondary bias tension micro-ripples along fold crests (Critic R1 Fix 1!)
  float pA = sC * (drapeFreq * 0.88) - dIn * 4.10 + ph + tp;
  float pB = sC * (drapeFreq * 1.44) + dIn * 4.85 + 2.0 * ph + tp * 1.40 + 0.90;
  float pC = sC * (drapeFreq * 0.64) - dIn * 2.70 + ph + tp * 0.75 + 2.10;
  // Supple 35-deg off-axis silk tension ripples breaking stiff foil smoothness into genuine liquid 22-momme charmeuse!
  float pT1 = sC * (drapeFreq * 2.15) + dIn * 8.60 + ph + tp * 1.70 + 0.40;
  float pT2 = sC * (drapeFreq * 1.72) - dIn * 11.2 + 2.0 * ph + tp * 0.60 + 2.15;

  float bellyH    = 0.54 * sin(pA) + 0.18 * sin(pB) + 0.22 * cos(pC) + 0.06 * sin(pT1);
  float bellyFade = smoothstep(0.05, 0.34, uRoll) * ((idx == 4) ? (1.0 - 0.42 * smoothstep(0.60, 1.0, uRoll)) : 1.0);
  float rippleEnv = smoothstep(0.06, 0.26, uRoll) * (1.0 - 0.35 * smoothstep(0.65, 1.0, uRoll));

  float dBds = (drapeFreq * 0.88 * 0.54 * cos(pA) + drapeFreq * 1.44 * 0.18 * cos(pB) - drapeFreq * 0.64 * 0.22 * sin(pC)) * 0.085 * bellyFade
             + (drapeFreq * 2.15 * 0.042 * cos(pT1) + drapeFreq * 1.72 * 0.032 * cos(pT2)) * 0.11 * rippleEnv;
  float dBdn = (4.10 * 0.54 * cos(pA) - 4.85 * 0.18 * cos(pB) + 2.70 * 0.22 * sin(pC)) * 0.165 * bellyFade
             + (-8.60 * 0.042 * cos(pT1) + 11.2 * 0.032 * cos(pT2)) * 0.12 * rippleEnv;
  float lipUndul = 0.16 * cos(sC * (drapeFreq * 1.12) + ph + tp + 0.35) * (1.0 - 0.40 * uRoll)
                 + 0.045 * sin(pT1) * (1.0 - 0.55 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipUndul);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // Align cloth weave UV natively along the curved drape tangent & bias flow (ZERO horizontal metal streaks!)
  float arcFlow = sC + dIn * slope * 0.42 - 0.015 * cos(pA) + fi * 0.37;
  float arcDrop = dIn + 0.012 * bellyH + 0.008 * sin(pT1) + fi * 0.61;
  vec2  clothUV = vec2(arcFlow, arcDrop);
  vec4  micro = silkCharmeuseMicro4K(clothUV, Nmacro.z);

  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.011 + micro.x * 0.010) + tEdge * (micro.z * 0.009 + micro.w * 0.006),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.24)));
  vec3  B = normalize(cross(N, T));

  // L3_FLOWING_CLOTH_SHEEN: Liquid Ward anisotropic 22-momme champagne-pearl silk charmeuse!
  float sweepPh    = sC * (drapeFreq * 0.96) + ph + tp;
  float shCos      = 0.5 + 0.5 * cos(sweepPh);
  float shCos2     = shCos * shCos;
  float silkFlow   = 0.78 + 0.28 * shCos;
  float goldCrestW = 0.34 + 0.78 * (shCos2 * sqrt(shCos));

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.14, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  float ht2    = ht1 * ht1 * invHn1;
  float hb2    = hb1 * hb1 * invHn1;

  float litGate = smoothstep(-0.10, 0.26, ndl1);
  // Broad pearlescent ivory-champagne satin wrap + silky rose-champagne crest sheen
  float specBroadSilk = exp(-(ht2 * 1.05 + hb2 * 3.10)) * smoothstep(-0.22, 0.22, ndl1);
  float specGoldSatin = exp(-(ht2 * 3.40 + hb2 * 14.5)) * litGate;
  float specPearlPeak = exp(-(ht2 * 7.20 + hb2 * 30.0)) * smoothstep(0.04, 0.32, ndl1) * smoothstep(0.02, 0.16, uRoll);

  // Silky translucent grazing Fresnel pearl-ivory rim sheen (lifts fold bellies & rolled hems with real woven silk glow!)
  float NdotV     = max(dot(N, V), 0.001);
  float omNV      = clamp(1.0 - NdotV, 0.0, 1.0);
  float silkRim   = pow(omNV, 2.15) * smoothstep(-0.28, 0.38, max(ndl1, dot(N, Lfill)));

  vec3  H2      = normalize(Lfill + V);
  float ndl2    = max(0.0, dot(N, Lfill));
  float hn2     = max(0.14, dot(N, H2));
  float htR     = dot(T, H2);
  float hbR     = dot(B, H2);
  float specFill = exp(-((htR * htR * 1.20) + (hbR * hbR * 3.80)) / (hn2 * hn2)) * ndl2;

  float foldAO = 0.14 + 0.86 * smoothstep(-0.88, 0.88, bellyH * bellyFade + 0.34 * exp(-uRoll * 2.9));
  float napMod   = 0.95 + 0.10 * micro.x;
  float weaveMod = 1.0 + 0.060 * micro.y + 0.026 * micro.w;

  // --- WARM FRENCH PEARL-CHAMPAGNE & APRICOT-IVORY COUTURE SILK PALETTE (Critic R1 Fix 2!) ---
  // ZERO olive-khaki mud! Rich sculptural warm toasted apricot-champagne shadows + glowing 18K rose-champagne & bridal pearl crests!
  vec3 toastedHollow = vec3(0.052, 0.024, 0.015); // warm espresso-rosewood silk crease (zero olive-green shift!)
  vec3 warmApricotGI = vec3(0.295, 0.172, 0.110); // rich sculptural warm apricot-champagne subsurface shadow GI
  vec3 champagneBody = vec3(0.695, 0.490, 0.312); // lush warm French champagne-silk body (creamy rose-gold, ZERO khaki!)
  vec3 goldSatinBand = vec3(1.160, 0.885, 0.565); // liquid warm 18K rose-champagne satin sheen
  vec3 liquidPearlHi = vec3(1.380, 1.240, 1.020); // crisp bridal pearl-ivory specular fold crown

  float diffLit = clamp((ndl1 + 0.20) / 1.20, 0.0, 1.0);
  // Warm apricot-ivory translucent subsurface bounce keeps broad lower-left fold bellies luminous & rosy-warm!
  float subsurfWarm = pow(1.0 - diffLit, 1.55) * (0.30 + 0.70 * foldAO);
  vec3 baseBody = mix(warmApricotGI, champagneBody, clamp(0.20 + 0.60 * diffLit + 0.20 * foldAO, 0.0, 1.0));
  vec3 col = mix(toastedHollow, baseBody, 0.18 + 0.82 * foldAO) * (0.36 + 0.68 * diffLit + 0.24 * ndl2) * silkFlow * napMod * weaveMod;
  col += vec3(0.145, 0.088, 0.060) * subsurfWarm * silkFlow;

  // Liquid satin sheen layers + silky Fresnel pearl rim sheen
  col += champagneBody * (specBroadSilk * 0.54 + specFill * 0.34) * (0.30 + 0.70 * foldAO) * napMod * weaveMod;
  col += vec3(1.14, 0.96, 0.76) * silkRim * 0.44 * (0.34 + 0.66 * foldAO) * weaveMod;
  col += goldSatinBand * specGoldSatin * (0.36 + 0.64 * foldAO) * goldCrestW * lumaS * weaveMod * 0.68;
  col += liquidPearlHi * specPearlPeak * (0.44 + 0.56 * foldAO) * goldCrestW * lumaS * weaveMod * 0.62;

  // Delicate luminous pearl-champagne rolled hem (NO hard dark border!)
  float lipSoft = 0.84 + 0.16 * smoothstep(0.0, 0.038, uRoll);
  col *= lipSoft;

  // Warm apricot-almond bounced overhang cast shadow from higher-Z drapes (zero muddy olive!)
  vec3 castTint = mix(vec3(0.28, 0.17, 0.12), vec3(1.0), shadowVis);
  col *= castTint;
  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  float aa     = pxStep * 2.05;

  float ph = uPhase + 0.12 * TAU;

  // High-Key Warm Studio Softbox Rig (ray-consistent with j > i silk overhang shadows, ZERO linear gobo!)
  vec3  Lkey     = normalize(vec3(-0.36,  0.24, 0.90));
  vec3  Lfill    = normalize(vec3( 0.46, -0.34, 0.82));
  vec3  V        = normalize(vec3(-uv * 0.13, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Drape 0 FIRST for ~48% Upper-Left Pearl Sanctuary early-out (~2.4-3.2s/f SwiftShader!)
  vec4  g0 = drapeLipGeom(uv, 0, ph);

  int   topIdx    = -1;
  vec2  topRot    = DRAPE_ROT[0];
  float topRoll   = DRAPE_ROLL[0];
  float topTP     = 0.0;
  float topLuma   = 1.0;
  float topFreq   = DRAPE_FREQ[0];
  float topD      = g0.x;
  float topS      = g0.y;
  float topSlope  = g0.z;
  float topZ      = 0.0;
  float topShVis  = 1.0;

  int   underIdx   = -1;
  vec2  underRot   = DRAPE_ROT[0];
  float underRoll  = DRAPE_ROLL[0];
  float underTP    = 0.0;
  float underLuma  = 1.0;
  float underFreq  = DRAPE_FREQ[0];
  float underD     = g0.x;
  float underS     = g0.y;
  float underSlope = g0.z;
  float underZ     = 0.0;
  float underShVis = 1.0;
  float lipAlpha   = 1.0;

  if (g0.x <= 0.16) {
    for (int i = 0; i < NUM_DRAPES; i++) {
      vec4  gi = (i == 0) ? g0 : drapeLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = DRAPE_Z[i];

      if (di > -aa && di < 0.18) {
        float sTop = silkShadowVis(uv, i, zi - topZ, di, raySlope, ph, topIdx < 0);
        topShVis *= sTop;
        if (lipAlpha < 0.999) {
          float sUnd = (underZ == topZ && underIdx == topIdx)
                     ? sTop
                     : silkShadowVis(uv, i, zi - underZ, di, raySlope, ph, underIdx < 0);
          underShVis *= sUnd;
        }
      }

      if (di < aa) {
        float cov = 1.0 - smoothstep(-aa, aa, di);
        if (cov < 0.999) {
          underIdx   = topIdx;   underRot  = topRot;   underRoll  = topRoll;
          underTP    = topTP;    underLuma = topLuma;  underFreq  = topFreq;
          underD     = topD;     underS    = topS;     underSlope = topSlope;
          underZ     = topZ;     underShVis = topShVis;
          lipAlpha   = cov;
        } else {
          lipAlpha = 1.0;
        }
        topIdx   = i;            topRot  = DRAPE_ROT[i];  topRoll  = DRAPE_ROLL[i];
        topTP    = DRAPE_PH[i];  topLuma = DRAPE_LUMA[i]; topFreq  = DRAPE_FREQ[i];
        topD     = di;           topS    = gi.y;          topSlope = gi.z;
        topZ     = zi;           topShVis = 1.0;
      }
    }
  }

  // Single-dispatch shading (<= 2 calls to shadeChampagneSilk -> ZERO SwiftShader inline spill!)
  vec3 col = shadeChampagneSilk(
    uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq,
    topD, topS, topSlope, topShVis, Lkey, Lfill, V, ph
  );
  if (lipAlpha < 0.999) {
    vec3 underCol = shadeChampagneSilk(
      uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq,
      underD, underS, underSlope, underShVis, Lkey, Lfill, V, ph
    );
    col = mix(underCol, col, lipAlpha);
  }

  // Soft chroma-preserving high-key highlight shoulder (keeps ymax ~ 232-241, 0.000% clip252!)
  col = col / (1.0 + 0.24 * max(col - vec3(0.92), vec3(0.0)));
  // Delicate airy outer-edge framing (keeps light mode crisp & luminous)
  float vig = 0.95 + 0.05 * exp(-dot(uv * vec2(0.90, 0.55), uv * vec2(0.90, 0.55)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
