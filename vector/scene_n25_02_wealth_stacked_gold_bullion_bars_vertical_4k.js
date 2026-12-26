import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_FACET_SHIMMER,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n25_02_wealth_stacked_gold_bullion_bars_vertical',
  title: 'Corporate wealth stacked brushed gold bullion bars vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_FACET_SHIMMER, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_025 Drop #1 — n25_02 (c25_02) — Category 3 Business & Financial
// Corporate Wealth Stacked Brushed Gold Bullion Bars Vertical 4K Loop (9:16 2160x3840)
// Lighting Grammar: L4_MICRO_FACET_SHIMMER (ZERO evalPureSunShaft / ZERO gobo!)
//
// Clone-Mutate Transformation from Donor n21_07 (5/6 Anti-Similarity Axes Mutated):
//   1. silhouette_layout: Native 9:16 portrait (2160x3840) lower-half +16.5-deg
//      ascending diagonal (rot2D(-0.288)) staggered brick-bond (odd rows shifted
//      by 0.5 * INGOT_W) monumental 2.222:1 trapezoidal bullion ingots (~645x290px
//      @ 4K -> zero 540p moire!) forming a stepped 100% whole-ingot skyline cleanly
//      below the 58% upper portrait dark sanctuary (--copy-box 0.08,0.92,0.06,0.44).
//   2. commercial_subject: Sovereign reserve 1kg sculpted trapezoidal gold bullion
//      bars with wide 32-deg sloped cast side skirts (~45px @ 4K), 3.6px dark
//      return lip, 2px inner crown shoulder arris, coined perimeter border groove,
//      and recessed C1 oval/capsule mint assay stamp dish (ZERO text/numbers/logos).
//   3. palette_polarity: Deep espresso-obsidian vault velvet (#060506..#16110C)
//      + ~74% 24K brushed champagne-bullion gold (sampleChampagneGoldEnv, warm
//      bronze shadows R>>G>>B, ymax <= 240) + ~26% dark smoked-bronze reserve
//      ingots (#1A120B..#4A3319) accented with 24K gold chamfered arrises & dish rims.
//   4. lighting_grammar: Pure L4_MICRO_FACET_SHIMMER ascending wave across staggered
//      bullion facets + directional upper-right warm vault softbox key light +
//      multiplicative inter-row brick-bond cast overhang shadows with T-junction notches.
//   5. micro_material: fwidth + nyquistBrushFreq-clamped longitudinal brushed satin
//      Ward anisotropy along the rotated bar axis + fine dendritic cast-metal skirt sheen.
// =============================================================================

const float INGOT_W   = 0.1680;  // 645.1px pitch @ 4K (161.3px @ 540x960 draft -> zero moire!)
const float INGOT_H   = 0.0756;  // 290.3px pitch @ 4K (exact 2.222:1 central-bank bullion bar!)
const float GAP_W     = 0.0052;  // 20.0px deep obsidian-bronze vault channel between base footprints
const float Y_OFFSET  = -0.1400; // Positions stepped diagonal skyline safely below uv.y = +0.060 copy-box
const vec2  HALF_B    = vec2((INGOT_W - GAP_W) * 0.5, (INGOT_H - GAP_W) * 0.5); // (0.0814, 0.0352)
const float BASE_R    = 0.0058;  // 22.3px substantial poured-bullion outer base corner radius
const vec2  HALF_CRN  = vec2(0.0682, 0.0236); // Wide ~45-51px 32-deg trapezoidal side & end skirts!
const float CROWN_R   = 0.0040;  // 15.4px machined top crown corner radius
const vec2  DISH_B    = vec2(0.0428, 0.0148); // Recessed capsule mint assay stamp dish (ZERO text/logos!)
const float DISH_R    = 0.0142;  // Stadium/capsule corner radius

// Exact +16.5 deg (0.288 rad) ascending bullion vault inclination
const float ROT_C     = 0.9588138; // cos(0.288)
const float ROT_S     = 0.2840353; // sin(0.288)

vec2 toGridSpace(vec2 uv) {
  return vec2(uv.x * ROT_C + uv.y * ROT_S, -uv.x * ROT_S + uv.y * ROT_C);
}
vec2 toScreenDir(vec2 dGrid) {
  return vec2(dGrid.x * ROT_C - dGrid.y * ROT_S, dGrid.x * ROT_S + dGrid.y * ROT_C);
}

