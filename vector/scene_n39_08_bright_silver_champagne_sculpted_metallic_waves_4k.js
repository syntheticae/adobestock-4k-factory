// Scene n39_08 (NonAI_039 — Concept c39_12, Category 8 Graphic Resources, Native 16:9 3840x2160):
// Bright Brushed Silver Champagne Sculpted Metallic Ribbon Waves 4K (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (highkey: false, monochrome: false) | Genre: luxury_architectural | Archetype: arch_sculpted_waves_arcs
// Lighting Grammar: L1_SPECULAR_GLIDE (ZERO L6 gobo shadow bars, ZERO matte porcelain/plaster, ZERO silk fabric!)
//
// Clone-Mutate Anti-Similarity Matrix (>= 5/6 Axes Mutated vs Donor n28_08, n15_01 & n39_02):
//   1. Silhouette / Layout: Sweeping architectural HORIZONTAL-DIAGONAL 5-tier S-cascade curving y = Y_i(x, phase) from
//      lower-left (x_scr=0.00, y_scr~0.86) upward across lower-center into the full right flank (x_scr=0.62..1.00),
//      opening a luminous brushed satin pearl-silver upper-left sanctuary (--copy-box 0.04,0.52,0.06,0.44).
//      Distinct from n28_08 (vertical right columns), n15_01 (bilateral corner wings), and n39_02 (vertical draped silk).
//   2. Commercial Subject: Precision CNC-bent brushed satin sterling-silver / pearl-platinum anodized aluminum sculpted
//      architectural wave ribbons capped with 3-facet 45-deg 18K warm champagne-gold chamfered bevels & recessed inlay.
//   3. Palette / Polarity: Luminous bright light-mode bi-metal pairing — cool architectural sterling/pearl-platinum silver
//      (#B0BCCB pewter-silver shaded flanks -> #DCE3EC satin silver -> #F2F5FA specular crest, zero chalky plaster)
//      paired with pure-conductor 18K warm champagne-gold trims (#5E4322 burnished undercut -> #D8B26E core -> #F6DFA8
//      tucked specular catchlight, chroma-preserving highlight shoulder <= 246/255, 0.0000% clip252).
//   4. Micro-Material (+1 Craft): Curve-following Nyquist-clamped tangential anodized aluminum hairline brushing
//      (nyquistBrushFreq, dy/dx <= 1.25) driving anisotropic Ward/GGX studio softbox metallic reflection bands + negative-fill
//      studio reflection troughs; Jacobian-normalized Euclidean curve distance dPerp = (uv.y - Y_i(x)) / sqrt(1 + (dY/dx)^2)
//      holding constant CNC bevel widths across steep arcs, selective 4x sub-pixel AA strictly on chamfer pixels, and
//      multiplicative cool-silver cross-tier cast shadows (j > i) with luminous cool-slate ambient bounce.
//   5. Motion Kinematics: Unidirectional 1x + 2x integer harmonic ribbon glide staggered across 5 root-of-unity phases +
//      sweeping L1_SPECULAR_GLIDE studio softbox reflection bands across all 5 brushed silver decks and twin asymmetrically
//      weighted golden specular comets (1x + non-pi companion + odd 3x glint) along the 18K champagne-gold chamfers.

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
  id: 'n39_08_bright_silver_champagne_sculpted_metallic_waves',
  title: 'Bright brushed silver champagne sculpted metallic ribbon waves 4K',
  filename: 'Bright brushed silver champagne sculpted metallic ribbon waves 4K.mp4',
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

// Isotropic 16:9 coordinates normalized by uRes.y (2160px @ 4K):
//   uv.x in [-0.8889 .. +0.8889] (left x_scr=0.00 -> right x_scr=1.00)
//   uv.y in [-0.5000 .. +0.5000] (bottom y_scr=1.00 -> top y_scr=0.00)
//   Upper-left copy-box [0.04, 0.52, 0.06, 0.44] -> uv.x in [-0.8178, +0.0356], uv.y in [+0.0600, +0.4400].
// 5 sweeping horizontal-diagonal architectural S-cascade spines Y_i(uv.x, phase):
const float TIER_Y0[5]   = float[5](-0.178, -0.302, -0.426, -0.550, -0.674);
const float TIER_M1[5]   = float[5]( 0.250,  0.240,  0.230,  0.220,  0.210);
const float TIER_EXPA[5] = float[5]( 0.270,  0.260,  0.250,  0.240,  0.230);
const float TIER_EXPK[5] = float[5]( 2.240,  2.180,  2.120,  2.060,  2.000);
const float TIER_XPIV[5] = float[5]( 0.345,  0.505,  0.665,  0.825,  0.985);
const float TIER_SA[5]   = float[5]( 0.042,  0.040,  0.038,  0.036,  0.034);
const float TIER_KX[5]   = float[5]( 3.300,  3.150,  3.000,  2.850,  2.700);
const float TIER_XOFF[5] = float[5](-0.720, -0.420, -0.120,  0.180,  0.480);

// Ascending cantilevered architectural Z-elevation: Upper-left brushed silver deck (Z=0.00) -> foreground Tier 4 (Z=0.84)
const float TIER_Z[5]    = float[5]( 0.20,   0.36,   0.52,   0.68,   0.84);
// Precision 3-facet 45-deg CNC 18K warm champagne-gold bevel half-widths (~32.0px Hero Tier 0, ~23.3 -> 19.0px Tiers 1..4)
const float RIM_HW[5]    = float[5]( 0.0074, 0.0054, 0.0050, 0.0047, 0.0044);
// Stepped specular prominence across the 5 chamfered 18K champagne-gold leading lips
const float RIM_SPEC[5]  = float[5]( 1.18,   1.08,   1.02,   0.96,   0.90);
// Smooth unidirectional wave swell amplitudes (vivid 4-frame motion while holding >= 160px clearance everywhere!)
const float WAVE_A1[5]   = float[5]( 0.0205, 0.0215, 0.0225, 0.0235, 0.0240);
const float WAVE_A2[5]   = float[5]( 0.0052, 0.0056, 0.0060, 0.0064, 0.0066);
// Characteristic brushed silver ribbon deck camber span per tier
const float RIBBON_SPAN[5] = float[5]( 0.148, 0.146, 0.146, 0.146, 0.158);

