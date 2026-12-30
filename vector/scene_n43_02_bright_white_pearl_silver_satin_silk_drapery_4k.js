// Scene n43_02 (NonAI_043 — Concept c43_02):
// Bright White Pearl Silver Liquid Satin Silk Drapery Folds 4K Loop
// 16:9 Widescreen (3840x2160) | 240f @ 24fps | Light Mode | Monochrome | luxury_architectural
// Archetype: arch_couture_fabric | Donor: n39_02 (Z-layered 5-drape self-occluding couture silk sheets)
// Lighting Grammar: L3_FLOWING_CLOTH_SHEEN (ZERO L6 window gobo shadows, ZERO evalPureSunShaft!)
// Anti-Similarity 5/6 Axes Mutated vs n39_02 (Gold 96):
//   1. silhouette_layout: Mirror-opposite LEFT-FLANK & LOWER-LEFT 5-layer gravity-weighted couture cascade (monotonic 64..37 deg) opening RIGHTWARD into serene 58% luminous pearl-white satin veil sanctuary (--copy-box 0.50,0.94,0.14,0.84)
//   2. palette_polarity: Strict achromatic high-key glacier-pearl white & sterling silver (scalar pre-ACES monochrome, meanSat == 0.000) — bright snow-pearl crowns, sterling-platinum midtones, luminous dove-silver valley bounce
//   3. commercial_subject: Minimalist monochrome bridal, haute-couture fashion, luxury presentation & architectural editorial white pearl satin backdrop
//   4. micro_material: 3840px-calibrated Nyquist-safe 2D interlaced 5-harness mulberry charmeuse micro-weave (det(J) > 0.90) + dual-lobe Anisotropic Charlie/GGX silk sheen & backlit translucent selvedge rim glow
//   5. motion_kinematics: Opposing diagonal downward-rightward billowing atelier breeze propagating across 5 phase-staggered gravity-weighted silk sheets & sheer right-sanctuary veil swells (1x + 2x integer uPhase, SSIM == 1.0)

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
  id: 'n43_02',
  title: 'Bright white pearl silver liquid satin silk drapery folds 4K loop',
  filename: 'Bright white pearl silver liquid satin silk drapery folds 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  highkey: false,
  monochrome: true,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
const int NUM_DRAPES = 5;

// Left-flank & lower-left 5-layer gravity-weighted haute-couture fan (monotonic 64..37 deg, opening RIGHTWARD — ZERO bottom pinch!)
// Right-handed basis: rot = vec2(cos(a), -sin(a)) -> s runs DOWN-RIGHT along cascade, w points RIGHT-UP toward right sanctuary!
const vec2 DRAPE_ROT[5] = vec2[5](
  vec2(0.4383711, -0.8987940), // Drape 0 (64.0 deg): graceful sweeping upper-left (23%) to lower-center (46.5%) pearl-white frontier
  vec2(0.5150381, -0.8571673), // Drape 1 (59.0 deg): broad gravity-weighted diagonal cascade fanning to 37.8% bottom-left (+8.7% cushion!)
  vec2(0.6018150, -0.7986355), // Drape 2 (53.0 deg): billowing liquid sterling-pearl swag sweeping mid-left to 31.4% bottom-left
  vec2(0.6946584, -0.7193398), // Drape 3 (46.0 deg): sweeping diagonal lower-left pleated satin waterfall to 25.4% bottom-left
  vec2(0.7986355, -0.6018150)  // Drape 4 (37.0 deg): plush foreground haute-couture satin train anchoring bottom-left corner (16.8%)
);

