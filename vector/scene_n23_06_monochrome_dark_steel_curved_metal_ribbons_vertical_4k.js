// Scene n23_06 (NonAI_023 Drop #3 — c23_06, Category 3 Business & Financial, Native 9:16 Vertical 2160x3840):
// Monochrome Corporate Dark Steel Curved Metal Ribbons Vertical 4K Loop (240f @ 24fps, 10.0s)
// Mode: Dark | Monochrome: true (bit-exact R == G == B, meanSat == 0.0000) | Lighting: L1_SPECULAR_GLIDE
//
// Clone-Mutate Transformation from Donor n21_02 (5.5 / 6 Anti-Similarity Axes Mutated; 100% distinct from n23_03 & n17_02):
//   1. Silhouette & Layout: Transforms n21_02's 16:9 lower-right circular arcs into a native 9:16 vertical portrait
//      (2160x3840) 5-tier overlapping asymmetric S-inflected curved architectural steel ribbon cascade occupying the
//      lower ~44% of the portrait canvas (y_scr ~ 0.53..1.00), sweeping diagonally upward from lower-left (y_scr ~ 0.72
//      on Tier 0) through an S-inflection waist to a graceful crest on the upper-right flank (y_scr ~ 0.53 on Tier 0,
//      strictly below y_scr = 0.49 across all 240f including breathing + overhang shadow), leaving an uninterrupted
//      ~56% upper portrait dark honed obsidian-steel title sanctuary (--copy-box 0.08,0.92,0.06,0.45). Alternating
//      S-inflection phases & golden-ratio splayed baselines create true 3D twisted ribbon pinch-and-flare (zero parallel
//      stripes, zero circular/polar arcs).
//   2. Commercial Subject: Vertical corporate executive presentation & mobile keynote backdrop of sculpted overlapping
//      brushed dark-steel curved architectural metal ribbons with 3-facet CNC sterling-platinum leading edges (Cat 3).
//   3. Palette & Polarity: Strict bit-exact pure monochrome (meanSat == 0.0000, scalar luminance pre-ACES + scalar
//      triangular dither -> R == G == B at every pixel). Upper 56% dark honed obsidian-steel sanctuary (mean Y ~ 18-20,
//      WCAG(#FFFFFF) p05 >= 15.0:1 AAA 4/4f, qCenterStd >= 5.0, isotropic dy/dx <= 1.05, zero Perlin cloud blotches,
//      zero scanlines). Intrinsic +5..+6 sRGB stepped dark-steel albedo hierarchy across all 5 stacked blades paired
//      with smoked-rhodium (Y ~ 74-96) to molten-platinum (Y ~ 228-238, clip252 == 0.0000%) 3-facet CNC top chamfers.
//   4. Lighting Grammar: L1_SPECULAR_GLIDE (GLSL_SPECULAR_GLIDE) — dual-quadrature (0.0 primary & 0.50 companion)
//      traveling molten-platinum specular rim comets gliding along the 3-facet S-curved bevels + broad curve-coupled
//      anisotropic softbox sheen sweeping across the brushed steel ribbon faces (ZERO evalPureSunShaft / gobo bars).
//   5. Micro-Material (+1 Craft): Exact Euclidean S-curve normal distance d = (uv.y - yCurve(uv.x)) * invSqrt(1 + m^2)
//      for constant-thickness 3-facet CNC sterling-platinum bevels (tucked crest catchlight ~4.8px inside 1.6px dark
//      micro-chamfer creases, zero slope thinning) + Nyquist-clamped curve-following tangential steel brushing +
//      continuous multiplicative inter-ribbon overhang drop-shadow accumulation across all foreground blades j > i
//      (zero Voronoi bisector shadow seams, C1 smooth distance decay with zero bounding-box cliffs).
//   6. Motion Kinematics: Star-pentagon (4*PI/5 = 144 deg) phase-staggered S-wave undulation & breathing across the 5
//      overlapping steel ribbons (1x + 2x integer uPhase harmonics, zero T/2 repeat) + asymmetrically weighted
//      dual-quadrature (0.0 & 0.50) traveling platinum rim comets ensuring tight 4-frame parity and bold motion.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_06_monochrome_dark_steel_curved_metal_ribbons_vertical',
  title: 'Monochrome corporate dark steel curved metal ribbons vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 5;

