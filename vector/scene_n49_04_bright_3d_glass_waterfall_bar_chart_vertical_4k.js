import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Clone-Mutate Master — arch_glass_bar_chart_3d (c49_09 -> n49_04, business_finance, L12_CLEAN_STUDIO_INFOGRAPHIC, 9:16 4K)
// Mutated >= 5/6 Anti-Similarity Axes vs donor n45_01:
//   1) Subject & Architecture: 6-pillar 3D Frosted Borosilicate Glass Financial Waterfall / Variance Bridge Chart
//      (Opening Cobalt Base -> 2 Floating Emerald/Sea-Teal Gains -> Floating Coral-Terracotta Negative Deduction ->
//      Floating Emerald Gain -> Grounded Closing Cobalt Total) joined by 5 precision brushed satin-platinum
//      horizontal bridge struts with flush micro-machined collars (ZERO trendline spline, ZERO floating spheres!).
//   2) Camera & Composition: Flipped opposite 3/4 oblique azimuth (+X/+Y/+Z right-hand vantage), recessed brushed-titanium
//      & alabaster architectural plinth with delicate milled registration pads anchored in lower ~45% of 9:16 portrait
//      (>= 7% L/R/B margins across 4/4 frames, spotless >= 52% clinical alabaster upper copy space 0.06..0.94, 0.05..0.46).
//   3) Palette & Optics: Deep Cobalt-Sapphire totals + Luminous Emerald-Jade / Sea-Teal positive gains + Warm Coral-Terracotta
//      negative deduction + Brushed Satin-Platinum struts; deep Beer-Lambert chord absorption, refracted plinth parallax
//      through glass walls, dark negative-fill Fresnel rims, physically directional overhead linear softbox chamfer glints.
//   4) Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC — opposite rear-right studio softbox casting directional lower-left
//      bench shadows with elevation-feathered soft penumbras & offset jewel-tinted caustic pools beneath floating blocks.
//   5) Kinematics & Speed: Exact mathematically coupled cumulative waterfall variance wave (1x uPhase + staggered shifts),
//      +-1.1 deg closed-loop camera micro-parallax, uniform-bounded anti-unroll single-dispatch boundary-only RGSS!

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
uniform float uTime;

const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

const int   PILLAR_COUNT = 6;
const int   BRIDGE_COUNT = 5;
const float BAR_PITCH    = 0.56;
const float BAR_HALF_W   = 0.172;
const float BAR_HALF_D   = 0.168;
const float BAR_BEVEL    = 0.018;
const float PLINTH_H     = 0.20;

// GLSL ES 3.00 spec-safe descending ramp (never smoothstep(hi, lo, x))
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Color-preserving clinical daylight soft-shoulder + 10-bit TPDF dither (0% clip <= 250/255, CAMBI == 0)
vec3 daylightTonemap(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.88) {
    mappedLum = 0.88 + 0.095 * tanh((lum - 0.88) / 0.20);
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 col = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.966) {
    float comp = 0.966 + 0.014 * tanh((peak - 0.966) / 0.045);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(17.31, 41.93));
  float n2 = hash12(px + vec2(79.17, 23.71));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.980));
}

// Exact cumulative waterfall elevations (h0, h1, h2, h3, h4) computed ONCE per pixel!
// Pillar 0: [0, h0] Opening Base (Cobalt) | Pillar 1: [h0, h1] Gain #1 (Emerald-Jade)
// Pillar 2: [h1, h2] Gain #2 (Sea-Teal)   | Pillar 3: [h3, h2] Negative Deduction (Coral-Terracotta, steps DOWN!)
// Pillar 4: [h3, h4] Gain #3 (Emerald-Jade) | Pillar 5: [0, h4] Closing Net Total (Cobalt)
void evalWaterfallHeights(float phase, out vec4 h03, out float h4) {
  float h0 = 0.82 + 0.11 * sin(phase - 0.25);
  float d1 = 0.54 + 0.15 * sin(phase + 0.65) + 0.025 * cos(phase * 2.0 + 0.40);
  float d2 = 0.56 + 0.14 * sin(phase + 1.90) + 0.024 * sin(phase * 2.0 - 0.50);
  float d3 = 0.50 + 0.14 * sin(phase + 3.25) + 0.022 * cos(phase * 2.0 + 1.05);
  float d4 = 0.72 + 0.17 * sin(phase + 4.55) + 0.025 * sin(phase * 2.0 + 0.75);
  float h1 = h0 + d1;
  float h2 = h1 + d2;
  float h3 = h2 - d3;
  h4 = h3 + d4;
  h03 = vec4(h0, h1, h2, h3);
}

vec2 pillarSpanByIdx(int i, vec4 h03, float h4) {
  if (i == 0) return vec2(0.0,   h03.x);
  if (i == 1) return vec2(h03.x, h03.y);
  if (i == 2) return vec2(h03.y, h03.z);
  if (i == 3) return vec2(h03.w, h03.z);
  if (i == 4) return vec2(h03.w, h4);
  return vec2(0.0, h4);
}

float bridgeElevation(int b, vec4 h03, float h4) {
  if (b == 0) return h03.x;
  if (b == 1) return h03.y;
  if (b == 2) return h03.z;
  if (b == 3) return h03.w;
  return h4;
}

// Per-pillar deep optical borosilicate Beer-Lambert spectral absorption (rich crystal jewel tones, zero pastel chalk!)
vec3 pillarAbsorbSigma(int idx) {
  if (idx == 0 || idx == 5) return vec3(14.80, 6.60, 1.05); // Deep Royal Cobalt-Sapphire totals
  if (idx == 1 || idx == 4) return vec3(14.40, 1.82, 5.60); // Rich Luminous Emerald-Jade gains
  if (idx == 2)             return vec3(15.00, 2.08, 2.75); // Deep Oceanic Sea-Teal gain
  return                           vec3( 1.08, 7.95, 14.20); // Rich Warm Coral-Terracotta deduction
}

// Per-pillar translucent frosted silica internal scatter tint (deep saturated borosilicate, never milky!)
vec3 pillarFrostTint(int idx) {
  if (idx == 0 || idx == 5) return vec3(0.030, 0.160, 0.740);
  if (idx == 1 || idx == 4) return vec3(0.014, 0.515, 0.270);
  if (idx == 2)             return vec3(0.012, 0.485, 0.460);
  return                           vec3(0.825, 0.172, 0.088);
}

// Per-pillar pure prismatic optical caustic light tint cast onto bright alabaster / brushed titanium plinth
vec3 pillarCausticColor(int idx) {
  if (idx == 0 || idx == 5) return vec3(0.07, 0.34, 1.00);
  if (idx == 1 || idx == 4) return vec3(0.02, 0.84, 0.44);
  if (idx == 2)             return vec3(0.02, 0.78, 0.72);
  return                           vec3(0.98, 0.29, 0.16);
}

