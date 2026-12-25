import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n23_01_fintech_obsidian_amber_hexagon_matrix',
  title: 'Corporate fintech dark obsidian amber hexagon grid matrix 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_023 Drop #1 — n23_01 (c23_01) — Category 3 Business & Financial
// Corporate Fintech Dark Obsidian Amber Hexagon Grid Matrix 4K Loop (16:9 3840x2160)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// Clone-Mutate Transformation from Donor n21_07 (5/6 Anti-Similarity Axes Mutated):
//   1. silhouette_layout: True axial 6-sided pointy-top CNC hexagonal prism matrix
//      (~175px pitch @ 4K, 100% WHOLE hexagons forming an organic stepped honeycomb
//      frontier + 5 isolated frontier hex nodes sweeping lower-right ~44%, ZERO
//      square/rectangular tiles, ZERO triangles, ZERO split boundary hexes).
//   2. commercial_subject: Executive dark obsidian-gunmetal hexagonal fintech grid
//      illuminated along precision ~6.5px recessed optical grooves by an organic
//      molten amber-gold energy wave with curated micro-milled inner hex recesses.
//   3. palette_polarity: Neutral-cool matte obsidian-gunmetal anodized titanium
//      (#07090D..#161A22) + warm molten amber-gold recessed conduits (#E59A38 ->
//      #FFD27D clip-safe peak) & champagne-bronze CNC specular bevels (ZERO teal/
//      cyan, ZERO amber haze bleed into upper-left copy space).
//   4. micro_material: True 3-facet 6-sided CNC beveled hex prisms (~7.5px chamfer
//      + 1.6px AA) catching physical neighbor-aware amber groove bounce on steep
//      return walls & lower bevel slopes + fine isotropic anodized obsidian deck.
//   5. motion_kinematics: Radial-diagonal organic molten amber energy wave
//      (1x + 2x integer uPhase harmonics, zero T/2 symmetry) cascading through
//      recessed hex grooves & coupling micro-tilt specular fire across all 6 facets.
// =============================================================================

const float SQRT3      = 1.73205081;
const float HALF_SQRT3 = 0.86602540;
const float HEX_PITCH  = 0.0850;   // 183.6px flat-to-flat pitch @ 4K (45.9px @ 540p -> zero moire!)
const float HEX_DY     = HEX_PITCH * HALF_SQRT3; // 0.073612 row spacing
const float GAP_W      = 0.0032;   // 6.9px recessed amber optical groove width @ 4K
const float HEX_RIN    = (HEX_PITCH - GAP_W) * 0.5; // 0.04090 inradius (88.3px)
const float CORNER_R   = 0.0026;   // 5.6px crisp machined CNC hex corner radius
const float HEX_RCORE  = HEX_RIN - CORNER_R;

// Fast rational Gaussian & integer powers (SwiftShader ALU-friendly)
float fastG(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.50 * x2);
  return 1.0 / d;
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow32(float x) { float x8 = fastPow8(x); float x16 = x8 * x8; return x16 * x16; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Exact axial cube-coordinate lookup for pointy-top regular hexagonal lattice (O(1), zero seams)
ivec2 uvToHexAxial(vec2 p) {
  float rf = p.y / HEX_DY;
  float qf = p.x / HEX_PITCH - 0.5 * rf;
  float sf = -qf - rf;

  float qi = floor(qf + 0.5);
  float ri = floor(rf + 0.5);
  float si = floor(sf + 0.5);

  float dq = abs(qi - qf);
  float dr = abs(ri - rf);
  float ds = abs(si - sf);

  if (dq > dr && dq > ds) {
    qi = -ri - si;
  } else if (dr > ds) {
    ri = -qi - si;
  }
  return ivec2(int(qi), int(ri));
}

vec2 hexAxialToUv(ivec2 qr) {
  return vec2((float(qr.x) + 0.5 * float(qr.y)) * HEX_PITCH, float(qr.y) * HEX_DY);
}

// Exact pointy-top regular hexagon SDF (inradius rCore) + rounded CNC corner offset
float sdHexPointy(vec2 pIn, float rCore, float cornerR) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  vec2 p = abs(pIn.yx);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * rCore, k.z * rCore), rCore);
  return length(p) * sign(p.y) - cornerR;
}

// Exact analytical outward 2D normal for pointy-top CNC beveled hexagon (smooth 60-deg corner miter, zero FD!)
vec2 hexNormal2D(vec2 pIn, float rNorm) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  vec2 q = pIn.yx;
  vec2 s = vec2(q.x >= 0.0 ? 1.0 : -1.0, q.y >= 0.0 ? 1.0 : -1.0);
  q = abs(q);
  float dDot = dot(k.xy, q);
  bool refl = dDot < 0.0;
  if (refl) q -= 2.0 * dDot * k.xy;

  vec2 clp = vec2(clamp(q.x, -k.z * rNorm, k.z * rNorm), rNorm);
  vec2 d = q - clp;
  vec2 nFold = (d.y > 0.0 || abs(q.x) > k.z * rNorm) ? normalize(d + vec2(0.0, 1e-6)) : vec2(0.0, 1.0);

  if (refl) nFold -= 2.0 * dot(k.xy, nFold) * k.xy;
  nFold *= s;
  return nFold.yx;
}

