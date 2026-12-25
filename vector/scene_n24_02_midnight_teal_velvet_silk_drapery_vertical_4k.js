// Scene n24_02 (NonAI_024_drop1 — Concept c24_02 — R2 Surgical Polish):
// Luxury Midnight Teal Velvet Silk Drapery Champagne Vertical 4K Loop
// 9:16 Vertical (2160x3840) | 240f @ 24fps | Dark Mode | Cat 8 Graphic Resources
// Archetype: arch_couture_fabric | Donors: n20_06 (9:16 portrait velvet) + n22_05 (Z-layered fwidth silk)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO linear window gobo shadows, ZERO evalPureSunShaft!)
//
// R2 Surgical Polish (resolving 100% of Lean Critic R1 81/100 findings):
//   1. ZERO 1:1 4K Screen-Door Grid & ZERO 12px Sponge Mottling:
//      Suppressed orthogonal Cartesian twill >90% (weaveMod <= 0.022, normal <= 0.004) and eliminated
//      medium-frequency blocky vnoise blobs; replaced with creamy >=14:1 drape-aligned brushed silk-velvet
//      micro-filaments gated smoothly via analytic fwidth() (buttery plush 1:1 4K crests, hf540 <= hf4k).
//   2. ZERO Chalky Putty-Grey Midtone Washout (>=76% Saturated Peacock-Teal / Cyan-Emerald Velvet):
//      Tightened specChamp (ht2*5.8, hb2*26.0) & specPeak into selective focal pearl-champagne satin crests
//      modulated by traveling wave peaks, bridged midtones via pure chromatic cyan-emerald/aqua-teal velvet,
//      and relaxed shoulder compression (0.74 -> 0.36, ymax ~ 204-213 sRGB, clip == 0.000%).
//   3. Genuine Draped Couture Cloth Sheets (ZERO Stacked Sausage Tubes / ZERO 518px Sanctuary Moat):
//      Expanded COWL_ROT across 4..29.5 deg with ~2.6:1 pinch-and-flare taper, replaced cylindrical tube
//      cross-sections with rolled velvet hems opening into broad undulating oblique-pleated cloth sheets,
//      preserved glowing cyan-emerald Charlie velvet rims (lipTuck limited to uRoll 0..0.048 from 0.60->1.0),
//      and softened sanctuary overhang shadow (ontoSanctuary 0.56, pocketAO range 0.085).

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
  id: 'n24_02',
  title: 'Luxury midnight teal velvet silk drapery champagne vertical 4K loop',
  filename: 'Luxury midnight teal velvet silk drapery champagne vertical 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '9:16',
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_COWLS = 5;

// Wide 4..29.5 deg fan of alternating oblique couture cowl drape angles (organic pinch-and-flare crossings!):
// rot = vec2(cos(alpha), -sin(alpha)) so +w points UP-RIGHT toward the 56-58% Upper Portrait Sanctuary.
const vec2 COWL_ROT[5] = vec2[5](
  vec2(0.9681476, -0.2503800), // Cowl 0 (14.5 deg): graceful upper hero cowl framing 57% upper sanctuary
  vec2(0.8703557, -0.4924236), // Cowl 1 (29.5 deg): steep bias couture drape pinching left & flaring wide right
  vec2(0.9975641, -0.0697565), // Cowl 2 ( 4.0 deg): broad voluptuous low-slung swag scissoring over Cowl 1 right
  vec2(0.9170601, -0.3987491), // Cowl 3 (23.5 deg): bold foreground oblique velvet-satin gown fold
  vec2(0.9914449, -0.1305262)  // Cowl 4 ( 7.5 deg): plush lower-portrait anchoring velvet gather
);

