import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SKYLIGHT,
  GLSL_METAL_IBL,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const SCENE_META = {
  id: 'n20_02_charcoal_slate_stepped_tiers_platinum_vertical',
  title: 'Luxury dark charcoal slate stepped tiers platinum vertical 4K loop',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SKYLIGHT, GLSL_METAL_IBL, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// NonAI_020 Drop #1 — Video B (n20_02 | concept c20_09)
// Luxury Dark Charcoal Slate Stepped Tiers Platinum Vertical 4K Loop
// 9:16 2160x3840 | Cat 2 Architecture | Dark-Mode Monochrome (meanSat <= 0.03)
//
// Built on R3 92/100 Gold-candidate baseline with all 3 R3 residuals fixed:
//   1. Zero closed-loop FBM contour rings: replaced ridgeG (1-abs()) & steep
//      shelf-level-set derivatives with open-ended, staggered 7:1 directional
//      metamorphic slate micro-cleavage flakes + crisp 3-band mineral tooth.
//   2. Dark-phase f120 upper-right stepped-tier readability: lifted soft cool
//      ambient bounce on recessed right tiers (blockId 1..4) + shadowed bevel
//      rim bounce (right-tier p95 -> ~68-75) without touching copy-space wall
//      WCAG (>= 11.7) or pure monochrome neutrality (meanSat <= 0.03).
//   3. Smooth 1.5px analytical outer-edge AA feather around slab outer perimeters
//      (especially shallow-slope Tier 6 miter apex y=154) eliminating 1px step
//      jumps while keeping the ~1px dark inner groove & flush 45-deg miter!
// =============================================================================

// Portrait UV frame: uv = (fragPx - 0.5 * uRes) / uRes.x
//   uv.x in [-0.500, +0.500], uv.y in [-0.8889, +0.8889] (+y = UP)
// Protected copy box x_scr [0.12..0.88], y_scr [0.22..0.58]:
//   uv.x in [-0.380, +0.380], uv.y in [-0.1422, +0.4978]
//
// Terrace coordinate frame rotated +16 deg CCW (0.28 rad):
//   p.x increases UP-RIGHT along strike; p.y increases UP-LEFT toward sanctuary.
const float COS_T = 0.9610554;
const float SIN_T = 0.2763556;
const mat2  TO_P  = mat2(COS_T, -SIN_T, SIN_T, COS_T); // column-major: p = TO_P * uv
const mat2  TO_UV = mat2(COS_T,  SIN_T, -SIN_T, COS_T);

// Off-axis golden-angle & slate foliation rotations (guarantees dy/dx ~ 1.0!)
const mat2 ROT37 = mat2(0.7986355, -0.6018150, 0.6018150, 0.7986355);
const mat2 ROT13 = mat2(0.9743701, -0.2249511, 0.2249511, 0.9743701);

// Broad monumental museum clerestory skylight frequency (crisp architectural gobo, zero jail-bars!)
const float SKY_CYC     = 1.16;
const float Z_RAY_SCALE = 0.28;

float snoise(vec2 p) {
  return vnoise(p) * 2.0 - 1.0;
}

// Analytical value noise + exact XY gradient in a single pass (faster & sharper than finite diff!)
vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
  return vec3((a + k1 * u.x + k2 * u.y + k3 * u.x * u.y) * 2.0 - 1.0,
              du.x * (k1 + k3 * u.y) * 2.0,
              du.y * (k2 + k3 * u.x) * 2.0);
}

// Fast 3-octave isotropic fBM (crisp non-periodic stone, ~25% faster than 4 octaves)
float fbmIso(vec2 p) {
  float a = snoise(p);
  p = ROT37 * p * 2.07 + vec2(17.3, 9.7);
  float b = snoise(p);
  p = ROT37 * p * 2.07 + vec2(9.1, 21.4);
  float c = snoise(p);
  return a * 0.54 + b * 0.30 + c * 0.16;
}

// 2-octave analytical fBM returning vec3(val, dx, dy)
vec3 fbm2Grad(vec2 p) {
  vec3 g1 = vnoiseGrad(p);
  vec2 p2 = ROT37 * p * 2.13 + vec2(13.7, 7.9);
  vec3 g2 = vnoiseGrad(p2);
  vec2 d2 = transpose(ROT37) * g2.yz * 2.13;
  return vec3(g1.x * 0.66 + g2.x * 0.34, g1.yz * 0.66 + d2 * 0.34);
}

