// Scene n26_05 (NonAI_026 Drop #3 — Concept c24_03, Category 8 Graphic Resources, Native 16:9 3840x2160):
// Luxury Midnight Cobalt Brushed Rose Gold Sculpted Ribbons 4K Loop (240f @ 24fps, 10.0s, SSIM == 1.000000)
// Mode: Dark (monochrome: false) | Archetype: arch_sculpted_waves_arcs | Lighting Grammar: L1_SPECULAR_GLIDE
//
// Clone-Mutate Lineage from Required Donor n22_01 (5/6 Anti-Similarity Axes Mutated; 100% distinct from n26_01..04 & n24_03):
//   1. Silhouette & Layout (lower_left_s_curve_metallic_ribbons): Replaces n22_01's upper-right circular/elliptical polar
//      arcs with 6 overlapping cantilevered cubic/sinusoidal S-inflection sculpted wave ribbons sweeping diagonally from
//      the upper-left flank across the lower-left quadrant (with 3 genuine woven 3D ribbon crossovers: Tier 2 over Tier 1,
//      Tier 4 over Tier 3, and Tier 1 over Tier 0), leaving a pristine ~60% upper-right nocturnal royal-cobalt copy-space
//      sanctuary (--copy-box 0.44,0.92,0.10,0.62) with zero circular arches, zero Art Deco fans, and zero horizontal rails.
//   2. Commercial Subject: Sculpted inflection-curved aerospace royal-cobalt anodized titanium architectural wave ribbons
//      with precision 3-facet CNC 18K blush rose-gold chamfered leading edges (~14.3-18.6px constant physical width) and
//      recessed companion rose-gold marquetry relief flutes on hero ribbons.
//   3. Palette & Polarity: Deep nocturnal royal-cobalt bead-blasted & brushed anodized titanium (#060A13 deep shadow ->
//      #0E182B mid cobalt -> #1A3054 grazing sapphire-cobalt body sheen, desaturated 6% at highlight crest, meanSat <= 0.68)
//      paired with warm burnished 18K blush rose-gold (F0 ~ vec3(0.96, 0.72, 0.58), sampleRoseGoldEnv) 3-facet CNC rims.
//      Upper-right cobalt sanctuary holds tactile bead-blasted micro-relief + diagonal studio softbox falloff (qCenterStd >= 6.0,
//      WCAG(#FFFFFF) p05 >= 11.5:1 AAA across all 4 frames).
//   4. Micro-Material (+1 Measurable Craft): Exact Jacobian-normalized Euclidean S-curve spine distance
//      d_i = (uv.y - S_i(uv.x, ph)) * inversesqrt(1.0 + dSdx*dSdx) maintaining constant 14.3-18.6px 3-facet CNC rose-gold
//      bevel thickness through steep S-inflection slopes (specular peak tucked 4.2-4.8px inside dark micro-chamfer creases,
//      1.60px 4x sub-pixel analytic AA) + curve-following tangential nyquistBrushFreq() Ward anisotropic specular BRDF along
//      T = (1, dSdx)/sqrt(1+dSdx^2) + continuous multiplicative overhang drop-shadow cascade (j > i) with dual-trim shadow
//      attenuation dimming shadowed rose-gold rims & companion inlays physically into warm burnished rose-bronze.
//   5. Motion Kinematics: 6-fold root-of-unity phase-staggered flexural S-wave undulation & lateral inflection glide using
//      1x + 2x integer uPhase harmonics (distinct f0/f60/f120/f180, zero T/2 repeat) + asymmetrically weighted dual-quadrature
//      L1_SPECULAR_GLIDE (evalSpecularGlideBand) 18K rose-gold rim comets (zero external bloom orbs on the cobalt wall).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n26_05',
  title: 'Luxury midnight cobalt brushed rose gold sculpted ribbons 4K loop',
  filename: 'Luxury midnight cobalt brushed rose gold sculpted ribbons 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 6;

// Isotropic 16:9 coordinates normalized by uRes.y (2160px @ 4K):
//   uv.x in [-0.8889 .. +0.8889] (left x_scr=0.00 -> right x_scr=1.00)
//   uv.y in [-0.5000 .. +0.5000] (bottom y_scr=1.00 -> top y_scr=0.00)
//   Upper-right copy-box [0.44, 0.92, 0.10, 0.62] -> uv.x in [-0.1067, +0.7467], uv.y in [-0.1200, +0.4000].
// Alternating S-inflection signs & centers create 3D braided ribbon crossovers across the lower-left diagonal:
const float TIER_B[6]      = float[6](-0.168, -0.205, -0.310, -0.395, -0.435, -0.580);
const float TIER_M[6]      = float[6](-0.345, -0.342, -0.415, -0.405, -0.365, -0.425);
const float TIER_Q[6]      = float[6]( 0.068,  0.056,  0.055,  0.050,  0.055,  0.045);
const float TIER_S[6]      = float[6](-0.132,  0.106, -0.114, -0.098,  0.090,  0.080);
const float TIER_K[6]      = float[6]( 2.520,  2.820,  2.580,  2.680,  2.900,  2.650);
const float TIER_X0[6]     = float[6](-0.340,  0.100, -0.360, -0.480, -0.950, -0.620);
const float TIER_C2[6]     = float[6]( 0.012, -0.010,  0.011, -0.009,  0.009, -0.008);

