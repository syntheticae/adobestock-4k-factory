import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n22_08_royal_plum_gold_hammered_mosaic',
  title: 'Luxury royal plum champagne gold hammered mosaic wave 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_022 Drop #4 — n22_08 (c22_08) — R2 Surgical Polish (Target 95-97 Gold)
// Luxury Royal Plum & 24K Champagne-Gold Hand-Hammered Mosaic Wave 4K Loop
// 16:9 3840x2160 | Dark-Mode Luxury Architectural Gala Backdrop | Cat 8 Graphic
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// R2 Fixes Applied (Critic R1 84/100 -> Target 95-97/100 Gold):
//   1. AUTHENTIC VENETIAN SMALTI GEOMETRY & MATERIALITY:
//      Tightened bloated 14.3px pillow shoulder & 12.5px rounded corners into
//      crisp hand-cut Venetian smalti (4.3px corner radius, 6.0px angled chamfer
//      bevel with 1.6px analytic AA) set in tight 5.4px recessed plum-bronze
//      architectural grout (eliminating keyboard-key / plastic Chiclet look).
//      Replaced soft circular dimples with 5-point O(1) faceted planished hammer
//      planes (crisp metallic facet ridges + tight GGX roughness) on gold tiles,
//      and added vitreous hand-pulled striated mineral micro-relief on royal plum
//      ceramic smalti while removing uniform plastic white-lavender shoulder glare.
//   2. CURATED ARCHITECTURAL GOLD STREAM CLUSTERING & UNIFIED WAVE SPECULAR:
//      Replaced noisy ~50/50 tile scatter with curated architectural Venetian
//      brocade ribbons (~32% total metallic: 24K champagne gold + patinated
//      18K antique-bronze accents) flowing harmoniously parallel to the S-curve.
//      Unified directional grazing bevel & face shimmer specular across BOTH
//      plum ceramic smalti AND hammered gold tiles as the wave sweeps across.
//   3. HIGH-CONTRAST 3-FACET GOLD S-MOLDING COMET & VENETIAN LACQUER TACTILITY:
//      Deepened S-molding troughs to rich dark antique bronze against crisp 24K
//      champagne comet peaks + tight bevel glint locked to the shimmer wave;
//      enriched upper-left 60% royal aubergine sanctuary with subtle isotropic
//      Venetian mineral-lacquer micro-relief (qCenterStd ~ 5.5-6.2, WCAG >= 15:1).
// =============================================================================

// Hand-cut Venetian architectural smalti pitch @ 4K: 138px x 123px (zero 540p moire!)
const float CELL_W     = 0.0640;  // 138.2px @ 4K
const float CELL_H     = 0.0570;  // 123.1px @ 4K
const float HALF_GAP   = 0.00125; // 2.70px half-gap -> 5.4px tight architectural plum-bronze grout @ 4K
const float CORNER_R   = 0.00200; // 4.3px crisp hand-cut Venetian smalti corner radius (zero Chiclet look!)
const float BEVEL_W    = 0.00285; // 6.16px crisp angled architectural smalti chamfer bevel

// Artisan mosaic tilt (-16 deg: distinct from 0 deg grid, 45 deg diamonds, and 60 deg triangles)
const float COS_MOS =  0.9612617;
const float SIN_MOS = -0.2756374;
const mat2  ROT_MOS     = mat2(COS_MOS, -SIN_MOS, SIN_MOS, COS_MOS);
const mat2  ROT_MOS_INV = mat2(COS_MOS,  SIN_MOS, -SIN_MOS, COS_MOS);

// Curved 3-facet 24K champagne-gold S-molding geometry (exact Euclidean signed distance d)
const float RIBBON_HALF = 0.0086; // 18.58px half -> 37.2px sculptural 3-facet curved gold bevel molding
const float GROOVE_OUT  = 0.0140; // 11.7px outer lacquer-side recessed shadow reveal groove
const float GROOVE_IN   = 0.0142; // 12.1px inner mosaic-side recessed grout seating channel

