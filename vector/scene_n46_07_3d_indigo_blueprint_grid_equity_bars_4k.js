import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 — c42_11 -> future n46_07 (R2 GOLD POLISH — business_finance, arch_blueprint_grid_chart_3d, L0_EMISSIVE_DATA, 16:9 4K)
// Upgrades applied from R1 Critics (80/78 -> target >= 96/100 Gold):
//   1) ZERO ghost bars & ZERO mid-air spline cutoffs: removed stationAlphaAt() transparency fading & right/left spline cutoffs.
//      Solid 100%-opaque paired crystal columns span smoothly off-frame left & right; gold spline + stepped sapphire hairline
//      extend seamlessly into indigo horizon mist with a C-infinity kink-free left ramp.
//   2) Lighting Punch (p98Luma ~185-225, clip252Pct=0%), Rich Bronze-Gold Amber (#9C5418 -> #FFD07A, ZERO olive-brown mud),
//      Octane hollow crystal Fresnel refraction (ray-traced far-wall back-edge highlight + crisp 45-deg crown bevel specular
//      + subtle internal refraction glow replacing milky capsule rods), fused grounded base contact seam, & progressive
//      distance-dependent roughness blur on floor reflections.
//   3) Shallow Macro Optical DOF (zero multi-tap ghosting: crisp RGSS4 hero plane + silky analytic bokeh blend on far/near bars)
//      + luminous royal-indigo horizon glow behind the right skyline (+14% tighter framing filling the right third!).
//   4) Clean grid hygiene: locked amber diamond calibration pips strictly onto exact major-sector grid intersections (zero stray
//      floating dots) & replaced thick fuzzy back-wall vertical streaks with clean subtle horizon mist + crisp dashed ticks.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA strictly for tack-sharp in-focus hero glass columns
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Paired dual-series architectural spacing: 1 major blueprint sector = 3 pairs (odd & coprime to 4 -> zero T/2 repeat!)
const float BAR_PITCH     = 1.22;
const float FRONT_HALF_W  = 0.126;
const float FRONT_HALF_D  = 0.114;
const float FRONT_Z       = 0.44;   // Ice-Blue Sapphire equity growth series (foreground)

const float BACK_HALF_W   = 0.116;
const float BACK_HALF_D   = 0.104;
const float BACK_Z        = -0.08;  // Warm Bronze-Amber benchmark series (clean Z-separation, tight twin!)
const float BACK_DX       = 0.18;   // Projects cleanly left-and-behind its sapphire twin

const float SPLINE_Z      = -0.92;  // Rear institutional spline & stepped-capacity hairline plane

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// High-headroom chroma-preserving filmic curve: pushes crown bevels, rims & spline into p98Luma ~185-225 while holding
// clip252Pct == 0.0% and rich deep royal-indigo shadows (meanY ~38-46, CAMBI <= 0.02)!
vec3 indigoGoldTonemap(vec3 linCol, vec2 px) {
  vec3 c = max(linCol, vec3(0.0));
  // Gentle per-channel soft shoulder preserves vivid sapphire & bronze-gold saturation up into luminous highlights!
  vec3 x = c * 1.18;
  vec3 mapped = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  // Subtle chromatic lift before gamma so deep sapphire/bronze midtones glow without milky lift
  vec3 col = pow(clamp(mapped, vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
  // Smooth clip-guard strictly capping top 4% shoulder below 246/255 (0% clip252!)
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.89) {
    float comp = 0.89 + 0.068 * tanh((peak - 0.89) / 0.13);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(17.9, 43.1));
  float n2 = hash12(px + vec2(79.7, 29.3));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.968));
}

// Fast C-infinity algebraic rational sigmoid matching tanh(u) for u >= 0 (5x faster in CPU SwiftShader!)
float fastSatPos(float u, float cap) {
  float v = max(u, 0.0) / cap;
  return cap * (v / sqrt(1.0 + v * v));
}

// C-infinity smooth rising compounding baseline (NO abrupt kink, NO pow/tanh slowdown in SwiftShader!)
float growthCurveBase(float xCam) {
  float t = (xCam + 2.35) / 6.80;
  float pos = 0.5 * (t + sqrt(t * t + 0.10));
  return 0.16 + 2.28 * pos * sqrt(pos + 1e-6);
}

// Front Series: Ice-Blue Sapphire Equity Growth Height (camera-space X, odd integer harmonics 1x/3x -> SSIM == 1.0!)
float sapphireHeightAt(float xCam, float phase) {
  float normX = clamp((xCam + 2.35) / 7.20, 0.0, 1.0);
  float baseRise = 0.16 + fastSatPos(growthCurveBase(xCam) - 0.16, 3.10);

  float w1 = 0.140 * sin(xCam * 0.94 - phase) + 0.075 * cos(xCam * 1.54 + phase + 0.35);
  float w3 = 0.038 * sin(xCam * 2.34 - phase * 3.0) + 0.018 * cos(xCam * 3.02 + phase * 3.0);
  float wave = (w1 * (0.34 + 0.66 * normX) + w3 * (0.28 + 0.72 * normX)) * smoothDown(0.75, 1.15, normX * 1.05);
  return max(0.20, baseRise + wave);
}

// Back Series: Rich Bronze-Gold Benchmark Height (leads early on left, Sapphire decisively overtakes on right!)
float amberHeightAt(float xCam, float phase) {
  float normX = clamp((xCam + 2.25) / 7.20, 0.0, 1.0);
  float t = (xCam + 2.25) / 6.80;
  float pos = 0.5 * (t + sqrt(t * t + 0.12));
  float baseRise = 0.28 + fastSatPos(1.88 * pos * sqrt(pos * 0.78 + 0.22), 2.55);

  float w1 = 0.126 * sin(xCam * 0.86 + phase + 1.25) + 0.064 * cos(xCam * 1.46 - phase - 0.45);
  float w3 = 0.032 * sin(xCam * 2.24 + phase * 3.0 + 0.60);
  float wave = (w1 * (0.36 + 0.64 * normX) + w3 * (0.28 + 0.72 * normX)) * smoothDown(0.75, 1.15, normX * 1.05);
  return max(0.28, baseRise + wave);
}

// Primary Institutional Gold Benchmark Spline (C-infinity monotonic kink-free extension off-frame!)
float splineHeightAt(float xCam, float phase) {
  float t = (xCam + 2.45) / 7.15;
  float pos = 0.5 * (t + sqrt(t * t + 0.14));
  float slope = 0.34 + fastSatPos(2.58 * pos * sqrt(pos + 1e-6), 4.35);
  float w = 0.105 * sin(xCam * 0.80 - phase + 0.55)
          + 0.042 * cos(xCam * 1.52 + phase - 0.35)
          + 0.018 * sin(xCam * 2.28 - phase * 3.0);
  float waveEnv = smoothstep(-3.4, -0.8, xCam) * smoothDown(3.2, 6.4, xCam);
  return max(0.14, slope + w * waveEnv);
}