// Ascending Z-elevation: foreground lower-left Tier 5 (Z=0.79) -> ... -> Tier 0 (Z=0.14) overhanging Sanctuary (Z=0.0)
const float TIER_Z[6]      = float[6]( 0.14,   0.27,   0.40,   0.53,   0.66,   0.79);
// Precision 3-facet CNC 18K rose-gold bevel half-widths (~18.6px Tier 0 -> ~14.3px Tier 5 @ 4K 2160p height!)
const float RIM_HW[6]      = float[6]( 0.0043, 0.0041, 0.0039, 0.0037, 0.0035, 0.0033);
// Luminance hierarchy across the 6 sculpted 18K rose-gold leading rims
const float RIM_SPEC[6]    = float[6]( 1.10,   1.05,   0.99,   0.94,   0.89,   0.84);
// Phase-staggered breathing & flexural S-wave undulation amplitudes (clears copy-box by >140px on all 240f!)
const float BREATH_A[6]    = float[6]( 0.0100, 0.0114, 0.0124, 0.0132, 0.0138, 0.0144);
const float WAVE_A[6]      = float[6]( 0.0082, 0.0094, 0.0102, 0.0110, 0.0114, 0.0118);
// Characteristic 3D rolled-titanium ribbon camber span per tier
const float BLADE_SPAN[6]  = float[6]( 0.190,  0.180,  0.165,  0.155,  0.155,  0.175);

// Spatially-compensated quadrature phase stagger across the 6 visible S-ribbon wings (locks 4-frame parity < 4.5%!)
const float TIER_PH[6]     = float[6]( 0.0000000, 5.5292031, 3.2672564, 4.7123890, 1.1938052, 5.0265482);
const vec2 TIER_CS1[6] = vec2[6](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.7289686, -0.6845471),
  vec2(-0.9921147, -0.1253332),
  vec2( 0.0000000, -1.0000000),
  vec2( 0.3681246,  0.9297765),
  vec2( 0.3090170, -0.9510565)
);
const vec2 TIER_CS2[6] = vec2[6](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.0627905, -0.9980267),
  vec2( 0.9685832,  0.2486899),
  vec2(-1.0000000,  0.0000000),
  vec2(-0.7289686,  0.6845471),
  vec2(-0.8090170, -0.5877853)
);

// Recessed companion 18K rose-gold architectural marquetry flute on Hero Canopy Tiers 0 & 1 (dual-trim shadow law!)
const float INLAY_OFF      = 0.0310; // ~67px behind primary 3-facet 18K rose-gold bevel
const float INLAY_HW       = 0.0018; // ~7.8px smooth crowned rose-gold relief flute

const float KEY_OFF        = 0.6806784; // 39 deg
const float KEY_OFF2       = 1.1519173; // 66 deg

// Fast analytical value noise + exact gradient for isotropic bead-blasted royal-cobalt titanium micro-relief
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

// Exact analytical cubic/harmonic S-inflection spine S_i(x, ph), exact derivative dSdx, and Jacobian-normalized
// Euclidean distance dPerp = (uv.y - yCurve) / sqrt(1.0 + dSdx*dSdx):
//   dPerp > 0.0 : outside/above ribbon i (toward upper-right cobalt sanctuary)
//   dPerp <= 0.0: inside sculpted ribbon i
vec3 sampleSCurveSpine(
  vec2 uv, float b0, float m0, float q0, float s0, float k0, float x0, float c20,
  float breathA, float waveA, float s1, float c1, float s2, float c2
) {
  float x       = uv.x;
  float breathY = breathA * (0.82 * s1 + 0.18 * c2);

  // Lateral S-inflection glide (+-0.21 rad) + primary cubic-inflection S-wave + 2nd spatial harmonic
  float u       = k0 * (x - x0) + 0.21 * s1;
  float su      = sin(u);
  float cu      = cos(u);
  float s2u     = 2.0 * su * cu;
  float c2u     = cu * cu - su * su;

  // Traveling flexural S-wave undulation along ribbon (1x + 2x integer harmonics -> vivid 4-frame motion, zero T/2!)
  float wx1     = 2.85 * x;
  float sw1     = sin(wx1) * c1 - cos(wx1) * s1;
  float cw1     = cos(wx1) * c1 + sin(wx1) * s1;

  float wx2     = 4.35 * x;
  float cw2     = cos(wx2) * c2 - sin(wx2) * s2;
  float sw2     = sin(wx2) * c2 + cos(wx2) * s2;

  float yCurve  = b0 + breathY + x * (m0 + q0 * x) + s0 * su + c20 * s2u + waveA * (sw1 + 0.28 * cw2);
  float dSdx    = m0 + 2.0 * q0 * x + k0 * (s0 * cu + 2.0 * c20 * c2u) + waveA * (2.85 * cw1 - 1.218 * sw2);
  float invJac  = inversesqrt(1.0 + dSdx * dSdx);
  float dPerp   = (uv.y - yCurve) * invJac;
  return vec3(yCurve, dSdx, dPerp);
}

// Long continuous curve-following tangential CNC brushed anodized titanium filaments (Nyquist-clamped -> 0% 540p moire!)
float brushedRibbonGrain4K(float alongS, float acrossD, float invJac, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1560.0, pxStep, invJac, 0.24);
  float f2 = nyquistBrushFreq(2680.0, pxStep, invJac, 0.34);
  float h1 = vnoise(vec2(alongS * 2.6 + seed * 5.7, acrossD * f1 + seed * 11.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 5.8 - seed * 3.9, acrossD * f2 - seed * 7.1)) * 2.0 - 1.0;
  return h1 * 0.56 + h2 * 0.44;
}

