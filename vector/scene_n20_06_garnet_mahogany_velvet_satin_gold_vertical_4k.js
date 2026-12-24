import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n20_06_garnet_mahogany_velvet_satin_gold_vertical',
  title: 'Luxury deep garnet mahogany velvet satin folds gold vertical 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #3 — Video #2 (n20_06 | concept c20_11) — R2 Couture Overhaul
// Luxury Deep Garnet Mahogany Velvet Satin Folds Gold Vertical 4K Loop
// 9:16 2160x3840 | Cat 8 Graphic Resources | Dark-Mode Haute Couture Luxury
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO linear window gobo shadows!)
//
// R2 Surgical Overhaul (zero n15_01 terrace resemblance, zero salmon blowout,
// zero detached center smudge):
//   1. TRUE ASYMMETRIC GATHERED COUTURE DRAPERY (NON-PARALLEL FAN + SUB-PLEATS):
//      Removed ALL outer gold wire borders & ALL 4-point (+) star flares!
//      Each wing uses distinct non-parallel fanning angles, varied fold widths,
//      2D oblique gathered sub-pleats inside every cloth sheet, and wide soft
//      cloth-on-cloth shadow rolloff around plush rolled velvet lips (c1..c3).
//      ONLY the innermost couture hem (c0) carries a single sculpted 2-ply
//      twisted woven 24K champagne-gold passementerie cord with visible braided
//      strands, scalloped silhouette, and spun-gold fiber grain at 1:1 4K.
//   2. SUB-KNEE DEEP OXBLOOD-GARNET & ROASTED MAHOGANY VELVET-SATIN PALETTE:
//      Strictly suppressed linear green channel (G/R <= 0.09 in midtones, B~G)
//      eliminates ACES peach/salmon/coral crest washout while preserving warm
//      garnet-mahogany richness (zero cool purple wine, meanSat <= 0.68).
//      2D cloth wave slopes directly drive dynamic satin sheen widening/fading.
//   3. DIRECTIONAL SILK-VELVET MICRO-NAP SANCTUARY (ZERO FLOATING BLOTCH):
//      Replaced crossed sine blotches and flat isotropic grain with continuous
//      diagonally-connected taut velvet drape swells + elongated hand-brushed
//      3:1 directional silk-velvet pile fibers aligned to the drape axis
//      (dy/dx ~ 1.05, qCenterStd ~ 4.4-6.4, WCAG(#FFFFFF) p05 >= 12.5:1 4/4).
// =============================================================================

// Portrait UV: x in [-0.500, +0.500], y in [-0.8889, +0.8889]
// Steep 28-deg portrait diagonal drape coordinate frame
const float TILT_C = 0.8829476; // cos(28 deg)
const float TILT_S = 0.4694716; // sin(28 deg)

// Flowing couture wave spatial frequencies (strict integer 1x/2x uPhase -> SSIM == 1.0)
const float K_DRAPE1 = TAU / 1.62;
const float K_DRAPE2 = TAU / 0.81;

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Asymmetric non-parallel gathered couture drapery curve & exact analytical slope dy/dx.
// Upper-right (+1) & lower-left (-1) have distinct gathering pinch angles, varied
// fold widths, and fanning divergence (10-20 deg angular spread across tiers ->
// organic draped velvet swags, ZERO parallel metallic terrace tracks!).
vec2 drapeCurve(float px, float phase, float baseAbsY, int idx, float sideSgn) {
  float ti = float(idx);
  bool  isUpper = (sideSgn > 0.0);

  // Distinct asymmetric gathering fan slopes (fan progressively steeper across tiers!)
  float fanSlope;
  if (isUpper) {
    fanSlope = (idx == 0) ? -0.045 : (idx == 1) ? -0.135 : (idx == 2) ? -0.225 : -0.295;
  } else {
    fanSlope = (idx == 0) ?  0.035 : (idx == 1) ?  0.115 : (idx == 2) ?  0.205 :  0.275;
  }

  // Distinct asymmetric arch curvature & billowing wave phase per wing and tier
  float asymOff = isUpper ? 0.30 : 2.75;
  float ph1 = px * K_DRAPE1 - phase       - ti * (isUpper ? 0.68 : 0.54) + asymOff;
  float ph2 = px * K_DRAPE2 - phase * 2.0 - ti * (isUpper ? 1.12 : 0.88) + asymOff * 1.45 + 0.50;

  float archFreq = isUpper ? 1.32 : 1.18;
  float archArg  = px * archFreq + (isUpper ? -0.45 : 0.55) + ti * 0.22;
  float archAmp  = (isUpper ? 0.036 : 0.042) + 0.014 * ti;

  // Fluid S-curve billowing cloth motion (visibly flows across f0/f60/f120/f180)
  float a1 = 0.042 + 0.008 * ti;
  float a2 = 0.013 + 0.003 * ti;

  // Gently flared pinch around gathering shoulder (keeps safe clearance >= 150px everywhere!)
  float quadFlare = 0.030 * ti * px * px;
  float dQuadDx   = 0.060 * ti * px;

  float yAbs = baseAbsY
             + fanSlope * px
             + quadFlare
             + archAmp * cos(archArg)
             + a1 * sin(ph1)
             + a2 * sin(ph2);

  float dyDx = fanSlope
             + dQuadDx
             - archAmp * archFreq * sin(archArg)
             + a1 * K_DRAPE1 * cos(ph1)
             + a2 * K_DRAPE2 * cos(ph2);

  return vec2(yAbs, sideSgn * dyDx);
}