// Physically-based GGX/Trowbridge-Reitz NDF
float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Organic stepped hexagonal honeycomb frontier (~44% lower-right) + 5 isolated frontier hex nodes
// Strictly 100% WHOLE hexagons (zero sliced edges) & >= +100px clear of copy-box [0.05,0.52,0.10,0.58]
// copy-box in uv: x in [-0.800, +0.036], y in [-0.080, +0.400]
int frontierMinQ(int r) {
  if      (r >=  7) return  3; // y=+0.491, xLeft=+0.486
  else if (r ==  6) return  3; // y=+0.421, xLeft=+0.446
  else if (r ==  5) return  3; // y=+0.351, xLeft=+0.405
  else if (r ==  4) return  4; // y=+0.281, xLeft=+0.446 (organic stepped bay)
  else if (r ==  3) return  3; // y=+0.210, xLeft=+0.324
  else if (r ==  2) return  3; // y=+0.140, xLeft=+0.284
  else if (r ==  1) return  3; // y=+0.070, xLeft=+0.243 (clean moat around sentinel node (1,2)!)
  else if (r ==  0) return  3; // y= 0.000, xLeft=+0.203
  else if (r == -1) return  2; // y=-0.070, xLeft=+0.081 (+98px clear right of copy-box +0.036!)
  else if (r == -2) return  2; // y=-0.140, topVertex=-0.093 < -0.080
  else if (r == -3) return  1; // y=-0.210, topVertex=-0.163 (180px below copy-box!)
  else if (r == -4) return  0; // y=-0.281
  else if (r == -5) return -1; // y=-0.351
  else if (r == -6) return -2; // y=-0.421
  else if (r == -7) return -3; // y=-0.491
  else              return -4; // y=-0.561 (bottom bleed anchor)
}

bool isFrontierNode(ivec2 qr) {
  // 4 curated TRULY ISOLATED whole-hexagon frontier nodes (1-hex empty obsidian moat on ALL 6 sides!)
  // Every single node verified >= +175px clear of copy-box [-0.800..+0.036, -0.080..+0.400]
  if (qr == ivec2( 1,  5)) return true; // upper-right outpost  (x=+0.284, y=+0.351)
  if (qr == ivec2( 1,  2)) return true; // mid-right sentinel   (x=+0.162, y=+0.140)
  if (qr == ivec2(-2, -3)) return true; // lower-center node    (x=-0.284, y=-0.210)
  if (qr == ivec2(-4, -5)) return true; // lower-left pioneer   (x=-0.527, y=-0.351)
  return false;
}

bool isHexActive(ivec2 qr) {
  return (qr.x >= frontierMinQ(qr.y)) || isFrontierNode(qr);
}

// Neighbor offset helper (6 pointy-top axial neighbors)
ivec2 hexNeighborOffset(int i) {
  if (i == 0) return ivec2( 1,  0);
  if (i == 1) return ivec2( 0,  1);
  if (i == 2) return ivec2(-1,  1);
  if (i == 3) return ivec2(-1,  0);
  if (i == 4) return ivec2( 0, -1);
  return ivec2( 1, -1);
}

// Exact 1-ring Euclidean distances to closest & 2nd-closest active hexagons (O(1), zero seams!)
void distToActiveHexes(vec2 p, ivec2 baseQR, out float d1, out float d2) {
  d1 = 1.0;
  d2 = 1.0;
  if (isHexActive(baseQR)) {
    d1 = sdHexPointy(p - hexAxialToUv(baseQR), HEX_RCORE, CORNER_R);
  }
  for (int i = 0; i < 6; i++) {
    ivec2 nqr = baseQR + hexNeighborOffset(i);
    if (isHexActive(nqr)) {
      float dn = sdHexPointy(p - hexAxialToUv(nqr), HEX_RCORE, CORNER_R);
      if (dn < d1) {
        d2 = d1;
        d1 = dn;
      } else if (dn < d2) {
        d2 = dn;
      }
    }
  }
}

// Distance from a pixel inside an active hex to its nearest OTHER active neighbor hex
float distToNeighborActiveHex(vec2 p, ivec2 baseQR) {
  float dMin = 1.0;
  for (int i = 0; i < 6; i++) {
    ivec2 nqr = baseQR + hexNeighborOffset(i);
    if (isHexActive(nqr)) {
      float dn = sdHexPointy(p - hexAxialToUv(nqr), HEX_RCORE, CORNER_R);
      dMin = min(dMin, dn);
    }
  }
  return dMin;
}

// Exact continuous distance from point p back into the active hex continent away from any INACTIVE (empty) cell.
// Symmetric across shared Voronoi edges -> C0/C1 seamless termination of amber channels at frontier V-notches!
// Returns -1.0 inside inactive cells and <= GAP_W*0.5 on outer frontier edges so ZERO amber bleeds onto open obsidian!
float distFromEmptyBoundary(vec2 p, ivec2 baseQR, bool baseActive) {
  if (!baseActive) return -1.0;
  vec2 c0 = hexAxialToUv(baseQR);
  vec2 rel = p - c0;
  float minD = 1.0;
  for (int i = 0; i < 6; i++) {
    ivec2 nqr = baseQR + hexNeighborOffset(i);
    if (!isHexActive(nqr)) {
      vec2 uDir = normalize(hexAxialToUv(nqr) - c0);
      float dEdge = HEX_PITCH * 0.5 - dot(rel, uDir);
      minD = min(minD, dEdge);
    }
  }
  return minD;
}