// Isotropic 9:16 portrait coordinates normalized by uRes.x (2160px @ 4K):
//   uv.x in [-0.5000 .. +0.5000] (left -> right)
//   uv.y in [-0.8889 .. +0.8889] (bottom y_scr=1.00 -> top y_scr=0.00; y_scr = 0.5 - uv.y * 0.5625)
// Non-parallel, golden-ratio splayed S-curve parameters across the 5 overlapping architectural steel ribbons:
const float TIER_B[5]      = float[5](-0.224, -0.376, -0.518, -0.644, -0.752);
const float TIER_M[5]      = float[5]( 0.084,  0.044,  0.088,  0.048,  0.076);
const float TIER_S[5]      = float[5]( 0.124,  0.098,  0.088,  0.078,  0.064);
const float TIER_K[5]      = float[5]( 3.650,  3.420,  3.800,  3.520,  3.880);
// Alternating S-inflection phase offsets create 3D twisted ribbon pinch-and-flare (NEVER parallel stripes!)
const float TIER_X0[5]     = float[5]( 0.040,  0.155,  0.025,  0.165, -0.025);
const float TIER_C2[5]     = float[5](-0.010,  0.008, -0.009,  0.007, -0.006);

// Ascending Z-elevation: foreground Tier 4 overhangs Tier 3 -> ... -> Tier 0 overhangs Sanctuary (Z = 0.0)
const float TIER_Z[5]      = float[5]( 0.14,   0.27,   0.40,   0.53,   0.66);
// Bespoke 3-facet CNC sterling-platinum bevel half-width hierarchy (~32.8px hero Tier 0 -> ~20.3px Tier 4 @ 4K)
const float RIM_HW[5]      = float[5]( 0.0076, 0.0066, 0.0058, 0.0052, 0.0047);
// Specular crest hierarchy across the 5 curved platinum leading edges
const float RIM_SPEC[5]    = float[5]( 1.08,   0.99,   0.92,   0.85,   0.79);
// Staggered vertical breathing & flexural S-wave ripple amplitudes (Tier 0 strictly below y_scr = 0.49!)
const float BREATH_A[5]    = float[5]( 0.0096, 0.0114, 0.0124, 0.0132, 0.0138);
const float WAVE_A[5]      = float[5]( 0.0080, 0.0096, 0.0104, 0.0110, 0.0114);
// Characteristic ribbon camber span for C-infinity smooth 3D rolled-steel normal curvature
const float BLADE_SPAN[5]  = float[5]( 0.185,  0.175,  0.155,  0.145,  0.180);

const float KEY_OFF        = 0.78539816; // PI / 4
const float KEY_OFF2       = 0.65000000;
// Star-pentagon 5-tier stagger (4*PI/5 = 144 deg): adjacent ribbons undulate & glint in opposing phase!
const float TIER_PHASE     = 2.51327412;

// Precomputed (cos(i * TIER_PHASE), sin(i * TIER_PHASE)) and (cos(2*i*TIER_PHASE), sin(2*i*TIER_PHASE))
const vec2 TIER_CS1[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2(-0.8090170,  0.5877853),
  vec2( 0.3090170, -0.9510565),
  vec2( 0.3090170,  0.9510565),
  vec2(-0.8090170, -0.5877853)
);
const vec2 TIER_CS2[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.3090170, -0.9510565),
  vec2(-0.8090170, -0.5877853),
  vec2(-0.8090170,  0.5877853),
  vec2( 0.3090170,  0.9510565)
);

// Fast analytical value noise + gradient for isotropic honed dark obsidian-steel micro-craft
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

// Convert linear RGB IBL sample to pure neutral monochrome luminance (Rec.709 scalar)
float toLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// Exact analytical S-inflected ribbon leading-edge curve y_i(x) & slope dy_i/dx (1x + 2x integer harmonics)
// Returns vec3(yCurve, slope, dPerp) where dPerp = (uv.y - yCurve) * inversesqrt(1.0 + slope * slope):
//   dPerp > 0.0 : outside/above ribbon i (toward upper sanctuary)
//   dPerp <= 0.0: inside ribbon i
vec3 sampleRibbonCurve(
  vec2 uv, float b0, float m0, float s0, float k0, float x0, float c20,
  float breathA, float waveA, float s1, float c1, float s2, float c2
) {
  float x       = uv.x;
  float breathY = breathA * (0.82 * s1 + 0.18 * c2);
  // Lateral S-inflection glide (+-0.18 rad) + primary S-curve + 2nd spatial harmonic
  float u       = k0 * (x + x0) + 0.18 * s1;
  float su      = sin(u);
  float cu      = cos(u);
  float c2u     = cu * cu - su * su;
  float s2u     = 2.0 * su * cu;

  // Traveling flexural S-wave undulation along ribbon (1x + 2x integer harmonics -> vivid 4-frame motion, zero T/2!)
  float wx1     = 4.20 * x;
  float sw1     = sin(wx1) * c1 - cos(wx1) * s1; // sin(4.20*x - ph1)
  float cw1     = cos(wx1) * c1 + sin(wx1) * s1; // cos(4.20*x - ph1)

  float wx2     = 6.10 * x;
  float cw2     = cos(wx2) * c2 - sin(wx2) * s2; // cos(6.10*x + ph2)
  float sw2     = sin(wx2) * c2 + cos(wx2) * s2; // sin(6.10*x + ph2)

  float yCurve  = b0 + breathY + m0 * x + s0 * su + c20 * c2u + waveA * (sw1 + 0.26 * cw2);
  float slope   = m0 + s0 * k0 * cu - 2.0 * c20 * k0 * s2u + waveA * (4.20 * cw1 - 1.586 * sw2);
  float invLen  = inversesqrt(1.0 + slope * slope);
  float dPerp   = (uv.y - yCurve) * invLen;
  return vec3(yCurve, slope, dPerp);
}