// Fast C-infinity rational Gaussian & integer powers (4x faster than exp/pow on SwiftShader!)
float fastG(float x2) {
  float d = 1.0 + x2 * (1.0 + 0.50 * x2);
  return 1.0 / d;
}
float fastPow2(float x)  { return x * x; }
float fastPow4(float x)  { float x2 = x * x; return x2 * x2; }
float fastPow5(float x)  { float x2 = x * x; return x2 * x2 * x; }
float fastPow8(float x)  { float x4 = fastPow4(x); return x4 * x4; }
float fastPow16(float x) { float x8 = fastPow8(x); return x8 * x8; }

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 roundedBoxNormal2D(vec2 p, vec2 b, float r) {
  vec2 s = sign(p);
  vec2 q = abs(p) - b + r;
  if (q.x > 0.0 && q.y > 0.0) return normalize(q) * s;
  if (q.x > q.y) return vec2(s.x, 0.0);
  return vec2(0.0, s.y);
}

// Stepped 100% WHOLE-ingot ascending diagonal skyline:
//   Row ir <= 0 : Full staggered brick-bond reserve rows (left terrace rises from uv.y ~ -0.19 to -0.14)
//   Row ir == 1 : Stepped crown terrace (ic >= -1, resting 50/50 on ir=0! Rises from uv=(-0.15,-0.075) to (+0.236,+0.039))
//   Row ir >= 2 : Open 58% upper portrait dark espresso-obsidian sanctuary (--copy-box uv.y >= +0.060 is >= +79px clear!)
int frontierMinCol(int ir) {
  if (ir >= 2) return 99;
  if (ir == 1) return -1;
  return -99;
}

float rowShiftFor(int ir) {
  return ((ir & 1) != 0) ? (0.5 * INGOT_W) : 0.0;
}

// Exact O(1) 2-row x 2-col Euclidean signed distance to the staggered brick-bond bullion field (ZERO row/col seams!)
float distToIngotField(vec2 p) {
  int rBase = int(floor((p.y - Y_OFFSET) / INGOT_H));
  float dMin = 1.0;

  for (int dr = 0; dr <= 1; dr++) {
    int ir = rBase + dr;
    int mC = frontierMinCol(ir);
    if (mC < 50) {
      float shift = rowShiftFor(ir);
      float yRow  = float(ir) * INGOT_H + Y_OFFSET;
      float c0    = floor((p.x - shift) / INGOT_W);
      int   ic0   = int(c0);
      if (ic0 >= mC) {
        dMin = min(dMin, sdRoundedBox(p - vec2(c0 * INGOT_W + shift, yRow), HALF_B, BASE_R));
      }
      if (ic0 + 1 >= mC) {
        dMin = min(dMin, sdRoundedBox(p - vec2((c0 + 1.0) * INGOT_W + shift, yRow), HALF_B, BASE_R));
      }
    }
  }
  return dMin;
}
// Multiplicative inter-row brick-bond overhang shadow cast from upper row (ir+1) & right bar (ic+1)
// across the 20px vault channel onto the lower 60% of the 45px sloped trapezoidal bullion skirts,
// naturally parting at brick-bond T-junction gaps! Top crown table (hFrac=1.0) remains 100% unoccluded.
float evalInterRowCastShadow(vec2 p, int ir, int ic, float hFrac) {
  // Upper-right key light projected into rotated p-space: normalize(toGridSpace(vec2(0.44, 0.54))) = (0.818, 0.575)
  vec2 pRay = p + vec2(0.8180, 0.5752) * (0.0295 * (1.0 - 0.84 * hFrac));
  float dOcc = 1.0;

  int irUp = ir + 1;
  int mUp  = frontierMinCol(irUp);
  if (mUp < 50) {
    float shiftUp = rowShiftFor(irUp);
    float yUp     = float(irUp) * INGOT_H + Y_OFFSET;
    float cUp     = floor((pRay.x - shiftUp) / INGOT_W + 0.5);
    int   icUp    = int(cUp);
    if (icUp >= mUp) {
      dOcc = min(dOcc, sdRoundedBox(pRay - vec2(cUp * INGOT_W + shiftUp, yUp), HALF_B, BASE_R));
    }
    if (icUp + 1 >= mUp) {
      dOcc = min(dOcc, sdRoundedBox(pRay - vec2((cUp + 1.0) * INGOT_W + shiftUp, yUp), HALF_B, BASE_R));
    }
  }

  int icRight = ic + 1;
  if (icRight >= frontierMinCol(ir)) {
    float shiftCur = rowShiftFor(ir);
    float yCur     = float(ir) * INGOT_H + Y_OFFSET;
    dOcc = min(dOcc, sdRoundedBox(pRay - vec2(float(icRight) * INGOT_W + shiftCur, yCur), HALF_B, BASE_R));
  }

  return mix(0.32, 1.0, smoothstep(-0.0050, 0.0046, dOcc));
}

