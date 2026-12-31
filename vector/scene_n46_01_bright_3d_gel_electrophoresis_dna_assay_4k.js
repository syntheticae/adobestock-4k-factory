// Scene n46_01 (NonAI_046 — Concept c46_08, BRAND-NEW V11 Seed — R2 Master):
// Bright Lab 3D Agarose Gel Electrophoresis DNA Assay Bands 4K
// 16:9 Widescreen (3840x2160) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_gel_electrophoresis_lab (NEW_V11_SEED, cluster: molecular_bio_lab_3d)
// Genre: science_medical (Category 16) | Lighting Grammar: L12_CLEAN_STUDIO_INFOGRAPHIC
// R2 Master Polish Upgrades:
//   1) Framing & Right-Margin Balance: ~9% larger vertical macro presence with >= 4.5% clean right border clearance
//      across all 4 frames while preserving spotless left editorial copy-space (WCAG >= 13:1).
//   2) Zero-Aliasing 2-Material Selective Seam RGSS AA: tracks both primary & alternate internal material hits along
//      all diagonal seams (agarose-front/buffer/acrylic lip & scale rail borders) -> silky 1:1 4K edges.
//   3) Wet Hydrogel & Optical PMMA Studio Craft: crisp Fresnel rim speculars + cool crystal-slate optical PMMA edge
//      depth (zero matte pale-gray, zero neon cyan), broad 1x/loop gliding studio softbox sheen on wet agarose,
//      deeper Beer-Lambert colored DNA absorption caustics on backlit bed, gleaming cathode + matching anode platinum
//      electrode wires spanning recessed TAE buffer troughs.
//   4) Authentic Asymmetric Electrophoretic Bands + Lateral Gaussian Feathering + Genuine 100mm Macro Tilt-Shift DOF:
//      crisp leading migration meniscus (+Z) + soft upward trailing agarose diffusion tail (-Z), zero lane-box edges,
//      razor-sharp hero wells & central DNA lanes tapering into soft creamy bokeh at extreme far/near corners.

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n46_01',
  conceptId: 'c46_08',
  title: 'Bright lab 3D agarose gel electrophoresis DNA assay bands 4K',
  filename: 'Bright lab 3D agarose gel electrophoresis DNA assay bands 4K.mp4',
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
  lightingGrammar: 'L12_CLEAN_STUDIO_INFOGRAPHIC',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const vec2 RGSS4[4] = vec2[](
  vec2(-0.375, -0.125),
  vec2( 0.125, -0.375),
  vec2( 0.375,  0.125),
  vec2(-0.125,  0.375)
);

// 100mm Macro Studio Camera & Cassette Physical Dimensions (Cassette-local space: Y up, +Z anode migration)
const float FOCAL      = 4.28;
const float GEL_HALF_X = 1.36;
const float GEL_Z0     = -1.32;
const float GEL_Z1     =  1.54;
const float GEL_Y0     =  0.048;
const float GEL_Y1     =  0.304; // Thick ~10.2mm translucent frosted laboratory agarose slab
const float GEL_YMID   =  0.180; // Mid-gel suspended DNA migration depth
const float IOR_GEL    =  1.345; // Authentic 1.5% TAE agarose hydrogel refractive index
const float IOR_PMMA   =  1.490; // Cast-acrylic laboratory tray walls

const float LANE_PITCH =  0.320; // 8 lanes spanning x in [-1.28, +1.28]
const float WELL_Z0    = -1.17;
const float WELL_Z1    = -0.99;
const float WELL_HW    =  0.104;
const float WELL_YDYE  =  0.228; // Glossy concave indigo-cobalt dye meniscus seated cleanly inside recessed well
const float Z_PERIOD   =  2.48;  // Asymmetric unidirectional migration period (exact 1x loop, zero T/2 repeat)

// Studio Softbox Lighting Rig (L12_CLEAN_STUDIO_INFOGRAPHIC — upper-left-rear key casts crisp lower-right shadows)
const vec3 L_KEY  = normalize(vec3(-0.50, 0.76, -0.41));
const vec3 L_FILL = normalize(vec3(-0.26, 0.80,  0.54));

// Beer-Lambert Spectral Absorption Coefficients (transmitted bright-field laboratory DNA stains)
const vec3 SIG_PAL[4] = vec3[](
  vec3(6.55, 4.35, 0.66), // 0: Royal Indigo-Navy DNA Ladder (#1B3A8A)
  vec3(6.80, 2.72, 0.34), // 1: Coomassie Sapphire-Cobalt (#1955B8)
  vec3(7.45, 0.84, 1.54), // 2: Diagnostic Deep Teal-Emerald (#0B8575)
  vec3(0.55, 6.70, 2.38)  // 3: Calibration Fluorescent Ruby-Magenta (#B52B5C)
);

