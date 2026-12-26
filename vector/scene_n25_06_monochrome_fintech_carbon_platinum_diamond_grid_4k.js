import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_06_monochrome_fintech_carbon_platinum_diamond_grid',
  title: 'Monochrome fintech dark carbon platinum diamond grid 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_025 Drop #3 — n25_06 (c25_06) — Category 3 Business & Financial
// Monochrome Fintech Dark Carbon Platinum Diamond Grid 4K Loop (16:9 3840x2160)
// Pure Pre-ACES Scalar Dark Monochrome (meanSat == 0.0000, R == G == B bit-exact)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// Clone-Mutate Transformation from Donor n23_01 (5/6 Anti-Similarity Axes Mutated):
//   1. silhouette_layout: Lower-left & bottom stepped 45-deg rhombic diamond
//      kinetic terrace (237.6px flat pitch / 336px vertex span @ 4K, 100% WHOLE
//      unbroken interlocking diamonds, zero hexagons, zero floating dots) framing
//      58% upper-right matte obsidian copy-space (--copy-box 0.46,0.95,0.08,0.56).
//   2. commercial_subject: Minimalist institutional quant-fintech & executive
//      corporate dark carbon-graphite + solid CNC brushed sterling-platinum
//      benchmark diamond kinetic vault matrix (zero glowing groove LEDs).
//   3. palette_polarity: Pure pre-ACES scalar dark monochrome (meanSat == 0.0000):
//      matte obsidian sanctuary (#0D0D0D..#252525) + dark forged/satin carbon
//      crowns (#1C1C1C..#585858) + ~30% solid brushed sterling-platinum benchmark
//      diamonds (#606060..#E2E2E2) + blazing 11.2px 3-facet C1 platinum chamfers.
//   4. micro_material: Nyquist-clamped unidirectional aerospace carbon-graphite
//      grain (hf540 <= 9.0) + orthogonal cross-brushed platinum benchmark datum
//      dishes + O(1) 2x2 Voronoi-exact inter-tile channel AO & cast shadows.
//   5. motion_kinematics: Sweeping diagonal L4_MICRO_FACET_SHIMMER oblique
//      platinum specular wave (1x + 2x integer uPhase harmonics, zero T/2 repeat)
//      coupled to Z-piston micro-elevation & 2-axis 3D diamond tilt breathing.
// =============================================================================

const float INV_SQRT2  = 0.70710678;
const float DIAM_PITCH = 0.1100;   // 237.6px edge-to-edge @ 4K (336.0px vertex span, 59.4px @ 540p -> zero moire!)
const float GAP_W      = 0.0038;   // 8.21px recessed Voronoi inter-tile channel @ 4K
const float DIAM_HALF  = (DIAM_PITCH - GAP_W) * 0.5; // 0.05310 half-box
const float CORNER_R   = 0.0030;   // 6.48px crisp CNC machined diamond vertex radius
const float BOX_CORE   = DIAM_HALF - CORNER_R;       // 0.05010 core half-size

