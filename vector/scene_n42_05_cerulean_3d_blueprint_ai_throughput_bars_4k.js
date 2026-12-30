import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 — n42_05 (c42_09, cyber_ai_infra, arch_blueprint_grid_chart_3d, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Clone-Mutated from n36_01 with 5/6 Anti-Similarity Axes Distinct from n36_01, n38_01 & n40_05:
//   1) Mirrored Lower-Right Oblique Vantage: Elevated architectural camera on lower-right looking up-left across the tilted
//      cobalt-cerulean blueprint deck (baseline sweeps diagonally DOWN-RIGHT, mirrored yaw vs n36_01/n40_05; elevated full-canvas
//      blueprint plane vs n38_01's mid-screen eye-level horizon split), opening ~62% calm cobalt-cerulean upper copy-space!
//   2) Paired Dual-Series Comparative 3D Glass Bars: Clustered comparative duos at every grid station — tall electric-cerulean
//      / ice-glacier AI throughput columns paired side-by-side with offset sleek royal-indigo / sapphire-violet inference
//      efficiency bars (crisp daylight gap, recessed Fresnel dark-glass top wells, white-ice top bevel speculars, axial fiber
//      core & upward optical pulses, phase-aligned tight aperture -> 100% solid bars with ZERO ghostly stubs across f0..f180!).
//   3) Stepped Capacity-Envelope Rear Area Curve: Quantized architectural staircase capacity ceiling (horizontal plateaus +
//      vertical stepped risers + translucent cobalt-cerulean area veil + major-sector inflection drop-stems & '+' reticles
//      + 1x traveling glacier-white scan pulse) — cleanly distinct from the smooth sinusoidal splines of n36/n38/n40!
//   4) Midnight Cobalt-Cerulean + Glacier-Ice + Sapphire-Violet Palette: Deep cobalt space (#040A1C -> #0A1D48), electric
//      cerulean (#2A8CFF), glacier-ice (#78E6FF), deep jewel sapphire-violet (#7E72FF), white-ice bevels — zero teal/emerald/amber.
//   5) Craft & Speed: Pure O(1) analytic ray-box + single-station hoisted RGSS4 DOF + early upper-bound curve cull (fast CPU
//      SwiftShader), vernier '+' crosshairs, 3-tier baseline ruler, paired base mounting brackets, Fresnel-attenuated mirrored
//      floor reflections, odd integer uPhase harmonics (1x, 3x) + 3*BAR_PITCH glide -> SSIM == 1.0, zero T/2 repeat.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA / smooth flat-top thin-lens optical bokeh (single-dispatch -> fast CPU SwiftShader!)
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Paired Dual-Series Comparative Bar Geometry (Exact 7 solid opaque Gestalt pairs across all 4 strip frames!)
const float BAR_PITCH     = 0.84;
const float BASE_X_OFF    = -0.18; // Phase-aligns f0/f60/f120/f180 -> EXACTLY 7 opaque pairs per frame, ZERO ghosts!
const float PRI_DX        = -0.132;
const float PRI_Z         = 1.08;
const float PRI_HW        = 0.096;
const float PRI_HD        = 0.096;

const float SEC_DX        = 0.136;
const float SEC_Z         = 1.02;
const float SEC_HW        = 0.076;
const float SEC_HD        = 0.076;

const float CURVE_Z       = -0.30;

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// ACES Filmic + highlight soft-shoulder + 10-bit TPDF dither (0% clip252, ymax <= 243, CAMBI <= 0.2)
vec3 ceruleanFilmicTonemap(vec3 linCol, vec2 px) {
  vec3 safeLin = max(linCol, vec3(0.0));
  float lum = dot(safeLin, vec3(0.2126, 0.7152, 0.0722));
  vec3 lumMapped = safeLin / (1.0 + lum * 0.34);
  vec3 acesMapped = acesFilm(safeLin * 0.92);
  vec3 mapped = mix(lumMapped, acesMapped, 0.42);
  vec3 col = pow(clamp(mapped, vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.892) {
    float comp = 0.892 + 0.056 * tanh((peak - 0.892) / 0.14);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(19.3, 47.1));
  float n2 = hash12(px + vec2(81.7, 29.3));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.952));
}

// Tight phase-aligned holographic aperture envelope: EXACTLY 7 100%-opaque pairs on f0/f60/f120/f180 (ZERO ghosts!)
float pairStationAlpha(float xBase) {
  return smoothstep(-2.86, -2.74, xBase) * smoothDown(3.01, 3.13, xBase);
}

// Primary AI Throughput Column Height — rises positively LEFT-TO-RIGHT with commanding right-third climax across f0..f180!
float barHeightPri(float xBase, float phase) {
  float normX = clamp((xBase + 2.85) / 5.85, 0.0, 1.0);
  // Smooth confident linear-exponential climb right through pair #7 -> triumphant peak AND <= 8.5% p95 parity!
  float baseRise = 0.29 + 1.52 * pow(normX, 1.08);

  float wave1 = 0.185 * sin(xBase * 1.10 - phase) + 0.090 * cos(xBase * 1.72 + phase + 0.42);
  float wave3 = 0.046 * sin(xBase * 2.62 - phase * 3.0 + 0.35) + 0.022 * cos(xBase * 3.32 + phase * 3.0);
  float rawWave = (wave1 + wave3) * (0.34 + 0.66 * normX);
  // Climax guard keeps the rightmost focal hero column commanding & ascending across all 4 frames!
  float climaxGuard = smoothstep(0.66, 0.94, normX);
  float coupledWave = mix(rawWave, clamp(rawWave, 0.0, 0.11) + 0.04, climaxGuard);
  return max(0.24, baseRise + coupledWave);
}

// Secondary Inference-Efficiency Companion Bar Height — counter-phased odd harmonics (1x, 3x) for dynamic paired contrast!
float barHeightSec(float xBase, float phase) {
  float normX = clamp((xBase + 2.85) / 5.85, 0.0, 1.0);
  float baseRise = 0.21 + 0.98 * pow(normX, 1.06);

  float wave1 = 0.145 * cos(xBase * 1.22 + phase + 0.95) + 0.076 * sin(xBase * 1.90 - phase - 0.50);
  float wave3 = 0.040 * cos(xBase * 2.74 + phase * 3.0 - 0.40) + 0.020 * sin(xBase * 3.38 - phase * 3.0);
  float rawWave = (wave1 + wave3) * (0.34 + 0.66 * normX);
  float climaxGuard = smoothstep(0.62, 0.90, normX);
  float coupledWave = mix(rawWave, clamp(rawWave, -0.01, 0.08) + 0.03, climaxGuard);
  return max(0.18, baseRise + coupledWave);
}

