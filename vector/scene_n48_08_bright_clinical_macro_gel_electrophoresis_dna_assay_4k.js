// Scene n48_08 (NonAI_048 — Concept c45_13, Pivot Replacement from Donor n46_01):
// Bright Clinical Macro 3D Gel Electrophoresis DNA Band Assay 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_gel_electrophoresis_lab | Genre: science_medical (Category 16)
// Lighting Grammar: L11_EDITORIAL_DAYLIGHT
// 5/6 Anti-Similarity Evolution vs Donor n46_01:
//   Axis 1 (Silhouette & Camera): Mirrored front-right macro camera placing a wide panoramic 10-lane
//     high-throughput micro-gel tray in the lower-left foreground with >= 5% left/bottom margins,
//     opening >= 52% spotless clinical daylight copy-space in the upper-right (WCAG >= 13:1).
//   Axis 2 (Palette & Chemistry): Clinical Multiplex 405nm Cobalt-Indigo reference ladder (Lane 9,
//     adjacent to calibration rail) + 532nm Royal-Violet markers + 488nm Diagnostic Cyan-Teal &
//     450nm Cerulean amplicons across 9 biological sample lanes (zero emerald/ruby overlap with n46_01).
//   Axis 3 (Materials & Hardware): Twin matte-charcoal dark-anodized aerospace aluminum electrode bridges
//     (cathode + anode), 4 lathe-turned brushed 24k gold terminal binding posts, dual mid-cassette
//     machined side clamping saddles with knurled thumb-knobs, dual-tier stepped clear borosilicate-glass
//     buffer reservoir rim & optical compression rails, twin platinum wires & dark-slate mm scale ticks.
//   Axis 4 (Lighting Grammar): L11_EDITORIAL_DAYLIGHT backlit clinical alabaster bench (#F3F7FB),
//     gliding overhead editorial softbox across wet agarose meniscus, upper-right key casting grounded
//     lower-left directional shadows cleanly away from upper-right copy-space.
//   Axis 5 (Motion Kinematics): 1x unidirectional odd-harmonic electrophoretic DNA migration across 10
//     lanes paired with a smooth +-1.15 deg closed-loop macro camera micro-parallax & softbox glide.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n48_08',
  conceptId: 'c45_13',
  title: 'Bright clinical macro 3D gel electrophoresis DNA band assay 4K',
  filename: 'Bright clinical macro 3D gel electrophoresis DNA band assay 4K.mp4',
  width: 3840,
  height: 2160,
  aspect: '16:9',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'science_medical',
  category: 16,
  archetype: 'arch_gel_electrophoresis_lab',
  archetypeUsed: 'arch_gel_electrophoresis_lab',
  lightingGrammar: 'L11_EDITORIAL_DAYLIGHT',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 85mm Macro Editorial Studio Camera & Wide 10-Lane Micro-Gel Cassette Dimensions
const float FOCAL      = 3.94;
const float GEL_HALF_X = 1.50;
const float GEL_Z0     = -1.02;
const float GEL_Z1     =  1.32;
const float GEL_Y0     =  0.056;
const float GEL_Y1     =  0.302; // ~9.8mm thick translucent frosted 1.5% TAE agarose slab
const float GEL_YMID   =  0.180; // Mid-gel suspended DNA fragment plane
const float IOR_GEL    =  1.345; // Hydrated agarose hydrogel refractive index
const float IOR_BORO   =  1.474; // Optical borosilicate 3.3 glass compression rails

const float LANE_PITCH =  0.288; // 10 lanes spanning x in [-1.44, +1.44]
const float WELL_Z0    = -0.90;
const float WELL_Z1    = -0.74;
const float WELL_HW    =  0.088;
const float WELL_YDYE  =  0.224; // Concave royal-indigo/violet loading dye meniscus
const float Z_PERIOD   =  2.22;  // Asymmetric 1x/loop unidirectional migration cycle (zero T/2 repeat)

// L11_EDITORIAL_DAYLIGHT Lighting Rig (upper-right-rear editorial softbox -> grounded lower-left shadows)
const vec3 L_KEY  = normalize(vec3( 0.48, 0.78, -0.40));
const vec3 L_FILL = normalize(vec3( 0.28, 0.82,  0.50));

// Clinical Multiplex Beer-Lambert Absorption Spectra (high-contrast brightfield laboratory DNA assay)
const vec3 SIG_PAL[4] = vec3[](
  vec3(7.95, 5.75, 0.46), // 0: 405nm Deep Cobalt-Indigo Reference DNA Ladder (#142CA6)
  vec3(3.45, 7.60, 0.72), // 1: 532nm Clinical Royal-Violet Marker (#6622BA)
  vec3(8.75, 1.12, 0.86), // 2: 488nm Diagnostic Cyan-Teal Sample Amplicon (#0690A4)
  vec3(7.70, 2.55, 0.30)  // 3: 450nm Cerulean-Ultramarine Amplicon (#1266CA)
);