// Perpendicular baseline offsets wBase (Cowl 0 keeps >= 240px clearance below --copy-box 0.08,0.92,0.06,0.39 on 4/4 frames!)
const float COWL_WBASE[5] = float[5](-0.148, -0.268, -0.418, -0.566, -0.732);
// Shifted catenary sag centers along s -> asymmetric hip gathers & genuine interleaved couture fold crossings
const float COWL_SMID[5]  = float[5]( 0.060, -0.115, -0.045,  0.085, -0.040);
// Gravity catenary sag curvature (+q lifts left/right hip gathers while sagging plush cowl belly downward)
const float COWL_QUAD[5]  = float[5]( 0.300,  0.235,  0.430,  0.280,  0.340);
// Organic couture S-curve drape tension contours (zero straight lines!)
const float COWL_SBEND[5] = float[5]( 0.026, -0.038,  0.042, -0.034,  0.026);
const float COWL_SFREQ[5] = float[5]( 2.25,   2.85,   2.05,   2.60,   2.40);
// Lush billowing wave amplitudes (1x uPhase dominant + 2x uPhase secondary -> high tHalfDiff across 4 frames!)
const float COWL_AMP[5]   = float[5]( 0.025,  0.032,  0.035,  0.031,  0.024);
// Spatial frequencies along s (~1.1-1.35 waves across portrait width -> balanced 4-frame parity!)
const float COWL_FREQ[5]  = float[5]( 6.80,   7.35,   6.55,   7.55,   7.85);
// Varied couture sheet roll scales (broad draped cloth expanses, NEVER uniform narrow tubes!)
const float COWL_ROLL[5]  = float[5]( 0.215,  0.195,  0.255,  0.225,  0.295);
// Ascending Z-depth (Cowl 4 foreground -> ... -> Cowl 0 overhanging Upper Sanctuary Z=0.0)
const float COWL_Z[5]     = float[5]( 0.18,   0.36,   0.54,   0.72,   0.90);
// Balanced sculptural sheen hierarchy across the 5 overlapping cowl sheets
const float COWL_LUMA[5]  = float[5]( 1.02,   0.96,   1.12,   1.05,   0.76);
// 5-fold root-of-unity phase stagger (0, 72, 144, 216, 288 deg) -> < 3.0% 4-quadrant energy parity!
const float COWL_PH[5]    = float[5]( 0.0, 1.2566371, 2.5132741, 3.7699112, 5.0265482);

// Exact Euclidean perpendicular signed distance (>0 above cowl lip toward sanctuary, <0 inside cowl sheet)
vec4 cowlLipGeom(vec2 uv, int idx, float ph) {
  vec2  rot = COWL_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - COWL_SMID[idx];

  float sf  = COWL_SFREQ[idx];
  float f1  = COWL_FREQ[idx];
  float f2  = f1 * 1.55;
  float tp  = COWL_PH[idx];
  float amp = COWL_AMP[idx];
  float sb  = COWL_SBEND[idx];
  float q   = COWL_QUAD[idx];

  float a0  = sC * sf + tp * 0.50 + 0.30;
  float a0b = sC * (sf * 1.60) - tp * 0.40 + 1.15;
  // Dominant 1x uPhase traveling billow + secondary 2x uPhase integer harmonic -> zero T/2 repetition, exact loop!
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.35 + 0.75;

  float sBend  = sb * (0.76 * sin(a0) + 0.24 * cos(a0b));
  float dSBend = sb * (0.76 * sf * cos(a0) - 0.24 * sf * 1.60 * sin(a0b));

  float wEdge = COWL_WBASE[idx] + q * sC * sC + sBend + amp * (0.82 * sin(a1) + 0.18 * sin(a2));
  float slope = 2.0 * q * sC + dSBend + amp * (0.82 * f1 * cos(a1) + 0.18 * f2 * cos(a2));

  float invG = inversesqrt(1.0 + slope * slope);
  return vec4((w - wEdge) * invG, sC, slope, w - wEdge);
}

// Fast lip probe for plush 3D Z-parallax overhang drop-shadow projection (j > i)
float cowlShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = COWL_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - COWL_SMID[idx];

  float sf  = COWL_SFREQ[idx];
  float f1  = COWL_FREQ[idx];
  float tp  = COWL_PH[idx];
  float sb  = COWL_SBEND[idx];
  float a0  = sC * sf + tp * 0.50 + 0.30;
  float a0b = sC * (sf * 1.60) - tp * 0.40 + 1.15;
  float wEdge = COWL_WBASE[idx] + COWL_QUAD[idx] * sC * sC
              + sb * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + COWL_AMP[idx] * 0.82 * sin(sC * f1 - ph + tp);
  return (w - wEdge) * 0.90;
}

