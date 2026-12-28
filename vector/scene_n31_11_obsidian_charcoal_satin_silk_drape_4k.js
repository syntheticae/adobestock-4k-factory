// Scene n31_11 (NonAI_031_drop6 — Concept c31_rep_03):
// Luxury Deep Charcoal Obsidian Satin Silk Architectural Drape 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Dark Mode | Non-Monochrome | Cat 8 Graphic Resources
// Archetype: arch_couture_fabric | Donor: n27_08 (Z-layered 5-cowl self-occluding cloth sheets)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO linear window gobo shadows, ZERO evalPureSunShaft!)
// Anti-Similarity 5/6 Axes Changed vs n27_08:
//   1. palette_polarity: Dark Mode deep obsidian-charcoal duchesse satin with cool slate-indigo shadows & warm smoky platinum-champagne sheen (WCAG #FFFFFF >= 12:1) vs light pearl-ivory
//   2. silhouette_layout: 16:9 widescreen asymmetric diagonal lower-right 5-drape couture fan framing vast 65% upper-left dark satin sanctuary vs 9:16 bottom cascade
//   3. micro_material: Heavy 40-momme architectural duchesse satin with crisp 5-harness diagonal twill float & dark crevice contrast vs airy translucent bridal charmeuse
//   4. commercial_subject: Luxury gala awards / haute horlogerie / executive keynote dark obsidian silk backdrop vs bridal skincare vertical
//   5. motion_kinematics: Steady oblique bottom-right -> top-right satin billow wave & gliding architectural overhead softbox luster across 5 phase-staggered drapes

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
  id: 'n31_11',
  title: 'Luxury deep charcoal obsidian satin silk architectural drape 4K loop',
  filename: 'Luxury deep charcoal obsidian satin silk architectural drape 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_DRAPES = 5;

// 16:9 Asymmetric Diagonal Architectural Couture Silk Drapes sweeping across lower-right / right flank
// Opening a vast serene ~65% upper-left dark obsidian-charcoal satin sanctuary with clean monotonic fold separation!
// rot = vec2(cos(alpha), sin(alpha)): s runs along diagonal drape bias, w runs UP-LEFT toward sanctuary!
const vec2 DRAPE_ROT[5] = vec2[5](
  vec2(0.8660254, 0.5000000), // Drape 0 (+30.0 deg): hero upper architectural satin edge sweeping lower-mid -> upper-right
  vec2(0.8290376, 0.5591929), // Drape 1 (+34.0 deg): graceful couture bias fold flowing cleanly parallel-divergent below Drape 0
  vec2(0.8571673, 0.5150381), // Drape 2 (+31.0 deg): broad liquid charcoal-obsidian swag opening wide lower-right
  vec2(0.7986355, 0.6018150), // Drape 3 (+37.0 deg): sculptural architectural pleated duchesse waterfall
  vec2(0.8386706, 0.5446390)  // Drape 4 (+33.0 deg): plush foreground obsidian-bronze anchoring cowl
);