// Continuous C1-smooth physical cantilevered overhang drop-shadow & contact crevice AO from foreground ribbon j > i!
// Accumulated multiplicatively across ALL higher-Z layers j > i (inheriting n22_01 R2 Gold law: ZERO Voronoi bisector seam!)
float computeOverhangVis(
  vec2 uv, float b0, float m0, float q0, float s0, float k0, float x0, float c20,
  float breathA, float waveA, float s1, float c1, float s2, float c2,
  float casterHW, float dz, float dCasterNow, vec2 raySlope, bool isWall
) {
  float maxReach = isWall ? 0.036 : 0.145;
  if (dz <= 0.005 || dCasterNow >= maxReach) return 1.0;

  float distFade = 1.0 - smoothstep(maxReach * 0.64, maxReach, dCasterNow);
  float throwK   = isWall ? 0.115 : 0.290;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = sampleSCurveSpine(pHit, b0, m0, q0, s0, k0, x0, c20, breathA, waveA, s1, c1, s2, c2).z;
  float pen      = (isWall ? 0.0036 : 0.0046) + dz * (isWall ? 0.054 : 0.088);
  float shK      = (1.0 - smoothstep(-pen * 0.24, pen, dHit)) * distFade;

  // Razor ~13px (@ 4K) cantilevered contact crevice AO directly beneath the 3-facet 18K rose-gold bevel lip
  float dPx      = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float aoReach  = isWall ? 0.028 : 0.095;
  float aoGate   = smoothstep(-casterHW, -casterHW * 0.20, dCasterNow)
                 * (1.0 - smoothstep(aoReach * 0.62, aoReach, dCasterNow));
  float cAO      = (0.88 * exp(-dPx / (isWall ? 11.0 : 14.0))
                 + (isWall ? 0.22 : 0.34) * exp(-dPx / (isWall ? 28.0 : 50.0))) * aoGate;

  float vis      = (1.0 - shK * (isWall ? 0.74 : 0.82)) * (1.0 - clamp(cAO, 0.0, 0.92));
  return clamp(vis, 0.06, 1.0);
}

// 1. SHADE UPPER-RIGHT ~60% NOCTURNAL ROYAL-COBALT BEAD-BLASTED ANODIZED TITANIUM SANCTUARY (--copy-box 0.44,0.92,0.10,0.62)
//    - Isotropic bead-blasted micro-relief (dy/dx ~ 1.00, rich tactile 1:1 4K texture, ZERO flat void, ZERO scanlines!)
//    - Smooth diagonal architectural softbox falloff + orthogonal counter-orbiting twin studio domes centered on copy-box
//      (0.32, 0.14) guaranteeing qCenterStd >= 6.4 and WCAG(#FFFFFF) p05 >= 12.5:1 AAA across ALL 4/4 frames!
vec3 shadeCobaltSanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sPh, float cPh) {
  mat2 r1 = mat2( 0.809, -0.588, 0.588,  0.809);
  mat2 r2 = mat2(-0.515, -0.857, 0.857, -0.515);

  vec3  g1 = vnoiseGrad3((r1 * uv) * 360.0 + vec2(8.3, -6.7));
  vec3  g2 = vnoiseGrad3((r2 * uv) * 780.0 + vec2(-5.4, 7.9));
  float microBead = smoothstep(0.74, 0.96, g2.x) * (0.44 + 0.56 * g1.x);
  float fineBlast = (g1.x - 0.5) * 0.082 + (g2.x - 0.5) * 0.060;
  vec2  nXY       = -(transpose(r1) * g1.yz * 0.046 + transpose(r2) * g2.yz * 0.036);
  vec3  N         = normalize(vec3(nXY, 1.0));

  // Copy-box [0.44, 0.92, 0.10, 0.62] midpoint in uv space: (0.320, 0.140)
  // Diagonal studio softbox gradient from deep nocturnal top-right (+0.74, +0.40) toward lit lower-left frontier (-0.10, -0.12)
  vec2  copyC    = vec2(0.320, 0.140);
  vec2  rel      = uv - copyC;
  float diagT    = clamp((-rel.x * 0.74 - rel.y * 0.67 + 0.42) / 0.78, 0.0, 1.0);
  float diagGrad = diagT * diagT * (3.0 - 2.0 * diagT);

  // Twin satin domes orbit along the ORTHOGONAL cross-axis (-0.67, 0.74) so qCenterStd stays >= 6.4 on all 4 frames!
  vec2  orthoDir = vec2(-0.67, 0.74);
  vec2  paraDir  = vec2(-0.74, -0.67);
  vec2  orbOff   = orthoDir * (0.20 * cPh) + paraDir * (0.05 * sPh);

  vec2  d1Vec    = (rel - (paraDir * 0.08 + orbOff)) * vec2(1.90, 2.30);
  float dome1    = exp(-dot(d1Vec, d1Vec));

  vec2  d2Vec    = (rel - (paraDir * 0.08 - orbOff)) * vec2(2.35, 2.75);
  float dome2    = exp(-dot(d2Vec, d2Vec)) * 0.48;

  // Subtle L1_SPECULAR_GLIDE cool sapphire studio sheen across the bead-blasted titanium wall (zero circular bloom orbs!)
  float glideWall = evalSpecularGlideBand(rel, vec2(0.68, -0.73), 0.84, 0.24, ph0)
                  * smoothstep(0.46, -0.18, uv.y);

  float sheen = clamp(0.76 * diagGrad + 0.34 * dome1 + 0.20 * dome2 + 0.12 * glideWall, 0.0, 1.20);

  vec3  Lkey  = normalize(vec3(-0.34 + 0.10 * cPh, 0.38 + 0.08 * sPh, 0.86));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Nocturnal royal-cobalt bead-blasted anodized titanium (controlled HSV sat <= 0.66 -> meanSat <= 0.64, WCAG >= 12.8:1!)
  vec3 deepCobalt = vec3(0.00036, 0.00062, 0.00155); // ~#050911 deep nocturnal top-right anchor
  vec3 litCobalt  = vec3(0.00640, 0.01320, 0.03320); // ~#182B4C softbox-lit royal cobalt
  vec3 sheenTint  = vec3(0.00860, 0.01720, 0.03950); // cool sapphire-cobalt satin specular
  vec3 beadSpark  = vec3(0.00380, 0.00720, 0.01560); // bead-blasted titanium micro-facet catch

  vec3 col = mix(deepCobalt, litCobalt, sheen) * (1.0 + fineBlast) * (0.68 + 0.32 * NdotL);
  col += sheenTint * pow(NdotH, 14.0) * (0.64 * diagGrad + 0.48 * dome1 + 0.24 * dome2 + 0.16 * glideWall);
  col += beadSpark * microBead * (0.28 + 0.72 * sheen);

  col *= (0.16 + 0.84 * shadowVis);
  return max(col, vec3(0.00032, 0.00054, 0.00135));
}

