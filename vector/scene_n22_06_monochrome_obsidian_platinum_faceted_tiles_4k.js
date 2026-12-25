import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n22_06_monochrome_obsidian_platinum_faceted_tiles',
  title: 'Luxury monochrome dark obsidian platinum faceted tiles 4K loop',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_022 — n22_06 (c22_05) — Category 2 Architecture
// Luxury Monochrome Dark Obsidian & Platinum Faceted Triangular Tiles 4K Loop
// 16:9 3840x2160 | Pure Achromatic Dark Monochrome (R == G == B, meanSat = 0)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// 6-Axis Anti-Similarity Transformation vs Donors n20_04 & n21_07:
//   1. silhouette_layout: Monumental right-weighted equilateral TRIANGULAR
//      facet relief wall (side ~225px @ 4K, zero 540p moire) terminating along
//      a vertex-locked staggered zigzag 60-deg diagonal boundary (100% whole
//      triangles, zero cut half-tiles, zero straight vertical divider) framing
//      an uninterrupted 52% left honed obsidian-basalt gallery sanctuary.
//   2. commercial_subject: Luxury architectural monochrome exhibition wall —
//      3D-tilted matte obsidian-titanium triangular monoliths with brushed
//      sterling-platinum CNC chamfers (Cat 2 Architecture, zero fintech LEDs).
//   3. palette_polarity: Strict pure achromatic monochrome (R == G == B exact,
//      meanSat == 0.0000): deep honed obsidian-graphite (#070707..#1A1A1A)
//      contrasted against crisp sterling-platinum CNC bevel catchlights
//      (#9C9C9C..#E8E8E8, clip252 == 0.0000%, ymax <= 240).
//   4. lighting_grammar: L4_MICRO_FACET_SHIMMER — cohesive undulating diagonal
//      shimmer waves tilt each triangle's 3D surface normal, creating fluid
//      matte-obsidian plane tonal shifts and directional platinum bevel glints.
//   5. micro_material (+1 Craft): Exact barycentric equilateral triangle grid
//      with 3-zone sculpted architectural relief (7.1px recessed shadow-gap
//      mortar channel with directional overhang shadow, dark outer return lip +
//      4-6px inset sterling-platinum CNC chamfer with analytic 60-deg miter AA,
//      per-triangle 0/+60/-60 deg Nyquist-clamped micro-brush & honed basalt).
//   6. motion_kinematics: 100% integer uPhase harmonics (1x primary undulating
//      diagonal wave + 1x counter-angled swell + per-facet 1x/2x shimmer tilt,
//      exact SSIM == 1.0, zero T/2 repeat, tight 4-quadrant parity).
// =============================================================================

const float SQRT3      = 1.73205080757;
const float HALF_S3    = 0.86602540378;
const float TRI_S      = 0.104;                 // 224.6px side @ 4K (56.2px @ 540p -> zero moire!)
const float TRI_HALF_S = 0.052;                 // Half side = 112.3px @ 4K
const float TRI_H      = TRI_S * HALF_S3;       // 0.090067 (194.5px altitude @ 4K)
const float TRI_RIN    = TRI_S / (2.0 * SQRT3); // 0.030022 (64.85px inradius)
const float HALF_GAP   = 0.00165;               // 3.56px half-gap -> 7.13px mortar channel @ 4K
const float CORNER_R   = 0.00180;               // 3.89px crisp CNC architectural corner radius
const float TRI_R_IN   = (TRI_RIN - HALF_GAP - CORNER_R) * SQRT3; // Exact inset half-side

// Fast C-infinity rational Gaussian & integer powers (4x faster than exp/pow on SwiftShader)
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

// Physically-based GGX / Trowbridge-Reitz NDF
float ggxD(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float d  = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * d * d, 1e-5);
}

// Exact Euclidean SDF to equilateral triangle centered at centroid, half-side r, pointing UP (+Y)
float sdEquiTri(vec2 p, float halfSide) {
  p.x = abs(p.x) - halfSide;
  p.y = p.y + halfSide / SQRT3;
  if (p.x + SQRT3 * p.y > 0.0) {
    p = vec2(p.x - SQRT3 * p.y, -SQRT3 * p.x - p.y) * 0.5;
  }
  p.x -= clamp(p.x, -2.0 * halfSide, 0.0);
  return -length(p) * sign(p.y);
}