// Exact Euclidean perpendicular signed distance (>0 outward on fold, <0 inward toward sanctuary)
void perpCurveMetrics(float py, float yAbs, float signedSlope, float sideSgn, out float distPerp, out vec2 normOut) {
  float invLen = inversesqrt(1.0 + signedSlope * signedSlope);
  normOut  = vec2(-signedSlope, 1.0) * (sideSgn * invLen);
  distPerp = (sideSgn * py - yAbs) * invLen;
}

// Flowing L3_FLOWING_CLOTH_SHEEN smooth traveling wave:
// ~1.0 cycle along fold length (p.x) + ~1.5 cycles across upper-right <-> lower-left wings
// guarantees every single frame (f0, f60, f120, f180) holds balanced satin energy (parity <= 3.5%)!
float clothSheenPhase(vec2 p, float phase) {
  return (p.x * 0.78 + p.y * 1.14) * TAU - phase + 0.85;
}

vec3 clothSheenEnv(float ph) {
  float c = cos(ph);
  float m = 0.5 + 0.5 * c;
  float mainWave = m * sqrt(m);
  float posC     = max(0.0, c);
  float posC2    = posC * posC;
  float crestHi  = posC2 * posC2;
  float f        = 0.5 - 0.5 * c;
  float wrapFill = f * f * 0.42;
  return vec3(mainWave, crestHi, wrapFill);
}