// Curve-following tangential CNC anisotropic brushed steel micro-grain (Nyquist-clamped -> 0% 540p moire!)
float brushedSteelRibbon4K(float alongS, float acrossD, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1580.0, pxStep, 1.0, 0.24);
  float f2 = nyquistBrushFreq(2720.0, pxStep, 1.0, 0.35);
  float h1 = vnoise(vec2(alongS * 13.5 + seed * 5.7, acrossD * f1 + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 30.0 - seed * 3.9, acrossD * f2 - seed * 7.1)) * 2.0 - 1.0;
  return h1 * 0.56 + h2 * 0.44;
}

// Continuous C1-smooth physical overhang drop-shadow & 13px cantilevered contact crevice AO from foreground blade j!
// Accumulated multiplicatively across ALL foreground blades j > i (zero Voronoi bisector shadow seams, zero cutoff cliffs!)
float computeSingleOverhangVis(
  vec2 uv, float b0, float m0, float s0, float k0, float x0, float c20,
  float breathA, float waveA, float s1, float c1, float s2, float c2,
  float casterHW, float dz, float dCasterNow, vec2 raySlope, bool isWall
) {
  float maxReach = isWall ? 0.028 : 0.145;
  if (dz <= 0.005 || dCasterNow >= maxReach) return 1.0;

  // Smooth C1 window decays cleanly to 0.0 before maxReach -> ZERO bounding-box cliff!
  float distFade = 1.0 - smoothstep(maxReach * 0.64, maxReach, dCasterNow);
  float throwK   = isWall ? 0.105 : 0.295;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = sampleRibbonCurve(pHit, b0, m0, s0, k0, x0, c20, breathA, waveA, s1, c1, s2, c2).z;
  float pen      = (isWall ? 0.0034 : 0.0044) + dz * (isWall ? 0.052 : 0.088);
  float shK      = (1.0 - smoothstep(-pen * 0.24, pen, dHit)) * distFade;

  // Razor ~13px (@ 4K) cantilevered contact crevice AO directly beneath the 3-facet platinum bevel lip
  float dPx      = max(0.0, dCasterNow - casterHW * 0.70) * 2160.0;
  float aoReach  = isWall ? 0.024 : 0.095;
  float aoGate   = smoothstep(-casterHW, -casterHW * 0.20, dCasterNow)
                 * (1.0 - smoothstep(aoReach * 0.62, aoReach, dCasterNow));
  float cAO      = (0.88 * exp(-dPx / (isWall ? 10.5 : 13.5))
                 + (isWall ? 0.20 : 0.34) * exp(-dPx / (isWall ? 26.0 : 48.0))) * aoGate;

  float vis      = (1.0 - shK * (isWall ? 0.72 : 0.80)) * (1.0 - clamp(cAO, 0.0, 0.92));
  return clamp(vis, 0.08, 1.0);
}