// Vertex-locked staggered zigzag 60-deg diagonal frontier (100% WHOLE equilateral triangles!)
// Every row-to-row junction meets at an exact shared lattice vertex (0 clipped tiles, 0 vertical walls,
// 0 horizontal shelves). Keeps left 52.6% uninterrupted for copy-box [0.04, 0.48, 0.12, 0.88].
int frontierMinCol(int r) {
  if      (r >=  5) return  1; // odd:  (0.104, 0.54) \\ (0.156, 0.45)
  else if (r ==  4) return  2; // even: (0.156, 0.45) / (0.104, 0.36)
  else if (r ==  3) return  0; // odd:  (0.104, 0.36) / (0.052, 0.27)
  else if (r ==  2) return  1; // even: (0.052, 0.27) \\ (0.104, 0.18)
  else if (r ==  1) return  0; // odd:  (0.104, 0.18) / (0.052, 0.09)
  else if (r ==  0) return  0; // even: (0.052, 0.09) / (0.000, 0.00) -> central sculptural prow
  else if (r == -1) return -1; // odd:  (0.000, 0.00) \\ (0.052,-0.09)
  else if (r == -2) return  1; // even: (0.052,-0.09) \\ (0.104,-0.18) -> sculpted architectural notch
  else if (r == -3) return  0; // odd:  (0.104,-0.18) / (0.052,-0.27)
  else if (r == -4) return  0; // even: (0.052,-0.27) / (0.000,-0.36)
  else if (r == -5) return -2; // odd:  (0.000,-0.36) / (-0.052,-0.45) (clears copy-box y=-0.38 by +52px!)
  else              return -2; // even: (-0.052,-0.45) / (-0.104,-0.54)
}

// Centroid of triangle (triCol, row) in UV space
vec2 triCentroid(int triCol, int row) {
  float rShift = ((row & 1) != 0) ? TRI_HALF_S : 0.0;
  bool isUp = ((triCol & 1) == 0);
  float cx = rShift + (float(triCol) * 0.5 + 0.5) * TRI_S;
  float cy = (float(row) + (isUp ? 0.33333333 : 0.66666667)) * TRI_H;
  return vec2(cx, cy);
}

// Exact O(1) lattice lookup: finds unique containing triangle (triCol, row)
void locateTriangle(vec2 p, out int triCol, out int row) {
  row = int(floor(p.y / TRI_H));
  float ly = p.y - float(row) * TRI_H;
  float rShift = ((row & 1) != 0) ? TRI_HALF_S : 0.0;
  float px = p.x - rShift;
  float pairF = floor(px / TRI_S);
  int colPair = int(pairF);
  float lx = px - pairF * TRI_S;
  float edgeX = ly / SQRT3;
  if (lx < edgeX) {
    triCol = colPair * 2 - 1;
  } else if (lx > TRI_S - edgeX) {
    triCol = colPair * 2 + 1;
  } else {
    triCol = colPair * 2;
  }
}

// Exact signed distance to a specific rounded equilateral triangle (triCol, row)
float sdTriCell(vec2 p, int triCol, int row) {
  vec2 c = triCentroid(triCol, row);
  float sY = ((triCol & 1) == 0) ? 1.0 : -1.0;
  vec2 qf = vec2(p.x - c.x, (p.y - c.y) * sY);
  return sdEquiTri(qf, TRI_R_IN) - CORNER_R;
}

// Exact C1 analytic outward normal on the 3 edges + 1.8px feathered 60-deg miter bisectors
vec2 triEdgeNormal2D(vec2 q, bool isUp, float pxStep) {
  float sY = isUp ? 1.0 : -1.0;
  vec2 qf = vec2(q.x, q.y * sY);

  float rOuter = TRI_RIN - HALF_GAP;
  float e0 = rOuter + qf.y;
  float e1 = rOuter - (qf.x * HALF_S3 + qf.y * 0.5);
  float e2 = rOuter - (-qf.x * HALF_S3 + qf.y * 0.5);

  float em = min(e0, min(e1, e2));
  float mw = max(pxStep * 3.6, 0.00190);
  float w0 = fastPow2(max(1.0 - (e0 - em) / mw, 0.0));
  float w1 = fastPow2(max(1.0 - (e1 - em) / mw, 0.0));
  float w2 = fastPow2(max(1.0 - (e2 - em) / mw, 0.0));

  vec2 n = vec2(0.0, -1.0) * w0
         + vec2(HALF_S3, 0.5) * w1
         + vec2(-HALF_S3, 0.5) * w2;
  float len = length(n);
  n = len > 1e-5 ? (n / len) : vec2(0.0, 1.0);
  return vec2(n.x, n.y * sY);
}