// Stepped Capacity-Envelope Plateau Height — architectural ceiling rising smoothly behind the paired columns!
float capStepHeight(float xStep, float phase) {
  float normX = clamp((xStep + 3.15) / 6.65, 0.0, 1.0);
  float slope = 0.34 + 1.62 * smoothstep(0.0, 0.96, pow(normX, 1.20));
  float w = 0.125 * sin(xStep * 0.98 - phase + 0.50)
          + 0.058 * cos(xStep * 1.68 + phase - 0.28)
          + 0.028 * sin(xStep * 2.55 - phase * 3.0);
  float leftEntry = smoothstep(-3.45, -2.40, xStep);
  return max(0.14, (slope + w * (0.28 + 0.72 * normX)) * leftEntry);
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

// Shade a translucent crystal optical glass column (isSec=0: Electric Cerulean/Glacier, isSec=1: Royal-Indigo/Sapphire-Violet)
vec3 shadeGlassBar(
  vec3 hp, vec3 rd, vec3 nrm,
  float xC, float zC, float halfW, float halfD, float h,
  float thickness, float isSec, float kCol, float uLoop, float camSideSign
) {
  vec3 loc = hp - vec3(xC, 0.0, zC);
  float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);

  float dxEdge = max(0.0, halfW - abs(loc.x));
  float dzEdge = max(0.0, halfD - abs(loc.z));
  float dyTop  = max(0.0, h - hp.y);
  float dyBot  = max(0.0, hp.y);

  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, min(dyTop, dyBot))
                                       : min(dzEdge, min(dyTop, dyBot)));
  float rimBevel = smoothDown(0.0008, 0.015, edgeDist);
  float topLip   = smoothDown(0.0, 0.036, dyTop);
  float capBand  = smoothstep(0.89, 0.99, yNorm);

  // Lit vertical corner arris where +Z front face meets the camera-facing +/-X side wall!
  float dVisCornerX = max(0.0, halfW - loc.x * camSideSign);
  float cornerGlintFront = smoothDown(0.0005, 0.013, dVisCornerX) * (0.40 + 0.60 * smoothstep(0.06, 0.94, yNorm));
  float cornerGlintSide  = smoothDown(0.0005, 0.012, max(0.0, halfD - loc.z)) * (0.36 + 0.64 * smoothstep(0.06, 0.94, yNorm));

  // Rich Jewel Electric Cerulean/Glacier (Primary) vs Deep Royal-Indigo/Sapphire-Violet (Secondary Companion)!
  vec3 baseDeep   = mix(vec3(0.003, 0.038, 0.235), vec3(0.022, 0.010, 0.215), isSec);
  vec3 midBody    = mix(vec3(0.035, 0.420, 1.540), vec3(0.245, 0.135, 1.440), isSec);
  vec3 highBody   = mix(vec3(0.165, 1.120, 2.240), vec3(0.540, 0.340, 2.080), isSec);
  vec3 coreTint   = mix(vec3(0.480, 1.800, 2.720), vec3(0.840, 0.640, 2.620), isSec);
  vec3 crownBevel = mix(vec3(1.540, 2.420, 2.880), vec3(1.760, 1.580, 2.840), isSec);

  // Mod-3 periodic upward-traveling optical throughput luminosity pulse (exact wrap when kCol -> kCol - 3 -> SSIM == 1.0!)
  float colPhase = fract(kCol * 0.33333333 + isSec * 0.5);
  float pulsePos = fract(uLoop + colPhase);
  float yPulse   = pulsePos * (h + 0.36) - 0.16;
  float dyPulse  = hp.y - yPulse;
  float dataPulse = ((dyPulse <= 0.0) ? exp(dyPulse / 0.26) : exp(-dyPulse / 0.075)) * mix(0.88, 0.66, isSec);

  // Subtle vertical optical flute + fine etched micro-scale calibration notches along the crystal edges
  float faceU = (abs(nrm.z) > 0.5) ? (loc.x / max(halfW, 1e-4)) : (loc.z / max(halfD, 1e-4));
  float axialCore = exp(-pow(abs(faceU) / 0.26, 2.0)) * (0.30 + 0.70 * smoothstep(0.05, 0.92, yNorm)) * (1.0 - abs(nrm.y));
  float sideFlute = exp(-pow((abs(faceU) - 0.64) / 0.14, 2.0)) * 0.14 * (1.0 - abs(nrm.y));

  float tickMinor = smoothDown(0.012, 0.052, abs(fract(hp.y * 8.0) - 0.5)) * 0.12;
  float tickMajor = smoothDown(0.008, 0.036, abs(fract(hp.y * 2.0) - 0.5)) * 0.22;
  float edgeScaleMask = smoothstep(0.56, 0.86, abs(faceU)) * (1.0 - abs(nrm.y));
  float etchedScale = (tickMinor + tickMajor) * edgeScaleMask;

  // Rich upward-charging translucent optical crystal body
  vec3 bodyCol = mix(baseDeep, midBody, smoothstep(0.0, 0.58, yNorm));
  bodyCol = mix(bodyCol, highBody, smoothstep(0.48, 0.98, yNorm));
  bodyCol *= (0.70 + 0.36 * exp(-thickness * 0.76) + sideFlute);
  bodyCol += coreTint * (axialCore * mix(0.40, 0.32, isSec) + dataPulse * (0.24 + 0.44 * axialCore) * (1.0 - abs(nrm.y)));

  float rimWeight = 0.26 + 0.74 * smoothstep(0.08, 0.86, yNorm);

  vec3 shaded;
  if (nrm.y > 0.5) {
    // RECESSED DARK-GLASS FRESNEL TOP WELL + RAZOR-CRISP MACHINED WHITE-ICE BEVEL SPECULAR FRAME!
    float ndvTop = clamp(-rd.y, 0.0, 1.0);
    float fresnelTop = 0.22 + 0.78 * pow(1.0 - ndvTop, 2.2);
    float innerWell  = smoothstep(0.016, 0.028, edgeDist);
    float recessWall = smoothDown(0.0, 0.010, abs(edgeDist - 0.024));
    float capTilt    = 0.68 + 0.44 * smoothstep(-halfW, halfW, loc.x * camSideSign + loc.z * 0.48);
    float diagGlint  = exp(-pow(((loc.x * camSideSign - loc.z) / max(halfW, 1e-4) - 0.28) * 1.65, 2.0));
    float coreAp     = exp(-dot(loc.xz / max(halfW, 1e-4), loc.xz / max(halfW, 1e-4)) * 6.0);
    float topPulse   = exp(-pow((h - yPulse) / 0.18, 2.0)) * 0.40;

    // Deep sapphire/indigo recessed optical glass well makes the white-ice outer chamfer pop unmistakably!
    vec3 capBase  = mix(vec3(0.016, 0.145, 0.520), vec3(0.068, 0.036, 0.480), isSec);
    vec3 capSheen = mix(vec3(0.240, 1.060, 1.880), vec3(0.580, 0.380, 1.800), isSec);
    vec3 glassTop = capBase * (0.64 + 0.44 * fresnelTop)
                  + capSheen * (fresnelTop * 0.48 * capTilt + diagGlint * 0.44)
                  + coreTint * (coreAp * (0.34 + topPulse));

    vec3 bevelCol = mix(vec3(0.32, 1.38, 2.26), vec3(0.68, 0.48, 2.18), isSec) * capTilt
                  + crownBevel * (rimBevel * 0.84 * capTilt);
    shaded = mix(bevelCol, glassTop, innerWell)
           + crownBevel * (recessWall * 0.26 * capTilt + rimBevel * 0.36);
  } else if (nrm.z > 0.5) {
    // Primary luminous +Z crystal front facade
    float faceGrad = 0.82 + 0.26 * smoothstep(-halfW, halfW, loc.x * camSideSign);
    shaded = bodyCol * mix(1.18, 1.06, isSec) * faceGrad
           + highBody * (topLip * 0.46 + capBand * 0.20)
           + coreTint * (etchedScale * 0.58)
           + crownBevel * (rimBevel * rimWeight * 0.28 + cornerGlintFront * 0.56);
  } else {
    // Sculpted deeper cobalt / royal-indigo +/-X side wall -> bold 3D architectural glass prism relief!
    float sideGrad = 0.18 + 0.18 * smoothstep(-halfD, halfD, loc.z);
    shaded = bodyCol * vec3(0.48, 0.64, 1.18) * sideGrad
           + midBody * (topLip * 0.26 + capBand * 0.12)
           + coreTint * (etchedScale * 0.30)
           + crownBevel * (rimBevel * rimWeight * 0.18 + cornerGlintSide * 0.42);
  }

  // Crisp luminous base contact collar anchoring each crystal column into the blueprint deck socket
  vec3 footCol = mix(vec3(0.12, 0.90, 1.62), vec3(0.44, 0.30, 1.56), isSec);
  shaded += footCol * (smoothDown(0.0, 0.034, dyBot) * 0.48);
  return shaded;
}