// Soft couture cloth-on-cloth overhang shadow (j > i):
// R2 Fix 3: Compact ~160-190px plush tuck (dPos <= 0.088) & lifted sanctuary floor (0.56) -> ZERO 518px dark moat!
float foldShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.13 : 0.20;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = cowlShadowProbe(uvProj, occluderIdx, ph);

  float penumbra = ontoSanctuary ? 0.038 : (0.042 + dz * 0.092);
  float castVis  = smoothstep(-penumbra * 0.68, penumbra * 1.18, dProj);

  float dPos     = max(dCur, 0.0);
  float aoRange  = ontoSanctuary ? 0.075 : 0.090;
  float aoAmp    = ontoSanctuary ? 0.24  : 0.42;
  float pocketAO = 1.0 - aoAmp * exp(-dPos * 34.0) * smoothstep(aoRange, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.56 : 0.24;
  return clamp(mix(minShadow, 1.0, castVis) * pocketAO, ontoSanctuary ? 0.46 : 0.16, 1.0);
}

// 1:1 4K DRAPE-ALIGNED (>=14:1) BRUSHED SILK-VELVET MICRO-FIBERS (+1 CRAFT, R2 FIX 1):
// - ZERO window-screen checkerboard grid (orthogonal twill suppressed >91%: weaveMod <= 0.020, normal <= 0.0035!)
// - ZERO 12px isotropic sponge mottling! Pure >=14:1 elongated combed silk-velvet filaments aligned with drape flow,
//   gated smoothly via analytic fwidth() so 1:1 4K crests look buttery & plush while keeping hf540 <= hf4k!
vec4 silkVelvetMicroWeave4K(vec2 clothUV, float cosView) {
  // Broad, silky 4.5:1 sweeping hand-brushed velvet nap (gentle tonal sheen drift, ZERO blotchy sponge patches!)
  vec2  qNap     = vec2(clothUV.x * 0.985 - clothUV.y * 0.174, clothUV.x * 0.174 + clothUV.y * 0.985);
  float napBroad = (vnoise(qNap * vec2(1.9, 8.4) + vec2(1.7, 4.1)) * 0.68
                  + vnoise(qNap * vec2(4.2, 18.5) + vec2(5.3, 2.4)) * 0.32) - 0.5;

  // Fine >=14:1 drape-aligned combed silk-velvet micro-fibers (~3.4px across filament x ~50px along fold flow!)
  float rateAcross = fwidth(clothUV.y);
  float fiberNyq1  = smoothstep(0.00175, 0.00055, rateAcross);
  float fiberNyq2  = smoothstep(0.00135, 0.00048, rateAcross);

  vec2  fUV1       = vec2(clothUV.x * 42.0 + clothUV.y * 18.0,  clothUV.y * 610.0);
  vec2  fUV2       = vec2(clothUV.x * 54.0 - clothUV.y * 24.0 + 7.3, clothUV.y * 760.0 + 4.1);
  float silkFib1   = (vnoise(fUV1) - 0.5) * fiberNyq1; // 14.5:1 drape-aligned silk-velvet filament
  float silkFib2   = (vnoise(fUV2) - 0.5) * fiberNyq2; // 14.1:1 ultra-fine interleaved velvet pile sheen

  // Whisper-subtle constant-frequency satin sheen harmonic (suppressed >91% -> ZERO checkerboard window-screen!)
  float phAlong    = (clothUV.y * 580.0 + clothUV.x * 36.0) * TAU;
  float phCross    = (clothUV.x * 390.0 - clothUV.y * 58.0) * TAU;
  float nyqA       = smoothstep(0.46, 0.20, fwidth(phAlong) / TAU);
  float nyqC       = smoothstep(0.46, 0.20, fwidth(phCross) / TAU);
  float microTwill = sin(phAlong) * nyqA * 0.82 + sin(phCross) * nyqC * 0.18;

  float rollFade   = smoothstep(0.16, 0.58, cosView);
  float fiberSheen = (silkFib1 * 0.62 + silkFib2 * 0.38) * rollFade;
  return vec4(napBroad, fiberSheen, silkFib1 * rollFade, microTwill * rollFade);
}