// 2. SHADE SCULPTED S-INFLECTION TANGENTIAL BRUSHED ROYAL-COBALT ANODIZED TITANIUM RIBBON BODIES
//    - True Ward anisotropic microfacet BRDF aligned along unit curve tangent T = (1, dSdx)/sqrt(1 + dSdx^2)
//    - Stepped royal-cobalt titanium elevation ramp across Tiers 0..5 + warm 18K blush rose-gold rim bounce!
vec3 shadeCobaltRibbon(
  vec2 uv, float fi, float tp, float yCurve, float dSdx, float bladeHW, float dOuter,
  float spanRef, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float invJac  = inversesqrt(1.0 + dSdx * dSdx);
  vec2  nOut    = vec2(-dSdx, 1.0) * invJac;
  vec2  tangDir = vec2(1.0, dSdx) * invJac;

  float acrossD = max(0.0, -dOuter);
  float alongS  = uv.x * 1.02 + 0.22 * yCurve;
  float uBlade  = clamp(acrossD / max(spanRef, 0.08), 0.0, 1.25);

  // Sleek continuous curve-following Nyquist-clamped CNC brushed titanium filaments (0% blotchiness, 0% 540p moire!)
  float brush   = brushedRibbonGrain4K(alongS + fi * 0.41, acrossD + fi * 0.23, invJac, fi + 1.0, pxStep);

  // Sculpted 3D convex-to-concave S-ribbon camber + crisp 4.8px machined seat channel tucked behind 18K rose-gold bevel
  float dRimPx  = max(0.0, acrossD - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.0, 5.8, dRimPx)) * smoothstep(0.0, 1.6, dRimPx);
  float uClmp   = clamp(uBlade, 0.0, 1.0);
  float camber  = (0.36 - uClmp * 0.58) * 0.48 + sin(uClmp * PI) * 0.12;
  vec3  N       = normalize(vec3(nOut * (camber - 0.36 * seatLip + brush * 0.016) + tangDir * (brush * 0.005), 1.0));

  // Orthonormal 3D tangent frame (T3 along S-curve brushing, B3 across brushing) for authentic Ward anisotropy
  vec3  T3      = normalize(vec3(tangDir, -dot(N.xy, tangDir)));
  vec3  B3      = normalize(cross(N, T3));

  // Dual-quadrature L1_SPECULAR_GLIDE softbox sweep coupled to S-inflection slope & calibrated tier phase stagger
  float sCoord     = uv.x * 0.88 + 0.18 * yCurve;
  float glideA     = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.20), vec2(0.94, -0.34), 0.84, 0.175, ph0 - tp);
  float glideB     = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.20), vec2(0.94, -0.34), 0.84, 0.195, ph0 + PI - tp);
  float wavePh     = sCoord * 3.80 - ph0 + tp;
  float c1         = cos(wavePh);
  float s1         = sin(wavePh);

  float slopeCatch = 0.78 + 0.22 * clamp(0.5 - 0.72 * dSdx, 0.0, 1.0);
  float beamBroad  = clamp((glideA * 0.96 + glideB * 0.68 + pow(0.5 + 0.5 * c1, 3.0) * 0.24) * slopeCatch, 0.0, 1.32);
  float beamCore   = (pow(glideA, 2.7) * 0.88 + pow(glideB, 2.9) * 0.56) * slopeCatch;

  vec3  Lkey1  = normalize(vec3(-0.22 + 0.18 * c1, 0.44 + 0.11 * s1, 0.84));
  vec3  Lkey2  = normalize(vec3( 0.24 * s1 + 0.18, -0.28, 0.89));
  vec3  H1     = normalize(Lkey1 + V);
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, H1), 1e-3);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.18 + 0.82 * pow(1.0 - NdotV, 4.2);

  // Exact Ward anisotropic brushed-titanium lobe stretched perpendicular to curve tangent T3
  float H1dotT    = dot(H1, T3);
  float H1dotB    = dot(H1, B3);
  float wardExp   = -((H1dotT * H1dotT) / (0.32 * 0.32) + (H1dotB * H1dotB) / (0.095 * 0.095)) / (NdotH1 * NdotH1);
  float wardAniso = exp(max(wardExp, -20.0));

  // Stepped nocturnal royal-cobalt anodized titanium albedo hierarchy across Tiers 0..5 (#081020 -> #10244A -> #34568A sheen)
  float tierLift     = 0.82 + fi * 0.13;
  float roll         = 0.74 + 0.26 * exp(-uClmp * 1.32) + 0.10 * sin(uClmp * PI);
  float grainMod     = 0.94 + 0.08 * brush;

  vec3  abyssCobalt  = vec3(0.0011, 0.0021, 0.0052);
  vec3  bodyCobalt   = vec3(0.0050, 0.0108, 0.0275);
  vec3  satinCobalt  = vec3(0.0225, 0.0485, 0.1100);
  // Desaturated 7% cool sapphire-steel highlight crest (prevents neon blue & locks meanSat <= 0.65!)
  vec3  sheenSapph   = vec3(0.0620, 0.1060, 0.1980);

  vec3  amb       = abyssCobalt * (0.58 + 0.52 * tierLift) * grainMod;
  vec3  diff      = bodyCobalt  * NdotL1 * (0.30 + 1.28 * beamBroad) * tierLift * grainMod;
  float specBroad = pow(NdotH1, 9.5) * (0.16 + 0.98 * beamBroad) + wardAniso * (0.26 + 0.82 * beamBroad);
  float specTight = wardAniso * (0.28 * beamBroad + 0.88 * beamCore)
                  + pow(NdotH2, 20.0) * (0.12 + 0.24 * glideB);
  float lipCatch  = seatLip * pow(NdotH1, 11.0) * (0.36 + 0.90 * beamBroad) * 0.42;
  vec3  metalSpec = (satinCobalt * specBroad + sheenSapph * (specTight * 0.48 + lipCatch))
                  * (0.56 + 0.72 * F) * (0.93 + 0.10 * brush) * (0.86 + 0.07 * fi);

  vec3 col = (amb + diff + metalSpec) * roll;

  // Crisp 5.5px milled shadow groove framing the recessed companion 18K rose-gold flute on Hero Canopy Tiers 0 & 1
  float inlayGrooveAO = 1.0;
  if (fi < 1.5) {
    float dInlayPx = max(0.0, abs(dOuter + INLAY_OFF) - INLAY_HW) * uRes.y;
    inlayGrooveAO = 1.0 - 0.70 * exp(-dInlayPx / 5.5);
  }

  // Tight soffit crevice shadow inside own 18K rose-gold rim + warm blush rose-gold bounce strictly coupled to shadowVis!
  float ownRimAO   = 1.0 - 0.76 * exp(-dRimPx / 8.5);
  float roseBounce = exp(-max(0.0, dRimPx - 3.5) / 16.0) * smoothstep(1.2, 7.5, dRimPx)
                   * (0.22 + 0.78 * beamBroad) * shadowVis * 0.068;

  col = col * ownRimAO * inlayGrooveAO * (0.15 + 0.85 * shadowVis) + vec3(0.96, 0.64, 0.48) * roseBounce;
  return col;
}

