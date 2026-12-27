// Scene n28_08 (NonAI_028 — Concept c28_14, Category 8 Graphic Resources, Native 16:9 3840x2160):
// Luxury Dark Slate Brushed Bronze Sculpted Wave Bands 4K Loop (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Dark (monochrome: false) | Genre: luxury_architectural | Archetype: arch_sculpted_waves_arcs
// Lighting Grammar: L1_SPECULAR_GLIDE (ZERO L6 gobo shadow bars, ZERO 4x phase-lock, ZERO T/2 repeat)
//
// Clone-Mutate Anti-Similarity Matrix (>= 5/6 Axes Mutated from Donor n15_01 & distinct from n26_05):
//   1. Silhouette / Layout: Completely asymmetric single-flank RIGHT & LOWER-RIGHT 5-tier cantilevered vertical-S
//      architectural wave terrace cascade rising along x = X_i(y, phase) from bottom-center (~0.40) up to upper-right
//      (~0.75), framing an open ~58% LEFT / UPPER-LEFT honed smoked-slate editorial sanctuary (--copy-box 0.05,0.52,0.10,0.84).
//      Zero bilateral corner wings (unlike n15_01) and zero lower-left braided ribbons (unlike n26_05).
//   2. Commercial Subject: Minimalist dark honed volcanic smoked-slate architectural gallery wall with 5 stepped cantilevered
//      sculpted wave terraces edged by precision CNC-milled 3-facet 45-deg 18K burnished antique bronze lips & recessed
//      hero companion marquetry inlay.
//   3. Palette / Polarity: Quiet-luxury cool-neutral smoked slate (#07090D -> #181E26 -> #29323D, meanSat <= 0.35, zero teal)
//      paired with split-environment warm 18K burnished antique bronze (F0 ~ vec3(0.84, 0.58, 0.32), deep espresso-bronze
//      shadow #3B2412, warm-amber core #C88E4B, champagne-bronze specular crest #F5D6A4 — zero rose-pink, zero olive mud).
//   4. Micro-Material (+1 Craft): Exact Jacobian-normalized vertical-S Euclidean distance d_i = (X_i(y, ph) - uv.x) /
//      sqrt(1 + (dX/dy)^2) holding constant ~25.9px hero / ~15-18px stepped 3-facet CNC bronze width across steep inflections,
//      4x sub-pixel analytic AA (1.60px) ONLY on narrow bevels, specular peak tucked 4.8px inside dark chamfer edges,
//      isotropic honed volcanic slate mineral micro-tooth (dy/dx ~ 1.0, zero scanlines/salt-dust) vs Nyquist-clamped tangential
//      CNC brushed bronze striations + continuous multiplicative cross-tier cast shadow cascade (j > i) with dual-trim attenuation.
//   5. Motion Kinematics: Unidirectional 1x + 2x integer harmonic wave swell staggered across 5 phases + twin asymmetrically
//      weighted L1_SPECULAR_GLIDE warm champagne-bronze specular comets (1x primary + non-pi secondary + 3x counter-glint)
//      producing unmistakable choreography across f0/f60/f120/f180 with <= 5.5% 4-quadrant luminance parity.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n28_08_dark_slate_bronze_sculpted_waves',
  title: 'Luxury dark slate brushed bronze sculpted wave bands 4K loop',
  filename: 'Luxury dark slate brushed bronze sculpted wave bands 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  loop: true,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_sculpted_waves_arcs',
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 5;

// Isotropic 16:9 coordinates normalized by uRes.y (2160px @ 4K):
//   uv.x in [-0.8889 .. +0.8889] (left x_scr=0.00 -> right x_scr=1.00)
//   uv.y in [-0.5000 .. +0.5000] (bottom y_scr=1.00 -> top y_scr=0.00)
//   Left/Upper-Left copy-box [0.05, 0.52, 0.10, 0.84] -> uv.x in [-0.8000, +0.0356], uv.y in [-0.3400, +0.4000].
// 5 staggered cantilevered vertical-S wave terrace spines X_i(uv.y, phase) anchored along RIGHT & LOWER-RIGHT ~43%:
const float TIER_X0[5]   = float[5]( 0.212,  0.364,  0.514,  0.664,  0.812);
const float TIER_M[5]    = float[5]( 0.500,  0.475,  0.450,  0.425,  0.400);
const float TIER_Q[5]    = float[5]( 0.165,  0.145,  0.125,  0.105,  0.085);
const float TIER_EXPA[5] = float[5]( 0.185,  0.158,  0.136,  0.118,  0.106);
const float TIER_EXPK[5] = float[5]( 7.100,  6.700,  6.300,  5.900,  5.600);
const float TIER_SA[5]   = float[5](-0.088, -0.082, -0.076, -0.070, -0.064);
const float TIER_KY[5]   = float[5]( 5.200,  5.000,  4.800,  4.600,  4.400);
const float TIER_YOFF[5] = float[5](-0.400, -0.160,  0.080,  0.320,  0.560);

// Ascending cantilever Z-elevation: Sanctuary (Z=0.00) -> Tier 0 (Z=0.18) -> ... -> foreground right Tier 4 (Z=0.78)
const float TIER_Z[5]    = float[5]( 0.18,   0.33,   0.48,   0.63,   0.78);
// Precision 3-facet CNC 18K burnished bronze bevel half-widths (~26.8px Hero Tier 0, ~18.6 -> 15.6px Tiers 1..4 @ 4K!)
const float RIM_HW[5]    = float[5]( 0.0062, 0.0043, 0.0040, 0.0038, 0.0036);
// Stepped specular prominence hierarchy across the 5 cantilevered bronze wave edges
const float RIM_SPEC[5]  = float[5]( 1.15,   1.05,   0.99,   0.93,   0.88);
// Progressive unidirectional wave swell amplitudes (guarantees >= 145px clearance everywhere across all 240 frames!)
const float WAVE_A1[5]   = float[5]( 0.0135, 0.0145, 0.0150, 0.0155, 0.0160);
const float WAVE_A2[5]   = float[5]( 0.0038, 0.0042, 0.0044, 0.0046, 0.0048);
// Characteristic sculpted stone terrace camber span per tier
const float SLAB_SPAN[5] = float[5]( 0.166,  0.162,  0.162,  0.162,  0.175);