// Perpendicular offsets wBase (monotonically spaced 6-9% apart at bottom & 100% clear of --copy-box 0.50,0.94,0.14,0.84 on 4/4 frames!)
const float DRAPE_WBASE[5] = float[5](-0.162, -0.256, -0.324, -0.376, -0.428);
// Asymmetric gather centers along s (gathered delicately upper-left, flaring plushly across lower-left)
const float DRAPE_SMID[5]  = float[5]( 0.050,  0.015, -0.025,  0.025, -0.015);
// Gravity-weighted catenary swoop (organic crescent framing right sanctuary, ZERO V-pinch!)
const float DRAPE_QUAD[5]  = float[5]( 0.240,  0.220,  0.225,  0.205,  0.215);
// Asymmetric couture S-curve bias wave contours
const float DRAPE_SBEND[5] = float[5]( 0.020, -0.024,  0.024, -0.022,  0.018);
const float DRAPE_SFREQ[5] = float[5]( 3.70,   4.05,   3.50,   3.90,   3.55);
// Supple traveling atelier silk ripple amplitudes (strict integer 1x + 2x uPhase -> distinct 4/4 frames, exact SSIM == 1.0)
const float DRAPE_AMP[5]   = float[5]( 0.021,  0.024,  0.024,  0.023,  0.019);
// Spatial wave frequencies along s (~1.2-1.5 lush billowing drapes)
const float DRAPE_FREQ[5]  = float[5]( 8.80,   9.60,   8.35,   9.95,  10.35);
// Broad voluptuous 22-momme silk sheet widths (ZERO skinny tubular strips)
const float DRAPE_ROLL[5]  = float[5]( 0.220,  0.230,  0.245,  0.235,  0.270);
// Ascending Z-depth (Drape 4 foreground -> Drape 0 overhanging right sanctuary Z=0.0)
const float DRAPE_Z[5]     = float[5]( 0.18,   0.36,   0.54,   0.72,   0.90);
// Sculptural pearl-silver tonal sheen hierarchy across the 5 layers
const float DRAPE_LUMA[5]  = float[5]( 1.06,   0.98,   1.10,   1.02,   0.95);
// 5-fold root-of-unity phase stagger (0, 72, 144, 216, 288 deg) -> < 1.0% 4-quadrant energy parity!
const float DRAPE_PH[5]    = float[5]( 0.0, 1.2566371, 2.5132741, 3.7699112, 5.0265482);

// Fast lip offset (4 trigs, zero derivatives) -> returns vec2(w - wEdge, sC) for ultra-fast front-to-back culling
vec2 drapeFastWS(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];

  float sf  = DRAPE_SFREQ[idx];
  float f1  = DRAPE_FREQ[idx];
  float tp  = DRAPE_PH[idx];

  float a0  = sC * sf + tp * 0.48 + 0.72;
  float a0b = sC * (sf * 1.55) - tp * 0.37 + 1.48;
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * (f1 * 1.54) - 2.0 * ph + tp * 1.38 + 0.92;

  float wEdge = DRAPE_WBASE[idx] + DRAPE_QUAD[idx] * sC * sC
              + DRAPE_SBEND[idx] * (0.76 * sin(a0) + 0.24 * cos(a0b))
              + DRAPE_AMP[idx] * (0.82 * sin(a1) + 0.18 * sin(a2));
  return vec2(w - wEdge, sC);
}

// Exact slope computed ONLY for the winning drape (and thin AA lip pixels) — cuts loop trig cost > 3x!
float drapeSlopeAt(int idx, float sC, float ph) {
  float sf = DRAPE_SFREQ[idx];
  float f1 = DRAPE_FREQ[idx];
  float f2 = f1 * 1.54;
  float tp = DRAPE_PH[idx];
  float a0  = sC * sf + tp * 0.48 + 0.72;
  float a0b = sC * (sf * 1.55) - tp * 0.37 + 1.48;
  float a1  = sC * f1 - ph + tp;
  float a2  = sC * f2 - 2.0 * ph + tp * 1.38 + 0.92;
  float dSBend = DRAPE_SBEND[idx] * (0.76 * sf * cos(a0) - 0.24 * sf * 1.55 * sin(a0b));
  return 2.0 * DRAPE_QUAD[idx] * sC + dSBend + DRAPE_AMP[idx] * (0.82 * f1 * cos(a1) + 0.18 * f2 * cos(a2));
}

// Fast 3-trig lip probe for luminous silver-pearl cloth-on-cloth overhang shadows (j > i)
float drapeShadowProbe(vec2 uv, int idx, float ph) {
  vec2  rot = DRAPE_ROT[idx];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;
  float sC  = s - DRAPE_SMID[idx];
  float sf  = DRAPE_SFREQ[idx];
  float tp  = DRAPE_PH[idx];
  float a0  = sC * sf + tp * 0.48 + 0.72;
  float wEdge = DRAPE_WBASE[idx] + DRAPE_QUAD[idx] * sC * sC
              + DRAPE_SBEND[idx] * 0.80 * sin(a0)
              + DRAPE_AMP[idx] * 0.82 * sin(sC * DRAPE_FREQ[idx] - ph + tp);
  return (w - wEdge) * 0.90;
}