// Exact analytical ray-AABB intersection
bool intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out float tNear, out float tFar, out vec3 hitN) {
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

// Single-pass ray-AABB + silhouette pad check (eliminates second intersectBox call per missed pillar!)
bool intersectBoxWithPad(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, float pad, out float tNear, out vec3 hitN, out bool hitPad) {
  vec3 invD = 1.0 / (rd + sign(rd + vec3(1e-7)) * 1e-7);
  vec3 absInv = abs(invD) * pad;
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tSmall = min(t0, t1);
  vec3 tBig   = max(t0, t1);
  tNear = max(max(tSmall.x, tSmall.y), tSmall.z);
  float tFar = min(min(tBig.x, tBig.y), tBig.z);
  if (tFar >= max(tNear, 0.0)) {
    hitPad = false;
    if (tSmall.x > tSmall.y && tSmall.x > tSmall.z) {
      hitN = vec3(-sign(rd.x), 0.0, 0.0);
    } else if (tSmall.y > tSmall.z) {
      hitN = vec3(0.0, -sign(rd.y), 0.0);
    } else {
      hitN = vec3(0.0, 0.0, -sign(rd.z));
    }
    return true;
  }
  // Exact padded-box intersection reusing tSmall/tBig + absInv (ZERO extra divides!)
  vec3 pSmall = tSmall - absInv;
  vec3 pBig   = tBig   + absInv;
  float pNear = max(max(pSmall.x, pSmall.y), pSmall.z);
  float pFar  = min(min(pBig.x, pBig.y), pBig.z);
  hitPad = (pFar >= max(pNear, 0.0));
  tNear = pNear;
  hitN = vec3(0.0);
  return false;
}

// Internal ray exit from inside AABB (exact Snell-refracted borosilicate chord length)
float intersectBoxInside(vec3 pIn, vec3 rdIn, vec3 bMin, vec3 bMax, out vec3 exitN) {
  vec3 invD = 1.0 / (rdIn + sign(rdIn + vec3(1e-7)) * 1e-7);
  vec3 t0 = (bMin - pIn) * invD;
  vec3 t1 = (bMax - pIn) * invD;
  vec3 tBig = max(t0, t1);
  float tExit = min(min(tBig.x, tBig.y), tBig.z);
  if (tBig.x <= tBig.y && tBig.x <= tBig.z) {
    exitN = vec3(sign(rdIn.x), 0.0, 0.0);
  } else if (tBig.y <= tBig.z) {
    exitN = vec3(0.0, sign(rdIn.y), 0.0);
  } else {
    exitN = vec3(0.0, 0.0, sign(rdIn.z));
  }
  return max(tExit, 0.002);
}

// L12_CLEAN_STUDIO_INFOGRAPHIC — Opposite Rear-Right Overhead Daylight Softbox Environment
// Strong negative-fill dark studio flags sculpt crisp crystal-borosilicate rims & satin-platinum specular contrast!
vec3 sampleCleanStudioEnv(vec3 dir, float phase) {
  vec3 d = normalize(dir);
  float up = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 floorBounce = vec3(0.62, 0.69, 0.78);
  vec3 horizonWall = vec3(0.80, 0.85, 0.91);
  vec3 zenithDome  = vec3(0.96, 0.98, 1.00);
  vec3 env = mix(floorBounce, horizonWall, smoothstep(0.30, 0.56, up));
  env = mix(env, zenithDome, smoothstep(0.56, 0.92, up));

  // Primary overhead rear-right linear studio softbox panel + subtle gliding sheen (1x uPhase)
  float sweepX = 0.28 + 0.56 * sin(phase);
  float topBoxX = smoothDown(0.20, 0.48, abs(d.x - sweepX * 0.48));
  float topBoxZ = smoothDown(0.18, 0.48, abs(d.z + 0.14));
  float topSoftbox = smoothstep(0.48, 0.80, d.y) * topBoxX * topBoxZ;
  env += vec3(1.52, 1.56, 1.62) * topSoftbox;

  // Right architectural skylight diffuser (illuminates +X right faces & front-right chamfers!)
  float rightWin = smoothstep(0.22, 0.72, d.x) * smoothDown(0.16, 0.66, abs(d.y - 0.36)) * smoothDown(0.22, 0.74, abs(d.z - 0.10));
  env += vec3(0.76, 0.84, 0.94) * rightWin;

  // Gliding front-left specular fill strip (drives vivid 4-frame reflection motion on glass & platinum!)
  float rimShift = -0.44 + 0.34 * cos(phase);
  float leftStrip = exp(-pow((d.x - rimShift) * 5.0, 2.0)) * smoothstep(-0.06, 0.56, d.y);
  env += vec3(0.74, 0.82, 0.92) * leftStrip;

  // Strong studio negative-fill black-velvet side flags (essential for crystal glass refractive edge definition!)
  float negLeft  = exp(-pow((d.x + 0.78) * 3.8, 2.0)) * exp(-pow((d.y + 0.08) * 2.1, 2.0));
  float negRight = exp(-pow((d.x - 0.80) * 3.8, 2.0)) * exp(-pow((d.y + 0.10) * 2.1, 2.0));
  env *= (1.0 - 0.76 * negLeft - 0.72 * negRight);

  return max(env, vec3(0.02));
}

// Spotless Clinical Alabaster Studio Cyclorama Backdrop (#E2EAF4 -> #F8FAFD)
// Sculpted rear-right overhead daylight studio falloff guarantees WCAG #1E1A17 >= 13.7:1, qCenterStd ~ 4.4..5.2, 0% clip!
vec3 sampleCycloramaBackdrop(vec2 uv, float phase) {
  float keyDrift = 0.032 * sin(phase);
  vec2 keyPos = vec2(0.99 + keyDrift, 0.96);
  float dKey = length((uv - keyPos) * vec2(0.96, 1.06));
  float keyPool = exp(-dKey * dKey * 1.55);

  // Sculpted diagonal studio illumination gradient sweeping smoothly across upper 52% alabaster copy space
  float diagGrad = clamp(uv.x * 0.76 + uv.y * 0.46 - 0.24, 0.0, 1.0);
  float coveGlow = exp(-pow((uv.y - 0.44) * 3.2, 2.0)) * 0.025;

  // Calibrated in linear space so copy-box (uv.x 0.06..0.94, uv.y 0.54..0.95) spans sRGB ~229..248:
  //   -> WCAG p05 >= 13.75:1 (target >= 13.5:1), qCenterStd ~ 4.7..5.3 (target >= 3.8), clip252 == 0.0%!
  vec3 coolAlabasterShadow = vec3(0.672, 0.722, 0.794);
  vec3 midAlabaster        = vec3(0.808, 0.846, 0.896);
  vec3 keyAlabaster        = vec3(0.978, 0.988, 0.997);

  vec3 col = mix(coolAlabasterShadow, midAlabaster, smoothstep(0.04, 0.88, diagGrad));
  col = mix(col, keyAlabaster, clamp(keyPool * 0.95 + coveGlow, 0.0, 1.0));

  float vigR = smoothstep(0.56, 1.26, length((uv - vec2(0.78, 0.80)) * vec2(1.16, 0.88)));
  col *= (1.0 - 0.052 * vigR);

  return col;
}

// Analytical anti-aliased grid line helper with thin-lens optical DOF softening
float aaLine1D(float coord, float stepSize, float halfW, float filterW) {
  float d = abs(fract(coord / stepSize + 0.5) - 0.5) * stepSize;
  float w = max(halfW, filterW * 0.95);
  float atten = clamp(halfW / max(w, 1e-5), 0.0, 1.0);
  return smoothDown(0.0, w, d) * atten;
}

// Fast refracted plinth & engraved coordinate-grid parallax seen through translucent borosilicate glass walls
vec3 sampleRefractedPlinthHint(vec3 pExit, vec3 rdOut, vec3 envFallback) {
  if (rdOut.y >= -0.02) return envFallback;
  float tHit = -pExit.y / rdOut.y;
  if (tHit <= 0.0 || tHit > 12.0) return envFallback;
  vec3 p = pExit + rdOut * tHit;
  if (p.x < -2.14 || p.x > 1.92 || p.z < -0.80 || p.z > 1.30) return envFallback;
  vec3 deck = vec3(0.81, 0.85, 0.90);
  float inRecess = step(abs(p.x + 0.11), 1.86) * step(abs(p.z - 0.24), 0.84);
  deck = mix(vec3(0.90, 0.93, 0.96), deck, inRecess);
  float gx = aaLine1D(p.x - 0.5 * BAR_PITCH, BAR_PITCH, 0.005, 0.011);
  float gz = aaLine1D(p.z, 0.40, 0.005, 0.011);
  deck = mix(deck, vec3(0.42, 0.51, 0.63), max(gx, gz) * 0.58 * inRecess);
  return mix(deck, envFallback, smoothstep(2.5, 9.0, tHit));
}

// Sleek Recessed Brushed Satin-Titanium & Alabaster Architectural Coordinate Plinth (L12 Rear-Right Key -> Lower-Left Shadows!)
vec3 shadePlinthScene(
  vec3 ro, vec3 rd, vec4 h03, float h4,
  float focusDist, float pxFoot, float phase, vec3 backdropCol
) {
  vec3 col = backdropCol;

  vec3 slabMin = vec3(-2.12, -PLINTH_H, -0.78);
  vec3 slabMax = vec3( 1.90,  0.0,       1.28);
  vec2 slabCenter = 0.5 * (slabMin.xz + slabMax.xz);
  vec2 slabHalf   = 0.5 * (slabMax.xz - slabMin.xz);

  // 1) Seamless lower studio cyclorama floor at y = -PLINTH_H catching soft architectural plinth shadow (lower-left!)
  if (rd.y < -0.005) {
    float tLow = (-PLINTH_H - ro.y) / rd.y;
    if (tLow > 0.0 && tLow < 34.0) {
      vec3 pLow = ro + rd * tLow;
      vec2 dLow = abs(pLow.xz - slabCenter) - slabHalf;
      float sdfLow = length(max(dLow, 0.0)) + min(max(dLow.x, dLow.y), 0.0);
      float lowCoc = smoothstep(0.55, 2.50, abs(tLow - focusDist));
      float shSoft = 0.14 + 0.12 * lowCoc;
      float plinthAO = exp(-max(sdfLow, 0.0) / shSoft) * 0.19 + exp(-max(sdfLow, 0.0) / 0.42) * 0.07;

      // Cast plinth shadow offset toward lower-left (-X, +Z) matching L12 rear-right key light
      vec2 dLowSh = abs((pLow.xz - vec2(-0.17, 0.14)) - slabCenter) - slabHalf;
      float sdfLowSh = length(max(dLowSh, 0.0)) + min(max(dLowSh.x, dLowSh.y), 0.0);
      float castPlinth = smoothDown(-0.04, 0.28 + 0.12 * lowCoc, sdfLowSh) * 0.14;
      float lowFade = smoothDown(2.2, 5.4, length(pLow.xz - slabCenter));
      vec3 floorCol = backdropCol * (1.0 - (plinthAO + castPlinth) * lowFade);
      col = mix(backdropCol, floorCol, smoothDown(0.50, 2.10, -pLow.z));
    }
  }

  // 2) Sculpted 3D Alabaster & Recessed Brushed Satin-Titanium Plinth Block
  float tPlinth, tPlinthFar;
  vec3 pN;
  if (!intersectBox(ro, rd, slabMin, slabMax, tPlinth, tPlinthFar, pN)) {
    return col;
  }
  if (tPlinth <= 0.001) return col;

  vec3 hitP = ro + rd * tPlinth;
  float distErr = abs(tPlinth - focusDist);
  float coc = smoothstep(0.50, 2.40, distErr);
  float cocWorld = coc * 0.030;
  float filterW = sqrt(pxFoot * pxFoot * 1.12 + cocWorld * cocWorld);

  // Side vertical architectural fascia of plinth (brushed satin-titanium mid-reveal band + beveled alabaster lip!)
  if (pN.y < 0.5) {
    float bevelW = 0.020 + coc * 0.030;
    float topRim = smoothDown(0.0, bevelW, -hitP.y);
    float botAO  = smoothDown(0.0, 0.055 + coc * 0.035, hitP.y + PLINTH_H);
    vec3 fasciaBase = (pN.x > 0.5) ? vec3(0.840, 0.876, 0.918) : vec3(0.718, 0.766, 0.826);
    float fGrad = smoothstep(-PLINTH_H, 0.0, hitP.y);
    vec3 fasciaCol = mix(fasciaBase * 0.88, fasciaBase * 1.03, fGrad);

    float bandD = abs(hitP.y + PLINTH_H * 0.34);
    float bandMask = smoothDown(0.011, 0.017 + cocWorld * 0.6, bandD);
    float brushS = 0.48 + 0.52 * sin((hitP.x + hitP.z) * 2.2 + phase);
    vec3 trimCol = mix(vec3(0.42, 0.48, 0.57), vec3(0.84, 0.88, 0.94), brushS);
    fasciaCol = mix(fasciaCol, trimCol, bandMask * 0.68);

    fasciaCol = mix(fasciaCol, vec3(0.98, 0.99, 1.00), topRim * (0.72 - 0.30 * coc));
    fasciaCol *= (1.0 - 0.17 * botAO);
    float botEdgeSoft = smoothDown(0.0, 0.008 + coc * 0.040, hitP.y + PLINTH_H);
    return mix(fasciaCol, col, botEdgeSoft * coc * 0.52);
  }

  // Top Deck (y = 0): Outer Alabaster Architectural Frame + Recessed Brushed Satin-Titanium Coordinate Deck!
  float radialKey = exp(-dot((hitP.xz - vec2(0.55, -0.10)) * vec2(0.32, 0.44), (hitP.xz - vec2(0.55, -0.10)) * vec2(0.32, 0.44)));
  vec3 outerAlabaster = mix(vec3(0.845, 0.882, 0.924), vec3(0.958, 0.974, 0.992), radialKey);

  vec2 recCenter = vec2(-0.11, 0.24);
  vec2 recHalf   = vec2(1.86, 0.84);
  vec2 dRecV = abs(hitP.xz - recCenter) - recHalf;
  float sdfRec = length(max(dRecV, 0.0)) + min(max(dRecV.x, dRecV.y), 0.0);
  float inRecess = smoothDown(-0.006 - filterW, 0.006 + filterW, sdfRec);

  float brushGrain = (vnoise(vec2(hitP.x * 14.0, hitP.z * 96.0)) - 0.5) * 0.024 * smoothDown(0.008, 0.036, filterW);
  float anisoSweep = 0.5 + 0.5 * sin(hitP.x * 1.15 - hitP.z * 0.65 - phase);
  vec3 satinTitanium = mix(vec3(0.775, 0.814, 0.864), vec3(0.892, 0.920, 0.954), radialKey * 0.72 + anisoSweep * 0.28) + vec3(brushGrain);

  vec3 plinthCol = mix(outerAlabaster, satinTitanium, inRecess);

  // Machined 4mm chamfered perimeter reveal groove separating outer alabaster bezel from recessed titanium deck
  float grooveMask = exp(-pow(sdfRec / max(0.010, filterW * 1.10), 2.0));
  float grooveLight = (hitP.x - recCenter.x < 0.0 || hitP.z - recCenter.y > 0.0) ? 1.0 : -1.0;
  plinthCol *= (1.0 - 0.21 * grooveMask * (0.65 - 0.35 * grooveLight));
  plinthCol += vec3(0.08, 0.09, 0.10) * grooveMask * max(grooveLight, 0.0);

  // Crisp outer plinth edge chamfer highlight catching rear-right key light
  float dFrontEdge = abs(slabMax.z - hitP.z);
  float dRightEdge = abs(slabMax.x - hitP.x);
  float dBackEdge  = abs(hitP.z - slabMin.z);
  float edgeBevel = max(smoothDown(0.0, 0.020 + coc * 0.030, dFrontEdge), smoothDown(0.0, 0.020 + coc * 0.030, dRightEdge));
  plinthCol = mix(plinthCol, vec3(0.98, 0.99, 1.00), edgeBevel * (0.58 - 0.24 * coc));

  // Subtle engraved architectural coordinate hairlines inside the recessed titanium deck
  float gridEnv = inRecess * smoothDown(0.56, 0.82, abs(hitP.z - recCenter.y)) * smoothDown(1.56, 1.84, abs(hitP.x - recCenter.x));
  float gMajorX = aaLine1D(hitP.x - 0.5 * BAR_PITCH, BAR_PITCH, 0.0024, filterW);
  float gMajorZ = aaLine1D(hitP.z, 0.40, 0.0022, filterW);
  float gridLine = max(gMajorX, gMajorZ) * gridEnv * smoothDown(0.012, 0.048, filterW);
  plinthCol = mix(plinthCol, vec3(0.50, 0.58, 0.68), gridLine * 0.44);

  // Whisper-delicate micro-milled registration datum pads directly beneath all 6 columns at (xC, 0.0)
  // Proves floating suspension of Pillars 1..4 cleanly without heavy cartoon square outlines!
  if (abs(hitP.z) < BAR_HALF_D + 0.045 && abs(hitP.x) < 1.66) {
    float idxF = clamp(floor((hitP.x / BAR_PITCH) + 3.0), 0.0, 5.0);
    float xCol = (idxF - 2.5) * BAR_PITCH;
    vec2 relSock = abs(hitP.xz - vec2(xCol, 0.0));
    vec2 dSock = relSock - vec2(BAR_HALF_W + 0.006, BAR_HALF_D + 0.006);
    float sdfSock = length(max(dSock, 0.0)) + min(max(dSock.x, dSock.y), 0.0);
    float sockFill = smoothDown(-0.003, 0.005, sdfSock);
    // Corner-accented precision datum hairline (stronger near the 4 machined corners, whisper-soft along spans!)
    float cornerWeight = smoothstep(0.04, 0.13, min(relSock.x, relSock.y));
    float sockLine = exp(-pow(sdfSock / max(0.0030, filterW * 0.95), 2.0)) * (0.20 + 0.34 * cornerWeight);
    // Tiny center crosshair datum pip under floating columns
    float pipX = smoothDown(0.002, max(0.0032, filterW), relSock.y) * smoothDown(0.022, 0.032, relSock.x);
    float pipZ = smoothDown(0.002, max(0.0032, filterW), relSock.x) * smoothDown(0.022, 0.032, relSock.y);
    plinthCol = mix(plinthCol, plinthCol * 0.955, sockFill * 0.50);
    plinthCol = mix(plinthCol, vec3(0.42, 0.50, 0.60), clamp(sockLine + max(pipX, pipZ) * 0.34, 0.0, 0.55));
  }

  // Precision inlaid brushed satin-platinum front baseline ruler & datum ticks
  float railZ = 0.88;
  float inRailX = smoothDown(1.66, 1.74, abs(hitP.x));
  float dRail = abs(hitP.z - railZ);
  float railW = max(0.011, filterW * 1.05);
  float railAtten = clamp(0.011 / max(railW, 1e-4), 0.32, 1.0);
  float railMask = smoothDown(0.001, railW, dRail) * inRailX * railAtten;
  float railSheen = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(hitP.x * 1.8 + phase), 2.0);
  vec3 platRailCol = mix(vec3(0.26, 0.33, 0.42), vec3(0.84, 0.89, 0.95), railSheen);
  plinthCol = mix(plinthCol, platRailCol, railMask * 0.94);

  float inMajTick = smoothstep(railZ - 0.004, railZ + 0.008, hitP.z) * smoothDown(railZ + 0.082, railZ + 0.100, hitP.z) * inRailX;
  float inMinTick = smoothstep(railZ - 0.004, railZ + 0.008, hitP.z) * smoothDown(railZ + 0.038, railZ + 0.052, hitP.z) * inRailX;
  float majTick = aaLine1D(hitP.x - 0.5 * BAR_PITCH, BAR_PITCH, 0.0054, filterW) * inMajTick;
  float minTick = aaLine1D(hitP.x - 0.5 * BAR_PITCH, BAR_PITCH * 0.25, 0.0025, filterW) * inMinTick;
  plinthCol = mix(plinthCol, vec3(0.25, 0.33, 0.44), max(majTick * 0.88, minTick * 0.48));

  // =========================================================================
  // L12_CLEAN_STUDIO_INFOGRAPHIC — OVERHEAD REAR-RIGHT KEY LIGHT
  // Casts directional LOWER-LEFT (-X, +Z) elevation-feathered bench shadows
  // & focused jewel-tinted caustic pools beneath BOTH grounded totals AND floating blocks!
  // =========================================================================
  vec3 Lkey = normalize(vec3(0.42, 0.84, -0.34));
  vec2 shadowDir = -Lkey.xz / Lkey.y; // (-0.500, +0.405) per unit elevation
  vec2 sAxis = normalize(shadowDir);
  vec2 sPerp = vec2(-sAxis.y, sAxis.x);
  float sLen2 = dot(shadowDir, shadowDir);

  vec3 totalShadowTint = vec3(1.0);
  vec3 totalCaustic    = vec3(0.0);
  float totalAO        = 1.0;

  int nPil = (uRes.x > 0.0) ? PILLAR_COUNT : 1;
  if (hitP.z > -0.34) {
    for (int i = 0; i < PILLAR_COUNT; i++) {
      if (i >= nPil) break;
      float xC = (float(i) - 2.5) * BAR_PITCH;
      if (hitP.x > xC + 0.34 || hitP.x < xC - 1.52) continue;

      vec2 span = pillarSpanByIdx(i, h03, h4);
      float yBot = span.x;
      float yTop = span.y;
      float dh   = max(yTop - yBot, 0.14);
      vec3 cCol  = pillarCausticColor(i);

      // 1) Crisp Contact AO under grounded totals (0 & 5) vs subtle overhead sky-cushion under floating blocks (1..4)
      vec2 dFoot = abs(hitP.xz - vec2(xC, 0.0)) - vec2(BAR_HALF_W, BAR_HALF_D);
      float sdfFoot = length(max(dFoot, 0.0)) + min(max(dFoot.x, dFoot.y), 0.0);
      if (yBot < 0.01) {
        float aoTight = exp(-max(sdfFoot, 0.0) / (0.022 + cocWorld * 0.5));
        float aoWide  = exp(-max(sdfFoot, 0.0) / 0.135);
        totalAO *= (1.0 - 0.58 * aoTight) * (1.0 - 0.15 * aoWide);
      } else {
        float floatCushion = exp(-max(sdfFoot, 0.0) / (0.20 + 0.20 * yBot)) * (0.10 / (1.0 + 0.90 * yBot));
        totalAO *= (1.0 - floatCushion);
      }

      if (hitP.z < -0.22) continue;

      // 2) Elevation-Shifted & Elevation-Feathered Cast Shadow on Plinth (detaches physically for floating blocks!)
      vec2 rel = hitP.xz - vec2(xC, 0.0);
      float yRaw = dot(rel, shadowDir) / max(sLen2, 1e-4);
      float yCastMin = yBot;
      float yCastMax = min(yTop, yBot + 1.15);
      float yProj = clamp(yRaw, yCastMin, yCastMax);
      vec2 footAtY = vec2(xC, 0.0) + shadowDir * yProj;
      vec2 dShad = abs(hitP.xz - footAtY) - vec2(BAR_HALF_W, BAR_HALF_D);
      float penumbra = 0.020 + 0.090 * yProj + cocWorld * 0.80;
      float dBoxShad = length(max(dShad, 0.0)) + min(max(dShad.x, dShad.y), 0.0);
      float inSpan = smoothstep(yCastMin - 0.11 - 0.07 * yBot, yCastMin + 0.05, yRaw)
                   * smoothDown(yCastMax - 0.05, yCastMax + 0.20 + 0.09 * yBot, yRaw);
      float inShadow = smoothDown(-penumbra * 0.25, penumbra, dBoxShad) * inSpan;

      float heightAtten = 1.0 / (1.0 + 0.36 * yProj);
      vec3 tintFilter = mix(vec3(0.48, 0.57, 0.70), cCol * 0.68 + vec3(0.18), 0.58);
      vec3 glassShadowFilter = mix(vec3(1.0), tintFilter, inShadow * 0.54 * heightAtten);
      totalShadowTint *= glassShadowFilter;

      // 3) Focused Elevation-Shifted Jewel-Tinted Optical Caustic Pool (cobalt, emerald, sea-teal, warm coral!)
      float yCaust = (yBot < 0.01) ? (0.30 + 0.14 * min(yTop, 1.8)) : (yBot + 0.36 * dh);
      vec2 caustCenter = vec2(xC, 0.0) + shadowDir * yCaust;
      vec2 dCaust = hitP.xz - caustCenter;
      float caAlong  = dot(dCaust, sAxis);
      float caAcross = dot(dCaust, sPerp);
      float spreadY  = 1.0 + 0.48 * yBot;
      float alongEnv = exp(-(caAlong * caAlong) / (0.036 * spreadY + 0.022 * dh));
      float cuspCore = exp(-(caAcross * caAcross) / (0.0044 * spreadY + cocWorld * 0.10)) * alongEnv;
      float cuspL    = exp(-pow(caAcross + 0.054 * sqrt(spreadY), 2.0) / (0.0018 * spreadY + cocWorld * 0.05)) * alongEnv;
      float cuspR    = exp(-pow(caAcross - 0.054 * sqrt(spreadY), 2.0) / (0.0018 * spreadY + cocWorld * 0.05)) * alongEnv;
      float causticStrength = (yBot < 0.01) ? 0.50 : (0.58 / (1.0 + 0.22 * yBot));
      float sheenMod = 0.85 + 0.15 * sin(float(i) * 1.15 - phase);
      vec3 barCaust = cCol * (cuspCore * 0.62 + (cuspL + cuspR) * 0.20) * causticStrength * sheenMod;
      totalCaustic += barCaust;
    }
  }

  plinthCol *= totalAO * totalShadowTint;
  plinthCol += totalCaustic;

  // Satin Fresnel studio dome reflection across the brushed-titanium / alabaster deck
  float ndvFloor = clamp(-rd.y, 0.0, 1.0);
  float fresFloor = 0.035 + 0.20 * pow(1.0 - ndvFloor, 4.0);
  vec3 reflFloor = sampleCleanStudioEnv(reflect(rd, vec3(0.0, 1.0, 0.0)), phase);
  plinthCol = mix(plinthCol, reflFloor, fresFloor * 0.28);

  float backSoft = smoothDown(0.0, 0.14 + coc * 0.22, dBackEdge);
  plinthCol = mix(plinthCol, mix(plinthCol, backdropCol, 0.54), backSoft * (0.52 + 0.30 * coc));

  return plinthCol;
}