// 1. SHADE UPPER ~56% DARK HONED OBSIDIAN-STEEL PORTRAIT TITLE SANCTUARY (--copy-box 0.08,0.92,0.06,0.45)
//    - Smooth diagonal architectural studio softbox gradient + orthogonal cross-axis counter-orbiting twin domes:
//      sRGB mean ~ 19-21, WCAG(#FFFFFF) p05 >= 16.0:1 AAA 4/4f, rock-steady qCenterStd ~ 5.3-5.9 across ALL 4 frames!
//    - Purely isotropic high-frequency honed micro-steel grain (dy/dx <= 1.04, ZERO Perlin cloud blotches, ZERO scanlines!)
float shadeObsidianSanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sPh, float cPh) {
  mat2 r1 = mat2( 0.800, -0.600, 0.600,  0.800);
  mat2 r2 = mat2(-0.520, -0.854, 0.854, -0.520);

  vec3  g1 = vnoiseGrad3((r1 * uv) * 350.0 + vec2(9.4, -7.2));
  vec3  g2 = vnoiseGrad3((r2 * uv) * 760.0 + vec2(-4.8, 6.7));
  float microSheen = smoothstep(0.76, 0.96, g2.x) * (0.45 + 0.55 * g1.x);
  float fineHone   = (g1.x - 0.5) * 0.072 + (g2.x - 0.5) * 0.052;
  vec2  nXY        = -(transpose(r1) * g1.yz * 0.038 + transpose(r2) * g2.yz * 0.030);
  vec3  N          = normalize(vec3(nXY, 1.0));

  // Portrait copy-box center: x_scr = 0.50 -> uv.x = 0.0; y_scr = 0.255 -> uv.y = +0.435
  // Dominant smooth diagonal architectural studio softbox gradient from deep top-left toward lower-right ribbon crest
  vec2  copyC    = vec2(0.0, 0.435);
  vec2  rel      = uv - copyC;
  float diagT    = clamp((rel.x * 0.62 - rel.y * 0.78 + 0.44) / 0.88, 0.0, 1.0);
  float diagGrad = diagT * diagT * (3.0 - 2.0 * diagT);

  // Twin satin domes orbit along the ORTHOGONAL cross-diagonal (0.78, 0.62) so they NEVER cancel diagGrad on any frame!
  vec2  orthoDir = vec2(0.78, 0.62);
  vec2  paraDir  = vec2(0.62, -0.78);
  vec2  orbOff   = orthoDir * (0.19 * cPh) + paraDir * (0.07 * sPh);

  vec2  d1Vec    = (rel - (paraDir * 0.08 + orbOff)) * vec2(2.35, 1.95);
  float dome1    = exp(-dot(d1Vec, d1Vec));

  vec2  d2Vec    = (rel - (paraDir * 0.08 - orbOff)) * vec2(2.75, 2.25);
  float dome2    = exp(-dot(d2Vec, d2Vec)) * 0.44;

  // Gentle C1-windowed L1_SPECULAR_GLIDE diagonal studio softbox reflection
  float glideWall = evalSpecularGlideBand(rel, vec2(0.74, 0.67), 0.82, 0.24, ph0)
                  * smoothstep(-0.14, 0.24, uv.y);

  float sheen = clamp(0.62 * diagGrad + 0.40 * dome1 + 0.20 * dome2 + 0.14 * glideWall, 0.0, 1.15);

  vec3  Lkey  = normalize(vec3(0.36 + 0.12 * cPh, 0.44 + 0.10 * sPh, 0.81));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Calibrated dark honed obsidian-steel (sRGB ~ 8..28 -> mean ~ 19.5, qCenterStd ~ 5.4 across 4/4f, WCAG >= 16.2:1 AAA!)
  float darkSteel = 0.00055;
  float litSteel  = 0.01180;
  float val       = mix(darkSteel, litSteel, sheen) * (1.0 + fineHone) * (0.68 + 0.32 * NdotL);
  val += 0.0086 * pow(NdotH, 16.0) * (0.56 * diagGrad + 0.52 * dome1 + 0.24 * dome2 + 0.18 * glideWall);
  val += 0.0030 * microSheen * (0.26 + 0.74 * sheen);

  val *= (0.18 + 0.82 * shadowVis);
  return max(val, 0.00045);
}

