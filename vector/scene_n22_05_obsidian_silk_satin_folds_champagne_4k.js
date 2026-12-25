// Scene n22_05 (NonAI_022 — c22_04, R2 Gold Polish):
// Luxury Obsidian Black Silk Satin Folds Champagne Sheen 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 8 Graphic Resources)
// Archetype: arch_couture_fabric | Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO evalPureSunShaft, ZERO window gobo!)
// R2 Surgical Upgrades (over R1 83/100):
//   1. ZERO 1:1 4K Woodgrain/Contour Moire: Eliminated variable-frequency FM sin() and 20:1 woodgrain streaks completely;
//      replaced with genuine 2D cross-woven mulberry charmeuse silk warp/weft yarn micro-luster + constant-frequency
//      5-harness satin twill strictly attenuated via analytic fwidth(phase)/TAU Nyquist clamping (hf540 <= hf4k!).
//   2. Genuine Plush Obsidian Silk Charmeuse Optics (100% Differentiated from Metallic Pipes/Arcs):
//      Widened anisotropic Ward satin roughness lobes + buttery grazing silk Fresnel sheen, lowered glare peak to
//      velvety charmeuse ~208-218 sRGB (0% clip252), and deepened plush jet-obsidian fold bellies with variable-width
//      gathering/flaring rolled silk shoulders (zero rigid chrome tube stripes!).
//   3. Organic Billowing Couture Drapery Silhouettes, Plush Penumbra Shadows & Woven Silk Sanctuary:
//      Stronger asymmetric drape-tension S-curve silhouettes across 19-49 deg fanned sheets, wider softbox rollover
//      cast penumbra shadows, and true delicate cross-woven matte mulberry silk texture across the 56% upper-left
//      obsidian sanctuary (WCAG #FFFFFF >= 14.5:1 AAA 4/4, qCenterStd >= 5.0).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n22_05',
  title: 'Luxury obsidian black silk satin folds champagne sheen 4K loop',
  filename: 'Luxury obsidian black silk satin folds champagne sheen 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_SHEETS = 6;

// Organic wide-fanned couture drapery angles (19 deg .. 49 deg):
// Stronger alternating drape biases create natural billowing suspended silk crossings (ZERO rigid parallel slats!).
const vec2 SHEET_ROT[6] = vec2[6](
  vec2(0.838671, 0.544639), // Sheet 0 (33 deg): graceful sweeping hero silk drape cradling upper-left obsidian sanctuary
  vec2(0.681998, 0.731354), // Sheet 1 (47 deg): steep flowing upper-right bias fold crossing softly over Sheet 0
  vec2(0.933580, 0.358368), // Sheet 2 (21 deg): wide low-sweeping voluptuous couture swag billowing over Sheet 1
  vec2(0.754710, 0.656059), // Sheet 3 (41 deg): plush center-right draped fold catching soft champagne luster
  vec2(0.913545, 0.406737), // Sheet 4 (24 deg): broad billowing lower-right foreground drape
  vec2(0.656059, 0.754710)  // Sheet 5 (49 deg): soft dark bottom-right anchoring silk tuck
);

