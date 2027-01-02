import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V12 — arch_pcb_microchip_traces_3d (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// Mutated 5/6 axes from n44_08:
//   1. Dual-die recessed silicon processor architecture flanking a central gold bus canyon + asymmetric micro-via & SMD arrays
//   2. Deep matte midnight-sapphire FR-4 solder mask (#071022-#0C1B38) + 24K brushed-gold mitered traces + ice-cyan (#3AE4FF) & emerald (#2AF598) pulses
//   3. Reversed camera yaw + smooth 100mm macro elliptical orbital glide (100% integer uPhase, SSIM == 1.0) + coprime pulse speeds (1, 3, 5, 7)
//   4. Woven FR-4 micro-roughness + dual-die thin-film iridescent silicon micro-grating + AA specular-inset gold trace bevels
//   5. Cool sapphire macro rim + warm anisotropic gold specular + localized cyan/emerald photonic bounce on adjacent gold trace walls

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_MICRO_CRAFT], `
const float S2   = 0.70710678;
const float T225 = 0.41421356;

// Reversed-yaw 100mm macro cinema camera base (weighty, calm continuous 1x elliptical glide)
const vec3  CAM_RO_BASE = vec3( 1.88, 2.82, 4.48);
const vec3  CAM_TA_BASE = vec3(-0.07, 0.04, -0.06);
const float CAM_FL      = 2.18;

// Dual-Die Recessed Silicon Processor Packages flanking the Central Gold Bus Canyon
// Die A: Primary octagonal-cavity Compute Processor (mid-left hero)
const vec2  DIE_A_C       = vec2(-1.26, 0.18);
const vec2  DIE_A_BASE_HS = vec2(0.66, 0.56);
const float DIE_A_BASE_H  = 0.0105;
const vec2  DIE_A_LID_HS  = vec2(0.50, 0.42);
const float DIE_A_LID_H   = 0.146;
const float DIE_A_CHAMFER = 0.040;

// Die B: Companion Twin-Chiplet Photonic Co-Processor (lower-right across central canyon)
const vec2  DIE_B_C       = vec2(0.72, 0.66);
const vec2  DIE_B_BASE_HS = vec2(0.56, 0.44);
const float DIE_B_BASE_H  = 0.0095;
const vec2  DIE_B_LID_HS  = vec2(0.43, 0.33);
const float DIE_B_LID_H   = 0.120;
const float DIE_B_CHAMFER = 0.034;

// Precomputed 6-Bus 45-Degree Mitered PCB Manifold Tables (generous >=0.28 halo padding -> ZERO bloom cutoff seams!)
// b=0: Inter-die canyon bridge (Die A East -> Die B West, extends flush under Die B interposer)
// b=1: Central canyon highway (Die A South -> bottom-center foreground)
// b=2: Die A West sweeping outbound trunk (-> lower-left foreground)
// b=3: Die B South foreground express (-> bottom-right foreground)
// b=4: Die B East outbound bus (-> right-lower edge)
// b=5: Die A North background feeder (-> far upper-left, keeps upper-right copy-space pristine)
const vec4 BUS_AABB[6] = vec4[](
  vec4(-0.78,  0.36, -0.06,  1.00),
  vec4(-1.50,  0.12,  0.58,  5.20),
  vec4(-6.20, -1.76, -0.22,  2.05),
  vec4( 0.32,  1.90,  0.94,  5.10),
  vec4( 1.12,  5.40,  0.18,  1.72),
  vec4(-6.00, -0.92, -2.55, -0.22)
);
const vec4 BUS_P01[6] = vec4[]( // xy=orig, zw=c1
  vec4(-0.600,  0.140, -0.340,  0.140),
  vec4(-0.720,  0.740, -0.720,  1.160),
  vec4(-1.920,  0.560, -2.280,  0.560),
  vec4( 1.060,  1.100,  1.060,  1.440),
  vec4( 1.280,  0.340,  1.700,  0.340),
  vec4(-1.640, -0.380, -1.640, -0.660)
);
const vec4 BUS_C2D[6] = vec4[]( // xy=c2, zw=d2
  vec4(-0.08544,  0.39456,  S2,  S2),
  vec4(-0.06947,  1.81053,  S2,  S2),
  vec4(-3.05782,  1.33782, -S2,  S2),
  vec4( 1.68225,  2.06225,  S2,  S2),
  vec4( 2.32225,  0.96225,  S2,  S2),
  vec4(-2.29054, -1.31054, -S2, -S2)
);
const vec4 BUS_D13[6] = vec4[]( // xy=d1, zw=d3
  vec4( 1.0,  0.0,  1.0,  0.0),
  vec4( 0.0,  1.0,  0.0,  1.0),
  vec4(-1.0,  0.0, -1.0,  0.0),
  vec4( 0.0,  1.0,  0.0,  1.0),
  vec4( 1.0,  0.0,  1.0,  0.0),
  vec4( 0.0, -1.0, -1.0,  0.0)
);
const vec4 BUS_MSLOPE[6] = vec4[](
  vec4(-T225,  0.0,         T225, -T225),
  vec4( T225,  0.0,        -T225,  T225),
  vec4( T225,  0.0,        -T225,  T225),
  vec4( T225,  0.0,        -T225,  T225),
  vec4(-T225,  0.0,         T225, -T225),
  vec4( T225,  2.0 * T225, -T225, -T225)
);
const vec4 BUS_GEOM[6] = vec4[]( // L1, L2, L3, pitch
  vec4(0.26, 0.36, 0.62, 0.068),
  vec4(0.42, 0.92, 3.20, 0.076),
  vec4(0.36, 1.10, 3.60, 0.076),
  vec4(0.34, 0.88, 2.80, 0.082),
  vec4(0.42, 0.88, 2.80, 0.078),
  vec4(0.28, 0.92, 3.20, 0.078)
);
const vec4 BUS_META[6] = vec4[]( // count, halfW, viaPosA, viaPosB
  vec4( 7.0, 0.0124, -1.0, -1.0),
  vec4( 9.0, 0.0132, 0.38,  0.26),
  vec4( 9.0, 0.0128, 0.34,  0.24),
  vec4( 8.0, 0.0136, 0.42,  0.28),
  vec4( 7.0, 0.0126, 0.36,  0.26),
  vec4( 8.0, 0.0122, 0.38,  0.25)
);

float smoothDown(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
float fastGauss(float x) { float t = 1.0 + 0.50 * x * x; return 1.0 / (t * t); }
float fastExpNeg(float u) { float t = 1.0 + u * (0.34 + 0.08 * u); return 1.0 / (t * t * t); }
float fastPow4(float x) { float x2 = x * x; return x2 * x2; }

vec3 hash32(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}

vec3 vnoiseGrad(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u  = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return vec3(
    a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y,
    du * vec2((b - a) + (a - b - c + d) * u.y, (c - a) + (a - b - c + d) * u.x)
  );
}

// Unified Studio Environment Probes (zero register spill)
// Returns vec4(skyGrad, keySoft, warmRim, sapphireRim)
vec4 studioProbes(vec3 R, float glideWave) {
  float kS = fastGauss((R.y - 0.38) * 3.1) * fastGauss((R.x - 0.14 + 0.24 * (glideWave - 0.5)) * 2.5);
  float wR = fastGauss((R.y - 0.58) * 3.5) * fastGauss((R.x + 0.30) * 2.3);
  float cR = fastGauss((R.y - 0.20) * 3.4) * fastGauss((R.x - 0.58) * 2.7);
  float sk = 0.14 + 0.46 * smoothstep(-0.22, 0.76, R.y * 0.72 + R.x * 0.28);
  return vec4(sk, kS, wR, cR);
}

// Sculpted 24K Brushed-Gold IBL: deep warm-bronze shadow -> saturated 24K amber-gold -> crisp champagne glint
vec3 goldMetal(vec3 R, float glideWave) {
  vec4 p = studioProbes(R, glideWave);
  float neg = 1.0 - 0.68 * fastGauss((R.x + 0.06) * 2.8);
  float py2 = p.y * p.y;
  float py4 = py2 * py2;
  return vec3(0.015, 0.0058, 0.0010)
       + vec3(0.36, 0.195, 0.032) * (p.x * 0.30 + p.y * 0.66 + p.z * 0.42) * neg
       + vec3(1.56, 0.98,  0.22)  * (py4 * (0.58 + 0.72 * glideWave) + p.z * p.z * 0.34) * neg
       + vec3(0.05, 0.24,  0.58)  * p.w * 0.16;
}

// Deep Anodized Midnight-Sapphire Ceramic/Titanium Processor IHS (machined aerospace finish)
vec3 darkSapphireIHS(vec3 R, float glideWave) {
  vec4 p = studioProbes(R, glideWave);
  return vec3(0.0020, 0.0036, 0.0086)
       + vec3(0.0068, 0.0135, 0.0300) * (0.22 + 1.05 * p.x)
       + vec3(0.030,  0.048,  0.084)  * p.y * (0.50 + 0.50 * glideWave)
       + vec3(0.045,  0.26,   0.64)   * p.w * 0.42
       + vec3(0.13,   0.092,  0.040)  * p.z * 0.30;
}

vec3 silverTin(vec3 R, float gloss) {
  vec4 p = studioProbes(R, 0.5);
  return vec3(0.014, 0.019, 0.030)
       + vec3(0.26, 0.31, 0.39) * (p.x * 0.44 + p.y * 0.78 + p.z * 0.30)
       + vec3(1.08, 1.18, 1.34) * (p.y * p.y * (0.62 + 0.54 * gloss));
}

// Strict ACES Filmic + hardware-SIMD sqrt gamma + TPDF dither (zero clipping, CAMBI <= 5.0)
vec3 pcbTonemap(vec3 linCol, vec2 px) {
  vec3 m = acesFilm(max(linCol, vec3(0.0)) * 1.12);
  vec3 s = sqrt(clamp(m, 0.0, 1.0));
  vec3 q = sqrt(s);
  vec3 col = s * (1.0 + 0.195 * (1.0 - q) / (0.28 + q));
  float peak = max(col.r, max(col.g, col.b));
  if (peak > 0.908) {
    float x = (peak - 0.908) / 0.13;
    col *= (0.908 + 0.055 * (x / (1.0 + x * 0.72))) / peak;
  }
  vec3 rnd = hash32(px + vec2(23.1, 47.9));
  return clamp(col + vec3((rnd.x - rnd.y) * (1.25 / 255.0)), vec3(0.0), vec3(0.968));
}

vec2 intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax, out vec3 nNear) {
  vec3 invD = 1.0 / (rd + vec3(equal(rd, vec3(0.0))) * 1e-6);
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tMin = min(t0, t1);
  vec3 tMax = max(t0, t1);
  nNear = -sign(rd) * step(tMin.yzx, tMin.xyz) * step(tMin.zxy, tMin.xyz);
  return vec2(max(tMin.x, max(tMin.y, tMin.z)), min(tMax.x, min(tMax.y, tMax.z)));
}

void clipHS(vec3 roL, vec3 rd, vec3 n, float dP, inout float tN, inout float tF, inout vec3 nHit) {
  float dn = dot(rd, n);
  float nm = dP - dot(roL, n);
  if (abs(dn) < 1e-6) { if (nm < 0.0) { tN = 1e9; tF = -1e9; } return; }
  float t = nm / dn;
  if (dn < 0.0) { if (t > tN) { tN = t; nHit = n; } } else { tF = min(tF, t); }
}

bool intersectChamferLid(
  vec3 ro, vec3 rd, vec2 cXZ, float baseH, vec2 lidHS, float lidH, float chamfer,
  out float tHit, out float thick, out vec3 pHit, out vec3 nHit
) {
  vec3 lidC = vec3(cXZ.x, baseH + 0.5 * (lidH - baseH), cXZ.y);
  vec3 hs   = vec3(lidHS.x, 0.5 * (lidH - baseH), lidHS.y);
  vec3 roL  = ro - lidC;
  vec3 nBest;
  vec2 box = intersectBox(roL, rd, -hs, hs, nBest);
  if (box.x > box.y || box.y < 0.0) return false;

  float tN = box.x, tF = box.y;
  float dX = (hs.x + hs.y - chamfer) * S2;
  float dZ = (hs.z + hs.y - chamfer) * S2;
  float dC = (hs.x + hs.z - 0.032) * S2;
  clipHS(roL, rd, vec3( S2, S2, 0.0), dX, tN, tF, nBest);
  clipHS(roL, rd, vec3(-S2, S2, 0.0), dX, tN, tF, nBest);
  clipHS(roL, rd, vec3(0.0, S2,  S2), dZ, tN, tF, nBest);
  clipHS(roL, rd, vec3(0.0, S2, -S2), dZ, tN, tF, nBest);
  clipHS(roL, rd, vec3(-S2, 0.0,  S2), dC, tN, tF, nBest);
  clipHS(roL, rd, vec3( S2, 0.0,  S2), dC, tN, tF, nBest);
  clipHS(roL, rd, vec3(-S2, 0.0, -S2), dC, tN, tF, nBest);
  clipHS(roL, rd, vec3( S2, 0.0, -S2), dC, tN, tF, nBest);

  if (tN > tF || tF < 0.0) return false;
  tHit = max(tN, 0.0); thick = tF - tHit; pHit = ro + rd * tHit; nHit = nBest;
  return true;
}

// Coprime-harmonic (1x, 3x, 5x, 7x — ZERO multiple-of-4) dual Ice-Cyan (#3AE4FF) + Emerald (#2AF598) photonic pulses
// Returns vec3(cyanAmt, emeraldAmt, peakEnergy)
vec3 computeBusPulse(float sArc, float laneId, float busId, float uLoop, float lonBlur) {
  vec3 h = hash32(vec2(laneId * 1.43 + busId * 17.3, busId * 9.17 + 4.7));
  float speed = (h.x > 0.78) ? 7.0 : ((h.x > 0.50) ? 5.0 : ((h.x > 0.22) ? 3.0 : 1.0));
  float oddLane = step(0.25, fract(laneId * 0.5));
  float dir = (busId < 1.5)
    ? (1.0 - 2.0 * oddLane)
    : ((busId > 2.5 && busId < 3.5) || (busId > 5.5) ? -1.0 : 1.0);
  float invSp = (speed > 6.0) ? 0.27778 : ((speed > 4.0) ? 0.33898 : ((speed > 2.0) ? 0.44444 : 0.57143));
  float busOff = (busId < 1.5) ? 0.12 : 0.0;
  float uPos = fract(sArc * invSp - dir * (uLoop * speed) + h.x * 0.91 + laneId * 0.137 + busOff);
  float dHead = (dir > 0.0) ? (0.50 - uPos) : (uPos - 0.50);
  dHead -= floor(dHead + 0.5);

  float rawC = (dHead >= 0.0) ? fastExpNeg(dHead / (0.125 + lonBlur * (1.25 * invSp)))
                              : fastGauss((-dHead) / (0.036 + lonBlur * invSp));
  float comet = rawC * (0.60 + 0.40 * rawC);

  float secSpd = (h.y > 0.5) ? 3.0 : 1.0;
  float d2 = abs(fract(sArc * 0.47619 - dir * (uLoop * secSpd) + h.y * 0.83 + 0.41) - 0.50);
  float micro = fastGauss(d2 / (0.034 + lonBlur * 0.47619)) * 0.48;

  float isEmerald = (busId < 1.5) ? oddLane : step(0.54, h.z);
  float totalP = comet * (0.88 + 0.30 * h.y) + micro * 0.42;
  return vec3(totalP * (1.0 - isEmerald), totalP * isEmerald, min(totalP, 1.60));
}

struct BusEval {
  float dTrace, traceW, sArc, viaDistSq, viaArc, viaLane, viaBus;
  vec2  sideDir, viaVec;
  vec3  tracePulse, glowAccum;
};

void queryBoardTraces(vec2 p, float uLoop, float haloW, float blurEnergy, out BusEval best) {
  best.dTrace = 10.0; best.traceW = 0.0124; best.sArc = 0.0;
  best.sideDir = vec2(0.0, 1.0); best.tracePulse = vec3(0.0); best.glowAccum = vec3(0.0);
  best.viaDistSq = 100.0; best.viaVec = vec2(1.0, 0.0); best.viaArc = 0.0; best.viaLane = 0.0; best.viaBus = 0.0;

  float invHaloW = 1.0 / haloW;
  for (int b = 0; b < 6; b++) {
    vec4 ab = BUS_AABB[b];
    if (p.x < ab.x || p.x > ab.y || p.y < ab.z || p.y > ab.w) continue;

    vec4 p01 = BUS_P01[b];
    vec4 c2d = BUS_C2D[b];
    vec4 d13 = BUS_D13[b];
    float s12 = dot(p - p01.zw, d13.xy + c2d.zw);
    float s23 = dot(p - c2d.xy, c2d.zw + d13.zw);

    vec2 actD, refPt;
    int segIdx;
    if (s12 < 0.0)      { actD = d13.xy; refPt = p01.xy; segIdx = 0; }
    else if (s23 < 0.0) { actD = c2d.zw; refPt = p01.zw; segIdx = 1; }
    else                { actD = d13.zw; refPt = c2d.xy; segIdx = 2; }

    vec2 actN = vec2(-actD.y, actD.x);
    vec2 relP = p - refPt;
    float v = dot(relP, actN);

    vec4 gm = BUS_GEOM[b];
    vec4 mt = BUS_META[b];
    float k = clamp(floor(v / gm.w + 0.5), 0.0, mt.x - 1.0);
    float vk = k * gm.w;
    float vSeg = v - vk;
    float absV = abs(vSeg);
    if (absV > 0.165) continue;

    vec4 ms = BUS_MSLOPE[b];
    float len1 = gm.x + ms.x * vk;
    float len2 = gm.y + ms.y * vk;
    float uSeg, segLen, sBase, uDir;
    if (segIdx == 0)      { uSeg = dot(relP, actD);            segLen = len1; sBase = 0.0; uDir = 1.0; }
    else if (segIdx == 1) { uSeg = dot(relP, actD) - ms.z * vk; segLen = len2; sBase = len1; uDir = clamp((uSeg - 0.5 * len2) * 12.0, -1.0, 1.0); }
    else                  { uSeg = dot(relP, actD) - ms.w * vk; segLen = (b == 0) ? gm.z : (gm.z + (k - 0.5 * mt.x) * 0.035); sBase = len1 + len2; uDir = -1.0; }

    float uClamped = clamp(uSeg, 0.0, segLen);
    float duEnd    = uSeg - uClamped;
    float dMin     = (abs(duEnd) < 1e-5) ? absV : sqrt(vSeg * vSeg + duEnd * duEnd);
    float dEdge    = max(dMin - mt.y, 0.0);
    if (dEdge >= 0.150) continue;

    // Zero-register C1 bisector-continuous halo arc length + single-div glow (ZERO AVX2 spill & ZERO elbow seam!)
    float uHalo = clamp(uClamped + dEdge * T225 * uDir, 0.0, segLen);
    float sArc = sBase + uClamped;
    float busId = float(b + 1);
    float winFade = smoothDown(0.038, 0.150, dEdge);
    vec3 bp = computeBusPulse(sBase + uHalo, k, busId, uLoop, dEdge * 1.25);
    vec3 pulseRGB = vec3(0.06, 0.84, 1.38) * bp.x + vec3(0.04, 1.10, 0.48) * bp.y;
    float e1 = fastExpNeg(dEdge * invHaloW);
    float gAmt = e1 * (0.36 * (0.26 + 0.74 * blurEnergy) + 0.085) * (winFade * winFade);
    best.glowAccum += pulseRGB * gAmt;

    if (dMin - mt.y < best.dTrace - best.traceW) {
      best.dTrace = dMin; best.sideDir = (vSeg >= 0.0) ? actN : -actN;
      best.traceW = mt.y; best.sArc = sArc; best.tracePulse = bp;
    }

    if (b > 0 && absV < 0.065) {
      float stag = mod(k, 2.0) * 0.14 - 0.07 + 0.03 * (fract(k * 0.41 + busId * 0.23) * 2.0 - 1.0);
      float uVia = (segIdx == 1 && mt.z > 0.0) ? clamp(mt.z + stag * 0.35, 0.16, 0.84) * segLen
                 : ((segIdx == 2 && mt.w > 0.0) ? clamp(mt.w - stag * 0.38, 0.12, 0.86) * segLen : -10.0);
      if (uVia > -5.0) {
        float duV = uSeg - uVia;
        float dvSq = duV * duV + vSeg * vSeg;
        if (dvSq < best.viaDistSq) {
          best.viaDistSq = dvSq; best.viaVec = actD * duV + actN * vSeg;
          best.viaArc = sBase + uVia; best.viaLane = k; best.viaBus = busId;
        }
      }
    }
  }
}

// 1-sample analytical-AA 3D SMD + concave metallic solder meniscus fillet
bool intersectSMD(
  vec3 ro, vec3 rd, float tMax, vec2 cXZ, vec2 hsXZ, float h, float ox, float isDark,
  out float bestT, out float bestThick, out vec3 bestN, out vec3 bestLoc, out float bestMat
) {
  bestT = tMax; bestThick = 0.0; bestN = vec3(0.0, 1.0, 0.0); bestLoc = vec3(0.0); bestMat = 0.0;
  const float FL = 0.022;
  vec2 envHS = hsXZ + ((ox > 0.5) ? vec2(FL, 0.0) : vec2(0.0, FL));
  vec3 nEnv;
  vec2 eHit = intersectBox(ro, rd, vec3(cXZ.x - envHS.x, 0.0, cXZ.y - envHS.y), vec3(cXZ.x + envHS.x, h, cXZ.y + envHS.y), nEnv);
  if (eHit.x > eHit.y || eHit.y < 0.0 || eHit.x >= bestT) return false;

  vec3 nH;
  vec2 bHit = intersectBox(ro, rd, vec3(cXZ.x - hsXZ.x, 0.0, cXZ.y - hsXZ.y), vec3(cXZ.x + hsXZ.x, h, cXZ.y + hsXZ.y), nH);
  if (bHit.x > 0.0 && bHit.x < bHit.y && bHit.x < bestT) {
    bestT = bHit.x; bestThick = bHit.y - bHit.x; bestN = nH;
    vec3 hp = ro + rd * bHit.x;
    vec2 rel = (hp.xz - cXZ) / hsXZ;
    bestLoc = vec3((ox > 0.5) ? rel.x : rel.y, (ox > 0.5) ? rel.y : rel.x, hp.y / h);
    bestMat = isDark;
  }

  float hFil = h * 0.58;
  float lenHS = (ox > 0.5) ? hsXZ.x : hsXZ.y;
  float widHS = (ox > 0.5) ? hsXZ.y : hsXZ.x;
  float tEnt = max(eHit.x, 0.0);
  vec3 pEnt = ro + rd * tEnt;
  float sgn = (((ox > 0.5) ? (pEnt.x - cXZ.x) : (pEnt.z - cXZ.y)) >= 0.0) ? 1.0 : -1.0;
  float u0 = (((ox > 0.5) ? (ro.x - cXZ.x) : (ro.z - cXZ.y)) * sgn - lenHS) / FL;
  float du = (((ox > 0.5) ? rd.x : rd.z) * sgn) / FL;
  float dn = rd.y + hFil * du;
  float tFil = (abs(dn) > 1e-5) ? ((hFil * (1.0 - u0) - ro.y) / dn) : -1.0;

  float uEnt = u0 + du * tEnt;
  float pPerp = abs((ox > 0.5) ? (pEnt.z - cXZ.y) : (pEnt.x - cXZ.x));
  if (tEnt > 0.0 && tEnt < bestT && uEnt >= 0.0 && uEnt <= 1.0 && pPerp <= widHS * 0.94 && pEnt.y <= hFil * (1.0 - uEnt)) {
    bestT = tEnt; bestThick = eHit.y - tEnt; bestN = nEnv; bestLoc = vec3(1.0 - uEnt, 0.0, pEnt.y / hFil); bestMat = 2.0;
  } else if (tFil >= tEnt && tFil <= min(eHit.y, bestT)) {
    float uH = u0 + du * tFil;
    vec3 pH = ro + rd * tFil;
    if (uH >= -0.01 && uH <= 1.01 && abs((ox > 0.5) ? (pH.z - cXZ.y) : (pH.x - cXZ.x)) <= widHS * 0.94) {
      float sM = clamp(1.0 - uH, 0.0, 1.0);
      float sl = 2.0 * hFil * sM / FL;
      bestT = tFil; bestThick = min(eHit.y - tFil, sM * 0.018);
      bestN = (ox > 0.5) ? normalize(vec3(sgn * sl, 1.0, 0.0)) : normalize(vec3(0.0, 1.0, sgn * sl));
      bestLoc = vec3(sM, 0.0, pH.y / hFil); bestMat = 2.0;
    }
  }
  return bestT < tMax;
}

// O(1) Loop-Free ENIG Beveled 24K Gold SMD Landing Pads + Micro-Stubs + Micro-Vias (3 Asymmetric Bays)
vec3 evalSMDFootprints(vec2 p, float blurW, out vec2 padN) {
  padN = vec2(0.0);
  vec2 c, qHS, pHS;
  float stubX, viaX, viaR, holeR, ox;

  if (p.x > 0.26 && p.x < 1.06 && p.y > -0.18 && p.y < 0.18) {
    float fi = clamp(floor((p.x - 0.38) / 0.140 + 0.5), 0.0, 4.0);
    c = vec2(0.38 + fi * 0.140, 0.00);
    qHS = vec2(0.064, 0.032); pHS = vec2(0.086, 0.034); stubX = 0.118; viaX = 0.122; viaR = 0.023; holeR = 0.0102; ox = 0.0;
  } else if (p.x > -0.04 && p.x < 0.34 && p.y > 1.14 && p.y < 1.74) {
    float fi = clamp(floor((p.y - 1.24) / 0.130 + 0.5), 0.0, 3.0);
    c = vec2(0.14, 1.24 + fi * 0.130);
    qHS = vec2(0.062, 0.030); pHS = vec2(0.086, 0.033); stubX = 0.116; viaX = 0.120; viaR = 0.023; holeR = 0.0105; ox = 1.0;
  } else if (p.x > -2.88 && p.x < -2.02 && p.y > -0.68 && p.y < -0.14) {
    float fi = clamp(floor((-p.x - 2.24) / 0.21 + 0.5), 0.0, 2.0);
    c = vec2(-2.24 - fi * 0.21, -0.54 + fi * 0.14);
    qHS = vec2(0.066, 0.034); pHS = vec2(0.090, 0.037); stubX = 0.124; viaX = 0.128; viaR = 0.025; holeR = 0.0110; ox = 1.0;
  } else {
    return vec3(1.0, 0.0, 0.0);
  }

  vec2 dRaw = p - c;
  vec2 r = (ox > 0.5) ? dRaw : dRaw.yx;
  vec2 q = abs(r) - qHS;
  float dBody = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float ao = smoothstep(-0.004, 0.042, dBody);

  vec2 qp = abs(r) - pHS;
  float dp = length(max(qp, 0.0)) + min(max(qp.x, qp.y), 0.0);
  float gm = smoothDown(-blurW * 0.4, blurW * 0.8, dp) * smoothstep(0.026, 0.038, abs(r.x));
  vec2 nL = sign(r) * step(qp.yx, qp.xy) * smoothstep(-0.008, 0.0, dp) * 0.65;

  vec2 qs = abs(r) - vec2(stubX, 0.0080);
  float sm = smoothDown(-blurW * 0.4, blurW * 0.8, length(max(qs, 0.0)) + min(max(qs.x, qs.y), 0.0)) * smoothstep(0.056, 0.068, abs(r.x));
  if (sm > gm) { gm = sm; nL = vec2(0.0, sign(r.y) * smoothstep(0.005, 0.0080, abs(r.y)) * 0.55); }

  vec2 vr = vec2(abs(r.x) - viaX, r.y);
  float dv = length(vr);
  float vm = smoothDown(viaR - blurW * 0.4, viaR + blurW * 0.8, dv);
  if (vm > gm) {
    gm = vm;
    float midR = 0.5 * (viaR + holeR);
    nL = (dv > 1e-5) ? (vec2(vr.x * sign(r.x), vr.y) / dv) * clamp((dv - midR) / max(viaR - midR, 1e-4), -1.0, 1.0) * 0.68 : vec2(0.0);
  }
  padN = (ox > 0.5) ? nL : nL.yx;
  return vec3(ao, gm, smoothDown(holeR - blurW * 0.35, holeR + blurW * 0.55, dv));
}

// Asymmetric Canyon-Shoulder Staggered Micro-Via Escape Bank (ENIG 24K Gold Rings + Pitch-Black Drilled Bores)
// Returns vec3(goldRingMask, drillHoleMask, pulsePhaseEnergy)
vec3 evalMicroViaBank(vec2 p, float blurW, float uLoop, out vec2 viaN, out float isEm) {
  viaN = vec2(0.0);
  isEm = 0.0;
  if (p.x < -0.50 || p.x > 0.24 || p.y < -0.44 || p.y > -0.02) return vec3(0.0);
  float row = clamp(floor((p.y + 0.36) / 0.115 + 0.5), 0.0, 2.0);
  float stagger = mod(row, 2.0) * 0.055;
  float maxCol = 5.0 - row; // Asymmetric stepped stair-cut triangle bank (6, 5, 4 vias)
  float col = clamp(floor((p.x + 0.44 - stagger) / 0.112 + 0.5), 0.0, maxCol);
  vec2 vc = vec2(-0.44 + stagger + col * 0.112, -0.36 + row * 0.115);
  vec2 dv = p - vc;
  float d = length(dv);
  float viaR = 0.030;
  float holeR = 0.0138;
  float oM = smoothDown(viaR - blurW * 0.4, viaR + blurW * 0.85, d);
  float hM = smoothDown(holeR - blurW * 0.32, holeR + blurW * 0.52, d);
  if (oM > 0.005) {
    float midR = 0.5 * (viaR + holeR);
    viaN = (d > 1e-5) ? (dv / d) * clamp((d - midR) / max(viaR - midR, 1e-4), -1.0, 1.0) * 0.68 : vec2(0.0);
    float vh = hash12(vec2(col * 3.7 + 1.1, row * 7.3 + 2.9));
    float spd = (vh > 0.55) ? 5.0 : ((vh > 0.25) ? 3.0 : 1.0);
    float wv = 0.5 + 0.5 * sin(uLoop * TAU * spd + col * 0.85 - row * 1.15 + vh * TAU);
    isEm = step(0.48, vh);
    return vec3(oM, hM, fastPow4(wv) * 0.55);
  }
  return vec3(0.0, hM, 0.0);
}

// =========================================================================
// PCB PLANE (MIDNIGHT-SAPPHIRE WOVEN FR-4 + CHAMFERED GOLD TRACES + BOUNCE + DOF)
// =========================================================================
vec3 renderPCBPlane(vec3 ro, vec3 rd, float tPlane, float focusDist, float uLoop, vec4 tw, vec2 uv) {
  vec2 p = (ro + rd * tPlane).xz;
  vec3 V = -rd;
  float cocAmt  = clamp(smoothstep(0.10, 0.38, abs(tPlane - focusDist) / max(tPlane, 1.0)), 0.0, 1.0);
  float pxWorld = tPlane / (uRes.y * CAM_FL);
  float blurW   = max(pxWorld * 1.38, cocAmt * 0.052);
  // Natural upper-right dark sapphire copy-space sanctuary (mirrored vs n44_08)
  float copyQ   = smoothstep(0.42, 0.62, uv.x) * smoothstep(0.48, 0.66, uv.y);

  // Zero-trig 45-deg algebraic woven FR-4 fiberglass cloth micro-roughness (Nyquist clamped, skipped in deep bokeh)
  float weaveFade = 1.0 / (1.0 + cocAmt * 8.0 + max(0.0, tPlane - 5.8) * 0.55);
  float weaveH = 0.65;
  vec2 weaveN = vec2(0.0);
  if (weaveFade > 0.32) {
    float wf = nyquistBrushFreq(26.0, pxWorld, 0.44, 0.21);
    vec2 wF = fract(vec2(p.x + p.y, p.x - p.y) * (S2 * wf));
    vec2 tr = abs(wF - 0.5) * 2.0;
    vec2 sW = tr * tr * (3.0 - 2.0 * tr);
    vec2 dW = (6.0 * tr * (1.0 - tr)) * sign(wF - 0.5) * (0.062 * weaveFade);
    weaveH = sW.x * (0.65 + 0.35 * (1.0 - sW.y)) + sW.y * (0.65 + 0.35 * sW.x);
    weaveN = vec2(dW.x + dW.y, dW.x - dW.y) * S2;
  }

  // Deep Matte Midnight-Sapphire FR-4 Solder Mask (#071022 - #0C1B38 in sRGB)
  vec3 pourG = vnoiseGrad(p * 0.88 + vec2(-3.1, 2.7));
  vec3 maskBase = mix(vec3(0.0020, 0.0052, 0.0155), vec3(0.0046, 0.0124, 0.0360), smoothstep(0.30, 0.70, pourG.x))
                * (0.92 + 0.12 * weaveH * weaveFade);
  // Subtle recessed central bus canyon darkening between Die A & Die B
  float canyonD = smoothDown(0.18, 0.62, abs(p.x + 0.22 - p.y * 0.18)) * smoothDown(0.20, 1.35, abs(p.y - 0.58));
  maskBase *= (1.0 - 0.22 * canyonD);

  vec3 nB = normalize(vec3(pourG.y * 0.11 * (1.0 - 0.65 * cocAmt) + weaveN.x, 1.0, pourG.z * 0.11 * (1.0 - 0.65 * cocAmt) + weaveN.y));
  vec3 Rb = reflect(-V, nB);
  float bKey = fastGauss((Rb.y - 0.38) * 2.3) * fastGauss((Rb.x - 0.16) * 2.1);
  vec2 hpD = (p - vec2(-0.32, 0.44)) * vec2(0.33, 0.42);
  float heroPool = fastExpNeg(dot(hpD, hpD));
  float copyGrad = 0.48 + 0.48 * smoothstep(-4.2, 0.5, p.y) + 0.22 * smoothstep(2.6, -1.6, p.x);

  vec3 col = maskBase * (0.48 + 0.88 * heroPool + 0.36 * copyGrad)
           + vec3(0.009, 0.022, 0.058) * bKey * (0.40 + 0.78 * heroPool) * (1.0 - 0.46 * copyQ);

  // Seam-free upper-right midnight-sapphire copy-space early-out (strictly outside all 6 padded AABBs & Die A/B halos)
  if ((p.x > 1.32 && p.y < -0.26) || (p.x > -0.12 && p.y < -0.46) || (p.x > -0.78 && p.y < -0.90)) {
    return mix(vec3(0.0014, 0.0036, 0.0108), col, clamp(0.18 + 0.82 * smoothDown(5.8, 11.4, tPlane), 0.0, 1.0));
  }

  // Dual-Die Contact AO Footprints
  vec2 relA = abs(p - DIE_A_C) - DIE_A_BASE_HS;
  float dDieAFoot = length(max(relA, 0.0)) + min(max(relA.x, relA.y), 0.0);
  vec2 relB = abs(p - DIE_B_C) - DIE_B_BASE_HS;
  float dDieBFoot = length(max(relB, 0.0)) + min(max(relB.x, relB.y), 0.0);
  float dDieFoot = min(dDieAFoot, dDieBFoot);
  col *= mix(0.20, 1.0, smoothstep(-0.003, 0.075, dDieFoot));

  float drillHoleMask = 0.0;
  float smdAO = 1.0;

  // Single-dispatch 24K brushed-gold accumulator across SMD pads, micro-via bank, traces & inline vias (4 goldMetal() -> 1!)
  float gMask = 0.0;
  vec3  gNorm = vec3(0.0, 1.0, 0.0);
  float gGain = 1.0;
  float gGlide = tw.x;
  vec3  gAdd = vec3(0.0);

  // SMD Footprints (3 asymmetric capacitor/inductor bays — tight contact AO grounded OVER ENIG landing pads!)
  if ((p.x > 0.26 && p.x < 1.06 && p.y > -0.18 && p.y < 0.18)
   || (p.x > -0.04 && p.x < 0.34 && p.y > 1.14 && p.y < 1.74)
   || (p.x > -2.88 && p.x < -2.02 && p.y > -0.68 && p.y < -0.14)) {
    vec2 padN;
    vec3 smdFoot = evalSMDFootprints(p, blurW, padN);
    smdAO = mix(0.14, 1.0, smdFoot.x);
    drillHoleMask = smdFoot.z;
    if (smdFoot.y > 0.005) {
      gMask = smdFoot.y;
      gNorm = normalize(vec3(padN.x, 1.0, padN.y));
      float lG = 1.0 - 2.0 * abs(fract(uLoop + p.x * 0.17 + p.y * 0.11) - 0.5);
      gGlide = 0.52 * tw.x + 0.48 * lG;
      gGain = 0.82 + 0.38 * heroPool;
      gAdd = vec3(0.36, 0.22, 0.05) * length(padN) * 0.44 * (1.0 - 0.65 * cocAmt);
    }
  }

  // Asymmetric Canyon-Shoulder Micro-Via Escape Bank
  if (p.x > -0.50 && p.x < 0.24 && p.y > -0.44 && p.y < -0.02) {
    vec2 bankN;
    float isEm;
    vec3 bank = evalMicroViaBank(p, blurW, uLoop, bankN, isEm);
    if (bank.x > 0.005) {
      gMask = bank.x;
      gNorm = normalize(vec3(bankN.x, 1.0, bankN.y));
      gGlide = tw.x;
      gGain = 0.86 + 0.34 * heroPool;
      gAdd = mix(vec3(0.16, 1.48, 2.18), vec3(0.10, 1.92, 0.86), isEm) * bank.z * 0.58;
    }
    drillHoleMask = max(drillHoleMask, bank.y);
  }

  float haloW = 0.034 + blurW * 1.95;
  BusEval bus;
  queryBoardTraces(p, uLoop, haloW, 0.0126 / (0.0126 + blurW * 0.88), bus);

  float outDies = smoothstep(-0.004, 0.004, dDieFoot);
  float tGain   = outDies * (1.0 - 0.90 * copyQ);
  float dEdge   = bus.dTrace - bus.traceW;
  col *= mix(1.0, mix(0.44, 1.0, smoothstep(0.0, 0.014 + blurW, max(dEdge, 0.0))), outDies * (1.0 - 0.75 * copyQ));

  // Chamfered 24K Brushed-Gold Traces
  float traceMask = smoothDown(-blurW * 0.50, blurW * 0.85, dEdge) * tGain;
  if (traceMask > 0.002) {
    float bE = bus.traceW / (bus.traceW + blurW * 0.90);
    float uN = clamp(bus.dTrace / max(bus.traceW, 1e-4), 0.0, 1.0);
    float fl = smoothstep(0.64, 0.96, uN) * 0.74 * (1.0 - 0.65 * cocAmt);
    float br = (weaveFade > 0.14) ? ((fract(bus.sArc * 9.7) - 0.5) * 0.075 * weaveFade) : 0.0;
    float lG = 1.0 - 2.0 * abs(fract(uLoop + p.x * 0.175 + p.y * 0.12) - 0.5);
    float bronzeFlank = mix(1.0, 0.46, smoothstep(0.76, 1.0, uN));
    float crownBrush  = 0.90 + 0.16 * (1.0 - 2.0 * abs(fract(uN * 2.5) - 0.5));
    float specInset = smoothstep(0.52, 0.72, uN) * smoothDown(0.78, 0.93, uN) * (0.48 + 0.52 * heroPool) * (1.0 - 0.62 * cocAmt);
    float sc = (0.76 + 0.46 * heroPool) * mix(0.62, 1.0, bE);
    gMask = traceMask;
    gNorm = normalize(vec3(bus.sideDir.x * fl + br, 1.0, bus.sideDir.y * fl));
    gGlide = 0.52 * tw.x + 0.48 * lG;
    gGain = bronzeFlank * crownBrush * sc;
    gAdd = vec3(0.46, 0.28, 0.058) * (specInset * sc)
         + bus.glowAccum * (0.85 * fl * bE)
         + (vec3(0.18, 2.08, 2.86) * bus.tracePulse.x + vec3(0.10, 2.44, 1.10) * bus.tracePulse.y)
         * (0.36 + 1.06 * smoothDown(0.0, 0.72, uN)) * bE;
  }

  // Inline Bus Drilled Vias (overrides trace mask when inside via pad)
  float maxVia = 0.035 + blurW * 2.2;
  if (bus.viaDistSq < maxVia * maxVia && tGain > 0.02) {
    float vD = sqrt(bus.viaDistSq);
    float oM = smoothDown(0.035 - blurW * 0.4, 0.035 + blurW * 0.85, vD) * tGain;
    float hM = smoothDown(0.016 - blurW * 0.32, 0.016 + blurW * 0.52, vD) * tGain;
    if (oM > 0.005) {
      float vE = 0.035 / (0.035 + blurW * 0.85);
      vec3 vp  = computeBusPulse(bus.viaArc, bus.viaLane, bus.viaBus, uLoop, 0.0);
      float rS = smoothstep(0.004, 0.010, abs(vD - 0.0255)) * sign(vD - 0.0255) * 0.68 * (1.0 - 0.65 * cocAmt);
      vec2 rD  = (vD > 1e-5) ? (bus.viaVec / vD) : vec2(1.0, 0.0);
      gMask = oM;
      gNorm = normalize(vec3(rD.x * rS, 1.0, rD.y * rS));
      gGlide = tw.x;
      gGain = (0.88 + 0.36 * heroPool) * mix(0.65, 1.0, vE);
      gAdd = (vec3(0.16, 1.65, 2.26) * vp.x + vec3(0.10, 2.02, 0.90) * vp.y) * 0.78 * vE;
    }
    drillHoleMask = max(drillHoleMask, hM);
  }

  // SINGLE goldMetal() dispatch for the ENTIRE PCB plane!
  if (gMask > 0.002) {
    col = mix(col, goldMetal(reflect(-V, gNorm), gGlide) * gGain + gAdd, gMask);
  }
  col *= smdAO;

  float notHole = 1.0 - clamp(drillHoleMask, 0.0, 1.0);
  col += bus.glowAccum * tGain * notHole;

  // Dual-Die Localized Photonic Underglow (Ice-Cyan around Die A, Emerald-Teal around Die B)
  if (dDieAFoot > -0.02 && dDieAFoot < 0.46) {
    float rimEnv = smoothDown(0.18, 0.46, dDieAFoot);
    col += vec3(0.06, 0.54, 0.92) * fastExpNeg(max(dDieAFoot, 0.0) / (0.14 + blurW * 1.8))
         * smoothstep(-0.02, 0.008, dDieAFoot) * (rimEnv * rimEnv) * 0.34 * tw.y * (1.0 - 0.85 * copyQ) * notHole;
  }
  if (dDieBFoot > -0.02 && dDieBFoot < 0.44) {
    float rimEnv = smoothDown(0.16, 0.44, dDieBFoot);
    col += vec3(0.04, 0.72, 0.42) * fastExpNeg(max(dDieBFoot, 0.0) / (0.13 + blurW * 1.8))
         * smoothstep(-0.02, 0.008, dDieBFoot) * (rimEnv * rimEnv) * 0.32 * (0.72 + 0.28 * cos(uLoop * TAU * 3.0 + 0.6)) * (1.0 - 0.85 * copyQ) * notHole;
  }
  if (drillHoleMask > 0.005) {
    col = mix(col, vec3(0.0005, 0.0010, 0.0024), clamp(drillHoleMask, 0.0, 1.0));
  }

  // Shallow 100mm Macro Optical Bokeh Discs (strictly suppressed in upper-right copy-space & top frame edge)
  float bkA = smoothstep(0.32, 0.70, cocAmt) * smoothDown(0.04, 0.26, copyQ) * smoothDown(0.84, 0.96, uv.y);
  if (bkA > 0.01) {
    vec2 bkC = floor(p * 1.05);
    float bh = hash12(bkC + vec2(61.7, 37.3));
    if (bh > 0.83) {
      float disc = fastGauss(length(fract(p * 1.05) - 0.5) / (0.082 + 0.045 * cocAmt)) * bkA;
      float bp = 0.55 + 0.45 * sin(uLoop * TAU * ((bh > 0.91) ? 3.0 : 1.0) + bh * TAU);
      vec3 bkTint = (bh > 0.93) ? vec3(0.84, 0.54, 0.16) : ((bh > 0.88) ? vec3(0.08, 0.86, 0.46) : vec3(0.10, 0.72, 1.04));
      col += bkTint * disc * 0.20 * bp;
    }
  }
  return mix(vec3(0.0016, 0.0040, 0.0115), col, clamp(0.18 + 0.82 * smoothDown(5.8, 11.4, tPlane), 0.0, 1.0));
}

// =========================================================================
// DUAL-DIE HARDWARE SHADERS (FINE PHOTOLITHOGRAPHIC IRIDESCENT SILICON + SAPPHIRE IHS + SMD)
// =========================================================================
vec3 shadeIridescentSilicon(vec2 dieR, vec3 R, vec3 V, float fresnel, float wD, vec4 tw, float dieIdx, float pxW) {
  // Multi-scale Nyquist-safe 3nm photolithographic micro-die architecture (3x3 SRAM banks + fine micro-core array)
  float tileF = nyquistBrushFreq(62.0, pxW, 0.55, 0.22);
  vec2 gUV = dieR * tileF;
  vec2 tC  = fract(gUV);
  float tS = smoothstep(0.08, 0.20, tC.x) * smoothstep(0.08, 0.20, tC.y)
           * smoothDown(0.80, 0.92, tC.x) * smoothDown(0.80, 0.92, tC.y);
  vec2 bUV = gUV * 0.3333;
  vec2 bC  = fract(bUV);
  float bStreet = smoothstep(0.025, 0.065, bC.x) * smoothstep(0.025, 0.065, bC.y)
                * smoothDown(0.935, 0.975, bC.x) * smoothDown(0.935, 0.975, bC.y);
  float bankH = hash12(floor(bUV) + vec2(11.3 + dieIdx * 7.1, 19.7));
  float bH = hash12(floor(gUV) + vec2(17.3 + dieIdx * 9.7, 29.1));

  // Fine photolithographic micro-grating optical path difference (view-dependent thin-film iridescence)
  float gratF = nyquistBrushFreq(148.0, pxW, 0.55, 0.20);
  float gratPhase = fract(dot(dieR, vec2(0.82, 0.57)) * gratF);
  float gratMod = 0.80 + 0.20 * (1.0 - 2.0 * abs(gratPhase - 0.5));

  float ndv = clamp(V.y, 0.18, 1.0);
  float opd = 3.4 * (1.0 - ndv) + (dieR.x * 7.2 - dieR.y * 5.4) + bankH * 1.65 + bH * 0.55 + tw.x * 1.05 + dieIdx * 1.10;
  // Deep monocrystalline dark silicon catching refined sapphire-violet -> ice-cyan -> photonic emerald iridescence
  vec3 rawSpec = 0.5 + 0.5 * cos(opd + vec3(2.40, 0.65, 0.05));
  vec3 iridTint = mix(vec3(0.012, 0.058, 0.19), vec3(0.036, 0.22, 0.30), rawSpec.g)
                + vec3(0.010, 0.135, 0.078) * rawSpec.r * (0.35 + 0.45 * dieIdx)
                + vec3(0.068, 0.032, 0.185) * rawSpec.b * 0.52;

  float dSh = fastGauss((R.y - 0.46) * 3.5) * fastGauss((R.x + (0.06 + 0.28 * (tw.x - 0.5))) * 3.1);
  float cellStruct = (0.45 + 0.55 * tS) * (0.38 + 0.62 * bStreet);
  vec3 sCol = vec3(0.0005, 0.0014, 0.0040)
            + vec3(0.0020, 0.0056, 0.0145) * cellStruct * (0.68 + 0.52 * bH) * gratMod
            + iridTint * (0.08 + 0.52 * dSh + 0.28 * fresnel) * cellStruct * gratMod;

  // Fine dark primary wafer bus spine
  float street = smoothDown(0.0009, 0.0028, min(abs(dieR.x), abs(dieR.y)));
  sCol = mix(sCol, vec3(0.0003, 0.0008, 0.0022), street * 0.64);

  // Deep recessed cavity wall AO + delicate localized under-bevel photonic rim
  vec3 wellGlow = (dieIdx < 0.5) ? vec3(0.06, 0.68, 1.12) : vec3(0.04, 0.82, 0.44);
  return sCol * mix(0.16, 1.0, smoothstep(0.0, 0.028, wD))
       + wellGlow * fastExpNeg(wD / 0.009) * (0.28 + 0.72 * tw.z) * 0.28;
}

vec3 shadeProcessorBase(vec3 hp, vec3 N, vec3 V, float uLoop, float glideWave, float dieIdx, float pxW) {
  vec2 cXZ    = (dieIdx < 0.5) ? DIE_A_C       : DIE_B_C;
  vec2 baseHS = (dieIdx < 0.5) ? DIE_A_BASE_HS : DIE_B_BASE_HS;
  float baseH = (dieIdx < 0.5) ? DIE_A_BASE_H  : DIE_B_BASE_H;
  vec2 lidHS  = (dieIdx < 0.5) ? DIE_A_LID_HS  : DIE_B_LID_HS;
  float aaW   = max(pxW * 1.65, 0.0016);

  vec2 rel = hp.xz - cXZ;
  vec2 aRel = abs(rel);
  vec3 R = reflect(-V, N);
  vec3 col = vec3(0.0038, 0.0076, 0.0178) + vec3(0.016, 0.032, 0.066) * fastGauss((R.y - 0.36) * 2.8) * fastGauss((R.x - 0.22) * 2.4);

  float onSide = 1.0 - abs(N.y);
  float dLid = max(aRel.x - lidHS.x, aRel.y - lidHS.y);
  float isRim = step(0.5, N.y) * smoothstep(0.0, 0.008, dLid - 0.010);
  vec3 skirtGlow = vec3(0.0);
  if (onSide > 0.5 || isRim > 0.5) {
    bool isX = (abs(N.x) > 0.5) || (isRim > 0.5 && (aRel.x / baseHS.x > aRel.y / baseHS.y));
    float padOff = 1.0, pIdx = 0.0, fId = 0.0, sPad = 0.0;
    if (dieIdx < 0.5) {
      if (isX) {
        if (rel.x > 0.0) { pIdx = clamp(floor((rel.y + 0.04) / 0.068 + 0.5), 0.0, 6.0); padOff = rel.y - (-0.04 + pIdx * 0.068); fId = 1.0; sPad = hp.x + 0.60; }
        else             { pIdx = clamp(floor((0.38 - rel.y) / 0.076 + 0.5), 0.0, 8.0); padOff = rel.y - ( 0.38 - pIdx * 0.076); fId = 3.0; sPad = -1.92 - hp.x; }
      } else {
        if (rel.y > 0.0) { pIdx = clamp(floor((0.54 - rel.x) / 0.076 + 0.5), 0.0, 8.0); padOff = rel.x - ( 0.54 - pIdx * 0.076); fId = 2.0; sPad = hp.z - 0.74; }
        else             { pIdx = clamp(floor((rel.x + 0.38) / 0.078 + 0.5), 0.0, 7.0); padOff = rel.x - (-0.38 + pIdx * 0.078); fId = 6.0; sPad = -0.38 - hp.z; }
      }
    } else {
      if (isX) {
        if (rel.x < 0.0) { pIdx = clamp(floor((rel.y + 0.26544) / 0.068 + 0.5), 0.0, 6.0); padOff = rel.y - (-0.26544 + pIdx * 0.068); fId = 1.0; sPad = 0.86544 + (hp.x - 0.16); }
        else             { pIdx = clamp(floor((rel.y + 0.32)    / 0.078 + 0.5), 0.0, 6.0); padOff = rel.y - (-0.32    + pIdx * 0.078); fId = 5.0; sPad = hp.x - 1.28; }
      } else {
        if (rel.y > 0.0) { pIdx = clamp(floor((0.34 - rel.x) / 0.082 + 0.5), 0.0, 7.0); padOff = rel.x - ( 0.34 - pIdx * 0.082); fId = 4.0; sPad = hp.z - 1.10; }
        else             { pIdx = clamp(floor((rel.x + 0.34) / 0.140 + 0.5), 0.0, 4.0); padOff = rel.x - (-0.34 + pIdx * 0.140); fId = 0.0; }
      }
    }
    float dPad  = abs(padOff);
    float eBand = (onSide > 0.5) ? smoothDown(baseH - 0.001, baseH + 0.001, hp.y)
                                 : smoothstep(0.018, 0.036, dLid);
    float pMask = smoothDown(0.0124 - aaW * 0.5, 0.0124 + aaW, dPad) * eBand;
    float dEdgePad = max(dPad - 0.0124, 0.0);

    // Continuous photonic pulse & tight-clean ambient halo (single computeBusPulse -> zero LLVM spill, seamless crossing!)
    vec3 bp = vec3(0.0);
    if (fId > 0.5 && dEdgePad < 0.088) {
      bp = computeBusPulse(sPad, pIdx, fId, uLoop, dEdgePad * 1.15);
      float wF = smoothDown(0.022, 0.088, dEdgePad);
      float gM = fastExpNeg(dEdgePad / 0.038) * 0.36 * (wF * wF);
      skirtGlow += (vec3(0.06, 0.84, 1.38) * bp.x + vec3(0.04, 1.10, 0.48) * bp.y) * gM * eBand;
    }

    // Sculpted 3D-beveled brushed 24K gold interposer lead pin matching PCB trace exposure & pulse intensity 1:1
    if (pMask > 0.01) {
      float uPin = clamp(padOff / 0.0124, -1.0, 1.0);
      float aPin = abs(uPin);
      vec3 pinTan = isX ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
      vec3 nBase  = (onSide > 0.5) ? normalize(N * 0.42 + vec3(0.0, 0.90, 0.0)) : N;
      vec3 nL     = normalize(nBase + pinTan * (uPin * smoothstep(0.45, 0.95, aPin) * 0.62));
      float bronzeEdge = mix(1.0, 0.46, smoothstep(0.74, 1.0, aPin));
      float pinInset   = smoothstep(0.48, 0.70, aPin) * smoothDown(0.76, 0.92, aPin);
      vec3 pG = (goldMetal(reflect(-V, nL), glideWave) * bronzeEdge + vec3(0.44, 0.27, 0.056) * pinInset) * mix(1.08, 1.16, onSide)
              + (vec3(0.18, 2.08, 2.86) * bp.x + vec3(0.10, 2.44, 1.10) * bp.y) * (0.36 + 1.06 * smoothDown(0.0, 0.72, aPin));
      col = mix(col, pG, pMask);
    }
    col *= mix(1.0, mix(0.54, 1.0, max(pMask, smoothstep(0.0, 0.005, hp.y))), onSide);
  }
  col *= mix(0.24, 1.0, smoothstep(0.0, 0.046, max(dLid, 0.0)));
  col += skirtGlow;
  vec3 seamTint = (dieIdx < 0.5) ? vec3(0.07, 0.78, 1.20) : vec3(0.05, 0.94, 0.50);
  col += seamTint * fastExpNeg(max(dLid, 0.0) / 0.022) * step(0.5, N.y) * 0.46 * (0.65 + 0.35 * sin(uLoop * TAU + rel.x * 2.4 + rel.y * 2.1));
  return col;
}

vec3 shadeProcessorLid(vec3 hp, vec3 N, vec3 V, float uLoop, vec4 tw, float dieIdx, float pxW) {
  vec2 cXZ     = (dieIdx < 0.5) ? DIE_A_C       : DIE_B_C;
  vec2 lidHS   = (dieIdx < 0.5) ? DIE_A_LID_HS  : DIE_B_LID_HS;
  float lidH   = (dieIdx < 0.5) ? DIE_A_LID_H   : DIE_B_LID_H;
  float chW    = (dieIdx < 0.5) ? DIE_A_CHAMFER : DIE_B_CHAMFER;
  float aaW    = max(pxW * 1.65, 0.0018);

  vec2 rel = hp.xz - cXZ;
  vec2 aRel = abs(rel);
  float isTop = smoothstep(0.92, 0.98, N.y);
  float isCh  = smoothstep(0.32, 0.68, N.y) * smoothDown(0.86, 0.96, N.y);

  // Nyquist-clamped anisotropic brushed sapphire-ceramic micro-normal
  float brFreq = nyquistBrushFreq(170.0, pxW, 0.55, 0.22);
  float br = (vnoise(vec2(rel.x * 14.0, rel.y * brFreq)) - 0.5) * 0.085;
  vec3 Nmod = N;
  if (isTop > 0.5) {
    Nmod = normalize(vec3(br * 0.18, 1.0, br));
  } else if (isCh > 0.05) {
    float cB = smoothstep(lidHS.x - chW - 0.05, lidHS.x - 0.01, aRel.x)
             * smoothstep(lidHS.y - chW - 0.05, lidHS.y - 0.01, aRel.y) * 0.40;
    Nmod = normalize(mix(N, normalize(vec3(sign(rel.x) * S2, 0.65, sign(rel.y) * S2)), cB) + vec3(0.0, br * 0.6, br * 0.25));
  }

  vec3 R = reflect(-V, Nmod);
  float fresnel = 0.06 + 0.94 * fastPow4(1.0 - clamp(dot(Nmod, V), 0.0, 1.0));
  vec3 lidCol = darkSapphireIHS(R, tw.x) * (1.0 + br * 1.1 * isTop);
  // Single shared goldMetal evaluation for chamfer, V-groove, Pin-1 fiducials & gold micro-bridge (5 calls -> 1!)
  vec3 lidGold = goldMetal(R, tw.x);

  // Single consistent directional studio key light for all recessed cavities & bevels
  const vec3 CAV_KEY = normalize(vec3(0.42, 0.72, 0.44));

  if (isCh > 0.05) {
    float along = 0.5 + 0.5 * sin(rel.x * 2.8 + rel.y * 2.4 + uLoop * TAU);
    vec3 chM = mix(lidCol * 1.58, silverTin(R, 0.45) * 0.14, 0.34);
    chM = mix(chM, lidGold * 0.24, 0.16 * along);
    // Specular catchlight inset 4-6px safely inside dark chamfer away from hard outer silhouette edges (zero 1:1 4K jaggies!)
    float topInset = smoothDown(0.0, 0.0085 + aaW, abs(hp.y - (lidH - 0.0068))) * smoothstep(lidH, lidH - 0.0038, hp.y);
    float botInset = smoothDown(0.0, 0.0085 + aaW, abs(hp.y - (lidH - chW + 0.0052)));
    chM += vec3(0.38, 0.48, 0.64) * (topInset * 0.48 + botInset * 0.18);
    vec3 canyonRim = (dieIdx < 0.5) ? vec3(0.05, 0.42, 0.78) : vec3(0.04, 0.52, 0.36);
    chM += canyonRim * clamp(N.x * 0.68 + N.z * 0.68, 0.0, 1.0) * (0.20 + 0.15 * tw.w)
         + vec3(0.44, 0.28, 0.07) * clamp(-N.x * 0.58 - N.z * 0.58, 0.0, 1.0) * 0.22;
    lidCol = mix(lidCol, chM, isCh);
  } else if (isTop > 0.5) {
    // Soft AA outer chamfer catchlight ridge + 3D CNC perimeter V-groove with 24K brushed-gold inlay lip
    float dRim = max(aRel.x - (lidHS.x - chW), aRel.y - (lidHS.y - chW));
    lidCol += vec3(0.22, 0.33, 0.50) * smoothDown(0.0, 0.008 + aaW, abs(dRim + 0.0035)) * (0.36 + 0.64 * smoothstep(-0.3, 0.5, rel.x + rel.y)) * 0.48;
    float dGr = max(aRel.x - (lidHS.x - 0.082), aRel.y - (lidHS.y - 0.082));
    lidCol = mix(lidCol, vec3(0.0012, 0.0024, 0.0058), smoothDown(0.0016, 0.0058 + aaW, abs(dGr)) * 0.88);
    lidCol = mix(lidCol, lidGold * 0.96, smoothDown(0.0010, 0.0038 + aaW, abs(dGr - 0.0052)) * 0.78);

    // Unified single-dispatch recessed silicon cavity evaluator for Die A & Die B (ZERO duplicate LLVM inline!)
    float dCav = 1.0, cavDepth = 0.022, cavPar = 0.026, silId = 0.0;
    vec2 cavLoc = rel, cavEN = vec2(0.0, 1.0);
    if (dieIdx < 0.5) {
      float dOB = max(aRel.x - 0.195, aRel.y - 0.145);
      float dOD = (aRel.x + aRel.y - 0.282) * S2;
      dCav = max(dOB, dOD);
      cavEN = (dOD >= dOB) ? (-normalize(sign(rel)) * S2)
                           : ((aRel.x - 0.195 >= aRel.y - 0.145) ? vec2(-sign(rel.x), 0.0) : vec2(0.0, -sign(rel.y)));
      // Pin-1 Recessed 24K Gold Corner Fiducial Triangle (front-right corner facing canyon)
      vec2 fidP = rel - vec2(lidHS.x - 0.106, lidHS.y - 0.106);
      float dTri = max(max(fidP.x, fidP.y), (-fidP.x - fidP.y) * S2 - 0.052);
      lidCol *= (1.0 - 0.58 * smoothDown(-0.001, 0.005 + aaW, dTri) * (1.0 - smoothDown(-0.004, 0.001, dTri)));
      float triM = smoothDown(-aaW, aaW, dTri);
      if (triM > 0.01) {
        float fB = smoothstep(-0.008, 0.0, dTri);
        lidCol = mix(lidCol, lidGold * (1.28 - 0.35 * fB) + vec3(0.18, 0.11, 0.02) * (1.0 - 0.5 * fB), triM);
      }
    } else {
      float xFlip = (rel.x < 0.0) ? -1.0 : 1.0;
      vec2 twinRel = vec2(abs(rel.x) - 0.108, rel.y);
      vec2 aTwin = abs(twinRel);
      float dBox = max(aTwin.x - 0.082, aTwin.y - 0.125);
      float dCham = (aTwin.x + aTwin.y - 0.182) * S2;
      dCav = max(dBox, dCham);
      cavDepth = 0.018; cavPar = 0.022;
      cavLoc = vec2(rel.x - xFlip * 0.108, rel.y);
      silId = 1.0 + step(0.0, rel.x) * 0.35;
      // Un-mirror twinRel.x back to true world-X so BOTH twin cavities obey ONE unified studio key light!
      cavEN = (dCham >= dBox) ? (vec2(-sign(twinRel.x) * xFlip, -sign(twinRel.y)) * S2)
                              : ((aTwin.x - 0.082 >= aTwin.y - 0.125) ? vec2(-sign(twinRel.x) * xFlip, 0.0) : vec2(0.0, -sign(twinRel.y)));
      // Sculpted 3D Beveled 24K Brushed-Gold Micro-Bridge Spine between twin chiplets
      float dBridge = max(abs(rel.x) - 0.012, abs(rel.y) - 0.118);
      float brM = smoothDown(-aaW * 0.8, aaW, dBridge);
      if (brM > 0.01) {
        float uBr = clamp(rel.x / 0.012, -1.0, 1.0);
        float brFlank = mix(1.0, 0.42, smoothstep(0.62, 1.0, abs(uBr)));
        vec3 brCol = lidGold * (brFlank * (0.88 + 0.30 * uBr)) + vec3(0.32, 0.19, 0.04) * smoothDown(0.0, 0.55, abs(uBr)) * 0.46;
        lidCol = mix(lidCol, brCol, brM * 0.94);
      }
      // Recessed Beveled 24K Gold Corner Dot-Fiducial
      vec2 fidB = rel - vec2(-lidHS.x + 0.098, lidHS.y - 0.094);
      float dDot = length(fidB) - 0.017;
      lidCol *= (1.0 - 0.52 * smoothDown(-0.001, 0.004 + aaW, dDot) * (1.0 - smoothDown(-0.003, 0.001, dDot)));
      float dotM = smoothDown(-aaW * 0.8, aaW, dDot);
      if (dotM > 0.01) {
        float dotGrad = 0.82 + 0.38 * clamp((fidB.x + fidB.y) / 0.024, -0.5, 0.7);
        lidCol = mix(lidCol, lidGold * (1.28 * dotGrad) + vec3(0.16, 0.10, 0.02), dotM);
      }
    }
    if (dCav < 0.010 + aaW) {
      lidCol += mix(vec3(0.20, 0.32, 0.50), vec3(0.18, 0.34, 0.46), dieIdx) * smoothDown(0.0, 0.0056 + aaW, abs(dCav - 0.0018)) * 0.39;
      float bevMask = smoothDown(-aaW, aaW, dCav);
      float silMask = smoothDown(-cavDepth - aaW, -cavDepth + aaW, dCav);
      if (bevMask > 0.002) {
        vec3 bevCol = lidCol;
        if (silMask < 0.998) {
          vec3 nB = normalize(vec3(cavEN.x * S2, S2, cavEN.y * S2));
          float inL = clamp(dot(nB, CAV_KEY), 0.0, 1.0);
          vec3 cavGlow = mix(vec3(0.06, 0.54, 0.88), vec3(0.05, 0.68, 0.42), dieIdx);
          bevCol = (lidCol * (0.68 + 2.20 * inL) + vec3(0.022, 0.062, 0.125) * (inL * inL))
                 + cavGlow * smoothstep(-0.004, -cavDepth, dCav) * 0.36 * tw.z;
        }
        if (silMask > 0.002) {
          vec2 dieR = cavLoc - (V.xz / max(V.y, 0.35)) * cavPar;
          vec3 silCol = shadeIridescentSilicon(dieR, R, V, fresnel, max(-(dCav + cavDepth), 0.0), tw, silId, pxW);
          bevCol = mix(bevCol, silCol, silMask);
        }
        lidCol = mix(lidCol, bevCol, bevMask);
      }
    }
  }

  vec3 rimTint = (dieIdx < 0.5) ? vec3(0.06, 0.50, 0.88) : vec3(0.04, 0.68, 0.44);
  lidCol += rimTint * fresnel * clamp(N.x * 0.65 + N.z * 0.65 + 0.25 * isCh, 0.0, 1.0) * 0.34 * (0.54 + 0.46 * tw.w);
  return lidCol;
}

vec3 shadeSMDComponent(vec3 N, vec3 V, vec3 loc, float matId, float ox, float bevWave, float cocAmt) {
  float bP = 0.55 + 0.45 * bevWave;
  if (matId > 1.5) {
    vec3 R = reflect(-V, N);
    float baseAO = mix(0.58, 1.0, smoothstep(0.0, 0.22, loc.z));
    vec3 sC = mix(silverTin(R, 0.85) * 1.18, vec3(0.32, 0.19, 0.04), smoothDown(0.0, 0.38, loc.x) * 0.36) * baseAO;
    return sC + vec3(0.06, 0.46, 0.78) * clamp(N.x * 0.5 + N.z * 0.5, 0.0, 1.0) * 0.18 * bP;
  }
  // Analytic continuous edge-normal bevel rounding (eliminates 0px hard top-to-side & corner crease aliasing!)
  float bx = smoothstep(0.80, 1.0, abs(loc.x)) * sign(loc.x);
  float by = smoothstep(0.80, 1.0, abs(loc.y)) * sign(loc.y);
  float bz = smoothstep(0.80, 1.0, loc.z);
  vec3 edgeN = (ox > 0.5) ? vec3(bx * 0.65, bz * 0.65, by * 0.65) : vec3(by * 0.65, bz * 0.65, bx * 0.65);
  vec3 Nsm = normalize(N + edgeN * (1.0 - 0.50 * cocAmt));
  vec3 R = reflect(-V, Nsm);

  float sideS = 0.42 + 0.58 * clamp(Nsm.y * 0.84 + Nsm.x * 0.22 + Nsm.z * 0.28, 0.0, 1.0);
  float baseGround = mix(0.56, 1.0, smoothstep(0.0, 0.20, loc.z));
  float cSp = fastGauss((R.y - 0.38) * 3.4) * fastGauss((R.x - 0.16) * 2.8);
  vec3 cerC = mix(vec3(0.050, 0.027, 0.011), vec3(0.006, 0.011, 0.024), matId) * sideS + vec3(0.30, 0.22, 0.14) * cSp * mix(0.68, 0.28, matId);
  vec3 tinC = silverTin(R, 0.45) * (0.72 + 0.32 * sideS);
  // Smooth 2.8px analytic ceramic-to-silver seam + inset soft metallic bevel sheen (zero 1:1 4K stair-stepping!)
  float eG  = clamp(smoothstep(0.70, 0.88, abs(loc.x)) * smoothDown(0.90, 1.0, abs(loc.x)) * smoothstep(0.70, 0.92, loc.z)
                  + smoothstep(0.70, 0.88, abs(loc.y)) * smoothDown(0.90, 1.0, abs(loc.y)) * smoothstep(0.70, 0.92, loc.z)
                  + smoothstep(0.72, 0.90, abs(loc.x)) * smoothstep(0.72, 0.90, abs(loc.y)), 0.0, 1.0) * (1.0 - 0.55 * cocAmt);
  vec3 col = mix(cerC, tinC, smoothstep(0.43, 0.57, abs(loc.x))) * (1.0 - 0.26 * smoothDown(0.0, 0.068, abs(abs(loc.x) - 0.50))) * baseGround;
  return col + vec3(0.28, 0.36, 0.48) * eG * 0.22 + vec3(0.05, 0.48, 0.68) * clamp(Nsm.x * 0.5 + Nsm.z * 0.5, 0.0, 1.0) * 0.16 * bP;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = vec2(px.x / uRes.x, mix(px.y / uRes.y, 1.0 - px.y / uRes.y, uFlipY));
  float uLoop = uPhase / TAU;
  vec4 tw = vec4(
    0.5 + 0.5 * sin(uPhase - 0.55),
    0.72 + 0.28 * sin(uPhase - 1.1) + 0.12 * cos(uPhase * 3.0 + 0.5),
    0.45 + 0.55 * sin(uPhase - 0.7) + 0.18 * cos(uPhase * 3.0 + 0.4),
    sin(uPhase * 3.0)
  );

  // Calm, weighty 100mm macro cinema elliptical orbital glide (~45% reduced sway; 1x integer uPhase, SSIM == 1.0)
  vec3 ro = CAM_RO_BASE + vec3(0.088 * sin(uPhase), 0.014 * cos(uPhase), 0.052 * cos(uPhase));
  vec3 ta = CAM_TA_BASE + vec3(0.022 * sin(uPhase), 0.0, 0.014 * cos(uPhase));
  vec3 fwd = normalize(ta - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focusDist = length(vec3(-0.24, 0.05, 0.42) - ro);

  vec2 sc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec3 rd = normalize(right * sc.x + up * sc.y + fwd * CAM_FL);
  float tPlane = -ro.y / min(rd.y, -0.05);
  vec2 pPlane = (ro + rd * tPlane).xz;
  float pxW = tPlane / (uRes.y * CAM_FL);

  vec3 hwCol = vec3(0.0);
  float hwCov = 0.0;

  // Strictly disjoint world-plane selector -> SINGLE intersectBox + SINGLE intersectChamferLid (zero LLVM spill!)
  float hitDieId = -1.0;
  vec2 dC = vec2(0.0), dBHS = vec2(0.0), dLHS = vec2(0.0);
  float dBH = 0.0, dLH = 0.0, dCH = 0.0;
  if (pPlane.x > -2.18 && pPlane.x < -0.52 && pPlane.y > -0.66 && pPlane.y < 0.80) {
    hitDieId = 0.0; dC = DIE_A_C; dBHS = DIE_A_BASE_HS; dBH = DIE_A_BASE_H; dLHS = DIE_A_LID_HS; dLH = DIE_A_LID_H; dCH = DIE_A_CHAMFER;
  } else if (pPlane.x > 0.00 && pPlane.x < 1.36 && pPlane.y > -0.02 && pPlane.y < 1.16) {
    hitDieId = 1.0; dC = DIE_B_C; dBHS = DIE_B_BASE_HS; dBH = DIE_B_BASE_H; dLHS = DIE_B_LID_HS; dLH = DIE_B_LID_H; dCH = DIE_B_CHAMFER;
  }

  if (hitDieId >= 0.0) {
    vec3 nBase;
    vec2 bBox = intersectBox(ro, rd, vec3(dC.x - dBHS.x, 0.0, dC.y - dBHS.y),
                                     vec3(dC.x + dBHS.x, dBH, dC.y + dBHS.y), nBase);
    float tLid = 1e9, lidThick = 0.0;
    vec3 pLid = vec3(0.0), nLid = vec3(0.0, 1.0, 0.0);
    bool hitLid  = intersectChamferLid(ro, rd, dC, dBH, dLHS, dLH, dCH, tLid, lidThick, pLid, nLid) && (tLid < tPlane);
    bool hitBase = (bBox.x > 0.0 && bBox.x < bBox.y && bBox.x < tPlane);
    float lidCov  = hitLid  ? smoothstep(0.0, pxW * 2.6, lidThick) : 0.0;
    float baseCov = hitBase ? smoothstep(0.0, min(pxW * 1.8, dBH * 0.55), bBox.y - bBox.x) : 0.0;
    bool lidFront = hitLid && (!hitBase || tLid <= bBox.x);

    vec3 baseC = (hitBase && (!lidFront || lidCov < 0.995)) ? shadeProcessorBase(ro + rd * bBox.x, nBase, -rd, uLoop, tw.x, hitDieId, pxW) : vec3(0.0);
    if (lidFront) {
      vec3 lidC = shadeProcessorLid(pLid, nLid, -rd, uLoop, tw, hitDieId, pxW);
      hwCol = (lidCov < 0.995 && hitBase) ? mix(baseC, lidC, lidCov) : lidC;
      hwCov = (lidCov < 0.995 && hitBase) ? max(lidCov, baseCov) : lidCov;
    } else if (hitBase) {
      hwCol = baseC; hwCov = baseCov;
    }
  }

  // 3 Asymmetric SMD Capacitor / Inductor Bays — zero-spill 1-sample analytic chord & bevel-normal AA!
  if (hwCov < 0.995 && uv.y < 0.86) {
    vec2 pMid = (ro + rd * ((0.022 - ro.y) / min(rd.y, -0.05))).xz;
    bool hitBay = false;
    vec2 cS = vec2(0.0), hsS = vec2(0.0);
    float hS = 0.044, oxS = 1.0, darkS = 0.0;
    if (pMid.x > 0.30 && pMid.x < 1.02 && pMid.y > -0.10 && pMid.y < 0.10) {
      float fi = clamp(floor((pMid.x - 0.38) / 0.140 + 0.5), 0.0, 4.0);
      cS = vec2(0.38 + fi * 0.140, 0.00); hsS = vec2(0.030, 0.060); hS = 0.044; oxS = 0.0; darkS = (abs(fi - 1.0) < 0.5 || abs(fi - 3.0) < 0.5) ? 1.0 : 0.0; hitBay = true;
    } else if (pMid.x > 0.03 && pMid.x < 0.25 && pMid.y > 1.16 && pMid.y < 1.72) {
      float fi = clamp(floor((pMid.y - 1.24) / 0.130 + 0.5), 0.0, 3.0);
      cS = vec2(0.14, 1.24 + fi * 0.130); hsS = vec2(0.058, 0.028); hS = 0.044; oxS = 1.0; darkS = (abs(fi - 1.0) < 0.5) ? 1.0 : 0.0; hitBay = true;
    } else if (pMid.x > -2.84 && pMid.x < -2.08 && pMid.y > -0.68 && pMid.y < -0.14) {
      float fi = clamp(floor((-pMid.x - 2.24) / 0.21 + 0.5), 0.0, 2.0);
      cS = vec2(-2.24 - fi * 0.21, -0.54 + fi * 0.14); hsS = vec2(0.062, 0.032); hS = 0.050; oxS = 1.0; darkS = (abs(fi - 1.0) < 0.5) ? 0.0 : 1.0; hitBay = true;
    }
    if (hitBay) {
      float smdT, smdThick, smdMat;
      vec3 smdN, smdLoc;
      if (intersectSMD(ro, rd, tPlane, cS, hsS, hS, oxS, darkS, smdT, smdThick, smdN, smdLoc, smdMat)) {
        float smdCoc = clamp(smoothstep(0.10, 0.38, abs(smdT - focusDist) / max(smdT, 1.0)), 0.0, 1.0);
        hwCol = shadeSMDComponent(smdN, -rd, smdLoc, smdMat, oxS, tw.w, smdCoc);
        // True ~2.2px oblique silhouette chord AA (accounts for grazing chord amplification ~2.6x)
        hwCov = smoothstep(0.0, max(pxW * 6.8, smdCoc * 0.042), smdThick);
      }
    }
  }

  vec3 col = (hwCov >= 0.995) ? hwCol : mix(renderPCBPlane(ro, rd, tPlane, focusDist, uLoop, tw, uv), hwCol, hwCov);
  vec2 vigC = uv - vec2(0.44, 0.44);
  col *= clamp(1.0 - 0.28 * dot(vigC * vec2(0.92, 1.15), vigC * vec2(0.92, 1.15)), 0.54, 1.0);
  fragColor = vec4(pcbTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n52_03',
  conceptId: 'c52_06',
  filename: 'Macro 3D dark sapphire microchip gold circuit traces pulses 4K.mp4',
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
  genre: 'cyber_ai_infra',
  archetype: 'arch_pcb_microchip_traces_3d',
  archetypeUsed: 'arch_pcb_microchip_traces_3d',
  lightingGrammar: 'L0_EMISSIVE_DATA',
  donorScene: 'n44_08',
};