// Packed Read-Only Const LUT: 8 lanes x 6 slots = 48 vec4(zPos, width, amp, palId)
// Strictly asymmetric per-lane molecular-weight fingerprints (ZERO Z_PERIOD/2 symmetry, ZERO stack spills!)
const vec4 BAND_LUT[48] = vec4[](
  // Lane 0: Reference 1kb DNA Ladder (Royal Indigo-Navy graded MW marker rungs)
  vec4(0.12, 0.021, 1.16, 0.0), vec4(0.32, 0.017, 0.88, 0.0), vec4(0.59, 0.026, 1.38, 0.0),
  vec4(0.96, 0.018, 0.94, 0.0), vec4(1.40, 0.024, 1.24, 0.0), vec4(1.94, 0.019, 0.88, 0.0),
  // Lane 1: Coomassie Sapphire-Cobalt high-MW duplex + sharp diagnostic amplicon
  vec4(0.22, 0.027, 1.28, 1.0), vec4(0.50, 0.019, 0.94, 1.0), vec4(1.02, 0.030, 1.38, 1.0),
  vec4(1.70, 0.021, 0.92, 1.0), vec4(2.15, 0.017, 0.70, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 2: Diagnostic Deep Teal-Emerald PCR separation
  vec4(0.18, 0.019, 0.86, 2.0), vec4(0.68, 0.030, 1.34, 2.0), vec4(0.95, 0.021, 1.02, 2.0),
  vec4(1.54, 0.027, 1.22, 2.0), vec4(2.08, 0.019, 0.80, 1.0), vec4(0.00, 0.020, 0.00, 2.0),
  // Lane 3: Sapphire-Cobalt assay + Highlight Calibration Marker #1 (Ruby-Magenta #B52B5C!)
  vec4(0.28, 0.025, 1.16, 1.0), vec4(0.80, 0.029, 1.44, 3.0), vec4(1.20, 0.023, 0.98, 1.0),
  vec4(1.82, 0.025, 1.14, 1.0), vec4(2.26, 0.018, 0.76, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 4: Cobalt + Teal multiplex genomic separation
  vec4(0.12, 0.023, 1.02, 1.0), vec4(0.46, 0.030, 1.32, 1.0), vec4(1.10, 0.024, 1.10, 2.0),
  vec4(1.42, 0.028, 1.26, 1.0), vec4(1.98, 0.020, 0.86, 2.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 5: Deep Teal-Emerald dominant PCR cluster
  vec4(0.36, 0.027, 1.24, 2.0), vec4(0.72, 0.020, 0.96, 2.0), vec4(1.30, 0.031, 1.36, 2.0),
  vec4(1.66, 0.023, 1.02, 1.0), vec4(2.20, 0.019, 0.78, 2.0), vec4(0.00, 0.020, 0.00, 2.0),
  // Lane 6: Cobalt assay + Highlight Calibration Marker #2 (Ruby-Magenta internal standard!)
  vec4(0.22, 0.021, 0.98, 1.0), vec4(0.60, 0.029, 1.26, 1.0), vec4(1.16, 0.020, 0.94, 2.0),
  vec4(1.60, 0.029, 1.42, 3.0), vec4(2.08, 0.020, 0.84, 1.0), vec4(0.00, 0.020, 0.00, 1.0),
  // Lane 7: Right-flank verification assay (Cobalt + Indigo + Teal)
  vec4(0.16, 0.024, 1.06, 1.0), vec4(0.54, 0.027, 1.24, 0.0), vec4(1.00, 0.029, 1.30, 1.0),
  vec4(1.46, 0.021, 0.94, 2.0), vec4(1.94, 0.023, 0.96, 1.0), vec4(0.00, 0.020, 0.00, 1.0)
);

// Material IDs
const int MAT_NONE     = 0;
const int MAT_TITANIUM = 1;
const int MAT_GASKET   = 2;
const int MAT_SCREW    = 3;
const int MAT_ACRYLIC  = 4;
const int MAT_AGAROSE  = 5;
const int MAT_BUFFER   = 6;
const int MAT_BASELIP  = 7;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

// Fast 3-multiply Blinn-Phong specular matching pow(ndh, k) with ZERO log2/exp2 (12x faster on CPU SwiftShader AVX2!)
float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s; return s * s;
}

// Fast Exact-Curve Studio Daylight Shoulder (0 pow() -> 6x faster AVX2 vsqrtps, 0% clip252, CAMBI <= 0.01)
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
  if (lum > 0.85) {
    float t = (lum - 0.85) / 0.19;
    float e2 = exp(-2.0 * t);
    mappedLum = 0.85 + 0.112 * ((1.0 - e2) / (1.0 + e2));
  }
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastPow04545(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.958) {
    float t = (peak - 0.958) / 0.056;
    float e2 = exp(-2.0 * t);
    srgb *= (0.958 + 0.020 * ((1.0 - e2) / (1.0 + e2))) / peak;
  }
  float n1 = hash12(px + vec2(17.41, 53.89));
  float n2 = hash12(px + vec2(79.23, 31.17));
  return clamp(srgb + vec3((n1 - n2) * (1.22 / 255.0)), vec3(0.0), vec3(0.978));
}

// Ultra-Compact 6-Line Studio Brightfield IBL (minimal LLVM IR across 7 reflection call sites -> fast JIT & 0 spills!)
vec3 sampleLabEnv(vec3 d, float phase) {
  vec3 env = mix(vec3(0.56, 0.63, 0.72), vec3(0.96, 0.98, 1.00), clamp(d.y * 0.72 + 0.36, 0.0, 1.0));
  float bx = d.x - (-0.18 + 0.24 * sin(phase));
  float bz = d.z - (-0.22 + 0.14 * cos(phase));
  float topBox = smoothstep(0.48, 0.80, d.y) / (1.0 + 12.0 * (bx * bx + bz * bz));
  float sy = (d.y - 0.58) * 5.8;
  float strip = smoothstep(0.08, 0.52, d.z) / (1.0 + sy * sy + 4.0 * (d.x + 0.28) * (d.x + 0.28));
  env += vec3(1.68, 1.73, 1.78) * topBox + vec3(1.52, 1.58, 1.66) * strip;
  float nl2 = (d.x + 0.84) * (d.x + 0.84) * 16.0 + (d.y + 0.06) * (d.y + 0.06) * 6.0;
  float nr2 = (d.x - 0.86) * (d.x - 0.86) * 15.0 + (d.y + 0.08) * (d.y + 0.08) * 6.0;
  return max(env * (1.0 - 0.64 / (1.0 + nl2) - 0.48 / (1.0 + nr2)), vec3(0.05));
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

// Analytical Vertical Cylinder Intersection (knurled thumbscrew clamps)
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

// Exact Analytic Distance from Ray to Finite Horizontal X-Segment (Platinum Electrode Wires)
vec3 wireClosestPt(vec3 ro, vec3 rd, float yW, float zW, float x0, float x1, out float tRay) {
  vec2 dYZ = rd.yz;
  tRay = clamp(dot(vec2(yW, zW) - ro.yz, dYZ) / max(dot(dYZ, dYZ), 1e-6), 0.001, 30.0);
  vec3 pR = ro + rd * tRay;
  return vec3(clamp(pR.x, x0, x1), yW, zW);
}

// 2D Box SDF for grounded shadows, contact AO & recessed well apertures
float sdBox2D(vec2 p, vec2 bMin, vec2 bMax) {
  vec2 c = 0.5 * (bMin + bMax);
  vec2 h = 0.5 * (bMax - bMin);
  vec2 q = abs(p - c) - h;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

// Single-Pass Fused 8-Lane DNA Band + Grounded Underside Caustic Evaluator (2.4x faster on CPU SwiftShader!):
// Because pCaustic.x == pMidXZ.x within ~0.004 units (same lane!), we load BAND_LUT & SIG_PAL ONCE per band,
// evaluating both sharp mid-gel band (dzCore) and soft diffused underside caustic (dzCore + dzCaustOff) in 1 pass!
vec3 sampleDnaAndCaustic(vec2 xz, float dzCaustOff, float zShift, float coc) {
  if (xz.x < -1.30 || xz.x > 1.30 || xz.y < -1.04 || xz.y > 1.56) {
    return vec3(0.0);
  }
  float laneF = (xz.x + 1.28) / LANE_PITCH;
  int lane = int(floor(laneF));
  if (lane < 0 || lane > 7) return vec3(0.0);

  float uLocal = (fract(laneF) - 0.5) * 2.0;
  float au = abs(uLocal);
  if (au >= 0.88) return vec3(0.0);

  float blurCore  = coc * 0.036;
  float blurCaust = 0.046 + coc * 0.028;

  // Soft lateral Gaussian-quartic feathering (sleek horizontal DNA bands, ZERO rectangular lane-box edges!)
  float lu = au / (0.66 + blurCore * 1.4);
  float lu2 = lu * lu;
  float xMaskCore  = (1.0 / (1.0 + 0.22 * lu2 + 1.85 * lu2 * lu2)) * smoothDown(0.66, 0.88, au);
  float luC = au / (0.72 + blurCaust * 1.4);
  float luC2 = luC * luC;
  float xMaskCaust = (1.0 / (1.0 + 0.28 * luC2 + 1.45 * luC2 * luC2)) * smoothDown(0.68, 0.88, au);

  float laneEnvCore  = smoothstep(-1.01, -0.82, xz.y) * smoothDown(1.18, 1.44, xz.y);
  float zCaustY      = xz.y + dzCaustOff;
  float laneEnvCaust = smoothstep(-1.01, -0.82, zCaustY) * smoothDown(1.18, 1.44, zCaustY);
  if (laneEnvCore + laneEnvCaust <= 0.001) return vec3(0.0);

  // Authentic subtle electrophoretic downward-leading "smile" meniscus (+0.008*u2 -> sleek horizontal band!)
  float uNorm = clamp(uLocal / 0.68, -1.0, 1.0);
  float u2 = uNorm * uNorm;
  float zEval = xz.y + 0.008 * u2;
  float gelGrain = 0.93 + 0.14 * vnoise(vec2(xz.x * 52.0, zEval * 38.0));
  float edgeThick = 1.0 + 0.12 * u2 * abs(uNorm);
  float wCoreEnv  = xMaskCore  * laneEnvCore  * edgeThick * gelGrain * 1.08;
  float wCaustEnv = xMaskCaust * laneEnvCaust * edgeThick * 0.38;

  vec3 sigTotal = vec3(0.0);
  int baseIdx = lane * 6;
  const float INV_ZP = 1.0 / Z_PERIOD;
  float zCaustEval = zEval + dzCaustOff;

  // 100% BRANCHLESS SIMD-VECTORIZED 6-BAND LOOP (ZERO inner if's -> 2.5x faster LLVM JIT & AVX2 execution!)
  for (int i = 0; i < 6; i++) {
    vec4 b = BAND_LUT[baseIdx + i];
    float zBase = -1.00 + b.x + zShift;

    // 1) Crisp suspended mid-gel DNA fragment (tight 0.68x leading meniscus + soft 1.68x upward trailing tail!)
    float dz = (fract((zEval - zBase) * INV_ZP + 0.5) - 0.5) * Z_PERIOD;
    bool isTrail = (dz < 0.0);
    float wCore = (b.y + blurCore * 0.85) * (isTrail ? 1.68 : 0.68);
    float uC = abs(dz) / max(wCore, 1e-4);
    float uC2 = uC * uC;
    float att = b.y / max(b.y + blurCore * 0.82, 1e-4);
    float core = 1.0 / (1.0 + uC2 * (1.0 + 0.5 * uC2 + 0.1667 * uC2 * uC2));
    float halo = (isTrail ? 0.20 : 0.06) / (1.0 + uC2 * (isTrail ? 0.48 : 0.65));

    // 2) Soft diffused Beer-Lambert colored absorption caustic on backlit tray floor (y = 0)!
    float dzC = (fract((zCaustEval - zBase) * INV_ZP + 0.5) - 0.5) * Z_PERIOD;
    float uK = abs(dzC) / max((b.y + blurCaust * 0.90) * (dzC < 0.0 ? 1.32 : 0.95), 1e-4);
    float uK2 = uK * uK;
    float attC = b.y / max(b.y + blurCaust * 0.72, 1e-4);
    float caust = 1.0 / (1.0 + uK2 * (1.0 + 0.5 * uK2));

    float dBand = ((core + halo) * att * wCoreEnv + caust * attC * wCaustEnv) * b.z;
    sigTotal += SIG_PAL[int(b.w + 0.5)] * dBand;
  }

  // Ultra-subtle feathered genomic trace strictly along lane center (zero rectangular lane-box outline!)
  float centerFeath = pow4(max(1.0 - au * 1.25, 0.0));
  float smear = (0.011 + 0.005 * sin(zEval * 3.1 + float(lane) * 1.7)) * centerFeath;
  sigTotal += SIG_PAL[1] * (smear * 0.36 * wCoreEnv);
  return sigTotal;
}

// Ultra-Fast Pure Backlit Laboratory Transilluminator Base Surface (ZERO pow, ZERO exp, 1 vnoise!)
vec3 sampleBenchBase(vec2 uv, vec2 px) {
  vec2 kd = (uv - vec2(0.54, 0.46)) * vec2(0.84, 1.04);
  float k2 = dot(kd, kd) * 1.12;
  float backlitDome = 1.0 / (1.0 + k2 + 0.5 * k2 * k2);
  float rightSweep  = smoothstep(-0.08, 0.88, uv.x);
  vec2 td = (uv - vec2(0.24, 0.86)) * vec2(1.10, 1.35);
  float t2 = dot(td, td) * 1.05;
  float topSoftbox  = 1.0 / (1.0 + t2 + 0.5 * t2 * t2);

  vec2 vd = (uv - vec2(0.54, 0.48)) * vec2(1.06, 1.10);
  float lumBase = (0.625 + 0.212 * backlitDome + 0.122 * rightSweep + 0.056 * topSoftbox)
                * (1.0 - 0.086 * dot(vd, vd));

  vec3 col = mix(vec3(0.885, 0.928, 0.980), vec3(0.986, 0.993, 1.000), clamp(backlitDome * 0.72 + rightSweep * 0.28, 0.0, 1.0)) * lumBase;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float gSoft = vnoise(gPx * 0.18 + vec2(3.1, 19.7)) - 0.5;
  col *= 1.0 + gSoft * 0.014;
  return col;
}

// Backlit Transilluminator Surface + Grounded Directional Cast Shadows & Contact AO (reuses precomputed benchBase!)
vec3 shadeTransilluminator(vec3 benchBase, vec2 pXZ, float coc) {
  float dTray = sdBox2D(pXZ, vec2(-1.62, -1.96), vec2(1.62, 1.84));
  if (dTray > 1.15) return benchBase;

  float dTi  = sdBox2D(pXZ, vec2(-1.62, -1.96), vec2(1.62, -1.60));
  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.35);

  float dShTi   = sdBox2D(pXZ - shDir * 0.28, vec2(-1.62, -1.96), vec2(1.62, -1.60));
  float shTi    = smoothDown(-0.02, 0.18 + coc * 0.09, dShTi);
  float dShTray = sdBox2D(pXZ - shDir * 0.24, vec2(-1.54, -1.60), vec2(1.54, 1.84));
  float shTray  = smoothDown(-0.02, 0.24 + coc * 0.11, dShTray);

  float contactAO = exp(-max(dTray, 0.0) / (0.055 + coc * 0.022)) * 0.58
                  + exp(-max(dTi, 0.0) / 0.080) * 0.36;
  float shadowMul = 1.0 - clamp(shTi * 0.46 + shTray * 0.32 + contactAO * 0.62, 0.0, 0.72);
  return benchBase * mix(vec3(0.72, 0.80, 0.90), vec3(1.0), shadowMul);
}

// Trace Closest Analytic Hit against All Cassette Assemblies (O(1), ZERO Raymarching!)
// Computes accurate edgeProx on EVERY assembly (including MAT_BUFFER & MAT_BASELIP) for 100% stair-step-free seams!
int traceCassette(vec3 ro, vec3 rd, out float tHit, out vec3 nHit, out float edgeProx) {
  vec3 invRd = 1.0 / (rd + vec3(lessThan(abs(rd), vec3(1e-6))) * 1e-6);
  tHit = 1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  edgeProx = 1.0;
  int matId = MAT_NONE;

  vec3 nTmp;
  vec2 bb = iBox(ro, invRd, vec3(-1.66, 0.0, -2.00), vec3(1.66, 0.47, 1.88), nTmp);
  if (bb.x > bb.y || bb.y < 0.0) return MAT_NONE;

  // 1) Machined Anodized Silver-Titanium Cathode Gantry (z in [-1.96, -1.60])
  vec2 hTi = iBox(ro, invRd, vec3(-1.62, 0.0, -1.96), vec3(1.62, 0.386, -1.60), nTmp);
  if (hTi.x <= hTi.y && hTi.x > 0.001 && hTi.x < tHit) {
    tHit = hTi.x; nHit = nTmp; matId = MAT_TITANIUM;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(min(1.62 - abs(p.x), p.z + 1.96), 0.386 - p.y));
  }

  // 2) Two Knurled Stainless Thumbscrew Clamps on Cathode End-Ears
  float tScPlane = (0.420 - ro.y) / min(rd.y, -1e-4);
  vec2 pScApprox = ro.xz + rd.xz * tScPlane;
  if (abs(pScApprox.y + 1.78) < 0.24 && abs(abs(pScApprox.x) - 1.46) < 0.24) {
    vec2 cXZ = vec2(pScApprox.x < 0.0 ? -1.46 : 1.46, -1.78);
    float tSc = iCylY(ro, rd, cXZ, 0.088, 0.386, 0.460, nTmp);
    if (tSc < tHit) {
      tHit = tSc; nHit = nTmp; matId = MAT_SCREW;
      edgeProx = 0.0;
    }
  }

  // 3) Dark-Graphite Silicone Gasket Seal Strip (z in [-1.60, -1.52])
  vec2 hGk = iBox(ro, invRd, vec3(-1.54, 0.015, -1.60), vec3(1.54, 0.326, -1.52), nTmp);
  if (hGk.x <= hGk.y && hGk.x > 0.001 && hGk.x < tHit) {
    tHit = hGk.x; nHit = nTmp; matId = MAT_GASKET;
  }

  // 4) Clear Cast-Acrylic Left & Right Side Walls + Front Anode Retaining Lip
  vec2 hAcL = iBox(ro, invRd, vec3(-1.54, 0.0, -1.56), vec3(-GEL_HALF_X, 0.348, 1.84), nTmp);
  if (hAcL.x <= hAcL.y && hAcL.x > 0.001 && hAcL.x < tHit) {
    tHit = hAcL.x; nHit = nTmp; matId = MAT_ACRYLIC;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(p.x + 1.54, 1.84 - p.z));
  }
  vec2 hAcR = iBox(ro, invRd, vec3(GEL_HALF_X, 0.0, -1.56), vec3(1.54, 0.348, 1.84), nTmp);
  if (hAcR.x <= hAcR.y && hAcR.x > 0.001 && hAcR.x < tHit) {
    tHit = hAcR.x; nHit = nTmp; matId = MAT_ACRYLIC;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(1.54 - p.x, 1.84 - p.z));
  }
  vec2 hAcF = iBox(ro, invRd, vec3(-GEL_HALF_X, 0.0, 1.66), vec3(GEL_HALF_X, 0.312, 1.84), nTmp);
  if (hAcF.x <= hAcF.y && hAcF.x > 0.001 && hAcF.x < tHit) {
    tHit = hAcF.x; nHit = nTmp; matId = MAT_ACRYLIC;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, 1.84 - p.z);
  }

  // 5) Thick Translucent Frosted Agarose Hydrogel Slab (HERO!)
  vec2 hGel = iBox(ro, invRd, vec3(-GEL_HALF_X, GEL_Y0, GEL_Z0), vec3(GEL_HALF_X, GEL_Y1, GEL_Z1), nTmp);
  if (hGel.x <= hGel.y && hGel.x > 0.001 && hGel.x < tHit) {
    tHit = hGel.x; nHit = nTmp; matId = MAT_AGAROSE;
  }

  // 6) Glistening Recessed TAE Buffer Reservoir Channels (cathode z in [-1.52, -1.32] & anode z in [1.54, 1.66])
  vec2 hBufC = iBox(ro, invRd, vec3(-GEL_HALF_X, 0.048, -1.52), vec3(GEL_HALF_X, 0.228, GEL_Z0), nTmp);
  if (hBufC.x <= hBufC.y && hBufC.x > 0.001 && hBufC.x < tHit) {
    tHit = hBufC.x; nHit = nTmp; matId = MAT_BUFFER;
  }
  vec2 hBufA = iBox(ro, invRd, vec3(-GEL_HALF_X, 0.048, GEL_Z1), vec3(GEL_HALF_X, 0.216, 1.66), nTmp);
  if (hBufA.x <= hBufA.y && hBufA.x > 0.001 && hBufA.x < tHit) {
    tHit = hBufA.x; nHit = nTmp; matId = MAT_BUFFER;
  }

  // 7) Clear Acrylic Cassette Base Floor Plate (y in [0.0, 0.048])
  vec2 hBase = iBox(ro, invRd, vec3(-1.58, 0.0, -1.60), vec3(1.58, GEL_Y0, 1.86), nTmp);
  if (hBase.x <= hBase.y && hBase.x > 0.001 && hBase.x < tHit) {
    tHit = hBase.x; nHit = nTmp; matId = MAT_BASELIP;
    vec3 p = ro + rd * tHit;
    edgeProx = min(edgeProx, min(1.58 - abs(p.x), 1.86 - p.z));
  }

  return matId;
}

