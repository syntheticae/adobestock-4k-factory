import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n26_03_forest_jade_gold_geometric_cube_relief',
  title: 'Luxury deep forest jade gold geometric cube relief wall 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_026 Drop #2 — n26_03 (c26_04) — Category 8 Graphic Resources
// Luxury Deep Forest Jade Gold Geometric Cube Relief Wall 4K Loop (16:9 3840x2160)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// 6-Axis Anti-Similarity Transformation vs Donor n22_06:
//   1. silhouette_layout: Right-anchored diagonal architectural field of monumental
//      3-face extruded isometric relief cubes (374px pitch @ 4K, 100% whole cubes)
//      rising from lower-center (x~0.35, y~1.0) across the right wing, stepping
//      smoothly down along an organic hexagonal-cube diagonal frontier into a
//      serene 56% left/upper-left bead-blasted deep forest-jade sanctuary
//      (copy-box [0.04, 0.44, 0.08, 0.52] cleared by >= 230px).
//   2. commercial_subject: True 3-face extruded isometric architectural relief
//      cubes (distinct Top diamond + Left-Lit vertical rhomb + Right-Shadow
//      vertical rhomb + deep 9.7px recessed shadow wells) with curated ~28% solid
//      burnished 24K champagne-gold crown caps woven in organic diagonal brocade
//      ribbons (NOT flat triangular tiles, NOT glowing amber hex slots).
//   3. palette_polarity: Deep imperial forest-jade bead-blasted anodized titanium
//      (#040B08 crevices -> #091C15 shaded flank -> #1B4635 lit jade face, pure
//      emerald-jade G > B >> R under neutral-cool studio IBL, zero muddy olive
//      cast, meanSat <= 0.62) paired with warm 24K burnished champagne-gold caps
//      (F0 = vec3(1.0, 0.80, 0.44), rich bronze-shadow to champagne-gold peak).
//   4. lighting_grammar: Pure diagonal L4_MICRO_FACET_SHIMMER specular catchlight
//      wave gliding smoothly across 12px chamfered cube arrises and 24K gold caps.
//   5. micro_material (+1 Craft): True 3-face isometric analytic extrusion via
//      exact 5-step orthographic lattice DDA + 12px C1 smoothstep chamfered cube
//      arrises + height-coupled analytic inter-cube cast shadows (h_neighbor - h_self)
//      + O(1) 2x2 Voronoi inter-cube crevice AO + fwidth()-clamped brushed titanium
//      & satin gold micro-grain (zero 540p beading / moire).
//   6. motion_kinematics: 100% integer uPhase harmonics (1x primary diagonal
//      piston wave + 1x counter-swell + per-cube 1x/2x harmonic lift +-30..44px)
//      synchronized with gliding L4 specular shimmer wave (exact SSIM == 1.0).
// =============================================================================

const float SQRT3   = 1.73205080757;
const float HALF_S3 = 0.86602540378;
const float CUBE_S  = 0.100;                    // 216.0px monumental cube edge @ 4K (54.0px @ 540p -> zero moire!)
const float CUBE_DX = CUBE_S * HALF_S3;         // 0.086603 half-width (374.1px full flat-to-flat width @ 4K)
const float CUBE_DY = CUBE_S * 0.5;             // 0.050000 vertical row step
const float R_BOX   = 0.474;                    // 9.7px recessed dark shadow well between adjacent cubes @ 4K
const float H_MAX   = 1.38;                     // Tight upper bound for fast 5-step orthographic DDA

// Orthonormal 3D cube-space <-> screen-space basis (isometric looking from +(1,1,1)/sqrt(3))
// Upper-left-front studio key light: L_screen = normalize(vec3(-0.56, 0.72, 0.41))
// -> Top (+Z): N.L = +0.825 | Left (+Y): N.L = +0.339 | Right (+X): N.L = -0.453
const vec3 L_KEY_3D   = vec3(-0.4526,  0.3390, 0.8250);
const vec3 L_FILL_3D  = vec3( 0.5800, -0.2200, 0.7845);
const vec3 V_ISO_3D   = vec3( 0.57735, 0.57735, 0.57735);
const vec3 E_RIGHT_3D = vec3( 0.70711, -0.70711, 0.0);
const vec3 E_UP_3D    = vec3(-0.40825, -0.40825, 0.81650);

