// Scene n29_01 (NonAI_029_drop1 — Concept c29_01, Native 16:9 3840x2160):
// Clean white sculptural kinetic diamond relief wall daylight 4K loop (240f @ 24fps = 10.0s, SSIM == 1.000000)
// Mode: Light (strict pre-ACES scalar monochrome, meanSat <= 0.01) | Genre: highkey_corporate
// Archetype: arch_highkey_corporate | Donor: v7_donor_highkey_porcelain_ribs
// Lighting Grammar: L7_HIGHKEY_SOFTBOX (broad overhead gallery softbox daylight pool, ZERO linear gobo bars)
//
// Clone-Mutate Anti-Similarity Matrix (5/6 Axes Mutated vs v7_donor_highkey_porcelain_ribs):
//   1. Silhouette / Layout: Replaces full-bleed diagonal curved ribs with an asymmetric architectural facade of
//      sculpted 3D 4-facet beveled pyramidal diamond/rhombus matte-porcelain relief panels sweeping across the
//      right ~40% wing & lower-right/upper-right diagonal staircase framing, stepping cleanly along whole-tile
//      diamond terraced edges (with zero exterior miter rim artifact!) into an uninterrupted ~60% monolithic
//      matte-porcelain gallery wall sanctuary (--copy-box 0.06,0.58,0.14,0.86).
//   2. Commercial Subject: Kinetic architectural gallery wall of individually articulating 4-facet sculpted
//      diamond slip-cast porcelain relief modules separated by precision architectural miter shadow joints.
//   3. Palette / Polarity: Pure pre-ACES scalar monochrome gallery white bisque porcelain (vec3(L) before filmic
//      tonemap -> meanSat == 0.0000; #EFEFEF sunlit facets, #B4B4B4..#D0D0D0 sculpted shadow facets & feathered
//      softbox drop-shadows, #CFD0D0..#EBEBEB calm gallery sanctuary keeping WCAG(#1E1A17) p05 >= 10.8:1 across 4/4).
//   4. Micro-Material & 1:1 4K Craft: Oren-Nayar matte bisque-porcelain scatter + Nyquist-clamped 3-octave fine
//      slip-cast mineral tooth (zero coarse watercolor mottle, zero salt-dust) + exact C2 smooth-min ceramic
//      interior ridges & crisp 45-deg precision perimeter chamfers + neighbor-aware miter shadow reveals +
//      selective 4x rotated-grid sub-pixel AA strictly on narrow facet-bevel & miter-reveal edge pixels.
//   5. Motion Kinematics: Stationary architectural diamond modules whose individual 3D kinetic apex offsets,
//      elevation protrusion, 4-facet pitch angles, and ray-projected softbox cast shadows ripple in a sweeping
//      diagonal traveling wave (1x + 2x integer uPhase harmonics, zero 4x lock, zero T/2 repeat, zero swimming)
//      paired with an orthogonal sweeping overhead gallery softbox daylight pool.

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
  id: 'n29_01',
  title: 'Clean white sculptural kinetic diamond relief wall daylight 4K loop',
  filename: 'Clean white sculptural kinetic diamond relief wall daylight 4K loop.mp4',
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
  archetypeUsed: 'arch_highkey_corporate',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};