// 5-fold root-of-unity stagger phases around TAU (locks 4-quadrant luminance parity <= 3.0%!)
const float TIER_PH[5]   = float[5]( 0.0000000, 1.2566371, 2.5132741, 3.7699112, 5.0265482);
// Precomputed (cos(TIER_PH[i]), sin(TIER_PH[i])) for 1x and 2x register-only angle addition (ZERO loop trig!)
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

// Recessed companion 18K warm champagne-gold architectural inlay seated inside Hero Tier 0 silver ribbon
const float INLAY_OFF    = 0.0390; // ~84px inside Hero Tier 0 leading bevel
const float INLAY_HW     = 0.0024; // ~10.4px crowned machined 18K champagne-gold hairline inlay

const float KEY_OFF      = 0.4188790; // 24 deg
const float KEY_OFF2     = 1.1519173; // 66 deg

// Fast polynomial power helpers (avoids slow pow() on CPU SwiftShader)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float sq16(float x) { float s = x * x; s = s * s; s = s * s; return s * s; }

// Exact analytical horizontal-diagonal S-cascade spine Y_i(x, ph), exact derivative dYdx, and Jacobian-normalized Euclidean distance:
//   dPerp = (uv.y - yCurve) / sqrt(1.0 + dYdx * dYdx)
//   dPerp > 0.0 : above/upper-left of ribbon i (toward luminous brushed pearl-silver upper-left sanctuary)
//   dPerp <= 0.0: inside/below on sculpted cantilevered brushed silver metallic ribbon i
vec3 sampleWaveSpine(
  vec2 uv, float y0, float m1, float expA, float expK, float xPiv, float sA, float kX, float xOff,
  float wA1, float wA2, float s1, float c1, float s2, float c2
) {
  float x = uv.x;
  float eArg  = min(expK * (x - xPiv), 2.4);
  float eTerm = expA * exp(eArg);
  float deTerm = (expK * (x - xPiv) < 2.4) ? (expK * eTerm) : 0.0;

  // Architectural S-inflection spine with smooth periodic breathing sway
  float uS = kX * x + xOff + 0.14 * s1;
  float su = sin(uS);
  float cu = cos(uS);

  // Unidirectional rightward-upward rolling harmonic wave glide (1x + 2x integer harmonics -> vivid 4-frame motion, zero T/2!)
  float wx1 = 3.25 * x;
  float sw1 = sin(wx1) * c1 - cos(wx1) * s1; // sin(3.25*x - (ph - tp))
  float cw1 = cos(wx1) * c1 + sin(wx1) * s1;

  float wx2 = 5.40 * x + 0.85;
  float cw2 = cos(wx2) * c2 + sin(wx2) * s2; // cos(5.40*x + 0.85 - 2*(ph - tp))
  float sw2 = sin(wx2) * c2 - cos(wx2) * s2;

  float yCurve = y0 + m1 * x + eTerm + sA * su + wA1 * sw1 + wA2 * cw2;
  float dYdx   = m1 + deTerm + sA * kX * cu + wA1 * 3.25 * cw1 - wA2 * 5.40 * sw2;

  float invJac = inversesqrt(1.0 + dYdx * dYdx);
  float dPerp  = (uv.y - yCurve) * invJac;
  return vec3(yCurve, dYdx, dPerp);
}

// Curve-following Nyquist-clamped CNC brushed anodized aluminum / silver metallic hairline grain!
// Aligned strictly tangentially along each sculpted ribbon's flow (ZERO isotropic chalk noise, ZERO moire!)
float brushedSilverHairlines(float alongS, float acrossD, float invJac, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1120.0, pxStep, invJac, 0.22);
  float f2 = nyquistBrushFreq(2120.0, pxStep, invJac, 0.30);
  float h1 = vnoise(vec2(alongS * 2.4 + seed * 5.3, acrossD * f1 + seed * 11.7)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 5.8 - seed * 3.9, acrossD * f2 - seed * 8.3)) * 2.0 - 1.0;
  float sheenBand = vnoise(vec2(alongS * 1.1 + seed * 2.7, acrossD * 185.0 + seed * 4.1)) * 2.0 - 1.0;
  return h1 * 0.46 + h2 * 0.28 + sheenBand * 0.26;
}

// Tangential Nyquist-clamped CNC brushed 18K warm champagne-gold grain locked to bevel arc coordinates
float brushedGoldGrain4K(float alongS, float acrossD, float invJac, float seed, float pxStep) {
  float f1 = nyquistBrushFreq(1420.0, pxStep, invJac, 0.22);
  float f2 = nyquistBrushFreq(2440.0, pxStep, invJac, 0.32);
  float h1 = vnoise(vec2(alongS * 2.6 + seed * 6.1, acrossD * f1 + seed * 13.3)) * 2.0 - 1.0;
  float h2 = vnoise(vec2(alongS * 5.8 - seed * 4.1, acrossD * f2 - seed * 9.1)) * 2.0 - 1.0;
  return h1 * 0.56 + h2 * 0.44;
}

// Studio Anisotropic Brushed Sterling-Silver / Pearl-Platinum IBL (with Crisp Studio Softboxes + Cool Negative-Fill Flags!)
// Bold bright-softbox-to-cool-pewter-flag metallic reflection bands make brushed aluminum unmistakable vs chalky plaster!
vec3 sampleBrightSilverStudioEnv(vec3 R, float glideEnergy, float travelPeak) {
  // Dual architectural overhead strip softboxes separated by a crisp cool-pewter negative-fill studio flag
  float stripKey  = exp(-sq2((R.y - 0.16) * 3.4) - sq2((R.x + 0.16) * 1.9));
  float stripFill = exp(-sq2((R.y + 0.30) * 3.8) - sq2((R.x - 0.26) * 2.2));
  float negFlag   = 1.0 - 0.72 * exp(-sq2((R.y + 0.05) * 4.4 + (R.x - 0.04) * 1.5));
  float horizon   = 0.24 + 0.76 * smoothstep(-0.52, 0.54, R.y * 0.66 - R.x * 0.34);

  // Noble cool architectural sterling-silver / platinum metallic chroma (crisp cool platinum vs warm 18K champagne gold!)
  vec3 pewterFlag   = vec3(0.112, 0.140, 0.190); // cool metallic pewter negative-fill trough (~#8A99AE post-ACES)
  vec3 satinSilver  = vec3(0.395, 0.452, 0.545); // brushed 925 sterling-silver mid-deck (~#B8C4D4)
  vec3 pearlBox     = vec3(1.130, 1.205, 1.320); // overhead luminous pearl-platinum softbox reflection (~#E8EDF5)
  vec3 crispSpec    = vec3(1.820, 1.885, 2.000); // crisp specular metallic sweep crest (~#F2F4F9, capped <= 246!)

  vec3 baseEnv = mix(pewterFlag, satinSilver, horizon) * negFlag;
  vec3 litEnv  = pearlBox * (stripKey * (0.44 + 0.84 * glideEnergy) + stripFill * 0.34) * (0.58 + 0.42 * negFlag)
               + crispSpec * (stripKey * stripKey * (0.26 + 1.00 * travelPeak));
  return baseEnv + litEnv;
}