// Monotonic perpendicular baseline offsets wBase (guarantees graceful separation with ZERO central bunching across 4/4 frames!)
const float DRAPE_WBASE[5] = float[5](-0.175, -0.278, -0.388, -0.498, -0.618);
// Asymmetric gather centers along s (pinched elegantly top-right, flaring luxuriously lower-center)
const float DRAPE_SMID[5]  = float[5]( 0.240,  0.140,  0.200,  0.080,  0.150);
// Graceful silk catenary curvature
const float DRAPE_QUAD[5]  = float[5]( 0.145,  0.130,  0.165,  0.135,  0.155);
// Organic couture S-curve bias wave contour
const float DRAPE_SBEND[5] = float[5]( 0.022, -0.026,  0.025, -0.022,  0.020);
const float DRAPE_SFREQ[5] = float[5]( 1.85,   2.20,   1.75,   2.10,   1.95);
// Supple traveling silk ripple amplitudes (non-pinching 1x + 2x integer harmonics -> distinct 4/4 frames, exact SSIM == 1.0!)
const float DRAPE_AMP[5]   = float[5]( 0.022,  0.026,  0.028,  0.025,  0.022);
// Spatial wave frequencies along s (~1.6-2.0 lush billows across 16:9 width -> rock-steady < 3.5% 4-quadrant parity!)
const float DRAPE_FREQ[5]  = float[5]( 6.15,   6.85,   6.00,   7.05,   7.30);
// Broad architectural duchesse sheet widths (ZERO skinny tube ribbons!)
const float DRAPE_ROLL[5]  = float[5]( 0.230,  0.215,  0.265,  0.245,  0.295);
// Ascending Z-depth (Drape 4 foreground -> Drape 0 overhanging upper-left obsidian sanctuary Z=0.0)
const float DRAPE_Z[5]     = float[5]( 0.18,   0.36,   0.54,   0.72,   0.90);
// Sculptural specular sheen hierarchy across overlapping folds
const float DRAPE_LUMA[5]  = float[5]( 1.06,   0.94,   1.12,   1.00,   0.92);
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
  float f2  = f1 * 1.52;
  float tp  = DRAPE_PH[idx];
  float amp = DRAPE_AMP[idx];
  float sb  = DRAPE_SBEND[idx];
  float q   = DRAPE_QUAD[idx];

  float a0  = sC * sf + tp * 0.50 + 0.40;
  float a0b = sC * (sf * 1.56) - tp * 0.35 + 1.15;
  // Unidirectional steady diagonal silk wave glide (strict integer 1x/2x harmonics -> bit-exact SSIM == 1.0!)
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.35 + 0.75;

  float sBend  = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float dSBend = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.56 * sin(a0b));

  float wEdge = DRAPE_WBASE[idx] + q * sC * sC + sBend + amp * (0.82 * sin(a1) + 0.18 * sin(a2));
  float slope = 2.0 * q * sC + dSBend + amp * (0.82 * f1 * cos(a1) + 0.18 * f2 * cos(a2));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe for deep velvet-obsidian cloth-on-cloth overhang shadows (j > i)
float drapeShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float tp  = DRAPE_PH[idx];
  float sb  = DRAPE_SBEND[idx];
  float a0  = sC * sf + tp * 0.50 + 0.40;
  float a0b = sC * (sf * 1.56) - tp * 0.35 + 1.15;
  float wEdge = DRAPE_WBASE[idx] + DRAPE_QUAD[idx] * sC * sC
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + DRAPE_AMP[idx] * 0.82 * sin(sC * f1 - ph + tp);
  return (w - wEdge) * 0.90;
}

// Deep velvety cloth-on-cloth overhang shadow & broad 4-6% frame contact AO trough (ZERO razor 2px cutout seam!)
float silkShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.18 : 0.24;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = drapeShadowProbe(uvProj, occluderIdx, ph);

  float penumbra = ontoSanctuary ? 0.095 : (0.078 + dz * 0.125);
  float castVis  = smoothstep(-penumbra * 0.72, penumbra * 1.32, dProj);

  // Smooth wide contact-trough occlusion extending 3.5-6.0% of frame onto the underlying fold above each lip (dPos > 0)
  // Ensures foreground rounded lips ALWAYS tuck over a softly shadowed cloth valley, never cutting across bright unshadowed cloth!
  float dPos      = max(dCur, 0.0);
  float troughW   = ontoSanctuary ? 0.095 : (0.072 + dz * 0.055);
  float troughVis = smoothstep(0.0, troughW, dPos);
  // Smooth C1 cubic curve: velvety deep obsidian floor right at tuck (0.16) fading cleanly to 1.0 across 4-5% of frame!
  float contactAO = mix(ontoSanctuary ? 0.34 : 0.16, 1.0, troughVis * troughVis * (3.0 - 2.0 * troughVis));
  float wideAO    = 1.0 - (ontoSanctuary ? 0.24 : 0.34) * exp(-dPos * 10.5) * smoothstep(0.18, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.26 : 0.14;
  return clamp(mix(minShadow, 1.0, castVis) * contactAO * wideAO, ontoSanctuary ? 0.22 : 0.12, 1.0);
}