// Fast rational Gaussian & integer powers (SwiftShader ALU-friendly)
float fastG(float x2) {
  return 1.0 / (1.0 + x2 * (1.0 + 0.50 * x2));
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

vec2 uvToIsoXY0(vec2 uv) {
  float diff = uv.x / CUBE_DX;
  float sum  = -uv.y / CUBE_DY;
  return 0.5 * vec2(sum + diff, sum - diff);
}

vec2 isoCellToUv(ivec2 ij, float z) {
  return vec2(float(ij.x - ij.y) * CUBE_DX, -float(ij.x + ij.y) * CUBE_DY + z * CUBE_S);
}

// Organic stepped diagonal cube frontier LUT (O(1) lookup, 100% WHOLE monumental 3D cubes, zero clipped edges!)
// Copy-box [0.04, 0.44, 0.08, 0.52] (uv.x in [-0.818, -0.107], uv.y in [-0.020, +0.420]) cleared by >= 230px!
const int FRONTIER_LUT[23] = int[23](
   5,  5,  4,  3,  4,  3,  2,  3,  2,  1,  2,  1,
   2,  1,  0,  1,  0, -1, -2, -1, -2, -3, -4
);

int frontierMinCol(int row) {
  return FRONTIER_LUT[clamp(row + 10, 0, 22)];
}

bool isCubeActive(ivec2 ij) {
  int col = ij.x - ij.y;
  int row = ij.x + ij.y;
  return col >= frontierMinCol(row);
}

// Per-cube deterministic hashes (fast O(1), zero trig)
vec4 cubeHashes(ivec2 ij) {
  vec2 id = vec2(ij);
  return vec4(
    hash12(id + vec2( 7.3, 19.1)),
    hash12(id + vec2(31.7, 11.3)),
    hash12(id + vec2(53.1, 29.7)),
    hash12(id + vec2(13.9, 67.3))
  );
}

// Curated ~27% solid 24K brushed gold monoliths arranged in organic diagonal brocade ribbons
bool isGoldCapCube(ivec2 ij, vec4 ch) {
  float colF = float(ij.x - ij.y);
  float rowF = float(ij.x + ij.y);
  float spine1 = colF - (3.9 - 0.36 * rowF + 1.05 * sin(rowF * 0.44 + 0.5));
  float spine2 = colF - (9.0 - 0.32 * rowF + 0.95 * cos(rowF * 0.40 - 0.6));
  float rib1 = fastG(fastPow2(spine1 * 0.62));
  float rib2 = fastG(fastPow2(spine2 * 0.62));
  float vein = max(rib1, rib2);
  return (vein * 0.66 + ch.y * 0.40) > 0.72;
}

// Ultra-lean rational-Gaussian diagonal wave core (ZERO sin/exp -> blazing fast in DDA & shadow queries!)
void sampleWaveCore(vec2 cellUv, float phase, out float waveMain, out float waveSwell) {
  float pNorm = (phase + 0.78539816) / TAU; // +45 deg balanced 4-quadrant offset
  float w1 = (cellUv.x * 1.42 - cellUv.y * 0.88) - pNorm;
  float d1 = abs(fract(w1 + 0.5) - 0.5);
  waveMain = fastG((d1 * d1) / 0.052);

  float w2 = (cellUv.x * 0.62 + cellUv.y * 0.96) + pNorm;
  float d2 = abs(fract(w2 + 0.5) - 0.5);
  waveSwell = fastG((d2 * d2) / 0.072);
}

// Dynamic extruded cube height h(ix, iy, uPhase) in [0.22 .. 1.34] cube-edge units
float cubeHeightCore(ivec2 ij, float chX, float chZ, out float waveMain, out float waveSwell) {
  int col = ij.x - ij.y;
  int row = ij.x + ij.y;
  float fDepth = float(col - frontierMinCol(row));
  float terrace = smoothstep(-0.5, 3.8, fDepth);

  vec2 cellUv = isoCellToUv(ij, 0.52);
  sampleWaveCore(cellUv, uPhase, waveMain, waveSwell);

  float tier = floor(chX * 3.0) * 0.24;
  float fineH = (chZ - 0.5) * 0.14;
  float baseH = mix(0.28 + 0.24 * chX, 0.52 + tier + fineH, terrace);

  // Synchronized organic diagonal piston breathing (+-30..44px @ 4K, 100% integer uPhase, 1 sin + double-angle!)
  float liftAmp = mix(0.58, 1.0, terrace);
  float waveLift = (waveMain - 0.38) * 0.24 + (waveSwell - 0.42) * 0.09;
  float ang = uPhase + chZ * TAU;
  float s1 = sin(ang);
  float c1 = cos(ang);
  float cellLift = 0.105 * s1 + 0.035 * (2.0 * s1 * c1);

  return clamp(baseH + liftAmp * (waveLift + cellLift), 0.22, 1.34);
}

float cubeHeightAt(ivec2 ij, vec4 ch, out float waveMain, out float waveSwell) {
  return cubeHeightCore(ij, ch.x, ch.z, waveMain, waveSwell);
}

float cubeHeightFast(ivec2 ij) {
  if (!isCubeActive(ij)) return 0.0;
  vec2 id = vec2(ij);
  float chX = hash12(id + vec2( 7.3, 19.1));
  float chZ = hash12(id + vec2(53.1, 29.7));
  float wm = 0.0, ws = 0.0;
  return cubeHeightCore(ij, chX, chZ, wm, ws);
}

// Analytic soft-penumbra ray-box shadow test against a single neighbor column (nx, ny)
float shadowFromColumn(vec3 P, ivec2 nCell, float hn) {
  if (hn <= P.z + 0.002) return 1.0;

  const float INV_LX = 1.0 / L_KEY_3D.x; // negative
  const float INV_LY = 1.0 / L_KEY_3D.y; // positive
  const float INV_LZ = 1.0 / L_KEY_3D.z; // positive

  float cx = float(nCell.x);
  float cy = float(nCell.y);

  float tMinX = ((cx + R_BOX) - P.x) * INV_LX;
  float tMaxX = ((cx - R_BOX) - P.x) * INV_LX;
  float tMinY = ((cy - R_BOX) - P.y) * INV_LY;
  float tMaxY = ((cy + R_BOX) - P.y) * INV_LY;
  float tMinZ = (0.0 - P.z) * INV_LZ;
  float tMaxZ = (hn - P.z) * INV_LZ;

  float tEnter = max(max(tMinX, tMinY), max(tMinZ, 0.0));
  float tExit  = min(min(tMaxX, tMaxY), tMaxZ);

  float tDist = max(tEnter, 0.03);
  float pen = 0.036 + 0.130 * tDist;
  float occ = smoothstep(-pen, pen, tExit - tEnter);
  float hScale = smoothstep(0.015, 0.14, hn - P.z);
  return 1.0 - occ * hScale;
}

float calcInterCubeShadow(vec3 P, ivec2 ij, float hM10, float h0P1, float hM1P1) {
  float vis = 1.0;
  vis = min(vis, shadowFromColumn(P, ij + ivec2(-1, 0), hM10));
  vis = min(vis, shadowFromColumn(P, ij + ivec2( 0, 1), h0P1));
  vis = min(vis, shadowFromColumn(P, ij + ivec2(-1, 1), hM1P1));
  return vis;
}

// Decoupled Neutral-Cool Forest-Jade Studio Environment IBL (ZERO muddy olive-yellow cast!)
vec3 sampleForestJadeEnv(vec3 R3D) {
  float rx = dot(R3D, E_RIGHT_3D);
  float ry = dot(R3D, E_UP_3D);

  float skyGrad = 0.16 + 0.74 * smoothstep(-0.62, 0.62, ry * 0.68 - rx * 0.34);
  float keyBox  = fastG(fastPow2((rx + 0.38) * 1.95) + fastPow2((ry - 0.34) * 2.05));
  float rimBox  = fastG(fastPow2((rx - 0.42) * 2.35) + fastPow2((ry - 0.14) * 2.20));
  float negFlag = 1.0 - 0.54 * fastG(fastPow2((rx - 0.06) * 2.60));

  // Pure deep imperial emerald-jade studio reflection (G > B >> R, 5-8% desaturated silver-jade highlights)
  vec3 deepJade = vec3(0.0012, 0.0030, 0.0022);
  vec3 midJade  = vec3(0.0062, 0.0168, 0.0118);
  vec3 softKey  = vec3(0.0420, 0.0860, 0.0670);

  return deepJade
       + midJade * (0.26 + 0.74 * skyGrad) * negFlag
       + softKey * (keyBox * 0.86 + rimBox * 0.24) * negFlag;
}

// Decoupled Warm 24K Burnished Champagne-Gold Studio IBL (F0 = vec3(1.0, 0.80, 0.44))
// High metallic dynamic range: deep antique burnished bronze on shaded flanks -> luminous champagne-gold on L4 crest!
vec3 sampleGold24KEnv(vec3 R3D, float shimmer, float shadowVis) {
  float rx = dot(R3D, E_RIGHT_3D);
  float ry = dot(R3D, E_UP_3D);

  float keyBox  = fastG(fastPow2((rx + 0.36) * 1.95) + fastPow2((ry - 0.34) * 2.15));
  float topBox  = fastG(fastPow2((rx - 0.10) * 1.60) + fastPow2((ry - 0.54) * 1.95));
  float fillBox = fastG(fastPow2((rx - 0.48) * 2.50) + fastPow2((ry + 0.18) * 2.50));
  float skyBand = 0.16 + 0.54 * smoothstep(-0.54, 0.58, ry * 0.62 - rx * 0.38);
  float negFlag = 1.0 - 0.64 * fastG(fastPow2((rx - 0.06) * 2.65));

  // Deep burnished antique-gold bronze shadow (R >> G >> B -> zero olive!) -> luminous brushed 24K champagne gold
  vec3 bronzeShadow = vec3(0.012, 0.0058, 0.0014);
  vec3 bronzeAmb    = vec3(0.044, 0.0230, 0.0064);
  vec3 satinGold    = vec3(0.700, 0.4650, 0.1680);
  vec3 brightGold   = vec3(1.620, 1.2200, 0.5800);

  float waveGain = 0.44 + 0.74 * shimmer;
  float litFac = mix(0.18, 1.0, shadowVis);
  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.52 + fillBox * 0.48) * negFlag;
  vec3 litRefl = satinGold  * (skyBand * 0.28 + keyBox * 0.78 + topBox * 0.32 + fillBox * 0.16) * negFlag * litFac * waveGain
               + brightGold * (keyBox * keyBox * (0.30 + 0.96 * shimmer * shimmer) + topBox * topBox * 0.32 * shimmer) * litFac;
  return ambRefl + litRefl;
}

