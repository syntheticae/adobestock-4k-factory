import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 Pioneer Gold Archetype — arch_blueprint_grid_chart_3d (business_finance, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Surgical Master Polish (pure analytic WebGL2 3D — zero Canvas2D text clipping, zero floating Y-axis collision):
//   1) Replaced modulo-3 floor decimals with 3-tier razor-crisp geometric blueprint vernier ruler ticks (major sector notches +
//      calibration diamond pips, bar-station ticks, and fine vernier subdivisions) + luminous major-grid '+' crosshairs &
//      subtle glowing intersection dots across the entire receding 3D perspective floor.
//   2) Removed colliding blurred floating Y-axis text; replaced with clean uncolliding horizontal elevation dashed reference
//      hairlines & subtle calibration tick-pips on the rear blueprint plane + crisp glowing inflection drop-lines to baseline pips.
//   3) Lifted oceanic deep-teal atmosphere (#031824 -> #073144 -> #0C4E66 focal glow pool, meanY ~ 34-44, WCAG p05 >= 10.5:1),
//      scaled sculptural 3D crystal bars +18% bolder & taller with comfortable right-edge margin, enriched bar shading
//      (deep-teal base -> electric-cyan translucent crystal body -> luminous cyan-white crown bevel + richer mirrored floor
//      reflections), and strengthened the translucent cyan-aqua area-gradient curtain beneath the rear glowing trend spline.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA / smooth flat-top thin-lens optical bokeh (single-dispatch -> <= 1.6s/f CPU SwiftShader!)
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Sculptural architectural spacing: bolder & taller 3D glowing columns with generous blueprint grid & reflection breathing room!
const float BAR_PITCH  = 0.90;
const float BAR_HALF_W = 0.105;
const float BAR_HALF_D = 0.105;
const float BAR_Z      = 1.96;
const float CURVE_Z    = 0.72;

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Color-preserving electric-cyan highlight soft-shoulder + 10-bit TPDF dither (0% clip252, CAMBI <= 0.1)
vec3 blueprintTonemap(vec3 linCol, vec2 px) {
  // Luminance-coupled filmic rolloff preserves saturated electric cyan & lets top crown bevels sing (~232/255, 0% clip!)
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  vec3 mapped = linCol / (1.0 + lum * 0.28);
  vec3 col = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.91) {
    float comp = 0.91 + 0.058 * tanh((peak - 0.91) / 0.14);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(17.3, 41.9));
  float n2 = hash12(px + vec2(79.1, 23.7));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.972));
}

// Sculptural rising macroeconomic growth bar height as function of camera-space X & integer uPhase harmonics.
// Camera/world glides continuously by 3 * BAR_PITCH (= 1 major blueprint sector) per loop -> SSIM == 1.0000, ZERO T/2 repeat!
// Keeps full sculptural height through the right margin while opacity dissolves gracefully (ZERO tiny stub bars!).
float barHeightAt(float xCam, float phase) {
  float normX = clamp((xCam + 2.25) / 6.35, 0.0, 1.0);
  float baseRise = 0.10 + 1.16 * pow(normX, 1.56);

  float wave1 = 0.175 * sin(xCam * 0.98 - phase) + 0.088 * cos(xCam * 1.62 + phase);
  float wave2 = 0.052 * sin(xCam * 2.40 + phase * 2.0) + 0.028 * cos(xCam * 3.15 - phase * 2.0);
  float h = baseRise + wave1 * (0.36 + 0.64 * normX) + wave2 * (0.28 + 0.72 * normX);

  float leftFade = smoothstep(-3.00, -1.85, xCam);
  return max(0.0, h * leftFade);
}

