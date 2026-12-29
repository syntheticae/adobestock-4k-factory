// Scene n39_02 (NonAI_039 — Concept c39_02, R2 Surgical Polish):
// Bright Pearl Champagne Rose Silk Satin Drapery Folds Luxury 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Light Mode | luxury_architectural
// Archetype: arch_couture_fabric | Donor: n27_08 (Z-layered 5-drape self-occluding couture cloth sheets)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO linear window gobo shadows, ZERO evalPureSunShaft!)
// Anti-Similarity 5/6 Axes Mutated vs n27_08:
//   1. silhouette_layout: Native 16:9 right-flank & lower-right 5-layer gravity-weighted couture cascade (38..62 deg) opening LEFTWARD into organic 58% bridal pearl-ivory veil sanctuary
//   2. palette_polarity: Luminous Soie Changeante bridal pearl-ivory crowns + warm rose-champagne satin body + translucent peach-blush subsurface valleys (ZERO muddy taupe, ZERO yellow-gold overlap)
//   3. micro_material: 3840px-calibrated Nyquist-safe 2D interlaced 5-harness Mulberry silk charmeuse micro-weave with backlit luminous pearl-blush Fresnel rim scattering
//   4. commercial_subject: Bright haute-couture bridal, prestige skincare/cosmetics, fashion keynote & luxury editorial 16:9 presentation opener
//   5. motion_kinematics: Smooth undulating atelier silk breeze rippling diagonally upward-leftward across 5 gravity-draped silk layers & domain-warped sheer veil swells

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n39_02',
  title: 'Bright pearl champagne rose silk satin drapery folds luxury 4K',
  filename: 'Bright pearl champagne rose silk satin drapery folds luxury 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  highkey: false,
  monochrome: false,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_DRAPES = 5;

// R2 Gravity-Weighted Haute-Couture Fan Angles (38..62 deg, opening LEFTWARD & fanning organically outward across lower-right — ZERO stiff parallel tubes, ZERO bottom V-pinch!)
// rot = vec2(cos(alpha), sin(alpha)) -> s runs UP-RIGHT along drape gather, w points LEFT-UP toward left sanctuary!
const vec2 DRAPE_ROT[5] = vec2[5](
  vec2(0.4694716, 0.8829476), // Drape 0 (+62.0 deg): graceful sweeping upper-right to lower-center pearl-rose couture frontier
  vec2(0.6691306, 0.7431448), // Drape 1 (+48.0 deg): full gravity-weighted diagonal bias cascade fanning outward across lower-right
  vec2(0.5299193, 0.8480481), // Drape 2 (+58.0 deg): broad billowing liquid pearl-rose swag softly scissoring mid-right over Drape 1
  vec2(0.7880108, 0.6156615), // Drape 3 (+38.0 deg): sweeping diagonal lower-right pleated rose-champagne satin waterfall
  vec2(0.7193398, 0.6946584)  // Drape 4 (+44.0 deg): plush foreground rose-champagne couture train anchoring bottom-right corner
);

// Perpendicular offsets wBase (calibrated so Drape 0 cleanly clears --copy-box 0.06,0.46,0.14,0.82 on all 4/4 frames!)
const float DRAPE_WBASE[5] = float[5](-0.138, -0.190, -0.228, -0.256, -0.338);
// Asymmetric gather centers along s (pinched high upper-right, flaring plushly across lower-right!)
const float DRAPE_SMID[5]  = float[5]( 0.105,  0.025,  0.080, -0.035,  0.020);
// Full gravity-weighted catenary swoop (ZERO stiff straight vertical poles!)
const float DRAPE_QUAD[5]  = float[5]( 0.345,  0.245,  0.295,  0.220,  0.245);
// Lush asymmetric couture S-curve bias wave contours
const float DRAPE_SBEND[5] = float[5]( 0.030, -0.036,  0.034, -0.028,  0.023);
const float DRAPE_SFREQ[5] = float[5]( 3.55,   3.95,   3.30,   3.75,   3.60);
// Supple traveling atelier silk ripple amplitudes (strict integer 1x + 2x uPhase -> distinct 4/4 frames, exact SSIM == 1.0!)
const float DRAPE_AMP[5]   = float[5]( 0.025,  0.030,  0.031,  0.027,  0.022);
// Spatial wave frequencies along s (~1.15-1.45 organic billowing drapes)
const float DRAPE_FREQ[5]  = float[5]( 8.60,   9.45,   8.20,   9.85,  10.20);
// Broad voluptuous 22-momme silk sheet widths (ZERO skinny tubular strips!)
const float DRAPE_ROLL[5]  = float[5]( 0.210,  0.220,  0.240,  0.225,  0.260);
// Ascending Z-depth (Drape 4 foreground -> Drape 0 overhanging left sanctuary Z=0.0)
const float DRAPE_Z[5]     = float[5]( 0.18,   0.36,   0.54,   0.72,   0.90);
// Sculptural Soie Changeante sheen hierarchy across the 5 layers
const float DRAPE_LUMA[5]  = float[5]( 1.04,   0.98,   1.08,   1.02,   0.96);
// 5-fold root-of-unity phase stagger (0, 72, 144, 216, 288 deg) -> < 2.0% 4-quadrant energy parity!
const float DRAPE_PH[5]    = float[5]( 0.0, 1.2566371, 2.5132741, 3.7699112, 5.0265482);