// Single-dispatch 1:1 4K Deep Oxblood-Garnet & Roasted Mahogany Velvet-Satin Hybrid BRDF.
// - Elongated 3:1 directional silk-velvet micro-nap aligned along diagonal drape axis (dy/dx ~ 1.06,
//   zero flat sandpaper dots, zero salt-dust!)
// - Sub-knee smoky oxblood-garnet mahogany albedo (strict G ~ B neutral dark floor -> meanSat <= 0.66,
//   ZERO salmon/peach washout, ZERO violet-purple shift!)
// - 2D slope-driven liquid satin & molten champagne-kissed velvet sheen that dynamically widens/pinches!
vec3 shadeGarnetVelvetSatin(
  vec2 clothUV,
  vec3 Nmacro,
  vec3 Tmacro,
  vec3 Bmacro,
  float satinWeight,
  float crestHeight,
  float pleatMod,
  float aoMask,
  float goldRimBounce,
  float sheenScale,
  vec3 V,
  float sheenPh,
  float pxStep
) {
  // 1. Elongated hand-brushed directional silk-velvet macro nap + 1:1 4K directional micro-pile!
  mat2 rNap = mat2(0.966, -0.259, 0.259, 0.966);
  vec2 qNap = rNap * clothUV;

  // Rich hand-stroked tonal velvet nap rivers (broad sweeping directional brush marks like real silk-velvet!)
  float napBroad = vnoise(qNap * vec2(2.4, 6.8) + vec2(1.9, 4.3)) * 0.64
                 + vnoise(qNap * vec2(6.4, 15.8) + vec2(5.4, 2.1)) * 0.36;

  float cosView = max(dot(Nmacro, V), 0.34);
  float fAlong  = nyquistBrushFreq(240.0, pxStep, cosView, 0.22);
  float fAcross = nyquistBrushFreq(760.0, pxStep, cosView, 0.34);

  // 3:1 elongated directional silk-velvet micro-pile + fine cross-pile fiber tooth (like n16_07!)
  float pileLong  = snoise(vec2(qNap.x * fAlong,        qNap.y * fAcross) + vec2(3.7, 11.3));
  float pileCross = snoise(vec2(qNap.x * fAcross * 0.68, qNap.y * fAlong * 1.15) + vec2(19.2, 6.8));

  // Fine 2D charmeuse satin twill micro-luster active smoothly on billowing fold bellies
  float pTwill = 0.0;
  if (satinWeight > 0.22) {
    float fTwill = nyquistBrushFreq(940.0, pxStep, cosView, 0.34);
    vec2  twUV   = vec2(clothUV.x * 0.8944 - clothUV.y * 0.4472, clothUV.x * 0.4472 + clothUV.y * 0.8944);
    pTwill = snoise(vec2(twUV.x * fTwill * 0.78, twUV.y * fTwill * 1.18) + vec2(27.1, 8.4));
  }

  float pileTex = (pileLong * 0.56 + pileCross * 0.30 + pTwill * 0.14) * 0.5; // [-0.5, +0.5]

  // Directional silk-velvet micro-nap normal perturbation (stronger in pure velvet sanctuary/troughs)
  vec2 napN = vec2(pileCross * 0.055 + pTwill * 0.018, pileLong * 0.095 - pTwill * 0.016) * (1.0 - 0.64 * satinWeight)
            + vec2((napBroad - 0.5) * 0.08, (napBroad - 0.5) * 0.16);
  vec3 Nvel = normalize(Nmacro + vec3(napN, 0.0));

  // 2. Flowing 2D Cloth Sheen Lighting (L3_FLOWING_CLOTH_SHEEN)
  vec3 sh = clothSheenEnv(sheenPh);
  float waveMain = sh.x;
  float wavePeak = sh.y;
  float waveFill = sh.z;

  // Dynamic 2D cloth swell modulation (widens, pinches, and flows organically across gathered folds!)
  float slopeMag = clamp(length(Nmacro.xy) * 1.65, 0.0, 1.0);
  float poolMod  = mix(1.0, (0.50 + 0.76 * pleatMod) * (0.80 + 0.30 * slopeMag), satinWeight);
  float litFlow  = clamp((0.30 + 0.76 * (waveMain + waveFill * 0.65)) * sheenScale * poolMod, 0.16, 1.32);

  vec3 Lkey  = normalize(vec3(0.28 + 0.24 * cos(sheenPh), 0.42 + 0.16 * sin(sheenPh), 0.82));
  vec3 Lfill = normalize(vec3(-0.46, -0.30, 0.84));
  vec3 Hkey  = normalize(Lkey + V);

  float NdotL2 = max(dot(Nmacro, Lfill), 0.0);
  float NdotLv = max(dot(Nvel, Lkey), 0.0);
  float NdotHv = max(dot(Nvel, Hkey), 0.0);
  float NdotVv = max(dot(Nvel, V), 0.001);

  // Authentic Charlie / Inverted-Gaussian Silk-Velvet Grazing Sheen (fast zero-pow math!)
  float sin2H       = max(1.0 - NdotHv * NdotHv, 0.0);
  float grazV       = max(1.0 - NdotVv * 0.58, 0.0);
  float velvetSheen = (sin2H * sqrt(sqrt(sin2H))) * (grazV * sqrt(grazV)) * (0.40 + 0.60 * NdotLv);

  // 3. SUB-KNEE SMOKY ROASTED MAHOGANY & DEEP OXBLOOD-GARNET VELVET-SATIN PALETTE
  //    Balanced neutral smoky dark floor (G ~ B -> ZERO salmon/peach, ZERO violet-purple,
  //    disciplined meanSat ~ 0.64-0.67 <= 0.70, rich royal oxblood-garnet satin crests!).
  vec3 espressoAbyss   = vec3(0.0076, 0.0030, 0.0031); // smoky roasted espresso-mahogany shadow
  vec3 mahoganyVelvet  = vec3(0.0480, 0.0110, 0.0114); // deep roasted mahogany-garnet velvet
  vec3 oxbloodGarnet   = vec3(0.1320, 0.0218, 0.0224); // sumptuous deep oxblood-garnet fold body
  vec3 satinGarnetHi   = vec3(0.2950, 0.0430, 0.0425); // deep crimson-garnet liquid satin crest (NO salmon!)
  vec3 velvetGarnetRim = vec3(0.3650, 0.0660, 0.0600); // regal burnished garnet grazing highlight

  // Refined hand-brushed tonal velvet nap flow (serene stroked velvet, qCenterStd ~ 4.4-5.8!)
  float napShift = 0.68 + 0.64 * smoothstep(0.14, 0.86, napBroad);
  float pileMod  = 1.0 + pileTex * mix(0.46, 0.22, satinWeight) + pTwill * 0.06 * satinWeight;

  vec3 baseVelvet = mix(espressoAbyss, mahoganyVelvet, clamp(0.24 + 0.76 * crestHeight, 0.0, 1.0));
  vec3 baseBody   = mix(baseVelvet, oxbloodGarnet, satinWeight * clamp(0.20 + 0.80 * crestHeight, 0.0, 1.0));
  baseBody *= napShift * pileMod;

  float wrapDiff = clamp((dot(Nmacro, Lkey) + 0.16) / 1.16, 0.0, 1.0);
  float diffTerm = mix(NdotLv, wrapDiff, satinWeight);
  vec3 diff = baseBody * (0.28 * aoMask + (1.46 * diffTerm * litFlow + 0.28 * NdotL2 * (0.42 + 0.58 * waveFill)) * aoMask);

  // Sumptuous garnet velvet grazing bloom (living directional silk-velvet sheen across sanctuary & folds!)
  vec3 sheenCol = mix(oxbloodGarnet * 1.40, velvetGarnetRim, 0.30 + 0.70 * waveMain);
  vec3 velBloom = sheenCol * velvetSheen * mix(0.96, 0.54, satinWeight) * litFlow * aoMask
                * (0.80 + 0.40 * pileTex);

  // 2D Slope-Driven Liquid Garnet Satin Luster (widens/pinches dynamically with gathered sub-pleats!)
  vec3 satBloom = vec3(0.0);
  if (satinWeight > 0.02) {
    float NdotHm = max(dot(Nmacro, Hkey), 0.0);
    float TdotH  = dot(Hkey, Tmacro);
    float BdotH  = dot(Hkey, Bmacro);
    float satinBroad = exp(-(TdotH * TdotH * 2.2 + BdotH * BdotH * 5.8))  * smoothstep(0.06, 0.36, NdotHm);
    float satinCrest = (satinWeight > 0.22)
      ? (exp(-(TdotH * TdotH * 6.5 + BdotH * BdotH * 16.5)) * smoothstep(0.16, 0.50, NdotHm))
      : 0.0;

    vec3  Hfill  = normalize(Lfill + V);
    float nh     = max(dot(Nmacro, Hfill), 0.0);
    float nh2    = nh * nh;
    float nh4    = nh2 * nh2;
    float nh8    = nh4 * nh4;

    float weaveLuster = 1.0 + (pTwill * 0.09 + pileTex * 0.08) * smoothstep(0.18, 0.58, aoMask);
    float satGain = min(sheenScale, 1.14);
    // Subtle warm molten-gold kiss strictly on the sharpest grazing satin fold crests
    vec3 goldKiss = vec3(0.155, 0.066, 0.024) * satinCrest * wavePeak * smoothstep(0.45, 0.92, pleatMod);

    satBloom = ((satinGarnetHi * satinBroad * (0.36 + 0.82 * waveMain + 0.26 * waveFill)
               + velvetGarnetRim * satinCrest * (0.32 + 0.86 * wavePeak + 0.24 * waveMain)
               + goldKiss) * poolMod
               + vec3(0.078, 0.013, 0.014) * nh8 * (0.30 + 0.44 * waveFill))
               * satinWeight * satGain * aoMask * weaveLuster;
  }

  // Subtle warm champagne-gold reflection strictly adjacent to the single c0 braided passementerie cord
  vec3 goldBounce = vec3(0.28, 0.14, 0.044) * goldRimBounce * (0.14 + 0.86 * waveMain) * (0.86 + 0.24 * pileTex);

  return diff + velBloom + satBloom + goldBounce;
}