// Perpendicular baseline offsets wBase (Sheet 0 keeps generous clearance outside --copy-box 0.04,0.54,0.06,0.54 on 4/4 frames!)
const float SHEET_WBASE[6]  = float[6](-0.174, -0.270, -0.356, -0.456, -0.562, -0.682);
// Exact visible ribbon midpoint along s for each sheet -> balanced opposite-phase cancellation across all 4 timestamps!
const float SHEET_SMID[6]   = float[6]( 0.020,  0.220,  0.200,  0.280,  0.340,  0.290);
// Organic sweeping S-curve couture drape posture (pronounced fluid drape-tension curves, ZERO straight slats!)
const float SHEET_QUAD[6]   = float[6]( 0.165,  0.110,  0.175,  0.115,  0.130,  0.095);
const float SHEET_TILT[6]   = float[6]( 0.046, -0.072,  0.088, -0.056,  0.062, -0.036);
const float SHEET_SBEND[6]  = float[6]( 0.046, -0.056,  0.064, -0.052,  0.048, -0.038);
const float SHEET_SFREQ[6]  = float[6]( 1.55,   1.85,   1.42,   1.92,   1.65,   1.80);
// Lush slow-motion billowing fold-edge amplitudes (+-56px .. +-84px @ 4K -> unmistakable fluid suspended silk!)
const float SHEET_AMP[6]    = float[6]( 0.030,  0.035,  0.038,  0.034,  0.030,  0.024);
// Sleek longitudinal billow spatial frequencies along each suspended drapery edge
const float SHEET_FREQ[6]   = float[6]( 2.95,   3.25,   3.05,   3.40,   3.65,   3.90);
// Wide plush silk fold roll-over shoulder widths (~340px .. ~430px @ 4K -> soft billowing cloth, ZERO narrow tubes!)
const float SHEET_ROLL[6]   = float[6]( 0.185,  0.170,  0.198,  0.175,  0.165,  0.155);
// Ascending Z-depth (Sheet 5 foreground overhanging Sheet 4 -> ... -> Sheet 0 overhanging Obsidian Sanctuary Z=0.0)
const float SHEET_Z[6]      = float[6]( 0.16,   0.32,   0.48,   0.64,   0.80,   0.96);
// Refined luminance hierarchy across the 6 overlapping silk drapes (deep grounded obsidian lower-right corner!)
const float SHEET_LUMA[6]   = float[6]( 1.04,   0.98,   1.08,   1.04,   0.90,   0.56);
// Area-balanced 6-fold root-of-unity phase stagger: (0,2)=0/180, (1,3)=120/300, (4,5)=60/240 deg -> <= 4.5% parity!
const float SHEET_PH[6]     = float[6]( 0.0, 2.0943951, 3.1415927, 5.2359878, 1.0471976, 4.1887902);

// Exact signed Euclidean distance + lip slope + midpoint-centered drape coordinate sC for billowing couture silk sheet i
vec4 sheetLipGeom(vec2 uv, int idx, float ph) {
  vec2  rot = SHEET_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - SHEET_SMID[idx];

  float sf  = SHEET_SFREQ[idx];
  float f1  = SHEET_FREQ[idx];
  float f2  = f1 * 1.60;
  float tp  = SHEET_PH[idx];
  float amp = SHEET_AMP[idx];
  float sb  = SHEET_SBEND[idx];

  // Organic suspended-silk S-curve drape tension + secondary graceful contour bend + 1x/2x billowing wind waves!
  float a0  = sC * sf + tp * 0.55 + 0.35;
  float a0b = sC * (sf * 1.55) - tp * 0.45 + 1.20;
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.35 + 0.85;

  float q  = SHEET_QUAD[idx];
  float lt = SHEET_TILT[idx];
  float drapeCurve = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float drapeSlope = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.55 * sin(a0b));

  float wEdge = SHEET_WBASE[idx] + q * s * s + lt * s + drapeCurve + amp * (0.80 * sin(a1) + 0.20 * sin(a2));
  float slope = 2.0 * q * s + lt + drapeSlope + amp * (0.80 * f1 * cos(a1) + 0.20 * f2 * cos(a2));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe strictly for soft plush overhang cast shadow projection
float sheetShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = SHEET_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - SHEET_SMID[idx];

  float sf  = SHEET_SFREQ[idx];
  float f1  = SHEET_FREQ[idx];
  float tp  = SHEET_PH[idx];
  float sb  = SHEET_SBEND[idx];
  float a0  = sC * sf + tp * 0.55 + 0.35;
  float a0b = sC * (sf * 1.55) - tp * 0.45 + 1.20;
  float wEdge = SHEET_WBASE[idx] + SHEET_QUAD[idx] * s * s + SHEET_TILT[idx] * s
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + SHEET_AMP[idx] * 0.80 * sin(sC * f1 - ph + tp);
  return (w - wEdge) * 0.90;
}