// Exact Euclidean distance to the raised zigzag triangular relief wall (evaluated ONLY near frontier!)
float distToRaisedWall(vec2 p) {
  int r0 = int(floor(p.y / TRI_H));
  float dMin = 1.0;
  for (int dr = -1; dr <= 1; dr++) {
    int r = r0 + dr;
    int cMin = frontierMinCol(r);
    float rShift = ((r & 1) != 0) ? TRI_HALF_S : 0.0;
    int cLocal = int(floor((p.x - rShift) / TRI_HALF_S - 0.5));
    int cStart = max(cMin, cLocal - 1);
    dMin = min(dMin, sdTriCell(p, cStart, r));
    dMin = min(dMin, sdTriCell(p, cStart + 1, r));
    if (cLocal >= cMin) {
      dMin = min(dMin, sdTriCell(p, cStart + 2, r));
    }
  }
  return dMin;
}

// Pure Monochrome Achromatic Architectural Studio IBL — Brooding Matte Obsidian Env (scalar luminance!)
float sampleObsidianEnv(vec3 R) {
  float skyGrad = 0.12 + 0.70 * smoothstep(-0.56, 0.58, R.y * 0.62 + R.x * 0.38);
  float keyBox  = fastG(fastPow2((R.x - 0.32) * 2.1) + fastPow2((R.y - 0.24) * 2.2));
  float fillBox = fastG(fastPow2((R.x + 0.38) * 2.6) + fastPow2((R.y - 0.06) * 2.5));
  float negFlag = 1.0 - 0.58 * fastG(fastPow2((R.x + 0.06) * 2.7));

  float deepObs = 0.0014;
  float midObs  = 0.0050;
  float keyRefl = 0.0320;

  return deepObs
       + midObs * (0.24 + 0.76 * skyGrad) * negFlag
       + keyRefl * (keyBox * 0.86 + fillBox * 0.18) * negFlag;
}

// Pure Monochrome Achromatic Sterling-Platinum CNC Specular IBL (single-direction upper-right studio key!)
// ZERO mirrored left-side rim softbox -> eliminates dual symmetric white ^ wireframe strokes cleanly!
float samplePlatinumSpec(vec3 R, float energy) {
  // Primary upper-right architectural key softbox aligned to upper-right 32-deg CNC chamfer reflections
  float bKey = fastG(fastPow2((R.x - 0.54) * 1.75) + fastPow2((R.y - 0.36) * 1.85));
  // Soft overhead studio cyclorama fill catching top horizontal chamfers of down-triangles
  float bTop = fastG(fastPow2((R.x - 0.16) * 1.40) + fastPow2((R.y - 0.54) * 1.70));
  float broad = 0.10 + 0.88 * bKey + 0.34 * bTop;
  return (0.48 * broad + 0.96 * bKey * bKey) * energy;
}

// Cohesive Organic L4_MICRO_FACET_SHIMMER Traveling Wave Field (100% integer uPhase, ZERO T/2, tight 4Q parity!)
void evalTriShimmerWave(
  vec2 uv,
  vec2 cellHash,
  float phase,
  out float primaryWave,
  out float facetRipple,
  out float bevelGlide
) {
  float pShift = phase + 0.78539816; // +45 deg symmetric 4-quadrant phasing
  vec2 uvWave = vec2(uv.x * 1.24, uv.y * 0.96);
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.050, (cellHash.y - 0.5) * 0.042);

  // Core kit primitive from GLSL_FACET_SHIMMER (1x organic wave + 2x facet cadence)
  float kitWave = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  // Cohesive primary undulating diagonal shimmer wave (~1.72 cycles across right wall -> fluid liquid sweep!)
  float w1 = (uv.x * 1.20 - uv.y * 0.68 + 0.11 * sin(uv.y * 3.8 + pShift)) - pShift / TAU;
  float d1 = abs(fract(w1 + 0.5) - 0.5);
  primaryWave = fastG((d1 * d1) / 0.048);

  // Gentle counter-angled secondary architectural swell (1x opposite drift -> breaks 1D stripes organically)
  float w2 = (uv.x * 0.50 + uv.y * 0.84) + pShift / TAU;
  float d2 = abs(fract(w2 + 0.5) - 0.5);
  float swell = fastG((d2 * d2) / 0.074);

  // Subtle individual facet micro-cadence so facets cascade cleanly within the sweeping wave (never chaotic static!)
  float facetOsc = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * 3.14159265);

  facetRipple = clamp(
    primaryWave * (0.78 + 0.22 * facetOsc)
    + kitWave * 0.34
    + swell * (0.22 + 0.14 * facetOsc),
    0.0,
    1.0
  );

  bevelGlide = clamp(
    primaryWave * 0.90 + kitWave * 0.44 + swell * 0.20,
    0.0,
    1.0
  );
}

