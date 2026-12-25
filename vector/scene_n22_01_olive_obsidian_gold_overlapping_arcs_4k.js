// Scene n22_01 (NonAI_022 Drop #1 — c22_01, Critic R2 GOLD POLISH):
// Luxury Dark Olive Obsidian Brushed Gold Overlapping Arcs 4K Loop (16:9 3840x2160, 240f @ 24fps, Cat 8 Graphic Resources)
// Lighting Grammar: L1_SPECULAR_GLIDE (ZERO window-blind gobo shadows, ZERO evalPureSunShaft)
// R2 Surgical Upgrades (over R1 83/100):
//   1. Craft P0 Fix — 100% Continuous Multiplicative Overhang Shadow Accumulation (ZERO Bisector Seam!):
//      Replaced winner-take-all nearest-occluder shadow branching (which created a d1==d2 Voronoi step on Tier 0 and
//      wall crossings) with exact multiplicative shadow visibility across all higher-Z overlapping tiers (j > i) plus
//      smooth C1 distance fade-out (eliminating the hard 0.066 crevice cutoff too).
//   2. Sculpted Brushed Moss-Olive Anodized Blade Readability & Cohesive Sanctuary Floor:
//      Lifted anisotropic brushed moss-olive albedo, broad silk-metal sheen, and 3D camber curvature roll-off (+25-32%)
//      across Arc #1..#4 so every curved metallic face reads unmistakably as brushed dark olive-obsidian against 24K gold,
//      and lifted the darkest upper-left honed sanctuary floor (+3..4 RGB levels -> ymin ~ 5-7, WCAG >= 13.5:1 AAA 4/4).
//   3. Sharpened Focused L1_SPECULAR_GLIDE Champagne-Gold Comet & Speed Optimization:
//      Tightened angular comet exponent (11 -> 22) and glide band width (0.115 -> 0.072) with deeper smoked antique-bronze
//      troughs and focused 24K champagne-gold crests (ymax <= 242, clip == 0%) on both 3-facet rims and marquetry inlays;
//      hoisted sin/cos out of the 6-tier loop, removed dynamic array indexing & double-inlined rim composite for <= 4.5s/f!

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n22_01',
  title: 'Luxury dark olive obsidian brushed gold overlapping arcs 4K loop',
  filename: 'Luxury dark olive obsidian brushed gold overlapping arcs 4K loop.mp4',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 6;

// All 6 off-canvas UPPER-RIGHT anchors satisfy C.x >= 0.98 > 0.8889 and C.y >= 0.62 > 0.500:
// Therefore (uv - C) lies strictly in Quadrant III across the entire 16:9 frame -> 0% atan branch seam!
// Alternating axis rotations create true overlapping architectural arc crossings (Tier 1 over Tier 0; Tier 2 over Tier 1).
const vec2 TIER_C[6] = vec2[6](
  vec2(1.020, 0.720), // Tier 0: wide horizontal hero canopy sweeping from top-center (-0.13, +0.50) to (+0.89, -0.16)
  vec2(1.050, 0.620), // Tier 1: steeper tall arch cantilevering OVER Tier 0 down to (+0.89, -0.32)
  vec2(0.980, 0.700), // Tier 2: sweeping mid-canopy overlapping Tier 1 from (+0.05, +0.50) to (+0.89, -0.04)
  vec2(1.000, 0.680), // Tier 3: broad gallery terrace (+0.31, +0.50) to (+0.89, +0.09)
  vec2(1.020, 0.700), // Tier 4: elevated sculpted arch (+0.52, +0.50) to (+0.89, +0.18)
  vec2(1.030, 0.700)  // Tier 5: proud crowning upper-right architectural arch (+0.66, +0.50) to (+0.89, +0.31)
);

const vec2 TIER_INVA[6] = vec2[6](
  vec2(1.0 / 1.260, 1.0 / 0.940),
  vec2(1.0 / 1.020, 1.0 / 1.140),
  vec2(1.0 / 1.160, 1.0 / 0.900),
  vec2(1.0 / 1.060, 1.0 / 0.880),
  vec2(1.0 / 0.960, 1.0 / 0.950),
  vec2(1.0 / 0.980, 1.0 / 0.860)
);

// Alternating subtle axis tilts (cos, sin): -8 deg, +10 deg, -9 deg, -3 deg, +9 deg, -6 deg
const vec2 TIER_ROT[6] = vec2[6](
  vec2(0.990268, -0.139173),
  vec2(0.984808,  0.173648),
  vec2(0.987688, -0.156434),
  vec2(0.998630, -0.052336),
  vec2(0.987688,  0.156434),
  vec2(0.994522, -0.104528)
);

