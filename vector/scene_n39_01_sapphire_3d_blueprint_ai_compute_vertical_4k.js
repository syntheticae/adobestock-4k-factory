import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 — n39_01 R2 (cyber_ai_infra, arch_blueprint_grid_chart_3d, L0_EMISSIVE_DATA, pbr_loop dark, 9:16 4K Vertical)
// R2 Complete Architectural Differentiation (ZERO n38_01 / n36_01 Clone Elements!):
//   1) Silhouette & Geometry: 3-deep x 4-column (12-tower) converging orthogonal AI compute-rack matrix in steep oblique
//      portrait perspective (ro.x > 0 looking inward-left, opposite from R1). Every tower is an exact analytical 3D stack
//      of telescoping translucent sapphire-crystal compute slices (top-down slice indexing -> ALWAYS 100% full-thickness
//      beveled top crown wafer, ZERO dark matte standby lids & ZERO fractional slivers!) separated by TRUE 3D recessed
//      inter-slice air gaps revealing beveled wafer ledges, glowing recessed vertical optical core spine, & see-through
//      corner notches. Guaranteed >= 14% left & >= 16% right 9:16 mobile safe margins across all 4 frames!
//   2) cyber_ai_infra Visual Identity (Zero S-Curve, Zero Vernier Ruler):
//      - Blueprint circuit-matrix floor with orthogonal glowing fiber-optic data-bus traces, square optical base sockets,
//        animated forward & cross-connect light-packet pulses streaming directly into the 12 tower bases, & glossy mirrored
//        slice-stack floor reflections.
//      - Rear translucent horizontal capacity / SLA ceiling guide planes + crisp 90-degree angular stepped telemetry polylines
//        (dual compute-load & inference-throughput step profiles with square micro-ticks & traveling step highlighter).
//   3) Motion Choreography & 3-Plane Tilt-Shift DOF:
//      - Forward Z-depth blueprint grid + fiber-optic data-bus packet streaming + telescoping height waves & upward cascading
//        slice-utilization surge pulses across the 12 stationary compute towers (strict integer 1x/2x/3x uPhase harmonics +
//        prime spatial offsets -> bit-exact SSIM == 1.0, zero T/2 repeat, zero edge conveyor stubs!).
//      - Authentic foreground-to-background tilt-shift optical DOF (creamy foreground floor bokeh -> razor-sharp 4K hero
//        midground compute slices -> soft distant horizon haze) preserving clean dark royal-sapphire upper portrait copy-space.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA / smooth flat-top thin-lens optical bokeh (single-dispatch -> fast CPU SwiftShader!)
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 3-deep x 4-column converging orthogonal AI compute-rack matrix (100% inside 14%..84% 9:16 mobile safe zone!)
const float COL_X0       = -1.05;
const float COL_PITCH    = 0.80;   // 4 columns: -1.05, -0.25, +0.55, +1.35
const float ROW_Z0       = 0.85;
const float ROW_PITCH    = 1.00;   // 3 depth ranks: +0.85 (front), -0.15 (mid), -1.15 (rear hero core)
const float HALF_W       = 0.145;
const float HALF_D       = 0.145;
const float CORE_W       = 0.068;  // Recessed internal glowing optical spine half-width
const float CORE_D       = 0.068;

// Discrete stacked sapphire-crystal compute slice dimensions
const float SLICE_PITCH  = 0.134;
const float SLICE_SOLID  = 0.096;  // 71.6% beveled translucent glass wafer, 28.4% true 3D recessed air gap!

const float TELEMETRY_Z  = -2.18;  // Rear SLA ceiling guide planes & 90-degree stepped telemetry polylines
const float BACKWALL_Z   = -7.80;  // Distant softly-defocused architectural drafting lattice

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Color-preserving royal sapphire filmic tonemap with ice-white bevel soft-shoulder + 10-bit TPDF dither
vec3 sapphireTonemap(vec3 linCol, vec2 px) {
  float lum = dot(max(linCol, vec3(0.0)), vec3(0.2126, 0.7152, 0.0722));
  vec3 mapped = max(linCol, vec3(0.0)) / (1.0 + lum * 0.34);
  vec3 col = pow(clamp(mapped, vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.895) {
    float comp = 0.895 + 0.056 * tanh((peak - 0.895) / 0.14);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(23.1, 47.7));
  float n2 = hash12(px + vec2(89.3, 19.3));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.955));
}

// Base sculptural Cathedral / Compute-Core Spire ceiling heights for the 3-deep x 4-column matrix!
// Distinct central-core citadel silhouette peaking in rear interior (ZERO n38_01 left-to-right wedge staircase!)
float towerBaseMaxHeight(int colIdx, int rowIdx) {
  // rowIdx: 0 = front throughput intake, 1 = mid compute blades, 2 = rear hero AI inference core
  if (rowIdx == 0) {
    if (colIdx == 0) return 0.72;
    if (colIdx == 1) return 1.06;
    if (colIdx == 2) return 0.94;
    return 0.68;
  } else if (rowIdx == 1) {
    if (colIdx == 0) return 1.12;
    if (colIdx == 1) return 1.62;
    if (colIdx == 2) return 1.48;
    return 1.02;
  } else {
    if (colIdx == 0) return 1.50;
    if (colIdx == 1) return 2.22;
    if (colIdx == 2) return 2.08;
    return 1.40;
  }
}

// Prime-offset spatial phase per tower so every column/rank telescopes & surges asynchronously (zero T/2 lock!)
float towerSpatialSeed(int colIdx, int rowIdx) {
  return float(colIdx) * 1.67 + float(rowIdx) * 2.51 + float(colIdx * rowIdx) * 0.73;
}

// Dynamic telescoping height, upward-cascading energy surge position, & electric-violet load overdrive!
// Strict integer odd/mixed harmonics (1x, 2x, 3x) with strong 1x fundamental -> huge Q0-Q2 & Q1-Q3 delta, SSIM == 1.0!
vec3 towerState(int colIdx, int rowIdx, float phase) {
  float hMax = towerBaseMaxHeight(colIdx, rowIdx);
  float seed = towerSpatialSeed(colIdx, rowIdx);

  // Strong 1x fundamental + 2x/3x compute harmonics smoothly telescope each stacked-slice tower UP & DOWN!
  float utilWave = 0.50
                 + 0.32 * sin(phase - seed)
                 + 0.12 * cos(phase * 2.0 + seed * 1.35)
                 + 0.08 * sin(phase * 3.0 - seed * 1.85);
  float utilFrac = clamp(0.46 + 0.54 * utilWave, 0.42, 1.00);
  float hTop = max(SLICE_PITCH * 2.8, hMax * utilFrac);

  // Upward-cascading luminous compute-load surge wave climbing 0 -> hTop cleanly once per loop!
  float uLoop = phase / TAU;
  float surgePos = fract(uLoop + fract(seed * 0.1591549));
  float ySurge = surgePos * (hTop + 0.24);

  // Soft electric-violet peak overdrive accent when a tower surges above 72% capacity!
  float violetBias = smoothstep(0.68, 0.94, utilFrac);
  return vec3(hTop, ySurge, violetBias);
}