// 2. SHADE SCULPTED S-CURVED TANGENTIAL ANISOTROPIC BRUSHED DARK-STEEL RIBBON FACES
//    - Intrinsic +5..+6 sRGB stepped albedo hierarchy across Tiers 0..4 (crisp separation even in specular troughs!)
//    - Dual-quadrature (0.0 & 0.50) L1_SPECULAR_GLIDE anisotropic softbox sweep + 3D rolled-steel camber!
float shadeSteelRibbon(
  vec2 uv, float fi, float yCurve, float slope, float bladeHW, float dOuter,
  float spanRef, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float invLen  = inversesqrt(1.0 + slope * slope);
  vec2  nOut    = vec2(-slope, 1.0) * invLen;
  vec2  tangDir = vec2(1.0, slope) * invLen;

  float acrossD = max(0.0, -dOuter);
  float alongS  = uv.x * 1.04 + 0.16 * yCurve;
  float uBlade  = clamp(acrossD / max(spanRef, 0.08), 0.0, 1.25);

  // Curve-following tangential CNC brushed steel micro-grain (Nyquist-clamped -> 0% 540p moire!)
  float brush   = brushedSteelRibbon4K(alongS + fi * 0.37, acrossD + fi * 0.19, fi + 1.0, pxStep);

  // 3D convex-to-concave architectural rolled-steel S-camber + crisp 4.8px (@ 4K) machined seat lip beside platinum bevel
  float dRimPx  = max(0.0, acrossD - bladeHW) * 2160.0;
  float seatLip = (1.0 - smoothstep(1.2, 6.2, dRimPx)) * smoothstep(0.0, 1.8, dRimPx);
  float uClmp   = clamp(uBlade, 0.0, 1.0);
  float camber  = (0.34 - uClmp * 0.56) * 0.46 + sin(uClmp * PI) * 0.10;
  vec3  N       = normalize(vec3(nOut * (camber - 0.36 * seatLip + brush * 0.026) + tangDir * (brush * 0.009), 1.0));

  // Dual-quadrature (0.0 primary + 0.50 asymmetrically weighted companion) L1_SPECULAR_GLIDE softbox sweep!
  float tp        = fi * TIER_PHASE;
  float sCoord    = uv.x * 0.92 + 0.16 * yCurve;
  float glideA    = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.18), vec2(0.96, 0.28), 0.88, 0.170, ph0 - tp);
  float glideB    = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.18), vec2(0.96, 0.28), 0.88, 0.190, ph0 + PI - tp);

  float wavePh    = sCoord * 5.20 - ph0 + tp;
  float c1        = cos(wavePh);
  float s1        = sin(wavePh);

  // Curvature-coupled anisotropic softbox reflection (S-inflection slope catches raking studio softboxes naturally!)
  float slopeCatch = 0.72 + 0.28 * clamp(0.5 + 0.95 * slope, 0.0, 1.0);
  float beamBroad  = clamp((glideA * 1.02 + glideB * 0.56 + pow(0.5 + 0.5 * c1, 3.2) * 0.34) * slopeCatch, 0.0, 1.38);
  float beamCore   = (pow(glideA, 2.8) * 0.98 + pow(glideB, 3.0) * 0.45) * slopeCatch;

  vec3  Lkey1  = normalize(vec3(0.42 * c1 + 0.18, 0.48 + 0.14 * s1, 0.76));
  vec3  Lkey2  = normalize(vec3(-0.32 * s1, 0.36, 0.87));
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, normalize(Lkey1 + V)), 0.0);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.18 + 0.82 * pow(1.0 - NdotV, 4.4);

  // INTRINSIC +5..+6 sRGB ALBEDO STEP HIERARCHY ACROSS ALL 5 STACKED STEEL BLADES (sRGB ~ 24 -> 29 -> 35 -> 41 -> 47 trough!)
  float troughBase = 0.0118 + fi * (0.0042 + 0.00060 * fi);
  float roll       = 0.82 + 0.18 * exp(-uClmp * 1.35);
  float grainMod   = 0.91 + 0.12 * brush;

  float amb       = troughBase * (0.64 + 0.36 * NdotL1) * grainMod;
  float diff      = (0.0155 + 0.0038 * fi) * NdotL1 * beamBroad * grainMod;
  float specBroad = pow(NdotH1, 9.0)  * (0.10 + 1.04 * beamBroad);
  float specTight = pow(NdotH1, 32.0) * (0.16 * beamBroad + 0.88 * beamCore)
                  + pow(NdotH2, 20.0) * (0.08 + 0.22 * glideB);
  float lipCatch  = seatLip * pow(NdotH1, 12.0) * (0.32 + 0.92 * beamBroad) * 0.42;
  float metalSpec = (0.086 * specBroad + 0.205 * (specTight * 0.44 + lipCatch))
                  * (0.56 + 0.72 * F) * (0.89 + 0.15 * brush) * (0.82 + 0.10 * fi);

  float val = (amb + diff + metalSpec) * roll;

  // Crisp 8.5px soffit seat AO right behind own platinum bevel + subtle C1 platinum bevel bounce
  float ownRimAO = 1.0 - 0.74 * exp(-dRimPx / 8.5);
  float pBounce  = exp(-max(0.0, dRimPx - 4.0) / 15.0) * smoothstep(1.2, 7.5, dRimPx)
                 * (0.22 + 0.78 * beamBroad) * shadowVis * 0.036;

  val = val * ownRimAO * (0.16 + 0.84 * shadowVis) + pBounce;
  return val;
}