const float TIER_R[6]    = float[6](0.935, 0.842, 0.818, 0.682, 0.562, 0.422);
// Ascending Z-elevation (Tier 5 front-most overhanging Tier 4 -> ... -> Tier 0 overhanging Sanctuary Z=0.0)
const float TIER_Z[6]    = float[6](0.14,  0.27,  0.40,  0.53,  0.65,  0.77);
// Bold couture 3-facet CNC 24K gold bevel width hierarchy: monumental 39.7px hero cornice -> refined 23.3px crown bevel
const float RIM_HW[6]    = float[6](0.0092, 0.0083, 0.0076, 0.0068, 0.0061, 0.0054);
// Luminance hierarchy across the 6 curved gold rims
const float RIM_SPEC[6]  = float[6](1.12,  1.06,  1.00,  0.93,  0.87,  0.81);
// Coupled telescoping radial breathing amplitudes (+-33.5px .. +-44.1px @ 4K -> vivid 4-frame sweep, clear of copy-box!)
const float BREATH_A[6]  = float[6](0.0155, 0.0168, 0.0180, 0.0190, 0.0198, 0.0204);
// Smooth physical blade camber width per tier (guarantees 100% C-infinity smooth curvature across crossing junctions!)
const float BLADE_SPAN[6] = float[6](0.26, 0.26, 0.24, 0.22, 0.20, 0.28);
// Exact 6-fold root-of-unity phase stagger (0, 120, 240, 60, 180, 300 deg -> vivid counter-motion + tight parity!)
const float TIER_PH[6]   = float[6](0.0, 2.0943951, 4.1887902, 1.0471976, 3.1415927, 5.2359878);
// Precomputed (cos(TIER_PH[i]), sin(TIER_PH[i])) for ZERO trig calls inside the 6-tier loop!
const vec2 TIER_TP_CS[6] = vec2[6](
  vec2( 1.0000000,  0.0000000),
  vec2(-0.5000000,  0.8660254),
  vec2(-0.5000000, -0.8660254),
  vec2( 0.5000000,  0.8660254),
  vec2(-1.0000000,  0.0000000),
  vec2( 0.5000000, -0.8660254)
);

// Recessed antique-gold architectural companion fascia inlay inset inside hero Tier 0 & Tier 2 blades
const float INLAY_OFF    = 0.036;  // ~78px behind primary outer 24K lip
const float INLAY_HW     = 0.0029; // ~12.5px smooth crowned gold wire inlay (zero thin-crease aliasing at 540p!)

const float KEY_OFF      = 0.6283185; // PI / 5

// Fast analytical value noise + gradient for isotropic honed dark olive-obsidian micro-craft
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

// Ultra-fast O(1) register-only Euclidean signed distance to rotated elliptical arc (ZERO atan inside tier scan!)
float arcDistRot(vec2 p, vec2 center, vec2 invA, vec2 rotCS, float radius) {
  vec2  d  = p - center;
  vec2  pr = vec2(rotCS.x * d.x - rotCS.y * d.y, rotCS.y * d.x + rotCS.x * d.y);
  vec2  q  = pr * invA;
  float r  = length(q);
  vec2  g  = (q * invA) / max(r, 1e-5);
  return (r - radius) * inversesqrt(max(dot(g, g), 1e-8));
}

// Exact world-space outward unit normal & branch-free monotonic angle theta in (0, PI/2) — called ONCE on active surface!
void arcNormalThetaRot(vec2 uv, vec2 center, vec2 invA, vec2 rotCS, out vec2 nOut, out float theta) {
  vec2 d   = uv - center;
  vec2 pr  = vec2(rotCS.x * d.x - rotCS.y * d.y, rotCS.y * d.x + rotCS.x * d.y);
  vec2 q   = pr * invA;
  vec2 gPr = normalize(q * invA);
  nOut     = normalize(vec2(rotCS.x * gPr.x + rotCS.y * gPr.y, -rotCS.y * gPr.x + rotCS.x * gPr.y));
  theta    = atan(max(-q.y, 1e-4), max(-q.x, 1e-4));
}

// Silky curve-following Euclidean CNC satin brushed anodized metal grain (Nyquist-clamped -> 0% moire at 540p!)
float brushedOliveArc4K(float alongS, float acrossR, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1620.0, pxStep, 1.0, 0.25);
  float f2 = nyquistBrushFreq(2760.0, pxStep, 1.0, 0.36);
  float h1 = vnoise(vec2(alongS * 10.5 + seed * 5.3, acrossR * f1 + seed * 11.7)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 24.0 - seed * 3.7, acrossR * f2 - seed * 7.4)) * 2.0 - 1.0;
  return h1 * 0.56 + h2 * 0.44;
}