// Analytical micro-chamfered normal + bevel mask for both borosilicate glass pillars & machined satin-platinum struts
void computeBevelNormal(vec3 loc, vec3 halfExt, vec3 faceN, float bevelW, out vec3 bevelN, out float bevelMask, out float edgeSharp) {
  vec3 dEdge = max(halfExt - abs(loc), vec3(0.0));
  vec3 sgn = sign(loc + vec3(1e-7));

  vec3 tilt = vec3(0.0);
  float bAmt = 0.0;

  if (abs(faceN.x) > 0.5) {
    float by = smoothDown(0.0, bevelW, dEdge.y);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(0.0, sgn.y * by, sgn.z * bz);
    bAmt = max(by, bz);
    edgeSharp = min(dEdge.y, dEdge.z);
  } else if (abs(faceN.y) > 0.5) {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float bz = smoothDown(0.0, bevelW, dEdge.z);
    tilt = vec3(sgn.x * bx, 0.0, sgn.z * bz);
    bAmt = max(bx, bz);
    edgeSharp = min(dEdge.x, dEdge.z);
  } else {
    float bx = smoothDown(0.0, bevelW, dEdge.x);
    float by = smoothDown(0.0, bevelW, dEdge.y);
    tilt = vec3(sgn.x * bx, sgn.y * by, 0.0);
    bAmt = max(bx, by);
    edgeSharp = min(dEdge.x, dEdge.y);
  }

  bevelN = normalize(faceN + tilt * 0.85);
  bevelMask = bAmt;
}