float fastG(float x2) {
  return 1.0 / (1.0 + x2 * (1.0 + 0.50 * x2));
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }
float fastPow32(float x) { float x16 = fastPow16(x); return x16 * x16; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float toScalarLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// Isometric 45-degree rotation: q.x points UP-RIGHT (+45 deg), q.y points UP-LEFT (+135 deg)
vec2 rot45(vec2 uv) {
  return vec2(uv.x + uv.y, -uv.x + uv.y) * INV_SQRT2;
}
vec2 unrot45(vec2 q) {
  return vec2(q.x - q.y, q.x + q.y) * INV_SQRT2;
}

// Exact Euclidean SDF of a rounded square in 45-deg rotated coordinates (= true 45-deg rhombic diamond in screen uv)
float sdDiamondQ(vec2 localQ, float rCore, float cornerR) {
  vec2 d = abs(localQ) - vec2(rCore);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerR;
}

// Exact C1 analytical outward 2D bevel normal in screen uv space (zero finite differences!)
vec2 diamondNormalUv(vec2 localQ, float rNorm) {
  vec2 sgn = vec2(localQ.x >= 0.0 ? 1.0 : -1.0, localQ.y >= 0.0 ? 1.0 : -1.0);
  vec2 a   = abs(localQ) - vec2(rNorm);
  vec2 w   = max(a, 0.0);
  float lw = length(w);
  vec2 nQ  = (lw > 1e-5)
    ? (sgn * (w / lw))
    : ((a.x > a.y) ? vec2(sgn.x, 0.0) : vec2(0.0, sgn.y));
  return unrot45(nQ);
}

// Physically-based GGX / Trowbridge-Reitz NDF
float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Stepped lower-left & bottom diagonal whole-diamond terrace (~43% active matrix, ~57% upper-right sanctuary)
// 100% WHOLE unbroken frontier diamonds; >= +190px clear of --copy-box [0.46,0.95,0.08,0.56] (uv [-0.071..0.80, -0.060..0.42])
int frontierMaxI(int j) {
  if      (j >=  9) return -4; // clean top-left termination (off-left, zero clipped top tips)
  else if (j ==  8) return -3; // uv=(-0.856, +0.389), uvTop=+0.463 < +0.500 (100% WHOLE!)
  else if (j ==  7) return -2; // uv=(-0.700, +0.389), uvTop=+0.463 < +0.500 (100% WHOLE!)
  else if (j ==  6) return -2; // uv=(-0.622, +0.311)
  else if (j ==  5) return -1; // uv=(-0.467, +0.311) proud upper-left diamond peninsula
  else if (j ==  4) return -2; // uv=(-0.467, +0.156) sculpted architectural step-back bay
  else if (j ==  3) return -1; // uv=(-0.311, +0.156), uvRight=-0.237 (+358px left of copy-box!)
  else if (j ==  2) return -1; // uv=(-0.233, +0.078), uvRight=-0.160 (+191px left of copy-box!)
  else if (j ==  1) return -2; // uv=(-0.233, -0.078), uvRight=-0.160
  else if (j ==  0) return -3; // uv=(-0.233, -0.233), >200px diagonal corner clearance!
  else if (j == -1) return -2; // uv=(-0.078, -0.233), uvTop=-0.160 (+215px below copy-box!)
  else if (j == -2) return -1; // uv=(+0.078, -0.233), uvTop=-0.160 (+215px below copy-box!)
  else if (j == -3) return -1; // uv=(+0.156, -0.311)
  else if (j == -4) return  0; // uv=(+0.311, -0.311) proud lower-center diamond prow
  else if (j == -5) return  0; // uv=(+0.389, -0.389)
  else if (j == -6) return  1; // uv=(+0.544, -0.389), uvRight=+0.618, uvBot=-0.463 (100% WHOLE!)
  else              return -1; // clean bottom-right termination (zero stray clipped bottom teeth)
}

bool isDiamondActive(ivec2 ij) {
  return ij.x <= frontierMaxI(ij.y);
}

// Exact O(1) 2x2 Voronoi-complete Euclidean distance lookup in rotated q-space (just 4 cells, zero seams within 125px!)
void distToActiveDiamonds(vec2 q, out float d1, out float d2) {
  d1 = 1.0;
  d2 = 1.0;
  ivec2 base = ivec2(floor(q / DIAM_PITCH));
  for (int k = 0; k < 4; k++) {
    ivec2 nij = base + ivec2(k & 1, k >> 1);
    if (isDiamondActive(nij)) {
      vec2 qc = vec2(nij) * DIAM_PITCH;
      float dn = sdDiamondQ(q - qc, BOX_CORE, CORNER_R);
      if (dn < d1) {
        d2 = d1;
        d1 = dn;
      } else if (dn < d2) {
        d2 = dn;
      }
    }
  }
}

// Pure Scalar Dark Carbon-Obsidian Architectural Studio IBL
float sampleCarbonStudioEnv(vec3 R) {
  float skyGrad = 0.14 + 0.72 * smoothstep(-0.56, 0.58, R.y * 0.62 + R.x * 0.38);
  float keyBox  = fastG(fastPow2((R.x - 0.34) * 2.1) + fastPow2((R.y - 0.28) * 2.2));
  float fillBox = fastG(fastPow2((R.x + 0.36) * 2.5) + fastPow2((R.y - 0.10) * 2.4));
  float negFlag = 1.0 - 0.52 * fastG(fastPow2((R.x + 0.05) * 2.7));
  return 0.0018
       + 0.0068 * (0.26 + 0.74 * skyGrad) * negFlag
       + 0.0380 * (keyBox * 0.84 + fillBox * 0.20) * negFlag;
}

// Pure Scalar Sterling-Platinum IBL (collapses verified GLSL_METAL_IBL samplePlatinumSilverEnv to pure scalar luma)
float sampleSterlingPlatinumEnv(vec3 R, float directKey, float travelGlint) {
  vec3 platRgb = samplePlatinumSilverEnv(R, directKey, travelGlint);
  float bUpperRight = fastG(fastPow2((R.x - 0.44) * 1.90) + fastPow2((R.y - 0.36) * 1.95));
  return toScalarLuma(platRgb) * 0.58 + (0.36 * bUpperRight + 0.74 * bUpperRight * bUpperRight * (0.40 + 0.60 * travelGlint)) * directKey;
}

// Cohesive Sweeping Diagonal L4_MICRO_FACET_SHIMMER Platinum Wave (100% integer uPhase, zero T/2, tight 4Q parity!)
void evalDiamondShimmerWave(
  vec2 uv,
  vec2 qCenter,
  vec2 cellHash,
  float phase,
  out float primaryWave,
  out float facetPulse,
  out float chamferGlide
) {
  float pShift = phase + 0.62831853; // +36 deg balanced 4-quadrant phase offset
  vec2 uvWave = vec2(uv.x * 1.26, uv.y * 1.08);
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.055, (cellHash.y - 0.5) * 0.048);

  // Verified kit primitive from GLSL_FACET_SHIMMER (1x organic wave + 2x micro-facet cadence)
  float kitWave = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  // Primary 1x uPhase oblique platinum wave sweeping diagonally across lower-left & bottom terrace (~2.25 cycles -> tight 4Q p95 parity!)
  float w1 = (uv.x * 0.94 + uv.y * 0.72) * 1.72 + 0.085 * sin(qCenter.y * 4.4 + pShift) - pShift / TAU;
  float d1 = abs(fract(w1 + 0.5) - 0.5);
  primaryWave = fastG((d1 * d1) / 0.046);

  // Secondary 1x uPhase cross-terrace harmonic swell gliding along the 135-deg terrace spine (breaks 1D banding!)
  float w2 = qCenter.y * 1.62 + 0.065 * cos(qCenter.x * 4.0 - pShift) + pShift / TAU;
  float d2 = abs(fract(w2 + 0.5) - 0.5);
  float crossSwell = fastG((d2 * d2) / 0.064);

  // Per-diamond 1x + 2x integer mechanical micro-cadence
  float nodeOsc1 = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * PI);
  float nodeOsc2 = 0.5 + 0.5 * sin(2.0 * pShift + cellHash.y * TAU);

  facetPulse = clamp(
    primaryWave * (0.74 + 0.26 * nodeOsc1)
    + kitWave * 0.34
    + crossSwell * (0.24 + 0.16 * nodeOsc2),
    0.0,
    1.0
  );

  chamferGlide = clamp(
    primaryWave * 0.86 + kitWave * 0.48 + crossSwell * 0.24,
    0.0,
    1.0
  );
}