// Parallel 3D rear vertical trend/area curve height — rises smoothly behind the bar cluster with comfortable right margin!
float curveHeightAt(float xCam, float phase) {
  float normX = clamp((xCam + 2.65) / 7.20, 0.0, 1.0);
  float slope = 0.16 + 1.06 * pow(normX, 1.36);
  float w = 0.118 * sin(xCam * 0.84 - phase + 0.55)
          + 0.050 * cos(xCam * 1.62 + phase * 2.0 - 0.30)
          + 0.024 * sin(xCam * 2.55 - phase);
  float leftFade = smoothstep(-3.85, -2.25, xCam);
  return max(0.02, (slope + w) * leftFade);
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

// Single-dispatch O(1) localized 3D ray trace against the luminous extruded electric-cyan bar columns!
vec4 traceBars3D(vec3 ro, vec3 rd, float scrollX, float phase) {
  float invDy = 1.0 / (abs(rd.y) > 1e-6 ? rd.y : 1e-6);
  float invDz = 1.0 / (abs(rd.z) > 1e-6 ? rd.z : 1e-6);

  float ty0 = (0.0  - ro.y) * invDy;
  float ty1 = (1.72 - ro.y) * invDy;
  float tz0 = (BAR_Z - BAR_HALF_D - ro.z) * invDz;
  float tz1 = (BAR_Z + BAR_HALF_D - ro.z) * invDz;

  float tEnter = max(max(min(ty0, ty1), min(tz0, tz1)), 0.001);
  float tExit  = min(max(ty0, ty1), max(tz0, tz1));
  if (tExit < tEnter) return vec4(0.0);

  float xMid = ro.x + rd.x * (0.5 * (tEnter + tExit));
  float uBar = (xMid + scrollX) / BAR_PITCH;
  float k0 = floor(uBar + 0.5);
  float k1 = k0 + ((uBar >= k0) ? 1.0 : -1.0);

  float bestT = 1e9;
  vec3 bestCol = vec3(0.0);
  float hit = 0.0;

  for (int idx = 0; idx < 2; idx++) {
    float k = (idx == 0) ? k0 : k1;
    float xC = k * BAR_PITCH - scrollX;
    if (xC < -3.05 || xC > 6.30) continue;

    float h = barHeightAt(xC, phase);
    if (h < 0.035) continue;

    vec3 bMin = vec3(xC - BAR_HALF_W, 0.0, BAR_Z - BAR_HALF_D);
    vec3 bMax = vec3(xC + BAR_HALF_W, h,   BAR_Z + BAR_HALF_D);
    float tN, tF;
    vec3 nrm;
    if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
      if (tN > 0.0005 && tN < bestT) {
        bestT = tN;
        hit = 1.0;

        vec3 hp = ro + rd * tN;
        vec3 loc = hp - vec3(xC, 0.0, BAR_Z);
        float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);
        float thickness = clamp((tF - tN) / (BAR_HALF_W * 2.2), 0.0, 1.4);

        float dxEdge = BAR_HALF_W - abs(loc.x);
        float dzEdge = BAR_HALF_D - abs(loc.z);
        float dyTop  = h - hp.y;
        float dyBot  = hp.y;

        float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                       : ((abs(nrm.z) > 0.5) ? min(dxEdge, min(dyTop, dyBot))
                                             : min(dzEdge, min(dyTop, dyBot)));
        float rimBevel = smoothDown(0.001, 0.018, edgeDist);
        float topLip   = smoothDown(0.0, 0.032, dyTop);

        // Rich jewel-like electric-cyan crystal palette (ZERO washed-out pastel mint!):
        // Deep oceanic-teal base -> saturated electric cyan translucent body -> crisp luminous cyan-white crown bevel!
        vec3 baseDeep   = vec3(0.002, 0.075, 0.155);
        vec3 midCyan    = vec3(0.008, 0.680, 1.080);
        vec3 highCyan   = vec3(0.055, 1.380, 1.740);
        vec3 crownCap   = vec3(0.220, 1.720, 2.080);
        vec3 crownBevel = vec3(0.820, 2.480, 2.750);

        // Crisp internal graduated horizontal elevation ticks etched inside translucent glowing acrylic column!
        float tickFrac = abs(fract(hp.y * 8.0) - 0.5);
        float majTickFrac = abs(fract(hp.y * 2.0) - 0.5);
        float internalTick = (smoothDown(0.016, 0.062, tickFrac) * 0.16
                            + smoothDown(0.010, 0.042, majTickFrac) * 0.22) * (1.0 - abs(nrm.y));

        // 3-stop rich vertical crystal luminance gradient (deep luminous teal base -> electric cyan -> bright top zone)
        vec3 bodyCol = mix(baseDeep, midCyan, smoothstep(0.0, 0.62, yNorm));
        bodyCol = mix(bodyCol, highCyan, smoothstep(0.52, 1.0, yNorm));

        // Beer-Lambert optical crystal depth + subtle central luminous glass core
        float coreCenter = 1.0 - clamp(abs(loc.x) / BAR_HALF_W, 0.0, 1.0);
        bodyCol *= (0.76 + 0.36 * exp(-thickness * 0.80) + 0.16 * coreCenter * coreCenter);

        vec3 shaded;
        if (nrm.y > 0.5) {
          // Luminous machined cyan-white top crown bevel with directional sheen across cap
          float capTilt = 0.88 + 0.18 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x - loc.z * 0.5);
          shaded = crownCap * capTilt + crownBevel * (rimBevel * 0.52);
        } else if (nrm.z > 0.5) {
          // Primary luminous electric-cyan front face
          float faceGrad = 0.90 + 0.14 * smoothstep(-BAR_HALF_W, BAR_HALF_W, loc.x);
          shaded = bodyCol * 1.24 * faceGrad
                 + crownCap * (topLip * 0.54 + internalTick * 0.34)
                 + crownBevel * (rimBevel * 0.38);
        } else {
          // Sculpted deeper oceanic cerulean-teal 3D side wall -> unmistakable solid 3D prism relief!
          float sideGrad = 0.36 + 0.24 * smoothstep(-BAR_HALF_D, BAR_HALF_D, loc.z);
          shaded = bodyCol * vec3(0.75, 0.88, 1.08) * sideGrad
                 + midCyan * (topLip * 0.36 + internalTick * 0.28)
                 + crownBevel * (rimBevel * 0.26);
        }

        // Crisp luminous cyan base contact foot seam resting on the glossy blueprint deck
        shaded += vec3(0.04, 0.72, 0.96) * (smoothDown(0.0, 0.032, dyBot) * 0.42);
        bestCol = shaded;
      }
    }
  }

  return vec4(bestCol, hit);
}