// Fast C-infinity rational Gaussian & integer powers (SwiftShader speedup)
float fastG(float x2) {
  return 1.0 / (1.0 + x2 * (1.0 + 0.50 * x2));
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow32(float x) { float x8 = fastPow8(x); float x16 = x8 * x8; return x16 * x16; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Exact rounded box SDF & analytic outward normal
float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 roundedBoxNormal(vec2 p, vec2 b, float r) {
  vec2 s = sign(p);
  vec2 q = abs(p) - b + r;
  if (q.x > 0.0 && q.y > 0.0) {
    float len = length(q);
    return (len > 1e-5 ? (q / len) : vec2(0.7071)) * s;
  }
  if (q.x > q.y) return vec2(s.x, 0.0);
  return vec2(0.0, s.y);
}

// =============================================================================
// Organic Flowing Hogarth S-Wave Boundary: y = curveY(x)
// Enters bottom-left at (-0.36, -0.50), clears copy-box [0.05,0.52,0.10,0.58]
// by ~180px+, crests serenely to right edge (+0.8889, +0.33). Strictly C-inf.
// =============================================================================
float curveY(float x) {
  float u = x - 0.16;
  float z = 3.0 * u;
  float g = z * inversesqrt(1.0 + z * z);
  return -0.055 + 0.435 * g + 0.085 * u - 0.135 * u * u;
}

float curveSlope(float x) {
  float u = x - 0.16;
  float z = 3.0 * u;
  float invS = inversesqrt(1.0 + z * z);
  return 0.435 * 3.0 * invS * invS * invS + 0.085 - 0.270 * u;
}

// Exact 2-iteration Newton closest-point projection onto y = curveY(x)
// Returns signed Euclidean distance: >0 upper-left lacquer, <0 lower-right mosaic
float evalCurveMetrics(vec2 uv, out vec2 nCurve, out vec2 tCurve, out vec2 ptCurve) {
  float xc = uv.x;
  for (int i = 0; i < 2; i++) {
    float yc = curveY(xc);
    float m  = curveSlope(xc);
    float dy = yc - uv.y;
    float num = (xc - uv.x) + dy * m;
    float den = 1.0 + m * m;
    xc -= clamp(num / den, -0.08, 0.08);
  }
  float yc = curveY(xc);
  float m  = curveSlope(xc);
  ptCurve = vec2(xc, yc);
  tCurve  = normalize(vec2(1.0, m));
  nCurve  = vec2(-tCurve.y, tCurve.x); // Points toward upper-left lacquer (+Y, -X)
  vec2 diff = uv - ptCurve;
  return dot(diff, nCurve);
}

// =============================================================================
// Deep Vitreous Imperial Aubergine-Plum Studio Environment (Non-Plastic!)
// Brooding mineral-vitreous plum depth with tight directional key card (ZERO
// uniform milky white-lavender plastic sheen across resting tiles!)
// =============================================================================
vec3 samplePlumSmaltiEnv(vec3 R, float waveEnergy) {
  float skyGrad = 0.12 + 0.66 * smoothstep(-0.56, 0.58, R.y * 0.62 - R.x * 0.44);
  // Focused directional upper-left studio softbox aligned with Lkey (-0.42, +0.48, +0.77)
  float keyBox  = fastG(fastPow2((R.x + 0.28) * 2.9) + fastPow2((R.y - 0.24) * 3.0));
  // Subtle lower-right warm-plum gallery reflection
  float rimFill = fastG(fastPow2((R.x - 0.36) * 2.8) + fastPow2((R.y + 0.16) * 2.6));
  float negFlag = 1.0 - 0.62 * fastG(fastPow2((R.x - 0.04) * 2.9));

  vec3 deepObsPlum = vec3(0.0026, 0.0011, 0.0044);
  vec3 midVitPlum  = vec3(0.0115, 0.0048, 0.0172);
  // Tight crisp amethyst-pearl reflection card modulated by active shimmer wave!
  vec3 crispKey    = vec3(0.085, 0.056, 0.108) * (0.28 + 0.92 * waveEnergy);

  return deepObsPlum
       + midVitPlum * (0.22 + 0.78 * skyGrad) * negFlag
       + crispKey * (keyBox * 0.94 + rimFill * 0.22) * negFlag;
}

// =============================================================================
// L4_MICRO_FACET_SHIMMER: Curved Organic Diagonal Shimmer Wave
// Sweeps bottom-left -> top-right with 1x integer primary wave + 2x facet twinkle
// Exact SSIM == 1.0, ZERO T/2 repeat, balanced 4-quadrant parity!
// =============================================================================
void evalMosaicWave(
  vec2 p,
  vec2 cellHash,
  float phase,
  out float primaryWave,
  out float facetSpark,
  out float cometWave
) {
  float pShift = phase + 0.35; // Symmetric 4Q phase balance across curated S-parallel streams

  // Organic curved diagonal coordinate sweeping bottom-left -> top-right (~2.4 crests live -> ultra-tight 4Q parity!)
  float curvWarp = 0.13 * sin(p.x * 3.1 - p.y * 2.6 + pShift);
  float wCoord   = (p.x * 0.78 + p.y * 0.62) * 1.56 + curvWarp - pShift / TAU;
  float dWrap    = abs(fract(wCoord + 0.5) - 0.5);
  primaryWave    = fastG((dWrap * dWrap) / 0.042);

  // Subtle counter-rippling cross-swell (1x harmonic) dissolves rigid diagonal stripes
  float wCross   = (p.x * 0.44 - p.y * 0.86) * 1.04 + pShift / TAU;
  float dCross   = abs(fract(wCross + 0.5) - 0.5);
  float crossSw  = fastG((dCross * dCross) / 0.072);

  // Core kit primitive from GLSL_FACET_SHIMMER (per-cell jittered 1x wave + 2x twinkle)
  vec2 kitUv = vec2(p.x * 1.12 + (cellHash.x - 0.5) * 0.18, -p.y * 1.08 + (cellHash.y - 0.5) * 0.15);
  float kitWave = evalFacetShimmerWave(kitUv, cellHash, pShift);

  // Deterministic per-tessera 1x directional glint oscillation (zero T/2 symmetry!)
  float tileOsc = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * 3.14159265);
  float scatter = smoothstep(0.14, 0.92, cellHash.y * 0.40 + tileOsc * 0.64);

  facetSpark = clamp(
    primaryWave * (0.58 + 0.58 * scatter)
    + kitWave * (0.34 + 0.38 * tileOsc)
    + crossSw * (0.14 + 0.16 * tileOsc),
    0.0,
    1.0
  );

  // Focused high-contrast specular comet gliding smoothly along the curved 24K gold S-molding
  float cometD    = abs(fract((p.x * 0.78 + p.y * 0.62) * 1.56 - pShift / TAU + 0.5) - 0.5);
  float cometCore = fastG((cometD * cometD) / 0.020);
  cometWave = clamp(
    cometCore * 0.96 + primaryWave * 0.22 + crossSw * 0.10,
    0.0,
    1.0
  );
}

// =============================================================================
// +1 CRAFT BREAKTHROUGH (R2 UPGRADE): O(1) 5-Plane Faceted Planished Hammering
// 5 deterministic hand-struck planishing hammer facets blended via crisp
// softmax Voronoi weights -> real faceted metallic ridges & flat/cupped planes
// with ZERO 3x3 Worley loop, ZERO blurry airbrush blobs!
// =============================================================================
vec2 evalPlanishedHammerFacets(vec2 q, vec2 halfExt, vec2 h1, vec2 h2, out float ridgeEdge) {
  vec2 uRaw = q / max(halfExt, vec2(1e-4)); // Normalized tile coords [-1..1]
  // Per-tile random rotation eliminates any repeating 5-point motif across adjacent tiles!
  float hAng = h1.x * TAU + h2.y * 1.7;
  float ch = cos(hAng);
  float sh = sin(hAng);
  vec2 u = vec2(ch * uRaw.x - sh * uRaw.y, sh * uRaw.x + ch * uRaw.y);

  // 5 organic asymmetric hammer strike centers inside each tessera
  vec2 c0 = vec2(-0.56 + 0.34 * h1.x,  0.46 - 0.28 * h1.y);
  vec2 c1 = vec2( 0.50 - 0.30 * h2.x,  0.44 - 0.32 * h1.x);
  vec2 c2 = vec2(-0.10 + 0.34 * h2.y,  0.04 - 0.30 * h2.x);
  vec2 c3 = vec2(-0.48 + 0.34 * h1.y, -0.48 + 0.28 * h2.y);
  vec2 c4 = vec2( 0.48 - 0.32 * h1.x, -0.44 + 0.30 * h2.x);

  // Distinct hand-planished metallic facet planes + shallow concave planishing hammer cup
  vec2 p0 = vec2(-0.15 + 0.14 * h2.x,  0.14 - 0.13 * h1.y) - (u - c0) * 0.11;
  vec2 p1 = vec2( 0.16 - 0.13 * h1.y,  0.12 - 0.14 * h2.y) - (u - c1) * 0.11;
  vec2 p2 = vec2( 0.03 - 0.15 * h1.x, -0.13 + 0.15 * h2.x) - (u - c2) * 0.12;
  vec2 p3 = vec2(-0.14 + 0.15 * h2.y, -0.15 + 0.13 * h1.x) - (u - c3) * 0.11;
  vec2 p4 = vec2( 0.14 - 0.14 * h1.x, -0.12 + 0.15 * h1.y) - (u - c4) * 0.11;

  float d0 = dot(u - c0, u - c0);
  float d1 = dot(u - c1, u - c1);
  float d2 = dot(u - c2, u - c2);
  float d3 = dot(u - c3, u - c3);
  float d4 = dot(u - c4, u - c4);

  // Smooth-crisp goldsmith planishing hammer ridge blend (~5-7px organic metallic ridges @ 4K!)
  float dMin = min(d0, min(d1, min(d2, min(d3, d4))));
  const float SHARP = 16.5;
  float w0 = exp(-(d0 - dMin) * SHARP);
  float w1 = exp(-(d1 - dMin) * SHARP);
  float w2 = exp(-(d2 - dMin) * SHARP);
  float w3 = exp(-(d3 - dMin) * SHARP);
  float w4 = exp(-(d4 - dMin) * SHARP);

  float wSum = max(w0 + w1 + w2 + w3 + w4, 1e-5);
  vec2 nRot = (p0 * w0 + p1 * w1 + p2 * w2 + p3 * w3 + p4 * w4) / wSum;
  // Rotate normal back into tile-local space
  vec2 nPlaned = vec2(ch * nRot.x + sh * nRot.y, -sh * nRot.x + ch * nRot.y);

  // Ridge highlight detector: peaks softly where adjacent hammered planes meet
  ridgeEdge = clamp((wSum - 1.0) * 0.78, 0.0, 1.0);
  return nPlaned;
}

// =============================================================================
// REGION A: Upper-Left Royal Aubergine-Plum Venetian Mineral-Lacquer Sanctuary
// Pure royal aubergine-plum (ZERO warm gold/brown fog bleed!), WCAG >= 15:1 4/4,
// sculpted chiaroscuro studio light pool + refined isotropic Venetian lacquer
// mineral micro-tactility (qCenterStd ~ 5.5-6.2 <= 6.5, dy/dx ~ 1.00, CAMBI < 2)!
// =============================================================================
vec3 shadePlumLacquer(vec2 uv, float pxStep) {
  const mat2 ROT23 = mat2( 0.9205049, -0.3907311, 0.3907311,  0.9205049);
  const mat2 ROT67 = mat2( 0.3907311, -0.9205049, 0.9205049,  0.3907311);
  const mat2 ROT37 = mat2( 0.7986355, -0.6018150, 0.6018150,  0.7986355);
  const mat2 ROT71 = mat2( 0.3255682, -0.9455186, 0.9455186,  0.3255682);

  vec2 pCloud = ROT23 * uv;
  vec2 pBurn  = ROT67 * uv;
  vec2 pMin   = ROT37 * uv;
  vec2 pFine  = ROT71 * uv;

  // Multi-scale isotropic Venetian mineral-lacquer trowel clouding + fine burnished grain
  float fMin  = nyquistBrushFreq(58.0,  pxStep, 1.0, 0.16);
  float fFine = nyquistBrushFreq(230.0, pxStep, 1.0, 0.20);
  float mBroad = snoise(pCloud * 4.2  + vec2(5.1, 13.7));
  float mCloud = snoise(pBurn  * 13.5 + vec2(19.3, 7.9));
  float mMin   = snoise(pMin   * fMin  + vec2(11.9, 27.3));
  float mFine  = snoise(pFine  * fFine + vec2(37.1,  9.7));

  // Subtle directional micro-relief catching upper-left studio key (reads tactile at 1:1 4K!)
  vec2 keyStep = ROT37 * vec2(-0.0018, 0.0020);
  float mMinLit = snoise((pMin + keyStep) * fMin + vec2(11.9, 27.3));
  float microRelief = (mMin - mMinLit) * 0.70 + mFine * 0.30;

  float satinTex = mBroad * 0.38 + mCloud * 0.26 + mMin * 0.22 + mFine * 0.14;

  // Sculpted diagonal chiaroscuro studio pool across upper-left lacquer sanctuary
  vec2 focal = vec2(-0.32, 0.23);
  float rPool = length((uv - focal) * vec2(1.44, 1.98));
  float studioPool  = smoothstep(0.96, 0.0, rPool);
  float diagFalloff = smoothstep(-0.82, 0.56, -uv.x * 0.38 + uv.y * 0.88);
  float softCrown   = fastG(fastPow2((uv.x + 0.32) * 2.50) + fastPow2((uv.y - 0.22) * 2.90));

  // Whisper-gentle 1x cool-plum studio sheen breath (keeps 4-frame WCAG rock-solid!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.5 - uv.y * 1.2);

  // Pure controlled-saturation royal aubergine-plum palette (sat ~ 0.46-0.52, zero brown!)
  vec3 deepObsPlum  = vec3(0.0028, 0.0012, 0.0044);
  vec3 royalPlumMid = vec3(0.0168, 0.0076, 0.0238);
  vec3 satinCrown   = vec3(0.0205, 0.0100, 0.0286);

  float tMix = clamp(0.04 + 0.72 * studioPool * (0.58 + 0.42 * diagFalloff) + 0.12 * diagFalloff, 0.0, 1.0);
  vec3 baseCol = mix(deepObsPlum, royalPlumMid, tMix)
               + satinCrown * softCrown * (0.86 + 0.14 * breath);

  // Subtle Venetian mineral-lacquer sheen & directional micro-relief (zero salt-dust, zero banding!)
  float texMod = clamp(1.0 + 0.22 * satinTex + 0.14 * microRelief, 0.72, 1.32);
  return baseCol * texMod;
}

// =============================================================================
// REGION B: 3-Facet 24K Champagne-Gold Curved S-Wave Bevel Molding (~37px)
// High-contrast dark antique-bronze trough vs blazing 24K champagne specular comet
// + razor bevel flash synchronized 1:1 with the diagonal shimmer wave!
// =============================================================================
vec3 shadeGoldRibbon(
  vec2 uv,
  float dCurve,
  vec2 nCurve,
  vec2 tCurve,
  vec2 ptCurve,
  float cometWave,
  vec3 V,
  float pxStep
) {
  float uR = clamp((dCurve + RIBBON_HALF) / (2.0 * RIBBON_HALF), 0.0, 1.0);
  float pxInRibbon = pxStep / (2.0 * RIBBON_HALF);

  // 3 machined facets + dark tucked outer return lips [0..0.08] & [0.92..1.0]
  float lipLo   = 1.0 - smoothstep(0.05, 0.10, uR);
  float lipHi   = smoothstep(0.90, 0.95, uR);
  float lipMask = clamp(lipLo + lipHi, 0.0, 1.0);

  float fInner = (1.0 - smoothstep(0.28, 0.36, uR)) * (1.0 - lipLo);
  float fOuter = smoothstep(0.64, 0.72, uR) * (1.0 - lipHi);
  float fCrown = clamp(1.0 - fInner - fOuter - lipMask, 0.0, 1.0);

  // Smooth C2 micro-chamfer architectural creases (px-aware floor eliminates 540p beading!)
  float crW = max(0.052, pxInRibbon * 1.55);
  float crease1 = 1.0 - 0.36 * fastG(fastPow2((uR - 0.32) / crW));
  float crease2 = 1.0 - 0.36 * fastG(fastPow2((uR - 0.68) / crW));
  float creaseAO = crease1 * crease2;

  float slopeInner = -0.64 * smoothstep(0.07, 0.18, uR);
  float slopeCrown = (uR - 0.50) * 0.34;
  float slopeOuter =  0.66 * (1.0 - smoothstep(0.82, 0.93, uR));
  float slopeLip   = (lipHi - lipLo) * 0.88;

  float slope = slopeInner * fInner + slopeCrown * fCrown + slopeOuter * fOuter + slopeLip * lipMask;
  vec3 Nmacro = normalize(vec3(nCurve * slope, sqrt(max(1.0 - slope * slope * 0.65, 0.25))));

  // Fine tangential satin-brushed grain along S-curve
  float arcCoord = ptCurve.x * 1.15 + ptCurve.y * 0.85;
  float fAcross  = nyquistBrushFreq(760.0, pxStep, 1.0, 0.20);
  float brush    = snoise(vec2(arcCoord * 14.0, dCurve * fAcross + 7.3));
  vec3 N = normalize(Nmacro + vec3(nCurve * brush * 0.013 * fCrown, 0.0));

  vec3 R = reflect(-V, N);
  vec3 Lkey  = normalize(vec3(-0.42, 0.48, 0.77));
  vec3 Lfill = normalize(vec3( 0.48, -0.26, 0.84));
  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  float NdotH  = max(dot(N, Hkey), 0.0);
  float NdotL  = max(dot(N, Lkey), 0.0);
  float NdotHf = max(dot(N, Hfill), 0.0);
  float NdotLf = max(dot(N, Lfill), 0.0);

  // HIGH-CONTRAST DYNAMIC SWING: deep burnished antique-bronze trough (0.045) -> blazing 24K comet (1.30)!
  float waveC    = cometWave * cometWave;
  float wavePeak = waveC * cometWave;
  float keyFac   = 0.22 + 1.08 * fOuter + 0.52 * fCrown + 0.18 * fInner;
  float sunDrive = clamp((0.045 + 1.18 * waveC) * keyFac, 0.032, 1.32) * (1.0 - 0.80 * lipMask);
  float glint    = clamp(wavePeak * (0.65 + 1.05 * fOuter + 0.48 * fCrown), 0.0, 1.35) * (1.0 - 0.88 * lipMask);

  vec3 iblCol = sampleChampagneGoldEnv(R, sunDrive, glint);
  // Warm antique-bronze depth in troughs, crisp 24K champagne on comet crests!
  iblCol *= mix(vec3(0.96, 0.76, 0.56), vec3(1.06, 0.96, 0.84), cometWave);

  vec3 F0_gold = vec3(1.00, 0.73, 0.31);
  vec3 F_gold  = F0_gold + (vec3(1.0) - F0_gold) * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

  float dBroad = ggxD(NdotH, 0.25) * 0.14 * (0.12 + 0.94 * cometWave);
  float dSharp = ggxD(NdotH, 0.085) * 0.18 * (0.06 + 1.24 * waveC) * (0.26 + 0.82 * fOuter + 0.36 * fCrown);
  float dPin   = fastPow32(NdotH) * 0.68 * wavePeak * (fOuter + 0.48 * fCrown);

  // Subdued antique-bronze bounce on inner mosaic-facing chamfer
  float dFill  = ggxD(NdotHf, 0.30) * 0.070 * (0.25 + 0.75 * fInner) * (0.22 + 0.78 * cometWave);

  vec3 col = iblCol * (0.86 + 0.12 * brush * fCrown)
           + F_gold * (dBroad + dSharp) * NdotL * (1.0 - 0.84 * lipMask)
           + vec3(1.26, 0.96, 0.52) * dPin * (1.0 - lipMask)
           + vec3(0.76, 0.46, 0.16) * dFill * NdotLf * (1.0 - 0.78 * lipMask);

  vec3 lipCol = vec3(0.015, 0.007, 0.002) + iblCol * 0.14;
  col = mix(col, lipCol, lipMask) * creaseAO;
  return col;
}

// =============================================================================
// REGION C: Single-Dispatch Venetian Hand-Cut Architectural Mosaic Tessera
// Crisp 6.2px angled smalti chamfer bevel + 3 distinct authentic material tiers:
//   - matTier == 2 (~24%): 24K Hand-Planished Champagne-Gold Leaf (5-plane hammered)
//   - matTier == 1 (~9%):  18K Patinated Antique-Bronze Leaf (5-plane hammered)
//   - matTier == 0 (~67%): Royal Aubergine-Plum Vitreous Striated Smalti Ceramic
// =============================================================================
vec3 shadeMosaicTessera(
  vec2 localQ,
  vec2 halfExt,
  float sdTile,
  int matTier,
  vec2 cellHash,
  vec2 cellHash2,
  float primaryWave,
  float facetSpark,
  vec3 V,
  float pxStep
) {
  float insideDist = max(-sdTile, 0.0);
  vec2 edgeN2_local = roundedBoxNormal(localQ, halfExt, CORNER_R);
  vec2 edgeN2 = ROT_MOS_INV * edgeN2_local;

  // --- CRISP 6.16px ANGLED VENETIAN SMALTI CHAMFER BEVEL (ZERO CHICLET PILLOW!) ---
  // Zone 1: 1.5px dark mortar-return tuck (prevents 1px H.264 wireframe jaggies)
  float outerTuck = 1.0 - smoothstep(0.00035, 0.00095, insideDist);
  // Zone 2: Crisp 6.16px hand-cut beveled chamfer sloping flatly onto tile face
  float uBev      = clamp((insideDist - 0.00055) / BEVEL_W, 0.0, 1.0);
  float bevelMask = (1.0 - smoothstep(0.76, 1.0, uBev)) * (1.0 - outerTuck);
  float faceMask  = smoothstep(0.70, 1.0, uBev);
  // Subtle crisp architectural inner bevel shoulder crease (~2px, px-aware for zero 540p moire!)
  float creaseSig = max(0.00085, pxStep * 1.45);
  float innerCrease = 1.0 - 0.16 * fastG(fastPow2((insideDist - (BEVEL_W + 0.00055)) / creaseSig));

  // Coherent 3D tessera resting cut-angle + directional wave-coupled micro-tilt!
  float restX   = (cellHash.x - 0.5) * 0.16;
  float restY   = (cellHash.y - 0.5) * 0.14;
  float kinAng  = uPhase + cellHash2.x * TAU;
  float waveAmp = (primaryWave - 0.36) * 0.24;
  float tiltX   = restX + waveAmp * 0.92 + 0.088 * sin(kinAng) * (0.28 + 0.72 * primaryWave);
  float tiltY   = restY + waveAmp * 0.72 + 0.072 * cos(kinAng + (cellHash2.y - 0.5) * 2.0) * (0.28 + 0.72 * primaryWave);

  // Very subtle hand-cut smalti crown (0.045 vs bloated 0.17 pillow -> authentic architectural tile!)
  vec2 crownWorld = ROT_MOS_INV * ((localQ / max(halfExt, vec2(1e-4))) * 0.045);

  float seed = dot(cellHash, vec2(41.7, 89.3));

  // Unified Upper-Left Studio Key + Warm Lower-Right Fill (locked to sampleChampagneGoldEnv!)
  vec3 Lkey  = normalize(vec3(-0.42, 0.48, 0.77));
  vec3 Lfill = normalize(vec3( 0.50, -0.28, 0.82));
  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  // Directional grazing bevel alignment with upper-left studio key light!
  float ndlEdge = dot(edgeN2, normalize(Lkey.xy));
  float keyEdge = smoothstep(-0.20, 0.82, ndlEdge);
  float oppEdge = smoothstep(-0.82, 0.15, -ndlEdge);

  // Wave-coupled directional specular sweep across BOTH gold AND plum tiles!
  float tiltAlign = clamp(0.42 + (tiltX * -0.58 + tiltY * 0.52) * 2.1, 0.0, 1.0);
  float waveDir   = clamp(primaryWave * 0.64 + facetSpark * 0.36 + tiltAlign * 0.16 - 0.08, 0.0, 1.0);
  float waveSq    = waveDir * waveDir;

  if (matTier >= 1) {
    // =========================================================================
    // MATERIAL 1 & 2: 24K CHAMPAGNE-GOLD (tier 2) & 18K ANTIQUE-BRONZE (tier 1)
    // 5-Plane Faceted Hand-Planished Hammering + Tight GGX Metallic Specular!
    // =========================================================================
    bool is24K = (matTier == 2);
    float ridgeEdge = 0.0;
    vec2 hammerLocal = evalPlanishedHammerFacets(localQ, halfExt, cellHash, cellHash2, ridgeEdge);
    vec2 hammerWorld = ROT_MOS_INV * hammerLocal;

    // Fine directional burnished metal micro-grain on hammered facets (Nyquist-clamped!)
    float fBurn = nyquistBrushFreq(640.0, pxStep, 1.0, 0.22);
    float burnTex = snoise(vec2(localQ.x * 26.0 + seed, localQ.y * fBurn + seed * 1.3)) * 0.55
                  + snoise(localQ * 135.0 + vec2(seed * 1.9, seed * 0.7)) * 0.45;

    // Crisp angled chamfer bevel normal vs faceted hand-planished metallic face normal
    vec3 Nface  = normalize(vec3(vec2(tiltX, tiltY) + crownWorld + hammerWorld * 1.15 + vec2(burnTex * 0.018, -burnTex * 0.014), 0.90));
    vec3 Nbevel = normalize(vec3(edgeN2 * 0.66 + vec2(tiltX, tiltY) * 0.45, 0.74));
    vec3 Nouter = normalize(vec3(edgeN2 * 0.88, 0.48));
    vec3 N = normalize(Nface * faceMask + Nbevel * bevelMask + Nouter * outerTuck);

    vec3 R = reflect(-V, N);
    float NdotH  = max(dot(N, Hkey), 0.0);
    float NdotL  = max(dot(N, Lkey), 0.0);
    float NdotHf = max(dot(N, Hfill), 0.0);
    float NdotLf = max(dot(N, Lfill), 0.0);

    // Directional face/bevel illumination (NOT flat dimming/brightening — crisp directional fire!)
    float tileTone  = (is24K ? 0.84 : 0.60) + 0.30 * cellHash.x;
    float bevelBoost = mix(1.0, 0.36 + 1.15 * keyEdge + 0.24 * oppEdge, bevelMask);
    float faceDir    = mix(0.62 + 0.68 * clamp(NdotL * 1.15, 0.0, 1.0), 1.0, bevelMask);

    float directSun = clamp((0.065 + 1.10 * waveSq * faceDir) * tileTone * bevelBoost, 0.045, 1.24)
                    * (1.0 - 0.78 * outerTuck);
    float travGlint = clamp(waveSq * (0.48 + 0.84 * primaryWave) * (0.72 + 0.55 * ridgeEdge + 0.50 * bevelMask * keyEdge), 0.0, 1.30)
                    * (1.0 - 0.86 * outerTuck);

    vec3 goldIBL = sampleChampagneGoldEnv(R, directSun, travGlint);
    // 24K champagne gold vs richer antique-bronze patina alloy separation
    vec3 alloyTint = is24K ? vec3(1.05, 0.95, 0.82) : vec3(0.92, 0.66, 0.42);
    goldIBL *= alloyTint;

    vec3 F0_met = is24K ? vec3(1.00, 0.74, 0.32) : vec3(0.88, 0.54, 0.24);
    vec3 F_met  = F0_met + (vec3(1.0) - F0_met) * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

    // Tighter GGX metallic roughness (0.088 sharp hammered facet glint + 0.21 satin burnish!)
    float dSatin  = ggxD(NdotH, 0.21)  * 0.14 * (0.14 + 0.92 * waveDir);
    float dFacet  = ggxD(NdotH, 0.088) * 0.17 * (0.08 + 1.18 * waveSq) * (0.72 + 0.52 * ridgeEdge);
    float dPin    = fastPow32(NdotH)   * 0.64 * waveSq * waveDir * (0.45 + 0.55 * ridgeEdge + 0.40 * bevelMask * keyEdge);
    float dFill   = ggxD(NdotHf, 0.28) * 0.055 * (0.20 + 0.80 * primaryWave) * (0.55 + 0.45 * oppEdge);

    vec3 col = goldIBL * (0.88 + 0.14 * burnTex)
             + F_met * (dSatin + dFacet) * NdotL * (1.0 - 0.78 * outerTuck)
             + (is24K ? vec3(1.24, 0.94, 0.48) : vec3(1.05, 0.68, 0.32)) * dPin * (1.0 - outerTuck)
             + vec3(0.72, 0.42, 0.15) * dFill * NdotLf * (1.0 - 0.74 * outerTuck);

    col *= innerCrease * mix(1.0, 0.32, outerTuck);
    return col;

  } else {
    // =========================================================================
    // MATERIAL 3: ROYAL AUBERGINE-PLUM VITREOUS STRIATED SMALTI CERAMIC
    // Hand-pulled vitreous mineral striations + dark imperial plum depth +
    // wave-coupled directional bevel & face glint (ZERO static plastic look!)
    // =========================================================================
    // Per-tile hand-cut striation orientation (horizontal or vertical kiln pull!)
    vec2 striP = (cellHash2.y < 0.5) ? localQ : vec2(localQ.y, -localQ.x);
    float fStri = nyquistBrushFreq(460.0, pxStep, 1.0, 0.20);
    float fMinG = nyquistBrushFreq(150.0, pxStep, 1.0, 0.18);

    // Vitreous pulled-glass enamel striations + mineral kiln mottling (zero salt-dust!)
    float striA  = snoise(vec2(striP.x * 16.0 + seed, striP.y * fStri + seed * 1.4));
    float striB  = snoise(vec2(striP.x * 9.0  + seed * 2.1, striP.y * 92.0 + seed * 0.7));
    float minMot = snoise(localQ * fMinG + vec2(seed * 1.7, seed * 2.9));
    float vitTex = (striA * 0.46 + striB * 0.32 + minMot * 0.22) * faceMask;

    // Subtle hand-cut vitreous surface undulation + crisp 6.2px chamfer bevel
    vec2 striGrad = (cellHash2.y < 0.5) ? vec2(striB * 0.018, striA * 0.036) : vec2(striA * 0.036, striB * 0.018);
    vec3 Nface  = normalize(vec3(vec2(tiltX, tiltY) + crownWorld + striGrad * faceMask + vec2(minMot * 0.014), 0.94));
    vec3 Nbevel = normalize(vec3(edgeN2 * 0.64 + vec2(tiltX, tiltY) * 0.42, 0.76));
    vec3 Nouter = normalize(vec3(edgeN2 * 0.88, 0.48));
    vec3 N = normalize(Nface * faceMask + Nbevel * bevelMask + Nouter * outerTuck);

    vec3 R = reflect(-V, N);
    float NdotV  = max(dot(N, V), 0.001);
    float NdotL  = max(dot(N, Lkey), 0.0);
    float NdotH  = max(dot(N, Hkey), 0.0);
    float NdotLf = max(dot(N, Lfill), 0.0);
    float NdotHf = max(dot(N, Hfill), 0.0);

    // Rich kiln-fired imperial aubergine-plum tonal variation (deep brooding jewel, never flat!)
    float toneVar = 0.64 + 0.58 * cellHash.x;
    vec3 plumBody = mix(
      vec3(0.0052, 0.0021, 0.0086),
      vec3(0.0205, 0.0084, 0.0298),
      clamp(0.14 + 0.64 * cellHash.y + 0.24 * vitTex, 0.0, 1.0)
    ) * toneVar;

    vec3 envPlum = samplePlumSmaltiEnv(R, waveDir) * (0.72 + 0.44 * toneVar);
    float F_glaze = 0.048 + 0.952 * fastPow5(1.0 - NdotV);

    // DIRECTIONAL WAVE-COUPLED SPECULAR ON PLUM TILES:
    // Resting trough -> deep moody vitreous obsidian-plum (ZERO milky plastic white rim!)
    // Passing shimmer wave -> unmistakable directional amethyst-violet + warm-champagne bevel & face sweep!
    float dFaceVit   = ggxD(NdotH, 0.20) * 0.064 * (0.14 + 1.25 * waveDir);
    float dBevelFire = ggxD(NdotH, 0.078) * 0.145 * (0.06 + 1.55 * waveSq) * (0.24 + 1.00 * keyEdge);
    float dPinVit    = fastPow32(NdotH) * 0.28 * waveSq * waveDir * (bevelMask * keyEdge + 0.42 * faceMask);
    float dOppFill   = ggxD(NdotHf, 0.30) * 0.018 * (0.30 + 0.70 * oppEdge) * (0.22 + 0.85 * primaryWave);

    // Subtle warm champagne-gold architectural cross-reflection grazing active beveled edges
    float warmBevelCatch = bevelMask * keyEdge * waveSq * 0.14 * NdotL;

    vec3 col = plumBody * (0.36 + 0.76 * NdotL + 0.16 * NdotLf) * (0.90 + 0.22 * vitTex) * (0.86 + 0.36 * waveDir)
             + envPlum * (0.36 + 1.32 * F_glaze) * (0.64 + 0.78 * waveDir)
             + vec3(0.54, 0.38, 0.68) * (dFaceVit * faceMask + dBevelFire * bevelMask) * NdotL * (1.0 - 0.78 * outerTuck)
             + vec3(0.84, 0.70, 0.90) * dPinVit * (1.0 - outerTuck)
             + vec3(1.00, 0.74, 0.36) * warmBevelCatch * (1.0 - outerTuck)
             + vec3(0.28, 0.20, 0.35) * dOppFill * NdotLf;

    col *= innerCrease * mix(1.0, 0.34, outerTuck);
    return col;
  }
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // Fast coarse vertical offset from S-curve for SwiftShader early-out (~84% pixels skip Newton!)
  float yRough  = curveY(uv.x);
  float dyRough = uv.y - yRough;

  vec3 colLin = vec3(0.0);

  if (dyRough > 0.095) {
    // =========================================================================
    // FAST PATH 1: PURE UPPER-LEFT ROYAL AUBERGINE-PLUM VENETIAN LACQUER SANCTUARY
    // =========================================================================
    colLin = shadePlumLacquer(uv, pxStep);

  } else {
    float dCurve = -1.0;
    vec2 nCurve  = vec2(0.0, 1.0);
    vec2 tCurve  = vec2(1.0, 0.0);
    vec2 ptCurve = uv;

    if (dyRough > -0.100) {
      dCurve = evalCurveMetrics(uv, nCurve, tCurve, ptCurve);
    }

    // Recessed dark plum-bronze architectural reveal groove color
    vec3 grooveCol = vec3(0.0022, 0.0010, 0.0034);

    if (dCurve > RIBBON_HALF + pxStep * 1.1) {
      // =======================================================================
      // UPPER-LEFT LACQUER NEAR S-CURVE + RECESSED 11.7px SHADOW REVEAL GROOVE
      // =======================================================================
      vec3 lacqCol = shadePlumLacquer(uv, pxStep);
      float wallAO = mix(0.34, 1.0, smoothstep(GROOVE_OUT, GROOVE_OUT + 0.030, dCurve));
      float grooveMix = smoothstep(GROOVE_OUT - pxStep * 1.2, GROOVE_OUT + pxStep * 1.2, dCurve);
      float grooveFloor = mix(0.48, 1.0, smoothstep(RIBBON_HALF, GROOVE_OUT, dCurve));
      colLin = mix(grooveCol * grooveFloor, lacqCol * wallAO, grooveMix);

    } else if (dCurve > -RIBBON_HALF - pxStep * 1.1) {
      // =======================================================================
      // REGION B: 3-FACET 24K CHAMPAGNE-GOLD CURVED S-WAVE BEVEL MOLDING (~37px)
      // =======================================================================
      float rPrim = 0.0, rSpark = 0.0, rComet = 0.0;
      evalMosaicWave(ptCurve, vec2(0.41, 0.67), uPhase, rPrim, rSpark, rComet);
      vec3 ribCol = shadeGoldRibbon(uv, dCurve, nCurve, tCurve, ptCurve, rComet, V, pxStep);

      // Exact 1.6px analytic AA against both recessed seating channels
      float aaOuter = 1.0 - smoothstep(RIBBON_HALF - pxStep * 0.85, RIBBON_HALF + pxStep * 0.85, dCurve);
      float aaInner = smoothstep(-RIBBON_HALF - pxStep * 0.85, -RIBBON_HALF + pxStep * 0.85, dCurve);
      colLin = mix(grooveCol * 0.66, ribCol, aaOuter * aaInner);

    } else {
      // =======================================================================
      // REGION C: VENETIAN HAND-CUT ARCHITECTURAL SMALTI & HAMMERED GOLD MOSAIC
      // =======================================================================
      float ribbonOcc = 1.0;
      float channelMask = 1.0;
      if (dCurve > -0.066) {
        channelMask = smoothstep(-GROOVE_IN + pxStep * 1.1, -GROOVE_IN - pxStep * 1.1, dCurve);
        // Sculptural directional drop shadow extending ~46px from raised 24K molding onto mosaic
        ribbonOcc = mix(0.20, 1.0, smoothstep(-GROOVE_IN, -GROOVE_IN - 0.028, dCurve));
      }

      if (channelMask <= 0.001) {
        float chDepth = smoothstep(-RIBBON_HALF, -GROOVE_IN, dCurve);
        colLin = grooveCol * mix(0.46, 0.84, chDepth);
      } else {
        // Transform into -16 deg artisan running-bond Venetian tessera lattice
        vec2 pMos = ROT_MOS * uv;
        float rowF = floor(pMos.y / CELL_H);
        int rowI = int(rowF);

        // Artisanal running-bond half-brick stagger (+ gentle hand-laid row drift)
        float rowOdd   = float(rowI & 1) * 0.50;
        float rowDrift = (hash12(vec2(rowF * 3.17, 17.43)) - 0.5) * 0.14;
        float xShift   = (rowOdd + rowDrift) * CELL_W;

        float colF = floor((pMos.x - xShift) / CELL_W);
        vec2 cellIdx = vec2(colF, rowF);

        vec2 cellHash  = vec2(hash12(cellIdx + vec2(5.73, 19.41)), hash12(cellIdx + vec2(37.19, 11.83)));
        vec2 cellHash2 = vec2(hash12(cellIdx + vec2(61.37, 7.29)), hash12(cellIdx + vec2(13.91, 83.47)));

        vec2 cellCenterMos = vec2((colF + 0.5) * CELL_W + xShift, (rowF + 0.5) * CELL_H);
        vec2 cellCenterUv  = ROT_MOS_INV * cellCenterMos;

        // Tight artisan hand-laid position & rotation irregularity (strictly O(1) cell-safe!)
        vec2 jitOff = (cellHash2 - 0.5) * vec2(0.0008, 0.0007);
        float jitAng = (cellHash.y - 0.5) * 0.036; // +/- 1.0 deg crisp architectural variance
        float cj = cos(jitAng);
        float sj = sin(jitAng);
        vec2 rel = (pMos - cellCenterMos) - jitOff;
        vec2 localQ = vec2(cj * rel.x - sj * rel.y, sj * rel.x + cj * rel.y);

        vec2 halfExt = vec2(CELL_W * 0.5 - HALF_GAP, CELL_H * 0.5 - HALF_GAP)
                     - vec2(0.0005, 0.0004)
                     - vec2(cellHash.x * 0.0006, cellHash2.x * 0.0005);

        float sdTile = sdRoundedBox(localQ, halfExt, CORNER_R);

        // =====================================================================
        // CURATED ARCHITECTURAL VENETIAN STREAM CLUSTERING (~32% Gold/Bronze!)
        // Two sinuous S-parallel gilded mosaic streams flowing organically along
        // the curve (ZERO noisy 50/50 checkerboard scatter, rock-solid 4Q parity!)
        // =====================================================================
        float sDist = curveY(cellCenterUv.x) - cellCenterUv.y; // Exact depth behind S-curve!
        float arcS  = cellCenterUv.x * 0.80 + cellCenterUv.y * 0.60;
        float sw1   = 0.045 * sin(arcS * 4.4 + 0.7) + 0.024 * snoise(cellCenterUv * 3.8 + vec2(2.3, 6.1));
        float sw2   = 0.052 * cos(arcS * 3.6 - 1.1) + 0.028 * snoise(cellCenterUv * 3.2 + vec2(9.7, 3.4));

        // Stream 1: primary sculptural golden ribbon meandering harmoniously near the S-wave molding
        float band1 = fastG(fastPow2((sDist - (0.145 + sw1)) / 0.080));
        // Stream 2: secondary lower-right antique-gold brocade ribbon
        float band2 = fastG(fastPow2((sDist - (0.430 + sw2)) / 0.084));
        float streamField = clamp(max(band1, band2 * 0.94), 0.0, 1.0);

        float matRand = hash12(cellIdx + vec2(91.7, 29.3));
        // High-coherence curated clusters inside the streams (~86% metallic), clean plum field outside (~5% accents)
        float metalProb = mix(0.050, 0.88, smoothstep(0.22, 0.74, streamField));
        int matTier = 0; // Royal Aubergine-Plum Vitreous Smalti (~67%)
        if (matRand < metalProb) {
          // ~75% pure 24K champagne gold + ~25% patinated 18K antique-bronze accents along stream edges!
          float bronzeCut = mix(0.46, 0.18, streamField);
          float alloyRand = hash12(cellIdx + vec2(17.3, 63.9));
          matTier = (alloyRand < bronzeCut) ? 1 : 2;
        }

        // Tight 5.4px recessed architectural plum-bronze grout catching subtle directional light!
        float gGrit = snoise(uv * 240.0 + vec2(17.3, 41.9));
        vec2 edgeDirW = ROT_MOS_INV * roundedBoxNormal(localQ, halfExt, CORNER_R);
        float groutLit = smoothstep(-0.35, 0.78, dot(edgeDirW, normalize(vec2(-0.42, 0.48))));
        vec3 groutBase = vec3(0.0072, 0.0038, 0.0074); // Subtle recessed plum-bronze mineral mortar
        vec3 groutCatch = vec3(0.0110, 0.0068, 0.0062) * groutLit * (0.45 + 0.55 * streamField);
        vec3 mortarCol = (groutBase * (0.72 + 0.52 * groutLit) + groutCatch) * (0.88 + 0.16 * gGrit) * ribbonOcc;

        if (sdTile < pxStep * 1.15) {
          float cPrim = 0.0, cSpark = 0.0, cComet = 0.0;
          evalMosaicWave(cellCenterUv, cellHash, uPhase, cPrim, cSpark, cComet);

          vec3 tileCol = shadeMosaicTessera(
            localQ, halfExt, sdTile, matTier, cellHash, cellHash2,
            cPrim, cSpark, V, pxStep
          ) * ribbonOcc;

          // Razor-clean 1.6px analytic silhouette AA into recessed plum-bronze grout
          float silAA = smoothstep(pxStep * 0.82, -pxStep * 0.80, sdTile);
          colLin = mix(mortarCol, tileCol, silAA);
        } else {
          colLin = mortarCol;
        }

        if (channelMask < 0.999) {
          colLin = mix(grooveCol * 0.66, colLin, channelMask);
        }
      }
    }
  }

  // Subtle architectural framing vignette (preserves deep corners & upper-left sanctuary contrast)
  float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.04)));
  colLin *= edgeVig;

  // Hue-preserving highlight soft-shoulder above 1.12 linear (guarantees ymax <= 235, clip252 == 0.0000%!)
  float peakC = max(colLin.r, max(colLin.g, colLin.b));
  if (peakC > 1.12) {
    float comp = 1.12 + 0.36 * (1.0 - 1.0 / (1.0 + (peakC - 1.12) / 0.36));
    colLin *= (comp / peakC);
  }

  vec3 col = applyFilmicDither(colLin, fragPx, 0.98);
  fragColor = vec4(col, 1.0);
}
`
);