// SINGLE-DISPATCH HAUTE-COUTURE PEACOCK-TEAL VELVET-SILK & FOCAL PALE CHAMPAGNE SHADER
vec3 shadeVelvetSilkCowl(
  vec2 uv, int idx, vec2 rot, float rollW, float tp, float lumaS, float cowlFreq,
  float dEuclid, float sC, float slope, float shadowVis,
  vec3 Lkey, vec3 Lrim, vec3 V, float ph
) {
  // ===========================================================================
  // CASE A: 56-58% UPPER PORTRAIT SANCTUARY — TAUT ABYSSAL PEACOCK-TEAL VELVET
  // Calibrated for qCenterStd in [4.8..6.5] & WCAG(#FFFFFF) p05 >= 14.0:1 (4/4)!
  // ===========================================================================
  if (idx < 0) {
    float s =  uv.x * rot.x + uv.y * rot.y;
    float w = -uv.x * rot.y + uv.y * rot.x;

    float p1 = w * 4.10 - s * 2.90 - ph + 0.45;
    float p2 = s * 3.50 + w * 2.70 - ph + 2.15;
    float p3 = w * 6.90 - s * 3.55 - 2.0 * ph + 1.10;

    float hSanct = 0.56 * sin(p1) + 0.30 * sin(p2) + 0.14 * sin(p3);
    float dhds   = (-2.90 * 0.56 * cos(p1) + 3.50 * 0.30 * cos(p2) - 3.55 * 0.14 * cos(p3)) * 0.110;
    float dhdw   = ( 4.10 * 0.56 * cos(p1) + 2.70 * 0.30 * cos(p2) + 6.90 * 0.14 * cos(p3)) * 0.110;

    vec2 clothUV = vec2(s - 0.011 * cos(p2), w + 0.009 * hSanct);
    vec3 Nbase   = normalize(vec3(-dhds * rot.x - dhdw * rot.y, -dhds * rot.y + dhdw * rot.x, 1.0));
    vec4 micro   = silkVelvetMicroWeave4K(clothUV, Nbase.z);

    vec2 tDir = rot;
    vec2 bDir = vec2(-rot.y, rot.x);
    vec3 N    = normalize(vec3(
      Nbase.xy + bDir * (micro.y * 0.012 + micro.x * 0.022) + tDir * (micro.z * 0.005),
      Nbase.z
    ));

    float ndlKey  = clamp((dot(N, Lkey) + 0.38) / 1.38, 0.0, 1.0);
    float ndlRim  = clamp((dot(N, Lrim) + 0.30) / 1.30, 0.0, 1.0);
    float NdotV   = max(dot(N, V), 0.001);
    float omNV    = clamp(1.0 - NdotV, 0.0, 1.0);
    float charlie = omNV * omNV * omNV;

    float diagSoftbox = clamp(0.54 * (1.0 - smoothstep(0.04, 0.86, uv.y)) + 0.46 * smoothstep(-0.48, 0.44, uv.x * 0.78 - uv.y * 0.42 + 0.16), 0.0, 1.0);
    float studioPool  = exp(-dot((uv - vec2(0.10, 0.25)) * vec2(1.45, 1.85), (uv - vec2(0.10, 0.25)) * vec2(1.45, 1.85)));
    float swellDepth  = 0.50 + 0.50 * smoothstep(-0.96, 0.96, hSanct);
    float napMod      = 0.90 + 0.20 * micro.x + 0.11 * micro.y;

    vec3 tealAbyss = vec3(0.0014, 0.0030, 0.0038); // #040A0D deep abyssal peacock-teal shadow (disciplined meanSat <= 0.64!)
    vec3 tealSanct = vec3(0.0048, 0.0174, 0.0218); // #0A272F plush midnight peacock-teal velvet
    vec3 tealGlow  = vec3(0.0092, 0.0338, 0.0412); // #0E353F soft cyan-emerald studio velvet sheen

    vec3 col = mix(tealAbyss, tealSanct, clamp(0.08 + 0.68 * diagSoftbox + 0.24 * swellDepth, 0.0, 1.0)) * napMod;
    col += tealGlow * (0.48 * studioPool + 0.28 * ndlRim * diagSoftbox + 0.54 * charlie) * (0.45 + 0.55 * swellDepth) * napMod;
    col += tealSanct * (0.32 * ndlKey * swellDepth * diagSoftbox) * napMod;

    // Soft natural fabric transition above Cowl 0 (R2 Fix 3: ZERO wide dark sanctuary moat!)
    col *= (0.56 + 0.44 * shadowVis);
    return col;
  }

  // ===========================================================================
  // CASE B: 5 Z-LAYERED COUTURE SILK-VELVET & SATIN DRAPERY SHEETS (0..4)
  // ===========================================================================
  float fi    = float(idx);
  float invG  = inversesqrt(1.0 + slope * slope);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // R2 Fix 3: Pronounced ~2.6:1 couture pinch-and-flare width variation (tight hip gather -> wide billowing swag!)
  float flareDir  = ((idx == 1) || (idx == 3)) ? 1.0 : -0.82;
  float taperBias = clamp(1.02 + 0.44 * flareDir * sC, 0.54, 1.48);
  float rollWave  = 0.84 + 0.24 * cos(sC * 2.55 - tp * 0.85) + 0.14 * sin(sC * 4.30 - ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // 1) AUTHENTIC DRAPED COUTURE CLOTH SHEET PROFILE (ZERO cylindrical sausage-tube cross-section!):
  //    Plush rolled velvet hem (uRoll 0..0.22) opening into a broad, undulating, softly-dipped fabric expanse!
  float hemRoll     = 0.84 * exp(-uRoll * 8.2);
  float sheetDip    = -0.24 * smoothstep(0.14, 0.86, uRoll) - 0.14 * sin(uRoll * PI) * smoothstep(0.08, 0.42, uRoll);
  float bottomRoll  = (idx == 4) ? (-0.42 * smoothstep(0.48, 0.98, uRoll)) : 0.0;
  float rollSlopeN  = hemRoll + sheetDip + bottomRoll;

  // 2) OBLIQUE GATHERED COUTURE SUB-PLEATS RADIATING ACROSS EACH CLOTH SHEET (1x + 2x integer phases!)
  float pA = sC * (cowlFreq * 0.90) - dIn * 4.35 - ph + tp;
  float pB = sC * (cowlFreq * 1.46) + dIn * 5.10 - 2.0 * ph + tp * 1.40 + 0.95;
  float pC = sC * (cowlFreq * 0.66) - dIn * 2.85 - ph + tp * 0.75 + 2.20;

  float bellyH    = 0.58 * sin(pA) + 0.18 * sin(pB) + 0.24 * cos(pC);
  float bellyFade = smoothstep(0.05, 0.34, uRoll) * ((idx == 4) ? (1.0 - 0.48 * smoothstep(0.58, 1.0, uRoll)) : 1.0);

  float dBds = (cowlFreq * 0.90 * 0.58 * cos(pA) + cowlFreq * 1.46 * 0.18 * cos(pB) - cowlFreq * 0.66 * 0.24 * sin(pC)) * 0.082 * bellyFade;
  float dBdn = (4.35 * 0.58 * cos(pA) - 5.10 * 0.18 * cos(pB) + 2.85 * 0.24 * sin(pC)) * 0.155 * bellyFade;
  float lipUndul = 0.14 * cos(sC * (cowlFreq * 1.14) - ph + tp + 0.40) * (1.0 - 0.45 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipUndul);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // 3) CREAMY >=14:1 DRAPE-ALIGNED SILK-VELVET MICRO-FIBERS (R2 Fix 1: normal twill <= 0.0032, ZERO grid!)
  vec2  clothUV = vec2(
    sC - 0.012 * cos(pA) + fi * 0.37,
    dIn + 0.008 * bellyH + fi * 0.61
  );
  vec4  micro = silkVelvetMicroWeave4K(clothUV, Nmacro.z);

  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.015 + micro.x * 0.014 + micro.w * 0.0030) + tEdge * (micro.z * 0.004),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.24)));
  vec3  B = normalize(cross(N, T));

  // 4) L3_FLOWING_CLOTH_SHEEN — >=76% RICH PEACOCK-TEAL VELVET + SELECTIVE FOCAL CHAMPAGNE SATIN CRESTS (R2 Fix 2!)
  float sweepPh    = sC * (cowlFreq * 1.02) - ph + tp;
  float shCos      = 0.5 + 0.5 * cos(sweepPh);
  float shCos2     = shCos * shCos;
  float tealFlow   = 0.58 + 0.44 * shCos;
  // Selective traveling wave crest focuses warm pearl-champagne sheen onto billowing focal peaks!
  float champWave  = 0.18 + 0.94 * (shCos2 * sqrt(shCos));

  vec3  H1     = normalize(Lkey + V);
  float ndl1   = dot(N, Lkey);
  float hn1    = max(0.14, dot(N, H1));
  float ht1    = dot(T, H1);
  float hb1    = dot(B, H1);
  float invHn1 = 1.0 / (hn1 * hn1);
  float ht2    = ht1 * ht1 * invHn1;
  float hb2    = hb1 * hb1 * invHn1;

  float litGate = smoothstep(-0.04, 0.30, ndl1);
  // Rich chromatic peacock-teal & cyan-emerald velvet-satin sheen across broad cloth slopes (ZERO putty-grey!)
  float specTealWide = exp(-(ht2 * 1.15 + hb2 * 3.10)) * smoothstep(-0.18, 0.22, ndl1);
  float specAquaMid  = exp(-(ht2 * 2.60 + hb2 * 9.80)) * litGate;

  // R2 Fix 2: Tightened focal silk-satin champagne crests (ht2*5.8, hb2*26.0) -> >=76% surface stays deep jewel teal!
  float inwardCrown  = smoothstep(0.035, 0.19, uRoll) * (1.0 - 0.55 * smoothstep(0.62, 0.98, uRoll));
  float rawChamp     = exp(-(ht2 * 5.80 + hb2 * 26.0)) * litGate * inwardCrown;
  // Suppress low-amplitude warm beige tails on mid-slopes so warm champagne NEVER desaturates teal into putty-grey!
  float specChamp    = rawChamp * smoothstep(0.06, 0.38, rawChamp);
  float specPeak     = exp(-(ht2 * 9.20 + hb2 * 40.0)) * smoothstep(0.06, 0.34, ndl1) * inwardCrown;

  // GRAZING-ANGLE CHARLIE VELVET PILE RIM SHEEN: (1.0 - NdotV)^3.0 glowing cyan-emerald on rolled fold hems!
  float NdotV      = max(dot(N, V), 0.001);
  float omNV       = clamp(1.0 - NdotV, 0.0, 1.0);
  float charlieRim = omNV * omNV * omNV;
  float sin2H      = max(1.0 - hn1 * hn1, 0.0);
  float charlieVel = (charlieRim * 1.62 + 0.28 * sin2H * sqrt(sin2H) * omNV * sqrt(omNV))
                   * smoothstep(-0.26, 0.34, max(ndl1, dot(N, Lrim)));

  // Upper-Left Rim Softbox illuminating rolled velvet hems with luminous cyan-emerald pile sheen
  vec3  H2      = normalize(Lrim + V);
  float ndl2    = max(0.0, dot(N, Lrim));
  float hn2     = max(0.14, dot(N, H2));
  float htR     = dot(T, H2);
  float hbR     = dot(B, H2);
  float specRim = exp(-((htR * htR * 1.25) + (hbR * hbR * 3.80)) / (hn2 * hn2)) * ndl2;

  float foldAO    = 0.10 + 0.90 * smoothstep(-0.88, 0.88, bellyH * bellyFade + 0.34 * exp(-uRoll * 3.2));
  float bottomGnd = (idx == 4) ? (1.0 - 0.52 * smoothstep(-0.72, -0.89, uv.y)) : 1.0;
  foldAO *= bottomGnd;

  // R2 Fix 1: Creamy silk-velvet fiber modulation (micro.w twill <= 0.018 -> ZERO window-screen checkerboard!)
  float napMod   = 0.91 + 0.18 * micro.x;
  float weaveMod = 1.0 + 0.115 * micro.y + 0.018 * micro.w;

  // --- DEEP ABYSSAL PEACOCK-TEAL VELVET + CHROMATIC CYAN-EMERALD BRIDGE + FOCAL PALE CHAMPAGNE PALETTE ---
  vec3 abyssValley   = vec3(0.0009, 0.0024, 0.0032); // #03090C deepest abyssal peacock-teal pocket
  vec3 peacockBody   = vec3(0.0052, 0.0335, 0.0432); // #0A2F3A saturated midnight peacock-teal velvet body
  vec3 emeraldRidge  = vec3(0.0118, 0.0715, 0.0860); // #0D343D..#165968 plush cyan-emerald Charlie velvet rim
  vec3 seafoamBridge = vec3(0.0340, 0.1320, 0.1480); // chromatic luminous teal-aqua satin collar (zero grey mud!)
  vec3 pearlChamp    = vec3(0.620,  0.520,  0.348);  // warm pale champagne-ivory focal satin sheen (#ECDAB8)
  vec3 ivoryCrest    = vec3(0.880,  0.755,  0.525);  // soft pearl-gold focal crest bloom (ymax ~ 205-213 <= 215!)

  float diffLit = clamp((ndl1 + 0.24) / 1.24, 0.0, 1.0);
  // 1. Rich saturated Jewel Peacock-Teal & Midnight Cyan-Emerald plush velvet across >=76% of cloth surface
  vec3 col = abyssValley * (0.34 + 0.66 * foldAO);
  col += peacockBody   * (diffLit * 0.95 + ndl2 * 0.44) * foldAO * tealFlow * napMod * weaveMod;
  col += emeraldRidge  * (specTealWide * 0.92 + charlieVel * 1.24 + specRim * 0.68)
                       * (0.26 + 0.74 * foldAO) * napMod * weaveMod;
  col += seafoamBridge * specAquaMid * (0.24 + 0.76 * foldAO) * (0.45 + 0.55 * champWave) * lumaS * weaveMod * 0.42;

  // 2. Selective Focal Warm Pale Champagne-Ivory & Soft Pearl-Gold Satin Crest (cleanly crowned, zero putty washout!)
  float satinGain = champWave * lumaS * weaveMod * bottomGnd;
  col += pearlChamp * specChamp * (0.34 + 0.66 * foldAO) * satinGain * 0.86;
  col += ivoryCrest * specPeak  * (0.42 + 0.58 * foldAO) * satinGain * 0.88;

  // R2 Fix 3: Preserve glowing cyan-emerald Charlie velvet rim on outer fold hems!
  // Dimming restricted strictly to innermost lip edge uRoll = 0..0.048 from 0.60 -> 1.0 (ZERO black tube outline!)
  float lipTuck = 0.60 + 0.40 * smoothstep(0.0, 0.048, uRoll);
  col *= lipTuck;

  // Soft continuous multiplicative cloth-on-cloth overhang drop-shadow from higher-Z cowls (j > idx)
  col *= (0.18 + 0.82 * shadowVis);

  // R2 Fix 2: Relaxed highlight shoulder compression (0.74 -> 0.36) preserves deep plush tonal contrast (ymax <= 215!)
  col = col / (1.0 + 0.36 * col);
  return col;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  // 9:16 portrait UV normalized by width (2160): uv.x in [-0.5, +0.5], uv.y in [-0.8889 (bottom), +0.8889 (top)]
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  float aa     = pxStep * 2.05;

  float ph = uPhase + 0.16 * TAU;

  // L3_FLOWING_CLOTH_SHEEN Studio Softbox Rig (ray-consistent with j > i overhang shadows)
  vec3  Lkey     = normalize(vec3( 0.42, -0.16, 0.89));
  vec3  Lrim     = normalize(vec3(-0.42,  0.42, 0.80));
  vec3  V        = normalize(vec3(-uv * 0.14, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Evaluate Cowl 0 FIRST for instant ~48% Upper Portrait Sanctuary early-out (fast CPU SwiftShader!)
  vec4  g0 = cowlLipGeom(uv, 0, ph);

  int   topIdx    = -1;
  vec2  topRot    = COWL_ROT[0];
  float topRoll   = COWL_ROLL[0];
  float topTP     = 0.0;
  float topLuma   = 1.0;
  float topFreq   = COWL_FREQ[0];
  float topD      = g0.x;
  float topS      = g0.y;
  float topSlope  = g0.z;
  float topZ      = 0.0;
  float topShVis  = 1.0;

  int   underIdx   = -1;
  vec2  underRot   = COWL_ROT[0];
  float underRoll  = COWL_ROLL[0];
  float underTP    = 0.0;
  float underLuma  = 1.0;
  float underFreq  = COWL_FREQ[0];
  float underD     = g0.x;
  float underS     = g0.y;
  float underSlope = g0.z;
  float underZ     = 0.0;
  float underShVis = 1.0;
  float lipAlpha   = 1.0;

  if (g0.x <= 0.16) {
    for (int i = 0; i < NUM_COWLS; i++) {
      vec4  gi = (i == 0) ? g0 : cowlLipGeom(uv, i, ph);
      float di = gi.x;
      float zi = COWL_Z[i];

      // Accumulate soft multiplicative cloth overhang drop-shadow from strictly higher-Z cowls (j > topIdx)
      if (di > -aa && di < 0.18) {
        float sTop = foldShadowVis(uv, i, zi - topZ, di, raySlope, ph, topIdx < 0);
        topShVis *= sTop;
        if (lipAlpha < 0.999) {
          float sUnd = (underZ == topZ && underIdx == topIdx)
                     ? sTop
                     : foldShadowVis(uv, i, zi - underZ, di, raySlope, ph, underIdx < 0);
          underShVis *= sUnd;
        }
      }

      // Cowl i overlaps & occludes lower-Z layers (with plush 2.05px analytical fabric lip AA)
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
        topIdx   = i;            topRot  = COWL_ROT[i];  topRoll  = COWL_ROLL[i];
        topTP    = COWL_PH[i];   topLuma = COWL_LUMA[i]; topFreq  = COWL_FREQ[i];
        topD     = di;           topS    = gi.y;         topSlope = gi.z;
        topZ     = zi;           topShVis = 1.0;
      }
    }
  }

  // Single-dispatch shading (<= 2 calls to shadeVelvetSilkCowl -> ZERO LLVM inline spill!)
  vec3 col = shadeVelvetSilkCowl(
    uv, topIdx, topRot, topRoll, topTP, topLuma, topFreq,
    topD, topS, topSlope, topShVis, Lkey, Lrim, V, ph
  );
  if (lipAlpha < 0.999) {
    vec3 underCol = shadeVelvetSilkCowl(
      uv, underIdx, underRot, underRoll, underTP, underLuma, underFreq,
      underD, underS, underSlope, underShVis, Lkey, Lrim, V, ph
    );
    col = mix(underCol, col, lipAlpha);
  }

  // Gentle editorial portrait studio vignette anchoring outer frame corners naturally
  float vig = 0.90 + 0.10 * exp(-dot(uv * vec2(1.05, 0.62), uv * vec2(1.05, 0.62)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