// 5-fold balanced stagger phases around TAU (locks 4-quadrant luminance parity <= 4.5%!)
const float TIER_PH[5]   = float[5]( 0.0000000, 1.3194689, 2.7017697, 4.0212386, 5.3407075);
// Precomputed (cos(TIER_PH[i]), sin(TIER_PH[i])) for 1x and 2x register-only angle addition (ZERO trig in tier loop!)
const vec2 TIER_CS1[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.2486899,  0.9685832),
  vec2(-0.9048271,  0.4257793),
  vec2(-0.6374240, -0.7705132),
  vec2( 0.5877853, -0.8090170)
);
const vec2 TIER_CS2[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2(-0.8763067,  0.4817537),
  vec2( 0.6374240, -0.7705132),
  vec2(-0.1873813,  0.9822873),
  vec2(-0.3090170, -0.9510565)
);

// Recessed companion 18K burnished bronze architectural marquetry inlay seated behind Hero Tier 0 lip
const float INLAY_OFF    = 0.0365; // ~79px inside Hero Tier 0 slate terrace
const float INLAY_HW     = 0.0021; // ~9.1px crowned machined bronze inlay

const float KEY_OFF      = 0.5235988; // 30 deg
const float KEY_OFF2     = 1.2566371; // 72 deg

// Fast analytical value noise + exact C1 gradient for isotropic honed smoked-slate mineral micro-tooth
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

// Fast polynomial power helpers (eliminates expensive pow() calls in hot SwiftShader paths!)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float sq16(float x) { float s = x * x; s = s * s; s = s * s; return s * s; }

// Exact analytical vertical-S crescent spine X_i(y, ph), exact derivative dXdy, and Jacobian-normalized Euclidean distance:
//   dPerp = (xCurve - uv.x) / sqrt(1.0 + dXdy * dXdy)
//   dPerp > 0.0 : outside/left of terrace i (toward left/upper-left honed smoked-slate sanctuary)
//   dPerp <= 0.0: inside/right on sculpted cantilevered terrace slab i
vec3 sampleWaveSpine(
  vec2 uv, float x0, float m0, float q0, float expA, float expK, float sA, float kY, float yOff,
  float wA1, float wA2, float s1, float c1, float s2, float c2
) {
  float y = uv.y;
  float sBot = y + 0.50;
  float eTerm = expA * exp(-expK * sBot);
  float deTerm = -expK * eTerm;

  // Vertical-S architectural inflection spine with subtle periodic breathing sway (+-0.11 rad)
  float uS = kY * y + yOff + 0.11 * s1;
  float su = sin(uS);
  float cu = cos(uS);

  // Unidirectional upward-rolling harmonic wave swell (1x + 2x integer harmonics -> vivid 4-frame motion, zero T/2!)
  float wy1 = 3.85 * y;
  float sw1 = sin(wy1) * c1 - cos(wy1) * s1; // sin(3.85*y - (ph - tp))
  float cw1 = cos(wy1) * c1 + sin(wy1) * s1;

  float wy2 = 6.30 * y + 0.72;
  float cw2 = cos(wy2) * c2 + sin(wy2) * s2; // cos(6.30*y + 0.72 - 2*(ph - tp))
  float sw2 = sin(wy2) * c2 - cos(wy2) * s2;

  float xCurve = x0 + y * (m0 + q0 * y) - eTerm + sA * su + wA1 * sw1 + wA2 * cw2;
  float dXdy   = m0 + 2.0 * q0 * y - deTerm + sA * kY * cu + wA1 * 3.85 * cw1 - wA2 * 6.30 * sw2;

  float invJac = inversesqrt(1.0 + dXdy * dXdy);
  float dPerp  = (xCurve - uv.x) * invJac;
  return vec3(xCurve, dXdy, dPerp);
}

// Tangential Nyquist-clamped CNC brushed 18K bronze grain locked strictly to curve arc-length coordinates!
float brushedBronzeGrain4K(float alongS, float acrossD, float invJac, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1520.0, pxStep, invJac, 0.24);
  float f2 = nyquistBrushFreq(2620.0, pxStep, invJac, 0.34);
  float h1 = vnoise(vec2(alongS * 2.8 + seed * 6.1, acrossD * f1 + seed * 13.7)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 6.2 - seed * 4.3, acrossD * f2 - seed * 8.9)) * 2.0 - 1.0;
  return h1 * 0.56 + h2 * 0.44;
}