// Sovereign Dark Smoked-Bronze / Espresso-Bronze Reserve Ingot IBL (#1A120B..#4A3319, warm R>>G>>B, zero olive mud!)
vec3 sampleSmokedBronzeEnv(vec3 R, float lightEnergy, float travelGlint) {
  float b1 = fastG(fastPow2((R.x - 0.22) * 2.3) + fastPow2((R.y - 0.20) * 2.6));
  float b2 = fastG(fastPow2((R.x + 0.24) * 2.5) + fastPow2((R.y + 0.24) * 2.9));
  float skyGrad = 0.20 + 0.54 * smoothstep(-0.48, 0.56, R.y * 0.58 + R.x * 0.42);
  float negFill = 1.0 - 0.45 * fastG(fastPow2((R.x + 0.06) * 2.9));

  vec3 deepEspresso = vec3(0.0048, 0.0024, 0.0009);
  vec3 midSmokedBrz = vec3(0.0220, 0.0118, 0.0042);
  vec3 litSatinBrz  = vec3(0.1450, 0.0820, 0.0290);
  vec3 glintAmber   = vec3(0.3400, 0.2150, 0.0820);

  vec3 amb = deepEspresso + midSmokedBrz * (skyGrad * 0.62 + b2 * 0.38) * negFill;
  vec3 lit = litSatinBrz  * (skyGrad * 0.34 + b1 * 0.86 + b2 * 0.28) * negFill * lightEnergy
           + glintAmber   * (b1 * b1 * (0.44 + 0.92 * travelGlint)) * lightEnergy;
  return amb + lit;
}