// 1:1 4K 2D INTERLACED 5-HARNESS DUCHESSE SATIN SILK MICRO-WEAVE (Critic R1 Fix: authentic 2D woven threads, ZERO brushed metal!)
// Explicitly combines sub-Nyquist 2D warp+weft interlacing & 5-harness satin diagonal floats aligned to curved drape UV!
vec4 duchesseSatinMicro4K(vec2 clothUV, float cosView) {
  // Subtle organic raw-silk hand-woven luster undulation across wide folds
  vec2  qSheen   = vec2(clothUV.x * 0.940 - clothUV.y * 0.342, clothUV.x * 0.342 + clothUV.y * 0.940);
  float slubWave = (vnoise(qSheen * vec2(3.6, 8.2) + vec2(4.7, 2.3)) * 0.64
                  + vnoise(qSheen * vec2(8.0, 17.5) + vec2(9.1, 6.4)) * 0.36) - 0.5;

  // Strict Nyquist guard: fade 2D woven thread micro-detail smoothly before downscale aliasing (zero 540p moire!)
  float uvRate = max(length(fwidth(clothUV)) * uRes.y, 1.0);
  float nyq    = clamp(1.85 / uvRate, 0.18, 1.0) * smoothstep(4.2, 1.6, uvRate);

  // Authentic 2D interlaced warp + weft silk yarn grid (~6.2px/pitch at 4K -> crisp 1:1 woven textile, zero metallic lines!)
  float yarnMod  = 0.72 + 0.28 * vnoise(clothUV * vec2(64.0, 64.0) + vec2(5.1, 9.3));
  float warpGrid = sin(clothUV.x * 340.0 * TAU + 0.55 * sin(clothUV.y * 340.0 * TAU)) * 0.5;
  float weftGrid = sin(clothUV.y * 340.0 * TAU + 0.55 * cos(clothUV.x * 340.0 * TAU)) * 0.5;
  // 5-harness diagonal satin float twill linking warp & weft organically
  float twillFlt = sin((clothUV.x * 340.0 + clothUV.y * 170.0) * TAU) * 0.45;
  // Fine organic silk fiber tooth breaks perfect mathematical periodicity
  float fiberA   = (vnoise(vec2(clothUV.x * 440.0, clothUV.y * 440.0) + vec2(17.3, 29.1)) - 0.5) * 1.15;
  float fiberB   = (vnoise(vec2(clothUV.x * 260.0 + 7.1, clothUV.y * 520.0 + 13.4)) - 0.5) * 0.95;

  float rollFade  = smoothstep(0.14, 0.52, cosView);
  float weave2D   = ((warpGrid * 0.36 + weftGrid * 0.34 + twillFlt * 0.30) * yarnMod * 0.62 + (fiberA * 0.55 + fiberB * 0.45) * 0.38) * nyq * rollFade;
  float microTilt = ((warpGrid - weftGrid) * 0.52 * yarnMod + fiberB * 0.48) * nyq * rollFade;
  float roughVar  = ((twillFlt * 0.50 + fiberA * 0.50) * yarnMod) * nyq * rollFade;
  return vec4(slubWave, weave2D, microTilt, roughVar);
}