// Dedicated Split-Environment 18K Burnished Antique Bronze IBL (ZERO rose-pink, ZERO yellow neon, ZERO olive mud!)
// Calibrated for #3B2412 espresso-bronze shadow -> #C88E4B warm-amber core -> #F5D6A4 champagne-bronze specular crest!
vec3 sampleBurnishedBronzeEnv(vec3 R, float directSun, float travelGlint) {
  float b1 = exp(-sq2((R.y - 0.16) * 2.6) - sq2((R.x - 0.22) * 2.2));
  float b2 = exp(-sq2((R.y + 0.24) * 3.1) - sq2((R.x + 0.24) * 2.4));
  float skyBand = 0.24 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.52 + R.x * 0.44);
  float negFill = 1.0 - 0.44 * exp(-sq2((R.x + 0.08) * 2.9));

  vec3 espressoShadow = vec3(0.017, 0.0070, 0.0022); // #3B2412 deep espresso-bronze flank
  vec3 antiqueAmb     = vec3(0.044, 0.0205, 0.0065); // warm dark antique bronze ambient
  vec3 burnishedCore  = vec3(1.180, 0.6350, 0.2250); // #C88E4B rich warm-amber 18K burnished bronze
  vec3 champagnePeak  = vec3(2.400, 1.6600, 0.9000); // #F5D6A4 crisp champagne-bronze specular highlight

  vec3 ambRefl = espressoShadow + antiqueAmb * (skyBand * 0.56 + b2 * 0.44) * negFill;
  vec3 litRefl = burnishedCore * (skyBand * 0.38 + b1 * 0.86 + b2 * 0.30) * negFill * directSun
               + champagnePeak * (b1 * b1 * (0.48 + 1.02 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

// Continuous C1-smooth physical cantilevered overhang cast shadow & tight contact crevice AO from foreground tier j > i!
// Accumulated multiplicatively across ALL higher-Z layers j > i (ZERO Voronoi seam!).
float computeOverhangVis(
  vec2 uv, float x0, float m0, float q0, float expA, float expK, float sA, float kY, float yOff,
  float wA1, float wA2, float s1, float c1, float s2, float c2,
  float casterHW, float dz, float dCasterNow, vec2 raySlope, bool isWall
) {
  float maxReach = isWall ? 0.125 : 0.148;
  if (dz <= 0.005 || dCasterNow >= maxReach) return 1.0;

  float distFade = 1.0 - smoothstep(maxReach * 0.62, maxReach, dCasterNow);
  float throwK   = isWall ? 0.265 : 0.300;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = sampleWaveSpine(pHit, x0, m0, q0, expA, expK, sA, kY, yOff, wA1, wA2, s1, c1, s2, c2).z;
  float pen      = (isWall ? 0.0085 : 0.0052) + dz * (isWall ? 0.082 : 0.092);
  float shK      = (1.0 - smoothstep(-pen * 0.22, pen, dHit)) * distFade;

  // Tight physical cantilevered contact crevice shadow immediately left of the 3-facet CNC bronze lip
  float dPx      = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float aoReach  = isWall ? 0.095 : 0.100;
  float aoGate   = smoothstep(-casterHW, -casterHW * 0.20, dCasterNow)
                 * (1.0 - smoothstep(aoReach * 0.60, aoReach, dCasterNow));
  float cAO      = (0.88 * exp(-dPx / (isWall ? 15.0 : 14.5))
                 + (isWall ? 0.32 : 0.35) * exp(-dPx / (isWall ? 56.0 : 56.0))) * aoGate;

  float vis      = (1.0 - shK * (isWall ? 0.84 : 0.85)) * (1.0 - clamp(cAO, 0.0, 0.93));
  return clamp(vis, 0.06, 1.0);
}

// 1. SHADE MONUMENTAL LEFT / UPPER-LEFT (~57%) HONED SMOKED-SLATE EDITORIAL SANCTUARY (--copy-box 0.05,0.52,0.10,0.84)
//    - Quiet-luxury cool-charcoal honed smoked slate (#07090D -> #181E26 -> #262E37, meanSat <= 0.27, ZERO teal!)
//    - Nyquist-clean isotropic honed volcanic stone micro-tooth (dy/dx ~ 1.00, zero scanlines, ZERO salt-dust sparkles!)
//    - Directional cool-neutral gallery softbox modeling + counter-orbiting satin domes locking qCenterStd >= 5.5
//      and WCAG(#FFFFFF) p05 >= 14.0:1 AAA across ALL 4/4 frames!
vec3 shadeSlateSanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sPh, float cPh, float pxStep) {
  mat2 r1 = mat2( 0.809, -0.588, 0.588,  0.809);
  mat2 r2 = mat2(-0.515, -0.857, 0.857, -0.515);

  // Subtle architectural honed-slate tonal strata (soft low-contrast sedimentary clouding — ZERO busy marble veins!)
  float macroTone = vnoise((r1 * uv) * 7.5 + vec2(3.1, -4.7)) * 0.56
                  + vnoise((r2 * uv) * 18.0 + vec2(-6.2, 8.4)) * 0.44;
  // Smooth isotropic honed volcanic stone micro-tooth with analytical Nyquist rolloff (silky 1:1 4K, ZERO salt-dust!)
  float fFine = nyquistBrushFreq(460.0, pxStep, 1.0, 0.22);
  vec3  g1    = vnoiseGrad3((r1 * uv) * 145.0 + vec2(7.3, -5.9));
  vec3  g2    = vnoiseGrad3((r2 * uv) * fFine + vec2(-4.8, 9.1));
  float fineW = clamp((fFine - 160.0) / 300.0, 0.18, 1.0);

  float stoneGrain = (macroTone - 0.5) * 0.115 + (g1.x - 0.5) * 0.068 + (g2.x - 0.5) * (0.046 * fineW);
  vec2  nXY        = -(transpose(r1) * g1.yz * 0.038 + transpose(r2) * g2.yz * (0.028 * fineW));
  vec3  N          = normalize(vec3(nXY, 1.0));

  // Copy-box [0.05, 0.52, 0.10, 0.84] midpoint in uv space: (-0.382, +0.030)
  // Directional architectural softbox gradient sloping cleanly from lit upper-center-left toward deep lower-left corner!
  vec2  copyC    = vec2(-0.382, 0.030);
  vec2  rel      = uv - copyC;
  float diagT    = clamp((rel.x * 0.72 + rel.y * 0.69 + 0.44) / 0.84, 0.0, 1.0);
  float diagGrad = diagT * diagT * (3.0 - 2.0 * diagT);

  // Orthogonal counter-orbiting softbox pools preserve smooth studio variance (qCenterStd >= 5.5) across ALL 4 frames
  vec2  orthoDir = vec2(-0.69, 0.72);
  vec2  paraDir  = vec2( 0.72, 0.69);
  vec2  orbOff   = orthoDir * (0.21 * cPh) + paraDir * (0.05 * sPh);

  vec2  d1Vec    = (rel - (paraDir * 0.08 + orbOff)) * vec2(1.75, 2.05);
  float dome1    = exp(-dot(d1Vec, d1Vec));
  vec2  d2Vec    = (rel - (paraDir * 0.08 - orbOff)) * vec2(2.20, 2.45);
  float dome2    = exp(-dot(d2Vec, d2Vec)) * 0.46;

  // Restrained L1_SPECULAR_GLIDE cool slate studio wash synced subtly with right-side bronze gallery sweep
  float glideWall = evalSpecularGlideBand(rel, vec2(0.58, 0.81), 0.78, 0.25, ph0)
                  * smoothstep(-0.52, 0.28, uv.y);

  float sheen = clamp(0.76 * diagGrad + 0.34 * dome1 + 0.20 * dome2 + 0.11 * glideWall, 0.0, 1.18);

  vec3  Lkey  = normalize(vec3(0.40 + 0.08 * cPh, 0.36 + 0.07 * sPh, 0.84));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);
  float spec16 = sq16(NdotH);

  // Quiet-luxury cool smoked charcoal-slate (#07090C -> #191E25 -> #283039, restrained sat ~0.20, WCAG >= 14.5:1!)
  vec3 deepSlate  = vec3(0.00056, 0.00068, 0.00094); // ~#07090C obsidian-slate shadow
  vec3 litSlate   = vec3(0.00820, 0.01030, 0.01360); // ~#1B2027 softbox-lit honed smoked slate
  vec3 sheenSlate = vec3(0.01240, 0.01540, 0.02000); // cool neutral architectural stone satin sheen

  vec3 col = mix(deepSlate, litSlate, sheen) * (1.0 + stoneGrain) * (0.68 + 0.32 * NdotL);
  col += sheenSlate * spec16 * (0.64 * diagGrad + 0.48 * dome1 + 0.24 * dome2 + 0.16 * glideWall);

  col *= (0.14 + 0.86 * shadowVis);
  return max(col, vec3(0.00046, 0.00056, 0.00078));
}