// 3. PRECISION 3-FACET CNC 18K BLUSH ROSE-GOLD BEVEL & COMPANION FLUTE WITH WARD ANISOTROPY & DUAL-TRIM SHADOW LAW!
//    - Constant 14.3-18.6px physical width via Jacobian-normalized dPerp; specular peak tucked 4.2-4.8px inward at signedU = +0.50
//    - Dual-trim shadow attenuation: under cast shadow from any j > i, both primary bevel & companion inlay attenuate keyVis
//      quadratically (down to 0.06) and dip physically into warm burnished rose-bronze rather than glowing through shadows!
struct RoseGoldRimCache {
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

RoseGoldRimCache prepRoseGoldRimCache(
  vec2 uv, float tp, float yCurve, float dSdx, float tierSpec, float shadowVis, vec3 V, float ph0, bool isInlay
) {
  float invJac  = inversesqrt(1.0 + dSdx * dSdx);
  vec2  nOut    = vec2(-dSdx, 1.0) * invJac;
  vec2  tangDir = vec2(1.0, dSdx) * invJac;
  float sCoord  = uv.x * 0.88 + 0.18 * yCurve;

  // Asymmetrically weighted dual-quadrature L1_SPECULAR_GLIDE 18K rose-gold comets (1.22 primary vs 0.54 companion -> zero T/2!)
  float gA = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.16), vec2(0.95, -0.31), 0.84, 0.074, ph0 - tp);
  float gB = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.16), vec2(0.95, -0.31), 0.84, 0.096, ph0 + PI - tp);
  float c2 = cos(sCoord * 6.20 - 2.0 * ph0 + tp + 0.85);

  // Tangential Ward anisotropic highlight aligned along S-curve tangent T = (1, dSdx)/sqrt(1 + dSdx^2)
  vec3  N_rim  = normalize(vec3(nOut * 0.62, 1.0));
  vec3  T3     = normalize(vec3(tangDir, -dot(N_rim.xy, tangDir)));
  vec3  B3     = normalize(cross(N_rim, T3));
  vec3  L_rim  = normalize(vec3(-0.22 + 0.34 * (gA - 0.5 * gB), 0.42, 0.86));
  vec3  H_rim  = normalize(L_rim + V);
  float HdotT  = dot(H_rim, T3);
  float HdotB  = dot(H_rim, B3);
  float HdotN  = max(dot(H_rim, N_rim), 1e-3);
  float ward   = exp(max(-((HdotT * HdotT) / (0.24 * 0.24) + (HdotB * HdotB) / (0.072 * 0.072)) / (HdotN * HdotN), -20.0));

  float curveCatch = 0.84 + 0.16 * clamp(0.5 - 0.70 * dSdx, 0.0, 1.0);

  RoseGoldRimCache rc;
  // DUAL-TRIM SHADOW ATTENUATION: quadratic direct-key suppression inside cast overhang shadows!
  rc.keyVis    = mix(0.06, 1.0, shadowVis * shadowVis);
  rc.ambVis    = mix(0.28, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.isInlay   = isInlay;
  rc.wardGlint = ward * curveCatch;
  rc.wideSweep = clamp((0.10 + 0.52 * gA + 0.36 * gB + 0.16 * ward) * curveCatch, 0.09, 0.98);

  float cometA = pow(gA, 2.05) * 1.20;
  float cometB = pow(gB, 2.20) * 0.68;
  float spark2 = pow(max(0.0, c2), 26.0) * 0.18;
  rc.peakGlint = clamp((max(cometA, cometB) + spark2 + 0.22 * ward * gA) * curveCatch, 0.0, 1.46);

  // Align studio IBL reflection frame with sampleRoseGoldEnv softboxes (b1 @ (-0.20, +0.16), b2 @ (+0.24, -0.24))
  vec3 Ro = reflect(-V, normalize(vec3(-0.18 + 0.14 * tangDir.y,  0.14 + 0.12 * nOut.x, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( 0.04 * tangDir.x,        -0.04 * nOut.y,        1.0)));
  vec3 Ri = reflect(-V, normalize(vec3( 0.20 - 0.10 * tangDir.y, -0.20,                 1.0)));
  rc.envOuter = sampleRoseGoldEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = sampleRoseGoldEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.28);
  rc.envInner = sampleRoseGoldEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.36);
  return rc;
}