// Pure-Conductor 18K Warm Champagne-Gold Studio IBL (#5E4322 undercut -> #D8B26E warm core -> #F6DFA8 crisp catchlight!)
vec3 sampleWarmChampagneGoldEnv(vec3 R, float directKey, float travelGlint) {
  float b1 = exp(-sq2((R.y - 0.16) * 2.8) - sq2((R.x + 0.20) * 2.2));
  float b2 = exp(-sq2((R.y + 0.24) * 3.3) - sq2((R.x - 0.24) * 2.4));
  float skyBand = 0.26 + 0.52 * smoothstep(-0.45, 0.55, R.y * 0.56 - R.x * 0.42);
  float negFill = 1.0 - 0.48 * exp(-sq2((R.x - 0.08) * 3.0));

  vec3 burnishedUndercut = vec3(0.062, 0.032, 0.008); // #5E4322 rich burnished 18K champagne-bronze flank
  vec3 warmGoldAmb       = vec3(0.215, 0.125, 0.032); // rich warm 18K metallic ambient reflection
  vec3 champagneCore     = vec3(1.260, 0.815, 0.245); // #D8B26E luminous satin 18K warm champagne-gold
  vec3 champagneGlint    = vec3(2.140, 1.620, 0.780); // #F6DFA8 crisp traveling champagne-gold catchlight

  vec3 ambRefl = burnishedUndercut + warmGoldAmb * (skyBand * 0.58 + b2 * 0.42) * negFill;
  vec3 litRefl = champagneCore * (skyBand * 0.44 + b1 * 0.90 + b2 * 0.36) * negFill * directKey
               + champagneGlint * (b1 * b1 * (0.48 + 1.08 * travelGlint)) * directKey;
  return ambRefl + litRefl;
}

// Continuous C1-smooth physical cantilevered overhang cast shadow & tight mechanical reveal AO from foreground ribbon j > i!
// Accumulated multiplicatively across ALL higher-Z tiers j > i (ZERO Voronoi seam!).
float computeOverhangVis(
  vec2 uv, float y0, float m1, float expA, float expK, float xPiv, float sA, float kX, float xOff,
  float wA1, float wA2, float s1, float c1, float s2, float c2,
  float casterHW, float dz, float dCasterNow, vec2 raySlope, bool isWall
) {
  float maxReach = isWall ? 0.105 : 0.135;
  if (dz <= 0.005 || dCasterNow >= maxReach) return 1.0;

  float distFade = 1.0 - smoothstep(maxReach * 0.58, maxReach, dCasterNow);
  float throwK   = isWall ? 0.220 : 0.275;
  // Trace downward-right toward lower-right overhead studio key to test overhang occlusion by ribbon j (dHit <= 0)
  vec2  pHit     = uv + raySlope * (dz * throwK);
  float dHit     = sampleWaveSpine(pHit, y0, m1, expA, expK, xPiv, sA, kX, xOff, wA1, wA2, s1, c1, s2, c2).z;
  float pen      = (isWall ? 0.0072 : 0.0046) + dz * (isWall ? 0.068 : 0.078);
  float shK      = (1.0 - smoothstep(-pen * 0.20, pen, dHit)) * distFade;

  // Crisp machined shadow-reveal immediately above/outside the 45-deg champagne-gold chamfer (8-14mm physical metal thickness!)
  float dPx      = max(0.0, dCasterNow - casterHW * 0.72) * uRes.y;
  float aoReach  = isWall ? 0.082 : 0.095;
  float aoGate   = smoothstep(-casterHW, -casterHW * 0.20, dCasterNow)
                 * (1.0 - smoothstep(aoReach * 0.58, aoReach, dCasterNow));
  float cAO      = (0.76 * exp(-dPx / (isWall ? 12.5 : 13.5))
                 + (isWall ? 0.26 : 0.30) * exp(-dPx / (isWall ? 48.0 : 52.0))) * aoGate;

  float vis      = (1.0 - shK * (isWall ? 0.68 : 0.74)) * (1.0 - clamp(cAO, 0.0, 0.86));
  return clamp(vis, 0.16, 1.0);
}

// Color-preserving highlight soft-shoulder capping peak linear output <= 2.10 -> sRGB <= 245.5/255 (0.0000% clip252!)
vec3 softCapHighlights(vec3 col) {
  float mx = max(col.r, max(col.g, col.b));
  if (mx > 1.28) {
    float t = (mx - 1.28) / 0.80;
    float e2 = exp(-2.0 * t);
    float th = (1.0 - e2) / (1.0 + e2); // exact tanh(t)
    float capped = 1.28 + 0.80 * th;
    col *= (capped / mx);
  }
  return col;
}