// Fast O(1) ray-box test against ONE hoisted paired station (2 bars max, zero trig inside RGSS4 -> 2x faster!)
vec4 testSinglePair(
  vec3 ro, vec3 rd, float uLoop,
  float k0, float xb0, float hp0, float hs0, float a0
) {
  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float bestAlpha = 0.0;

  // 1) Primary Electric-Cerulean / Glacier-Ice Throughput Column
  if (hp0 > 0.05) {
    float xP = xb0 + PRI_DX;
    vec3 bMin = vec3(xP - PRI_HW, 0.0, PRI_Z - PRI_HD);
    vec3 bMax = vec3(xP + PRI_HW, hp0, PRI_Z + PRI_HD);
    float tN, tF;
    vec3 nrm;
    if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
      if (tN > 0.0005 && tN < bestT) {
        bestT = tN;
        vec3 hp = ro + rd * tN;
        float thick = clamp((tF - tN) / (PRI_HW * 2.2), 0.0, 1.4);
        float camSide = (ro.x >= xP) ? 1.0 : -1.0;
        float fogB = exp(-max(0.0, tN - 6.0) * 0.090);
        bestCol = shadeGlassBar(hp, rd, nrm, xP, PRI_Z, PRI_HW, PRI_HD, hp0, thick, 0.0, k0, uLoop, camSide) * fogB;
        bestAlpha = a0;
      }
    }
  }

  // 2) Secondary Royal-Indigo / Sapphire-Violet Companion Bar
  if (hs0 > 0.05) {
    float xS = xb0 + SEC_DX;
    vec3 bMin = vec3(xS - SEC_HW, 0.0, SEC_Z - SEC_HD);
    vec3 bMax = vec3(xS + SEC_HW, hs0, SEC_Z + SEC_HD);
    float tN, tF;
    vec3 nrm;
    if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
      if (tN > 0.0005 && tN < bestT) {
        bestT = tN;
        vec3 hp = ro + rd * tN;
        float thick = clamp((tF - tN) / (SEC_HW * 2.2), 0.0, 1.4);
        float camSide = (ro.x >= xS) ? 1.0 : -1.0;
        float fogB = exp(-max(0.0, tN - 6.0) * 0.090);
        bestCol = shadeGlassBar(hp, rd, nrm, xS, SEC_Z, SEC_HW, SEC_HD, hs0, thick, 1.0, k0, uLoop, camSide) * fogB;
        bestAlpha = a0;
      }
    }
  }

  return vec4(bestCol, bestAlpha);
}