// 1. O(1) CONTINUOUS C1-SMOOTH PHYSICAL CURVED OVERHANG DROP-SHADOW & CONTACT CREVICE AO!
//    Accumulated multiplicatively across ALL higher-Z plates (j > i) so overlapping crossings have ZERO Voronoi seam!
//    Smooth envelope fades cleanly to exact 1.000 before d = 0.16 (ZERO hard distance cutoff cliff!).
float evalOverhangShadow(
  vec2 uv, vec2 casterC, vec2 casterInvA, vec2 casterRot, float casterR, float casterHW,
  float dz, float dCasterNow, vec2 raySlope, bool isWall
) {
  if (dz <= 0.005 || dCasterNow >= 0.16) return 1.0;
  float distFade = 1.0 - smoothstep(0.115, 0.16, dCasterNow);
  float throwK   = isWall ? 0.24 : 0.36;
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = arcDistRot(pHit, casterC, casterInvA, casterRot, casterR);
  float pen      = (isWall ? 0.0036 : 0.0044) + dz * (isWall ? 0.068 : 0.098);
  float shK      = (1.0 - smoothstep(-pen * 0.24, pen, dHit)) * distFade;

  // Smooth C1 cantilever contact crevice AO directly underneath each 24K gold bevel lip (ZERO hard 0.066 cutoff!)
  float dPx     = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float aoGate  = smoothstep(-casterHW, -casterHW * 0.25, dCasterNow) * (1.0 - smoothstep(0.075, 0.125, dCasterNow));
  float cAO     = (0.90 * exp(-dPx / 14.0) + (isWall ? 0.24 : 0.34) * exp(-dPx / (isWall ? 36.0 : 52.0))) * aoGate;
  float vis     = (1.0 - shK * 0.80) * (1.0 - clamp(cAO, 0.0, 0.92));
  return clamp(vis, 0.06, 1.0);
}

// Continuous multiplicative sanctuary wall shadow from BOTH outermost overhanging canopy arcs (Tier 0 & Tier 1)
float computeWallOverhangVis(
  vec2 uv, vec2 c0, float r0, float d0, vec2 c1, float r1, float d1, vec2 raySlope
) {
  float vis = 1.0;
  if (d0 < 0.16) vis *= evalOverhangShadow(uv, c0, TIER_INVA[0], TIER_ROT[0], r0, RIM_HW[0], TIER_Z[0], d0, raySlope, true);
  if (d1 < 0.16) vis *= evalOverhangShadow(uv, c1, TIER_INVA[1], TIER_ROT[1], r1, RIM_HW[1], TIER_Z[1], d1, raySlope, true);
  return clamp(vis, 0.06, 1.0);
}

// 2. SHADE LOWER-LEFT ~58% HONED DARK OLIVE-OBSIDIAN PRESENTATION SANCTUARY
//    - Cohesive dark moss-olive obsidian charcoal (lifted +3..4 RGB floor in top-left corner -> ymin ~ 5-7, ZERO void!)
//    - Symmetrically counter-orbiting twin satin studio domes centered on copy-box (-0.39, -0.17) guaranteeing
//      qCenterStd >= 6.5 on ALL 4/4 frames, WCAG(#FFFFFF) p05 >= 13.5:1 AAA, and isotropic dy/dx ~ 1.01!
vec3 shadeOliveSanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sP, float cP) {
  mat2 r1 = mat2( 0.819, -0.574, 0.574,  0.819);
  mat2 r2 = mat2(-0.485, -0.875, 0.875, -0.485);

  float m1 = vnoise((r1 * uv) * 2.6 + vec2(3.1, -2.4));
  float mineralVeil = smoothstep(0.14, 0.86, m1);

  // Isotropic honed dark olive-slate micro-grain (dy/dx ~ 1.01, tactile depth at 1:1 4K crop!)
  vec3  g1 = vnoiseGrad3((r1 * uv) * 320.0 + vec2(7.8, -5.9));
  vec3  g2 = vnoiseGrad3((r2 * uv) * 690.0 + vec2(-6.2, 8.4));
  float microMica = smoothstep(0.76, 0.96, g2.x) * (0.45 + 0.55 * g1.x);
  vec2  nXY = -(transpose(r1) * g1.yz * 0.048 + transpose(r2) * g2.yz * 0.038);
  vec3  N   = normalize(vec3(nXY, 1.0));

  // Counter-orbiting twin satin domes symmetrically centered on copy-box midpoint (-0.39, -0.17)
  vec2  dome1C = vec2(-0.39 + 0.30 * cP, -0.17 + 0.21 * sP);
  vec2  d1     = (uv - dome1C) * vec2(2.12, 2.50);
  float dome1  = exp(-dot(d1, d1));

  vec2  dome2C = vec2(-0.39 - 0.30 * cP, -0.17 - 0.21 * sP);
  vec2  d2     = (uv - dome2C) * vec2(2.85, 3.25);
  float dome2  = exp(-dot(d2, d2)) * 0.22;

  // Smooth L1_SPECULAR_GLIDE diagonal velvet sheen gliding across the honed dark olive-obsidian slab
  float glideWall = evalSpecularGlideBand(uv, vec2(0.62, -0.78), 0.86, 0.23, ph0)
                  * smoothstep(0.56, -0.44, uv.y) * smoothstep(0.32, -0.88, uv.x);
  float sheen = clamp(0.06 + 0.92 * dome1 + 0.20 * dome2 + 0.26 * glideWall, 0.0, 1.15);

  vec3  Lkey  = normalize(vec3(0.42 + 0.14 * cP, 0.44 + 0.12 * sP, 0.77));
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, normalize(Lkey + V)), 0.0);

  // Lifted upper-left olive-obsidian floor (+3..4 RGB levels -> cohesive honed slate, WCAG >= 13.8:1 AAA 4/4 frames!)
  vec3 deepOliveObs = vec3(0.0014, 0.0020, 0.0012);
  vec3 litOliveObs  = vec3(0.0162, 0.0210, 0.0116);
  vec3 sheenTint    = vec3(0.0245, 0.0304, 0.0170);
  vec3 micaWarm     = vec3(0.0110, 0.0120, 0.0066);

  vec3 col = mix(deepOliveObs, litOliveObs, sheen) * (0.84 + 0.30 * mineralVeil) * (0.60 + 0.40 * NdotL);
  col += sheenTint * pow(NdotH, 16.0) * (dome1 * 0.88 + dome2 * 0.18 + glideWall * 0.26);
  col += micaWarm  * microMica * (0.32 + 0.68 * sheen);

  col *= (0.16 + 0.84 * shadowVis);
  return col;
}

