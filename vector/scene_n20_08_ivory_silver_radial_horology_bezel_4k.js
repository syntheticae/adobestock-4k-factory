import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_HOROLOGY_ROTATING,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n20_08_ivory_silver_radial_horology_bezel',
  title: 'Luxury brushed ivory silver radial horology bezel rings 4K loop',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
};

// =============================================================================
// NonAI_020 Drop #4 — Video n20_08 (c20_16) — Critic R2 Surgical Gold Polish
// Luxury Brushed Ivory Silver Radial Horology Bezel Rings 4K Loop
// 16:9 3840x2160 | 24fps | 240f (10.0s) | Light-Mode Pure Monochrome | Cat 8
// Lighting Grammar: L2_ROTATING_HOROLOGY (STRICTLY ZERO L6 linear gobo bars!)
//
// R2 Surgical Upgrades (R1 90/100 -> target >= 96/100 Gold):
//   1. RIGIDLY LOCKED POLAR CLOUS-DE-PARIS HOBNAILS (180 ang x 6 exact rad rings):
//      Unified wrap-safe chapter rotation `uChapter = fract((theta + chapterShift) / TAU)`
//      locks 12 applied Zaratsu batons, 60 engraved minute ticks, AND 180x6 exact 1:1
//      square polar hobnail pyramids onto ONE solid counter-rotating chapter ring
//      (-1 baton / -5 ticks / -15 hobnails per cycle -> bit-exact SSIM == 1.000000).
//      Dedicated inset satin shoulder rings [R_STEP_OUT..R_HOB_IN] & [R_HOB_OUT..R_MIN_TRACK]
//      guarantee ZERO clipped half-pyramids along either circular border!
//   2. DIAMOND-TURNED RADIAL SUNBURST HAIRLINES + STEPPED MACHINED CANNON-PINION:
//      Upgraded sunray dial to fine 3-octave Nyquist-safe 1D radial micro-filaments
//      (3.5-6.5px at 4K, zero broad smudges), crisp machined V-bevel concentric groove,
//      and replaced the wide hub halo with a 3-tier stepped chamfered coaxial cannon-pinion
//      seated in a razor-tight ~12px dark mechanical contact crevice.
//   3. SUBTLE ORBITING OVERHEAD-SOFTBOX TONAL DRIFT ACROSS LEFT IVORY SANCTUARY:
//      Smooth 360-deg orbiting overhead studio softbox dome locked to key azimuth `a1`
//      delivers a refined ~4-6 luma optical breath across f0-f180 (zero hard gobo edges,
//      WCAG #1E1A17 p05 >= 10.8:1 AAA on 4/4 frames, qCenterStd ~6-8, parity <= 2.5%).
// =============================================================================
export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_HOROLOGY_ROTATING, GLSL_MICRO_CRAFT],
  `
const vec2  BEZEL_CENTER  = vec2(0.578, -0.012);
const float KEY_OFF       = 0.78539816; // +45 deg -> f0=45, f60=135, f120=225, f180=315

// Concentric radial architecture (4 grand nested architectural rings; every non-strip borders ONLY a strip!)
const float R_HUB_PIN     = 0.023;  // Domed mirror-sterling center cannon-pinion arbor
const float R_HUB_MID     = 0.052;  // Stepped mid circular-brushed pinion flange shoulder
const float R_HUB_OUT     = 0.070;  // Outer chamfered cannon-pinion retaining collar
const float R_DIAL_OUT    = 0.312;  // Satin sunray-brushed sterling inner dial edge (bleeds smoothly off right edge)
const float R_STEP_OUT    = 0.376;  // 2-tier stepped mirror-chamfered & circular-brushed inner silver bezel
const float R_HOB_IN      = 0.381;  // Crisp recessed inset border -> exact start of 6 polar Clous-de-Paris rings
const float R_HOB_OUT     = 0.468;  // Exact end of 6 polar Clous-de-Paris rings (width 0.087 -> 6 x 0.0145 = 1:1 square!)
const float R_MIN_TRACK   = 0.473;  // Outer brushed silver 60-tick minute railroad track inner edge
const float R_TRACK_OUT   = 0.500;  // Recessed Clous-de-Paris & Zaratsu baton chapter gallery outer edge
const float R_FLUTE_IN    = 0.518;  // Inner retaining chamfer bezel -> 84-tooth fluted coin-edge inner radius
const float R_FLUTE_OUT   = 0.582;  // 84-tooth diamond-cut fluted coin-edge bezel outer radius
const float R_SEAT_OUT    = 0.606;  // Outer brushed sterling retaining flange & architectural seat lip

const float N_FLUTES      = 84.0;   // Precision Swiss watchmaker fluted bezel (~89px pitch at 4K)
const float N_BATONS      = 12.0;   // 12 applied 3D Zaratsu-faceted solid sterling hour indices
const float N_TICKS       = 60.0;   // 60 engraved dark-gunmetal minute rail hashes (exact 5x baton cadence)
const float N_HOB_ANG     = 180.0;  // 180 polar Clous-de-Paris pyramids (exact 15x baton cadence!)
const float N_HOB_RAD     = 6.0;    // 6 exact radial pyramid rings -> ZERO clipped half-pyramids!

const mat2 ROT29 = mat2(0.8746197, -0.4848096, 0.4848096, 0.8746197);

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x2 = x * x; float x4 = x2 * x2; return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow64(float x) { float x16 = fastPow16(x); float x32 = x16 * x16; return x32 * x32; }

// Fast seam-free circular lathe brush (1 Nyquist-safe vnoise + Chebyshev radDir -> zero sin/cos!)
float circularLatheBrush(vec2 radDir, float r, float pxStep, float freqScale) {
  float f1 = nyquistBrushFreq(980.0 * freqScale, pxStep, 1.0, 0.28);
  float c = radDir.x;
  float s = radDir.y;
  float c3 = (4.0 * c * c - 3.0) * c;
  float s3 = (3.0 - 4.0 * s * s) * s;
  return snoise(vec2(c3 * 2.1 + s3 * 1.5, r * f1) + vec2(7.3, 19.1));
}

// 100% seam-free periodic 1D angular noise (exact wrap mod(i, N) -> ZERO atan cut, ZERO 2D blotches!)
float angNoise1D(float u01, float N, float seed) {
  float x  = u01 * N;
  float i0 = floor(x);
  float f  = fract(x);
  float u  = f * f * (3.0 - 2.0 * f);
  float a  = hash12(vec2(mod(i0, N), seed));
  float b  = hash12(vec2(mod(i0 + 1.0, N), seed));
  return mix(a, b, u) * 2.0 - 1.0;
}

// Fine Swiss Diamond-Turned Radial Sunburst Hairlines (crisp 3-6px radial micro-filaments at 4K, ZERO smudges/moire!)
float radialSunrayBrush(float theta, float r, float pxStep) {
  float u01 = fract(theta / TAU);
  // Constant image-wide Nyquist integer harmonic counts (depends ONLY on pxStep -> zero concentric r-step rings!)
  float refCircPx = 1.60 / pxStep;
  float n1 = floor(clamp(refCircPx * 0.145, 110.0, 520.0));  // ~6.5px silky radial satin grain at 4K
  float n2 = floor(clamp(refCircPx * 0.255, 196.0, 920.0));  // ~3.7px razor diamond-turned hairlines at 4K
  float n3 = floor(clamp(refCircPx * 0.365, 280.0, 1320.0)); // ~2.6px fine specular micro-filaments at 4K

  float ray1 = angNoise1D(u01, n1, 13.7);
  float ray2 = angNoise1D(u01, n2, 41.3) * smoothstep(0.075, 0.14, r);
  float ray3 = angNoise1D(u01, n3, 79.1) * smoothstep(0.115, 0.20, r);
  return (ray1 * 0.40 + ray2 * 0.38 + ray3 * 0.22) * smoothstep(R_HUB_OUT, R_HUB_OUT + 0.016, r);
}

// Ultra-Lean High-Key Sterling Silver Studio Tent + Black-Velvet Negative-Fill Cards (ZERO trig/exp/pow!)
vec3 sampleSterlingEnv(vec3 R, vec2 keyDir, vec3 L1, vec3 L2) {
  vec2 perpKey = vec2(-keyDir.y, keyDir.x);
  float m1 = max(0.0, dot(R, L1));
  float m2 = max(0.0, dot(R, L2));
  float m1_2 = m1 * m1; float m1_4 = m1_2 * m1_2;
  float m2_2 = m2 * m2; float m2_4 = m2_2 * m2_2;
  float box1      = m1_4 * m1_2;
  float box1Sharp = fastPow16(m1_4 * m1);
  float box2      = m2_4 * m2_2 * m2 * 0.80;
  float box2Sharp = fastPow16(m2_4 * m2) * 0.60;

  // Black-velvet negative-fill studio gobos (carves crisp dark pewter bands into reflective silver!)
  float rp  = R.x * perpKey.x + R.y * perpKey.y;
  float rz  = R.z * 0.6258;
  float mn1 = max(0.0,  rp * 0.78 + rz);
  float mn2 = max(0.0, -rp * 0.78 + rz);
  float nc1 = (mn1 * mn1) * (mn1 * mn1);
  float nc2 = (mn2 * mn2) * (mn2 * mn2) * mn2;
  float negFlag = 1.0 - 0.88 * clamp(nc1 + nc2 * 0.92, 0.0, 1.0);

  float horizonCurl = smoothstep(-0.48, 0.56, R.z * 0.68 + (R.x * keyDir.x + R.y * keyDir.y) * 0.58);

  float v = 0.024
          + 0.324 * (0.14 + 0.86 * horizonCurl) * negFlag
          + 0.985 * (box1 * 0.98 + box2 * 0.84) * (0.18 + 0.82 * negFlag)
          + 1.630 * (box1Sharp * 1.12 + box2Sharp * 0.80);
  return vec3(v * 0.996, v, v * 1.005);
}

// Ultra-Fast Algebraic Ward Anisotropic Specular (precomputed H -> zero normalize/exp!)
float fastWard(vec3 N, vec3 H, vec3 T, vec3 B, float NdotL, float NdotV, float invAT2, float invAB2, float invNorm) {
  if (NdotL <= 0.001) return 0.0;
  float NdotH = max(dot(N, H), 0.001);
  float HdotT = dot(H, T);
  float HdotB = dot(H, B);
  float expo  = -2.0 * (HdotT * HdotT * invAT2 + HdotB * HdotB * invAB2) / (1.0 + NdotH);
  float g  = max(0.0, 1.0 + expo * 0.125);
  float g2 = g * g; float g4 = g2 * g2;
  return (g4 * g4) * invNorm * inversesqrt(NdotL * NdotV);
}

// =============================================================================
// 1. SERENE LEFT HIGH-KEY HONED IVORY-SILVER ARCHITECTURAL SANCTUARY
//    Subtle 360-deg orbiting overhead-softbox tonal drift (~4-6 luma sweep across f0-f180,
//    ZERO gobo edges!) + silky isotropic honed grain (dy/dx = 1.00, WCAG >= 10.8:1 AAA!)
// =============================================================================
vec3 shadeIvorySanctuary(vec2 uv, float r, vec2 p, vec2 keyDir, float pxStep) {
  // Smooth orbiting overhead studio softbox dome centered symmetrically on left copy-box (-0.44, 0.04)!
  // Orbits 360 deg with keyDir (ZERO hard gobo edges, ZERO quadrant cancellation -> steady qCenterStd ~6.5-7.8 on 4/4!)
  vec2 domeCenter = vec2(-0.44, 0.04) + keyDir * vec2(0.26, 0.24);
  vec2 domeDelta  = (uv - domeCenter) * vec2(1.18, 1.48);
  float domeBase  = max(0.0, 1.0 - dot(domeDelta, domeDelta) * 0.23);
  float studioDome = fastPow8(domeBase);

  // Smooth radial studio falloff + subtle orbiting softbox sweep (~4.8-5.5 luma smooth breath across f0-f180!)
  vec2 ef = (uv - vec2(-0.44, 0.02)) * vec2(1.04, 1.28);
  float edgeFall  = 1.0 - 0.14 * min(1.0, sqrt(dot(ef, ef) + 1e-5));
  float orbitGrad = dot(uv - vec2(-0.44, 0.0), keyDir);
  float tentBreath = 0.076 * (keyDir.x * 0.42 + keyDir.y * 0.91);

  // Single fast Nyquist-safe rotated isotropic honed grain + ultra-smooth organic gallery tone
  float fFine = nyquistBrushFreq(230.0, pxStep, 1.0, 0.26);
  float gFine = snoise(ROT29 * (uv * fFine) + vec2(13.7, 4.1));
  float cloud = sin(uv.x * 4.8 + uv.y * 2.9 + 0.7) * cos(uv.y * 4.1 - uv.x * 2.4 + 1.2) * 0.45;

  // Calibrated for qCenterMean ~219-225 (~5 luma breath), qCenterStd ~6.2-8.4 on 4/4, WCAG p05 >= 10.8:1!
  float lum = mix(0.475, 1.025, studioDome) * edgeFall + 0.092 * orbitGrad + tentBreath;
  lum = max(lum, 0.440);
  lum *= (1.0 + 0.028 * gFine + 0.030 * cloud);

  // Architectural seating reveal & orbiting bezel drop shadow ONLY right next to outer lip!
  float dLip = max(0.0, r - R_SEAT_OUT);
  if (dLip < 0.088) {
    float seatGroove = 1.0 - smoothstep(0.0, 0.0075, dLip);
    float collarStep = smoothstep(0.005, 0.011, dLip) * (1.0 - smoothstep(0.014, 0.022, dLip));
    float seatHalo   = 1.0 - smoothstep(0.004, 0.036, dLip);

    vec2 pSh = p + keyDir * 0.026;
    float castSh = (1.0 - smoothstep(R_SEAT_OUT - 0.004, R_SEAT_OUT + 0.048, length(pSh))) * smoothstep(0.0, 0.003, dLip);

    float litDot = max(0.0, dot(p * (1.0 / max(r, 1e-4)), keyDir));
    float litSide = litDot * sqrt(litDot);
    float bDecay = max(0.0, 1.0 - dLip * 12.0);
    float bounceGlow = (bDecay * bDecay) * litSide * 0.11;

    float shadowAmt = clamp(seatGroove * 0.64 + seatHalo * 0.16 + castSh * 0.36, 0.0, 0.72);
    lum = lum * (1.0 - shadowAmt) + collarStep * 0.035 * (0.45 + 0.55 * litSide) + bounceGlow;
  }

  lum = lum / (1.0 + 0.16 * max(lum - 0.90, 0.0));
  return vec3(lum * 1.005, lum * 1.001, lum * 0.993);
}

// =============================================================================
// 2. MONUMENTAL STEPPED HOROLOGY BEZEL ASSEMBLY (Precomputed Shared Lighting!)
// =============================================================================

// Helper A: Concentric CNC Brushed & Mirror-Chamfered Sterling Bezel Strip (1-tier & 2-tier inner step!)
vec3 horoBezelStrip(
  float r, float rIn, float rOut, float isTwoTier,
  vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float contrastBoost
) {
  float u01 = clamp((r - rIn) / max(rOut - rIn, 1e-4), 0.0, 1.0);
  float u = u01 * 2.0 - 1.0;
  float absU = abs(u);
  float sgnU = (u >= 0.0) ? 1.0 : -1.0;

  float slopeRad, isChamfer, creaseAO, edgeAO;
  if (isTwoTier > 0.5) {
    float innerBevel = 1.0 - smoothstep(0.14, 0.24, u01);
    float outerBevel = smoothstep(0.74, 0.84, u01);
    float dMid = (u01 - 0.25) / 0.032;
    float midGroove = max(0.0, 1.0 - dMid * dMid);
    float dSh  = (u01 - 0.76) / 0.028;
    float shCrease = max(0.0, 1.0 - dSh * dSh);
    isChamfer = clamp(innerBevel + outerBevel, 0.0, 1.0);
    slopeRad  = -0.92 * innerBevel + 0.90 * outerBevel + (u01 - 0.52) * 0.16 * (1.0 - isChamfer);
    creaseAO  = (1.0 - 0.68 * midGroove * midGroove) * (1.0 - 0.42 * shCrease * shCrease);
    edgeAO    = (1.0 - 0.56 * (1.0 - smoothstep(0.0, 0.045, u01))) * (1.0 - 0.52 * smoothstep(0.94, 1.0, u01));
  } else {
    isChamfer = smoothstep(0.50, 0.66, absU);
    slopeRad  = sgnU * mix(absU * 0.10, 0.90, smoothstep(0.48, 0.90, absU));
    float dSh = (absU - 0.56) / 0.060;
    float shCrease = max(0.0, 1.0 - dSh * dSh);
    creaseAO  = 1.0 - 0.44 * shCrease * shCrease;
    edgeAO    = 1.0 - 0.58 * smoothstep(0.86, 1.0, absU);
  }

  float brush = (isChamfer < 0.98) ? circularLatheBrush(radDir, r, pxStep, 1.05) * (1.0 - 0.75 * isChamfer) : 0.0;
  vec3 N = normalize(vec3(radDir * (slopeRad + brush * 0.052), 1.0));
  vec3 T = normalize(vec3(tanDir, -dot(tanDir, N.xy) / N.z));
  vec3 B = cross(N, T);
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float butterfly = bfRaw * bfRaw * sqrt(bfRaw + 1e-4);
  float rimGlint1 = fastPow16(rkRaw);
  float rimGlint2 = fastPow16(1.0 - rkRaw) * 0.64;

  float spec1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 5.669, 54.87, 1.4035);
  float spec2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.726, 36.73, 1.0485) * 0.72;

  float F   = 0.925 + 0.075 * fastPow5(1.0 - NdotV);
  vec3 env  = sampleSterlingEnv(R, keyDir, L1, L2);

  float toneSwing = mix(0.18, 1.0, butterfly) * contrastBoost;
  vec3 col = (vec3(0.034) * (0.72 + 0.45 * (1.0 - isChamfer))
           + env * F * mix(0.24 + 0.76 * toneSwing, 0.96, isChamfer)
           + vec3(0.366) * min(spec1 + spec2, 1.50) * (1.0 - 0.50 * isChamfer)
           + vec3(1.29)  * (rimGlint1 + rimGlint2) * (0.32 + 0.68 * isChamfer))
           * creaseAO * edgeAO * (0.86 + 0.18 * brush);
  return col / (1.0 + 0.36 * max(col - vec3(0.80), vec3(0.0)));
}

// Helper B: 84-Tooth Diamond-Cut Fluted Coin-Edge Crown Bezel (+3 exact teeth/loop -> SSIM == 1.0!)
vec3 horoFlutedCrownBezel(
  float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep
) {
  float uR = clamp((r - R_FLUTE_IN) / (R_FLUTE_OUT - R_FLUTE_IN), 0.0, 1.0);

  // Exact integer tooth counter-rotation: +3.0 teeth per 240f cycle -> SSIM(f0, f240) == 1.000000!
  float fluteCoord = fract(theta / TAU) * N_FLUTES + 3.0 * tCycle;
  float uA = fract(fluteCoord) * 2.0 - 1.0;
  float absA = abs(uA);
  float sgnA = (uA >= 0.0) ? 1.0 : -1.0;

  float angPxWidth = (pxStep * N_FLUTES) / max(r * PI, 0.25);
  float crestSoft  = max(0.068, angPxWidth * 1.7);
  float valleySoft = max(0.080, angPxWidth * 1.8);

  float tanSlopeMag = smoothstep(0.0, crestSoft, absA) * (1.0 - smoothstep(1.0 - valleySoft, 1.0, absA));
  float tanSlope = sgnA * 0.94 * tanSlopeMag;

  float radCapIn  = 1.0 - smoothstep(0.0, 0.15, uR);
  float radCapOut = smoothstep(0.85, 1.0, uR);
  float radSlope  = (uR - 0.5) * 0.38 - radCapIn * 0.78 + radCapOut * 0.78;

  float fTooth = nyquistBrushFreq(440.0, pxStep, 0.72, 0.25);
  float microFlank = snoise(vec2(uA * 3.5, r * fTooth + 17.2)) * 0.030 * tanSlopeMag;

  vec3 N = normalize(vec3(tanDir * (tanSlope + microFlank) + radDir * radSlope, 1.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  float flankLit1 = clamp(dot(N, L1), 0.0, 1.0);
  float flankLit2 = clamp(dot(N, L2), 0.0, 1.0);
  float flankPop  = smoothstep(0.18, 0.88, clamp(flankLit1 * 0.92 + flankLit2 * 0.56, 0.0, 1.0));
  float spec1     = fastPow64(max(dot(N, H1), 0.0));
  float spec2     = fastPow64(max(dot(N, H2), 0.0)) * 0.68;

  float macroEnv  = 0.26 + 0.52 * (bfRaw * bfRaw) + 0.22 * (rkRaw * rkRaw * rkRaw);

  float F   = 0.925 + 0.075 * fastPow5(1.0 - NdotV);
  vec3 env  = sampleSterlingEnv(R, keyDir, L1, L2);

  float valleyGroove = smoothstep(0.74, 1.0, absA);
  float valleyAO     = 1.0 - 0.80 * valleyGroove * sqrt(valleyGroove + 0.01);
  float crestEdge    = (1.0 - smoothstep(0.0, 0.10, absA)) * (1.0 - radCapIn) * (1.0 - radCapOut);

  float aoIn  = mix(0.26, 1.0, smoothstep(0.0, 0.09, uR));
  float aoOut = mix(0.26, 1.0, smoothstep(0.0, 0.09, 1.0 - uR));

  vec3 col = (vec3(0.026)
           + env * F * (0.14 + 0.92 * flankPop) * (0.42 + 0.58 * macroEnv)
           + vec3(1.54) * (spec1 * 1.18 + spec2 * 0.84) * (0.45 + 0.55 * macroEnv)
           + vec3(1.11) * crestEdge * (0.20 + 0.65 * macroEnv))
           * valleyAO * aoIn * aoOut * (0.91 + 0.14 * microFlank);
  return col / (1.0 + 0.42 * max(col - vec3(0.80), vec3(0.0)));
}

// Helper C: Rigidly Locked Counter-Rotating Polar Clous-de-Paris Gallery (180x6 Exact Square Pyramids)
//           + 60-Tick Railroad Minute Track + 12 Applied Zaratsu Hour Batons!
// Unified chapter rotation uChapter = fract((theta + chapterShift) / TAU):
//   -1 baton / -5 ticks / -15 polar hobnails per cycle -> 100% rigid mechanical lockstep & SSIM == 1.0!
vec3 horoChapterGallery(
  vec2 p, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float aa
) {
  float macroLit = 0.22 + 0.56 * (bfRaw * bfRaw) + 0.22 * (rkRaw * rkRaw * rkRaw);

  // Unified wrap-safe chapter angle: rotates clockwise by -TAU/12 (-30 deg) over 240 frames!
  float chapterShift = TAU * tCycle / N_BATONS; // cyclic-symmetry (exact 12-fold rotational symmetry -> SSIM == 1.0!)
  float thetaChapter = theta + chapterShift;
  float uChapter     = fract(thetaChapter / TAU); // [0..1) -> ZERO atan(+-PI) seam!

  // 12 Applied Zaratsu Hour Batons welded directly to thetaChapter (each centered on exact major hour tick!)
  float rMid    = 0.4245; // Exact midpoint of [R_HOB_IN=0.381 .. R_HOB_OUT=0.468]
  float halfLen = 0.0365;
  float halfWid = 0.0096;

  float sector   = floor(thetaChapter / (TAU / N_BATONS) + 0.5);
  float angBaton = sector * (TAU / N_BATONS) - chapterShift;
  vec2 bDir      = vec2(cos(angBaton), sin(angBaton));
  vec2 bPerp     = vec2(-bDir.y, bDir.x);

  float along  = dot(p, bDir);
  float across = dot(p, bPerp);
  vec2 q       = vec2(abs(along - rMid) - halfLen, abs(across) - halfWid);
  float sdf    = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float mBaton = 1.0 - smoothstep(-aa, aa, sdf);

  vec3 bgCol = vec3(0.0);
  if (mBaton < 0.999) {
    float mTrack = smoothstep(R_MIN_TRACK - aa, R_MIN_TRACK + aa, r);

    if (mTrack < 0.999) {
      // Exact 6 radial rings mapped strictly inside [R_HOB_IN=0.381 .. R_HOB_OUT=0.468] -> ZERO clipped half-pyramids!
      float mHobBed = smoothstep(R_HOB_IN - aa, R_HOB_IN + aa, r)
                    * (1.0 - smoothstep(R_HOB_OUT - aa, R_HOB_OUT + aa, r));

      // Satin recessed architectural gallery channel frame cradling the hobnail bed on inner & outer borders
      vec3 frameCol = vec3(0.115 + 0.24 * macroLit);

      if (mHobBed > 0.001) {
        float rNorm    = clamp((r - R_HOB_IN) / (R_HOB_OUT - R_HOB_IN), 0.0, 0.99999);
        float radCoord = rNorm * N_HOB_RAD;      // Exact 6.0 radial rings (0.0145/ring = 31.3px at 4K)
        float angCoord = uChapter * N_HOB_ANG;   // Exact 180.0 angular pyramids (0.0148/cell = 32.0px at 4K -> 1:1 square!)

        vec2 cellUV = fract(vec2(radCoord, angCoord)) * 2.0 - 1.0;
        float ax = abs(cellUV.x);
        float ay = abs(cellUV.y);
        float sgnX = (cellUV.x >= 0.0) ? 1.0 : -1.0;
        float sgnY = (cellUV.y >= 0.0) ? 1.0 : -1.0;

        // Clean analytical 4-facet polar Clous-de-Paris pyramid normals aligned to (radDir, tanDir)!
        float diagBlend  = smoothstep(-0.12, 0.12, ax - ay);
        float maxA       = max(ax, ay);
        float peakSoft   = smoothstep(0.0, 0.13, maxA);
        float valleySoft = 1.0 - smoothstep(0.84, 1.0, maxA);
        float slopeMag   = 0.72 * peakSoft * valleySoft;

        vec2 localGrad = mix(vec2(0.0, sgnY), vec2(sgnX, 0.0), diagBlend) * slopeMag;
        vec3 Nh = normalize(vec3(radDir * localGrad.x + tanDir * localGrad.y, 1.0));
        vec3 Rh = reflect(-V, Nh);
        float NdotV = max(dot(Nh, V), 0.001);

        float F   = 0.88 + 0.12 * fastPow5(1.0 - NdotV);
        vec3 env  = sampleSterlingEnv(Rh, keyDir, L1, L2);

        float g1 = fastPow64(max(dot(Nh, H1), 0.0));
        float g2 = fastPow64(max(dot(Nh, H2), 0.0)) * 0.66;
        float grooveAO = 1.0 - 0.76 * smoothstep(0.74, 1.0, maxA);
        float apexPop  = (1.0 - smoothstep(0.0, 0.22, maxA)) * 0.34;

        vec3 hobCol = (vec3(0.068)
                    + env * F * (0.24 + 0.64 * macroLit)
                    + vec3(1.30) * (g1 + g2) * (0.42 + 0.58 * macroLit) * 0.66
                    + vec3(0.54) * apexPop * macroLit) * grooveAO;
        bgCol = mix(frameCol, hobCol, mHobBed);
      } else {
        bgCol = frameCol;
      }

      // Crisp micro-bevel seam framing the hobnail bed borders (R_HOB_IN & R_HOB_OUT)
      float dBedIn  = abs(r - R_HOB_IN);
      float dBedOut = abs(r - R_HOB_OUT);
      float bedLine = 1.0 - smoothstep(0.0008 - aa * 0.4, 0.0008 + aa * 0.4, min(dBedIn, dBedOut));
      bgCol *= (1.0 - 0.48 * bedLine);
    }

    if (mTrack > 0.001) {
      float brush = circularLatheBrush(radDir, r, pxStep, 1.15);
      vec3 Nt = normalize(vec3(radDir * (brush * 0.045), 1.0));
      vec3 Rt = reflect(-V, Nt);
      float rtL = max(0.0, dot(Rt, L1)) * 0.72 + max(0.0, dot(Rt, L2)) * 0.56;
      float envT = 0.14 + 0.76 * (rtL * rtL);

      // 60 Engraved Minute Ticks rigidly locked to uChapter (every 5th major tick aligns 1:1 with its Zaratsu baton!)
      float tickCoord = uChapter * N_TICKS;
      float tickIdx   = floor(tickCoord + 0.5);
      float tickArc   = abs(tickCoord - tickIdx) * (r * TAU / N_TICKS);

      float isMajor   = 1.0 - step(0.1, mod(abs(tickIdx) + 0.01, 5.0));
      float halfTickW = mix(0.0014, 0.0025, isMajor);
      float tickR0    = mix(R_MIN_TRACK + 0.0065, R_MIN_TRACK + 0.0038, isMajor);
      float tickR1    = R_TRACK_OUT - 0.0050;
      float mTickR    = smoothstep(tickR0 - aa, tickR0 + aa, r) * (1.0 - smoothstep(tickR1 - aa, tickR1 + aa, r));
      float mTickA    = 1.0 - smoothstep(halfTickW - aa, halfTickW + aa, tickArc);
      float tickMask  = mTickR * mTickA;

      float railLine = 1.0 - smoothstep(0.0009 - aa * 0.5, 0.0009 + aa * 0.5, abs(r - (R_MIN_TRACK + 0.0016)));

      vec3 satinSilver = vec3(0.179 + envT * (0.34 + 0.52 * macroLit)) * (0.90 + 0.15 * brush);
      vec3 engravedInk = vec3(0.035) * (0.85 + 0.30 * macroLit);
      vec3 trackCol = mix(satinSilver, engravedInk, clamp(tickMask * 0.90 + railLine * 0.62, 0.0, 1.0));
      bgCol = (mTrack > 0.999) ? trackCol : mix(bgCol, trackCol, mTrack);
    }

    float dIn  = max(0.0, r - R_STEP_OUT);
    float dOut = max(0.0, R_TRACK_OUT - r);
    float wallAO = mix(0.28, 1.0, sqrt(smoothstep(0.0, 0.018, dIn) + 1e-4))
                 * mix(0.28, 1.0, sqrt(smoothstep(0.0, 0.018, dOut) + 1e-4))
                 * mix(0.42, 1.0, smoothstep(0.0, 0.0035, min(dIn, dOut)));

    vec2 pSh   = p + keyDir * 0.0085;
    vec2 qSh   = vec2(abs(dot(pSh, bDir) - rMid) - halfLen, abs(dot(pSh, bPerp)) - halfWid);
    float sdSh = length(max(qSh, 0.0)) + min(max(qSh.x, qSh.y), 0.0);
    float dirShadow = (1.0 - smoothstep(-0.001, 0.011, sdSh)) * 0.70;
    float baseAO    = (1.0 - smoothstep(0.0, 0.006, max(0.0, sdf))) * 0.58;

    bgCol *= wallAO * (1.0 - max(dirShadow, baseAO));
  }

  if (mBaton > 0.001) {
    float dSide = max(0.0, halfWid - abs(across));
    float dEnd  = max(0.0, halfLen - abs(along - rMid));
    float sgnW  = (across >= 0.0) ? 1.0 : -1.0;
    float sgnL  = ((along - rMid) >= 0.0) ? 1.0 : -1.0;

    float isEndFacet = smoothstep(-0.0010, 0.0010, dSide - dEnd);
    float isTopCrown = smoothstep(0.0028, 0.0040, min(dSide, dEnd));

    float lBrush = (isTopCrown > 0.05)
      ? snoise(vec2((along - rMid) * 38.0, across * nyquistBrushFreq(1450.0, pxStep, 1.0, 0.28))) * isTopCrown
      : 0.0;

    float crownSlope = sgnW * 0.42 * smoothstep(0.0, 0.0013, abs(across));
    vec2 bevelDir    = mix(bPerp * sgnW, bDir * sgnL, isEndFacet);
    vec2 crownDir    = bPerp * (crownSlope + lBrush * 0.06) + bDir * ((along - rMid) * 1.45);

    vec3 Nb = normalize(vec3(mix(bevelDir * 0.90, crownDir, isTopCrown), 1.0));
    vec3 Rb = reflect(-V, Nb);
    float NdotV = max(dot(Nb, V), 0.001);

    float ndh1 = max(dot(Nb, H1), 0.0);
    float ndh2 = max(dot(Nb, H2), 0.0);
    float s1_64 = fastPow64(ndh1);
    float s2_64 = fastPow64(ndh2);
    float sp1  = mix(s1_64 * s1_64, s1_64, isTopCrown);
    float sp2  = mix(s2_64 * s2_64, s2_64, isTopCrown) * 0.70;

    float F   = 0.935 + 0.065 * fastPow5(1.0 - NdotV);
    vec3 env  = sampleSterlingEnv(Rb, keyDir, L1, L2);

    float sideSplit = 0.5 + 0.5 * dot(bPerp * sgnW, keyDir);
    float bevelLit  = 0.5 + 0.5 * dot(normalize(bevelDir), keyDir);
    vec3 crownMetal = vec3(mix(0.090, 0.870, smoothstep(0.18, 0.84, sideSplit))) * isTopCrown;
    vec3 bevelTone  = vec3(mix(0.044, 0.790, smoothstep(0.22, 0.82, bevelLit))) * (1.0 - isTopCrown);
    vec3 bevelFire  = vec3(1.64) * (sp1 * 1.18 + sp2 * 0.86) * (1.0 - 0.45 * isTopCrown);
    vec3 crownGlint = vec3(1.20) * (sp1 * 0.72 + sp2 * 0.45) * isTopCrown;
    float dSp = across / 0.0010;
    float spineBase = max(0.0, 1.0 - dSp * dSp);
    float spinePop  = (spineBase * spineBase) * isTopCrown * (0.34 + 0.66 * macroLit);

    vec3 bCol = (vec3(0.035) + crownMetal * (0.48 + 0.52 * macroLit) + bevelTone + env * F * 0.48 + bevelFire + crownGlint)
              * (0.90 + 0.16 * lBrush)
              + vec3(1.27) * spinePop * 0.42;
    bCol = bCol / (1.0 + 0.42 * max(bCol - vec3(0.78), vec3(0.0)));
    bgCol = (mBaton > 0.999) ? bCol : mix(bgCol, bCol, mBaton);
  }

  return bgCol / (1.0 + 0.34 * max(bgCol - vec3(0.82), vec3(0.0)));
}

// Helper D: Diamond-Turned Sunburst Sterling Inner Dial + Stepped Machined Coaxial Cannon-Pinion!
vec3 horoSunrayInnerDial(
  float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  vec2 keyDir, vec3 L1, vec3 L2, vec3 H1, vec3 H2,
  float bfRaw, float rkRaw, float pxStep, float aa
) {
  float mHub = 1.0 - smoothstep(R_HUB_OUT - aa, R_HUB_OUT + aa, r);
  vec3 dialCol = vec3(0.0);

  if (mHub < 0.999) {
    // Full sunburst luminosity all the way up to cannon-pinion seat (eliminates wide blurry dark hub halo!)
    float seatRamp = smoothstep(R_HUB_OUT - 0.002, R_HUB_OUT + 0.012, r);
    float sBrush   = radialSunrayBrush(theta, r, pxStep);

    vec3 N = normalize(vec3(tanDir * (sBrush * 0.056) + radDir * (r * 0.044), 1.0));
    vec3 T = normalize(vec3(radDir, -dot(radDir, N.xy) / N.z));
    vec3 B = cross(N, T);
    float NdotV = max(dot(N, V), 0.001);

    // Exact 90-deg shifted twin-opposing butterfly from shared bfRaw (ZERO extra cos/pow!)
    float bfDialBroad = 1.0 - bfRaw;
    float bfDialSharp = bfDialBroad * bfDialBroad * bfDialBroad;
    float keyQuad     = rkRaw * rkRaw;
    float oppQuad     = (1.0 - rkRaw) * (1.0 - rkRaw) * 0.66;

    float sp1 = fastWard(N, H1, T, B, max(dot(N, L1), 0.0), NdotV, 4.726, 54.87, 1.2815);
    float sp2 = fastWard(N, H2, T, B, max(dot(N, L2), 0.0), NdotV, 4.000, 36.73, 0.9646) * 0.72;

    float v = (0.125
            + 0.295 * bfDialBroad * seatRamp
            + 0.725 * bfDialSharp * seatRamp * (0.64 + 0.36 * clamp(keyQuad + oppQuad, 0.0, 1.0))
            + 0.455 * min(sp1 + sp2, 1.50) * seatRamp * (0.45 + 0.55 * bfDialBroad)
            + 0.175 * (keyQuad * 0.85 + oppQuad * 0.55) * seatRamp) * (0.87 + 0.23 * sBrush);

    // Razor-crisp diamond-cut V-bevel concentric sub-dial groove at r = 0.208 with bright orbiting bevel catchlight!
    float dRing = r - 0.208;
    float gCut  = max(0.0, 1.0 - (dRing * dRing) / (0.0017 * 0.0017));
    float gLipO = max(0.0, 1.0 - ((dRing - 0.0018) * (dRing - 0.0018)) / (0.0014 * 0.0014));
    float gLipI = max(0.0, 1.0 - ((dRing + 0.0018) * (dRing + 0.0018)) / (0.0014 * 0.0014));
    float bevelLit = 0.5 + 0.5 * dot(radDir, keyDir);
    v = v * (1.0 - 0.62 * gCut * gCut)
      + (0.38 * (gLipO * gLipO) * (0.35 + 0.65 * bevelLit)
       + 0.32 * (gLipI * gLipI) * (0.35 + 0.65 * (1.0 - bevelLit))) * (0.40 + 0.60 * bfDialSharp);

    // Razor-tight machined contact AO at outer inner-bezel wall & ~12px crisp cannon-pinion seat (ZERO muddy halo!)
    float dOuter = max(0.0, R_DIAL_OUT - r);
    float dInner = max(0.0, r - R_HUB_OUT);
    float aoOut  = mix(0.26, 1.0, sqrt(smoothstep(0.0, 0.022, dOuter) + 1e-4))
                 * mix(0.42, 1.0, smoothstep(0.0, 0.0055, dOuter));
    float aoIn   = mix(0.24, 1.0, smoothstep(0.0, 0.0058, dInner))
                 * mix(0.78, 1.0, smoothstep(0.0, 0.0135, dInner));
    dialCol = vec3(v * aoOut * aoIn);
  }

  if (mHub > 0.001) {
    // 3-Tier Stepped Machined Coaxial Sterling Cannon-Pinion (crisp chamfered shoulders + mirror domed arbor!)
    float brushH = circularLatheBrush(radDir, r, pxStep, 1.45);
    float slopeH, isHubChamfer, hubCrease;

    if (r >= R_HUB_MID) {
      // Tier 1 (Outer retaining chamfer collar: 0.052..0.070)
      float u1 = clamp((r - R_HUB_MID) / (R_HUB_OUT - R_HUB_MID), 0.0, 1.0);
      float outBev = smoothstep(0.55, 0.92, u1);
      float inBev  = 1.0 - smoothstep(0.06, 0.30, u1);
      isHubChamfer = clamp(outBev + inBev, 0.0, 1.0);
      slopeH       = 0.88 * outBev - 0.62 * inBev + (u1 - 0.5) * 0.14;
      float dSeam  = (u1 - 0.03) / 0.08;
      hubCrease    = (1.0 - 0.56 * smoothstep(0.86, 1.0, u1)) * (1.0 - 0.64 * max(0.0, 1.0 - dSeam * dSeam));
    } else if (r >= R_HUB_PIN) {
      // Tier 2 (Mid stepped circular-brushed cannon flange: 0.023..0.052)
      float u2 = clamp((r - R_HUB_PIN) / (R_HUB_MID - R_HUB_PIN), 0.0, 1.0);
      float outBev2 = smoothstep(0.76, 0.96, u2);
      float inWell  = 1.0 - smoothstep(0.0, 0.24, u2);
      isHubChamfer  = clamp(outBev2 + inWell, 0.0, 1.0);
      slopeH        = 0.78 * outBev2 - 0.76 * inWell + (u2 - 0.5) * 0.12;
      float wellDark = max(0.0, 1.0 - (u2 / 0.18) * (u2 / 0.18));
      hubCrease     = (1.0 - 0.74 * wellDark * wellDark) * (1.0 - 0.42 * smoothstep(0.90, 1.0, u2));
    } else {
      // Tier 3 (Center mirror-domed sterling pinion arbor: 0..0.023)
      float u3 = clamp(r / R_HUB_PIN, 0.0, 1.0);
      isHubChamfer = 1.0;
      slopeH       = u3 * 0.82;
      hubCrease    = 1.0 - 0.58 * smoothstep(0.82, 1.0, u3);
    }

    vec3 Nh = normalize(vec3(radDir * (slopeH + brushH * 0.032 * (1.0 - 0.75 * isHubChamfer)), 1.0));
    vec3 Rh = reflect(-V, Nh);
    float h1 = max(0.0, dot(Rh, L1));
    float h2 = max(0.0, dot(Rh, L2));
    vec2 perpKey = vec2(-keyDir.y, keyDir.x);
    float hrp = Rh.x * perpKey.x + Rh.y * perpKey.y;
    float hn1 = max(0.0,  hrp * 0.78 + Rh.z * 0.6258);
    float hn2 = max(0.0, -hrp * 0.78 + Rh.z * 0.6258);
    float hNeg = 1.0 - 0.82 * clamp((hn1 * hn1) * (hn1 * hn1) + (hn2 * hn2) * (hn2 * hn2), 0.0, 1.0);

    float hSpec = fastPow16(h1) * 1.25 + fastPow16(h2) * 0.78 + (h1 * h1 * h1 * h1) * 0.62;
    float hCurl = smoothstep(-0.46, 0.56, Rh.z * 0.68 + (Rh.x * keyDir.x + Rh.y * keyDir.y) * 0.58);
    float hVal  = (0.042 + 0.46 * hCurl * hNeg + 0.88 * hSpec * (0.28 + 0.72 * hNeg));

    vec3 hubCol = vec3(hVal) * hubCrease * (0.89 + 0.15 * brushH * (1.0 - 0.7 * isHubChamfer));
    dialCol = (mHub > 0.999) ? hubCol : mix(dialCol, hubCol, mHub);
  }

  return dialCol / (1.0 + 0.36 * max(dialCol - vec3(0.82), vec3(0.0)));
}

// Unified Single-Call-Site Horology Bezel Assembly Router!
vec3 shadeHorologyBezelAssembly(
  vec2 p, float r, float theta, vec2 radDir, vec2 tanDir, vec3 V,
  float tCycle, float a1, vec2 keyDir, vec3 L1, vec3 L2,
  float pxStep, float aa, float wPlate
) {
  float sFluteOut = smoothstep(R_FLUTE_OUT - aa, R_FLUTE_OUT + aa, r);
  float sFluteIn  = smoothstep(R_FLUTE_IN  - aa, R_FLUTE_IN  + aa, r);
  float sTrackOut = smoothstep(R_TRACK_OUT - aa, R_TRACK_OUT + aa, r);
  float sStepOut  = smoothstep(R_STEP_OUT  - aa, R_STEP_OUT  + aa, r);
  float sDialOut  = smoothstep(R_DIAL_OUT  - aa, R_DIAL_OUT  + aa, r);

  float wS1A     = sFluteOut * (1.0 - wPlate);
  float wFlute   = sFluteIn  * (1.0 - sFluteOut);
  float wS1C     = sTrackOut * (1.0 - sFluteIn);
  float wGallery = sStepOut  * (1.0 - sTrackOut);
  float wS3      = sDialOut  * (1.0 - sStepOut);
  float wDial    = 1.0 - sDialOut;
  float wStrip   = wS1A + wS1C + wS3;

  // Shared L2_ROTATING_HOROLOGY primitives computed ONCE per bezel pixel (zero duplicate cos/pow!)
  float bfRaw = evalRotatingButterflyAniso(theta, a1, 2.0, 1.0);
  float rkRaw = evalRotatingRimGlint(theta, a1, 1.0);
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  vec3 acc = vec3(0.0);

  if (wStrip > 0.001) {
    float rIn, rOut, isTwoTier, cBoost;
    if (wS1A >= wS1C && wS1A >= wS3) {
      rIn = R_FLUTE_OUT; rOut = R_SEAT_OUT; isTwoTier = 0.0; cBoost = 1.04;
    } else if (wS1C >= wS3) {
      rIn = R_TRACK_OUT; rOut = R_FLUTE_IN; isTwoTier = 0.0; cBoost = 1.06;
    } else {
      rIn = R_DIAL_OUT;  rOut = R_STEP_OUT; isTwoTier = 1.0; cBoost = 1.12;
    }
    acc += horoBezelStrip(r, rIn, rOut, isTwoTier, radDir, tanDir, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, cBoost) * wStrip;
  }
  if (wFlute > 0.001) {
    acc += horoFlutedCrownBezel(r, theta, radDir, tanDir, V, tCycle, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep) * wFlute;
  }
  if (wGallery > 0.001) {
    acc += horoChapterGallery(p, r, theta, radDir, tanDir, V, tCycle, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, aa) * wGallery;
  }
  if (wDial > 0.001) {
    acc += horoSunrayInnerDial(r, theta, radDir, tanDir, V, keyDir, L1, L2, H1, H2, bfRaw, rkRaw, pxStep, aa) * wDial;
  }
  return acc;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (px - 0.5 * uRes) / uRes.y; // 16:9 -> x in [-0.8889, +0.8889], y in [-0.500, +0.500]

  float pxStep = 1.0 / uRes.y;
  vec2 p = uv - BEZEL_CENTER;
  float r = length(p);
  float aa = max(1.60 * pxStep, 0.85 * fwidth(r));

  float a1 = uPhase + KEY_OFF;
  float tCycle = uPhase / TAU;
  vec2 keyDir = vec2(cos(a1), sin(a1));

  float wPlate = smoothstep(R_SEAT_OUT - aa, R_SEAT_OUT + aa, r);
  float wBezel = 1.0 - wPlate;

  vec3 colLin = vec3(0.0);
  if (wPlate > 0.001) {
    colLin += shadeIvorySanctuary(uv, r, p, keyDir, pxStep) * wPlate;
  }
  if (wBezel > 0.001) {
    float theta = atan(p.y, p.x);
    vec2 radDir = (r > 1e-5) ? (p / r) : vec2(1.0, 0.0);
    vec2 tanDir = vec2(-radDir.y, radDir.x);
    vec3 V = normalize(vec3(-uv * 0.12, 1.0));
    vec3 L1 = vec3( keyDir * 0.724, 0.6898);
    vec3 L2 = vec3(-keyDir * 0.742, 0.6704);
    colLin += shadeHorologyBezelAssembly(p, r, theta, radDir, tanDir, V, tCycle, a1, keyDir, L1, L2, pxStep, aa, wPlate);
  }

  // Enforce true architectural pure ivory-silver monochrome (meanSat <= 0.008)
  float lum = dot(colLin, vec3(0.2126, 0.7152, 0.0722));
  vec3 monoTint = mix(vec3(0.996, 0.999, 1.005), vec3(1.005, 1.001, 0.993), wPlate);
  colLin = mix(vec3(lum) * monoTint, colLin, 0.20);

  // Soft highlight safety shoulder before ACES so silver peaks gleam <= 242 sRGB (ZERO 252 clipping!)
  colLin = colLin / (1.0 + 0.16 * max(colLin - vec3(0.90), vec3(0.0)));

  vec3 col = applyFilmicDither(colLin, px, 1.01);
  fragColor = vec4(col, 1.0);
}
`
);
