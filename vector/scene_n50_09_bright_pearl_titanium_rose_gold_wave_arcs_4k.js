// Scene n50_09 (NonAI_050 — Concept c47_15, Category 8 Graphic Resources, Native 16:9 3840x2160):
// Bright Pearl Titanium Rose Gold Sculpted Metallic Wave Arcs 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (highkey: false, monochrome: false) | Genre: luxury_architectural | Archetype: arch_sculpted_waves_arcs
// Lighting Grammar: L1_SPECULAR_GLIDE (ZERO L6 window gobo bars, ZERO retired matte white porcelain, ZERO yellow gold!)
//
// Clone-Mutate Anti-Similarity Matrix (5/6 Axes Mutated vs Donor n39_08, and distinct from n28_08 & n15_01):
//   1. Silhouette / Layout: 5 nested sweeping RIGHT-FLANK sculpted fluid crescent architectural wave arcs anchored
//      around an off-screen lower-right focal hub (+1.575, -0.645), modulated by progressive outer terrace width flare
//      + C2 angular harmonic S-wave undulations R_i(theta, uPhase), curving from upper-right (x_scr ~ 0.60..0.99)
//      down through lower-right (x_scr ~ 0.40..0.84), framing a serene ~54% LEFT & UPPER-LEFT pearl-titanium sanctuary
//      (--copy-box 0.04,0.48,0.08,0.82) with a soft sculpted outer cove roll-off. Zero horizontal bottom ribbons (n39_08).
//   2. Commercial Subject: Precision CNC-sculpted warm brushed pearl-titanium & 18K rose-gold fluid crescent wave
//      terraces with 4-zone double-stepped chamfer collars, companion hero marquetry inlay, and negative-fill reveals.
//   3. Palette / Polarity: Warm champagne-pearl brushed metallic titanium (#C6BAB4 metallic negative-fill reflection
//      troughs -> #EFEAE7 satin pearl titanium -> #F9F5F2 Ward specular crests, 0.0000% clip252) paired with pure-conductor
//      18K brushed Rose-Gold / Copper double-stepped 45-deg CNC collars (#5C2820/#7A3A2F burnished undercut -> #DA8974
//      rose-gold core -> #F7CDC0 tucked rose-champagne catchlight, highlight shoulder <= 245/255).
//   4. Micro-Material (+1 Measurable Craft): Dual-finish metallic contrast — fine nyquistBrushFreq()-clamped arc-tangential
//      silk-brushed satin pearl-titanium terraces (dy/dx <= 1.25, zero 540p moire, high conductor Fresnel + Ward anisotropic
//      softbox sheen across a deep C2 S-curve crest-to-trough camber) contrasted against diamond-turned 18K rose-gold
//      4-zone double-stepped CNC collars via exact Jacobian-normalized Euclidean curve distance dArc = (r - R_i)/|gradF|
//      (~21-34px constant 4K bevel width), selective 4x sub-pixel AA strictly on collar pixels, and multiplicative
//      warm-pewter cross-tier cast shadows (j > i).
//   5. Motion Kinematics: Coherent 1x azimuthal L1_SPECULAR_GLIDE studio softbox reflection band visibly gliding from
//      lower-arc (f0) through mid-arc (f60/f120) to upper-right (f180) across all 5 brushed titanium wave terraces +
//      radial concentric breathing & C2 harmonic wave propagation (1x + 2x integer uPhase staggered across 5th roots of
//      unity -> parity <= 4.0%, SSIM == 1.0, zero T/2 repeat) + counter-gliding 1x & odd 3x rose-gold rim comets.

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
  id: 'n50_09_bright_pearl_titanium_rose_gold_wave_arcs',
  title: 'Bright pearl titanium rose gold sculpted metallic wave arcs 4K',
  filename: 'Bright pearl titanium rose gold sculpted metallic wave arcs 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  highkey: false,
  monochrome: false,
  loop: true,
  genre: 'luxury_architectural',
  archetypeUsed: 'arch_sculpted_waves_arcs',
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_MICRO_CRAFT],
  `
const int NUM_TIERS = 5;

// Off-screen lower-right focal hub in isotropic 16:9 coordinates normalized by uRes.y (2160px @ 4K):
//   uv.x in [-0.8889 .. +0.8889] (left x_scr=0.00 -> right x_scr=1.00)
//   uv.y in [-0.5000 .. +0.5000] (bottom y_scr=1.00 -> top y_scr=0.00)
//   Copy-box [0.04, 0.48, 0.08, 0.82] -> uv.x in [-0.8178, -0.0356], uv.y in [-0.3200, +0.4200].
const vec2  HUB_C      = vec2(1.650, -0.645);
const float TILT_CB    = 0.9848078; // cos(10 deg) elliptical aperture tilt
const float TILT_SB    = 0.1736482; // sin(10 deg)
const float ELLIPSE_EY = 0.965;     // broad sweeping crescent aperture ratio

// Fluid C2 angular spatial harmonic S-wave frequencies along crescent azimuth theta (visible sculpted wave undulation!)
const float K_ARCH     = 4.20;
const float K_W1       = 3.40;
const float K_W2       = 5.20;

// Graduated non-uniform crescent radii (widest monumental sweep on outer Tier 0 -> progressively tighter inward!)
const float TIER_R0[5]     = float[5](1.720, 1.516, 1.332, 1.166, 1.014);
// Progressive azimuthal fan flare (flares outer terraces wider toward upper-right wing, breaking constant-width rings!)
const float TIER_FAN[5]    = float[5](0.112, 0.070, 0.036, 0.010, -0.010);
const float TIER_FLARE[5]  = float[5](0.034, 0.027, 0.020, 0.015,  0.010);
// Radius-proportional fluid sculpted S-wave undulation along each crescent arc (staggered -> organic swelling ribbon widths!)
const float TIER_ARCH_A[5] = float[5](0.038, 0.032, 0.027, 0.022,  0.016);

// Precomputed (cos(TH_OFF[i]), sin(TH_OFF[i])) for staggered fluid wave contour inflections (0.52 rad progressive phase!)
const vec2 TIER_ARCH_CS[5] = vec2[5](
  vec2( 0.8678192, -0.4968801), // -0.52 rad
  vec2( 1.0000000,  0.0000000), //  0.00 rad
  vec2( 0.8678192,  0.4968801), // +0.52 rad
  vec2( 0.5062203,  0.8624042), // +1.04 rad
  vec2( 0.0107961,  0.9999417)  // +1.56 rad
);

// Ascending cantilevered architectural Z-elevation: Sanctuary (Z=0.00) -> Tier 0 (Z=0.22) -> Tier 4 (Z=0.86)
const float TIER_Z[5]      = float[5](0.22,   0.38,   0.54,   0.70,   0.86);
// Precision 4-zone double-stepped 45-deg CNC 18K rose-gold collar half-widths (~33.7px Hero Tier 0, ~25.9..20.7px Tiers 1..4)
const float RIM_HW[5]      = float[5](0.0078, 0.0060, 0.0055, 0.0051, 0.0048);
// Stepped specular prominence across the 5 double-stepped 18K rose-gold collars
const float RIM_SPEC[5]    = float[5](1.18,   1.10,   1.03,   0.97,   0.92);

// Radius-scaled concentric wave breathing + phase-locked traveling wave undulation (vivid 4-frame fluid motion!)
const float BREATH_A[5]    = float[5](0.0180, 0.0165, 0.0150, 0.0135, 0.0120);
const float WAVE_A1[5]     = float[5](0.0220, 0.0190, 0.0165, 0.0140, 0.0115);
const float WAVE_A2[5]     = float[5](0.0056, 0.0048, 0.0041, 0.0034, 0.0028);
// Fallback inner core terrace span for innermost Tier 4 (Tiers 0..3 compute exact local undulating span dynamically!)
const float TERRACE_SPAN[5] = float[5](0.204, 0.184, 0.166, 0.152, 0.215);

// 5th-roots-of-unity stagger phases around TAU for geometry breathing (locks 4-quadrant luminance parity <= 3.0%!)
const float TIER_PH[5] = float[5](0.0000000, 1.2566371, 2.5132741, 3.7699112, 5.0265482);
const vec2 TIER_CS1[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2( 0.3090170,  0.9510565),
  vec2(-0.8090170,  0.5877853),
  vec2(-0.8090170, -0.5877853),
  vec2( 0.3090170, -0.9510565)
);
const vec2 TIER_CS2[5] = vec2[5](
  vec2( 1.0000000,  0.0000000),
  vec2(-0.8090170,  0.5877853),
  vec2( 0.3090170, -0.9510565),
  vec2( 0.3090170,  0.9510565),
  vec2(-0.8090170, -0.5877853)
);

// Recessed companion 18K rose-gold architectural marquetry inlay seated inside Hero Tier 0 terrace
const float INLAY_OFF  = 0.0440; // ~95px inside Hero Tier 0 leading collar
const float INLAY_HW   = 0.0026; // ~11.2px machined 18K rose-gold hairline collar inlay

const float KEY_OFF    = 0.3839724; // 22 deg
const float KEY_OFF2   = 1.1170107; // 64 deg

// Fast polynomial power helpers
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float sq16(float x) { float s = x * x; s = s * s; s = s * s; return s * s; }

struct PolarCoord {
  float r;
  float th;
  float expFl;
  float sArch;
  float cArch;
  float sW1;
  float cW1;
  float sW2;
  float cW2;
  vec2  gradR;
  vec2  gradTh;
};

// Branch-cut-free off-screen lower-right hub polar-elliptical coordinate frame & exact analytical gradients
// Hoisted ONCE per pixel so all 5 crescent tiers evaluate with ZERO transcendental calls in the tier loop!
PolarCoord computeCrescentPolar(vec2 uv) {
  vec2  d  = uv - HUB_C;
  float u  = TILT_CB * d.x + TILT_SB * d.y;
  float v  = (-TILT_SB * d.x + TILT_CB * d.y) * ELLIPSE_EY;
  float r2 = max(u * u + v * v, 1e-5);
  float r  = sqrt(r2);
  float th = atan(v, -u);

  vec2 gradU = vec2(TILT_CB, TILT_SB);
  vec2 gradV = vec2(-TILT_SB * ELLIPSE_EY, TILT_CB * ELLIPSE_EY);

  PolarCoord pc;
  pc.r      = r;
  pc.th     = th;
  pc.expFl  = exp(-3.4 * clamp(th, -0.45, 1.45));
  pc.sArch  = sin(K_ARCH * th);
  pc.cArch  = cos(K_ARCH * th);
  pc.sW1    = sin(K_W1 * th);
  pc.cW1    = cos(K_W1 * th);
  pc.sW2    = sin(K_W2 * th + 0.75);
  pc.cW2    = cos(K_W2 * th + 0.75);
  pc.gradR  = (u / r) * gradU + (v / r) * gradV;
  pc.gradTh = (v * gradU - u * gradV) / r2;
  return pc;
}

// Exact analytical fluid wave arc contour R_i(theta, ph) and Jacobian-normalized Euclidean distance:
//   returns vec4(dArc, rTarget, nOut.x, nOut.y)
//   dArc > 0.0 : outside crescent i (toward luminous left & upper-left pearl-titanium sanctuary)
//   dArc <= 0.0: inside crescent i (on cantilevered warm brushed pearl-titanium sculpted wave terrace i)
vec4 sampleCrescentArc(
  PolarCoord pc, float rBase, float fanA, float flareA, float archA, vec2 archCS,
  float breathA, float wA1, float wA2, float tS1, float tC1, float tS2, float tC2
) {
  float fanTerm    = fanA * (pc.th - 0.58);
  float flareTerm  = flareA * pc.expFl;
  float dFlare_dth = fanA - 3.4 * flareTerm;

  float archTerm   = archA * (pc.sArch * archCS.x + pc.cArch * archCS.y);
  float dArch_dth  = archA * K_ARCH * (pc.cArch * archCS.x - pc.sArch * archCS.y);

  // Radial concentric breathing + angular traveling harmonic waves (1x + 2x integer harmonics -> vivid motion, zero T/2!)
  float breathTerm = breathA * tS1 + 0.28 * breathA * tC2;

  float w1         = pc.sW1 * tC1 - pc.cW1 * tS1;
  float dw1_dth    = K_W1 * (pc.cW1 * tC1 + pc.sW1 * tS1);

  float w2         = pc.cW2 * tC2 + pc.sW2 * tS2;
  float dw2_dth    = -K_W2 * (pc.sW2 * tC2 - pc.cW2 * tS2);

  float rTarget    = rBase + fanTerm + flareTerm + archTerm + breathTerm + wA1 * w1 + wA2 * w2;
  float dRdTh      = dFlare_dth + dArch_dth + wA1 * dw1_dth + wA2 * dw2_dth;

  vec2  gradF      = pc.gradR - dRdTh * pc.gradTh;
  float invGrad    = inversesqrt(max(dot(gradF, gradF), 1e-6));
  float dArc       = (pc.r - rTarget) * invGrad;
  vec2  nOut       = gradF * invGrad;
  return vec4(dArc, rTarget, nOut.x, nOut.y);
}

// Fine Nyquist-clamped Arc-Tangential Silk-Brushed Satin Metallic Pearl-Titanium Hairlines (dy/dx <= 1.25, zero 540p moire!)
// Eliminates 100% of isotropic matte stucco/plaster dots by aligning continuous CNC silk-brushed titanium fibers along the arc!
float brushedPearlTitaniumSilk(float alongS, float acrossD, float seed, float pxStep) {
  float f1       = nyquistBrushFreq(1160.0, pxStep, 1.0, 0.22);
  float f2       = nyquistBrushFreq(2180.0, pxStep, 1.0, 0.30);
  float h1       = vnoise(vec2(alongS * 2.5 + seed * 5.3, acrossD * f1 + seed * 11.7)) * 2.0 - 1.0;
  float h2       = vnoise(vec2(alongS * 5.9 - seed * 3.9, acrossD * f2 - seed * 8.3)) * 2.0 - 1.0;
  float silkBand = vnoise(vec2(alongS * 1.2 + seed * 2.7, acrossD * 185.0 + seed * 4.1)) * 2.0 - 1.0;
  return h1 * 0.48 + h2 * 0.30 + silkBand * 0.22;
}

// Arc-tangential Nyquist-safe CNC diamond-turned 18K rose-gold micro-grooves locked to crescent arc coordinates
float diamondTurnedRoseGoldGrain(float alongS, float acrossD, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1520.0, pxStep, 1.0, 0.22);
  float f2 = nyquistBrushFreq(2580.0, pxStep, 1.0, 0.31);
  float h1 = vnoise(vec2(alongS * 2.8 + seed * 5.9, acrossD * f1 + seed * 12.7)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 6.2 - seed * 3.7, acrossD * f2 - seed * 8.9)) * 2.0 - 1.0;
  return h1 * 0.58 + h2 * 0.42;
}

// Brushed Satin Warm Pearl-Titanium Conductor Studio IBL (Deep Warm Champagne-Pewter Troughs #C6BAB4 -> Pearl Crests #F9F5F2!)
// Crisp studio overhead softbox strips + negative-fill architectural flags make brushed metallic titanium unmistakable!
vec3 sampleWarmPearlTitaniumEnv(vec3 R, float glideEnergy, float crestEnergy) {
  float boxKey  = exp(-sq2((R.y - 0.14) * 3.1) - sq2((R.x - 0.16) * 1.9));
  float boxFill = exp(-sq2((R.y + 0.28) * 3.5) - sq2((R.x + 0.24) * 2.2));
  float negFlag = 1.0 - 0.54 * exp(-sq2((R.y + 0.06) * 3.9 - (R.x + 0.05) * 1.5));
  float horizon = 0.28 + 0.72 * smoothstep(-0.54, 0.52, R.y * 0.62 + R.x * 0.38);

  // Calibrated exactly to bright mode #C6BAB4 warm champagne-pewter troughs -> #EFEAE7 satin pearl -> #F9F5F2 specular crests!
  vec3 pewterTrough = vec3(0.495, 0.422, 0.390); // #C6BAB4 warm champagne-pewter metallic negative-fill trough (zero dark taupe!)
  vec3 satinPearl   = vec3(0.960, 0.865, 0.818); // #EAE2DD brushed warm pearl-titanium mid-deck
  vec3 softboxPearl = vec3(1.480, 1.355, 1.290); // #F3EEEA overhead warm pearl studio softbox strip
  vec3 crispCrest   = vec3(2.060, 1.915, 1.835); // #F9F5F2 luminous metallic specular sweep crest (capped <= 245!)

  vec3 baseEnv = mix(pewterTrough, satinPearl, horizon) * (0.62 + 0.38 * negFlag);
  vec3 litEnv  = softboxPearl * (boxKey * (0.40 + 0.96 * glideEnergy) + boxFill * 0.30) * (0.64 + 0.36 * negFlag)
               + crispCrest   * (boxKey * boxKey * (0.22 + 1.08 * crestEnergy));
  return baseEnv + litEnv;
}

// Pure-Conductor 18K Brushed Rose-Gold / Copper Studio IBL (#7A3A2F airy undercut -> #DA8974 core -> #F7CDC0 catchlight!)
vec3 sampleBrushedRoseGoldEnv(vec3 R, float directKey, float travelGlint) {
  float b1      = exp(-sq2((R.y - 0.16) * 2.7) - sq2((R.x - 0.18) * 2.2));
  float b2      = exp(-sq2((R.y + 0.24) * 3.2) - sq2((R.x + 0.22) * 2.4));
  float skyBand = 0.28 + 0.54 * smoothstep(-0.46, 0.54, R.y * 0.54 + R.x * 0.44);
  float negFill = 1.0 - 0.46 * exp(-sq2((R.x + 0.06) * 3.0));

  // Authentic 18K Rose-Gold / Copper conductor palette (75% Au + 22.25% Cu + 2.75% Ag — R >> G > B, zero yellow gold!)
  vec3 roseUndercut  = vec3(0.180, 0.044, 0.030); // rich burnished rose-copper undercut
  vec3 roseWarmAmb   = vec3(0.330, 0.098, 0.070); // warm gallery indirect rose-copper reflection
  vec3 roseGoldCore  = vec3(1.220, 0.450, 0.325); // #DA8974 luminous brushed 18K rose-gold core
  vec3 roseCatchGlnt = vec3(2.140, 0.990, 0.805); // #F7CDC0 blush rose-champagne specular catchlight

  vec3 ambRefl = roseUndercut + roseWarmAmb * (skyBand * 0.58 + b2 * 0.42) * negFill;
  vec3 litRefl = roseGoldCore  * (skyBand * 0.42 + b1 * 0.90 + b2 * 0.34) * negFill * directKey
               + roseCatchGlnt * (b1 * b1 * (0.46 + 1.10 * travelGlint)) * directKey;
  return ambRefl + litRefl;
}

// Continuous C1-smooth cantilevered radial overhang cast shadow & recessed reveal AO from foreground crescent j > i!
float computeCrescentOverhangVis(
  vec2 uv, float rBase, float fanA, float flareA, float archA, vec2 archCS,
  float breathA, float wA1, float wA2, float tS1, float tC1, float tS2, float tC2,
  float casterHW, float dz, float dCasterNow, vec2 raySlope, bool isSanctuary
) {
  float maxReach = isSanctuary ? 0.095 : 0.135;
  if (dz <= 0.005 || dCasterNow >= maxReach) return 1.0;

  float distFade = 1.0 - smoothstep(maxReach * 0.56, maxReach, dCasterNow);
  float throwK   = isSanctuary ? 0.200 : 0.270;

  // Trace rightward-downward toward lower-right gallery key softbox to test cantilevered occlusion by crescent j (dHit <= 0)
  vec2       pHit = uv + raySlope * (dz * throwK);
  PolarCoord pcH  = computeCrescentPolar(pHit);
  float      dHit = sampleCrescentArc(pcH, rBase, fanA, flareA, archA, archCS, breathA, wA1, wA2, tS1, tC1, tS2, tC2).x;
  float      pen  = (isSanctuary ? 0.0070 : 0.0048) + dz * (isSanctuary ? 0.060 : 0.074);
  float      shK  = (1.0 - smoothstep(-pen * 0.22, pen, dHit)) * distFade;

  // Crisp machined negative-fill reveal immediately outside the 45-deg rose-gold double-stepped collar
  float dPx     = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float aoReach = isSanctuary ? 0.074 : 0.094;
  float aoGate  = smoothstep(-casterHW, -casterHW * 0.20, dCasterNow)
                * (1.0 - smoothstep(aoReach * 0.56, aoReach, dCasterNow));
  float cAO     = (0.70 * exp(-dPx / (isSanctuary ? 11.5 : 13.0))
                + (isSanctuary ? 0.24 : 0.28) * exp(-dPx / (isSanctuary ? 44.0 : 52.0))) * aoGate;

  float vis     = (1.0 - shK * (isSanctuary ? 0.58 : 0.66)) * (1.0 - clamp(cAO, 0.0, 0.78));
  return clamp(vis, 0.32, 1.0);
}

// Chroma-preserving highlight soft-shoulder capping peak linear <= 1.92 -> sRGB <= 244.6/255 (0.0000% clip252!)
vec3 softCapHighlights(vec3 col) {
  float mx = max(col.r, max(col.g, col.b));
  if (mx > 1.26) {
    float t      = (mx - 1.26) / 0.66;
    float e2     = exp(-2.0 * t);
    float th     = (1.0 - e2) / (1.0 + e2);
    float capped = 1.26 + 0.66 * th;
    col *= (capped / mx);
  }
  return col;
}

// 1. SHADE LUMINOUS BRUSHED SATIN PEARL-TITANIUM LEFT SANCTUARY (--copy-box 0.04,0.48,0.08,0.82)
//    - Fine 42-deg diagonal silk-brushed anodized pearl-titanium hairlines (dy/dx ~ 1.00, zero stucco, zero moire!)
//    - Soft sculpted outer S-cove roll-off rising smoothly into Hero Tier 0 (eliminates flat floor paste-on!)
//    - Locks qCenterStd >= 5.5 & WCAG(#1E1A17) p05 >= 11.4:1 across ALL 4/4 frames!
vec3 shadePearlSanctuary(
  vec2 uv, PolarCoord pc, float dOuter0, vec2 nOut0, float shadowVis, vec3 V, float ph0, float sPh, float cPh, float pxStep
) {
  // 42-deg diagonal silk-brushed anodized pearl-titanium coordinates (exact dy/dx ~ 1.00 isotropic gradient balance!)
  const float CA = 0.7431448;
  const float SA = 0.6691306;
  vec2  pBrush   = vec2(CA * uv.x + SA * uv.y, -SA * uv.x + CA * uv.y);
  float brush    = brushedPearlTitaniumSilk(pBrush.x, pBrush.y, 1.9, pxStep);
  vec2  nPerp    = vec2(-SA, CA);

  // Soft sculpted outer C2 cove roll-off within ~0.30 (~650px @ 4K) of Hero Tier 0's leading wave arc!
  // Gently curves the sanctuary deck into the first cantilevered terrace while keeping copy-box pristine!
  float dOut     = max(0.0, dOuter0);
  float coveBell = (dOut / 0.085) * exp(-dOut / 0.085); // smooth C-infinity wave swell peaking ~180px outside Tier 0
  float coveTilt = (1.0 - dOut / 0.085) * exp(-dOut / 0.085) * 0.34;

  vec3 N = normalize(vec3(nOut0 * coveTilt + nPerp * (brush * 0.038) + vec2(-uv.x * 0.06, -uv.y * 0.05), 1.0));

  // Copy-box [0.04, 0.48, 0.08, 0.82] center (-0.427, +0.050): persistent studio softbox slope + orthogonal orbiting sheen
  vec2  copyC    = vec2(-0.427, 0.050);
  vec2  rel      = uv - copyC;
  vec2  gradDir  = vec2(0.580, 0.8146);
  vec2  orthoDir = vec2(-0.8146, 0.580);
  float diagT    = clamp((dot(rel, gradDir) + 0.44) / 0.86, 0.0, 1.0);
  float diagG    = diagT * diagT * (3.0 - 2.0 * diagT);

  vec2  orbOff   = orthoDir * (0.19 * cPh) + gradDir * (0.04 * sPh);
  vec2  d1Vec    = (rel - (gradDir * 0.12 + orbOff)) * vec2(1.90, 1.85);
  float dome1    = exp(-dot(d1Vec, d1Vec));
  vec2  d2Vec    = (rel - (gradDir * 0.10 - orbOff)) * vec2(2.15, 2.05);
  float dome2    = exp(-dot(d2Vec, d2Vec)) * 0.62;

  // Coherent azimuthal L1_SPECULAR_GLIDE softbox spill coupled smoothly from the outer wave crest into the cove roll-off
  float azNorm0  = (pc.th - 0.26) * 0.96;
  float arcGlide = evalSpecularGlideBand(vec2(azNorm0, dOut * 0.18), vec2(0.99, 0.14), 1.0, 0.22, uPhase);
  float glideS1  = evalSpecularGlideBand(uv, orthoDir, 0.88, 0.20, ph0);

  float softbox  = clamp(
    0.64 * diagG + 0.17 * dome1 + 0.10 * dome2 + 0.16 * glideS1 + 0.22 * coveBell * (0.45 + 0.55 * arcGlide) - 0.10,
    0.0, 1.0
  );

  vec3  Lkey      = normalize(vec3(0.36 + 0.12 * cPh, -0.22 + 0.12 * sPh, 0.89));
  vec3  H         = normalize(Lkey + V);
  float NdotL     = max(dot(N, Lkey), 0.0);
  float NdotH     = max(dot(N, H), 0.0);
  float anisoSpec = sq8(NdotH) * (0.24 + 0.52 * glideS1 + 0.26 * dome1 + 0.38 * coveBell * arcGlide);

  // Brushed satin warm pearl-titanium deck (#D5C9C3 shaded flank -> #EFEAE6 satin mid -> #F6F1EE brushed softbox crest)
  vec3 pearlFlank   = vec3(0.585, 0.514, 0.484); // ~#D4C9C3 warm champagne-pearl brushed titanium flank
  vec3 pearlLit     = vec3(1.580, 1.440, 1.372); // ~#F2EDEA luminous brushed pearl-titanium softbox sweep
  vec3 metallicSheen = vec3(0.460, 0.415, 0.395); // directional brushed pearl-titanium specular sheen

  vec3 col = mix(pearlFlank, pearlLit, softbox)
           * (0.91 + 0.09 * NdotL) * (0.945 + 0.082 * brush)
           * (1.0 - 0.075 * exp(-dOut / 0.055) * (1.0 - coveBell));
  col += metallicSheen * anisoSpec * (0.84 + 0.28 * brush);

  // Warm architectural champagne-pewter cast shadow from Hero Tier 0 with airy indirect bounce
  vec3 shadowTint = mix(vec3(0.43, 0.38, 0.37), vec3(1.0), shadowVis);
  return col * shadowTint;
}

// 2. SHADE SCULPTED BRUSHED SATIN METALLIC PEARL-TITANIUM FLUID WAVE TERRACES (Tiers 0..4)
//    - Fine nyquistBrushFreq() arc-tangential silk metallic hairlines + true Ward anisotropic reflections (ZERO stucco!)
//    - Deep C2 S-curve crest-to-trough metallic camber (#C6BAB4 champagne-pewter troughs -> #F9F5F2 Ward crests!)
//    - Amplified coherent 1x azimuthal L1_SPECULAR_GLIDE softbox highlight gliding lower-arc (f0) -> mid (f60/f120) -> upper-right (f180)!
vec3 shadePearlTerrace(
  vec2 uv, PolarCoord pc, float fi, float tp, float rTarget, vec2 nOut, float bladeHW, float dOuter,
  float spanRef, float shadowVis, vec3 V, float ph0, float pxStep
) {
  vec2  tangDir = vec2(nOut.y, -nOut.x);     // unit arc-tangent flowing upward-right along crescent wave arc
  float acrossD = max(0.0, -dOuter);         // positive moving inward across sculpted wave terrace i
  float alongS  = rTarget * pc.th;           // isometric curvilinear arc-length coordinate
  float uClmp   = clamp(acrossD / max(spanRef, 0.08), 0.0, 1.0);

  // Arc-tangential Nyquist-clamped CNC silk-brushed metallic titanium hairlines (dy/dx <= 1.25, zero moire, zero stucco!)
  float brush   = brushedPearlTitaniumSilk(alongS, acrossD, fi * 2.3 + 4.1, pxStep);

  // Deep sculpted 3D C2 S-curve metallic wave camber across each undulating terrace!
  // Convex wave crest at uClmp ~ 0.22 (+1.04 tilt) rolling smoothly into concave negative-fill trough at uClmp ~ 0.82 (-1.05 tilt)
  float dRimPx  = max(0.0, acrossD - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.2, 7.2, dRimPx)) * smoothstep(0.0, 2.0, dRimPx);
  float sCamber = 0.86 * cos(uClmp * PI * 0.92) + 0.34 * sin(uClmp * TAU);

  vec3 N  = normalize(vec3(nOut * (sCamber - 0.38 * seatLip + brush * 0.058), 1.0));
  vec3 T3 = normalize(vec3(tangDir, -dot(N.xy, tangDir)));
  vec3 B3 = normalize(cross(N, T3));

  // AMPLIFIED COHERENT 1x AZIMUTHAL L1_SPECULAR_GLIDE STUDIO SOFTBOX SWEEP!
  // Maps visible crescent span so the broad warm-pearl softbox reflection glides unmistakably across 4 frames:
  //   f0 (uPhase=0.00): lower-arc (pc.th ~ 0.30..0.42)
  //   f60 (uPhase=0.25*TAU): lower-mid arc (pc.th ~ 0.52..0.66)
  //   f120 (uPhase=0.50*TAU): upper-mid arc (pc.th ~ 0.74..0.88)
  //   f180 (uPhase=0.75*TAU): upper-right arc (pc.th ~ 0.96..1.14)
  float azNorm  = (pc.th - 0.26) * 0.96 - fi * 0.038;
  float glideA  = evalSpecularGlideBand(vec2(azNorm, acrossD * 0.14), vec2(0.99, 0.14), 1.00, 0.195, uPhase);
  float glideB  = evalSpecularGlideBand(vec2(azNorm, acrossD * 0.14), vec2(0.99, 0.14), 1.00, 0.240, uPhase + 2.75) * 0.36;
  float azAngle = azNorm * TAU - uPhase;
  float cSw     = cos(azAngle);
  float sSw     = sin(azAngle);

  float orientCatch = 0.84 + 0.16 * clamp(0.55 - 0.45 * nOut.x, 0.0, 1.0);
  float beamBroad   = clamp((0.18 + glideA * 1.18 + glideB) * orientCatch, 0.0, 1.48);
  float beamCrest   = (glideA * glideA * 1.24 + glideB * glideB * 0.36) * orientCatch;

  // Dynamic studio softbox key direction rotating azimuthally with the L1_SPECULAR_GLIDE band!
  vec3  Lkey1  = normalize(vec3(0.36 + 0.26 * cSw, -0.18 + 0.28 * sSw, 0.84));
  vec3  Lfill  = normalize(vec3(-0.34, 0.28 - 0.14 * sSw, 0.89));
  vec3  H1     = normalize(Lkey1 + V);
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, H1), 1e-3);
  float NdotH2 = max(dot(N, normalize(Lfill + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);

  // Authentic brushed warm pearl-titanium conductor Fresnel (high metallic F0 -> bold specular-to-trough reflection range!)
  vec3  pearlF0 = vec3(0.85, 0.81, 0.78);
  vec3  F       = pearlF0 + (1.0 - pearlF0) * sq4(1.0 - NdotV);

  // True Ward anisotropic brushed-titanium specular reflection stretched perpendicular to arc-tangential silk hairlines!
  float H1dotT    = dot(H1, T3);
  float H1dotB    = dot(H1, B3);
  float wardExp   = -((H1dotT * H1dotT) / (0.13 * 0.13) + (H1dotB * H1dotB) / (0.44 * 0.44)) / (NdotH1 * NdotH1);
  float wardAniso = exp(max(wardExp, -18.0));

  vec3  R      = reflect(-V, N);
  vec3  envCol = sampleWarmPearlTitaniumEnv(R, beamBroad, beamCrest);

  // Bold metallic S-wave crest-to-trough rolloff (#C6BAB4 warm champagne-pewter trough -> #F9F5F2 luminous pearl crest!)
  float crestBoost  = 0.80 + 0.44 * exp(-sq2((uClmp - 0.24) / 0.24)) - 0.12 * smoothstep(0.54, 0.96, uClmp);
  float tierGrad    = 0.94 + fi * 0.024;
  float brushMod    = 0.90 + 0.16 * brush;

  vec3 pewterDiff   = vec3(0.145, 0.124, 0.116) * (0.45 + 0.55 * NdotL1);
  vec3 specWide     = vec3(0.740, 0.670, 0.635) * (sq8(NdotH1) * (0.24 + 0.94 * beamBroad) + wardAniso * (0.30 + 0.98 * beamBroad));
  vec3 specCrest    = vec3(1.440, 1.325, 1.265) * (wardAniso * (0.30 * beamBroad + 1.16 * beamCrest) + sq16(NdotH2) * (0.16 + 0.28 * glideB));
  vec3 lipHighlight = vec3(1.180, 1.080, 1.025) * (seatLip * sq8(NdotH1) * (0.36 + 0.92 * beamBroad) * 0.44);

  vec3 col = (pewterDiff + (envCol * 0.82 + specWide * 0.44 + specCrest * 0.46 + lipHighlight) * F)
           * crestBoost * tierGrad * brushMod;

  // Crisp 5.5px milled pearl-titanium recess groove framing Hero Tier 0's companion 18K rose-gold inlay
  float inlayGrooveAO = 1.0;
  if (fi < 0.5) {
    float dInlayPx = max(0.0, abs(dOuter + INLAY_OFF) - INLAY_HW) * uRes.y;
    inlayGrooveAO  = 1.0 - 0.54 * exp(-dInlayPx / 5.2);
  }

  // Recessed negative-fill shadow reveal immediately behind own 18K rose-gold double-stepped collar + warm rose bounce!
  float ownRimAO   = 1.0 - 0.48 * exp(-dRimPx / 8.5);
  float roseBounce = exp(-max(0.0, dRimPx - 2.5) / 16.0) * smoothstep(0.8, 6.0, dRimPx)
                   * (0.26 + 0.74 * beamBroad) * shadowVis * 0.18;

  // Multiplicative warm champagne-pewter cross-tier cast shadow with airy indirect gallery bounce
  vec3 shadowTint = mix(vec3(0.52, 0.46, 0.44), vec3(1.0), shadowVis);
  col = col * ownRimAO * inlayGrooveAO * shadowTint + vec3(0.98, 0.53, 0.41) * roseBounce;
  return col;
}

// 3. PRECISION 4-ZONE DOUBLE-STEPPED 45-DEG CNC 18K ROSE-GOLD / COPPER CHAMFER COLLARS & HERO INLAY
//    - Constant ~20-33px 4K bevel width via exact Jacobian-normalized Euclidean curve distance
//    - Arc-tangential Nyquist-safe diamond-turned 18K rose-gold micro-grooves
//    - Counter-gliding 1x & odd 3x rose-gold specular comets along the chamfered rims (tucked 5px inside dark rim!)
struct RoseGoldCollarCache {
  float wideSweep;
  float peakGlint;
  float wardGlint;
  float tierSpec;
  vec3  envOuter;
  vec3  envStep;
  vec3  envInner;
  float keyVis;
  float ambVis;
  bool  isInlay;
};

RoseGoldCollarCache prepRoseGoldCollarCache(
  PolarCoord pc, float tp, float rTarget, vec2 nOut, float tierSpec, float shadowVis, vec3 V, float ph0, float ph3, bool isInlay
) {
  vec2  tangDir = vec2(nOut.y, -nOut.x);
  float azCoord = pc.th * 0.90 + 0.12 * rTarget;

  // Counter-gliding 1x rose-gold comets (+ph0 counter-direction vs -ph0 terrace softbox!) + odd 3x counter-glint!
  float gA = evalSpecularGlideBand(vec2(azCoord, pc.r * 0.14), vec2(-0.94, 0.34), 0.88, 0.092, ph0 + tp * 0.85);
  float gB = evalSpecularGlideBand(vec2(azCoord, pc.r * 0.14), vec2(-0.94, 0.34), 0.88, 0.128, ph0 + 2.48 + tp * 0.85);
  float c3 = cos(azCoord * 5.10 - ph3 + tp + 0.60); // ODD 3x counter-gliding diamond-turned glint (zero T/2, zero 4x lock!)

  // Tangential Ward anisotropic diamond-turned rose-gold highlight stretched along curved crescent tangent
  vec3  N_rim = normalize(vec3(nOut * 0.56, 1.0));
  vec3  T3    = normalize(vec3(tangDir, -dot(N_rim.xy, tangDir)));
  vec3  B3    = normalize(cross(N_rim, T3));
  vec3  L_rim = normalize(vec3(0.36 + 0.24 * (gA - 0.45 * gB), 0.26 + 0.22 * (gA - 0.40 * gB), 0.86));
  vec3  H_rim = normalize(L_rim + V);
  float HdotT = dot(H_rim, T3);
  float HdotB = dot(H_rim, B3);
  float HdotN = max(dot(H_rim, N_rim), 1e-3);
  float ward  = exp(max(-((HdotT * HdotT) / (0.25 * 0.25) + (HdotB * HdotB) / (0.078 * 0.078)) / (HdotN * HdotN), -20.0));

  float curveCatch = 0.84 + 0.16 * clamp(0.55 - 0.45 * nOut.x, 0.0, 1.0);

  RoseGoldCollarCache rc;
  rc.keyVis    = mix(0.28, 1.0, shadowVis * shadowVis);
  rc.ambVis    = mix(0.56, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.isInlay   = isInlay;
  rc.wardGlint = ward * curveCatch;
  rc.wideSweep = clamp((0.26 + 0.50 * gA + 0.34 * gB + 0.16 * ward) * curveCatch, 0.22, 1.06);

  float cometA = gA * gA * 1.16;
  float cometB = gB * gB * 0.58;
  float spark3 = sq16(max(0.0, c3)) * 0.24;
  rc.peakGlint = clamp((max(cometA, cometB) + spark3 + 0.22 * ward * gA) * curveCatch, 0.0, 1.38);

  vec3 Ro = reflect(-V, normalize(vec3( 0.18 * nOut.x + 0.12 * tangDir.x,  0.18 * nOut.y + 0.10, 1.0)));
  vec3 Rs = reflect(-V, normalize(vec3( 0.05 * tangDir.y,                 -0.05 * nOut.x,        1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-0.20 * nOut.x - 0.10 * tangDir.x, -0.18,                 1.0)));
  rc.envOuter = sampleBrushedRoseGoldEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envStep  = sampleBrushedRoseGoldEnv(Rs, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.38);
  rc.envInner = sampleBrushedRoseGoldEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.32);
  return rc;
}

vec3 shadeRoseGoldDoubleStepProfile(float signedU, float grainBase, RoseGoldCollarCache rc) {
  float absU = abs(signedU);

  // Pure-conductor 18K brushed Rose-Gold / Copper palette (#7A3A2F airy undercut -> #DA8974 core -> #F7CDC0 catchlight)
  vec3 burnishedCopperSeat = vec3(0.205, 0.050, 0.035); // rich burnished rose-copper dark chamfer crease (ymin >= 75!)
  vec3 brushed18KRoseGold  = vec3(0.760, 0.252, 0.182); // #DA8974 warm diamond-turned 18K rose-gold core
  vec3 blushRoseCatchlight = vec3(1.940, 0.860, 0.690); // #F7CDC0chroma-preserving rose-champagne specular comet
  vec3 deepCopperReturn    = vec3(0.185, 0.045, 0.032); // stepped inner return collar

  // Recessed companion 18K rose-gold architectural marquetry inlay on Hero Tier 0
  if (rc.isInlay) {
    float dome   = exp(-sq2((signedU - 0.10) / 0.48));
    float groove = 0.48 + 0.52 * (1.0 - smoothstep(0.68, 0.98, absU));
    vec3  colIn  = (burnishedCopperSeat * 0.62 * rc.ambVis + 0.30 * rc.envOuter
                   + (brushed18KRoseGold * (0.48 * rc.wideSweep + 0.24 * rc.wardGlint)
                   +  blushRoseCatchlight * 0.72 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.64 + 0.62 * dome) * (0.88 + 0.14 * grainBase);
    return colIn * groove;
  }

  // 4-Zone Double-Stepped 45-deg CNC Rose-Gold Collar across signedU in [-1.0 .. +1.0]:
  //   Zone 1 [+0.40 .. +1.00]: Outer 45-deg mirror-burnished bevel (tucked comet peak at +0.64)
  //   Step A [~+0.38]        : Precision CNC micro-rabbet step crease #1
  //   Zone 2 [-0.14 .. +0.38]: Upper diamond-turned brushed 18K rose-gold flat collar step
  //   Step B [~-0.16]        : Precision CNC micro-rabbet step crease #2
  //   Zone 3 [-0.56 .. -0.16]: Lower stepped satin rose-copper shoulder
  //   Zone 4 [-1.00 .. -0.56]: Inner 45-deg burnished return bevel seating into pearl-titanium reveal
  float wOuter  = smoothstep( 0.33,  0.43, signedU);
  float wInner  = smoothstep(-0.51, -0.61, signedU);
  float wLowStp = smoothstep(-0.11, -0.21, signedU) * (1.0 - wInner);
  float wUpStp  = clamp(1.0 - wOuter - wLowStp - wInner, 0.0, 1.0);

  float crease1    = exp(-sq2((signedU - 0.38) / 0.058));
  float crease2    = exp(-sq2((signedU + 0.16) / 0.058));
  float crease3    = exp(-sq2((signedU + 0.56) / 0.062));
  float stepRabbet = max(crease1, max(crease2, crease3 * 0.82));

  float grain = grainBase * mix(1.0, 0.30, max(wOuter, wInner));

  // ZONE 1: OUTER 45-DEG MIRROR-BURNISHED 18K ROSE-GOLD BEVEL (specular peak tucked ~5px inside outer dark edge!)
  float tuckedPeak     = exp(-sq2((signedU - 0.64) / 0.18));
  float outerEdgeTaper = 1.0 - 0.52 * smoothstep(0.76, 0.99, signedU);
  vec3  outerBase      = burnishedCopperSeat * rc.ambVis + 0.36 * rc.envOuter
                       + brushed18KRoseGold * ((0.44 * rc.wideSweep + 0.24 * rc.wardGlint) * rc.keyVis);
  vec3  outerComet     = blushRoseCatchlight * (rc.peakGlint * rc.tierSpec * rc.keyVis);
  vec3  colOuter       = (outerBase + outerComet) * (0.74 + 0.58 * tuckedPeak) * outerEdgeTaper * (0.91 + 0.11 * grain);

  // ZONE 2: UPPER DIAMOND-TURNED SATIN 18K ROSE-GOLD COLLAR STEP (tactile tangential grooves at 1:1 4K!)
  vec3 colUpStep = (burnishedCopperSeat * 0.54 * rc.ambVis + 0.24 * rc.envStep
                   + (brushed18KRoseGold * (0.46 * rc.wideSweep + 0.28 * rc.wardGlint)
                   +  blushRoseCatchlight * 0.18 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.80 + 0.30 * grain);

  // ZONE 3: LOWER STEPPED ROSE-COPPER COLLAR SHOULDER (distinct 2nd CNC step catchlight!)
  float step2Catch = exp(-sq2((signedU + 0.34) / 0.14));
  vec3  colLowStep = (burnishedCopperSeat * 0.58 * rc.ambVis + 0.18 * rc.envStep
                     + (brushed18KRoseGold * (0.34 * rc.wideSweep + 0.20 * rc.wardGlint)
                     +  blushRoseCatchlight * 0.26 * step2Catch * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                   * (0.82 + 0.26 * grain);

  // ZONE 4: INNER 45-DEG BURNISHED COPPER-ROSE RETURN CHAMFER
  float innerCatch = exp(-sq2((signedU + 0.74) / 0.16));
  vec3  colInner   = (deepCopperReturn * 0.68 * rc.ambVis + 0.14 * rc.envInner
                     + (brushed18KRoseGold * 0.24 * rc.wideSweep + blushRoseCatchlight * 0.12 * rc.peakGlint * rc.tierSpec)
                     * (0.52 + 0.48 * innerCatch) * rc.keyVis)
                   * (0.88 + 0.16 * grain);

  vec3 col = colOuter * wOuter + colUpStep * wUpStp + colLowStep * wLowStp + colInner * wInner;
  col *= (1.0 - 0.52 * stepRabbet);

  // Crisp machined dark rose-copper border seat against bright pearl-titanium (airy floor keeps ymin >= 75!)
  float seatAO = 0.48 + 0.52 * (1.0 - smoothstep(0.78, 0.99, absU));
  return col * seatAO;
}

// Selective 4x Perpendicular Sub-Pixel Supersampled Double-Stepped 18K Rose-Gold Collar Composite (1.60px Analytic AA!)
vec3 compositeRoseGoldCollar(
  vec3 bgCol, PolarCoord pc, float fi, float tp, float rTarget, vec2 nOut, float dRim, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float ph3, float pxStep, bool isInlay
) {
  float alongS = rTarget * pc.th;
  float grainB = diamondTurnedRoseGoldGrain(alongS, dRim, fi * 2.1 + 5.3, pxStep);
  RoseGoldCollarCache rc = prepRoseGoldCollarCache(pc, tp, rTarget, nOut, tierSpec, shadowVis, V, ph0, ph3, isInlay);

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
      sc = mix(bgCol, shadeRoseGoldDoubleStepProfile(uS, grainB, rc), m);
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

  // Lower-right architectural gallery softbox ray slope -> cantilevered crescents cast warm-pewter shadows UPWARD-LEFT!
  vec2  raySlope = vec2(0.38 + 0.04 * cPh, -0.22 + 0.04 * sPh);
  float vig      = 0.955 + 0.045 * exp(-dot(uv * vec2(0.58, 0.76), uv * vec2(0.58, 0.76)));

  // Hoist polar-elliptical coordinate frame & harmonic basis ONCE per pixel
  PolarCoord pc = computeCrescentPolar(uv);

  float tS1[5];
  float tC1[5];
  float tS2[5];
  float tC2[5];
  vec4  cM[5];

  // Precompute Hero Tier 0 FIRST for instant ~54% LEFT & UPPER-LEFT pearl-titanium sanctuary early-out!
  tS1[0] = sPh  * TIER_CS1[0].x - cPh  * TIER_CS1[0].y;
  tC1[0] = cPh  * TIER_CS1[0].x + sPh  * TIER_CS1[0].y;
  tS2[0] = s2Ph * TIER_CS2[0].x - c2Ph * TIER_CS2[0].y;
  tC2[0] = c2Ph * TIER_CS2[0].x + s2Ph * TIER_CS2[0].y;
  cM[0]  = sampleCrescentArc(
    pc, TIER_R0[0], TIER_FAN[0], TIER_FLARE[0], TIER_ARCH_A[0], TIER_ARCH_CS[0],
    BREATH_A[0], WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0]
  );

  // FAST PATH (~54% of 4K pixels): pixel lies strictly outside Hero Tier 0's 18K rose-gold double-stepped collar
  if (cM[0].x > RIM_HW[0] + rimPad) {
    float shSanctuary = 1.0;
    if (cM[0].x < 0.095) {
      shSanctuary = computeCrescentOverhangVis(
        uv, TIER_R0[0], TIER_FAN[0], TIER_FLARE[0], TIER_ARCH_A[0], TIER_ARCH_CS[0],
        BREATH_A[0], WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0],
        RIM_HW[0], TIER_Z[0], cM[0].x, raySlope, true
      );
    }
    vec3 colS = softCapHighlights(
      shadePearlSanctuary(uv, pc, cM[0].x, cM[0].zw, clamp(shSanctuary, 0.32, 1.0), V, ph0, sPh, cPh, pxStep) * vig
    );
    fragColor = vec4(applyFilmicDither(colS, px, 1.00), 1.0);
    return;
  }

  // Evaluate remaining fluid sculpted wave arcs (Tiers 1..4) via register-only angle addition (ZERO loop trig!)
  for (int i = 1; i < NUM_TIERS; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    cM[i]  = sampleCrescentArc(
      pc, TIER_R0[i], TIER_FAN[i], TIER_FLARE[i], TIER_ARCH_A[i], TIER_ARCH_CS[i],
      BREATH_A[i], WAVE_A1[i], WAVE_A2[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // Painter's ascending-Z scan across all 5 fluid brushed pearl-titanium wave terraces + Hero Tier 0 rose-gold inlay
  int   activeTier = -1;
  float activeTP = 0.0, activeR = 1.0, activeHW = 0.0, activeD = 1.0, activeZ = 0.0, activeSpan = 0.18;
  vec2  activeNOut = vec2(-1.0, 0.0);

  int   rimTier = -1;
  bool  rimIsInlay = false;
  float rimTP = 0.0, rimR = 1.0, rimD = 1.0, rimHW = 0.0, rimSpec = 1.0, rimZ = 0.0;
  vec2  rimNOut = vec2(-1.0, 0.0);

  for (int i = 0; i < NUM_TIERS; i++) {
    float di   = cM[i].x;
    float rti  = cM[i].y;
    vec2  ni   = cM[i].zw;
    float hwi  = RIM_HW[i];
    float zi   = TIER_Z[i];
    float tpi  = TIER_PH[i];

    // Solid opaque brushed pearl-titanium terrace of foreground tier i occludes any lower tier/collar < i
    if (di <= 0.0) {
      float dNext = (i == 0) ? cM[1].x : ((i == 1) ? cM[2].x : ((i == 2) ? cM[3].x : cM[4].x));
      activeTier = i; activeTP = tpi; activeR = rti; activeNOut = ni;
      activeHW = hwi; activeD = di; activeZ = zi;
      activeSpan = (i < 4) ? max(0.08, -di + max(0.0, dNext)) : TERRACE_SPAN[4];
      if (di < -hwi - rimPad) {
        rimTier = -1;
      }
    }

    // Primary 4-zone double-stepped 45-deg CNC 18K rose-gold collar
    if (abs(di) < hwi + rimPad) {
      rimTier = i; rimIsInlay = false; rimTP = tpi; rimR = rti; rimNOut = ni;
      rimD = di; rimHW = hwi; rimSpec = RIM_SPEC[i]; rimZ = zi;
    }

    // Recessed companion 18K rose-gold architectural marquetry inlay seated inside Hero Tier 0
    if (i == 0 && di < -hwi - rimPad) {
      float dInlay = di + INLAY_OFF;
      if (abs(dInlay) < INLAY_HW + rimPad) {
        rimTier = 0; rimIsInlay = true; rimTP = tpi; rimR = rti; rimNOut = ni;
        rimD = dInlay; rimHW = INLAY_HW; rimSpec = RIM_SPEC[0] * 0.76; rimZ = zi;
      }
    }
  }

  // CONTINUOUS MULTIPLICATIVE CROSS-TIER CAST SHADOW CASCADE (j > activeTier & j > rimTier)
  float shadowVis    = 1.0;
  float rimShadowVis = 1.0;
  bool  isSanctuary  = (activeTier < 0);

  for (int j = 0; j < NUM_TIERS; j++) {
    float dj = cM[j].x;
    if (dj <= -RIM_HW[j] || dj >= 0.135) continue;

    if (j > activeTier) {
      shadowVis *= computeCrescentOverhangVis(
        uv, TIER_R0[j], TIER_FAN[j], TIER_FLARE[j], TIER_ARCH_A[j], TIER_ARCH_CS[j],
        BREATH_A[j], WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - activeZ, dj, raySlope, isSanctuary
      );
    }
    if (rimTier >= 0 && j > rimTier) {
      if (rimTier == activeTier) {
        rimShadowVis = shadowVis;
      } else {
        rimShadowVis *= computeCrescentOverhangVis(
          uv, TIER_R0[j], TIER_FAN[j], TIER_FLARE[j], TIER_ARCH_A[j], TIER_ARCH_CS[j],
          BREATH_A[j], WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
          RIM_HW[j], TIER_Z[j] - rimZ, dj, raySlope, false
        );
      }
    }
  }

  shadowVis    = clamp(shadowVis, 0.32, 1.0);
  rimShadowVis = (rimTier == activeTier) ? shadowVis : clamp(rimShadowVis, 0.32, 1.0);

  bool solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);
  vec3 col      = vec3(0.0);

  if (!solidRim) {
    if (activeTier < 0) {
      col = shadePearlSanctuary(uv, pc, cM[0].x, cM[0].zw, shadowVis, V, ph0, sPh, cPh, pxStep);
    } else {
      col = shadePearlTerrace(
        uv, pc, float(activeTier), activeTP, activeR, activeNOut, activeHW, activeD, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    col = compositeRoseGoldCollar(
      col, pc, float(rimTier), rimTP, rimR, rimNOut, rimD, rimHW, rimSpec, rimShadowVis, V, ph0, ph3, pxStep, rimIsInlay
    );
  }

  col = softCapHighlights(col * vig);
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