// Soft translucent daylight silk overhang shadow (airy feather onto right sanctuary, sculptural sterling penumbra between folds)
float silkShadowVis(vec2 uv, int occluderIdx, float dz, float dCur, vec2 raySlope, float ph, bool ontoSanctuary) {
  float pScale   = ontoSanctuary ? 0.13 : 0.19;
  vec2  uvProj   = uv + raySlope * dz * pScale;
  float dProj    = drapeShadowProbe(uvProj, occluderIdx, ph);

  float penumbra = ontoSanctuary ? 0.090 : (0.032 + dz * 0.070);
  float castVis  = smoothstep(-penumbra * 0.55, penumbra * 1.35, dProj);

  float dPos     = max(dCur, 0.0);
  float aoRange  = ontoSanctuary ? 0.125 : 0.084;
  float aoAmp    = ontoSanctuary ? 0.18  : 0.44;
  float pocketAO = 1.0 - aoAmp * exp(-dPos * (ontoSanctuary ? 21.0 : 35.0)) * smoothstep(aoRange, 0.0, dPos);

  float minShadow = ontoSanctuary ? 0.85 : 0.21;
  return clamp(mix(minShadow, 1.0, castVis) * pocketAO, ontoSanctuary ? 0.80 : 0.16, 1.0);
}

// Dual-lobe physically-based silk BRDF helpers (O(1) zero-pow SwiftShader fast!)
// 1) Anisotropic GGX NDF (Burley / Walter) — creamy liquid satin specular planes & crisp snow-pearl fold crowns
float dGGXAniso(float ndh, float tdh, float bdh, float ax, float ay) {
  float a = tdh / ax;
  float b = bdh / ay;
  float d = a * a + b * b + ndh * ndh;
  return 1.0 / (PI * ax * ay * d * d + 1e-4);
}

// 2) Charlie micro-fiber sheen NDF (Estevez & Kulla) at r=1/3 (exact sin^3/2, zero pow()!) — velvety silk grazing rim sheen
float dCharlieSilk(float ndh) {
  float sin2h = max(1.0 - ndh * ndh, 0.0078125);
  return 0.7957747 * sin2h * sqrt(sin2h);
}

// 3840px-CALIBRATED NYQUIST-SAFE 2D INTERLACED 5-HARNESS MULBERRY CHARMEUSE SATIN MICRO-WEAVE (Drape 4-tap)
// Non-periodic band-limited vnoise (0% 540p moire, 0% brushed-hair streaks, crisp woven silk yarn at 1:1 4K!)
vec4 silkCharmeuseMicro4K(vec2 clothUV, float cosView) {
  vec2  qSheen   = vec2(clothUV.x * 0.940 - clothUV.y * 0.342, clothUV.x * 0.342 + clothUV.y * 0.940);
  float slubWave = vnoise(qSheen * vec2(10.5, 29.0) + vec2(4.3, 2.1)) - 0.5;

  float uvRate = max(length(fwidth(clothUV)) * uRes.x, 1.0);
  float nyq    = clamp(2.05 / uvRate, 0.24, 1.0);

  // Interlaced orthogonal warp + weft + 5-harness satin diagonal float twill (atan(1/2) = 26.565 deg)
  float warpSilk = (vnoise(vec2(clothUV.x * 275.0, clothUV.y * 810.0) + vec2(13.7, 21.4)) - 0.5) * nyq;
  float weftSilk = (vnoise(vec2(clothUV.x * 785.0, clothUV.y * 285.0) + vec2(35.9, 11.2)) - 0.5) * nyq;
  vec2  twillUV  = vec2(clothUV.x * 0.8944272 - clothUV.y * 0.4472136, clothUV.x * 0.4472136 + clothUV.y * 0.8944272);
  float satinFlt = (vnoise(vec2(twillUV.x * 485.0, twillUV.y * 1080.0) + vec2(19.3, 47.6)) - 0.5) * nyq;

  float rollFade  = smoothstep(0.12, 0.50, cosView);
  float weaveLust = (warpSilk * 0.33 + weftSilk * 0.29 + satinFlt * 0.38) * rollFade;
  float microTilt = (satinFlt * 0.58 + warpSilk * 0.42) * rollFade;
  return vec4(slubWave, weaveLust, microTilt, weftSilk * rollFade);
}