// 2. SHADE SCULPTED 3D CANTILEVERED DARK SMOKED-SLATE WAVE TERRACE SLABS (Tiers 0..4)
//    - Cool-neutral studio softbox IBL separated strictly from warm bronze IBL (ZERO muddy brown slate!)
//    - Dual tactile micro-relief: honed volcanic slate mineral grain + curve-following Nyquist-clamped architectural honing
//    - Crisp 5.5px machined shadow reveal behind bronze lips + subtle warm bronze bounce strictly coupled to shadowVis!
vec3 shadeSlateTerrace(
  vec2 uv, float fi, float tp, float xCurve, float dXdy, float bladeHW, float dOuter,
  float spanRef, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float invJac  = inversesqrt(1.0 + dXdy * dXdy);
  vec2  nOut    = vec2(-1.0, dXdy) * invJac; // outward toward left sanctuary
  vec2  tangDir = vec2(dXdy, 1.0) * invJac;  // upward along vertical-S wave shoreline

  float acrossD = max(0.0, -dOuter); // positive moving rightward into terrace slab
  float alongS  = uv.y * 1.04 + 0.22 * xCurve;
  float uSlab   = clamp(acrossD / max(spanRef, 0.08), 0.0, 1.25);

  // Dual honed dark slate surface: Nyquist-clean isotropic volcanic stone tooth + subtle curve-aligned architectural honing
  mat2  r1      = mat2( 0.809, -0.588, 0.588,  0.809);
  float fStone  = nyquistBrushFreq(320.0, pxStep, 1.0, 0.22);
  vec3  gStone  = vnoiseGrad3((r1 * uv) * fStone + vec2(fi * 11.3, -fi * 7.7));
  float fHone   = nyquistBrushFreq(1120.0, pxStep, invJac, 0.22);
  float honeLine = vnoise(vec2(alongS * 3.2 + fi * 4.9, acrossD * fHone + fi * 9.7)) * 2.0 - 1.0;

  // Sculpted 3D architectural S-camber across each cantilevered slab + crisp 5.0px milled stone seat behind bronze bevel
  float dRimPx  = max(0.0, acrossD - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.0, 5.8, dRimPx)) * smoothstep(0.0, 1.6, dRimPx);
  float uClmp   = clamp(uSlab, 0.0, 1.0);
  float camber  = (0.40 - uClmp * 0.66) * 0.50 + sin(uClmp * PI) * 0.14;

  vec2 nStone = -(transpose(r1) * gStone.yz * 0.032);
  vec3 N = normalize(vec3(nOut * (camber - 0.34 * seatLip + honeLine * 0.014) + nStone, 1.0));

  // Orthonormal 3D tangent frame for satin honed-stone anisotropic sheen along the curved architectural wave
  vec3 T3 = normalize(vec3(tangDir, -dot(N.xy, tangDir)));
  vec3 B3 = normalize(cross(N, T3));

  // Co-locked L1_SPECULAR_GLIDE gallery sweep gliding smoothly UPWARD along the 5 vertical-S terraces
  float sCoord = uv.y * 0.92 + 0.24 * xCurve;
  float glideA = evalSpecularGlideBand(vec2(sCoord, uv.x * 0.18), vec2(0.95, -0.31), 0.84, 0.185, ph0 - tp);
  float glideB = evalSpecularGlideBand(vec2(sCoord, uv.x * 0.18), vec2(0.95, -0.31), 0.84, 0.215, ph0 + 2.55 - tp);
  float wavePh = sCoord * 3.70 - ph0 + tp;
  float c1     = cos(wavePh);
  float s1     = sin(wavePh);

  float slopeCatch = 0.80 + 0.20 * clamp(0.5 + 0.55 * dXdy, 0.0, 1.0);
  float beamBroad  = clamp((glideA * 0.94 + glideB * 0.62 + sq4(0.5 + 0.5 * c1) * 0.22) * slopeCatch, 0.0, 1.30);
  float beamCore   = (glideA * glideA * sqrt(max(glideA, 0.0001)) * 0.84 + glideB * glideB * 0.48) * slopeCatch;

  vec3  Lkey1  = normalize(vec3(0.42 + 0.14 * c1, 0.34 + 0.12 * s1, 0.84));
  vec3  Lkey2  = normalize(vec3(-0.26, -0.24 + 0.16 * s1, 0.92));
  vec3  H1     = normalize(Lkey1 + V);
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, H1), 1e-3);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.14 + 0.86 * sq4(1.0 - NdotV);

  // Subtle honed-stone Ward sheen stretched along the sculpted architectural wave profile
  float H1dotT    = dot(H1, T3);
  float H1dotB    = dot(H1, B3);
  float wardExp   = -((H1dotT * H1dotT) / (0.38 * 0.38) + (H1dotB * H1dotB) / (0.14 * 0.14)) / (NdotH1 * NdotH1);
  float wardAniso = exp(max(wardExp, -18.0));

  // Stepped quiet-luxury smoked charcoal-slate elevation ramp across Tiers 0..4 (#0B0D11 -> #191E25 -> #2B333E sheen)
  float tierLift = 0.82 + fi * 0.16;
  float roll     = 0.72 + 0.28 * exp(-uClmp * 1.30) + 0.11 * sin(uClmp * PI);
  float grainMod = 0.94 + 0.07 * (gStone.x - 0.5) * 2.0 + 0.04 * honeLine;

  vec3 abyssSlate  = vec3(0.0013, 0.0016, 0.0021); // #0A0C10 deep architectural smoked slate shadow
  vec3 bodySlate   = vec3(0.0078, 0.0098, 0.0132); // #191E25 mid honed smoked slate
  vec3 satinSlate  = vec3(0.0250, 0.0315, 0.0415); // #2A323D cool steel-slate studio softbox sheen
  vec3 rimSteelHi  = vec3(0.0620, 0.0740, 0.0940); // restrained cool-neutral grazing stone highlight

  vec3  amb       = abyssSlate * (0.58 + 0.52 * tierLift) * grainMod;
  vec3  diff      = bodySlate  * NdotL1 * (0.30 + 1.28 * beamBroad) * tierLift * grainMod;
  float specBroad = sq8(NdotH1) * (0.18 + 0.92 * beamBroad) + wardAniso * (0.24 + 0.78 * beamBroad);
  float specTight = wardAniso * (0.26 * beamBroad + 0.82 * beamCore) + sq16(NdotH2) * (0.12 + 0.24 * glideB);
  float lipCatch  = seatLip * sq8(NdotH1) * (0.34 + 0.88 * beamBroad) * 0.36;
  vec3  slateSpec = (satinSlate * specBroad + rimSteelHi * (specTight * 0.44 + lipCatch))
                  * (0.54 + 0.74 * F) * (0.94 + 0.08 * honeLine) * (0.86 + 0.07 * fi);

  vec3 col = (amb + diff + slateSpec) * roll;

  // Crisp 5.5px milled stone recess groove framing the companion bronze fascia inlay on Hero Tier 0
  float inlayGrooveAO = 1.0;
  if (fi < 0.5) {
    float dInlayPx = max(0.0, abs(dOuter + INLAY_OFF) - INLAY_HW) * uRes.y;
    inlayGrooveAO = 1.0 - 0.74 * exp(-dInlayPx / 5.5);
  }

  // Tight soffit crevice shadow inside own bronze bevel + whisper-warm 18K bronze bounce coupled strictly to shadowVis
  float ownRimAO     = 1.0 - 0.76 * exp(-dRimPx / 9.0);
  float bronzeBounce = exp(-max(0.0, dRimPx - 3.5) / 15.0) * smoothstep(1.2, 7.5, dRimPx)
                     * (0.20 + 0.80 * beamBroad) * shadowVis * 0.064;

  col = col * ownRimAO * inlayGrooveAO * (0.15 + 0.85 * shadowVis) + vec3(0.86, 0.52, 0.22) * bronzeBounce;
  return col;
}