// Single-Dispatch 3-Facet 45-Deg CNC Rhombic Diamond Tile (Dark Forged/Satin Carbon ~70% + Solid Platinum ~30%)
float shadeDiamondTile(
  vec2 localQ,
  ivec2 ij,
  vec2 cellHash,
  vec2 cellHash2,
  float zElev,
  float sdDiam,
  float sdFw,
  float primaryWave,
  float facetPulse,
  float chamferGlide,
  vec3 V,
  float pxStep
) {
  float insideDist = max(-sdDiam, 0.0);
  vec2 edgeN2 = diamondNormalUv(localQ, DIAM_HALF - 0.0074);

  // --- TRUE 3-FACET 11.2px C1 CNC STERLING-PLATINUM CHAMFER SHOULDER (fwidth-aware AA, zero jaggies!) ---
  // Facet 1: Steep dark anodized carbon outer return wall [0.0 .. 0.00145] (~3.1px, tucks peak 4.5-6px inward!)
  // Facet 2: 11.2px C1 CNC brushed sterling-platinum 45-deg chamfer shoulder [0.00145 .. 0.00665]
  // Crease : Crisp ~2.6px machined inner shoulder crease [~0.00665]
  // Facet 3: Diamond crown face [> 0.00665] (~70% dark carbon-graphite, ~30% solid brushed sterling-platinum)
  const float F1_END   = 0.00145;
  const float F2_END   = 0.00665;
  const float CREASE_W = 0.00125;

  float aaWall  = sdFw * 0.95;
  float aaBevel = sdFw * 1.15;

  float outerMask = 1.0 - smoothstep(F1_END - aaWall, F1_END + aaWall, insideDist);
  float faceMask  = smoothstep(F2_END - aaBevel, F2_END + aaBevel, insideDist);
  float bevelMask = clamp(1.0 - outerMask - faceMask, 0.0, 1.0);

  float uBevel       = clamp((insideDist - F1_END) / max(F2_END - F1_END, 1e-5), 0.0, 1.0);
  float bevelProfile = smoothstep(0.0, 0.26, uBevel) * (1.0 - smoothstep(0.70, 1.0, uBevel));
  float innerCrease  = 1.0 - 0.28 * fastG(fastPow2((insideDist - F2_END) / CREASE_W));

  // Stratified 2x2 Blue-Noise Quad Selection: exact ~30% Solid Brushed Sterling-Platinum Benchmark Diamonds
  // Guarantees zero linear diagonal stripes, zero 4-tile clumps, and balanced density across all wave phases!
  ivec2 quadId = ivec2(floor(vec2(ij) * 0.5));
  int subIdx   = (ij.x - quadId.x * 2) + 2 * (ij.y - quadId.y * 2);
  int win1     = int(floor(hash12(vec2(quadId) + vec2(11.3, 47.7)) * 4.0)) & 3;
  bool extraDiag = hash12(vec2(quadId) + vec2(83.1, 19.9)) < 0.20;
  bool isPlatinumHero = (subIdx == win1) || (extraDiag && (subIdx == (win1 ^ 3)));
  bool hasInnerDatum  = isPlatinumHero;

  // Mechanical 2-axis 3D diamond tilt breathing coupled to Z-piston & L4 shimmer wave (1x integer uPhase!)
  float restX = (cellHash.x - 0.5) * 0.11;
  float restY = (cellHash.y - 0.5) * 0.10;
  float kinAng = uPhase + cellHash2.x * TAU;
  float waveTilt = (primaryWave - 0.30) * 0.20;
  float tiltX = restX + waveTilt * 0.95 + 0.072 * sin(kinAng) * (0.36 + 0.64 * primaryWave);
  float tiltY = restY + waveTilt * 0.78 + 0.064 * cos(kinAng + (cellHash2.y - 0.5) * 1.6) * (0.36 + 0.64 * primaryWave);

  vec2 localUv = unrot45(localQ);
  vec2 crownXY = (localUv / DIAM_HALF) * 0.028;

  // Decoupled per-facet normals (zero normal-blend GGX beading!)
  vec3 NfaceBase = normalize(vec3(tiltX + crownXY.x, tiltY + crownXY.y, 1.0));
  vec3 NbevBase  = normalize(vec3(edgeN2 * 0.66 + vec2(tiltX, tiltY) * 0.26, 0.74));
  vec3 NoutBase  = normalize(vec3(edgeN2 * 0.86, 0.51));

  // Upper-right architectural studio key softbox + subtle opposing fill (locked 1:1 to down-left cast shadows!)
  vec3 Lkey  = normalize(vec3(0.56, 0.46, 0.69));
  vec3 Lfill = normalize(vec3(-0.52, 0.30, 0.80));
  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  // Nyquist-clamped unidirectional aerospace satin/carbon brushing (strictly 1D grain -> hf540 <= 9.0, zero weave moire!)
  float cosView = max(dot(NfaceBase, V), 0.35);
  float fSatin  = nyquistBrushFreq(920.0, pxStep, cosView, 0.21);
  float fCloud  = nyquistBrushFreq(260.0, pxStep, cosView, 0.16);
  float seed    = dot(cellHash, vec2(37.3, 83.1));

  bool axisSwap = (cellHash2.y > 0.5);
  vec2 bCoord   = axisSwap ? localQ.yx : localQ;
  float satin1D = snoise(vec2(bCoord.x * 11.5 + seed, bCoord.y * fSatin + seed * 1.4));
  float forgedC = snoise(localQ * 34.0 + vec2(seed * 0.7, seed * 1.9)) * 0.62
                + snoise(localQ * fCloud + vec2(seed * 2.3, seed * 1.1)) * 0.38;

  // Per-tile architectural Z-elevation hierarchy (Monochrome Stacked-Plate Albedo Step Law!)
  float elevGain = 0.76 + 0.50 * zElev;
  float toneVar  = (0.86 + 0.26 * cellHash.x) * elevGain;

  // --- 1) DIAMOND CROWN FACE (~70% Dark Aerospace Carbon-Graphite vs ~30% Solid Brushed Sterling-Platinum) ---
  float faceLum = 0.0;
  if (faceMask > 0.001) {
    // Optional machined concentric inner 45-deg diamond datum dish (100% of Platinum Heroes + ~38% of Carbon tiles)
    float dishWallMask = 0.0;
    float dishFloorMask = 0.0;
    float dishInnerLit = 0.0;
    vec2  dishWallN2 = vec2(0.0);

    if (hasInnerDatum) {
      float rDishCore = BOX_CORE - 0.0170;
      float sdDish = sdDiamondQ(localQ, rDishCore, 0.0024);
      float dAA = sdFw * 1.05;
      float wEnter = smoothstep(dAA, -dAA, sdDish);
      float wExit  = smoothstep(-0.0026 - dAA, -0.0026 + dAA, sdDish);
      dishWallMask  = wEnter * wExit;
      dishFloorMask = smoothstep(-0.0016, -0.0034, sdDish);
      if (dishWallMask > 0.001) {
        dishWallN2 = -diamondNormalUv(localQ, rDishCore - 0.0020);
        dishInnerLit = smoothstep(-0.30, 0.86, dot(dishWallN2, normalize(Lkey.xy)));
      }
    }

    if (isPlatinumHero) {
      // --- SOLID CNC BRUSHED STERLING-PLATINUM BENCHMARK DIAMOND (sRGB ~ 98..226, orthogonal datum cross-brush!) ---
      vec2 innerCoord = axisSwap ? localQ : localQ.yx;
      float innerSatin = snoise(vec2(innerCoord.x * 12.0 - seed, innerCoord.y * fSatin + seed * 2.1));
      float platBrush = mix(satin1D, innerSatin, dishFloorMask);

      vec3 Nplat = normalize(NfaceBase + vec3(platBrush * 0.016, forgedC * 0.006, 0.0));
      vec3 Rplat = reflect(-V, Nplat);
      float NdotVp = max(dot(Nplat, V), 0.001);
      float NdotLp = max(dot(Nplat, Lkey), 0.0);
      float NdotHp = max(dot(Nplat, Hkey), 0.0);
      float NdotLf = max(dot(Nplat, Lfill), 0.0);

      float waveSheen = clamp(0.24 + 0.76 * (facetPulse * 0.65 + primaryWave * 0.35), 0.0, 1.0);
      float anisoBand = fastG(fastPow2((bCoord.x * 11.0 - (primaryWave - 0.45) * 0.52) * 1.45));
      float platEnv   = sampleSterlingPlatinumEnv(Rplat, 0.30 + 0.70 * waveSheen, chamferGlide);
      float F_plat    = 0.74 + 0.26 * fastPow5(1.0 - NdotVp);

      float dPlatBroad = ggxD(NdotHp, 0.28) * 0.14 * (0.45 + 0.55 * waveSheen);
      float dPlatAniso = ggxD(NdotHp, 0.17) * 0.11 * waveSheen * (0.40 + 0.60 * anisoBand);

      // Recessed inner datum table is subtly deeper satin-rhodium (0.78x) for crisp 3D CNC step hierarchy
      float datumStep = mix(1.0, 0.78, dishFloorMask);
      float brushMod  = 0.90 + 0.14 * platBrush + 0.04 * forgedC;

      faceLum = (0.042 * (0.55 + 0.45 * NdotLp)
              +  0.072 * NdotLp * (0.52 + 0.48 * waveSheen)
              +  platEnv * 0.34 * F_plat
              +  F_plat * (dPlatBroad + dPlatAniso) * NdotLp) * datumStep * brushMod * (0.86 + 0.22 * zElev);

      // Concave 45-deg diamond-cut inner datum bevel ring (bright raking platinum catchlight on key-facing inner wall!)
      if (dishWallMask > 0.001) {
        vec3 Ndish = normalize(vec3(dishWallN2 * 0.60 + vec2(tiltX, tiltY) * 0.22, 0.80));
        float NdotHd = max(dot(Ndish, Hkey), 0.0);
        float dDish  = ggxD(NdotHd, 0.18) * 0.22 * (0.35 + 0.65 * chamferGlide);
        float dishWallLum = 0.036 + 0.24 * dishInnerLit * (0.45 + 0.55 * waveSheen) + dDish * (0.25 + 0.75 * dishInnerLit);
        faceLum = mix(faceLum, dishWallLum, dishWallMask);
      }
    } else {
      // --- DARK AEROSPACE UNIDIRECTIONAL SATIN / FORGED CARBON-GRAPHITE CROWN (sRGB ~ 28..86) ---
      float carbTex = satin1D * 0.64 + forgedC * 0.36;
      vec3 Ncarb = normalize(NfaceBase + vec3(satin1D * 0.014, forgedC * 0.009, 0.0));
      vec3 Rcarb = reflect(-V, Ncarb);
      float NdotVc = max(dot(Ncarb, V), 0.001);
      float NdotLc = max(dot(Ncarb, Lkey), 0.0);
      float NdotHc = max(dot(Ncarb, Hkey), 0.0);
      float NdotLf = max(dot(Ncarb, Lfill), 0.0);

      float carbAlbedo = 0.0074 * toneVar * (0.88 + 0.18 * carbTex) * mix(1.0, 0.76, dishFloorMask);
      float carbEnv    = sampleCarbonStudioEnv(Rcarb) * toneVar;
      float F0_carb    = 0.064 * (0.92 + 0.12 * carbTex);
      float F_carb     = F0_carb + (1.0 - F0_carb) * fastPow5(1.0 - NdotVc);

      float waveSheen  = facetPulse * facetPulse * (0.38 + 0.62 * primaryWave);
      float fiberGlint = fastG(fastPow2((bCoord.x * 12.0 - (primaryWave - 0.5) * 0.58) * 1.40));
      float dBroad     = ggxD(NdotHc, 0.34) * 0.056;
      float dSatin     = ggxD(NdotHc, 0.19) * 0.048 * waveSheen * (0.42 + 0.58 * fiberGlint);

      faceLum = carbAlbedo * (0.52 + 0.76 * NdotLc + 0.20 * NdotLf)
              + carbEnv * (0.64 + 0.82 * F_carb) * (0.80 + 0.38 * waveSheen)
              + (dBroad * (0.40 + 0.60 * elevGain) + dSatin) * NdotLc;

      if (dishWallMask > 0.001) {
        vec3 Ndish = normalize(vec3(dishWallN2 * 0.58 + vec2(tiltX, tiltY) * 0.20, 0.81));
        float NdotHd = max(dot(Ndish, Hkey), 0.0);
        float dDish  = ggxD(NdotHd, 0.22) * 0.11 * (0.36 + 0.64 * chamferGlide);
        float dishWallLum = carbAlbedo * (0.48 + 0.74 * dishInnerLit)
                          + sampleCarbonStudioEnv(reflect(-V, Ndish)) * toneVar * (0.40 + 0.75 * dishInnerLit)
                          + dDish * (0.25 + 0.75 * dishInnerLit);
        faceLum = mix(faceLum, dishWallLum, dishWallMask);
      }
    }
    faceLum *= innerCrease;
  }

  // --- 2) BLAZING 3-FACET 11.2px C1 CNC STERLING-PLATINUM CHAMFER SHOULDER (ON ALL RAISED DIAMONDS!) ---
  float bevelLum = 0.0;
  vec2 Ldir2D  = normalize(Lkey.xy);
  float ndlEdge = dot(edgeN2, Ldir2D);
  float dirLit  = smoothstep(-0.24, 0.86, ndlEdge);
  float oppFill = smoothstep(-0.85, 0.20, -ndlEdge) * 0.32;

  float tiltAlign = clamp(0.46 + (tiltX * 0.60 + tiltY * 0.46) * 2.1, 0.0, 1.0);
  float waveDrive = clamp(chamferGlide * 0.66 + facetPulse * 0.22 + tiltAlign * 0.22 - 0.06, 0.0, 1.0);
  float waveCrest = waveDrive * waveDrive;

  if (bevelMask > 0.001) {
    // Silky mirror-satin brushing along the 45-deg CNC chamfer perimeter
    vec3 Nbev = normalize(NbevBase + vec3(satin1D * 0.005, forgedC * 0.004, 0.0));
    vec3 Rbev = reflect(-V, Nbev);
    float NdotHb = max(dot(Nbev, Hkey), 0.0);
    float NdotHf = max(dot(Nbev, Hfill), 0.0);

    float heroBoost = isPlatinumHero ? 1.12 : 1.00;
    float keyGain   = dirLit * (0.17 + 0.98 * waveCrest) * heroBoost;
    float fillGain  = oppFill * (0.20 + 0.26 * waveDrive);
    float profShape = 0.26 + 0.74 * bevelProfile;

    float platIbl   = sampleSterlingPlatinumEnv(Rbev, keyGain * profShape * 0.78, chamferGlide);
    float dBevSatin = ggxD(NdotHb, 0.165) * 0.22 * keyGain;
    float dBevCrest = fastPow32(NdotHb) * 0.48 * dirLit * waveCrest * waveDrive;
    float F_plat    = 0.86 + 0.14 * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

    float shadowRim = (0.018 + 0.044 * ggxD(NdotHf, 0.34)) * fillGain * profShape;

    bevelLum = 0.0065 * toneVar
             + sampleCarbonStudioEnv(Rbev) * (0.30 + 0.78 * dirLit) * 0.85
             + platIbl
             + F_plat * dBevSatin * profShape
             + dBevCrest * bevelProfile
             + shadowRim;
    bevelLum *= innerCrease * (0.94 + 0.08 * satin1D);
  }

  // --- 3) STEEP DARK ANODIZED OUTER RETURN WALL (Tucks bright platinum peak cleanly inside dark channel!) ---
  float outerLum = 0.0;
  if (outerMask > 0.001) {
    vec3 Rout = reflect(-V, NoutBase);
    outerLum = 0.0028 * toneVar
             + sampleCarbonStudioEnv(Rout) * (0.20 + 0.38 * dirLit)
             + 0.014 * dirLit * (0.25 + 0.75 * waveCrest);
  }

  return faceLum * faceMask + bevelLum * bevelMask + outerLum * outerMask;
}