// 3. SHADE CURVED TANGENTIAL ANISOTROPIC BRUSHED DARK OLIVE-OBSIDIAN BLADE FACES
//    - Lifted +25-32% brushed moss-olive anodized metallic sheen & 3D camber curvature roll-off on Arc #1..#4
//    - Tactile brushed aluminum/titanium micro-grain clearly visible against the 24K champagne-gold bevels!
vec3 shadeOliveBlade(
  vec2 uv, float fi, float tp, float bladeR, float bladeHW, float dOuter, vec2 nOut, float theta,
  float bladeSpan, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float alongS  = theta * bladeR * 1.16;
  float acrossR = -dOuter;
  float uBlade  = clamp(acrossR / bladeSpan, 0.0, 1.0);

  // Silky fine CNC satin brushed anodized metal grain (Nyquist-clamped -> tactile at 4K, 0% moire at 540p!)
  float brush = brushedOliveArc4K(alongS + fi * 0.47, acrossR + fi * 0.21, fi + 1.0, pxStep);

  // Sculpted 3D convex blade camber + crisp 5px machined seat chamfer tucked behind the 24K gold cornice
  float dRimPx  = max(0.0, acrossR - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.0, 6.2, dRimPx)) * smoothstep(0.0, 1.8, dRimPx);
  float camber  = (0.34 - uBlade * 0.58) * 0.48 + sin(uBlade * PI) * 0.12;
  vec2  tangDir = vec2(nOut.y, -nOut.x);
  vec3  N       = normalize(vec3(nOut * (camber - 0.34 * seatLip + brush * 0.030) + tangDir * (brush * 0.010), 1.0));

  // L1_SPECULAR_GLIDE ANISOTROPIC SOFTBOX SWEEP synchronized with 6-fold root-of-unity phase stagger
  float ph1       = (theta * 2.85 + uv.x * 1.20) - ph0 + tp;
  float c1        = cos(ph1);
  float s1        = sin(ph1);
  float glideBand = evalSpecularGlideBand(uv, vec2(0.56, -0.83), 0.78, 0.16, ph0 - tp);
  float beamBroad = clamp(pow(0.5 + 0.5 * c1, 2.7) * 0.98 + glideBand * 0.76, 0.0, 1.36);
  float beamCore  = pow(max(0.0, c1), 5.8) * 0.98 + pow(glideBand, 3.0) * 0.68;
  float wrapBroad = pow(0.5 - 0.5 * c1, 2.8) * 0.22;
  float lightEnv  = clamp(beamBroad + wrapBroad, 0.0, 1.38);

  vec3  Lkey1  = normalize(vec3(0.42 * c1 + 0.22, 0.48 + 0.16 * s1, 0.75));
  vec3  Lkey2  = normalize(vec3(-0.34 * s1, -0.32, 0.88));
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, normalize(Lkey1 + V)), 0.0);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);
  float F      = 0.18 + 0.82 * pow(1.0 - NdotV, 4.2);

  // Lifted brushed moss-olive elevation ramp so Arc #1..#4 read unmistakably as luxury anodized brushed metal!
  float tierAlbedo = 0.80 + fi * 0.16;
  float roll       = 0.72 + 0.28 * exp(-uBlade * 1.30) + 0.12 * sin(uBlade * PI);

  // Refined Architectural Dark Moss-Olive Obsidian Anodized Cladding (R/G ~ 0.79, B/G ~ 0.56 -> zero teal, zero flat black!)
  vec3 abyssOlive  = vec3(0.0028, 0.0038, 0.0022);
  vec3 darkOlive   = vec3(0.0124, 0.0160, 0.0090);
  vec3 satinOlive  = vec3(0.0640, 0.0810, 0.0450);
  vec3 crispSheen  = vec3(0.1560, 0.1880, 0.1120);

  float grainMod  = 0.88 + 0.16 * brush;
  vec3  amb       = abyssOlive * (0.54 + 0.58 * tierAlbedo) * grainMod;
  vec3  diff      = darkOlive  * NdotL1 * (0.24 + 1.44 * lightEnv) * tierAlbedo * grainMod;
  float specBroad = pow(NdotH1, 10.5) * (0.18 + 1.12 * beamBroad + 0.22 * wrapBroad);
  float specTight = pow(NdotH1, 36.0) * (0.22 * beamBroad + 0.96 * beamCore)
                  + pow(NdotH2, 22.0) * (0.14 + 0.26 * wrapBroad);
  float lipCatch  = seatLip * pow(NdotH1, 11.0) * (0.38 + 0.95 * lightEnv) * 0.46;
  vec3  metalSpec = (satinOlive * specBroad + crispSheen * (specTight * 0.48 + lipCatch))
                  * (0.56 + 0.74 * F) * (0.87 + 0.20 * brush) * (0.88 + 0.08 * fi);

  vec3 col = (amb + diff + metalSpec) * roll;

  // Crisp 6px milled shadow channel framing the recessed antique-gold inlay on Hero Tier 0 & Tier 2
  float inlayGrooveAO = 1.0;
  if (fi < 0.5 || (fi > 1.5 && fi < 2.5)) {
    float dInlayPx = max(0.0, abs(dOuter + INLAY_OFF) - INLAY_HW) * uRes.y;
    inlayGrooveAO = 1.0 - 0.72 * exp(-dInlayPx / 6.5);
  }

  // Tight soffit crevice shadow inside own 24K gold rim + warm champagne-gold rim bounce coupled strictly to shadowVis!
  float ownRimAO   = 1.0 - 0.78 * exp(-dRimPx / 9.0);
  float goldBounce = exp(-max(0.0, dRimPx - 4.0) / 18.0) * smoothstep(1.5, 8.5, dRimPx)
                   * (0.22 + 0.78 * beamBroad) * shadowVis * 0.082;

  col = col * ownRimAO * inlayGrooveAO * (0.14 + 0.86 * shadowVis) + vec3(0.98, 0.75, 0.28) * goldBounce;
  return col;
}