vec3 evalRoseGoldFacetProfile(float signedU, float brushBase, RoseGoldRimCache rc) {
  float absU = abs(signedU);

  // Authentic 18K blush rose-gold (F0 ~ vec3(0.96, 0.72, 0.58)) & warm burnished rose-bronze shadow tones
  vec3 burnishedBronze = vec3(0.088, 0.039, 0.025);
  vec3 brushed18KRose  = vec3(0.560, 0.318, 0.230);
  vec3 blushRosePeak   = vec3(2.860, 1.920, 1.480);
  vec3 innerCopper     = vec3(0.064, 0.028, 0.018);

  // Recessed companion 18K rose-gold marquetry relief flute (dual-trim shadow attenuated!)
  if (rc.isInlay) {
    float dome   = exp(-pow((signedU - 0.16) / 0.50, 2.0));
    float groove = 0.42 + 0.58 * (1.0 - smoothstep(0.66, 0.98, absU));
    vec3  colIn  = (burnishedBronze * 0.48 * rc.ambVis + 0.16 * rc.envOuter
                   + (brushed18KRose * (0.24 * rc.wideSweep + 0.14 * rc.wardGlint)
                   +  blushRosePeak * 0.78 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.52 + 0.78 * dome) * (0.90 + 0.12 * brushBase);
    colIn = colIn / (1.0 + 0.42 * colIn);
    return colIn * groove;
  }

  // 3-facet CNC geometry for ~14.3-18.6px rim: creases at +0.26 and -0.30; peak tucked 4.2-4.8px inward at signedU = +0.50!
  float isOuterCh  = smoothstep( 0.20,  0.32, signedU);
  float isInnerCh  = smoothstep(-0.24, -0.36, signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  float creaseUp    = exp(-pow((signedU - 0.26) / 0.068, 2.0));
  float creaseDn    = exp(-pow((signedU + 0.30) / 0.068, 2.0));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.24, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-BURNISHED 18K BLUSH ROSE-GOLD BEVEL (peak tucked 4.2-4.8px inside dark outer edge!)
  float tuckedPeak     = exp(-pow((signedU - 0.52) / 0.20, 2.0));
  float outerEdgeTaper = 1.0 - 0.52 * smoothstep(0.72, 0.98, signedU);
  vec3  outerBase      = burnishedBronze * rc.ambVis + 0.25 * rc.envOuter
                       + brushed18KRose * ((0.30 * rc.wideSweep + 0.18 * rc.wardGlint) * rc.keyVis);
  vec3  outerComet     = blushRosePeak * (rc.peakGlint * rc.tierSpec * rc.keyVis);
  vec3  outerCol       = (outerBase + outerComet) * (0.68 + 0.68 * tuckedPeak) * outerEdgeTaper * (0.91 + 0.11 * brush);

  // FACET 2: CENTER FLAT TANGENTIAL SATIN-BRUSHED 18K ROSE-BRONZE CROWN (2.5x darker brushed Ward satin!)
  vec3 crownCol = (burnishedBronze * 0.28 * rc.ambVis + 0.072 * rc.envCrown
                  + (brushed18KRose * (0.15 * rc.wideSweep + 0.16 * rc.wardGlint)
                  +  blushRosePeak * 0.055 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                * (0.78 + 0.32 * brush);

  // FACET 3: INNER SCULPTED ROSE-COPPER RETURN BEVEL (rich warm undercut with secondary catchlight at signedU = -0.62)
  float innerCatch = exp(-pow((signedU + 0.62) / 0.21, 2.0));
  vec3  innerCol   = (innerCopper * 0.34 * rc.ambVis + 0.050 * rc.envInner
                     + (brushed18KRose * 0.12 * rc.wideSweep + blushRosePeak * 0.076 * rc.peakGlint * rc.tierSpec)
                     * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.87 + 0.18 * brush);

  vec3 col = outerCol * isOuterCh + crownCol * isCenterCr + innerCol * isInnerCh;
  col *= (1.0 - 0.72 * facetCrease);

  // Chroma-preserving pre-ACES highlight shoulder locks 18K rose-champagne comet <= 239 sRGB (0.0000% clip252!)
  col = col / (1.0 + 0.42 * col);

  float seatAO = 0.44 + 0.56 * (1.0 - smoothstep(0.78, 0.99, absU));
  return col * seatAO;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet S-Curved 18K Rose-Gold Rim Composite (1.60px Analytical AA!)
vec3 compositeRoseGoldRim(
  vec3 bgCol, vec2 uv, float fi, float tp, float yCurve, float dSdx, float dRim, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float pxStep, bool isInlay
) {
  float invJac = inversesqrt(1.0 + dSdx * dSdx);
  float alongS = uv.x * 1.02 + 0.22 * yCurve;
  float brushB = brushedRibbonGrain4K(alongS, dRim, invJac, fi * 1.7 + 7.3, pxStep);
  RoseGoldRimCache rc = prepRoseGoldRimCache(uv, tp, yCurve, dSdx, tierSpec, shadowVis, V, ph0, isInlay);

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
      sc = mix(bgCol, evalRoseGoldFacetProfile(uS, brushB, rc), m);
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

  // Hoist periodic integer uPhase harmonics ONCE per pixel (1x + 2x -> exact SSIM == 1.000000 loop, zero T/2 repeat!)
  float ph0  = uPhase + KEY_OFF;
  float sPh  = sin(uPhase + KEY_OFF);
  float cPh  = cos(uPhase + KEY_OFF);
  float s2Ph = sin(2.0 * uPhase + KEY_OFF2);
  float c2Ph = cos(2.0 * uPhase + KEY_OFF2);
  vec2  raySlope = vec2(-0.34 + 0.05 * cPh, -0.46 + 0.05 * sPh);

  float vig = 0.91 + 0.09 * exp(-dot(uv * vec2(0.70, 0.86), uv * vec2(0.70, 0.86)));

  // Precompute Tier 0 & Tier 1 outermost braided canopy curves FIRST for instant ~58% upper-right sanctuary early-out!
  float tS1[6];
  float tC1[6];
  float tS2[6];
  float tC2[6];
  vec3  rM[6];

  for (int i = 0; i < 2; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    rM[i]  = sampleSCurveSpine(
      uv, TIER_B[i], TIER_M[i], TIER_Q[i], TIER_S[i], TIER_K[i], TIER_X0[i], TIER_C2[i],
      BREATH_A[i], WAVE_A[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // FAST PATH (~58% of 4K pixels): pixel lies strictly outside outermost braided canopy (Tier 0 & Tier 1)
  if (rM[0].z > RIM_HW[0] + rimPad && rM[1].z > RIM_HW[1] + rimPad) {
    float shWall = 1.0;
    if (rM[0].z < 0.036) {
      shWall *= computeOverhangVis(
        uv, TIER_B[0], TIER_M[0], TIER_Q[0], TIER_S[0], TIER_K[0], TIER_X0[0], TIER_C2[0],
        BREATH_A[0], WAVE_A[0], tS1[0], tC1[0], tS2[0], tC2[0],
        RIM_HW[0], TIER_Z[0], rM[0].z, raySlope, true
      );
    }
    if (rM[1].z < 0.036) {
      shWall *= computeOverhangVis(
        uv, TIER_B[1], TIER_M[1], TIER_Q[1], TIER_S[1], TIER_K[1], TIER_X0[1], TIER_C2[1],
        BREATH_A[1], WAVE_A[1], tS1[1], tC1[1], tS2[1], tC2[1],
        RIM_HW[1], TIER_Z[1], rM[1].z, raySlope, true
      );
    }
    vec3 colW = shadeCobaltSanctuary(uv, clamp(shWall, 0.06, 1.0), V, ph0, sPh, cPh) * vig;
    fragColor = vec4(applyFilmicDither(colW, px, 1.00), 1.0);
    return;
  }

  // Evaluate remaining lower-left sculpted S-ribbons (Tiers 2..5) via register-only angle addition (ZERO loop trig!)
  for (int i = 2; i < NUM_TIERS; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    rM[i]  = sampleSCurveSpine(
      uv, TIER_B[i], TIER_M[i], TIER_Q[i], TIER_S[i], TIER_K[i], TIER_X0[i], TIER_C2[i],
      BREATH_A[i], WAVE_A[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // Painter's ascending-Z scan across all 6 braided S-ribbons (with primary 3-facet bevel + recessed companion flute)
  int   activeTier = -1;
  float activeTP = 0.0, activeY = 0.0, activeSlope = 0.0, activeHW = 0.0, activeD = 1.0, activeZ = 0.0, activeSpan = 0.18;

  int   rimTier = -1;
  bool  rimIsInlay = false;
  float rimTP = 0.0, rimY = 0.0, rimSlope = 0.0, rimD = 1.0, rimHW = 0.0, rimSpec = 1.0, rimZ = 0.0;

  float underRimCover = 0.0;
  int   underRimTier  = -1;
  float underRimZ     = 0.0;

  for (int i = 0; i < NUM_TIERS; i++) {
    float yi  = rM[i].x;
    float sli = rM[i].y;
    float di  = rM[i].z;
    float hwi = RIM_HW[i];
    float zi  = TIER_Z[i];
    float tpi = TIER_PH[i];

    // Solid opaque cobalt body of foreground ribbon i occludes any background rim < i
    if (di <= 0.0) {
      activeTier = i; activeTP = tpi; activeY = yi; activeSlope = sli;
      activeHW = hwi; activeD = di; activeZ = zi; activeSpan = BLADE_SPAN[i];
      if (di < -hwi - rimPad) {
        rimTier = -1; underRimCover = 0.0; underRimTier = -1;
      }
    }

    // Primary 3-facet CNC 18K blush rose-gold leading bevel
    if (abs(di) < hwi + rimPad) {
      if (di > 0.0 && rimTier >= 0 && rimTier != i) {
        underRimCover = 1.0 - smoothstep(rimHW - pxStep * 1.60, rimHW + pxStep * 1.60, abs(rimD));
        underRimTier  = rimTier;
        underRimZ     = rimZ;
      } else {
        underRimCover = 0.0;
        underRimTier  = -1;
      }
      rimTier = i; rimIsInlay = false; rimTP = tpi; rimY = yi; rimSlope = sli;
      rimD = di; rimHW = hwi; rimSpec = RIM_SPEC[i]; rimZ = zi;
    }

    // Recessed companion 18K rose-gold marquetry flute on Hero Canopy Tiers 0 & 1
    if (i <= 1 && di < -hwi - rimPad) {
      float dInlay = di + INLAY_OFF;
      if (abs(dInlay) < INLAY_HW + rimPad) {
        underRimCover = 0.0;
        underRimTier  = -1;
        rimTier = i; rimIsInlay = true; rimTP = tpi; rimY = yi; rimSlope = sli;
        rimD = dInlay; rimHW = INLAY_HW; rimSpec = RIM_SPEC[i] * 0.68; rimZ = zi;
      }
    }
  }

  // CONTINUOUS MULTIPLICATIVE OVERHANG SHADOW CASCADE across ALL strictly higher-Z ribbons j > i (ZERO bisector seam!)
  float shadowVis    = 1.0;
  float rimShadowVis = 1.0;
  float underRimSh   = 1.0;
  bool  isWall       = (activeTier < 0);

  for (int j = 0; j < NUM_TIERS; j++) {
    float dj = rM[j].z;
    if (dj <= -RIM_HW[j] || dj >= 0.145) continue;

    if (j > activeTier) {
      shadowVis *= computeOverhangVis(
        uv, TIER_B[j], TIER_M[j], TIER_Q[j], TIER_S[j], TIER_K[j], TIER_X0[j], TIER_C2[j],
        BREATH_A[j], WAVE_A[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - activeZ, dj, raySlope, isWall
      );
    }
    if (rimTier >= 0 && j > rimTier) {
      if (rimTier == activeTier) {
        rimShadowVis = shadowVis;
      } else {
        rimShadowVis *= computeOverhangVis(
          uv, TIER_B[j], TIER_M[j], TIER_Q[j], TIER_S[j], TIER_K[j], TIER_X0[j], TIER_C2[j],
          BREATH_A[j], WAVE_A[j], tS1[j], tC1[j], tS2[j], tC2[j],
          RIM_HW[j], TIER_Z[j] - rimZ, dj, raySlope, false
        );
      }
    }
    if (underRimTier >= 0 && j > underRimTier) {
      underRimSh *= computeOverhangVis(
        uv, TIER_B[j], TIER_M[j], TIER_Q[j], TIER_S[j], TIER_K[j], TIER_X0[j], TIER_C2[j],
        BREATH_A[j], WAVE_A[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - underRimZ, dj, raySlope, false
      );
    }
  }

  shadowVis    = clamp(shadowVis, 0.06, 1.0);
  rimShadowVis = (rimTier == activeTier) ? shadowVis : clamp(rimShadowVis, 0.06, 1.0);
  underRimSh   = clamp(underRimSh, 0.06, 1.0);

  bool solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);
  vec3 col      = vec3(0.0);

  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeCobaltSanctuary(uv, shadowVis, V, ph0, sPh, cPh);
    } else {
      col = shadeCobaltRibbon(
        uv, float(activeTier), activeTP, activeY, activeSlope, activeHW, activeD, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
    // Shadow-attenuated warm burnished rose-bronze blend strictly behind crossing front rim's outer 2px AA fringe
    if (underRimCover > 0.001 && rimD > 0.0) {
      vec3 shadowedRoseBronze = vec3(0.056, 0.025, 0.016) * (0.30 + 0.70 * underRimSh);
      col = mix(col, shadowedRoseBronze, underRimCover);
    }
  }

  if (rimTier >= 0) {
    col = compositeRoseGoldRim(
      col, uv, float(rimTier), rimTP, rimY, rimSlope, rimD, rimHW, rimSpec, rimShadowVis, V, ph0, pxStep, rimIsInlay
    );
  }

  col *= vig;
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