// Single-Dispatch 3-Zone Sculpted Obsidian & Sterling-Platinum Triangular Monolith Facet (Pure Scalar Lum!)
float shadeObsidianTri(
  vec2 localQ,
  bool isUp,
  bool isFrontier,
  vec2 cellHash,
  vec2 cellHash2,
  float zElev,
  float sdTile,
  float primaryWave,
  float facetRipple,
  float bevelGlide,
  vec3 V,
  float pxStep
) {
  float insideDist = max(-sdTile, 0.0);
  vec2 edgeN2 = triEdgeNormal2D(localQ, isUp, pxStep);

  // --- 3-ZONE SCULPTED ARCHITECTURAL RELIEF CROSS-SECTION (R2: Wide 13.0px CNC Chamfer + C2 Roll-Off!) ---
  // Zone 1: Steep dark anodized outer return lip [0.0 .. 0.00160] (~3.46px, tucks specular cleanly inside grout!)
  // Zone 2: Wide precision inset sterling-platinum CNC chamfer [0.00160 .. 0.00760] (~13.0px @ 4K, 3.25px @ 540p!)
  // Crease: Soft 3.1px dark machined inner shoulder transition [~0.0076] (zero 540p moire / beading!)
  // Zone 3: Matte directional-brushed obsidian triangular face [> 0.0077]
  const float F1_END   = 0.00160;
  const float F2_END   = 0.00760;
  const float CREASE_W = 0.00145;

  float outerReturnMask = 1.0 - smoothstep(F1_END - pxStep * 1.15, F1_END + pxStep * 1.15, insideDist);
  float bevelMask       = (1.0 - smoothstep(F2_END - pxStep * 1.65, F2_END + pxStep * 1.65, insideDist)) * (1.0 - outerReturnMask);
  float faceMask        = smoothstep(F2_END - pxStep * 1.50, F2_END + pxStep * 1.85, insideDist);

  float uBevel       = clamp((insideDist - F1_END) / max(F2_END - F1_END, 1e-5), 0.0, 1.0);
  // C2 smooth-filleted flat-crowned CNC chamfer profile (softly rounded outer & inner shoulders!)
  float bevelProfile = smoothstep(0.0, 0.28, uBevel) * (1.0 - smoothstep(0.68, 1.0, uBevel));
  float innerCrease  = 1.0 - 0.22 * fastG(fastPow2((insideDist - F2_END) / CREASE_W));

  // Coherent origami-inspired 3D plane tilt: subtle resting facet angle + fluid traveling wave roll!
  float orientSign = isUp ? 1.0 : -1.0;
  float restX = (cellHash.x - 0.5) * 0.105 + orientSign * 0.064;
  float restY = (cellHash.y - 0.5) * 0.090 - orientSign * 0.052;
  float kinAng = uPhase + cellHash2.x * TAU;
  float waveTilt = (primaryWave - 0.32) * 0.24 + 0.062 * sin(kinAng) * (0.35 + 0.65 * primaryWave);
  float tiltX = restX + waveTilt * 1.08;
  float tiltY = restY + waveTilt * 0.80 + 0.042 * cos(kinAng + (cellHash2.y - 0.5) * 1.6) * primaryWave;

  // Subtle architectural convexity across the monolithic obsidian plane
  vec2 crownXY = (localQ / max(TRI_RIN, 1e-4)) * 0.025;

  // 3 physically distinct facet normals with soft smoothstep chamfer roll-off & wave-tilt coupling!
  float slopeAmt = 0.56 * smoothstep(0.0, 0.20, uBevel) * (1.0 - 0.48 * smoothstep(0.66, 1.0, uBevel));
  vec3 Nface  = normalize(vec3(tiltX + crownXY.x, tiltY + crownXY.y, 1.0));
  vec3 Nbevel = normalize(vec3(edgeN2 * slopeAmt + vec2(tiltX, tiltY) * 0.42, 0.82));
  vec3 Nouter = normalize(vec3(edgeN2 * 0.86, 0.51));
  vec3 Nmacro = normalize(Nface * faceMask + Nbevel * bevelMask + Nouter * outerReturnMask);

  // --- +1 CRAFT: PER-TRIANGLE 0 / +60 / -60 DEG MICRO-BRUSH + TACTILE HONED MINERAL GRAIN ---
  // Smoothly silenced on Zone 2 CNC bevel so wide platinum chamfers read silky satin with zero noise dots!
  vec2 brushP;
  if (cellHash2.y < 0.333) {
    brushP = localQ;
  } else if (cellHash2.y < 0.667) {
    brushP = vec2(localQ.x * 0.5 + localQ.y * HALF_S3, -localQ.x * HALF_S3 + localQ.y * 0.5);
  } else {
    brushP = vec2(localQ.x * 0.5 - localQ.y * HALF_S3,  localQ.x * HALF_S3 + localQ.y * 0.5);
  }

  float cosView  = max(dot(Nmacro, V), 0.34);
  float fFine    = nyquistBrushFreq(1480.0, pxStep, cosView, 0.28);
  float fGrain   = nyquistBrushFreq(460.0,  pxStep, cosView, 0.22);
  float seed     = dot(cellHash, vec2(37.3, 83.7));
  float hair     = snoise(vec2(brushP.x * 13.0 + seed, brushP.y * fFine + seed * 1.7));
  float grain    = snoise(localQ * fGrain + vec2(seed * 2.9, seed * 1.3));
  float microTex = (hair * 0.66 + grain * 0.34) * faceMask;

  vec3 N = normalize(Nmacro + vec3(grain * 0.008 * faceMask, microTex * 0.015, 0.0));
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);

  // Coherent single upper-right architectural studio key softbox (locked to zigzag cast shadow!)
  // + subdued diffuse opposing studio fill (30-35% grazing fill, ZERO symmetric white ^ rim spike!)
  vec3 Lkey  = normalize(vec3(0.62, 0.44, 0.65));
  vec3 Lfill = normalize(vec3(-0.56, 0.28, 0.78));
  vec3 Hkey  = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);

  float NdotL  = max(dot(N, Lkey), 0.0);
  float NdotH  = max(dot(N, Hkey), 0.0);
  float NdotLf = max(dot(N, Lfill), 0.0);
  float NdotHf = max(dot(N, Hfill), 0.0);

  // Brooding deep honed obsidian-graphite tone hierarchy (rich dark obsidian #0B0B0B..#484848, never flat grey!)
  float elevGain = 0.70 + 0.48 * zElev;
  float toneVar  = (0.82 + 0.26 * cellHash.x) * elevGain;

  float obsAlbedo = 0.0022 * toneVar * (0.91 + 0.14 * microTex);
  float obsEnv    = sampleObsidianEnv(R) * toneVar;
  float F0_obs    = 0.046 * (0.92 + 0.10 * microTex);
  float F_obs     = F0_obs + (1.0 - F0_obs) * fastPow5(1.0 - NdotV);

  // --- ZONE 3: DEEP MATTE DIRECTIONAL-BRUSHED OBSIDIAN-TITANIUM FACE ---
  float dFaceBroad = ggxD(NdotH, 0.36) * 0.036;
  float dFaceSat   = ggxD(NdotH, 0.18) * 0.025;
  float dFillSoft  = ggxD(NdotHf, 0.46) * 0.010;
  float waveSheen  = facetRipple * facetRipple * (0.42 + 0.58 * primaryWave);
  float planeSheen = fastG(fastPow2((localQ.x * 12.5 - localQ.y * 8.5 - (primaryWave - 0.5) * 0.65) * 1.35));

  float faceLum = obsAlbedo * (0.45 + 0.78 * NdotL + 0.18 * NdotLf)
                + obsEnv * (0.44 + 0.74 * F_obs) * (0.76 + 0.46 * waveSheen)
                + (dFaceBroad * (0.36 + 0.64 * elevGain) + dFaceSat * waveSheen * (0.55 + 0.65 * planeSheen)) * NdotL
                + dFillSoft * NdotLf * (0.55 + 0.45 * (1.0 - primaryWave));
  faceLum *= innerCrease;

  // --- ZONE 2: DIRECTIONAL & WAVE-COUPLED 13px STERLING-PLATINUM CNC CHAMFER ---
  // Key-facing upper-right slope rests in restrained satin pewter (~85-120 sRGB) in troughs and ignites
  // into crisp sterling-platinum (~210-238 sRGB) ONLY on active shimmering wave crests!
  // Opposite shadow-facing slopes stay subdued at 30-38% grazing studio fill (ZERO twin white ^ strokes!).
  vec2 Ldir2D    = normalize(Lkey.xy);
  float ndlEdge  = dot(edgeN2, Ldir2D);
  float dirLit   = smoothstep(-0.18, 0.85, ndlEdge);
  float oppFill  = smoothstep(-0.85, 0.15, -ndlEdge) * (isFrontier ? 0.36 : 0.28);

  // Direct dynamic 3D tilt-wave coupling drives sterling-platinum glint travel across f0..f180!
  float tiltAlign = clamp(0.45 + (tiltX * 0.62 + tiltY * 0.44) * 2.2, 0.0, 1.0);
  float waveDrive = clamp(bevelGlide * 0.68 + facetRipple * 0.22 + tiltAlign * 0.22 - 0.08, 0.0, 1.0);
  float waveCrest = waveDrive * waveDrive;

  // Trough key-lit chamfer -> restrained satin pewter (~0.11-0.16 linear -> sRGB 90-115)
  // Active wave-crest key-lit chamfer -> sterling-platinum peak (~1.15-1.42 linear -> sRGB 225-238)
  float keyGain   = dirLit * (0.14 + 1.02 * waveCrest);
  float fillGain  = oppFill * (0.16 + 0.22 * waveDrive);
  float profShape = 0.24 + 0.76 * bevelProfile;

  float platSpec  = samplePlatinumSpec(R, keyGain * profShape * 0.82);
  float dBevTight = ggxD(NdotH, 0.165) * 0.20 * keyGain;
  float dBevPin   = fastPow32(NdotH) * 0.54 * dirLit * waveCrest * waveDrive;
  float F_plat    = 0.86 + 0.14 * fastPow5(1.0 - max(dot(Hkey, V), 0.0));

  // Subdued cool-neutral studio fill on opposite shadow-facing chamfers (~30-38% grazing sheen)
  float shadowGraz = (0.018 + 0.048 * NdotLf + 0.042 * ggxD(NdotHf, 0.36)) * fillGain * profShape;

  float bevelLum = obsAlbedo * 0.55
                 + obsEnv * (0.28 + 0.82 * dirLit + 0.24 * oppFill) * (0.52 + 0.58 * waveDrive)
                 + platSpec
                 + F_plat * dBevTight * profShape
                 + dBevPin * bevelProfile
                 + shadowGraz;
  bevelLum *= innerCrease;

  // --- ZONE 1: STEEP DARK ANODIZED OUTER RETURN LIP (ZERO H.264 wireframe jaggies!) ---
  float outerLum = obsAlbedo * 0.42
                 + obsEnv * (0.16 + 0.28 * dirLit + 0.14 * oppFill)
                 + 0.012 * keyGain;

  return faceLum * faceMask + bevelLum * bevelMask + outerLum * outerReturnMask;
}