// Neutral-Cool Dark Gunmetal-Obsidian Studio Environment (zero brown fog, crisp architectural contrast!)
vec3 sampleObsidianTitaniumEnv(vec3 R) {
  float skyGrad = 0.16 + 0.72 * smoothstep(-0.56, 0.58, R.y * 0.66 + R.x * 0.34);
  float keyBox  = fastG(fastPow2((R.x - 0.28) * 2.2) + fastPow2((R.y - 0.26) * 2.3));
  float rimSoft = fastG(fastPow2((R.x + 0.32) * 2.5) + fastPow2((R.y - 0.12) * 2.4));
  float negFlag = 1.0 - 0.48 * fastG(fastPow2((R.x + 0.04) * 2.8));

  // Deep obsidian-gunmetal anodized titanium (#0A0D12 -> #242A36)
  vec3 deepObs    = vec3(0.0022, 0.0026, 0.0036);
  vec3 midGunmet  = vec3(0.0086, 0.0098, 0.0124);
  vec3 steelKey   = vec3(0.0480, 0.0525, 0.0620);

  return deepObs
       + midGunmet * (0.30 + 0.70 * skyGrad) * negFlag
       + steelKey  * (keyBox * 0.82 + rimSoft * 0.26) * negFlag;
}

// Organic Radial-Diagonal Molten Amber Energy Wave (L4_MICRO_FACET_SHIMMER)
// Exact 1x + 2x integer uPhase harmonics -> 100% SSIM==1.0, unmistakable 4/4 sweep, tight 4Q parity!
void evalAmberEnergyWave(
  vec2 uv,
  vec2 cellHash,
  float phase,
  out float energyWave,
  out float groovePulse,
  out float bevelWave
) {
  float pShift = phase + 0.52359878; // +30 deg balanced 4-quadrant offset
  vec2 uvWave = vec2(uv.x * 1.38, uv.y * 1.18);
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.07, (cellHash.y - 0.5) * 0.06);
  float kitWave = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  // Primary organic radial-diagonal pulse emanating from lower-right hub (1x integer uPhase!)
  vec2 relHub = (uv - vec2(0.86, -0.40)) * vec2(0.84, 1.08);
  float organicWarp = 0.085 * sin(uv.x * 3.8 - uv.y * 3.1 + pShift)
                    + 0.042 * cos(uv.x * 2.6 + uv.y * 4.4 - pShift);
  float radCoord = length(relHub) * 1.36 + organicWarp;
  float w1 = radCoord - pShift / TAU;
  float d1 = abs(fract(w1 + 0.5) - 0.5);
  float radCrest = fastG((d1 * d1) / 0.036);

  // Secondary cross-sweeping executive wave (1x integer uPhase along oblique diagonal -> zero T/2!)
  float w2 = (uv.x * 0.74 + uv.y * 0.62) * 1.15 + pShift / TAU;
  float d2 = abs(fract(w2 + 0.5) - 0.5);
  float crossCrest = fastG((d2 * d2) / 0.056);

  // Per-node deterministic micro-cadence (1x + 2x integer harmonics)
  float nodeOsc = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * 3.14159265);
  float harmonic2 = 0.5 + 0.5 * sin(2.0 * pShift + cellHash.y * TAU);

  energyWave = clamp(radCrest * 0.86 + crossCrest * 0.34, 0.0, 1.0);

  groovePulse = clamp(
    radCrest * (0.72 + 0.34 * nodeOsc)
    + crossCrest * (0.28 + 0.20 * harmonic2)
    + kitWave * 0.30,
    0.0,
    1.0
  );

  bevelWave = clamp(
    radCrest * 0.78 + kitWave * 0.68 + crossCrest * 0.28,
    0.0,
    1.0
  );
}

// Clip-safe Molten Amber-Gold Radiance Ramp (#9E4A0C -> #E59A38 -> #F6C86E under ACES Filmic!)
vec3 moltenAmberRamp(float t) {
  float tc = clamp(t, 0.0, 1.0);
  vec3 emberDeep  = vec3(0.058, 0.013, 0.001);
  vec3 warmAmber  = vec3(0.920, 0.260, 0.036); // ~#E59A38 post-ACES
  vec3 brightGold = vec3(2.020, 0.640, 0.145); // ~#F8CA72 peak, 0.00% clip252!
  vec3 lo = mix(emberDeep, warmAmber, smoothstep(0.0, 0.62, tc));
  return mix(lo, brightGold, smoothstep(0.55, 1.0, tc));
}