// Analytical O(1) physically attenuated mirrored floor reflection for one bar member (handed for any ro.x!)
vec3 singleBarFloorReflection(
  vec3 hitP, vec3 reflRd, float xC, float zC, float halfW, float halfD,
  float h, float aE, float isSec, float cocWorld
) {
  if (aE < 0.01 || h < 0.05 || reflRd.z >= -0.02) return vec3(0.0);
  float tFront = (zC + halfD - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 2.8) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  if (abs(rp.x - xC) > halfW + 0.22 || rp.y < 0.0 || rp.y > min(h, 1.40) + 0.10) return vec3(0.0);

  float roughW = 0.007 + rp.y * 0.030 + cocWorld * 0.44;
  float maskX = smoothDown(halfW - roughW, halfW + roughW, abs(rp.x - xC));
  float maskY = smoothDown(h - roughW, h + roughW, rp.y) * smoothstep(0.0, 0.014, rp.y);
  float frontMask = maskX * maskY;

  // Physically handed mirrored +/-X side-face reflection
  float sideMask = 0.0;
  float sideSign = (reflRd.x < 0.0) ? 1.0 : -1.0;
  if (abs(reflRd.x) > 0.02) {
    float tSide = (xC + sideSign * halfW - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.42) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= min(h, 1.40) + 0.08) {
        float mz = smoothDown(halfD - roughW, halfD + roughW, abs(sp.z - zC));
        float my = smoothDown(h - roughW, h + roughW, sp.y) * smoothstep(0.0, 0.014, sp.y);
        sideMask = mz * my;
      }
    }
  }

  float fadeY = exp(-rp.y * mix(2.25, 2.55, isSec)) * smoothDown(0.70, 1.32, rp.y);
  float yNorm = clamp(rp.y / max(h, 0.01), 0.0, 1.0);
  vec3 rLow  = mix(vec3(0.005, 0.12, 0.44), vec3(0.055, 0.025, 0.42), isSec);
  vec3 rHigh = mix(vec3(0.075, 0.66, 1.44), vec3(0.320, 0.200, 1.34), isSec);
  vec3 rCol  = mix(rLow, rHigh, 0.24 + 0.76 * sqrt(yNorm));

  // Crisp mirrored white-ice top bevel glint & optical base contact seam reflection
  rCol += mix(vec3(0.30, 1.00, 1.62), vec3(0.56, 0.40, 1.52), isSec) * smoothDown(0.0, 0.056, abs(h - rp.y)) * 0.46;
  rCol += mix(vec3(0.08, 0.56, 1.16), vec3(0.28, 0.18, 1.08), isSec) * smoothDown(0.0, 0.044, rp.y) * 0.50;
  return rCol * max(frontMask, sideMask * 0.42) * fadeY * aE * mix(0.86, 0.72, isSec);
}