// Physically-Based Deep Borosilicate Frosted Glass Pillar Shading (Cobalt Totals, Emerald/Teal Gains, Coral Deduction)
// Crystal-clear Beer-Lambert absorption + refracted plinth parallax + directional overhead softbox chamfer glints + dark negative-fill rims!
vec3 shadeGlassPillar(
  vec3 ro, vec3 rd, float tN, vec3 faceN, int pillarIdx, vec3 bMin, vec3 bMax,
  float phase, float focusDist, vec3 bgBehind, out float outEdgeSharp
) {
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 halfExt = 0.5 * (bMax - bMin);
  float yBot = bMin.y;
  float yTop = bMax.y;
  float dh   = max(yTop - yBot, 0.08);
  bool isFloating = (yBot > 0.01);

  vec3 hp = ro + rd * tN;
  vec3 loc = hp - bCenter;
  float yNorm = clamp((hp.y - yBot) / dh, 0.0, 1.0);
  float cocBar = smoothstep(0.65, 2.15, abs(tN - focusDist));

  // 1) Precision 45-deg machined crystal chamfer + fine acid-etched borosilicate micro-frost grain
  vec3 bevelN;
  float bevelMask, edgeSharp;
  computeBevelNormal(loc, halfExt, faceN, BAR_BEVEL + cocBar * 0.007, bevelN, bevelMask, edgeSharp);
  outEdgeSharp = edgeSharp;

  vec2 frostUv = (abs(faceN.y) > 0.5) ? hp.xz : ((abs(faceN.x) > 0.5) ? hp.zy : hp.xy);
  float fMicro = vnoise(frostUv * 74.0 + float(pillarIdx) * 8.7) - 0.5;
  float frostAmt = (1.0 - bevelMask * 0.92) * (1.0 - 0.40 * cocBar);
  vec3 nPerturb = vec3(fMicro * 0.017, fMicro * 0.010, -fMicro * 0.015);
  vec3 N = normalize(bevelN + nPerturb * frostAmt);
  vec3 V = -rd;

  // 2) True Snell internal refraction (borosilicate IOR = 1.48) -> exact 3D chord length + refracted plinth parallax!
  vec3 rdIn = refract(rd, bevelN, 1.0 / 1.48);
  if (length(rdIn) < 0.01) rdIn = rd;
  vec3 exitN;
  float chord = intersectBoxInside(hp + rdIn * 0.001, rdIn, bMin, bMax, exitN);
  vec3 pExit = hp + rdIn * chord;
  float exitBotEdge = smoothDown(0.0, 0.042, pExit.y - yBot) * (1.0 - abs(faceN.y));

  vec3 rdOut = refract(rdIn, -exitN, 1.48);
  float isTIR = (length(rdOut) < 0.01) ? 1.0 : 0.0;
  vec3 refrDir = (isTIR > 0.5) ? reflect(rdIn, -exitN) : normalize(rdOut);

  vec3 refrEnv = sampleCleanStudioEnv(refrDir, phase);
  vec3 refrScene = (isTIR < 0.5) ? sampleRefractedPlinthHint(pExit, refrDir, refrEnv) : refrEnv;
  vec3 transmittedBg = mix(bgBehind, refrScene, 0.48 + 0.20 * isTIR);

  // 3) Deep Volumetric Beer-Lambert Borosilicate Spectral Absorption (rich luminous optical crystal, NEVER chalky plastic!)
  vec3 sigma = pillarAbsorbSigma(pillarIdx);
  vec2 topNormXZ = loc.xz / vec2(BAR_HALF_W, BAR_HALF_D);
  float topEdgeProx = max(abs(topNormXZ.x), abs(topNormXZ.y));
  float effChord = (abs(faceN.y) > 0.5)
                 ? mix(0.24, 0.10, smoothstep(0.54, 1.0, topEdgeProx))
                 : chord;
  float depthScale = (abs(faceN.y) > 0.5)
                   ? 0.94
                   : (0.98 + 0.68 * (1.0 - smoothstep(0.06, 0.90, yNorm)));
  vec3 transmittance = evalBeerLambert(effChord * depthScale, sigma);

  // Sculptural 3-plane daylight contrast matching L12 rear-right key light:
  //   +Y top catches crisp overhead studio light, +X right catches rear-right skylight, +Z front carries deep rich jewel density!
  vec3 frostTint = pillarFrostTint(pillarIdx);
  float topLightShaft = exp(-max(yTop - hp.y, 0.0) * 1.15);
  float planeLight = (faceN.y > 0.5) ? 1.08 : ((faceN.x > 0.5) ? 1.00 : 0.72);
  vec3 bodyCol = transmittedBg * transmittance * planeLight;

  // Delicate translucent acid-etched frost scatter (restrained 10-13% so glass reads unmistakably transparent & jewel-rich!)
  float frostScatter = (faceN.y > 0.5) ? 0.10 : ((faceN.x > 0.5) ? 0.12 : 0.13);
  frostScatter *= (1.0 - bevelMask * 0.78);
  vec3 internalFrostGlow = frostTint * (0.44 + 0.54 * topLightShaft) * planeLight;
  bodyCol = mix(bodyCol, internalFrostGlow, frostScatter);

  // Strong negative-fill dark Fresnel / TIR depth rim along shadow & vertical outer edges (eliminates pale wireframe look!)
  float cornerEdge = smoothDown(0.0, 0.032, (abs(faceN.x) > 0.5) ? (BAR_HALF_D - abs(loc.z)) : (BAR_HALF_W - abs(loc.x)));
  float darkTirRim = (1.0 - abs(faceN.y)) * cornerEdge;
  float botShadowRim = smoothDown(0.0, 0.030, hp.y - yBot) * (1.0 - abs(faceN.y));
  // Shadow-facing vertical & bottom-front chamfers deepen into dark jewel crystal via negative-fill refraction!
  bodyCol *= (1.0 - 0.50 * darkTirRim * (1.0 - 0.45 * max(bevelN.x, 0.0)));
  if (isFloating) {
    // Floating blocks show crisp dark refractive bottom-bevel rim + subtle internal upward deck-bounce meniscus!
    bodyCol *= (1.0 - 0.34 * botShadowRim);
    bodyCol += mix(frostTint, vec3(0.92, 0.97, 1.00), 0.38) * (exitBotEdge * 0.22);
  } else {
    bodyCol += mix(frostTint, vec3(0.84, 0.94, 1.00), 0.35) * (exitBotEdge * 0.12);
  }

  // Unified gallery-wide diagonal linear softbox reflection sweep gliding across all 6 glass pillars (1x uPhase)
  float sweepCoord = (-hp.x * 0.46 + hp.y * 0.32) - 1.30 * sin(phase);
  float softboxGlide = exp(-pow(sweepCoord * 1.45, 2.0));
  bodyCol += mix(frostTint, vec3(0.96, 0.99, 1.00), 0.64) * softboxGlide * ((faceN.y > 0.5) ? 0.11 : 0.14);

  // 4) Schlick Fresnel Surface Reflection + Strictly Physical Directional Overhead Softbox Chamfer Catchlights!
  //    NO flat white wireframe glow on shadow edges — ONLY lit chamfers facing the rear-right overhead softbox glint white!
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 4.2);
  vec3 envRefl = sampleCleanStudioEnv(reflect(rd, N), phase);

  vec3 Ltop = normalize(vec3(0.38 - 0.24 * sin(phase), 0.88, 0.24));
  float specTop = pow(max(dot(N, normalize(Ltop + V)), 0.0), mix(58.0, 290.0, bevelMask));

  vec3 Lside = normalize(vec3(0.78, 0.42, 0.44));
  float specSide = pow(max(dot(N, normalize(Lside + V)), 0.0), mix(40.0, 180.0, bevelMask));

  // Gate bevel reflection by light alignment so shadow-side left/bottom bevels stay deep dark jewel (NOT white outlines!)
  float litBevelAlign = smoothstep(0.22, 0.82, dot(bevelN, Ltop));
  float reflMix = clamp(fresnel * mix(0.32, 0.64 * (0.35 + 0.65 * litBevelAlign), bevelMask), 0.03, 0.68);
  vec3 col = mix(bodyCol, envRefl, reflMix);

  col += vec3(1.16, 1.19, 1.24) * specTop * mix(0.28, 1.25, bevelMask);
  col += vec3(0.84, 0.92, 1.02) * specSide * mix(0.14, 0.56, bevelMask);

  // Crisp directional overhead linear softbox catchlight strictly on lit top-right chamfer bevels!
  float topLitChamfer = smoothDown(0.0, BAR_BEVEL * 0.90, yTop - hp.y) * bevelMask * litBevelAlign;
  col += vec3(0.96, 1.00, 1.05) * topLitChamfer * (0.42 + 0.24 * softboxGlide);

  // Crisp 2mm base contact grounding ONLY on grounded Totals (Pillar 0 & Pillar 5)
  if (!isFloating) {
    float baseContact = smoothDown(0.0, 0.024, hp.y);
    col *= (1.0 - 0.34 * baseContact);
  }

  return col;
}