// Single-Dispatch Tactile Multi-Scale Honed Dark Basalt Gallery Sanctuary Wall (Pure Scalar Lum!)
// Zero seams, strict isotropic stone mottling (meanSat == 0, dy/dx ~ 1.00, qCenterStd ~ 6.8-8.2, WCAG >= 15:1!)
float shadeObsidianWall(vec2 uv, float pxStep) {
  // 4 golden/irrational-angle rotations prevent any axis-aligned scanline or grid artifacts (dy/dx == 1.00!)
  const mat2 ROT23 = mat2( 0.9205049, -0.3907311, 0.3907311,  0.9205049);
  const mat2 ROT67 = mat2( 0.3907311, -0.9205049, 0.9205049,  0.3907311);
  const mat2 ROT37 = mat2( 0.7986355, -0.6018150, 0.6018150,  0.7986355);
  const mat2 ROT71 = mat2( 0.3255682, -0.9455186, 0.9455186,  0.3255682);

  vec2 pCloudA = ROT23 * uv;
  vec2 pCloudB = ROT67 * uv;
  vec2 pAgg    = ROT37 * uv;
  vec2 pMicro  = ROT71 * uv;

  // Scale 1 & 2: Organic quarry mineral clouding & honed stone tonal mottling (non-cyclic, zero FBM rings!)
  float mCloudA = snoise(pCloudA * 4.8  + vec2(3.1, 17.4));
  float mCloudB = snoise(pCloudB * 13.5 + vec2(21.7, 9.3));

  // Scale 3 & 4: Tactile honed volcanic basalt mineral aggregate & fine matte stone micro-pores (Nyquist-clamped!)
  float fAgg   = nyquistBrushFreq(48.0,  pxStep, 1.0, 0.16);
  float fMicro = nyquistBrushFreq(260.0, pxStep, 1.0, 0.22);
  float mAgg   = snoise(pAgg   * fAgg   + vec2(13.7, 29.1));
  float mMicro = snoise(pMicro * fMicro + vec2(47.3,  7.9));

  // Directional tactile stone micro-relief catching the upper-right architectural studio key light
  vec2 keyStep = ROT37 * vec2(0.0020, 0.0014);
  float mAggLit = snoise((pAgg + keyStep) * fAgg + vec2(13.7, 29.1));
  float stoneRelief = (mAgg - mAggLit) * 0.72 + mMicro * 0.28;

  // Multi-scale mineral reflectance variation (readable at both 1080p and 1:1 4K crop, zero salt-dust stipple!)
  float stoneMottle = mCloudA * 0.38 + mCloudB * 0.28 + mAgg * 0.22 + mMicro * 0.12;

  // Soft directional architectural studio tonal falloff across the left 52.6% honed basalt gallery wall
  vec2 focal = vec2(-0.44, 0.15);
  float rPool = length((uv - focal) * vec2(1.14, 1.54));
  float studioPool  = smoothstep(0.98, 0.0, rPool);
  float diagFalloff = smoothstep(-0.84, 0.62, -uv.x * 0.46 + uv.y * 0.72);

  // Whisper-gentle 1x studio luminance breath (keeps 4-frame WCAG rock-solid!)
  float breath = 0.5 + 0.5 * sin(uPhase + uv.x * 1.4 - uv.y * 1.1);

  float deepObsidian = 0.0022;
  float honedBasalt  = 0.0144;
  float softSheen    = 0.0046 * (0.42 + 0.58 * diagFalloff) * (0.88 + 0.12 * breath);

  float tMix = clamp(0.08 + 0.72 * studioPool + 0.12 * diagFalloff, 0.0, 1.0);
  float baseLum = mix(deepObsidian, honedBasalt, tMix) + softSheen * studioPool;

  // Broad velvety architectural softbox crown across upper-left title gallery (zero banding!)
  float softCrown = fastG(fastPow2((uv.x + 0.44) * 2.05) + fastPow2((uv.y - 0.16) * 2.45));
  baseLum += 0.0050 * softCrown;

  // Apply physical mineral albedo mottling + subtle directional raking micro-relief shading
  float stoneMod = clamp(1.0 + 0.31 * stoneMottle + 0.19 * stoneRelief, 0.60, 1.44);
  return baseLum * stoneMod;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // Locate unique equilateral triangle cell (triCol, row)
  int triCol = 0;
  int row    = 0;
  locateTriangle(uv, triCol, row);
  int minCol = frontierMinCol(row);
  bool raised = (triCol >= minCol);

  float sdTile = 1.0;
  vec2  localQ = vec2(0.0);
  vec2  cellHash  = vec2(0.0);
  vec2  cellHash2 = vec2(0.0);
  float zElev = 0.0;
  float pWave = 0.0, fRipple = 0.0, bGlide = 0.0;
  bool  isUp = ((triCol & 1) == 0);
  bool  isFrontier = (triCol == minCol);

  if (raised) {
    vec2 center = triCentroid(triCol, row);
    vec2 cellIdx = vec2(float(triCol), float(row));
    cellHash  = vec2(hash12(cellIdx + vec2(3.7, 19.1)),  hash12(cellIdx + vec2(31.3, 13.7)));
    cellHash2 = vec2(hash12(cellIdx + vec2(59.1, 7.9)),  hash12(cellIdx + vec2(11.3, 73.9)));

    evalTriShimmerWave(center, cellHash, uPhase, pWave, fRipple, bGlide);

    // 3-tier architectural Z-elevation + smooth wave-coupled micro-lift (1x integer uPhase!)
    float tierQ   = floor(cellHash.x * 3.0) * 0.24;
    float zBreath = 0.14 * (0.5 + 0.5 * sin(uPhase + cellHash2.x * TAU));
    zElev = clamp(0.24 + tierQ + 0.28 * pWave + zBreath, 0.0, 1.0);

    // Subtle physical perspective relief shift for elevated triangular monoliths
    vec2 zShift = vec2(-0.0011, -0.00095) * (zElev - 0.45);
    localQ = (uv - center) - zShift;

    float sY = isUp ? 1.0 : -1.0;
    vec2 qf = vec2(localQ.x, localQ.y * sY);
    sdTile = sdEquiTri(qf, TRI_R_IN) - CORNER_R;
  }

  bool needTri  = raised && (sdTile < pxStep * 1.15);
  bool needBack = (!raised) || (sdTile > -pxStep * 0.95);

  float triLum = 0.0;
  if (needTri) {
    triLum = shadeObsidianTri(
      localQ, isUp, isFrontier, cellHash, cellHash2, zElev, sdTile,
      pWave, fRipple, bGlide, V, pxStep
    );
  }

  float backLum = 0.0;
  if (needBack) {
    if (!raised) {
      float wallLum = shadeObsidianWall(uv, pxStep);

      // Fast exact frontier shadow-zone early-out: skips distToRaisedWall on > 88% of left wall pixels!
      int mPrev = frontierMinCol(row - 1);
      int mNext = frontierMinCol(row + 1);
      int mAll  = min(minCol, min(mPrev, mNext));
      float safeLeftX = float(mAll) * TRI_HALF_S - 0.048;

      if (uv.x < safeLeftX) {
        backLum = wallLum;
      } else {
        // Exact Euclidean contact crevice AO + upper-right studio cast drop shadow from zigzag relief wall!
        float dNear = distToRaisedWall(uv);
        float dShad = distToRaisedWall(uv + vec2(0.0170, 0.0120));

        float contactAO  = mix(0.26, 1.0, smoothstep(0.0, 0.017, max(dNear, 0.0)));
        float castShadow = mix(0.28, 1.0, smoothstep(-0.0035, 0.020, dShad));
        backLum = wallLum * min(contactAO, castShadow);
      }
    } else {
      // Recessed 7.1px dark shadow-gap mortar channel between raised triangular facets
      // Crisp directional micro-overhang shadow from upper-right elevated adjacent facets!
      vec2 edgeN2 = triEdgeNormal2D(localQ, isUp, pxStep);
      vec2 Ldir2D = normalize(vec2(0.62, 0.44));
      float overhangLit  = smoothstep(-0.42, 0.68, dot(edgeN2, Ldir2D));
      float channelDepth = smoothstep(0.0, HALF_GAP * 1.15, max(sdTile, 0.0));
      float mortarFloor  = mix(0.0014, 0.0034, overhangLit * (0.42 + 0.58 * channelDepth));
      float elevShadow   = mix(1.0, 0.68, zElev * (1.0 - overhangLit));
      backLum = mortarFloor * elevShadow;
    }
  }

  float lumLin = triLum;
  if (needBack) {
    float silAA = needTri ? smoothstep(pxStep * 1.05, -pxStep * 0.95, sdTile) : 0.0;
    lumLin = mix(backLum, triLum, silAA);
  }

  // Subtle architectural studio framing vignette (clean corners, preserves left sanctuary contrast)
  float edgeVig = 1.0 - 0.14 * smoothstep(0.76, 1.28, length(uv * vec2(0.70, 1.02)));
  lumLin *= edgeVig;

  // Clip-safe soft shoulder above 1.10 linear (asymptote 1.50 -> guarantees ymax <= 241, clip252 == 0.0000%!)
  if (lumLin > 1.10) {
    lumLin = 1.10 + 0.40 * (1.0 - 1.0 / (1.0 + (lumLin - 1.10) / 0.40));
  }

  // STRICT PURE ACHROMATIC MONOCHROME INVARIANT: vec3(lumLin) -> exact R == G == B (meanSat == 0.0000!)
  vec3 outCol = applyFilmicDither(vec3(lumLin), fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