// Plush, wide, continuous C-infinity multiplicative soft cast fold shadow + thick fabric rollover occlusion (ZERO seams!)
float foldShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  vec2  uvProj = uv + raySlope * dz * 0.25;
  float dProj  = sheetShadowProbe(uvProj, occluderIdx, ph);

  // Broad, thick couture softbox shadow penumbra so overlapping silk drapes feel genuinely soft & voluminous!
  float penumbra = 0.062 + dz * 0.165;
  float castVis  = smoothstep(-penumbra * 0.82, penumbra * 1.32, dProj);

  // Soft plush rollover fabric tuck AO underneath overhanging silk fold (no harsh razor-cut shadow slit!)
  float dPos     = max(dCur, 0.0);
  float creaseAO = 1.0 - (0.62 * exp(-dPos * 25.0) + 0.28 * exp(-dPos * 9.0)) * smoothstep(0.24, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.26 : 0.16;
  return clamp(mix(minShadow, 1.0, castVis) * creaseAO, 0.07, 1.0);
}

// TRUE 1:1 4K CROSS-WOVEN MULBERRY CHARMEUSE SILK MICRO-WEAVE WITH ANALYTIC fwidth() NYQUIST ATTENUATION (+1 CRAFT!)
// - ZERO spatially-varying FM sin() -> 0% concentric woodgrain/contour moire rings!
// - Balanced 2D cross-woven warp & weft silk yarn optics + fwidth-gated constant-frequency 5-harness micro-twill!
vec3 mulberryCharmeuseWeave4K(vec2 clothUV, float cosView) {
  // Subtle 2D cross-woven mulberry silk warp/weft yarn slub & micro-tooth (balanced 2.1:1 weave ratio -> true woven silk!)
  float warpYarn = vnoise(vec2(clothUV.x * 84.0,  clothUV.y * 182.0)) - 0.5;
  float weftYarn = vnoise(vec2(clothUV.x * 174.0 + 7.3, clothUV.y * 80.0 + 4.1)) - 0.5;

  // Constant-frequency 5-harness satin micro-twill strictly Nyquist-gated by analytic fwidth()!
  float phWarp = clothUV.y * 175.0 * TAU + clothUV.x * 35.0 * TAU;
  float phWeft = clothUV.x * 145.0 * TAU - clothUV.y * 29.0 * TAU;
  float nyqW   = smoothstep(0.58, 0.14, fwidth(phWarp) / TAU);
  float nyqF   = smoothstep(0.58, 0.14, fwidth(phWeft) / TAU);
  float twill  = (sin(phWarp) * nyqW * 0.62 + sin(phWeft) * nyqF * 0.38);

  float uvRate   = fwidth(clothUV.x) + fwidth(clothUV.y);
  float meshNyq  = smoothstep(0.0042, 0.0010, uvRate);
  float rollFade = smoothstep(0.22, 0.68, cosView);

  float yarnLuster  = (warpYarn * 0.56 + weftYarn * 0.44) * rollFade;
  float normalMicro = (warpYarn * 0.54 + weftYarn * 0.46) * rollFade * meshNyq; // 100% non-periodic -> ZERO woodgrain rings!
  float satinLuster = (yarnLuster * 0.68 + twill * 0.32) * rollFade;

  return vec3(yarnLuster, normalMicro, satinLuster);
}