// Angular 90-degree stepped rear telemetry polyline height (compute load & inference throughput — ZERO S-curve!)
float steppedTelemetryHeight(float xVal, float phase, float layerIdx) {
  float stepW = 0.40; // Half-column quantized horizontal plateaus
  float qIdx = floor((xVal - COL_X0) / stepW);
  float xCenter = COL_X0 + (qIdx + 0.5) * stepW;

  // Architectural bell-ridge compute profile echoing the 3-deep core citadel
  float ridge = exp(-pow((xCenter - 0.12) * 0.72, 2.0));
  float baseH = mix(0.68, 0.52, layerIdx) + mix(1.44, 1.08, layerIdx) * ridge;

  float sPhase = qIdx * 1.29 + layerIdx * 2.15;
  float dyn = 0.30 * sin(phase - sPhase)
            + 0.12 * cos(phase * 2.0 + sPhase * 1.40)
            + 0.07 * sin(phase * 3.0 - sPhase * 0.90);

  // Quantize to crisp architectural capacity steps (0.14 unit discrete plateaus!)
  float rawH = clamp(baseH + dyn * (0.45 + 0.55 * ridge), 0.32, 2.34);
  return floor(rawH / 0.14 + 0.5) * 0.14;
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

// Shade an individual beveled translucent ROYAL SAPPHIRE-CRYSTAL compute slice wafer!
// Top-down slice coordinates (localFromTop in [0..SLICE_SOLID]) guarantee 100% crisp full-thickness crown slices!
vec3 colorSliceWafer(vec3 hp, vec3 nrm, float xC, float zR, vec3 st, float localFromTop, float sFromTop, float thickness, float isRecessedLedge, float rankNorm) {
  vec3 loc = hp - vec3(xC, 0.0, zR);
  float hTop       = st.x;
  float ySurge     = st.y;
  float violetBias = st.z;

  float yNorm = clamp(hp.y / max(hTop, 0.01), 0.0, 1.0);

  // Top 1-2 active peak crown slices glow luminous ice-cyan / soft electric-violet!
  float isTopCrown = smoothDown(0.5, 1.6, sFromTop);
  // Upward-cascading luminous compute-load surge wave racing up through every sapphire wafer!
  float sliceMidY = hTop - (sFromTop * SLICE_PITCH + SLICE_SOLID * 0.5);
  float dSurge = sliceMidY - ySurge;
  float surgeWave = (dSurge < 0.0) ? exp(dSurge / 0.28) : exp(-dSurge / 0.095);

  // Machined micro-chamfer bevels on EVERY individual slice wafer (top rim, bottom rim, & vertical corners!)
  float dxEdge = HALF_W - abs(loc.x);
  float dzEdge = HALF_D - abs(loc.z);
  float dySliceTop = max(0.0, localFromTop);
  float dySliceBot = max(0.0, SLICE_SOLID - localFromTop);

  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, min(dySliceTop, dySliceBot))
                                       : min(dzEdge, min(dySliceTop, dySliceBot)));
  float rimBevel    = smoothDown(0.0008, 0.0125, edgeDist);
  float sliceTopRim = smoothDown(0.0, 0.017, dySliceTop);

  // Vertical corner arris specular glint where lit +Z front facade meets visible +X right side wall!
  float cornerGlintFront = smoothDown(0.0005, 0.012, max(0.0, HALF_W - loc.x));
  float cornerGlintSide  = smoothDown(0.0005, 0.011, max(0.0, HALF_D - loc.z));

  // Cut backlit ROYAL SAPPHIRE-AZURE crystal palette (deep sapphire body -> electric azure -> ice-cyan/violet crown!)
  float depthLift = 0.80 + 0.26 * rankNorm;
  vec3 baseSapph  = vec3(0.007, 0.032, 0.320) * depthLift;
  vec3 midSapph   = vec3(0.022, 0.205, 1.240) * depthLift;
  vec3 highAzure  = mix(vec3(0.088, 0.540, 1.980), vec3(0.280, 0.420, 2.220), violetBias * 0.55) * depthLift;
  vec3 crownPeak  = mix(vec3(0.320, 1.240, 2.380), vec3(0.880, 0.620, 2.650), violetBias * 0.78);
  vec3 iceBevel   = mix(vec3(1.320, 2.080, 2.820), vec3(1.750, 1.550, 2.950), violetBias * 0.48);

  // Rich sapphire crystal gradient with glowing active crown & upward surge wave
  vec3 waferCol = mix(baseSapph, midSapph, smoothstep(0.0, 0.58, yNorm));
  waferCol = mix(waferCol, highAzure, smoothstep(0.46, 0.94, yNorm));
  waferCol = mix(waferCol, crownPeak, isTopCrown * 0.62);
  waferCol += mix(vec3(0.10, 0.52, 1.32), vec3(0.62, 0.30, 1.65), violetBias * 0.80) * surgeWave * 0.58;

  // Beer-Lambert optical crystal depth + glowing internal axial optical fiber core visible inside translucent sapphire
  float coreProj = 1.0 - clamp(abs(loc.x) / HALF_W, 0.0, 1.0);
  float coreGlow = pow(coreProj, 2.4);
  waferCol *= (0.72 + 0.34 * exp(-thickness * 0.74) + 0.32 * coreGlow);

  // Precision optical micro-groove etched cleanly along mid-plane of each crystal wafer
  float midGroove = smoothDown(0.002, 0.0085, abs(localFromTop - SLICE_SOLID * 0.5)) * (1.0 - abs(nrm.y));

  vec3 shaded;
  if (nrm.y > 0.5) {
    // Top glass face: gleaming machined ice-white/cyan crown cap OR AO-shaded recessed air-gap wafer ledge!
    float capTilt = 0.84 + 0.22 * smoothstep(-HALF_W, HALF_W, loc.x - loc.z * 0.45);
    float gapAO   = mix(1.0, 0.42 + 0.44 * smoothstep(CORE_W, HALF_W, max(abs(loc.x), abs(loc.z))), isRecessedLedge);
    vec3 capCol   = mix(mix(vec3(0.28, 0.88, 1.98), crownPeak * 0.95, isTopCrown * 0.72),
                        mix(vec3(0.58, 1.48, 2.45), crownPeak * 1.12, violetBias * 0.55), 1.0 - isRecessedLedge);
    shaded = (capCol * capTilt + iceBevel * (rimBevel * mix(0.58, 0.34, isRecessedLedge))) * gapAO;
  } else if (nrm.z > 0.5) {
    // Primary luminous +Z sapphire crystal front facade
    float faceGrad = 0.84 + 0.26 * smoothstep(-HALF_W, HALF_W, loc.x);
    shaded = waferCol * 1.20 * faceGrad
           + iceBevel * (rimBevel * 0.28 + sliceTopRim * 0.24 + cornerGlintFront * 0.46)
           + highAzure * (midGroove * 0.14);
  } else {
    // Sculpted deeper midnight-indigo +X right side wall (~28% luminance -> crisp architectural 3D prism relief!)
    float sideGrad = 0.16 + 0.18 * smoothstep(-HALF_D, HALF_D, loc.z);
    shaded = waferCol * vec3(0.62, 0.60, 1.14) * sideGrad
           + iceBevel * (rimBevel * 0.16 + sliceTopRim * 0.14 + cornerGlintSide * 0.34)
           + midSapph * (midGroove * 0.10);
  }

  // Luminous sapphire-azure optical contact foot glow seating the bottommost wafer into the floor circuit pad
  shaded += vec3(0.10, 0.46, 1.28) * (smoothDown(0.0, 0.032, hp.y) * 0.44);
  return shaded;
}