// 1. SHADE LUMINOUS BRUSHED SATIN PEARL-SILVER UPPER-LEFT COPY SANCTUARY (--copy-box 0.04,0.52,0.06,0.44)
//    - Tactile diagonal 42-deg brushed anodized pearl-aluminum hairline grain (dy/dx ~ 1.00, zero scanline chatter!)
//    - Broad directional studio softbox reflection rolling from cool satin silver (~196) to pearl-platinum sheen (~236),
//      locking qCenterStd >= 6.5 & WCAG(#1E1A17) p05 >= 10.5:1 across ALL 4/4 frames (ZERO flat chalky void!).
vec3 shadeSilverSanctuary(vec2 uv, float shadowVis, vec3 V, float ph0, float sPh, float cPh, float pxStep) {
  // 42-deg diagonal brushed pearl-aluminum coordinates (exact isotropic dy/dx ~ 1.00 while unmistakably brushed metal!)
  const float CA = 0.7431448;
  const float SA = 0.6691306;
  vec2 pBrush = vec2(CA * uv.x + SA * uv.y, -SA * uv.x + CA * uv.y);

  float f1 = nyquistBrushFreq(1040.0, pxStep, 1.0, 0.22);
  float f2 = nyquistBrushFreq(1920.0, pxStep, 1.0, 0.30);
  float b1 = vnoise(vec2(pBrush.x * 3.0 + 4.1, pBrush.y * f1 + 9.3)) * 2.0 - 1.0;
  float b2 = vnoise(vec2(pBrush.x * 7.2 - 3.2, pBrush.y * f2 - 6.7)) * 2.0 - 1.0;
  float bMacro = vnoise(vec2(pBrush.x * 1.4 + 1.9, pBrush.y * 250.0 - 2.4)) * 2.0 - 1.0;
  float brush = b1 * 0.50 + b2 * 0.34 + bMacro * 0.16;

  // Anisotropic brushed metal micro-normal tilt perpendicular to the 42-deg brushed grain direction
  vec2 nPerp = vec2(-SA, CA);
  vec3 N = normalize(vec3(nPerp * (brush * 0.048) + vec2(uv.x * 0.08, -uv.y * 0.06), 1.0));

  // Upper-left copy-box [0.04, 0.52, 0.06, 0.44] center in uv space: (-0.391, +0.250)
  // Directional architectural brushed-platinum studio sheen sloping cleanly from cool satin corner into luminous sweep!
  vec2  copyC   = vec2(-0.391, 0.250);
  vec2  rel     = uv - copyC;
  float diagT   = clamp((rel.x * 0.72 - rel.y * 0.69 + 0.44) / 0.84, 0.0, 1.0);
  float diagG   = diagT * diagT * (3.0 - 2.0 * diagT);

  // Orthogonal counter-orbiting studio softbox dome + L1_SPECULAR_GLIDE diagonal brushed platinum sheen band
  // Locks qCenterStd >= 6.5 on ALL 4/4 frames with smooth living brushed-metal reflection & zero flat void!
  vec2  orthoDir = vec2(0.69, 0.72);
  vec2  paraDir  = vec2(0.72, -0.69);
  vec2  orbOff   = orthoDir * (0.18 * cPh) + paraDir * (0.05 * sPh);
  vec2  d1Vec    = (rel - (paraDir * 0.09 + orbOff)) * vec2(1.95, 2.25);
  float dome1    = exp(-dot(d1Vec, d1Vec));
  vec2  d2Vec    = (rel - (paraDir * 0.09 - orbOff)) * vec2(2.35, 2.55);
  float dome2    = exp(-dot(d2Vec, d2Vec)) * 0.46;

  float glideS1 = evalSpecularGlideBand(uv, vec2(0.70, 0.71), 0.92, 0.19, ph0);
  float glideS2 = evalSpecularGlideBand(uv, vec2(0.70, 0.71), 0.92, 0.22, ph0 + 2.75) * 0.40;
  float softbox = clamp(0.60 * diagG + 0.18 * dome1 + 0.09 * dome2 + 0.30 * glideS1 + 0.14 * glideS2 - 0.18, 0.0, 1.0);

  vec3  Lkey   = normalize(vec3(0.36 + 0.12 * cPh, -0.32 + 0.10 * sPh, 0.86));
  vec3  H      = normalize(Lkey + V);
  float NdotL  = max(dot(N, Lkey), 0.0);
  float NdotH  = max(dot(N, H), 0.0);
  float anisoSpec = sq8(NdotH) * (0.28 + 0.68 * glideS1 + 0.30 * dome1 + 0.22 * glideS2);

  // Brushed satin 925 sterling-silver / pearl-platinum deck (sRGB ~196..238 -> WCAG(#1E1A17) >= 10.4:1, qCenterStd >= 6.5!)
  vec3 coolSilverBase  = vec3(0.382, 0.438, 0.532); // ~#B6C3D4 cool architectural brushed platinum-silver flank
  vec3 pearlSilverLit  = vec3(1.120, 1.180, 1.285); // ~#E8EDF6 luminous brushed pearl-platinum softbox sweep
  vec3 metallicSheen   = vec3(0.500, 0.540, 0.610); // crisp cool-platinum directional brushed metal sheen

  vec3 col = mix(coolSilverBase, pearlSilverLit, softbox)
           * (0.90 + 0.10 * NdotL) * (0.92 + 0.115 * brush);
  col += metallicSheen * anisoSpec * (0.80 + 0.32 * brush);

  // Cool architectural sterling-pewter cast shadow from cantilevered Hero Tier 0 (luminous noble slate, NEVER muddy!)
  vec3 shadowTint = mix(vec3(0.30, 0.36, 0.45), vec3(1.0), shadowVis);
  col *= shadowTint;
  return col;
}