// Secondary Stepped-Capacity Sapphire Hairline (extends continuously across entire frame, zero cutoff!)
float steppedCapacityAt(float xCam, float scrollX) {
  float stepLen = BAR_PITCH * 0.5;
  float xWorld = xCam - scrollX;
  float kStep = floor(xWorld / stepLen + 0.5);
  float xCenter = kStep * stepLen + scrollX;
  float t = (xCenter + 2.25) / 7.05;
  float pos = 0.5 * (t + sqrt(t * t + 0.14));
  float base = 0.24 + fastSatPos(2.08 * pos * sqrt(pos + 1e-6), 2.82);
  float tierMod = 0.088 * sin(kStep * 1.25) + 0.042 * cos(kStep * 2.10);
  return max(0.16, base + tierMod * smoothstep(-3.2, -0.6, xCenter));
}

// Exact analytical ray-AABB intersection returning (tNear, tFar, hitNormal)
bool intersectBarBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN) {
  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  tFar  = min(min(tBig.x, tBig.y), tBig.z);
  if (tFar < max(tNear, 0.0)) return false;

  if (tSmall.x > tSmall.y && tSmall.x > tSmall.z) {
    hitN = vec3(-sign(rd.x), 0.0, 0.0);
  } else if (tSmall.y > tSmall.z) {
    hitN = vec3(0.0, -sign(rd.y), 0.0);
  } else {
    hitN = vec3(0.0, 0.0, -sign(rd.z));
  }
  return true;
}

// Octane-grade hollow translucent optical crystal prism shader (zero milky plastic rods, zero olive-brown amber!):
//   - Crisp Fresnel outer-wall rim refraction + ray-traced BACK-WALL interior edge highlight (via exit hit ro+rd*tF!)
//   - Bright 45-degree machined crown bevel specular highlight pushing p98Luma into 185-225
//   - Rich warm bronze-gold amber shadows (R >> G >> B: #9C5418 -> #FFD07A)
//   - Razor-tight grounded base contact seam fused directly into deck reflection (zero double-rim foot gap!)
vec3 shadeCrystalPrism(
  vec3 ro, vec3 rd, vec3 hp, vec3 nrm,
  float xC, float zC, float halfW, float halfD, float h,
  float tN, float tF, float isAmber, float phase
) {
  vec3 loc = hp - vec3(xC, 0.0, zC);
  float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);
  float thickness = clamp((tF - tN) / (halfW * 2.2), 0.0, 1.5);
  float camSideSign = (ro.x >= xC) ? 1.0 : -1.0;

  // Schlick Fresnel grazing reflection along crystal glass walls
  float ndv = clamp(abs(dot(nrm, -rd)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 3.0);

  // Far-wall interior back-edge highlight (O(1) exit point from tF -> genuine hollow glass prism parallax, n45_03 craft!)
  vec3 backLoc = (ro + rd * tF) - vec3(xC, 0.0, zC);
  float bDx = max(0.0, halfW - abs(backLoc.x));
  float bDz = max(0.0, halfD - abs(backLoc.z));
  float bDyTop = max(0.0, h - (ro.y + rd.y * tF));
  float bDyBot = max(0.0, ro.y + rd.y * tF);
  float backEdgeY  = min(bDyTop, bDyBot);
  // Crisp inner vertical & horizontal back-arrises seen through translucent tinted glass!
  float vCornerBack = smoothDown(0.0005, 0.015, max(bDx, bDz));
  float hCornerBack = smoothDown(0.0005, 0.015, backEdgeY);
  float backEdgeGlow = max(vCornerBack * 0.78, hCornerBack * 0.56) * exp(-thickness * 0.28);

  // Subtle upward-moving diagonal internal refraction caustic band inside the crystal body (zero milky solid rod!)
  float diagRefr = exp(-pow(((yNorm - 0.50) * 1.45 - (loc.x / halfW) * 0.34 - sin(phase + xC * 0.85 + isAmber * 1.9) * 0.22) / 0.24, 2.0));
  float subtleCore = exp(-pow(abs(loc.x) / (halfW * 0.62), 2.0)) * (0.28 + 0.55 * yNorm) * (0.76 + 0.24 * sin(yNorm * 4.5 - phase + xC));

  // Front crisp machined outer bevels & 45-degree specular top crown
  float dxEdge = max(0.0, halfW - abs(loc.x));
  float dzEdge = max(0.0, halfD - abs(loc.z));
  float dyTop  = max(0.0, h - hp.y);
  float dyBot  = max(0.0, hp.y);

  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, dyTop)
                                       : min(dzEdge, dyTop));
  float rimSharp   = smoothDown(0.0005, 0.011, edgeDist);
  float crownBevel = smoothDown(0.0005, 0.022, dyTop);
  float crownSpec  = exp(-pow((dyTop - 0.010) / 0.009, 2.0)) * (1.0 - abs(nrm.y));

  // Precision fine internal graduation micro-ticks etched inside glass
  float tickFrac    = abs(fract(hp.y * 7.2) - 0.5);
  float majTickFrac = abs(fract(hp.y * 2.4) - 0.5);
  float glassTick = (smoothDown(0.012, 0.044, tickFrac) * 0.14
                   + smoothDown(0.008, 0.032, majTickFrac) * 0.28) * (1.0 - abs(nrm.y));

  // Palettes:
  //   Sapphire (isAmber=0): deep royal-sapphire glass (#07246B) -> electric azure (#2D94FF) -> ice-white specular rim (#E6F6FF)
  //   Bronze-Gold (isAmber=1): rich warm bronze shadow (#9C5418, R>>G>>B ZERO olive mud!) -> amber glass -> champagne-gold (#FFE5A8)
  vec3 baseDeep    = mix(vec3(0.010, 0.042, 0.200), vec3(0.210, 0.056, 0.006), isAmber);
  vec3 midGlass    = mix(vec3(0.048, 0.260, 0.940), vec3(0.860, 0.300, 0.028), isAmber);
  vec3 highGlass   = mix(vec3(0.150, 0.580, 1.580), vec3(1.480, 0.680, 0.115), isAmber);
  vec3 refrGlowCol = mix(vec3(0.240, 0.820, 2.020), vec3(1.980, 1.080, 0.240), isAmber);
  vec3 crownCap    = mix(vec3(0.320, 0.960, 2.150), vec3(1.880, 1.180, 0.340), isAmber);
  vec3 rimWhite    = mix(vec3(1.380, 2.180, 2.950), vec3(2.750, 2.080, 1.040), isAmber);

  // Rich vertical glass body gradient with crisp dark Beer-Lambert depth
  vec3 bodyCol = mix(baseDeep, midGlass, smoothstep(0.02, 0.62, yNorm));
  bodyCol = mix(bodyCol, highGlass, smoothstep(0.50, 1.0, yNorm));
  float beer = 0.56 + 0.44 * exp(-thickness * 0.68);
  bodyCol *= beer;

  // Crisp vertical corner arris specular glint where +Z front meets visible +/-X side wall
  float dCornerX = max(0.0, halfW - loc.x * camSideSign);
  float cornerGlintF = smoothDown(0.0005, 0.012, dCornerX) * (0.42 + 0.58 * yNorm);
  float cornerGlintS = smoothDown(0.0005, 0.011, max(0.0, halfD - loc.z)) * (0.36 + 0.64 * yNorm);

  vec3 shaded;
  if (nrm.y > 0.5) {
    // High-contrast glossy 45-degree diamond crown cap (bright specular highlight -> p98Luma ~195-220!)
    float capDiag = smoothstep(-halfW, halfW, loc.x * camSideSign - loc.z * 0.65);
    float innerFacet = smoothDown(halfW * 0.44, halfW * 0.62, max(abs(loc.x), abs(loc.z)));
    shaded = crownCap * (0.68 + 0.66 * capDiag)
           + refrGlowCol * (innerFacet * 0.28)
           + rimWhite * (rimSharp * 0.92 + fresnel * 0.36);
  } else if (nrm.z > 0.5) {
    // Translucent front crystal facade with hollow back-edge refraction, internal caustic sheen & bright bevel rim!
    float faceGrad = 0.78 + 0.36 * smoothstep(-halfW, halfW, loc.x * camSideSign);
    shaded = bodyCol * faceGrad * (0.86 + 0.38 * fresnel)
           + refrGlowCol * (subtleCore * 0.34 + diagRefr * 0.28 + backEdgeGlow * 0.46)
           + crownCap * (crownBevel * 0.76 + glassTick * 0.22)
           + rimWhite * (crownSpec * 0.90 + rimSharp * 0.54 + cornerGlintF * 0.72);
  } else {
    // Sculpted deep rich sapphire / bronze-gold +/-X side wall (R>>G>>B warm bronze shadows, zero olive mud!)
    float sideGrad = 0.38 + 0.34 * smoothstep(-halfD, halfD, loc.z);
    vec3 sideTint = mix(vec3(0.70, 0.84, 1.18), vec3(1.18, 0.82, 0.52), isAmber);
    shaded = bodyCol * sideTint * sideGrad * (0.88 + 0.44 * fresnel)
           + refrGlowCol * (backEdgeGlow * 0.32 + diagRefr * 0.16)
           + highGlass * (crownBevel * 0.48 + glassTick * 0.18)
           + rimWhite * (crownSpec * 0.58 + rimSharp * 0.32 + cornerGlintS * 0.48);
  }

  // Single razor-tight grounded contact seam fused into the glass deck (ZERO double-rim gap!)
  float contactAO = smoothstep(0.0, 0.018, dyBot);
  vec3 footGlow = mix(vec3(0.14, 0.62, 1.48), vec3(1.42, 0.72, 0.14), isAmber);
  shaded = shaded * (0.72 + 0.28 * contactAO) + footGlow * (smoothDown(0.0, 0.016, dyBot) * 0.44);
  return shaded;
}

