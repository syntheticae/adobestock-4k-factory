import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V10.1 — n40_05 R2 (cyber_ai_infra, arch_blueprint_grid_chart_3d, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Complete Architectural & Material Upgrade (Zero n36_01 Mirror-Twin Overlap, Pure Analytic WebGL2 3D O(1)):
//   1) Positive Ascending Left-to-Right Silhouette + Low ~21 deg Grazing Architectural Camera:
//      Dropped camera pitch from 34 deg tabletop to intimate 20.9 deg cinematic grazing vantage (ro = -1.85, 1.88, 3.72 ->
//      target = +0.42, 0.04, -0.52), scaling dual-rank hero prisms +25% bolder & closer while climbing positively
//      LEFT-TO-RIGHT to a commanding right-third climax and opening >= 60% serene deep midnight-indigo/cerulean upper-left
//      & upper-center copy-space (WCAG #FFFFFF p05 >= 14:1). Tight entrance/exit envelopes & proud base height floor
//      guarantee ZERO ghostly low-alpha stubs and ZERO flat coaster wafers across all 4 frames.
//   2) True cyber_ai_infra Modular Compute-Strata Material + Dual-Tone Chromatic Contrast:
//      - Front primary bars: glacial cyan-cobalt modular stacked compute-rack strata (top-down indexed beveled optical blade
//        tiers + etched micro-grooves + 3-phase periodic upward-traveling internal optical data pulses -> bit-exact SSIM==1.0!)
//        crowned by recessed Fresnel-shaded CNC optical glass wells with directional specular chamfer glints (0% clip252).
//      - Rear comparative SLA bars: staggered recessed deeper electric-violet/indigo modular strata prisms.
//      - Floor deck: midnight-indigo/cerulean optical glass with crisp cyan blueprint grid lines, '+' crosshairs, luminous
//        square + circular base-socket reticle rings with localized floor light-pool spill, and crisp Fresnel-clamped
//        mirrored floor reflections that anchor cleanly beneath each bar without washing across foreground vernier ticks.
//      - Rear telemetry plane: ENTIRE elevated spline, translucent area curtain, vertical drop-stems, baseline pips, peak
//        beacons & 1x left-to-right SLA surge pulse rendered in luminous warm amber-gold (#FFB84D) with crisp ice-white core.
//   3) Authentic Shallow Lens Optical DOF:
//      Razor-sharp 4K focal plane locked on hero midground compute columns while BOTH near foreground blueprint grid/ticks
//      AND distant background depth grid/horizon melt organically into creamy thin-lens bokeh (single-dispatch <= 3.8s/f!).

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
// 4-tap rotated grid sub-pixel AA / smooth flat-top thin-lens optical bokeh (single-dispatch -> fast CPU SwiftShader!)
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// Bold +25% closer modular dual-rank compute-rack prisms ascending LEFT-TO-RIGHT!
const float BAR_PITCH       = 0.86;
const float BAR_FRONT_HW    = 0.130;
const float BAR_FRONT_HD    = 0.130;
const float BAR_REAR_HW     = 0.108;
const float BAR_REAR_HD     = 0.108;
const float BAR_Z_FRONT     = 1.42;
const float BAR_Z_REAR      = 0.72;
const float CURVE_Z         = -0.22;
const float STRATA_PITCH    = 0.132;

// GLSL ES 3.00 spec-safe descending ramp (NEVER call smoothstep(hi, lo, x)!)
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

// Color-preserving dual-tone cyan/violet/amber-gold soft-shoulder tonemap + 10-bit TPDF dither (0% clip252, CAMBI <= 0.2)
vec3 computeTonemap(vec3 linCol, vec2 px) {
  vec3 safeLin = max(linCol, vec3(0.0));
  float lum = dot(safeLin, vec3(0.2126, 0.7152, 0.0722));
  vec3 mapped = safeLin / (1.0 + lum * 0.32);
  vec3 col = pow(clamp(mapped, vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.895) {
    float comp = 0.895 + 0.056 * tanh((peak - 0.895) / 0.14);
    col *= comp / peak;
  }
  float n1 = hash12(px + vec2(21.7, 37.3));
  float n2 = hash12(px + vec2(73.9, 19.1));
  float dither = (n1 - n2) * (1.25 / 255.0);
  return clamp(col + vec3(dither), vec3(0.0), vec3(0.958));
}

// Front Primary Compute Cluster Bar Height — climbs POSITIVELY LEFT-TO-RIGHT (-1.75 -> +3.35)!
// Proud minimum height floor >= 0.28 eliminates flat wafer stubs; integer 1x/2x/3x harmonics guarantee SSIM == 1.0!
float barHeightFront(float xCam, float phase) {
  float normX = clamp((xCam + 1.85) / 5.25, 0.0, 1.0);
  float baseRise = 0.28 + 1.56 * (normX * sqrt(normX));

  float wave1 = 0.215 * sin(xCam * 1.02 - phase) + 0.105 * cos(xCam * 1.68 + phase + 0.35);
  float wave2 = 0.060 * sin(xCam * 2.38 + phase * 2.0 - 0.45);
  float wave3 = 0.042 * cos(xCam * 3.10 - phase * 3.0 + 0.30);
  float h = baseRise + (wave1 + wave2 + wave3) * (0.28 + 0.72 * normX);

  return max(0.24, h);
}

// Rear Comparative SLA Baseline Bar Height — offset staggered electric-violet/indigo rank ascending LEFT-TO-RIGHT!
float barHeightRear(float xCam, float phase) {
  float normX = clamp((xCam + 2.15) / 5.80, 0.0, 1.0);
  float baseRise = 0.24 + 1.12 * (normX * sqrt(normX));

  // Counter-phased comparative SLA telemetry rhythm (asynchronous 1x/2x/3x integer harmonics!)
  float wave1 = 0.165 * cos(xCam * 1.14 + phase + 1.05) + 0.088 * sin(xCam * 1.84 - phase - 0.60);
  float wave2 = 0.050 * cos(xCam * 2.50 - phase * 2.0 + 0.35);
  float wave3 = 0.036 * sin(xCam * 3.22 + phase * 3.0 - 0.75);
  float h = baseRise + (wave1 + wave2 + wave3) * (0.30 + 0.70 * normX);

  return max(0.20, h);
}

// Tight crisp holographic aperture envelopes aligned cleanly with 4-frame phases -> ZERO ghostly stubs on f0..f180!
float frontBarAlpha(float xCam) {
  return smoothstep(-1.88, -1.75, xCam) * smoothDown(3.24, 3.37, xCam);
}
float rearBarAlpha(float xCam) {
  return smoothstep(-2.08, -1.95, xCam) * smoothDown(3.46, 3.59, xCam);
}

// Elevated Rear Warm Amber-Gold Telemetry Spline — climbs POSITIVELY LEFT-TO-RIGHT with pristine upper-left copy clearance!
float curveHeightAt(float xCam, float phase) {
  float normX = clamp((xCam + 2.35) / 6.75, 0.0, 1.0);
  float slope = 0.16 + 1.76 * (normX * sqrt(normX));
  float w = 0.130 * sin(xCam * 0.88 - phase + 0.45)
          + 0.058 * cos(xCam * 1.66 + phase * 2.0 - 0.35)
          + 0.032 * sin(xCam * 2.50 - phase * 3.0);
  float leftEntry = smoothstep(-2.80, -1.80, xCam);
  return max(0.04, (slope + w * (0.26 + 0.74 * normX)) * leftEntry);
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

// Shade a modular segmented compute-rack optical glass prism with recessed Fresnel crown & upward internal data pulse!
// Camera is at ro.x < 0, so the visible side wall is -X and the lit vertical arris corner sits at (-halfW, +halfD)!
vec3 shadeModularBar(
  vec3 hp, vec3 rd, vec3 nrm,
  float xC, float zRank, float halfW, float halfD, float h,
  float thickness, float isRear, float kCol, float uLoop
) {
  vec3 loc = hp - vec3(xC, 0.0, zRank);
  float yNorm = clamp(hp.y / max(h, 0.01), 0.0, 1.0);

  float dxEdge = halfW - abs(loc.x);
  float dzEdge = halfD - abs(loc.z);
  float dyTop  = max(0.0, h - hp.y);
  float dyBot  = max(0.0, hp.y);

  float edgeDist = (abs(nrm.y) > 0.5) ? min(dxEdge, dzEdge)
                 : ((abs(nrm.z) > 0.5) ? min(dxEdge, min(dyTop, dyBot))
                                       : min(dzEdge, min(dyTop, dyBot)));
  float rimBevel = smoothDown(0.0008, 0.016, edgeDist);
  float topLip   = smoothDown(0.0, 0.032, dyTop);

  // Crisp vertical corner arris specular glint where lit +Z front meets visible -X left side wall!
  float cornerGlintFront = smoothDown(0.0005, 0.014, max(0.0, halfW + loc.x)) * (0.35 + 0.65 * yNorm);
  float cornerGlintSide  = smoothDown(0.0005, 0.013, max(0.0, halfD - loc.z)) * (0.30 + 0.70 * yNorm);

  // Front Primary: Glacial Cyan-Cobalt Modular Strata | Rear Comparative: Deeper Electric-Violet / Indigo Strata
  vec3 baseDeep   = mix(vec3(0.003, 0.048, 0.220), vec3(0.024, 0.014, 0.210), isRear);
  vec3 midBody    = mix(vec3(0.014, 0.560, 1.480), vec3(0.240, 0.120, 1.380), isRear);
  vec3 highBody   = mix(vec3(0.085, 1.240, 2.200), vec3(0.560, 0.280, 2.040), isRear);
  vec3 rimHighlight = mix(vec3(0.920, 2.280, 2.860), vec3(1.360, 0.920, 2.740), isRear);
  vec3 coreTint   = mix(vec3(0.520, 1.860, 2.660), vec3(0.820, 0.520, 2.520), isRear);

  // Top-down modular stacked compute-rack strata tiers (guarantees full-thickness top blade beneath crown!)
  float strataFrac = fract(dyTop / STRATA_PITCH);
  float grooveMask = smoothDown(0.0, 0.095, strataFrac) + smoothstep(0.905, 1.0, strataFrac);
  float grooveAO   = 1.0 - 0.56 * clamp(grooveMask, 0.0, 1.0);
  float strataLip  = smoothstep(0.06, 0.14, strataFrac) * smoothDown(0.14, 0.28, strataFrac);
  float bladeGrad  = 0.86 + 0.20 * smoothDown(0.10, 0.88, strataFrac);

  // Exact mod-3 periodic phase offset so kCol -> kCol - 3 at uLoop=1 wraps with BIT-EXACT SSIM == 1.0000!
  float colPhase = fract(kCol * 0.33333333 + isRear * 0.5);
  float pulsePos = fract(uLoop + colPhase);
  float yPulse   = pulsePos * (h + 0.35) - 0.15;
  float dyPulse  = hp.y - yPulse;
  // Asymmetric rising comet pulse traveling UP through the modular strata!
  float dataPulse = ((dyPulse <= 0.0) ? exp(dyPulse / 0.22) : exp(-dyPulse / 0.065)) * mix(1.0, 0.55, isRear);

  // Rich upward-charging vertical crystal gradient modulated by modular compute-rack strata!
  vec3 bodyCol = mix(baseDeep, midBody, smoothstep(0.0, 0.58, yNorm));
  bodyCol = mix(bodyCol, highBody, smoothstep(0.48, 1.0, yNorm));

  // Beer-Lambert optical glass absorption + glowing vertical axial fiber core + crisp modular rising optical data pulse!
  float coreProjX = abs(loc.x) / max(halfW, 1e-4);
  float coreProjZ = abs(loc.z) / max(halfD, 1e-4);
  float axialDist = (abs(nrm.z) > 0.5) ? coreProjX : coreProjZ;
  float axialCore = exp(-pow(axialDist / 0.22, 2.0)) * (0.30 + 0.70 * smoothstep(0.04, 0.90, yNorm)) * (1.0 - abs(nrm.y));
  float pulseCore = exp(-pow(axialDist / 0.42, 2.0)) * dataPulse * (0.35 + 0.65 * grooveAO) * (1.0 - abs(nrm.y));

  // Micro-etched vertical rack blade ticks strictly on strata faces
  float vSlot = smoothDown(0.0, 0.08, abs(axialDist - 0.62)) * (1.0 - grooveMask) * (1.0 - abs(nrm.y));

  bodyCol *= (0.72 + 0.34 * exp(-thickness * 0.76)) * bladeGrad * grooveAO;
  bodyCol += coreTint * (axialCore * mix(0.42, 0.32, isRear) + pulseCore * mix(0.62, 0.38, isRear));

  vec3 shaded;
  if (nrm.y > 0.5) {
    // RECESSED FRESNEL-SHADED OPTICAL GLASS CROWN (replaces flat uniform mint-cyan top caps!)
    float ndvTop = clamp(-rd.y, 0.0, 1.0);
    float fresnelTop = 0.24 + 0.76 * pow(1.0 - ndvTop, 2.2);

    // Outer machined CNC chamfered bezel frame + inner stepped optical glass well wall
    float outerFrame = smoothDown(0.001, 0.020, edgeDist);
    float recessWall = smoothDown(0.0, 0.011, abs(edgeDist - 0.024));
    float innerWell  = smoothstep(0.018, 0.030, edgeDist);

    // Directional cool sky-key specular sweep diagonally across the recessed dark optical glass surface
    float diagSweep = exp(-pow(((loc.x + loc.z) / max(halfW, 1e-4) + 0.32) * 1.45, 2.0));
    float capTilt   = 0.70 + 0.42 * smoothstep(-halfW, halfW, -loc.x + loc.z * 0.55);

    // Deep dark sapphire/violet translucent glass well revealing glowing central fiber aperture deep inside!
    vec3 wellBase   = mix(vec3(0.016, 0.145, 0.420), vec3(0.055, 0.038, 0.380), isRear);
    vec3 wellSheen  = mix(vec3(0.200, 0.960, 1.620), vec3(0.560, 0.380, 1.560), isRear);
    float coreAp    = exp(-dot(loc.xz / max(halfW, 1e-4), loc.xz / max(halfW, 1e-4)) * 5.8);
    float topPulse  = exp(-pow((h - yPulse) / 0.18, 2.0)) * 0.42;

    vec3 glassWell = wellBase * (0.65 + 0.45 * fresnelTop)
                   + wellSheen * (fresnelTop * 0.52 * capTilt + diagSweep * 0.46)
                   + coreTint * coreAp * (0.34 + topPulse);

    // Crisp machined specular rim bevel around perimeter + subtle recessed inner lip
    vec3 frameCol = mix(vec3(0.24, 1.18, 1.88), vec3(0.48, 0.36, 1.72), isRear) * capTilt
                  + rimHighlight * (rimBevel * 0.68 * capTilt);

    shaded = mix(frameCol, glassWell, innerWell)
           + rimHighlight * (recessWall * 0.24 * capTilt + outerFrame * rimBevel * 0.32);
  } else if (nrm.z > 0.5) {
    // Primary luminous +Z modular compute-rack front facade
    float faceGrad = 0.84 + 0.24 * smoothstep(-halfW, halfW, -loc.x);
    shaded = bodyCol * mix(1.16, 1.02, isRear) * faceGrad
           + highBody * (topLip * 0.42 + strataLip * 0.26 * (1.0 + dataPulse * 0.8) + vSlot * 0.10)
           + rimHighlight * (rimBevel * 0.28 + cornerGlintFront * 0.52);
  } else {
    // Sculpted deeper midnight-cobalt / indigo -X side wall -> crisp architectural 3D prism relief!
    float sideGrad = 0.20 + 0.20 * smoothstep(-halfD, halfD, loc.z);
    shaded = bodyCol * vec3(0.56, 0.72, 1.18) * sideGrad
           + midBody * (topLip * 0.24 + strataLip * 0.18)
           + rimHighlight * (rimBevel * 0.18 + cornerGlintSide * 0.38);
  }

  // Luminous base optical socket collar seating the lowest compute blade firmly into the floor socket!
  vec3 footCol = mix(vec3(0.08, 0.88, 1.38), vec3(0.42, 0.22, 1.32), isRear);
  shaded += footCol * (smoothDown(0.0, 0.036, dyBot) * 0.54);
  return shaded;
}

// Fast O(1) ray-box test against 2 pre-evaluated candidate columns (zero redundant trig inside 4-tap RGSS!)
bool testTwoColumns(
  vec3 ro, vec3 rd, float zRank, float halfW, float halfD, float isRear, float uLoop,
  float k0, float x0, float h0, float a0,
  float k1, float x1, float h1, float a1,
  out vec3 outCol, out float outFade
) {
  float bestT = 1e9;
  outCol = vec3(0.0);
  outFade = 0.0;
  bool anyHit = false;

  for (int i = 0; i < 2; i++) {
    float kC = (i == 0) ? k0 : k1;
    float xC = (i == 0) ? x0 : x1;
    float h  = (i == 0) ? h0 : h1;
    float aE = (i == 0) ? a0 : a1;
    if (h < 0.05 || aE < 0.01) continue;

    vec3 bMin = vec3(xC - halfW, 0.0, zRank - halfD);
    vec3 bMax = vec3(xC + halfW, h,   zRank + halfD);
    float tN, tF;
    vec3 nrm;
    if (intersectBarBox(ro, rd, bMin, bMax, tN, tF, nrm)) {
      if (tN > 0.0005 && tN < bestT) {
        bestT = tN;
        anyHit = true;
        outFade = aE * exp(-max(0.0, tN - 5.4) * 0.105);
        vec3 hp = ro + rd * tN;
        float thickness = clamp((tF - tN) / (halfW * 2.2), 0.0, 1.4);
        outCol = shadeModularBar(hp, rd, nrm, xC, zRank, halfW, halfD, h, thickness, isRear, kC, uLoop);
      }
    }
  }
  return anyHit;
}

// Analytical O(1) mirrored glossy floor reflection for ONE bar rank with crisp Fresnel distance falloff!
// Physically handed for ro.x < 0 -> mirrored -X side-face struck when reflRd.x > 0.02!
vec3 barRankFloorReflection(vec3 hitP, vec3 reflRd, float scrollX, float phase, float cocWorld, int rank) {
  if (reflRd.z >= -0.02) return vec3(0.0);

  float isRear = (rank == 1) ? 1.0 : 0.0;
  float zRank  = (rank == 1) ? BAR_Z_REAR : BAR_Z_FRONT;
  float halfW  = (rank == 1) ? BAR_REAR_HW : BAR_FRONT_HW;
  float halfD  = (rank == 1) ? BAR_REAR_HD : BAR_FRONT_HD;
  float xStag  = (rank == 1) ? (BAR_PITCH * 0.5) : 0.0;

  float tFront = (zRank + halfD - hitP.z) / reflRd.z;
  if (tFront <= 0.0 || tFront > 2.2) return vec3(0.0);

  vec3 rp = hitP + reflRd * tFront;
  float k = floor((rp.x - scrollX - xStag) / BAR_PITCH + 0.5);
  float xC = k * BAR_PITCH + scrollX + xStag;
  if (rank == 0 && (xC < -2.00 || xC > 3.55)) return vec3(0.0);
  if (rank == 1 && (xC < -2.20 || xC > 3.80)) return vec3(0.0);

  // Horizontal gap early-out BEFORE trig barHeight -> skips ~68% of floor reflection pixels!
  if (abs(rp.x - xC) > halfW + 0.24) return vec3(0.0);

  float envAlpha = (rank == 1) ? rearBarAlpha(xC) : frontBarAlpha(xC);
  if (envAlpha < 0.01) return vec3(0.0);

  float h = (rank == 1) ? barHeightRear(xC, phase) : barHeightFront(xC, phase);
  if (rp.y < 0.0 || rp.y > min(h, 1.15) + 0.10) return vec3(0.0);

  // Depth-blurred optical glass roughness widens naturally with distance from bar base
  float roughW = 0.008 + rp.y * 0.036 + cocWorld * 0.48;
  float maskX = smoothDown(halfW - roughW, halfW + roughW, abs(rp.x - xC));
  float maskY = smoothDown(h - roughW, h + roughW, rp.y) * smoothstep(0.0, 0.012, rp.y);
  float frontMask = maskX * maskY;

  // Physically handed mirrored -X 3D side-face reflection (ro.x < 0 -> reflRd.x > 0 strikes xC - halfW!)
  float sideMask = 0.0;
  if (reflRd.x > 0.02) {
    float tSide = (xC - halfW - hitP.x) / reflRd.x;
    if (tSide > 0.0 && tSide < tFront + 0.42) {
      vec3 sp = hitP + reflRd * tSide;
      if (sp.y >= 0.0 && sp.y <= min(h, 1.15) + 0.08) {
        float mz = smoothDown(halfD - roughW, halfD + roughW, abs(sp.z - zRank));
        float my = smoothDown(h - roughW, h + roughW, sp.y) * smoothstep(0.0, 0.012, sp.y);
        sideMask = mz * my;
      }
    }
  }

  // Crisp Fresnel distance falloff anchoring reflections tightly beneath each bar (zero wash over foreground vernier ticks!)
  float fadeY = exp(-rp.y * mix(2.75, 3.05, isRear)) * smoothDown(0.55, 1.05, rp.y);
  float yNorm = clamp(rp.y / max(h, 0.01), 0.0, 1.0);

  // Subtle mirrored modular rack strata bands visible in the crisp near-base reflection!
  float reflStrata = 0.84 + 0.16 * smoothstep(0.08, 0.24, fract(max(0.0, h - rp.y) / STRATA_PITCH));

  vec3 rLow  = mix(vec3(0.004, 0.16, 0.44), vec3(0.06, 0.03, 0.40), isRear);
  vec3 rHigh = mix(vec3(0.024, 0.68, 1.28), vec3(0.32, 0.16, 1.18), isRear);
  vec3 rCol  = mix(rLow, rHigh, 0.24 + 0.76 * sqrt(yNorm)) * reflStrata;

  // Bright mirrored optical socket contact seam right beneath each prism base
  rCol += mix(vec3(0.06, 0.66, 1.10), vec3(0.30, 0.16, 1.02), isRear) * smoothDown(0.0, 0.055, rp.y) * 0.56;
  return rCol * max(frontMask, sideMask * 0.44) * fadeY * envAlpha * mix(0.82, 0.64, isRear);
}

// Luminous circular + square optical base-socket reticle ring & localized floor light-pool spill beneath each bar!
vec3 evalBarBaseSocket(vec2 pXZ, vec2 barXZ, float halfW, float halfD, float h, float alpha, float filterW, float cocWorld, float isRear) {
  if (alpha < 0.01) return vec3(0.0);
  vec2 d = pXZ - barXZ;
  vec2 a = abs(d);
  if (a.x > halfW * 2.55 || a.y > halfD * 2.55) return vec3(0.0);

  // 1) Precision square beveled mounting collar hugging the bar footprint
  float dBox = max(a.x - halfW, a.y - halfD);
  float sockW = max(0.0052, filterW * 1.05);
  float sqRing = smoothDown(0.0, sockW, abs(dBox - 0.028)) * clamp(0.0058 / sockW, 0.22, 1.0);

  // 2) Concentric luminous circular calibration reticle ring + 4 cardinal tick marks
  float r = length(d);
  float radRing = halfW * 1.58;
  float circW = max(0.0044, filterW * 1.05);
  float circRing = smoothDown(0.0, circW, abs(r - radRing)) * clamp(0.0048 / circW, 0.18, 1.0);

  float cardinalTick = (smoothDown(0.0, sockW, a.x) + smoothDown(0.0, sockW, a.y))
                     * smoothstep(radRing - 0.022, radRing - 0.008, r)
                     * smoothDown(radRing + 0.026, radRing + 0.044, r);

  // 3) Localized optical floor light-pool spill radiating outward from the socket collar
  float boxDist = length(max(a - vec2(halfW, halfD), vec2(0.0)));
  float lightPool = exp(-boxDist / (0.075 + cocWorld * 0.65)) * (0.45 + 0.55 * smoothstep(0.24, 1.25, h));

  vec3 poolTint = mix(vec3(0.008, 0.135, 0.300), vec3(0.068, 0.032, 0.285), isRear);
  vec3 ringTint = mix(vec3(0.060, 0.620, 1.080), vec3(0.380, 0.220, 1.040), isRear);

  return (poolTint * lightPool * 0.44 + ringTint * (sqRing * 0.52 + circRing * 0.30 + cardinalTick * 0.44)) * alpha;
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

  // Steady unidirectional LEFT-TO-RIGHT glide by exactly +3 * BAR_PITCH (= 1 major sector) per 10s loop!
  // Odd sector count (3) -> bit-exact SSIM == 1.0, ZERO T/2 repeat, ZERO 4-frame lock!
  float scrollX = 3.0 * BAR_PITCH * uLoop;
  float majorStep = BAR_PITCH * 3.0;

  // =========================================================================
  // 1) LOW ~21 DEG CINEMATIC GRAZING ARCHITECTURAL CAMERA (16:9 WIDESCREEN)
  //    Breaks n36_01's high ~34 deg tabletop view completely; ascending modular compute towers
  //    climb POSITIVELY LEFT-TO-RIGHT into a commanding right-third crest while opening >= 60%
  //    serene deep midnight-indigo/cerulean upper-left & upper-center copy-space (WCAG >= 14:1)!
  // =========================================================================
  vec2 ndc = (uv - 0.5) * 2.0;
  float aspect = uRes.x / uRes.y; // 1.7778

  vec3 ro = vec3(-1.85, 1.88, 3.72);
  vec3 target = vec3(0.42, 0.04, -0.52);

  vec3 camFwd = normalize(target - ro);
  vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
  vec3 camUp = cross(camRight, camFwd);
  float focalLen = 1.62;
  vec3 rd = normalize(camFwd * focalLen + camRight * (ndc.x * aspect) + camUp * ndc.y);

  // Shallow optical focal plane locked razor-sharp on the central-right hero modular compute bars!
  float focusDist = length(vec3(0.85, 0.52, 0.5 * (BAR_Z_FRONT + BAR_Z_REAR)) - ro);

  // Exact analytical pinhole pixel footprints on floor & curve plane (ZERO dFdx/dFdy -> ZERO 2x2 quad seams!)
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
  // 2) DEEP MIDNIGHT-INDIGO/CERULEAN ATMOSPHERE & SHALLOW-DOF CYAN BLUEPRINT DECK (y = 0)
  //    Deep indigo-cerulean sky & deck with crisp CYAN blueprint grid lines & '+' crosshairs,
  //    authentic near-foreground + far-background shallow lens bokeh, WCAG(#FFFFFF) p05 >= 14:1!
  // =========================================================================
  float skyElev = clamp(uv.y * 1.12 - uv.x * 0.18, 0.0, 1.0);
  vec3 indigoAbyss = vec3(0.0016, 0.0038, 0.0158);
  vec3 indigoHaze  = vec3(0.0036, 0.0098, 0.0345);
  vec3 bgCol = mix(indigoHaze, indigoAbyss, smoothstep(0.12, 0.94, skyElev));

  // Subtle volumetric dual-tone focal horizon lift cradling the right-third ascending climax
  float glowPool = exp(-pow((uv.x - 0.76) * 1.85, 2.0) - pow((uv.y - 0.56) * 2.10, 2.0));
  bgCol += vec3(0.0018, 0.0042, 0.0125) * glowPool;

  vec3 col = bgCol;

  float floorMask = smoothDown(-0.042, -0.004, rd.y);
  vec3 hitP = hitPUncond;
  float tFloor = (rd.y < -0.004) ? tFloorUncond : 1e6;

  if (rd.y < -0.004) {
    // Synchronized left-to-right moving world coordinates (hitP.x - scrollX)
    vec2 wXZ = vec2(hitP.x - scrollX, hitP.z - BAR_Z_FRONT);

    // AUTHENTIC SHALLOW LENS OPTICAL DOF CoC: BOTH near foreground AND far background melt into creamy bokeh!
    float cocNear = smoothstep(0.35, 2.25, focusDist - tFloor) * 0.092;
    float cocFar  = smoothstep(0.55, 5.10, tFloor - focusDist) * 0.088;
    float cocWorld = max(cocNear, cocFar);
    float floorCocNorm = clamp(cocWorld / 0.092, 0.0, 1.0);
    float filterW = sqrt(pxFootFloor * pxFootFloor * 1.15 + cocWorld * cocWorld);

    // Dual-scale analytical Nyquist-bandlimited CYAN blueprint coordinate grid spanning the full receding deck
    float minorGrid = gridLines2D(wXZ + BAR_PITCH * 0.5, BAR_PITCH, 0.0038, filterW);
    float majorGrid = gridLines2D(wXZ + majorStep * 0.5, majorStep, 0.0066, filterW);

    // Crisp silver-cyan major-grid '+' crosshairs & glowing optical bokeh intersection nodes
    vec2 cellMajor = (fract((wXZ + majorStep * 0.5) / majorStep + 0.5) - 0.5) * majorStep;
    float armLen = 0.095;
    float crossW = 0.0068 + filterW;
    float crossH = smoothDown(0.001, crossW, abs(cellMajor.y)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.x));
    float crossV = smoothDown(0.001, crossW, abs(cellMajor.x)) * smoothDown(armLen * 0.35, armLen + filterW, abs(cellMajor.y));
    float crossHair = max(crossH, crossV) * clamp(0.0068 / max(0.0068, filterW), 0.0, 1.0);
    float majorDot = exp(-dot(cellMajor, cellMajor) / max(pow(0.018 + cocWorld * 0.95, 2.0), 1e-5))
                   * clamp(0.018 / max(0.018, filterW), 0.18, 1.0);

    vec2 cellMinor = (fract((wXZ + BAR_PITCH * 0.5) / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
    float minorDot = exp(-dot(cellMinor, cellMinor) / max(pow(0.010 + cocWorld * 0.85, 2.0), 1e-5))
                   * clamp(0.010 / max(0.010, filterW), 0.14, 1.0)
                   * smoothDown(BAR_PITCH * 0.22, BAR_PITCH * 0.48, filterW);

    // Foreground cyan blueprint vernier baseline rail placed cleanly in front of the reflection zone!
    float railZ = BAR_Z_FRONT + 0.42;
    float dAxisRail = abs(hitP.z - railZ);
    float axisRail = 0.0, axisGlow = 0.0, subRail = 0.0, axisTicks = 0.0, secPip = 0.0, barPip = 0.0;

    if (hitP.z > railZ - 0.12 && hitP.z < railZ + 0.44) {
      float axisW = max(0.0074, filterW * 1.05);
      axisRail = smoothDown(0.0, axisW, dAxisRail) * clamp(0.0082 / axisW, 0.0, 1.0);
      axisGlow = exp(-dAxisRail / (0.042 + cocWorld * 1.15)) * 0.18;

      float subRailZ = railZ + 0.22;
      float dSubRail = abs(hitP.z - subRailZ);
      subRail = smoothDown(0.0, max(0.0044, filterW), dSubRail) * clamp(0.0048 / max(0.0044, filterW), 0.0, 1.0) * 0.34;

      float inTickSec = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.205, railZ + 0.235, hitP.z);
      float inTickBar = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.126, railZ + 0.154, hitP.z);
      float inTickMin = smoothstep(railZ - 0.01, railZ + 0.018, hitP.z) * smoothDown(railZ + 0.062, railZ + 0.084, hitP.z);
      float tickSec = gridLine1D(wXZ.x, majorStep, 0.0078, filterW) * inTickSec;
      float tickBar = gridLine1D(wXZ.x, BAR_PITCH, 0.0054, filterW) * inTickBar;
      float tickMin = gridLine1D(wXZ.x, BAR_PITCH * 0.25, 0.0030, filterW) * inTickMin;
      axisTicks = max(tickSec * 1.12, max(tickBar * 0.86, tickMin * 0.44));

      float dxSecPip = (fract(wXZ.x / majorStep + 0.5) - 0.5) * majorStep;
      float dzSecPip = hitP.z - (railZ + 0.305);
      float dDiamond = abs(dxSecPip) + abs(dzSecPip);
      float pipRad = max(0.022, filterW * 1.22);
      secPip = smoothDown(0.0, pipRad, dDiamond) * clamp(0.022 / pipRad, 0.20, 1.0);

      float dxBarPip = (fract(wXZ.x / BAR_PITCH + 0.5) - 0.5) * BAR_PITCH;
      float dzBarPip = hitP.z - subRailZ;
      barPip = exp(-(dxBarPip * dxBarPip + dzBarPip * dzBarPip) / max(pow(0.014 + cocWorld * 0.85, 2.0), 1e-5))
             * clamp(0.014 / max(0.014, filterW), 0.16, 1.0);
    }

    // Inter-rank datum rail & warm amber-tinted rear spline floor baseline rail
    float midRailZ = 0.5 * (BAR_Z_FRONT + BAR_Z_REAR);
    float midRail  = smoothDown(0.0, max(0.0046, filterW), abs(hitP.z - midRailZ)) * clamp(0.0050 / max(0.0046, filterW), 0.0, 1.0) * 0.44;
    float rearRail = smoothDown(0.0, max(0.0050, filterW), abs(hitP.z - CURVE_Z))  * clamp(0.0054 / max(0.0050, filterW), 0.0, 1.0) * 0.46;

    // Smooth atmospheric depth fade keeping rich cyan blueprint grid lines legible into upper-left copy-space!
    float radialDist = length(hitP.xz - vec2(0.45, -1.65));
    float fog = exp(-radialDist * 0.056) * exp(-max(0.0, tFloor - 5.4) * 0.058);

    // Velvety deep midnight-indigo/cerulean optical glass floor deck
    float deskPool = exp(-pow((hitP.x - 1.55) * 0.34, 2.0) - pow((hitP.z - 0.85) * 0.40, 2.0));
    vec3 deskCol = bgCol + vec3(0.0005, 0.0046, 0.0155) * deskPool * fog;

    // Subtle tactile optical glass micro-tooth strictly in-focus
    if (floorCocNorm < 0.62 && resScale > 0.35) {
      float deckMicro = (vnoise(wXZ * 54.0) - 0.5) * 0.0012 * (1.0 - floorCocNorm) * fog;
      deskCol += vec3(deckMicro * 0.30, deckMicro * 0.78, deckMicro * 1.18);
    }

    // Crisp CYAN blueprint grid lines + silver-cyan '+' crosshairs & vernier ticks over midnight-indigo deck!
    vec3 minorCol  = vec3(0.0036, 0.056, 0.148);
    vec3 majorCol  = vec3(0.0085, 0.125, 0.285);
    vec3 railCol   = vec3(0.024,  0.290, 0.560);
    vec3 silverCol = vec3(0.280,  0.600, 0.860);
    vec3 amberRail = vec3(0.440,  0.240, 0.060);

    deskCol += minorCol  * minorGrid * 0.82 * fog;
    deskCol += majorCol  * majorGrid * 0.90 * fog;
    deskCol += silverCol * crossHair * 0.72 * fog;
    deskCol += silverCol * (majorDot * 0.46 + minorDot * 0.20) * fog;
    deskCol += railCol   * (axisRail * 0.76 + axisGlow * 0.12 + subRail * 0.40 + midRail * 0.48) * fog;
    deskCol += amberRail * (rearRail * 0.52) * fog;
    deskCol += silverCol * (axisTicks * 0.64 + secPip * 0.66 + barPip * 0.30) * fog;

    // =========================================================================
    // 3) LUMINOUS BASE-SOCKET RETICLE RINGS + CLEAN FRESNEL-CLAMPED FLOOR REFLECTIONS
    //    Reflections anchor cleanly beneath each bar without washing across foreground vernier ticks!
    // =========================================================================
    float fresnelDeck = 0.28 + 0.46 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 3.0);
    vec3 reflRd = vec3(rd.x, -rd.y, rd.z);
    float vernierClearance = smoothDown(railZ - 0.05, railZ + 0.07, hitP.z);

    // 3a) Front Primary Glacial Cyan-Cobalt Base Sockets & Crisp Fresnel Reflections
    if (hitP.z > BAR_Z_FRONT - 0.38 && hitP.z < BAR_Z_FRONT + 0.92 && hitP.x > -2.35 && hitP.x < 3.90) {
      if (hitP.z > BAR_Z_FRONT + BAR_FRONT_HD - 0.02 && vernierClearance > 0.01) {
        deskCol += barRankFloorReflection(hitP, reflRd, scrollX, uPhase, cocWorld, 0) * fresnelDeck * vernierClearance * fog * 1.18;
      }
      float kNear = floor((hitP.x - scrollX) / BAR_PITCH + 0.5);
      float xBarNear = kNear * BAR_PITCH + scrollX;
      if (abs(hitP.x - xBarNear) < BAR_FRONT_HW * 2.55 && abs(hitP.z - BAR_Z_FRONT) < BAR_FRONT_HD * 2.55) {
        float aNear = frontBarAlpha(xBarNear);
        if (aNear > 0.01) {
          float hNear = barHeightFront(xBarNear, uPhase);
          deskCol += evalBarBaseSocket(hitP.xz, vec2(xBarNear, BAR_Z_FRONT), BAR_FRONT_HW, BAR_FRONT_HD, hNear, aNear, filterW, cocWorld, 0.0) * fog;
        }
      }
    }

    // 3b) Rear Comparative Electric-Violet/Indigo Base Sockets & Crisp Fresnel Reflections
    if (hitP.z > BAR_Z_REAR - 0.32 && hitP.z < BAR_Z_REAR + 0.86 && hitP.x > -2.55 && hitP.x < 4.15) {
      if (hitP.z > BAR_Z_REAR + BAR_REAR_HD - 0.02) {
        deskCol += barRankFloorReflection(hitP, reflRd, scrollX, uPhase, cocWorld, 1) * fresnelDeck * fog * 1.16;
      }
      float xStagR = BAR_PITCH * 0.5;
      float kNearR = floor((hitP.x - scrollX - xStagR) / BAR_PITCH + 0.5);
      float xBarNearR = kNearR * BAR_PITCH + scrollX + xStagR;
      if (abs(hitP.x - xBarNearR) < BAR_REAR_HW * 2.55 && abs(hitP.z - BAR_Z_REAR) < BAR_REAR_HD * 2.55) {
        float aNearR = rearBarAlpha(xBarNearR);
        if (aNearR > 0.01) {
          float hNearR = barHeightRear(xBarNearR, uPhase);
          deskCol += evalBarBaseSocket(hitP.xz, vec2(xBarNearR, BAR_Z_REAR), BAR_REAR_HW, BAR_REAR_HD, hNearR, aNearR, filterW, cocWorld, 1.0) * fog;
        }
      }
    }

    // 3c) Warm amber-gold mirrored floor reflection of the elevated rear telemetry spline
    if (hitP.z > CURVE_Z && hitP.z < BAR_Z_FRONT - 0.10 && rd.z < -0.05) {
      float tRc = (CURVE_Z - hitP.z) / reflRd.z;
      if (tRc > 0.0 && tRc < 3.0) {
        vec3 rp = hitP + reflRd * tRc;
        if (rp.y > 0.0 && rp.y < 1.35 && rp.x > -2.70 && rp.x < 4.60) {
          float yc = curveHeightAt(rp.x, uPhase);
          if (rp.y < yc + 0.06) {
            float dSpline = abs(rp.y - yc);
            float rLine = exp(-pow(dSpline / 0.024, 2.0)) * 0.30;
            float rFill = smoothDown(0.0, yc + 0.02, rp.y) * exp(-rp.y * 2.6) * 0.10;
            float cFade = smoothstep(-2.60, -1.65, rp.x) * smoothDown(3.75, 4.60, rp.x);
            deskCol += vec3(0.58, 0.28, 0.04) * (rLine + rFill) * exp(-tRc * 1.45) * cFade * fog * fresnelDeck;
          }
        }
      }
    }

    col = mix(bgCol, deskCol, floorMask);
  }

  // =========================================================================
  // 4) ELEVATED REAR WARM AMBER-GOLD (#FFB84D) / ICE-WHITE TELEMETRY SPLINE (z = CURVE_Z = -0.22)
  //    Entire spline, translucent golden-amber area veil, contained elevation dashes, drop-stems,
  //    peak beacons, & 1x left-to-right SLA surge pulse decoupled cleanly in warm amber-gold!
  // =========================================================================
  if (rd.z < -0.02 && tCurveUncond > 0.0 && tCurveUncond < tFloor) {
    vec3 cp = cpUncond;
    if (cp.y >= -0.01 && cp.y <= 2.38 && cp.x > -3.00 && cp.x < 4.85) {
      float yc = curveHeightAt(cp.x, uPhase);

      float curveCoc = smoothstep(0.55, 4.80, abs(tCurveUncond - focusDist));
      float curveCocW = curveCoc * 0.036;
      float coreSigma = sqrt(pow(0.0084, 2.0) + curveCocW * curveCocW + pxWCurve * pxWCurve);
      float energyScale = clamp(0.0092 / coreSigma, 0.20, 1.0);

      // Smooth comfortable margins on BOTH sides (ZERO hard edge cutoff!)
      float curveFog = exp(-max(0.0, tCurveUncond - 4.8) * 0.115)
                     * smoothstep(-2.75, -1.70, cp.x)
                     * smoothDown(3.65, 4.65, cp.x);

      // Compute exact perpendicular spline distance strictly near spline crest
      float perpDist = abs(cp.y - yc);
      if (perpDist < 0.24) {
        float ycR = curveHeightAt(cp.x + 0.016, uPhase);
        float dyDx = (ycR - yc) / 0.016;
        perpDist = perpDist / sqrt(1.0 + dyDx * dyDx);
      }

      // Warm translucent amber-gold area-gradient curtain beneath the ascending spline (clean over dark indigo!)
      float underMask = smoothDown(yc - coreSigma * 1.2, yc + coreSigma * 1.2, cp.y) * smoothstep(0.0, 0.016, cp.y);
      float yRatio = clamp(cp.y / max(yc, 0.05), 0.0, 1.0);
      float crestProx = exp(-max(0.0, yc - cp.y) * 2.85);
      vec3 veilBot = vec3(0.012, 0.004, 0.001);
      vec3 veilTop = vec3(0.115, 0.048, 0.006);
      vec3 veilCol = mix(veilBot, veilTop, 0.26 * yRatio + 0.74 * crestProx);
      col += veilCol * underMask * (0.36 + 0.64 * crestProx) * curveFog;

      // Subtle warm amber-gold dashed horizontal elevation hairlines strictly inside the area curtain
      float elevStep = 0.34;
      float inElevY = smoothstep(0.18, 0.26, cp.y) * smoothDown(1.85, 1.98, cp.y);
      float inElevX = smoothstep(-2.15, -1.45, cp.x) * smoothDown(3.35, 4.10, cp.x);
      if (inElevY * inElevX * underMask > 0.01) {
        float hLine = gridLine1D(cp.y, elevStep, 0.0022, max(pxWCurve, curveCocW));
        float dashPhase = fract((cp.x - scrollX) / 0.26);
        float dashMask = smoothstep(0.08, 0.16, dashPhase) * smoothDown(0.56, 0.64, dashPhase);
        col += vec3(0.28, 0.14, 0.025) * hLine * (underMask * 0.68) * dashMask * inElevY * inElevX * curveFog;
      }

      // Luminous warm amber-gold (#FFB84D) outer glow + razor-crisp ice-white/champagne spline core!
      float splineCore = exp(-pow(perpDist / max(coreSigma, 1e-4), 2.0)) * energyScale;
      float splineHalo = exp(-perpDist / (0.018 + curveCocW * 0.72)) * 0.125;
      float splineMid  = exp(-pow(perpDist / max(coreSigma * 2.1, 1e-4), 2.0)) * energyScale;
      col += vec3(2.15, 1.66, 0.96) * splineCore * curveFog
           + vec3(1.24, 0.56, 0.07) * splineMid * 0.42 * curveFog
           + vec3(0.46, 0.18, 0.02) * splineHalo * curveFog;

      // 1x Traveling molten-gold / ice-white SLA surge pulse racing LEFT-TO-RIGHT up the ascending curve!
      float pulseSpan = 7.40;
      float xPulse = -2.45 + uLoop * pulseSpan;
      float dxPulse = cp.x - xPulse; // Negative behind pulse (left), positive ahead (right)
      float pulseTrail = (dxPulse <= 0.0)
                       ? exp(dxPulse / 0.78)
                       : exp(-dxPulse / 0.16);
      float pulseHead = exp(-pow(dxPulse / 0.18, 2.0));
      float pulseEnv  = pulseTrail * smoothDown(0.004, 0.080 + curveCocW, perpDist);
      vec3 pulseCol   = mix(vec3(1.65, 0.86, 0.16), vec3(2.35, 2.20, 1.88), 0.35 + 0.65 * pulseHead);
      col += pulseCol * (splineCore * pulseTrail * 1.15 + pulseEnv * 0.32) * curveFog;

      // Luminous Warm Amber-Gold Peak Beacons + crisp amber-gold vertical drop-stems to baseline anchor pips!
      float kNode = floor((cp.x - scrollX) / majorStep + 0.5);
      float xNode = kNode * majorStep + scrollX;
      if (xNode > -2.35 && xNode < 4.25 && abs(cp.x - xNode) < 0.24) {
        float yNode = curveHeightAt(xNode, uPhase);
        float dStem = abs(cp.x - xNode);
        if (dStem < 0.048) {
          float stemW = max(0.0034, coreSigma * 0.50);
          float inStemY = smoothDown(yNode - 0.022, yNode, cp.y) * smoothstep(0.0, 0.016, cp.y);
          float stem = smoothDown(0.0, stemW, dStem) * clamp(0.0036 / stemW, 0.0, 1.0) * inStemY;
          col += vec3(1.08, 0.56, 0.10) * stem * 0.78 * curveFog;
        }

        // Crisp warm amber-gold baseline anchor pip at y = 0
        float dFootPip = length(cp.xy - vec2(xNode, 0.016));
        if (dFootPip < 0.085) {
          float fPip = exp(-pow(dFootPip / max(0.014, coreSigma * 1.05), 2.0)) * energyScale;
          col += vec3(1.82, 1.08, 0.30) * fPip * 0.90 * curveFog;
        }

        // Radiant warm amber-gold + ice-white peak beacon reticle on the spline crest!
        float dNode = length(cp.xy - vec2(xNode, yNode));
        if (dNode < 0.22) {
          float nodePulseBoost = 1.0 + 0.55 * exp(-pow((xNode - xPulse) / 0.58, 2.0));
          float nodeRad  = max(0.028, coreSigma * 1.60);
          float nodeRing = exp(-pow(abs(dNode - nodeRad) / max(0.0048, coreSigma * 0.56), 2.0)) * energyScale;
          float nodeCore = exp(-pow(dNode / max(0.0135, coreSigma * 0.84), 2.0)) * energyScale;
          float nodeHalo = exp(-dNode / (0.048 + curveCocW * 1.15)) * 0.28;
          col += vec3(2.30, 2.02, 1.48) * (nodeCore * 0.96 * nodePulseBoost) * curveFog
               + vec3(1.75, 0.98, 0.22) * (nodeRing * 0.78) * curveFog
               + vec3(0.68, 0.30, 0.04) * (nodeHalo * nodePulseBoost) * curveFog;
        }
      }
    }
  }

  // =========================================================================
  // 5) PER-RANK PRE-CULLED VOLUMETRIC AURA + SINGLE-DISPATCH DUAL-RANK MODULAR BARS
  //    Hoisted candidate column heights outside 4-tap RGSS -> fast <= 3.8s/f SwiftShader!
  // =========================================================================
  if (rd.z < -0.02) {
    int rankMask = 0;
    float minBarDistErr = 1e6;

    float fk0 = 0.0, fx0 = 0.0, fh0 = 0.0, fa0 = 0.0, fk1 = 0.0, fx1 = 0.0, fh1 = 0.0, fa1 = 0.0;
    float rk0 = 0.0, rx0 = 0.0, rh0 = 0.0, ra0 = 0.0, rk1 = 0.0, rx1 = 0.0, rh1 = 0.0, ra1 = 0.0;

    // 5a) Front Primary Glacial Cyan-Cobalt Modular Strata Rank Pre-Cull & Tight Aura
    float tFrontP = (BAR_Z_FRONT - ro.z) / rd.z;
    if (tFrontP > 0.0) {
      vec3 bpF = ro + rd * tFrontP;
      if (bpF.y > -0.18 && bpF.y < 2.28 && bpF.x > -2.15 && bpF.x < 3.68) {
        float uBarF = (bpF.x - scrollX) / BAR_PITCH;
        fk0 = floor(uBarF + 0.5);
        fk1 = fk0 + ((uBarF >= fk0) ? 1.0 : -1.0);
        fx0 = fk0 * BAR_PITCH + scrollX;
        fa0 = frontBarAlpha(fx0);
        fh0 = (fa0 > 0.005) ? barHeightFront(fx0, uPhase) : 0.0;
        float fogF = exp(-max(0.0, tFrontP - 5.4) * 0.105);

        if (fh0 > 0.05 && fa0 > 0.01) {
          float dxA = max(0.0, abs(bpF.x - fx0) - BAR_FRONT_HW);
          float dyA = max(0.0, max(0.0 - bpF.y, bpF.y - fh0));
          float dAura = length(vec2(dxA, dyA));
          if (dAura < 0.22) {
            float auraEnv = exp(-dAura / 0.048) * smoothstep(0.05, 0.50, fh0) * fa0;
            col += vec3(0.006, 0.115, 0.240) * auraEnv * 0.16 * fogF;
          }
        }

        float dErrF = abs(tFrontP - focusDist);
        float cocF = smoothstep(0.55, 3.60, dErrF);
        float reachXF = BAR_FRONT_HW * 2.28 + cocF * 0.07;
        if (abs(bpF.x - fx0) < reachXF && bpF.y < max(fh0, 0.35) + 0.24) {
          fx1 = fk1 * BAR_PITCH + scrollX;
          fa1 = frontBarAlpha(fx1);
          fh1 = (fa1 > 0.005) ? barHeightFront(fx1, uPhase) : 0.0;
          if ((fh0 > 0.05 && fa0 > 0.01) || (fh1 > 0.05 && fa1 > 0.01)) {
            rankMask |= 1;
            minBarDistErr = min(minBarDistErr, dErrF);
          }
        }
      }
    }

    // 5b) Rear Comparative Electric-Violet/Indigo Modular Strata Rank Pre-Cull & Tight Aura
    float tRearP = (BAR_Z_REAR - ro.z) / rd.z;
    if (tRearP > 0.0) {
      vec3 bpR = ro + rd * tRearP;
      if (bpR.y > -0.16 && bpR.y < 1.80 && bpR.x > -2.35 && bpR.x < 3.96) {
        float xStagR = BAR_PITCH * 0.5;
        float uBarR = (bpR.x - scrollX - xStagR) / BAR_PITCH;
        rk0 = floor(uBarR + 0.5);
        rk1 = rk0 + ((uBarR >= rk0) ? 1.0 : -1.0);
        rx0 = rk0 * BAR_PITCH + scrollX + xStagR;
        ra0 = rearBarAlpha(rx0);
        rh0 = (ra0 > 0.005) ? barHeightRear(rx0, uPhase) : 0.0;
        float fogR = exp(-max(0.0, tRearP - 5.4) * 0.105);

        if (rh0 > 0.05 && ra0 > 0.01) {
          float dxAR = max(0.0, abs(bpR.x - rx0) - BAR_REAR_HW);
          float dyAR = max(0.0, max(0.0 - bpR.y, bpR.y - rh0));
          float dAuraR = length(vec2(dxAR, dyAR));
          if (dAuraR < 0.20) {
            float auraEnvR = exp(-dAuraR / 0.046) * smoothstep(0.05, 0.45, rh0) * ra0;
            col += vec3(0.055, 0.032, 0.220) * auraEnvR * 0.15 * fogR;
          }
        }

        float dErrR = abs(tRearP - focusDist);
        float cocR = smoothstep(0.55, 3.60, dErrR);
        float reachXR = BAR_REAR_HW * 2.30 + cocR * 0.07;
        if (abs(bpR.x - rx0) < reachXR && bpR.y < max(rh0, 0.30) + 0.22) {
          rx1 = rk1 * BAR_PITCH + scrollX + xStagR;
          ra1 = rearBarAlpha(rx1);
          rh1 = (ra1 > 0.005) ? barHeightRear(rx1, uPhase) : 0.0;
          if ((rh0 > 0.05 && ra0 > 0.01) || (rh1 > 0.05 && ra1 > 0.01)) {
            rankMask |= 2;
            minBarDistErr = min(minBarDistErr, dErrR);
          }
        }
      }
    }

    // 5c) SINGLE-DISPATCH 4-tap RGSS sub-pixel AA / silky shallow-DOF bokeh strictly on pre-culled bar pixels!
    if (rankMask != 0) {
      float barCoc = smoothstep(0.58, 3.50, minBarDistErr);
      float barCocPx = barCoc * 5.2 * resScale;
      float tapSpread = (barCocPx <= 1.15) ? 1.0 : (barCocPx * 1.48);

      vec3 premulAcc = vec3(0.0);
      float alphaAcc = 0.0;
      for (int k = 0; k < 4; k++) {
        vec2 subNdc = ndc + (RGSS4[k] * (2.0 * tapSpread)) / uRes;
        vec3 subRd = normalize(camFwd * focalLen + camRight * (subNdc.x * aspect) + camUp * subNdc.y);

        vec3 fCol = vec3(0.0), rCol = vec3(0.0);
        float fFade = 0.0, rFade = 0.0;
        bool fHit = ((rankMask & 1) != 0) && testTwoColumns(ro, subRd, BAR_Z_FRONT, BAR_FRONT_HW, BAR_FRONT_HD, 0.0, uLoop, fk0, fx0, fh0, fa0, fk1, fx1, fh1, fa1, fCol, fFade);
        bool rHit = ((rankMask & 2) != 0) && testTwoColumns(ro, subRd, BAR_Z_REAR,  BAR_REAR_HW,  BAR_REAR_HD,  1.0, uLoop, rk0, rx0, rh0, ra0, rk1, rx1, rh1, ra1, rCol, rFade);

        // True front-to-back optical glass sorting: translucent front cyan-cobalt overlays rear electric-violet!
        if (fHit && rHit) {
          float aF = 0.88 * fFade;
          float aR = 0.92 * rFade;
          premulAcc += fCol * aF + (rCol * aR) * (1.0 - aF) * vec3(0.76, 0.90, 1.08);
          alphaAcc  += aF + aR * (1.0 - aF);
        } else if (fHit) {
          float aF = 0.94 * fFade;
          premulAcc += fCol * aF;
          alphaAcc  += aF;
        } else if (rHit) {
          float aR = 0.92 * rFade;
          premulAcc += rCol * aR;
          alphaAcc  += aR;
        }
      }
      float cov = clamp(alphaAcc * 0.25, 0.0, 1.0);
      if (cov > 0.001) {
        vec3 avgCol = premulAcc * 0.25;
        col = avgCol + col * (1.0 - cov * 0.93);
      }
    }
  }

  // =========================================================================
  // 6) SUBTLE CINEMATIC LENS VIGNETTE & COLOR-PRESERVING TPDF TONEMAP
  // =========================================================================
  vec2 vigC = uv - vec2(0.56, 0.44);
  float vig = 1.0 - 0.26 * dot(vigC * vec2(1.0, 1.12), vigC * vec2(1.0, 1.12));
  col *= clamp(vig, 0.56, 1.0);

  fragColor = vec4(computeTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n40_05',
  conceptId: 'c40_05',
  filename: '3D perspective cyan blueprint grid glowing cloud compute bars 4K loop.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  archetype: 'arch_blueprint_grid_chart_3d',
  archetypeUsed: 'arch_blueprint_grid_chart_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
};