// 2. SHADE SCULPTED 3D CNC-BENT BRUSHED SATIN STERLING-SILVER METALLIC WAVE RIBBONS (Tiers 0..4)
//    - Anisotropic curve-following metallic hairline brushing + wide studio GGX/Ward reflection bands
//    - Bold metallic rolloff: luminous pearl-platinum crest (#EFF4FA) rolling into cool pewter-silver shaded flanks (#9EB0C6)
//    - Crisp recessed machined reveal + subtle warm 18K champagne-gold bounce strictly within 16px of golden chamfer!
vec3 shadeSilverRibbon(
  vec2 uv, float fi, float tp, float yCurve, float dYdx, float bladeHW, float dOuter,
  float spanRef, float shadowVis, vec3 V, float ph0, float pxStep
) {
  float invJac  = inversesqrt(1.0 + dYdx * dYdx);
  vec2  nOut    = vec2(-dYdx, 1.0) * invJac; // outward toward upper-left sanctuary
  vec2  tangDir = vec2(1.0, dYdx) * invJac;  // rightward-upward along sculpted silver ribbon arc

  float acrossD = max(0.0, -dOuter); // positive moving downward-right across the curved silver ribbon deck
  float alongS  = uv.x * 1.02 + 0.24 * yCurve;
  float uSlab   = clamp(acrossD / max(spanRef, 0.08), 0.0, 1.25);
  float uClmp   = clamp(uSlab, 0.0, 1.0);

  // Curve-following tangential CNC brushed aluminum/silver metallic hairlines (Nyquist-clamped, zero moire!)
  float brush = brushedSilverHairlines(alongS, acrossD, invJac, fi * 2.3 + 3.7, pxStep);

  // Precision CNC-bent architectural 3D cylindrical-S camber across each metallic ribbon deck!
  // Steep curved metallic rolloff creates bold studio specular bands + cool pewter reflection flanks (ZERO flat plaster!)
  float dRimPx  = max(0.0, acrossD - bladeHW) * uRes.y;
  float seatLip = (1.0 - smoothstep(1.0, 6.2, dRimPx)) * smoothstep(0.0, 1.8, dRimPx);
  float camber  = (0.62 - uClmp * 1.28) * 0.78 + sin(uClmp * PI) * 0.24;

  vec3 N = normalize(vec3(nOut * (camber - 0.38 * seatLip + brush * 0.062), 1.0));

  // Orthonormal 3D tangent frame aligned with curved brushed metallic hairlines for true Ward anisotropic sheen!
  vec3 T3 = normalize(vec3(tangDir, -dot(N.xy, tangDir)));
  vec3 B3 = normalize(cross(N, T3));

  // Sweeping unidirectional L1_SPECULAR_GLIDE studio softbox reflection gliding along the 5 curved silver ribbons!
  float sCoord = uv.x * 0.88 + 0.38 * yCurve;
  float glideA = evalSpecularGlideBand(vec2(sCoord, acrossD * 0.30), vec2(0.94, 0.34), 0.72, 0.165, ph0 - tp);
  float glideB = evalSpecularGlideBand(vec2(sCoord, acrossD * 0.30), vec2(0.94, 0.34), 0.72, 0.205, ph0 + 2.65 - tp);
  float wavePh = sCoord * 3.10 - ph0 + tp;
  float c1     = cos(wavePh);
  float s1     = sin(wavePh);

  float slopeCatch = 0.76 + 0.24 * clamp(0.5 + 0.45 * dYdx, 0.0, 1.0);
  float beamBroad  = clamp((glideA * 1.05 + glideB * 0.54 + sq4(0.5 + 0.5 * c1) * 0.22) * slopeCatch, 0.0, 1.38);
  float beamCore   = (glideA * glideA * 0.96 + glideB * glideB * 0.44) * slopeCatch;

  vec3  Lkey1  = normalize(vec3(0.38 + 0.18 * c1, -0.36 + 0.16 * s1, 0.82));
  vec3  Lkey2  = normalize(vec3(-0.34, 0.30 + 0.14 * s1, 0.86));
  vec3  H1     = normalize(Lkey1 + V);
  float NdotL1 = max(dot(N, Lkey1), 0.0);
  float NdotH1 = max(dot(N, H1), 1e-3);
  float NdotH2 = max(dot(N, normalize(Lkey2 + V)), 0.0);
  float NdotV  = max(dot(N, V), 0.001);

  // Authentic brushed 925 sterling-silver conductor Fresnel (noble cool platinum F0 ~ vec3(0.86, 0.89, 0.94)!)
  vec3  silverF0 = vec3(0.86, 0.89, 0.94);
  vec3  F        = silverF0 + (1.0 - silverF0) * sq4(1.0 - NdotV);

  // True Ward anisotropic brushed-aluminum specular reflection stretched perpendicular to brushing direction!
  float H1dotT    = dot(H1, T3);
  float H1dotB    = dot(H1, B3);
  float wardExp   = -((H1dotT * H1dotT) / (0.125 * 0.125) + (H1dotB * H1dotB) / (0.42 * 0.42)) / (NdotH1 * NdotH1);
  float wardAniso = exp(max(wardExp, -18.0));

  // Studio IBL metallic reflection (bright pearl-platinum softbox strips vs cool pewter negative-fill studio troughs!)
  vec3  R      = reflect(-V, N);
  vec3  envCol = sampleBrightSilverStudioEnv(R, beamBroad, beamCore);

  // Subtle architectural metallic camber darkening across curved flank + crisp brushed aluminum fiber modulation!
  float camberBand = 0.70 + 0.46 * exp(-sq2((uClmp - 0.34) / 0.28)) + 0.22 * smoothstep(0.68, 1.0, uClmp);
  float tierMod    = 0.88 + fi * 0.055;
  float grainMod   = 0.82 + 0.26 * brush;

  // Metallic reflection dominance (conductor PBR: low cool pewter diffuse, bold studio IBL + anisotropic Ward specular!)
  vec3 pewterDiff = vec3(0.088, 0.104, 0.130) * (0.42 + 0.58 * NdotL1);
  vec3 specWide   = vec3(0.595, 0.648, 0.730) * (sq8(NdotH1) * (0.24 + 0.98 * beamBroad) + wardAniso * (0.30 + 0.96 * beamBroad));
  vec3 specCrest  = vec3(1.270, 1.315, 1.400) * (wardAniso * (0.30 * beamBroad + 1.12 * beamCore) + sq16(NdotH2) * (0.18 + 0.30 * glideB));
  vec3 lipCatch   = vec3(1.130, 1.175, 1.250) * (seatLip * sq8(NdotH1) * (0.40 + 0.94 * beamBroad) * 0.46);

  vec3 col = (pewterDiff + (envCol * 0.78 + specWide * 0.44 + specCrest * 0.44 + lipCatch) * F)
           * camberBand * tierMod * grainMod;

  // Crisp 5.5px milled silver recess groove framing the companion 18K champagne-gold inlay on Hero Tier 0
  float inlayGrooveAO = 1.0;
  if (fi < 0.5) {
    float dInlayPx = max(0.0, abs(dOuter + INLAY_OFF) - INLAY_HW) * uRes.y;
    inlayGrooveAO = 1.0 - 0.64 * exp(-dInlayPx / 5.5);
  }

  // Tight machined reveal shadow immediately behind own 18K champagne-gold chamfer + subtle warm champagne bounce!
  float ownRimAO   = 1.0 - 0.58 * exp(-dRimPx / 8.5);
  float goldBounce = exp(-max(0.0, dRimPx - 3.0) / 15.0) * smoothstep(1.0, 6.5, dRimPx)
                   * (0.26 + 0.74 * beamBroad) * shadowVis * 0.17;

  // Noble architectural sterling-pewter cross-tier cast shadow (shadow troughs stay luminous cool pewter Y ~ 140..172!)
  vec3 shadowTint = mix(vec3(0.32, 0.36, 0.44), vec3(1.0), shadowVis);
  col = col * ownRimAO * inlayGrooveAO * shadowTint + vec3(0.98, 0.75, 0.34) * goldBounce;
  return col;
}