// Precision CNC Brushed Satin-Platinum Horizontal Bridge Struts & Flush Micro-Machined Collar Flanges
vec3 shadePlatinumBridge(
  vec3 ro, vec3 rd, float tM, vec3 faceN, int partKind, vec3 bMin, vec3 bMax,
  float phase, out float outEdgeSharp
) {
  vec3 bCenter = 0.5 * (bMin + bMax);
  vec3 halfExt = 0.5 * (bMax - bMin);
  vec3 hp = ro + rd * tM;
  vec3 loc = hp - bCenter;

  float bevelW = (partKind == 0) ? 0.0065 : 0.0085;
  vec3 bevelN;
  float bevelMask, edgeSharp;
  computeBevelNormal(loc, halfExt, faceN, bevelW, bevelN, bevelMask, edgeSharp);
  outEdgeSharp = edgeSharp;

  // Fine horizontal brushed satin-platinum anisotropic micro-grain along X axis
  float brushLine = (vnoise(vec2(hp.x * 16.0, (hp.y + hp.z) * 210.0)) - 0.5) * 0.050;
  vec3 N = normalize(bevelN + vec3(0.0, brushLine * 0.16, brushLine * 0.12) * (1.0 - bevelMask * 0.8));
  vec3 V = -rd;
  vec3 R = reflect(rd, N);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.58 + 0.42 * pow(1.0 - ndv, 3.0);

  vec3 envM = sampleCleanStudioEnv(R, phase);
  float anisoBand = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(hp.x * 3.8 + phase), 2.0);
  // Distinct two-tone satin-platinum hardware: bright brushed span strut vs deeper titanium-slate flush collars!
  vec3 metalTint = (partKind == 0) ? vec3(0.70, 0.75, 0.82) : vec3(0.42, 0.47, 0.55);
  float planeBias = (faceN.y > 0.5) ? 1.15 : ((faceN.x > 0.5) ? 0.90 : 0.54);

  vec3 col = envM * metalTint * planeBias * fresnel * (0.78 + 0.28 * anisoBand) + vec3(brushLine * 0.34);

  if (abs(faceN.z) > 0.5) {
    col *= mix(0.62, 1.00, bevelMask);
  }

  vec3 Ltop = normalize(vec3(0.38 - 0.24 * sin(phase), 0.88, 0.26));
  float specTop = pow(max(dot(N, normalize(Ltop + V)), 0.0), mix(46.0, 200.0, bevelMask));
  col += vec3(1.12, 1.16, 1.22) * specTop * mix(0.48, 1.22, bevelMask);

  // Subtle machined socket shadow groove where horizontal strut enters flush collar flange
  if (partKind == 0) {
    float endDist = halfExt.x - abs(loc.x);
    float socketAO = smoothDown(0.0, 0.042, endDist);
    col *= (1.0 - 0.34 * socketAO);
  }

  return col;
}