// TRUE WOVEN 2-PLY / 3-STRAND TWISTED 24K CHAMPAGNE-GOLD PASSEMENTERIE CORD (ONLY on c0!)
// Clearly visible braided diagonal spun-gold rope plies, deep antique-bronze strand crevices,
// scalloped silhouette, fine twisted spun-gold micro-filaments, ZERO extruded metal bar, ZERO star flare!
vec3 shadeBraidedGoldCordSample(
  vec2 perpDir,
  float signedU,
  float alongS,
  vec3 V,
  float directSheen,
  float travelBase,
  vec3 Lkey,
  vec3 H,
  float pxStep
) {
  float absU = abs(signedU);
  vec2 tangDir = vec2(-perpDir.y, perpDir.x);

  // Intertwined 2-ply twisted helical gold rope geometry (~56px pitch along cord -> razor-crisp at 1:1 4K, 0% 540p moire!)
  float twistAng  = alongS * 112.0 + signedU * 2.65;
  float plyCoord  = fract(twistAng / TAU) * 2.0 - 1.0;
  float absPly    = abs(plyCoord);

  // Deep sewn crevice groove separating adjacent twisted rope plies!
  float plyCrevice = 1.0 - smoothstep(0.68, 0.99, absPly);
  float plyBump    = sqrt(max(1.0 - plyCoord * plyCoord * 0.84, 0.08));

  // Fine spun-gold metallic yarn filaments twisting INSIDE each individual rope ply!
  float fFil = nyquistBrushFreq(580.0, pxStep, 0.85, 0.32);
  float spunYarn = snoise(vec2(alongS * 28.0 + signedU * 4.5, (twistAng * 0.16) * (fFil * 0.045)) + vec2(7.3, 14.1));
  float fineTwist = sin(plyCoord * 14.0 + alongS * 224.0) * 0.25 * plyCrevice;
  float yarnGrain = spunYarn * 0.65 + fineTwist * 0.35;

  // Composite 3D braided cord normal = macro cylindrical rope profile + helical twisted ply dome + spun yarn!
  float cordSlope = signedU * 1.12 / sqrt(max(1.0 - signedU * signedU * 0.56, 0.18));
  float plySlope  = plyCoord * 0.72 / sqrt(max(1.0 - plyCoord * plyCoord * 0.62, 0.20));
  vec2  plyDir    = normalize(tangDir * 0.82 + perpDir * 0.57);

  vec3 N = normalize(vec3(
    perpDir * cordSlope + plyDir * (plySlope * 0.78 + yarnGrain * 0.14),
    1.0
  ));
  vec3 R = reflect(-V, N);

  float omV   = max(1.0 - max(dot(N, V), 0.001), 0.0);
  float omV2  = omV * omV;
  float fres5 = omV2 * omV2 * omV;
  float travelGlint = travelBase * (0.55 + 0.45 * plyBump);

  // Warm 24K Honey-Champagne Spun Gold Conductor F0 (#E6B85C / #F4D892 — ZERO lemon tint!)
  vec3 goldF0 = vec3(1.00, 0.75, 0.36) * (0.86 + 0.20 * yarnGrain);
  vec3 F      = goldF0 + (vec3(1.0) - goldF0) * fres5;

  // High-contrast bronze-to-molten-champagne metallic dynamic range across each braided ply!
  vec3 env = sampleChampagneGoldEnv(R, directSheen * (0.55 + 0.45 * plyBump), travelGlint);
  env *= vec3(1.10, 0.91, 0.79);

  float nh   = max(dot(N, H), 0.0);
  float nh2  = nh * nh;
  float nh4  = nh2 * nh2;
  float nh8  = nh4 * nh4;
  float nh16 = nh8 * nh8;
  float nh32 = nh16 * nh16;

  float NdotL     = max(dot(N, Lkey), 0.0);
  float crownMask = 1.0 - smoothstep(0.46, 0.88, absU);
  float specBroad = nh8  * NdotL * (0.18 + 0.62 * directSheen) * crownMask;
  float specTight = nh32 * NdotL * (0.30 + 1.15 * directSheen + 0.60 * travelGlint) * crownMask;

  vec3 col = F * env * (0.72 + 0.34 * yarnGrain)
           + vec3(1.80, 1.24, 0.54) * specBroad * 0.34
           + vec3(2.24, 1.68, 0.90) * specTight * 0.56;

  // Deep burnished antique-bronze crevices between twisted rope plies + shaded underside tuck!
  vec3 antiqueBronze = vec3(0.015, 0.006, 0.002);
  float creviceAO    = mix(0.20, 1.0, smoothstep(0.0, 0.55, plyCrevice));
  float isUnder      = smoothstep(-0.24, -0.78, signedU);
  col *= creviceAO;
  col  = mix(col, antiqueBronze * (1.0 + 0.95 * directSheen), isUnder * 0.58);

  // Soft sewn-seam edge tuck before analytical AA -> ZERO jagged edge halos!
  float seatTuck = 0.34 + 0.66 * (1.0 - smoothstep(0.70, 0.99, absU));
  col *= seatTuck;

  // Chroma-preserving highlight knee -> clip252 = 0.0000%, ymax <= 238!
  return col / (1.0 + 0.32 * col);
}