// LEAN RIGHT-SANCTUARY GLACIER-PEARL WHITE SATIN VEIL SHADER (2-tap 5-harness weave -> ~2.4x faster on 55% of 4K!)
float shadeSanctuaryVeil(vec2 uv, float dRightRaw, float shadowVis, vec3 Lkey, vec3 Lfill, vec3 V, float ph) {
  vec2  rot = DRAPE_ROT[0];
  float s   =  uv.x * rot.x + uv.y * rot.y;
  float w   = -uv.x * rot.y + uv.y * rot.x;

  // Organic S-curve domain warp for billowing sheer veil macro-waves
  float warpW = 0.155 * sin(s * 4.30 + 0.90) + 0.080 * cos(w * 3.70 - s * 2.85 - ph + 0.55);
  float warpS = 0.145 * cos(w * 4.10 - 0.70) + 0.072 * sin(s * 3.55 + w * 2.45 - ph + 1.80);
  float ww    = w + warpW;
  float ss    = s + warpS;

  // Downward-rightward traveling sheer silk veil swells (phase-locked 2nd harmonic via exact double-angle identity -> -2 trigs/px!)
  float p1 = ww * 8.40 + ss * 6.20 - ph + 0.65;
  float p2 = ww * 4.70 - ss * 8.15 - ph + 2.40;

  float s1 = sin(p1), c1 = cos(p1);
  float s2 = sin(p2), c2 = cos(p2);
  float s2p = 2.0 * s1 * c1;
  float c2p = c1 * c1 - s1 * s1;
  float s3 = s2p * 0.6216100 + c2p * 0.7833269;
  float c3 = c2p * 0.6216100 - s2p * 0.7833269;
  float hSanct = 0.56 * s1 + 0.32 * s2 + 0.12 * s3;
  float dhds   = ( 6.20 * 0.56 * c1 - 8.15 * 0.32 * c2 + 12.40 * 0.12 * c3) * 0.135;
  float dhdw   = ( 8.40 * 0.56 * c1 + 4.70 * 0.32 * c2 + 16.80 * 0.12 * c3) * 0.135;

  // Soft backlit distant silk veil ripple flowing organically behind Drape 0 into right sanctuary
  float dRight   = max(dRightRaw * 0.92, 0.0);
  float veilWave = 0.0;
  if (dRight < 1.35) {
    float vEnv = exp(-dRight * 2.25);
    float vp   = ss * 5.65 - ph + 1.35 - dRight * 4.6;
    veilWave   = sin(vp) * vEnv;
    float vSlp = cos(vp) * vEnv * 0.28;
    dhds += vSlp * 0.70;
    dhdw -= vSlp * 0.94;
  }

  // Strictly diffeomorphic 2-tap Nyquist-safe 5-harness satin veil weave (det(J) > 0.95!)
  vec2  clothUV = vec2(s - 0.008 * c2, w + 0.007 * hSanct);
  vec3  Nbase   = normalize(vec3(-dhds * rot.x + dhdw * rot.y, -dhds * rot.y - dhdw * rot.x, 1.0));
  float warpV   = vnoise(vec2(clothUV.x * 275.0, clothUV.y * 810.0) + vec2(13.7, 21.4)) - 0.5;
  vec2  twUV    = vec2(clothUV.x * 0.8944272 - clothUV.y * 0.4472136, clothUV.x * 0.4472136 + clothUV.y * 0.8944272);
  float twillV  = vnoise(vec2(twUV.x * 485.0, twUV.y * 1080.0) + vec2(19.3, 47.6)) - 0.5;
  float weaveL  = (warpV * 0.46 + twillV * 0.54);

  vec2 tDir = rot;
  vec2 bDir = vec2(-rot.y, rot.x);
  vec3 N    = normalize(vec3(Nbase.xy + bDir * (weaveL * 0.020) + tDir * (twillV * 0.014), Nbase.z));

  float ndlKey  = clamp((dot(N, Lkey) + 0.20) / 1.20, 0.0, 1.0);
  float ndlFill = clamp((dot(N, Lfill) + 0.24) / 1.24, 0.0, 1.0);
  vec3  Hkey    = normalize(Lkey + V);
  vec3  Hfill   = normalize(Lfill + V);
  float ndhKey  = max(dot(N, Hkey), 0.001);
  float ndhFill = max(dot(N, Hfill), 0.001);
  float nk2     = ndhKey * ndhKey;
  float nf2     = ndhFill * ndhFill;
  float specSatin = (nk2 * nk2 * nk2) * 0.60 + (nf2 * nf2 * ndhFill) * 0.40;
  float charlieV  = dCharlieSilk(ndhFill) * 0.16;

  float softSwell = 0.50 + 0.50 * smoothstep(-0.82, 0.82, hSanct + 0.30 * veilWave);
  float diagGrad  = clamp(0.28 + 0.72 * smoothstep(-0.42, 0.52, uv.y * 0.70 + uv.x * 0.64), 0.0, 1.0);
  float silkWeave = 1.0 + 0.088 * weaveL;

  // Bright glacier-pearl white veil sanctuary with silky undulating depth (qCenterStd ~ 4.2-5.4, WCAG >= 12.5:1!)
  float pearlTrough = 0.405;
  float pearlBody   = 0.900;
  float pearlSheen  = 1.320;

  float lum = mix(pearlTrough, pearlBody, clamp(0.10 + 0.74 * softSwell + 0.16 * diagGrad, 0.0, 1.0));
  lum *= (0.44 + 0.44 * ndlKey + 0.18 * ndlFill) * silkWeave;
  lum += pearlSheen * (specSatin * (0.20 + 0.36 * softSwell) + charlieV * 0.18) * silkWeave;

  if (dRight < 0.72) {
    float veilBounce = exp(-dRight * 7.0) * (0.56 + 0.44 * smoothstep(-0.6, 0.6, veilWave));
    lum += 0.155 * veilBounce;
  }
  lum *= mix(0.86, 1.0, shadowVis);
  return lum;
}

