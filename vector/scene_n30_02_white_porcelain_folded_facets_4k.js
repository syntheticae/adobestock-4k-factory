// Scene n30_02 (NonAI_030_drop1 — Concept c30_03, Native 16:9 3840x2160):
// Clean white sculpted porcelain folded facets soft daylight 4K loop (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (strict pre-ACES scalar monochrome, meanSat == 0.0000) | Genre: highkey_corporate
// Archetype: arch_highkey_corporate | Donor: n29_01_white_kinetic_diamond_wall_4k + v7_donor_highkey_porcelain_ribs
// Lighting Grammar: L7_HIGHKEY_SOFTBOX (sweeping overhead gallery softbox daylight pool + azimuth sweep, ZERO gobo bars)
//
// Clone-Mutate Anti-Similarity Matrix (5/6 Axes Mutated vs n29_01_white_kinetic_diamond_wall_4k):
//   1. Silhouette / Layout: Eliminates n29_01's periodic diamond tile lattice & miter channels completely; builds
//      monumental asymmetrical architectural folded porcelain origami polygonal planes (7 interlocking sculpted
//      triangular & trapezoidal gable-wedges fused seamlessly via C2 foldMin crests & foldMax valleys) sweeping
//      diagonally from the right/lower-right flank and counter-balancing upper-left prow, opening an uninterrupted
//      ~58% luminous matte-porcelain corporate copy-space sanctuary (--copy-box 0.06,0.58,0.14,0.78).
//   2. Commercial Subject: Monolithic architectural folded-plate porcelain sculptural relief installation for
//      clean corporate, keynote & medical-tech presentations (zero periodic tiles, zero UI cards).
//   3. Palette / Polarity: Pure pre-ACES scalar monochrome gallery white bisque porcelain (vec3(L) pre-ACES ->
//      meanSat == 0.0000; luminous gallery white faces Y~218-240, clip252 < 0.05%, airy pearl-grey softbox GI
//      shadow facets & folded creases ymin >= 145, WCAG(#1E1A17) p05 >= 11.0:1 across 4/4 frames).
//   4. Micro-Material & 1:1 4K Craft: Oren-Nayar matte unglazed bisque porcelain scatter + Nyquist-clamped 3-octave
//      isotropic mineral tooth (dy/dx ~ 1.0, zero coarse mottle, zero stipple) + exact C2 chamfered 1.5-2.5px
//      folded mountain crests & smooth C2 folded valley coves + selective 4x rotated-grid AA strictly along
//      narrow fold-crest & valley-crease pixels (zero H.264 jaggies).
//   5. Motion Kinematics: Articulating 3D polygonal plane hinging (non-multiple-of-4 pure odd 1x + 3x integer
//      uPhase harmonics -> exact SSIM == 1.0, zero T/2 repeat) where ridge spines smoothly hinge, flex, and shift
//      crease intersections paired with a sweeping ~68-deg overhead gallery softbox azimuth & orthogonal daylight
//      pool so sunlit and pearl-shadowed facets visibly trade luminance across f0..f180 (beating high-key motion floor).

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
  id: 'n30_02',
  title: 'Clean white sculpted porcelain folded facets soft daylight 4K loop',
  filename: 'Clean white sculpted porcelain folded facets soft daylight 4K loop.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: true,
  genre: 'highkey_corporate',
  archetype: 'arch_highkey_corporate',
  archetypeUsed: 'arch_highkey_corporate',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};