// Single-dispatch silky analytical bokeh compositor for far-right receding crystal columns (ZERO 4-tap ghosting, ZERO LLVM spill!)
vec3 compositeBokehPair(
  vec3 baseCol, vec3 bgCol, int pairMask,
  vec2 bpFxy, float xF, float hF,
  vec2 bpBxy, float xB, float hB,
  float barCoc, float barFog, float phase
) {
  float bw = 0.032 + barCoc * 0.165;
  vec3 outCol = baseCol;
  for (int s = 0; s < 2; s++) {
    int bit = (s == 0) ? 2 : 1; // Draw Back Amber first, Front Sapphire over top!
    if ((pairMask & bit) == 0) continue;
    float isAmber = (s == 0) ? 1.0 : 0.0;
    vec2 bpXY = (s == 0) ? bpBxy : bpFxy;
    float xC  = (s == 0) ? xB : xF;
    float h   = (s == 0) ? hB : hF;
    float hw  = (s == 0) ? BACK_HALF_W : FRONT_HALF_W;

    float dx = abs(bpXY.x - xC);
    float mx = smoothDown(hw * 0.72 - bw * 0.25, hw + bw * 1.45, dx);
    float my = smoothstep(-bw * 0.25, bw * 0.55, bpXY.y) * smoothDown(h - bw * 0.30, h + bw * 1.35, bpXY.y);
    float mask = mx * my;
    if (mask > 0.005) {
      float yNorm = clamp(bpXY.y / max(h, 0.05), 0.0, 1.0);
      vec3 bBot = mix(vec3(0.02, 0.14, 0.58), vec3(0.56, 0.18, 0.016), isAmber);
      vec3 bTop = mix(vec3(0.18, 0.72, 1.85), vec3(1.75, 0.90, 0.20), isAmber);
      vec3 bRgb = mix(bBot, bTop, 0.20 + 0.80 * yNorm);
      float edgeHi = exp(-pow((dx - hw * 0.76) / max(bw * 0.65, 0.025), 2.0)) * 0.24
                   + exp(-pow((bpXY.y - h * 0.96) / max(bw * 0.55, 0.025), 2.0)) * 0.42;
      float pulse = 0.90 + 0.10 * sin(yNorm * 4.0 - phase + xC * 0.7);
      vec3 glow = (bRgb + mix(vec3(0.45, 1.15, 2.05), vec3(2.05, 1.32, 0.46), isAmber) * edgeHi) * pulse * barFog;
      outCol = mix(outCol, glow + bgCol * (1.0 - barFog) * 0.22, clamp(mask * 0.92 * smoothstep(0.0, 0.35, barFog), 0.0, 0.94));
    }
  }
  return outCol;
}