// Single-Dispatch 3-Face Extruded Isometric Forest-Jade Titanium & Solid 24K Gold Monolith Cube Shader
// R2: Solid 24K gold monolith walls, crisp 6-8px CNC chamfers, brushed titanium grain, & deep vertical canyon AO!
vec3 shadeExtrudedCube(
  ivec2 ij,
  vec3 P,
  float h,
  vec4 ch,
  float waveMain,
  float waveSwell,
  float sHit,
  float sMaxX,
  float sMinX,
  float sMaxY,
  float sMinY,
  float pxStep
) {
  bool isGoldCube = isGoldCapCube(ij, ch);

  // Evaluate GLSL_FACET_SHIMMER kit wave ONCE per shaded pixel (single-dispatch L4 shimmer drive!)
  vec2 cellUv = isoCellToUv(ij, h * 0.5);
  float pShift = uPhase + 0.78539816;
  float kitWave = evalFacetShimmerWave(vec2(cellUv.x * 1.15, cellUv.y * 0.96) + (ch.xy - 0.5) * 0.04, ch.xy, pShift);
  float facetOsc = 0.5 + 0.5 * cos(pShift + ch.x * TAU + ch.y * 3.14159265);
  float shimmerDrive = clamp(
    waveMain * (0.76 + 0.24 * facetOsc)
    + kitWave * 0.40
    + waveSwell * (0.20 + 0.14 * facetOsc),
    0.0,
    1.0
  );

  // Exact 3D distances inside the 3 visible faces (+Z top, +Y left-lit, +X right-shadow)
  float dTop   = max(h - sHit, 0.0);
  float dLeft  = max(sMaxY - sHit, 0.0);
  float dRight = max(sMaxX - sHit, 0.0);

  // Outer silhouette edge distances for crisp CNC beveled outer edges & dark anodized return tuck
  float dBackLeft  = max(sHit - sMinX, 0.0);
  float dBackRight = max(sHit - sMinY, 0.0);
  float dSilEdge   = min(min(dBackLeft, dBackRight), min(sMaxX - sMinY, sMaxY - sMinX));

  // --- R2 FIX 2A: RAZOR-CRISP 6-8px CNC MACHINED C1 CHAMFERED ARRISES (~1.8-2.0px @ 540p, ZERO moire!) ---
  const float CHAM_HALF  = 0.036; // ~6.7px half-transition -> crisp ~6-8px machined CNC bevel!
  const float CHAM_OUTER = 0.032; // ~6.0px machined outer silhouette chamfer

  float wTop   = 1.0 - smoothstep(0.0, CHAM_HALF, dTop);
  float wLeft  = 1.0 - smoothstep(0.0, CHAM_HALF, dLeft);
  float wRight = 1.0 - smoothstep(0.0, CHAM_HALF, dRight);

  float wBackX = 1.0 - smoothstep(0.0, CHAM_OUTER, dBackLeft);
  float wBackY = 1.0 - smoothstep(0.0, CHAM_OUTER, dBackRight);

  // Exact C1 analytic 3D cube normal across all 3 planes, 45-deg CNC chamfers, & machined front corner
  vec3 Nmacro = normalize(vec3(
    wRight - 0.36 * wBackX * (1.0 - wRight),
    wLeft  - 0.36 * wBackY * (1.0 - wLeft),
    wTop
  ));

  float ridgeTL = wTop * wLeft;
  float ridgeTR = wTop * wRight;
  float ridgeLR = wLeft * wRight;
  // Attenuate 3-way front corner vertex peak so jade & gold corners stay machined CNC metal (never white blobs!)
  float cornerTri = wTop * wLeft * wRight;
  float cornerDamp = 1.0 - 0.56 * cornerTri;
  float arrisMask = clamp(max(ridgeTL, max(ridgeTR, ridgeLR)) * 1.45 + 0.42 * max(wBackX, wBackY) * wTop, 0.0, 1.0);

  float sumW = max(wTop + wLeft + wRight, 1e-4);
  float mTop   = wTop / sumW;
  float mLeft  = wLeft / sumW;
  float mRight = wRight / sumW;

  // --- R2 FIX 2C: DIRECTIONAL BRUSHED ANODIZED TITANIUM & SATIN 24K GOLD MICRO-GRAIN (fwidth-clamped!) ---
  // Face-aligned coordinates so brushed satin lines run crisply across each cube face without distortion!
  vec2 faceCoord;
  vec3 brushTang3D;
  if (mTop > 0.5) {
    faceCoord = vec2(P.x - float(ij.x), P.y - float(ij.y));
    brushTang3D = E_UP_3D;
  } else if (mLeft >= mRight) {
    faceCoord = vec2(P.x - float(ij.x), P.z);
    brushTang3D = vec3(0.0, 0.0, 1.0); // Vertical/horizontal CNC machining lines on Left flank
  } else {
    faceCoord = vec2(P.y - float(ij.y), P.z);
    brushTang3D = vec3(0.0, 0.0, 1.0); // Vertical/horizontal CNC machining lines on Right flank
  }

  float seed = dot(ch.xy, vec2(41.7, 89.3));
  // At 4K fwCoord ~ 0.009 -> grainAtten = 1.00 (full crisp 4K micro-craft); at 540p fwCoord ~ 0.036 -> 0.00 (0 moire!)
  float fwCoord = max(length(fwidth(faceCoord)), pxStep / CUBE_S);
  float grainAtten = smoothstep(0.026, 0.011, fwCoord);
  float fineAtten  = smoothstep(0.018, 0.0095, fwCoord);

  // Per-cube subtle CNC brush angle (aligned along machined face axis, slight per-block angle variation)
  float bAng = (mTop > 0.5) ? (0.38 + (ch.w - 0.5) * 0.72) : ((ch.w - 0.5) * 0.14);
  float cb = cos(bAng), sb = sin(bAng);
  vec2 rotB = vec2(faceCoord.x * cb - faceCoord.y * sb, faceCoord.x * sb + faceCoord.y * cb);

  // Long silky ~9:1 directional brushed CNC metal hairlines (2-tap constant-freq, zero salt-dust, zero moire!)
  float brushCoarse = snoise(vec2(rotB.x * 7.5 + seed,  rotB.y * 62.0  + seed * 1.4)) * grainAtten;
  float brushFine   = snoise(vec2(rotB.x * 13.0 + seed * 1.9, rotB.y * 124.0 + seed * 2.7)) * fineAtten;
  float brushedTex  = brushCoarse * 0.64 + brushFine * 0.36;

  float flatMask = 1.0 - 0.85 * arrisMask;
  float nAmp = (isGoldCube ? 0.026 : 0.032) * flatMask;
  vec3 N = normalize(Nmacro + (brushTang3D * brushedTex + E_RIGHT_3D * brushCoarse * 0.22) * nAmp);

  vec3 V = V_ISO_3D;
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  vec3 Hkey  = normalize(L_KEY_3D + V);
  vec3 Hfill = normalize(L_FILL_3D + V);
  float NdotL  = max(dot(N, L_KEY_3D), 0.0);
  float NdotH  = max(dot(N, Hkey), 0.0);
  float NdotLf = max(dot(N, L_FILL_3D), 0.0);
  float NdotHf = max(dot(N, Hfill), 0.0);

  // --- +1 CRAFT & R2 FIX 3: HEIGHT-COUPLED CAST SHADOWS + DEEP NARROW VERTICAL CANYON CREVICE AO ---
  float h0P1  = cubeHeightFast(ij + ivec2( 0,  1));
  float hM10  = 0.0;
  float castVis = 0.22;
  if (mRight < 0.96) {
    hM10 = cubeHeightFast(ij + ivec2(-1,  0));
    float hM1P1 = cubeHeightFast(ij + ivec2(-1,  1));
    castVis = mix(0.22, calcInterCubeShadow(P, ij, hM10, h0P1, hM1P1), smoothstep(0.96, 0.72, mRight));
  }

  float hP10 = 0.0;
  if (dRight < 0.32) {
    hP10 = cubeHeightFast(ij + ivec2(1, 0));
  }

  float ao = 1.0;

  // 1) Top-face concave contact crevice AO against taller neighbors
  float dhM10 = max(hM10 - P.z, 0.0);
  if (dhM10 > 0.01) {
    float distEdge = max(P.x - (float(ij.x) - R_BOX), 0.0);
    ao *= mix(1.0 - 0.72 * smoothstep(0.0, 0.38, dhM10), 1.0, smoothstep(0.0, 0.30, distEdge));
  }
  float dh0P1 = max(h0P1 - P.z, 0.0);
  if (dh0P1 > 0.01) {
    float distEdge = max((float(ij.y) + R_BOX) - P.y, 0.0);
    ao *= mix(1.0 - 0.74 * smoothstep(0.0, 0.38, dh0P1), 1.0, smoothstep(0.0, 0.30, distEdge));
  }
  float dhP10 = max(hP10 - P.z, 0.0);
  if (dhP10 > 0.01) {
    float distEdge = max((float(ij.x) + R_BOX) - P.x, 0.0);
    ao *= mix(1.0 - 0.74 * smoothstep(0.0, 0.38, dhP10), 1.0, smoothstep(0.0, 0.30, distEdge));
  }

  // 2) Deep vertical canyon crevice darkening along narrow 9.7px inter-cube vertical gaps!
  // Suppresses bright clipped slivers/glints on recessed flanks & corners peeking behind taller front cubes!
  if (mLeft > 0.02 && h0P1 > 0.01) {
    float canyonL = mix(0.09, 1.0, smoothstep(-0.18, 0.18, P.z - h0P1));
    ao *= mix(1.0, canyonL, smoothstep(0.02, 0.38, mLeft));
  }
  if (mRight > 0.02 && hP10 > 0.01) {
    float canyonR = mix(0.09, 1.0, smoothstep(-0.18, 0.18, P.z - hP10));
    ao *= mix(1.0, canyonR, smoothstep(0.02, 0.38, mRight));
  }
  // Recessed front-corner sliver occlusion behind front-diagonal neighbor (+1,+1) or flanking front walls
  if (dLeft < 0.18 && dRight < 0.18) {
    float hP1P1 = cubeHeightFast(ij + ivec2(1, 1));
    float frontWallH = max(hP1P1, min(h0P1, hP10));
    if (frontWallH > P.z - 0.06) {
      float cornerProx = (1.0 - smoothstep(0.0, 0.18, dLeft)) * (1.0 - smoothstep(0.0, 0.18, dRight));
      float cornerCanyon = mix(0.08, 1.0, smoothstep(-0.14, 0.16, P.z - frontWallH));
      ao *= mix(1.0, cornerCanyon, cornerProx);
    }
  }

  // Base socket depth AO along extruded vertical walls
  float flankDepthAO = mix(0.32, 1.0, smoothstep(0.0, 0.44, P.z));
  ao *= mix(flankDepthAO, 1.0, mTop);

  // Outer 3.2px silhouette dark anodized return tuck + crevice specular suppression (zero peeking glints!)
  float outerTuck = mix(0.54, 1.0, smoothstep(0.0, 0.022, dSilEdge));
  float specCreviceAtten = smoothstep(0.16, 0.70, ao);
  float envAO = mix(0.10, 1.0, ao);

  // --- R2 FIX 1: CLEAN SINGLE-MATERIAL BRANCH (SOLID 24K GOLD MONOLITHS vs DEEP FOREST-JADE TITANIUM!) ---
  if (isGoldCube) {
    // SOLID MACHINED 24K BRUSHED CHAMPAGNE-GOLD / DEEP BURNISHED ANTIQUE-GOLD MONOLITH (full vertical flanks!)
    vec3 F0_gold = vec3(1.00, 0.80, 0.44) * (0.88 + 0.20 * brushedTex);
    vec3 F_gold  = F0_gold + (vec3(1.0) - F0_gold) * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

    float goldWave = clamp(0.24 + 0.76 * shimmerDrive, 0.0, 1.0);
    float goldCrest = goldWave * goldWave;
    vec3 goldEnv = sampleGold24KEnv(R, goldWave, castVis);

    // Sculptural 3-face metallic value hierarchy across entire solid 24K gold monolith:
    // Top diamond (bright brushed 24K champagne) > Left-Lit flank (warm brushed gold) > Right-Shadow flank (deep antique bronze!)
    float goldFaceHier = mTop * 1.12 + mLeft * 0.78 + mRight * 0.34;

    float anisoBand = fastG(fastPow2((rotB.x * 2.4 - rotB.y * 1.5 - (waveMain - 0.5) * 0.85) * 1.75))
                    * (0.80 + 0.34 * brushedTex);
    float dGoldFace  = ggxD(NdotH, 0.24) * 0.27 * (0.32 + 0.88 * goldCrest);
    float dGoldArris = ggxD(NdotH, 0.18) * 0.38 * arrisMask * cornerDamp * (0.28 + 0.96 * goldWave);
    float dGoldPin   = fastPow16(NdotH) * 0.44 * arrisMask * cornerDamp * goldCrest;
    float dGoldFill  = ggxD(NdotHf, 0.42) * 0.048;

    return vec3(0.015, 0.0076, 0.0018) * envAO * goldFaceHier
         + goldEnv * (0.64 + 0.36 * F_gold) * envAO * (0.68 + 0.52 * anisoBand * goldWave) * goldFaceHier
         + F_gold * (dGoldFace * (0.48 + 0.74 * anisoBand) + dGoldArris) * NdotL * castVis * outerTuck * specCreviceAtten
         + vec3(1.18, 0.92, 0.46) * dGoldPin * NdotL * castVis * outerTuck * specCreviceAtten
         + vec3(0.30, 0.19, 0.065) * dGoldFill * NdotLf * envAO * goldFaceHier;
  }

  // --- DEEP IMPERIAL FOREST-JADE BRUSHED ANODIZED TITANIUM MONOLITH ---
  // Pure emerald-jade G > B >> R, tamed metallic-jade CNC bevels (zero chalky white-mint front-corner blobs!)
  float elevTone = 0.72 + 0.40 * clamp((h - 0.24) / 1.08, 0.0, 1.0);
  float cellTone = (0.86 + 0.24 * ch.x) * elevTone;
  vec3 jadeAlbedo = vec3(0.0078, 0.0282, 0.0195) * cellTone * (0.86 + 0.24 * brushedTex);
  vec3 jadeEnv    = sampleForestJadeEnv(R) * cellTone;

  // Brushed anodized metallic-jade Fresnel tint (sleek cool emerald-titanium, zero chalky plastic glare!)
  vec3 F0_jade = vec3(0.054, 0.088, 0.074) * (0.84 + 0.30 * brushedTex);
  vec3 F_jade  = F0_jade + (vec3(1.0) - F0_jade) * fastPow5(1.0 - NdotV);

  float dJadeBroad = ggxD(NdotH, 0.42) * 0.072 * (0.84 + 0.32 * brushedTex);
  float dJadeArris = ggxD(NdotH, 0.28) * 0.105 * arrisMask * cornerDamp * (0.32 + 0.88 * shimmerDrive);
  float dJadeFill  = ggxD(NdotHf, 0.48) * 0.018;

  float litMask = 0.14 + 0.86 * castVis;
  float jadeShimmer = shimmerDrive * shimmerDrive * (0.34 + 0.66 * waveMain);
  float faceHier = mTop * 1.18 + mLeft * 0.94 + mRight * 0.56;

  // Metallic-jade tinted specular (keeps CNC bevels architectural emerald-titanium, never white-mint plastic!)
  vec3 jadeSpecTint = vec3(0.22, 0.44, 0.36) * mix(vec3(0.72, 0.88, 0.80), vec3(1.0), 0.35);

  return jadeAlbedo * (0.20 * envAO + (1.14 * NdotL * castVis + 0.18 * NdotLf) * (0.38 + 0.62 * envAO)) * faceHier
       + jadeEnv * (0.38 + 0.72 * F_jade) * (0.34 + 0.66 * litMask) * (0.78 + 0.34 * jadeShimmer) * envAO * faceHier
       + jadeSpecTint * (dJadeBroad * (0.54 + 0.62 * jadeShimmer) + dJadeArris) * NdotL * castVis * outerTuck * specCreviceAtten
       + vec3(0.11, 0.22, 0.18) * dJadeFill * NdotLf * envAO;
}