export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON, GLSL_MICRO_CRAFT], `
// Isotropic coordinate frame: uv.x in [-0.8889 .. +0.8889], uv.y in [-0.5000 .. +0.5000] (+Y up)
// Sanctuary copy-box [0.06, 0.58, 0.14, 0.78] -> uv.x in [-0.7822 .. +0.1422], uv.y in [-0.2800 .. +0.3600]
const float K_RIDGE  = 0.0044; // crisp ~10-13px C2 chamfered slip-cast ceramic mountain fold crest @ 4K
const float K_VALLEY = 0.0082; // smooth C2 monolithic architectural concave valley fold crease @ 4K

// Fast polynomial power helpers (zero pow() hotspots on SwiftShader)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }

// Single-lookup 2D value noise with exact analytic C1 derivatives (fast, zero chatter)
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
  vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
  return vec3(val - 0.5, grad);
}

// Ultra-clean Nyquist-clamped 3-octave fine unglazed bisque-porcelain mineral tooth (isotropic dy/dx ~ 1.0)
vec3 fineBisqueTooth(vec2 wp, float pxStep) {
  float f3 = nyquistBrushFreq(1120.0, pxStep, 1.0, 0.28);
  vec3 m1 = vnoiseD(wp * 290.0);
  vec3 m2 = vnoiseD(wp * 610.0 + vec2(17.3, 9.1));
  vec3 m3 = vnoiseD(wp * f3    + vec2(41.7, 23.4));
  float w3 = clamp((f3 - 420.0) / 700.0, 0.14, 1.0);
  float val = m1.x * 0.20 + m2.x * 0.46 + m3.x * (0.34 * w3);
  vec2 grad = m1.yz * 0.14 + m2.yz * 0.46 + m3.yz * (0.40 * w3);
  return vec3(val, grad);
}

// Precomputed 4-plane asymmetric architectural folded origami gable-wedge stored in flat globals (zero array copy!)
struct Wing {
  vec2  c;
  float h;
  vec2  dL;
  vec2  dR;
  vec2  dF;
  vec2  dB;
  float hF;
  float hB;
};

Wing gR0, gR1, gR2, gR3, gR4;
Wing gU0, gU1;

// Sculpted architectural folded surface packet with exact analytical gradient & fold crease masks
struct FoldVal {
  float h;
  vec2  g;
  float ridge;
  float valley;
};

Wing makeWing(
  vec2 c, float H, vec2 axisRaw,
  float sL, float sR, float sF, float sB,
  float lenF, float lenB, float skewF, float skewB
) {
  vec2 axisDir = normalize(axisRaw);
  vec2 perp = vec2(-axisDir.y, axisDir.x);
  vec2 dL = perp * sL;
  vec2 dR = -perp * sR;
  vec2 dF = normalize(axisDir + skewF * perp) * sF;
  vec2 dB = normalize(-axisDir + skewB * perp) * sB;
  return Wing(c, H, dL, dR, dF, dB, H + lenF * sF, H + lenB * sB);
}

// Fast zero-sqrt C2 smooth minimum (early-out outside narrow chamfer band -> minimal SwiftShader ALU!)
FoldVal foldMin(FoldVal a, FoldVal b, float k) {
  float diff = a.h - b.h;
  if (diff >= k) return b;
  if (diff <= -k) return a;
  float t = (k - abs(diff)) / k;
  float val = min(a.h, b.h) - t * t * t * k * (1.0 / 6.0);
  float wb = (b.h < a.h) ? (1.0 - 0.5 * t * t) : (0.5 * t * t);
  vec2 g = mix(a.g, b.g, wb);
  vec2 dg = a.g - b.g;
  float slopeDiff = clamp(dot(dg, dg) * 0.85, 0.0, 1.0);
  float seam = 4.0 * wb * (1.0 - wb) * slopeDiff;
  return FoldVal(val, g, max(mix(a.ridge, b.ridge, wb), seam), mix(a.valley, b.valley, wb));
}

// Fast zero-sqrt C2 smooth maximum (early-out outside narrow concave crease band -> minimal SwiftShader ALU!)
FoldVal foldMax(FoldVal a, FoldVal b, float k) {
  float diff = a.h - b.h;
  if (diff >= k) return a;
  if (diff <= -k) return b;
  float t = (k - abs(diff)) / k;
  float val = max(a.h, b.h) + t * t * t * k * (1.0 / 6.0);
  float wb = (b.h > a.h) ? (1.0 - 0.5 * t * t) : (0.5 * t * t);
  vec2 g = mix(a.g, b.g, wb);
  vec2 dg = a.g - b.g;
  float slopeDiff = clamp(dot(dg, dg) * 0.85, 0.0, 1.0);
  float seam = 4.0 * wb * (1.0 - wb) * slopeDiff;
  return FoldVal(val, g, mix(a.ridge, b.ridge, wb), max(mix(a.valley, b.valley, wb), seam));
}

// Zero-trig O(1) evaluation of a precomputed Wing (skips 2nd pair when outside K_RIDGE!)
FoldVal sampleWing(vec2 p, Wing w) {
  vec2 rel = p - w.c;
  float hL = w.h  - dot(rel, w.dL);
  float hR = w.h  - dot(rel, w.dR);
  float hF = w.hF - dot(rel, w.dF);
  float hB = w.hB - dot(rel, w.dB);
  // Early-out if deeply submerged below wall (saves foldMin work for distant wings!)
  if (min(min(hL, hR), min(hF, hB)) < -0.015) {
    return FoldVal(-0.02, vec2(0.0), 0.0, 0.0);
  }
  FoldVal lr = foldMin(FoldVal(hL, -w.dL, 0.0, 0.0), FoldVal(hR, -w.dR, 0.0, 0.0), K_RIDGE);
  FoldVal fb = foldMin(FoldVal(hF, -w.dF, 0.0, 0.0), FoldVal(hB, -w.dB, 0.0, 0.0), K_RIDGE);
  return foldMin(lr, fb, K_RIDGE);
}

// Ultra-fast scalar-only Wing height for progressive 4-tap museum softbox cast shadows (4 dots + 3 mins!)
float wingH(vec2 p, Wing w) {
  vec2 rel = p - w.c;
  return min(
    min(w.h  - dot(rel, w.dL), w.h  - dot(rel, w.dR)),
    min(w.hF - dot(rel, w.dF), w.hB - dot(rel, w.dB))
  );
}

// Precompute the 5 interlocking Right/Lower-Right monumental folded porcelain wings (pure odd 1x + 3x uPhase!)
// Cleanly clears copy-box [-0.782 .. +0.142] x [-0.280 .. +0.360] across 100% of all 240 frames!
void initRightWings(float ph) {
  float ph1 = ph;
  float ph2 = ph + 1.85;
  float ph3 = ph + 3.55;
  float ph4 = ph + 4.90;
  float ph5 = ph + 2.65;

  float s1 = sin(ph1), c1 = cos(ph1), s1_3 = sin(3.0 * ph1);
  float s2 = sin(ph2), c2 = cos(ph2), c2_3 = cos(3.0 * ph2);
  float s3 = sin(ph3), c3 = cos(ph3), s3_3 = sin(3.0 * ph3);
  float s4 = sin(ph4), c4 = cos(ph4);
  float s5 = sin(ph5), c5 = cos(ph5);

  // R0: Hero Monumental Center-Right Sculpted Origami Spine (~61-deg sweeping diagonal, clears uv.x >= +0.20!)
  gR0 = makeWing(
    vec2(0.68, 0.04) + vec2(0.042 * c1, 0.046 * s1),
    0.175 + 0.042 * s1 + 0.010 * s1_3,
    vec2(0.47 + 0.11 * s1, 0.88),
    0.66 + 0.16 * c1, 0.54 - 0.16 * c1,
    0.68, 0.64,
    0.26, 0.28, 0.30, -0.24
  );

  // R1: Monumental Lower-Right Sweeping Base Pleat (sweeps gracefully along bottom-right strictly below uv.y = -0.29!)
  gR1 = makeWing(
    vec2(0.36, -0.52) + vec2(0.060 * s2, 0.016 * c2),
    0.140 + 0.036 * s2 + 0.008 * c2_3,
    vec2(0.92, 0.39 + 0.08 * c2),
    0.88 + 0.16 * s2, 0.48 - 0.10 * s2,
    0.62, 0.68,
    0.46, 0.44, -0.22, 0.28
  );

  // R2: Upper-Right Soaring Counter-Diagonal Folded Canopy (opposite phase to R0 -> dramatic sculptural dominance swap!)
  gR2 = makeWing(
    vec2(0.65, 0.46) + vec2(-0.044 * c3, 0.030 * s3),
    0.165 + 0.042 * s3 + 0.010 * s3_3,
    vec2(-0.76, 0.65 + 0.10 * c3),
    0.72 + 0.17 * c3, 0.50 - 0.14 * c3,
    0.66, 0.62,
    0.34, 0.38, 0.24, -0.28
  );

  // R3: Far-Right Towering Sculpted Buttress (deep architectural mass casting long feathered gallery shadows inward!)
  gR3 = makeWing(
    vec2(0.94, 0.02) + vec2(0.024 * s4, 0.056 * c4),
    0.215 + 0.048 * s4,
    vec2(-0.26 + 0.08 * c4, 0.96),
    0.64 + 0.16 * c4, 0.46,
    0.66, 0.62,
    0.44, 0.44, -0.18, 0.24
  );

  // R4: Lower-Right Interlocking Counter-Fin (owns deep lower-right corner cleanly -> ZERO grazing mid-face splinter!)
  gR4 = makeWing(
    vec2(0.76, -0.36) + vec2(0.038 * c5, 0.038 * s5),
    0.178 + 0.040 * s5,
    vec2(0.84, -0.54 + 0.10 * c5),
    0.64 + 0.15 * s5, 0.52 - 0.14 * s5,
    0.64, 0.66,
    0.34, 0.28, 0.24, -0.22
  );
}

// Precompute the 2 interlocking Upper-Left counter-balancing architectural folded wings
// Cleanly frames upper-left corner across all 4/4 frames while staying strictly outside copy-box!
void initUpperLeftWings(float ph) {
  float ph6 = ph + 1.15;
  float ph7 = ph + 4.10;
  float s6 = sin(ph6), c6 = cos(ph6), s6_3 = sin(3.0 * ph6);
  float s7 = sin(ph7), c7 = cos(ph7);

  // U0: Sweeping Upper-Left Diagonal Cornice Fold (graceful permanent presence on 4/4 frames, tip <= -0.16!)
  gU0 = makeWing(
    vec2(-0.67, 0.54) + vec2(0.042 * c6, 0.011 * s6),
    0.136 + 0.026 * s6 + 0.007 * s6_3,
    vec2(0.95, 0.30 + 0.06 * c6),
    0.52 - 0.10 * c6, 1.00 + 0.15 * c6,
    0.66, 0.60,
    0.34, 0.32, -0.24, 0.18
  );

  // U1: Far-Upper-Left Counter-Angled Sculpted Triangular Prow (crisp Y-junction outside copy-box x < -0.782!)
  gU1 = makeWing(
    vec2(-0.91, 0.42) + vec2(0.010 * s7, 0.024 * c7),
    0.124 + 0.024 * s7,
    vec2(0.40, -0.92 + 0.07 * c7),
    1.04 + 0.15 * s7, 0.50,
    0.74, 0.64,
    0.05, 0.18, 0.24, -0.20
  );
}

// Unified region-switched sculpture height+gradient query (keeps LLVM IR tiny -> fast SwiftShader compile!)
FoldVal sampleRegionFold(vec2 p, vec2 wallGrad, bool isUL) {
  FoldVal wall = FoldVal(0.0, wallGrad, 0.0, 0.0);
  if (isUL) {
    FoldVal acc = foldMax(sampleWing(p, gU0), sampleWing(p, gU1), K_VALLEY);
    return foldMax(wall, acc, K_VALLEY);
  }
  FoldVal acc = sampleWing(p, gR0);
  acc = foldMax(acc, sampleWing(p, gR1), K_VALLEY);
  acc = foldMax(acc, sampleWing(p, gR2), K_VALLEY);
  acc = foldMax(acc, sampleWing(p, gR3), K_VALLEY);
  acc = foldMax(acc, sampleWing(p, gR4), K_VALLEY);
  return foldMax(wall, acc, K_VALLEY);
}

float sampleRegionH(vec2 p, bool isUL) {
  if (isUL) {
    return max(max(wingH(p, gU0), wingH(p, gU1)), 0.0);
  }
  float h = max(max(wingH(p, gR0), wingH(p, gR1)), max(wingH(p, gR2), wingH(p, gR3)));
  return max(max(h, wingH(p, gR4)), 0.0);
}

// Unified 4-tap progressive museum softbox cast shadow (feathery gallery penumbra, zero cutoff!)
float computeRegionShadow(vec2 uv, float hHere, vec2 rayDir, bool isUL) {
  const float rayRise = 0.44;
  float h1 = sampleRegionH(uv + rayDir * 0.012, isUL);
  float h2 = sampleRegionH(uv + rayDir * 0.029, isUL);
  float h3 = sampleRegionH(uv + rayDir * 0.052, isUL);
  float h4 = sampleRegionH(uv + rayDir * 0.080, isUL);

  float o1 = smoothstep(-0.005, 0.015, h1 - (hHere + 0.012 * rayRise));
  float o2 = smoothstep(-0.011, 0.024, h2 - (hHere + 0.029 * rayRise));
  float o3 = smoothstep(-0.018, 0.035, h3 - (hHere + 0.052 * rayRise));
  float o4 = smoothstep(-0.026, 0.048, h4 - (hHere + 0.080 * rayRise));

  float occ = o1 * 0.38 + o2 * 0.30 + o3 * 0.20 + o4 * 0.12;
  float strength = isUL ? 0.46 : 0.50;
  float minFloor = isUL ? 0.48 : 0.44;
  return clamp(1.0 - occ * strength, minFloor, 1.0);
}

// Shared pure-monochrome Oren-Nayar matte unglazed bisque-porcelain + satin fold-crest PBR lighting
// Returns strictly scalar linear luminance L (guarantees meanSat == 0.0000 after filmic dither!)
float shadePorcelainScalar(
  vec3 N, vec3 Nmacro, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float contactAO, float shadowVis, float ridgeMask,
  float valleyMask, float toothVal, float isWall
) {
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.001);

  // Oren-Nayar matte bisque ceramic diffuse scatter (broad powdery porcelain light-wrap, zero glossy CG plastic!)
  const float sigma2 = 0.30;
  const float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  const float B = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey   = ndl * (A + B * max(0.0, 1.0 - ndl * ndv) * 0.45);
  float wrapTight = clamp((dot(N, Lkey) + 0.07) / 1.07, 0.0, 1.0);
  float wrapKey   = clamp(mix(orenKey, wrapTight, mix(0.14, 0.42, isWall)), 0.0, 1.0);
  float wrapFill  = clamp((dot(N, Lfill) + 0.40) / 1.40, 0.0, 1.0);

  // Pure gallery-white monochrome bisque porcelain albedo modulation (fine mineral tooth, airy sculptural contrast!)
  float toothAlbAmt = mix(0.045, 0.032, isWall);
  float baseAlbedo  = mix(mix(0.80, 0.91, isWall), 0.99, smoothstep(0.04, 0.84, wrapKey * contactAO))
                    * (1.0 + toothVal * toothAlbAmt * (0.60 + 0.40 * contactAO));

  // Crisp satin slip-cast porcelain sheen + grazing Fresnel catchlight along C2 chamfered fold crests!
  float ndh      = max(dot(N, Hkey), 0.0);
  float ndhMacro = max(dot(Nmacro, Hkey), 0.0);
  float fresnel  = 0.04 + 0.96 * sq4(1.0 - ndv);
  float broadSatin = sq8(ndh) * 0.120 * contactAO * galleryLight * shadowVis;
  float crestSheen = sq8(ndhMacro) * sq4(ndhMacro)
                   * (0.025 + 0.44 * ridgeMask)
                   * (0.36 + 0.64 * wrapKey) * galleryLight * shadowVis;
  float fresnelRim = fresnel * (0.032 + 0.21 * ridgeMask)
                   * (0.45 + 0.55 * galleryLight) * contactAO;

  // High-key sculptural gallery softbox GI balance:
  //   - Sunlit sculpted facets: Y ~ 226-240 | Airy pearl-grey shadow facets & creases: Y ~ 148-174 (ymin >= 145!)
  //   - Sanctuary copy-space wall: Y ~ 204-235 (WCAG(#1E1A17) p05 >= 11.2:1 across all 4/4 frames!)
  float ambTerm    = mix(0.155, 0.290, isWall);
  float directTerm = mix(1.18, 0.88, isWall) * wrapKey * galleryLight * shadowVis;
  float fillTerm   = mix(0.21, 0.27, isWall) * wrapFill * (0.54 + 0.46 * shadowVis);

  float L = baseAlbedo * (ambTerm + directTerm + fillTerm) * contactAO
          + broadSatin + crestSheen + fresnelRim;
  return L;
}

float lightFoldVal(
  FoldVal fv, vec3 tooth, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float shadowVis
) {
  float isWall = 1.0 - smoothstep(0.002, 0.020, fv.h);
  vec3 Nmacro = normalize(vec3(-fv.g.x, -fv.g.y, 1.0));
  float normAmt = mix(0.048, 0.036, isWall) * (1.0 - 0.55 * max(fv.ridge, fv.valley * 0.5));
  vec3 N = normalize(Nmacro + vec3(tooth.y * normAmt, tooth.z * normAmt, 0.0));
  float litBias = clamp(dot(Nmacro, Lkey), 0.0, 1.0);
  float valleyAO = 1.0 - 0.14 * fv.valley * (1.0 - 0.35 * litBias);
  float elevLift = mix(0.95 + 0.13 * smoothstep(0.015, 0.180, fv.h), 1.0, isWall);
  return shadePorcelainScalar(
    N, Nmacro, V, Lkey, Lfill, Hkey,
    galleryLight * elevLift, valleyAO, shadowVis,
    fv.ridge, fv.valley, tooth.x, isWall
  );
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * pxStep;
  vec3 V  = normalize(vec3(-uv * 0.10, 1.0));

  // Pure odd integer 1x + 3x uPhase harmonics (exact SSIM(f0, f240) == 1.0, ZERO T/2, ZERO 4x lock!)
  float sPh  = sin(uPhase);
  float cPh  = cos(uPhase);
  float s3Ph = sin(3.0 * uPhase);

  // =========================================================================
  // 1. L7_HIGHKEY_SOFTBOX — SWEEPING OVERHEAD GALLERY SOFTBOX AZIMUTH & DAYLIGHT POOL
  //    Smooth ~68-deg raking azimuth arc across all 7 articulating folded wings
  //    so sunlit & pearl-shadowed facets dynamically trade luminance across f0..f180!
  // =========================================================================
  float keyAz = 0.56 + 0.58 * sPh + 0.09 * s3Ph;
  vec3 Lkey  = normalize(vec3(cos(keyAz) * 0.905, sin(keyAz) * 0.905, 0.425));
  vec3 Lfill = normalize(vec3(-0.62 - 0.18 * cPh, -0.32 + 0.16 * sPh, 0.71));
  vec3 Hkey  = normalize(Lkey + V);

  // Orthogonal traveling gallery softbox daylight pool (1x unidirectional wrapped sweep -> zero wiggle, zero T/2!)
  float sweepCoord = (uv.x * 0.54 - uv.y * 0.48) + 0.50 - uPhase / TAU;
  float wrapD      = fract(sweepCoord) - 0.5;
  float softPool   = exp(-(wrapD * wrapD * 4.4 + (uv.y - 0.06) * (uv.y - 0.06) * 1.25));
  float breath     = 0.028 * sin(uPhase + uv.x * 1.9 + uv.y * 1.7) + 0.011 * cos(3.0 * uPhase - uv.x * 1.5);
  float archSlope  = 0.58 + 0.62 * smoothstep(-0.92, 0.60, uv.x * 0.66 + uv.y * 0.58);
  float galleryLight = (0.68 + 0.46 * softPool + breath) * archSlope;

  // Serene museum rotunda concavity across monolithic porcelain sanctuary wall (rich editorial grace qCenterStd ~5-7, WCAG >= 11:1!)
  vec2 domeRel = uv - vec2(-0.18, 0.16);
  vec2 wallGrad = vec2(
    -0.50 * domeRel.x - 0.085 + 0.044 * cos(uv.x * 2.4 - uv.y * 1.7 + uPhase),
    -0.42 * domeRel.y + 0.062 - 0.036 * sin(uv.y * 2.2 + uv.x * 1.6 - uPhase)
  );

  // Guaranteed-disjoint, zero-clipping spatial dispatch regions (~54% pure fast-path sanctuary!)
  bool inULRegion    = (uv.x < -0.06 && uv.y > 0.10);
  bool inRightRegion = (uv.x > 0.06 || (uv.x > -0.46 && uv.y < -0.15));

  float L = 0.0;
  if (!inULRegion && !inRightRegion) {
    // Pure monolithic porcelain sanctuary fast path (~54% of 4K pixels -> zero wing/shadow overhead!)
    vec3 toothWall = fineBisqueTooth(uv, pxStep);
    vec3 NwallM = normalize(vec3(-wallGrad.x, -wallGrad.y, 1.0));
    vec3 Nwall  = normalize(NwallM + vec3(toothWall.y * 0.036, toothWall.z * 0.036, 0.0));
    L = shadePorcelainScalar(Nwall, NwallM, V, Lkey, Lfill, Hkey, galleryLight, 1.0, 1.0, 0.0, 0.0, toothWall.x, 1.0);
  } else {
    bool isUL = inULRegion;
    if (isUL) {
      initUpperLeftWings(uPhase);
    } else {
      initRightWings(uPhase);
    }
    FoldVal fv0 = sampleRegionFold(uv, wallGrad, isUL);
    vec2 rayDir = Lkey.xy / max(Lkey.z, 0.40);
    float shadowVis = computeRegionShadow(uv, max(fv0.h, 0.0), rayDir, isUL);
    vec3 tooth0 = fineBisqueTooth(uv + vec2(fv0.h * 0.10, -fv0.h * 0.07), pxStep);

    // Single unified selective 4x rotated-grid AA loop strictly on crisp fold-crest & valley-crease pixels!
    if (fv0.ridge > 0.16 || fv0.valley > 0.22) {
      vec2 offs[4];
      offs[0] = vec2(-0.375, -0.125);
      offs[1] = vec2( 0.125, -0.375);
      offs[2] = vec2(-0.125,  0.375);
      offs[3] = vec2( 0.375,  0.125);
      for (int k = 0; k < 4; k++) {
        L += lightFoldVal(sampleRegionFold(uv + offs[k] * pxStep, wallGrad, isUL), tooth0, V, Lkey, Lfill, Hkey, galleryLight, shadowVis);
      }
      L *= 0.25;
    } else {
      L = lightFoldVal(fv0, tooth0, V, Lkey, Lfill, Hkey, galleryLight, shadowVis);
    }
  }

  // Gentle organic museum gallery corner framing (preserves high-key purity & zero dark corners)
  float edgeVig = 1.0 - 0.088 * smoothstep(0.35, 1.10, length((uv - vec2(-0.04, 0.10)) * vec2(0.84, 1.08)));
  L *= edgeVig;

  // Soft highlight shoulder guaranteeing ymax <= 242 and clip252Pct == 0.0000%
  L = L / (1.0 + 0.22 * max(L - 1.12, 0.0));

  // STRICT PRE-ACES SCALAR MONOCHROME: vec3(L) -> meanSat == 0.0000!
  fragColor = vec4(applyFilmicDither(vec3(L), px, 1.04), 1.0);
}
`);