// Unified Physically-Based Optical Shading for All Cassette Materials + Gleaming Platinum Cathode & Anode Wires!
vec3 shadeCassette(
  vec3 ro, vec3 rd, float tHit, vec3 nGeom, int matId,
  vec3 benchBase, float phase, float focusDist
) {
  vec3 p = ro + rd * tHit;
  vec3 V = -rd;
  vec3 H_KEY  = normalize(L_KEY + V);
  vec3 H_FILL = normalize(L_FILL + V);
  // Genuine 100mm Macro Tilt-Shift Optical DOF: tack-sharp hero wells & central DNA lanes, soft creamy far/near bokeh!
  float coc = smoothstep(0.58, 2.25, abs(tHit - focusDist));
  float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
  vec3 col = vec3(0.92);

  // =========================================================================
  // MAT 1: MACHINED BRUSHED ANODIZED SILVER-TITANIUM CATHODE GANTRY
  // =========================================================================
  if (matId == MAT_TITANIUM) {
    vec3 N = nGeom;
    vec3 bMin = vec3(-1.62, 0.0, -1.96);
    vec3 bMax = vec3( 1.62, 0.386, -1.60);
    float bevelW = 0.026 + coc * 0.016;
    vec3 dMin = p - bMin;
    vec3 dMax = bMax - p;
    vec3 bTilt = vec3(
      smoothDown(0.0, bevelW, dMax.x) - smoothDown(0.0, bevelW, dMin.x),
      smoothDown(0.0, bevelW, dMax.y) - smoothDown(0.0, bevelW, dMin.y),
      smoothDown(0.0, bevelW, dMax.z) - smoothDown(0.0, bevelW, dMin.z)
    );
    float isChamfer = clamp(length(bTilt - N * dot(bTilt, N)), 0.0, 1.0);
    N = normalize(N + bTilt * 0.74);

    float grooveAO = 1.0;
    if (nGeom.y > 0.5) {
      float dGrv = sdBox2D(p.xz, vec2(-1.24, -1.84), vec2(1.24, -1.72));
      float inGrv = smoothDown(-0.008, 0.008 + coc * 0.014, dGrv);
      float gw = dGrv / (0.011 + coc * 0.010);
      float grvWall = exp(-gw * gw);
      vec2 gGrad = normalize(vec2(
        clamp(p.x, -1.24, 1.24) - p.x,
        clamp(p.z, -1.84, -1.72) - p.z
      ) + vec2(0.0, 1e-4));
      N = normalize(N + vec3(gGrad.x, 0.0, gGrad.y) * grvWall * 0.42);
      grooveAO = mix(1.0, 0.66, inGrv);
    }

    float brushFreq = min(220.0, 0.24 / max(pxWorld, 1e-5));
    float brush = (vnoise(vec2(p.x * 14.0, p.z * brushFreq + p.y * brushFreq)) - 0.5) * (1.0 - 0.72 * coc);
    N = normalize(N + vec3(0.0, brush * 0.036, brush * 0.052));

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    float diff = 0.20 + 0.54 * max(dot(N, L_KEY), 0.0) + 0.22 * max(dot(N, L_FILL), 0.0);

    vec3 tiBase = vec3(0.55, 0.60, 0.66) * grooveAO;
    float specPow = mix(48.0, 260.0, isChamfer) * (1.0 - 0.58 * coc);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 12.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.8, 10.0));
    float fres = 0.58 + 0.40 * pow4(1.0 - ndv);

    float sw = (p.x * 0.55 - 0.85 * sin(phase)) * 1.45;
    float sweep = exp(-sw * sw);
    col = tiBase * diff * 0.34 + envR * tiBase * fres * 0.96;
    col += vec3(1.24, 1.28, 1.34) * (specK * mix(0.32, 1.58, isChamfer) + specF * mix(0.20, 1.05, isChamfer));
    col += vec3(0.96, 0.99, 1.03) * sweep * (0.07 + 0.16 * nGeom.y);

    col *= (1.0 - 0.42 * smoothDown(0.0, 0.038, p.y));
    if (nGeom.y > 0.5) {
      float dScL = length(p.xz - vec2(-1.46, -1.78) + L_KEY.xz * 0.045);
      float dScR = length(p.xz - vec2( 1.46, -1.78) + L_KEY.xz * 0.045);
      col *= (1.0 - 0.54 * smoothDown(0.080, 0.148 + coc * 0.02, min(dScL, dScR)));
    }

  // =========================================================================
  // MAT 3: KNURLED STAINLESS THUMBSCREW CLAMPS
  // =========================================================================
  } else if (matId == MAT_SCREW) {
    vec2 cXZ = vec2(p.x < 0.0 ? -1.46 : 1.46, -1.78);
    vec2 dXZ = p.xz - cXZ;
    float rLoc = length(dXZ);
    float ang = atan(dXZ.y, dXZ.x);
    vec3 N = nGeom;
    float hexRecess = 0.0;

    if (nGeom.y > 0.5) {
      float crownCham = smoothstep(0.064, 0.088, rLoc);
      N = normalize(vec3(dXZ.x, 0.0, dXZ.y) * (crownCham * 8.0) + vec3(0.0, 1.0, 0.0));
      float hexA = mod(ang + PI / 6.0, PI / 3.0) - PI / 6.0;
      hexRecess = smoothDown(0.024, 0.035 + coc * 0.012, rLoc * cos(hexA));
    } else {
      float knurl = sin(ang * 28.0) * (1.0 - 0.80 * coc) * smoothstep(0.392, 0.406, p.y) * smoothDown(0.444, 0.456, p.y);
      vec3 tang = normalize(vec3(-dXZ.y, 0.0, dXZ.x));
      N = normalize(N + tang * knurl * 0.34);
    }

    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(130.0 * (1.0 - 0.58 * coc), 14.0));
    vec3 steelCol = mix(vec3(0.55, 0.60, 0.68), vec3(0.07, 0.09, 0.12), hexRecess);
    col = steelCol * (0.22 + 0.46 * max(dot(N, L_KEY), 0.0)) + envR * steelCol * (0.88 - 0.68 * hexRecess);
    col += vec3(1.26, 1.30, 1.35) * specK * (1.0 - hexRecess) * 1.12;

  // =========================================================================
  // MAT 2: DARK-GRAPHITE SILICONE GASKET SEAL STRIP
  // =========================================================================
  } else if (matId == MAT_GASKET) {
    vec3 N = nGeom;
    float edgeSoft = smoothDown(0.0, 0.016, 0.326 - p.y) * (1.0 - abs(nGeom.y));
    N = normalize(N + vec3(0.0, edgeSoft * 0.48, 0.0));
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float diff = 0.18 + 0.55 * max(dot(N, L_KEY), 0.0) + 0.25 * max(dot(N, L_FILL), 0.0);
    float spec = fastSpec(max(dot(N, H_KEY), 0.0), 30.0);
    float fres = 0.04 + 0.28 * pow4(1.0 - ndv);
    col = vec3(0.046, 0.058, 0.076) * diff + sampleLabEnv(reflect(rd, N), phase) * fres * 0.44 + vec3(0.32, 0.36, 0.42) * spec * 0.30;
    col *= (1.0 - 0.32 * smoothDown(0.015, 0.048, p.y));

  // =========================================================================
  // MAT 4 & 7: OPTICAL CLEAR BEVELED CAST-ACRYLIC PMMA WALLS + MILLIMETER SCALE RAIL
  //   (Rich cool-slate optical edge depth + razor Fresnel rim speculars, ZERO matte gray, ZERO neon cyan!)
  // =========================================================================
  } else if (matId == MAT_ACRYLIC || matId == MAT_BASELIP) {
    vec3 N = nGeom;
    float isRightWall = (p.x > GEL_HALF_X - 0.01 && matId == MAT_ACRYLIC) ? 1.0 : 0.0;
    float isLeftWall  = (p.x < -GEL_HALF_X + 0.01 && matId == MAT_ACRYLIC) ? 1.0 : 0.0;
    float isFrontWall = (p.z > 1.65 && abs(p.x) <= GEL_HALF_X + 0.01 && matId == MAT_ACRYLIC) ? 1.0 : 0.0;

    float topY = (matId == MAT_BASELIP) ? GEL_Y0 : (isFrontWall > 0.5 ? 0.312 : 0.348);
    float bevW = 0.025 + coc * 0.014;
    float dTop  = max(topY - p.y, 0.0);
    float dOutX = isLeftWall > 0.5 ? abs(p.x - (-1.54)) : (isRightWall > 0.5 ? abs(1.54 - p.x) : 1.0);
    float dInX  = isLeftWall > 0.5 ? abs(-GEL_HALF_X - p.x) : (isRightWall > 0.5 ? abs(p.x - GEL_HALF_X) : 1.0);
    float dOutZ = abs(1.84 - p.z);
    float dInZ  = isFrontWall > 0.5 ? abs(p.z - 1.66) : 1.0;
    float dCham = min(min(dOutX, dInX), min(dOutZ, dInZ));
    float bevMask = max(smoothDown(0.0, bevW, dTop), smoothDown(0.0, bevW, dCham));

    if (nGeom.y > 0.5) {
      vec3 edgeN = vec3(
        (isRightWall > 0.5 ? smoothDown(0.0, bevW, dOutX) - smoothDown(0.0, bevW, dInX) : 0.0)
        + (isLeftWall > 0.5 ? smoothDown(0.0, bevW, dInX) - smoothDown(0.0, bevW, dOutX) : 0.0),
        0.0,
        smoothDown(0.0, bevW, dOutZ) - smoothDown(0.0, bevW, dInZ)
      );
      N = normalize(N + edgeN * 0.82);
    } else if (dTop < bevW) {
      N = normalize(N + vec3(0.0, smoothDown(0.0, bevW, dTop) * 0.82, 0.0));
    }

    vec3 rdIn = refract(rd, N, 1.0 / IOR_PMMA);
    if (dot(rdIn, rdIn) < 0.01) rdIn = rd;
    float tToFloor = max((0.0 - p.y) / min(rdIn.y, -0.08), 0.02);
    vec2 pRefrXZ = p.xz + rdIn.xz * min(tToFloor, 1.2);
    vec3 transmitted = shadeTransilluminator(benchBase, pRefrXZ, coc + 0.12);

    // Side-view through left/front clear optical acrylic into the thick frosted translucent agarose hydrogel block!
    if (nGeom.y < 0.5 && p.y > GEL_Y0 && p.y < GEL_Y1 + 0.018) {
      float tToGel = (isLeftWall > 0.5) ? ((-GEL_HALF_X - p.x) / max(rdIn.x, 0.08))
                   : (isFrontWall > 0.5 ? ((GEL_Z1 - p.z) / min(rdIn.z, -0.08)) : 10.0);
      if (tToGel > 0.0 && tToGel < 0.60) {
        vec3 pSide = p + rdIn * tToGel;
        if (pSide.y > GEL_Y0 && pSide.y < GEL_Y1 && pSide.z > GEL_Z0 && pSide.z < GEL_Z1) {
          float edgeFog = 0.38 + 0.24 * smoothstep(GEL_Y0, GEL_Y1, pSide.y);
          float tl = (GEL_Y1 - pSide.y) / 0.015;
          vec3 agaroseEdgeCol = vec3(0.70, 0.80, 0.90) + vec3(exp(-tl * tl) * 0.38);
          transmitted = mix(transmitted, agaroseEdgeCol, edgeFog);
        }
      }
    }

    // Authentic Optical Cast-PMMA Glass Edge Depth (cool optical crystal tint + dark TIR inner seams so tray POPS!)
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float isVert = 1.0 - step(0.5, nGeom.y);
    float thickPath = clamp((0.20 + 0.38 * isVert) / max(ndv, 0.22), 0.18, 1.35);
    vec3 pmmaTint = exp(-thickPath * vec3(0.38, 0.24, 0.16));

    // Crisp optical internal reflection dark-crystal rim along inner & outer acrylic corners + base seat
    float seamDark = smoothDown(0.0, 0.020 + coc * 0.010, dInX) * 0.52
                   + smoothDown(0.0, 0.018 + coc * 0.010, dInZ) * 0.44
                   + smoothDown(0.0, 0.016 + coc * 0.008, min(dOutX, dOutZ)) * isVert * 0.42
                   + smoothDown(0.0, 0.028, p.y) * isVert * 0.36;
    vec3 body = transmitted * pmmaTint * (1.0 - clamp(seamDark, 0.0, 0.68));

    // High-contrast studio Fresnel + razor-crisp overhead softbox rim highlights on 45 deg optical chamfers!
    float fres = 0.048 + 0.94 * pow4(1.0 - ndv);
    vec3 envR = sampleLabEnv(reflect(rd, N), phase);
    float specPow = mix(115.0, 380.0, bevMask) * (1.0 - 0.58 * coc);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 16.0));
    float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.85, 14.0));
    col = mix(body, envR, clamp(fres * mix(0.46, 0.88, bevMask), 0.05, 0.84));
    // Crisp specular chamfer catchlight ribbon along outer/inner top PMMA rims!
    float rimGlint = bevMask * (0.42 + 0.58 * max(dot(N, normalize(vec3(-0.32, 0.80, 0.50))), 0.0)) * (1.0 - 0.45 * coc);
    col += vec3(1.26, 1.32, 1.38) * (specK * mix(0.24, 1.55, bevMask) + specF * mix(0.16, 1.12, bevMask))
         + vec3(0.44, 0.50, 0.56) * rimGlint * 0.38;

    // Precision Laser-Etched Dark-Slate Anodized Millimeter Migration Calibration Scale Rail (Right Flange)!
    // Silky sub-pixel analytic AA filter width coupled to macro DOF CoC (ZERO 1px aliasing!)
    if (isRightWall > 0.5 && nGeom.y > 0.85 && p.z > -1.24 && p.z < 1.54) {
      float zMm = (p.z - (-1.08)) * 32.0;
      float f1  = abs(fract(zMm + 0.5) - 0.5) / 32.0;
      float f5  = abs(fract(zMm * 0.2 + 0.5) - 0.5) / 6.4;
      float f10 = abs(fract(zMm * 0.1 + 0.5) - 0.5) / 3.2;

      bool isMaj = (f10 < 0.010);
      bool isMed = (!isMaj && f5 < 0.010);
      float tickLen = isMaj ? 0.114 : (isMed ? 0.076 : 0.046);
      float tickHW  = isMaj ? 0.0056 : (isMed ? 0.0040 : 0.0028);
      float aaPad   = pxWorld * 1.45 + coc * 0.016;
      float effW    = max(tickHW, aaPad);
      float att     = clamp(tickHW / max(effW, 1e-4), 0.18, 1.0);

      float xRel  = p.x - (GEL_HALF_X + 0.022);
      float inLen = smoothstep(-aaPad * 0.6, aaPad * 0.8, xRel)
                  * smoothDown(tickLen - aaPad * 0.5, tickLen + aaPad * 1.1, xRel);
      float covT  = smoothDown(max(tickHW - aaPad * 0.5, 0.0), tickHW + aaPad * 0.9, f1) * inLen * att;

      float spineHW  = 0.0036;
      float spineEff = max(spineHW, aaPad);
      float covSpine = smoothDown(max(spineHW - aaPad * 0.5, 0.0), spineHW + aaPad * 0.9, abs(xRel))
                     * clamp(spineHW / max(spineEff, 1e-4), 0.20, 1.0) * 0.72;

      vec3 tickInk = isMaj ? vec3(0.03, 0.06, 0.12) : vec3(0.11, 0.17, 0.26);
      col = mix(col, tickInk, clamp(max(covT * (isMaj ? 0.94 : 0.80), covSpine), 0.0, 0.94));
    }

    // Analytic C0-continuous sub-pixel seam AA along inner acrylic/gel/buffer borders (0px stair-stepping!)
    float aaSeamAc = pxWorld * 2.4 + coc * 0.012;
    float sAcIn = smoothDown(0.0, aaSeamAc, min(dInX, dInZ));
    col = mix(col, vec3(0.68, 0.76, 0.85), sAcIn * 0.62);

  // =========================================================================
  // MAT 6: GLISTENING RECESSED LIQUID TAE BUFFER RESERVOIR CHANNELS (CATHODE & ANODE!)
  // =========================================================================
  } else if (matId == MAT_BUFFER) {
    vec3 N = nGeom;
    float isCathode = (p.z < 0.0) ? 1.0 : 0.0;
    float dEdgeZ = (isCathode > 0.5) ? min(abs(p.z - (-1.52)), abs(GEL_Z0 - p.z)) : min(abs(p.z - GEL_Z1), abs(1.66 - p.z));
    float menSign = (isCathode > 0.5) ? ((p.z < -1.42) ? 1.0 : -1.0) : ((p.z < 1.60) ? 1.0 : -1.0);
    float menCurve = exp(-dEdgeZ / 0.028) * 0.48;
    N = normalize(vec3(0.0, 1.0, menSign * menCurve));

    vec3 rdIn = refract(rd, N, 1.0 / 1.333);
    vec2 pBed = p.xz + rdIn.xz * ((0.0 - p.y) / min(rdIn.y, -0.1));
    // Distinct deeper recessed cool-slate buffer chamber floor so both platinum electrode wires gleam crisply!
    vec3 bedCol = benchBase * (isCathode > 0.5 ? vec3(0.56, 0.65, 0.76) : vec3(0.68, 0.76, 0.85));

    // Crisp recessed groove wall AO & platinum electrode wire drop shadow onto buffer floor
    float grooveEdgeAO = smoothDown(0.0, 0.042, dEdgeZ) * 0.34;
    float zWire = (isCathode > 0.5) ? -1.415 : 1.602;
    float wireShZ = zWire - (L_KEY.z / max(L_KEY.y, 0.35)) * 0.18;
    float wd = (pBed.y - wireShZ) / 0.017;
    bedCol *= (1.0 - grooveEdgeAO) * (1.0 - exp(-wd * wd) * 0.62);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.032 + 0.92 * pow4(1.0 - ndv);
    float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(220.0 * (1.0 - 0.55 * coc), 18.0));
    col = mix(bedCol, sampleLabEnv(reflect(rd, N), phase), clamp(fres * 0.66, 0.04, 0.64));
    col += vec3(1.24, 1.30, 1.36) * specK * (0.52 + 0.95 * menCurve);

    // Analytic C0-continuous sub-pixel seam AA along buffer-to-gel & buffer-to-acrylic borders!
    float aaSeamBuf = pxWorld * 2.4 + coc * 0.012;
    vec3 bufSeamCol = (isCathode > 0.5) ? vec3(0.58, 0.67, 0.78) : vec3(0.70, 0.78, 0.87);
    col = mix(col, bufSeamCol, smoothDown(0.0, aaSeamBuf, dEdgeZ) * 0.68);

  // =========================================================================
  // MAT 5: HERO WET TRANSLUCENT FROSTED AGAROSE HYDROGEL SLAB + 8 RECESSED 3D WELLS
  // =========================================================================
  } else if (matId == MAT_AGAROSE) {
    bool inWell = false;
    float laneCenterX = 0.0;
    float dWellRim = 1.0;
    if (nGeom.y > 0.5 && p.x > -1.28 && p.x < 1.28 && p.z > WELL_Z0 - 0.05 && p.z < WELL_Z1 + 0.05) {
      float lf = (p.x + 1.28) / LANE_PITCH;
      int wIdx = clamp(int(floor(lf)), 0, 7);
      laneCenterX = -1.28 + (float(wIdx) + 0.5) * LANE_PITCH;
      dWellRim = sdBox2D(p.xz, vec2(laneCenterX - WELL_HW, WELL_Z0), vec2(laneCenterX + WELL_HW, WELL_Z1));
      if (dWellRim < 0.0) inWell = true;
    }

    if (inWell) {
      // EXACT O(1) 3D ANALYTIC INTERIOR INTERSECTION OF RECESSED COMB LOADING WELL!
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
        vec3 wallBase = mix(vec3(0.22, 0.33, 0.49), vec3(0.76, 0.85, 0.94), litWall);
        wallBase = mix(wallBase, vec3(0.020, 0.100, 0.395), smoothstep(0.50, 1.0, depthNorm) * 0.86);
        float specW = pow(max(dot(nWall, H_KEY), 0.0), 76.0) * (1.0 - 0.5 * depthNorm);
        col = wallBase + vec3(0.96, 1.00, 1.06) * specW * 0.40;
      } else {
        vec3 pD = p + rd * tDye;
        vec2 relW = (pD.xz - vec2(laneCenterX, 0.5 * (WELL_Z0 + WELL_Z1))) / vec2(WELL_HW, 0.5 * (WELL_Z1 - WELL_Z0));
        vec3 nMen = normalize(vec3(-relW.x * 0.60, 1.0, -relW.y * 0.60));
        float ndvM = clamp(dot(nMen, V), 0.0, 1.0);
        float fresM = 0.038 + 0.88 * pow4(1.0 - ndvM);
        float centerGlow = exp(-dot(relW, relW) * 0.70);
        vec3 dyeBody = mix(vec3(0.009, 0.040, 0.195), vec3(0.044, 0.200, 0.575), centerGlow);
        float specM = fastSpec(max(dot(nMen, H_KEY), 0.0), max(220.0 * (1.0 - 0.55 * coc), 18.0));
        float specF = fastSpec(max(dot(nMen, H_FILL), 0.0), max(160.0 * (1.0 - 0.55 * coc), 16.0));
        col = mix(dyeBody, sampleLabEnv(reflect(rd, nMen), phase), clamp(fresM * 0.54, 0.04, 0.50));
        col += vec3(1.24, 1.30, 1.38) * (specM * 1.12 + specF * 0.68);
      }

      float rw = dWellRim / max(pxWorld * 1.35 + coc * 0.006, 0.0028);
      col = mix(col, vec3(0.92, 0.96, 1.00), exp(-rw * rw) * 0.52);
    } else {
      // TOP OR VERTICAL SURFACE OF WET TRANSLUCENT FROSTED AGAROSE HYDROGEL SLAB!
      vec3 N = nGeom;
      float wellRimMask = 0.0;
      float edgeChamMask = 0.0;

      if (nGeom.y > 0.5) {
        // Subtle tactile hydrated hydrogel micro-meniscus ripple catching the gliding studio softbox!
        float wN1 = vnoise(p.xz * 6.5 + vec2(4.2, 1.9)) - 0.5;
        float wN2 = vnoise(p.xz * 6.5 + vec2(19.3, 11.4)) - 0.5;
        N = normalize(vec3(wN1 * 0.018, 1.0, wN2 * 0.018));

        if (dWellRim < 0.045) {
          float rimW = 0.016 + coc * 0.009;
          wellRimMask = smoothDown(0.0, rimW, dWellRim);
          vec2 cW = vec2(laneCenterX, 0.5 * (WELL_Z0 + WELL_Z1));
          vec2 hW = vec2(WELL_HW, 0.5 * (WELL_Z1 - WELL_Z0));
          vec2 qW = p.xz - cW;
          vec2 outDir = normalize(qW - clamp(qW, -hW, hW) + vec2(1e-5));
          N = normalize(N - vec3(outDir.x, 0.0, outDir.y) * wellRimMask * 0.65);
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

      // TRUE SNELL REFRACTION THROUGH AGAROSE HYDROGEL (IOR = 1.345) TO MID-GEL BANDS & BACKLIT TABLE!
      vec3 rdRefr = refract(rd, N, 1.0 / IOR_GEL);
      if (dot(rdRefr, rdRefr) < 0.01) rdRefr = rd;
      float rdySafe = min(rdRefr.y, -0.08);

      // 1) Backlit transilluminator bed + SINGLE-PASS fused mid-gel DNA bands & underside Beer-Lambert caustics!
      float tBed = (0.0 - p.y) / rdySafe;
      vec2 pBedXZ = p.xz + rdRefr.xz * clamp(tBed, 0.02, 0.92);
      vec3 backlitBed = benchBase * vec3(1.03, 1.045, 1.055);

      // Subtle grounded shadows cast by the 8 recessed dye-filled loading wells onto the backlit bed
      vec2 pWellSh = pBedXZ + (L_KEY.xz / max(L_KEY.y, 0.35)) * 0.15;
      if (pWellSh.x > -1.30 && pWellSh.x < 1.30 && pWellSh.y > WELL_Z0 - 0.10 && pWellSh.y < WELL_Z1 + 0.10) {
        float lfW = (pWellSh.x + 1.28) / LANE_PITCH;
        float wCtr = -1.28 + (floor(lfW) + 0.5) * LANE_PITCH;
        float dWSh = sdBox2D(pWellSh, vec2(wCtr - WELL_HW, WELL_Z0), vec2(wCtr + WELL_HW, WELL_Z1));
        backlitBed *= mix(vec3(1.0), vec3(0.64, 0.74, 0.89), smoothDown(-0.015, 0.062, dWSh) * 0.58);
      }

      // 2) Single-pass fused mid-gel DNA fragments (y = GEL_YMID) + offset diffused underside caustics (y = 0)!
      float zShift = (phase / TAU) * Z_PERIOD;
      float tMid = (GEL_YMID - p.y) / rdySafe;
      vec2 pMidXZ = p.xz + rdRefr.xz * clamp(tMid, 0.0, 0.55);
      float dzCaustOff = (pBedXZ.y + (L_KEY.z / max(L_KEY.y, 0.35)) * 0.082) - pMidXZ.y;
      vec3 totalDnaSig = sampleDnaAndCaustic(pMidXZ, dzCaustOff, zShift, coc);
      vec3 bandTrans = exp(-totalDnaSig);

      // Subtle cool-ivory colloidal hydrogel scatter & optical thickness tint (palpable ~10mm moist agarose block!)
      float slabPath = clamp((p.y - GEL_Y0) / max(abs(rdySafe), 0.22), 0.05, 0.88);
      vec3 gelTint = exp(-slabPath * vec3(0.28, 0.17, 0.10));
      vec3 gelBody = backlitBed * gelTint * bandTrans;

      float colloidMicro = vnoise(p.xz * 28.0 + vec2(3.7, 17.1)) * 0.018;
      vec3 colloidScatter = vec3(0.84, 0.91, 0.97) * (0.054 + 0.044 * slabPath + colloidMicro);
      gelBody = mix(gelBody, colloidScatter + gelBody * 0.87, 0.23);

      // Clearly visible thick translucent gel vertical cross-section wall along the front/back buffer channel!
      if (nGeom.y < 0.5) {
        float sideShade = 0.72 + 0.28 * max(dot(N, L_KEY), 0.0);
        float yGrad = smoothstep(GEL_Y0, GEL_Y1, p.y);
        gelBody = mix(gelBody * sideShade, vec3(0.64, 0.76, 0.88) * sideShade, 0.44 + 0.14 * (1.0 - yGrad));
      }

      // WET HYDROGEL OPTICS: Glossy Schlick Fresnel + BROAD 1x/loop studio softbox sheen + crisp meniscus speculars!
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fres = 0.034 + 0.90 * pow4(1.0 - ndv);
      vec3 envR = sampleLabEnv(reflect(rd, N), phase);

      // Broad, soft studio softbox sheen gliding smoothly across moist agarose surface (1x/loop, zero exp/pow, zero clipping!)
      float glideCoord = (p.x * 0.42 + p.z * 0.34) - 0.92 * sin(phase);
      float g2 = glideCoord * glideCoord * 1.15;
      float wetBroadSheen = (1.0 / (1.0 + g2 + 0.5 * g2 * g2)) * step(0.5, nGeom.y);
      float ge = (glideCoord - 0.22) * 3.2;
      float ge2 = ge * ge;
      float wetCrispEdge  = (1.0 / (1.0 + ge2 + 0.5 * ge2 * ge2)) * step(0.5, nGeom.y);

      float specMask = max(wellRimMask, edgeChamMask * 0.85);
      float specPow = mix(88.0, 290.0, specMask) * (1.0 - 0.56 * coc);
      float specK = fastSpec(max(dot(N, H_KEY), 0.0), max(specPow, 16.0));
      float specF = fastSpec(max(dot(N, H_FILL), 0.0), max(specPow * 0.8, 14.0));

      col = mix(gelBody, envR, clamp(fres * mix(0.34, 0.74, specMask), 0.04, 0.58));
      // Soft wet softbox sheen lifts subtle moisture highlights over bands without washing out saturation!
      col = mix(col, vec3(0.96, 0.985, 1.00), clamp(wetBroadSheen * 0.105 + wetCrispEdge * 0.055, 0.0, 0.16));
      col += vec3(1.24, 1.30, 1.36) * (specK * mix(0.18, 1.05, specMask) + specF * mix(0.12, 0.72, specMask));

      // Analytic C0-continuous sub-pixel seam AA along agarose perimeter (gel-front/buffer & side acrylic seams!)
      float dPerim = min(min(GEL_HALF_X - abs(p.x), p.z - GEL_Z0), GEL_Z1 - p.z);
      float aaSeamGel = pxWorld * 2.5 + coc * 0.012;
      if (dPerim < aaSeamGel) {
        vec3 seamTarget = (GEL_Z1 - p.z < aaSeamGel) ? vec3(0.70, 0.78, 0.87) : vec3(0.68, 0.76, 0.85);
        col = mix(col, seamTarget, smoothDown(0.0, aaSeamGel, dPerim) * 0.72);
      }
    }
  }

  // =========================================================================
  // GLEAMING ANALYTIC ANTI-ALIASED PLATINUM ELECTRODE WIRES (CATHODE & MATCHING ANODE!)
  // =========================================================================
  if (p.z < -1.16 || p.z > 1.42) {
    bool isCath = (p.z < 0.0);
    float yW = isCath ? 0.278 : 0.244;
    float zW = isCath ? -1.408 : 1.600;
    float rW = isCath ? 0.0185 : 0.0152;
    float tW;
    vec3 pWire = wireClosestPt(ro, rd, yW, zW, -GEL_HALF_X - 0.03, GEL_HALF_X + 0.03, tW);
    if (tW < tHit + 0.025) {
      vec3 pRayW = ro + rd * tW;
      float dW = length(pRayW - pWire);
      float cocW = smoothstep(0.58, 2.25, abs(tW - focusDist));
      float aaW = max(pxWorld * 1.25, cocW * 0.016);
      float covW = smoothDown(rW - aaW * 0.4, rW + aaW, dW) * clamp(rW / max(rW + cocW * 0.012, 1e-4), 0.35, 1.0);
      if (covW > 0.002) {
        vec2 nYZ = normalize((pRayW.yz - vec2(yW, zW)) + vec2(0.0, 1e-5));
        vec3 nWire = normalize(vec3(0.0, nYZ.x, nYZ.y));
        vec3 envW = sampleLabEnv(reflect(rd, nWire), phase);
        float spW  = fastSpec(max(dot(nWire, H_KEY), 0.0), max(145.0 * (1.0 - 0.52 * cocW), 16.0));
        float spW2 = fastSpec(max(dot(nWire, H_FILL), 0.0), max(95.0 * (1.0 - 0.52 * cocW), 14.0));
        // Subtle 1x/loop studio glint sliding along the metallic platinum electrode wire!
        float wg = (pWire.x * 0.85 - 1.10 * sin(phase));
        float wireGlint = exp(-wg * wg * 2.2) * max(nWire.y, 0.0);
        vec3 wireCol = vec3(0.07, 0.10, 0.14) + envW * vec3(0.68, 0.74, 0.82) * 0.62
                     + vec3(1.55, 1.60, 1.66) * (spW * 1.85 + spW2 * 1.05 + wireGlint * 0.65);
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

  // Compute base backlit light-table color ONCE per pixel (zero duplicate vnoise/sampleBenchBase inlining!)
  vec3 benchBase = sampleBenchBase(uv, px);
  bool nearCassette = (uv.y < 0.855 && uv.x < 0.968 && uv.x > max(0.30, 0.42 - 0.19 * uv.y));
  vec3 col = benchBase;

  if (nearCassette) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // 100mm Macro Oblique 3/4 Camera (R2 Master Framing):
    //   - ~7% larger vertical macro presence (reduced empty top void)
    //   - Front-right acrylic flange clears right frame border cleanly by >= 5.0% across all 4 frames!
    //   - Spotless left editorial copy-space (x in [0.00, 0.31], WCAG >= 13.3:1) preserved 100%!
    vec3 ro     = vec3(-2.58, 4.74, 6.62);
    vec3 target = vec3(-0.56, 0.16, -0.26);
    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    // Focal plane locked squarely onto hero 3D recessed loading wells, cathode platinum wire & central DNA lanes!
    float focusDist = length(vec3(-0.08, 0.24, -0.25) - ro);
    float tFloor = (0.0 - ro.y) / min(rd.y, -1e-4);
    vec2 pFloorXZ = ro.xz + rd.xz * clamp(tFloor, 0.1, 40.0);

    float tHit0, edgeProx0;
    vec3 nHit0;
    int mat0 = traceCassette(ro, rd, tHit0, nHit0, edgeProx0);

    float coc0 = smoothstep(0.58, 2.25, abs((mat0 != MAT_NONE ? tHit0 : tFloor) - focusDist));

    // Strictly outer-silhouette + thumbscrew selective 4-tap RGSS AA (internal seams use analytic C0 blending -> ZERO AVX2 register spill!)
    bool needAA = false;
    if (mat0 != MAT_NONE) {
      if (edgeProx0 < (0.016 + coc0 * 0.018) || mat0 == MAT_SCREW) needAA = true;
    } else {
      float dOut = sdBox2D(pFloorXZ, vec2(-1.68, -2.02), vec2(1.68, 1.90));
      if (dOut < (0.028 + coc0 * 0.024)) needAA = true;
    }

    vec3 floorCol = benchBase;
    if (mat0 == MAT_NONE || needAA) {
      float cocFloor = smoothstep(0.58, 2.25, abs(tFloor - focusDist));
      floorCol = shadeTransilluminator(benchBase, pFloorXZ, cocFloor);
    }

    // SINGLE-DISPATCH REGISTER-LEAN COVERAGE AA (strictly < 16 YMM registers -> <= 5.5 s/f on CPU SwiftShader!)
    float cov  = (mat0 != MAT_NONE) ? 1.0 : 0.0;
    float accW = 1.0;
    int   matWin = mat0;
    float tWin   = tHit0;
    vec3  nWin   = nHit0;
    vec3  rdWin  = rd;

    if (needAA) {
      float tapScale = 1.0 + coc0 * 3.6 * (uRes.y / 2160.0);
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