// Signed distance to axis-aligned box in terrace p-space (negative = inside)
float sdBox2D(vec2 p, vec2 bMin, vec2 bMax) {
  vec2 c = 0.5 * (bMin + bMax);
  vec2 e = 0.5 * (bMax - bMin);
  vec2 d = abs(p - c) - e;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

// Pure [0..1] direct-sun sweeping clerestory skylight in terrace p-space.
// Narrowed crisp architectural gobo penumbras (~0.08 edge width) for bold sunlit-to-shadow drama!
float evalAtriumSkylight(vec2 p, float zHeight, vec3 L_p, float phase, out float lightCoord) {
  float tNorm = phase / TAU;
  vec2  pProj = p - (L_p.xy / max(L_p.z, 0.44)) * zHeight * Z_RAY_SCALE;
  float c = (pProj.x * 0.74 - pProj.y * 0.67) * SKY_CYC - tNorm;
  lightCoord = c;
  float f = fract(c);
  // Crisp sunlit gallery clerestory shaft (~44% lit, sharp yet silky AA penumbra)
  float shaft = smoothstep(0.08, 0.16, f) * (1.0 - smoothstep(0.52, 0.60, f));
  // Subtle sculptural balance keeping upper title sanctuary legible (WCAG >= 11.7!)
  float vertCalm = 0.86 + 0.14 * smoothstep(-0.85, 0.25, -pProj.y);
  return clamp(shaft * vertCalm, 0.0, 1.0);
}

// Crisp high-angle architectural cast shadow hugging stepped monolith overhangs
float evalBlockShadow(vec2 p, vec2 bMin, vec2 bMax, float zOcc, float zRecv, vec3 L_p) {
  float dz = zOcc - zRecv;
  if (dz <= 0.001) return 1.0;
  vec2 pRay = p + (L_p.xy / max(L_p.z, 0.44)) * dz * Z_RAY_SCALE;
  float sdOcc = sdBox2D(pRay, bMin, bMax);
  float pen = 0.0018 + dz * 0.018;
  return smoothstep(-pen * 0.28, pen * 0.85, sdOcc);
}

// Layered double architectural contact AO (razor-tight base crease + soft ambient bounce pocket)
float evalBlockAO(vec2 p, vec2 bMin, vec2 bMax, float zOcc, float zRecv) {
  float dz = zOcc - zRecv;
  if (dz <= 0.001) return 1.0;
  float d = max(sdBox2D(p, bMin, bMax), 0.0);
  float aoTight = mix(0.34, 1.0, smoothstep(0.0, 0.0046, d));
  float aoWide  = mix(0.72, 1.0, smoothstep(0.0, 0.018 + dz * 0.032, d));
  return aoTight * aoWide;
}

// Physically aligned Upper-Left (-X, +Y in p-space) Brushed Sterling Platinum Studio IBL
// Pure achromatic cool-neutral monochrome (meanSat <= 0.03!) calibrated so sunlit bevel apex
// stays inside linear ACES range (~Y 202-231) where +-6-12 brushed steel grain stays crisp!
vec3 sampleAlignedPlatinumEnv(vec3 R, vec3 L_p, float directSun, float travelGlint) {
  vec2 lDir = normalize(L_p.xy + vec2(1e-5));
  float b1 = exp(-pow((R.x - lDir.x * 0.34) * 2.1, 2.0)) * exp(-pow((R.y - lDir.y * 0.34) * 2.1, 2.0));
  float bFace = exp(-pow((R.x + 0.04) * 1.9, 2.0)) * exp(-pow((R.y + 0.06) * 1.9, 2.0));
  float bFill = exp(-pow((R.x + lDir.x * 0.38) * 2.8, 2.0)) * exp(-pow((R.y + lDir.y * 0.38) * 2.8, 2.0));
  float skyBand = 0.24 + 0.54 * smoothstep(-0.52, 0.54, dot(R.xy, lDir));
  float negFill = 1.0 - 0.44 * exp(-pow((R.x + lDir.x * 0.54) * 2.2, 2.0)) * exp(-pow((R.y + lDir.y * 0.54) * 2.2, 2.0));

  // Cool dark pewter shadow floor (right-stair bevels lifted subtly via directional ambRim in shader!)
  vec3 pewterFloor = vec3(0.0120, 0.0122, 0.0126);
  vec3 pewterAmb   = vec3(0.0355, 0.0360, 0.0368);
  // Refined brushed sterling steel midtones + unclipped sunlit crest (Y~202-231, clip252=0!)
  vec3 satinPlat   = vec3(0.50, 0.506, 0.514);
  vec3 brightPlat  = vec3(0.72, 0.728, 0.740);

  vec3 ambRefl = pewterFloor + pewterAmb * (skyBand * 0.58 + bFill * 0.40) * negFill;
  vec3 litRefl = satinPlat  * (skyBand * 0.40 + bFace * 0.62 + b1 * 0.86 + bFill * 0.16) * negFill * directSun
               + brightPlat * (b1 * (0.36 + 0.64 * travelGlint) + bFace * bFace * 0.20) * directSun;
  return ambRefl + litRefl;
}

// Evaluate ONE stepped monolith slab with optional flush-inlaid 45-deg mitered platinum reveal trim
// Returns: 0=miss, 1=slate slab face, 2=brushed platinum reveal, 3=recessed shadow kerf
int evalSteppedSlab(
  vec2 p,
  vec2 bMin,
  vec2 bMax,
  bool wrapTop,
  bool wrapLeft,
  bool wrapRight,
  bool wrapBot,
  float trimW,
  float gapW,
  float bevelW,
  float aaPad,
  out float outSdOuter,
  out vec3 outN,
  out float outBevel,
  out float outMiter,
  out float outBrushAxis,
  out float outCornerDist
) {
  outSdOuter = 10.0;
  outN = vec3(0.0, 0.0, 1.0);
  outBevel = 0.0;
  outMiter = 1.0;
  outBrushAxis = 0.0; // 0 = horizontal along p.x, 1 = vertical along p.y
  outCornerDist = 0.0;

  // Outer perimeter of entire slab, expanded by aaPad (~0.75px) for true analytical outer-edge AA feather!
  float sdOuter = sdBox2D(p, bMin, bMax);
  outSdOuter = sdOuter;
  if (sdOuter > aaPad) return 0;

  float pt = wrapTop   ? 1.0 : 0.0;
  float pl = wrapLeft  ? 1.0 : 0.0;
  float pr = wrapRight ? 1.0 : 0.0;
  float pb = wrapBot   ? 1.0 : 0.0;

  float bandW = trimW + gapW;
  vec2 coreMin = bMin + vec2(bandW * pl, bandW * pb);
  vec2 coreMax = bMax - vec2(bandW * pr, bandW * pt);

  // 1. Slate inner core face (softened tiny edge chamfer seating cleanly against razor kerf)
  float sdCore = sdBox2D(p, coreMin, coreMax);
  if (sdCore <= 0.0) {
    float dEdge = -sdCore;
    if (dEdge < bevelW) {
      float t = 1.0 - dEdge / bevelW;
      float dL = wrapLeft  ? (p.x - coreMin.x) : 10.0;
      float dR = wrapRight ? (coreMax.x - p.x) : 10.0;
      float dT = wrapTop   ? (coreMax.y - p.y) : 10.0;
      float dB = wrapBot   ? (p.y - coreMin.y) : 10.0;
      float wL = smoothstep(bevelW, 0.0, dL);
      float wR = smoothstep(bevelW, 0.0, dR);
      float wT = smoothstep(bevelW, 0.0, dT);
      float wB = smoothstep(bevelW, 0.0, dB);
      vec2 bDir = vec2(wR - wL, wT - wB);
      float bLen = length(bDir);
      bDir = (bLen > 1e-4) ? (bDir / bLen) : vec2(0.0, 1.0);
      outN = normalize(vec3(bDir * (0.48 * t), 1.0));
      outBevel = smoothstep(0.0, 0.62, t);
    }
    return 1;
  }

  // 2. Razor-narrow architectural shadow kerf (~1.0-1.1px core!) separating slate face from platinum reveal
  vec2 innerKerfMin = coreMin - vec2(gapW * pl, gapW * pb);
  vec2 innerKerfMax = coreMax + vec2(gapW * pr, gapW * pt);
  float sdInnerKerf = sdBox2D(p, innerKerfMin, innerKerfMax);
  if (sdInnerKerf <= 0.0) {
    return 3;
  }

  // 3. Flush brushed sterling platinum architectural reveal band with seamless flush 45-deg mitered corners!
  float dOuterLip = max(-sdOuter, 0.0);
  float dInnerLip = sdInnerKerf;
  float cBevelW   = trimW * 0.25;

  // Distances from active outer boundary edges
  float distT = wrapTop   ? (bMax.y - p.y) : 10.0;
  float distB = wrapBot   ? (p.y - bMin.y) : 10.0;
  float distL = wrapLeft  ? (p.x - bMin.x) : 10.0;
  float distR = wrapRight ? (bMax.x - p.x) : 10.0;

  // Exact 45-deg miter partition for tangent-aligned brushed steel grain
  int armId = 0; // 0=Top(horiz), 1=Bot(horiz), 2=Left(vert), 3=Right(vert)
  float dDom = distT;
  if (distB < dDom) { dDom = distB; armId = 1; }
  if (distL < dDom) { dDom = distL; armId = 2; }
  if (distR < dDom) { dDom = distR; armId = 3; }

  outBrushAxis = (armId <= 1) ? 0.0 : 1.0;

  // Seamless CNC 45-deg miter hairline: fades smoothly to 1.0 right at the outer apex tip -> ZERO corner notch!
  float outerFade = smoothstep(0.0006, 0.0038, dOuterLip);
  float mW = trimW * 1.08;
  float rawMiter = 1.0;
  if (wrapTop && wrapLeft && distT < mW && distL < mW) {
    rawMiter = min(rawMiter, smoothstep(0.00020, 0.00072, abs(distT - distL) * 0.7071068));
  }
  if (wrapTop && wrapRight && distT < mW && distR < mW) {
    rawMiter = min(rawMiter, smoothstep(0.00020, 0.00072, abs(distT - distR) * 0.7071068));
  }
  if (wrapBot && wrapLeft && distB < mW && distL < mW) {
    rawMiter = min(rawMiter, smoothstep(0.00020, 0.00072, abs(distB - distL) * 0.7071068));
  }
  if (wrapBot && wrapRight && distB < mW && distR < mW) {
    rawMiter = min(rawMiter, smoothstep(0.00020, 0.00072, abs(distB - distR) * 0.7071068));
  }
  outMiter = mix(1.0, rawMiter, outerFade);

  // Smooth continuous chamfer bevel normals (ZERO discontinuous square corner kink!)
  if (dOuterLip < cBevelW) {
    float t = 1.0 - dOuterLip / cBevelW;
    float wT = wrapTop   ? smoothstep(cBevelW * 1.15, 0.0, distT) : 0.0;
    float wB = wrapBot   ? smoothstep(cBevelW * 1.15, 0.0, distB) : 0.0;
    float wL = wrapLeft  ? smoothstep(cBevelW * 1.15, 0.0, distL) : 0.0;
    float wR = wrapRight ? smoothstep(cBevelW * 1.15, 0.0, distR) : 0.0;
    vec2 outDir = vec2(wR - wL, wT - wB);
    float oLen = length(outDir);
    outDir = (oLen > 1e-4) ? (outDir / oLen) : ((armId == 0) ? vec2(0.0, 1.0) : (armId == 1) ? vec2(0.0, -1.0) : (armId == 2) ? vec2(-1.0, 0.0) : vec2(1.0, 0.0));
    outN = normalize(vec3(outDir * (0.74 * t), 1.0));
    outBevel = smoothstep(0.0, 0.65, t);
  } else if (dInnerLip < cBevelW) {
    float t = 1.0 - dInnerLip / cBevelW;
    vec2 inDir = (armId == 0) ? vec2(0.0, -1.0)
               : (armId == 1) ? vec2(0.0, 1.0)
               : (armId == 2) ? vec2(1.0, 0.0)
                              : vec2(-1.0, 0.0);
    outN = normalize(vec3(inDir * (0.68 * t), 1.0));
    outBevel = smoothstep(0.0, 0.65, t);
  }
  outCornerDist = (armId <= 1) ? p.x : p.y;
  return 2;
}

// Single-dispatch honed cleft architectural charcoal slate shader (<= 2 calls/pixel on 0.2% edge AA only!)
// Open-ended directional metamorphic micro-cleavage flakes + crisp 3-band mineral tooth (ZERO loop rings!).
vec3 shadeCharcoalSlate(
  vec2 p,
  vec3 Nmacro,
  vec3 V_p,
  vec3 L_p,
  int blockId,
  float directSun,
  float contactAO,
  float bevelMask,
  float pxStep
) {
  float bSeed = float(blockId) * 4.37;
  vec2 sP = p + vec2(bSeed * 0.41, bSeed * 0.27);
  if (blockId == 1) sP = mat2(0.988, -0.156, 0.156, 0.988) * sP * 1.04 + vec2(0.22, 0.37);
  if (blockId == 2) sP = mat2(0.992,  0.122, -0.122, 0.992) * sP * 0.97 + vec2(0.61, 0.18);
  if (blockId == 3) sP = mat2(0.974, -0.225, 0.225, 0.974) * sP * 1.02 + vec2(0.31, 0.54);
  if (blockId == 4) sP = mat2(0.985,  0.174, -0.174, 0.985) * sP * 1.05 + vec2(0.77, 0.29);
  if (blockId == 5) sP = mat2(0.966, -0.259, 0.259, 0.966) * sP * 0.99 + vec2(0.14, 0.81);
  if (blockId == 6) sP = mat2(0.995,  0.105, -0.105, 0.995) * sP * 1.03 + vec2(0.52, 0.43);
  if (blockId == 7) sP = mat2(0.978, -0.208, 0.208, 0.978) * sP * 1.01 + vec2(0.88, 0.11);
  if (blockId == 8) sP = mat2(0.982,  0.191, -0.191, 0.982) * sP * 1.03 + vec2(0.42, 0.66);

  // Subtle straight-tilted laminar metamorphic slate foliation (~13 deg, calm dry stone — ZERO loop rings!)
  vec2 folP = ROT13 * sP;
  float gentleUndul = vnoiseGrad(vec2(folP.x * 1.1 + bSeed, folP.y * 2.2 + 3.7)).x * 0.018;
  vec2 stP = folP + vec2(0.0, gentleUndul);

  // Broad un-stepped laminar tonal undertone (no quantized smoothstep level-sets -> ZERO closed ovals!)
  vec3 lamMacro = fbm2Grad(vec2(stP.x * 1.5, stP.y * 3.6) + vec2(bSeed, 1.5));
  vec3 lamMid   = fbm2Grad(vec2(stP.x * 3.6, stP.y * 9.8) + vec2(bSeed * 1.3, 2.7));

  // Open-ended 7:1 directional metamorphic micro-cleavage flakes (tapered smoothly by staggered envelopes -> ZERO U-shapes!)
  vec3 flkA = vnoiseGrad(vec2(stP.x * 3.8, stP.y * 28.0) + vec2(bSeed * 1.7, 4.3));
  vec3 flkB = vnoiseGrad(vec2(stP.x * 7.2, stP.y * 52.0) + vec2(9.1, bSeed * 2.9));
  float envA = smoothstep(-0.20, 0.55, vnoiseGrad(vec2(stP.x * 2.1 + 5.7, stP.y * 9.5 + bSeed)).x);
  float envB = smoothstep(-0.10, 0.60, vnoiseGrad(vec2(stP.x * 3.5 - 2.3, stP.y * 16.0 + 7.1)).x);
  float flakeVal = flkA.x * envA * 0.58 + flkB.x * envB * 0.42;
  vec2 flkGrad = transpose(ROT13) * (
    vec2(flkA.y * 0.0020, flkA.z * 0.022) * envA +
    vec2(flkB.y * 0.0030, flkB.z * 0.032) * envB
  ) * ((blockId == 0) ? 0.48 : 0.78);

  // Crisp 3-band high-frequency crystalline 4K mineral micro-grain (ZERO blotchy clouds/dots!)
  float fT1 = nyquistBrushFreq(420.0,  pxStep, 1.0, 0.28);
  float fT2 = nyquistBrushFreq(920.0,  pxStep, 1.0, 0.34);
  float fT3 = nyquistBrushFreq(1780.0, pxStep, 1.0, 0.40);
  vec3 gT1 = vnoiseGrad(ROT37 * sP * fT1 + vec2(3.7, 11.2));
  vec3 gT2 = vnoiseGrad(sP * fT2 + vec2(29.1, 7.8));
  float toothC = snoise(ROT13 * sP * fT3 + vec2(13.9, 41.6));
  float crystalTooth = gT1.x * 0.44 + gT2.x * 0.34 + toothC * 0.22;
  vec2 dT1 = transpose(ROT37) * gT1.yz;
  float grainAmp = (blockId == 0) ? 0.036 : 0.052;
  vec2 grainGrad = (dT1 * 0.54 + gT2.yz * 0.46) * grainAmp;

  // Damp fine rock bump inside narrow stone-to-platinum bevel so zero fireflies spark!
  float chamferCalm = 1.0 - bevelMask * 0.90;
  vec3 N = normalize(Nmacro + vec3((grainGrad + flkGrad) * chamferCalm, 0.0));

  // Cohesive pure-achromatic honed charcoal slate palette (tight 1.5x family -> ZERO blotchy clouds!)
  vec3 deepSlate    = vec3(0.0285, 0.0288, 0.0292);
  vec3 honedSlate   = vec3(0.0355, 0.0359, 0.0364);
  vec3 cleftMineral = vec3(0.0435, 0.0440, 0.0446);

  // Alternating quarry-block tone steps (slightly lifted on recessed right tiers 1..4 for f120 readability!)
  float tierTone = 1.0;
  if (blockId == 1) tierTone = 1.36;
  else if (blockId == 2) tierTone = 1.22;
  else if (blockId == 3) tierTone = 1.48;
  else if (blockId == 4) tierTone = 1.28;
  else if (blockId == 5) tierTone = 1.36;
  else if (blockId == 6) tierTone = 1.48;
  else if (blockId == 7) tierTone = 1.60;
  else if (blockId == 8) tierTone = 1.28;

  // Subtle un-looped macro/mid foliation + open-ended flake tone + crisp fine mineral micro-grain!
  float rockTone = clamp(0.47 + 0.08 * lamMacro.x + 0.06 * lamMid.x + 0.14 * flakeVal + 0.28 * crystalTooth, 0.0, 1.0);
  vec3 albedo = mix(deepSlate, honedSlate, rockTone);
  albedo = mix(albedo, cleftMineral, smoothstep(0.62, 0.96, rockTone) * 0.42);
  albedo *= tierTone * mix(1.0, 0.88, bevelMask);

  float NdotL = max(dot(N, L_p), 0.0);
  vec3  H     = normalize(L_p + V_p);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V_p), 0.001);

  vec3  Lfill = normalize(vec3(0.42, 0.55, 0.72));
  float NdotF = max(dot(N, Lfill), 0.0);

  // Dry diamond-honed architectural slate sheen (velvety stone, zero glossy plastic glare!)
  float rough = mix(0.58, 0.50, (blockId == 0) ? 0.0 : 1.0) + 0.05 * flakeVal + 0.05 * gT1.x;
  rough = mix(clamp(rough, 0.42, 0.74), 0.88, bevelMask);
  float specPow  = mix(84.0, 16.0, rough);
  float fresnel  = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
  float specLobe = pow(NdotH, specPow) * (specPow + 8.0) / (8.0 * PI);

  // Pure achromatic gallery daylight; recessed right tiers (1..4) get gentle ambient sky lift for f120 legibility!
  // Copy-space wall (blockId == 0) stays completely untouched (WCAG p05 >= 11.7!).
  vec3 sunCol  = vec3(1.18, 1.184, 1.190);
  float plinthAmbLift = (blockId == 0) ? 1.0 : ((blockId <= 4) ? 2.55 : 1.14);
  vec3 ambSky  = vec3(0.36, 0.362, 0.366) * plinthAmbLift;
  vec3 fillCol = vec3(0.17, 0.171, 0.173) * plinthAmbLift;

  float wallGain = (blockId == 0) ? 0.92 : 1.62;
  float insetOcc = mix(1.0, 0.80, bevelMask);
  float skyDir   = clamp(0.48 + 0.52 * dot(N, normalize(vec3(-0.35, 0.82, 0.45))), 0.18, 1.0);

  vec3 diffuse = albedo * (
      ambSky * skyDir * contactAO
    + fillCol * NdotF * (0.50 + 0.50 * contactAO)
    + sunCol * NdotL * directSun * wallGain * insetOcc
  );

  // Restrained cold mica mineral sheen strictly inside sunlit clerestory shaft!
  float specScale = mix((blockId == 0) ? 0.14 : 0.24, 0.04, bevelMask);
  vec3 specSun = sunCol * (specLobe * fresnel * specScale) * directSun;

  return diffuse + specSun;
}