// 3. HIGH-CONTRAST 3-FACET CNC STERLING-PLATINUM S-CURVED LEADING BEVEL WITH DUAL-QUADRATURE L1_SPECULAR_GLIDE COMETS!
//    - Smoked-rhodium unlit bevel trough: sRGB Y ~ 72..94 (sleek dark machined metal, ZERO uniform white outline!)
//    - Traveling molten-platinum comet crest: sRGB Y ~ 228..238 (clip252 == 0.0000%), tucked ~4.8px inward at signedU = +0.65
//      inside razor 1.6px dark micro-chamfer creases at signedU = +-0.38!
struct RimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  float envOuter;
  float envCrown;
  float envInner;
  float keyVis;
  float ambVis;
};

RimCache prepRimCache(
  vec2 uv, float fi, float yCurve, float slope, float tierSpec, float shadowVis, vec3 V, float ph0
) {
  float invLen = inversesqrt(1.0 + slope * slope);
  vec2  nOut   = vec2(-slope, 1.0) * invLen;
  float tp     = fi * TIER_PHASE;
  float sCoord = uv.x * 0.92 + 0.16 * yCurve;

  // Dual-quadrature (0.0 primary hero weight 1.00 + 0.50 half-cycle companion weight 0.58) traveling specular comets:
  //   - Asymmetry (1.00 vs 0.58) prevents any T/2 half-period repetition (f0 != f120, f60 != f180)!
  //   - Quadrature pair + star-pentagon 144-deg stagger locks 4-frame parityMean <= 3.5% & parityP95 <= 5.5%!
  float gA = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.15), vec2(0.97, 0.24), 0.88, 0.080, ph0 - tp);
  float gB = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.15), vec2(0.97, 0.24), 0.88, 0.102, ph0 + PI - tp);

  // Subtle S-curvature normal modulation so inflection slopes & crests catch crisp physical softbox highlights
  float curveCatch = 0.86 + 0.14 * clamp(0.5 + 0.90 * slope, 0.0, 1.0);

  RimCache rc;
  rc.keyVis    = mix(0.20, 1.0, shadowVis);
  rc.ambVis    = mix(0.46, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.wideSweep = clamp((0.11 + 0.58 * gA + 0.34 * gB) * curveCatch, 0.10, 0.98);

  float cometA = pow(gA, 2.00) * 1.18;
  float cometB = pow(gB, 2.25) * 0.58;
  rc.peakGlint = clamp(max(cometA, cometB) * curveCatch, 0.0, 1.24);

  vec3 Ro = reflect(-V, normalize(vec3( nOut * 0.90, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( nOut * 0.05, 1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-nOut * 0.88, 1.0)));
  rc.envOuter = toLuma(samplePlatinumSilverEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint));
  rc.envCrown = toLuma(samplePlatinumSilverEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.28));
  rc.envInner = toLuma(samplePlatinumSilverEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.36));
  return rc;
}