// Packed Read-Only Const LUT: 10 lanes x 6 slots = 60 vec4(zPos, width, amp, palId)
// Authentic biological assay clustering: variable fragment spacing (3-4 crisp bands/sample lane + clean
// breathing space) & crisp 6-rung 405nm Cobalt-Indigo Reference Ladder in Lane 9 beside mm scale rail!
const vec4 BAND_LUT[60] = vec4[](
  // Lane 0: High-MW Cerulean + Cobalt doublet, wide gap, diagnostic Cyan-Teal low-MW band
  vec4(0.16, 0.026, 1.32, 3.0), vec4(0.42, 0.019, 0.96, 0.0), vec4(1.16, 0.028, 1.36, 2.0),
  vec4(1.78, 0.021, 0.98, 3.0), vec4(0.00, 0.020, 0.00, 0.0), vec4(0.00, 0.020, 0.00, 0.0),
  // Lane 1: Prominent Royal-Violet 532nm diagnostic amplicon pair + Cerulean control
  vec4(0.28, 0.028, 1.46, 1.0), vec4(0.98, 0.029, 1.42, 1.0), vec4(1.52, 0.022, 1.06, 2.0),
  vec4(1.96, 0.019, 0.86, 3.0), vec4(0.00, 0.020, 0.00, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 2: Diagnostic Cyan-Teal dominant PCR amplicon triad
  vec4(0.48, 0.029, 1.42, 2.0), vec4(0.86, 0.020, 1.04, 3.0), vec4(1.42, 0.028, 1.36, 2.0),
  vec4(0.00, 0.020, 0.00, 2.0), vec4(0.00, 0.020, 0.00, 2.0), vec4(0.00, 0.020, 0.00, 2.0),
  // Lane 3: Cerulean + Royal-Violet internal marker + deep Cobalt anchor
  vec4(0.22, 0.024, 1.18, 3.0), vec4(0.74, 0.029, 1.48, 1.0), vec4(1.62, 0.026, 1.24, 3.0),
  vec4(1.98, 0.018, 0.84, 0.0), vec4(0.00, 0.020, 0.00, 3.0), vec4(0.00, 0.020, 0.00, 3.0),
  // Lane 4: Mid-MW Cyan-Teal + Cobalt-Indigo clinical control doublet
  vec4(0.14, 0.022, 1.08, 0.0), vec4(0.56, 0.028, 1.38, 2.0), vec4(1.24, 0.027, 1.36, 2.0),
  vec4(1.80, 0.021, 0.96, 1.0), vec4(0.00, 0.020, 0.00, 2.0), vec4(0.00, 0.020, 0.00, 2.0),
  // Lane 5: Sharp Royal-Violet primary target + Cyan-Teal flank
  vec4(0.34, 0.026, 1.34, 1.0), vec4(1.14, 0.030, 1.46, 1.0), vec4(1.56, 0.022, 1.10, 3.0),
  vec4(0.00, 0.020, 0.00, 1.0), vec4(0.00, 0.020, 0.00, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 6: Cerulean-Ultramarine + Cyan-Teal low-MW separation
  vec4(0.20, 0.024, 1.12, 3.0), vec4(0.64, 0.027, 1.32, 3.0), vec4(1.44, 0.028, 1.40, 2.0),
  vec4(1.90, 0.020, 0.92, 3.0), vec4(0.00, 0.020, 0.00, 3.0), vec4(0.00, 0.020, 0.00, 3.0),
  // Lane 7: High-contrast Royal-Violet + Cobalt-Indigo verification cluster
  vec4(0.44, 0.028, 1.42, 1.0), vec4(0.92, 0.022, 1.08, 2.0), vec4(1.74, 0.026, 1.32, 1.0),
  vec4(0.00, 0.020, 0.00, 1.0), vec4(0.00, 0.020, 0.00, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 8: Cyan-Teal + Cerulean paired diagnostic amplicons
  vec4(0.26, 0.025, 1.28, 2.0), vec4(0.80, 0.025, 1.22, 3.0), vec4(1.22, 0.028, 1.38, 2.0),
  vec4(1.86, 0.020, 0.94, 0.0), vec4(0.00, 0.020, 0.00, 2.0), vec4(0.00, 0.020, 0.00, 2.0),
  // Lane 9: Outer-Right 1kb Reference DNA Ladder (6 crisp graded 405nm Cobalt-Indigo rungs next to mm scale!)
  vec4(0.10, 0.020, 1.32, 0.0), vec4(0.32, 0.017, 1.04, 0.0), vec4(0.60, 0.025, 1.52, 0.0),
  vec4(0.96, 0.018, 1.08, 0.0), vec4(1.36, 0.023, 1.38, 0.0), vec4(1.84, 0.019, 1.04, 0.0)
);

// Material IDs (register-lean 6 active materials -> minimal LLVM IR & blazing SwiftShader JIT!)
const int MAT_NONE         = 0;
const int MAT_ANODIZED     = 1; // Matte-charcoal aerospace aluminum bridges (+ integrated silicone seals) & clamp saddles
const int MAT_TURNED_CYL   = 2; // Lathe-turned brushed 24k gold terminal posts + knurled side thumb-knobs
const int MAT_BOROSILICATE = 3; // Clear beveled borosilicate optical compression rails
const int MAT_AGAROSE      = 4; // Hero wet translucent frosted agarose hydrogel slab
const int MAT_BUFFER       = 5; // Recessed liquid TAE buffer reservoir channels
const int MAT_BASELIP      = 6; // Lower stepped tier borosilicate reservoir rim & base floor

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

// Fast 3-multiply Blinn-Phong specular (zero log2/exp2 -> fast AVX2 SwiftShader)
float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s; return s * s;
}

// Fast Exact-Curve Clinical Daylight Shoulder (zero pow(), 0% clip252, CAMBI == 0)
vec3 fastPow04545(vec3 x) {
  vec3 c = max(x, vec3(1e-5));
  vec3 s = sqrt(c);
  vec3 q = sqrt(s);
  vec3 omq = 1.0 - q;
  return s * (1.0 + omq * (0.182 + 0.135 * omq));
}

vec3 daylightShoulder(vec3 linCol, vec2 px) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = lum;
  if (lum > 0.86) {
    float t = (lum - 0.86) / 0.19;
    float e2 = exp(-2.0 * t);
    mappedLum = 0.86 + 0.106 * ((1.0 - e2) / (1.0 + e2));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastPow04545(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.960) {
    float t = (peak - 0.960) / 0.056;
    float e2 = exp(-2.0 * t);
    srgb *= (0.960 + 0.018 * ((1.0 - e2) / (1.0 + e2))) / peak;
  }
  float n1 = hash12(px + vec2(23.17, 61.43));
  float n2 = hash12(px + vec2(83.71, 29.09));
  return clamp(srgb + vec3((n1 - n2) * (1.20 / 255.0)), vec3(0.0), vec3(0.978));
}

// Compact L11_EDITORIAL_DAYLIGHT Brightfield IBL (overhead gliding softbox + dark side studio flags)
vec3 sampleLabEnv(vec3 d, float phase) {
  vec3 env = mix(vec3(0.58, 0.64, 0.71), vec3(0.97, 0.985, 1.00), clamp(d.y * 0.74 + 0.34, 0.0, 1.0));
  float bx = d.x - (0.16 - 0.24 * sin(phase));
  float bz = d.z - (-0.18 + 0.14 * cos(phase));
  float topBox = smoothstep(0.46, 0.78, d.y) / (1.0 + 11.5 * (bx * bx + bz * bz));
  float sy = (d.y - 0.56) * 5.6;
  float strip = smoothstep(0.06, 0.50, d.z) / (1.0 + sy * sy + 3.8 * (d.x - 0.26) * (d.x - 0.26));
  env += vec3(1.72, 1.75, 1.78) * topBox + vec3(1.50, 1.55, 1.62) * strip;
  float nl2 = (d.x + 0.85) * (d.x + 0.85) * 15.0 + (d.y + 0.06) * (d.y + 0.06) * 6.0;
  float nr2 = (d.x - 0.84) * (d.x - 0.84) * 16.0 + (d.y + 0.08) * (d.y + 0.08) * 6.0;
  return max(env * (1.0 - 0.56 / (1.0 + nl2) - 0.62 / (1.0 + nr2)), vec3(0.04));
}

// Analytical Axis-Aligned Ray-Box Intersection
vec2 iBox(vec3 ro, vec3 invRd, vec3 bMin, vec3 bMax, out vec3 outN) {
  vec3 t0 = (bMin - ro) * invRd;
  vec3 t1 = (bMax - ro) * invRd;
  vec3 tMinV = min(t0, t1);
  vec3 tMaxV = max(t0, t1);
  float tN = max(max(tMinV.x, tMinV.y), tMinV.z);
  float tF = min(min(tMaxV.x, tMaxV.y), tMaxV.z);
  vec3 sgn = -sign(invRd);
  outN = sgn * step(tMinV.yzx, tMinV.xyz) * step(tMinV.zxy, tMinV.xyz);
  return vec2(tN, tF);
}

// Analytical Vertical Cylinder Intersection (24k gold terminal posts & side clamping thumb-knobs)
float iCylY(vec3 ro, vec3 rd, vec2 cenXZ, float rad, float y0, float y1, out vec3 outN) {
  vec2 oc = ro.xz - cenXZ;
  float a = dot(rd.xz, rd.xz);
  float b = dot(oc, rd.xz);
  float c = dot(oc, oc) - rad * rad;
  float tBest = 1e9;
  outN = vec3(0.0, 1.0, 0.0);

  if (a > 1e-6) {
    float disc = b * b - a * c;
    if (disc >= 0.0) {
      float tSide = (-b - sqrt(disc)) / a;
      if (tSide > 0.001) {
        float yHit = ro.y + rd.y * tSide;
        if (yHit >= y0 && yHit <= y1) {
          tBest = tSide;
          vec2 nXZ = normalize((ro.xz + rd.xz * tSide) - cenXZ);
          outN = vec3(nXZ.x, 0.0, nXZ.y);
        }
      }
    }
  }
  if (abs(rd.y) > 1e-5) {
    float tTop = (y1 - ro.y) / rd.y;
    if (tTop > 0.001 && tTop < tBest) {
      vec2 pXZ = ro.xz + rd.xz * tTop - cenXZ;
      if (dot(pXZ, pXZ) <= rad * rad) {
        tBest = tTop;
        outN = vec3(0.0, 1.0, 0.0);
      }
    }
  }
  return tBest;
}

// Analytic Distance from Ray to Finite Horizontal X-Segment (Twin Platinum Electrode Wires)
vec3 wireClosestPt(vec3 ro, vec3 rd, float yW, float zW, float x0, float x1, out float tRay) {
  vec2 dYZ = rd.yz;
  tRay = clamp(dot(vec2(yW, zW) - ro.yz, dYZ) / max(dot(dYZ, dYZ), 1e-6), 0.001, 30.0);
  vec3 pR = ro + rd * tRay;
  return vec3(clamp(pR.x, x0, x1), yW, zW);
}

// 2D Box SDF for Grounded Shadows, Contact AO & Recessed Well Apertures
float sdBox2D(vec2 p, vec2 bMin, vec2 bMax) {
  vec2 c = 0.5 * (bMin + bMax);
  vec2 h = 0.5 * (bMax - bMin);
  vec2 q = abs(p - c) - h;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Single-Pass Fused 10-Lane Multiplex DNA Band + Grounded Underside Beer-Lambert Caustic Evaluator
vec3 sampleDnaAndCaustic(vec2 xz, float dzCaustOff, float zShift, float coc) {
  if (xz.x < -1.46 || xz.x > 1.46 || xz.y < -0.82 || xz.y > 1.36) {
    return vec3(0.0);
  }
  float laneF = (xz.x + 1.44) / LANE_PITCH;
  int lane = int(floor(laneF));
  if (lane < 0 || lane > 9) return vec3(0.0);

  float uLocal = (fract(laneF) - 0.5) * 2.0;
  float au = abs(uLocal);
  if (au >= 0.88) return vec3(0.0);

  float blurCore  = coc * 0.034;
  float blurCaust = 0.044 + coc * 0.026;

  // Soft lateral Gaussian-quartic feathering (crisp electrophoretic bars, ZERO rectangular lane-box seams!)
  float lu = au / (0.66 + blurCore * 1.4);
  float lu2 = lu * lu;
  float xMaskCore  = (1.0 / (1.0 + 0.22 * lu2 + 1.90 * lu2 * lu2)) * smoothDown(0.66, 0.88, au);
  float luC = au / (0.72 + blurCaust * 1.4);
  float luC2 = luC * luC;
  float xMaskCaust = (1.0 / (1.0 + 0.28 * luC2 + 1.50 * luC2 * luC2)) * smoothDown(0.68, 0.88, au);

  // Strictly inside hydrogel assay stage (zero band or caustic spill into wells or buffer troughs!)
  float laneEnvCore  = smoothstep(-0.75, -0.58, xz.y) * smoothDown(1.02, 1.26, xz.y);
  float zCaustY      = xz.y + dzCaustOff;
  float laneEnvCaust = smoothstep(-0.75, -0.58, zCaustY) * smoothDown(1.02, 1.26, zCaustY);
  if (laneEnvCore + laneEnvCaust <= 0.001) return vec3(0.0);

  // Authentic subtle electrophoretic downward-leading "smile" meniscus (+0.0075*u2)
  float uNorm = clamp(uLocal / 0.68, -1.0, 1.0);
  float u2 = uNorm * uNorm;
  float zEval = xz.y + 0.0075 * u2;
  float gelGrain = 0.935 + 0.13 * vnoise(vec2(xz.x * 54.0, zEval * 40.0));
  float edgeThick = 1.0 + 0.11 * u2 * abs(uNorm);
  float wCoreEnv  = xMaskCore  * laneEnvCore  * edgeThick * gelGrain * 1.12;
  float wCaustEnv = xMaskCaust * laneEnvCaust * edgeThick * 0.44;

  vec3 sigTotal = vec3(0.0);
  int baseIdx = lane * 6;
  const float INV_ZP = 1.0 / Z_PERIOD;
  float zCaustEval = zEval + dzCaustOff;

  // 100% BRANCHLESS SIMD-VECTORIZED 6-BAND LOOP (O(1) per pixel regardless of 10 lanes!)
  for (int i = 0; i < 6; i++) {
    vec4 b = BAND_LUT[baseIdx + i];
    float zBase = -0.80 + b.x + zShift;

    // 1) Crisp suspended mid-gel DNA fragment (tight 0.60x leading front + soft 1.56x trailing agarose tail)
    float dz = (fract((zEval - zBase) * INV_ZP + 0.5) - 0.5) * Z_PERIOD;
    bool isTrail = (dz < 0.0);
    float wCore = (b.y + blurCore * 0.85) * (isTrail ? 1.56 : 0.60);
    float uC = abs(dz) / max(wCore, 1e-4);
    float uC2 = uC * uC;
    float att = b.y / max(b.y + blurCore * 0.80, 1e-4);
    float core = 1.0 / (1.0 + uC2 * (1.0 + 0.5 * uC2 + 0.1667 * uC2 * uC2));
    float halo = (isTrail ? 0.18 : 0.05) / (1.0 + uC2 * (isTrail ? 0.50 : 0.68));

    // 2) Soft diffused Beer-Lambert colored absorption caustic projected onto backlit transilluminator floor
    float dzC = (fract((zCaustEval - zBase) * INV_ZP + 0.5) - 0.5) * Z_PERIOD;
    float uK = abs(dzC) / max((b.y + blurCaust * 0.90) * (dzC < 0.0 ? 1.30 : 0.92), 1e-4);
    float uK2 = uK * uK;
    float attC = b.y / max(b.y + blurCaust * 0.72, 1e-4);
    float caust = 1.0 / (1.0 + uK2 * (1.0 + 0.5 * uK2));

    float dBand = ((core + halo) * att * wCoreEnv + caust * attC * wCaustEnv) * b.z;
    sigTotal += SIG_PAL[int(b.w + 0.5)] * dBand;
  }

  // Ultra-subtle feathered genomic trace strictly along lane center
  float centerFeath = pow4(max(1.0 - au * 1.28, 0.0));
  float smear = (0.009 + 0.004 * sin(zEval * 3.3 + float(lane) * 1.9)) * centerFeath;
  sigTotal += SIG_PAL[3] * (smear * 0.30 * wCoreEnv);
  return sigTotal;
}

// L11_EDITORIAL_DAYLIGHT Clinical Alabaster Bench (#F3F7FB target, WCAG >= 13.2:1, qCenterStd >= 4.2, 0% clip)
vec3 sampleBenchBase(vec2 uv, vec2 px) {
  // Backlit transilluminator illumination concentrated softly under lower-left cassette + crisp editorial falloff
  vec2 kd = (uv - vec2(0.34, 0.34)) * vec2(0.84, 1.04);
  float k2 = dot(kd, kd) * 1.08;
  float backlitDome = 1.0 / (1.0 + k2 + 0.5 * k2 * k2);

  // Graceful editorial daylight gradient sweeping across upper-right copy-space (prevents flat void, CAMBI == 0)
  float diagLight = smoothstep(1.22, -0.08, uv.x * 0.76 + uv.y * 0.62);
  vec2 td = (uv - vec2(0.68, 0.78)) * vec2(1.02, 1.24);
  float t2 = dot(td, td) * 1.12;
  float skylightSoft = 1.0 / (1.0 + t2 + 0.5 * t2 * t2);

  vec2 vd = (uv - vec2(0.42, 0.44)) * vec2(1.04, 1.10);
  float lumBase = (0.658 + 0.184 * backlitDome + 0.140 * diagLight + 0.052 * skylightSoft)
                * (1.0 - 0.090 * dot(vd, vd));

  // Sterile clinical editorial alabaster palette (#E8EFF7 -> #F7FAFD)
  vec3 col = mix(vec3(0.916, 0.946, 0.980), vec3(0.992, 0.996, 1.000), clamp(backlitDome * 0.64 + skylightSoft * 0.36, 0.0, 1.0)) * lumBase;

  // Fine matte anodized-ceramic bench micro-texture (zero moire, clean tactile editorial surface)
  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float gSoft = vnoise(gPx * 0.16 + vec2(7.3, 23.1)) - 0.5;
  col *= 1.0 + gSoft * 0.015;
  return col;
}

// Backlit Transilluminator Bench + Crisp Grounded Directional Lower-Left Shadow & Front-Right Contact AO
vec3 shadeTransilluminator(vec3 benchBase, vec2 pXZ, float coc) {
  float dTray = sdBox2D(pXZ, vec2(-1.82, -1.58), vec2(1.82, 1.81));
  if (dTray > 1.25) return benchBase;

  float dBridgeR = sdBox2D(pXZ, vec2(-1.78, -1.58), vec2(1.78, -1.24));
  float dBridgeF = sdBox2D(pXZ, vec2(-1.78,  1.53), vec2(1.78,  1.81));
  float dClampL  = sdBox2D(pXZ, vec2(-1.88, -0.04), vec2(-1.66, 0.32));
  float dClampR  = sdBox2D(pXZ, vec2( 1.66, -0.04), vec2( 1.88, 0.32));
  float dAll = min(min(dTray, dClampL), dClampR);

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.35);

  float dShRear  = sdBox2D(pXZ - shDir * 0.28, vec2(-1.78, -1.58), vec2(1.78, -1.24));
  float shRear   = smoothDown(-0.02, 0.18 + coc * 0.09, dShRear);
  float dShFront = sdBox2D(pXZ - shDir * 0.24, vec2(-1.78,  1.53), vec2(1.78,  1.81));
  float shFront  = smoothDown(-0.02, 0.18 + coc * 0.09, dShFront);
  float dShBody  = sdBox2D(pXZ - shDir * 0.22, vec2(-1.74, -1.24), vec2(1.74,  1.53));
  float shBody   = smoothDown(-0.02, 0.22 + coc * 0.10, dShBody);
  float dShClamp = sdBox2D(pXZ - shDir * 0.20, vec2(-1.88, -0.04), vec2(-1.66, 0.32));
  float shClamp  = smoothDown(-0.02, 0.15 + coc * 0.08, dShClamp);

  float contactAO = exp(-max(dAll, 0.0) / (0.052 + coc * 0.020)) * 0.64
                  + exp(-max(min(dBridgeR, dBridgeF), 0.0) / 0.075) * 0.36;
  float shadowMul = 1.0 - clamp(max(max(shRear * 0.50, shFront * 0.46), shClamp * 0.44) + shBody * 0.30 + contactAO * 0.62, 0.0, 0.76);
  return benchBase * mix(vec3(0.72, 0.79, 0.89), vec3(1.0), shadowMul);
}

// Compact 10-Box Analytic O(1) Ray-Cassette Intersector (Matches Donor n46_01 LLVM IR Footprint!)
int traceCassette(vec3 ro, vec3 rd, out float tHit, out vec3 nHit, out float edgeProx) {
  vec3 invRd = 1.0 / (rd + vec3(lessThan(abs(rd), vec3(1e-6))) * 1e-6);
  tHit = 1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  edgeProx = 1.0;
  int matId = MAT_NONE;

  vec3 nTmp;
  vec2 bb = iBox(ro, invRd, vec3(-1.90, 0.0, -1.60), vec3(1.90, 0.495, 1.83), nTmp);
  if (bb.x > bb.y || bb.y < 0.0) return MAT_NONE;

  // 1) Twin Precision Matte-Charcoal Dark-Anodized Aerospace Aluminum Bridges (+ integrated inner silicone seals)
  vec2 hBrR = iBox(ro, invRd, vec3(-1.78, 0.0, -1.58), vec3(1.78, 0.370, -1.24), nTmp);
  if (hBrR.x <= hBrR.y && hBrR.x > 0.001 && hBrR.x < tHit) {
    tHit = hBrR.x; nHit = nTmp; matId = MAT_ANODIZED;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(min(1.78 - abs(p.x), p.z + 1.58), 0.370 - p.y));
  }
  vec2 hBrF = iBox(ro, invRd, vec3(-1.78, 0.0, 1.53), vec3(1.78, 0.286, 1.81), nTmp);
  if (hBrF.x <= hBrF.y && hBrF.x > 0.001 && hBrF.x < tHit) {
    tHit = hBrF.x; nHit = nTmp; matId = MAT_ANODIZED;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(min(1.78 - abs(p.x), 1.81 - p.z), 0.286 - p.y));
  }

  // 2) Spatial Pre-Checked Side Clamping Saddles & Turned Cylinders (1 box + <=1 iCylY per ray!)
  float tCylPlane = (0.375 - ro.y) / min(rd.y, -1e-4);
  vec2 pCyl = ro.xz + rd.xz * tCylPlane;
  if (abs(pCyl.y - 0.14) < 0.52 && abs(pCyl.x) > 1.25) {
    float sx = (pCyl.x < 0.0) ? -1.0 : 1.0;
    vec3 cMin = (sx < 0.0) ? vec3(-1.88, 0.0, -0.04) : vec3(1.662, 0.0, -0.04);
    vec3 cMax = (sx < 0.0) ? vec3(-1.662, 0.258, 0.32) : vec3(1.88, 0.258, 0.32);
    vec2 hCl = iBox(ro, invRd, cMin, cMax, nTmp);
    if (hCl.x <= hCl.y && hCl.x > 0.001 && hCl.x < tHit) {
      tHit = hCl.x; nHit = nTmp; matId = MAT_ANODIZED;
      vec3 p = ro + rd * tHit;
      edgeProx = min(edgeProx, min(1.88 - abs(p.x), min(p.z + 0.04, 0.32 - p.z)));
    }
    if (abs(pCyl.y - 0.14) < 0.24 && abs(abs(pCyl.x) - 1.77) < 0.24) {
      float tSk = iCylY(ro, rd, vec2(sx * 1.77, 0.14), 0.076, 0.258, 0.358, nTmp);
      if (tSk < tHit) { tHit = tSk; nHit = nTmp; matId = MAT_TURNED_CYL; edgeProx = 0.0; }
    }
  } else if (abs(pCyl.y + 1.42) < 0.25 && abs(abs(pCyl.x) - 1.60) < 0.25) {
    vec2 cXZ = vec2(pCyl.x < 0.0 ? -1.60 : 1.60, -1.42);
    float tGp = iCylY(ro, rd, cXZ, 0.070, 0.370, 0.486, nTmp);
    if (tGp < tHit) { tHit = tGp; nHit = nTmp; matId = MAT_TURNED_CYL; edgeProx = 0.0; }
  } else if (abs(pCyl.y - 1.67) < 0.25 && abs(abs(pCyl.x) - 1.60) < 0.25) {
    vec2 cXZ = vec2(pCyl.x < 0.0 ? -1.60 : 1.60, 1.67);
    float tGp = iCylY(ro, rd, cXZ, 0.064, 0.286, 0.398, nTmp);
    if (tGp < tHit) { tHit = tGp; nHit = nTmp; matId = MAT_TURNED_CYL; edgeProx = 0.0; }
  }

  // 3) Upper-Tier Clear Beveled Borosilicate-Glass Optical Compression Rails (left & right)
  vec2 hBrL = iBox(ro, invRd, vec3(-1.66, 0.118, -1.24), vec3(-GEL_HALF_X, 0.336, 1.53), nTmp);
  if (hBrL.x <= hBrL.y && hBrL.x > 0.001 && hBrL.x < tHit) {
    tHit = hBrL.x; nHit = nTmp; matId = MAT_BOROSILICATE;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, p.x + 1.66);
  }
  vec2 hBrRg = iBox(ro, invRd, vec3(GEL_HALF_X, 0.118, -1.24), vec3(1.66, 0.336, 1.53), nTmp);
  if (hBrRg.x <= hBrRg.y && hBrRg.x > 0.001 && hBrRg.x < tHit) {
    tHit = hBrRg.x; nHit = nTmp; matId = MAT_BOROSILICATE;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, 1.66 - p.x);
  }

  // 4) Thick Translucent Frosted 10-Lane Agarose Hydrogel Slab (HERO!)
  vec2 hGel = iBox(ro, invRd, vec3(-GEL_HALF_X, GEL_Y0, GEL_Z0), vec3(GEL_HALF_X, GEL_Y1, GEL_Z1), nTmp);
  if (hGel.x <= hGel.y && hGel.x > 0.001 && hGel.x < tHit) {
    tHit = hGel.x; nHit = nTmp; matId = MAT_AGAROSE;
  }

  // 5) Glistening Recessed Liquid TAE Buffer Reservoir Channels (Cathode & Anode)
  vec2 hBufC = iBox(ro, invRd, vec3(-GEL_HALF_X, GEL_Y0, -1.24), vec3(GEL_HALF_X, 0.224, GEL_Z0), nTmp);
  if (hBufC.x <= hBufC.y && hBufC.x > 0.001 && hBufC.x < tHit) {
    tHit = hBufC.x; nHit = nTmp; matId = MAT_BUFFER;
  }
  vec2 hBufA = iBox(ro, invRd, vec3(-GEL_HALF_X, GEL_Y0, GEL_Z1), vec3(GEL_HALF_X, 0.214, 1.53), nTmp);
  if (hBufA.x <= hBufA.y && hBufA.x > 0.001 && hBufA.x < tHit) {
    tHit = hBufA.x; nHit = nTmp; matId = MAT_BUFFER;
  }

  // 6) Unified Lower-Tier Stepped Borosilicate Reservoir Rim & Base Plate (single box -> zero z-fight!)
  vec2 hBase = iBox(ro, invRd, vec3(-1.74, 0.0, -1.24), vec3(1.74, 0.118, 1.53), nTmp);
  if (hBase.x <= hBase.y && hBase.x > 0.001 && hBase.x < tHit) {
    tHit = hBase.x; nHit = nTmp; matId = MAT_BASELIP;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, 1.74 - abs(p.x));
  }

  return matId;
}