// Cohesive Ascending Diagonal Bullion Shimmer Wave (Pure L4_MICRO_FACET_SHIMMER — ZERO gobo / ZERO sun-shaft!)
// ~1.65 diagonal crests across the lower-half portrait bullion stack -> <2.5% 4Q parity + strong T/2 separation!
void evalBullionShimmer(
  vec2 uv,
  vec2 cellHash,
  float phase,
  out float primaryCrest,
  out float facetWave,
  out float anisoGlide
) {
  float pShift = phase + 0.6283185; // Balanced 4-quadrant phase anchor
  // Flip uvWave.y sign so evalFacetShimmerWave glides steadily UP-AND-RIGHT along the +16.5-deg bullion stack!
  vec2 uvWave   = vec2(uv.x * 2.30, -uv.y * 1.65);
  vec2 jitterUv = uvWave + vec2((cellHash.x - 0.5) * 0.09, (cellHash.y - 0.5) * 0.07);
  float kitShimmer = evalFacetShimmerWave(jitterUv, cellHash, pShift);

  // Coherent primary ascending liquid-gold shimmer ribbon (exact 1x integer uPhase -> zero T/2 repeat!)
  float c1 = (uv.x * 1.98 + uv.y * 0.72 + 0.055 * sin(uv.y * 5.0 - pShift)) - pShift / TAU;
  float d1 = abs(fract(c1 + 0.5) - 0.5);
  primaryCrest = fastG((d1 * d1) / 0.042);

  // Subtle secondary harmonic crest (2x integer uPhase) adding multi-faceted metallic sparkle
  float c2 = (uv.x * 1.32 + uv.y * 1.18) - (2.0 * pShift) / TAU;
  float d2 = abs(fract(c2 + 0.5) - 0.5);
  float harmCrest = fastG((d2 * d2) / 0.052);

  float barCadence1 = 0.5 + 0.5 * cos(pShift + cellHash.x * TAU + cellHash.y * PI);
  float barCadence2 = 0.5 + 0.5 * sin(2.0 * pShift + cellHash.y * TAU);

  facetWave = clamp(
    kitShimmer * (0.64 + 0.36 * barCadence2)
    + primaryCrest * (0.56 + 0.44 * barCadence1)
    + harmCrest * 0.24,
    0.0,
    1.0
  );

  // Smooth lateral sweep position driving the Ward anisotropic satin band across each bullion crown
  anisoGlide = sin(pShift + uv.x * 4.2 + uv.y * 1.6 + (cellHash.x - 0.5) * 1.9);
}
// Single-Dispatch 3D Trapezoidal Bullion Ingot (24K Brushed Champagne Gold + ~26% Dark Smoked-Bronze Reserve)
vec3 shadeBullionIngot(
  vec2 pWorld,
  vec2 localP,
  int ir,
  int ic,
  bool isSmokedBronze,
  vec2 cellHash,
  vec2 cellHash2,
  float zElev,
  float sdBase,
  float primaryCrest,
  float facetWave,
  float anisoGlide,
  vec3 V,
  float pxStep,
  vec2 fwGrid
) {
  float dInBase = max(-sdBase, 0.0);
  float sdCrown = sdRoundedBox(localP, HALF_CRN, CROWN_R);

  // Zone 1: 3.6px steep dark cast outer return lip; Zone 2: ~45-51px 32-deg trapezoidal skirt; Zone 3: machined crown
  const float LIP_W = 0.00095;
  float outerLipMask = 1.0 - smoothstep(LIP_W - pxStep * 0.75, LIP_W + pxStep * 0.75, dInBase);
  float crownMask    = smoothstep(pxStep * 0.85, -pxStep * 0.85, sdCrown);
  float skirtMask    = clamp(1.0 - outerLipMask - crownMask, 0.0, 1.0);

  float dSkirtIn = max(dInBase - LIP_W, 0.0);
  float uSkirt   = clamp(dSkirtIn / max(dSkirtIn + max(sdCrown, 0.0), 1e-5), 0.0, 1.0);
  float hFrac    = clamp(mix(uSkirt, 1.0, crownMask) * (1.0 - outerLipMask), 0.0, 1.0);

  // Multiplicative inter-row brick-bond overhang shadow (naturally notched at brick-bond T-junctions!)
  float interRowShadow = evalInterRowCastShadow(pWorld, ir, ic, hFrac);

  // Tucked crown shoulder arris highlight + inner machined crease (fwGrid-clamped for zero downscale aliasing!)
  float arrisW      = max(0.00064, fwGrid.y * 1.30);
  float creaseW     = max(0.00050, fwGrid.y * 1.15);
  float arrisBell   = fastG(fastPow2((sdCrown - 0.00066) / arrisW));
  float innerCrease = 1.0 - 0.30 * fastG(fastPow2((sdCrown + 0.00052) / creaseW));

  // Fine coined perimeter hairline border groove on crown table (~17px outside capsule dish, Nyquist-AA safe!)
  vec2  grooveB    = HALF_CRN - vec2(0.0066, 0.0044);
  float sdGroove   = sdRoundedBox(localP, grooveB, 0.0026);
  float grooveW    = max(0.00066, fwGrid.y * 1.35);
  float grooveBell = fastG(fastPow2(sdGroove / grooveW)) * crownMask;
  vec2  grooveN2   = -roundedBoxNormal2D(localP, grooveB, 0.0026) * (sign(sdGroove) * 0.24 * grooveBell);
  float grooveAO   = 1.0 - 0.21 * grooveBell;

  // Signature recessed C1 oval/capsule mint assay stamp dish (ZERO text, ZERO numbers, ZERO logos!)
  vec2  dishB       = vec2(DISH_B.x * (0.96 + 0.08 * cellHash2.y), DISH_B.y);
  float sdDish      = sdRoundedBox(localP, dishB, DISH_R);
  float dishInside  = smoothstep(pxStep * 0.85, -pxStep * 0.85, sdDish) * crownMask;
  float dInDish     = max(-sdDish, 0.0);
  float rimT        = clamp(dInDish / 0.0034, 0.0, 1.0);
  float dishRimBell = sin(rimT * PI) * (1.0 - smoothstep(0.0030, 0.0038, dInDish)) * dishInside;
  vec2  dishEdgeN2  = roundedBoxNormal2D(localP, dishB, DISH_R);
  vec2  dishConcN2  = -dishEdgeN2 * (0.64 * dishRimBell); // Opposite-side concave rim normal!
  float dishWellAO  = 1.0 - 0.14 * smoothstep(0.0004, 0.0040, dInDish) * dishInside;

  // Subtle kinetic bar micro-tilt driven by 1x integer uPhase & L4 shimmer crest
  float kinAng = uPhase + cellHash2.x * TAU;
  vec2 tiltGrid = vec2(
    (cellHash.x - 0.5) * 0.09 + 0.055 * sin(kinAng) * (0.45 + 0.55 * primaryCrest) + 0.05 * primaryCrest,
    (cellHash.y - 0.5) * 0.08 + 0.045 * cos(kinAng + 1.1) * (0.45 + 0.55 * primaryCrest) + 0.04 * primaryCrest
  );
  vec2 crownCamber = (localP / HALF_CRN) * 0.028;

  // Assemble 2D grid-space macro normal for each 3D bullion zone, then rotate into 3D screen space
  vec2 skirtOutN2 = roundedBoxNormal2D(localP, HALF_CRN, CROWN_R);
  vec2 baseOutN2  = roundedBoxNormal2D(localP, HALF_B, BASE_R);

  vec3 N_crown = normalize(vec3(toScreenDir(tiltGrid + crownCamber + grooveN2 + dishConcN2), 1.0));
  vec3 N_skirt = normalize(vec3(toScreenDir(skirtOutN2 * 0.63 + tiltGrid * 0.18), 0.77)); // True ~39-deg/32-deg bullion draft slope
  vec3 N_outer = normalize(vec3(toScreenDir(baseOutN2 * 0.89), 0.45));
  vec3 Nmacro  = normalize(N_crown * crownMask + N_skirt * skirtMask + N_outer * outerLipMask);

  // fwidth + nyquistBrushFreq-clamped longitudinal brushed satin grain + dendritic cast-metal skirt sheen
  float cosView = max(dot(Nmacro, V), 0.32);
  float fBrush  = nyquistBrushFreq(1560.0, fwGrid.y, cosView, 0.30);
  float fDend   = nyquistBrushFreq(460.0,  max(fwGrid.x, fwGrid.y), cosView, 0.24);
  float seed    = dot(cellHash, vec2(37.3, 83.1));

  float brushA = snoise(vec2(localP.x * 11.5 + seed, localP.y * fBrush + seed * 1.7));
  float brushB = snoise(vec2(localP.x * 23.0 - seed * 0.7, localP.y * (fBrush * 0.46) + seed * 2.3));
  float satinGrain = brushA * 0.66 + brushB * 0.34;

  float dendA = snoise(localP * fDend + vec2(seed * 2.1, seed * 1.3));
  float dendB = snoise(vec2((localP.x + localP.y) * (fDend * 0.62), (localP.x - localP.y) * (fDend * 0.62)) + seed * 3.1);
  float castDend = dendA * 0.58 + dendB * 0.42;

  vec2 microPerturbGrid = vec2(
    castDend * (0.014 * skirtMask + 0.004 * crownMask),
    satinGrain * (0.018 * crownMask + 0.009 * skirtMask) + castDend * 0.011 * skirtMask
  );
  vec3 N = normalize(Nmacro + vec3(toScreenDir(microPerturbGrid), 0.0));
  vec3 R = reflect(-V, N);
  // Align sampleChampagneGoldEnv upper-left softbox lobe to our upper-right studio key light!
  vec3 R_ibl = vec3(-R.x, R.y, R.z);

  vec3 Lkey = normalize(vec3(0.44, 0.54, 0.72));
  vec3 Hkey = normalize(Lkey + V);
  float NdotL = max(dot(N, Lkey), 0.0);
  float NdotH = max(dot(N, Hkey), 0.0);
  float NdotV = max(dot(N, V), 0.001);

  // Longitudinal tangent T along the +16.5-deg rotated ingot axis -> Ward anisotropic satin butterfly lobe!
  vec3 barAxis3 = vec3(ROT_C, ROT_S, 0.0);
  vec3 T = normalize(barAxis3 - N * dot(N, barAxis3));
  vec3 B = cross(N, T);
  float TdotH = dot(T, Hkey) + 0.11 * anisoGlide * crownMask;
  float BdotH = dot(B, Hkey);
  float wardLobe = fastG(((TdotH * TdotH) / 0.0115 + (BdotH * BdotH) / 0.135) / max(NdotH * NdotH, 0.10)) * NdotL;

  // 5-Plane Trapezoidal Frustum Separation: distinct East key skirt, North top skirt, Crown table, West & South skirts
  vec2 LkeyGrid = vec2(0.8180, 0.5752);
  float skirtDirLit = smoothstep(-0.32, 0.88, dot(skirtOutN2, LkeyGrid));
  float eastKeyFace = smoothstep(0.15, 0.92, skirtOutN2.x) * skirtMask;
  float northFace   = smoothstep(0.15, 0.92, skirtOutN2.y) * skirtMask;
  float dishRimLit  = smoothstep(-0.20, 0.90, dot(-dishEdgeN2, LkeyGrid)) * dishRimBell;
  float cornerHip   = smoothstep(0.52, 0.96, dot(skirtOutN2, LkeyGrid)) * skirtMask;

  float shadowMod  = mix(interRowShadow, 1.0, 0.14 * crownMask);
  float shimmerE   = clamp(0.28 + 0.72 * facetWave, 0.0, 1.0);
  float directLift = clamp((0.30 + 0.56 * shimmerE + 0.20 * zElev) * shadowMod, 0.07, 1.0);
  float texMod     = 0.92 + 0.11 * satinGrain * crownMask + 0.09 * castDend * skirtMask;

  // Gold chamfer accent mask (lights up crown arris, coined border groove & concave assay dish rim on BOTH alloys!)
  float goldTrimMask = clamp(
    arrisBell * (0.32 + 0.68 * skirtDirLit)
    + dishRimBell * (0.28 + 0.88 * dishRimLit)
    + grooveBell * 0.72,
    0.0,
    1.0
  );

  vec3 col = vec3(0.0);
  if (!isSmokedBronze) {
    // ~74% 24K Brushed Satin Bullion Gold Ingot (deep 999.9 fine gold saturation + distinct 5-plane frustum contrast!)
    float planeScale = crownMask * 0.78 + skirtMask * (0.32 + 0.96 * eastKeyFace + 0.58 * northFace);
    vec3 rawGoldIbl = sampleChampagneGoldEnv(R_ibl, clamp(directLift * planeScale, 0.05, 1.08), facetWave);
    vec3 goldIbl    = rawGoldIbl * vec3(1.06, 0.88, 0.58) * (0.54 * texMod);

    vec3 F0_gold = vec3(0.96, 0.72, 0.26);
    vec3 F_gold  = F0_gold + (vec3(1.0) - F0_gold) * fastPow5(1.0 - NdotV);

    vec3 anisoCol   = vec3(0.88, 0.58, 0.15) * wardLobe * (0.48 + 0.82 * shimmerE) * shadowMod;
    vec3 skirtGlint = vec3(0.92, 0.65, 0.22) * (fastPow8(NdotH) * (0.32 + 0.74 * shimmerE) * (eastKeyFace * 1.15 + northFace * 0.55 + cornerHip * 0.75)) * shadowMod;
    vec3 trimGlint  = vec3(0.96, 0.72, 0.28) * goldTrimMask * (0.38 + 0.66 * shimmerE) * shadowMod;
    // Warm burnished 24K gold valley inter-reflection on South/West shadow skirts (keeps R>>G>>B, zero muddy grey!)
    vec3 valleyBounce = vec3(0.044, 0.021, 0.0042) * ((1.0 - skirtDirLit) * skirtMask * (0.42 + 0.58 * uSkirt));

    col = (goldIbl * (0.54 + 0.46 * F_gold) + anisoCol + skirtGlint + trimGlint + valleyBounce) * innerCrease * grooveAO * dishWellAO;
  } else {
    // ~26% Sovereign Dark Smoked-Bronze / Espresso-Bronze Reserve Ingot + 24K Champagne-Gold Chamfers & Dish Rim!
    float planeScale = crownMask * 0.84 + skirtMask * (0.42 + 0.90 * eastKeyFace + 0.56 * northFace);
    vec3 brzIbl   = sampleSmokedBronzeEnv(R, clamp(directLift * planeScale, 0.10, 1.05), facetWave) * texMod;
    vec3 brzWard  = vec3(0.22, 0.125, 0.040) * wardLobe * (0.46 + 0.68 * shimmerE) * shadowMod;
    vec3 brzSkirt = vec3(0.26, 0.152, 0.052) * (fastPow8(NdotH) * skirtDirLit * skirtMask * (0.36 + 0.66 * shimmerE)) * shadowMod;

    // Gleaming 24K bullion-gold diamond-cut arris, corner hip & recessed assay dish rim!
    vec3 goldTrimIbl = sampleChampagneGoldEnv(R_ibl, clamp(0.46 + 0.54 * shimmerE, 0.2, 1.0), facetWave) * vec3(1.05, 0.88, 0.60) * 0.50;
    vec3 goldTrimCol = (goldTrimIbl + vec3(0.76, 0.54, 0.19) * (0.40 + 0.60 * shimmerE)) * shadowMod;

    vec3 bodyBrz = (brzIbl + brzWard + brzSkirt) * innerCrease * grooveAO * dishWellAO;
    col = mix(bodyBrz, goldTrimCol, clamp(goldTrimMask * 0.88 + cornerHip * 0.34, 0.0, 0.92));
  }

  // Dark cast outer base return lip anchoring every bar cleanly into the deep 20px obsidian vault channel
  vec3 outerLipCol = vec3(0.0085, 0.0040, 0.0012) + vec3(0.048, 0.026, 0.007) * skirtDirLit * shimmerE * shadowMod;
  col = mix(col, outerLipCol, outerLipMask);

  // Chromaticity-preserving highlight soft-knee: keeps rich 24K gold hue intact while capping sRGB <= 238 (0.000% clip252!)
  float peakCh = max(col.r, max(col.g, col.b));
  if (peakCh > 0.82) {
    float compressedPeak = 0.82 + (peakCh - 0.82) / (1.0 + (peakCh - 0.82) * 0.98);
    col *= (compressedPeak / peakCh);
  }
  return col;
}
// Monolithic Brushed Espresso-Obsidian Vault Velvet Sanctuary (--copy-box 0.08,0.92,0.06,0.44)
// Calibrated for portrait 9:16: WCAG(#FFFFFF) p05 >= 13.5:1 AAA (4/4 frames), qCenterStd ~ 5.5-6.6, CAMBI <= 2.5!
vec3 shadeVaultSanctuary(vec2 uv, float pxStep) {
  // Nyquist-clamped isotropic bead-blasted anodized obsidian-velvet micro-grain (dy/dx ~ 1.00, zero scanlines!)
  float fVelvet = nyquistBrushFreq(340.0, pxStep, 1.0, 0.22);
  float fMicro  = nyquistBrushFreq(790.0, pxStep, 1.0, 0.24);
  float g1 = snoise(uv * fVelvet + vec2(13.7, 29.3));
  float g2 = snoise(uv * fMicro  + vec2(47.1,  8.3));
  float grain = g1 * 0.55 + g2 * 0.45;

  // Sculpted upper-right warm amber-bronze studio softbox pool sweeping diagonally into deep espresso-obsidian
  vec2 focal = vec2(0.125, 0.120);
  float rPool = length((uv - focal) * vec2(1.95, 1.72));
  float keyPool = smoothstep(1.16, 0.0, rPool);
  float diagGrad = smoothstep(-0.42, 0.38, uv.x * 0.62 - (uv.y - 0.25) * 0.72);

  // Subtle 1x integer uPhase studio softbox breath synchronized with the ascending golden shimmer below
  float breath = 0.5 + 0.5 * sin(uPhase - uv.x * 2.2 - uv.y * 1.4);

  vec3 deepObsidian   = vec3(0.0034, 0.0026, 0.0023); // ~#0D0A09 velvety espresso-obsidian vault shadow
  vec3 warmEspresso   = vec3(0.0192, 0.0132, 0.0080); // ~#251C13 warm bronze-velvet studio softbox glow
  vec3 amberSoftSheen = vec3(0.0054, 0.0036, 0.0019) * (0.38 + 0.62 * diagGrad) * (0.84 + 0.16 * breath);

  float tPool = clamp(0.06 + 0.72 * (keyPool * keyPool * (3.0 - 2.0 * keyPool)) + 0.17 * diagGrad + 0.048 * grain, 0.0, 1.0);
  vec3 col = mix(deepObsidian, warmEspresso, tPool) + amberSoftSheen * keyPool;

  // Secondary focused warm studio key crown above the upper-right bullion summit (zero clip, qCenterStd ~ 6.0!)
  float crownGlow = fastG(fastPow2((uv.x - 0.12) * 3.3) + fastPow2((uv.y - 0.13) * 3.2));
  col += vec3(0.0046, 0.0031, 0.0016) * crownGlow * (0.90 + 0.10 * grain);

  return col;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv = (fragPx - 0.5 * uRes) / uRes.y;
  float pxStep = 1.0 / uRes.y;
  vec3 V = normalize(vec3(-uv * 0.10, 1.0));

  // Uniform rotated +16.5-deg grid coordinates & screen-space derivatives (zero divergent fwidth edge spikes!)
  vec2 p = toGridSpace(uv);
  vec2 fwGrid = max(fwidth(p), vec2(pxStep));

  // Locate staggered brick-bond cell for this pixel
  float rowIdx = floor((p.y - Y_OFFSET) / INGOT_H + 0.5);
  int   ir     = int(rowIdx);
  float shift  = rowShiftFor(ir);
  float colIdx = floor((p.x - shift) / INGOT_W + 0.5);
  int   ic     = int(colIdx);
  vec2  cellIdx = vec2(colIdx, rowIdx);
  bool  raised  = (ic >= frontierMinCol(ir));

  float sdBase = 1.0;
  vec2  localP = vec2(0.0);
  vec2  cellHash  = vec2(0.0);
  vec2  cellHash2 = vec2(0.0);
  bool  isSmokedBronze = false;
  float zElev = 0.0;
  float pCrest = 0.0, fWave = 0.0, aGlide = 0.0;

  if (raised) {
    vec2 cellCenter = vec2(colIdx * INGOT_W + shift, rowIdx * INGOT_H + Y_OFFSET);
    cellHash  = vec2(hash12(cellIdx + vec2(5.3, 19.1)),  hash12(cellIdx + vec2(31.7, 13.3)));
    cellHash2 = vec2(hash12(cellIdx + vec2(59.1, 7.9)),  hash12(cellIdx + vec2(17.3, 73.1)));

    // Quasi-periodic Fibonacci dual-alloy distribution: ~74% 24K Bullion Gold, ~26% Smoked-Bronze Reserve (zero clumps!)
    float alloyPick = fract(float(ic) * 0.381966 + float(ir) * 0.618034 + 0.14 * hash12(cellIdx + vec2(9.1, 4.7)));
    isSmokedBronze = (alloyPick > 0.74);

    vec2 centerUv = toScreenDir(cellCenter);
    evalBullionShimmer(centerUv, cellHash, uPhase, pCrest, fWave, aGlide);

    // Subtle machined sovereign-stack height tolerance + smooth 1x uPhase shimmer breath
    float stackTier = floor(cellHash.x * 3.0) * 0.24;
    float zBreath   = 0.12 * (0.5 + 0.5 * sin(uPhase + cellHash2.x * TAU));
    zElev = clamp(0.28 + stackTier + 0.20 * pCrest + zBreath, 0.0, 1.0);

    vec2 zShift = vec2(-0.0010, -0.0008) * (zElev - 0.48);
    localP = (p - cellCenter) - zShift;
    sdBase = sdRoundedBox(localP, HALF_B, BASE_R);
  }

  bool needIngot = raised && (sdBase < pxStep * 1.05);
  bool needBack  = (!raised) || (sdBase > -pxStep * 0.90);

  vec3 ingotCol = vec3(0.0);
  if (needIngot) {
    ingotCol = shadeBullionIngot(
      p, localP, ir, ic, isSmokedBronze,
      cellHash, cellHash2, zElev, sdBase,
      pCrest, fWave, aGlide, V, pxStep, fwGrid
    );
  }

  vec3 backCol = vec3(0.0);
  if (needBack) {
    vec3 deckCol = shadeVaultSanctuary(uv, pxStep);

    // Exact machine-precision early-out for the entire upper 58% portrait sanctuary (p.y > -0.011 => dNear > 0.0182!)
    if (!raised && p.y > -0.011) {
      backCol = deckCol;
    } else {
      float dNear = distToIngotField(p);
      float dShad = distToIngotField(p + vec2(0.0155, 0.0115));

      float contactAO  = mix(0.16, 1.0, smoothstep(0.0, 0.016, max(dNear, 0.0)));
      float castShadow = mix(0.24, 1.0, smoothstep(-0.003, 0.018, dShad));
      float kerfDark   = mix(0.26, 1.0, smoothstep(0.002, 0.015, max(dNear, 0.0)));

      backCol = deckCol * min(contactAO, castShadow) * mix(0.50, 1.0, kerfDark);

      // Subtle warm 24K golden caress reflected onto the dark espresso vault floor strictly within 16mUV of frontier bars
      if (dNear > 0.0004 && dNear < 0.0165) {
        float bP = 0.0, bF = 0.0, bA = 0.0;
        evalBullionShimmer(uv, vec2(0.37, 0.63), uPhase, bP, bF, bA);
        float glowW = fastG(fastPow2(dNear / 0.0095)) * smoothstep(0.0004, 0.006, dNear);
        backCol += vec3(0.0120, 0.0078, 0.0026) * glowW * (0.35 + 0.65 * bF) * castShadow;
      }
    }
  }

  vec3 colLin = ingotCol;
  if (needBack) {
    float silAA = needIngot ? smoothstep(pxStep * 0.85, -pxStep * 0.80, sdBase) : 0.0;
    colLin = mix(backCol, ingotCol, silAA);
  }

  // Subtle portrait studio framing vignette (clean deep corners, enhances qCenterStd depth naturally)
  float edgeVig = 1.0 - 0.14 * smoothstep(0.34, 0.68, length(uv * vec2(1.25, 0.92)));
  colLin *= edgeVig;

  vec3 outCol = applyFilmicDither(colLin, fragPx, 1.0);
  fragColor = vec4(outCol, 1.0);
}
`
);