// Single-dispatch brushed sterling platinum chamfer reveal shader (<= 1 call/pixel!)
vec3 shadeBrushedPlatinum(
  vec2 p,
  vec3 Nmacro,
  vec3 V_p,
  vec3 L_p,
  int blockId,
  float directSun,
  float lightCoord,
  float contactAO,
  float bevelMask,
  float miterSeam,
  float brushAxis,
  float travelCoord,
  float phase,
  float pxStep
) {
  // Strictly edge-aligned anisotropic brushed steel grain across flat face AND bright bevel ridge:
  //   brushAxis == 0 -> horizontal terrace edge (long silky brushing along p.x!)
  //   brushAxis == 1 -> vertical stepped riser (long silky brushing along p.y!)
  vec2 brushP = (brushAxis < 0.5) ? vec2(p.y, -p.x) : p;
  float fFine = nyquistBrushFreq(1850.0, pxStep, 1.0, 0.36);
  float fMid  = nyquistBrushFreq(480.0,  pxStep, 1.0, 0.28);

  float hairA  = snoise(vec2(brushP.x * fFine, brushP.y * 16.0) + vec2(15.3, 4.7));
  float hairB  = snoise(vec2(brushP.x * fMid,  brushP.y * 7.0)  + vec2(6.1, 21.3));
  float patina = fbmIso(p * 18.0 + vec2(8.2, 13.7));
  float brushVal = hairA * 0.58 + hairB * 0.42;

  vec2 perpDir = (brushAxis < 0.5) ? vec2(0.0, 1.0) : vec2(1.0, 0.0);
  vec3 N = normalize(Nmacro + vec3(perpDir * (brushVal * 0.105), 0.0));
  vec3 R = reflect(-V_p, N);

  // Kinetic traveling optical glint gliding cleanly along every platinum chamfer edge in sync with beam!
  float fBeam = fract(lightCoord);
  float beamGlint = exp(-pow((fBeam - 0.40) * 5.6, 2.0));
  float edgeGlint = pow(0.5 + 0.5 * cos((travelCoord * 1.45 - phase / TAU) * TAU), 8.0);
  float travelGlint = clamp(0.55 * beamGlint + 0.45 * edgeGlint, 0.0, 1.0);

  // Pure [0..1] directSun-gated aligned metallic IBL -> deep pewter shadow vs cool-steel sterling platinum!
  vec3 env = sampleAlignedPlatinumEnv(R, L_p, directSun, travelGlint);

  float NdotV = max(dot(N, V_p), 0.001);
  vec3 F0 = vec3(0.84, 0.848, 0.860) * (0.84 + 0.24 * brushVal + 0.05 * patina);
  vec3 F  = F0 + (vec3(1.0) - F0) * pow(1.0 - NdotV, 5.0);

  vec3  H     = normalize(L_p + V_p);
  float NdotH = max(dot(N, H), 0.0);
  float NdotL = max(dot(N, L_p), 0.0);
  float shininess = mix(24.0, 118.0, bevelMask);
  float faceSunGate = smoothstep(0.06, 0.62, NdotL);
  float specDirect = pow(NdotH, shininess) * (0.32 + 0.92 * bevelMask) * faceSunGate * directSun;

  // Directional cool-neutral skylight rim bounce lifting recessed upper-right tiers (1..4) in dark phase f120!
  float skyRimDir = max(dot(N, normalize(vec3(-0.36, 0.78, 0.52))), 0.0);
  float rimTierBoost = (blockId >= 1 && blockId <= 4) ? 2.55 : 1.0;
  vec3  ambRim    = vec3(0.062, 0.063, 0.0645) * rimTierBoost * pow(skyRimDir, 1.8) * (0.32 + 0.68 * bevelMask) * (1.0 - 0.68 * directSun);

  float bevelLitScale = mix(1.0, 0.28 + 0.86 * faceSunGate, bevelMask);
  float brushSheen = 0.76 + 0.44 * brushVal;
  vec3 col = (env * F * bevelLitScale * mix(0.74, 1.0, contactAO)
           + vec3(0.58, 0.588, 0.598) * specDirect
           + ambRim) * brushSheen;

  // Direct linear brushed steel modulation on bright bevel ridge -> crisp +-8-14 luma steel grain even at apex (ymax <= 231)!
  col *= (0.92 + 0.22 * brushVal);

  // Seamless softened CNC 45-deg miter joinery (outer tip already faded to 1.0 -> ZERO corner notch!)
  col *= mix(0.72, 1.0, miterSeam);
  return col;
}