// 3. PRECISION 3-FACET 45-DEG CNC-MILLED 18K WARM CHAMPAGNE-GOLD LEADING BEVELS & HERO INLAY
//    - Constant architectural thickness via exact Jacobian-normalized dPerp (~27.6px Hero Tier 0, ~16.4-19.9px Tiers 1..4)
//    - Specular peak tucked 4.8px inside dark burnished chamfer creases (ZERO 1px jaggies!)
//    - Twin asymmetrically weighted L1_SPECULAR_GLIDE warm champagne-gold comets (1x + non-pi companion + odd 3x glint!)
struct ChampagneRimCache {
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

ChampagneRimCache prepChampagneRimCache(
  vec2 uv, float tp, float yCurve, float dYdx, float tierSpec, float shadowVis, vec3 V, float ph0, float ph3, bool isInlay
) {
  float invJac  = inversesqrt(1.0 + dYdx * dYdx);
  vec2  nOut    = vec2(-dYdx, 1.0) * invJac;
  vec2  tangDir = vec2(1.0, dYdx) * invJac;
  float sCoord  = uv.x * 0.88 + 0.38 * yCurve;

  // Twin asymmetrically weighted L1_SPECULAR_GLIDE 18K warm champagne-gold comets (1x + non-pi secondary + odd 3x glint!)
  float gA = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.18), vec2(0.94, 0.34), 0.76, 0.088, ph0 - tp);
  float gB = evalSpecularGlideBand(vec2(sCoord, uv.y * 0.18), vec2(0.94, 0.34), 0.76, 0.122, ph0 + 2.65 - tp);
  float c3 = cos(sCoord * 5.20 + ph3 - tp + 0.55); // ODD 3x gentle counter-glint (zero T/2, zero 4x lock!)

  // Tangential Ward anisotropic brushed-gold highlight aligned along curved wave tangent
  vec3  N_rim  = normalize(vec3(nOut * 0.58, 1.0));
  vec3  T3     = normalize(vec3(tangDir, -dot(N_rim.xy, tangDir)));
  vec3  B3     = normalize(cross(N_rim, T3));
  vec3  L_rim  = normalize(vec3(0.34 + 0.26 * (gA - 0.5 * gB), -0.32 + 0.22 * (gA - 0.4 * gB), 0.86));
  vec3  H_rim  = normalize(L_rim + V);
  float HdotT  = dot(H_rim, T3);
  float HdotB  = dot(H_rim, B3);
  float HdotN  = max(dot(H_rim, N_rim), 1e-3);
  float ward   = exp(max(-((HdotT * HdotT) / (0.24 * 0.24) + (HdotB * HdotB) / (0.076 * 0.076)) / (HdotN * HdotN), -20.0));

  float curveCatch = 0.84 + 0.16 * clamp(0.5 + 0.45 * dYdx, 0.0, 1.0);

  ChampagneRimCache rc;
  rc.keyVis    = mix(0.22, 1.0, shadowVis * shadowVis);
  rc.ambVis    = mix(0.45, 1.0, shadowVis);
  rc.tierSpec  = tierSpec;
  rc.isInlay   = isInlay;
  rc.wardGlint = ward * curveCatch;
  rc.wideSweep = clamp((0.24 + 0.50 * gA + 0.34 * gB + 0.16 * ward) * curveCatch, 0.20, 1.05);

  float cometA = gA * gA * 1.18;
  float cometB = gB * gB * 0.58;
  float spark3 = sq16(max(0.0, c3)) * 0.22;
  rc.peakGlint = clamp((max(cometA, cometB) + spark3 + 0.22 * ward * gA) * curveCatch, 0.0, 1.40);

  vec3 Ro = reflect(-V, normalize(vec3( 0.16 + 0.12 * tangDir.x,  0.14 + 0.12 * nOut.y, 1.0)));
  vec3 Rc = reflect(-V, normalize(vec3( 0.04 * tangDir.y,        -0.04 * nOut.x,        1.0)));
  vec3 Ri = reflect(-V, normalize(vec3(-0.20 - 0.10 * tangDir.x, -0.18,                 1.0)));
  rc.envOuter = sampleWarmChampagneGoldEnv(Ro, rc.wideSweep * rc.keyVis, rc.peakGlint);
  rc.envCrown = sampleWarmChampagneGoldEnv(Rc, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.34);
  rc.envInner = sampleWarmChampagneGoldEnv(Ri, rc.wideSweep * rc.keyVis, rc.peakGlint * 0.32);
  return rc;
}