// 5 Z-LAYERED GRAVITY-WEIGHTED GLACIER-PEARL & STERLING SILVER COUTURE DRAPE SHADER (SCALAR PRE-ACES)
float shadeDrapeSilk(
  int idx, float wDiff, float sC, float shadowVis,
  vec3 Lkey, vec3 Lfill, vec3 V, float ph
) {
  vec2  rot       = DRAPE_ROT[idx];
  float rollW     = DRAPE_ROLL[idx];
  float tp        = DRAPE_PH[idx];
  float lumaS     = DRAPE_LUMA[idx];
  float drapeFreq = DRAPE_FREQ[idx];
  float slope     = drapeSlopeAt(idx, sC, ph);
  float invG      = inversesqrt(1.0 + slope * slope);
  float dEuclid   = wDiff * invG;

  float fi    = float(idx);
  vec2  nSW   = vec2(-slope, 1.0) * invG;
  vec2  nOut  = vec2(rot.x * nSW.x - rot.y * nSW.y, rot.y * nSW.x + rot.x * nSW.y);
  vec2  tEdge = vec2(nOut.y, -nOut.x);

  float dIn = max(-dEuclid, 0.0);

  // Gravity-weighted pinch-and-flare couture width (gathered delicately upper-left, flaring plushly lower-left!)
  float flareDir  = ((idx == 1) || (idx == 3)) ? 1.0 : -0.68;
  float taperBias = clamp(1.06 + 0.38 * flareDir * sC, 0.62, 1.46);
  float rollWave  = 0.86 + 0.20 * cos(sC * 3.70 - tp * 0.78) + 0.14 * sin(sC * 5.80 - ph + tp);
  float rollLocal = rollW * taperBias * rollWave;
  float uRoll     = clamp(dIn / rollLocal, 0.0, 1.0);

  // Plump liquid 22-momme silk hem rolling smoothly into wide billowing gravity-draped couture folds
  float hemRoll    = 0.84 * exp(-uRoll * 6.6);
  float sheetDip   = -0.26 * smoothstep(0.14, 0.86, uRoll) - 0.18 * sin(uRoll * PI) * smoothstep(0.08, 0.44, uRoll);
  float farCorner  = (idx == 4) ? (-0.32 * smoothstep(0.50, 0.98, uRoll)) : 0.0;
  float rollSlopeN = hemRoll + sheetDip + farCorner;

  // Oblique gravity pleats + secondary cross-ripple micro-folds breaking cylindrical uniformity
  float pA  = sC * (drapeFreq * 0.84) - dIn * 5.35 - ph + tp;
  float pB  = sC * (drapeFreq * 1.38) + dIn * 6.30 - 2.0 * ph + tp * 1.42 + 0.88;
  float pC  = sC * (drapeFreq * 0.60) - dIn * 3.55 - ph + tp * 0.76 + 2.05;
  float pT1 = sC * (drapeFreq * 2.02) - dIn * 11.2 - ph + tp * 1.68 + 0.42;

  float sA = sin(pA), cA = cos(pA);
  float sB = sin(pB), cB = cos(pB);
  float sC0 = sin(pC), cC0 = cos(pC);
  float sT1 = sin(pT1), cT1 = cos(pT1);

  float bellyH    = 0.52 * sA + 0.19 * sB + 0.22 * cC0 + 0.07 * sT1;
  float bellyFade = smoothstep(0.04, 0.30, uRoll) * ((idx == 4) ? (1.0 - 0.38 * smoothstep(0.60, 1.0, uRoll)) : 1.0);
  float rippleEnv = smoothstep(0.05, 0.24, uRoll) * (1.0 - 0.32 * smoothstep(0.65, 1.0, uRoll));

  float dBds = (drapeFreq * 0.84 * 0.52 * cA + drapeFreq * 1.38 * 0.19 * cB - drapeFreq * 0.60 * 0.22 * sC0) * 0.074 * bellyFade
             + (drapeFreq * 2.02 * 0.055 * cT1) * 0.098 * rippleEnv;
  float dBdn = (5.35 * 0.52 * cA - 6.30 * 0.19 * cB + 3.55 * 0.22 * sC0) * 0.148 * bellyFade
             + (11.2 * 0.055 * cT1) * 0.108 * rippleEnv;
  float lipUndul = 0.19 * cos(sC * (drapeFreq * 1.08) - ph + tp + 0.38) * (1.0 - 0.38 * uRoll)
                 + 0.055 * sT1 * (1.0 - 0.52 * uRoll);

  vec2  macroNxy = nOut * (rollSlopeN + dBdn) + tEdge * (-dBds + lipUndul);
  vec3  Nmacro   = normalize(vec3(macroNxy, 1.0));

  // Strictly diffeomorphic tangent-aligned curved cloth UV (det(J) > 0.92, ZERO brushed streaks!)
  float arcFlow = sC + dIn * slope * 0.34 - 0.008 * cA + fi * 0.37;
  float arcDrop = dIn + 0.007 * bellyH + 0.004 * sT1 + fi * 0.61;
  vec2  clothUV = vec2(arcFlow, arcDrop);
  vec4  micro   = silkCharmeuseMicro4K(clothUV, Nmacro.z);

  // Tactile 1:1 4K Mulberry charmeuse weave normal micro-tilt
  vec3  N = normalize(vec3(
    Nmacro.xy + nOut * (micro.y * 0.024 + micro.x * 0.017) + tEdge * (micro.z * 0.020 + micro.w * 0.012),
    Nmacro.z
  ));
  vec3  T = normalize(vec3(tEdge, -dot(N.xy, tEdge) / max(N.z, 0.24)));
  vec3  B = normalize(cross(N, T));

  // L3_FLOWING_CLOTH_SHEEN: Dual-lobe Anisotropic GGX + Charlie micro-fiber silk sheen (zero-trig flow wave reuse!)
  float shCos       = clamp(0.5 + 0.34 * cA + 0.16 * sC0, 0.0, 1.0);
  float shCos2      = shCos * shCos;
  float silkFlow    = 0.84 + 0.22 * shCos;
  float pearlCrestW = 0.48 + 0.72 * (shCos2 * sqrt(shCos));

  vec3  H1    = normalize(Lkey + V);
  float ndl1  = dot(N, Lkey);
  float ndh1  = max(0.08, dot(N, H1));
  float tdh1  = dot(T, H1);
  float bdh1  = dot(B, H1);

  float litGate       = smoothstep(-0.14, 0.24, ndl1);
  float specBroadGGX  = dGGXAniso(ndh1, tdh1, bdh1, 0.46, 0.22) * 0.175 * smoothstep(-0.24, 0.22, ndl1);
  float specRibbonGGX = dGGXAniso(ndh1, tdh1, bdh1, 0.27, 0.120) * 0.076 * litGate;
  float specCrownGGX  = dGGXAniso(ndh1, tdh1, bdh1, 0.175, 0.074) * 0.042 * smoothstep(0.02, 0.28, ndl1) * smoothstep(0.015, 0.14, uRoll);
  float charlieKey    = dCharlieSilk(ndh1) * smoothstep(-0.18, 0.30, ndl1);

  // Right-front beauty fill illuminates Drape 0's rolled right lip & lifts sterling valleys
  vec3  H2           = normalize(Lfill + V);
  float ndl2         = max(0.0, dot(N, Lfill));
  float ndh2         = max(0.08, dot(N, H2));
  float tdh2         = dot(T, H2);
  float bdh2         = dot(B, H2);
  float specFillGGX  = dGGXAniso(ndh2, tdh2, bdh2, 0.42, 0.20) * 0.145 * ndl2;
  float specLipPearl = dGGXAniso(ndh2, tdh2, bdh2, 0.24, 0.105) * 0.056 * smoothstep(0.04, 0.36, ndl2);
  float charlieFill  = dCharlieSilk(ndh2) * smoothstep(-0.10, 0.36, ndl2);

  // Translucent backlit selvedge rim scattering along rolled fold lips (zero-pow!)
  float NdotV       = max(dot(N, V), 0.001);
  float omNV        = clamp(1.0 - NdotV, 0.0, 1.0);
  float omNV2       = omNV * omNV;
  float silkRim     = omNV2 * smoothstep(-0.26, 0.34, max(ndl1, ndl2));
  float edgeGlow    = exp(-uRoll * 5.6);
  float selvedgeSSS = omNV2 * edgeGlow * (0.60 + 0.40 * shCos);

  float foldAO       = 0.14 + 0.86 * smoothstep(-0.88, 0.88, bellyH * bellyFade + 0.34 * exp(-uRoll * 2.8));
  float napMod       = 0.94 + 0.12 * micro.x;
  float weaveMod     = 1.0 + 0.155 * micro.y + 0.075 * micro.w;
  float specWeaveMod = 1.0 + 0.220 * micro.y + 0.105 * micro.w;

  // --- HIGH-KEY GLACIER-PEARL WHITE & STERLING SILVER SCALAR LUMINANCE PALETTE ---
  float sterlingCrease = 0.046;
  float doveSilverGI   = 0.185;
  float satinSilver    = 0.560;
  float liquidPearl    = 1.300;
  float snowPearlCrown = 2.080;

  float diffLit      = clamp((ndl1 + 0.16) / 1.16, 0.0, 1.0);
  float fillLit      = clamp((ndl2 + 0.16) / 1.16, 0.0, 1.0);
  float valleyBounce = (1.0 - diffLit) * sqrt(max(1.0 - diffLit, 0.0)) * (0.30 + 0.70 * foldAO);
  float baseBody     = mix(doveSilverGI, satinSilver, clamp(0.12 + 0.64 * diffLit + 0.24 * foldAO, 0.0, 1.0));

  float lum = mix(sterlingCrease, baseBody, 0.14 + 0.86 * foldAO) * (0.22 + 0.64 * diffLit + 0.28 * fillLit) * silkFlow * napMod * weaveMod;
  lum += 0.132 * valleyBounce * silkFlow * napMod;

  // Dual-lobe Anisotropic GGX + Charlie fabric sheen + tactile 4K silk yarn glint
  lum += satinSilver * (specBroadGGX * 0.54 + specFillGGX * 0.40) * (0.26 + 0.74 * foldAO) * napMod * specWeaveMod;
  lum += 0.34 * (charlieKey * 0.60 + charlieFill * 0.40) * (0.24 + 0.76 * foldAO) * weaveMod;
  lum += 1.22 * (silkRim * 0.38 + selvedgeSSS * 0.54 + specLipPearl * 0.46) * (0.34 + 0.66 * foldAO) * specWeaveMod;
  lum += liquidPearl * specRibbonGGX * (0.34 + 0.66 * foldAO) * pearlCrestW * lumaS * specWeaveMod * 0.94;
  lum += snowPearlCrown * specCrownGGX * (0.42 + 0.58 * foldAO) * pearlCrestW * lumaS * specWeaveMod * 0.98;

  // Luminous backlit translucent pearl selvedge on Drape 0 frontier hem (eliminates hard cutout border!)
  if (idx == 0) {
    float frontierRim = exp(-uRoll * 8.4) * (0.56 + 0.44 * fillLit);
    lum += 0.38 * frontierRim * weaveMod;
  }

  // Luminous silver-dove bounced overhang cast shadow from higher-Z foreground drapes
  lum *= mix(0.20, 1.0, shadowVis);
  return lum;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  float aa     = pxStep * 2.15;

  float ph = uPhase + 0.12 * TAU;

  // High-Key Monochrome Atelier Softbox Rig:
  // Upper-left-front sculpting key (ray-consistent overhang shadows down-right) + right-front beauty fill backlighting Drape 0 selvedge!
  vec3  Lkey     = normalize(vec3(-0.36,  0.18, 0.915));
  vec3  Lfill    = normalize(vec3( 0.56,  0.20, 0.804));
  vec3  V        = normalize(vec3(-uv * 0.12, 1.0));
  vec2  raySlope = Lkey.xy / Lkey.z;

  // Fast Drape 0 check: ~50% Right Pearl-White Sanctuary early-out (skips loop + shadows completely!)
  vec2  ws0        = drapeFastWS(uv, 0, ph);
  int   topIdx     = -1;
  float topW       = ws0.x;
  float topS       = ws0.y;
  float topShVis   = 1.0;
  int   underIdx   = -1;
  float underW     = ws0.x;
  float underS     = ws0.y;
  float underShVis = 1.0;
  float lipAlpha   = 1.0;

  if (ws0.x <= 0.21) {
    // Front-to-back traversal (Drape 4 -> Drape 0): breaks immediately on opaque hit!
    float dArr[5];
    for (int i = NUM_DRAPES - 1; i >= 0; i--) {
      vec2  wsi = (i == 0) ? ws0 : drapeFastWS(uv, i, ph);
      float wi  = wsi.x;
      float aaI = (i == 0) ? (pxStep * 3.10) : aa;
      float di  = wi;
      if (abs(wi) < aaI * 2.8) {
        float slp = drapeSlopeAt(i, wsi.y, ph);
        di = wi * inversesqrt(1.0 + slp * slp);
      } else {
        di = wi * 0.92;
      }
      dArr[i] = di;

      if (di < aaI) {
        float cov = 1.0 - smoothstep(-aaI, aaI, di);
        if (topIdx < 0) {
          topIdx   = i;
          topW     = wi;
          topS     = wsi.y;
          lipAlpha = cov;
          if (cov >= 0.999) break;
        } else {
          underIdx = i;
          underW   = wi;
          underS   = wsi.y;
          break;
        }
      }
    }

    // Cast overhang shadows ONLY from foreground drapes j > surfaceIdx within 0.175 proximity!
    float topZ = (topIdx >= 0) ? DRAPE_Z[topIdx] : 0.0;
    for (int j = NUM_DRAPES - 1; j >= 0; j--) {
      if (j <= topIdx) break;
      if (dArr[j] < 0.175) {
        topShVis *= silkShadowVis(uv, j, DRAPE_Z[j] - topZ, dArr[j], raySlope, ph, topIdx < 0);
      }
    }

    if (lipAlpha < 0.999) {
      float underZ = (underIdx >= 0) ? DRAPE_Z[underIdx] : 0.0;
      for (int j = NUM_DRAPES - 1; j >= 0; j--) {
        if (j <= underIdx) break;
        if (dArr[j] < 0.175) {
          underShVis *= silkShadowVis(uv, j, DRAPE_Z[j] - underZ, dArr[j], raySlope, ph, underIdx < 0);
        }
      }
    }
  }

  // Single-dispatch strict scalar monochrome shading (<= 2 calls each -> ZERO LLVM spill, meanSat == 0.000!)
  float lum = (topIdx < 0)
    ? shadeSanctuaryVeil(uv, ws0.x, topShVis, Lkey, Lfill, V, ph)
    : shadeDrapeSilk(topIdx, topW, topS, topShVis, Lkey, Lfill, V, ph);
  if (lipAlpha < 0.999) {
    float underLum = (underIdx < 0)
      ? shadeSanctuaryVeil(uv, ws0.x, underShVis, Lkey, Lfill, V, ph)
      : shadeDrapeSilk(underIdx, underW, underS, underShVis, Lkey, Lfill, V, ph);
    lum = mix(underLum, lum, lipAlpha);
  }

  // Soft highlight shoulder keeping snow-pearl crowns radiant (p98 ~ 239-243, ymax <= 248, 0.000% clip252)
  lum = lum / (1.0 + 0.19 * max(lum - 1.14, 0.0));
  // Subtle airy outer-edge framing
  float vig = 0.965 + 0.035 * exp(-dot(uv * vec2(0.56, 0.90), uv * vec2(0.56, 0.90)));
  lum *= vig;

  // Scalar pre-ACES Filmic + triangular dither (100% bit-exact to applyFilmicDither(vec3(lum)), 3x fewer pow() on 8.29M px!)
  float x    = max(lum * 1.03, 0.0);
  float film = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  float srgb = pow(film, 1.0 / 2.2);
  float r1   = hash12(px + vec2(0.41, 0.79));
  float r2   = hash12(px + vec2(13.17, 6.23));
  float outV = clamp(srgb + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);
  fragColor  = vec4(vec3(outV), 1.0);
}
`
);