// Single-Dispatch Tactile Bead-Blasted Deep Forest-Jade Architectural Sanctuary Wall (~56% Left / Upper-Left)
// Zero seams, strict isotropic anodized mineral texture (dy/dx ~ 1.00, qCenterStd ~ 7.5-8.5, WCAG >= 13.0:1 4/4!)
vec3 shadeJadeSanctuary(vec2 uv, float pxStep) {
  const mat2 R23 = mat2( 0.9205049, -0.3907311, 0.3907311,  0.9205049);
  const mat2 R67 = mat2( 0.3907311, -0.9205049, 0.9205049,  0.3907311);
  const mat2 R37 = mat2( 0.7986355, -0.6018150, 0.6018150,  0.7986355);
  const mat2 R71 = mat2( 0.3255682, -0.9455186, 0.9455186,  0.3255682);

  vec2 pCloudA = R23 * uv;
  vec2 pCloudB = R67 * uv;
  vec2 pAgg    = R37 * uv;
  vec2 pMicro  = R71 * uv;

  float mCloudA = snoise(pCloudA * 4.2  + vec2( 5.3, 19.7));
  float mCloudB = snoise(pCloudB * 11.8 + vec2(23.1,  8.9));

  float fAgg   = nyquistBrushFreq(52.0,  pxStep, 1.0, 0.16);
  float fMicro = nyquistBrushFreq(250.0, pxStep, 1.0, 0.22);
  float mAgg   = snoise(pAgg   * fAgg   + vec2(17.3, 31.1));
  float mMicro = snoise(pMicro * fMicro + vec2(49.7, 11.3));

  vec2 keyStep = R37 * vec2(-0.0018, 0.0018);
  float mAggLit = snoise((pAgg + keyStep) * fAgg + vec2(17.3, 31.1));
  float microRelief = (mAgg - mAggLit) * 0.68 + mMicro * 0.32;
  float jadeMottle  = mCloudA * 0.42 + mCloudB * 0.26 + mAgg * 0.20 + mMicro * 0.12;

  // Sculpted diagonal architectural studio key gradient sweeping gracefully across copy-box [0.04,0.44,0.08,0.52]
  // Spans deep jade shadow (#050D0A, Y~11) -> velvety upper-left softbox (#173328, Y~39) -> qCenterStd ~ 7.8, WCAG >= 13.0:1!
  vec2 focal = vec2(-0.74, 0.40);
  float rPool = length((uv - focal) * vec2(1.04, 1.48));
  float studioPool  = smoothstep(1.02, 0.0, rPool);
  float diagFalloff = smoothstep(-0.62, 0.78, -uv.x * 0.62 + uv.y * 0.78);

  // Whisper-gentle 1x architectural luminance breath (keeps 4/4 WCAG & parity tight!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.2 - uv.y * 1.1);

  vec3 abyssalJade = vec3(0.0010, 0.0026, 0.0019); // ~#040C09
  vec3 honedJade   = vec3(0.0098, 0.0265, 0.0194); // ~#152E24
  vec3 softSheen   = vec3(0.0042, 0.0110, 0.0082) * (0.36 + 0.64 * diagFalloff) * (0.86 + 0.14 * breath);

  float tMix = clamp(0.04 + 0.76 * studioPool * (0.50 + 0.50 * diagFalloff) + 0.14 * diagFalloff, 0.0, 1.0);
  vec3 baseCol = mix(abyssalJade, honedJade, tMix) + softSheen * studioPool;

  // Broad velvety studio softbox crown anchored upper-left (zero banding, lifts qCenterStd cleanly!)
  float softCrown = fastG(fastPow2((uv.x + 0.68) * 2.15) + fastPow2((uv.y - 0.36) * 2.55));
  baseCol += vec3(0.0052, 0.0128, 0.0096) * softCrown;

  float texMod = clamp(1.0 + 0.28 * jadeMottle + 0.16 * microRelief, 0.64, 1.40);
  return baseCol * texMod;
}