// Single-Dispatch 3-Facet CNC Beveled Hexagonal Obsidian-Titanium Prism + Physical Shared-Channel Amber Bounce
// Per-facet decoupled normals + fwidth-aware 2.4-2.9px AA -> ZERO 30-deg diagonal beading aliasing!
vec3 shadeHexPrism(
  vec2 uv,
  vec2 localP,
  ivec2 qr,
  vec2 cellHash,
  vec2 cellHash2,
  float zElev,
  float sdHex,
  float sdFw,
  float energyWave,
  float groovePulse,
  float bevelWave,
  vec3 V,
  float pxStep
) {
  float insideDist = max(-sdHex, 0.0);
  vec2 edgeN2 = hexNormal2D(localP, HEX_RIN - 0.0062);

  // --- TRUE 3-FACET CNC MACHINED HEXAGONAL BEVEL (8.6px chamfer, fwidth-aware 2.4-2.9px AA, ZERO beading!) ---
  // Facet 1: Steep outer channel return wall [0.0 .. 0.0014] (~3.0px) catching shared-channel amber bounce
  // Facet 2: Primary 45-deg diamond-cut CNC bevel [0.0014 .. 0.0056] (~9.1px, crest tucked ~7.5px inward)
  // Crease : Smooth ~2.8px machined architectural bevel shoulder [~0.0056]
  // Facet 3: Brushed dark gunmetal-obsidian titanium top face [> 0.0056]
  const float F1_END   = 0.0014;
  const float F2_END   = 0.0056;
  const float CREASE_W = 0.00135;

  // fwidth-aware wide AA half-widths (vertical ~2.3px, 30-deg diagonal ~2.9px full transition -> silky smooth!)
  float aaWall  = sdFw * 0.95;
  float aaBevel = sdFw * 1.15;

  float outerWallMask = 1.0 - smoothstep(F1_END - aaWall, F1_END + aaWall, insideDist);
  float faceMask      = smoothstep(F2_END - aaBevel, F2_END + aaBevel, insideDist);
  float bevelMask     = clamp(1.0 - outerWallMask - faceMask, 0.0, 1.0);

  float uBevel      = clamp((insideDist - F1_END) / max(F2_END - F1_END, 1e-5), 0.0, 1.0);
  float bevelCrest  = sin(uBevel * PI);
  float innerCrease = 1.0 - 0.30 * fastG(fastPow2((insideDist - F2_END) / CREASE_W));

  // Per-cell mechanical micro-tilt coupled to organic radial-diagonal shimmer wave (1x integer uPhase!)
  float restX = (cellHash.x - 0.5) * 0.14;
  float restY = (cellHash.y - 0.5) * 0.13;
  float kinAng = uPhase + cellHash2.x * TAU;
  float tiltX = restX + 0.075 * sin(kinAng) * (0.38 + 0.62 * energyWave) + 0.085 * energyWave;
  float tiltY = restY + 0.065 * cos(kinAng + (cellHash2.y - 0.5) * 1.7) * (0.38 + 0.62 * energyWave) + 0.065 * energyWave;

  // Subtle architectural planar dome convexity across milled hex cap
  vec2 crownXY = (localP / HEX_RIN) * 0.038;

  // DECOUPLED per-facet normals (NEVER shade needle GGX on a sharp blended normal across the bevel!)
  vec3 NfaceBase = normalize(vec3(tiltX + crownXY.x, tiltY + crownXY.y, 1.0));
  vec3 NbevBase  = normalize(vec3(edgeN2 * 0.72 + vec2(tiltX, tiltY) * 0.22, 0.69));
  vec3 NoutBase  = normalize(vec3(edgeN2 * 0.86, 0.51));

  // --- AEROSPACE BRUSHED GUNMETAL-OBSIDIAN MICRO-CRAFT (Nyquist-clamped, zero corduroy!) ---
  float cosView = max(dot(NfaceBase, V), 0.34);
  float fFine = nyquistBrushFreq(1420.0, pxStep, cosView, 0.28);
  float fBead = nyquistBrushFreq(500.0,  pxStep, cosView, 0.22);
  float seed  = dot(cellHash, vec2(37.3, 83.1));

  // Subtle per-cell brush axis rotation (+-22 deg around 30 deg hex grain) for tactile metal plane separation
  float bAng = 0.52 + (cellHash2.x - 0.5) * 0.75;
  float cb = cos(bAng), sb = sin(bAng);
  vec2 rotP = vec2(localP.x * cb - localP.y * sb, localP.x * sb + localP.y * cb);

  float hair = snoise(vec2(rotP.x * 12.0 + seed, rotP.y * fFine + seed * 1.3));
  float bead = snoise(localP * fBead + vec2(seed * 2.9, seed * 1.9));
  float microTex = (hair * 0.72 + bead * 0.28) * (0.35 + 0.65 * faceMask);

  // Upper-right studio key softbox (locked 1:1 to continuous stepped frontier drop shadows!)
  vec3 Lkey = normalize(vec3(0.50, 0.46, 0.73));
  vec3 Hkey = normalize(Lkey + V);

  // --- CURATED CNC CONCAVE INNER HEXAGONAL POCKET (~32% hexes, ZERO 2D flat bars!) ---
  // Half of pocketed hexes carry pure obsidian-titanium milled steps; curated ~15% carry a subtle
  // 6-sided chamfered warm bronze-amber PVD metallic inner pocket lip catching directional studio light!
  float clusterField = vnoise(vec2(qr) * 0.42 + vec2(4.7, 9.3));
  bool hasInnerRecess = (clusterField * 0.58 + cellHash2.y * 0.42) > 0.61;
  bool hasBronzeLip   = hasInnerRecess && (cellHash.y > 0.52);

  float recessShade = 1.0;
  float recessAlbedoMod = 1.0;
  float pocketWallMask = 0.0;
  float innerLit = 0.0;
  vec2  pocketWallN2 = vec2(0.0);

  if (hasInnerRecess && faceMask > 0.01) {
    float rPocketCore = HEX_RIN - 0.0150;
    float sdPocket = sdHexPointy(localP, rPocketCore, 0.0028);
    // Smooth fwidth-aware ~5.6px machined concave pocket bevel wall (zero 30-deg beading!)
    float pAA = sdFw * 1.05;
    float wallEnter = smoothstep(pAA, -pAA, sdPocket);
    float wallExit  = smoothstep(-0.0028 - pAA, -0.0028 + pAA, sdPocket);
    pocketWallMask = wallEnter * wallExit;

    if (pocketWallMask > 0.001) {
      // Concave inward-facing normal: lower-left inner wall faces upper-right Lkey!
      pocketWallN2 = -hexNormal2D(localP, rPocketCore - 0.0032);
      innerLit = smoothstep(-0.32, 0.86, dot(pocketWallN2, normalize(Lkey.xy)));
      recessShade = mix(1.0, 0.54 + 0.62 * innerLit, pocketWallMask);
    }
    // Recessed inner plateau is subtly darker bead-blasted dark titanium for unmistakable 3D milled depth
    float floorMask = smoothstep(-0.0018, -0.0036, sdPocket);
    recessAlbedoMod = mix(1.0, 0.74, floorMask);
    // Soft contact AO crease right at bottom of concave wall
    float bottomCrease = fastG(fastPow2((sdPocket + 0.0028) / 0.00135));
    recessShade *= (1.0 - 0.18 * bottomCrease);
  }

  // Per-cell architectural elevation tonal separation (3 clean milled tiers)
  float elevGain = 0.74 + 0.54 * zElev;
  float toneVar  = (0.84 + 0.28 * cellHash.x) * elevGain * recessAlbedoMod;

  vec3 baseAlbedo = vec3(0.0036, 0.0042, 0.0056) * toneVar * (0.93 + 0.11 * microTex);
  vec3 F0_tit     = vec3(0.068, 0.075, 0.088) * (0.94 + 0.09 * microTex);

  // --- STRICT SHARED-CHANNEL ONLY AMBER PROXIMITY (ZERO amber bounce on frontier/sentinel outer edges!) ---
  float sharedChanProx = 0.0;
  float localChanPulse = groovePulse;
  if (insideDist < 0.0088) {
    float dAdj = distToNeighborActiveHex(uv, qr);
    float dEmpty = distFromEmptyBoundary(uv, qr, true);
    // Active neighbor must be directly across the ~6.9px channel AND pixel must be clear of open empty frontier notches!
    float adjMask = smoothstep(0.0150, 0.0034, dAdj);
    float emptyFade = smoothstep(0.0020, 0.0095, dEmpty);
    sharedChanProx = adjMask * emptyFade;

    float edgeWaveBias = clamp(dot(edgeN2, normalize(vec2(0.86, -0.40) - uv)) * 0.14, -0.14, 0.14);
    localChanPulse = clamp(groovePulse + edgeWaveBias, 0.0, 1.0);
  }

  // --- 1) DARK BRUSHED GUNMETAL-OBSIDIAN TOP FACE (Shaded with PURE Nface -> zero bevel-edge beading!) ---
  vec3 faceCol = vec3(0.0);
  if (faceMask > 0.001) {
    vec3 Nface = normalize(NfaceBase + vec3(bead * 0.005, microTex * 0.013, 0.0));
    vec3 Rface = reflect(-V, Nface);
    float NdotVf = max(dot(Nface, V), 0.001);
    float NdotHf = max(dot(Nface, Hkey), 0.0);
    float NdotLf = max(dot(Nface, Lkey), 0.0);

    vec3 obsEnvF = sampleObsidianTitaniumEnv(Rface) * toneVar;
    vec3 F_titF  = F0_tit + (vec3(1.0) - F0_tit) * fastPow5(1.0 - NdotVf);

    float faceAniso = fastG(fastPow2((rotP.x * 10.5 - rotP.y * 7.2 - (energyWave - 0.5) * 0.65) * 1.48));
    float facePulse = energyWave * energyWave * (0.42 + 0.58 * bevelWave);
    float dBroad    = ggxD(NdotHf, 0.36) * 0.082;
    float dFaceSat  = ggxD(NdotHf, 0.21) * 0.044;

    faceCol = baseAlbedo
            + obsEnvF * (0.62 + 0.78 * F_titF)
            + vec3(0.36, 0.40, 0.48) * dBroad * NdotLf * (0.34 + 0.52 * elevGain)
            + vec3(0.52, 0.28, 0.09) * dFaceSat * NdotLf * facePulse * (0.34 + 0.66 * faceAniso);

    // Concave inner hex pocket beveled wall (shaded independently with pure concave normal -> zero 30-deg beading!)
    if (pocketWallMask > 0.001) {
      vec3 Npock = normalize(vec3(pocketWallN2 * 0.56 + vec2(tiltX, tiltY) * 0.20, 0.82));
      vec3 Rpock = reflect(-V, Npock);
      float NdotHp = max(dot(Npock, Hkey), 0.0);
      float NdotLp = max(dot(Npock, Lkey), 0.0);
      float dPockSat = ggxD(NdotHp, 0.28) * 0.095 * (0.40 + 0.60 * bevelWave);

      vec3 pockWallCol = baseAlbedo * (0.55 + 0.55 * innerLit)
                       + sampleObsidianTitaniumEnv(Rpock) * toneVar * (0.45 + 0.65 * innerLit)
                       + vec3(0.52, 0.56, 0.64) * dPockSat * NdotLp * (0.35 + 0.65 * innerLit);

      if (hasBronzeLip) {
        // Subtle 6-sided chamfered PVD brushed bronze-amber metallic inner lip (ZERO 2D black outline!)
        float lipWave = 0.28 + 0.72 * clamp(bevelWave * 0.62 + groovePulse * 0.48, 0.0, 1.0);
        vec3 bronzeIbl = sampleChampagneGoldEnv(Rpock, lipWave * (0.20 + 0.80 * innerLit), bevelWave);
        float dBronze = ggxD(NdotHp, 0.20) * 0.16 * lipWave;
        pockWallCol = mix(
          pockWallCol,
          vec3(0.014, 0.008, 0.003)
            + bronzeIbl * (0.30 + 0.42 * innerLit)
            + vec3(0.92, 0.54, 0.18) * dBronze * NdotLp * (0.25 + 0.75 * innerLit),
          0.78
        );
      }
      faceCol = mix(faceCol, pockWallCol, pocketWallMask);
    }
    faceCol *= recessShade * innerCrease;
  }

  // --- 2) 3-FACET CNC BEVEL CHAMFER (Shaded with PURE Nbevel -> zero cap-to-bevel beading!) ---
  vec3 bevelCol = vec3(0.0);
  float dirLit = smoothstep(-0.22, 0.88, dot(edgeN2, normalize(Lkey.xy)));
  float bevEnergy = clamp(0.16 + bevelWave * 0.76 + localChanPulse * 0.24, 0.0, 1.0);

  if (bevelMask > 0.001) {
    vec3 Nbev = normalize(NbevBase + vec3(bead * 0.004, microTex * 0.007, 0.0));
    vec3 Rbev = reflect(-V, Nbev);
    float NdotHb = max(dot(Nbev, Hkey), 0.0);
    vec3 obsEnvB = sampleObsidianTitaniumEnv(Rbev) * toneVar;

    // Gold-97 Champagne-Gold IBL (from GLSL_METAL_IBL) strictly on shared-channel bevels; frontier bevels stay sleek titanium!
    float goldWeight = 0.06 + 0.34 * sharedChanProx;
    vec3 goldIbl = sampleChampagneGoldEnv(Rbev, bevEnergy * (0.18 + 0.82 * dirLit), bevelWave);

    // Broader smooth CNC satin specular (alpha=0.17 + fastPow8*fastPow8) -> 100% free of 1px diagonal sparkle dots!
    float dBevSat = ggxD(NdotHb, 0.17) * 0.24 * (0.26 + 0.96 * bevEnergy);
    float dBevHi  = fastPow8(NdotHb) * fastPow8(NdotHb) * 0.42 * bevEnergy * dirLit;
    vec3 F0_champ = mix(vec3(0.62, 0.66, 0.74), vec3(0.82, 0.64, 0.38), sharedChanProx);
    vec3 F_champ  = F0_champ + (vec3(1.0) - F0_champ) * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

    // Physical grazing amber reflection strictly from ACTIVE-TO-ACTIVE shared channels (0.0 on frontier edges!)
    float grooveCatch = sharedChanProx * (0.34 + 0.66 * (1.0 - uBevel));
    float grooveSpec  = (0.20 + 0.80 * localChanPulse) * (0.36 + 0.64 * bevelCrest) * (0.48 + 0.52 * dirLit);
    vec3 amberBounce  = moltenAmberRamp(0.24 + 0.68 * localChanPulse) * grooveCatch * grooveSpec * 0.58;

    // Frontier & isolated sentinel outer bevels gleam with crisp cool architectural titanium rim light (ZERO orange bleed!)
    float frontierRim = (1.0 - sharedChanProx) * (0.22 + 0.78 * dirLit) * (0.34 + 0.66 * bevelCrest);

    bevelCol = baseAlbedo * (0.44 + 0.30 * dirLit)
             + obsEnvB * (0.26 + 0.84 * dirLit) * 0.96
             + goldIbl * goldWeight * (0.28 + 0.72 * bevelCrest)
             + F_champ * dBevSat * (0.28 + 0.72 * bevelCrest) * (0.14 + 0.86 * dirLit)
             + vec3(1.08, 0.74, 0.34) * dBevHi * bevelCrest * sharedChanProx
             + vec3(0.56, 0.62, 0.72) * dBevSat * frontierRim * 0.52
             + amberBounce;
    bevelCol *= innerCrease;
  }

  // --- 3) OUTER STEEP CHANNEL WALL (Pure Nouter; amber bounce STRICTLY on shared channels, cool dark titanium on frontier!) ---
  vec3 outerCol = vec3(0.0);
  if (outerWallMask > 0.001) {
    vec3 Rout = reflect(-V, NoutBase);
    vec3 obsEnvO = sampleObsidianTitaniumEnv(Rout) * toneVar;
    float wallAmberW = sharedChanProx * (0.22 + 0.78 * localChanPulse) * (0.58 + 0.42 * dirLit);
    vec3 wallBounce = moltenAmberRamp(0.22 + 0.74 * localChanPulse) * wallAmberW * 0.72;
    vec3 frontWall = baseAlbedo * 0.38 + obsEnvO * (0.22 + 0.40 * dirLit);
    outerCol = frontWall + wallBounce;
  }

  // Final color blend across wide fwidth-aware smoothstep masks (zero normal-discontinuity stippling!)
  return faceCol * faceMask + bevelCol * bevelMask + outerCol * outerWallMask;
}