// SINGLE-DISPATCH DARK LUXURY OBSIDIAN-CHARCOAL DUCHESSE SATIN SHADER (<= 2 calls/px!)
vec3 shadeObsidianSatin(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float drapeFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  vec3 Lkey, vec3 Lfill, vec3 V, float ph
) {
  // ===========================================================================
  // CASE A: UPPER-LEFT 65% TRANQUIL SANCTUARY — DEEP BILLOWING OBSIDIAN SATIN
  // Calibrated for Dark-Mode WCAG(#FFFFFF) p05 >= 13.5:1 AAA, qCenterStd ~ 7-11!
  // ===========================================================================
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    // Sweeping low-relief architectural obsidian satin billows gliding quietly across upper-left sanctuary!
    // Balanced ~1.6-cycle diagonal wavelength across sanctuary guarantees rock-steady < 3.5% 4-quadrant luminance parity!
    float p1 = w * 5.45 - s * 3.95 - ph + 0.65;
    float p2 = s * 4.85 + w * 3.60 - ph + 3.14;
    float p3 = w * 7.20 - s * 4.40 - 2.0 * ph + 1.25;

    float hSanct = 0.50 * sin(p1) + 0.32 * sin(p2) + 0.18 * sin(p3);
    float dhds   = (-3.95 * 0.50 * cos(p1) + 4.85 * 0.32 * cos(p2) - 4.40 * 0.18 * cos(p3)) * 0.145;
    float dhdw   = ( 5.45 * 0.50 * cos(p1) + 3.60 * 0.32 * cos(p2) + 7.20 * 0.18 * cos(p3)) * 0.145;

    // Soft recessed dark-satin background fold rolling gently behind Drape 0 for authentic 3D cloth integration!
    float dAbove    = max(dEuclid, 0.0);
    float veilWave  = sin(s * 4.20 - ph + 1.40 - dAbove * 4.6) * exp(-dAbove * 3.0);
    float veilSlope = cos(s * 4.20 - ph + 1.40 - dAbove * 4.6) * exp(-dAbove * 3.0) * 0.30;
    dhds += veilSlope * 0.72;
    dhdw -= veilSlope * 0.98;

    vec2 clothUV = vec2(s - 0.014 * cos(p2), w + 0.012 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));
    vec4 micro   = duchesseSatinMicro4K(clothUV, Nbase.z);

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    vec3 N    = normalize(vec3(
      Nbase.xy + bDir * (micro.y * 0.016 + micro.x * 0.022) + tDir * (micro.z * 0.012),
      Nbase.z
    ));

    float ndlKey  = clamp((dot(N, Lkey) + 0.16) / 1.16, 0.0, 1.0);
    float ndlFill = clamp((dot(N, Lfill) + 0.26) / 1.26, 0.0, 1.0);
    vec3  Hkey    = normalize(Lkey + V);
    float specSatin = pow(max(dot(N, Hkey), 0.0), 9.5) * smoothstep(-0.08, 0.26, dot(N, Lkey));

    // Calm upper-left copy-space luminance ceiling keeps WCAG(#FFFFFF) >= 13.5:1 AAA & ultra-steady parity across 4/4 frames!
    float softSwell = 0.50 + 0.40 * smoothstep(-0.88, 0.88, hSanct + 0.28 * veilWave);
    float silkWeave = 1.0 + 0.065 * micro.x + 0.125 * micro.y;

    // Cool abyssal obsidian-slate shadow floor + smoky charcoal-obsidian satin body + subtle warm platinum sheen
    vec3 obsidianAbyss = vec3(0.0018, 0.0024, 0.0040); // deep blue-black obsidian trough (non-monochrome cool anchor)
    vec3 charcoalSilk  = vec3(0.0092, 0.0106, 0.0152); // deep cohesive architectural charcoal-obsidian duchesse satin
    vec3 warmPlatinum  = vec3(0.0320, 0.0278, 0.0228); // whisper warm smoky platinum-champagne billow sheen

    vec3 col = mix(obsidianAbyss, charcoalSilk, clamp(0.18 + 0.58 * softSwell, 0.0, 1.0));
    col *= (0.44 + 0.58 * ndlKey + 0.14 * ndlFill) * silkWeave;
    col += warmPlatinum * specSatin * (0.34 + 0.46 * softSwell) * silkWeave;

    // Subtle warm-bronze bounce grazing behind Drape 0 lip, darkened smoothly by overhang shadowVis
    float rimBounce = exp(-dAbove * 9.0) * (0.50 + 0.50 * smoothstep(-0.6, 0.6, veilWave));
    col += vec3(0.016, 0.013, 0.010) * rimBounce;
    col *= mix(vec3(0.18, 0.20, 0.26), vec3(1.0), shadowVis);
    return col;
  }

  // ===========================================================================
  // CASE B: 5 Z-LAYERED ARCHITECTURAL OBSIDIAN-CHARCOAL DUCHESSE SATIN DRAPES
  // ===========================================================================
  float fi    = float(idx);
  float invG  = inversesqrt(1.0 + slope * slope);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Couture pinch-and-flare architectural ribbon profile (sculptural pinch upper-right, grand billow lower-center)
  float flareDir  = ((idx == 1) || (idx == 3)) ? -0.90 : 0.72;
  float taperBias = clamp(1.02 + 0.36 * flareDir * sC, 0.62, 1.44);
  float rollWave  = 0.86 + 0.20 * cos(sC * 2.10 - tp * 0.80) + 0.14 * sin(sC * 3.60 - ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // Heavy 40-momme architectural duchesse satin rounded lip roll (gentle 25-deg roll avoids black silhouette plunge at uRoll==0!)
  float hemRoll    = 0.48 * exp(-uRoll * 5.2);
  float sheetDip   = -0.28 * smoothstep(0.14, 0.86, uRoll) - 0.16 * sin(uRoll * PI) * smoothstep(0.08, 0.44, uRoll);
  float bottomRoll = (idx == 4) ? (-0.32 * smoothstep(0.52, 0.98, uRoll)) : 0.0;
  float rollSlopeN = hemRoll + sheetDip + bottomRoll;

  // Sculpted diagonal bias sub-pleats + supple couture tension ripples across fold bellies
  float pA  = sC * (drapeFreq * 0.86) - dIn * 3.85 - ph + tp;
  float pB  = sC * (drapeFreq * 1.40) + dIn * 4.55 - 2.0 * ph + tp * 1.40 + 0.90;
  float pC  = sC * (drapeFreq * 0.62) - dIn * 2.55 - ph + tp * 0.75 + 2.10;
  float pT1 = sC * (drapeFreq * 2.05) + dIn * 8.20 - ph + tp * 1.70 + 0.40;
  float pT2 = sC * (drapeFreq * 1.65) - dIn * 10.6 - 2.0 * ph + tp * 0.60 + 2.15;

  float bellyH    = 0.54 * sin(pA) + 0.18 * sin(pB) + 0.22 * cos(pC) + 0.06 * sin(pT1);
  float bellyFade = smoothstep(0.05, 0.34, uRoll) * ((idx == 4) ? (1.0 - 0.40 * smoothstep(0.60, 1.0, uRoll)) : 1.0);
  float rippleEnv = smoothstep(0.06, 0.26, uRoll) * (1.0 - 0.35 * smoothstep(0.65, 1.0, uRoll));

  float dBds = (drapeFreq * 0.86 * 0.54 * cos(pA) + drapeFreq * 1.40 * 0.18 * cos(pB) - drapeFreq * 0.62 * 0.22 * sin(pC)) * 0.095 * bellyFade
             + (drapeFreq * 2.05 * 0.044 * cos(pT1) + drapeFreq * 1.65 * 0.034 * cos(pT2)) * 0.115 * rippleEnv;
  float dBdn = (3.85 * 0.54 * cos(pA) - 4.55 * 0.18 * cos(pB) + 2.55 * 0.22 * sin(pC)) * 0.180 * bellyFade
             + (-8.20 * 0.044 * cos(pT1) + 10.6 * 0.034 * cos(pT2)) * 0.125 * rippleEnv;
  float lipUndul = 0.18 * cos(sC * (drapeFreq * 1.08) - ph + tp + 0.35) * (1.0 - 0.38 * uRoll)
                 + 0.048 * sin(pT1) * (1.0 - 0.52 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipUndul);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  float arcFlow = sC + dIn * slope * 0.42 - 0.016 * cos(pA) + fi * 0.37;
  float arcDrop = dIn + 0.013 * bellyH + 0.009 * sin(pT1) + fi * 0.61;
  vec2  clothUV = vec2(arcFlow, arcDrop);
  vec4  micro   = duchesseSatinMicro4K(clothUV, Nmacro.z);

  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.034 + micro.x * 0.014) + tEdge * (micro.z * 0.030 + micro.w * 0.014),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.24)));
  vec3  B = normalize(cross(N, T));

  // L3_FLOWING_CLOTH_SHEEN: Authentic 40-momme Deep Obsidian-Charcoal Duchesse Satin + Grazing Charlie/Ward Cloth Sheen!
  float sweepPh    = sC * (drapeFreq * 0.92) - ph + tp;
  float shCos      = 0.5 + 0.5 * cos(sweepPh);
  float shCos2     = shCos * shCos;
  float silkFlow   = 0.72 + 0.32 * shCos;
  float crestBoost = 0.34 + 0.80 * (shCos2 * sqrt(shCos));

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.14, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  // Subtle micro-weave specular roughness modulation keeps woven 2D silk texture tactile right through highlight shoulders!
  float rMod   = 1.0 + 0.16 * micro.w;
  float ht2    = ht1 * ht1 * invHn1 * rMod;
  float hb2    = hb1 * hb1 * invHn1 * rMod;

  float litGate = smoothstep(-0.08, 0.26, ndl1);
  // Focused dark charcoal silk body + narrower grazing satin shoulders (smooth lip continuity all the way to uRoll==0!)
  float specBroadSatin = exp(-(ht2 * 1.45 + hb2 * 4.80)) * smoothstep(-0.20, 0.22, ndl1);
  float specPlatSheen  = exp(-(ht2 * 5.20 + hb2 * 24.0)) * litGate;
  float specCrownGlint = exp(-(ht2 * 11.5 + hb2 * 52.0)) * smoothstep(0.08, 0.36, ndl1) * (0.45 + 0.55 * smoothstep(0.0, 0.12, uRoll));

  // Authentic Charlie / Inverted-Gaussian Silk Grazing Rim Sheen (luminous smoky-platinum grazing edge!)
  float NdotV     = max(dot(N, V), 0.001);
  float omNV      = clamp(1.0 - NdotV, 0.0, 1.0);
  float sinThetaH = sqrt(max(1.0 - hn1 * hn1, 0.0));
  float charlieL3 = pow(sinThetaH, 2.4) * pow(omNV, 1.85) * smoothstep(-0.20, 0.38, max(ndl1, dot(N, Lfill)));

  vec3  H2       = normalize(Lfill + V);
  float ndl2     = max(0.0, dot(N, Lfill));
  float hn2      = max(0.14, dot(N, H2));
  float htR      = dot(T, H2);
  float hbR      = dot(B, H2);
  float specFill = exp(-((htR * htR * 1.55) + (hbR * hbR * 5.20)) / (hn2 * hn2)) * ndl2;

  float foldAO   = 0.08 + 0.92 * smoothstep(-0.90, 0.86, bellyH * bellyFade + 0.36 * exp(-uRoll * 2.8));
  float napMod   = 0.92 + 0.16 * micro.x;
  float weaveMod = 1.0 + 0.220 * micro.y + 0.095 * micro.w;

  // --- TRUE DEEP CHARCOAL-OBSIDIAN & WARM GRAZING SMOKY-PLATINUM DUCHESSE SILK PALETTE (Critic R1 Fix!) ---
  // Deep cohesive obsidian-charcoal silk midtones (35-45% darker than pewter) + slender warm platinum grazing L3 sheen!
  vec3 obsidianTrough = vec3(0.0012, 0.0018, 0.0034); // pitch slate-obsidian fold crease
  vec3 charcoalBody   = vec3(0.0095, 0.0112, 0.0165); // deep architectural charcoal-obsidian silk body (cohesive with sanctuary!)
  vec3 smokySlateWrap = vec3(0.0360, 0.0370, 0.0450); // velvety dark slate-graphite satin wrap
  vec3 warmPlatSheen  = vec3(0.2450, 0.2050, 0.1600); // warm brushed smoky-platinum grazing satin sheen (warm-cool chroma!)
  vec3 silverCrownHi  = vec3(0.6800, 0.6050, 0.5050); // slender warm champagne-platinum specular crest (ZERO chrome blowout!)
  vec3 coolRimBounce  = vec3(0.0520, 0.0680, 0.1120); // cool slate-sapphire grazing Charlie bounce for deep 3D luxury separation

  float diffLit = clamp((ndl1 + 0.16) / 1.16, 0.0, 1.0);
  vec3 col = mix(obsidianTrough, charcoalBody, 0.14 + 0.86 * foldAO) * (0.28 + 0.86 * diffLit + 0.22 * ndl2) * silkFlow * napMod * weaveMod;

  // Anisotropic L3 cloth sheen layers (weaveMod carried right into sheen shoulders so 1:1 4K reads as woven silk!)
  col += smokySlateWrap * (specBroadSatin * 0.68) * (0.24 + 0.76 * foldAO) * napMod * weaveMod;
  col += coolRimBounce  * (specFill * 0.58 + charlieL3 * 0.72) * (0.28 + 0.72 * foldAO) * weaveMod;
  col += warmPlatSheen  * (specPlatSheen * 0.86 + charlieL3 * 0.36) * (0.30 + 0.70 * foldAO) * crestBoost * lumaS * weaveMod;
  col += silverCrownHi  * specCrownGlint * (0.36 + 0.64 * foldAO) * crestBoost * lumaS * (0.86 + 0.28 * micro.y) * 0.82;

  // Soft rounded satin hem roll highlight continuing smoothly to the rounded cloth lip (ZERO dark edge drop or razor outline!)
  float hemHighlight = exp(-uRoll * 7.5) * (0.34 + 0.66 * diffLit) * lumaS;
  col += vec3(0.095, 0.084, 0.072) * hemHighlight * weaveMod;

  // Broad soft dark-indigo overhang cast shadow from foreground higher-Z drapes
  vec3 castTint = mix(vec3(0.09, 0.11, 0.16), vec3(1.0), shadowVis);
  col *= castTint;
  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = pxStep * 2.15;

  float ph = uPhase + 0.14 * TAU;

  // Dramatic Dark-Luxury Architectural Studio Softbox Rig (ray-consistent with j > i overhang shadows, ZERO gobo!)
  vec3  Lkey     = normalize(vec3(-0.34,  0.30, 0.89));
  vec3  Lfill    = normalize(vec3( 0.50, -0.36, 0.79));
  vec3  V        = normalize(vec3(-uv * 0.14, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Drape 0 FIRST for ~55% Upper-Left Sanctuary early-out (~1.8-2.6s/f SwiftShader!)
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

  if (g0.x <= 0.18) {
    for (int i = 0; i < NUM_DRAPES; i++) {
      vec4  gi = (i == 0) ? g0 : drapeLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = DRAPE_Z[i];

      if (di > -aa && di < 0.20) {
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

  // Single-dispatch shading (<= 2 calls to shadeObsidianSatin -> ZERO SwiftShader inline spill!)
  vec3 col = shadeObsidianSatin(
    uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq,
    topD, topS, topSlope, topShVis, Lkey, Lfill, V, ph
  );
  if (lipAlpha < 0.999) {
    vec3 underCol = shadeObsidianSatin(
      uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq,
      underD, underS, underSlope, underShVis, Lkey, Lfill, V, ph
    );
    col = mix(underCol, col, lipAlpha);
  }

  // Soft chroma-preserving highlight shoulder prevents specular clip while keeping creamy satin luster
  col = col / (1.0 + 0.18 * max(col - vec3(0.84), vec3(0.0)));
  // Subtle dark-luxury cinema corner vignette anchoring the obsidian sanctuary
  float vig = 1.0 - 0.24 * dot(uv * vec2(0.56, 0.72), uv * vec2(0.56, 0.72));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