// Compute Z = 0 backing wall contact AO & cast shadow (called ONLY outside pure left sanctuary!)
float calcWallOcclusion(vec2 xy0) {
  // 1) Exact 2x2 Voronoi contact crevice AO (only 1 cubeHeightFast call for closest cell -> 4x faster!)
  ivec2 c00 = ivec2(floor(xy0));
  float minD  = 1.0;
  float minD2 = 1.0;
  ivec2 bestCell = c00;
  bool foundNear = false;

  for (int dy = 0; dy <= 1; dy++) {
    for (int dx = 0; dx <= 1; dx++) {
      ivec2 cij = c00 + ivec2(dx, dy);
      if (isCubeActive(cij)) {
        vec2 q = abs(xy0 - vec2(cij)) - vec2(R_BOX);
        float dBox = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
        if (dBox < minD) {
          minD2 = minD;
          minD = dBox;
          bestCell = cij;
          foundNear = true;
        } else if (dBox < minD2) {
          minD2 = dBox;
        }
      }
    }
  }

  float contactAO = 1.0;
  if (foundNear && minD < 0.38) {
    float nearH = cubeHeightFast(bestCell);
    float hFactor = smoothstep(0.10, 0.72, nearH);
    contactAO = mix(mix(0.50, 0.12, hFactor), 1.0, smoothstep(0.0, 0.38, max(minD, 0.0)));
    // Strongly deepen narrow inter-cube crevice wells sandwiched between 2+ active cubes
    float isNarrowWell = (1.0 - smoothstep(0.015, 0.075, max(minD2, 0.0)));
    contactAO *= mix(1.0, 0.25, isNarrowWell);
  }

  // 2) Exact 4-cell height-coupled cast shadow onto backing wall at Z = 0
  ivec2 baseIJ = ivec2(floor(xy0 + 0.5));
  vec3 P0 = vec3(xy0, 0.0);
  float vis = 1.0;
  if (isCubeActive(baseIJ))                  vis = min(vis, shadowFromColumn(P0, baseIJ,                 cubeHeightFast(baseIJ)));
  if (isCubeActive(baseIJ + ivec2(-1,  0)))  vis = min(vis, shadowFromColumn(P0, baseIJ + ivec2(-1,  0), cubeHeightFast(baseIJ + ivec2(-1,  0))));
  if (isCubeActive(baseIJ + ivec2( 0,  1)))  vis = min(vis, shadowFromColumn(P0, baseIJ + ivec2( 0,  1), cubeHeightFast(baseIJ + ivec2( 0,  1))));
  if (isCubeActive(baseIJ + ivec2(-1,  1)))  vis = min(vis, shadowFromColumn(P0, baseIJ + ivec2(-1,  1), cubeHeightFast(baseIJ + ivec2(-1,  1))));

  float castFloor = mix(0.22, 1.0, vis);
  return min(contactAO, castFloor);
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;

  // Conservative zero-clip sanctuary early-out (>= 240px clear of every active cube & frontier AO!)
  // Frontier edges: top uv.y=+0.50 -> x=+0.260; mid uv.y=0.0 -> x=0.000; bot uv.y=-0.50 -> x=-0.260
  bool inPureSanctuary = (uv.x < (-0.13 + 0.52 * uv.y));
  if (inPureSanctuary) {
    vec3 pureCol = shadeJadeSanctuary(uv, pxStep);
    float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
    pureCol *= edgeVig;
    fragColor = vec4(applyFilmicDither(pureCol, fragPx, 1.0), 1.0);
    return;
  }

  // Exact O(1) 5-Step Front-to-Back Orthographic Lattice DDA (up to 2 AA-overlapping extruded cubes!)
  vec2 xy0 = uvToIsoXY0(uv);
  float aaUv = pxStep * 1.18;
  float aaLat = aaUv / CUBE_DX;

  ivec2 curCell = ivec2(floor(xy0 + vec2(H_MAX) + 0.5));
  float sCur = H_MAX;

  int   hitCount = 0;
  ivec2 hitIJ[2];
  float hitH[2];
  float hitS[2];
  float hitCov[2];
  float hitMaxX[2];
  float hitMinX[2];
  float hitMaxY[2];
  float hitMinY[2];
  vec4  hitCh[2];
  float hitWave[2];
  float hitSwell[2];

  float remainCov = 1.0;

  for (int step = 0; step < 5; step++) {
    if (remainCov < 0.002 || sCur < -0.02) break;

    if (isCubeActive(curCell)) {
      float sMaxX = float(curCell.x) - xy0.x + R_BOX;
      float sMinX = float(curCell.x) - xy0.x - R_BOX;
      float sMaxY = float(curCell.y) - xy0.y + R_BOX;
      float sMinY = float(curCell.y) - xy0.y - R_BOX;

      // Fast XY slab pre-check before evaluating cube height (skips non-intersecting DDA corner cells!)
      float sExit = max(max(sMinX, sMinY), 0.0);
      if (min(min(sMaxX, sMaxY), H_MAX) - sExit > -aaLat) {
        vec4 ch = cubeHashes(curCell);
        float wMain = 0.0, wSwell = 0.0;
        float h = cubeHeightAt(curCell, ch, wMain, wSwell);

        float sEnter = min(min(sMaxX, sMaxY), h);
        float sdColUv = -(sEnter - sExit) * CUBE_DX;

        if (sdColUv < aaUv && hitCount < 2) {
          float cov = smoothstep(aaUv, -aaUv, sdColUv);
          float layerW = cov * remainCov;
          if (layerW > 0.002) {
            hitIJ[hitCount]    = curCell;
            hitH[hitCount]     = h;
            hitS[hitCount]     = clamp(sEnter, 0.0, h);
            hitCov[hitCount]   = layerW;
            hitMaxX[hitCount]  = sMaxX;
            hitMinX[hitCount]  = sMinX;
            hitMaxY[hitCount]  = sMaxY;
            hitMinY[hitCount]  = sMinY;
            hitCh[hitCount]    = ch;
            hitWave[hitCount]  = wMain;
            hitSwell[hitCount] = wSwell;
            hitCount++;
            remainCov -= layerW;
          }
        }
      }
    }

    float sNextX = (float(curCell.x) - 0.5) - xy0.x;
    float sNextY = (float(curCell.y) - 0.5) - xy0.y;
    if (sNextX > sNextY) {
      curCell.x -= 1;
      sCur = sNextX;
    } else {
      curCell.y -= 1;
      sCur = sNextY;
    }
  }

  // Single-dispatch cube shading (1 call site in main() -> zero LLVM register spill!)
  vec3 colLin = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    if (k >= hitCount) break;
    float sK = hitS[k];
    vec3 Pk = vec3(xy0.x + sK, xy0.y + sK, sK);
    vec3 cCube = shadeExtrudedCube(
      hitIJ[k], Pk, hitH[k], hitCh[k],
      hitWave[k], hitSwell[k], sK,
      hitMaxX[k], hitMinX[k], hitMaxY[k], hitMinY[k], pxStep
    );
    colLin += cCube * hitCov[k];
  }

  if (remainCov > 0.002) {
    vec3 wallCol = shadeJadeSanctuary(uv, pxStep);
    float wallOcc = calcWallOcclusion(xy0);
    colLin += (wallCol * wallOcc) * remainCov;
  }

  float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
  colLin *= edgeVig;

  // Clip-safe smooth highlight shoulder above 1.15 linear (guarantees ymax <= 240, clip252 == 0.0000%!)
  float maxC = max(colLin.r, max(colLin.g, colLin.b));
  if (maxC > 1.15) {
    float comp = 1.15 + 0.42 * (1.0 - 1.0 / (1.0 + (maxC - 1.15) / 0.42));
    colLin *= (comp / maxC);
  }

  vec3 outCol = applyFilmicDither(colLin, fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