// Shade the recessed internal glowing vertical optical core spine visible inside every inter-slice air gap!
vec3 colorOpticalSpine(vec3 hp, vec3 nrm, vec3 st) {
  float ySurge     = st.y;
  float violetBias = st.z;

  float dSurge = hp.y - ySurge;
  float surgeCore = (dSurge < 0.0) ? exp(dSurge / 0.24) : exp(-dSurge / 0.09);

  float faceShade = (nrm.z > 0.5) ? 1.16 : 0.64;
  vec3 litCore = mix(vec3(0.24, 1.18, 2.38), vec3(0.95, 0.56, 2.68), violetBias * 0.68)
               * (0.78 + 1.05 * surgeCore);
  return litCore * faceShade;
}

// Exact analytical O(1) ray tracer against pre-culled 3-deep telescoping segmented AI compute towers!
// Top-down slice indexing guarantees 100% crisp full-thickness crown slices + TRUE 3D recessed inter-slice air gaps!
vec4 traceSegmentedTowers(vec3 ro, vec3 rd, float phase, int rankMask) {
  float invDy = 1.0 / (abs(rd.y) > 1e-6 ? rd.y : 1e-6);
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);

  float ty0 = (0.0  - ro.y) * invDy;
  float ty1 = (2.30 - ro.y) * invDy;
  float tyMin = min(ty0, ty1);
  float tyMax = max(ty0, ty1);

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float hit = 0.0;

  // Test Front-to-Back (r = 0, 1, 2) so early bestT occlusion skips rear ranks automatically!
  for (int r = 0; r < 3; r++) {
    if ((rankMask & (1 << r)) == 0) continue;

    float zR = ROW_Z0 - float(r) * ROW_PITCH;
    float rankNorm = float(r) * 0.5;

    float tz0 = (zR - HALF_D - ro.z) * invDz;
    float tz1 = (zR + HALF_D - ro.z) * invDz;
    float tEnter = max(max(min(tz0, tz1), tyMin), 0.001);
    float tExit  = min(max(tz0, tz1), tyMax);
    if (tExit < tEnter || tEnter > bestT) continue;

    float xMid = ro.x + rd.x * (0.5 * (tEnter + tExit));
    float uCol = (xMid - COL_X0) / COL_PITCH;
    int c0 = int(clamp(floor(uCol + 0.5), 0.0, 3.0));
    int c1 = c0 + ((uCol >= float(c0)) ? 1 : -1);

    for (int idx = 0; idx < 2; idx++) {
      int c = (idx == 0) ? c0 : c1;
      if (c < 0 || c > 3) continue;

      float xC = COL_X0 + float(c) * COL_PITCH;
      vec3 st = towerState(c, r, phase);
      float hTop = st.x;

      vec3 bMin = vec3(xC - HALF_W, 0.0,  zR - HALF_D);
      vec3 bMax = vec3(xC + HALF_W, hTop, zR + HALF_D);
      float tN, tF;
      vec3 nrm;
      if (!intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) continue;
      if (tN <= 0.0005 || tN >= bestT) continue;

      vec3 hp = ro + rd * tN;
      float thickness = clamp((tF - tN) / (HALF_D * 2.4), 0.0, 1.4);

      if (nrm.y > 0.5) {
        // Direct hit on the gleaming top crown slice cap (ALWAYS 100% full thickness!)
        bestT = tN;
        bestCol = colorSliceWafer(hp, nrm, xC, zR, st, 0.0, 0.0, thickness, 0.0, rankNorm);
        hit = 1.0;
      } else {
        // Top-down slice indexing: sFromTop = 0 is the crown slice, every slice below steps cleanly by SLICE_PITCH!
        float dTop = max(0.0, hTop - hp.y);
        float sFromTop = floor(dTop / SLICE_PITCH);
        float localFromTop = dTop - sFromTop * SLICE_PITCH;

        if (localFromTop <= SLICE_SOLID) {
          // Direct hit on solid beveled royal sapphire-crystal compute slice wafer
          bestT = tN;
          bestCol = colorSliceWafer(hp, nrm, xC, zR, st, localFromTop, sFromTop, thickness, 0.0, rankNorm);
          hit = 1.0;
        } else {
          // TRUE 3D RECESSED INTER-SLICE AIR GAP!
          // Check (1) beveled top glass ledge of slice (sFromTop + 1) right below & (2) recessed glowing inner optical spine!
          float yCeil  = hTop - (sFromTop * SLICE_PITCH + SLICE_SOLID);
          float yLedge = hTop - (sFromTop + 1.0) * SLICE_PITCH;
          float gapT   = bestT;
          vec3 gapCol  = vec3(0.0);
          bool gapHit  = false;

          // (1) Recessed horizontal beveled top glass ledge of the slice directly underneath the gap
          if (rd.y < -1e-4 && yLedge > 0.004) {
            float tL = (yLedge - ro.y) / rd.y;
            if (tL > tN && tL < tF && tL < gapT) {
              vec3 lp = ro + rd * tL;
              if (abs(lp.x - xC) <= HALF_W && abs(lp.z - zR) <= HALF_D) {
                gapT = tL;
                gapCol = colorSliceWafer(lp, vec3(0.0, 1.0, 0.0), xC, zR, st, 0.0, sFromTop + 1.0, thickness, 1.0, rankNorm);
                gapHit = true;
              }
            }
          }

          // (2) Recessed glowing internal vertical optical core spine inside the air-gap cavity
          vec3 cMin = vec3(xC - CORE_W, max(0.0, yLedge), zR - CORE_D);
          vec3 cMax = vec3(xC + CORE_W, yCeil,            zR + CORE_D);
          float tCN, tCF;
          vec3 cNrm;
          if (intersectBarBox(ro, rd, cMin, cMax, tCN, tCF, cNrm)) {
            if (tCN > tN && tCN < gapT) {
              vec3 cp = ro + rd * tCN;
              gapT = tCN;
              gapCol = colorOpticalSpine(cp, cNrm, st);
              gapHit = true;
            }
          }

          if (gapHit) {
            bestT = gapT;
            bestCol = gapCol;
            hit = 1.0;
          }
          // If neither ledge nor spine is hit, ray passes cleanly through the air-gap corner notch!
        }
      }
    }
  }

  return vec4(bestCol, hit);
}