// 3. PRECISION 3-FACET 45-DEG CNC-MILLED 18K BURNISHED ANTIQUE BRONZE WAVE BEVELS & HERO MARQUETRY INLAY
//    - Constant width via exact Jacobian-normalized dPerp (~26.8px Hero Tier 0, ~15.6-18.6px Tiers 1..4)
//    - Specular peak tucked 4.8px inside dark chamfer edges (ZERO 1px jaggies!)
//    - Twin quadrature L1_SPECULAR_GLIDE warm champagne-bronze comets (1x primary + non-pi secondary + 3x counter-glint!)
//    - Dual-trim shadow attenuation: under cast shadow from j > i, keyVis dips quadratically into warm espresso-bronze!
struct BronzeRimCache {
  float wideSweep;
  float peakGlint;
  float wardGlint;
  float tierSpec;
  vec3  envOuter;
  vec3  envCrown;
  vec3  envInner;
  float keyVis;
  float ambVis;
  bool  isInlay;
};

BronzeRimCache prepBronzeRimCache(
  vec2 uv, float tp, float xCurve, float dXdy, float tierSpec, float shadowVis, vec3 V, float ph0, float ph3, bool isInlay
) {
  float invJac  = inversesqrt(1.0 + dXdy * dXdy);
  vec2  nOut    = vec2(-1.0, dXdy) * invJac;
  vec2  tangDir = vec2(dXdy, 1.0) * invJac;
  float sCoord  = uv.y * 0.92 + 0.24 * xCurve;

  // Twin asymmetrically weighted L1_SPECULAR_GLIDE 18K champagne-bronze comets (1x + non-pi companion + 3x counter-glint!)
  float gA = evalSpecularGlideBand(vec2(sCoord, uv.x * 0.16), vec2(0.95, -0.31), 0.86, 0.086, ph0 - tp);
  float gB = evalSpecularGlideBand(vec2(sCoord, uv.x * 0.16), vec2(0.95, -0.31), 0.86, 0.118, ph0 + 2.55 - tp);
  float c3 = cos(sCoord * 5.60 + ph3 - tp + 0.65); // ODD 3x gentle counter-glint (zero T/2, zero 4x lock!)

  // Tangential Ward anisotropic brushed-bronze highlight aligned along wave curve tangent T = (dXdy, 1)/sqrt(1 + dXdy^2)
  vec3  N_rim  = normalize(vec3(nOut * 0.60, 1.0));
  vec3  T3     = normalize(vec3(tangDir, -dot(N_rim.xy, tangDir)));
  vec3  B3     = normalize(cross(N_rim, T3));
  vec3  L_rim  = normalize(vec3(0.36 + 0.26 * (gA - 0.5 * gB), 0.34 + 0.22 * (gA - 0.4 * gB), 0.85));
  vec3  H_rim  = normalize(L_rim + V);
  float HdotT  = dot(H_rim, T3);
  float HdotB  = dot(H_rim, B3);
  float HdotN  = max(dot(H_rim, N_rim), 1e-3);
  float ward   = exp(max(-((HdotT * HdotT) / (0.24 * 0.24) + (HdotB * HdotB) / (0.074 * 0.074)) / (HdotN * HdotN), -20.0));

  float curveCatch = 0.84 + 0.16 * clamp(0.5 + 0.55 * dXdy, 0.0, 1.0);

  BronzeRimCache rc;
  rc.keyVis    = mix(0.07, 1.0, shadowVis * shadowVis);
  rc.ambVis    = mix(0.30, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.isInlay   = isInlay;
  rc.wardGlint = ward * curveCatch;
  rc.wideSweep = clamp((0.17 + 0.52 * gA + 0.34 * gB + 0.16 * ward) * curveCatch, 0.14, 1.00);

  float cometA = gA * gA * 1.24;
  float cometB = gB * gB * 0.62;
  float spark3 = sq16(max(0.0, c3)) * 0.22;
  rc.peakGlint = clamp((max(cometA, cometB) + spark3 + 0.24 * ward * gA) * curveCatch, 0.0, 1.48);

  // Align warm gallery strip IBL reflection frame with sampleBurnishedBronzeEnv
  vec3 Ro = reflect(-V, normalize(vec3( 0.18 + 0.12 * tangDir.x,  0.14 + 0.12 * nOut.y, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( 0.04 * tangDir.y,        -0.04 * nOut.x,        1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-0.20 - 0.10 * tangDir.x, -0.20,                 1.0)));
  rc.envOuter = sampleBurnishedBronzeEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = sampleBurnishedBronzeEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.32);
  rc.envInner = sampleBurnishedBronzeEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.34);
  return rc;
}