// Unified Physically-Based Optical Shading for All 10-Lane Cassette Assemblies + Twin Platinum Wires
vec3 shadeCassette(
  vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId,
  vec3 benchBase, float phase, float focusDist
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  // Genuine 85-100mm Macro Tilt-Shift Optical DOF: tack-sharp wells, scale rail & central multiplex lanes
  float coc = smoothstep(0.62, 2.35, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
  vec3 col = vec3(0.92);

  // =========================================================================
  // MAT 1: PRECISION MATTE-CHARCOAL ANODIZED AEROSPACE ALUMINUM BRIDGES (+ INTEGRATED SILICONE SEALS)
  // =========================================================================
  if (matId == MAT_ANODIZED) {
    vec3 N = nGeom;
    bool isRearBridge  = (p.z < -0.50);
    bool isFrontBridge = (p.z >  0.50);
    vec3 bMin = isRearBridge  ? vec3(-1.78, 0.0, -1.58)
              : (isFrontBridge ? vec3(-1.78, 0.0,  1.53)
                               : vec3(p.x < 0.0 ? -1.88 : 1.662, 0.0, -0.04));
    vec3 bMax = isRearBridge  ? vec3( 1.78, 0.370, -1.24)
              : (isFrontBridge ? vec3( 1.78, 0.286,  1.81)
                               : vec3(p.x < 0.0 ? -1.662 : 1.88, 0.258, 0.32));

    float bevelW = 0.028 + coc * 0.015;
    vec3 dMin = p - bMin;
    vec3 dMax = bMax - p;
    vec3 bTilt = vec3(
      smoothDown(0.0, bevelW, dMax.x) - smoothDown(0.0, bevelW, dMin.x),
      smoothDown(0.0, bevelW, dMax.y) - smoothDown(0.0, bevelW, dMin.y),
      smoothDown(0.0, bevelW, dMax.z) - smoothDown(0.0, bevelW, dMin.z)
    );
    float isChamfer = clamp(length(bTilt - N * dot(bTilt, N)), 0.0, 1.0);
    N = normalize(N + bTilt * 0.82);

    // Integrated inner dark-graphite silicone compression seal lip bordering buffer channels
    float isSeal = 0.0;
    if ((isRearBridge && p.z > -1.278 && abs(p.x) < GEL_HALF_X) || (isFrontBridge && p.z < 1.566 && abs(p.x) < GEL_HALF_X)) {
      isSeal = 1.0;
    }

    // Milled recessed conduit channel along top + horizontal CNC accent flute on vertical bridge walls!
    float grooveAO = 1.0;
    if (nGeom.y > 0.5 && (isRearBridge || isFrontBridge)) {
      vec2 gMin = isRearBridge ? vec2(-1.38, -1.48) : vec2(-1.38, 1.63);
      vec2 gMax = isRearBridge ? vec2( 1.38, -1.37) : vec2( 1.38, 1.73);
      float dGrv = sdBox2D(p.xz, gMin, gMax);
      float inGrv = smoothDown(-0.007, 0.008 + coc * 0.012, dGrv);
      float gw = dGrv / (0.010 + coc * 0.009);
      float grvWall = exp(-gw * gw);
      vec2 gGrad = normalize(vec2(
        clamp(p.x, gMin.x, gMax.x) - p.x,
        clamp(p.z, gMin.y, gMax.y) - p.z
      ) + vec2(0.0, 1e-4));
      N = normalize(N + vec3(gGrad.x, 0.0, gGrad.y) * grvWall * 0.46);
      grooveAO = mix(1.0, 0.54, inGrv);
    } else if (abs(nGeom.z) > 0.5 && (isRearBridge || isFrontBridge) && abs(p.x) < 1.62) {
      // Sculpted CNC anodized horizontal reveal flute along front/back fascia for Leica-grade hardware depth!
      float fCenter = isFrontBridge ? 0.150 : 0.210;
      float fy = (p.y - fCenter) / 0.016;
      float flute = exp(-fy * fy);
      N = normalize(N + vec3(0.0, -fy * flute * 0.48, 0.0));
      grooveAO = 1.0 - 0.34 * flute;
    }

    // Fine bead-blasted matte-anodized aerospace aluminum micro-grain (Nyquist-safe)
    float grainFreq = min(190.0, 0.22 / max(pxWorld, 1e-5));
    float grain = (vnoise(vec2(p.x * 18.0 + p.y * 22.0, p.z * grainFreq + p.x * grainFreq * 0.35)) - 0.5) * (1.0 - 0.72 * coc);
    N = normalize(N + vec3(grain * 0.026, grain * 0.020, grain * 0.030));

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    float diff = 0.24 + 0.54 * max(dot(N, L_KEY), 0.0) + 0.28 * max(dot(N, L_FILL), 0.0);

    // Rich deep matte-charcoal anodized slate (#1D232E) with bright diamond-cut gunmetal CNC chamfers
    vec3 anoBase = mix(vec3(0.068, 0.082, 0.106), vec3(0.24, 0.27, 0.32), isChamfer * 0.78) * grooveAO;
    anoBase = mix(anoBase, vec3(0.038, 0.046, 0.060), isSeal * 0.85);
    float specPow = mix(42.0, 230.0, isChamfer) * (1.0 - 0.56 * coc);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 10.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.8, 10.0));
    float fres = mix(0.18, 0.05, isSeal) + mix(0.66, 0.24, isSeal) * pow4(1.0 - ndv);

    float sw = (p.x * 0.52 + 0.82 * sin(phase)) * 1.40;
    float sweep = exp(-sw * sw);
    col = anoBase * diff * 0.64 + envR * anoBase * fres * 1.18;
    col += vec3(1.04, 1.08, 1.14) * (specK * mix(0.24, 1.65, isChamfer) + specF * mix(0.18, 1.12, isChamfer)) * (1.0 - isSeal * 0.72);
    col += vec3(0.36, 0.40, 0.46) * sweep * (0.10 + 0.20 * nGeom.y + 0.12 * max(nGeom.z, 0.0)) * (1.0 - isSeal);

    col *= (1.0 - 0.48 * smoothDown(0.0, 0.042, p.y));
    if (nGeom.y > 0.5) {
      if (isRearBridge || isFrontBridge) {
        float zP = isRearBridge ? -1.42 : 1.67;
        float dPL = length(p.xz - vec2(-1.60, zP) + L_KEY.xz * 0.044);
        float dPR = length(p.xz - vec2( 1.60, zP) + L_KEY.xz * 0.044);
        col *= (1.0 - 0.60 * smoothDown(0.070, 0.138 + coc * 0.018, min(dPL, dPR)));
      } else {
        float xK = p.x < 0.0 ? -1.77 : 1.77;
        float dK = length(p.xz - vec2(xK, 0.14) + L_KEY.xz * 0.036);
        col *= (1.0 - 0.56 * smoothDown(0.074, 0.134 + coc * 0.018, dK));
      }
    }

  // =========================================================================
  // MAT 2: UNIFIED LATHE-TURNED BRUSHED 24K GOLD TERMINAL POSTS & KNURLED SIDE THUMB-KNOBS
  // =========================================================================
  } else if (matId == MAT_TURNED_CYL) {
    bool isSideKnob = (abs(p.z) < 0.50);
    bool isRear = (p.z < 0.0);
    vec2 cXZ = isSideKnob
      ? vec2(p.x < 0.0 ? -1.77 : 1.77, 0.14)
      : vec2(p.x < 0.0 ? -1.60 : 1.60, isRear ? -1.42 : 1.67);
    float yBot = isSideKnob ? 0.258 : (isRear ? 0.370 : 0.286);
    float yTop = isSideKnob ? 0.358 : (isRear ? 0.486 : 0.398);
    float rad  = isSideKnob ? 0.076 : (isRear ? 0.070 : 0.064);
    float hLoc = p.y - yBot;
    float hSpan = yTop - yBot;

    vec2 dXZ = p.xz - cXZ;
    float rLoc = length(dXZ);
    float ang = atan(dXZ.y, dXZ.x);
    vec3 N = nGeom;
    float isDarkPart = isSideKnob ? 0.0 : (smoothDown(0.022, 0.029, hLoc) * (1.0 - step(0.5, nGeom.y)));
    float isGold = isSideKnob ? 0.0 : (1.0 - isDarkPart);
    float boreRecess = 0.0;

    if (nGeom.y > 0.5) {
      float crownCham = smoothstep(rad * 0.72, rad, rLoc);
      N = normalize(vec3(dXZ.x, 0.0, dXZ.y) * (crownCham * 10.0) + vec3(0.0, 1.0, 0.0));
      if (isSideKnob) {
        float hexA = mod(ang + PI / 6.0, PI / 3.0) - PI / 6.0;
        boreRecess = smoothDown(0.021, 0.031 + coc * 0.010, rLoc * cos(hexA));
        isGold = smoothstep(0.035, 0.043, rLoc) * smoothDown(0.064, 0.072, rLoc);
      } else {
        boreRecess = smoothDown(0.021, 0.030 + coc * 0.010, rLoc);
      }
    } else {
      float knurlFreq = isSideKnob ? 32.0 : 26.0;
      float knurlZone = isSideKnob
        ? (smoothstep(0.008, 0.022, hLoc) * smoothDown(hSpan - 0.018, hSpan - 0.006, hLoc))
        : (smoothstep(hSpan * 0.30, hSpan * 0.40, hLoc) * smoothDown(hSpan * 0.76, hSpan * 0.86, hLoc));
      float knurl = sin(ang * knurlFreq) * knurlZone * (1.0 - 0.76 * coc);
      float lathe = isSideKnob ? 0.0 : (sin(hLoc * min(300.0, 0.28 / max(pxWorld, 1e-5))) * (1.0 - 0.74 * coc) * (1.0 - isDarkPart));
      vec3 tang = normalize(vec3(-dXZ.y, 0.0, dXZ.x));
      N = normalize(N + tang * knurl * (isSideKnob ? 0.38 : 0.30) + vec3(0.0, lathe * 0.16, 0.0));
      if (isSideKnob) isGold = smoothstep(hSpan - 0.018, hSpan - 0.010, hLoc);
    }

    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    // High-contrast metallic studio-flag reflection response (eliminates butter-yellow plastic look!)
    vec3 envMetal = envR * envR * 1.18;
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(165.0 * (1.0 - 0.54 * coc), 16.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(115.0 * (1.0 - 0.54 * coc), 14.0));

    vec3 steelOrGold = mix(vec3(0.24, 0.28, 0.34), vec3(0.96, 0.72, 0.22), isGold);
    vec3 baseCol = mix(steelOrGold, vec3(0.036, 0.042, 0.054), max(isDarkPart, boreRecess));
    float metalMask = (1.0 - isDarkPart) * (1.0 - boreRecess);
    float fres = mix(0.06, 0.84, metalMask) + 0.16 * pow4(1.0 - ndv);
    col = mix(baseCol * 0.26, vec3(0.26, 0.16, 0.03), isGold * metalMask) * (0.38 + 0.62 * max(dot(N, L_KEY), 0.0))
        + envMetal * baseCol * fres * mix(0.28, 1.12, metalMask);
    col += mix(vec3(1.12, 1.18, 1.26), vec3(1.58, 1.26, 0.58), isGold) * (specK * 1.32 + specF * 0.68) * (1.0 - boreRecess);

  // =========================================================================
  // MAT 4 & 7: CLEAR BEVELED BOROSILICATE-GLASS OPTICAL COMPRESSION RAILS & DUAL-TIER RIM
  // =========================================================================
  } else if (matId == MAT_BOROSILICATE || matId == MAT_BASELIP) {
    vec3 N = nGeom;
    bool isRightRail = (p.x > GEL_HALF_X - 0.01 && matId == MAT_BOROSILICATE);
    bool isLeftRail  = (p.x < -GEL_HALF_X + 0.01 && matId == MAT_BOROSILICATE);
    float outerX = (matId == MAT_BASELIP) ? 1.74 : 1.66;
    float topY   = (matId == MAT_BASELIP) ? ((abs(p.x) > GEL_HALF_X - 0.01) ? 0.118 : GEL_Y0) : 0.336;
    float bevW   = 0.024 + coc * 0.013;

    float dTop  = max(topY - p.y, 0.0);
    float dOutX = abs(outerX - abs(p.x));
    float dInX  = (abs(p.x) > GEL_HALF_X - 0.01) ? abs(abs(p.x) - GEL_HALF_X) : 1.0;
    float dEndZ = min(abs(p.z - (-1.24)), abs(1.53 - p.z));
    float dCham = min(min(dOutX, dInX), dEndZ);
    float bevMask = max(smoothDown(0.0, bevW, dTop), smoothDown(0.0, bevW, dCham));

    if (nGeom.y > 0.5) {
      float sgnX = sign(p.x);
      vec3 edgeN = vec3(
        sgnX * (smoothDown(0.0, bevW, dOutX) - smoothDown(0.0, bevW, dInX)),
        0.0,
        smoothDown(0.0, bevW, abs(1.53 - p.z)) - smoothDown(0.0, bevW, abs(p.z + 1.24))
      );
      N = normalize(N + edgeN * 0.84);
    } else if (dTop < bevW) {
      N = normalize(N + vec3(0.0, smoothDown(0.0, bevW, dTop) * 0.84, 0.0));
    }

    vec3 rdIn = refract(rd, N, 1.0 / IOR_BORO);
    if (dot(rdIn, rdIn) < 0.01) rdIn = rd;
    float tToFloor = max((0.0 - p.y) / min(rdIn.y, -0.08), 0.02);
    vec2 pRefrXZ = p.xz + rdIn.xz * min(tToFloor, 1.2);
    vec3 transmitted = shadeTransilluminator(benchBase, pRefrXZ, coc + 0.12);

    // Side-view refraction through optical borosilicate compression rail into frosted hydrogel block!
    if (nGeom.y < 0.5 && p.y > GEL_Y0 && p.y < GEL_Y1 + 0.018) {
      float tToGel = isRightRail ? ((GEL_HALF_X - p.x) / min(rdIn.x, -0.08))
                   : (isLeftRail ? ((-GEL_HALF_X - p.x) / max(rdIn.x, 0.08)) : 10.0);
      if (tToGel > 0.0 && tToGel < 0.55) {
        vec3 pSide = p + rdIn * tToGel;
        if (pSide.y > GEL_Y0 && pSide.y < GEL_Y1 && pSide.z > GEL_Z0 && pSide.z < GEL_Z1) {
          float edgeFog = 0.36 + 0.24 * smoothstep(GEL_Y0, GEL_Y1, pSide.y);
          float tl = (GEL_Y1 - pSide.y) / 0.015;
          vec3 agaroseEdgeCol = vec3(0.72, 0.82, 0.90) + vec3(exp(-tl * tl) * 0.38);
          transmitted = mix(transmitted, agaroseEdgeCol, edgeFog);
        }
      }
    }

    // Authentic Borosilicate 3.3 Optical Glass Edge Depth (crystal-clear subtle flint aqua-slate TIR edge!)
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float isVert = 1.0 - step(0.5, nGeom.y);
    float thickPath = clamp((0.18 + 0.38 * isVert) / max(ndv, 0.22), 0.16, 1.32);
    vec3 boroTint = exp(-thickPath * vec3(0.32, 0.17, 0.15));

    // Dual-tier stepped contact line AO between upper rail (1.66) and lower recessed reservoir skirt (1.74)
    float stepAO = (matId == MAT_BASELIP && nGeom.y > 0.5)
      ? smoothDown(0.0, 0.032 + coc * 0.012, abs(abs(p.x) - 1.66)) * 0.54
      : 0.0;
    float clampAO = smoothDown(0.0, 0.045, sdBox2D(p.xz, vec2(p.x < 0.0 ? -1.88 : 1.66, -0.04), vec2(p.x < 0.0 ? -1.66 : 1.88, 0.32))) * 0.42;

    float seamDark = smoothDown(0.0, 0.019 + coc * 0.010, dInX) * 0.50
                   + smoothDown(0.0, 0.016 + coc * 0.008, dOutX) * isVert * 0.44
                   + smoothDown(0.0, 0.026, p.y) * isVert * 0.38
                   + stepAO + clampAO;
    vec3 body = transmitted * boroTint * (1.0 - clamp(seamDark, 0.0, 0.70));

    float fres = 0.046 + 0.94 * pow4(1.0 - ndv);
    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    float specPow = mix(125.0, 390.0, bevMask) * (1.0 - 0.56 * coc);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 16.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.85, 14.0));
    col = mix(body, envR, clamp(fres * mix(0.46, 0.88, bevMask), 0.05, 0.84));
    float rimGlint = bevMask * (0.44 + 0.56 * max(dot(N, normalize(vec3(0.32, 0.82, 0.48))), 0.0)) * (1.0 - 0.44 * coc);
    col += vec3(1.26, 1.32, 1.38) * (specK * mix(0.24, 1.56, bevMask) + specF * mix(0.16, 1.12, bevMask))
         + vec3(0.46, 0.52, 0.58) * rimGlint * 0.40;

    // Precision Laser-Etched Dark-Slate Millimeter Calibration Scale Ticks on Right Borosilicate Rail!
    // Directly adjacent to Lane 9 (Reference 405nm Cobalt-Indigo DNA Ladder), silky analytic AA!
    if (isRightRail && nGeom.y > 0.85 && p.z > -0.94 && p.z < 1.26) {
      float zMm = (p.z - (-0.82)) * 32.0;
      float f1  = abs(fract(zMm + 0.5) - 0.5) / 32.0;
      float f5  = abs(fract(zMm * 0.2 + 0.5) - 0.5) / 6.4;
      float f10 = abs(fract(zMm * 0.1 + 0.5) - 0.5) / 3.2;

      bool isMaj = (f10 < 0.011);
      bool isMed = (!isMaj && f5 < 0.011);
      float tickLen = isMaj ? 0.118 : (isMed ? 0.078 : 0.048);
      float tickHW  = isMaj ? 0.0068 : (isMed ? 0.0046 : 0.0032);
      float aaPad   = pxWorld * 1.45 + coc * 0.014;
      float effW    = max(tickHW, aaPad);
      float att     = clamp(tickHW / max(effW, 1e-4), 0.22, 1.0);

      float xRel  = p.x - (GEL_HALF_X + 0.018);
      float inLen = smoothstep(-aaPad * 0.6, aaPad * 0.8, xRel)
                  * smoothDown(tickLen - aaPad * 0.5, tickLen + aaPad * 1.1, xRel);
      float covT  = smoothDown(max(tickHW - aaPad * 0.5, 0.0), tickHW + aaPad * 0.9, f1) * inLen * att;

      float spineHW  = 0.0042;
      float spineEff = max(spineHW, aaPad);
      float covSpine = smoothDown(max(spineHW - aaPad * 0.5, 0.0), spineHW + aaPad * 0.9, abs(xRel))
                     * clamp(spineHW / max(spineEff, 1e-4), 0.24, 1.0) * 0.82;

      vec3 tickInk = isMaj ? vec3(0.018, 0.036, 0.082) : vec3(0.075, 0.120, 0.195);
      col = mix(col, tickInk, clamp(max(covT * (isMaj ? 0.96 : 0.86), covSpine), 0.0, 0.96));
    }

    // Analytic C0-continuous sub-pixel seam AA along inner borosilicate/gel/buffer borders!
    float aaSeamAc = pxWorld * 2.4 + coc * 0.012;
    float sAcIn = smoothDown(0.0, aaSeamAc, dInX);
    col = mix(col, vec3(0.68, 0.76, 0.84), sAcIn * 0.60);

  // =========================================================================
  // MAT 5: GLISTENING RECESSED LIQUID TAE BUFFER RESERVOIR CHANNELS (CATHODE & ANODE)
  // =========================================================================
  } else if (matId == MAT_BUFFER) {
    vec3 N = nGeom;
    float isCathode = (p.z < 0.0) ? 1.0 : 0.0;
    float dEdgeZ = (isCathode > 0.5) ? min(abs(p.z - (-1.24)), abs(GEL_Z0 - p.z)) : min(abs(p.z - GEL_Z1), abs(1.53 - p.z));
    float menSign = (isCathode > 0.5) ? ((p.z < -1.13) ? 1.0 : -1.0) : ((p.z < 1.425) ? 1.0 : -1.0);
    float menCurve = exp(-dEdgeZ / 0.028) * 0.48;
    N = normalize(vec3(0.0, 1.0, menSign * menCurve));

    vec3 rdIn = refract(rd, N, 1.0 / 1.333);
    vec2 pBed = p.xz + rdIn.xz * ((0.0 - p.y) / min(rdIn.y, -0.1));
    vec3 bedCol = benchBase * (isCathode > 0.5 ? vec3(0.52, 0.62, 0.74) : vec3(0.56, 0.67, 0.78));

    float grooveEdgeAO = smoothDown(0.0, 0.044, dEdgeZ) * 0.38;
    float zWire = (isCathode > 0.5) ? -1.132 : 1.420;
    float wireShZ = zWire - (L_KEY.z / max(L_KEY.y, 0.35)) * 0.16;
    float wd = (pBed.y - wireShZ) / 0.019;
    bedCol *= (1.0 - grooveEdgeAO) * (1.0 - exp(-wd * wd) * 0.68);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.032 + 0.92 * pow4(1.0 - ndv);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(220.0 * (1.0 - 0.55 * coc), 18.0));
    col = mix(bedCol, sampleLabEnv(reflect(rd, N), phase), clamp(fres * 0.68, 0.04, 0.66));
    col += vec3(1.26, 1.32, 1.38) * specK * (0.56 + 0.96 * menCurve);

    float aaSeamBuf = pxWorld * 2.4 + coc * 0.012;
    vec3 bufSeamCol = (isCathode > 0.5) ? vec3(0.54, 0.64, 0.76) : vec3(0.64, 0.74, 0.84);
    col = mix(col, bufSeamCol, smoothDown(0.0, aaSeamBuf, dEdgeZ) * 0.68);

  // =========================================================================
  // MAT 5: HERO WET TRANSLUCENT FROSTED 10-LANE AGAROSE HYDROGEL SLAB + 10 RECESSED WELLS
  // =========================================================================
  } else if (matId == MAT_AGAROSE) {
    bool inWell = false;
    float laneCenterX = 0.0;
    float dWellRim = 1.0;
    if (nGeom.y > 0.5 && p.x > -1.44 && p.x < 1.44 && p.z > WELL_Z0 - 0.05 && p.z < WELL_Z1 + 0.05) {
      float lf = (p.x + 1.44) / LANE_PITCH;
      int wIdx = clamp(int(floor(lf)), 0, 9);
      laneCenterX = -1.44 + (float(wIdx) + 0.5) * LANE_PITCH;
      dWellRim = sdBox2D(p.xz, vec2(laneCenterX - WELL_HW, WELL_Z0), vec2(laneCenterX + WELL_HW, WELL_Z1));
      if (dWellRim < 0.0) inWell = true;
    }

    if (inWell) {
      // EXACT O(1) 3D ANALYTIC INTERIOR INTERSECTION OF RECESSED 10-LANE COMB LOADING WELLS!
      vec3 wMin = vec3(laneCenterX - WELL_HW, WELL_YDYE, WELL_Z0);
      vec3 wMax = vec3(laneCenterX + WELL_HW, GEL_Y1,    WELL_Z1);
      float tDye = (WELL_YDYE - p.y) / min(rd.y, -1e-5);
      float tWall = 1e9;
      vec3 nWall = vec3(0.0, 1.0, 0.0);

      if (rd.x > 1e-5) {
        float tx = (wMax.x - p.x) / rd.x;
        if (tx > 0.0 && tx < tWall) { tWall = tx; nWall = vec3(-1.0, 0.0, 0.0); }
      } else if (rd.x < -1e-5) {
        float tx = (wMin.x - p.x) / rd.x;
        if (tx > 0.0 && tx < tWall) { tWall = tx; nWall = vec3(1.0, 0.0, 0.0); }
      }
      if (rd.z > 1e-5) {
        float tz = (wMax.z - p.z) / rd.z;
        if (tz > 0.0 && tz < tWall) { tWall = tz; nWall = vec3(0.0, 0.0, -1.0); }
      } else if (rd.z < -1e-5) {
        float tz = (wMin.z - p.z) / rd.z;
        if (tz > 0.0 && tz < tWall) { tWall = tz; nWall = vec3(0.0, 0.0, 1.0); }
      }

      if (tWall < tDye) {
        vec3 pW = p + rd * tWall;
        float depthNorm = clamp((GEL_Y1 - pW.y) / (GEL_Y1 - WELL_YDYE), 0.0, 1.0);
        float litWall = clamp(dot(nWall, L_KEY) * 0.58 + dot(nWall, L_FILL) * 0.34 + 0.32, 0.06, 1.0);
        vec3 wallBase = mix(vec3(0.22, 0.30, 0.48), vec3(0.76, 0.84, 0.94), litWall);
        wallBase = mix(wallBase, vec3(0.085, 0.055, 0.385), smoothstep(0.48, 1.0, depthNorm) * 0.86);
        float specW = fastSpec(max(dot(nWall, H_KEY), 0.0), 76.0) * (1.0 - 0.5 * depthNorm);
        col = wallBase + vec3(0.96, 1.00, 1.06) * specW * 0.42;
      } else {
        vec3 pD = p + rd * tDye;
        vec2 relW = (pD.xz - vec2(laneCenterX, 0.5 * (WELL_Z0 + WELL_Z1))) / vec2(WELL_HW, 0.5 * (WELL_Z1 - WELL_Z0));
        vec3 nMen = normalize(vec3(-relW.x * 0.60, 1.0, -relW.y * 0.60));
        float ndvM = clamp(dot(nMen, V), 0.0, 1.0);
        float fresM = 0.038 + 0.88 * pow4(1.0 - ndvM);
        float centerGlow = exp(-dot(relW, relW) * 0.68);
        // Deep clinical royal-indigo/violet loading dye meniscus seated cleanly inside recessed well
        vec3 dyeBody = mix(vec3(0.036, 0.022, 0.185), vec3(0.145, 0.105, 0.545), centerGlow);
        float specM = fastSpec(max(dot(nMen, H_KEY), 0.0), max(220.0 * (1.0 - 0.55 * coc), 18.0));
        float specF = fastSpec(max(dot(nMen, H_FILL), 0.0), max(160.0 * (1.0 - 0.55 * coc), 16.0));
        col = mix(dyeBody, sampleLabEnv(reflect(rd, nMen), phase), clamp(fresM * 0.54, 0.04, 0.50));
        col += vec3(1.24, 1.30, 1.38) * (specM * 1.12 + specF * 0.68);
      }

      float rw = dWellRim / max(pxWorld * 1.35 + coc * 0.006, 0.0028);
      col = mix(col, vec3(0.92, 0.96, 1.00), exp(-rw * rw) * 0.52);
    } else {
      // TOP OR VERTICAL SURFACE OF WET TRANSLUCENT FROSTED 10-LANE AGAROSE HYDROGEL SLAB
      vec3 N = nGeom;
      float wellRimMask = 0.0;
      float edgeChamMask = 0.0;

      if (nGeom.y > 0.5) {
        float wN1 = vnoise(p.xz * 6.8 + vec2(3.4, 7.1)) - 0.5;
        float wN2 = vnoise(p.xz * 6.8 + vec2(17.6, 12.9)) - 0.5;
        N = normalize(vec3(wN1 * 0.017, 1.0, wN2 * 0.017));

        if (dWellRim < 0.044) {
          float rimW = 0.015 + coc * 0.009;
          wellRimMask = smoothDown(0.0, rimW, dWellRim);
          vec2 cW = vec2(laneCenterX, 0.5 * (WELL_Z0 + WELL_Z1));
          vec2 hW = vec2(WELL_HW, 0.5 * (WELL_Z1 - WELL_Z0));
          vec2 qW = p.xz - cW;
          vec2 outDir = normalize(qW - clamp(qW, -hW, hW) + vec2(1e-5));
          N = normalize(N - vec3(outDir.x, 0.0, outDir.y) * wellRimMask * 0.64);
        }

        float dEdge = min(min(GEL_HALF_X - abs(p.x), p.z - GEL_Z0), GEL_Z1 - p.z);
        if (dEdge < 0.036) {
          edgeChamMask = smoothDown(0.0, 0.034, dEdge);
          vec2 eDir = vec2(
            (GEL_HALF_X - abs(p.x) < 0.034) ? sign(p.x) : 0.0,
            (p.z - GEL_Z0 < 0.034) ? -1.0 : ((GEL_Z1 - p.z < 0.034) ? 1.0 : 0.0)
          );
          N = normalize(N + vec3(eDir.x, 0.0, eDir.y) * edgeChamMask * 0.54);
        }
      }

      // TRUE SNELL REFRACTION THROUGH AGAROSE HYDROGEL (IOR = 1.345) TO MID-GEL MULTIPLEX BANDS & BACKLIT BED
      vec3 rdRefr = refract(rd, N, 1.0 / IOR_GEL);
      if (dot(rdRefr, rdRefr) < 0.01) rdRefr = rd;
      float rdySafe = min(rdRefr.y, -0.08);

      float tBed = (0.0 - p.y) / rdySafe;
      vec2 pBedXZ = p.xz + rdRefr.xz * clamp(tBed, 0.02, 0.92);
      vec3 backlitBed = benchBase * vec3(1.03, 1.045, 1.055);

      // Grounded shadows cast by the 10 recessed dye-filled loading wells onto backlit transilluminator bed
      vec2 pWellSh = pBedXZ + (L_KEY.xz / max(L_KEY.y, 0.35)) * 0.14;
      if (pWellSh.x > -1.46 && pWellSh.x < 1.46 && pWellSh.y > WELL_Z0 - 0.10 && pWellSh.y < WELL_Z1 + 0.10) {
        float lfW = (pWellSh.x + 1.44) / LANE_PITCH;
        float wCtr = -1.44 + (floor(lfW) + 0.5) * LANE_PITCH;
        float dWSh = sdBox2D(pWellSh, vec2(wCtr - WELL_HW, WELL_Z0), vec2(wCtr + WELL_HW, WELL_Z1));
        backlitBed *= mix(vec3(1.0), vec3(0.66, 0.72, 0.89), smoothDown(-0.015, 0.060, dWSh) * 0.56);
      }

      // Single-pass fused mid-gel multiplex DNA bands (y = GEL_YMID) + underside Beer-Lambert caustics (y = 0)
      float zShift = (phase / TAU) * Z_PERIOD;
      float tMid = (GEL_YMID - p.y) / rdySafe;
      vec2 pMidXZ = p.xz + rdRefr.xz * clamp(tMid, 0.0, 0.55);
      float dzCaustOff = (pBedXZ.y + (L_KEY.z / max(L_KEY.y, 0.35)) * 0.080) - pMidXZ.y;
      vec3 totalDnaSig = sampleDnaAndCaustic(pMidXZ, dzCaustOff, zShift, coc);
      vec3 bandTrans = exp(-totalDnaSig);

      float slabPath = clamp((p.y - GEL_Y0) / max(abs(rdySafe), 0.22), 0.05, 0.88);
      vec3 gelTint = exp(-slabPath * vec3(0.24, 0.16, 0.09));
      vec3 gelBody = backlitBed * gelTint * bandTrans;

      float colloidMicro = vnoise(p.xz * 28.0 + vec2(5.1, 14.3)) * 0.017;
      vec3 colloidScatter = vec3(0.86, 0.91, 0.97) * (0.052 + 0.042 * slabPath + colloidMicro);
      gelBody = mix(gelBody, colloidScatter + gelBody * 0.88, 0.22);

      if (nGeom.y < 0.5) {
        float sideShade = 0.72 + 0.28 * max(dot(N, L_KEY), 0.0);
        float yGrad = smoothstep(GEL_Y0, GEL_Y1, p.y);
        gelBody = mix(gelBody * sideShade, vec3(0.66, 0.76, 0.88) * sideShade, 0.44 + 0.14 * (1.0 - yGrad));
      }

      // L11_EDITORIAL_DAYLIGHT WET HYDROGEL OPTICS: Glossy Fresnel + gliding overhead editorial softbox sheen
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fres = 0.034 + 0.90 * pow4(1.0 - ndv);
      vec3 envR = sampleLabEnv(reflect(rd, N), phase);

      float glideCoord = (-p.x * 0.40 + p.z * 0.36) - 0.90 * sin(phase);
      float g2 = glideCoord * glideCoord * 1.15;
      float wetBroadSheen = (1.0 / (1.0 + g2 + 0.5 * g2 * g2)) * step(0.5, nGeom.y);
      float ge = (glideCoord - 0.22) * 3.2;
      float ge2 = ge * ge;
      float wetCrispEdge  = (1.0 / (1.0 + ge2 + 0.5 * ge2 * ge2)) * step(0.5, nGeom.y);

      float specMask = max(wellRimMask, edgeChamMask * 0.85);
      float specPow = mix(88.0, 290.0, specMask) * (1.0 - 0.56 * coc);
      float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 16.0));
      float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.8, 14.0));

      col = mix(gelBody, envR, clamp(fres * mix(0.36, 0.76, specMask), 0.04, 0.60));
      col = mix(col, vec3(0.975, 0.990, 1.00), clamp(wetBroadSheen * 0.138 + wetCrispEdge * 0.072, 0.0, 0.20));
      col += vec3(1.26, 1.32, 1.38) * (specK * mix(0.20, 1.12, specMask) + specF * mix(0.14, 0.78, specMask));

      // Analytic C0-continuous sub-pixel seam AA along agarose perimeter!
      float dPerim = min(min(GEL_HALF_X - abs(p.x), p.z - GEL_Z0), GEL_Z1 - p.z);
      float aaSeamGel = pxWorld * 2.5 + coc * 0.012;
      if (dPerim < aaSeamGel) {
        vec3 seamTarget = (GEL_Z1 - p.z < aaSeamGel) ? vec3(0.68, 0.76, 0.85) : vec3(0.66, 0.75, 0.84);
        col = mix(col, seamTarget, smoothDown(0.0, aaSeamGel, dPerim) * 0.72);
      }
    }
  }

  // =========================================================================
  // TWIN GLEAMING ANALYTIC ANTI-ALIASED PLATINUM ELECTRODE WIRES (CATHODE & ANODE)
  // =========================================================================
  if (p.z < -0.94 || p.z > 1.24) {
    bool isCath = (p.z < 0.0);
    float yW = isCath ? 0.272 : 0.264;
    float zW = isCath ? -1.132 : 1.420;
    float rW = isCath ? 0.021 : 0.021;
    float tW;
    vec3 pWire = wireClosestPt(ro, rd, yW, zW, -GEL_HALF_X - 0.02, GEL_HALF_X + 0.02, tW);
    if (tW < tHit + 0.028) {
      vec3 pRayW = ro + rd * tW;
      float dW = length(pRayW - pWire);
      float cocW = smoothstep(0.62, 2.35, abs(tW - focusDist));
      float aaW = max(pxWorld * 1.25, cocW * 0.015);
      float covW = smoothDown(rW - aaW * 0.4, rW + aaW, dW) * clamp(rW / max(rW + cocW * 0.012, 1e-4), 0.35, 1.0);
      if (covW > 0.002) {
        vec2 nYZ = normalize((pRayW.yz - vec2(yW, zW)) + vec2(0.0, 1e-5));
        vec3 nWire = normalize(vec3(0.0, nYZ.x, nYZ.y));
        vec3 envW = sampleLabEnv(reflect(rd, nWire), phase);
        float spW  = fastSpec(max(dot(nWire, H_KEY), 0.0), max(150.0 * (1.0 - 0.52 * cocW), 16.0));
        float spW2 = fastSpec(max(dot(nWire, H_FILL), 0.0), max(98.0 * (1.0 - 0.52 * cocW), 14.0));
        float wg = (pWire.x * 0.85 + 1.05 * sin(phase));
        float wireGlint = exp(-wg * wg * 2.2) * max(nWire.y, 0.0);
        vec3 wireCol = vec3(0.10, 0.14, 0.19) + envW * vec3(0.76, 0.82, 0.88) * 0.70
                     + vec3(1.62, 1.66, 1.72) * (spW * 1.95 + spW2 * 1.15 + wireGlint * 0.78);
        col = mix(col, wireCol, covW);
      }
    }
  }

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  vec3 benchBase = sampleBenchBase(uv, px);
  // Tight lower-left trapezoid guard (skips ~54% pure upper-right clinical editorial copy-space pixels!)
  bool nearCassette = (uv.y < 0.74 && uv.x < 0.68 && uv.x < (0.80 - 0.50 * max(uv.y - 0.36, 0.0)));
  vec3 col = benchBase;

  if (nearCassette) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // Mirrored Front-Right 85mm Macro Camera + Gentle +-1.15 deg Closed-Loop Micro-Parallax!
    // Positions wide 10-lane tray cleanly in LOWER-LEFT (>= 6.5% left & bottom margins across 4/4 frames),
    // opening >= 55% spotless UPPER-RIGHT clinical daylight copy-space (copyBox 0.52,0.97,0.04,0.45)!
    vec3 target = vec3(1.04, 0.82, -0.20);
    vec3 offset = vec3(4.58 - target.x, 5.88 - target.y, 7.22 - target.z);
    float yaw = 0.020 * sin(uPhase); // +-1.146 deg closed-loop smooth macro orbit
    float cy = cos(yaw), sy = sin(yaw);
    vec3 ro = target + vec3(
      offset.x * cy + offset.z * sy,
      offset.y + 0.055 * cos(uPhase),
      -offset.x * sy + offset.z * cy
    );

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    // Focal plane locked squarely onto hero 10 loading wells, central multiplex DNA lanes & right mm scale!
    float focusDist = length(vec3(0.28, 0.24, -0.05) - ro);
    float tFloor = (0.0 - ro.y) / min(rd.y, -1e-4);
    vec2 pFloorXZ = ro.xz + rd.xz * clamp(tFloor, 0.1, 40.0);

    float tHit0, edgeProx0;
    vec3 nHit0;
    int mat0 = traceCassette(ro, rd, tHit0, nHit0, edgeProx0);

    float coc0 = smoothstep(0.62, 2.35, abs((mat0 != MAT_NONE ? tHit0 : tFloor) - focusDist));

    // Tightened outer-silhouette + cylinder selective 4-tap RGSS AA (internal seams use analytic C0 blending!)
    bool needAA = false;
    if (mat0 != MAT_NONE) {
      if (edgeProx0 < (0.016 + coc0 * 0.018) || mat0 == MAT_TURNED_CYL) needAA = true;
    } else {
      float dOut = sdBox2D(pFloorXZ, vec2(-1.92, -1.62), vec2(1.92, 1.83));
      if (dOut < (0.028 + coc0 * 0.024)) needAA = true;
    }

    vec3 floorCol = benchBase;
    if (mat0 == MAT_NONE || needAA) {
      float cocFloor = smoothstep(0.62, 2.35, abs(tFloor - focusDist));
      floorCol = shadeTransilluminator(benchBase, pFloorXZ, cocFloor);
    }

    // SINGLE-DISPATCH REGISTER-LEAN COVERAGE AA (<= 16 YMM registers -> <= 4.8s/f on CPU SwiftShader!)
    float cov  = (mat0 != MAT_NONE) ? 1.0 : 0.0;
    float accW = 1.0;
    int   matWin = mat0;
    float tWin   = tHit0;
    vec3  nWin   = nHit0;
    vec3  rdWin  = rd;

    if (needAA) {
      float tapScale = 1.0 + coc0 * 3.4 * (uRes.y / 2160.0);
      for (int s = 1; s < 4; s++) {
        vec2 subNdc = ndc + (RGSS4[s] * (2.0 * tapScale)) / uRes;
        vec3 subRd = normalize(camFwd * FOCAL + camRight * (subNdc.x * aspect) + camUp * subNdc.y);
        float tS, eS;
        vec3 nS;
        int mS = traceCassette(ro, subRd, tS, nS, eS);
        if (mS != MAT_NONE) {
          cov += 1.0;
          if (matWin == MAT_NONE) {
            matWin = mS; tWin = tS; nWin = nS; rdWin = subRd;
          }
        }
        accW += 1.0;
      }
    }

    col = floorCol;
    if (matWin != MAT_NONE) {
      vec3 casCol = shadeCassette(ro, rdWin, tWin, nWin, matWin, benchBase, uPhase, focusDist);
      col = (cov >= accW - 0.01) ? casCol : mix(floorCol, casCol, cov / accW);
    }
  }

  fragColor = vec4(daylightShoulder(col, px), 1.0);
}
`);