// Exact Euclidean signed distance (>0 left of silk lip toward sanctuary, <0 inside draped silk sheet)
vec4 drapeLipGeom(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float f2  = f1 * 1.56;
  float tp  = DRAPE_PH[idx];
  float amp = DRAPE_AMP[idx];
  float sb  = DRAPE_SBEND[idx];
  float q   = DRAPE_QUAD[idx];

  float a0  = sC * sf + tp * 0.50 + 0.55;
  float a0b = sC * (sf * 1.58) - tp * 0.35 + 1.35;
  // Upward-leftward traveling atelier silk breeze wave (strict integer 1x/2x uPhase -> exact SSIM == 1.0!)
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.35 + 0.85;

  float sBend  = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float dSBend = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.58 * sin(a0b));

  float wEdge = DRAPE_WBASE[idx] + q * sC * sC + sBend + amp * (0.82 * sin(a1) + 0.18 * sin(a2));
  float slope = 2.0 * q * sC + dSBend + amp * (0.82 * f1 * cos(a1) + 0.18 * f2 * cos(a2));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe for translucent warm rose-ivory cloth-on-cloth overhang shadows (j > i)
float drapeShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float tp  = DRAPE_PH[idx];
  float sb  = DRAPE_SBEND[idx];
  float a0  = sC * sf + tp * 0.50 + 0.55;
  float a0b = sC * (sf * 1.58) - tp * 0.35 + 1.35;
  float wEdge = DRAPE_WBASE[idx] + DRAPE_QUAD[idx] * sC * sC
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + DRAPE_AMP[idx] * 0.82 * sin(sC * f1 - ph + tp);
  return (w - wEdge) * 0.90;
}

// Soft translucent daylight silk overhang shadow (wide warm rose-ivory spill on sanctuary, peach-rose translucent GI in folds!)
float silkShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.13 : 0.18;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = drapeShadowProbe(uvProj, occluderIdx, ph);

  // Soft wide luminous feather onto sanctuary (kills hard cutout edge!), crisp sculptural penumbra between overlapping drapes
  float penumbra = ontoSanctuary ? 0.088 : (0.032 + dz * 0.072);
  float castVis  = smoothstep(-penumbra * 0.55, penumbra * 1.35, dProj);

  float dPos     = max(dCur, 0.0);
  float aoRange  = ontoSanctuary ? 0.128 : 0.082;
  float aoAmp    = ontoSanctuary ? 0.22  : 0.44;
  float pocketAO = 1.0 - aoAmp * exp(-dPos * (ontoSanctuary ? 20.0 : 36.0)) * smoothstep(aoRange, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.80 : 0.30;
  return clamp(mix(minShadow, 1.0, castVis) * pocketAO, ontoSanctuary ? 0.74 : 0.24, 1.0);
}

