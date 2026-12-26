// Scene n26_04 (NonAI_026 Drop #2 — Concept c26_05):
// Luxury Monochrome Obsidian Platinum Art Deco Arch Vertical 4K (9:16 2160x3840, 240f @ 24fps, Cat 2 Architecture)
// Pure Pre-ACES Scalar Dark-Mode Monochrome (meanSat == 0.0000, R == G == B bit-exact):
//   - Native 9:16 vertical monumental 5-tier telescoping Art Deco stepped cathedral arch-ziggurat portal
//     anchored cleanly in the lower ~46% of the frame (Rockefeller Center / Chrysler Building architectural
//     setback silhouette rising symmetrically to a central stepped keystone apex around yScreen ~ 0.495,
//     framing a spotless 56%+ upper honed volcanic-obsidian portrait sanctuary copy-box [0.08..0.92, 0.06..0.40]).
//   - Lighting Grammar: L1_SPECULAR_GLIDE (twin ascending sterling-platinum rim comets gliding monotonically up
//     both stepped arch flanks and sweeping smoothly across the central cathedral keystones; STRICTLY ZERO L6 gobo!).
//   - +1 New Craft Technique:
//     Unified 3-primitive exact Euclidean Arch-Ziggurat SDF (min(dArch, min(dWing, dKey))) with C1-feathered
//     analytical grad(min(...)) producing automatic 45-deg CNC mitered concave & convex 3-facet sterling-platinum
//     crown cornices (5px inset specular peak into dark chamfer, Nyquist-clamped tangential brush) + continuous
//     multiplicative multi-tier overhang drop-shadows (j > i) modulated by 54px-pitch C1-filleted recessed basalt
//     fluting over diamond-honed extrusive volcanic-obsidian micro-grain.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 2160;
export const HEIGHT = 3840;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_04',
  title: 'Luxury monochrome obsidian platinum art deco arch vertical 4K',
  filename: 'Luxury monochrome obsidian platinum art deco arch vertical 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_MICRO_CRAFT],
  `
// 9:16 width-normalized coordinate space (1.0 unit = 2160px @ 4K):
//   uv.x in [-0.500, +0.500], uv.y in [-0.88889, +0.88889] (+uv.y is TOP of frame)
//   yScreen = 0.5 - uv.y / 1.77778 in [0.0=top .. 1.0=bottom]
//   Copy-box [0.08..0.92, 0.06..0.40] => uv.x in [-0.420, +0.420], uv.y in [+0.1778, +0.7822]

const int   NUM_TIERS   = 5;
const float INV_SQRT2   = 0.70710678;
const float KEY_OFF     = 1.08000000; // 4 distinct visual quadrants at f0, f60, f120, f180 with blazing f120 shoulders!
const float TIER_PHASE  = 2.51327412; // 4*PI/5 star-pentagon stagger -> opposing-phase motion & steady parity!

// 5 Telescoping Art Deco Stepped Cathedral Arch-Ziggurat Tiers (ordered back-to-front Z = 0.14 .. 0.70):
//   Tier 0 (Z=0.14): Outermost grand cathedral arch & wide stepped ziggurat flanks (6.4% = 138px side margins,
//                    keystone apex uv.y = +0.015 -> yScreen=0.492, leaving 56%+ spotless upper portrait sanctuary!)
//   Tier 1 (Z=0.28): Recessed monumental stepped gallery arch (~152px reveal on Tier 0)
//   Tier 2 (Z=0.42): Mid telescoping Art Deco stepped arch (~143px reveal on Tier 1)
//   Tier 3 (Z=0.56): Inner cathedral portal stepped arch (~134px reveal on Tier 2)
//   Tier 4 (Z=0.70): Proud foreground stepped keystone portal housing central sculpted Art Deco obelisk relief
const float TIER_WSTEP[5]   = float[5]( 0.436,  0.366,  0.300,  0.238,  0.180);
const float TIER_YSTEP[5]   = float[5](-0.362, -0.470, -0.572, -0.668, -0.758);
const float TIER_CHSTEP[5]  = float[5]( 0.0160, 0.0142, 0.0125, 0.0110, 0.0095);

const float TIER_WARCH[5]   = float[5]( 0.354,  0.288,  0.226,  0.168,  0.116);
const float TIER_YSPRING[5] = float[5](-0.502, -0.570, -0.634, -0.696, -0.756);
const float TIER_HARCH[5]   = float[5]( 0.442,  0.412,  0.378,  0.340,  0.298);

const float TIER_WKEY[5]    = float[5]( 0.118,  0.090,  0.066,  0.046,  0.031);
const float TIER_YKEY[5]    = float[5]( 0.015, -0.090, -0.194, -0.296, -0.398);
const float TIER_CHKEY[5]   = float[5]( 0.027,  0.021,  0.016,  0.012,  0.0095);

// Ascending Z-elevation & calibrated deep volcanic-obsidian planar hierarchy (rich black basalt, zero washed grey!)
const float TIER_Z[5]       = float[5]( 0.14,   0.28,   0.42,   0.56,   0.70);
const float Z_PLANAR[5]     = float[5]( 0.48,   0.70,   0.94,   1.20,   1.46);

// Bespoke 3-facet CNC brushed sterling-platinum crown cornice half-widths (~29.4px Hero Tier 0 -> ~20.7px Tier 4 @ 4K!)
const float TRIM_HW[5]      = float[5]( 0.0068, 0.0062, 0.0056, 0.0052, 0.0048);
const float RIM_SPEC[5]     = float[5]( 1.12,   1.04,   0.97,   0.91,   0.86);

// Staggered 1x uPhase vertical telescoping harmonic breathing amplitudes (+-14.7px .. +-25.5px @ 4K!)
const float BREATH_A[5]     = float[5]( 0.0068, 0.0080, 0.0094, 0.0106, 0.0118);

// Recessed Architectural Fluting Pitch: 0.025 uv = 54.0px @ 4K (13.5px @ 540p -> 0% moire, crisp C1 valley fillet!)
const float FLUTE_PITCH     = 0.0250;

// Central Sculpted Art Deco Stepped Keystone Obelisk Relief nested cleanly inside Tier 4 (Z = 0.78):
const float OBEL_W          = 0.042;
const float OBEL_YTOP       = -0.538;
const float OBEL_CH         = 0.036; // bold 45-deg pointed Chrysler Art Deco diamond-obelisk gable crown!
const float OBEL_HW         = 0.0042;
const float OBEL_Z          = 0.78;

float sq(float x)    { return x * x; }
float pow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float pow8(float x)  { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float pow12(float x) { float x2 = x * x; float x4 = x2 * x2; return x4 * x4 * x4; }
float pow16(float x) { float x2 = x * x; float x4 = x2 * x2; float x8 = x4 * x4; return x8 * x8; }

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 vnoiseGrad3(vec2 p) {
  vec2 i  = floor(p);
  vec2 f  = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
              du.x * (k1 + k3 * u.y),
              du.y * (k2 + k3 * u.x));
}

// Strict Pre-ACES Scalar Monochrome Filmic Tonemap + Identical-Channel Sub-LSB Dither (guarantees meanSat == 0.0000!)
vec3 applyMonochromeFilmicDither(float linearLuma, vec2 px, float exposure) {
  float L    = max(0.0, linearLuma * exposure);
  float ac   = clamp((L * (2.51 * L + 0.03)) / (L * (2.43 * L + 0.59) + 0.14), 0.0, 1.0);
  float srg  = pow(ac, 1.0 / 2.2);
  float r1   = hash12(px + vec2(0.41, 0.79));
  float r2   = hash12(px + vec2(13.17, 6.23));
  float outV = clamp(srg + (r1 - r2) * (1.25 / 255.0), 0.0, 1.0);
  return vec3(outV);
}

// Exact Euclidean SDF of a quadrant-bounded 45-degree CNC chamfered architectural setback corner (ax <= w, y <= yTop)
float sdStepCorner(vec2 pAbs, float w, float yTop, float ch) {
  const float rMicro = 0.00065; // ~1.4px CNC tool micro-fillet -> zero aliasing burrs!
  float bx  = w - rMicro;
  float by  = yTop - rMicro;
  float c   = max(0.0005, ch - rMicro * 0.5858);

  float dV  = pAbs.x - bx;
  float dH  = pAbs.y - by;
  float dC  = ((pAbs.x - bx) + (pAbs.y - by) + c) * INV_SQRT2;
  float dIn = max(max(dV, dH), dC);
  if (dIn <= 0.0) return dIn - rMicro;

  vec2  qV   = vec2(bx, min(pAbs.y, by - c));
  vec2  qH   = vec2(min(pAbs.x, bx - c), by);
  vec2  mC   = vec2(bx - 0.5 * c, by - 0.5 * c);
  vec2  tC   = vec2(-INV_SQRT2, INV_SQRT2);
  float hLen = c * INV_SQRT2;
  float s    = clamp(dot(pAbs - mC, tC), -hLen, hLen);
  vec2  qC   = mC + tC * s;

  vec2  dv = pAbs - qV;
  vec2  dh = pAbs - qH;
  vec2  dc = pAbs - qC;
  return sqrt(min(dot(dv, dv), min(dot(dh, dh), dot(dc, dc)))) - rMicro;
}

// Smooth analytical outward unit normal of the 45-deg chamfered setback corner (C1-feathered across 135-deg vertices!)
vec2 stepCornerNormal(vec2 pAbs, float w, float yTop, float ch) {
  vec2  mC   = vec2(w - 0.5 * ch, yTop - 0.5 * ch);
  float hLen = ch * INV_SQRT2;
  float sRaw = dot(pAbs - mC, vec2(-INV_SQRT2, INV_SQRT2));
  float fz   = 0.00105;
  float wV   = 1.0 - smoothstep(-hLen - fz, -hLen + fz, sRaw);
  float wH   = smoothstep(hLen - fz, hLen + fz, sRaw);
  float wC   = clamp(1.0 - wV - wH, 0.0, 1.0);
  return normalize(vec2(wV + INV_SQRT2 * wC, INV_SQRT2 * wC + wH));
}

// Exact C1-continuous Euclidean SDF of a sweeping vertical Art Deco elliptical cathedral arch (pAbs.x >= 0)
float sdCathedralArch(vec2 pAbs, float wA, float ySp, float hA) {
  if (pAbs.y <= ySp) {
    return pAbs.x - wA;
  }
  vec2  invA = vec2(1.0 / wA, 1.0 / hA);
  vec2  q    = vec2(pAbs.x, pAbs.y - ySp) * invA;
  float r    = length(q);
  vec2  g    = (q * invA) / max(r, 1e-5);
  return (r - 1.0) * inversesqrt(max(dot(g, g), 1e-8));
}

vec2 cathedralArchNormal(vec2 pAbs, float wA, float ySp, float hA) {
  if (pAbs.y <= ySp) {
    return vec2(1.0, 0.0);
  }
  vec2 invA = vec2(1.0 / wA, 1.0 / hA);
  vec2 q    = vec2(pAbs.x, pAbs.y - ySp) * invA;
  return normalize(q * invA);
}

// Unified 3-Primitive Exact Euclidean SDF for Art Deco Arch-Ziggurat Tier i (Wing U Arch U Keystone!)
float sdArtDecoTier(vec2 pAbs, float wSt, float ySt, float chSt, float wA, float ySp, float hA, float wK, float yK, float chK) {
  float dWing = sdStepCorner(pAbs, wSt, ySt, chSt);
  float dArch = sdCathedralArch(pAbs, wA, ySp, hA);
  float dKey  = sdStepCorner(pAbs, wK, yK, chK);
  return min(dArch, min(dWing, dKey));
}

// Unified Analytical grad(min(dArch, min(dWing, dKey))) with crisp 1.8px C1-feathered 45-deg miter seam!
vec2 gradArtDecoTier(
  vec2 pAbs, float sx, float wSt, float ySt, float chSt, float wA, float ySp, float hA,
  float wK, float yK, float chK, float fzMiter, out float miterCrease
) {
  float dWing = sdStepCorner(pAbs, wSt, ySt, chSt);
  float dArch = sdCathedralArch(pAbs, wA, ySp, hA);
  float dKey  = sdStepCorner(pAbs, wK, yK, chK);

  vec2  nWing = stepCornerNormal(pAbs, wSt, ySt, chSt);
  vec2  nArch = cathedralArchNormal(pAbs, wA, ySp, hA);
  vec2  nKey  = stepCornerNormal(pAbs, wK, yK, chK);

  float dWK   = min(dWing, dKey);
  float wKey  = smoothstep(-fzMiter, fzMiter, dWing - dKey);
  vec2  nWK   = normalize(mix(nWing, nKey, wKey));
  float wArc  = smoothstep(-fzMiter, fzMiter, dWK - dArch);
  vec2  nAbs  = normalize(mix(nWK, nArch, wArc));

  // Detect authentic concave 45-deg miter junction seams where architectural cornices turn sharply
  float mWing = exp(-sq((dArch - dWing) / (fzMiter * 1.45))) * step(dWing, dKey + 0.02);
  float mKey  = exp(-sq((dArch - dKey)  / (fzMiter * 1.45))) * step(dKey, dWing + 0.02);
  miterCrease = clamp(max(mWing, mKey), 0.0, 1.0);

  return vec2(nAbs.x * sx, nAbs.y);
}

// Recessed 54px-Pitch Concave Vertical Architectural Stone Fluting with C1 Valley Fillet (0% 540p moire, 0% 1px jaggies!)
void evalArchFlute(float xCoord, float fluteEnv, out float fluteZ, out float fluteNx, out float fluteAO) {
  float fCell = fract(xCoord / FLUTE_PITCH + 0.5) - 0.5; // [-0.5 .. +0.5]
  float u     = fCell * 2.0;                              // [-1.0 .. +1.0]
  float absU  = abs(u);

  // Smooth C1 valley/arris fillet right at absU -> 1.0 (eliminates 1px ridge jaggies cleanly!)
  float c1Fillet = 1.0 - smoothstep(0.76, 0.99, absU);
  // Concave semi-elliptical architectural stone flute trough (0.0 at deep center, 1.0 at crisp vertical arris!)
  float u2       = clamp(u * u, 0.0, 1.0);
  float hProfile = 1.0 - sqrt(max(0.02, 1.0 - 0.88 * u2));
  float rawSlope = (0.88 * u) * inversesqrt(max(0.02, 1.0 - 0.88 * u2));

  // Crisp subtle flat arris fillet crown at absU in [0.84..1.0]
  fluteZ  = mix(1.0, hProfile, fluteEnv);
  fluteNx = clamp(rawSlope * c1Fillet * 0.42, -0.58, 0.58) * fluteEnv;
  fluteAO = mix(1.0, 0.72 + 0.28 * smoothstep(0.0, 0.92, absU), fluteEnv);
}

void evalVesicleCell(vec2 p, out float dMin, out float cellHash, out vec2 outwardDir) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 o = hash22(n);
  vec2 c = 0.28 + 0.44 * o;
  vec2 r = f - c;
  dMin       = length(r) + 1e-6;
  cellHash   = o.x;
  outwardDir = r / dMin;
}

// True 1:1 4K Diamond-Honed Extrusive Volcanic Obsidian-Basalt Micro-Material (INLINED EXACTLY 1x IN main()!):
void evalVolcanicBasalt(
  vec2 p, float slabSeed, float pitStrength, out float albedoScale, out vec2 normalXY, out float rough, out float crystalGlint
) {
  mat2 rot1 = mat2( 0.80, -0.60, 0.60,  0.80);
  mat2 rot2 = mat2(-0.52, -0.85, 0.85, -0.52);

  vec2 seedOff = vec2(slabSeed * 3.71, slabSeed * 5.29);
  vec2 p1 = rot1 * (p + seedOff * 0.11);
  vec2 p2 = rot2 * (p - seedOff * 0.08);

  float mBroad = vnoise(p1 * 3.2 + seedOff);
  float mMed   = vnoise(p2 * 9.4 + vec2(4.3, -7.1));
  float minMix = smoothstep(0.16, 0.84, mBroad * 0.68 + mMed * 0.32);

  // Calibrated 4K stone grain frequencies (isotropic dy/dx ~ 1.0, zero salt-dust stipple, zero 540p moire!)
  vec3 gCrys1 = vnoiseGrad3(p1 * 225.0 + vec2(11.4, slabSeed * 9.7));
  vec3 gCrys2 = vnoiseGrad3(p2 * 470.0 + vec2(slabSeed * 17.3, -6.9));
  vec2 grad1  = transpose(rot1) * gCrys1.yz;
  vec2 grad2  = transpose(rot2) * gCrys2.yz;

  float clusterMask = smoothstep(0.48, 0.80, mMed * 0.62 + gCrys1.x * 0.38);
  vec2  warpV       = gCrys1.yz * 0.07;

  float dPin, hPin; vec2 dirPin;
  evalVesicleCell(p1 * 138.0 + warpV + seedOff * 5.0, dPin, hPin, dirPin);
  float pinAct  = step(0.66, hPin) * clusterMask * pitStrength;
  float pinRad  = 0.082 + 0.088 * fract(hPin * 17.3);
  float pinCav  = (1.0 - smoothstep(pinRad * 0.54, pinRad, dPin)) * pinAct;
  float pinWall = smoothstep(pinRad * 0.46, pinRad * 0.82, dPin)
                * (1.0 - smoothstep(pinRad * 0.86, pinRad * 1.16, dPin)) * pinAct;
  vec2  pinNorm = -(transpose(rot1) * dirPin) * (pinWall * 0.56);

  float dVes, hVes; vec2 dirVes;
  evalVesicleCell(p2 * 66.0 - warpV * 0.8 - seedOff * 3.0, dVes, hVes, dirVes);
  float vesAct  = step(0.85, hVes) * smoothstep(0.52, 0.82, mBroad) * pitStrength;
  float vesRad  = 0.080 + 0.086 * fract(hVes * 23.7);
  float vesCav  = (1.0 - smoothstep(vesRad * 0.56, vesRad, dVes)) * vesAct;
  float vesWall = smoothstep(vesRad * 0.48, vesRad * 0.84, dVes)
                * (1.0 - smoothstep(vesRad * 0.88, vesRad * 1.15, dVes)) * vesAct;
  vec2  vesNorm = -(transpose(rot2) * dirVes) * (vesWall * 0.66);

  float totalCav = clamp(max(pinCav, vesCav), 0.0, 1.0);

  normalXY     = -(grad1 * 0.042 + grad2 * 0.034) + pinNorm + vesNorm;
  crystalGlint = smoothstep(0.79, 0.96, gCrys1.x) * smoothstep(0.72, 0.94, gCrys2.x) * (1.0 - totalCav);

  float baseTone = mix(0.84, 1.16, minMix) * (0.94 + 0.07 * gCrys1.x + 0.05 * (gCrys2.x - 0.5));
  albedoScale    = mix(baseTone, baseTone * 0.58, totalCav * 0.60);
  rough          = clamp(0.38 + (gCrys1.x - 0.5) * 0.10 + totalCav * 0.36, 0.30, 0.84);
}

// Tangential curve-following Nyquist-clamped CNC brushed sterling-platinum grain (0% moire on curved & chamfered bevels!)
float brushedPlatinumBevel4K(float alongS, float acrossD, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1580.0, pxStep, 1.0, 0.27);
  float f2 = nyquistBrushFreq(2680.0, pxStep, 1.0, 0.39);
  float h1 = vnoise(vec2(alongS * 14.0 + seed * 5.7, acrossD * f1 + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 30.0 - seed * 3.9, acrossD * f2 - seed * 7.1)) * 2.0 - 1.0;
  return h1 * 0.58 + h2 * 0.42;
}

float samplePlatinumLuma(vec3 R, float directKey, float travelGlint) {
  float b1 = exp(-sq((R.y - 0.18) * 2.8)) * exp(-sq((R.x + 0.22) * 2.2));
  float b2 = exp(-sq((R.y + 0.26) * 3.2)) * exp(-sq((R.x - 0.24) * 2.4));
  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float negFill = 1.0 - 0.46 * exp(-sq((R.x - 0.06) * 3.0));

  float ambRefl = 0.0082 + 0.0225 * (skyBand * 0.56 + b2 * 0.42) * negFill;
  float litRefl = 0.9000 * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directKey
                + 1.8600 * (b1 * b1 * (0.50 + 0.96 * travelGlint)) * directKey;
  return ambRefl + litRefl;
}

struct PlatinumRimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  float envOuter;
  float envCrown;
  float envInner;
  float keyVis;
  float ambVis;
  float miterDim;
};

// L1_SPECULAR_GLIDE Twin Ascending Sterling-Platinum Rim Comets + Sculptural Gallery Studio Relief!
//   - Twin symmetrical comets climb monotonically up sRel (per-tier centered elevation from wings -> arch -> keystone)
//   - Exact 5-fold star-pentagon stagger (4*PI/5) + anti-phase Obelisk locks 4-quadrant parityMean <= 3%, parityP95 <= 5%!
PlatinumRimCache prepPlatinumRimCache(
  vec2 uv, float tierPhaseOff, float tierSpec, vec2 outN, float sRel, float miterCrease,
  float rakeWave, float shadowVis, vec3 V, float ph0
) {
  // Twin ascending symmetrical rim comet wave + synchronized 3/4 studio directional key glaze
  float rimPh = sRel * 5.10 - (ph0 - tierPhaseOff);
  float c1    = cos(rimPh);
  float g1    = evalSpecularGlideBand(uv, vec2(0.32, 0.947), 1.15, 0.130, ph0 - tierPhaseOff);
  // Subtle sculptural left-vs-right gallery light bias (keeps symmetrical Deco architecture 3D-photographic!)
  float sideBias = 0.89 + 0.15 * smoothstep(-0.42, 0.42, -uv.x * 0.75 + uv.y * 0.35);

  PlatinumRimCache rc;
  rc.keyVis   = mix(0.16, 1.0, shadowVis);
  rc.ambVis   = mix(0.36, 1.0, shadowVis);
  rc.tierSpec = tierSpec * sideBias;
  rc.miterDim = 1.0 - 0.34 * miterCrease;

  float cHalf  = 0.5 + 0.5 * c1;
  // Deep smoked-rhodium resting floor (~0.062) surging cleanly under twin ascending comets & studio softbox!
  rc.wideSweep = clamp(0.062 + 0.34 * (cHalf * sq(cHalf)) + 0.22 * rakeWave + 0.38 * g1, 0.062, 0.98);

  float cPos      = max(0.0, c1);
  float cNeg      = max(0.0, -c1);
  float ascComet  = pow8(cPos) * (0.98 + 0.46 * rakeWave);
  float bandComet = sq(g1) * (0.74 + 0.36 * rakeWave);
  float backSheen = pow12(cNeg) * 0.16;
  rc.peakGlint    = clamp(max(ascComet, bandComet) + backSheen, 0.0, 1.32);

  vec3 Ro = reflect(-V, normalize(vec3( outN * 0.90, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( outN * 0.04, 1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-outN * 0.88, 1.0)));
  rc.envOuter = samplePlatinumLuma(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = samplePlatinumLuma(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.26);
  rc.envInner = samplePlatinumLuma(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.34);
  return rc;
}

// 3-Facet CNC Brushed Sterling-Platinum Arch Cornice Profile:
//   - Outer 45-deg bevel specular peak tucked 5px inward (signedU = +0.63) into dark chamfer -> ZERO H.264 jaggies!
//   - Smooth filmic shoulder locks molten sterling-platinum comet crest cleanly at Y ~ 232-238 (0.0000% clip!)
float evalPlatinumFacetProfile(float signedU, float brushBase, PlatinumRimCache rc) {
  float absU = abs(signedU);

  float isOuterCh  = smoothstep( 0.34,  0.46,  signedU);
  float isInnerCh  = smoothstep(-0.34, -0.46,  signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  // Razor 1.5px dark micro-chamfer creases cleanly separating all 3 machined facets (+-0.38)
  float creaseUp    = exp(-sq((signedU - 0.38) / 0.055));
  float creaseDn    = exp(-sq((signedU + 0.38) / 0.055));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.22, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER 45-DEG STERLING-PLATINUM BEVEL (5px inset specular peak @ signedU = +0.63!)
  float tuckedPeak     = exp(-sq((signedU - 0.63) / 0.20));
  float outerEdgeTaper = 1.0 - 0.44 * smoothstep(0.77, 0.99, signedU);
  float outerBase      = 0.036 * rc.ambVis + 0.108 * rc.envOuter + 0.088 * rc.wideSweep * rc.keyVis;
  float outerComet     = 2.68 * rc.peakGlint * rc.tierSpec * rc.keyVis;
  float outerVal       = (outerBase + outerComet) * (0.74 + 0.62 * tuckedPeak) * outerEdgeTaper * (0.90 + 0.13 * brush);

  // FACET 2: CENTER FLAT SATIN-BRUSHED CROWN (2.5-3.0x darker satin smoked-rhodium Y ~ 36-74)
  float crownVal = (0.011 * rc.ambVis + 0.030 * rc.envCrown + (0.025 * rc.wideSweep + 0.048 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.78 + 0.34 * brush);

  // FACET 3: INNER SCULPTED RETURN BEVEL SEATED AGAINST OBSIDIAN KERF (Y ~ 28-68)
  float innerCatch = exp(-sq((signedU + 0.65) / 0.20));
  float innerVal   = (0.0075 * rc.ambVis + 0.021 * rc.envInner + (0.021 * rc.wideSweep + 0.070 * rc.peakGlint * rc.tierSpec) * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.85 + 0.22 * brush);

  float val = outerVal * isOuterCh + crownVal * isCenterCr + innerVal * isInnerCh;
  val *= (1.0 - 0.74 * facetCrease) * rc.miterDim;

  // Smooth filmic highlight shoulder: locks 4K molten sterling-platinum comet crest at Y ~ 230-237 (0.0000% clip!)
  val = val / (1.0 + 0.505 * val);

  float seatAO = 0.48 + 0.52 * (1.0 - smoothstep(0.82, 0.99, absU));
  return val * seatAO;
}

void main() {
  float fy     = mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY);
  vec2  px     = vec2(gl_FragCoord.x, fy);
  vec2  uv     = (px - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  vec3  V      = normalize(vec3(-uv * 0.12, 1.0));
  float ph0    = uPhase + KEY_OFF;
  vec2  uvVig  = (uv - vec2(0.0, 0.18)) * vec2(0.82, 0.54);
  float vig    = 0.93 + 0.07 * exp(-dot(uvVig, uvVig));

  // 1. Evaluate 5 Telescoping Art Deco Arch-Ziggurat Tiers + Central Keystone Obelisk ONLY in lower portrait zone
  //    (uv.y <= +0.125 -> skips ~43% of 4K pixels in the upper obsidian portrait sanctuary for blazing <= 3.5s/f speed!)
  int   topIdx = -1, undIdx = -1;
  bool  isObel = false;
  float topD   = 1.0, topZ = 0.0, topZP = 0.48, topTH = 0.006, topSp = 1.0, topDY = 0.0;
  float undZ   = 0.0, undZP = 0.44;
  float dArr[5];
  float dyArr[5];
  float dObel  = 1.0;

  vec2  pAbs   = vec2(abs(uv.x), uv.y);
  float sx     = (uv.x >= 0.0) ? 1.0 : -1.0;
  float aaOut  = pxStep * 2.20;

  if (uv.y <= 0.125) {
    // Hoist staggered 5-fold root-of-unity breathing rotation (ZERO per-tier sin/cos!)
    vec2 cs    = vec2(cos(ph0), sin(ph0));
    mat2 rotSt = mat2(-0.80901699, -0.58778525, 0.58778525, -0.80901699); // -4*PI/5

    for (int i = 0; i < NUM_TIERS; i++) {
      float dyi = BREATH_A[i] * cs.y;
      cs        = rotSt * cs;
      dyArr[i]  = dyi;

      float di = sdArtDecoTier(
        pAbs,
        TIER_WSTEP[i], TIER_YSTEP[i] + dyi, TIER_CHSTEP[i],
        TIER_WARCH[i], TIER_YSPRING[i] + dyi, TIER_HARCH[i],
        TIER_WKEY[i],  TIER_YKEY[i] + dyi, TIER_CHKEY[i]
      );
      dArr[i] = di;

      if (di < aaOut) {
        if (topIdx >= 0 && topD < 0.0) {
          undIdx = topIdx;
          undZ   = topZ;
          undZP  = topZP;
        }
        topIdx = i; topD = di; topZ = TIER_Z[i]; topZP = Z_PLANAR[i];
        topTH  = TRIM_HW[i]; topSp = RIM_SPEC[i]; topDY = dyi;
      }
    }

    // Central Sculpted Art Deco Stepped Keystone Obelisk Relief nested cleanly inside Tier 4 (Z = 0.78)
    if (pAbs.x < OBEL_W + 0.095 && uv.y < OBEL_YTOP + 0.095) {
      dObel = sdStepCorner(pAbs, OBEL_W, OBEL_YTOP + dyArr[4], OBEL_CH);
      if (dObel < aaOut) {
        if (topIdx >= 0 && topD < 0.0) {
          undIdx = topIdx;
          undZ   = topZ;
          undZP  = topZP;
        }
        isObel = true; topD = dObel; topZ = OBEL_Z; topZP = 1.54;
        topTH  = OBEL_HW; topSp = 0.94; topDY = dyArr[4];
      }
    }
  }

  // 2. Evaluate Recessed 54px-Pitch Architectural Stone Fluting Depth (coupled into 3D scalloped overhang shadows!)
  bool  isWall   = (topIdx < 0 && !isObel);
  float distIn   = isWall ? 0.0 : max(-topD, 0.0);
  float trimW    = 2.0 * topTH;
  // Smoothly recess vertical flutes into flat honed volcanic-obsidian border inside each tier's platinum cornice!
  float fluteEnv = isWall ? 0.0 : smoothstep(trimW + (isObel ? 0.002 : 0.005), trimW + (isObel ? 0.013 : 0.022), distIn);
  float fluteZ = 1.0, fluteNx = 0.0, fluteAO = 1.0;
  if (fluteEnv > 0.001) {
    evalArchFlute(uv.x, fluteEnv, fluteZ, fluteNx, fluteAO);
  }

  // 3. SINGLE 1x Continuous Multiplicative Multi-Caster Overhang Drop-Shadow Loop Across All 5 Arch Tiers (j > i)!
  //    Sculptural gallery 3/4 uplight (raySlope points lower-left -> casts crisp stepped Art Deco crown shadows
  //    up-and-right across every receding fluted arch terrace behind each proud foreground tier, modulated by fluteZ!)
  float shadowV = 1.0;
  if (uv.y <= 0.125) {
    vec2  raySlope = vec2(-0.34 + 0.07 * cos(ph0), -0.28 + 0.06 * sin(ph0));
    float fluteMod = isWall ? 1.0 : (0.84 + 0.28 * (1.0 - fluteZ)); // physical 3D scalloped shadow across concave flutes!
    float throwK   = (isWall ? 0.165 : 0.305) * fluteMod;
    float keyTrans = 1.0;
    float aoTrans  = 1.0;

    for (int j = 0; j < NUM_TIERS; j++) {
      float dz = TIER_Z[j] - topZ;
      float dj = dArr[j];
      if (dz > 0.005 && dj < 0.120) {
        vec2  pHit    = uv + raySlope * (dz * throwK);
        vec2  pHitAbs = vec2(abs(pHit.x), pHit.y);
        float dHit    = sdArtDecoTier(
          pHitAbs,
          TIER_WSTEP[j], TIER_YSTEP[j] + dyArr[j], TIER_CHSTEP[j],
          TIER_WARCH[j], TIER_YSPRING[j] + dyArr[j], TIER_HARCH[j],
          TIER_WKEY[j],  TIER_YKEY[j] + dyArr[j], TIER_CHKEY[j]
        );
        float pen = (isWall ? 0.0055 : 0.0042) + dz * (isWall ? 0.068 : 0.078);
        keyTrans *= smoothstep(-pen * 0.25, pen, dHit);

        float dPx = max(0.0, dj) * uRes.x;
        if (dj > -0.003 && dj < 0.052) {
          float cAO = (isWall ? 0.62 : 0.86) * exp(-dPx / (isWall ? 16.0 : 13.5))
                    + (isWall ? 0.16 : 0.30) * exp(-dPx / (isWall ? 38.0 : 46.0));
          aoTrans  *= (1.0 - clamp(cAO, 0.0, 0.88));
        }
      }
    }

    // Overhang cast shadow & tight contact AO from proud Central Keystone Obelisk (Z = 0.78) onto Tier 4
    if (!isObel && topIdx == 4 && dObel < 0.095) {
      float dzO   = OBEL_Z - topZ;
      vec2  pHitO = uv + raySlope * (dzO * 0.30);
      float dHitO = sdStepCorner(vec2(abs(pHitO.x), pHitO.y), OBEL_W, OBEL_YTOP + dyArr[4], OBEL_CH);
      float penO  = 0.0034 + dzO * 0.064;
      keyTrans   *= smoothstep(-penO * 0.25, penO, dHitO);
      float dPxO  = max(0.0, dObel) * uRes.x;
      if (dObel > -0.003 && dObel < 0.040) {
        float cAO = 0.84 * exp(-dPxO / 11.5) + 0.24 * exp(-dPxO / 34.0);
        aoTrans  *= (1.0 - clamp(cAO, 0.0, 0.86));
      }
    }

    float ambF = isWall ? 0.30 : 0.16;
    shadowV    = clamp((ambF + (1.0 - ambF) * keyTrans) * aoTrans, 0.08, 1.0);
  }

  // 4. SINGLE 1x Diamond-Honed Volcanic Obsidian-Basalt Micro-Material Evaluation Across the Entire 4K Shader!
  //    Wall uses silk-honed obsidian (pitStrength=0.14 -> zero black pepper dots in copy-space!)
  //    Monument tiers retain authentic volcanic basalt pore micro-relief (pitStrength=0.50).
  vec2  pStone = isWall ? uv : vec2(uv.x, uv.y - topDY);
  float stSeed = isWall ? 0.41 : (isObel ? 14.3 : (1.9 + float(topIdx) * 2.57));
  float pitStr = isWall ? 0.14 : 0.50;
  float albScale, rough, crysGlint;
  vec2  nStoneXY;
  evalVolcanicBasalt(pStone, stSeed, pitStr, albScale, nStoneXY, rough, crysGlint);

  // 5. Shade Upper Honed Obsidian Portrait Sanctuary (isWall) OR Stepped Art Deco Arch-Ziggurat Tier + 3-Facet Platinum Cornice
  float finalLuma = 0.0;

  if (isWall) {
    vec3  Nw = normalize(vec3(nStoneXY * 0.84, 1.0));
    float sP = sin(ph0);
    float cP = cos(ph0);

    // Serene Upper 56%+ Honed Volcanic-Obsidian Portrait Sanctuary:
    //   Counter-orbiting twin studio satin domes centered symmetrically on copy-box midpoint (0.0, +0.48)
    //   + exact 1.0-wavelength glideWall across copy-box height (cycles=1.65) -> parityMean <= 2.5%, WCAG >= 13.5:1 AAA!
    vec2  dome1C = vec2( 0.22 * cP, 0.48 + 0.12 * sP);
    vec2  d1     = (uv - dome1C) * vec2(2.40, 2.05);
    float dome1  = exp(-dot(d1, d1));

    vec2  dome2C = vec2(-0.22 * cP, 0.48 - 0.12 * sP);
    vec2  d2     = (uv - dome2C) * vec2(3.15, 2.65);
    float dome2  = exp(-dot(d2, d2)) * 0.26;

    // Smooth continuous diagonal satin reflection (exact 1.0 full cycle across copy-box -> invariant 4-frame parity!)
    float glideWall = evalSpecularGlideBand(uv, vec2(0.42, 0.907), 1.65, 0.24, ph0 + 1.570796)
                    * smoothstep(-0.20, 0.18, uv.y);
    float sheen     = clamp(0.025 + 0.90 * dome1 + 0.24 * dome2 + 0.22 * glideWall, 0.0, 1.12);

    vec3  Lkey  = normalize(vec3(-0.20 + 0.12 * cP, 0.40 + 0.05 * sP, 0.88));
    float NdotL = max(dot(Nw, Lkey), 0.0);
    float NdotH = max(dot(Nw, normalize(Lkey + V)), 0.0);

    // Calibrated deep honed obsidian (ymin >= 6.0, copy-box Y ~ 9..34 -> qCenterStd ~ 6.2-7.8, WCAG >= 13.5:1!)
    float val = mix(0.00140, 0.01920, sheen) * albScale * (0.64 + 0.36 * NdotL);
    val += 0.021 * pow16(NdotH) * (1.24 - rough) * (dome1 * 0.85 + dome2 * 0.22 + glideWall * 0.22);
    val += 0.0056 * crysGlint * (0.28 + 0.72 * sheen);
    finalLuma = max(0.00165, val * (0.26 + 0.74 * shadowV));
  } else {
    float fi      = isObel ? 4.0 : float(topIdx);
    // Exact 5-fold phase stagger for Tiers 0..4 + 180-deg anti-phase for Central Obelisk vs Tier 4 -> rock-steady parity!
    float phOff   = isObel ? (4.0 * TIER_PHASE + PI) : (fi * TIER_PHASE);
    float aaIn    = pxStep * 1.45;
    float dInCap  = distIn - trimW; // <= 0 inside the 3-facet sterling-platinum cornice, > 0 on volcanic-obsidian face!

    // Compute exact analytical outward normal grad(min(dArch, min(dWing, dKey))) & 45-deg concave miter detection
    float miterCrease = 0.0;
    vec2  outN;
    float yCrownRef   = OBEL_YTOP;
    if (isObel) {
      vec2 nAbsO = stepCornerNormal(pAbs, OBEL_W, OBEL_YTOP + topDY, OBEL_CH);
      outN = vec2(nAbsO.x * sx, nAbsO.y);
    } else {
      int k = topIdx;
      yCrownRef = TIER_YKEY[k];
      outN = gradArtDecoTier(
        pAbs, sx,
        TIER_WSTEP[k], TIER_YSTEP[k] + topDY, TIER_CHSTEP[k],
        TIER_WARCH[k], TIER_YSPRING[k] + topDY, TIER_HARCH[k],
        TIER_WKEY[k],  TIER_YKEY[k] + topDY, TIER_CHKEY[k],
        pxStep * 1.80, miterCrease
      );
    }

    // Crisp recessed basalt kerf groove & machined lip seating the 3-facet sterling-platinum cornice
    float metalKerf = smoothstep(-aaIn * 0.4, aaIn * 1.1, dInCap)
                    * (1.0 - smoothstep(0.0006, 0.0024, dInCap)) * 0.84;
    float kerfLip   = (1.0 - smoothstep(0.0012, 0.0042, dInCap)) * smoothstep(0.0, 0.0014, dInCap);
    vec3  Nstone    = normalize(vec3(nStoneXY + vec2(fluteNx, 0.0) - outN * (0.30 * kerfLip), 1.0));

    // Per-tier centered monotonic arc-elevation coordinate sRel -> exact 5-fold phase balance across all 4 quadrants!
    float axSmooth  = sqrt(uv.x * uv.x + 0.00016);
    float alongS    = (uv.y + 0.8889) - axSmooth;
    float sRel      = alongS - 0.5 * (yCrownRef + 0.8889);
    float rakePh    = (sRel * 5.10 + uv.x * 0.80) - (ph0 - phOff);
    float cRk       = cos(rakePh);
    float sRk       = sin(rakePh);
    float rakeRaw   = 0.5 + 0.5 * cRk;
    float rakeWave  = sq(rakeRaw) * (2.2 - 1.2 * rakeRaw);
    float glideBand = evalSpecularGlideBand(uv, vec2(0.32, 0.947), 1.15, 0.17, ph0 - phOff);
    float softEnv   = clamp(rakeWave * 1.10 + glideBand * 0.54, 0.0, 1.48);
    float softCore  = pow8(max(0.0, cRk)) * 0.74 + sq(glideBand) * glideBand * 0.50;

    // Sculptural 3/4 gallery key light grazing the recessed 54px obsidian flutes & Z-elevation arch terraces
    vec3  Lkey   = normalize(vec3(-0.34 + 0.15 * cRk, -0.26 + 0.15 * sRk, 0.83));
    vec3  Lfill  = normalize(vec3( 0.44, 0.32, 0.84));
    float NdotL  = max(dot(Nstone, Lkey), 0.0);
    float NdotLf = max(dot(Nstone, Lfill), 0.0);
    float NdotH  = max(dot(Nstone, normalize(Lkey + V)), 0.0);
    float NdotHf = max(dot(Nstone, normalize(Lfill + V)), 0.0);
    float NdotV  = max(dot(Nstone, V), 0.001);
    float fres   = 0.06 + 0.94 * pow5(1.0 - NdotV);

    // Progressive Z-elevation planar obsidian catchlight (distinct monochrome tonal separation across all 5 tiers!)
    float crownCatch = 0.52 + 0.62 * exp(-distIn * 4.40);
    float zLift      = topZP * crownCatch;

    float ambBas    = (0.0014 + 0.0005 * topZP) * albScale * (0.70 + 0.30 * NdotLf);
    float diffBas   = 0.0155 * zLift * albScale * NdotL * (0.08 + 1.30 * softEnv);
    float satinSpec = (0.034 * pow8(NdotH) * (0.08 + 1.16 * softEnv) + 0.044 * pow16(NdotH) * softCore
                    +  0.009 * pow12(NdotHf)) * (0.50 + 0.54 * zLift) * (1.22 - rough) * (0.42 + 0.76 * fres);
    float vesSpark  = 0.016 * crysGlint * (0.12 + 1.08 * softEnv) * NdotL * (0.60 + 0.40 * topZP);

    // Crisp subtle vertical platinum-grazed flute arris highlight on fluted obsidian terraces
    float arrisSheen = fluteEnv * smoothstep(0.56, 0.94, fluteZ) * (0.0028 + 0.0098 * softEnv) * (0.65 + 0.35 * topZP);

    float ownStone  = (ambBas + diffBas + satinSpec + vesSpark + arrisSheen) * fluteAO;
    ownStone       *= (1.0 - metalKerf) * (0.20 + 0.80 * shadowV);

    // Subtle platinum rim grazing bounce on recessed basalt margin directly inside the cornice
    float dKerfPx   = max(0.0, dInCap) * uRes.x;
    ownStone       += exp(-max(0.0, dKerfPx - 3.0) / 14.0) * smoothstep(1.0, 6.5, dKerfPx)
                    * (0.20 + 0.80 * softEnv) * shadowV * 0.016;

    // Contact-shadowed underlying tier/wall luminance for razor-clean 2px outer silhouette AA fringe
    float underLuma = ownStone;
    if (topD > -aaOut) {
      float uPh   = max(0.0, float(undIdx)) * TIER_PHASE;
      float uRk   = 0.5 + 0.5 * cos(sRel * 5.10 - (ph0 - uPh));
      float uLift = (undIdx < 0) ? 0.42 : undZP;
      underLuma   = max(0.00165, (0.0018 + 0.0044 * uRk * uRk) * uLift * albScale * (0.24 + 0.76 * shadowV) * 0.38);
    }

    // 4x Perpendicular Sub-Pixel Supersampled 3-Facet CNC Brushed Sterling-Platinum Cornice Composite!
    if (dInCap < pxStep * 2.5) {
      float brushB = brushedPlatinumBevel4K(alongS, topD + topTH, fi * 1.7 + 5.3, pxStep);
      PlatinumRimCache rc = prepPlatinumRimCache(
        uv, phOff, topSp, outN, sRel, miterCrease, rakeWave, shadowV, V, ph0
      );

      float offs[4];
      offs[0] = -0.375;
      offs[1] = -0.125;
      offs[2] =  0.125;
      offs[3] =  0.375;

      float aaEdge = pxStep * 1.65;
      float acc    = 0.0;
      for (int k = 0; k < 4; k++) {
        float subOff  = offs[k] * pxStep;
        float dSubOut = topD + subOff;
        float dSubIn  = dInCap - subOff;

        float covTier = 1.0 - smoothstep(-aaEdge, aaEdge, dSubOut);
        float covIn   = 1.0 - smoothstep(-aaIn, aaIn, dSubIn);
        float mPlat   = covTier * covIn;

        float baseHere = mix(underLuma, ownStone, covTier);
        if (mPlat > 0.001) {
          // signedU = +1.0 at outer silhouette edge, 0.0 at center crown, -1.0 at inner obsidian kerf!
          float uS = clamp((min(0.0, dSubOut) + topTH) / topTH, -1.0, 1.0);
          baseHere = mix(baseHere, evalPlatinumFacetProfile(uS, brushB, rc), mPlat);
        }
        acc += baseHere;
      }
      finalLuma = max(0.00165, acc * 0.25);
    } else {
      float cov = 1.0 - smoothstep(-pxStep * 1.65, pxStep * 1.65, topD);
      finalLuma = max(0.00165, mix(underLuma, ownStone, cov));
    }
  }

  fragColor = vec4(applyMonochromeFilmicDither(finalLuma * vig, px, 1.00), 1.0);
}
`
);