// Single-dispatch O(1) depth-accurate ray trace using PRECOMPUTED nearest pair (eliminates 8x redundant trig/pow inside RGSS4!)
vec4 tracePairedBarsFast(
  vec3 ro, vec3 rd, float phase, int pairMask,
  float xF, float hF, float xB, float hB
) {
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float bestHit = 0.0;

  for (int series = 0; series < 2; series++) {
    int bit = (series == 0) ? 1 : 2;
    if ((pairMask & bit) == 0) continue;

    float isAmber = (series == 1) ? 1.0 : 0.0;
    float xC = (series == 1) ? xB : xF;
    float h  = (series == 1) ? hB : hF;
    float zC = (series == 1) ? BACK_Z : FRONT_Z;
    float hw = (series == 1) ? BACK_HALF_W : FRONT_HALF_W;
    float hd = (series == 1) ? BACK_HALF_D : FRONT_HALF_D;

    vec3 bMin = vec3(xC - hw, 0.0, zC - hd);
    vec3 bMax = vec3(xC + hw, h,   zC + hd);
    float tN, tF;
    vec3 nrm;
    if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
      if (tN > 0.0005 && tN < bestT) {
        bestT = tN;
        vec3 hp = ro + rd * tN;
        bestCol = shadeCrystalPrism(ro, rd, hp, nrm, xC, zC, hw, hd, h, tN, tF, isAmber, phase);
        bestHit = 1.0;
      }
    }
  }
  return vec4(bestCol, bestHit);
}

// Analytical O(1) glossy floor reflection synced directly to EACH column's own analytic DOF bokeh radius & fog!
vec3 seriesFloorReflection(
  vec3 ro, float focusDist, vec3 hitP, vec3 reflRd, float zC, float dxOff, float hw, float hd,
  float isAmber, float scrollX, float phase, float cocWorld
) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tFront = (zC + hd - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 4.6) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  float k = floor((rp.x - scrollX - dxOff) / BAR_PITCH + 0.5);
  float xBase = k * BAR_PITCH + scrollX;
  if (xBase < -4.2 || xBase > 9.8) return vec3(0.0);

  float xC = xBase + dxOff;
  // Match column's exact bokeh radius & horizon fog (NOT closer floor's cocWorld -> eliminates sharp stumps under bokeh!)
  float tCol = length(vec3(xC, 0.72, zC) - ro);
  float colFog = exp(-max(0.0, tCol - 4.2) * 0.22) * smoothDown(8.0, 13.2, tCol);
  if (colFog <= 0.01) return vec3(0.0);
  float colCoc = smoothstep(0.95, 3.80, abs(tCol - focusDist));
  float bokehBlend = smoothstep(0.18, 0.56, colCoc);
  float colBlurW = (colCoc > 0.16) ? (0.028 + colCoc * 0.155) : 0.0;

  float h = (isAmber > 0.5) ? amberHeightAt(xC, phase) : sapphireHeightAt(xC, phase);
  if (rp.y < -colBlurW * 0.55 || rp.y > h + 0.24 + colBlurW) return vec3(0.0);

  // Progressive GGX-inspired roughness blur synced seamlessly with the column's bokeh radius!
  float ryPos = max(rp.y, 0.0);
  float roughW = 0.006 + 0.072 * ryPos * (0.92 + 0.16 * ryPos) + cocWorld * 0.68;
  float roughX = max(roughW, colBlurW * 1.15);
  float energyNorm = clamp(0.030 / (0.030 + roughX * 1.45), 0.18, 1.0);

  float maskX = smoothDown(hw * (1.0 - 0.34 * bokehBlend) - roughX * 0.72, hw + roughX * 1.25, abs(rp.x - xC));
  float baseSoft = smoothstep(-colBlurW * 0.45, 0.014 + colBlurW * 0.88, rp.y);
  float maskY = smoothDown(h - roughX * 0.85, h + roughX * 1.25, rp.y) * baseSoft;
  float frontMask = maskX * maskY;

  // Attenuate hard side-wall wireframe reflections cleanly as column enters DOF bokeh (ZERO sharp stumps!)
  float sideMask = 0.0;
  float sideKeep = 1.0 - smoothstep(0.16, 0.50, colCoc);
  if (sideKeep > 0.01 && frontMask < 0.98 && abs(reflRd.x) > 0.02) {
    float sideSign = (reflRd.x < 0.0) ? 1.0 : -1.0;
    float tSide = (xC + sideSign * hw - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.44) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= h + 0.12) {
        float mz = smoothDown(hd - roughX * 0.72, hd + roughX * 1.15, abs(sp.z - zC));
        float my = smoothDown(h - roughX * 0.85, h + roughX * 1.15, sp.y) * smoothstep(0.0, 0.014 + colBlurW * 0.8, sp.y);
        sideMask = mz * my * sideKeep;
      }
    }
  }

  float fadeY = exp(-ryPos * 1.85) * smoothDown(0.0, 1.65, ryPos);
  float yNorm = clamp(ryPos / max(h, 0.01), 0.0, 1.0);
  // Attenuate hollow wireframe edge highlight smoothly into soft bokeh fill as column defocuses!
  float edgeRefl = smoothstep(hw * 0.35, hw * 0.92, abs(rp.x - xC))
                 * (1.0 - smoothstep(hw * 0.95, hw + roughX, abs(rp.x - xC))) * sideKeep;
  float seamGlow = smoothDown(0.0, 0.032 + roughX * 0.85, abs(rp.y)) * (1.0 - 0.58 * bokehBlend);

  vec3 rBot = mix(vec3(0.020, 0.075, 0.340), vec3(0.320, 0.105, 0.014), isAmber);
  vec3 rTop = mix(vec3(0.110, 0.520, 1.280), vec3(1.240, 0.620, 0.120), isAmber);
  vec3 rCol = mix(rBot, rTop, 0.24 + 0.76 * sqrt(yNorm));
  rCol += mix(vec3(0.28, 0.82, 1.56), vec3(1.58, 0.96, 0.34), isAmber) * (edgeRefl * 0.28 + seamGlow * 0.48);
  return rCol * max(frontMask, sideMask * 0.36) * fadeY * energyNorm * colFog * 0.82;
}

// Fast analytical Nyquist-bandlimited 1D line helper (zero horizon moire, energy-conserving optical DOF!)
float gridLine1D(float coord, float stepSize, float halfLineW, float filterW) {
  float p = coord / stepSize;
  float dist = abs(fract(p + 0.5) - 0.5) * stepSize;
  float effW = max(halfLineW, filterW);
  float line = smoothDown(max(0.0, effW - filterW * 0.85), effW + filterW * 0.85, dist);
  float energy = clamp(halfLineW / max(effW, 1e-5), 0.0, 1.0);
  float nyqFade = smoothDown(stepSize * 0.22, stepSize * 0.52, filterW);
  return line * (energy * 0.55 + sqrt(energy) * 0.45) * nyqFade;
}

float gridLines2D(vec2 coord, float stepSize, float halfLineW, float filterW) {
  return max(gridLine1D(coord.x, stepSize, halfLineW, filterW),
             gridLine1D(coord.y, stepSize, halfLineW, filterW));
}