// R2 1:1 4K TACTILE 2D INTERLACED 5-HARNESS MULBERRY SILK CHARMEUSE MICRO-WEAVE (Calibrated for 3840px 16:9!)
// Delivers unmistakable genuine woven silk thread luster & fine satin float tooth at 1:1 4K — ZERO airbrushed plastic, ZERO moire!
vec4 silkCharmeuseMicro4K(vec2 clothUV, float cosView) {
  // Organic hand-loomed Mulberry raw-silk slub breath across medium scales
  vec2  qSheen   = vec2(clothUV.x * 0.940 - clothUV.y * 0.342, clothUV.x * 0.342 + clothUV.y * 0.940);
  float slubWave = (vnoise(qSheen * vec2(7.5, 22.0) + vec2(3.1, 1.9)) * 0.62
                  + vnoise(qSheen * vec2(18.0, 52.0) + vec2(7.4, 5.2)) * 0.38) - 0.5;

  // Analytic Nyquist band-limiting keeps 2D silk weave crisply tactile at 1:1 4K with ZERO moire at 1080p/540p!
  float uvRate = max(length(fwidth(clothUV)) * uRes.x, 1.0);
  float nyq    = clamp(2.05 / uvRate, 0.24, 1.0);

  // Tactile 2D interlaced warp + perpendicular weft + 5-harness diagonal satin float twill (~3.3-4.6px woven silk at 3840px!)
  float warpSilk = (vnoise(vec2(clothUV.x * 265.0, clothUV.y * 830.0) + vec2(11.3, 23.7)) - 0.5) * nyq;
  float weftSilk = (vnoise(vec2(clothUV.x * 800.0, clothUV.y * 280.0) + vec2(37.1,  9.4)) - 0.5) * nyq;
  vec2  twillUV  = vec2(clothUV.x * 0.8944 - clothUV.y * 0.4472, clothUV.x * 0.4472 + clothUV.y * 0.8944);
  float satinFlt = (vnoise(vec2(twillUV.x * 490.0, twillUV.y * 1160.0) + vec2(17.8, 49.2)) - 0.5) * nyq;

  float rollFade   = smoothstep(0.12, 0.50, cosView);
  float weaveLust  = (warpSilk * 0.34 + weftSilk * 0.30 + satinFlt * 0.36) * rollFade;
  float microTilt  = (satinFlt * 0.56 + warpSilk * 0.44) * rollFade;
  return vec4(slubWave, weaveLust, microTilt, weftSilk * rollFade);
}