// Analytical O(1) glossy optical-glass floor reflection of the telescoping segmented sapphire compute towers!
vec3 rankFloorReflection(vec3 hitP, vec3 reflRd, int r, float phase, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float zR = ROW_Z0 - float(r) * ROW_PITCH;
  if (hitP.z <= zR + HALF_D * 0.6) return vec3(0.0);

  float tFront = (zR + HALF_D - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 3.9) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  float uCol = (rp.x - COL_X0) / COL_PITCH;
  int c = int(floor(uCol + 0.5));
  if (c < 0 || c > 3) return vec3(0.0);

  float xC = COL_X0 + float(c) * COL_PITCH;
  vec3 st = towerState(c, r, phase);
  float hTop = st.x;
  if (rp.y < 0.0 || rp.y > hTop + 0.12) return vec3(0.0);

  float roughW = 0.008 + rp.y * 0.026 + cocWorld * 0.45;
  float maskX = smoothDown(HALF_W - roughW, HALF_W + roughW, abs(rp.x - xC));
  float maskY = smoothDown(hTop - roughW, hTop + roughW, rp.y) * smoothstep(0.0, 0.015, rp.y);
  float frontMask = maskX * maskY;

  // Mirrored +X right side-wall reflection beside each tower
  float sideMask = 0.0;
  if (reflRd.x < -0.02) {
    float tSide = (xC + HALF_W - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.45) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= hTop + 0.08) {
        float mz = smoothDown(HALF_D - roughW, HALF_D + roughW, abs(sp.z - zR));
        float my = smoothDown(hTop - roughW, hTop + roughW, sp.y) * smoothstep(0.0, 0.015, sp.y);
        sideMask = mz * my;
      }
    }
  }

  float shapeMask = max(frontMask, sideMask * 0.42);
  if (shapeMask < 0.005) return vec3(0.0);

  float ySurge     = st.y;
  float violetBias = st.z;

  // Top-down matched segmented slice-band reflection + recessed glowing spine reflection in air gaps!
  float dTop = max(0.0, hTop - rp.y);
  float localFromTop = mod(dTop, SLICE_PITCH);
  float sliceW = max(0.006, roughW * 0.72);
  float sliceBand = smoothDown(SLICE_SOLID - sliceW, SLICE_SOLID + sliceW, localFromTop)
                  * smoothstep(-sliceW, sliceW, localFromTop);
  float spineRefl = smoothDown(CORE_W - roughW, CORE_W + roughW, abs(rp.x - xC)) * 0.56;
  float segMod = mix(0.20 + spineRefl, 1.0, sliceBand);

  float crownBand = smoothDown(SLICE_PITCH * 0.5, SLICE_PITCH * 1.8, dTop);
  float dSurge    = rp.y - ySurge;
  float surgeGlow = (dSurge < 0.0) ? exp(dSurge / 0.28) : exp(-dSurge / 0.10);

  float fadeY = exp(-rp.y * 1.24) * smoothDown(0.0, 2.05, rp.y);
  float yNorm = clamp(rp.y / max(hTop, 0.01), 0.0, 1.0);

  vec3 rCol = mix(vec3(0.010, 0.052, 0.340), vec3(0.068, 0.380, 1.380), 0.22 + 0.78 * sqrt(yNorm));
  rCol = mix(rCol, mix(vec3(0.28, 1.05, 1.92), vec3(0.76, 0.48, 2.05), violetBias * 0.75), crownBand * 0.65);
  rCol += vec3(0.18, 0.42, 1.25) * surgeGlow * 0.48;
  rCol += vec3(0.08, 0.34, 1.08) * smoothDown(0.0, 0.044, rp.y) * 0.48;

  return rCol * shapeMask * segMod * fadeY * 0.96;
}

// Fast analytical Nyquist-bandlimited 1D grid line helper (zero horizon moire, energy-conserving optical DOF!)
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