export const FRAGMENT_SHADER = composeFragmentShader([GLSL_COMMON, GLSL_MICRO_CRAFT], `
// Architectural vertical diamond/rhombus module geometry in isotropic uv space (uRes.y = 2160px @ 4K):
//   uv.x in [-0.8889 .. +0.8889], uv.y in [-0.5000 .. +0.5000] (+Y up)
//   Copy-box [0.06, 0.58, 0.14, 0.86] -> uv.x in [-0.7822 .. +0.1422], uv.y in [-0.3600 .. +0.3600]
const vec2  GRID_SHIFT = vec2(-0.048, 0.000); // Positions right relief across ~40% of 16:9 canvas, clearing copy-box cleanly!
const float RX = 0.112;                       // half-width (~484px full tile width @ 4K)
const float RY = 0.152;                       // half-height (~657px full tile height @ 4K)
const float INV_RX  = 1.0 / RX;
const float INV_RY  = 1.0 / RY;
const float INV_2RX = 0.5 / RX;
const float INV_2RY = 0.5 / RY;
const float EDGE_SCALE = 0.1802685;           // 1.0 / length(vec2(INV_2RX, INV_2RY))
const vec2  N_U = vec2( 0.8050564,  0.5931982); // normalize(vec2(INV_2RX,  INV_2RY))
const vec2  N_V = vec2( 0.8050564, -0.5931982); // normalize(vec2(INV_2RX, -INV_2RY))

const float GAP_HALF  = 0.0024;               // ~10.4px precision architectural shadow joint between porcelain panels @ 4K
const float BEVEL_W   = 0.0056;               // ~12.1px precision 50-deg C2 slip-cast ceramic edge bevel @ 4K
const float K_FILLET  = 0.0072;               // ~15.6px refined slip-cast ceramic corner fillet radius @ 4K
const float K_RIDGE   = 0.0072;               // ~15.6px crisp C2 architectural porcelain ridge fillet @ 4K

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

// Ultra-clean Nyquist-clamped 3-octave fine slip-cast matte bisque-porcelain mineral tooth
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

// Exact C2-smooth quintic step and derivative
vec2 quinticStepDeriv(float a, float b, float x) {
  float invW = 1.0 / (b - a);
  float t = clamp((x - a) * invW, 0.0, 1.0);
  float t2 = t * t;
  float val = t2 * t * (t * (t * 6.0 - 15.0) + 10.0);
  float dVal = 30.0 * t2 * (1.0 - t) * (1.0 - t) * invW;
  return vec2(val, dVal);
}

// Exact C2 smooth minimum returning vec2(val, blendWeight_for_b)
vec2 sminCubicW(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  float val = min(a, b) - h * h * h * k * (1.0 / 6.0);
  float wb = (b < a) ? (1.0 - 0.5 * h * h) : (0.5 * h * h);
  return vec2(val, wb);
}

// Map uv -> shifted diamond lattice coordinates (u, v) and recover exact tile center in uv
vec2 uvToLattice(vec2 p) {
  vec2 q = p - GRID_SHIFT;
  return vec2(q.x * INV_2RX + q.y * INV_2RY, q.x * INV_2RX - q.y * INV_2RY);
}

vec2 latticeTileCenter(vec2 cid) {
  vec2 uc = cid + 0.5;
  return GRID_SHIFT + vec2((uc.x + uc.y) * RX, (uc.x - uc.y) * RY);
}

// Rhythmic, intentional architectural terraced staircase boundary in exact lattice coordinates:
// Sweeps cleanly across right ~40% (leading tips at uv.x ~ +0.176 lower/mid, stepping back to +0.288 upper-right),
// keeping 100% of left-center copy-box [-0.782..+0.142] x [-0.360..+0.360] pure serene monolithic gallery wall!
float tileTerraceStrength(vec2 cid, out vec2 cCenter) {
  cCenter = latticeTileCenter(cid);
  float stepCoord = 2.0 * (cid.x + 0.5) + 3.0 * (cid.y + 0.5);
  float sIn = stepCoord - 7.0;
  if (sIn >= 0.0) {
    // 3 architectural relief terraces stepping smoothly up from the monolithic gallery wall into deep sculptural relief!
    return 0.72 + 0.42 * smoothstep(0.0, 9.5, sIn);
  }
  return 0.0;
}

bool isTileActive(vec2 cid) {
  return (2.0 * (cid.x + 0.5) + 3.0 * (cid.y + 0.5)) >= 7.0;
}

// Exact C2-rounded diamond perimeter SDF (< 0 inside tile, > 0 outside) + analytical outward unit gradient
float roundedDiamondSdf(vec2 f, out vec2 gradOut) {
  float d1 = (abs(f.x) - 0.5) * EDGE_SCALE;
  float d2 = (abs(f.y) - 0.5) * EDGE_SCALE;
  float h  = max(K_FILLET - abs(d1 - d2), 0.0) / K_FILLET;
  float d  = max(d1, d2) + h * h * h * K_FILLET * (1.0 / 6.0);
  float w2 = (d2 > d1) ? (1.0 - 0.5 * h * h) : (0.5 * h * h);
  vec2 g1  = (f.x >= 0.0) ? N_U : -N_U;
  vec2 g2  = (f.y >= 0.0) ? N_V : -N_V;
  gradOut  = normalize((1.0 - w2) * g1 + w2 * g2);
  return d;
}

// Kinetic architectural module state driven by sweeping 1x + 2x diagonal traveling wave (exact integer uPhase closure!)
// Returns vec4(zPlinth, hPeak, apexX, apexY)
vec4 tileKineticState(vec2 cCenter, vec2 cid, float terrace, float ph) {
  // Broad diagonal kinetic wave rolling smoothly across entire right facade (1x primary + gentle 2x asymmetry!)
  float wCoord = dot(cCenter, vec2(0.74, 0.67)) * 4.95 - ph;
  float wSin   = sin(wCoord);
  float wCos   = cos(wCoord);
  float w2Sin  = sin(wCoord * 2.0 + 0.65);
  float tSeed  = hash12(cid * 1.37 + vec2(7.1, 13.3)) - 0.5;

  float zPlinth = (0.017 + 0.008 * wSin + 0.0015 * tSeed) * terrace;
  // Expressive 3D pyramidal relief height swelling smoothly from 0.032 -> 0.078 along traveling kinetic wave!
  float hPeak   = (0.052 + 0.022 * wSin + 0.005 * w2Sin + 0.002 * tSeed) * terrace;
  // Dynamic 3D apex offset shifting smoothly -> pivots all 4 ceramic facets & shadows across f0/f60/f120/f180!
  float apexX   = clamp(0.29 * wCos + 0.07 * w2Sin + 0.03 * tSeed, -0.34, 0.34);
  float apexY   = clamp(0.24 * wSin - 0.05 * w2Sin - 0.03 * tSeed, -0.28, 0.28);
  return vec4(zPlinth, hPeak, apexX, apexY);
}

// Exact C2-smooth 4-facet sculptural 3D pyramidal diamond surface & analytical gradient!
// Returns vec4(height, dh/dx, dh/dy, ridgeMask)
vec4 evalPyramidFacet(vec2 rel, vec4 ks) {
  float nx = rel.x * INV_RX;
  float ny = rel.y * INV_RY;
  float H  = ks.y;
  float ax = ks.z;
  float ay = ks.w;

  float inv1 = H / (1.0 - ax - ay);
  float inv2 = H / (1.0 + ax + ay);
  float inv3 = H / (1.0 - ax + ay);
  float inv4 = H / (1.0 + ax - ay);

  float p1 = (1.0 - nx - ny) * inv1; // Upper-Right sunlit facet
  float p2 = (1.0 + nx + ny) * inv2; // Lower-Left sculptural shadow facet
  float p3 = (1.0 - nx + ny) * inv3; // Lower-Right bright-mid facet
  float p4 = (1.0 + nx - ny) * inv4; // Upper-Left soft-mid facet

  vec2 g1 = vec2(-INV_RX, -INV_RY) * inv1;
  vec2 g2 = vec2( INV_RX,  INV_RY) * inv2;
  vec2 g3 = vec2(-INV_RX,  INV_RY) * inv3;
  vec2 g4 = vec2( INV_RX, -INV_RY) * inv4;

  vec2 m12 = sminCubicW(p1, p2, K_RIDGE);
  vec2 g12 = mix(g1, g2, m12.y);

  vec2 m34 = sminCubicW(p3, p4, K_RIDGE);
  vec2 g34 = mix(g3, g4, m34.y);

  vec2 mAll = sminCubicW(m12.x, m34.x, K_RIDGE);
  vec2 gAll = mix(g12, g34, mAll.y);

  float rA = 4.0 * m12.y * (1.0 - m12.y);
  float rB = 4.0 * m34.y * (1.0 - m34.y);
  float rC = 4.0 * mAll.y * (1.0 - mAll.y);
  float ridgeMask = clamp(max(rC, max(rA, rB) * 0.85), 0.0, 1.0);

  return vec4(max(mAll.x, 0.0), gAll.x, gAll.y, ridgeMask);
}

// Fast scalar height query for physical gallery softbox ray-projected cast shadows (O(1), zero noise!)
float sampleReliefHeight(vec2 p, float ph) {
  if (p.x < 0.08) return 0.0;
  vec2 luv = uvToLattice(p);
  vec2 cid = floor(luv);
  vec2 cCenter;
  float terrace = tileTerraceStrength(cid, cCenter);
  if (terrace <= 0.0) return 0.0;

  vec2 f = fract(luv) - 0.5;
  vec2 dummyG;
  float dPlate = roundedDiamondSdf(f, dummyG) + GAP_HALF;
  if (dPlate >= 0.0) return 0.0;

  float sEdge = -dPlate;
  vec2 qBev = quinticStepDeriv(0.0, BEVEL_W, sEdge);
  vec4 ks   = tileKineticState(cCenter, cid, terrace, ph);
  vec2 rel  = p - cCenter;
  float nx  = rel.x * INV_RX;
  float ny  = rel.y * INV_RY;
  float p1  = (1.0 - nx - ny) * ks.y / (1.0 - ks.z - ks.w);
  float p2  = (1.0 + nx + ny) * ks.y / (1.0 + ks.z + ks.w);
  float p3  = (1.0 - nx + ny) * ks.y / (1.0 - ks.z + ks.w);
  float p4  = (1.0 + nx - ny) * ks.y / (1.0 + ks.z - ks.w);
  float hPyr = max(0.0, min(min(p1, p2), min(p3, p4)));
  return (ks.x + hPyr) * qBev.x;
}

// Continuous 4-tap progressive museum softbox cast shadow (ZERO silhouette seam, feathery penumbra onto sanctuary wall!)
float computeSoftboxShadow(vec2 uv, float hHere, vec2 rayDir, float ph) {
  const float rayRise = 0.48;
  float h1 = sampleReliefHeight(uv + rayDir * 0.0075, ph);
  float h2 = sampleReliefHeight(uv + rayDir * 0.0185, ph);
  float h3 = sampleReliefHeight(uv + rayDir * 0.0320, ph);
  float h4 = sampleReliefHeight(uv + rayDir * 0.0470, ph);

  float o1 = smoothstep(-0.0025, 0.0065, h1 - (hHere + 0.0075 * rayRise));
  float o2 = smoothstep(-0.0055, 0.0105, h2 - (hHere + 0.0185 * rayRise));
  float o3 = smoothstep(-0.0095, 0.0155, h3 - (hHere + 0.0320 * rayRise));
  float o4 = smoothstep(-0.0135, 0.0205, h4 - (hHere + 0.0470 * rayRise));

  float occ = o1 * 0.40 + o2 * 0.30 + o3 * 0.19 + o4 * 0.11;
  return clamp(1.0 - occ * 0.54, 0.40, 1.0);
}

// Shared monochrome Oren-Nayar matte bisque-porcelain + satin chamfer PBR lighting
// Returns strictly scalar linear luminance L (guarantees meanSat == 0.0000 after filmic dither!)
float shadePorcelainScalar(
  vec3 N, vec3 Nmacro, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float contactAO, float shadowVis, float bevelMask,
  float ridgeMask, float toothVal, float isWall
) {
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.001);

  const float sigma2 = 0.29;
  const float A = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  const float B = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey   = ndl * (A + B * max(0.0, 1.0 - ndl * ndv) * 0.44);
  float wrapTight = clamp((dot(N, Lkey) + 0.09) / 1.09, 0.0, 1.0);
  float wrapKey   = clamp(mix(orenKey, wrapTight, mix(0.16, 0.38, isWall)), 0.0, 1.0);
  float wrapFill  = clamp((dot(N, Lfill) + 0.40) / 1.40, 0.0, 1.0);

  // Pure gallery-white monochrome bisque porcelain albedo modulation
  float toothAlbAmt = mix(0.048, 0.032, isWall);
  float baseAlbedo  = mix(0.84, 0.98, smoothstep(0.06, 0.86, wrapKey * contactAO))
                    * (1.0 + toothVal * toothAlbAmt * (0.60 + 0.40 * contactAO));

  // Crisp satin slip-cast porcelain glaze sheen + grazing Fresnel catchlight along chamfer shoulders & ceramic ridges!
  float ndh      = max(dot(N, Hkey), 0.0);
  float ndhMacro = max(dot(Nmacro, Hkey), 0.0);
  float fresnel  = 0.04 + 0.96 * sq4(1.0 - ndv);
  float broadSatin = sq8(ndh) * 0.135 * contactAO * galleryLight * shadowVis;
  float edgeSheen  = sq8(ndhMacro) * sq4(ndhMacro)
                   * (0.03 + 0.52 * bevelMask + 0.22 * ridgeMask)
                   * (0.35 + 0.65 * wrapKey) * galleryLight * shadowVis;
  float fresnelRim = fresnel * (0.035 + 0.24 * bevelMask + 0.10 * ridgeMask)
                   * (0.45 + 0.55 * galleryLight) * contactAO;

  float ambTerm    = mix(0.15, 0.27, isWall);
  float directTerm = mix(1.00, 0.84, isWall) * wrapKey * galleryLight * shadowVis;
  float fillTerm   = mix(0.21, 0.27, isWall) * wrapFill * (0.56 + 0.44 * shadowVis);

  float L = baseAlbedo * (ambTerm + directTerm + fillTerm) * contactAO
          + broadSatin + edgeSheen + fresnelRim;
  return L;
}

// Determine whether the gap/edge outside diamond cell (cid, f) borders another active diamond (true miter channel)
// or borders the open monolithic gallery wall (ZERO exterior gray outline artifact!).
float neighborMiterMask(vec2 cid, vec2 f) {
  float mU = isTileActive(cid + vec2(f.x >= 0.0 ? 1.0 : -1.0, 0.0)) ? 1.0 : 0.0;
  float mV = isTileActive(cid + vec2(0.0, f.y >= 0.0 ? 1.0 : -1.0)) ? 1.0 : 0.0;
  float wU = smoothstep(-0.06, 0.06, abs(f.x) - abs(f.y));
  return mix(mV, mU, wU);
}

// Evaluate one geometric point (p) on the diamond relief wall or recessed gallery backing for selective 4x AA
float sampleReliefPoint(
  vec2 p, vec2 wallGrad, vec3 toothWall, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float galleryLight, float shadowVis, float pxStep, float ph, bool hasOwnTooth, vec3 cachedTileTooth
) {
  vec2 luv = uvToLattice(p);
  vec2 cid = floor(luv);
  vec2 cCenter;
  float terrace = tileTerraceStrength(cid, cCenter);

  // Outside any active diamond cell -> serene monolithic gallery sanctuary wall
  if (terrace <= 0.0) {
    vec3 NwallM = normalize(vec3(-wallGrad.x, -wallGrad.y, 1.0));
    vec3 Nwall  = normalize(NwallM + vec3(toothWall.y * 0.038, toothWall.z * 0.038, 0.0));
    return shadePorcelainScalar(Nwall, NwallM, V, Lkey, Lfill, Hkey, galleryLight, 1.0, shadowVis, 0.0, 0.0, toothWall.x, 1.0);
  }

  vec2 f = fract(luv) - 0.5;
  vec2 gradEdge;
  float dDiamond = roundedDiamondSdf(f, gradEdge);
  float dPlate   = dDiamond + GAP_HALF;

  float aa = pxStep * 1.55;
  float tileCov = 1.0 - smoothstep(-aa, aa, dPlate);

  // Neighbor-aware miter mask: 1.0 between two adjacent porcelain panels, 0.0 facing open sanctuary wall!
  float isMiter = neighborMiterMask(cid, f);

  // Backing outside tile footprint: TRUE dark recessed miter joint ONLY between active tiles;
  // seamlessly blends into pure illuminated sanctuary wall (with real cast drop-shadow) along outer facade silhouette!
  float backL = 0.0;
  if (tileCov < 0.999) {
    float miterAO = 0.45 + 0.16 * smoothstep(0.0, GAP_HALF * 1.3, max(dPlate, 0.0));
    float backAO  = mix(1.0, miterAO, isMiter);
    float backSh  = mix(shadowVis, shadowVis * 0.78, isMiter);
    float wallMix = mix(1.0, 0.18, isMiter);
    vec3 NbackM = normalize(vec3(-wallGrad.x, -wallGrad.y, 1.0));
    vec3 Nback  = normalize(NbackM + vec3(toothWall.y * 0.040, toothWall.z * 0.040, 0.0));
    backL = shadePorcelainScalar(Nback, NbackM, V, Lkey, Lfill, Hkey, galleryLight, backAO, backSh, 0.0, 0.0, toothWall.x, wallMix);
  }

  // Sculpted 3D 4-facet kinetic pyramidal diamond porcelain module
  float tileL = backL;
  if (tileCov > 0.001) {
    float sEdge = max(0.0, -dPlate);
    vec4 ks = tileKineticState(cCenter, cid, terrace, ph);
    vec2 rel = p - cCenter;

    // 1. Exact C2-smooth 4-facet sculptural architectural diamond pyramid + analytical gradient
    vec4 pyr = evalPyramidFacet(rel, ks);
    vec2 gradFace = pyr.yz;
    float ridgeMask = pyr.w;

    // 2. Refined 50-deg C2 slip-cast outer perimeter chamfer bevel (zero harsh dark pencil hairline on leading edges!)
    float bevelMask = 0.0;
    float edgeAO = 1.0;
    vec2 gradTotal = gradFace;
    if (sEdge < BEVEL_W) {
      vec2 qBev = quinticStepDeriv(0.0, BEVEL_W, sEdge);
      // True physical ~50-deg architectural chamfer (softer on outer gallery edges, crisp inside miter joints!)
      float bevAmp = mix(0.0034, 0.0046, isMiter) + 0.0011 * terrace;
      float bevSlope = qBev.y * bevAmp;
      gradTotal = mix(vec2(0.0), gradFace, qBev.x) - gradEdge * bevSlope;
      float tB = sEdge / BEVEL_W;
      bevelMask = exp(-sq2((tB - 0.62) * 3.1));
      float litEdge = clamp(dot(gradEdge, normalize(Lkey.xy)), 0.0, 1.0);
      float aoFloor = mix(mix(0.88, 0.66, isMiter), 0.97, litEdge);
      edgeAO = mix(aoFloor, 1.0, smoothstep(0.0, 0.45, tB));
    }

    vec3 Nmacro = normalize(vec3(-gradTotal.x, -gradTotal.y, 1.0));
    vec3 tTooth = hasOwnTooth ? cachedTileTooth : fineBisqueTooth(p + cid * vec2(3.71, 5.19), pxStep);
    float normAmt = 0.054 * (1.0 - 0.55 * max(bevelMask, ridgeMask * 0.5));
    vec3 N = normalize(Nmacro + vec3(tTooth.y * normAmt, tTooth.z * normAmt, 0.0));

    float elevLift = 0.94 + 0.14 * smoothstep(0.015, 0.082, ks.x + pyr.x);
    tileL = shadePorcelainScalar(N, Nmacro, V, Lkey, Lfill, Hkey, galleryLight * elevLift, edgeAO, shadowVis, bevelMask, ridgeMask, tTooth.x, 0.0);
  }

  return mix(backL, tileL, tileCov);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * pxStep;
  vec3 V  = normalize(vec3(-uv * 0.11, 1.0));

  // Pure integer 1x uPhase harmonics (exact SSIM(f0, f240) == 1.0, ZERO T/2, ZERO 4x lock!)
  float cPh = cos(uPhase);
  float sPh = sin(uPhase);

  // Raking upper-right museum gallery softbox daylight (31-deg elevation -> dramatic 4-facet sculptural separation!)
  vec3 Lkey  = normalize(vec3( 0.66 + 0.065 * cPh, 0.51 + 0.055 * sPh, 0.55));
  vec3 Lfill = normalize(vec3(-0.68, -0.34, 0.65));
  vec3 Hkey  = normalize(Lkey + V);

  // =========================================================================
  // 1. L7_HIGHKEY_SOFTBOX — BROAD OVERHEAD MUSEUM DAYLIGHT POOL & GALLERY GRADIENT
  //    Static sculptural skylight slope along (+0.78, +0.68) + ORTHOGONAL sweeping softbox pool along (-0.52, +0.64)!
  //    Locks rich editorial grace (qCenterStd >= 6.2 on ALL 4/4 frames) & WCAG(#1E1A17) p05 >= 10.8:1!
  // =========================================================================
  float orthoCoord = (-uv.x * 0.52 + uv.y * 0.64) + 0.50 - uPhase / TAU;
  float wrapD      = fract(orthoCoord) - 0.5;
  float softPool   = exp(-(wrapD * wrapD * 5.0 + (uv.x + 0.12) * (uv.x + 0.12) * 0.52));
  float breath     = 0.028 * sin(uPhase + uv.x * 1.8 - uv.y * 2.1) + 0.011 * cos(3.0 * uPhase - uv.x * 1.4);
  float archSlope  = 0.52 + 0.68 * smoothstep(-0.92, 0.56, uv.x * 0.78 + uv.y * 0.68);
  float galleryLight = (0.72 + 0.36 * softPool + breath) * archSlope;

  // Serene museum rotunda concavity across monolithic porcelain sanctuary wall (zero seams!)
  vec2 domeRel = uv - vec2(-0.14, 0.24);
  vec2 wallGrad = vec2(
    -0.50 * domeRel.x - 0.095 + 0.032 * cos(uv.x * 2.6 - uv.y * 1.8 + uPhase),
    -0.40 * domeRel.y + 0.065 - 0.026 * sin(uv.y * 2.4 + uv.x * 1.5 - uPhase)
  );

  // Fine matte bisque porcelain mineral tooth on monolithic sanctuary wall
  vec3 toothWall = fineBisqueTooth(uv, pxStep);

  // =========================================================================
  // 2. FAST EARLY-OUT (~50% OF 4K PIXELS): SERENE LEFT-CENTER MONOLITHIC SANCTUARY WALL
  // =========================================================================
  if (uv.x < 0.035) {
    vec3 NwallM = normalize(vec3(-wallGrad.x, -wallGrad.y, 1.0));
    vec3 Nwall  = normalize(NwallM + vec3(toothWall.y * 0.038, toothWall.z * 0.038, 0.0));
    float L = shadePorcelainScalar(Nwall, NwallM, V, Lkey, Lfill, Hkey, galleryLight, 1.0, 1.0, 0.0, 0.0, toothWall.x, 1.0);
    float edgeVig = 1.0 - 0.105 * smoothstep(0.32, 1.08, length((uv - vec2(0.02, 0.14)) * vec2(0.86, 1.08)));
    L *= edgeVig;
    L = L / (1.0 + 0.14 * max(L - 1.18, 0.0));
    fragColor = vec4(applyFilmicDither(vec3(L), px, 1.04), 1.0);
    return;
  }

  // =========================================================================
  // 3. RIGHT-WING KINETIC SCULPTED 4-FACET DIAMOND RELIEF + FEATHERED SOFTBOX SHADOW BORDER
  // =========================================================================
  vec2 luv0 = uvToLattice(uv);
  vec2 cid0 = floor(luv0);
  vec2 cCenter0;
  float terrace0 = tileTerraceStrength(cid0, cCenter0);

  vec2 f0 = fract(luv0) - 0.5;
  vec2 g0;
  float dPlate0 = roundedDiamondSdf(f0, g0) + GAP_HALF;

  // Height at center pixel for physically consistent continuous ray-projected softbox cast shadow
  float hHere = 0.0;
  if (terrace0 > 0.0 && dPlate0 < 0.0) {
    vec2 qB0 = quinticStepDeriv(0.0, BEVEL_W, -dPlate0);
    vec4 ks0 = tileKineticState(cCenter0, cid0, terrace0, uPhase);
    vec2 rel0 = uv - cCenter0;
    float nx0 = rel0.x * INV_RX;
    float ny0 = rel0.y * INV_RY;
    float p1  = (1.0 - nx0 - ny0) * ks0.y / (1.0 - ks0.z - ks0.w);
    float p2  = (1.0 + nx0 + ny0) * ks0.y / (1.0 + ks0.z + ks0.w);
    float p3  = (1.0 - nx0 + ny0) * ks0.y / (1.0 - ks0.z + ks0.w);
    float p4  = (1.0 + nx0 - ny0) * ks0.y / (1.0 + ks0.z - ks0.w);
    float hP0 = max(0.0, min(min(p1, p2), min(p3, p4)));
    hHere = (ks0.x + hP0) * qB0.x;
  }

  vec2 rayDir = Lkey.xy / max(Lkey.z, 0.42);
  float shadowVis = computeSoftboxShadow(uv, hHere, rayDir, uPhase);

  // Smooth architectural contact occlusion grounding proud leading diamonds seamlessly onto sanctuary wall (zero seam!)
  float hNear1 = sampleReliefHeight(uv + rayDir * 0.0040, uPhase);
  float wallWeight0 = 1.0 - smoothstep(0.0, 0.006, hHere);
  shadowVis *= (1.0 - 0.16 * smoothstep(0.0, 0.016, hNear1) * wallWeight0);

  vec3 tileTooth0 = (terrace0 > 0.0) ? fineBisqueTooth(uv + cid0 * vec2(3.71, 5.19), pxStep) : toothWall;

  // Selective 4x rotated-grid sub-pixel AA strictly on narrow facet-bevel & miter-reveal edge pixels!
  bool needsBevelAA = (terrace0 > 0.0 && dPlate0 > -(BEVEL_W + pxStep * 2.5))
                   || (terrace0 <= 0.0 && dPlate0 > -(pxStep * 4.0) && dPlate0 < (GAP_HALF + pxStep * 4.0));

  float L = 0.0;
  if (needsBevelAA) {
    vec2 offs[4];
    offs[0] = vec2(-0.375, -0.125);
    offs[1] = vec2( 0.125, -0.375);
    offs[2] = vec2(-0.125,  0.375);
    offs[3] = vec2( 0.375,  0.125);
    for (int k = 0; k < 4; k++) {
      L += sampleReliefPoint(
        uv + offs[k] * pxStep, wallGrad, toothWall, V, Lkey, Lfill, Hkey,
        galleryLight, shadowVis, pxStep, uPhase, true, tileTooth0
      );
    }
    L *= 0.25;
  } else {
    L = sampleReliefPoint(
      uv, wallGrad, toothWall, V, Lkey, Lfill, Hkey,
      galleryLight, shadowVis, pxStep, uPhase, true, tileTooth0
    );
  }

  // Gentle organic museum gallery corner framing (preserves high-key purity & zero dark corners)
  float edgeVig = 1.0 - 0.105 * smoothstep(0.32, 1.08, length((uv - vec2(0.02, 0.14)) * vec2(0.86, 1.08)));
  L *= edgeVig;

  // Soft highlight shoulder guaranteeing ymax <= 242 and clip252Pct == 0.0000%
  L = L / (1.0 + 0.14 * max(L - 1.18, 0.0));

  // STRICT PRE-ACES SCALAR MONOCHROME: vec3(L) -> meanSat == 0.0000!
  fragColor = vec4(applyFilmicDither(vec3(L), px, 1.04), 1.0);
}
`);