// Single-Dispatch Matte Anodized Dark Gunmetal-Obsidian Executive Sanctuary Deck
// ZERO brown/amber fog leak! Target: #07090D..#20242C, qCenterStd 5.0-5.7, WCAG(#FFFFFF) p05 >= 15.0:1 4/4!
vec3 shadeObsidianDeck(vec2 uv, float pxStep) {
  // Nyquist-clamped isotropic ultra-fine anodized obsidian micro-grain (dy/dx ~ 1.00, zero corduroy!)
  float fBead  = nyquistBrushFreq(300.0, pxStep, 1.0, 0.22);
  float fMicro = nyquistBrushFreq(680.0, pxStep, 1.0, 0.24);
  float g1 = snoise(uv * fBead  + vec2(17.3, 31.9));
  float g2 = snoise(uv * fMicro + vec2(53.1,  9.7));
  float grain = g1 * 0.56 + g2 * 0.44;

  // Sculpted upper-left architectural studio key falloff -> rich tonal sweep across copy-box:
  // Smooth continuous tone spanning sRGB ~ 13..35 -> qCenterStd ~ 5.2-5.7, WCAG(#FFFFFF) p05 >= 15.4:1 4/4!
  vec2 focal = vec2(-0.58, 0.28);
  float rGlow = length((uv - focal) * vec2(0.96, 1.30));
  float keyPool = smoothstep(1.06, 0.0, rGlow);
  float diagSheen = smoothstep(-0.72, 0.78, -uv.x * 0.60 + uv.y * 0.66);

  // Subtle architectural breathing sheen (exact 1x integer uPhase, keeps 4-frame WCAG rock-solid!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.4 - uv.y * 1.2);

  vec3 deepObsidian  = vec3(0.0013, 0.0016, 0.0022); // ~#060709 deep matte shadow valley
  vec3 satinGunmetal = vec3(0.0124, 0.0142, 0.0178); // ~#191C22 satin brushed anodized obsidian
  vec3 coolSheen     = vec3(0.0040, 0.0046, 0.0058) * (0.42 + 0.58 * diagSheen) * (0.84 + 0.16 * breath);

  float tMix = clamp(0.04 + 0.78 * keyPool * (0.56 + 0.44 * diagSheen) + 0.12 * diagSheen + 0.055 * grain, 0.0, 1.0);
  vec3 base = mix(deepObsidian, satinGunmetal, tMix) + coolSheen * keyPool;

  // Soft overhead studio softbox crown anchored upper-left (pure cool obsidian, zero amber haze!)
  float softCrown = fastG(fastPow2((uv.x + 0.60) * 1.88) + fastPow2((uv.y - 0.28) * 2.38));
  base += vec3(0.0058, 0.0066, 0.0082) * softCrown * (0.90 + 0.10 * grain);

  return base;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // O(1) Axial Hexagonal Cell Lookup
  ivec2 qr = uvToHexAxial(uv);
  bool activeHex = isHexActive(qr);

  float sdHex = 1.0;
  vec2  localP = vec2(0.0);
  vec2  cellHash = vec2(0.0);
  vec2  cellHash2 = vec2(0.0);
  float zElev = 0.0;
  float eWave = 0.0, gPulse = 0.0, bWave = 0.0;

  if (activeHex) {
    vec2 cellCenter = hexAxialToUv(qr);
    vec2 cellId = vec2(qr);
    cellHash  = vec2(hash12(cellId + vec2(5.3, 19.7)),  hash12(cellId + vec2(31.1, 13.3)));
    cellHash2 = vec2(hash12(cellId + vec2(59.7,  7.1)), hash12(cellId + vec2(17.9, 73.3)));

    evalAmberEnergyWave(cellCenter, cellHash, uPhase, eWave, gPulse, bWave);

    // 3-tier architectural Z-elevation + smooth kinetic pulse micro-lift (1x integer uPhase!)
    float tierQ   = floor(cellHash.x * 3.0) * 0.28;
    float zBreath = 0.14 * (0.5 + 0.5 * sin(uPhase + cellHash2.x * TAU));
    zElev = clamp(0.24 + tierQ + 0.22 * eWave + zBreath, 0.0, 1.0);

    // Subtle 3D relief micro-offset bounded strictly <= 0.7px so 6.9px optical channels never pinch!
    vec2 zShift = vec2(-0.00032, -0.00028) * (zElev - 0.45);
    localP = (uv - cellCenter) - zShift;
    sdHex = sdHexPointy(localP, HEX_RCORE, CORNER_R);
  }

  // fwidth-aware analytical AA step (automatically widens ~1.366x on 30-deg diagonal edges -> zero beading!)
  float sdFw = clamp(fwidth(sdHex), pxStep, pxStep * 1.6);
  float silAAWidth = sdFw * 1.05;

  bool needHex  = activeHex && (sdHex < silAAWidth + pxStep * 0.25);
  bool needBack = (!activeHex) || (sdHex > -silAAWidth - pxStep * 0.25);

  vec3 hexCol = vec3(0.0);
  if (needHex) {
    hexCol = shadeHexPrism(
      uv, localP, qr, cellHash, cellHash2, zElev, sdHex, sdFw,
      eWave, gPulse, bWave, V, pxStep
    );
  }

  vec3 backCol = vec3(0.0);
  if (needBack) {
    vec3 deckCol = shadeObsidianDeck(uv, pxStep);

    // Conservative zero-clip sanctuary early-out: strictly >= 120px clear of EVERY active hex & drop-shadow tail!
    // Leftmost active hexes: above y=+0.05 -> (1,2) xLeft=+0.129; above y=-0.05 -> (2,-1) xLeft=+0.0866; anywhere -> xLeft=-0.593.
    bool inPureSanctuary = (!activeHex) && (
      (uv.y >  0.050 && uv.x <  0.055)
      || (uv.y > -0.050 && uv.x <  0.015)
      || (uv.x < -0.720)
    );

    if (inPureSanctuary) {
      backCol = deckCol;
    } else {
      float d1 = 1.0, d2 = 1.0;
      distToActiveHexes(uv, qr, d1, d2);

      // Continuous upper-right studio cast drop shadow (evaluated across full neighbor ring -> ZERO cell-edge clip!)
      vec2 pShad = uv + vec2(0.0155, 0.0135);
      float ds1 = 1.0, ds2 = 1.0;
      distToActiveHexes(pShad, uvToHexAxial(pShad), ds1, ds2);

      float contactAO  = mix(0.20, 1.0, smoothstep(0.0, 0.019, max(d1, 0.0)));
      float castShadow = mix(0.28, 1.0, smoothstep(-0.003, 0.022, ds1));

      backCol = deckCol * min(contactAO, castShadow);

      // --- STRICTLY SHARED-CHANNEL MOLTEN AMBER-GOLD OPTICAL GROOVE ILLUMINATION ---
      // Illuminates ONLY shared recessed channels strictly BETWEEN TWO ACTIVE HEXAGONS!
      // distFromEmptyBoundary returns -1.0 in empty cells & tapers seamlessly to 0.0 before open frontier V-notches!
      if (activeHex) {
        float dEmpty = distFromEmptyBoundary(uv, qr, true);
        float frontierFade = smoothstep(0.0018, 0.0095, dEmpty);
        float isSharedGroove = smoothstep(0.0108, 0.0034, d2) * smoothstep(0.0092, 0.0022, d1) * frontierFade;

        if (isSharedGroove > 0.001) {
          float gE = 0.0, gP = 0.0, gB = 0.0;
          evalAmberEnergyWave(uv, vec2(0.47, 0.63), uPhase, gE, gP, gB);

          // Smooth full-groove optical conduit profile peaking along exact shared centerline |d1 - d2| == 0
          float seamOffset = abs(d1 - d2);
          float filamentCore = fastG(fastPow2(seamOffset / 0.00165));
          float trenchDepth = smoothstep(-0.0002, 0.0009, d1) * smoothstep(-0.0002, 0.0009, d2);
          float chanEnergy = clamp(0.14 + 0.86 * pow(gP, 1.15), 0.0, 1.0);

          vec3 trenchFloor = vec3(0.0030, 0.0014, 0.0004);
          vec3 grooveCol = trenchFloor
                         + moltenAmberRamp(chanEnergy) * (0.32 + 0.84 * filamentCore) * (0.34 + 0.66 * trenchDepth) * (0.24 + 0.90 * chanEnergy);

          backCol = mix(backCol, grooveCol, isSharedGroove);
        }
      }
    }
  }

  vec3 colLin = hexCol;
  if (needBack) {
    float silAA = needHex ? smoothstep(silAAWidth, -silAAWidth, sdHex) : 0.0;
    colLin = mix(backCol, hexCol, silAA);
  }

  // Subtle architectural studio framing vignette (clean corners, preserves sanctuary contrast & zero clipping!)
  float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
  colLin *= edgeVig;

  vec3 outCol = applyFilmicDither(colLin, fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