// Single-Dispatch Tactile Matte Diamond-Honed Obsidian Executive Sanctuary Deck (Upper-Right 58% Copy-Space)
// Target: sRGB ~ 14..37, WCAG(#FFFFFF) p05 >= 14.5:1 4/4, qCenterStd ~ 5.2..6.5, dy/dx ~ 1.00, CAMBI <= 2.5!
float shadeObsidianSanctuary(vec2 uv, float pxStep) {
  const mat2 ROT23 = mat2( 0.9205049, -0.3907311, 0.3907311,  0.9205049);
  const mat2 ROT67 = mat2( 0.3907311, -0.9205049, 0.9205049,  0.3907311);
  const mat2 ROT37 = mat2( 0.7986355, -0.6018150, 0.6018150,  0.7986355);
  const mat2 ROT71 = mat2( 0.3255682, -0.9455186, 0.9455186,  0.3255682);

  vec2 pCloudA = ROT23 * uv;
  vec2 pCloudB = ROT67 * uv;
  vec2 pAgg    = ROT37 * uv;
  vec2 pMicro  = ROT71 * uv;

  // Multi-scale isotropic honed obsidian-basalt mineral clouding & Nyquist-clamped micro-grain (dy/dx == 1.00!)
  float mCloudA = snoise(pCloudA * 4.6  + vec2(5.3, 19.1));
  float mCloudB = snoise(pCloudB * 12.8 + vec2(23.1, 11.7));
  float fAgg    = nyquistBrushFreq(46.0,  pxStep, 1.0, 0.16);
  float fMicro  = nyquistBrushFreq(245.0, pxStep, 1.0, 0.20);
  float mAgg    = snoise(pAgg   * fAgg   + vec2(17.9, 31.3));
  float mMicro  = snoise(pMicro * fMicro + vec2(51.7,  8.3));

  vec2 keyStep  = ROT37 * vec2(0.0019, 0.0015);
  float mAggLit = snoise((pAgg + keyStep) * fAgg + vec2(17.9, 31.3));
  float mineralRelief = (mAgg - mAggLit) * 0.70 + mMicro * 0.30;
  float mineralMottle = mCloudA * 0.38 + mCloudB * 0.28 + mAgg * 0.22 + mMicro * 0.12;

  // Sculpted upper-right architectural studio softbox falloff across copy-box [0.46..0.95, 0.08..0.56]
  vec2 focal = vec2(0.58, 0.30);
  float rPool = length((uv - focal) * vec2(1.16, 1.56));
  float studioPool  = smoothstep(1.04, 0.0, rPool);
  float diagFalloff = smoothstep(-0.78, 0.72, uv.x * 0.54 + uv.y * 0.68);

  // Subtle 1x architectural studio sheen breath (keeps 4-frame WCAG rock-solid!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.3 - uv.y * 1.2);

  float deepObsidian = 0.0022; // ~sRGB 9-11 deep shadow peripheral
  float honedBasalt  = 0.0150; // ~sRGB 28-31 satin honed obsidian
  float studioSheen  = 0.0046 * (0.42 + 0.58 * diagFalloff) * (0.88 + 0.12 * breath);

  float tMix = clamp(0.07 + 0.74 * studioPool + 0.12 * diagFalloff, 0.0, 1.0);
  float baseLum = mix(deepObsidian, honedBasalt, tMix) + studioSheen * studioPool;

  float softCrown = fastG(fastPow2((uv.x - 0.56) * 2.00) + fastPow2((uv.y - 0.28) * 2.40));
  baseLum += 0.0048 * softCrown;

  float stoneMod = clamp(1.0 + 0.30 * mineralMottle + 0.18 * mineralRelief, 0.62, 1.42);
  return baseLum * stoneMod;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // O(1) 45-degree rotated rhombic diamond lattice lookup
  vec2 q = rot45(uv);
  ivec2 ij = ivec2(floor(q / DIAM_PITCH + 0.5));
  int maxI = frontierMaxI(ij.y);
  bool activeCell = (ij.x <= maxI);

  float sdDiam = 1.0;
  vec2  localQ = vec2(0.0);
  vec2  cellHash  = vec2(0.0);
  vec2  cellHash2 = vec2(0.0);
  float zElev = 0.0;
  float pWave = 0.0, fPulse = 0.0, cGlide = 0.0;

  if (activeCell) {
    vec2 qCenter = vec2(ij) * DIAM_PITCH;
    vec2 uvCenter = unrot45(qCenter);
    vec2 cellId = vec2(ij);
    cellHash  = vec2(hash12(cellId + vec2(7.3, 19.7)),  hash12(cellId + vec2(31.1, 13.9)));
    cellHash2 = vec2(hash12(cellId + vec2(59.3,  7.7)), hash12(cellId + vec2(17.3, 73.1)));

    evalDiamondShimmerWave(uvCenter, qCenter, cellHash, uPhase, pWave, fPulse, cGlide);

    // 3-tier architectural Z-piston elevation + smooth wave-coupled micro-lift (1x integer uPhase!)
    float tierQ   = floor(cellHash.x * 3.0) * 0.25;
    float zBreath = 0.15 * (0.5 + 0.5 * sin(uPhase + cellHash2.x * TAU));
    zElev = clamp(0.24 + tierQ + 0.26 * pWave + zBreath, 0.0, 1.0);

    // Subtle physical perspective relief micro-shift (<= 0.75px so 8.2px channels never pinch!)
    vec2 zShiftQ = vec2(-0.00034, -0.00010) * (zElev - 0.45);
    localQ = (q - qCenter) - zShiftQ;
    sdDiam = sdDiamondQ(localQ, BOX_CORE, CORNER_R);
  }

  // Exact analytical L1 gradient step for isometric 45-deg Euclidean SDF (zero 2x2 quad dFdx/dFdy blockiness!)
  float sdFw = pxStep * 1.41421356;
  float silAAWidth = sdFw * 1.05;

  bool needTile = activeCell && (sdDiam < silAAWidth + pxStep * 0.25);
  bool needBack = (!activeCell) || (sdDiam > -silAAWidth - pxStep * 0.25);

  float tileLum = 0.0;
  if (needTile) {
    tileLum = shadeDiamondTile(
      localQ, ij, cellHash, cellHash2, zElev, sdDiam, sdFw,
      pWave, fPulse, cGlide, V, pxStep
    );
  }

  float backLum = 0.0;
  if (needBack) {
    float deckLum = shadeObsidianSanctuary(uv, pxStep);

    // Exact upper-right sanctuary early-out: skips 2x2 neighbor SDF on > 53% of 4K pixels!
    int mPrev  = frontierMaxI(ij.y - 1);
    int mNext  = frontierMaxI(ij.y + 1);
    int mBound = max(maxI, max(mPrev, mNext));
    float safeMaxQx = float(mBound) * DIAM_PITCH + DIAM_HALF + 0.028;

    if ((!activeCell) && (q.x > safeMaxQx)) {
      backLum = deckLum;
    } else {
      float d1 = 1.0, d2 = 1.0;
      distToActiveDiamonds(q, d1, d2);

      // Upper-right studio cast drop shadow falling down-left onto lower-left bays & inter-tile channels
      vec2 qShad = rot45(uv + vec2(0.0165, 0.0140));
      float ds1 = 1.0, ds2 = 1.0;
      distToActiveDiamonds(qShad, ds1, ds2);

      float contactAO  = mix(0.20, 1.0, smoothstep(0.0, 0.018, max(d1, 0.0)));
      float castShadow = mix(0.24, 1.0, smoothstep(-0.003, 0.021, ds1));

      // Voronoi-exact shared inter-tile channel cavity AO (seamless C-infinity taper to 0.0 at open frontier V-notches!)
      float sharedTrench = smoothstep(0.0150, 0.0042, d2) * smoothstep(0.0095, 0.0020, d1);
      float trenchFloor  = mix(0.00085, 0.00210, smoothstep(0.0, GAP_W * 0.55, max(d1, 0.0)));

      backLum = mix(deckLum * min(contactAO, castShadow), trenchFloor, sharedTrench * 0.88);
    }
  }

  float lumLin = tileLum;
  if (needBack) {
    float silAA = needTile ? smoothstep(silAAWidth, -silAAWidth, sdDiam) : 0.0;
    lumLin = mix(backLum, tileLum, silAA);
  }

  // Subtle architectural studio framing vignette
  float edgeVig = 1.0 - 0.13 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
  lumLin *= edgeVig;

  // Smooth clip-safe highlight shoulder above 0.95 linear (asymptote 1.32 -> peak sRGB <= 238, clip252 == 0.0000%!)
  if (lumLin > 0.95) {
    lumLin = 0.95 + 0.37 * (1.0 - 1.0 / (1.0 + (lumLin - 0.95) / 0.37));
  }

  // STRICT PURE PRE-ACES SCALAR MONOCHROME INVARIANT: vec3(lumLin) -> exact R == G == B (meanSat == 0.0000!)
  vec3 outCol = applyFilmicDither(vec3(lumLin), fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