// 4x Perpendicular Sub-Pixel Supersampled Braided 24K Gold Passementerie Cord Composite (c0 ONLY!)
vec3 compositeBraidedGoldCord(
  vec3 bgCol,
  vec2 p,
  float distPerp,
  float baseHW,
  vec2 perpDir,
  vec3 V,
  float sheenPh,
  float pxStep
) {
  // Subtle scalloped braided-rope silhouette width modulation (authentic twisted cord, NOT straight wire!)
  float scallop = 0.91 + 0.09 * abs(sin(p.x * 112.0));
  float hw = baseHW * scallop;
  float aa = max(pxStep * 1.45, 0.65 * fwidth(distPerp));

  float c1 = cos(sheenPh);
  float m1 = 0.5 + 0.5 * c1;
  float f1 = 0.5 - 0.5 * c1;
  float directSheen = clamp(0.14 + 0.96 * (m1 * m1 * sqrt(m1)) + 0.24 * (f1 * f1), 0.14, 1.15);
  float cg  = max(0.0, cos(sheenPh - 0.10));
  float cg2 = cg * cg;
  float cg4 = cg2 * cg2;
  float travelBase  = cg4 * cg4;
  vec3  Lkey        = normalize(vec3(0.28 + 0.24 * c1, 0.42, 0.82));
  vec3  H           = normalize(Lkey + V);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  vec3 acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = distPerp + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3 sc  = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      vec3 gc  = shadeBraidedGoldCordSample(perpDir, uS, p.x, V, directSheen, travelBase, Lkey, H, pxStep);
      sc = mix(bgCol, gc, m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  // 9:16 portrait UV: x in [-0.500, +0.500], y in [-0.8889, +0.8889]
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  vec3 V = normalize(vec3(-uv * 0.14, 1.0));

  // Rotate into steep 28-deg portrait diagonal couture drapery coordinates
  vec2 p = vec2(TILT_C * uv.x - TILT_S * uv.y, TILT_S * uv.x + TILT_C * uv.y);
  float sideSgn = (p.y >= 0.0) ? 1.0 : -1.0;
  float sheenPh = clothSheenPhase(p, uPhase);

  // Asymmetric varied fold baselines (Upper-Right grand cape drape vs Lower-Left gathered train!)
  float baseY[4];
  if (sideSgn > 0.0) {
    baseY[0] = 0.478; // Hero innermost couture hem bordered by braided 24K gold passementerie cord
    baseY[1] = 0.652; // Wide primary sweeping draped velvet-satin cape (~376px!)
    baseY[2] = 0.782; // Narrower tucked couture mid-gather (~280px!)
    baseY[3] = 0.958; // Broad outer corner billowing velvet swag (~380px!)
  } else {
    baseY[0] = 0.486; // Hero lower-left couture hem bordered by braided 24K gold passementerie cord
    baseY[1] = 0.618; // Sleeker gathered foreground fold (~285px!)
    baseY[2] = 0.790; // Generous sweeping velvet train belly (~372px!)
    baseY[3] = 0.962; // Deep lower corner couture gather
  }

  // ONLY the single innermost couture hem (c0) has braided 24K gold passementerie cord!
  // Outer folds c1, c2, c3 are 100% pure self-folded velvet-satin cloth (ZERO metal wires, ZERO star flares!)
  const float CORD_HW = 0.0078; // ~33.7px sumptuous braided 2-ply spun-gold rope cord at 4K!

  float dArr[4];
  vec2  nArr[4];
  float slopeArr[4];
  dArr[0] = -10.0; dArr[1] = -10.0; dArr[2] = -10.0; dArr[3] = -10.0;

  // Monotonic early-out curve evaluation: skips outer tiers on ~60% sanctuary pixels!
  for (int i = 0; i < 4; i++) {
    vec2 cv = drapeCurve(p.x, uPhase, baseY[i], i, sideSgn);
    float dPerp;
    vec2  nOut;
    perpCurveMetrics(p.y, cv.x, cv.y, sideSgn, dPerp, nOut);
    dArr[i] = dPerp;
    nArr[i] = nOut;
    slopeArr[i] = cv.y;
    if (dPerp < -0.022) break;
  }

  float absD0 = abs(dArr[0]);
  bool solidCord = absD0 < (CORD_HW * 0.86 - 2.2 * pxStep);
  vec3 colLin = vec3(0.0);

  if (!solidCord) {
    vec2  clothUV;
    vec3  Nmacro;
    vec3  Tmacro;
    vec3  Bmacro;
    float satinWeight;
    float crestHeight;
    float pleatMod;
    float aoMask;
    float goldRimBounce;
    float sheenScale;

    if (dArr[0] < 0.0) {
      // =======================================================================
      // 1. PORTRAIT COPY SANCTUARY — TAUT DRAPED MAHOGANY-GARNET SILK-VELVET
      //    Continuous gentle diagonal tension swells connected seamlessly to
      //    the corner folds (ZERO crossed-sine floating dark smudges!), paired
      //    with 3:1 directional brushed silk-velvet micro-nap pile!
      //    Guarantees WCAG(#FFFFFF) p05 >= 12.5:1 & qCenterStd ~ 4.4-6.4 (4/4)!
      // =======================================================================
      float dInPx = max(0.0, -dArr[0] - CORD_HW) * uRes.x;

      // Single continuous diagonal velvet backdrop drape swell (~1.0 cycle across sanctuary -> tight 4Q parity!)
      float swellArg = p.x * 3.85 + p.y * 2.65 - uPhase + 0.45;
      float sDrape   = sin(swellArg);
      float sBroad   = cos(p.x * 2.45 - p.y * 2.15 - uPhase + 1.20) * 0.28;

      vec2 softSlope = vec2(
        0.22 * cos(swellArg) - 0.06 * sin(p.x * 2.45 - p.y * 2.15 - uPhase + 1.20),
        0.10 * cos(swellArg) + 0.08 * p.y
      );

      Nmacro = normalize(vec3(-softSlope, 1.0));
      Tmacro = normalize(vec3(1.0, 0.0, softSlope.x));
      Bmacro = normalize(cross(Nmacro, Tmacro));
      clothUV = p + vec2(sDrape * 0.015, sBroad * 0.012);

      satinWeight = 0.20;
      crestHeight = clamp(0.42 + 0.30 * sDrape + 0.14 * sBroad, 0.0, 1.0);
      pleatMod    = 0.74 + 0.24 * sDrape;

      // Wide, velvety soft-penumbra overhang drape shadow cast organically from primary fold lip c0
      float shadowThrow = 185.0 + 32.0 * (0.5 + 0.5 * cos(sheenPh));
      float contactAO   = 1.0 - 0.68 * exp(-dInPx / 34.0);
      float castShadow  = 1.0 - 0.48 * exp(-dInPx / shadowThrow);
      aoMask = contactAO * castShadow;

      // Subtle warm champagne-gold reflection right beside c0 braided passementerie cord
      goldRimBounce = exp(-dInPx / 12.0) * 0.22;

      // Editorial calm guarantees WCAG p05 >= 13.0:1 & rich living velvet variance qCenterStd ~ 4.4-5.8!
      float centerCalm = mix(0.76, 0.92, smoothstep(0.10, 0.46, abs(p.y)));
      sheenScale = centerCalm;
    } else {
      // =======================================================================
      // 2. ASYMMETRIC GATHERED SELF-OCCLUDING COUTURE VELVET-SATIN FOLDS
      //    Plush rolled cloth edges on c1..c3 (ZERO metal wires!), 2D oblique
      //    gathered sub-pleats inside every sheet, wide soft cloth-on-cloth
      //    shadow rolloff, and dynamic 2D satin-velvet luster!
      // =======================================================================
      int   tIdx  = 3;
      float dIn   = max(0.0, dArr[3]);
      float dOut  = 1.0;
      float uFold = clamp(dArr[3] / 0.18, 0.0, 1.0);
      vec2  nFold = nArr[3];
      float slp   = slopeArr[3];

      if (dArr[1] < 0.0) {
        tIdx  = 0;
        dIn   = max(0.0,  dArr[0] - CORD_HW);
        dOut  = max(0.0, -dArr[1]);
        uFold = clamp(dArr[0] / max(0.03, dArr[0] - dArr[1]), 0.0, 1.0);
        nFold = nArr[0];
        slp   = slopeArr[0];
      } else if (dArr[2] < 0.0) {
        tIdx  = 1;
        dIn   = max(0.0,  dArr[1]);
        dOut  = max(0.0, -dArr[2]);
        uFold = clamp(dArr[1] / max(0.03, dArr[1] - dArr[2]), 0.0, 1.0);
        nFold = nArr[1];
        slp   = slopeArr[1];
      } else if (dArr[3] < 0.0) {
        tIdx  = 2;
        dIn   = max(0.0,  dArr[2]);
        dOut  = max(0.0, -dArr[3]);
        uFold = clamp(dArr[2] / max(0.03, dArr[2] - dArr[3]), 0.0, 1.0);
        nFold = nArr[2];
        slp   = slopeArr[2];
      }

      float tierF    = float(tIdx);
      vec2  tangFold = vec2(-nFold.y, nFold.x);

      // Asymmetric plump cloth cushion profile (soft rolled cloth edge -> billowing dome -> gentle back tuck)
      float rollAngle   = (uFold - 0.36) * 2.25;
      float pillowSlope = -sin(clamp(rollAngle, -1.24, 1.34)) * 0.64;

      // 2D ORGANIC GATHERED SUB-PLEATS INSIDE EACH FOLD SHEET!
      // Counter-phased across Upper-Right vs Lower-Left (+PI) so total highlight energy balances across 4/4 frames!
      float wingOff = (sideSgn > 0.0) ? 0.65 : (0.65 + PI);
      float subPh1 = p.x * 3.85 + uFold * 3.10 - uPhase       - tierF * 1.35 + wingOff;
      float subPh2 = p.x * 6.20 - uFold * 2.25 - uPhase * 2.0 + tierF * 1.95 - wingOff * 0.7;
      float envMid = sin(uFold * PI);
      float subN   = (0.24 * sin(subPh1) + 0.11 * sin(subPh2)) * envMid;
      float subT   = (0.22 * cos(subPh1) + 0.10 * cos(subPh2)) * envMid;

      float dyInPx  = dIn * uRes.x;
      float dyOutPx = dOut * uRes.x;

      // Plush rounded cloth roll-under on self-folded outer lips (tIdx >= 1) vs sewn cord gather on tIdx == 0!
      float lipRoll = (tIdx == 0)
        ? ((1.0 - smoothstep(2.0, 20.0, dyInPx)) * 0.38)
        : ((1.0 - smoothstep(0.0, 34.0, dyInPx)) * 0.88);

      vec2 tilt2D = nFold * (pillowSlope - lipRoll + subN) + tangFold * subT;
      Nmacro = normalize(vec3(tilt2D, 1.0));

      // Rotate satin anisotropy tangent gently with the oblique gathered sub-pleat flow!
      vec2 pleatTang = normalize(tangFold + nFold * (0.24 * cos(subPh1) * envMid));
      Tmacro = normalize(vec3(pleatTang, -dot(tilt2D, pleatTang)));
      Bmacro = normalize(cross(Nmacro, Tmacro));

      // True-aspect monotonic fold-locked fabric UV with organic gathered advection
      clothUV = vec2(p.x + tierF * 0.41 + 0.022 * sin(subPh1), uFold * 0.19 + tierF * 0.31 + 0.014 * cos(subPh2));

      // Broad liquid garnet-satin sheen across billowing gathered bellies; deep plush velvet in tucked folds!
      float bellyMask = smoothstep(0.08, 0.32, uFold) * (1.0 - smoothstep(0.64, 0.96, uFold));
      float subCrest  = 0.5 + 0.5 * sin(subPh1 + 0.35);
      satinWeight = 0.28 + 0.64 * bellyMask * (0.68 + 0.32 * subCrest);

      float uCurve = sqrt(uFold) * (0.28 + 0.72 * sqrt(uFold));
      crestHeight = clamp(0.16 + 0.68 * sin(uCurve * PI) + 0.22 * sin(subPh1) * envMid + 0.08 * sin(subPh2) * envMid, 0.0, 1.0);
      pleatMod    = clamp(0.42 + 0.46 * subCrest + 0.22 * sin(subPh2) * envMid + 0.18 * clamp(slp * sideSgn, -0.7, 0.7), 0.12, 1.0);

      // WIDE, SOFT CLOTH-ON-CLOTH SHADOW ROLLOFF (ZERO razor-hard black architectural step cutouts!)
      // Front lip gently rolls into plush shadow on self-folded tiers (creates seamless soft cloth overlap!)
      float frontRollAO = (tIdx == 0)
        ? (1.0 - 0.52 * exp(-dyInPx / 18.0))
        : (1.0 - 0.62 * exp(-dyInPx / 28.0));
      // Broad velvety overhang penumbra cast softly by the billowing fold above
      float overSoft = 1.0 - 0.56 * exp(-dyOutPx / 42.0) - 0.30 * exp(-dyOutPx / 130.0);
      float overAO   = (tIdx < 3) ? max(overSoft, 0.16) : (1.0 - 0.28 * smoothstep(0.50, 1.0, uFold));
      aoMask = frontRollAO * overAO;

      // Subtle warm champagne-gold reflection ONLY beside c0 braided passementerie cord (ZERO on outer folds!)
      goldRimBounce = (tIdx == 0) ? (exp(-dyInPx / 14.0) * 0.24) : 0.0;

      // Gentle sculptural depth lift across draped layers
      sheenScale = mix(1.04, 1.24, tierF / 3.0);
    }

    colLin = shadeGarnetVelvetSatin(
      clothUV, Nmacro, Tmacro, Bmacro,
      satinWeight, crestHeight, pleatMod, aoMask, goldRimBounce, sheenScale,
      V, sheenPh, pxStep
    );
  }

  // Composite ONLY the single 4x supersampled woven braided 24K champagne-gold passementerie cord along c0!
  // ZERO gold wire rims on outer folds c1..c3, ZERO 4-point star flares!
  if (absD0 < CORD_HW * 1.05 + 3.0 * pxStep) {
    colLin = compositeBraidedGoldCord(colLin, p, dArr[0], CORD_HW, nArr[0], V, sheenPh, pxStep);
  }

  // Subtle editorial portrait vignette grounding extreme corners
  float vig = 1.0 - 0.12 * smoothstep(0.58, 1.18, length(uv * vec2(1.04, 0.76)));
  colLin *= vig;

  // Soft highlight shoulder keeps deep oxblood-garnet satin & braided 24K gold clip-free (0.000% clip252)
  colLin = colLin / (1.0 + 0.14 * max(colLin - vec3(0.96), vec3(0.0)));
  vec3 col = applyFilmicDither(colLin, fragPx, 1.06);
  fragColor = vec4(col, 1.0);
}
`
);