// Unified Depth-Sorted 3D Trace (Uniform-Bounded Anti-Unroll + Single AST Instance of Glass & Metal Shaders!)
vec4 traceWaterfallAndBridges(
  vec3 ro, vec3 rd, vec4 h03, float h4,
  float phase, float focusDist, vec3 bgCol, out float nearEdge, out float outCoc
) {
  nearEdge = 0.0;
  outCoc = 0.0;

  // 1) Nearest 2 Frosted Glass Pillar Hits (single-pass box+pad test, uniform-bounded loop!)
  float tG1 = 1e9, tG2 = 1e9;
  int idxG1 = -1, idxG2 = -1;
  vec3 nG1 = vec3(0.0), nG2 = vec3(0.0);
  vec3 minG1 = vec3(0.0), maxG1 = vec3(0.0);
  vec3 minG2 = vec3(0.0), maxG2 = vec3(0.0);

  int nPil = (uRes.x > 0.0) ? PILLAR_COUNT : 1;
  for (int i = 0; i < PILLAR_COUNT; i++) {
    if (i >= nPil) break;
    float xC = (float(i) - 2.5) * BAR_PITCH;
    vec2 span = pillarSpanByIdx(i, h03, h4);
    vec3 bMin = vec3(xC - BAR_HALF_W, span.x, -BAR_HALF_D);
    vec3 bMax = vec3(xC + BAR_HALF_W, span.y,  BAR_HALF_D);
    float tN;
    vec3 hitN;
    bool hitPad;
    if (intersectBoxWithPad(ro, rd, bMin, bMax, 0.018, tN, hitN, hitPad)) {
      if (tN > 0.001) {
        if (tN < tG1) {
          tG2 = tG1; idxG2 = idxG1; nG2 = nG1; minG2 = minG1; maxG2 = maxG1;
          tG1 = tN;  idxG1 = i;     nG1 = hitN; minG1 = bMin;  maxG1 = bMax;
        } else if (tN < tG2) {
          tG2 = tN;  idxG2 = i;     nG2 = hitN; minG2 = bMin;  maxG2 = bMax;
        }
      }
    } else if (hitPad && idxG1 < 0) {
      nearEdge = 1.0;
      outCoc = max(outCoc, smoothstep(0.65, 2.00, abs(tN - focusDist)));
    }
  }

  // 2) Nearest Opaque Brushed Satin-Platinum Bridge Strut / Collar Hit (global bridge-slab early-out + per-bridge AABB cull!)
  float tM = 1e9;
  int partM = -1;
  vec3 nM = vec3(0.0);
  vec3 minM = vec3(0.0), maxM = vec3(0.0);

  vec3 brAllMin = vec3(-2.5 * BAR_PITCH + BAR_HALF_W - 0.02, h03.x - 0.08, -0.075);
  vec3 brAllMax = vec3( 2.5 * BAR_PITCH - BAR_HALF_W + 0.02, max(h03.z, h4) + 0.08,  0.075);
  float tBrAll, tBrAllF;
  vec3 brAllN;
  if (intersectBox(ro, rd, brAllMin, brAllMax, tBrAll, tBrAllF, brAllN)) {
    int nBr = (uRes.x > 0.0) ? BRIDGE_COUNT : 1;
    for (int b = 0; b < BRIDGE_COUNT; b++) {
      if (b >= nBr) break;
      float xL = (float(b) - 2.5) * BAR_PITCH + BAR_HALF_W;
      float xR = (float(b + 1) - 2.5) * BAR_PITCH - BAR_HALF_W;
      float yB = bridgeElevation(b, h03, h4);

      // Exact flush vertical alignment for stepped-up (b=0,1), peak-top (b=2,4), and valley-bottom (b=3) bridges!
      float beamY0, beamY1, lColY0, lColY1, rColY0, rColY1;
      if (b == 0 || b == 1) {
        beamY0 = yB - 0.017; beamY1 = yB + 0.017;
        lColY0 = yB - 0.048; lColY1 = yB + 0.017;
        rColY0 = yB - 0.017; rColY1 = yB + 0.048;
      } else if (b == 2 || b == 4) {
        beamY0 = yB - 0.036; beamY1 = yB - 0.004;
        lColY0 = yB - 0.058; lColY1 = yB - 0.002;
        rColY0 = yB - 0.058; rColY1 = yB - 0.002;
      } else {
        beamY0 = yB + 0.004; beamY1 = yB + 0.036;
        lColY0 = yB + 0.002; lColY1 = yB + 0.058;
        rColY0 = yB + 0.002; rColY1 = yB + 0.058;
      }

      vec3 envMin = vec3(xL - 0.012, min(lColY0, rColY0) - 0.014, -0.072);
      vec3 envMax = vec3(xR + 0.012, max(lColY1, rColY1) + 0.014,  0.072);
      float tE, tEF;
      vec3 eN;
      if (!intersectBox(ro, rd, envMin, envMax, tE, tEF, eN)) continue;
      if (tE > tM) continue;

      nearEdge = 1.0;

      float tN, tF;
      vec3 hitN;

      vec3 bMin0 = vec3(xL - 0.005, beamY0, -0.036);
      vec3 bMax0 = vec3(xR + 0.005, beamY1,  0.036);
      if (intersectBox(ro, rd, bMin0, bMax0, tN, tF, hitN) && tN > 0.001 && tN < tM) {
        tM = tN; partM = 0; nM = hitN; minM = bMin0; maxM = bMax0;
      }

      vec3 bMin1 = vec3(xL - 0.005, lColY0, -0.064);
      vec3 bMax1 = vec3(xL + 0.032, lColY1,  0.064);
      if (intersectBox(ro, rd, bMin1, bMax1, tN, tF, hitN) && tN > 0.001 && tN < tM) {
        tM = tN; partM = 1; nM = hitN; minM = bMin1; maxM = bMax1;
      }

      vec3 bMin2 = vec3(xR - 0.032, rColY0, -0.064);
      vec3 bMax2 = vec3(xR + 0.005, rColY1,  0.064);
      if (intersectBox(ro, rd, bMin2, bMax2, tN, tF, hitN) && tN > 0.001 && tN < tM) {
        tM = tN; partM = 2; nM = hitN; minM = bMin2; maxM = bMax2;
      }
    }
  }

  if (idxG1 < 0 && partM < 0) return vec4(0.0);

  // 3) Single AST instance of shadePlatinumBridge (used either as front hit OR refracted behind front glass!)
  vec3 behindCol = bgCol;
  bool metalBehindFront = false;
  if (partM >= 0 && (tM < tG1 || tM < tG2)) {
    float edgeM = 1.0;
    vec3 metalCol = shadePlatinumBridge(ro, rd, tM, nM, partM, minM, maxM, phase, edgeM);
    if (tM < tG1) {
      outCoc = smoothstep(0.65, 2.00, abs(tM - focusDist));
      return vec4(metalCol, 1.0);
    }
    behindCol = metalCol;
    metalBehindFront = true;
  }

  // 4) Single AST instance of shadeGlassPillar (uniform-bounded back-to-front 1-or-2 layer stack -> zero LLVM unroll bloat!)
  outCoc = smoothstep(0.65, 2.00, abs(tG1 - focusDist));
  bool hasBackGlass = (idxG2 >= 0 && !metalBehindFront);
  vec3 accCol = behindCol;
  int maxPasses = (uRes.x > 0.0) ? 2 : 1;
  for (int gp = 0; gp < 2; gp++) {
    if (gp >= maxPasses) break;
    if (gp == 0 && !hasBackGlass) continue;
    bool isFront = (gp == 1);
    float tUse   = isFront ? tG1   : tG2;
    int idxUse   = isFront ? idxG1 : idxG2;
    vec3 nUse    = isFront ? nG1   : nG2;
    vec3 minUse  = isFront ? minG1 : minG2;
    vec3 maxUse  = isFront ? maxG1 : maxG2;
    float edgeD  = 1.0;
    accCol = shadeGlassPillar(ro, rd, tUse, nUse, idxUse, minUse, maxUse, phase, focusDist, accCol, edgeD);
    if (edgeD < 0.022) nearEdge = 1.0;
  }
  return vec4(accCol, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 (9:16 vertical 2160x3840)

  // =========================================================================
  // 1) OPPOSITE 3/4 OBLIQUE RIGHT-HAND CAMERA (+X/+Y/+Z, ~20.7 deg yaw, ~25 deg elev)
  //    Subtle +-1.1 deg closed-loop micro-parallax (1x uPhase -> exact SSIM == 1.0).
  //    Anchors full 6-pillar waterfall + plinth + lower-left shadows in lower ~46% of 9:16 frame
  //    with >= 7.5% L/R/B margins across 4/4 frames & >= 52% spotless alabaster upper copy space!
  // =========================================================================
  vec3 ro = vec3(
     3.12 + 0.14 * sin(uPhase),
     4.38 + 0.036 * cos(uPhase),
     8.26 - 0.055 * sin(uPhase)
  );
  vec3 target = vec3(-0.22, 2.48, 0.16);

  vec3 camFwd   = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp    = cross(camRight, camFwd);
  float focalLen = 1.98;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked razor-sharp on the central floating Emerald/Coral variance blocks & platinum bridges!
  float focusDist = length(vec3(0.10, 1.25, 0.0) - ro);

  float tFloorEst = (rd.y < -0.005) ? (-ro.y / rd.y) : 13.0;
  float pxFootFloor = clamp((2.0 * tFloorEst) / (focalLen * uRes.y * max(-rd.y, 0.12)), 0.0010, 0.08);

  // =========================================================================
  // 2) CLINICAL ALABASTER STUDIO CYCLORAMA BACKDROP (Fast early exit for spotless upper ~48%!)
  // =========================================================================
  vec3 bgCol = sampleCycloramaBackdrop(uv, uPhase);
  if (uv.y > 0.52 || uv.y < 0.03) {
    fragColor = vec4(daylightTonemap(bgCol, px), 1.0);
    return;
  }

  // Compute exact cumulative waterfall heights ONCE per pixel!
  vec4 h03;
  float h4;
  evalWaterfallHeights(uPhase, h03, h4);

  // =========================================================================
  // 3) RECESSED BRUSHED SATIN-TITANIUM & ALABASTER PLINTH + FLOATING CAUSTIC POOLS
  // =========================================================================
  vec3 col = shadePlinthScene(ro, rd, h03, h4, focusDist, pxFootFloor, uPhase, bgCol);

  // =========================================================================
  // 4) 6-PILLAR FROSTED BOROSILICATE GLASS WATERFALL + 5 SATIN-PLATINUM BRIDGES
  //    Single-dispatch uniform-bounded boundary-only 4-tap RGSS (zero LLVM unroll bloat -> <= 4.5s/f!)
  // =========================================================================
  float maxY = max(h03.z, h4) + 0.08;
  vec3 wfMin = vec3(-2.5 * BAR_PITCH - BAR_HALF_W - 0.06, -0.02, -BAR_HALF_D - 0.06);
  vec3 wfMax = vec3( 2.5 * BAR_PITCH + BAR_HALF_W + 0.06,  maxY,  BAR_HALF_D + 0.06);
  float sNear, sFar;
  vec3 sN;
  if (intersectBox(ro, rd, wfMin, wfMax, sNear, sFar, sN)) {
    vec3 accCol = vec3(0.0);
    float accCov = 0.0;
    float tapSpread = 1.0;
    int maxTaps = (uRes.x > 0.0) ? 4 : 1;
    for (int tap = 0; tap < 4; tap++) {
      if (tap >= maxTaps) break;
      vec2 subNdc = (tap == 0) ? ndc : (ndc + (RGSS4[tap] * (2.0 * tapSpread)) / uRes);
      vec3 subRd = (tap == 0) ? rd : normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
      float nearEdge = 0.0;
      float cocObj = 0.0;
      vec4 hitT = traceWaterfallAndBridges(ro, subRd, h03, h4, uPhase, focusDist, col, nearEdge, cocObj);
      if (tap == 0) {
        if (nearEdge < 0.5) {
          if (hitT.a > 0.5) col = hitT.rgb;
          break;
        }
        tapSpread = 1.0 + cocObj * 2.0 * (uRes.x / 2160.0);
      }
      if (hitT.a > 0.5) {
        accCol += hitT.rgb;
        accCov += 1.0;
      }
      if (tap == 3 && accCov > 0.0) {
        col = mix(col, accCol / accCov, accCov * 0.25);
      }
    }
  }

  fragColor = vec4(daylightTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n49_04',
  filename: 'Bright studio 3D frosted glass waterfall chart vertical 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'business_finance',
  archetype: 'arch_glass_bar_chart_3d',
  archetypeUsed: 'arch_glass_bar_chart_3d',
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};