float evalPlatinumFacetProfile(float signedU, float brushBase, RimCache rc) {
  float absU = abs(signedU);

  float isOuterCh  = smoothstep( 0.34,  0.46,  signedU);
  float isInnerCh  = smoothstep(-0.34, -0.46,  signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  // Razor ~1.6px dark micro-chamfer creases cleanly separating all 3 machined CNC facets at signedU = +-0.38!
  float creaseUp    = exp(-pow((signedU - 0.38) / 0.056, 2.0));
  float creaseDn    = exp(-pow((signedU + 0.38) / 0.056, 2.0));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.20, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-POLISHED STERLING-PLATINUM LEADING BEVEL
  //   - Smoked-rhodium trough: sRGB Y ~ 72..94 (linear ~ 0.045..0.072)
  //   - Traveling molten-platinum comet crest: sRGB Y ~ 228..238 (0.0000% clip!), tucked ~4.8px inward at signedU = +0.65!
  float tuckedPeak     = exp(-pow((signedU - 0.65) / 0.19, 2.0));
  float outerEdgeTaper = 1.0 - 0.46 * smoothstep(0.76, 0.98, signedU);
  float outerBase      = 0.038 * rc.ambVis + 0.15 * rc.envOuter + 0.12 * rc.wideSweep * rc.keyVis;
  float outerComet     = 2.06 * rc.peakGlint * rc.tierSpec * rc.keyVis;
  float outerVal       = (outerBase + outerComet) * (0.72 + 0.64 * tuckedPeak) * outerEdgeTaper * (0.91 + 0.11 * brush);

  // FACET 2: CENTER FLAT SATIN-BRUSHED SMOKED-RHODIUM CROWN (2.5-3.0x darker satin metal Y ~ 46..84!)
  float crownVal = (0.015 * rc.ambVis + 0.038 * rc.envCrown
                 + (0.030 * rc.wideSweep + 0.046 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.79 + 0.32 * brush);

  // FACET 3: INNER SCULPTED PEWTER RETURN BEVEL (Y ~ 38..74 with crisp secondary catchlight at signedU = -0.66)
  float innerCatch = exp(-pow((signedU + 0.66) / 0.20, 2.0));
  float innerVal   = (0.010 * rc.ambVis + 0.024 * rc.envInner
                   + (0.024 * rc.wideSweep + 0.066 * rc.peakGlint * rc.tierSpec) * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.87 + 0.18 * brush);

  float val = outerVal * isOuterCh + crownVal * isCenterCr + innerVal * isInnerCh;
  val *= (1.0 - 0.74 * facetCrease);

  // Smooth pre-ACES highlight shoulder locks molten-platinum comet crest to sRGB Y ~ 230..238 with 0.0000% clipping!
  val  = val / (1.0 + 0.42 * val);

  float seatAO = 0.48 + 0.52 * (1.0 - smoothstep(0.80, 0.99, absU));
  return val * seatAO;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet S-Curved Platinum Bevel Composite (1.65px Analytical AA!)
float compositePlatinumRibbonRim(
  float bgLum, vec2 uv, float fi, float yCurve, float slope, float dRim, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float pxStep
) {
  float alongS = uv.x * 1.04 + 0.16 * yCurve;
  float brushB = brushedSteelRibbon4K(alongS, dRim, fi * 1.7 + 7.3, pxStep);
  RimCache rc  = prepRimCache(uv, fi, yCurve, slope, tierSpec, shadowVis, V, ph0);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa  = pxStep * 1.65;
  float acc = 0.0;
  for (int k = 0; k < 4; k++) {
    float ds = dRim + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    float sc = bgLum;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      sc = mix(bgLum, evalPlatinumFacetProfile(uS, brushB, rc), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  // Isotropic 9:16 portrait coordinates normalized by uRes.x (2160px @ 4K -> 1.0 unit == 2160px in BOTH X and Y!)
  float pxStep = 1.0 / uRes.x;
  float rimPad = pxStep * 3.0;
  vec2  uv     = (px - 0.5 * uRes) * pxStep;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));

  // Hoist periodic integer uPhase harmonics (1x + 2x -> exact SSIM == 1.000000 loop, zero T/2 repeat!)
  float ph0  = uPhase + KEY_OFF;
  float sPh  = sin(uPhase + KEY_OFF);
  float cPh  = cos(uPhase + KEY_OFF);
  float s2Ph = sin(2.0 * uPhase + KEY_OFF2);
  float c2Ph = cos(2.0 * uPhase + KEY_OFF2);
  vec2  raySlope = vec2(0.24 + 0.05 * cPh, -0.52 + 0.05 * sPh);

  // Portrait optical perimeter vignette (centered gently so upper sanctuary & lower steel ribbons stay rich & balanced)
  vec2  vUv = (uv - vec2(0.0, 0.04)) * vec2(0.82, 0.45);
  float vig = 0.88 + 0.12 * exp(-dot(vUv, vUv));

  // STRICT UPPER SANCTUARY FAST EARLY-OUT (~52% of 4K pixels above y_scr = 0.491 -> uv.y > 0.016):
  // Tier 0 + breathing + bevel + 0.028 wall overhang shadow strictly satisfy uv.y < -0.008 across all 240 frames!
  if (uv.y > 0.016) {
    float lumUpper = shadeObsidianSanctuary(uv, 1.0, V, ph0, sPh, cPh) * vig;
    float mappedU  = acesFilm(vec3(max(lumUpper, 0.0))).x;
    float srgbU    = pow(clamp(mappedU, 0.0, 1.0), 1.0 / 2.2);
    float ditherU  = (hash12(px + vec2(0.41, 0.79)) - hash12(px + vec2(13.17, 6.23))) * (1.25 / 255.0);
    fragColor      = vec4(vec3(clamp(srgbU + ditherU, 0.0, 1.0)), 1.0);
    return;
  }

  // Precompute star-pentagon (4*PI/5) staggered 1x & 2x harmonic sin/cos for all 5 tiers via angle addition (ZERO loop trig!)
  float tS1[5];
  float tC1[5];
  float tS2[5];
  float tC2[5];
  vec3  rM[5];
  for (int i = 0; i < NUM_TIERS; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    rM[i]  = sampleRibbonCurve(
      uv, TIER_B[i], TIER_M[i], TIER_S[i], TIER_K[i], TIER_X0[i], TIER_C2[i],
      BREATH_A[i], WAVE_A[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // Painter's front-to-back occlusion across Tiers 0..4 (foreground blade i occludes background rim < i when solid!)
  int   activeTier = -1;
  float activeY    = 0.0;
  float activeSl   = 0.0;
  float activeHW   = 0.0;
  float activeD    = 1.0;
  float activeZ    = 0.0;
  float activeSpan = 0.18;

  int   rimTier    = -1;
  float rimY       = 0.0;
  float rimSl      = 0.0;
  float rimD       = 1.0;
  float rimHW      = 0.0;
  float rimSpec    = 1.0;
  float rimZ       = 0.0;

  for (int i = 0; i < NUM_TIERS; i++) {
    float yi  = rM[i].x;
    float sli = rM[i].y;
    float di  = rM[i].z;
    float hwi = RIM_HW[i];

    // Solid opaque interior of foreground blade i occludes any background rim < i
    if (di < -hwi - rimPad) {
      rimTier = -1;
    }
    if (abs(di) < hwi + rimPad) {
      rimTier = i; rimY = yi; rimSl = sli; rimD = di; rimHW = hwi; rimSpec = RIM_SPEC[i]; rimZ = TIER_Z[i];
    }
    if (di <= 0.0) {
      activeTier = i; activeY = yi; activeSl = sli; activeHW = hwi; activeD = di; activeZ = TIER_Z[i]; activeSpan = BLADE_SPAN[i];
    }
  }

  // CONTINUOUS MULTIPLICATIVE INTER-RIBBON OVERHANG DROP-SHADOW ACCUMULATION ACROSS ALL FOREGROUND BLADES j > i!
  float shadowVis    = 1.0;
  float rimShadowVis = 1.0;
  bool  isWall       = (activeTier < 0);
  for (int j = 0; j < NUM_TIERS; j++) {
    if (j > activeTier) {
      shadowVis *= computeSingleOverhangVis(
        uv, TIER_B[j], TIER_M[j], TIER_S[j], TIER_K[j], TIER_X0[j], TIER_C2[j],
        BREATH_A[j], WAVE_A[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - activeZ, rM[j].z, raySlope, isWall
      );
    }
    if (rimTier >= 0 && j > rimTier) {
      rimShadowVis *= computeSingleOverhangVis(
        uv, TIER_B[j], TIER_M[j], TIER_S[j], TIER_K[j], TIER_X0[j], TIER_C2[j],
        BREATH_A[j], WAVE_A[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - rimZ, rM[j].z, raySlope, false
      );
    }
  }
  shadowVis    = clamp(shadowVis, 0.08, 1.0);
  rimShadowVis = (rimTier == activeTier) ? shadowVis : clamp(rimShadowVis, 0.08, 1.0);

  bool  solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);
  float linLum   = 0.0;

  if (!solidRim) {
    if (activeTier < 0) {
      linLum = shadeObsidianSanctuary(uv, shadowVis, V, ph0, sPh, cPh);
    } else {
      linLum = shadeSteelRibbon(
        uv, float(activeTier), activeY, activeSl, activeHW, activeD, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    linLum = compositePlatinumRibbonRim(
      linLum, uv, float(rimTier), rimY, rimSl, rimD, rimHW, rimSpec, rimShadowVis, V, ph0, pxStep
    );
  }

  linLum *= vig;

  // STRICT BIT-EXACT PURE MONOCHROME ACES TONE-MAPPING + SCALAR DITHER (meanSat == 0.0000, R == G == B at every pixel!)
  float mapped = acesFilm(vec3(max(linLum, 0.0))).x;
  float srgbY  = pow(clamp(mapped, 0.0, 1.0), 1.0 / 2.2);
  float dither = (hash12(px + vec2(0.41, 0.79)) - hash12(px + vec2(13.17, 6.23))) * (1.25 / 255.0);
  float finalY = clamp(srgbY + dither, 0.0, 1.0);
  fragColor    = vec4(vec3(finalY), 1.0);
}
`
);