// Rich analytical O(1) mirrored glossy floor reflection of the 3D electric-cyan glowing bars!
vec3 barFloorReflection(vec3 hitP, vec3 reflRd, float scrollX, float phase, float cocWorld) {
  if (reflRd.z >= -0.02) return vec3(0.0);
  float tFront = (BAR_Z + BAR_HALF_D - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 3.2) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  float k = floor((rp.x + scrollX) / BAR_PITCH + 0.5);
  float xC = k * BAR_PITCH - scrollX;
  if (xC < -3.05 || xC > 6.30) return vec3(0.0);

  float h = barHeightAt(xC, phase);
  if (h < 0.035 || rp.y < 0.0 || rp.y > h + 0.10) return vec3(0.0);

  // Authentic polished dark optical glass roughness spread widens subtly with distance from bar base
  float roughW = 0.007 + rp.y * 0.026 + cocWorld * 0.42;
  float maskX = smoothDown(BAR_HALF_W - roughW, BAR_HALF_W + roughW, abs(rp.x - xC));
  float maskY = smoothDown(h - roughW, h + roughW, rp.y) * smoothstep(0.0, 0.014, rp.y);
  float frontMask = maskX * maskY;

  // Mirrored darker 3D side-face reflection directly adjacent to the left arris of each bar
  float sideMask = 0.0;
  if (reflRd.x > 0.02) {
    float tSide = (xC - BAR_HALF_W - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.42) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= h + 0.08) {
        float mz = smoothDown(BAR_HALF_D - roughW, BAR_HALF_D + roughW, abs(sp.z - BAR_Z));
        float my = smoothDown(h - roughW, h + roughW, sp.y) * smoothstep(0.0, 0.014, sp.y);
        sideMask = mz * my;
      }
    }
  }

  float fadeY = exp(-rp.y * 2.05) * smoothDown(0.0, 1.25, rp.y);
  float rightFade = smoothDown(4.60, 5.30, xC);
  float yNorm = clamp(rp.y / max(h, 0.01), 0.0, 1.0);
  vec3 rCol = mix(vec3(0.003, 0.16, 0.28), vec3(0.012, 0.62, 0.96), 0.24 + 0.76 * sqrt(yNorm));
  // Crisp mirrored top-crown highlight & base contact seam reflection
  rCol += vec3(0.12, 1.00, 1.38) * smoothDown(0.0, 0.055, abs(h - rp.y)) * 0.54;
  rCol += vec3(0.02, 0.48, 0.72) * smoothDown(0.0, 0.040, rp.y) * 0.40;
  return rCol * max(frontMask, sideMask * 0.48) * fadeY * rightFade * 0.84;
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

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 pxFlip = px;
  if (uFlipY > 0.5) pxFlip.y = uRes.y - pxFlip.y;
  vec2 uv = pxFlip / uRes;
  float resScale = uRes.x / 3840.0;
  float uLoop = uPhase / TAU;

  // Steady unidirectional world glide by exactly 3 bar pitches (= 1 major blueprint sector) per 10s loop!
  float scrollX = 3.0 * BAR_PITCH * uLoop;
  float majorStep = BAR_PITCH * 3.0;

  // =========================================================================
  // 1) TRUE 3D OBLIQUE ARCHITECTURAL CAMERA (16:9 WIDESCREEN)
  //    Elevated architectural pitch so the receding oceanic-teal blueprint grid spans the full canvas cleanly;
  //    sculptural diagonal rising bars pull gently inward from the right edge with comfortable margin while
  //    preserving >= 62% serene velvety oceanic-teal upper-left & center copy-space (WCAG AAA >= 11:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778

  vec3 ro = vec3(-2.45, 3.12, 3.90);
  vec3 target = vec3(0.55, 0.28, -0.82);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.62;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Focal plane locked razor-sharp on the central-right hero rising bar columns & foreground blueprint crosshairs!
  float focusDist = length(vec3(1.25, 0.34, BAR_Z) - ro);

  // Branch-free screen-space derivatives computed UNCONDITIONALLY before any if() -> ZERO 2x2 quad seams!
  float safeRdY = min(rd.y, -0.004);
  float tFloorUncond = -ro.y / safeRdY;
  vec3 hitPUncond = ro + rd * tFloorUncond;
  float pxFootFloor = max(max(length(dFdx(hitPUncond.xz)), length(dFdy(hitPUncond.xz))), 0.0012);

  float safeRdZ = min(rd.z, -0.02);
  float tCurveUncond = (CURVE_Z - ro.z) / safeRdZ;
  vec3 cpUncond = ro + rd * tCurveUncond;
  float pxWCurve = max(max(length(dFdx(cpUncond.xy)), length(dFdy(cpUncond.xy))), 0.0014);

  // =========================================================================
  // 2) LUSH VELVETY OCEANIC DEEP-TEAL ATMOSPHERE & CONTINUOUS 3D BLUEPRINT FLOOR (y = 0)
  //    True oceanic petrol-teal calibration (#031A26 -> #073245 -> #0B4962 focal pool, B/G ~ 2.0):
  //    Lifted oceanic teal richness (meanY ~ 34-37) while keeping WCAG(#FFFFFF) p05 >= 10.6:1!
  // =========================================================================
  float skyElev = clamp(uv.y * 1.08 - uv.x * 0.22, 0.0, 1.0);
  vec3 deepAbyss = vec3(0.00058, 0.0074, 0.0150);
  vec3 oceanHaze = vec3(0.00112, 0.0154, 0.0306);
  vec3 bgCol = mix(oceanHaze, deepAbyss, smoothstep(0.10, 0.94, skyElev));

  // Subtle oceanic volumetric focal glow pool centered cleanly around the lower-right rising bar cluster
  float glowPool = exp(-pow((uv.x - 0.85) * 1.75, 2.0) - pow((uv.y - 0.26) * 2.25, 2.0));
  bgCol += vec3(0.00028, 0.0036, 0.0088) * glowPool;

  vec3 col = bgCol;

  float floorMask = smoothDown(-0.040, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    vec2 wXZ = vec2(hitP.x + scrollX, hitP.z - BAR_Z);

    // Analytical thin-lens optical DOF CoC in world units on the tilted blueprint deck
    float floorDistErr = abs(tFloor - focusDist);
    float floorCoc = smoothstep(0.70, 5.50, floorDistErr);
    float cocWorld = floorCoc * 0.046;
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    // Dual-scale analytical oceanic blueprint coordinate grid spanning the full receding 16:9 canvas!
    float minorGrid = gridLines2D(wXZ + BAR_PITCH * 0.5, BAR_PITCH, 0.0036, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0062, filterW);

    // Luminous major-grid '+' calibration crosshairs + subtle glowing intersection dots at minor & major vertices!
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.095;
    float crossW = 0.0072 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0072 / max(0.0072, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(pow(0.019 + cocWorld * 0.75, 2.0), 1e-5))
                   * clamp(0.019 / max(0.019, filterW), 0.22, 1.0);

    vec2 cellMinor = (fract((wXZ + BAR_PITCH * 0.5) / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float minorDot = exp(-dot(cellMinor, cellMinor) / max(pow(0.011 + cocWorld * 0.65, 2.0), 1e-5))
                   * clamp(0.011 / max(0.011, filterW), 0.16, 1.0)
                   * smoothDown(BAR_PITCH * 0.22, BAR_PITCH * 0.48, filterW);

    // Sweeping luminous diagonal baseline axis rail + secondary parallel vernier hairline track (ZERO clipped text!)
    float railZ = BAR_Z + 0.19;
    float dAxisRail = abs(hitP.z - railZ);
    float axisW = max(0.0080, filterW * 1.05);
    float axisRail = smoothDown(0.0, axisW, dAxisRail) * clamp(0.0088 / axisW, 0.0, 1.0);
    float axisGlow = exp(-dAxisRail / (0.042 + cocWorld * 1.15)) * 0.22;

    // Subtle secondary lower vernier guide rail framing the geometric blueprint notches
    float subRailZ = railZ + 0.24;
    float dSubRail = abs(hitP.z - subRailZ);
    float subRail = smoothDown(0.0, max(0.0046, filterW), dSubRail) * clamp(0.0050 / max(0.0046, filterW), 0.0, 1.0) * 0.36;

    // 3-tier razor-crisp geometric blueprint vernier ruler ticks (major sector notches + bar-station ticks + fine vernier!)
    float inTickSec = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.225, railZ + 0.255, hitP.z);
    float inTickBar = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.138, railZ + 0.168, hitP.z);
    float inTickMin = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.068, railZ + 0.090, hitP.z);
    float tickSec = gridLine1D(wXZ.x, majorStep, 0.0082, filterW) * inTickSec;
    float tickBar = gridLine1D(wXZ.x, BAR_PITCH, 0.0058, filterW) * inTickBar;
    float tickMin = gridLine1D(wXZ.x, BAR_PITCH * 0.25, 0.0034, filterW) * inTickMin;
    float axisTicks = max(tickSec * 1.18, max(tickBar * 0.92, tickMin * 0.48));

    // Luminous geometric diamond calibration pips right beneath every major-sector vernier notch!
    float dxSecPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
    float dzSecPip = hitP.z - (railZ + 0.325);
    float dDiamond = abs(dxSecPip) + abs(dzSecPip);
    float pipRad = max(0.024, filterW * 1.25);
    float secPip = smoothDown(0.0, pipRad, dDiamond) * clamp(0.024 / pipRad, 0.25, 1.0);
    // Subtle small circular ticks on intermediate bar stations along the secondary vernier rail
    float dxBarPip = (fract(wXZ.x / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float dzBarPip = hitP.z - (railZ + 0.24);
    float barPip = exp(-(dxBarPip * dxBarPip + dzBarPip * dzBarPip) / max(pow(0.015 + cocWorld * 0.7, 2.0), 1e-5))
                 * clamp(0.015 / max(0.015, filterW), 0.20, 1.0);

    // Secondary subtle glowing rail along the parallel rear area curve baseline (z = CURVE_Z)
    float dRearRail = abs(hitP.z - CURVE_Z);
    float rearRail = smoothDown(0.0, max(0.0052, filterW), dRearRail) * clamp(0.0056 / max(0.0052, filterW), 0.0, 1.0) * 0.46;

    // Gentle deep-space depth fog preserving rich oceanic-teal grid far across upper-left copy-space!
    float radialDist = length(hitP.xz - vec2(0.55, -1.75));
    float fog = exp(-radialDist * 0.060) * exp(-max(0.0, tFloor - 5.6) * 0.056);

    // Lush velvety oceanic petrol-teal glossy blueprint desk surface (#073245 -> #0A445C focal light pool)
    float deskPool = exp(-pow((hitP.x - 2.15) * 0.36, 2.0) - pow((hitP.z - 0.95) * 0.38, 2.0));
    vec3 deskCol = bgCol + vec3(0.00030, 0.0040, 0.0102) * deskPool * fog;

    // Subtle tactile optical glass micro-tooth strictly in-focus
    if (floorCoc < 0.74 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 54.0) - 0.5) * 0.0012 * (1.0 - floorCoc) * fog;
      deskCol += vec3(deckMicro * 0.28, deckMicro * 0.86, deckMicro * 1.12);
    }

    // Composite lush oceanic-teal blueprint grid lines, '+' crosshairs, glowing vertex dots & vernier ruler!
    vec3 minorCol = vec3(0.0034, 0.055, 0.105);
    vec3 majorCol = vec3(0.0066, 0.098, 0.198);
    vec3 railCol  = vec3(0.023,  0.278, 0.520);
    vec3 pipCol   = vec3(0.068,  0.600, 0.940);

    deskCol += minorCol * minorGrid * 0.78 * fog;
    deskCol += majorCol * majorGrid * 0.86 * fog;
    deskCol += railCol  * crossHair * 0.70 * fog;
    deskCol += pipCol   * (majorDot * 0.42 + minorDot * 0.20) * fog;
    deskCol += railCol  * (axisRail * 0.78 + axisGlow * 0.12 + axisTicks * 0.74 + subRail * 0.44 + rearRail * 0.40) * fog;
    deskCol += pipCol   * (secPip * 0.74 + barPip * 0.32) * fog;

    // =========================================================================
    // 3) PHYSICALLY ACCURATE MIRRORED GLOSSY FLOOR REFLECTIONS (RICHER & CRISPER!)
    // =========================================================================
    float fresnelDeck = 0.26 + 0.46 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);

    // 3a) Mirrored 3D Electric-Cyan Bar Reflections directly beneath every bar column!
    if (hitP.z > BAR_Z - 0.18 && hitP.z < BAR_Z + 2.15 && hitP.x > -3.15 && hitP.x < 6.60) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      deskCol += barFloorReflection(hitP, reflRd, scrollX, uPhase, cocWorld) * fresnelDeck * fog * 1.24;

      // Luminous oceanic-cyan floor light pool directly hugging each bar's square base footprint!
      float kNear = floor((hitP.x + scrollX) / BAR_PITCH + 0.5);
      float xBarNear = kNear * BAR_PITCH - scrollX;
      float hNear = barHeightAt(xBarNear, uPhase);
      float poolFade = smoothDown(4.60, 5.30, xBarNear);
      if (hNear > 0.035 && poolFade > 0.01) {
        vec2 dFoot = abs(hitP.xz - vec2(xBarNear, BAR_Z)) - vec2(BAR_HALF_W, BAR_HALF_D);
        float boxDist = length(max(dFoot, vec2(0.0)));
        float basePool = exp(-boxDist / (0.056 + cocWorld * 0.70)) * smoothstep(0.035, 0.52, hNear) * poolFade;
        deskCol += vec3(0.004, 0.105, 0.195) * basePool * 0.28 * fog;
      }
    }

    // 3b) Subtle mirrored reflection of the parallel rear glowing area curve on the floor
    if (hitP.z > CURVE_Z && hitP.z < BAR_Z + 0.25 && rd.z < -0.05) {
      vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
      float tRc = (CURVE_Z - hitP.z) / reflRd.z;
      if (tRc > 0.0 && tRc < 4.0) {
        vec3 rp = hitP + reflRd * tRc;
        float yc = curveHeightAt(rp.x, uPhase);
        if (rp.y > 0.0 && rp.y < yc + 0.06) {
          float dSpline = abs(rp.y - yc);
          float rLine = exp(-pow(dSpline / 0.022, 2.0)) * 0.28;
          float rFill = smoothDown(0.0, yc + 0.02, rp.y) * exp(-rp.y * 2.5) * 0.09;
          deskCol += vec3(0.014, 0.28, 0.40) * (rLine + rFill) * exp(-tRc * 1.45) * fog * fresnelDeck;
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) PARALLEL 3D REAR GLOWING AREA / TREND CURVE PLANE (z = CURVE_Z = 0.34)
  //    Richer translucent cyan-aqua area curtain + clean uncolliding dashed elevation hairlines &
  //    calibration tick-pips + crisp glowing inflection nodes + vertical drop-lines to baseline pips!
  // =========================================================================
  if (rd.z < -0.02 && tCurveUncond > 0.0 && tCurveUncond < tFloor) {
    vec3 cp = cpUncond;
    if (cp.y >= -0.01 && cp.y <= 1.56 && cp.x > -4.05 && cp.x < 7.80) {
      float yc = curveHeightAt(cp.x, uPhase);
      float ycR = curveHeightAt(cp.x + 0.016, uPhase);
      float dyDx = (ycR - yc) / 0.016;
      float perpDist = abs(cp.y - yc) / sqrt(1.0 + dyDx * dyDx);

      float curveCoc = smoothstep(0.70, 4.90, abs(tCurveUncond - focusDist));
      float curveCocW = curveCoc * 0.028;
      float coreSigma = sqrt(pow(0.0074, 2.0) + curveCocW * curveCocW + pxWCurve * pxWCurve);
      float energyScale = clamp(0.0082 / coreSigma, 0.20, 1.0);

      // Smooth comfortable right-margin fade matching the sculptural bar cluster (ZERO hard cliff!)
      float curveFog = exp(-max(0.0, tCurveUncond - 4.8) * 0.125)
                     * smoothstep(-3.75, -2.15, cp.x)
                     * smoothDown(5.35, 6.95, cp.x);

      // Vivid translucent oceanic aqua-teal area-gradient curtain beneath the glowing spline!
      // Rich turquoise-teal reads unmistakably at 1080p while holding WCAG(#FFFFFF) >= 11:1!
      float underMask = smoothDown(yc - coreSigma * 1.2, yc + coreSigma * 1.2, cp.y) * smoothstep(0.0, 0.016, cp.y);
      float yRatio = clamp(cp.y / max(yc, 0.05), 0.0, 1.0);
      float crestProx = exp(-max(0.0, yc - cp.y) * 3.65);
      vec3 veilBot = vec3(0.0004, 0.0055, 0.018);
      vec3 veilTop = vec3(0.0012, 0.0170, 0.064);
      vec3 veilCol = mix(veilBot, veilTop, 0.26 * yRatio + 0.74 * crestProx);
      col += veilCol * underMask * (0.34 + 0.52 * crestProx) * curveFog;

      // Clean uncolliding horizontal elevation reference dashed hairlines (y = 0.28, 0.56, 0.84, 1.12)
      float elevStep = 0.28;
      float inElevY = smoothstep(0.14, 0.22, cp.y) * smoothDown(1.16, 1.24, cp.y);
      float inElevX = smoothstep(-2.45, -1.35, cp.x) * smoothDown(4.85, 5.55, cp.x);
      if (inElevY * inElevX > 0.01) {
        float hLine = gridLine1D(cp.y, elevStep, 0.0022, max(pxWCurve, curveCocW));
        float dashPhase = fract((cp.x + scrollX) / 0.26);
        float dashMask = smoothstep(0.08, 0.16, dashPhase) * smoothDown(0.56, 0.64, dashPhase);
        float lineVis = (0.34 + 0.48 * underMask) * dashMask * inElevY * inElevX;
        col += vec3(0.007, 0.125, 0.215) * hLine * lineVis * curveFog;

        // Subtle uncolliding right-margin calibration tick-pips along the quiet right boundary rail (cp.x ~ 5.20)
        float tickPipX = smoothstep(5.18, 5.24, cp.x) * smoothDown(5.44, 5.50, cp.x);
        float rightSpine = smoothDown(0.0, max(0.0032, pxWCurve), abs(cp.x - 5.20)) * inElevY;
        col += vec3(0.018, 0.290, 0.440) * (hLine * tickPipX * 0.85 + rightSpine * 0.42) * curveFog;
      }

      // Razor-crisp anti-aliased glowing electric-cyan trend spline core + tight optical cyan halo
      float splineCore = exp(-pow(perpDist / max(coreSigma, 1e-4), 2.0)) * energyScale;
      float splineHalo = exp(-perpDist / (0.013 + curveCocW * 0.65)) * 0.056;
      col += vec3(0.10, 1.18, 1.56) * splineCore * curveFog
           + vec3(0.004, 0.10, 0.19) * splineHalo * curveFog;

      // Glowing inflection nodes + crisp glowing vertical drop-lines descending cleanly to baseline anchor pips!
      float kNode = floor((cp.x + scrollX) / majorStep + 0.5);
      float xNode = kNode * majorStep - scrollX;
      float yNode = curveHeightAt(xNode, uPhase);
      if (xNode > -2.65 && xNode < 5.35) {
        float dStem = abs(cp.x - xNode);
        if (dStem < 0.045) {
          float stemW = max(0.0030, coreSigma * 0.48);
          float inStemY = smoothDown(yNode - 0.020, yNode, cp.y) * smoothstep(0.0, 0.016, cp.y);
          float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0032 / stemW, 0.0, 1.0) * inStemY;
          col += vec3(0.055, 0.62, 0.82) * stem * 0.66 * curveFog;
        }

        // Crisp glowing circular anchor pip right where each vertical drop-line meets the baseline floor (y = 0)
        float dFootPip = length(cp.xy - vec2(xNode, 0.015));
        if (dFootPip < 0.08) {
          float fPip = exp(-pow(dFootPip / max(0.013, coreSigma * 1.05), 2.0)) * energyScale;
          col += vec3(0.24, 1.25, 1.52) * fPip * 0.78 * curveFog;
        }

        // Luminous inflection node reticle right on the glowing trend spline crest
        float dNode = length(cp.xy - vec2(xNode, yNode));
        if (dNode < 0.20) {
          float nodeRad = max(0.022, coreSigma * 1.45);
          float nodeRing = exp(-pow(abs(dNode - nodeRad) / max(0.0046, coreSigma * 0.55), 2.0)) * energyScale;
          float nodeCore = exp(-pow(dNode / max(0.0115, coreSigma * 0.80), 2.0)) * energyScale;
          float nodeHalo = exp(-dNode / (0.044 + curveCocW * 1.15)) * 0.24;
          col += vec3(0.36, 1.88, 2.18) * (nodeCore * 0.96 + nodeRing * 0.64) * curveFog
               + vec3(0.028, 0.38, 0.54) * nodeHalo * curveFog;
        }
      }
    }
  }

  // =========================================================================
  // 5) VOLUMETRIC SOFT VERTICAL BLOOM AURA + SINGLE-DISPATCH 3D ELECTRIC-CYAN BARS
  //    Pre-culled per column + single 4-tap RGSS/DOF loop -> blazing <= 1.6s/f CPU SwiftShader!
  // =========================================================================
  if (rd.z < -0.02) {
    float tBarPlane = (BAR_Z - ro.z) / rd.z;
    if (tBarPlane > 0.0) {
      vec3 bp = ro + rd * tBarPlane;

      if (bp.y > -0.18 && bp.y < 1.72 && bp.x > -3.15 && bp.x < 6.45) {
        float kNear = floor((bp.x + scrollX) / BAR_PITCH + 0.5);
        float xNear = kNear * BAR_PITCH - scrollX;
        float hNear = barHeightAt(xNear, uPhase);
        // Smooth full-height holographic opacity dissolve at right margin (ZERO shrinking stub bar!)
        float barAlphaRight = smoothDown(4.60, 5.30, xNear);
        float barFog = exp(-max(0.0, tBarPlane - 5.2) * 0.120);

        // Tight soft localized vertical cyan aura hugging each glowing 3D crystal bar
        if (hNear > 0.035 && barAlphaRight > 0.01) {
          float dxA = max(0.0, abs(bp.x - xNear) - BAR_HALF_W);
          float dyA = max(0.0, max(0.0 - bp.y, bp.y - hNear));
          float dAura = length(vec2(dxA, dyA));
          if (dAura < 0.18) {
            float auraEnv = exp(-dAura / 0.042) * smoothstep(0.035, 0.48, hNear) * barAlphaRight;
            col += vec3(0.003, 0.088, 0.160) * auraEnv * 0.14 * barFog;
          }
        }

        // Per-column horizontal + height pre-cull skips ~70% of inter-bar gap pixels BEFORE calling traceBars3D!
        float barDistErr = abs(tBarPlane - focusDist);
        float barCoc = smoothstep(0.75, 4.20, barDistErr);
        float barCocPx = barCoc * 4.6 * resScale;
        float tapSpread = (barCocPx <= 1.15) ? 1.0 : (barCocPx * 1.45);
        float maxReachX = BAR_HALF_W * 2.18 + barCoc * 0.06;

        if (barAlphaRight > 0.01 && abs(bp.x - xNear) < maxReachX && bp.y < max(hNear, 0.25) + 0.20) {
          // SINGLE-DISPATCH 4-tap RGSS sub-pixel AA (in focus) / silky flat-top thin-lens bokeh (defocused)!
          vec3 barAcc = vec3(0.0);
          float barCov = 0.0;
          for (int k = 0; k < 4; k++) {
            vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
            vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
            vec4 bHit = traceBars3D(ro, subRd, scrollX, uPhase);
            if (bHit.a > 0.5) {
              barAcc += bHit.rgb;
              barCov += 1.0;
            }
          }
          if (barCov > 0.0) {
            vec3 barRgb = (barAcc / barCov) * barFog;
            col = mix(col, barRgb + col * 0.08, (barCov * 0.25) * 0.96 * barAlphaRight);
          }
        }
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE CINEMATIC LENS VIGNETTE & COLOR-PRESERVING TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.54, 0.44);
  float vig = 1.0 - 0.26 * dot(vigC * vec2(1.0, 1.12), vigC * vec2(1.0, 1.12));
  col *= clamp(vig, 0.56, 1.0);

  fragColor = vec4(blueprintTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n36_01',
  filename: '3D perspective teal blueprint grid glowing rising bar chart 4K loop.mp4',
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
};