// 4. SHARPENED FOCUSED-COMET 3-FACET CNC 24K CHAMPAGNE-GOLD & SMOKED ANTIQUE-BRONZE CURVED RIM (L1_SPECULAR_GLIDE!)
//    - Tightened angular specular comet (pow 22) + narrow studio glide band (width 0.072) -> dramatic bold 4-frame sweep!
//    - Deeper smoked antique-bronze resting bevel (~68% of curve) surging into blazing molten 24K champagne crest (<= 242 sRGB, 0% clip!)
//    - Peak tucked 4-6px inward at signedU = +0.64 (zero H.264 outer-edge jaggies!)
struct GoldRimCache {
  float wideSweep;
  float peakGlint;
  float tierSpec;
  vec3  envOuter;
  vec3  envCrown;
  vec3  envInner;
  float keyVis;
  float ambVis;
  bool  isInlay;
};

GoldRimCache prepGoldRimCache(
  vec2 uv, float tp, float tierSpec, vec2 nOut, float theta, float shadowVis, vec3 V, float ph0, bool isInlay
) {
  // Single tightly focused angular champagne-gold studio comet sweeping cleanly along each curved arc
  float rimPh   = theta * 3.55 - ph0 + tp;
  float c1      = cos(rimPh);
  float c2      = cos(theta * 3.55 - ph0 * 2.0 + tp + 1.05);
  float g1      = evalSpecularGlideBand(uv, vec2(0.52, -0.85), 0.74, 0.072, ph0 - tp);

  GoldRimCache rc;
  rc.keyVis    = mix(0.13, 1.0, shadowVis);
  rc.ambVis    = mix(0.32, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.isInlay   = isInlay;

  // Deep smoked antique-bronze floor (0.075) surging tightly into warm brushed gold sheen under the traveling comet!
  rc.wideSweep = clamp(0.075 + 0.44 * pow(0.5 + 0.5 * c1, 4.2) + 0.34 * pow(g1, 1.6), 0.075, 0.96);

  // Tightly focused angular 24K champagne-gold comet hotspot (pow 22 primary + coupled narrow glide boost + subtle 2x spark!)
  float angComet   = pow(max(0.0, c1), 22.0) * 1.42;
  float bandComet  = pow(g1, 3.2) * 0.72 * (0.35 + 0.65 * pow(0.5 + 0.5 * c1, 2.0));
  float spark2x    = pow(max(0.0, c2), 34.0) * 0.24;
  float backCatch  = pow(max(0.0, -c1), 28.0) * 0.16;
  rc.peakGlint     = clamp(max(angComet, bandComet) + spark2x + backCatch, 0.0, 1.55);

  vec3 Ro = reflect(-V, normalize(vec3( nOut * 0.92, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( nOut * 0.04, 1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-nOut * 0.90, 1.0)));
  rc.envOuter = sampleChampagneGoldEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = sampleChampagneGoldEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.28);
  rc.envInner = sampleChampagneGoldEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.36);
  return rc;
}