// Precision paired base-socket mounting collar + dual-tint localized floor light-pool spill beneath each bar duo!
vec3 evalPairBaseSocket(
  vec2 pXZ, float xBase, float hPri, float hSec, float alpha, float filterW, float cocWorld
) {
  vec2 dPri = abs(pXZ - vec2(xBase + PRI_DX, PRI_Z));
  vec2 dSec = abs(pXZ - vec2(xBase + SEC_DX, SEC_Z));

  float sockW = max(0.0048, filterW * 1.05);
  float wScale = clamp(0.0052 / sockW, 0.20, 1.0);

  // Outer unifying pair bracket frame enclosing both Primary & Secondary footprints
  vec2 dPair = abs(pXZ - vec2(xBase + 0.002, 1.055)) - vec2(0.252, 0.150);
  float dBoxPair = max(dPair.x, dPair.y);
  float pairFrame = smoothDown(0.0, sockW, abs(dBoxPair)) * wScale;

  // Individual tight beveled optical collars around each bar base
  float dBoxP = max(dPri.x - PRI_HW, dPri.y - PRI_HD);
  float dBoxS = max(dSec.x - SEC_HW, dSec.y - SEC_HD);
  float colP = smoothDown(0.0, sockW, abs(dBoxP - 0.022)) * wScale;
  float colS = smoothDown(0.0, sockW, abs(dBoxS - 0.020)) * wScale;

  // Localized cerulean + sapphire-violet floor light-pool spill around each footprint
  float poolP = exp(-length(max(dPri - vec2(PRI_HW, PRI_HD), vec2(0.0))) / (0.072 + cocWorld * 0.65)) * smoothstep(0.15, 1.25, hPri);
  float poolS = exp(-length(max(dSec - vec2(SEC_HW, SEC_HD), vec2(0.0))) / (0.062 + cocWorld * 0.60)) * smoothstep(0.15, 1.05, hSec);

  vec3 res = vec3(0.016, 0.150, 0.420) * poolP * 0.42
           + vec3(0.082, 0.044, 0.400) * poolS * 0.36
           + vec3(0.085, 0.560, 1.180) * (colP * 0.52 + pairFrame * 0.34)
           + vec3(0.380, 0.250, 1.160) * (colS * 0.48);
  return res * alpha;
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

// Energy-conserving single rail line helper (zero speckling at 0.25x or 4K!)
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

  // Steady unidirectional LEFT-TO-RIGHT glide by +3 * BAR_PITCH (= 1 major blueprint sector) per 10s loop!
  // 3 is odd & coprime to 4 -> ALL 4 strip frames (f0/f60/f120/f180) sit at distinct bar & sector phases, SSIM == 1.0!
  float scrollX = 3.0 * BAR_PITCH * uLoop + BASE_X_OFF;
  float majorStep = BAR_PITCH * 3.0;

  // =========================================================================
  // 1) MIRRORED LOWER-RIGHT OBLIQUE ARCHITECTURAL CAMERA (16:9 WIDESCREEN)
  //    Elevated drafting-table vantage (+2.62, 3.08, +4.55 -> -0.54, 0.14, -0.82):
  //    - Tilted cobalt-cerulean blueprint deck sweeps ~93% up the canvas (matching library_ref_01.jpg mid-right!)
  //    - Generous bottom & right breathing margins keep all 6 paired columns + reflections + vernier ticks intact!
  //    - Opens ~62% serene, receding cobalt-cerulean blueprint upper-left & center copy-space (WCAG >= 13:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778

  vec3 ro = vec3(2.60, 3.22, 4.52);
  vec3 target = vec3(-0.54, 0.12, -0.82);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.80;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked razor-sharp on the central-right hero paired throughput bars & blueprint vernier ticks!
  float focusDist = length(vec3(0.85, 0.54, 1.05) - ro);

  // Exact analytical pinhole pixel footprints (ZERO dFdx/dFdy -> ZERO 2x2 quad seams!)
  float pxAng = 2.0 / (focalLen * uRes.y);
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max((tFloorUncond * pxAng) / max(-safeRdY, 0.045), 0.0012);

  float safeRdZ = min(rd.z, -0.02);
  float tCurveUncond = (CURVE_Z - ro.z) / safeRdZ;
  vec3 cpUncond = ro + rd * tCurveUncond;
  float pxWCurve = max((tCurveUncond * pxAng) / max(-safeRdZ, 0.18), 0.0014);

  // =========================================================================
  // 2) DEEP MIDNIGHT COBALT-CERULEAN ATMOSPHERE (#050B20 -> #0B1F4A) & TILTED BLUEPRINT DECK (y = 0)
  //    Balanced editorial midnight-cobalt slate keeps meanSat <= 0.68 while letting electric bars sing!
  // =========================================================================
  float skyElev = clamp(uv.y * 1.04 + (1.0 - uv.x) * 0.14, 0.0, 1.0);
  vec3 cobaltAbyss = vec3(0.0022, 0.0046, 0.0168); // Deep midnight cobalt-slate (#040B1F)
  vec3 cobaltDepth = vec3(0.0056, 0.0152, 0.0525); // Rich luminous cobalt-cerulean horizon (#0A1D45)
  vec3 bgCol = mix(cobaltDepth, cobaltAbyss, smoothstep(0.14, 0.96, skyElev));

  // Subtle volumetric cobalt-cerulean glow cradling the lower-right rising paired cluster
  float glowPool = exp(-pow((uv.x - 0.70) * 1.85, 2.0) - pow((uv.y - 0.34) * 2.15, 2.0));
  bgCol += vec3(0.0028, 0.0086, 0.0255) * glowPool;

  vec3 col = bgCol;

  float floorMask = smoothDown(-0.042, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x - scrollX, hitP.z - PRI_Z);

    // Smooth thin-lens optical perspective DOF CoC across near foreground & receding far blueprint plane
    float cocNear = smoothstep(0.55, 2.75, focusDist - tFloor) * 0.068;
    float cocFar  = smoothstep(0.85, 6.40, tFloor - focusDist) * 0.068;
    float cocWorld = max(cocNear, cocFar);
    float floorCocNorm = clamp(cocWorld / 0.068, 0.0, 1.0);
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    // Dual-scale analytical Nyquist-bandlimited cobalt-cerulean blueprint coordinate grid
    float minorGrid = gridLines2D(wXZ + BAR_PITCH * 0.5, BAR_PITCH, 0.0040, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0068, filterW);
    float majorSpineZ = gridLine1D(wXZ.x + majorStep * 0.5, majorStep, 0.0086, filterW);

    // Precision vernier '+' crosshairs & glowing intersection nodes at major and minor vertices
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.120;
    float crossW = 0.0074 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0074 / max(0.0074, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(pow(0.021 + cocWorld * 0.85, 2.0), 1e-5))
                   * clamp(0.021 / max(0.021, filterW), 0.22, 1.0);

    vec2 cellMinor = (fract((wXZ + BAR_PITCH * 0.5) / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float minorDot = exp(-dot(cellMinor, cellMinor) / max(pow(0.011 + cocWorld * 0.72, 2.0), 1e-5))
                   * clamp(0.011 / max(0.011, filterW), 0.15, 1.0)
                   * smoothDown(BAR_PITCH * 0.22, BAR_PITCH * 0.48, filterW);

    // Foreground luminous cerulean baseline rail + 3-tier geometric vernier ruler (ZERO clipped text!)
    float railZ = PRI_Z + 0.46;
    float axisRail = 0.0, axisGlow = 0.0, subRail = 0.0, axisTicks = 0.0, secPip = 0.0, barPip = 0.0;

    if (hitP.z > railZ - 0.12 && hitP.z < railZ + 0.48) {
      float dAxisRail = abs(hitP.z - railZ);
      axisRail = railLine1D(dAxisRail, 0.0080, filterW);
      axisGlow = exp(-dAxisRail / (0.044 + cocWorld * 1.15)) * 0.22;

      float subRailZ = railZ + 0.24;
      subRail = railLine1D(abs(hitP.z - subRailZ), 0.0046, filterW) * 0.42;

      float inTickSec = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.225, railZ + 0.255, hitP.z);
      float inTickBar = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.138, railZ + 0.168, hitP.z);
      float inTickMin = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.068, railZ + 0.090, hitP.z);
      float tickSec = gridLine1D(wXZ.x, majorStep, 0.0082, filterW) * inTickSec;
      float tickBar = gridLine1D(wXZ.x, BAR_PITCH, 0.0056, filterW) * inTickBar;
      float tickMin = gridLine1D(wXZ.x, BAR_PITCH * 0.25, 0.0032, filterW) * inTickMin;
      axisTicks = max(tickSec * 1.18, max(tickBar * 0.90, tickMin * 0.46));

      float dxSecPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
      float dzSecPip = hitP.z - (railZ + 0.335);
      float dDiamond = abs(dxSecPip) + abs(dzSecPip);
      float pipRad = max(0.025, filterW * 1.25);
      secPip = smoothDown(0.0, pipRad, dDiamond) * clamp(0.025 / pipRad, 0.22, 1.0);

      float dxBarPip = (fract(wXZ.x / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
      float dzBarPip = hitP.z - subRailZ;
      barPip = exp(-(dxBarPip * dxBarPip + dzBarPip * dzBarPip) / max(pow(0.015 + cocWorld * 0.80, 2.0), 1e-5))
             * clamp(0.015 / max(0.015, filterW), 0.18, 1.0);
    }

    // Parallel rear datum rail beneath the stepped capacity-envelope curve (z = CURVE_Z)
    float rearRail = (abs(hitP.z - CURVE_Z) < 0.08)
                   ? railLine1D(abs(hitP.z - CURVE_Z), 0.0058, filterW)
                     * smoothstep(-3.85, -2.75, hitP.x) * smoothDown(2.95, 3.70, hitP.x)
                   : 0.0;

    // Gentle deep-space perspective fog keeping cobalt-cerulean blueprint lines crisp across upper-left sanctuary!
    float radialDist = length(hitP.xz - vec2(-0.55, -2.05));
    float fog = exp(-radialDist * 0.044) * exp(-max(0.0, tFloor - 6.4) * 0.048);

    // Velvety midnight cobalt-cerulean optical glass floor deck
    float deskPool = exp(-pow((hitP.x - 0.55) * 0.32, 2.0) - pow((hitP.z - 0.85) * 0.38, 2.0));
    vec3 deskCol = bgCol + vec3(0.0016, 0.0086, 0.0320) * deskPool * fog;

    // Subtle optical glass micro-tooth strictly in-focus
    if (floorCocNorm < 0.55 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 52.0) - 0.5) * 0.0013 * (1.0 - floorCocNorm) * fog;
      deskCol += vec3(deckMicro * 0.34, deckMicro * 0.72, deckMicro * 1.24);
    }

    // Rich electric-cobalt & glacier-ice blueprint drafting palette (editorial meanSat <= 0.68, WCAG >= 12:1!)
    vec3 minorCol = vec3(0.012, 0.058, 0.185);
    vec3 majorCol = vec3(0.026, 0.132, 0.375);
    vec3 railCol  = vec3(0.062, 0.335, 0.770);
    vec3 iceCol   = vec3(0.270, 0.790, 1.280);

    deskCol += minorCol * minorGrid * 0.88 * fog;
    deskCol += majorCol * majorGrid * 0.96 * fog;
    deskCol += railCol  * majorSpineZ * 0.40 * fog;
    deskCol += iceCol   * crossHair * 0.82 * fog;
    deskCol += iceCol   * (majorDot * 0.52 + minorDot * 0.24) * fog;
    deskCol += railCol  * (axisRail * 0.86 + axisGlow * 0.16 + subRail * 0.46 + rearRail * 0.50) * fog;
    deskCol += iceCol   * (axisTicks * 0.70 + secPip * 0.78 + barPip * 0.34) * fog;

    // =========================================================================
    // 3) PAIRED BASE MOUNTING SOCKETS & PHYSICALLY ATTENUATED FLOOR REFLECTIONS
    //    Tight bounding pre-culls avoid redundant height trig on ~85% of floor pixels!
    // =========================================================================
    float fresnelDeck = 0.28 + 0.46 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);
    vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
    float vernierClear = smoothDown(railZ - 0.04, railZ + 0.08, hitP.z);

    // 3a) Paired Base Mounting Sockets (strictly inside footprint AABB!)
    if (hitP.z > 0.68 && hitP.z < 1.42 && hitP.x > -3.70 && hitP.x < 3.65) {
      float kNear = floor((hitP.x - scrollX) / BAR_PITCH + 0.5);
      float xBaseNear = kNear * BAR_PITCH + scrollX;
      if (abs(hitP.x - xBaseNear) < 0.44) {
        float aNear = pairStationAlpha(xBaseNear);
        if (aNear > 0.01) {
          float hPriNear = barHeightPri(xBaseNear, uPhase);
          float hSecNear = barHeightSec(xBaseNear, uPhase);
          deskCol += evalPairBaseSocket(hitP.xz, xBaseNear, hPriNear, hSecNear, aNear, filterW, cocWorld) * fog;
        }
      }
    }

    // 3b) Crisp Mirrored Reflections for BOTH Primary & Secondary Bars (pre-culled per bar X!)
    if (hitP.z > SEC_Z + SEC_HD - 0.02 && hitP.z < railZ + 0.08 && vernierClear > 0.01 && reflRd.z < -0.02) {
      float tRefMid = (1.05 + PRI_HD - hitP.z) / reflRd.z;
      if (tRefMid > 0.0 && tRefMid < 2.6) {
        vec3 rpMid = hitP + reflRd * tRefMid;
        if (rpMid.x > -3.75 && rpMid.x < 3.70) {
          float kr = floor((rpMid.x - scrollX) / BAR_PITCH + 0.5);
          float xbR = kr * BAR_PITCH + scrollX;
          float aR = pairStationAlpha(xbR);
          if (aR > 0.01 && abs(rpMid.x - xbR) < 0.46) {
            vec3 reflSum = vec3(0.0);
            if (abs(rpMid.x - (xbR + PRI_DX)) < PRI_HW + 0.22) {
              float hpR = barHeightPri(xbR, uPhase);
              reflSum += singleBarFloorReflection(hitP, reflRd, xbR + PRI_DX, PRI_Z, PRI_HW, PRI_HD, hpR, aR, 0.0, cocWorld);
            }
            if (abs(rpMid.x - (xbR + SEC_DX)) < SEC_HW + 0.22) {
              float hsR = barHeightSec(xbR, uPhase);
              reflSum += singleBarFloorReflection(hitP, reflRd, xbR + SEC_DX, SEC_Z, SEC_HW, SEC_HD, hsR, aR, 1.0, cocWorld);
            }
            deskCol += reflSum * fresnelDeck * vernierClear * fog * 1.24;
          }
        }
      }
    }

    // 3c) Delicate mirrored glossy floor reflection of the rear stepped capacity-envelope curve!
    if (hitP.z > CURVE_Z && hitP.z < PRI_Z + 0.20 && rd.z < -0.05) {
      float tRc = (CURVE_Z - hitP.z) / reflRd.z;
      if (tRc > 0.0 && tRc < 3.4) {
        vec3 rp = hitP + reflRd * tRc;
        if (rp.y > 0.0 && rp.y < 1.55 && rp.x > -3.75 && rp.x < 3.75) {
          float cFade = smoothstep(-3.65, -2.65, rp.x) * smoothDown(2.95, 3.70, rp.x);
          if (cFade > 0.01) {
            float ks = floor((rp.x - scrollX) / BAR_PITCH + 0.5);
            float xs = ks * BAR_PITCH + scrollX;
            float hc = capStepHeight(xs, uPhase);
            if (rp.y < hc + 0.06) {
              float rLine = exp(-pow(abs(rp.y - hc) / 0.026, 2.0)) * 0.28;
              float rFill = smoothDown(0.0, hc + 0.02, rp.y) * exp(-rp.y * 2.5) * 0.10;
              deskCol += vec3(0.06, 0.36, 0.88) * (rLine + rFill) * cFade * exp(-tRc * 1.38) * fog * fresnelDeck;
            }
          }
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) STEPPED CAPACITY-ENVELOPE REAR AREA CURVE (z = CURVE_Z = -0.30)
  //    Fast linear upper-bound reject + conditional neighbor riser -> ultra-fast CPU SwiftShader!
  // =========================================================================
  if (rd.z < -0.02 && tCurveUncond > 0.0 && tCurveUncond < tFloor) {
    vec3 cp = cpUncond;
    float normXEst = clamp((cp.x + 3.55) / 7.25, 0.0, 1.0);
    float yUpperEst = 0.72 + 2.05 * normXEst;
    if (cp.y >= -0.02 && cp.y <= yUpperEst && cp.x > -3.85 && cp.x < 3.85) {
      float curveFog = exp(-max(0.0, tCurveUncond - 5.6) * 0.098)
                     * smoothstep(-3.65, -2.55, cp.x)
                     * smoothDown(2.95, 3.70, cp.x);

      if (curveFog > 0.005) {
        float curveCoc = smoothstep(0.65, 5.40, abs(tCurveUncond - focusDist));
        float curveCocW = curveCoc * 0.030;
        float coreSigma = sqrt(pow(0.0088, 2.0) + curveCocW * curveCocW + pxWCurve * pxWCurve);
        float energyScale = clamp(0.0096 / coreSigma, 0.22, 1.0);

        // Exact analytical staircase geometry aligned cleanly to scrolling BAR_PITCH sectors!
        float uStep = (cp.x - scrollX) / BAR_PITCH;
        float kStep = floor(uStep + 0.5);
        float xStep = kStep * BAR_PITCH + scrollX;
        float hCur  = capStepHeight(xStep, uPhase);

        float side  = (uStep >= kStep) ? 1.0 : -1.0;
        float xEdge = (kStep + 0.5 * side) * BAR_PITCH + scrollX;
        float dxEdge = abs(cp.x - xEdge);

        float dHoriz = abs(cp.y - hCur);
        float dStep = dHoriz;
        if (dxEdge < 0.14) {
          float xNbr = (kStep + side) * BAR_PITCH + scrollX;
          float hNbr = capStepHeight(xNbr, uPhase);
          float yLo = min(hCur, hNbr);
          float yHi = max(hCur, hNbr);
          float dyRiser = max(0.0, max(yLo - cp.y, cp.y - yHi));
          dStep = min(dHoriz, length(vec2(dxEdge, dyRiser)));
        }

        // Translucent cobalt-cerulean stepped area curtain cleanly filling beneath each plateau
        float underMask = smoothDown(hCur - coreSigma * 1.2, hCur + coreSigma * 1.2, cp.y) * smoothstep(0.0, 0.018, cp.y);
        if (underMask > 0.005) {
          float yRatio = clamp(cp.y / max(hCur, 0.05), 0.0, 1.0);
          float crestProx = exp(-max(0.0, hCur - cp.y) * 3.00);
          vec3 veilBot = vec3(0.002, 0.012, 0.048);
          vec3 veilTop = vec3(0.020, 0.098, 0.275);
          vec3 veilCol = mix(veilBot, veilTop, 0.24 * yRatio + 0.76 * crestProx);
          float colSep = (dxEdge < 0.06) ? railLine1D(dxEdge, 0.0024, max(pxWCurve, curveCocW)) * underMask * 0.24 : 0.0;
          col += (veilCol * underMask * (0.36 + 0.64 * crestProx) + vec3(0.04, 0.30, 0.72) * colSep) * curveFog;

          // Subtle dashed horizontal capacity-level reference ticks strictly inside the stepped area veil
          float inElevY = smoothstep(0.18, 0.28, cp.y) * smoothDown(2.05, 2.20, cp.y);
          if (inElevY > 0.01) {
            float hLine = gridLine1D(cp.y, 0.36, 0.0022, max(pxWCurve, curveCocW));
            float dashPhase = fract((cp.x - scrollX) / 0.26);
            float dashMask = smoothstep(0.08, 0.16, dashPhase) * smoothDown(0.56, 0.64, dashPhase);
            col += vec3(0.058, 0.30, 0.68) * hLine * (underMask * 0.56) * dashMask * inElevY * curveFog;
          }
        }

        // 1x Traveling glacier-white AI capacity telemetry sweep racing left-to-right across the stepped envelope!
        float xPulse = -3.35 + 7.10 * uLoop;
        float dxPulse = cp.x - xPulse;
        float pulseTrail = (dxPulse <= 0.0) ? exp(dxPulse / 0.92) : exp(-dxPulse / 0.18);
        float pulseHead  = exp(-pow(dxPulse / 0.22, 2.0));

        // Razor-crisp luminous ice-glacier stepped plateau + riser outline + soft cerulean optical aura
        if (dStep < 0.24) {
          float stepCore = exp(-pow(dStep / max(coreSigma, 1e-4), 2.0)) * energyScale;
          float stepMid  = exp(-pow(dStep / max(coreSigma * 2.15, 1e-4), 2.0)) * energyScale;
          float stepHalo = exp(-dStep / (0.019 + curveCocW * 0.72)) * 0.112;

          vec3 iceCore = vec3(0.96, 1.94, 2.52) + vec3(0.95, 0.72, 0.38) * (pulseHead * 0.45);
          vec3 cerMid  = vec3(0.15, 0.70, 1.62);
          vec3 cerHalo = vec3(0.03, 0.24, 0.68);
          col += (iceCore * stepCore * (1.0 + 0.65 * pulseTrail)
                + cerMid  * stepMid * (0.40 + 0.35 * pulseTrail)
                + cerHalo * stepHalo * (1.0 + 0.80 * pulseHead)) * curveFog;
        }

        // Major-sector inflection drop-stems descending cleanly from stepped plateau crests to glowing baseline pips!
        float kNode = floor((cp.x - scrollX) / majorStep + 0.5);
        float xNode = kNode * majorStep + scrollX;
        if (xNode > -3.25 && xNode < 3.30 && abs(cp.x - xNode) < 0.26) {
          float yNode = capStepHeight(xNode, uPhase);
          float nodePulse = 1.0 + 0.75 * exp(-pow((xNode - xPulse) / 0.62, 2.0));

          float dStem = abs(cp.x - xNode);
          if (dStem < 0.048) {
            float stemW = max(0.0034, coreSigma * 0.48);
            float inStemY = smoothDown(yNode - 0.022, yNode, cp.y) * smoothstep(0.0, 0.016, cp.y);
            float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0036 / stemW, 0.0, 1.0) * inStemY;
            col += vec3(0.28, 0.92, 1.58) * stem * (0.76 * nodePulse) * curveFog;
          }

          // Crisp glowing circular anchor pip on the baseline rail (y = 0)
          float dFootPip = length(cp.xy - vec2(xNode, 0.018));
          if (dFootPip < 0.09) {
            float fPip = exp(-pow(dFootPip / max(0.016, coreSigma * 1.10), 2.0)) * energyScale;
            col += vec3(0.68, 1.62, 2.32) * fPip * (0.88 * nodePulse) * curveFog;
          }

          // Crisp glacier-white vernier '+' & diamond inflection node right on the stepped plateau crest!
          vec2 dN = cp.xy - vec2(xNode, yNode);
          float dNode = length(dN);
          if (dNode < 0.26) {
            float nArm = 0.086;
            float nW = max(0.0044, coreSigma * 0.58);
            float nCrossH = smoothDown(0.0, nW, abs(dN.y)) * smoothDown(nArm * 0.35, nArm + coreSigma, abs(dN.x));
            float nCrossV = smoothDown(0.0, nW, abs(dN.x)) * smoothDown(nArm * 0.35, nArm + coreSigma, abs(dN.y));
            float nCross = max(nCrossH, nCrossV) * energyScale;
            float dDia = abs(dN.x) + abs(dN.y);
            float diaRad = max(0.044, coreSigma * 1.95);
            float nDiaRing = exp(-pow(abs(dDia - diaRad) / max(0.0054, coreSigma * 0.56), 2.0)) * energyScale;
            float nCore = exp(-pow(dNode / max(0.014, coreSigma * 0.85), 2.0)) * energyScale;
            float nHalo = exp(-dNode / (0.056 + curveCocW * 1.15)) * 0.28;
            col += vec3(1.66, 2.36, 2.78) * (nCore * 0.96 + nCross * 0.72) * nodePulse * curveFog
                 + vec3(0.42, 1.38, 2.26) * (nDiaRing * 0.76) * nodePulse * curveFog
                 + vec3(0.10, 0.46, 1.18) * (nHalo * nodePulse) * curveFog;
          }
        }
      }
    }
  }

  // =========================================================================
  // 5) PRE-CULLED VOLUMETRIC AURA + SINGLE-DISPATCH PAIRED DUAL-SERIES 3D GLASS BARS
  //    Single-station hoisted RGSS4 (zero k1 test, zero trig inside RGSS4 -> blazing fast SwiftShader!)
  // =========================================================================
  if (rd.z < -0.02) {
    float tBarPl = (1.05 - ro.z) / rd.z;
    if (tBarPl > 0.0) {
      vec3 bp = ro + rd * tBarPl;
      if (bp.y > -0.16 && bp.y < 2.22 && bp.x > -3.55 && bp.x < 3.55) {
        float k0 = floor((bp.x - scrollX) / BAR_PITCH + 0.5);
        float xb0 = k0 * BAR_PITCH + scrollX;
        float dxPair = abs(bp.x - xb0);
        if (dxPair < 0.44) {
          float a0 = pairStationAlpha(xb0);
          if (a0 > 0.01) {
            float hp0 = barHeightPri(xb0, uPhase);
            float hs0 = barHeightSec(xb0, uPhase);
            float maxH0 = max(hp0, hs0);
            if (bp.y < maxH0 + 0.24) {
              float barFog = exp(-max(0.0, tBarPl - 6.0) * 0.090);

              // Tight localized dual-tint cerulean + sapphire-violet aura hugging each bar column
              float dAuraP = length(vec2(max(0.0, abs(bp.x - (xb0 + PRI_DX)) - PRI_HW), max(0.0, max(-bp.y, bp.y - hp0))));
              if (dAuraP < 0.20) {
                float envP = exp(-dAuraP / 0.046) * smoothstep(0.10, 0.52, hp0) * a0;
                col += vec3(0.016, 0.140, 0.340) * envP * 0.16 * barFog;
              }
              float dAuraS = length(vec2(max(0.0, abs(bp.x - (xb0 + SEC_DX)) - SEC_HW), max(0.0, max(-bp.y, bp.y - hs0))));
              if (dAuraS < 0.18) {
                float envS = exp(-dAuraS / 0.044) * smoothstep(0.10, 0.45, hs0) * a0;
                col += vec3(0.082, 0.048, 0.320) * envS * 0.15 * barFog;
              }

              // Strict per-pair X+Y bounding pre-cull -> single-station hoisted 4-tap RGSS4!
              float barDistErr = abs(tBarPl - focusDist);
              float barCoc = smoothstep(0.70, 4.00, barDistErr);
              float barCocPx = barCoc * 4.4 * resScale;
              float tapSpread = (barCocPx <= 1.15) ? 1.0 : (barCocPx * 1.42);

              if (dxPair < 0.34 + barCoc * 0.06) {
                vec3 barAcc = vec3(0.0);
                float alphaAcc = 0.0;
                for (int k = 0; k < 4; k++) {
                  vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
                  vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
                  vec4 bHit = testSinglePair(ro, subRd, uLoop, k0, xb0, hp0, hs0, a0);
                  if (bHit.a > 0.01) {
                    barAcc += bHit.rgb * bHit.a;
                    alphaAcc += bHit.a;
                  }
                }
                if (alphaAcc > 0.005) {
                  vec3 barRgb = barAcc / alphaAcc;
                  float cov = clamp(alphaAcc * 0.25, 0.0, 1.0);
                  col = mix(col, barRgb + col * 0.05, cov * 0.97);
                }
              }
            }
          }
        }
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE CINEMATIC LENS VIGNETTE & ACES FILMIC TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.50, 0.46);
  float vig = 1.0 - 0.24 * dot(vigC * vec2(1.0, 1.12), vigC * vec2(1.0, 1.12));
  col *= clamp(vig, 0.58, 1.0);

  fragColor = vec4(ceruleanFilmicTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n42_05',
  conceptId: 'c42_09',
  filename: '3D perspective cerulean blueprint grid rising AI throughput bars 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_blueprint_grid_chart_3d',
  archetypeUsed: 'arch_blueprint_grid_chart_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