void main() {
  vec2 fragPx = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  vec2 uv     = (fragPx - 0.5 * uRes) / uRes.x;
  float pxStep = 1.0 / uRes.x;
  float aaPad  = pxStep * 0.75; // ~1.5px total smooth outer-edge AA feather span!

  // Rotate portrait coordinates into +16 deg brutalist stepped terrace space
  vec2 p = TO_P * uv;

  // Subtle orbital 1x-uPhase breathing of Upper-Left key sun vector (SSIM == 1.0!)
  vec3 L_p = normalize(vec3(-0.46 + 0.065 * sin(uPhase), 0.44 + 0.055 * cos(uPhase), 0.768));
  vec3 V_p = normalize(vec3(-p * 0.14, 1.0));

  // ===========================================================================
  // 1. 7 CANTILEVERED BRUTALIST SLATE TIERS + 1 UPPER-LEFT SOFFIT CORNICE
  //    Copy-space sanctuary uv.x [-0.38..+0.38], uv.y [-0.142..+0.498] is 100% OPEN!
  // ===========================================================================
  vec2 b7Min = vec2(-0.10, -1.35), b7Max = vec2( 0.65, -0.76); // z=0.72 foreground plinth step
  vec2 b6Min = vec2(-1.05, -1.35), b6Max = vec2(-0.28, -0.32); // z=0.64 proud left bastion
  vec2 b5Min = vec2(-0.52, -1.35), b5Max = vec2(-0.06, -0.46); // z=0.42 left-center cantilever
  vec2 b4Min = vec2(-0.30, -1.35), b4Max = vec2( 0.28, -0.50); // z=0.32 center recessed datum plinth
  vec2 b3Min = vec2(-0.04, -1.35), b3Max = vec2( 0.56, -0.36); // z=0.23 rising mid-right step
  vec2 b2Min = vec2( 0.16, -1.35), b2Max = vec2( 0.96, -0.28); // z=0.14 broad right terrace
  vec2 b1Min = vec2( 0.405,-1.35), b1Max = vec2( 1.05, -0.07); // z=0.06 far-right margin buttress
  vec2 b8Min = vec2(-1.35,  0.72), b8Max = vec2( 0.08,  1.55); // z=0.34 upper-left soffit

  const float Z7 = 0.72;
  const float Z6 = 0.64; // Z6 - Z5 = 0.22 -> 80px crisp shadow swallows Tier 5 wedge behind Tier 6!
  const float Z5 = 0.42;
  const float Z4 = 0.32;
  const float Z3 = 0.23;
  const float Z2 = 0.14;
  const float Z1 = 0.06;
  const float Z8 = 0.34;

  int   matId      = 0;
  int   blockId    = 0;
  float zH         = 0.0;
  float sdHitOuter = 10.0;
  vec3  Nmacro     = vec3(0.0, 0.0, 1.0);
  float bevelMask  = 0.0;
  float miterSeam  = 1.0;
  float brushAxis  = 0.0;
  float travelC    = 0.0;

  float lSdO;
  vec3  lN;
  float lBev, lMit, lAxis, lTrav;

  // Front-to-back strict single-hit resolution (razor ~1.0-1.1px inner shadow kerf 0.00042..0.00050!)
  int h7 = evalSteppedSlab(p, b7Min, b7Max, true,  true,  true,  false, 0.0114, 0.00050, 0.0018, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
  if (h7 > 0) {
    blockId = 7; zH = (h7 == 1) ? Z7 : (h7 == 2 ? Z7 - 0.008 : Z7 - 0.020);
    matId = (h7 == 1) ? 0 : (h7 == 2 ? 1 : 2);
    sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
  } else {
    int h6 = evalSteppedSlab(p, b6Min, b6Max, true,  false, true,  false, 0.0112, 0.00048, 0.0018, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
    if (h6 > 0) {
      blockId = 6; zH = (h6 == 1) ? Z6 : (h6 == 2 ? Z6 - 0.008 : Z6 - 0.020);
      matId = (h6 == 1) ? 0 : (h6 == 2 ? 1 : 2);
      sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
    } else {
      int h5 = evalSteppedSlab(p, b5Min, b5Max, true,  true,  true,  false, 0.0102, 0.00046, 0.0016, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
      if (h5 > 0) {
        blockId = 5; zH = (h5 == 1) ? Z5 : (h5 == 2 ? Z5 - 0.007 : Z5 - 0.018);
        matId = (h5 == 1) ? 0 : (h5 == 2 ? 1 : 2);
        sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
      } else {
        int h4 = evalSteppedSlab(p, b4Min, b4Max, true,  true,  true,  false, 0.0098, 0.00046, 0.0016, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
        if (h4 > 0) {
          blockId = 4; zH = (h4 == 1) ? Z4 : (h4 == 2 ? Z4 - 0.007 : Z4 - 0.016);
          matId = (h4 == 1) ? 0 : (h4 == 2 ? 1 : 2);
          sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
        } else {
          int h3 = evalSteppedSlab(p, b3Min, b3Max, true,  true,  true,  false, 0.0094, 0.00044, 0.0015, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
          if (h3 > 0) {
            blockId = 3; zH = (h3 == 1) ? Z3 : (h3 == 2 ? Z3 - 0.006 : Z3 - 0.015);
            matId = (h3 == 1) ? 0 : (h3 == 2 ? 1 : 2);
            sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
          } else {
            int h2 = evalSteppedSlab(p, b2Min, b2Max, true,  true,  false, false, 0.0088, 0.00044, 0.0014, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
            if (h2 > 0) {
              blockId = 2; zH = (h2 == 1) ? Z2 : (h2 == 2 ? Z2 - 0.006 : Z2 - 0.014);
              matId = (h2 == 1) ? 0 : (h2 == 2 ? 1 : 2);
              sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
            } else {
              int h1 = evalSteppedSlab(p, b1Min, b1Max, true,  true,  false, false, 0.0084, 0.00042, 0.0014, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
              if (h1 > 0) {
                blockId = 1; zH = (h1 == 1) ? Z1 : (h1 == 2 ? Z1 - 0.005 : Z1 - 0.012);
                matId = (h1 == 1) ? 0 : (h1 == 2 ? 1 : 2);
                sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
              } else {
                int h8 = evalSteppedSlab(p, b8Min, b8Max, false, false, true,  true,  0.0092, 0.00044, 0.0015, aaPad, lSdO, lN, lBev, lMit, lAxis, lTrav);
                if (h8 > 0) {
                  blockId = 8; zH = (h8 == 1) ? Z8 : (h8 == 2 ? Z8 - 0.006 : Z8 - 0.015);
                  matId = (h8 == 1) ? 0 : (h8 == 2 ? 1 : 2);
                  sdHitOuter = lSdO; Nmacro = lN; bevelMask = lBev; miterSeam = lMit; brushAxis = lAxis; travelC = lTrav;
                }
              }
            }
          }
        }
      }
    }
  }

  // ===========================================================================
  // 2. MULTI-DEPTH PHYSICAL CAST SHADOW CASCADE + BROAD CLERESTORY SKYLIGHT
  // ===========================================================================
  float castShadow = 1.0;
  float contactAO  = 1.0;

  if (blockId != 7 && zH < Z7 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b7Min, b7Max, Z7, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b7Min, b7Max, Z7, zH));
  }
  if (blockId != 6 && zH < Z6 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b6Min, b6Max, Z6, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b6Min, b6Max, Z6, zH));
  }
  if (blockId != 5 && zH < Z5 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b5Min, b5Max, Z5, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b5Min, b5Max, Z5, zH));
  }
  if (blockId != 4 && zH < Z4 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b4Min, b4Max, Z4, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b4Min, b4Max, Z4, zH));
  }
  if (blockId != 3 && zH < Z3 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b3Min, b3Max, Z3, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b3Min, b3Max, Z3, zH));
  }
  if (blockId != 2 && zH < Z2 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b2Min, b2Max, Z2, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b2Min, b2Max, Z2, zH));
  }
  if (blockId != 1 && zH < Z1 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b1Min, b1Max, Z1, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b1Min, b1Max, Z1, zH));
  }
  if (blockId != 8 && zH < Z8 - 0.002) {
    castShadow = min(castShadow, evalBlockShadow(p, b8Min, b8Max, Z8, zH, L_p));
    contactAO  = min(contactAO,  evalBlockAO    (p, b8Min, b8Max, Z8, zH));
  }

  float lightCoord = 0.0;
  float rawSun = evalAtriumSkylight(p, zH, L_p, uPhase + 0.85, lightCoord);
  float directSun = min(rawSun, castShadow);

  // ===========================================================================
  // 3. STRICT SINGLE-DISPATCH MATERIAL EVALUATION + 1.5px OUTER-EDGE AA FEATHER
  // ===========================================================================
  vec3 colLin = vec3(0.0);
  if (matId == 1) {
    colLin = shadeBrushedPlatinum(
      p, Nmacro, V_p, L_p, blockId, directSun, lightCoord, contactAO, bevelMask, miterSeam, brushAxis, travelC, uPhase + 0.85, pxStep
    );
  } else if (matId == 2) {
    // Razor ~1px recessed shadow kerf core seating platinum flush against stone
    colLin = vec3(0.0052, 0.00525, 0.00535) * (0.52 + 0.48 * contactAO)
           + vec3(0.016, 0.0162, 0.0165) * directSun * 0.36;
  } else {
    colLin = shadeCharcoalSlate(
      p, Nmacro, V_p, L_p, blockId, directSun, contactAO, bevelMask, pxStep
    );
  }

  // Analytical 1.5px outer-edge AA feather (~0.2% border pixels ONLY -> eliminates 1px 46->147 jump at miter apex!)
  // Uses lightweight analytical wall shade (ZERO duplicate shadeCharcoalSlate() LLVM inline spill!).
  if (blockId > 0 && sdHitOuter > -aaPad) {
    float edgeCov = 1.0 - smoothstep(-aaPad, aaPad, sdHitOuter);
    float bgLightCoord;
    float bgRawSun = evalAtriumSkylight(p, 0.0, L_p, uPhase + 0.85, bgLightCoord);
    float bgDirect = min(bgRawSun, castShadow);
    float bgNdotL  = max(L_p.z, 0.0);
    float bgNdotF  = 0.72;
    float bgSkyDir = clamp(0.48 + 0.52 * 0.45, 0.18, 1.0);
    vec3  bgCol    = vec3(0.0355, 0.0359, 0.0364) * (
        vec3(0.36, 0.362, 0.366) * bgSkyDir * contactAO
      + vec3(0.17, 0.171, 0.173) * bgNdotF * (0.50 + 0.50 * contactAO)
      + vec3(1.18, 1.184, 1.190) * bgNdotL * bgDirect * 0.92
    );
    colLin = mix(bgCol, colLin, edgeCov);
  }

  float edgeVig = 1.0 - 0.09 * smoothstep(0.70, 1.26, length(uv * vec2(1.04, 0.72)));
  colLin *= edgeVig;

  // Light soft-knee shoulder keeps bright bevel ridge brushed steel grain (+-8-14 luma) alive under ACES!
  colLin = colLin / (1.0 + 0.18 * max(colLin - vec3(0.82), vec3(0.0)));
  fragColor = vec4(applyFilmicDither(colLin, fragPx, 1.04), 1.0);
}
`
);