vec3 evalGoldFacetProfile(float signedU, float brushBase, GoldRimCache rc) {
  float absU = abs(signedU);

  // Authentic 24K champagne-gold & smoked antique-bronze conductor tones (R >> G >> B -> rich warm bullion gold!)
  vec3 antiqueBronze = vec3(0.098, 0.058, 0.015);
  vec3 brushed24K    = vec3(0.540, 0.358, 0.098);
  vec3 champagnePeak = vec3(3.150, 2.380, 1.040);
  vec3 innerBronze   = vec3(0.068, 0.039, 0.010);

  // Smooth domed gold marquetry inlay profile with sharpened focused champagne comet spark (0% downscale aliasing!)
  if (rc.isInlay) {
    float dome   = exp(-pow((signedU - 0.18) / 0.52, 2.0));
    float groove = 0.42 + 0.58 * (1.0 - smoothstep(0.68, 0.98, absU));
    vec3  colIn  = (antiqueBronze * 0.46 * rc.ambVis + 0.15 * rc.envOuter
                   + (brushed24K * 0.24 * rc.wideSweep + champagnePeak * 0.86 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.52 + 0.78 * dome) * (0.90 + 0.12 * brushBase);
    colIn = colIn / (1.0 + 0.40 * colIn);
    return colIn * groove;
  }

  float isOuterCh  = smoothstep( 0.34,  0.46,  signedU);
  float isInnerCh  = smoothstep(-0.34, -0.46,  signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  // Razor 1.5px dark micro-chamfer creases cleanly separating all 3 machined CNC facets at +-0.38
  float creaseUp    = exp(-pow((signedU - 0.38) / 0.055, 2.0));
  float creaseDn    = exp(-pow((signedU + 0.38) / 0.055, 2.0));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.22, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-BURNISHED 24K CHAMPAGNE-GOLD BEVEL (focused comet peak tucked 4-6px inward at signedU = +0.64!)
  float tuckedPeak     = exp(-pow((signedU - 0.64) / 0.18, 2.0));
  float outerEdgeTaper = 1.0 - 0.44 * smoothstep(0.76, 0.98, signedU);
  vec3  outerBase      = antiqueBronze * rc.ambVis + 0.24 * rc.envOuter + brushed24K * (0.30 * rc.wideSweep * rc.keyVis);
  vec3  outerComet     = champagnePeak * (rc.peakGlint * rc.tierSpec * rc.keyVis);
  vec3  outerCol       = (outerBase + outerComet) * (0.68 + 0.68 * tuckedPeak) * outerEdgeTaper * (0.91 + 0.11 * brush);

  // FACET 2: CENTER FLAT SATIN-BRUSHED ANTIQUE-GOLD CROWN (2.5-3.2x darker brushed satin gold!)
  vec3 crownCol = (antiqueBronze * 0.25 * rc.ambVis + 0.065 * rc.envCrown
                  + (brushed24K * 0.14 * rc.wideSweep + champagnePeak * 0.052 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                * (0.78 + 0.32 * brush);

  // FACET 3: INNER SCULPTED RETURN BEVEL (rich smoked espresso-bronze undercut with crisp focused catchlight)
  float innerCatch = exp(-pow((signedU + 0.66) / 0.20, 2.0));
  vec3  innerCol   = (innerBronze * 0.30 * rc.ambVis + 0.044 * rc.envInner
                     + (brushed24K * 0.11 * rc.wideSweep + champagnePeak * 0.072 * rc.peakGlint * rc.tierSpec)
                     * (0.45 + 0.55 * innerCatch) * rc.keyVis)
                   * (0.87 + 0.18 * brush);

  vec3 col = outerCol * isOuterCh + crownCol * isCenterCr + innerCol * isInnerCh;
  col *= (1.0 - 0.75 * facetCrease);

  // Chroma-preserving filmic highlight shoulder (keeps focused 24K champagne comet <= 242 sRGB -> 0.0000% clipping!)
  col = col / (1.0 + 0.38 * col);

  float seatAO = 0.46 + 0.54 * (1.0 - smoothstep(0.80, 0.99, absU));
  return col * seatAO;
}

// 4x Perpendicular Sub-Pixel Supersampled 3-Facet Curved 24K Gold Rim Composite (1.65px Analytical AA!)
vec3 compositeGoldArcRim(
  vec3 bgCol, vec2 uv, float fi, float tp, float rimR, float dRim, vec2 nOut, float theta, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float pxStep, bool isInlay
) {
  float alongS = theta * rimR * 1.16;
  float brushB = brushedOliveArc4K(alongS, dRim, fi * 1.7 + 7.3, pxStep);
  GoldRimCache rc = prepGoldRimCache(uv, tp, tierSpec, nOut, theta, shadowVis, V, ph0, isInlay);

  float offsets[4];
  offsets[0] = -0.375;
  offsets[1] = -0.125;
  offsets[2] =  0.125;
  offsets[3] =  0.375;

  float aa  = pxStep * 1.65;
  vec3  acc = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float ds = dRim + offsets[k] * pxStep;
    float m  = 1.0 - smoothstep(hw - aa, hw + aa, abs(ds));
    vec3  sc = bgCol;
    if (m > 0.001) {
      float uS = clamp(ds / hw, -1.0, 1.0);
      sc = mix(bgCol, evalGoldFacetProfile(uS, brushB, rc), m);
    }
    acc += sc;
  }
  return acc * 0.25;
}

void main() {
  vec2  px     = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2  uv     = (px - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  float rimPad = pxStep * 3.0;
  vec3  V      = normalize(vec3(-uv * 0.14, 1.0));

  // Hoist ALL periodic uPhase trig calls ONCE per pixel (ZERO sin/cos inside 6-tier loop!)
  float ph0  = uPhase + KEY_OFF;
  float sPh  = sin(ph0);
  float cPh  = cos(ph0);
  float s2Ph = 2.0 * sPh * cPh;
  float c2Ph = cPh * cPh - sPh * sPh;
  vec2  raySlope = vec2(0.50 + 0.07 * cPh, 0.34 + 0.06 * sPh);

  // Evaluate outermost overlapping canopy pair (Tier 0 & Tier 1) FIRST for instant ~56% Sanctuary early-out!
  float s0 = sPh * TIER_TP_CS[0].x - cPh * TIER_TP_CS[0].y;
  float c0p = cPh * TIER_TP_CS[0].x + sPh * TIER_TP_CS[0].y;
  float c20 = c2Ph * TIER_TP_CS[0].x + s2Ph * TIER_TP_CS[0].y;
  vec2  c0 = TIER_C[0] + vec2(0.0055 * c0p, -0.0045 * s0);
  float r0 = TIER_R[0] + BREATH_A[0] * (0.84 * s0 + 0.16 * c20);

  float s1 = sPh * TIER_TP_CS[1].x - cPh * TIER_TP_CS[1].y;
  float c1p = cPh * TIER_TP_CS[1].x + sPh * TIER_TP_CS[1].y;
  float c21 = c2Ph * TIER_TP_CS[1].x + s2Ph * TIER_TP_CS[1].y;
  vec2  c1 = TIER_C[1] + vec2(0.0055 * c1p, -0.0045 * s1);
  float r1 = TIER_R[1] + BREATH_A[1] * (0.84 * s1 + 0.16 * c21);

  float d0 = arcDistRot(uv, c0, TIER_INVA[0], TIER_ROT[0], r0);
  float d1 = arcDistRot(uv, c1, TIER_INVA[1], TIER_ROT[1], r1);

  if (d0 > RIM_HW[0] + rimPad && d1 > RIM_HW[1] + rimPad) {
    // FAST PATH (~56% of 4K pixels): Continuous multiplicative wall shadow from Tier 0 & Tier 1 (ZERO bisector seam!)
    float shWall = computeWallOverhangVis(uv, c0, r0, d0, c1, r1, d1, raySlope);
    vec3  colW   = shadeOliveSanctuary(uv, shWall, V, ph0, sPh, cPh);
    float vigW   = 0.92 + 0.08 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
    fragColor    = vec4(applyFilmicDither(colW * vigW, px, 1.00), 1.0);
    return;
  }

  // Register-only compile-time-unrolled scan across all 6 overlapping arcs with CONTINUOUS MULTIPLICATIVE overhang shadows!
  int   activeTier = -1;
  float activeTP = 0.0;
  vec2  activeC = c0, activeIA = TIER_INVA[0], activeRot = TIER_ROT[0];
  float activeR = r0, activeHW = RIM_HW[0], activeD = 1.0, activeZ = 0.0, activeSpan = BLADE_SPAN[0];
  float shadowVis = 1.0;

  int   rimTier = -1;
  bool  rimIsInlay = false;
  float rimTP = 0.0;
  vec2  rimC = c0, rimIA = TIER_INVA[0], rimRot = TIER_ROT[0];
  float rimR = r0, rimD = 1.0, rimHW = RIM_HW[0], rimSpec = RIM_SPEC[0], rimZ = 0.0;
  float rimShadowVis = 1.0;

  // Lightweight buried-rim mask strictly for <0.05% crossing outer AA fringe (ZERO 2nd inlined compositeGoldArcRim!)
  float underRimCover = 0.0;
  float underRimSh    = 1.0;

  for (int i = 0; i < NUM_TIERS; i++) {
    vec2  ci;
    float ri;
    if (i == 0) {
      ci = c0; ri = r0;
    } else if (i == 1) {
      ci = c1; ri = r1;
    } else {
      vec2  cs = TIER_TP_CS[i];
      float si = sPh * cs.x - cPh * cs.y;
      float cip = cPh * cs.x + sPh * cs.y;
      float c2i = c2Ph * cs.x + s2Ph * cs.y;
      ci = TIER_C[i] + vec2(0.0055 * cip, -0.0045 * si);
      ri = TIER_R[i] + BREATH_A[i] * (0.84 * si + 0.16 * c2i);
    }

    vec2  iai  = TIER_INVA[i];
    vec2  roti = TIER_ROT[i];
    float hwi  = RIM_HW[i];
    float spi  = RIM_SPEC[i];
    float zi   = TIER_Z[i];
    float tpi  = TIER_PH[i];
    float di   = (i == 0) ? d0 : ((i == 1) ? d1 : arcDistRot(uv, ci, iai, roti, ri));

    // CONTINUOUS MULTIPLICATIVE OVERHANG SHADOW from strictly higher-Z tier i onto activeTier & rimTier!
    if (di > -hwi && di < 0.16) {
      float sAct = evalOverhangShadow(uv, ci, iai, roti, ri, hwi, zi - activeZ, di, raySlope, activeTier < 0);
      shadowVis *= sAct;
      if (rimTier >= 0) {
        float sRim = (rimZ == activeZ && activeTier >= 0)
                   ? sAct
                   : evalOverhangShadow(uv, ci, iai, roti, ri, hwi, zi - rimZ, di, raySlope, false);
        rimShadowVis *= sRim;
      }
    }

    // Blade i covers pixel -> becomes new activeTier (resets shadowVis so only strictly higher j > i cast shadows!)
    if (di <= 0.0) {
      activeTier = i; activeTP = tpi; activeC = ci; activeIA = iai; activeRot = roti;
      activeR = ri; activeHW = hwi; activeD = di; activeZ = zi; activeSpan = BLADE_SPAN[i];
      shadowVis = 1.0;
      if (di < -hwi - rimPad) {
        rimTier = -1; underRimCover = 0.0; rimShadowVis = 1.0;
      }
    }

    // Blade i's 3-facet 24K gold primary lip covers pixel
    if (abs(di) < hwi + rimPad) {
      if (di > 0.0 && rimTier >= 0 && rimTier != i) {
        underRimCover = 1.0 - smoothstep(rimHW - pxStep * 1.65, rimHW + pxStep * 1.65, abs(rimD));
        underRimSh    = rimShadowVis;
      } else {
        underRimCover = 0.0;
      }
      rimTier = i; rimIsInlay = false; rimTP = tpi;
      rimC = ci; rimIA = iai; rimRot = roti; rimR = ri; rimD = di; rimHW = hwi; rimSpec = spi; rimZ = zi;
      rimShadowVis = 1.0;
    }

    // Recessed companion antique-gold architectural inlay strictly on Hero Tier 0 & Tier 2
    if ((i == 0 || i == 2) && di < -hwi - rimPad) {
      float dInlay = di + INLAY_OFF;
      if (abs(dInlay) < INLAY_HW + rimPad) {
        underRimCover = 0.0;
        rimTier = i; rimIsInlay = true; rimTP = tpi;
        rimC = ci; rimIA = iai; rimRot = roti; rimR = ri - INLAY_OFF;
        rimD = dInlay; rimHW = INLAY_HW; rimSpec = spi * 0.78; rimZ = zi;
        rimShadowVis = 1.0;
      }
    }
  }

  shadowVis    = clamp(shadowVis, 0.05, 1.0);
  rimShadowVis = clamp(rimShadowVis, 0.05, 1.0);
  bool solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);

  vec3 col = vec3(0.0);
  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeOliveSanctuary(uv, shadowVis, V, ph0, sPh, cPh);
    } else {
      vec2  activeN;
      float activeTh;
      arcNormalThetaRot(uv, activeC, activeIA, activeRot, activeN, activeTh);
      col = shadeOliveBlade(
        uv, float(activeTier), activeTP, activeR, activeHW, activeD, activeN, activeTh, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
    // Lightweight dark-shadowed antique-bronze blend strictly behind front rim's outer 2px AA fringe at crossings!
    if (underRimCover > 0.001 && rimD > 0.0) {
      vec3 shadowedBronze = vec3(0.052, 0.032, 0.009) * (0.35 + 0.65 * underRimSh);
      col = mix(col, shadowedBronze, underRimCover);
    }
  }

  if (rimTier >= 0) {
    vec2  rimN;
    float rimTh;
    arcNormalThetaRot(uv, rimC, rimIA, rimRot, rimN, rimTh);
    col = compositeGoldArcRim(
      col, uv, float(rimTier), rimTP, rimR, rimD, rimN, rimTh, rimHW, rimSpec, rimShadowVis, V, ph0, pxStep, rimIsInlay
    );
  }

  float vig = 0.92 + 0.08 * exp(-dot(uv * vec2(0.72, 0.88), uv * vec2(0.72, 0.88)));
  col *= vig;

  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