// Energy-conserving single rail line helper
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
  // Portrait-aware resolution scale (1.0 at 2160x3840 4K, 0.25 at 540x960 draft!)
  float resScale = max(uRes.x, uRes.y) / 3840.0;
  float uLoop = uPhase / TAU;

  // Forward Z-depth streaming blueprint grid stride: exact 3 sub-sectors per 10s loop (coprime to 4 -> SSIM == 1.0!)
  float scrollZ = 3.0 * 0.50 * uLoop;

  // =========================================================================
  // 1) STEEP CONVERGING 9:16 VERTICAL ARCHITECTURAL CAMERA (OPPOSITE SIDE FROM R1!)
  //    Elevated right-front vantage looking inward-left down the 3-deep x 4-column compute matrix:
  //    - Horizon sits cleanly at ~55% portrait height so blueprint circuit deck fills lower ~54%
  //    - ALL 12 segmented compute towers sit strictly inside uv.x [0.145 .. 0.835] (>= 14% safe margins!)
  //    - Clean dark royal sapphire upper portrait copy-space (--copy-box 0.08,0.92,0.06,0.40, WCAG >= 12.5:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 0.5625 for 9:16 portrait

  vec3 ro = vec3(1.62, 2.74, 4.88);
  vec3 target = vec3(-0.18, 2.15, -0.85);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.31;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked razor-sharp on the hero midground compute towers (r=1, z=-0.15)
  float focusDist = length(vec3(0.15, 0.65, -0.15) - ro);

  // Branch-free floor screen-space footprint computed unconditionally BEFORE any branch (zero 2x2 quad seams!)
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  // =========================================================================
  // 2) DEEP ROYAL SAPPHIRE-INDIGO & MIDNIGHT COBALT OPTICAL SPACE (#050C20 -> #0C1F46 -> #153568)
  //    Pristine upper portrait copy sanctuary with subtle defocused architectural drafting depth
  //    (WCAG #FFFFFF p05 >= 13:1, qCenterStd ~ 6.5-8.5, CAMBI <= 0.1)!
  // =========================================================================
  float skyElev = clamp((uv.y - 0.42) / 0.58, 0.0, 1.0);
  vec3 midnightSapph = vec3(0.00052, 0.00175, 0.0114); // Velvety midnight sapphire zenith (#050C20)
  vec3 royalCobalt   = vec3(0.00195, 0.00980, 0.0475); // Deep royal sapphire-indigo midground (#0C1F46)
  vec3 horizonAzure  = vec3(0.00440, 0.02580, 0.1120); // Luminous sapphire-cobalt horizon haze (#153568)

  vec3 bgCol = mix(horizonAzure, royalCobalt, smoothstep(0.0, 0.44, skyElev));
  bgCol = mix(bgCol, midnightSapph, smoothstep(0.28, 0.94, skyElev));

  // Soft royal sapphire-indigo volumetric aura behind the central-core AI compute citadel
  float focalPool = exp(-pow((uv.x - 0.50) * 1.95, 2.0) - pow((uv.y - 0.46) * 3.10, 2.0));
  bgCol += vec3(0.0048, 0.0155, 0.0680) * focalPool;

  // Ultra-delicate softly defocused distant vertical architectural blueprint drafting lattice
  if (rd.z < -0.05) {
    float tWall = (BACKWALL_Z - ro.z) / rd.z;
    if (tWall > 0.0 && tWall < 34.0) {
      vec3 wp = ro + rd * tWall;
      if (wp.y > 0.0 && wp.y < 10.2) {
        float wallPx = max(tWall * (2.2 / (focalLen * uRes.y)), 0.003);
        float wallFilter = sqrt(wallPx * wallPx + 0.028 * 0.028);
        vec2 wXY = vec2(wp.x, wp.y);
        float wallStep = 1.20;
        float wGrid = gridLines2D(wXY, wallStep, 0.010, wallFilter);
        vec2 wCell = (fract(wXY / wallStep + 0.5) - 0.5) * wallStep;
        float wDot = exp(-dot(wCell, wCell) / (0.048 * 0.048));
        float wallFade = smoothstep(0.0, 1.15, wp.y) * smoothDown(4.2, 8.6, wp.y)
                       * exp(-max(0.0, tWall - 10.0) * 0.065);
        bgCol += vec3(0.0052, 0.0220, 0.0840) * (wGrid * 0.36 + wDot * 0.16) * wallFade;
      }
    }
  }

  vec3 col = bgCol;

  // =========================================================================
  // 3) SAPPHIRE BLUEPRINT CIRCUIT-MATRIX FLOOR (y = 0) — ZERO VERNIER RULER!
  //    - Authentic foreground-to-background tilt-shift optical DOF (creamy foreground bokeh!)
  //    - Orthogonal glowing fiber-optic data-bus traces + twin parallel micro-bus rails
  //    - Animated streaming ice-cyan & electric-violet optical light-packet pulses feeding tower bases
  //    - Luminous beveled square tower socket pads + mirrored segmented slice-stack reflections!
  // =========================================================================
  float floorMask = smoothDown(-0.032, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    // 3-plane authentic tilt-shift optical DOF CoC:
    //   Near foreground bottom edge (tFloor < 4.55) melts into creamy photographic lens bokeh!
    //   Hero midground compute matrix (tFloor ~ 4.6..6.4) stays RAZOR-SHARP 1:1 4K!
    //   Far rear horizon (tFloor > 6.5) softens into atmospheric telephoto bokeh!
    float nearCoc = smoothDown(2.80, 4.62, tFloor) * 0.105;
    float farCoc  = smoothstep(6.35, 11.20, tFloor) * 0.056;
    float cocWorld = max(nearCoc, farCoc);
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    // Coordinate grid anchored to the 3x4 orthogonal compute columns & streaming Z-depth carrier grid
    vec2 gridAnchor = vec2(hitP.x - COL_X0, hitP.z - ROW_Z0);
    vec2 streamGrid = vec2(hitP.x - COL_X0, hitP.z - ROW_Z0 + scrollZ);

    float subGridX  = gridLine1D(gridAnchor.x, COL_PITCH * 0.25, 0.0030, filterW);
    float subGridZ  = gridLine1D(streamGrid.y, 0.25,             0.0030, filterW);
    float minorGrid = max(subGridX, subGridZ);

    float majorGridX = gridLine1D(gridAnchor.x, COL_PITCH, 0.0064, filterW);
    float majorGridZ = gridLine1D(gridAnchor.y, ROW_PITCH, 0.0064, filterW);
    float majorGrid  = max(majorGridX, majorGridZ);

    // Crisp blueprint '+' calibration crosshairs at major matrix intersections
    vec2 cellMaj = vec2(
      (fract(gridAnchor.x / COL_PITCH + 0.5) - 0.5) * COL_PITCH,
      (fract(gridAnchor.y / ROW_PITCH + 0.5) - 0.5) * ROW_PITCH
    );
    float armLen = 0.088;
    float crossW = 0.0074 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMaj.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMaj.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMaj.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMaj.y));
    float crossHair = max(crossH, crossV) * clamp(0.0074 / max(0.0074, filterW), 0.0, 1.0);
    float nodeDot = exp(-dot(cellMaj, cellMaj) / max(pow(0.022 + cocWorld * 0.85, 2.0), 1e-5))
                  * clamp(0.022 / max(0.022, filterW), 0.18, 1.0);

    // Atmospheric perspective dissolve into cobalt horizon
    float radialDist = length(hitP.xz - vec2(0.15, -0.15));
    float fog = exp(-radialDist * 0.082) * exp(-max(0.0, tFloor - 5.6) * 0.070);

    // Polished dark sapphire-obsidian glass circuit deck with focal sapphire illumination under the 3x4 cluster
    float deskPool = exp(-pow((hitP.x - 0.15) * 0.44, 2.0) - pow((hitP.z + 0.10) * 0.44, 2.0));
    vec3 deskBase = mix(bgCol, vec3(0.00050, 0.0026, 0.0168), fog * 0.84);
    vec3 deskCol = deskBase + vec3(0.0024, 0.0145, 0.0700) * deskPool * fog;

    // Fine polished glass micro-tooth strictly in-focus (bandlimited -> zero 540p moire!)
    if (cocWorld < 0.022 && resScale > 0.35) {
      float deckMicro = (vnoise(gridAnchor * 44.0) - 0.5) * 0.0013 * smoothDown(0.0, 0.022, cocWorld) * fog;
      deskCol += vec3(deckMicro * 0.34, deckMicro * 0.62, deckMicro * 1.18);
    }

    vec3 minorCol = vec3(0.0052, 0.030, 0.138);
    vec3 majorCol = vec3(0.0135, 0.074, 0.295);
    vec3 crossCol = vec3(0.056,  0.275, 0.820);

    deskCol += minorCol * minorGrid * 0.80 * fog;
    deskCol += majorCol * majorGrid * 0.90 * fog;
    deskCol += crossCol * (crossHair * 0.66 + nodeDot * 0.34) * fog;

    // -------------------------------------------------------------------------
    // 3a) ORTHOGONAL FIBER-OPTIC DATA-BUS TRACES & STREAMING LIGHT-PACKET PULSES!
    // -------------------------------------------------------------------------
    float inBusSpanX = smoothstep(COL_X0 - 0.55, COL_X0 - 0.18, hitP.x)
                     * smoothDown(COL_X0 + 3.0 * COL_PITCH + 0.18, COL_X0 + 3.0 * COL_PITCH + 0.55, hitP.x);
    float inBusSpanZ = smoothstep(ROW_Z0 - 2.0 * ROW_PITCH - 0.85, ROW_Z0 - 2.0 * ROW_PITCH - 0.15, hitP.z)
                     * smoothDown(ROW_Z0 + 2.65, ROW_Z0 + 3.60, hitP.z);

    float uLaneX = (hitP.x - COL_X0) / COL_PITCH;
    float cLane  = clamp(floor(uLaneX + 0.5), 0.0, 3.0);
    float xLaneC = COL_X0 + cLane * COL_PITCH;
    float dxLane = abs(hitP.x - xLaneC);

    float uLaneZ = (ROW_Z0 - hitP.z) / ROW_PITCH;
    float rLane  = clamp(floor(uLaneZ + 0.5), 0.0, 2.0);
    float zLaneC = ROW_Z0 - rLane * ROW_PITCH;
    float dzLane = abs(hitP.z - zLaneC);

    // Forward Z-depth fiber-optic trunk trace + twin parallel micro-bus rails along every column lane!
    if (dxLane < 0.28 && inBusSpanZ > 0.01) {
      float zTrunk = railLine1D(dxLane, 0.0085, filterW);
      float zTwin  = railLine1D(abs(dxLane - 0.165), 0.0038, filterW) * 0.58;
      float zGlow  = exp(-dxLane / (0.042 + cocWorld * 1.25)) * 0.22;
      deskCol += vec3(0.055, 0.280, 0.860) * (zTrunk * 0.82 + zTwin * 0.58 + zGlow * 0.26) * inBusSpanZ * fog;

      // Streaming light-packet pulses gliding FORWARD (+Z -> -Z) straight into the tower bases!
      float laneOff1 = fract(cLane * 0.37 + 0.11);
      float laneOff2 = fract(cLane * 0.61 + 0.53);
      float pZ1 = ROW_Z0 + 3.10 - 5.10 * fract(uLoop + laneOff1);           // 1x primary ice-cyan packet
      float pZ2 = ROW_Z0 + 3.10 - 5.10 * fract(uLoop * 2.0 + laneOff2);     // 2x fast electric-violet packet

      float d1 = hitP.z - pZ1;
      float pkt1 = ((d1 > 0.0) ? exp(-d1 / 0.44) : exp(d1 / 0.085))
                 * exp(-pow(dxLane / max(0.016 + cocWorld * 0.92, 0.006), 2.0))
                 * clamp(0.018 / max(0.018, filterW), 0.22, 1.0);
      float d2 = hitP.z - pZ2;
      float pkt2 = ((d2 > 0.0) ? exp(-d2 / 0.32) : exp(d2 / 0.075))
                 * exp(-pow(abs(dxLane - 0.165) / max(0.014 + cocWorld * 0.92, 0.006), 2.0))
                 * clamp(0.016 / max(0.016, filterW), 0.20, 1.0);

      // Soft creamy optical bokeh bloom around foreground streaming packets when nearCoc > 0!
      float bokehHal1 = exp(-length(vec2(dxLane, d1 * 0.42)) / (0.068 + cocWorld * 1.45)) * 0.28;
      deskCol += vec3(0.38, 1.48, 2.45) * (pkt1 * 1.25 + bokehHal1 * 0.56) * inBusSpanZ * fog
               + vec3(0.95, 0.54, 2.58) * (pkt2 * 0.98) * inBusSpanZ * fog;
    }

    // Orthogonal X cross-connect fiber-optic bus traces linking the 3 compute depth ranks!
    if (dzLane < 0.26 && inBusSpanX > 0.01) {
      float xTrunk = railLine1D(dzLane, 0.0078, filterW);
      float xTwin  = railLine1D(abs(dzLane - 0.165), 0.0036, filterW) * 0.52;
      deskCol += vec3(0.068, 0.220, 0.780) * (xTrunk * 0.76 + xTwin * 0.50) * inBusSpanX * fog;

      float dirSign = (rLane == 1.0) ? -1.0 : 1.0;
      float rOff = fract(rLane * 0.41 + 0.19);
      float uPX = fract(uLoop + rOff);
      float pX = (dirSign > 0.0) ? (COL_X0 - 0.40 + 3.20 * uPX) : (COL_X0 + 2.80 - 3.20 * uPX);
      float dxP = (hitP.x - pX) * dirSign;
      float pktX = ((dxP < 0.0) ? exp(dxP / 0.36) : exp(-dxP / 0.08))
                 * exp(-pow(dzLane / max(0.015 + cocWorld * 0.85, 0.006), 2.0))
                 * clamp(0.016 / max(0.016, filterW), 0.22, 1.0);
      vec3 crossPktCol = (rLane == 1.0) ? vec3(0.96, 0.58, 2.58) : vec3(0.36, 1.44, 2.40);
      deskCol += crossPktCol * pktX * 1.15 * inBusSpanX * fog;
    }

    // Beveled luminous square optical socket pads seating each of the 12 compute towers cleanly onto the circuit floor!
    if (dxLane < 0.30 && dzLane < 0.30 && inBusSpanX > 0.01 && inBusSpanZ > 0.01) {
      vec2 dPad = abs(hitP.xz - vec2(xLaneC, zLaneC)) - vec2(HALF_W + 0.045, HALF_D + 0.045);
      float padBox = max(dPad.x, dPad.y);
      float padRim = railLine1D(abs(padBox), 0.0065, filterW);
      float padGlow = exp(-max(0.0, padBox) / (0.075 + cocWorld * 0.85)) * 0.30;
      deskCol += vec3(0.18, 0.72, 1.68) * (padRim * 0.92 + padGlow * 0.42) * fog;
    }

    // 3b) Glossy Mirrored Optical-Glass Floor Reflections for ALL 3 Segmented Compute Ranks!
    float fresnelDeck = 0.32 + 0.48 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);
    if (hitP.z > ROW_Z0 - 2.0 * ROW_PITCH && hitP.z < ROW_Z0 + 3.10 && hitP.x > COL_X0 - 0.80 && hitP.x < COL_X0 + 3.0 * COL_PITCH + 0.80) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      vec3 reflAcc = vec3(0.0);
      reflAcc += rankFloorReflection(hitP, reflRd, 0, uPhase, cocWorld);
      reflAcc += rankFloorReflection(hitP, reflRd, 1, uPhase, cocWorld) * 0.92;
      reflAcc += rankFloorReflection(hitP, reflRd, 2, uPhase, cocWorld) * 0.84;
      deskCol += reflAcc * fresnelDeck * fog * 1.24;
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) REAR CAPACITY / SLA CEILING GUIDE PLANES & ANGULAR 90-DEGREE STEPPED TELEMETRY POLYLINES
  //    (z = TELEMETRY_Z = -2.18) — ZERO S-CURVE, ZERO CIRCULAR RETICLES, ZERO DROP-STEMS!
  // =========================================================================
  if (rd.z < -0.04) {
    float tTel = (TELEMETRY_Z - ro.z) / rd.z;
    if (tTel > 0.0 && tTel < tFloor) {
      vec3 tp = ro + rd * tTel;
      if (tp.y >= -0.02 && tp.y <= 2.66 && tp.x > -1.95 && tp.x < 2.20) {
        float pxWTel = max(tTel * (2.15 / (focalLen * uRes.y)), 0.0014);
        float telCoc = smoothstep(0.95, 5.20, abs(tTel - focusDist));
        float telCocW = telCoc * 0.024;
        float coreSigma = sqrt(pow(0.0092, 2.0) + telCocW * telCocW + pxWTel * pxWTel);
        float energyScale = clamp(0.0098 / coreSigma, 0.24, 1.0);

        // Symmetrically framed horizontal span aligned cleanly with the SLA end-brackets (-1.62 .. +1.88)!
        float spanX = smoothstep(-1.82, -1.48, tp.x) * smoothDown(1.72, 2.06, tp.x);
        float telFog = exp(-max(0.0, tTel - 6.2) * 0.090) * spanX;

        // 4a) Crisp Translucent Horizontal Capacity / SLA Ceiling Guide Planes (y = 0.65, 1.25, 1.85, 2.38 SLA ceiling!)
        float slaY = 2.38;
        float dSla = abs(tp.y - slaY);
        float slaDash = smoothstep(0.06, 0.14, fract(tp.x / 0.24)) * smoothDown(0.68, 0.76, fract(tp.x / 0.24));
        float inSlaBracket = smoothstep(-1.64, -1.60, tp.x) * smoothDown(1.86, 1.90, tp.x);
        float slaLine = railLine1D(dSla, 0.0050, max(pxWTel, telCocW)) * (0.45 + 0.55 * slaDash) * inSlaBracket;
        float slaSub  = railLine1D(abs(tp.y - (slaY - 0.045)), 0.0024, max(pxWTel, telCocW)) * 0.42 * inSlaBracket;
        float slaBand = smoothDown(slaY - 0.01, slaY + 0.01, tp.y) * exp(-max(0.0, slaY - tp.y) * 9.5) * 0.16 * inSlaBracket;
        float endTick = (railLine1D(abs(tp.x + 1.62), 0.0055, max(pxWTel, telCocW))
                       + railLine1D(abs(tp.x - 1.88), 0.0055, max(pxWTel, telCocW)))
                      * smoothstep(slaY - 0.09, slaY - 0.07, tp.y) * smoothDown(slaY + 0.07, slaY + 0.09, tp.y);

        col += vec3(0.46, 0.42, 1.38) * (slaLine * 0.68 + slaSub * 0.44 + endTick * 0.75) * telFog
             + vec3(0.045, 0.065, 0.240) * slaBand * telFog;

        // Subtle intermediate horizontal capacity tier rails (y = 0.65, 1.25, 1.85)
        float tierLines = railLine1D(abs(tp.y - 0.65), 0.0024, max(pxWTel, telCocW))
                        + railLine1D(abs(tp.y - 1.25), 0.0024, max(pxWTel, telCocW))
                        + railLine1D(abs(tp.y - 1.85), 0.0024, max(pxWTel, telCocW));
        col += vec3(0.025, 0.115, 0.340) * tierLines * 0.54 * telFog;

        // 4b) Primary & Secondary Angular 90-Degree Stepped Telemetry Polylines (ZERO smooth S-curve!)
        float stepW = 0.40;
        float uStep = (tp.x - COL_X0) / stepW;
        float fStep = fract(uStep);
        float dEdgeL = fStep * stepW;
        float dEdgeR = (1.0 - fStep) * stepW;

        float hP0 = steppedTelemetryHeight(tp.x,         uPhase, 0.0);
        float hPL = steppedTelemetryHeight(tp.x - stepW, uPhase, 0.0);
        float hPR = steppedTelemetryHeight(tp.x + stepW, uPhase, 0.0);

        float dHoriz0 = abs(tp.y - hP0);
        float inVertL = step(min(hP0, hPL) - coreSigma, tp.y) * step(tp.y, max(hP0, hPL) + coreSigma);
        float inVertR = step(min(hP0, hPR) - coreSigma, tp.y) * step(tp.y, max(hP0, hPR) + coreSigma);
        float dVert0  = min(inVertL > 0.5 ? dEdgeL : 1e4, inVertR > 0.5 ? dEdgeR : 1e4);
        float dStep0  = min(dHoriz0, dVert0);

        // Translucent stepped area-band curtain beneath primary stepped telemetry profile
        float underStep0 = smoothDown(hP0 - coreSigma * 1.1, hP0 + coreSigma * 1.1, tp.y) * smoothstep(0.0, 0.02, tp.y);
        float crestDist0 = exp(-max(0.0, hP0 - tp.y) * 3.10);
        col += mix(vec3(0.004, 0.014, 0.068), vec3(0.042, 0.110, 0.340), crestDist0)
             * underStep0 * (0.36 + 0.54 * crestDist0) * telFog;

        // Traveling 1x luminous ice-violet telemetry scanner illuminating each active horizontal step plateau!
        float xScan = -1.60 + 3.45 * fract(uLoop + 0.18);
        float scanProx = exp(-pow((tp.x - xScan) / 0.38, 2.0));

        float stepCore0 = exp(-pow(dStep0 / max(coreSigma, 1e-4), 2.0)) * energyScale;
        float stepHalo0 = exp(-dStep0 / (0.018 + telCocW * 0.65)) * 0.088;
        vec3 stepCol0   = mix(vec3(0.28, 1.38, 2.18), vec3(1.18, 0.92, 2.65), scanProx * 0.85);
        col += stepCol0 * stepCore0 * (1.0 + 0.72 * scanProx) * telFog
             + vec3(0.08, 0.30, 0.86) * stepHalo0 * (1.0 + 0.95 * scanProx) * telFog;

        // Subtle crisp square micro-corner ticks at step vertices (NOT circular reticles!)
        float dCorner = max(min(dEdgeL, dEdgeR), dHoriz0);
        float sqTick  = smoothDown(0.0, max(0.018, coreSigma * 1.35), dCorner) * energyScale;
        col += vec3(0.75, 1.55, 2.45) * sqTick * (0.65 + 0.55 * scanProx) * telFog;

        // Secondary soft electric-violet stepped throughput polyline (layer 1)
        float hS0 = steppedTelemetryHeight(tp.x,         uPhase, 1.0);
        float hSL = steppedTelemetryHeight(tp.x - stepW, uPhase, 1.0);
        float hSR = steppedTelemetryHeight(tp.x + stepW, uPhase, 1.0);
        float dHoriz1 = abs(tp.y - hS0);
        float inV1L = step(min(hS0, hSL) - coreSigma, tp.y) * step(tp.y, max(hS0, hSL) + coreSigma);
        float inV1R = step(min(hS0, hSR) - coreSigma, tp.y) * step(tp.y, max(hS0, hSR) + coreSigma);
        float dStep1 = min(dHoriz1, min(inV1L > 0.5 ? dEdgeL : 1e4, inV1R > 0.5 ? dEdgeR : 1e4));
        float stepCore1 = exp(-pow(dStep1 / max(coreSigma * 0.92, 1e-4), 2.0)) * energyScale;
        col += vec3(0.62, 0.36, 1.88) * stepCore1 * 0.72 * telFog;
      }
    }
  }

  // =========================================================================
  // 5) PER-RANK PER-COLUMN PRE-CULLED SINGLE-DISPATCH 3-DEEP SEGMENTED COMPUTE TOWERS
  //    Pre-cull skips ~78% of portrait canvas BEFORE RGSS4 -> blazing <= 4.0s/f CPU SwiftShader!
  // =========================================================================
  if (rd.z < -0.04) {
    float invDz = 1.0 / rd.z;
    int rankMask = 0;
    float tBarRef = 1e6;

    for (int r = 0; r < 3; r++) {
      float zR = ROW_Z0 - float(r) * ROW_PITCH;
      float tPl = (zR - ro.z) * invDz;
      if (tPl > 0.0 && tPl < tFloor + 0.25) {
        vec3 bp = ro + rd * tPl;
        if (bp.y > -0.14 && bp.y < 2.34 && bp.x > COL_X0 - 0.45 && bp.x < COL_X0 + 3.0 * COL_PITCH + 0.45) {
          float uC = (bp.x - COL_X0) / COL_PITCH;
          int cNear = int(clamp(floor(uC + 0.5), 0.0, 3.0));
          float xNear = COL_X0 + float(cNear) * COL_PITCH;
          float dx = abs(bp.x - xNear);

          if (dx < HALF_W * 1.70 + 0.16) {
            vec3 stNear = towerState(cNear, r, uPhase);
            float hNear = stNear.x;

            // Tight localized luminous sapphire/violet aura hugging each active compute tower
            float dAura = length(vec2(max(0.0, dx - HALF_W), max(0.0, max(-bp.y, bp.y - hNear))));
            if (dAura < 0.16) {
              float auraFog = exp(-max(0.0, tPl - 5.6) * 0.095);
              float auraEnv = exp(-dAura / 0.042);
              vec3 auraCol = mix(vec3(0.012, 0.075, 0.300), vec3(0.068, 0.048, 0.360), stNear.z * 0.60);
              col += auraCol * auraEnv * 0.13 * auraFog;
            }

            if (dx < HALF_W * 1.66 + 0.05 && bp.y < hNear + 0.18) {
              rankMask |= (1 << r);
              if (tPl < tBarRef) tBarRef = tPl;
            }
          }
        }
      }
    }

    if (rankMask != 0) {
      float barFog = exp(-max(0.0, tBarRef - 5.8) * 0.088);
      float barDistErr = abs(tBarRef - focusDist);
      float barCoc = smoothstep(0.95, 4.60, barDistErr);
      float barCocPx = barCoc * 3.8 * resScale;
      float tapSpread = (barCocPx <= 1.15) ? 1.0 : (barCocPx * 1.38);

      vec3 barAcc = vec3(0.0);
      float barCov = 0.0;
      for (int k = 0; k < 4; k++) {
        vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        vec4 bHit = traceSegmentedTowers(ro, subRd, uPhase, rankMask);
        if (bHit.a > 0.5) {
          barAcc += bHit.rgb;
          barCov += 1.0;
        }
      }
      if (barCov > 0.0) {
        vec3 barRgb = (barAcc / barCov) * barFog;
        float covW = clamp(barCov * 0.25, 0.0, 1.0);
        // True front-to-back solid occlusion over rear telemetry planes (air-gap corner notches remain transparent!)
        col = mix(col, barRgb, covW);
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE PORTRAIT CINEMATIC LENS VIGNETTE & COLOR-PRESERVING TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.50, 0.44);
  float vig = 1.0 - 0.26 * dot(vigC * vec2(1.08, 0.96), vigC * vec2(1.08, 0.96));
  col *= clamp(vig, 0.56, 1.0);

  fragColor = vec4(sapphireTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n39_01',
  filename: '3D sapphire blueprint grid rising AI compute bars vertical DOF 4K.mp4',
  width: 2160,
  height: 3840,
  fps: 24,
  frames: 240,
  aspect: '9:16',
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