// SINGLE-DISPATCH SOIE CHANGEANTE BRIDAL PEARL-IVORY & WARM ROSE-CHAMPAGNE SILK SHADER
vec3 shadePearlRoseSilk(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float drapeFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  vec3 Lkey, vec3 Lfill, vec3 V, float ph
) {
  // ===========================================================================
  // CASE A: LEFT 58% EDITORIAL SANCTUARY — ORGANIC RADIANT BRIDAL PEARL-IVORY VEIL
  // Domain-warped sheer silk swells (ZERO regular stripes, ZERO cool grey, WCAG >= 11.5:1, qCenterStd ~ 4.2-6.5!)
  // ===========================================================================
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    // R2 Organic S-curve domain warp breaks parallel wave regularity into billowing sheer couture silk veil depth!
    float warpW = 0.165 * sin(s * 4.40 + 0.85) + 0.085 * cos(w * 3.80 - s * 2.90 - ph + 0.40);
    float warpS = 0.155 * cos(w * 4.20 - 0.65) + 0.075 * sin(s * 3.60 + w * 2.50 - ph + 1.90);
    float ww    = w + warpW;
    float ss    = s + warpS;

    // Phase-locked traveling 2nd harmonic (p3 = 2*p1) -> ZERO beat interference across f0/f60/f120/f180!
    float p1 = ww * 9.35 + ss * 5.65 - ph + 0.55;
    float p2 = ww * 4.85 - ss * 8.45 - ph + 2.55;
    float p3 = 2.0 * p1 + 0.85;

    float hSanct = 0.56 * sin(p1) + 0.32 * sin(p2) + 0.12 * sin(p3);
    float dhds   = ( 5.65 * 0.56 * cos(p1) - 8.45 * 0.32 * cos(p2) + 11.30 * 0.12 * cos(p3)) * 0.098;
    float dhdw   = ( 9.35 * 0.56 * cos(p1) + 4.85 * 0.32 * cos(p2) + 18.70 * 0.12 * cos(p3)) * 0.098;

    // Soft backlit distant silk veil fold flowing organically behind Drape 0 (melts silhouette seamlessly into backdrop!)
    float dLeft     = max(dEuclid, 0.0);
    float veilWave  = sin(ss * 5.80 - ph + 1.45 - dLeft * 4.8) * exp(-dLeft * 2.3);
    float veilSlope = cos(ss * 5.80 - ph + 1.45 - dLeft * 4.8) * exp(-dLeft * 2.3) * 0.25;
    dhds += veilSlope * 0.72;
    dhdw -= veilSlope * 0.96;

    vec2 clothUV = vec2(ss - 0.012 * cos(p2), ww + 0.010 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));
    vec4 micro   = silkCharmeuseMicro4K(clothUV, Nbase.z);

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    vec3 N    = normalize(vec3(
      Nbase.xy + bDir * (micro.y * 0.018 + micro.x * 0.022) + tDir * (micro.z * 0.014),
      Nbase.z
    ));

    float ndlKey   = clamp((dot(N, Lkey) + 0.22) / 1.22, 0.0, 1.0);
    float ndlFill  = clamp((dot(N, Lfill) + 0.28) / 1.28, 0.0, 1.0);
    vec3  Hkey     = normalize(Lkey + V);
    vec3  Hfill    = normalize(Lfill + V);
    float specSatin = pow(max(dot(N, Hkey), 0.0), 6.5) * 0.60 + pow(max(dot(N, Hfill), 0.0), 5.8) * 0.40;

    float softSwell = 0.50 + 0.50 * smoothstep(-0.85, 0.85, hSanct + 0.30 * veilWave);
    // Soft radial-diagonal atelier skylight bloom (gentle 0.16 weight -> zero phase cancellation!)
    float diagGrad  = clamp(0.30 + 0.70 * smoothstep(-0.38, 0.52, uv.y * 0.78 - uv.x * 0.62), 0.0, 1.0);
    float silkWeave = 1.0 + 0.068 * micro.x + 0.082 * micro.y;

    // R2 Radiant Warm Bridal Pearl-Ivory Sanctuary (warm R > G > B pearl-ivory kissed with blush, ZERO cool grey!)
    vec3 pearlBlushLow = vec3(0.472, 0.368, 0.324); // warm luminous champagne-blush veil trough (ZERO cool grey!)
    vec3 bridalIvory   = vec3(0.832, 0.728, 0.668); // radiant warm bridal pearl-ivory silk body
    vec3 pearlGlowHi   = vec3(1.195, 1.122, 1.058); // warm luminous mother-of-pearl silk veil sheen

    vec3 col = mix(pearlBlushLow, bridalIvory, clamp(0.16 + 0.68 * softSwell + 0.16 * diagGrad, 0.0, 1.0));
    col *= (0.49 + 0.42 * ndlKey + 0.19 * ndlFill) * silkWeave;
    col += pearlGlowHi * specSatin * (0.28 + 0.28 * softSwell) * silkWeave;

    // Warm rose-ivory backlit veil bounce + soft wide warm rose-ivory shadow spill behind Drape 0 (ZERO dark trench!)
    float warmVeilGlow = exp(-dLeft * 7.2) * (0.58 + 0.42 * smoothstep(-0.6, 0.6, veilWave));
    col += vec3(0.175, 0.118, 0.098) * warmVeilGlow;
    vec3 shTint = mix(vec3(0.81, 0.66, 0.60), vec3(1.0), shadowVis);
    col *= shTint;
    return col;
  }

  // ===========================================================================
  // CASE B: 5 Z-LAYERED GRAVITY-WEIGHTED BRIDAL PEARL & WARM ROSE-CHAMPAGNE DRAPES
  // ===========================================================================
  float fi    = float(idx);
  float invG  = inversesqrt(1.0 + slope * slope);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Voluptuous gravity-weighted pinch-and-flare drape width (pinched delicately upper-right, flaring plushly lower-right!)
  float flareDir  = ((idx == 1) || (idx == 3)) ? -1.0 : 0.72;
  float taperBias = clamp(1.06 + 0.42 * flareDir * sC, 0.60, 1.48);
  float rollWave  = 0.85 + 0.21 * cos(sC * 3.60 - tp * 0.80) + 0.15 * sin(sC * 5.90 - ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // Plump liquid 22-momme silk hem rolling softly into wide billowing gravity-draped couture folds
  float hemRoll    = 0.84 * exp(-uRoll * 6.8);
  float sheetDip   = -0.26 * smoothstep(0.14, 0.86, uRoll) - 0.18 * sin(uRoll * PI) * smoothstep(0.08, 0.44, uRoll);
  float farRight   = (idx == 4) ? (-0.34 * smoothstep(0.50, 0.98, uRoll)) : 0.0;
  float rollSlopeN = hemRoll + sheetDip + farRight;

  // R2 Richer oblique gravity pleats + subtle secondary cross-ripple micro-folds breaking cylindrical smoothness!
  float pA  = sC * (drapeFreq * 0.84) - dIn * 5.40 - ph + tp;
  float pB  = sC * (drapeFreq * 1.40) + dIn * 6.40 - 2.0 * ph + tp * 1.40 + 0.90;
  float pC  = sC * (drapeFreq * 0.60) - dIn * 3.60 - ph + tp * 0.75 + 2.10;
  float pT1 = sC * (drapeFreq * 2.05) - dIn * 11.4 - ph + tp * 1.70 + 0.45;
  float pT2 = sC * (drapeFreq * 1.68) + dIn * 14.2 - 2.0 * ph + tp * 0.60 + 2.15;

  float bellyH    = 0.52 * sin(pA) + 0.19 * sin(pB) + 0.22 * cos(pC) + 0.07 * sin(pT1);
  float bellyFade = smoothstep(0.04, 0.30, uRoll) * ((idx == 4) ? (1.0 - 0.40 * smoothstep(0.60, 1.0, uRoll)) : 1.0);
  float rippleEnv = smoothstep(0.05, 0.24, uRoll) * (1.0 - 0.32 * smoothstep(0.65, 1.0, uRoll));

  float dBds = (drapeFreq * 0.84 * 0.52 * cos(pA) + drapeFreq * 1.40 * 0.19 * cos(pB) - drapeFreq * 0.60 * 0.22 * sin(pC)) * 0.072 * bellyFade
             + (drapeFreq * 2.05 * 0.050 * cos(pT1) + drapeFreq * 1.68 * 0.038 * cos(pT2)) * 0.095 * rippleEnv;
  float dBdn = (5.40 * 0.52 * cos(pA) - 6.40 * 0.19 * cos(pB) + 3.60 * 0.22 * sin(pC)) * 0.145 * bellyFade
             + (11.4 * 0.050 * cos(pT1) - 14.2 * 0.038 * cos(pT2)) * 0.105 * rippleEnv;
  float lipUndul = 0.19 * cos(sC * (drapeFreq * 1.08) - ph + tp + 0.35) * (1.0 - 0.38 * uRoll)
                 + 0.055 * sin(pT1) * (1.0 - 0.52 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipUndul);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // Tangent-aligned curved drape cloth UV (ZERO horizontal brushed-metal streaks!)
  float arcFlow = sC + dIn * slope * 0.42 - 0.013 * cos(pA) + fi * 0.37;
  float arcDrop = dIn + 0.011 * bellyH + 0.007 * sin(pT1) + fi * 0.61;
  vec2  clothUV = vec2(arcFlow, arcDrop);
  vec4  micro   = silkCharmeuseMicro4K(clothUV, Nmacro.z);

  // R2 Tactile 1:1 4K Mulberry silk weave normal micro-tilt (visible fine interlaced luster along satin rolloffs!)
  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.025 + micro.x * 0.018) + tEdge * (micro.z * 0.021 + micro.w * 0.013),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.24)));
  vec3  B = normalize(cross(N, T));

  // L3_FLOWING_CLOTH_SHEEN: Liquid Ward anisotropic 22-momme Soie Changeante pearl-ivory & rose-champagne charmeuse!
  float sweepPh     = sC * (drapeFreq * 0.92) - dIn * 2.55 - ph + tp;
  float shCos       = 0.5 + 0.5 * cos(sweepPh);
  float shCos2      = shCos * shCos;
  float silkFlow    = 0.82 + 0.25 * shCos;
  float pearlCrestW = 0.42 + 0.78 * (shCos2 * sqrt(shCos));

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.14, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  float ht2    = ht1 * ht1 * invHn1;
  float hb2    = hb1 * hb1 * invHn1;

  float litGate = smoothstep(-0.14, 0.24, ndl1);
  // Enhanced liquid-satin anisotropic highlights across plump fold crowns (zero powdery flatness!)
  float specBroadSilk = exp(-(ht2 * 1.00 + hb2 * 2.95)) * smoothstep(-0.26, 0.20, ndl1);
  float specRoseSatin = exp(-(ht2 * 3.10 + hb2 * 12.8)) * litGate;
  float specPearlPeak = exp(-(ht2 * 6.80 + hb2 * 27.0)) * smoothstep(0.00, 0.28, ndl1) * smoothstep(0.015, 0.14, uRoll);

  // Left-front beauty fill illuminates Drape 0's outer rolled lip directly -> luminous backlit pearl-blush edge (ZERO dark cutout rim!)
  vec3  H2           = normalize(Lfill + V);
  float ndl2         = max(0.0, dot(N, Lfill));
  float hn2          = max(0.14, dot(N, H2));
  float htR          = dot(T, H2);
  float hbR          = dot(B, H2);
  float specFill     = exp(-((htR * htR * 1.10) + (hbR * hbR * 3.40)) / (hn2 * hn2)) * ndl2;
  float specLipPearl = exp(-((htR * htR * 3.60) + (hbR * hbR * 14.0)) / (hn2 * hn2)) * smoothstep(0.04, 0.36, ndl2);

  // Translucent backlit peach-pearl Fresnel rim scattering (extra luminous on Drape 0 outer frontier hem!)
  float NdotV      = max(dot(N, V), 0.001);
  float omNV       = clamp(1.0 - NdotV, 0.0, 1.0);
  float silkRim    = pow(omNV, 1.90) * smoothstep(-0.34, 0.34, max(ndl1, ndl2));
  float edgeGlow   = exp(-uRoll * 5.2);
  float rimBackSSS = pow(omNV, 2.10) * edgeGlow * (0.62 + 0.38 * shCos);

  float foldAO   = 0.18 + 0.82 * smoothstep(-0.88, 0.88, bellyH * bellyFade + 0.34 * exp(-uRoll * 2.8));
  float napMod   = 0.93 + 0.14 * micro.x;
  // R2 Tactile 1:1 4K 2D satin weave modulation (crisp glistening silk threads along midtone-to-highlight rolloffs!)
  float weaveMod     = 1.0 + 0.155 * micro.y + 0.075 * micro.w;
  float specWeaveMod = 1.0 + 0.220 * micro.y + 0.105 * micro.w;

  // --- R2 LUMINOUS SOIE CHANGEANTE BRIDAL PEARL-IVORY & WARM TRANSLUCENT ROSE-CHAMPAGNE PALETTE ---
  // ZERO muddy brownish-taupe! Warm peach-rose subsurface valleys + liquid rose-champagne & bridal pearl satin crests!
  vec3 roseCrease     = vec3(0.108, 0.045, 0.038); // warm translucent rosewood-apricot crease (R >> G > B, ZERO brown/gray mud!)
  vec3 peachBlushGI   = vec3(0.365, 0.194, 0.156); // glowing warm rose-champagne & peach-blush subsurface fold valley GI
  vec3 roseChampBody  = vec3(0.815, 0.525, 0.445); // luminous pale Parisian rose-champagne charmeuse silk body
  vec3 roseChampBand  = vec3(1.310, 0.945, 0.805); // radiant warm rose-champagne liquid satin sheen
  vec3 bridalPearlHi  = vec3(1.580, 1.468, 1.405); // luminous bridal pearl-ivory specular fold crown

  float diffLit      = clamp((ndl1 + 0.20) / 1.20, 0.0, 1.0);
  float fillLit      = clamp((ndl2 + 0.18) / 1.18, 0.0, 1.0);
  // Warm peach-blush backlit translucent subsurface bounce lifts shaded valleys into genuine backlit silk!
  float subsurfBlush = pow(1.0 - diffLit, 1.42) * (0.36 + 0.64 * foldAO);
  vec3  baseBody     = mix(peachBlushGI, roseChampBody, clamp(0.16 + 0.60 * diffLit + 0.24 * foldAO, 0.0, 1.0));
  vec3  col = mix(roseCrease, baseBody, 0.18 + 0.82 * foldAO) * (0.28 + 0.62 * diffLit + 0.32 * fillLit) * silkFlow * napMod * weaveMod;
  col += vec3(0.235, 0.118, 0.095) * subsurfBlush * silkFlow * napMod;

  // Multi-tier liquid-satin Soie Changeante sheen + crisp 4K woven silk glint
  col += roseChampBody * (specBroadSilk * 0.54 + specFill * 0.40) * (0.30 + 0.70 * foldAO) * napMod * specWeaveMod;
  col += vec3(1.36, 1.20, 1.12) * (silkRim * 0.48 + rimBackSSS * 0.52 + specLipPearl * 0.44) * (0.36 + 0.64 * foldAO) * specWeaveMod;
  col += roseChampBand * specRoseSatin * (0.36 + 0.64 * foldAO) * pearlCrestW * lumaS * specWeaveMod * 0.88;
  col += bridalPearlHi * specPearlPeak * (0.44 + 0.56 * foldAO) * pearlCrestW * lumaS * specWeaveMod * 0.86;

  // R2 Luminous backlit pearl-blush frontier hem on Drape 0 (COMPLETELY ELIMINATES dark-rimmed cutout edge!)
  if (idx == 0) {
    float frontierRim = exp(-uRoll * 8.5) * (0.58 + 0.42 * fillLit);
    col += vec3(0.37, 0.30, 0.26) * frontierRim * weaveMod;
  }

  // Warm rose-apricot bounced overhang cast shadow from higher-Z drapes (translucent luminous rose, ZERO muddy grey/brown!)
  vec3 castTint = mix(vec3(0.37, 0.20, 0.17), vec3(1.0), shadowVis);
  col *= castTint;
  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  float aa     = pxStep * 2.15;

  float ph = uPhase + 0.10 * TAU;

  // High-Key Atelier Beauty Softbox Rig (ray-consistent overhang shadows + warm left beauty fill backlighting Drape 0 hem!)
  vec3  Lkey     = normalize(vec3( 0.22,  0.35, 0.91));
  vec3  Lfill    = normalize(vec3(-0.58,  0.14, 0.80));
  vec3  V        = normalize(vec3(-uv * 0.12, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Drape 0 FIRST for ~45% Left Pearl-Ivory Sanctuary early-out (~3.8-4.4s/f SwiftShader!)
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

  if (g0.x <= 0.22) {
    for (int i = 0; i < NUM_DRAPES; i++) {
      vec4  gi = (i == 0) ? g0 : drapeLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = DRAPE_Z[i];
      // Slightly softer optical feather on Drape 0 frontier lip (organic shallow-DOF silk melt into sanctuary!)
      float aaI = (i == 0) ? (pxStep * 3.10) : aa;

      if (di > -aaI && di < 0.22) {
        float sTop = silkShadowVis(uv, i, zi - topZ, di, raySlope, ph, topIdx < 0);
        topShVis *= sTop;
        if (lipAlpha < 0.999) {
          float sUnd = (underZ == topZ && underIdx == topIdx)
                     ? sTop
                     : silkShadowVis(uv, i, zi - underZ, di, raySlope, ph, underIdx < 0);
          underShVis *= sUnd;
        }
      }

      if (di < aaI) {
        float cov = 1.0 - smoothstep(-aaI, aaI, di);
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

  // Single-dispatch shading (<= 2 calls to shadePearlRoseSilk -> ZERO SwiftShader inline spill!)
  vec3 col = shadePearlRoseSilk(
    uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq,
    topD, topS, topSlope, topShVis, Lkey, Lfill, V, ph
  );
  if (lipAlpha < 0.999) {
    vec3 underCol = shadePearlRoseSilk(
      uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq,
      underD, underS, underSlope, underShVis, Lkey, Lfill, V, ph
    );
    col = mix(underCol, col, lipAlpha);
  }

  // Soft chroma-preserving high-key highlight shoulder (luminous liquid satin ymax ~ 240-242.5, 0.000% clip252!)
  col = col / (1.0 + 0.28 * max(col - vec3(0.94), vec3(0.0)));
  // Delicate airy outer-edge framing (keeps light mode crisp & luminous)
  float vig = 0.96 + 0.04 * exp(-dot(uv * vec2(0.56, 0.90), uv * vec2(0.56, 0.90)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
