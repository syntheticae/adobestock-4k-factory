// Scene c50_07 (n50_04 — V11 Seed R2 Master arch_optical_transceiver_module_3d):
// Bright studio 3D macro optical fiber transceiver module vertical 4K
// 9:16 Vertical (2160x3840) | 240f @ 24fps (10.0s) | Light Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_optical_transceiver_module_3d (NEW_V11_SEED)
// Genre: cyber_ai_infra (Category 19) | Lighting Grammar: L5_OPTICAL_REFRACTION

import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'c50_07',
  conceptId: 'c50_07',
  title: 'Bright studio 3D macro optical fiber transceiver module vertical 4K',
  filename: 'n50_04_bright_3d_optical_transceiver_vertical_4k.mp4',
  width: 2160,
  height: 3840,
  aspect: '9:16',
  fps: 24,
  frames: 240,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'light',
  monochrome: false,
  loop: true,
  genre: 'cyber_ai_infra',
  category: 19,
  archetype: 'arch_optical_transceiver_module_3d',
  archetypeUsed: 'arch_optical_transceiver_module_3d',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([], `
const float FOCAL = 3.38;

// Optical transceiver 3D architectural dimensions (resting on y=0 alabaster studio bench)
const float X_REAR     = -1.20;
const float X_CAV0     = -0.34;
const float X_CAV1     =  0.56;
const float X_FRONT    =  0.86;
const float Z_HALF     =  0.56;
const float Z_CAV      =  0.41;

const float Y_BENCH_IN =  0.235; // Recessed dark satin-obsidian silicon optical bench
const float Y_CUT_LIP  =  0.312; // Stepped front (+Z) cutaway rail lip for open macro view
const float Y_DECK     =  0.555; // Main CNC brushed silver-aluminum upper deck
const float Y_FIN_TOP  =  0.690; // 5 longitudinal rear heatsink cooling fins crown

// Coaxial twin optical lanes (TX Sapphire-Cyan @ z=-0.175, RX Emerald-Jade @ z=+0.175)
const float Y_OPT      =  0.372;
const float Z_LANE_TX  = -0.175;
const float Z_LANE_RX  =  0.175;
const float X_LENS     =  0.205;
const float R_LENS     =  0.112;

// Duplex bulkhead collars, pearl-white zirconia ferrules, and coaxial borosilicate glass fibers
const float X_COLLAR1  =  1.005;
const float R_COLLAR   =  0.116;
const float R_BORE     =  0.082;
const float X_FERR1    =  1.215;
const float R_FERRULE  =  0.066;
const float R_CLAD     =  0.045;
const float R_CORE     =  0.0155;

// Single-piece tubular anodized cobalt-steel pull-bail latch dimensions (zero L-corner seam!)
const float BAIL_X     =  0.985;
const float BAIL_Y     =  0.090;
const float BAIL_Z     =  0.445;
const float BAIL_R     =  0.024;

// Shared circular arc pivot for parallel forward-right sweeping glass optical fibers
const float ARC_CX     =  1.210;
const float ARC_CZ     =  1.860;
const float ARC_R_TX   =  2.035; // ARC_CZ - Z_LANE_TX
const float ARC_R_RX   =  1.685; // ARC_CZ - Z_LANE_RX

// Upper-left cleanroom softbox key casts grounded lower-right shadow & coupled caustics
const vec3 L_KEY  = normalize(vec3(-0.46, 0.78, -0.42));
const vec3 L_FILL = normalize(vec3( 0.50, 0.64,  0.58));
const vec3 L_RIM  = normalize(vec3( 0.28, 0.76, -0.59));

const int MAT_NONE       = 0;
const int MAT_ALU_BOT    = 1;
const int MAT_ALU_TOP    = 2;
const int MAT_ALU_FIN    = 3;
const int MAT_BAIL       = 4;
const int MAT_OSA_BENCH  = 5;
const int MAT_GOLD_PAD   = 6;
const int MAT_LASER_DIE  = 7;
const int MAT_CRADLE     = 8;
const int MAT_QUARTZ_WIN = 9;
const int MAT_COLLAR     = 10;
const int MAT_FERRULE    = 11;

float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float pow4(float x) {
  float x2 = x * x;
  return x2 * x2;
}

float fastSpec(float ndh, float k) {
  float s = max(1.0 - (1.0 - ndh) * (k * 0.125), 0.0);
  s *= s; s *= s;
  return s * s;
}

float fastGauss(float u2) {
  return 1.0 / (1.0 + u2 * (1.0 + 0.5 * u2 + 0.1667 * u2 * u2));
}

float fastTanh(float x) {
  float xc = clamp(x, -3.0, 3.0);
  float x2 = xc * xc;
  return xc * (27.0 + x2) / (27.0 + 9.0 * x2);
}

vec3 fastToSrgb(vec3 x) {
  vec3 c = max(x, vec3(0.0));
  vec3 s1 = sqrt(c);
  vec3 s2 = sqrt(s1);
  vec3 s3 = sqrt(s1 * s2);
  vec3 s4 = sqrt(s1 * s3);
  vec3 s5 = sqrt(s1 * s4);
  return mix(s4, s5, 0.54545);
}

// Color-preserving daylight shoulder (zero clip252, smooth alabaster highlight roll-off, triangular dither)
vec3 daylightShoulder(vec3 linCol, vec2 px, float g1) {
  float lum = dot(linCol, vec3(0.2126, 0.7152, 0.0722));
  float mappedLum = (lum > 0.855) ? (0.855 + 0.105 * fastTanh((lum - 0.855) * 5.0)) : lum;
  vec3 mapped = linCol * (mappedLum / max(lum, 1e-5));
  vec3 srgb = fastToSrgb(mapped);
  float peak = max(srgb.r, max(srgb.g, srgb.b));
  if (peak > 0.958) {
    srgb *= (0.958 + 0.018 * fastTanh((peak - 0.958) * 18.0)) / peak;
  }
  float g2 = hash12(px + vec2(79.13, 29.47));
  return clamp(srgb + vec3((g1 - g2) * (1.22 / 255.0)), vec3(0.0), vec3(0.976));
}

float sdBox2D(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
}

float sdHexagon2D(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

vec2 iBoxSlab(vec3 ro, vec3 invD, vec3 bMin, vec3 bMax, out vec3 outN, out vec3 outNExit) {
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tN = min(t0, t1);
  vec3 tF = max(t0, t1);
  float tNear = max(tN.x, max(tN.y, tN.z));
  float tFar  = min(tF.x, min(tF.y, tF.z));
  outN = vec3(0.0, 1.0, 0.0);
  outNExit = vec3(0.0, -1.0, 0.0);
  if (tNear > tFar || tFar <= 0.001) return vec2(1e9, -1e9);

  if (tN.y >= tN.x && tN.y >= tN.z)      outN = vec3(0.0, invD.y < 0.0 ? 1.0 : -1.0, 0.0);
  else if (tN.x >= tN.z)                 outN = vec3(invD.x < 0.0 ? 1.0 : -1.0, 0.0, 0.0);
  else                                   outN = vec3(0.0, 0.0, invD.z < 0.0 ? 1.0 : -1.0);

  if (tF.y <= tF.x && tF.y <= tF.z)      outNExit = vec3(0.0, invD.y < 0.0 ? -1.0 : 1.0, 0.0);
  else if (tF.x <= tF.z)                 outNExit = vec3(invD.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
  else                                   outNExit = vec3(0.0, 0.0, invD.z < 0.0 ? -1.0 : 1.0);

  return vec2(tNear, tFar);
}

// O(1) Analytic X-aligned finite cylinder with optional hollow front bore (exact ferrule docking!)
float iCylX(vec3 ro, vec3 rd, float x0, float x1, float cy, float cz, float r, float rBore, out vec3 outN) {
  outN = vec3(1.0, 0.0, 0.0);
  vec2 oy = ro.yz - vec2(cy, cz);
  vec2 dy = rd.yz;
  float a = dot(dy, dy);
  float tBest = 1e9;

  if (a > 1e-8) {
    float b = dot(oy, dy);
    float c = dot(oy, oy) - r * r;
    float disc = b * b - a * c;
    if (disc >= 0.0) {
      float sq = sqrt(disc);
      float t0 = (-b - sq) / a;
      if (t0 > 0.001) {
        float hx = ro.x + rd.x * t0;
        if (hx >= x0 && hx <= x1) {
          tBest = t0;
          vec2 nYZ = (oy + dy * t0) / r;
          outN = vec3(0.0, nYZ.x, nYZ.y);
        }
      }
      if (rBore > 0.001) {
        float cB = dot(oy, oy) - rBore * rBore;
        float discB = b * b - a * cB;
        if (discB >= 0.0) {
          float tIn = (-b + sqrt(discB)) / a;
          if (tIn > 0.001 && tIn < tBest) {
            float hxB = ro.x + rd.x * tIn;
            if (hxB >= x0 && hxB <= x1) {
              tBest = tIn;
              vec2 nYZ = -(oy + dy * tIn) / rBore;
              outN = vec3(0.0, nYZ.x, nYZ.y);
            }
          }
        }
      }
    }
  }

  if (abs(rd.x) > 1e-6) {
    float tc = (x1 - ro.x) / rd.x;
    if (tc > 0.001 && tc < tBest) {
      vec2 pYZ = oy + dy * tc;
      float rr = dot(pYZ, pYZ);
      if (rr <= r * r && rr >= rBore * rBore) {
        tBest = tc;
        outN = vec3(1.0, 0.0, 0.0);
      }
    }
    float tb = (x0 - ro.x) / rd.x;
    if (tb > 0.001 && tb < tBest) {
      vec2 pYZ = oy + dy * tb;
      if (dot(pYZ, pYZ) <= r * r) {
        tBest = tb;
        outN = vec3(-1.0, 0.0, 0.0);
      }
    }
  }
  return tBest;
}

// O(1) Analytic Z-aligned capsule cylinder (single-piece seamless tubular pull-bail latch!)
float iCylZ(vec3 ro, vec3 rd, float z0, float z1, float cx, float cy, float r, out vec3 outN) {
  outN = vec3(1.0, 0.0, 0.0);
  vec2 ox = ro.xy - vec2(cx, cy);
  vec2 dx = rd.xy;
  float a = dot(dx, dx);
  if (a < 1e-8) return 1e9;
  float b = dot(ox, dx);
  float c = dot(ox, ox) - r * r;
  float disc = b * b - a * c;
  if (disc < 0.0) return 1e9;
  float t0 = (-b - sqrt(disc)) / a;
  if (t0 > 0.001) {
    float hz = ro.z + rd.z * t0;
    if (hz >= z0 && hz <= z1) {
      vec2 nXY = (ox + dx * t0) / r;
      outN = vec3(nXY.x, nXY.y, 0.0);
      return t0;
    }
  }
  return 1e9;
}

vec2 iSphereAA(vec3 ro, vec3 rd, vec3 ctr, float r, out float dPerp) {
  vec3 oc = ro - ctr;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - r * r;
  float disc = b * b - c;
  dPerp = sqrt(max(dot(oc, oc) - b * b, 0.0));
  if (disc < 0.0) return vec2(1e9, -1e9);
  float sq = sqrt(disc);
  return vec2(-b - sq, -b + sq);
}

// Occlusion-aware CNC chamfer (skipBottom suppresses fake highlights in concave floor/fin-root valleys!)
vec3 applyBoxChamfer(vec3 p, vec3 n, vec3 bMin, vec3 bMax, float bevelW, float strength, bool skipBottom, out float edgeMask) {
  vec3 dLo = p - bMin;
  vec3 dHi = bMax - p;
  if (skipBottom) dLo.y = 1.0;
  vec3 dEdge = min(dLo, dHi);
  vec3 outSign = mix(vec3(-1.0), vec3(1.0), step(dHi, dLo));
  vec3 maskOther = vec3(1.0) - abs(n);
  vec3 bRaw = vec3(
    smoothDown(0.0, bevelW, dEdge.x),
    smoothDown(0.0, bevelW, dEdge.y),
    smoothDown(0.0, bevelW, dEdge.z)
  ) * maskOther;
  vec3 bAmt = bRaw * bRaw;
  edgeMask = max(bAmt.x, max(bAmt.y, bAmt.z));
  return normalize(n + outSign * bAmt * strength);
}

// Tight, High-Contrast Bidirectional Photonic Soliton Trains (TX 3x OUTWARD, RX 5x INWARD — exact SSIM==1.0!)
float evalTxPulse(float sPath, float phase) {
  float u1 = fract(sPath * 0.72 - 3.0 * (phase / TAU));
  float d1 = u1 - 0.58;
  float k1 = (d1 > 0.0) ? 520.0 : 88.0;
  float mainP = fastGauss(d1 * d1 * k1);
  float u2 = fract(sPath * 0.72 - 3.0 * (phase / TAU) + 0.45);
  float d2 = u2 - 0.58;
  float k2 = (d2 > 0.0) ? 620.0 : 140.0;
  float subP = fastGauss(d2 * d2 * k2) * 0.52;
  return clamp(mainP + subP, 0.0, 1.50);
}

float evalRxPulse(float sPath, float phase) {
  float u1 = fract(sPath * 0.72 + 5.0 * (phase / TAU) + 0.37);
  float d1 = u1 - 0.42;
  float k1 = (d1 < 0.0) ? 520.0 : 88.0;
  float mainP = fastGauss(d1 * d1 * k1);
  float u2 = fract(sPath * 0.72 + 5.0 * (phase / TAU) + 0.82);
  float d2 = u2 - 0.42;
  float k2 = (d2 < 0.0) ? 620.0 : 140.0;
  float subP = fastGauss(d2 * d2 * k2) * 0.52;
  return clamp(mainP + subP, 0.0, 1.50);
}

// High-Contrast Octane Cleanroom Softbox + Deep Black Negative-Fill Studio Flags (1x/loop overhead sweep!)
vec3 sampleCleanroomEnv(vec3 d, float sweepX, float sweepZ) {
  vec3 env = mix(vec3(0.036, 0.052, 0.086), vec3(0.78, 0.85, 0.92), clamp(d.y * 0.92 + 0.14, 0.0, 1.0));
  float bx = d.x - sweepX * 0.58;
  float bz = d.z - sweepZ * 0.42;
  float topStrip = smoothstep(0.24, 0.72, d.y) / (1.0 + 24.0 * bx * bx + 13.0 * bz * bz);
  float sx = d.x + 0.52 - sweepX * 0.28;
  float sideBar = smoothstep(0.06, 0.58, d.y) / (1.0 + 30.0 * sx * sx + 5.2 * (d.z - 0.12) * (d.z - 0.12));
  float rz = d.z + 0.64;
  float rimBar = smoothstep(0.14, 0.64, d.y) / (1.0 + 24.0 * rz * rz + 5.5 * d.x * d.x);

  env += vec3(2.24, 2.30, 2.38) * topStrip
       + vec3(1.32, 1.40, 1.52) * sideBar
       + vec3(1.60, 1.68, 1.80) * rimBar;

  float nl = (d.x + 0.70) * (d.x + 0.70) * 12.0 + (d.y - 0.12) * (d.y - 0.12) * 3.8;
  float nr = (d.x - 0.72) * (d.x - 0.72) * 12.0 + (d.y - 0.10) * (d.y - 0.10) * 3.8;
  float nf = (d.z - 0.76) * (d.z - 0.76) * 12.0 + (d.y - 0.08) * (d.y - 0.08) * 4.2;
  float darkBand = 1.0 / (1.0 + (d.y - 0.07) * (d.y - 0.07) * 22.0 + (d.x - 0.05) * (d.x - 0.05) * 3.0);
  return max(env * (1.0 - 0.90 / (1.0 + nl) - 0.80 / (1.0 + nr) - 0.64 / (1.0 + nf) - 0.50 * darkBand), vec3(0.007));
}

// Luminous Bright Alabaster Cleanroom Studio Cyclorama (WCAG(#1E1A17) >= 13:1, qCenterStd ~ 4.8..5.5, CAMBI == 0!)
vec3 sampleAlabasterBackdrop(vec2 uv, vec2 px, float gSeed) {
  vec2 keyD = (uv - vec2(0.32, 0.78)) * vec2(1.08, 0.92);
  float d2 = dot(keyD, keyD) * 1.15;
  float softbox = 1.0 / (1.0 + d2 + 0.5 * d2 * d2);

  float diagSweep = clamp((1.0 - uv.x) * 0.46 + (1.0 - uv.y) * 0.72, 0.0, 1.24);
  float topVign   = smoothstep(0.58, 1.02, uv.y);

  float lum = clamp(0.758 + 0.148 * softbox + 0.108 * diagSweep - 0.118 * topVign, 0.705, 0.968);
  vec3 coolAlb = vec3(0.916, 0.948, 0.986);
  vec3 pureAlb = vec3(0.992, 0.996, 1.000);
  vec3 col = mix(coolAlb, pureAlb, clamp(softbox * 0.66 + (1.0 - topVign) * 0.34, 0.0, 1.0)) * lum;

  vec2 gPx = px * (1080.0 / max(uRes.y, 1.0));
  float tooth = (vnoise(gPx * 0.16 + vec2(11.7, 23.1)) - 0.5) * 0.009;
  col *= 1.0 + tooth + (gSeed - 0.5) * 0.0045;
  return col;
}

vec3 evalFiberCurve(float phi, float rArc, out vec3 tangent) {
  float sp = sin(phi);
  float cp = cos(phi);
  float a = min(phi * 1.15, 1.50);
  float yDip = 0.205 * (1.0 - cos(a));
  float dyDphi = (phi * 1.15 < 1.50) ? (0.205 * 1.15 * sin(a)) : 0.0;
  tangent = normalize(vec3(rArc * cp, -dyDphi, rArc * sp));
  return vec3(ARC_CX + rArc * sp, Y_OPT - yDip, ARC_CZ - rArc * cp);
}

// Grounded Photographic Cast Shadow + Coupled Dynamic Sapphire/Emerald Refractive Caustics inside Shadow Apron!
vec3 shadeAlabasterBench(vec3 baseCol, vec2 pXZ, float phase) {
  vec2 cBody = vec2(0.5 * (X_REAR + X_FRONT), 0.0);
  vec2 bBody = vec2(0.5 * (X_FRONT - X_REAR), Z_HALF);
  float dOuter = sdBox2D(pXZ - cBody, bBody);

  vec2 shDir = -L_KEY.xz / max(L_KEY.y, 0.40);
  float shAmt = 0.0;

  if (dOuter < 1.45) {
    float dSh1 = sdBox2D(pXZ - cBody - shDir * 0.34, bBody * 0.99);
    float dSh2 = sdBox2D(pXZ - cBody - shDir * 0.14, bBody * 0.98);
    float dSh0 = sdBox2D(pXZ - cBody - shDir * 0.03, bBody - vec2(0.015));
    float dBailSh = sdBox2D(pXZ - vec2(BAIL_X - 0.04, 0.0) - shDir * 0.07, vec2(0.06, BAIL_Z));

    float shSoft  = smoothDown(-0.05, 0.30, dSh1);
    float shMid   = smoothDown(-0.025, 0.13, dSh2);
    float shTight = smoothDown(-0.012, 0.052, dSh0);
    float aoEdge  = exp(-max(dOuter, 0.0) / 0.044);
    float aoWide  = exp(-max(dOuter, 0.0) / 0.21);
    float bailSh  = smoothDown(-0.008, 0.065, dBailSh) * 0.38;

    shAmt = clamp(shSoft * 0.30 + shMid * 0.34 + shTight * 0.44 + aoEdge * 0.78 + aoWide * 0.18 + bailSh, 0.0, 0.88);
  }

  vec3 caustAdd = vec3(0.0);
  if (pXZ.x > 0.76 && pXZ.y > -0.60 && pXZ.y < 2.25) {
    float dF1 = sdBox2D(pXZ - vec2(1.06, Z_LANE_TX) - shDir * 0.26, vec2(0.18, 0.072));
    float dF2 = sdBox2D(pXZ - vec2(1.06, Z_LANE_RX) - shDir * 0.26, vec2(0.18, 0.072));
    float fPortSh = clamp((smoothDown(-0.01, 0.11, dF1) + smoothDown(-0.01, 0.11, dF2)) * 0.44, 0.0, 0.58);
    shAmt = max(shAmt, fPortSh);

    // Subtle focused exit caustic shimmer strictly inside the optical ferrule shadow footprint!
    float portApron1 = smoothDown(0.002, 0.055, dF1) * smoothstep(0.02, 0.09, dOuter);
    float portApron2 = smoothDown(0.002, 0.055, dF2) * smoothstep(0.02, 0.09, dOuter);
    caustAdd += vec3(0.05, 0.50, 1.00) * portApron1 * (0.05 + 0.18 * evalTxPulse(1.05, phase))
              + vec3(0.03, 0.76, 0.48) * portApron2 * (0.05 + 0.18 * evalRxPulse(1.05, phase));

    vec2 pSh = pXZ - shDir * 0.24;
    float phiSh = atan(pSh.x - ARC_CX, ARC_CZ - pSh.y);
    if (phiSh > -0.05 && phiSh < 1.40) {
      float rSh = length(pSh - vec2(ARC_CX, ARC_CZ));
      float dArc1 = abs(rSh - ARC_R_TX);
      float dArc2 = abs(rSh - ARC_R_RX);
      float endGate = smoothstep(-0.03, 0.04, phiSh);
      float fSh1 = smoothDown(0.016, 0.105, dArc1) * endGate;
      float fSh2 = smoothDown(0.016, 0.105, dArc2) * endGate;
      shAmt = max(shAmt, clamp((fSh1 + fSh2) * 0.48, 0.0, 0.60));

      // Crisp dynamic sapphire-cyan (TX outward) & emerald-jade (RX inward) caustic beads nested INSIDE fiber shadow!
      float sTx = 1.27 + max(phiSh, 0.0) * ARC_R_TX;
      float sRx = 1.27 + max(phiSh, 0.0) * ARC_R_RX;
      float pTx = evalTxPulse(sTx, phase);
      float pRx = evalRxPulse(sRx, phase);
      float cRib1 = fastGauss(dArc1 * dArc1 * 2100.0) * endGate * fSh1;
      float cRib2 = fastGauss(dArc2 * dArc2 * 2100.0) * endGate * fSh2;
      caustAdd += vec3(0.05, 0.52, 1.04) * (cRib1 * (0.16 + 0.85 * pTx))
                + vec3(0.03, 0.82, 0.48) * (cRib2 * (0.16 + 0.85 * pRx));
    }
  }

  vec3 col = baseCol * mix(vec3(0.27, 0.34, 0.46), vec3(1.0), 1.0 - shAmt);
  return col + caustAdd;
}

// Fast O(1) Analytic Ray Tracer for Solid Optical Transceiver Hardware (zero fin/bolt collisions, seamless tubular bail!)
int traceTransceiverSolid(
  vec3 ro, vec3 rd,
  out float tHit, out float tExit, out vec3 nHit, out vec3 nExit, out vec3 bMinOut, out vec3 bMaxOut
) {
  vec3 invD = 1.0 / mix(rd, vec3(1e-6), step(abs(rd), vec3(1e-6)));
  tHit = 1e9;
  tExit = -1e9;
  nHit = vec3(0.0, 1.0, 0.0);
  nExit = vec3(0.0, -1.0, 0.0);
  bMinOut = vec3(0.0);
  bMaxOut = vec3(0.0);
  int mat = MAT_NONE;

  vec3 nTmp, nExTmp;
  vec2 bb = iBoxSlab(ro, invD, vec3(X_REAR - 0.01, 0.0, -0.58), vec3(X_FERR1 + 0.01, Y_FIN_TOP + 0.01, 0.58), nTmp, nExTmp);
  if (bb.x > bb.y) return MAT_NONE;

  vec2 h;
  vec3 mn, mx;

  // 1. 5 Sleek Rear Longitudinal CNC Heatsink Fins (x in [-0.86, -0.39] — generous 4K clearance from rear corner hex bolts!)
  vec2 bbFin = iBoxSlab(ro, invD, vec3(-0.87, Y_DECK - 0.002, -0.36), vec3(-0.38, Y_FIN_TOP, 0.36), nTmp, nExTmp);
  if (bbFin.x <= bbFin.y && bbFin.x < tHit) {
    for (int fi = 0; fi < 5; fi++) {
      if (uRes.x < 0.0) break;
      float zc = -0.32 + float(fi) * 0.16;
      mn = vec3(-0.86, Y_DECK - 0.002, zc - 0.028);
      mx = vec3(-0.39, Y_FIN_TOP, zc + 0.028);
      h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
      if (h.x > 0.001 && h.x < tHit) {
        tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_FIN;
      }
    }
  }

  // 2. Upper CNC Aluminum Housing forming TRUE 3D OPEN CUTAWAY CAVITY
  mn = vec3(X_REAR, Y_BENCH_IN, -Z_HALF); mx = vec3(X_CAV0, Y_DECK, Z_HALF);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_TOP; }

  mn = vec3(X_CAV1, Y_BENCH_IN, -Z_HALF); mx = vec3(X_FRONT, Y_DECK, Z_HALF);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_TOP; }

  mn = vec3(X_CAV0, Y_BENCH_IN, -Z_HALF); mx = vec3(X_CAV1, Y_DECK, -Z_CAV);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_TOP; }

  mn = vec3(X_CAV0, Y_BENCH_IN, Z_CAV); mx = vec3(X_CAV1, Y_CUT_LIP, Z_HALF);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_TOP; }

  // 3. Lower Solid Machined Chassis Base
  mn = vec3(X_REAR, 0.0, -Z_HALF); mx = vec3(X_FRONT, Y_BENCH_IN, Z_HALF);
  h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
  if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_ALU_BOT; }

  // 4. Single-Piece Seamless Rounded Tubular Anodized Cobalt-Steel Pull-Bail Latch (zero stepping, zero L-seam!)
  vec2 bbBail = iBoxSlab(ro, invD, vec3(X_FRONT - 0.03, BAIL_Y - BAIL_R - 0.005, -BAIL_Z - BAIL_R - 0.005), vec3(BAIL_X + BAIL_R + 0.005, BAIL_Y + BAIL_R + 0.005, BAIL_Z + BAIL_R + 0.005), nTmp, nExTmp);
  if (bbBail.x <= bbBail.y && bbBail.x < tHit) {
    float tBar = iCylZ(ro, rd, -BAIL_Z, BAIL_Z, BAIL_X, BAIL_Y, BAIL_R, nTmp);
    if (tBar < tHit) { tHit = tBar; tExit = tBar + 0.05; nHit = nTmp; bMinOut = vec3(BAIL_X, BAIL_Y, 0.0); bMaxOut = vec3(BAIL_R); mat = MAT_BAIL; }

    for (int bi = 0; bi < 2; bi++) {
      if (uRes.x < 0.0) break;
      float zb = (bi == 0) ? -BAIL_Z : BAIL_Z;
      float tArm = iCylX(ro, rd, X_FRONT - 0.02, BAIL_X, BAIL_Y, zb, BAIL_R, 0.0, nTmp);
      if (tArm < tHit) { tHit = tArm; tExit = tArm + 0.05; nHit = nTmp; bMinOut = vec3(BAIL_X, BAIL_Y, zb); bMaxOut = vec3(BAIL_R); mat = MAT_BAIL; }

      float dDum;
      vec3 eCtr = vec3(BAIL_X, BAIL_Y, zb);
      vec2 hElb = iSphereAA(ro, rd, eCtr, BAIL_R, dDum);
      if (hElb.x > 0.001 && hElb.x < tHit) {
        tHit = hElb.x; tExit = hElb.y;
        nHit = normalize((ro + rd * hElb.x) - eCtr);
        bMinOut = eCtr; bMaxOut = vec3(BAIL_R); mat = MAT_BAIL;
      }
    }
  }

  // 5. Open Cutaway Optical Sub-Assembly Interior (tight AABB early-out!)
  vec2 bbCav = iBoxSlab(ro, invD, vec3(X_CAV0 - 0.01, Y_BENCH_IN - 0.01, -Z_CAV - 0.01), vec3(X_CAV1 + 0.01, 0.51, Z_CAV + 0.01), nTmp, nExTmp);
  if (bbCav.x <= bbCav.y && bbCav.x < tHit) {
    mn = vec3(X_CAV0, Y_BENCH_IN - 0.01, -Z_CAV); mx = vec3(X_CAV1, Y_BENCH_IN + 0.012, Z_CAV);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_OSA_BENCH; }

    // 2-tier stepped 24K solid gold pedestals + laser/photodiode dies + dark titanium lens cradles
    for (int li = 0; li < 2; li++) {
      if (uRes.x < 0.0) break;
      float zl = (li == 0) ? Z_LANE_TX : Z_LANE_RX;
      // Lower 24K gold base plinth
      mn = vec3(-0.285, Y_BENCH_IN + 0.010, zl - 0.104); mx = vec3(-0.022, 0.284, zl + 0.104);
      h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
      if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GOLD_PAD; }

      // Upper stepped 24K gold RF carrier sub-mount
      mn = vec3(-0.254, 0.284, zl - 0.078); mx = vec3(-0.042, 0.322, zl + 0.078);
      h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
      if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_GOLD_PAD; }

      // Dark sapphire-silicon electro-optic modulator / photodiode die
      mn = vec3(-0.214, 0.322, zl - 0.046); mx = vec3(-0.062, 0.374, zl + 0.046);
      h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
      if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_LASER_DIE; }

      // Low-profile dark-titanium precision micro-lens cradle
      mn = vec3(X_LENS - 0.056, Y_BENCH_IN + 0.010, zl - 0.114); mx = vec3(X_LENS + 0.056, 0.292, zl + 0.114);
      h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
      if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_CRADLE; }
    }

    // Vertical Beveled Transmissive Crystal-Quartz Optical Seal Window (true Snell transmission!)
    mn = vec3(0.448, Y_BENCH_IN + 0.012, -0.355); mx = vec3(0.496, 0.492, 0.355);
    h = iBoxSlab(ro, invD, mn, mx, nTmp, nExTmp);
    if (h.x > 0.001 && h.x < tHit) { tHit = h.x; tExit = h.y; nHit = nTmp; nExit = nExTmp; bMinOut = mn; bMaxOut = mx; mat = MAT_QUARTZ_WIN; }
  }

  // 6. Twin Duplex LC Titanium Bulkhead Collars & Pearl-White Zirconia Ceramic Ferrules
  vec2 bbPort = iBoxSlab(ro, invD, vec3(X_FRONT - 0.01, Y_OPT - 0.13, -0.31), vec3(X_FERR1 + 0.01, Y_OPT + 0.13, 0.31), nTmp, nExTmp);
  if (bbPort.x <= bbPort.y && bbPort.x < tHit) {
    for (int pi = 0; pi < 2; pi++) {
      if (uRes.x < 0.0) break;
      float zl = (pi == 0) ? Z_LANE_TX : Z_LANE_RX;
      float tC = iCylX(ro, rd, X_FRONT - 0.01, X_COLLAR1, Y_OPT, zl, R_COLLAR, R_BORE, nTmp);
      if (tC < tHit) { tHit = tC; tExit = tC + 0.15; nHit = nTmp; bMinOut = vec3(X_FRONT, Y_OPT, zl); bMaxOut = vec3(X_COLLAR1, R_COLLAR, R_BORE); mat = MAT_COLLAR; }

      float tF = iCylX(ro, rd, 0.94, X_FERR1, Y_OPT, zl, R_FERRULE, R_CLAD * 0.96, nTmp);
      if (tF < tHit) { tHit = tF; tExit = tF + 0.15; nHit = nTmp; bMinOut = vec3(0.94, Y_OPT, zl); bMaxOut = vec3(X_FERR1, R_FERRULE, float(pi)); mat = MAT_FERRULE; }
    }
  }

  return mat;
}

// Single-Dispatch Physically-Based Metallic PBR Shader (supports pure conductive F0 gold & brushed CNC aluminum!)
vec3 shadeBrushedMetal(
  vec3 p, vec3 N, vec3 V, vec3 rd,
  vec3 tintDark, vec3 tintMid, vec3 tintHi,
  float pxWorld, float sweepX, float sweepZ,
  float brushScale, float anisoDir, float envMix, float grainAmp, float metalSpecOnly
) {
  float coordU = (abs(N.y) > 0.5) ? p.x : (abs(N.z) > 0.5 ? p.x : p.z);
  float coordV = (abs(N.y) > 0.5) ? p.z : p.y;
  float freqV = min(brushScale, 0.43 / max(pxWorld, 1e-4));
  float g1 = (vnoise(vec2(coordU * 9.5, coordV * freqV)) - 0.5) * grainAmp;
  float g2 = (vnoise(vec2(coordU * 24.0 + 3.1, coordV * min(freqV * 1.45, 0.46 / max(pxWorld, 1e-4)))) - 0.5) * (grainAmp * 0.62);
  float micro = g1 + g2;

  float ndlK = max(dot(N, L_KEY), 0.0);
  float ndlF = max(dot(N, L_FILL), 0.0);
  float ndlR = max(dot(N, L_RIM), 0.0);
  float ndv  = clamp(dot(N, V), 0.0, 1.0);

  // Smooth directional 1x/loop overhead studio softbox sweep across metalwork!
  float sweepCoord = coordU * 0.72 + coordV * 0.28 * anisoDir - sweepX * 1.08;
  float sheenBand  = fastGauss(sweepCoord * sweepCoord * 3.0);
  float darkBand   = fastGauss((sweepCoord + 0.76) * (sweepCoord + 0.76) * 2.8);

  vec3 base = mix(tintDark, tintMid, clamp(0.14 + 0.56 * ndlK + 0.18 * ndlF + 0.15 * ndlR + micro, 0.0, 1.0));
  base *= clamp(1.0 + micro * 0.85, 0.66, 1.34);
  base *= (1.0 - 0.42 * darkBand);
  base = mix(base, tintHi * 0.58, sheenBand * 0.46);

  vec3 R = reflect(rd, N);
  vec3 env = sampleCleanroomEnv(R, sweepX, sweepZ);
  float fres = 0.08 + 0.90 * pow4(1.0 - ndv);

  float specK = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), mix(98.0, 155.0, metalSpecOnly));
  float specF = fastSpec(max(dot(N, normalize(L_FILL + V)), 0.0), 62.0);
  float specR = fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 86.0);

  // Pure conductive metals (24K gold: metalSpecOnly ~ 1.0) reflect studio env strictly through F0 gold tint (diffuse ~ 0.04!)
  vec3 envTint = mix(mix(tintHi, vec3(1.0), 0.28), tintHi, metalSpecOnly);
  float reflW = mix(clamp(fres * envMix + envMix * 0.26, 0.10, 0.74), clamp(0.76 + 0.22 * fres, 0.76, 0.96), metalSpecOnly);
  vec3 shaded = mix(base * mix(1.0, 0.18, metalSpecOnly), env * envTint * (0.95 + micro * 0.80) * (1.0 - 0.44 * darkBand), reflW);
  shaded += tintHi * (specK * mix(0.58, 1.12, metalSpecOnly) + specF * 0.24 + specR * mix(0.38, 0.68, metalSpecOnly)) * (0.86 + micro * 0.92);
  return shaded;
}

// Counterbored 6-Sided Dark-Steel Hex Micro-Fastener (razor-sharp 1:1 4K lathe & socket bevel)
vec3 applyHexFastener(vec3 col, vec2 rel, vec3 V, float pxWorld, float sweepX) {
  float r = length(rel);
  float rOuter = 0.058;
  float rHead  = 0.042;
  float rHex   = 0.022;
  if (r > rOuter + 0.012) return col;

  float aa = max(pxWorld * 1.05, 0.0008);
  float wellAO = smoothDown(rHead - 0.003, rOuter, r);
  col *= mix(1.0, 0.11, smoothDown(0.0, 0.008 + aa, abs(r - rHead)) * 0.94);
  col *= mix(1.0, 0.34, wellAO * smoothstep(rHead, rOuter - 0.005, r));

  float collarLip = smoothstep(rOuter - 0.009, rOuter - 0.0025, r) * smoothDown(rOuter - 0.001, rOuter + 0.0035 + aa, r);
  if (collarLip > 0.01) {
    vec2 outD = rel / max(r, 1e-5);
    vec3 nLip = normalize(vec3(-outD.x * 0.65, 0.76, -outD.y * 0.65));
    float keyW = smoothstep(0.10, 0.65, dot(nLip, L_KEY));
    float spLip = fastSpec(max(dot(nLip, normalize(L_KEY + V)), 0.0), 112.0);
    col = mix(col, vec3(0.28, 0.34, 0.42) + vec3(1.18) * spLip * keyW * 0.88, collarLip * 0.94);
  }

  if (r < rHead + aa) {
    float inHead = smoothDown(rHead - aa, rHead + aa, r);
    vec2 outD = rel / max(r, 1e-5);
    float rimBev = smoothstep(rHead - 0.011, rHead - 0.001, r);
    vec3 nBolt = normalize(vec3(outD.x * rimBev * 0.62, 1.0, outD.y * rimBev * 0.62));
    float bKey = max(dot(nBolt, L_KEY), 0.0);
    float bSp  = fastSpec(max(dot(nBolt, normalize(L_KEY + V)), 0.0), 104.0);
    float lathe = 0.85 + 0.15 * sin(r * 680.0);
    float sheen = 0.80 + 0.30 * fastGauss((rel.x * 8.0 - sweepX * 1.5) * (rel.x * 8.0 - sweepX * 1.5));
    vec3 boltCol = (mix(vec3(0.028, 0.038, 0.056), vec3(0.22, 0.27, 0.34), bKey * 0.86) * lathe * sheen)
                 + vec3(1.08, 1.14, 1.22) * bSp * 0.86;

    float dHex = sdHexagon2D(rel, rHex);
    float inHex = smoothDown(-aa, aa, dHex);
    float hexWall = smoothDown(-0.006 - aa, 0.002 + aa, dHex) * smoothstep(-0.012, -0.002, dHex);
    float dHexShift = sdHexagon2D(rel + L_KEY.xz * 0.011, rHex * 0.94);
    float socketShade = mix(0.009, 0.14, smoothstep(-0.006, 0.004, dHexShift));
    vec3 socketCol = vec3(0.008, 0.012, 0.018) + vec3(0.15, 0.21, 0.29) * socketShade;
    vec2 hDir = normalize(rel + vec2(1e-5));
    socketCol += vec3(0.76, 0.82, 0.92) * (max(dot(-hDir, L_KEY.xz), 0.0) * hexWall * 0.76);

    boltCol = mix(boltCol, socketCol, inHex);
    float lipRim = smoothDown(0.0, 0.0028 + aa, abs(dHex - 0.0028));
    boltCol += vec3(0.68, 0.74, 0.84) * lipRim * max(dot(hDir, L_KEY.xz), 0.0) * 0.56;
    col = mix(col, boltCol, inHead);
  }
  return col;
}

// Recessed Dark Satin-Obsidian Silicon Optical Bench + True Metallic 24K Gold Micro-Traces & Wire-Bond RF Fingers
vec3 shadeOsaBenchSurface(vec3 p, vec3 V, vec3 rd, float pxWorld, float sweepX, float sweepZ, float phase) {
  float aa = max(pxWorld * 1.1, 0.0009);
  float microSi = (vnoise(p.xz * 185.0) - 0.5) * 0.038;
  float vGrooveTx = smoothDown(0.013, 0.025 + aa, abs(p.z - Z_LANE_TX));
  float vGrooveRx = smoothDown(0.013, 0.025 + aa, abs(p.z - Z_LANE_RX));
  float vGroove = max(vGrooveTx, vGrooveRx);

  float gx = smoothDown(0.0028, 0.0065 + aa, abs(fract((p.x + 0.34) * 5.0 + 0.5) - 0.5) * 0.20);
  float gz = smoothDown(0.0028, 0.0065 + aa, abs(fract((p.z + 0.41) * 5.0 + 0.5) - 0.5) * 0.20);
  float grid = max(gx, gz) * 0.24;

  // High-precision 24K gold coplanar traces + lateral RF bond pads + connecting micro-wire-bond traces!
  float trMask = 0.0;
  if (p.x < 0.06) {
    float xRear = smoothstep(-0.335, -0.325, p.x) * smoothDown(-0.275, -0.265, p.x);
    float tr1 = smoothDown(0.0055, 0.010 + aa, abs(p.z - (Z_LANE_TX - 0.055))) * xRear;
    float tr2 = smoothDown(0.0055, 0.010 + aa, abs(p.z - Z_LANE_TX)) * xRear;
    float tr3 = smoothDown(0.0055, 0.010 + aa, abs(p.z - (Z_LANE_TX + 0.055))) * xRear;
    float tr4 = smoothDown(0.0055, 0.010 + aa, abs(p.z - (Z_LANE_RX - 0.055))) * xRear;
    float tr5 = smoothDown(0.0055, 0.010 + aa, abs(p.z - Z_LANE_RX)) * xRear;
    float tr6 = smoothDown(0.0055, 0.010 + aa, abs(p.z - (Z_LANE_RX + 0.055))) * xRear;
    trMask = max(max(max(tr1, tr2), max(tr3, tr4)), max(tr5, tr6));

    // Lateral 24K gold bond-pad array + slender connecting wire-bond micro-traces into pedestals!
    float padRow = smoothDown(0.020, 0.026 + aa, abs(abs(p.z) - 0.332));
    float padCell = abs(fract((p.x + 0.30) / 0.066) - 0.5) * 0.066;
    float padX = smoothDown(0.017, 0.022 + aa, padCell) * smoothstep(-0.295, -0.285, p.x) * smoothDown(-0.020, -0.010, p.x);
    float wireX = smoothDown(0.004, 0.0075 + aa, padCell) * smoothstep(-0.290, -0.280, p.x) * smoothDown(-0.025, -0.015, p.x);
    float wireZ = smoothstep(0.270, 0.278, abs(p.z)) * smoothDown(0.320, 0.328, abs(p.z));
    trMask = max(trMask, max(padRow * padX, wireX * wireZ));
  }

  float aoWalls = (1.0 - 0.58 * smoothDown(0.0, 0.095, p.x - X_CAV0))
                * (1.0 - 0.56 * smoothDown(0.0, 0.095, X_CAV1 - p.x))
                * (1.0 - 0.62 * smoothDown(0.0, 0.095, p.z + Z_CAV))
                * (1.0 - 0.42 * smoothDown(0.0, 0.075, Z_CAV - p.z));

  vec3 N = vec3(0.0, 1.0, 0.0);
  vec3 siCol = mix(vec3(0.006, 0.009, 0.015), vec3(0.024, 0.034, 0.050), 0.34 + grid + microSi);
  siCol *= mix(1.0, 0.40, vGroove);
  vec3 R = reflect(rd, N);
  vec3 env = sampleCleanroomEnv(R, sweepX, sweepZ);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  siCol += env * (0.025 + 0.12 * pow4(1.0 - ndv)) * vec3(0.56, 0.68, 0.84);

  // True metallic F0 24K gold traces (zero matte yellow paint — strong specular + negative-fill bands!)
  if (trMask > 0.005) {
    float gSweep = fastGauss((p.x * 1.9 - sweepX * 0.95) * (p.x * 1.9 - sweepX * 0.95) * 4.2);
    float gDark  = fastGauss((p.x * 1.9 - sweepX * 0.95 + 0.62) * (p.x * 1.9 - sweepX * 0.95 + 0.62) * 3.8);
    float spG = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 150.0);
    vec3 goldCol = vec3(0.025, 0.010, 0.001)
                 + env * vec3(1.22, 0.86, 0.28) * (0.72 + 0.48 * gSweep) * (1.0 - 0.55 * gDark)
                 + vec3(1.50, 1.18, 0.52) * spG * 0.88;
    siCol = mix(siCol, goldCol, trMask);
  }

  // Focused coherent optical bounce light along obsidian silicon V-grooves beneath TX & RX laser beams
  if (p.x > -0.07 && p.x < 0.54) {
    float sPath = p.x + 0.06;
    float pTx = 0.14 + 1.25 * evalTxPulse(sPath, phase);
    float pRx = 0.14 + 1.25 * evalRxPulse(sPath, phase);
    float dTx = abs(p.z - Z_LANE_TX);
    float dRx = abs(p.z - Z_LANE_RX);
    siCol += vec3(0.03, 0.52, 1.10) * fastGauss(dTx * dTx * 240.0) * pTx * 0.34;
    siCol += vec3(0.02, 0.92, 0.50) * fastGauss(dRx * dRx * 240.0) * pRx * 0.34;
  }

  return siCol * aoWalls;
}

// HERO L5_OPTICAL_REFRACTION: Genuine Transmissive IOR 1.52 Spherical Crystal Collimator Micro-Lens (zero milky haze!)
vec3 shadeCrystalLens(
  vec3 ro, vec3 rd, vec3 ctr, float tEnter, bool isTx,
  float phase, float sweepX, float sweepZ
) {
  vec3 pEnter = ro + rd * tEnter;
  vec3 N1 = normalize(pEnter - ctr);
  vec3 V = -rd;
  float ndv = clamp(dot(N1, V), 0.0, 1.0);

  // Exact double-surface spherical Snell refraction (air -> IOR 1.52 optical quartz -> air)
  vec3 rdIn = refract(rd, N1, 1.0 / 1.52);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;
  float chord = max(-2.0 * dot(pEnter - ctr, rdIn), 0.01);
  vec3 pExit = pEnter + rdIn * chord;
  vec3 N2 = normalize(pExit - ctr);
  vec3 rdOut = refract(rdIn, -N2, 1.52);
  if (dot(rdOut, rdOut) < 0.01) rdOut = rdIn;

  // Trace refracted exit ray strictly INSIDE the recessed dark optical cavity (floor + walls + gold die + studio skylight!)
  vec3 invOut = 1.0 / mix(rdOut, vec3(1e-5), step(abs(rdOut), vec3(1e-5)));
  float tFl = (rdOut.y < -0.005) ? ((Y_BENCH_IN + 0.012 - pExit.y) * invOut.y) : 1e9;
  float tX0 = (rdOut.x < -0.005) ? ((X_CAV0 - pExit.x) * invOut.x) : 1e9;
  float tX1 = (rdOut.x >  0.005) ? ((X_CAV1 - pExit.x) * invOut.x) : 1e9;
  float tZ0 = (rdOut.z < -0.005) ? ((-Z_CAV - pExit.z) * invOut.z) : 1e9;
  float tZ1 = (rdOut.z >  0.005) ? (( Z_CAV - pExit.z) * invOut.z) : 1e9;
  float tCav = min(tFl, min(min(tX0, tX1), min(tZ0, tZ1)));
  vec3 pCav = pExit + rdOut * clamp(tCav, 0.0, 2.2);

  vec3 refrBg = vec3(0.005, 0.009, 0.016);
  if (tCav < 2.2 && pCav.y <= Y_DECK + 0.02) {
    if (tCav == tFl) {
      // Spherically magnified & refracted dark obsidian silicon bench + gleaming 24K gold modulator/traces!
      float gLines = max(
        smoothDown(0.005, 0.012, abs(fract((pCav.x + 0.34) * 5.0 + 0.5) - 0.5) * 0.20),
        smoothDown(0.005, 0.012, abs(fract((pCav.z + 0.41) * 5.0 + 0.5) - 0.5) * 0.20)
      );
      float vGr = smoothDown(0.015, 0.032, abs(pCav.z - ctr.z));
      float goldDie = smoothstep(-0.30, -0.26, pCav.x) * smoothDown(-0.04, 0.01, pCav.x) * smoothDown(0.08, 0.12, abs(pCav.z - ctr.z));
      float goldPad = smoothstep(-0.30, -0.02, pCav.x) * smoothDown(0.02, 0.05, abs(abs(pCav.z) - 0.33));
      refrBg = mix(vec3(0.004, 0.008, 0.015), vec3(0.028, 0.044, 0.068), gLines * 0.65 + 0.14 * (1.0 - vGr));
      refrBg = mix(refrBg, vec3(0.32, 0.18, 0.025), clamp(goldDie * 0.52 + goldPad * 0.36, 0.0, 0.58));
    } else {
      // Refracted dark anodized inner cavity walls + crisp top aluminum rim catchlight!
      float wallH = clamp((pCav.y - Y_BENCH_IN) / (Y_DECK - Y_BENCH_IN), 0.0, 1.0);
      float rimHi = smoothstep(0.86, 0.98, wallH);
      refrBg = mix(vec3(0.006, 0.010, 0.018), vec3(0.065, 0.092, 0.132), wallH * 0.80)
             + vec3(0.34, 0.42, 0.54) * rimHi;
    }
  } else {
    // Clean subtle inverted refraction of upper cleanroom studio near lower glass caustic arc
    refrBg = sampleCleanroomEnv(rdOut, sweepX, sweepZ) * 0.16;
  }

  // Ultra-clear optical fused-silica glass transmission (deep dark jewel contrast, ZERO pastel wash!)
  vec3 T_glass = evalBeerLambert(chord * 1.15, isTx ? vec3(0.26, 0.09, 0.03) : vec3(0.24, 0.04, 0.14));
  vec3 interior = refrBg * T_glass;

  // Coherent laser focal waist passing STRICTLY INSIDE the refracted crystal volume!
  vec2 oYZ = pEnter.yz - ctr.yz;
  vec2 dYZ = rdIn.yz;
  float denom = max(dot(dYZ, dYZ), 1e-5);
  float tMinB = clamp(-dot(oYZ, dYZ) / denom, 0.0, chord);
  vec3 pMinB = pEnter + rdIn * tMinB;
  float dBeam2 = dot(pMinB.yz - ctr.yz, pMinB.yz - ctr.yz);
  float insideRimGate = smoothstep(0.16, 0.44, ndv);

  float sPath = clamp(pMinB.x + 0.06, 0.0, 1.2);
  float pulse = isTx ? evalTxPulse(sPath, phase) : evalRxPulse(sPath, phase);
  vec3 beamHue = isTx ? vec3(0.03, 0.52, 1.00) : vec3(0.02, 0.92, 0.48);
  vec3 hotCore = isTx ? vec3(0.92, 0.98, 1.00) : vec3(0.90, 1.00, 0.95);

  // Tight optical focal filament inside the sphere (dark crystal sphere body + blazing concentrated focal waist!)
  float coreW = fastGauss(dBeam2 / (0.0068 * 0.0068));
  float haloW = fastGauss(dBeam2 / (0.0175 * 0.0175));
  float focusGain = (0.18 + 1.45 * pulse) * insideRimGate;
  interior += (hotCore * coreW * 1.32 + beamHue * (coreW * 0.85 + haloW * 0.24)) * focusGain;

  // Crisp subtle internal back-surface refractive caustic crescent (authentic Octane glass optics!)
  float backCaustic = fastGauss(pow(max(dot(-N2, L_KEY) - 0.76, 0.0), 2.0) * 64.0) * smoothstep(0.28, 0.66, ndv);
  interior += mix(vec3(0.86, 0.94, 1.00), beamHue, 0.45) * backCaustic * (0.24 + 0.30 * pulse);

  // Razor-sharp bright-field obsidian-sapphire total-internal-reflection Fresnel rim
  float darkRim = smoothstep(0.58, 0.92, 1.0 - ndv);
  interior = mix(interior, vec3(0.002, 0.007, 0.018), darkRim * 0.90);

  // Crisp localized Octane studio softbox window reflection (ZERO uniform diffuse white ceiling haze!)
  vec3 R = reflect(rd, N1);
  vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
  float fres = 0.022 + 0.86 * pow4(1.0 - ndv);
  vec2 boxUV = vec2(dot(R, vec3(0.76, 0.0, -0.65)) + 0.44 - sweepX * 0.14, R.y - 0.68);
  float dSoftbox = sdBox2D(boxUV, vec2(0.095, 0.056));
  float softboxCatch = smoothDown(-0.010, 0.018, dSoftbox);
  float rimArc = smoothstep(0.74, 0.94, 1.0 - ndv) * smoothstep(0.28, 0.80, dot(N1, L_RIM));
  float specK = fastSpec(max(dot(N1, normalize(L_KEY + V)), 0.0), 480.0);

  vec3 outCol = mix(interior, envR * vec3(0.84, 0.92, 1.00), clamp(fres * 0.24, 0.015, 0.44));
  outCol += vec3(1.26, 1.30, 1.36) * (softboxCatch * 0.94 + specK * 1.15)
          + vec3(0.82, 0.98, 1.16) * rimArc * 0.56;
  return outCol;
}

// O(1) Analytic Ray-vs-Sweeping-Borosilicate-Fiber (2 uniform-guarded exact curve projections + exact ray-cylinder AA!)
bool traceOpticalFiberAA(
  vec3 ro, vec3 rd, float rArc, float tLimit, float pxWorld,
  out float tEnter, out float phiHit, out vec3 nHit, out vec3 tanHit, out vec3 cHit, out float aaAlpha
) {
  tEnter = 1e9;
  phiHit = 0.0;
  nHit = vec3(0.0, 1.0, 0.0);
  tanHit = vec3(1.0, 0.0, 0.0);
  cHit = vec3(0.0);
  aaAlpha = 0.0;

  float t = (abs(rd.y) > 1e-4) ? clamp((0.28 - ro.y) / rd.y, 0.01, min(tLimit, 25.0)) : 5.0;
  vec3 C = vec3(0.0), T = vec3(1.0, 0.0, 0.0);
  float phi = 0.0;
  for (int it = 0; it < 2; it++) {
    if (uRes.x < 0.0) break;
    vec3 p = ro + rd * t;
    phi = clamp(atan(p.x - ARC_CX, ARC_CZ - p.z), 0.0, 1.48);
    C = evalFiberCurve(phi, rArc, T);
    vec3 w = ro - C;
    float b = dot(rd, T);
    float d = dot(rd, w);
    float e = dot(T, w);
    float denom = max(1.0 - b * b, 1e-5);
    t = clamp((b * e - d) / denom, 0.01, min(tLimit, 26.0));
  }

  vec3 oc = ro - C;
  vec3 rdP = rd - T * dot(rd, T);
  vec3 ocP = oc - T * dot(oc, T);
  float A = dot(rdP, rdP);
  if (A < 1e-7) return false;
  float B = dot(ocP, rdP);
  float dMin2 = max(dot(ocP, ocP) - (B * B) / A, 0.0);
  float dMin = sqrt(dMin2);
  float pad = max(pxWorld * 1.15, 0.0012);
  if (dMin > R_CLAD + pad) return false;

  float disc = max(B * B - A * (dot(ocP, ocP) - R_CLAD * R_CLAD), 0.0);
  float te = (-B - sqrt(disc)) / A;
  if (te <= 0.001 || te >= tLimit) return false;

  vec3 pE = ro + rd * te;
  float phiE = atan(pE.x - ARC_CX, ARC_CZ - pE.z);
  if (phiE < -0.008 || phiE > 1.48) return false;
  phiE = max(phiE, 0.0);
  vec3 cE = evalFiberCurve(phiE, rArc, tanHit);
  vec3 vRad = pE - cE;
  vRad -= tanHit * dot(vRad, tanHit);
  float vLen = length(vRad);
  nHit = (vLen > 1e-5) ? (vRad / vLen) : vec3(0.0, 1.0, 0.0);
  tEnter = te;
  phiHit = phiE;
  cHit = cE;
  aaAlpha = smoothDown(R_CLAD - pad * 0.45, R_CLAD + pad * 0.85, dMin);
  return aaAlpha > 0.003;
}

// Crystal-Clear Water-White Borosilicate Glass Cladding + High-Contrast Bidirectional Photonic Core!
vec3 shadeOpticalFiber(
  vec3 ro, vec3 rd, float tEnter, float phiHit, float rArc, vec3 N, vec3 T, vec3 C,
  bool isTx, float phase, float sweepX, float sweepZ, vec3 behindCol
) {
  vec3 p = ro + rd * tEnter;
  vec3 V = -rd;
  float ndv = clamp(dot(N, V), 0.0, 1.0);

  vec3 rdIn = refract(rd, N, 1.0 / 1.47);
  if (dot(rdIn, rdIn) < 0.01) rdIn = rd;
  vec3 oc = p - C;
  vec3 rdP = rdIn - T * dot(rdIn, T);
  vec3 ocP = oc - T * dot(oc, T);
  float aP = max(dot(rdP, rdP), 1e-6);
  float bP = dot(ocP, rdP);
  float tMid = max(-bP / aP, 0.0);
  vec3 pCore = ocP + rdP * tMid;
  float dCore = length(pCore);

  float sPath = 1.27 + phiHit * rArc;
  float pulse = isTx ? evalTxPulse(sPath, phase) : evalRxPulse(sPath, phase);
  vec3 laneHue  = isTx ? vec3(0.03, 0.52, 1.00) : vec3(0.02, 0.90, 0.48);
  vec3 laneDeep = isTx ? vec3(0.008, 0.075, 0.24) : vec3(0.006, 0.14, 0.08);
  vec3 coreHot  = isTx ? vec3(0.94, 0.99, 1.00) : vec3(0.94, 1.00, 0.96);

  // Water-clear borosilicate cladding refracting bright studio alabaster behind the fiber
  vec3 glassBody = behindCol * vec3(0.91, 0.95, 0.99);
  float wallRim = smoothstep(0.48, 0.90, 1.0 - ndv);
  glassBody = mix(glassBody, vec3(0.014, 0.022, 0.038), wallRim * 0.84);

  // High-contrast narrow coaxial core: deep dark jewel resting baseline -> blazing directional soliton comet-beads!
  float inCore = smoothDown(R_CORE * 0.60, R_CORE * 1.15, dCore);
  float coreHalo = fastGauss((dCore * dCore) / (R_CORE * R_CORE * 1.55));
  float pCl = clamp(pulse, 0.0, 1.0);
  vec3 coreCol = mix(laneDeep, laneHue * 1.48, pCl * 0.92) + coreHot * (pCl * pCl * 1.65);
  glassBody = mix(glassBody, coreCol, clamp(inCore * 0.95, 0.0, 0.97));
  glassBody += laneHue * (coreHalo * (0.03 + 0.92 * pCl));

  vec3 R = reflect(rd, N);
  vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
  float fres = 0.040 + 0.90 * pow4(1.0 - ndv);
  float specK = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 330.0);
  float specR = fastSpec(max(dot(N, normalize(L_RIM + V)), 0.0), 210.0);

  vec3 outCol = mix(glassBody, envR * vec3(0.94, 0.98, 1.03), clamp(fres * 0.42, 0.03, 0.50));
  outCol += vec3(1.24, 1.28, 1.34) * specK * 1.12 + vec3(0.88, 1.02, 1.18) * specR * 0.50;
  return outCol;
}

// Volumetric Open-Air Coherent Laser Beams inside Cutaway Optical Bay (terminates cleanly at crystal surfaces!)
vec3 addCavityBeams(vec3 col, vec3 ro, vec3 rd, float tLimit, float phase) {
  for (int li = 0; li < 2; li++) {
    if (uRes.x < 0.0) break;
    bool isTx = (li == 0);
    float zLane = isTx ? Z_LANE_TX : Z_LANE_RX;
    vec2 oYZ = ro.yz - vec2(Y_OPT, zLane);
    vec2 dYZ = rd.yz;
    float denom = dot(dYZ, dYZ);
    if (denom > 1e-6) {
      float tB = -dot(oYZ, dYZ) / denom;
      if (tB > 0.002 && tB < tLimit) {
        vec3 pB = ro + rd * tB;
        if (pB.x >= -0.064 && pB.x <= 0.558) {
          // Strict physical gap across crystal sphere & quartz plate so open-air beam NEVER paints over glass rims!
          bool inLensGap  = (pB.x > X_LENS - R_LENS * 0.96) && (pB.x < X_LENS + R_LENS * 0.96);
          bool inPlateGap = (pB.x > 0.446) && (pB.x < 0.498);
          if (!inLensGap && !inPlateGap) {
            float d2 = dot(pB.yz - vec2(Y_OPT, zLane), pB.yz - vec2(Y_OPT, zLane));
            float beamR = (pB.x < X_LENS)
              ? mix(0.0085, 0.017, clamp((pB.x + 0.06) / (X_LENS + 0.06), 0.0, 1.0))
              : 0.0125;
            float invR2 = 1.0 / (beamR * beamR);
            float core = fastGauss(d2 * invR2 * 2.40);
            float halo = fastGauss(d2 * invR2 * 0.24);

            float sPath = pB.x + 0.06;
            float pulse = isTx ? evalTxPulse(sPath, phase) : evalRxPulse(sPath, phase);
            float gain = 0.22 + 1.55 * pulse;
            vec3 hue = isTx ? vec3(0.04, 0.54, 1.00) : vec3(0.02, 0.94, 0.50);
            vec3 hot = isTx ? vec3(0.92, 0.99, 1.00) : vec3(0.92, 1.00, 0.96);

            col += (hot * core * 1.32 + hue * (core * 0.65 + halo * 0.30)) * gain;
          }
        }
      }
    }
  }
  return col;
}

// Single-Dispatch Hardware Surface Material Shader (strictly directional PBR, ZERO CAD wireframe outlines!)
vec3 shadeSolidHit(
  int mat, vec3 p, vec3 nHit, vec3 rd, vec3 bMin, vec3 bMax,
  float pxWorld, float sweepX, float sweepZ, float phase
) {
  vec3 V = -rd;
  float edgeMask = 0.0;

  if (mat == MAT_OSA_BENCH) {
    return shadeOsaBenchSurface(p, V, rd, pxWorld, sweepX, sweepZ, phase);
  }

  if (mat == MAT_QUARTZ_WIN) {
    // Genuine Transmissive Crystal-Quartz Optical Seal Window (IOR 1.48 Snell refraction + visible internal laser pass-through!)
    vec3 N = applyBoxChamfer(p, nHit, bMin, bMax, 0.008, 0.72, true, edgeMask);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = 0.038 + 0.92 * pow4(1.0 - ndv);

    // Exact Snell refraction through thick optical quartz plate (x in [0.448, 0.496])
    vec3 rdIn = refract(rd, N, 1.0 / 1.48);
    if (dot(rdIn, rdIn) < 0.01) rdIn = rd;
    vec3 invIn = 1.0 / mix(rdIn, vec3(1e-5), step(abs(rdIn), vec3(1e-5)));
    vec3 nDumA, nExQ;
    vec2 hIn = iBoxSlab(p + rdIn * 0.0005, invIn, bMin, bMax, nDumA, nExQ);
    float chord = clamp(hIn.y, 0.005, 0.30);
    vec3 pExit = p + rdIn * chord;
    vec3 rdOut = refract(rdIn, -nExQ, 1.48);
    if (dot(rdOut, rdOut) < 0.01) rdOut = rdIn;

    // Trace refracted exit ray to dark silicon optical bench & internal cavity behind the quartz plate!
    vec3 refrBg = vec3(0.007, 0.011, 0.019);
    if (rdOut.y < -0.005) {
      float tFl = (Y_BENCH_IN + 0.012 - pExit.y) / rdOut.y;
      if (tFl > 0.0 && tFl < 2.2) {
        vec3 pFl = pExit + rdOut * tFl;
        float gL = max(
          smoothDown(0.004, 0.010, abs(fract((pFl.x + 0.34) * 5.0 + 0.5) - 0.5) * 0.20),
          smoothDown(0.004, 0.010, abs(fract((pFl.z + 0.41) * 5.0 + 0.5) - 0.5) * 0.20)
        );
        float vGr = max(smoothDown(0.015, 0.030, abs(pFl.z - Z_LANE_TX)), smoothDown(0.015, 0.030, abs(pFl.z - Z_LANE_RX)));
        refrBg = mix(vec3(0.006, 0.010, 0.018), vec3(0.032, 0.048, 0.072), gL * 0.65 + 0.16 * (1.0 - vGr));
        // Subtle refracted laser reflection along V-groove behind glass plate!
        float pTxB = 0.15 + 1.20 * evalTxPulse(clamp(pFl.x + 0.06, 0.0, 0.60), phase);
        float pRxB = 0.15 + 1.20 * evalRxPulse(clamp(pFl.x + 0.06, 0.0, 0.60), phase);
        refrBg += vec3(0.03, 0.50, 1.05) * fastGauss(pow(pFl.z - Z_LANE_TX, 2.0) * 220.0) * pTxB * 0.32;
        refrBg += vec3(0.02, 0.90, 0.48) * fastGauss(pow(pFl.z - Z_LANE_RX, 2.0) * 220.0) * pRxB * 0.32;
      }
    }

    // Internal refracted laser beams passing cleanly THROUGH the quartz crystal volume!
    vec3 pMid = p + rdIn * (chord * 0.5);
    float dTx2 = (pMid.y - Y_OPT) * (pMid.y - Y_OPT) + (pMid.z - Z_LANE_TX) * (pMid.z - Z_LANE_TX);
    float dRx2 = (pMid.y - Y_OPT) * (pMid.y - Y_OPT) + (pMid.z - Z_LANE_RX) * (pMid.z - Z_LANE_RX);
    float pTx = 0.24 + 1.48 * evalTxPulse(0.53, phase);
    float pRx = 0.24 + 1.48 * evalRxPulse(0.53, phase);
    vec3 beamThru = (vec3(0.92, 0.99, 1.00) * fastGauss(dTx2 / (0.011 * 0.011)) + vec3(0.06, 0.60, 1.00) * fastGauss(dTx2 / (0.028 * 0.028))) * pTx * 1.12
                  + (vec3(0.92, 1.00, 0.96) * fastGauss(dRx2 / (0.011 * 0.011)) + vec3(0.04, 0.94, 0.52) * fastGauss(dRx2 / (0.028 * 0.028))) * pRx * 1.12;

    // Deep optical glass absorption along thick vertical top edge vs crystal-clear front face
    vec3 T_q = evalBeerLambert(chord * 5.2, vec3(0.75, 0.28, 0.14));
    vec3 bodyCol = refrBg * T_q + beamThru;
    if (nHit.y > 0.5) {
      // Polished optical edge looking down into the glass thickness (deep aquamarine-slate TIR)
      bodyCol = mix(bodyCol, vec3(0.010, 0.036, 0.052), 0.62);
    }

    vec3 R = reflect(rd, N);
    vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
    float keyW = smoothstep(0.15, 0.68, dot(N, L_KEY));
    float specK = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 320.0);
    vec3 col = mix(bodyCol, envR * vec3(0.90, 0.96, 1.04), clamp(fres * 0.54, 0.03, 0.62));
    col += vec3(1.22, 1.28, 1.35) * specK * (0.92 + edgeMask * keyW * 0.90);
    return col;
  }

  if (mat == MAT_FERRULE) {
    float isTx = (bMax.z < 0.5) ? 1.0 : 0.0;
    vec3 N = nHit;
    float dFront = X_FERR1 - p.x;
    float ringMask = smoothstep(1.148, 1.154, p.x) * smoothDown(1.186, 1.192, p.x) * (1.0 - abs(nHit.x));
    float tipBev = smoothDown(0.0, 0.014, dFront) * (1.0 - abs(nHit.x));
    N = normalize(N + vec3(tipBev * 0.48, 0.0, 0.0));

    float ndlK = max(dot(N, L_KEY), 0.0);
    float ndlF = max(dot(N, L_FILL), 0.0);
    float ndv  = clamp(dot(N, V), 0.0, 1.0);
    vec3 R = reflect(rd, N);
    vec3 envR = sampleCleanroomEnv(R, sweepX, sweepZ);
    float fres = 0.045 + 0.86 * pow4(1.0 - ndv);

    vec3 cerBase = mix(vec3(0.42, 0.46, 0.52), vec3(0.86, 0.89, 0.92), clamp(0.22 + 0.58 * ndlK + 0.24 * ndlF, 0.0, 1.0));
    float boreAO = 1.0 - 0.68 * smoothDown(0.0, 0.048, p.x - X_COLLAR1);
    cerBase *= boreAO;
    float spCer = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 195.0);
    vec3 cerCol = mix(cerBase, envR * vec3(0.96, 0.98, 1.02), clamp(fres * 0.32, 0.04, 0.36))
                + vec3(1.18, 1.22, 1.28) * spCer * 0.58;

    float pulse = (isTx > 0.5) ? evalTxPulse(1.24, phase) : evalRxPulse(1.24, phase);
    vec3 laneHue = (isTx > 0.5) ? vec3(0.05, 0.56, 1.00) : vec3(0.03, 0.92, 0.50);
    cerCol += laneHue * smoothDown(0.0, 0.058, dFront) * (0.06 + 0.42 * pulse);

    if (ringMask > 0.01) {
      vec3 metRing = mix(vec3(0.04, 0.055, 0.078), vec3(0.26, 0.31, 0.38), clamp(0.20 + 0.65 * ndlK, 0.0, 1.0));
      metRing = mix(metRing, envR * vec3(1.05, 1.12, 1.20), clamp(fres * 0.60, 0.14, 0.66)) + vec3(1.15) * spCer * 0.72;
      cerCol = mix(cerCol, metRing, ringMask);
    }
    return cerCol;
  }

  // Unified Metallic / Anodized Hardware Dispatch (strictly 1x shadeBrushedMetal call, directional chamfers ONLY!)
  vec3 N = nHit;
  vec3 tDark = vec3(0.04), tMid = vec3(0.25), tHi = vec3(1.16);
  float bScale = 540.0, anisoDir = 1.0, envMix = 0.60, grainAmp = 0.29, metalSpecOnly = 0.0;
  float aoMul = 1.0;
  vec3 extraAdd = vec3(0.0);

  if (mat == MAT_ALU_BOT || mat == MAT_ALU_TOP || mat == MAT_ALU_FIN) {
    float bevW = (mat == MAT_ALU_FIN) ? 0.0085 : 0.013;
    // Skip bottom bevels on rooted blocks so concave fin valleys & chassis join line stay cleanly occluded!
    N = applyBoxChamfer(p, nHit, bMin, bMax, bevW, 0.76, true, edgeMask);
    if (mat == MAT_ALU_BOT && abs(nHit.y) < 0.5 && p.y > Y_BENCH_IN - 0.020) {
      // Seamless monoblock wall join between lower base and upper deck (zero fake white horizontal line!)
      N = nHit; edgeMask = 0.0;
    }

    tDark = vec3(0.032, 0.044, 0.064);
    tMid  = vec3(0.235, 0.278, 0.342);
    tHi   = vec3(1.18, 1.22, 1.28);
    bScale = 600.0; anisoDir = 0.9; envMix = 0.60; grainAmp = 0.30;

    if (mat == MAT_ALU_BOT) {
      if (abs(nHit.y) < 0.5) {
        float dGr = abs(p.y - 0.112);
        aoMul *= mix(1.0, 0.12, smoothDown(0.005, 0.010 + pxWorld, dGr));
        float lipKey = smoothstep(0.15, 0.70, dot(nHit, L_KEY));
        extraAdd += vec3(0.62, 0.68, 0.78) * smoothDown(0.0, 0.005 + pxWorld, abs(dGr - 0.011)) * lipKey * 0.38;
        aoMul *= (1.0 - 0.68 * smoothDown(0.0, 0.028, p.y));
      }
    } else if (mat == MAT_ALU_FIN) {
      // Deep realistic ambient occlusion in concave fin root valleys!
      aoMul *= (1.0 - 0.74 * smoothDown(0.0, 0.048, p.y - Y_DECK));
      if (abs(nHit.z) > 0.5) aoMul *= 0.76;
    } else if (mat == MAT_ALU_TOP) {
      if (nHit.y > 0.5) {
        if (p.x < X_CAV0 + 0.01) {
          // Deep shadow channels directly beneath the 5 cooling fins (x in [-0.86, -0.39])
          float finDist = abs(fract((p.z + 0.32) / 0.16 + 0.5) - 0.5) * 0.16;
          float inFinBank = smoothstep(-0.88, -0.84, p.x) * smoothDown(-0.40, -0.36, p.x) * smoothDown(0.35, 0.40, abs(p.z));
          aoMul *= mix(1.0, 0.22, smoothDown(0.024, 0.056, finDist) * inFinBank);
          // Inset rear machined panel groove framing ONLY the fin bank (100% CLEAR of rear hex bolts at x=-1.095!)
          float dRim = sdBox2D(p.xz - vec2(-0.625, 0.0), vec2(0.265, 0.372));
          aoMul *= mix(1.0, 0.26, smoothDown(0.0025, 0.007 + pxWorld, abs(dRim)));
        } else if (p.x > X_CAV1 - 0.01) {
          // Inset front machined panel groove cleanly BETWEEN the 2 front hex bolts (100% CLEAR of |z|=0.450 counterbores!)
          float dFr = sdBox2D(p.xz - vec2(0.710, 0.0), vec2(0.088, 0.312));
          aoMul *= mix(1.0, 0.26, smoothDown(0.0025, 0.007 + pxWorld, abs(dFr)));
        } else if (p.z > Z_CAV - 0.01) {
          float trimLine = smoothDown(0.004, 0.013, p.z - Z_CAV);
          tDark = mix(tDark, vec3(0.008, 0.012, 0.018), trimLine * 0.85);
          tMid  = mix(tMid,  vec3(0.052, 0.068, 0.090), trimLine * 0.85);
        }
      } else if (nHit.x > 0.5 && p.x > X_FRONT - 0.01) {
        float r1 = length(p.yz - vec2(Y_OPT, Z_LANE_TX));
        float r2 = length(p.yz - vec2(Y_OPT, Z_LANE_RX));
        aoMul *= (1.0 - 0.76 * smoothDown(R_COLLAR, R_COLLAR + 0.045, min(r1, r2)));
      }
      bool isInnerWall = (nHit.x > 0.5 && p.x < X_CAV0 + 0.02)
                      || (nHit.x < -0.5 && p.x > X_CAV1 - 0.02)
                      || (nHit.z > 0.5 && p.z < -Z_CAV + 0.02)
                      || (nHit.z < -0.5 && p.z > Z_CAV - 0.02);
      if (isInnerWall) {
        tDark = vec3(0.007, 0.010, 0.016);
        tMid  = vec3(0.046, 0.060, 0.082);
        tHi   = vec3(0.46, 0.56, 0.70);
        // Dark concave corner AO in all recessed inner optical bay corners!
        aoMul *= (1.0 - 0.62 * smoothDown(0.0, 0.065, p.y - Y_BENCH_IN));
        aoMul *= (1.0 - 0.45 * smoothDown(0.0, 0.055, min(abs(p.x - X_CAV0), abs(p.x - X_CAV1))));
        aoMul *= (1.0 - 0.45 * smoothDown(0.0, 0.055, min(abs(p.z + Z_CAV), abs(p.z - Z_CAV))));
      }
    }
  } else if (mat == MAT_GOLD_PAD) {
    // Pure Conductive Electroplated 24K Gold PBR (metalSpecOnly=0.92, diffuse~0.04, rich bronze negative-fill bands!)
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.0075, 0.78, true, edgeMask);
    tDark = vec3(0.020, 0.008, 0.001);
    tMid  = vec3(0.18, 0.10, 0.018);
    tHi   = vec3(1.36, 0.96, 0.30);
    bScale = 680.0; anisoDir = -0.6; envMix = 0.92; grainAmp = 0.24; metalSpecOnly = 0.92;
    aoMul *= (1.0 - 0.62 * smoothDown(0.0, 0.022, p.y - Y_BENCH_IN));
    // Crisp dark solder shadow groove around upper stepped tier & laser die base
    if (nHit.y > 0.5) {
      float zl = (p.z < 0.0) ? Z_LANE_TX : Z_LANE_RX;
      float dTier = sdBox2D(p.xz - vec2(-0.148, zl), vec2(0.106, 0.078));
      float dDie  = sdBox2D(p.xz - vec2(-0.138, zl), vec2(0.076, 0.046));
      if (p.y < 0.290) aoMul *= (1.0 - 0.58 * exp(-max(dTier, 0.0) / 0.014));
      else             aoMul *= (1.0 - 0.64 * exp(-max(dDie, 0.0) / 0.012));
    }
  } else if (mat == MAT_LASER_DIE) {
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.005, 0.76, true, edgeMask);
    tDark = vec3(0.004, 0.007, 0.014);
    tMid  = vec3(0.024, 0.036, 0.058);
    tHi   = vec3(0.50, 0.70, 0.96);
    bScale = 720.0; anisoDir = 0.5; envMix = 0.56; grainAmp = 0.14;
    bool isTx = (p.z < 0.0);
    float zLane = isTx ? Z_LANE_TX : Z_LANE_RX;
    if (nHit.y > 0.5) {
      // Crisp 24K gold RF waveguide stripes on top of dark silicon modulator chip!
      float stripe = smoothDown(0.0045, 0.0085 + pxWorld, abs(p.z - zLane))
                   + smoothDown(0.0035, 0.0075 + pxWorld, abs(abs(p.z - zLane) - 0.022));
      float gGlint = 0.55 + 0.45 * fastGauss((p.x * 2.4 - sweepX) * (p.x * 2.4 - sweepX) * 3.5);
      extraAdd += vec3(1.18, 0.84, 0.24) * clamp(stripe, 0.0, 1.0) * gGlint * 0.68;
    }
    if (nHit.x > 0.5) {
      float dAp2 = (p.y - 0.356) * (p.y - 0.356) + (p.z - zLane) * (p.z - zLane);
      float pulse = isTx ? evalTxPulse(0.0, phase) : evalRxPulse(0.0, phase);
      vec3 apCol = isTx ? vec3(0.14, 0.74, 1.00) : vec3(0.08, 0.98, 0.54);
      extraAdd += (vec3(0.92, 0.99, 1.00) * fastGauss(dAp2 / (0.009 * 0.009)) + apCol * fastGauss(dAp2 / (0.020 * 0.020))) * (0.45 + 1.45 * pulse);
    }
  } else if (mat == MAT_BAIL) {
    // Seamless Rounded Tubular Anodized Deep Cobalt-Titanium Pull-Bail (zero stepping, zero stripes!)
    tDark = vec3(0.006, 0.016, 0.044);
    tMid  = vec3(0.024, 0.072, 0.185);
    tHi   = vec3(0.46, 0.72, 1.12);
    bScale = 520.0; anisoDir = 0.2; envMix = 0.42; grainAmp = 0.16;
    aoMul *= (1.0 - 0.52 * smoothDown(0.0, 0.035, p.x - X_FRONT));
  } else if (mat == MAT_CRADLE) {
    N = applyBoxChamfer(p, nHit, bMin, bMax, 0.006, 0.70, true, edgeMask);
    tDark = vec3(0.008, 0.012, 0.018);
    tMid  = vec3(0.052, 0.066, 0.088);
    tHi   = vec3(0.56, 0.64, 0.76);
    bScale = 500.0; anisoDir = 0.3; envMix = 0.44; grainAmp = 0.18;
    aoMul *= (1.0 - 0.58 * smoothDown(0.0, 0.022, p.y - Y_BENCH_IN));
  } else if (mat == MAT_COLLAR) {
    float dEnd = min(abs(p.x - X_COLLAR1), abs(p.x - X_FRONT));
    float lipBev = smoothDown(0.0, 0.012, dEnd);
    vec2 rVec = p.yz - vec2(bMin.y, bMin.z);
    float rDist = length(rVec);
    bool isInnerBore = (rDist < R_BORE + 0.004 && abs(nHit.x) < 0.5);
    tDark = isInnerBore ? vec3(0.004, 0.006, 0.012) : vec3(0.030, 0.042, 0.062);
    tMid  = isInnerBore ? vec3(0.024, 0.034, 0.050) : vec3(0.205, 0.248, 0.312);
    tHi   = isInnerBore ? vec3(0.32, 0.40, 0.50)    : vec3(1.14, 1.20, 1.28);
    bScale = 560.0; anisoDir = 0.4; envMix = 0.58; grainAmp = 0.26;
    if (!isInnerBore && abs(nHit.x) < 0.5) {
      float knurl = smoothDown(0.007, 0.014, abs(p.x - 0.932));
      aoMul *= mix(1.0, 0.30, knurl);
    }
    aoMul *= (1.0 - 0.56 * smoothDown(0.0, 0.022, p.x - X_FRONT));
    edgeMask = isInnerBore ? 0.0 : lipBev;
  }

  vec3 col = shadeBrushedMetal(p, N, V, rd, tDark, tMid, tHi, pxWorld, sweepX, sweepZ, bScale, anisoDir, envMix, grainAmp, metalSpecOnly) * aoMul;

  // STRICTLY directional + AO-gated key specular glint on convex chamfer edges (ZERO white CAD outlines on shadows!)
  if (edgeMask > 0.005) {
    float keyDir = smoothstep(0.18, 0.72, dot(N, L_KEY));
    float spEdge = fastSpec(max(dot(N, normalize(L_KEY + V)), 0.0), 150.0);
    col += tHi * (edgeMask * keyDir * spEdge * aoMul * aoMul * 0.46);
  }
  col += extraAdd;

  // 4 Precision Counterbored Dark-Steel Hex Micro-Fasteners cleanly seated with generous aluminum land!
  if (mat == MAT_ALU_TOP && nHit.y > 0.5) {
    if (p.x < -0.94 && abs(p.z) > 0.32) {
      vec2 bRear = vec2(-1.095, p.z < 0.0 ? -0.455 : 0.455);
      col = applyHexFastener(col, p.xz - bRear, V, pxWorld, sweepX);
    } else if (p.x > 0.58 && abs(p.z) > 0.32) {
      vec2 bFront = vec2(0.710, p.z < 0.0 ? -0.450 : 0.450);
      col = applyHexFastener(col, p.xz - bFront, V, pxWorld, sweepX);
    }
  }

  return col;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;

  float gSeed = hash12(px + vec2(17.31, 53.79));
  vec3 bgCol = sampleAlabasterBackdrop(uv, px, gSeed);
  vec3 col = bgCol;

  // Spotless upper portrait copy-space (~47%!) & bottom safe-margin skip 100% of 3D raytracing!
  if (uv.y < 0.545 && uv.y > 0.105 && uv.x > 0.055) {
    vec2 ndc = (uv - 0.5) * 2.0;
    float aspect = uRes.x / uRes.y;

    // +15% closer & lifted macro portrait framing (y_img ~ 0.47..0.78, fibers exit cleanly above mobile UI safe zone!)
    float yaw   = 0.59341195 + 0.0209440 * sin(uPhase);  // +34.0 deg +/- 1.20 deg
    float pitch = 0.58468530 + 0.0078540 * cos(uPhase);  // +33.5 deg +/- 0.45 deg
    const float CAM_D = 8.62;
    vec3 target = vec3(-0.05, 1.15, 0.04);
    vec3 camOff = CAM_D * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
    vec3 ro     = target + camOff;

    vec3 camFwd   = normalize(target - ro);
    vec3 camRight = normalize(cross(camFwd, vec3(0.0, 1.0, 0.0)));
    vec3 camUp    = cross(camRight, camFwd);
    vec3 rd = normalize(camFwd * FOCAL + camRight * (ndc.x * aspect) + camUp * ndc.y);

    // Smooth directional overhead studio softbox sweep (1x integer uPhase -> silky sheen glide, parityMean <= 2.5%!)
    float sweepX = -1.08 * cos(uPhase);
    float sweepZ =  0.58 * sin(uPhase);

    // 1. Trace solid transceiver hardware + alabaster studio bench floor
    float tHit, tExit;
    vec3 nHit, nExit, bMin, bMax;
    int mat = traceTransceiverSolid(ro, rd, tHit, tExit, nHit, nExit, bMin, bMax);

    float tFloor = 1e9;
    bool hitFloor = false;
    if (rd.y < -0.004) {
      float tf = -ro.y / rd.y;
      if (tf > 0.0 && tf < 42.0) { tFloor = tf; hitFloor = true; }
    }

    float tScene = 1e9;
    if (mat != MAT_NONE && (!hitFloor || tHit <= tFloor)) {
      tScene = tHit;
      vec3 p = ro + rd * tHit;
      float pxWorld = (tHit / FOCAL) * (2.0 / max(uRes.y, 1.0));
      col = shadeSolidHit(mat, p, nHit, rd, bMin, bMax, pxWorld, sweepX, sweepZ, uPhase);
    } else if (hitFloor) {
      tScene = tFloor;
      col = shadeAlabasterBench(bgCol, (ro + rd * tFloor).xz, uPhase);
    }

    // 2. Single-Dispatch Analytic Spherical Crystal Collimator Micro-Lenses (1x call, crisp AA over behindCol!)
    vec3 cL1 = vec3(X_LENS, Y_OPT, Z_LANE_TX);
    vec3 cL2 = vec3(X_LENS, Y_OPT, Z_LANE_RX);
    float dP1 = 1e9, dP2 = 1e9;
    vec2 hL1 = iSphereAA(ro, rd, cL1, R_LENS, dP1);
    vec2 hL2 = iSphereAA(ro, rd, cL2, R_LENS, dP2);
    float pxL = (min(tScene, 12.0) / FOCAL) * (2.0 / max(uRes.y, 1.0));
    float padL = max(pxL * 1.15, 0.0012);

    float tL1 = (hL1.x < 1e8) ? hL1.x : dot(cL1 - ro, rd);
    float tL2 = (hL2.x < 1e8) ? hL2.x : dot(cL2 - ro, rd);
    bool vis1 = (dP1 < R_LENS + padL) && (tL1 > 0.001 && tL1 < tScene);
    bool vis2 = (dP2 < R_LENS + padL) && (tL2 > 0.001 && tL2 < tScene);
    if (vis1 || vis2) {
      bool pick1 = vis1 && (!vis2 || tL1 <= tL2);
      vec3 cSel = pick1 ? cL1 : cL2;
      float tSel = pick1 ? tL1 : tL2;
      float dSel = pick1 ? dP1 : dP2;
      float aL = smoothDown(R_LENS - padL * 0.45, R_LENS + padL * 0.85, dSel);
      vec3 lensCol = shadeCrystalLens(ro, rd, cSel, tSel, pick1, uPhase, sweepX, sweepZ);
      col = mix(col, lensCol, aL);
      tScene = min(tScene, tSel);
    }

    // 3. Open-Air Coherent Volumetric TX & RX Laser Beams inside Cutaway Optical Bay (strictly outside crystal rims!)
    if (uv.x > 0.20 && uv.x < 0.82 && uv.y > 0.18 && uv.y < 0.50) {
      col = addCavityBeams(col, ro, rd, tScene, uPhase);
    }

    // 4. Single-Dispatch Sweeping Crystal Borosilicate Optical Fibers (1x trace + 1x shade, exact AA over behindCol!)
    vec3 invD = 1.0 / mix(rd, vec3(1e-6), step(abs(rd), vec3(1e-6)));
    vec3 nDum1, nDum2;
    vec2 bbFib = iBoxSlab(ro, invD, vec3(1.18, 0.08, -0.26), vec3(3.40, 0.45, 2.05), nDum1, nDum2);
    if (bbFib.x <= bbFib.y && bbFib.x < tScene) {
      float tEst = (abs(rd.y) > 1e-4) ? clamp((0.27 - ro.y) / rd.y, bbFib.x, bbFib.y) : bbFib.x;
      vec3 pEst = ro + rd * tEst;
      float rEst = length(pEst.xz - vec2(ARC_CX, ARC_CZ));
      bool isTxFib = abs(rEst - ARC_R_TX) < abs(rEst - ARC_R_RX);
      float rArcSel = isTxFib ? ARC_R_TX : ARC_R_RX;

      float pxF = (max(bbFib.x, 2.0) / FOCAL) * (2.0 / max(uRes.y, 1.0));
      float tF, phiF, aF;
      vec3 nF, tanF, cF;
      if (traceOpticalFiberAA(ro, rd, rArcSel, tScene, pxF, tF, phiF, nF, tanF, cF, aF)) {
        vec3 fibCol = shadeOpticalFiber(ro, rd, tF, phiF, rArcSel, nF, tanF, cF, isTxFib, uPhase, sweepX, sweepZ, col);
        col = mix(col, fibCol, aF);
      }
    }
  }

  fragColor = vec4(daylightShoulder(col, px, gSeed), 1.0);
}
`);