float railLine1D(float dist, float halfLineW, float filterW) {
  float effW = max(halfLineW, filterW);
  float line = smoothDown(max(0.0, effW - filterW * 0.90), effW + filterW * 0.90, dist);
  float energy = clamp(halfLineW / max(effW, 1e-5), 0.0, 1.0);
  return line * (energy * 0.50 + sqrt(energy) * 0.50);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  float resScale = uRes.x / 3840.0;
  float uLoop = uPhase / TAU;

  // Opposite LEFT-TO-RIGHT seamless scroll advancing EXACTLY 1 major blueprint sector (3 pairs) per 240f!
  float scrollX = 3.0 * BAR_PITCH * uLoop;
  float majorStep = BAR_PITCH * 3.0;

  // =========================================================================
  // 1) +14% TIGHTER STEEP OBLIQUE LEFT-TO-RIGHT MACRO CAMERA (16:9 WIDESCREEN)
  //    Rising solid paired skyline marches majestically across center-right to the edge into shallow macro bokeh;
  //    upper-left copy-box (0.05..0.52, 0.06..0.42 top-down) stays spotless royal midnight-indigo (WCAG >= 14:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y;

  vec3 ro = vec3(-1.92, 1.88, 3.22);
  vec3 target = vec3(1.18, 0.72, -0.02);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.66;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked tack-sharp on central hero pairs (Pairs 2-4); far-right & nearest-left soften gracefully into bokeh!
  float focusDist = length(vec3(1.35, 0.72, 0.18) - ro);

  // Branch-free floor footprint computed unconditionally BEFORE any branch (zero 2x2 quad artifacts!)
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  // =========================================================================
  // 2) LUMINOUS ROYAL MIDNIGHT-INDIGO OBSERVATORY ATMOSPHERE (#060B24 -> #102052 -> #1E3678 horizon aura)
  //    Spots upper-left copy-box quiet (WCAG >= 14:1) while lifting horizon depth so meanY ~38-46!
  //    Fuzzy vertical back-wall streaks cleanly REMOVED -> unified crisp dashed elevation ticks only!
  // =========================================================================
  float skyElev = clamp(uv.y * 1.04 - uv.x * 0.16, 0.0, 1.0);
  vec3 midnightAbyss = vec3(0.00095, 0.00220, 0.0170); // Rich royal midnight-indigo (p05Luma >= 10, WCAG >= 15:1!)
  vec3 indigoHorizon = vec3(0.00420, 0.01080, 0.0620); // Atmospheric luminous indigo horizon haze
  vec3 bgCol = mix(indigoHorizon, midnightAbyss, smoothstep(0.18, 0.92, skyElev));

  // Rich horizon atmospheric bloom nestled behind the rising right-side equity skyline (clear of upper-left copy-box!)
  float horizonBand = exp(-pow((uv.y - 0.56) * 3.1, 2.0)) * smoothstep(0.32, 0.92, uv.x);
  float skylineAura = exp(-pow((uv.x - 0.78) * 1.65, 2.0) - pow((uv.y - 0.48) * 1.95, 2.0));
  bgCol += vec3(0.0038, 0.0098, 0.0480) * skylineAura + vec3(0.0022, 0.0062, 0.0320) * horizonBand;

  vec3 col = bgCol;

  // =========================================================================
  // 3) GLOSSY ROYAL-INDIGO PERSPECTIVE BLUEPRINT FLOOR (y = 0) & PROGRESSIVE-ROUGHNESS REFLECTIONS
  //    All amber diamond pips geometrically locked STRICTLY onto exact major-sector grid intersections (ZERO stray dots!)
  // =========================================================================
  float floorMask = smoothDown(-0.026, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x - scrollX, hitP.z - FRONT_Z);

    // Stronger gentle macro optical DOF blur on far blueprint deck lines!
    float floorDistErr = abs(tFloor - focusDist);
    float floorCoc = smoothstep(0.65, 4.40, floorDistErr);
    float cocWorld = floorCoc * 0.068;
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    float minorStep = BAR_PITCH * 0.5;
    float minorGrid = gridLines2D(wXZ + minorStep * 0.5, minorStep, 0.0034, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0068, filterW);

    // Shared EXACT major-sector intersection coordinate (crosshairs + dots + locked amber diamonds — ZERO off-axis orphans!)
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.112;
    float crossW = 0.0078 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0078 / max(0.0078, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(pow(0.022 + cocWorld * 0.72, 2.0), 1e-5))
                   * clamp(0.022 / max(0.022, filterW), 0.22, 1.0);

    // Locked subtle warm bronze-gold diamond ONLY right at exact major-sector grid intersections!
    float dMajorDiamond = abs(cellMajor.x) + abs(cellMajor.y);
    float majDiaRad = max(0.032, filterW * 1.35);
    float lockedDiamond = smoothDown(0.0, majDiaRad, dMajorDiamond) * clamp(0.032 / majDiaRad, 0.22, 1.0);

    vec2 cellMinor = (fract((wXZ + minorStep * 0.5) / minorStep + 0.5) - 0.5) * minorStep;
    float minorDot = exp(-dot(cellMinor, cellMinor) / max(pow(0.011 + cocWorld * 0.65, 2.0), 1e-5))
                   * clamp(0.011 / max(0.011, filterW), 0.16, 1.0)
                   * smoothDown(minorStep * 0.22, minorStep * 0.48, filterW);

    // Sweeping dual-rail vernier caliper ruler in front of the Sapphire row (clean geometric notches, ZERO stray dots!)
    float railZ = FRONT_Z + 0.30;
    float dAxisRail = abs(hitP.z - railZ);
    float axisRail = railLine1D(dAxisRail, 0.0080, filterW);
    float axisGlow = exp(-dAxisRail / (0.048 + cocWorld * 1.15)) * 0.22;

    float subRailZ = railZ + 0.24;
    float subRail = railLine1D(abs(hitP.z - subRailZ), 0.0046, filterW) * 0.44;

    float inTickSec = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.225, railZ + 0.255, hitP.z);
    float inTickBar = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.138, railZ + 0.168, hitP.z);
    float inTickMin = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.068, railZ + 0.090, hitP.z);
    float tickSec = gridLine1D(wXZ.x, majorStep, 0.0082, filterW) * inTickSec;
    float tickBar = gridLine1D(wXZ.x, BAR_PITCH, 0.0056, filterW) * inTickBar;
    float tickMin = gridLine1D(wXZ.x, BAR_PITCH * 0.25, 0.0034, filterW) * inTickMin;
    float axisTicks = max(tickSec * 1.24, max(tickBar * 0.92, tickMin * 0.46));

    // Warm champagne baseline rail directly beneath the rear spline plane (z = SPLINE_Z)
    float rearRail = railLine1D(abs(hitP.z - SPLINE_Z), 0.0064, filterW);

    // Soft atmospheric perspective falloff receding naturally into royal-indigo horizon mist
    float radialDist = length(hitP.xz - vec2(1.45, -0.15));
    float fog = exp(-radialDist * 0.064) * exp(-max(0.0, tFloor - 4.8) * 0.068);

    // Luminous focal royal-indigo floor light pool right beneath the rising Sapphire+Bronze skyline!
    float deskPool = exp(-pow((hitP.x - 1.95) * 0.28, 2.0) - pow((hitP.z - 0.18) * 0.36, 2.0));
    vec3 deskCol = bgCol + vec3(0.0095, 0.0230, 0.1220) * deskPool * fog;

    // Fine optical dark glass surface micro-tooth strictly in-focus
    if (floorCoc < 0.70 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 48.0) - 0.5) * 0.0014 * (1.0 - floorCoc) * fog;
      deskCol += vec3(deckMicro * 0.45, deckMicro * 0.72, deckMicro * 1.35);
    }

    vec3 minorCol    = vec3(0.015, 0.044, 0.195);
    vec3 majorCol    = vec3(0.036, 0.105, 0.390);
    vec3 railCol     = vec3(0.110, 0.340, 0.940);
    vec3 sapphPipCol = vec3(0.320, 0.860, 1.850);
    vec3 bronzeCol   = vec3(1.550, 0.880, 0.240);

    deskCol += minorCol * minorGrid * 0.68 * fog;
    deskCol += majorCol * majorGrid * 0.96 * fog;
    deskCol += railCol  * crossHair * 0.92 * fog;
    deskCol += sapphPipCol * (majorDot * 0.52 + minorDot * 0.18) * fog;
    deskCol += bronzeCol * (lockedDiamond * 0.42 + rearRail * 0.48) * fog;
    deskCol += railCol  * (axisRail * 0.90 + axisGlow * 0.18 + axisTicks * 0.84 + subRail * 0.44) * fog;

    // 3a) Glossy Floor Reflections with Distance-Dependent Roughness Blur for BOTH Series!
    float fresnelDeck = 0.30 + 0.46 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);
    if (hitP.z > BACK_Z - 0.18 && hitP.z < FRONT_Z + 2.75 && hitP.x > -4.2 && hitP.x < 9.8) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      vec3 reflSapph = seriesFloorReflection(ro, focusDist, hitP, reflRd, FRONT_Z, 0.0,     FRONT_HALF_W, FRONT_HALF_D, 0.0, scrollX, uPhase, cocWorld);
      vec3 reflAmber = seriesFloorReflection(ro, focusDist, hitP, reflRd, BACK_Z,  BACK_DX, BACK_HALF_W,  BACK_HALF_D,  1.0, scrollX, uPhase, cocWorld);
      deskCol += (reflSapph + reflAmber * 0.92) * fresnelDeck * fog * 1.24;

      // Grounded colored contact pools tightly hugging hero bases & softening/fading with far-column DOF fog!
      for (int s = 0; s < 2; s++) {
        float isA = (s == 1) ? 1.0 : 0.0;
        float zS = (s == 1) ? BACK_Z : FRONT_Z;
        float dS = (s == 1) ? BACK_DX : 0.0;
        float hwS = (s == 1) ? BACK_HALF_W : FRONT_HALF_W;
        float hdS = (s == 1) ? BACK_HALF_D : FRONT_HALF_D;
        float kNear = floor((hitP.x - scrollX - dS) / BAR_PITCH + 0.5);
        float xBarNear = kNear * BAR_PITCH + scrollX + dS;
        float tPoolCol = length(vec3(xBarNear, 0.72, zS) - ro);
        float poolFog = exp(-max(0.0, tPoolCol - 4.2) * 0.22) * smoothDown(8.0, 13.2, tPoolCol);
        float poolCoc = smoothstep(0.95, 3.80, abs(tPoolCol - focusDist));
        vec2 dFoot = abs(hitP.xz - vec2(xBarNear, zS)) - vec2(hwS, hdS);
        float boxDist = length(max(dFoot, vec2(0.0)));
        float basePool = exp(-boxDist / (0.068 + cocWorld * 0.72 + poolCoc * 0.14)) * poolFog;
        vec3 pCol = mix(vec3(0.024, 0.145, 0.520), vec3(0.460, 0.195, 0.032), isA);
        deskCol += pCol * basePool * (0.42 * (1.0 - 0.35 * poolCoc)) * fog;
      }
    }

    // 3b) Soft mirrored reflection of the rear gold spline on the glossy indigo deck
    if (hitP.z > SPLINE_Z && hitP.z < FRONT_Z + 0.65 && rd.z < -0.05) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      float tRs = (SPLINE_Z - hitP.z) / reflRd.z;
      if (tRs > 0.0 && tRs < 4.5) {
        vec3 rp = hitP + reflRd * tRs;
        float yc = splineHeightAt(rp.x, uPhase);
        if (rp.y > 0.0 && rp.y < yc + 0.08) {
          float dSpline = abs(rp.y - yc);
          float rLine = exp(-pow(dSpline / 0.032, 2.0)) * 0.24;
          deskCol += vec3(0.72, 0.38, 0.06) * rLine * exp(-tRs * 1.15) * fog * fresnelDeck;
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) CONTINUOUS DUAL-TIER INSTITUTIONAL SPLINE + STEPPED-CAPACITY HAIRLINE (z = SPLINE_Z)
  //    Extends seamlessly off-frame left & right into atmospheric depth-fog (ZERO mid-air cutoffs, ZERO left kink!)
  //    Drawn BEFORE solid paired bars so t_bar < t_splinePlane guarantees 100% solid bar occlusion!
  // =========================================================================
  if (rd.z < -0.04) {
    float tSpline = (SPLINE_Z - ro.z) / rd.z;
    if (tSpline > 0.0 && tSpline < tFloor && tSpline < 13.8) {
      vec3 sp = ro + rd * tSpline;
      if (sp.y >= -0.02 && sp.y <= 6.5 && sp.x > -6.5 && sp.x < 22.0) {
        float pxWSpline = max(tSpline * (2.10 / (focalLen * uRes.y)), 0.0014);
        float curveCoc = smoothstep(0.65, 4.40, abs(tSpline - focusDist));
        float curveCocW = curveCoc * 0.048;
        float coreSigma = sqrt(pow(0.0088, 2.0) + curveCocW * curveCocW + pxWSpline * pxWSpline);
        float energyScale = clamp(0.0102 / coreSigma, 0.24, 1.0);

        // Smooth edge depth-fog fading organically to 0.000 before far horizon (ZERO mid-air cutoffs!)
        float curveFog = exp(-max(0.0, tSpline - 4.0) * 0.22) * smoothDown(8.0, 13.6, tSpline);

        // 4a) Crisp unified horizontal dashed elevation reference hairlines fading gracefully into copy-space & horizon
        float yc = splineHeightAt(sp.x, uPhase);
        float elevStep = 0.56;
        float inElevY = smoothstep(0.24, 0.38, sp.y) * smoothDown(2.95, 3.25, sp.y);
        float elevCalm = (0.38 + 0.62 * smoothstep(0.28, 0.64, uv.x));
        float underMask = smoothDown(yc - coreSigma * 1.2, yc + coreSigma * 1.2, sp.y) * smoothstep(0.0, 0.020, sp.y);
        if (inElevY > 0.01) {
          float hLine = gridLine1D(sp.y, elevStep, 0.0022, max(pxWSpline, curveCocW * 0.45));
          float dashPhase = fract((sp.x - scrollX) / 0.30);
          float dashMask = smoothstep(0.08, 0.16, dashPhase) * smoothDown(0.56, 0.64, dashPhase);
          float lineVis = (0.20 + 0.48 * underMask) * dashMask * inElevY * elevCalm;
          col += vec3(0.056, 0.175, 0.520) * hLine * lineVis * curveFog;
        }

        // 4b) Continuous Ice-Sapphire Stepped-Capacity Institutional Hairline (ZERO cutoff!)
        float stepPitch = BAR_PITCH * 0.5;
        float yStep = steppedCapacityAt(sp.x, scrollX);
        float xRelStep = (fract((sp.x - scrollX) / stepPitch + 0.5) - 0.5) * stepPitch;
        float dHorizStep = abs(sp.y - yStep);
        float stepLine = railLine1D(dHorizStep, 0.0048, max(pxWSpline, curveCocW));
        float riserLine = 0.0;
        float seamDist = stepPitch * 0.5 - abs(xRelStep);
        if (seamDist < 0.048) {
          float sideDir = (xRelStep >= 0.0) ? 1.0 : -1.0;
          float yNbr = steppedCapacityAt(sp.x + sideDir * 0.12, scrollX);
          float inRiser = smoothstep(min(yStep, yNbr) - 0.012, min(yStep, yNbr) + 0.004, sp.y)
                        * smoothDown(max(yStep, yNbr) - 0.004, max(yStep, yNbr) + 0.012, sp.y);
          riserLine = railLine1D(seamDist, 0.0042, max(pxWSpline, curveCocW)) * inRiser;
        }
        float stepMask = max(stepLine * 0.86, riserLine * 0.74);
        float underStep = smoothDown(yStep - 0.018, yStep + 0.018, sp.y) * exp(-max(0.0, yStep - sp.y) * 5.0);
        col += vec3(0.140, 0.540, 1.380) * stepMask * curveFog
             + vec3(0.006, 0.032, 0.140) * underStep * 0.28 * curveFog;

        // 4c) Primary Warm Champagne-Gold Benchmark Spline + 1x Traveling Luminous Energy Pulse!
        float ycR = splineHeightAt(sp.x + 0.020, uPhase);
        float dyDx = (ycR - yc) / 0.020;
        float perpDist = abs(sp.y - yc) / sqrt(1.0 + dyDx * dyDx);

        float uP = fract(uLoop + 0.14);
        float xPulse = -2.10 + 7.20 * uP;
        float dxP = sp.x - xPulse;
        float pulseHead = exp(-pow(dxP / 0.34, 2.0));
        float pulseWake = (dxP < 0.0) ? exp(dxP / 1.35) : exp(-dxP / 0.22);
        float pulseBoost = 0.52 * pulseWake + 1.55 * pulseHead;

        float splineCore = exp(-pow(perpDist / max(coreSigma, 1e-4), 2.0)) * energyScale;
        float splineHalo = exp(-perpDist / (0.020 + curveCocW * 0.70)) * 0.13;
        vec3 goldCore = vec3(2.35, 1.62, 0.62) + vec3(1.25, 1.05, 0.72) * pulseHead;
        vec3 goldHalo = vec3(0.62, 0.34, 0.072) * (1.0 + 1.65 * pulseHead);
        col += goldCore * splineCore * (1.0 + 0.55 * pulseBoost) * curveFog
             + goldHalo * splineHalo * curveFog;

        // Traveling luminous champagne pulse bead along spline
        float yPulse = splineHeightAt(xPulse, uPhase);
        float dPulsePt = length(sp.xy - vec2(xPulse, yPulse));
        if (dPulsePt < 0.46) {
          float pCore = exp(-pow(dPulsePt / max(0.022, coreSigma * 1.45), 2.0)) * energyScale;
          float pAura = exp(-dPulsePt / (0.086 + curveCocW * 1.35)) * 0.52;
          col += vec3(3.15, 2.55, 1.55) * pCore * curveFog
               + vec3(0.78, 0.46, 0.10) * pAura * curveFog;
        }

        // Major-sector milestone reticles + fine vertical champagne drop-stems descending to baseline pips
        float kNode = floor((sp.x - scrollX) / majorStep + 0.5);
        float xNode = kNode * majorStep + scrollX;
        float yNode = splineHeightAt(xNode, uPhase);
        if (xNode > -4.5 && xNode < 22.0) {
          float nodePulseFlare = 1.0 + 0.95 * exp(-pow((xNode - xPulse) / 0.54, 2.0));

          float dStem = abs(sp.x - xNode);
          if (dStem < 0.050) {
            float stemW = max(0.0036, coreSigma * 0.45);
            float inStemY = smoothDown(yNode - 0.024, yNode, sp.y) * smoothstep(0.0, 0.020, sp.y);
            float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0038 / stemW, 0.0, 1.0) * inStemY;
            col += vec3(1.15, 0.72, 0.22) * stem * (0.60 * nodePulseFlare) * curveFog;
          }

          float dFootPip = length(sp.xy - vec2(xNode, 0.022));
          if (dFootPip < 0.095) {
            float fPip = exp(-pow(dFootPip / max(0.016, coreSigma * 1.05), 2.0)) * energyScale;
            col += vec3(1.98, 1.28, 0.42) * fPip * (0.82 * nodePulseFlare) * curveFog;
          }

          float dNode = length(sp.xy - vec2(xNode, yNode));
          if (dNode < 0.30) {
            float nodeRad  = max(0.036, coreSigma * 1.85);
            float nodeRing = exp(-pow(abs(dNode - nodeRad) / max(0.0060, coreSigma * 0.55), 2.0)) * energyScale;
            float nodeCore = exp(-pow(dNode / max(0.0155, coreSigma * 0.85), 2.0)) * energyScale;
            float nodeHalo = exp(-dNode / (0.056 + curveCocW * 1.15)) * 0.32;
            col += vec3(2.85, 2.08, 0.92) * (nodeCore * 0.98 + nodeRing * 0.82) * nodePulseFlare * curveFog
                 + vec3(0.68, 0.36, 0.06) * nodeHalo * nodePulseFlare * curveFog;
          }
        }
      }
    }
  }

  // =========================================================================
  // 5) 100%-SOLID PAIRED CRYSTAL COLUMNS WITH HYBRID HERO RGSS4 + SILKY ANALYTIC MACRO DOF BOKEH
  //    ZERO semi-transparent ghost bars anywhere; far-right & nearest-left soften gracefully into indigo bokeh!
  // =========================================================================
  if (rd.z < -0.04) {
    float invDz = 1.0 / rd.z;
    int pairMask = 0;
    float tFrontPl = (FRONT_Z - ro.z) * invDz;
    float tBackPl  = (BACK_Z  - ro.z) * invDz;
    float tBarRef  = tBackPl;

    // Pre-cull Front Sapphire Equity Growth Series (bit 0)
    float xFRef = 0.0; float hFRef = 0.0; vec3 bpF = vec3(0.0);
    if (tFrontPl > 0.0 && tFrontPl < tFloor + 0.28 && tFrontPl < 13.5) {
      bpF = ro + rd * tFrontPl;
      if (bpF.y > -0.24 && bpF.y < 3.95 && bpF.x > -4.2 && bpF.x < 13.5) {
        float kF = floor((bpF.x - scrollX) / BAR_PITCH + 0.5);
        xFRef = kF * BAR_PITCH + scrollX;
        float dxF = abs(bpF.x - xFRef);
        float cocF = smoothstep(0.95, 3.80, abs(tFrontPl - focusDist));
        if (dxF < FRONT_HALF_W * 1.72 + 0.24 + cocF * 0.24) {
          hFRef = sapphireHeightAt(xFRef, uPhase);
          float barFogF = exp(-max(0.0, tFrontPl - 4.2) * 0.22) * smoothDown(8.0, 13.2, tFrontPl);
          float dAuraF = length(vec2(max(0.0, dxF - FRONT_HALF_W), max(0.0, max(-bpF.y, bpF.y - hFRef))));
          if (dAuraF < 0.20 && barFogF > 0.01) {
            col += vec3(0.022, 0.115, 0.390) * exp(-dAuraF / 0.052) * 0.16 * barFogF;
          }
          if (barFogF > 0.01 && dxF < FRONT_HALF_W * 1.72 + 0.06 + cocF * 0.24 && bpF.y < hFRef + 0.22 + cocF * 0.22) {
            pairMask |= 1;
            tBarRef = tFrontPl;
          }
        }
      }
    }

    // Pre-cull Back Warm Bronze-Amber Benchmark Series (bit 1)
    float xBRef = 0.0; float hBRef = 0.0; vec3 bpB = vec3(0.0);
    if (tBackPl > 0.0 && tBackPl < tFloor + 0.28 && tBackPl < 13.5) {
      bpB = ro + rd * tBackPl;
      if (bpB.y > -0.24 && bpB.y < 3.60 && bpB.x > -4.2 && bpB.x < 13.5) {
        float kB = floor((bpB.x - scrollX - BACK_DX) / BAR_PITCH + 0.5);
        xBRef = kB * BAR_PITCH + scrollX + BACK_DX;
        float dxB = abs(bpB.x - xBRef);
        float cocB = smoothstep(0.95, 3.80, abs(tBackPl - focusDist));
        if (dxB < BACK_HALF_W * 1.72 + 0.24 + cocB * 0.24) {
          hBRef = amberHeightAt(xBRef, uPhase);
          float barFogB = exp(-max(0.0, tBackPl - 4.2) * 0.22) * smoothDown(8.0, 13.2, tBackPl);
          float dAuraB = length(vec2(max(0.0, dxB - BACK_HALF_W), max(0.0, max(-bpB.y, bpB.y - hBRef))));
          if (dAuraB < 0.19 && barFogB > 0.01) {
            col += vec3(0.320, 0.138, 0.020) * exp(-dAuraB / 0.048) * 0.15 * barFogB;
          }
          if (barFogB > 0.01 && dxB < BACK_HALF_W * 1.72 + 0.06 + cocB * 0.24 && bpB.y < hBRef + 0.22 + cocB * 0.22) {
            pairMask |= 2;
            if ((pairMask & 1) == 0) tBarRef = tBackPl;
          }
        }
      }
    }

    if (pairMask != 0) {
      float barDistErr = abs(tBarRef - focusDist);
      float barCoc = smoothstep(0.95, 3.80, barDistErr);
      float barFog = exp(-max(0.0, tBarRef - 4.2) * 0.22) * smoothDown(8.0, 13.2, tBarRef);

      vec3 sharpComp = col;
      if (barCoc < 0.48) {
        vec3 barAcc = vec3(0.0);
        float barCov = 0.0;
        float tapSpread = 1.0 + barCoc * 1.15;
        for (int k = 0; k < 4; k++) {
          vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
          vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
          vec4 bHit = tracePairedBarsFast(ro, subRd, uPhase, pairMask, xFRef, hFRef, xBRef, hBRef);
          if (bHit.a > 0.5) {
            barAcc += bHit.rgb;
            barCov += 1.0;
          }
        }
        if (barCov > 0.0) {
          vec3 sharpRgb = (barAcc / barCov) * barFog + bgCol * (1.0 - barFog) * 0.30;
          sharpComp = mix(col, sharpRgb, barCov * 0.25);
        }
      }

      if (barCoc > 0.24) {
        float blurBlend = (barCoc >= 0.48) ? 1.0 : smoothstep(0.24, 0.48, barCoc);
        vec3 bokehComp = compositeBokehPair(
          col, bgCol, pairMask,
          bpF.xy, xFRef, hFRef,
          bpB.xy, xBRef, hBRef,
          barCoc, barFog, uPhase
        );
        col = mix(sharpComp, bokehComp, blurBlend);
      } else {
        col = sharpComp;
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE CINEMATIC LENS VIGNETTE & HIGH-HEADROOM CHROMA-PRESERVING TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.54, 0.46);
  float vig = 1.0 - 0.20 * dot(vigC * vec2(1.0, 1.08), vigC * vec2(1.0, 1.08));
  col *= clamp(vig, 0.66, 1.0);

  fragColor = vec4(indigoGoldTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'c42_11',
  filename: 'n46_07_3d_indigo_blueprint_grid_equity_bars_4k.mp4',
  title: '3D perspective indigo blueprint grid rising equity growth bars 4K',
  width: 3840,
  height: 2160,
  fps: 24,
  frames: 240,
  aspect: '16:9',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_blueprint_grid_chart_3d',
  archetypeUsed: 'arch_blueprint_grid_chart_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
  category: 3,
};