vec3 shadeChampagneFacetProfile(float signedU, float brushBase, ChampagneRimCache rc) {
  float absU = abs(signedU);

  // Authentic pure-conductor 18K warm champagne-gold palette (rich golden warmth contrasting cool sterling silver!)
  vec3 darkBronzeUndercut = vec3(0.095, 0.052, 0.014); // #5E4322 crisp burnished champagne-bronze dark edge/crease
  vec3 satin18KGold       = vec3(0.840, 0.535, 0.155); // #D8B26E warm brushed 18K champagne-gold core
  vec3 brightChampagne    = vec3(2.080, 1.590, 0.760); // #F6DFA8 luminous champagne-gold specular catchlight
  vec3 deepReturn         = vec3(0.078, 0.040, 0.010); // machined inner return chamfer

  // Recessed companion 18K champagne-gold architectural marquetry inlay on Hero Tier 0
  if (rc.isInlay) {
    float dome   = exp(-sq2((signedU - 0.12) / 0.50));
    float groove = 0.44 + 0.56 * (1.0 - smoothstep(0.66, 0.98, absU));
    vec3  colIn  = (darkBronzeUndercut * 0.52 * rc.ambVis + 0.28 * rc.envOuter
                   + (satin18KGold * (0.46 * rc.wideSweep + 0.24 * rc.wardGlint)
                   +  brightChampagne * 0.78 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                 * (0.60 + 0.68 * dome) * (0.88 + 0.14 * brushBase);
    return colIn * groove;
  }

  // 3-facet 45-deg CNC bevel: outer chamfer [+0.24..+1.0], satin brushed crown [-0.28..+0.24], inner undercut [-1.0..-0.28]
  float isOuterCh  = smoothstep( 0.19,  0.31, signedU);
  float isInnerCh  = smoothstep(-0.23, -0.35, signedU);
  float isCenterCr = clamp(1.0 - isOuterCh - isInnerCh, 0.0, 1.0);

  float creaseUp    = exp(-sq2((signedU - 0.25) / 0.072));
  float creaseDn    = exp(-sq2((signedU + 0.29) / 0.072));
  float facetCrease = max(creaseUp, creaseDn);

  float brush = brushBase * mix(1.0, 0.28, max(isOuterCh, isInnerCh));

  // FACET 1: OUTER MIRROR-BURNISHED 18K CHAMPAGNE-GOLD BEVEL (specular peak tucked 4-6px inside chamfer edge!)
  float tuckedPeak     = exp(-sq2((signedU - 0.52) / 0.20));
  float outerEdgeTaper = 1.0 - 0.58 * smoothstep(0.72, 0.98, signedU);
  vec3  outerBase      = darkBronzeUndercut * rc.ambVis + 0.34 * rc.envOuter
                       + satin18KGold * ((0.42 * rc.wideSweep + 0.22 * rc.wardGlint) * rc.keyVis);
  vec3  outerComet     = brightChampagne * (rc.peakGlint * rc.tierSpec * rc.keyVis);
  vec3  outerCol       = (outerBase + outerComet) * (0.72 + 0.62 * tuckedPeak) * outerEdgeTaper * (0.90 + 0.12 * brush);

  // FACET 2: CENTER FLAT TANGENTIAL CNC BRUSHED 18K CHAMPAGNE-GOLD CROWN (tactile brushed gold at 1:1 4K!)
  vec3 crownCol = (darkBronzeUndercut * 0.45 * rc.ambVis + 0.20 * rc.envCrown
                  + (satin18KGold * (0.40 * rc.wideSweep + 0.26 * rc.wardGlint)
                  +  brightChampagne * 0.14 * rc.peakGlint * rc.tierSpec) * rc.keyVis)
                * (0.78 + 0.32 * brush);

  // FACET 3: INNER BURNISHED BRONZE-GOLD RETURN CHAMFER (crisp machined thickness separation against bright silver!)
  float innerCatch = exp(-sq2((signedU + 0.58) / 0.22));
  vec3  innerCol   = (deepReturn * 0.55 * rc.ambVis + 0.12 * rc.envInner
                     + (satin18KGold * 0.22 * rc.wideSweep + brightChampagne * 0.10 * rc.peakGlint * rc.tierSpec)
                     * (0.46 + 0.54 * innerCatch) * rc.keyVis)
                   * (0.86 + 0.18 * brush);

  vec3 col = outerCol * isOuterCh + crownCol * isCenterCr + innerCol * isInnerCh;
  col *= (1.0 - 0.62 * facetCrease);

  // Crisp machined outer border seat ensures razor-sharp edge definition on luminous brushed silver!
  float seatAO = 0.38 + 0.62 * (1.0 - smoothstep(0.76, 0.99, absU));
  return col * seatAO;
}

// Selective 4x Perpendicular Sub-Pixel Supersampled 3-Facet CNC 18K Champagne-Gold Bevel Composite (1.60px Analytic AA!)
vec3 compositeChampagneBevel(
  vec3 bgCol, vec2 uv, float fi, float tp, float yCurve, float dYdx, float dRim, float hw, float tierSpec,
  float shadowVis, vec3 V, float ph0, float ph3, float pxStep, bool isInlay
) {
  float invJac = inversesqrt(1.0 + dYdx * dYdx);
  float alongS = uv.x * 1.02 + 0.24 * yCurve;
  float brushB = brushedGoldGrain4K(alongS, dRim, invJac, fi * 1.9 + 5.7, pxStep);
  ChampagneRimCache rc = prepChampagneRimCache(uv, tp, yCurve, dYdx, tierSpec, shadowVis, V, ph0, ph3, isInlay);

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
      sc = mix(bgCol, shadeChampagneFacetProfile(uS, brushB, rc), m);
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

  // Overhead front-right architectural gallery light ray slope -> higher ribbons cast crisp cool-silver shadows UPWARD-LEFT!
  vec2  raySlope = vec2(0.28 + 0.04 * cPh, -0.44 + 0.04 * sPh);
  float vig      = 0.94 + 0.06 * exp(-dot(uv * vec2(0.62, 0.80), uv * vec2(0.62, 0.80)));

  float tS1[5];
  float tC1[5];
  float tS2[5];
  float tC2[5];
  vec3  rM[5];

  // Precompute Hero Tier 0 FIRST for instant ~52% UPPER-LEFT pearl-silver sanctuary early-out!
  tS1[0] = sPh  * TIER_CS1[0].x - cPh  * TIER_CS1[0].y;
  tC1[0] = cPh  * TIER_CS1[0].x + sPh  * TIER_CS1[0].y;
  tS2[0] = s2Ph * TIER_CS2[0].x - c2Ph * TIER_CS2[0].y;
  tC2[0] = c2Ph * TIER_CS2[0].x + s2Ph * TIER_CS2[0].y;
  rM[0]  = sampleWaveSpine(
    uv, TIER_Y0[0], TIER_M1[0], TIER_EXPA[0], TIER_EXPK[0], TIER_XPIV[0], TIER_SA[0], TIER_KX[0], TIER_XOFF[0],
    WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0]
  );

  // FAST PATH (~52% of 4K pixels): pixel lies strictly above/upper-left of Hero Tier 0 18K champagne-gold bevel
  if (rM[0].z > RIM_HW[0] + rimPad) {
    float shWall = 1.0;
    if (rM[0].z < 0.105) {
      shWall = computeOverhangVis(
        uv, TIER_Y0[0], TIER_M1[0], TIER_EXPA[0], TIER_EXPK[0], TIER_XPIV[0], TIER_SA[0], TIER_KX[0], TIER_XOFF[0],
        WAVE_A1[0], WAVE_A2[0], tS1[0], tC1[0], tS2[0], tC2[0],
        RIM_HW[0], TIER_Z[0], rM[0].z, raySlope, true
      );
    }
    vec3 colW = softCapHighlights(shadeSilverSanctuary(uv, clamp(shWall, 0.16, 1.0), V, ph0, sPh, cPh, pxStep) * vig);
    fragColor = vec4(applyFilmicDither(colW, px, 1.00), 1.0);
    return;
  }

  // Evaluate remaining sculpted brushed silver wave ribbons (Tiers 1..4) via register-only angle addition (ZERO loop trig!)
  for (int i = 1; i < NUM_TIERS; i++) {
    tS1[i] = sPh  * TIER_CS1[i].x - cPh  * TIER_CS1[i].y;
    tC1[i] = cPh  * TIER_CS1[i].x + sPh  * TIER_CS1[i].y;
    tS2[i] = s2Ph * TIER_CS2[i].x - c2Ph * TIER_CS2[i].y;
    tC2[i] = c2Ph * TIER_CS2[i].x + s2Ph * TIER_CS2[i].y;
    rM[i]  = sampleWaveSpine(
      uv, TIER_Y0[i], TIER_M1[i], TIER_EXPA[i], TIER_EXPK[i], TIER_XPIV[i], TIER_SA[i], TIER_KX[i], TIER_XOFF[i],
      WAVE_A1[i], WAVE_A2[i], tS1[i], tC1[i], tS2[i], tC2[i]
    );
  }

  // Painter's ascending-Z scan across all 5 sculpted metallic wave ribbons + Hero Tier 0 recessed champagne-gold inlay
  int   activeTier = -1;
  float activeTP = 0.0, activeY = 0.0, activeSlope = 0.0, activeHW = 0.0, activeD = 1.0, activeZ = 0.0, activeSpan = 0.15;

  int   rimTier = -1;
  bool  rimIsInlay = false;
  float rimTP = 0.0, rimY = 0.0, rimSlope = 0.0, rimD = 1.0, rimHW = 0.0, rimSpec = 1.0, rimZ = 0.0;

  for (int i = 0; i < NUM_TIERS; i++) {
    float yi  = rM[i].x;
    float sli = rM[i].y;
    float di  = rM[i].z;
    float hwi = RIM_HW[i];
    float zi  = TIER_Z[i];
    float tpi = TIER_PH[i];

    // Solid opaque brushed sterling-silver ribbon deck of foreground tier i occludes any lower tier/rim < i
    if (di <= 0.0) {
      activeTier = i; activeTP = tpi; activeY = yi; activeSlope = sli;
      activeHW = hwi; activeD = di; activeZ = zi; activeSpan = RIBBON_SPAN[i];
      if (di < -hwi - rimPad) {
        rimTier = -1;
      }
    }

    // Primary 3-facet 45-deg CNC 18K warm champagne-gold leading chamfer
    if (abs(di) < hwi + rimPad) {
      rimTier = i; rimIsInlay = false; rimTP = tpi; rimY = yi; rimSlope = sli;
      rimD = di; rimHW = hwi; rimSpec = RIM_SPEC[i]; rimZ = zi;
    }

    // Recessed companion 18K warm champagne-gold marquetry inlay seated inside Hero Tier 0
    if (i == 0 && di < -hwi - rimPad) {
      float dInlay = di + INLAY_OFF;
      if (abs(dInlay) < INLAY_HW + rimPad) {
        rimTier = 0; rimIsInlay = true; rimTP = tpi; rimY = yi; rimSlope = sli;
        rimD = dInlay; rimHW = INLAY_HW; rimSpec = RIM_SPEC[0] * 0.72; rimZ = zi;
      }
    }
  }

  // CONTINUOUS MULTIPLICATIVE CROSS-TIER CAST SHADOW CASCADE (j > activeTier & j > rimTier — ZERO bisector seam!)
  float shadowVis    = 1.0;
  float rimShadowVis = 1.0;
  bool  isWall       = (activeTier < 0);

  for (int j = 0; j < NUM_TIERS; j++) {
    float dj = rM[j].z;
    if (dj <= -RIM_HW[j] || dj >= 0.135) continue;

    if (j > activeTier) {
      shadowVis *= computeOverhangVis(
        uv, TIER_Y0[j], TIER_M1[j], TIER_EXPA[j], TIER_EXPK[j], TIER_XPIV[j], TIER_SA[j], TIER_KX[j], TIER_XOFF[j],
        WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
        RIM_HW[j], TIER_Z[j] - activeZ, dj, raySlope, isWall
      );
    }
    if (rimTier >= 0 && j > rimTier) {
      if (rimTier == activeTier) {
        rimShadowVis = shadowVis;
      } else {
        rimShadowVis *= computeOverhangVis(
          uv, TIER_Y0[j], TIER_M1[j], TIER_EXPA[j], TIER_EXPK[j], TIER_XPIV[j], TIER_SA[j], TIER_KX[j], TIER_XOFF[j],
          WAVE_A1[j], WAVE_A2[j], tS1[j], tC1[j], tS2[j], tC2[j],
          RIM_HW[j], TIER_Z[j] - rimZ, dj, raySlope, false
        );
      }
    }
  }

  shadowVis    = clamp(shadowVis, 0.16, 1.0);
  rimShadowVis = (rimTier == activeTier) ? shadowVis : clamp(rimShadowVis, 0.16, 1.0);

  bool solidRim = (rimTier >= 0) && (abs(rimD) < rimHW - pxStep * 2.2);
  vec3 col      = vec3(0.0);

  if (!solidRim) {
    if (activeTier < 0) {
      col = shadeSilverSanctuary(uv, shadowVis, V, ph0, sPh, cPh, pxStep);
    } else {
      col = shadeSilverRibbon(
        uv, float(activeTier), activeTP, activeY, activeSlope, activeHW, activeD, activeSpan, shadowVis, V, ph0, pxStep
      );
    }
  }

  if (rimTier >= 0) {
    col = compositeChampagneBevel(
      col, uv, float(rimTier), rimTP, rimY, rimSlope, rimD, rimHW, rimSpec, rimShadowVis, V, ph0, ph3, pxStep, rimIsInlay
    );
  }

  col = softCapHighlights(col * vig);
  fragColor = vec4(applyFilmicDither(col, px, 1.00), 1.0);
}
`
);