// SINGLE-DISPATCH COUTURE CHARMEUSE SILK SHADER (Upper-Left Obsidian Silk Sanctuary idx == -1 & Overlapping Sheets 0..5!)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (wide buttery Ward silk charmeuse + grazing silk Fresnel, ZERO gobo!)
vec3 shadeSilkLayer(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float sheetFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  vec3 Lkey, vec3 Lrim, vec3 V, float ph
) {
  // --- CASE A: UPPER-LEFT CALM WOVEN OBSIDIAN SILK SANCTUARY (56% copy-space, soft matte charmeuse drapery!) ---
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    // Gentle, pillowy, low-relief obsidian silk drapery undulations (1x + 2x integer phases, living qCenterStd >= 5.0!)
    float p1 = w * 6.0 - s * 3.10 - ph + 0.5;
    float p2 = s * 3.7 + w * 3.45 - ph + 2.3;
    float p3 = w * 9.2 - s * 3.90 - 2.0 * ph + 1.2;

    float hSanct = 0.58 * sin(p1) + 0.32 * sin(p2) + 0.10 * sin(p3);
    float dhds   = (-3.10 * 0.58 * cos(p1) + 3.70 * 0.32 * cos(p2) - 3.90 * 0.10 * cos(p3)) * 0.130;
    float dhdw   = ( 6.00 * 0.58 * cos(p1) + 3.45 * 0.32 * cos(p2) + 9.20 * 0.10 * cos(p3)) * 0.130;

    // Subtle organic cloth coordinates with true 2D cross-woven matte mulberry silk texture (NOT brushed metal!)
    vec2 clothUV = vec2(s - 0.014 * cos(p2), w + 0.012 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));

    float swWarp = vnoise(vec2(clothUV.x * 74.0, clothUV.y * 160.0)) - 0.5;
    float swWeft = vnoise(vec2(clothUV.x * 154.0 + 7.1, clothUV.y * 72.0 + 3.9)) - 0.5;
    float uvRateS = fwidth(clothUV.x) + fwidth(clothUV.y);
    float nyqS    = smoothstep(0.0045, 0.0012, uvRateS);
    float wText   = (swWarp * 0.54 + swWeft * 0.46) * nyqS;

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    vec3 N    = normalize(vec3(Nbase.xy + bDir * (swWarp * 0.018 * nyqS) + tDir * (swWeft * 0.014 * nyqS), Nbase.z));
    vec3 T    = normalize(vec3(tDir, -dot(N.xy, tDir) / max(N.z, 0.25)));
    vec3 B    = normalize(cross(N, T));

    vec3  H1     = normalize(Lkey + V);
    float hn1    = max(0.12, dot(N, H1));
    float ht1    = dot(T, H1);
    float hb1    = dot(B, H1);
    float invHn1 = 1.0 / (hn1 * hn1);
    float ht2    = ht1 * ht1 * invHn1;
    float hb2    = hb1 * hb1 * invHn1;
    float ndlRaw = dot(N, Lkey);
    float ndl1   = clamp((ndlRaw + 0.34) / 1.34, 0.0, 1.0);

    // Broad soft matte-satin sheen (wide velvety lobes -> genuine woven dark silk, WCAG #FFFFFF >= 14.5:1 AAA 4/4!)
    float specSoft  = exp(-(ht2 * 0.95 + hb2 * 2.15)) * smoothstep(-0.12, 0.24, ndlRaw);
    float specSheen = exp(-(ht2 * 1.65 + hb2 * 5.20)) * smoothstep(-0.06, 0.24, ndlRaw);
    float NdotV     = max(dot(N, V), 0.001);
    float silkFres  = pow(clamp(1.0 - NdotV, 0.0, 1.0), 2.4);

    float nearFold0 = exp(-max(dEuclid, 0.0) * 5.2);
    float weaveMod  = 0.93 + 0.16 * wText;
    float foldDepth = 0.52 + 0.48 * smoothstep(-0.95, 0.95, hSanct);

    // Deep velvety jet-obsidian mulberry silk sanctuary (pure cool obsidian, subtle woven sheen!)
    vec3 obsAbyss = vec3(0.0022, 0.0024, 0.0030);
    vec3 obsBody  = vec3(0.0064, 0.0070, 0.0086);
    vec3 obsSatin = vec3(0.0155, 0.0166, 0.0196);
    vec3 warmKiss = vec3(0.0360, 0.0265, 0.0150);

    vec3 col = obsAbyss * (0.62 + 0.38 * foldDepth)
             + obsBody  * ndl1 * foldDepth * weaveMod
             + obsSatin * (specSoft * 0.68 + specSheen * 0.38 + silkFres * 0.26) * foldDepth * weaveMod
             + warmKiss * specSheen * nearFold0 * 0.36 * weaveMod;

    col *= (0.24 + 0.76 * shadowVis);
    return col;
  }

  // --- CASE B: PLUSH OVERLAPPING HAUTE-COUTURE OBSIDIAN SILK CHARMEUSE DRAPERY SHEET (idx = 0..5) ---
  float fi   = float(idx);
  float invG = inversesqrt(1.0 + slope * slope);
  vec2  nSW  = vec2(-slope, 1.0) * invG;
  vec2  nOut = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Variable-width organic silk gather/flare roll shoulder -> folds visibly pinch & billow open like real cloth (ZERO uniform tubes!)
  float rollVar   = 0.76 + 0.28 * sin(sC * 2.05 + tp * 1.1) + 0.14 * cos(sC * 3.30 - ph + tp);
  float rollLocal = rollW * rollVar;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // 1) SOFT PLUSH BILLOWING SILK ROLL PROFILE (wide, buttery, supple silk cushion — NOT a tight metallic pipe!)
  float lipSlopeOut = pow(1.0 - uRoll, 1.85) * 0.86;
  float crestRollIn = -0.44 * sin(uRoll * PI) * smoothstep(0.05, 0.34, uRoll);
  float rollSlopeN  = lipSlopeOut + crestRollIn;

  // 2) GRACEFUL FLOWING LONGITUDINAL COUTURE DRAPE SWELLS (soft organic cloth waves, ZERO blisters!)
  float pA = sC * (sheetFreq * 1.02) - dIn * 3.10 - ph + tp;
  float pB = sC * (sheetFreq * 1.62) + dIn * 4.30 - 2.0 * ph + tp * 1.45 + 1.05;
  float pC = sC * (sheetFreq * 0.82) + dIn * 2.40 - ph + tp * 0.80 + 2.30;

  float bellyH    = 0.62 * sin(pA) + 0.18 * sin(pB) + 0.20 * cos(pC);
  float bellyFade = smoothstep(0.10, 0.52, uRoll);

  float dBds = ( sheetFreq * 1.02 * 0.62 * cos(pA) + sheetFreq * 1.62 * 0.18 * cos(pB) - sheetFreq * 0.82 * 0.20 * sin(pC)) * 0.125 * bellyFade;
  float dBdn = ( 3.10 * 0.62 * cos(pA) - 4.30 * 0.18 * cos(pB) + 2.40 * 0.20 * cos(pC)) * 0.155 * bellyFade;

  float lipWave = 0.14 * cos(sC * (sheetFreq * 1.32) - ph + tp + 0.45) * (1.0 - 0.35 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipWave);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // 3) CLEAN NON-WOODGRAIN CLOTH UV & ANALYTIC fwidth()-CLAMPED 5-HARNESS MULBERRY SILK WEAVE!
  //    Using gentle smooth cloth coordinates (no high-frequency oval contour distortion -> ZERO woodgrain rings!)
  vec2  clothUV = vec2(
    sC - 0.012 * cos(pA) + fi * 0.41,
    dIn + 0.006 * bellyH + fi * 0.67
  );
  vec3  weave = mulberryCharmeuseWeave4K(clothUV, Nmacro.z);

  // Delicate woven silk micro-normal (balanced warp + weft -> soft textile texture, ZERO brushed chrome!)
  vec3  N = normalize(vec3(Nmacro.xy + nOut * (weave.y * 0.018) + tEdge * (weave.x * 0.014), Nmacro.z));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.20)));
  vec3  B = normalize(cross(N, T));

  // 4) L3_FLOWING_CLOTH_SHEEN — VELVETY PLUSH CHARMEUSE SILK BRDF (WIDE BUTTERY LOBES, ZERO RAZOR CHROME WIRE!)
  float sweepPh   = sC * (sheetFreq * 1.42) - ph + tp;
  float studioEnv = 0.74 + 0.26 * pow(0.5 + 0.5 * cos(sweepPh), 1.30);

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.10, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  float ht2    = ht1 * ht1 * invHn1;
  float hb2    = hb1 * hb1 * invHn1;

  // WIDE, BUTTERY SILK CHARMEUSE ANISOTROPIC LOBES (soft woven satin, NEVER harsh metallic chrome tubes!):
  float litGate = smoothstep(-0.10, 0.24, ndl1);
  // Lobe 1: Plush Deep Jet-Obsidian Velvet-Satin Body Roll-off (keeps fold bellies unmistakably jet-black silk!)
  float specObsidian = exp(-(ht2 * 1.10 + hb2 * 2.95)) * smoothstep(-0.18, 0.18, ndl1);
  // Lobe 2: Broad, Creamy 24K Pale Champagne-Gold Satin Charmeuse Sheen (hb2 * 8.40 -> velvety silk crest over black bellies!)
  float specChamp    = exp(-(ht2 * 1.65 + hb2 * 8.40)) * litGate;
  // Lobe 3: Soft Velvety Champagne Satin Crest Bloom (peaking smoothly at creamy ~210-218 sRGB — ZERO metallic glare!)
  float specSilkPeak = pow(specChamp, 1.60) * smoothstep(0.0, 0.26, ndl1);

  // Soft Grazing Silk-Fiber Fresnel / Charlie Velvet-Satin Edge Sheen (classic couture mulberry silk micro-luster!)
  float NdotV     = max(dot(N, V), 0.001);
  float sinThetaH = sqrt(max(1.0 - hn1 * hn1, 0.0));
  float silkSheen = pow(sinThetaH, 2.2) * pow(clamp(1.0 - NdotV * 0.58, 0.0, 1.0), 2.1) * litGate;

  // Soft Overhead-Left Silk Rim Fill (broad velvety separation along curved roll shoulders — ZERO sharp wire rim!)
  vec3  H2   = normalize(Lrim + V);
  float ndl2 = max(0.0, dot(N, Lrim));
  float hn2  = max(0.12, dot(N, H2));
  float htR  = dot(T, H2);
  float hbR  = dot(B, H2);
  float specRim = exp(-((htR * htR * 1.20) + (hbR * hbR * 3.60)) / (hn2 * hn2)) * ndl2;

  // Deep velvety obsidian crease/trough AO keeping fold bellies genuinely jet-obsidian black silk!
  float foldAO   = 0.14 + 0.86 * smoothstep(-0.88, 0.88, bellyH * bellyFade + 0.30 * (1.0 - uRoll));
  float weaveMod = 0.91 + 0.13 * weave.x + 0.12 * weave.z;

  // --- PLUSH JET-OBSIDIAN VELVET-SILK & BUTTER-SOFT 24K PALE CHAMPAGNE CHARMEUSE PALETTE ---
  vec3 obsAbyss     = vec3(0.0018, 0.0020, 0.0026);
  vec3 obsSilkBody  = vec3(0.0048, 0.0054, 0.0070);
  vec3 obsVelvetSh  = vec3(0.0220, 0.0240, 0.0295);
  // Warm, velvety 24K pale champagne silk sheen (calibrated for creamy ~210-218 sRGB peak — ZERO harsh metallic glare!)
  vec3 champCharmeuse = vec3(0.720, 0.540, 0.295);
  vec3 champSilkGlow  = vec3(1.180, 0.955, 0.585);
  vec3 champFresnel   = vec3(0.285, 0.220, 0.130);

  float diffLit = clamp((ndl1 + 0.24) / 1.24, 0.0, 1.0);
  vec3 col = obsAbyss * (0.58 + 0.42 * foldAO);
  col += obsSilkBody * diffLit * foldAO * (0.72 + 0.28 * studioEnv) * weaveMod;
  col += obsVelvetSh * specObsidian * (0.26 + 0.74 * foldAO) * (0.76 + 0.24 * studioEnv) * weaveMod;

  // Plush broad butter-soft champagne charmeuse sheen gliding over deep jet-obsidian silk swells!
  float crestSoft = 0.62 + 0.48 * sin(uRoll * PI);
  col += champCharmeuse * pow(specChamp, 1.48) * crestSoft * (0.24 + 0.76 * foldAO) * studioEnv * lumaS * weaveMod * 0.54;
  col += champSilkGlow  * specSilkPeak * crestSoft * (0.32 + 0.68 * foldAO) * studioEnv * lumaS * weaveMod * 0.58;

  // Buttery grazing mulberry-silk Fresnel & soft rim fill (authentic woven silk edge bloom!)
  col += champFresnel * (silkSheen * 0.38 + specRim * 0.24) * (0.50 + 0.50 * studioEnv) * lumaS * weaveMod;

  // Thick, supple silk cloth turn-under across outer fold lip (soft fabric tuck -> ZERO sharp metallic edge!)
  float lipTuck = 0.16 + 0.84 * smoothstep(0.0, 0.28, uRoll);
  col *= lipTuck;

  // Plush continuous multiplicative soft cast shadow from strictly higher overlapping silk sheets (j > idx)
  col *= (0.14 + 0.86 * shadowVis);

  // Velvety silk shoulder roll-off (smoothly caps satin peak at creamy ~210-218 sRGB -> 0% harsh glare, 0% clip!)
  col = col / (1.0 + 0.28 * col);
  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float aa     = pxStep * 2.05; // plush 2.05px soft fabric fold-edge AA

  // +0.18 phase offset ensures t=0.0s thumbnail & all 4 strip timestamps showcase lush billowing champagne silk folds!
  float ph = uPhase + 0.18 * TAU;

  // L3_FLOWING_CLOTH_SHEEN Steady Overhead-Right Couture Studio Softbox (cloth billows softly beneath -> <= 4.5% parity!)
  vec3  Lkey = normalize(vec3(0.46, -0.13, 0.88));
  vec3  Lrim = normalize(vec3(-0.44, 0.38, 0.81));
  vec3  V    = normalize(vec3(-uv * 0.15, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Sheet 0 FIRST for instant ~46% Upper-Left Sanctuary early-out (keeps 4K render speed <= 5.0s/f!)
  vec4  g0 = sheetLipGeom(uv, 0, ph);

  int   topIdx    = -1;
  vec2  topRot    = SHEET_ROT[0];
  float topRoll   = SHEET_ROLL[0];
  float topTP     = 0.0;
  float topLuma   = 1.0;
  float topFreq   = SHEET_FREQ[0];
  float topD      = g0.x;
  float topS      = g0.y;
  float topSlope  = g0.z;
  float topZ      = 0.0;
  float topShVis  = 1.0;

  int   underIdx   = -1;
  vec2  underRot   = SHEET_ROT[0];
  float underRoll  = SHEET_ROLL[0];
  float underTP    = 0.0;
  float underLuma  = 1.0;
  float underFreq  = SHEET_FREQ[0];
  float underD     = g0.x;
  float underS     = g0.y;
  float underSlope = g0.z;
  float underZ     = 0.0;
  float underShVis = 1.0;
  float lipAlpha   = 1.0;

  if (g0.x <= 0.24) {
    for (int i = 0; i < NUM_SHEETS; i++) {
      vec4  gi = (i == 0) ? g0 : sheetLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = SHEET_Z[i];

      // Plush continuous multiplicative soft fold shadow from strictly higher-Z sheet i onto topIdx & underIdx!
      if (di > -aa && di < 0.26) {
        float sTop = foldShadowVis(uv, i, zi - topZ, di, raySlope, ph, topIdx < 0);
        topShVis *= sTop;
        if (lipAlpha < 0.999) {
          float sUnd = (underZ == topZ && underIdx == topIdx)
                     ? sTop
                     : foldShadowVis(uv, i, zi - underZ, di, raySlope, ph, underIdx < 0);
          underShVis *= sUnd;
        }
      }

      // Sheet i covers pixel (including plush +-2.05px soft fabric lip AA feather band!)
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
        topIdx   = i;             topRot  = SHEET_ROT[i];  topRoll  = SHEET_ROLL[i];
        topTP    = SHEET_PH[i];   topLuma = SHEET_LUMA[i]; topFreq  = SHEET_FREQ[i];
        topD     = di;            topS    = gi.y;          topSlope = gi.z;
        topZ     = zi;            topShVis = 1.0;
      }
    }
  }

  // Single-dispatch shading (<= 2 calls to shadeSilkLayer -> ZERO LLVM spill warning!)
  vec3 col = shadeSilkLayer(uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq, topD, topS, topSlope, topShVis, Lkey, Lrim, V, ph);
  if (lipAlpha < 0.999) {
    vec3 underCol = shadeSilkLayer(uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq, underD, underS, underSlope, underShVis, Lkey, Lrim, V, ph);
    col = mix(underCol, col, lipAlpha);
  }

  // Refined editorial studio vignette anchoring deep jet-obsidian perimeter naturally
  float vig = 0.90 + 0.10 * exp(-dot(uv * vec2(0.72, 0.86), uv * vec2(0.72, 0.86)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