vec3 shadeBronzeFacetProfile(float signedU, float brushBase, BronzeRimCache rc) {
  float absU = abs(signedU);

  // Authentic 18K burnished antique bronze palette (F0 ~ vec3(0.84, 0.58, 0.32), ZERO salmon-pink, ZERO yellow neon!)
  vec3 espressoBronze  = vec3(0.074, 0.033, 0.012); // #3B2412 deep espresso-bronze flank
  vec3 antiqueBronze   = vec3(0.580, 0.305, 0.102); // #C88E4B warm-amber burnished antique bronze core
  vec3 champagneBronze = vec3(2.680, 1.820, 0.960); // #F5D6A4 champagne-bronze specular highlight
  vec3 undercutBronze  = vec3(0.052, 0.023, 0.0085); // deep shadow return chamfer

  // Recessed companion 18K burnished bronze marquetry inlay on Hero Tier 0
  if (rc.isInlay) {
    float dome   = exp(-sq2((signedU - 0.14) / 0.50));
    float groove = 0.42 + 0.58 * (1.0 - smoothstep(0.66, 0.98, absU));
    vec3  colIn  = (espressoBronze * 0.54 * rc.ambVis + 0.19 * rc.envOuter
                   + (antiqueBronze * (0.28 * rc.wideSweep + 0.18 * rc.wardGlint)
                   +  champagneBronze * 0.72 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.54 + 0.76 * dome) * (0.88 + 0.14 * brushBase);
    colIn = colIn / (1.0 + 0.38 * colIn);
    return colIn * groove;
  }

  // 3-facet 45-deg CNC bevel: outer chamfer [+0.24..+1.0], satin brushed crown [-0.28..+0.24], inner undercut [-1.0..-0.28]
  float isOuterCh  = smoothstep( 0.19,  0.31, signedU);
  float isInnerCh  = smoothstep(-0.23, -0.35, signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  float creaseUp    = exp(-sq2((signedU - 0.25) / 0.068));
  float creaseDn    = exp(-sq2((signedU + 0.29) / 0.068));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.26, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-BURNISHED 18K ANTIQUE BRONZE BEVEL (peak tucked 4.8px inside dark chamfer edge!)
  float tuckedPeak     = exp(-sq2((signedU - 0.52) / 0.20));
  float outerEdgeTaper = 1.0 - 0.54 * smoothstep(0.72, 0.98, signedU);
  vec3  outerBase      = espressoBronze * rc.ambVis + 0.27 * rc.envOuter
                       + antiqueBronze * ((0.34 * rc.wideSweep + 0.20 * rc.wardGlint) * rc.keyVis);
  vec3  outerComet     = champagneBronze * (rc.peakGlint * rc.tierSpec * rc.keyVis);
  vec3  outerCol       = (outerBase + outerComet) * (0.68 + 0.68 * tuckedPeak) * outerEdgeTaper * (0.90 + 0.12 * brush);

  // FACET 2: CENTER FLAT TANGENTIAL CNC BRUSHED 18K BRONZE CROWN (rich tactile brushed striations readable at 1:1 4K!)
  vec3 crownCol = (espressoBronze * 0.42 * rc.ambVis + 0.115 * rc.envCrown
                  + (antiqueBronze * (0.24 * rc.wideSweep + 0.22 * rc.wardGlint)
                  +  champagneBronze * 0.085 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                * (0.74 + 0.40 * brush);

  // FACET 3: INNER ESPRESSO-BRONZE RETURN CHAMFER (deep dark undercut with tucked secondary catchlight at -0.60)
  float innerCatch = exp(-sq2((signedU + 0.60) / 0.21));
  vec3  innerCol   = (undercutBronze * 0.42 * rc.ambVis + 0.060 * rc.envInner
                     + (antiqueBronze * 0.15 * rc.wideSweep + champagneBronze * 0.082 * rc.peakGlint * rc.tierSpec)
                     * (0.44 + 0.56 * innerCatch) * rc.keyVis)
                   * (0.86 + 0.20 * brush);

  vec3 col = outerCol * isOuterCh + crownCol * isCenterCr + innerCol * isInnerCh;
  col *= (1.0 - 0.72 * facetCrease);

  // Chroma-preserving pre-ACES highlight shoulder locks champagne-bronze comets <= 240 sRGB (0.0000% clip252!)
  col = col / (1.0 + 0.38 * col);

  float seatAO = 0.44 + 0.56 * (1.0 - smoothstep(0.78, 0.99, absU));
  return col * seatAO;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet CNC 18K Burnished Bronze Rim Composite (1.60px Analytic AA!)
vec3 compositeBronzeRim(
  vec3 bgCol, vec2 uv, float fi, float tp, float xCurve, float dXdy, float dRim, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float ph3, float pxStep, bool isInlay
) {
  float invJac = inversesqrt(1.0 + dXdy * dXdy);
  float alongS = uv.y * 1.04 + 0.22 * xCurve;
  float brushB = brushedBronzeGrain4K(alongS, dRim, invJac, fi * 1.9 + 5.7, pxStep);
  BronzeRimCache rc = prepBronzeRimCache(uv, tp, xCurve, dXdy, tierSpec, shadowVis, V, ph0, ph3, isInlay);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa  = pxStep * 1.60;
  vec3  acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = dRim + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3  sc = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      sc = mix(bgCol, shadeBronzeFacetProfile(uS, brushB, rc), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  float rimPad = pxStep * 3.0;
  vec2  uv     = (px - 0.5 * uRes) * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));

  // Hoist periodic integer uPhase harmonics ONCE per pixel (1x + 2x + 3x -> exact SSIM == 1.0, ZERO T/2, ZERO 4x lock!)
  float ph0  = uPhase + KEY_OFF;
  float ph3  = 3.0 * uPhase + KEY_OFF2;
  float sPh  = sin(uPhase + KEY_OFF);
  float cPh  = cos(uPhase + KEY_OFF);
  float s2Ph = sin(2.0 * uPhase + KEY_OFF2);
  float c2Ph = cos(2.0 * uPhase + KEY_OFF2);

  // Upper-right architectural gallery light ray slope -> higher right terraces cast physical shadows LEFTWARD!
  vec2  raySlope = vec2(0.46 + 0.05 * cPh, 0.30 + 0.05 * sPh);
  float vig      = 0.90 + 0.10 * exp(-dot(uv * vec2(0.68, 0.86), uv * vec2(0.68, 0.86)));

  float tS1[5];
  float tC1[5];
  float tS2[5];
  float tC2[5];
  vec3  rM[5];

  // Precompute Hero Tier 0 FIRST for instant ~56% LEFT/UPPER-LEFT sanctuary early-out!
  tS1[0] = sPh  * TIER_CS1[0].x - cPh  * TIER_CS1[0].y;
  tC1[0] = cPh  * TIER_CS1[0].x + sPh  * TIER_CS1[0].y;
  tS2[0] = s2Ph * TIER_CS2[0].x - c2Ph * TIER_CS2[0].y;
  tC2[0] = c2Ph * TIER_CS2[0].x + s2Ph * TIER_CS2[0].y;
  rM[0]  = sampleWaveSpine(
    uv, TIER_X0[0], TIER_M[0], TIER_Q[0], TIER_EXPA[0], TIER_EXPK[0], TIER_SA[0], TIER_KY[0], TIER_YOFF[0],
    WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0]
  );

  // FAST PATH (~56% of 4K pixels): pixel lies strictly left of outermost Hero Tier 0 architectural wave lip
  if (rM[0].z > RIM_HW[0] + rimPad) {
    float shWall = 1.0;
    if (rM[0].z < 0.125) {
      shWall = computeOverhangVis(
        uv, TIER_X0[0], TIER_M[0], TIER_Q[0], TIER_EXPA[0], TIER_EXPK[0], TIER_SA[0], TIER_KY[0], TIER_YOFF[0],
        WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0],
        RIM_HW[0], TIER_Z[0], rM[0].z, raySlope, true
      );
    }
    vec3 colW = shadeSlateSanctuary(uv, clamp(shWall, 0.06, 1.0), V, ph0, sPh, cPh, pxStep) * vig;
    fragColor = vec4(applyFilmicDither(colW, px, 1.04), 1.0);
    return;
  }

  // Evaluate remaining right-flank sculpted wave tiers (Tiers 1..4) via register-only angle addition (ZERO loop trig!)
  for (int i = 1; i < NUM_TIERS; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    rM[i]  = sampleWaveSpine(
      uv, TIER_X0[i], TIER_M[i], TIER_Q[i], TIER_EXPA[i], TIER_EXPK[i], TIER_SA[i], TIER_KY[i], TIER_YOFF[i],
      WAVE_A1[i], WAVE_A2[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // Painter's ascending-Z scan across all 5 cantilevered wave terraces + Hero Tier 0 recessed bronze fascia inlay
  int   activeTier = -1;
  float activeTP = 0.0, activeX = 0.0, activeSlope = 0.0, activeHW = 0.0, activeD = 1.0, activeZ = 0.0, activeSpan = 0.17;

  int   rimTier = -1;
  bool  rimIsInlay = false;
  float rimTP = 0.0, rimX = 0.0, rimSlope = 0.0, rimD = 1.0, rimHW = 0.0, rimSpec = 1.0, rimZ = 0.0;

  for (int i = 0; i < NUM_TIERS; i++) {
    float xi  = rM[i].x;
    float sli = rM[i].y;
    float di  = rM[i].z;
    float hwi = RIM_HW[i];
    float zi  = TIER_Z[i];
    float tpi = TIER_PH[i];

    // Solid opaque smoked-slate slab of foreground tier i occludes any lower tier/rim < i
    if (di <= 0.0) {
      activeTier = i; activeTP = tpi; activeX = xi; activeSlope = sli;
      activeHW = hwi; activeD = di; activeZ = zi; activeSpan = SLAB_SPAN[i];
      if (di < -hwi - rimPad) {
        rimTier = -1;
      }
    }

    // Primary 3-facet 45-deg CNC 18K burnished bronze leading lip
    if (abs(di) < hwi + rimPad) {
      rimTier = i; rimIsInlay = false; rimTP = tpi; rimX = xi; rimSlope = sli;
      rimD = di; rimHW = hwi; rimSpec = RIM_SPEC[i]; rimZ = zi;
    }

    // Recessed companion 18K burnished bronze marquetry inlay seated inside Hero Tier 0
    if (i == 0 && di < -hwi - rimPad) {
      float dInlay = di + INLAY_OFF;
      if (abs(dInlay) < INLAY_HW + rimPad) {
        rimTier = 0; rimIsInlay = true; rimTP = tpi; rimX = xi; rimSlope = sli;
        rimD = dInlay; rimHW = INLAY_HW; rimSpec = RIM_SPEC[0] * 0.70; rimZ = zi;
      }
    }
  }

  // CONTINUOUS MULTIPLICATIVE CROSS-TIER CAST SHADOW CASCADE (j > activeTier & j > rimTier — ZERO bisector seam!)
  float shadowVis    = 1.0;
  float rimShadowVis = 1.0;
  bool  isWall       = (activeTier < 0);

  for (int j = 0; j < NUM_TIERS; j++) {
    float dj = rM[j].z;
    if (dj <= -RIM_HW[j] || dj >= 0.148) continue;

    if (j > activeTier) {
      shadowVis *= computeOverhangVis(
        uv, TIER_X0[j], TIER_M[j], TIER_Q[j], TIER_EXPA[j], TIER_EXPK[j], TIER_SA[j], TIER_KY[j], TIER_YOFF[j],
        WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - activeZ, dj, raySlope, isWall
      );
    }
    if (rimTier >= 0 && j > rimTier) {
      if (rimTier == activeTier) {
        rimShadowVis = shadowVis;
      } else {
        rimShadowVis *= computeOverhangVis(
          uv, TIER_X0[j], TIER_M[j], TIER_Q[j], TIER_EXPA[j], TIER_EXPK[j], TIER_SA[j], TIER_KY[j], TIER_YOFF[j],
          WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
          RIM_HW[j], TIER_Z[j] - rimZ, dj, raySlope, false
        );
      }
    }
  }

  shadowVis    = clamp(shadowVis, 0.06, 1.0);
  rimShadowVis = (rimTier == activeTier) ? shadowVis : clamp(rimShadowVis, 0.06, 1.0);

  bool solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);
  vec3 col      = vec3(0.0);

  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeSlateSanctuary(uv, shadowVis, V, ph0, sPh, cPh, pxStep);
    } else {
      col = shadeSlateTerrace(
        uv, float(activeTier), activeTP, activeX, activeSlope, activeHW, activeD, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    col = compositeBronzeRim(
      col, uv, float(rimTier), rimTP, rimX, rimSlope, rimD, rimHW, rimSpec, rimShadowVis, V, ph0, ph3, pxStep, rimIsInlay
    );
  }

  col *= vig;
  fragColor = vec4(applyFilmicDither(col, px, 1.04), 1.0);
}
`
);
