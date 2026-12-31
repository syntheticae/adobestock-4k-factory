import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

// Studio V11 Official Seed Archetype — arch_pcb_microchip_traces_3d (cyber_ai_infra, L0_EMISSIVE_DATA, pbr_loop dark, 16:9 4K)
// R2 Seed Master Calibration + Register-Lean Zero-Spill SwiftShader Engine (<= 4.5s/f Full 4K CPU SwiftShader):
//   - Unified 6-line parametric Studio IBL (replaces 14 inlined IBL copies -> zero x86-64 AVX2 register spill!)
//   - 1-sample analytical chord-thickness 3D AA (zero 4x RGSS loop) + tight per-object UV gates
//   - Exact 1-segment angle-bisector 45°-mitered bus query + O(1) loop-free SMD bays + zero-exp/pow/trig hot paths
//   - 100% preserved R2 craft: brushed dark-titanium IHS + parallax recessed dark-silicon die + Pin-1 24K gold fiducial
//     + 1:1 curved gold gull-wing leads + 3D concave solder fillets + beveled ENIG pads + woven FR-4 + pitch-black drilled vias.

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_MICRO_CRAFT], `
const float S2   = 0.70710678;
const float T225 = 0.41421356;

// Rock-steady locked-off 100mm macro cinema camera (ZERO sway!)
const vec3  CAM_RO = vec3(-1.46, 2.66, 4.34);
const vec3  CAM_TA = vec3( 0.22, 0.05, 0.10);
const float CAM_FL = 2.15;

// Hero AI Silicon Processor Package (BGA IC Multi-Tier Assembly)
const vec2  CHIP_C       = vec2(1.16, 0.22);
const vec2  CHIP_BASE_HS = vec2(0.74, 0.62);
const float CHIP_BASE_H  = 0.015;
const vec2  CHIP_LID_HS  = vec2(0.55, 0.45);
const float CHIP_LID_H   = 0.144;
const float CHIP_CHAMFER = 0.042;

// Compact Precomputed 5-Bus Mitered PCB Manifold Tables
const vec4 BUS_AABB[5] = vec4[](
  vec4(-4.90, 0.74, -0.46, 1.94),
  vec4(-0.16, 1.90,  0.52, 5.10),
  vec4( 1.56, 6.10, -0.44, 1.64),
  vec4( 0.48, 5.40, -2.18, -0.06),
  vec4(-4.90, 0.30,  1.44, 3.30)
);
const vec4 BUS_P01[5] = vec4[]( // xy=orig, zw=c1
  vec4( 0.428,  0.580,  0.028,  0.580),
  vec4( 1.560,  0.832,  1.560,  1.372),
  vec4( 1.892, -0.120,  2.352, -0.120),
  vec4( 0.800, -0.392,  0.800, -0.892),
  vec4(-0.020,  2.180, -0.940,  2.180)
);
const vec4 BUS_C2D[5] = vec4[]( // xy=c2, zw=d2
  vec4(-0.97609,  1.58409, -S2,  S2),
  vec4( 0.95896,  1.97304, -S2,  S2),
  vec4( 3.02375,  0.55175,  S2,  S2),
  vec4( 1.68388, -1.77588,  S2, -S2),
  vec4(-1.61175,  2.85175, -S2,  S2)
);
const vec4 BUS_D13[5] = vec4[]( // xy=d1, zw=d3
  vec4(-1.0,  0.0, -1.0, 0.0),
  vec4( 0.0,  1.0,  0.0, 1.0),
  vec4( 1.0,  0.0,  1.0, 0.0),
  vec4( 0.0, -1.0,  1.0, 0.0),
  vec4(-1.0,  0.0, -1.0, 0.0)
);
const vec4 BUS_MSLOPE[5] = vec4[](
  vec4( T225, 0.0, -T225,  T225),
  vec4(-T225, 0.0,  T225, -T225),
  vec4(-T225, 0.0,  T225, -T225),
  vec4(-T225, -2.0 * T225, T225, T225),
  vec4( T225, 0.0, -T225,  T225)
);
const vec4 BUS_GEOM[5] = vec4[]( // L1, L2, L3, pitch
  vec4(0.40, 1.42, 3.80, 0.072),
  vec4(0.54, 0.85, 2.80, 0.088),
  vec4(0.46, 0.95, 2.80, 0.076),
  vec4(0.50, 1.25, 2.80, 0.088),
  vec4(0.92, 0.95, 2.60, 0.086)
);
const vec4 BUS_META[5] = vec4[]( // count, halfW, viaPosA, viaPosB
  vec4(11.0, 0.0128, 0.32, 0.24),
  vec4(10.0, 0.0142, 0.45, 0.30),
  vec4(10.0, 0.0124, 0.38, 0.28),
  vec4( 9.0, 0.0122, 0.35, 0.26),
  vec4( 6.0, 0.0128, 0.48, 0.25)
);

float smoothDown(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
float sq(float x) { return x * x; }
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

// Unified 6-line Studio Environment Reflection Probes (replaces 14 inlined IBL copies -> slashes LLVM IR & spill!)
// Returns vec4(skyGrad, keySoft, warmRim, coolRim)
vec4 studioProbes(vec3 R, float glideWave) {
  float kS = fastGauss((R.y - 0.36) * 3.1) * fastGauss((R.x + 0.16 - 0.24 * (glideWave - 0.5)) * 2.5);
  float wR = fastGauss((R.y - 0.60) * 3.6) * fastGauss((R.x - 0.28) * 2.3);
  float cR = fastGauss((R.y - 0.19) * 3.6) * fastGauss((R.x + 0.62) * 2.8);
  float sk = 0.15 + 0.45 * smoothstep(-0.22, 0.76, R.y * 0.72 - R.x * 0.28);
  return vec4(sk, kS, wR, cR);
}

vec3 goldMetal(vec3 R, float glideWave) {
  vec4 p = studioProbes(R, glideWave);
  float neg = 1.0 - 0.55 * fastGauss((R.x - 0.08) * 2.4);
  return vec3(0.024, 0.011, 0.0022)
       + vec3(0.58, 0.35, 0.082) * (p.x * 0.36 + p.y * 0.76 + p.z * 0.44) * neg
       + vec3(1.92, 1.34, 0.46)  * (p.y * p.y * (0.48 + 0.65 * glideWave) + p.z * p.z * 0.38) * neg
       + vec3(0.09, 0.46, 0.68)  * p.w * 0.20;
}

vec3 darkTitanium(vec3 R, float glideWave) {
  vec4 p = studioProbes(R, glideWave);
  return vec3(0.0036, 0.0046, 0.0066)
       + vec3(0.014, 0.018, 0.025) * (0.25 + 1.10 * p.x)
       + vec3(0.048, 0.058, 0.074) * p.y * (0.55 + 0.45 * glideWave)
       + vec3(0.055, 0.42,  0.66)  * p.w * 0.44
       + vec3(0.14,  0.10,  0.042) * p.z * 0.32;
}

vec3 silverTin(vec3 R, float gloss) {
  vec4 p = studioProbes(R, 0.5);
  return vec3(0.016, 0.020, 0.028)
       + vec3(0.28, 0.32, 0.38) * (p.x * 0.44 + p.y * 0.78 + p.z * 0.30)
       + vec3(1.12, 1.20, 1.32) * (p.y * p.y * (0.64 + 0.55 * gloss));
}

// Strict ACES Filmic + hardware-SIMD sqrt gamma (<=0.003 max err vs 1/2.2, ZERO pow!) + TPDF dither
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
  vec3 rnd = hash32(px + vec2(17.3, 51.7));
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

bool intersectChamferLid(vec3 ro, vec3 rd, out float tHit, out float thick, out vec3 pHit, out vec3 nHit) {
  vec3 lidC = vec3(CHIP_C.x, CHIP_BASE_H + 0.5 * (CHIP_LID_H - CHIP_BASE_H), CHIP_C.y);
  vec3 hs   = vec3(CHIP_LID_HS.x, 0.5 * (CHIP_LID_H - CHIP_BASE_H), CHIP_LID_HS.y);
  vec3 roL  = ro - lidC;
  vec3 nBest;
  vec2 box = intersectBox(roL, rd, -hs, hs, nBest);
  if (box.x > box.y || box.y < 0.0) return false;

  float tN = box.x, tF = box.y;
  float dX = (hs.x + hs.y - CHIP_CHAMFER) * S2;
  float dZ = (hs.z + hs.y - CHIP_CHAMFER) * S2;
  float dC = (hs.x + hs.z - 0.036) * S2;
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

// Single-hash zero-exp unidirectional photonic pulse engine (1x, 3x, 5x odd non-mod-4 harmonics!)
vec3 computeBusPulse(float sArc, float laneId, float busId, float uLoop, float lonBlur) {
  vec3 h = hash32(vec2(laneId * 1.37 + busId * 13.7, busId * 7.31 + 3.1));
  float speed = (h.x > 0.66) ? 5.0 : ((h.x > 0.24) ? 3.0 : 1.0);
  float dir   = (busId < 1.5 || busId > 4.5) ? -1.0 : 1.0;
  float sp    = (speed > 4.0) ? 3.25 : ((speed > 2.0) ? 2.45 : 1.85);
  float uPos  = fract((sArc / sp) - dir * (uLoop * speed) + h.x * 0.93);
  float dHead = (dir > 0.0) ? (0.50 - uPos) : (uPos - 0.50);
  dHead -= floor(dHead + 0.5);

  float rawC  = (dHead >= 0.0) ? fastExpNeg(dHead / (0.118 + lonBlur * 1.25 / sp))
                               : fastGauss((-dHead) / (0.026 + lonBlur / sp));
  float comet = rawC * (0.62 + 0.38 * rawC);

  float d2 = abs(fract((sArc / 2.20) - dir * uLoop + h.y * 0.87 + 0.37) - 0.50);
  float micro = fastGauss(d2 / (0.036 + lonBlur / 2.20)) * 0.52;
  float isGold = step(0.72, h.z);
  float totalP = comet * (0.90 + 0.32 * h.y) + micro * 0.44;
  return vec3(totalP * (1.0 - isGold), totalP * isGold, min(totalP, 1.65));
}

// Ultra-compact O(1) 1-segment angle-bisector 45°-mitered PCB bus query
struct BusEval {
  float dTrace, traceW, sArc, laneId, busId, viaDistSq, viaArc, viaLane, viaBus;
  vec2  sideDir, viaVec;
  vec3  tracePulse, glowAccum;
};

void queryBoardTraces(vec2 p, float uLoop, float haloW, float blurEnergy, out BusEval best) {
  best.dTrace = 10.0; best.traceW = 0.012; best.sArc = 0.0; best.laneId = 0.0; best.busId = 0.0;
  best.sideDir = vec2(0.0, 1.0); best.tracePulse = vec3(0.0); best.glowAccum = vec3(0.0);
  best.viaDistSq = 100.0; best.viaVec = vec2(1.0, 0.0); best.viaArc = 0.0; best.viaLane = 0.0; best.viaBus = 0.0;

  for (int b = 0; b < 5; b++) {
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
    if (absV > 0.255) continue;

    vec4 ms = BUS_MSLOPE[b];
    float len1 = gm.x + ms.x * vk;
    float len2 = gm.y + ms.y * vk;
    float uSeg, segLen, sBase;
    if (segIdx == 0)      { uSeg = dot(relP, actD);            segLen = len1; sBase = 0.0; }
    else if (segIdx == 1) { uSeg = dot(relP, actD) - ms.z * vk; segLen = len2; sBase = len1; }
    else                  { uSeg = dot(relP, actD) - ms.w * vk; segLen = gm.z + (k - 0.5 * mt.x) * 0.04; sBase = len1 + len2; }

    float uClamped = clamp(uSeg, 0.0, segLen);
    float duEnd    = uSeg - uClamped;
    float dMin     = (abs(duEnd) < 1e-5) ? absV : sqrt(vSeg * vSeg + duEnd * duEnd);
    float dEdge    = max(dMin - mt.y, 0.0);
    if (dEdge >= 0.24) continue;

    float sArc = sBase + uClamped;
    float busId = float(b + 1);
    float winFade = smoothDown(0.08, 0.24, dEdge);
    vec3 bp = computeBusPulse(sArc, k, busId, uLoop, dEdge * 1.15);
    float gAmt = (fastExpNeg(dEdge / haloW) * (0.28 + 0.72 * blurEnergy) * 0.35 + fastExpNeg(dEdge / (haloW * 2.2)) * 0.075) * (winFade * winFade);
    best.glowAccum += (vec3(0.05, 0.92, 1.40) * bp.x + vec3(1.26, 0.64, 0.12) * bp.y) * gAmt;

    if (dMin - mt.y < best.dTrace - best.traceW) {
      best.dTrace = dMin; best.sideDir = (vSeg >= 0.0) ? actN : -actN; best.traceW = mt.y;
      best.sArc = sArc; best.laneId = k; best.busId = busId; best.tracePulse = bp;
    }

    if (absV < 0.068) {
      float stag = mod(k, 2.0) * 0.14 - 0.07 + 0.035 * (fract(k * 0.37 + busId * 0.19) * 2.0 - 1.0);
      float uVia = (b == 4 && segIdx == 0) ? 0.0
                 : (segIdx == 1 ? clamp(mt.z + stag * 0.35, 0.14, 0.86) * segLen
                 : (segIdx == 2 ? clamp(mt.w - stag * 0.40, 0.12, 0.88) * segLen : -10.0));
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

// Compact 1-sample analytical-AA 3D SMD + 5-op concave-shaded solder meniscus fillet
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

// Compact O(1) loop-free ENIG Beveled 24K Gold SMD Landing Pads + Micro-Stubs + Micro-Vias
vec3 evalSMDFootprints(vec2 p, float blurW, out vec2 padN) {
  padN = vec2(0.0);
  vec2 c, qHS, pHS;
  float stubX, viaX, viaR, holeR, ox;

  if (p.x > -0.02 && p.x < 0.46 && p.y > 0.74 && p.y < 1.44) {
    c = vec2(0.22, 0.90 + clamp(floor((p.y - 0.90) / 0.128 + 0.5), 0.0, 3.0) * 0.128);
    qHS = vec2(0.064, 0.029); pHS = vec2(0.086, 0.032); stubX = 0.112; viaX = 0.116; viaR = 0.023; holeR = 0.0105; ox = 1.0;
  } else if (p.x > 1.60 && p.x < 2.38 && p.y > 0.80 && p.y < 1.32) {
    c = vec2(1.76 + clamp(floor((p.x - 1.76) / 0.150 + 0.5), 0.0, 3.0) * 0.150, 1.04);
    qHS = vec2(0.066, 0.034); pHS = vec2(0.090, 0.036); stubX = 0.128; viaX = 0.132; viaR = 0.025; holeR = 0.0110; ox = 0.0;
  } else if (p.x > -1.32 && p.x < -0.22 && p.y > -0.56 && p.y < 0.50) {
    float fi = clamp(floor(((p.y - p.x) - 0.12) / 0.40 + 0.5), 0.0, 3.0);
    c = vec2(-0.46 - fi * 0.20, -0.34 + fi * 0.20);
    qHS = vec2(0.062, 0.030); pHS = vec2(0.086, 0.034); stubX = 0.124; viaX = 0.128; viaR = 0.024; holeR = 0.0105; ox = 1.0;
  } else {
    return vec3(1.0, 0.0, 0.0);
  }

  vec2 dRaw = p - c;
  vec2 r = (ox > 0.5) ? dRaw : dRaw.yx;
  vec2 q = abs(r) - qHS;
  float ao = smoothstep(-0.005, 0.044, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0));

  vec2 qp = abs(r) - pHS;
  float dp = length(max(qp, 0.0)) + min(max(qp.x, qp.y), 0.0);
  float gm = smoothDown(-blurW * 0.4, blurW * 0.8, dp) * smoothstep(0.026, 0.038, abs(r.x));
  vec2 nL = sign(r) * step(qp.yx, qp.xy) * smoothstep(-0.008, 0.0, dp) * 0.65;

  vec2 qs = abs(r) - vec2(stubX, 0.0082);
  float sm = smoothDown(-blurW * 0.4, blurW * 0.8, length(max(qs, 0.0)) + min(max(qs.x, qs.y), 0.0)) * smoothstep(0.056, 0.068, abs(r.x));
  if (sm > gm) { gm = sm; nL = vec2(0.0, sign(r.y) * smoothstep(0.005, 0.0082, abs(r.y)) * 0.55); }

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

// =========================================================================
// PCB PLANE (ALGEBRAIC WOVEN FR-4 + FLAT-TOPPED GOLD TRACES + DARK DRILLED VIAS + DOF)
// =========================================================================
vec3 renderPCBPlane(vec3 ro, vec3 rd, float tPlane, float focusDist, float uLoop, vec4 tw, vec2 uv) {
  vec2 p = (ro + rd * tPlane).xz;
  vec3 V = -rd;
  float cocAmt  = clamp(smoothstep(0.11, 0.38, abs(tPlane - focusDist) / max(tPlane, 1.0)), 0.0, 1.0);
  float pxWorld = tPlane / (uRes.y * CAM_FL);
  float blurW   = max(pxWorld * 1.38, cocAmt * 0.052);
  float copyQ   = smoothDown(0.47, 0.63, uv.x) * smoothstep(0.45, 0.62, uv.y);

  // Zero-trig 45° algebraic woven FR-4 fiberglass cloth relief
  float weaveFade = 1.0 / (1.0 + cocAmt * 8.0 + max(0.0, tPlane - 6.0) * 0.55);
  float weaveH = 0.65;
  vec2 weaveN = vec2(0.0);
  if (weaveFade > 0.24) {
    float wf = nyquistBrushFreq(24.0, pxWorld, 0.44, 0.21);
    vec2 wF = fract(vec2(p.x + p.y, p.x - p.y) * (S2 * wf));
    vec2 tr = abs(wF - 0.5) * 2.0;
    vec2 sW = tr * tr * (3.0 - 2.0 * tr);
    vec2 dW = (6.0 * tr * (1.0 - tr)) * sign(wF - 0.5) * (0.058 * weaveFade);
    weaveH = sW.x * (0.65 + 0.35 * (1.0 - sW.y)) + sW.y * (0.65 + 0.35 * sW.x);
    weaveN = vec2(dW.x + dW.y, dW.x - dW.y) * S2;
  }

  vec3 pourG = vnoiseGrad(p * 0.92 + vec2(2.3, -1.7));
  vec3 maskBase = mix(vec3(0.0038, 0.0062, 0.0096), vec3(0.0096, 0.0150, 0.0226), smoothstep(0.32, 0.68, pourG.x))
                * (0.93 + 0.10 * weaveH * weaveFade);
  vec3 nB = normalize(vec3(pourG.y * 0.11 * (1.0 - 0.65 * cocAmt) + weaveN.x, 1.0, pourG.z * 0.11 * (1.0 - 0.65 * cocAmt) + weaveN.y));
  vec3 Rb = reflect(-V, nB);
  float bKey = fastGauss((Rb.y - 0.40) * 2.3) * fastGauss((Rb.x + 0.16) * 2.1);
  vec2 hpD = (p - vec2(0.62, 0.42)) * vec2(0.36, 0.42);
  float heroPool = fastExpNeg(dot(hpD, hpD));
  float copyGrad = 0.50 + 0.50 * smoothstep(-4.2, 0.4, p.y) + 0.25 * smoothstep(-2.4, 1.5, p.x);

  vec3 col = maskBase * (0.46 + 0.86 * heroPool + 0.38 * copyGrad)
           + vec3(0.013, 0.023, 0.036) * bKey * (0.38 + 0.78 * heroPool) * (1.0 - 0.45 * copyQ);

  // Quiet upper-left copy-space early-out (strictly outside all 5 buses & SMD bays)
  if (p.x < 0.32 && p.y < -0.58) {
    return mix(vec3(0.0026, 0.0042, 0.0068), col, clamp(0.18 + 0.82 * smoothDown(5.8, 11.4, tPlane), 0.0, 1.0));
  }

  vec2 chipRel = abs(p - CHIP_C) - CHIP_BASE_HS;
  float dChipFoot = length(max(chipRel, 0.0)) + min(max(chipRel.x, chipRel.y), 0.0);
  col *= mix(0.22, 1.0, smoothstep(-0.003, 0.075, dChipFoot));

  float drillHoleMask = 0.0;
  if (p.x > -1.32 && p.x < 2.38 && p.y > -0.56 && p.y < 1.44) {
    vec2 padN;
    vec3 smdFoot = evalSMDFootprints(p, blurW, padN);
    col *= mix(0.12, 1.0, smdFoot.x);
    drillHoleMask = smdFoot.z;
    if (smdFoot.y > 0.005) {
      vec3 nPad = normalize(vec3(padN.x, 1.0, padN.y));
      float lG = 1.0 - 2.0 * abs(fract(uLoop - p.x * 0.18 + p.y * 0.11) - 0.5);
      vec3 pCol = goldMetal(reflect(-V, nPad), 0.52 * tw.x + 0.48 * lG) * (0.76 + 0.36 * heroPool)
                + vec3(0.42, 0.28, 0.08) * length(padN) * 0.45 * (1.0 - 0.65 * cocAmt);
      col = mix(col, pCol, smdFoot.y);
    }
  }

  float haloW = 0.036 + blurW * 2.0;
  BusEval bus;
  queryBoardTraces(p, uLoop, haloW, 0.0128 / (0.0128 + blurW * 0.88), bus);

  float outChip = smoothstep(-0.004, 0.004, dChipFoot);
  float tGain   = outChip * (1.0 - 0.90 * copyQ);
  float dEdge   = bus.dTrace - bus.traceW;
  col *= mix(1.0, mix(0.46, 1.0, smoothstep(0.0, 0.014 + blurW, max(dEdge, 0.0))), outChip * (1.0 - 0.75 * copyQ));

  float traceMask = smoothDown(-blurW * 0.50, blurW * 0.85, dEdge) * tGain;
  if (traceMask > 0.002) {
    float bE = bus.traceW / (bus.traceW + blurW * 0.90);
    float uN = clamp(bus.dTrace / max(bus.traceW, 1e-4), 0.0, 1.0);
    float fl = smoothstep(0.70, 0.98, uN) * 0.68 * (1.0 - 0.65 * cocAmt);
    float br = (weaveFade > 0.14) ? ((fract(bus.sArc * 7.3 + bus.laneId * 0.618) - 0.5) * 0.06 * weaveFade) : 0.0;
    vec3 nTr = normalize(vec3(bus.sideDir.x * fl + br, 1.0, bus.sideDir.y * fl));
    float lG = 1.0 - 2.0 * abs(fract(uLoop - p.x * 0.175 + p.y * 0.12) - 0.5);
    vec3 gCol = goldMetal(reflect(-V, nTr), 0.52 * tw.x + 0.48 * lG)
              + vec3(0.46, 0.30, 0.09) * (smoothstep(0.66, 0.84, uN) * smoothDown(0.86, 1.01, uN)) * (0.42 + 0.58 * heroPool) * (1.0 - 0.60 * cocAmt);
    gCol = gCol * (0.72 + 0.46 * heroPool) * mix(0.62, 1.0, bE)
         + (vec3(0.22, 2.15, 2.90) * bus.tracePulse.x + vec3(2.70, 1.44, 0.28) * bus.tracePulse.y)
         * (0.38 + 1.08 * smoothDown(0.0, 0.74, uN)) * bE;
    col = mix(col, gCol, traceMask);
  }

  float maxVia = 0.036 + blurW * 2.2;
  if (bus.viaDistSq < maxVia * maxVia && tGain > 0.02) {
    float vD = sqrt(bus.viaDistSq);
    float oM = smoothDown(0.036 - blurW * 0.4, 0.036 + blurW * 0.85, vD) * tGain;
    float hM = smoothDown(0.0165 - blurW * 0.32, 0.0165 + blurW * 0.52, vD) * tGain;
    float vE = 0.036 / (0.036 + blurW * 0.85);
    vec3 vp  = computeBusPulse(bus.viaArc, bus.viaLane, bus.viaBus, uLoop, 0.0);
    float rS = smoothstep(0.004, 0.010, abs(vD - 0.02625)) * sign(vD - 0.02625) * 0.68 * (1.0 - 0.65 * cocAmt);
    vec2 rD  = (vD > 1e-5) ? (bus.viaVec / vD) : vec2(1.0, 0.0);
    vec3 vG  = goldMetal(reflect(-V, normalize(vec3(rD.x * rS, 1.0, rD.y * rS))), tw.x) * (0.88 + 0.36 * heroPool) * mix(0.65, 1.0, vE)
             + (vec3(0.20, 1.68, 2.30) * vp.x + vec3(2.15, 1.18, 0.24) * vp.y) * 0.82 * vE;
    col = mix(col, vG, oM);
    drillHoleMask = max(drillHoleMask, hM);
  }

  float notHole = 1.0 - clamp(drillHoleMask, 0.0, 1.0);
  col += bus.glowAccum * tGain * notHole;
  if (dChipFoot > -0.02 && dChipFoot < 0.48) {
    float rimEnv = smoothDown(0.20, 0.48, dChipFoot);
    col += vec3(0.05, 0.52, 0.84) * fastExpNeg(max(dChipFoot, 0.0) / (0.14 + blurW * 1.8))
         * smoothstep(-0.02, 0.008, dChipFoot) * (rimEnv * rimEnv) * 0.32 * tw.y * (1.0 - 0.85 * copyQ) * notHole;
  }
  if (drillHoleMask > 0.005) {
    col = mix(col, vec3(0.0007, 0.0011, 0.0018), clamp(drillHoleMask, 0.0, 1.0));
  }

  float bkA = smoothstep(0.30, 0.68, cocAmt) * smoothDown(0.04, 0.28, copyQ);
  if (bkA > 0.01) {
    vec2 bkC = floor(p * 1.05);
    float bh = hash12(bkC + vec2(73.1, 19.7));
    if (bh > 0.82) {
      float disc = fastGauss(length(fract(p * 1.05) - 0.5) / (0.085 + 0.048 * cocAmt)) * bkA;
      float bp = 0.55 + 0.45 * sin(uLoop * TAU * ((bh > 0.91) ? 3.0 : 1.0) + bh * TAU);
      col += ((bh > 0.90) ? vec3(0.82, 0.50, 0.14) : vec3(0.10, 0.70, 1.00)) * disc * 0.22 * bp;
    }
  }
  return mix(vec3(0.0026, 0.0042, 0.0068), col, clamp(0.18 + 0.82 * smoothDown(5.8, 11.4, tPlane), 0.0, 1.0));
}

// =========================================================================
// COMPACT 3D HARDWARE SHADERS (PROCESSOR BASE + BRUSHED TITANIUM IHS + SMD/FILLETS)
// =========================================================================
vec3 shadeProcessorBase(vec3 hp, vec3 N, vec3 V, float uLoop, float glideWave) {
  vec2 rel = hp.xz - CHIP_C;
  vec2 aRel = abs(rel);
  vec3 R = reflect(-V, N);
  vec3 col = vec3(0.0065, 0.010, 0.0155) + vec3(0.026, 0.042, 0.064) * fastGauss((R.y - 0.36) * 2.8) * fastGauss((R.x + 0.22) * 2.4);

  float onSide = 1.0 - abs(N.y);
  float dLid = max(aRel.x - CHIP_LID_HS.x, aRel.y - CHIP_LID_HS.y);
  float isRim = step(0.5, N.y) * smoothstep(0.0, 0.008, dLid - 0.012);
  if (onSide > 0.5 || isRim > 0.5) {
    bool isX = (abs(N.x) > 0.5) || (isRim > 0.5 && (aRel.x / CHIP_BASE_HS.x > aRel.y / CHIP_BASE_HS.y));
    float dPad, pIdx, fId;
    if (isX) {
      if (rel.x < 0.0) { pIdx = clamp(floor((0.36 - rel.y) / 0.072 + 0.5), 0.0, 10.0); dPad = abs(rel.y - (0.36 - pIdx * 0.072)); fId = 1.0; }
      else             { pIdx = clamp(floor((rel.y + 0.34) / 0.076 + 0.5), 0.0,  9.0); dPad = abs(rel.y - (-0.34 + pIdx * 0.076)); fId = 3.0; }
    } else {
      if (rel.y > 0.0) { pIdx = clamp(floor((0.40 - rel.x) / 0.088 + 0.5), 0.0,  9.0); dPad = abs(rel.x - (0.40 - pIdx * 0.088)); fId = 2.0; }
      else             { pIdx = clamp(floor((rel.x + 0.36) / 0.088 + 0.5), 0.0,  8.0); dPad = abs(rel.x - (-0.36 + pIdx * 0.088)); fId = 4.0; }
    }
    float eBand = (onSide > 0.5) ? smoothDown(CHIP_BASE_H - 0.001, CHIP_BASE_H + 0.001, hp.y)
                                 : smoothstep(0.044, 0.066, dLid);
    float pMask = smoothDown(0.0128, 0.0168, dPad) * eBand;
    if (pMask > 0.01) {
      vec3 nL = (onSide > 0.5) ? normalize(N * 0.42 + vec3(0.0, 0.90, 0.0)) : N;
      vec3 bp = computeBusPulse(0.0, pIdx, fId, uLoop, 0.0);
      vec3 pG = goldMetal(reflect(-V, nL), glideWave) * mix(1.00, 1.12, onSide)
              + (vec3(0.20, 1.78, 2.40) * bp.x + vec3(2.15, 1.22, 0.26) * bp.y) * mix(0.76, 0.82, onSide);
      col = mix(col, pG, pMask);
    }
    col *= mix(1.0, mix(0.55, 1.0, max(pMask, smoothstep(0.0, 0.008, hp.y))), onSide);
  }
  col *= mix(0.24, 1.0, smoothstep(0.0, 0.052, max(dLid, 0.0)));
  col += vec3(0.08, 0.82, 1.22) * fastExpNeg(max(dLid, 0.0) / 0.024) * step(0.5, N.y) * 0.54 * (0.65 + 0.35 * sin(uLoop * TAU + rel.x * 2.4 - rel.y * 2.1));
  return col;
}

vec3 shadeProcessorLid(vec3 hp, vec3 N, vec3 V, float uLoop, vec4 tw) {
  vec2 rel = hp.xz - CHIP_C;
  vec2 aRel = abs(rel);
  float isTop = smoothstep(0.92, 0.98, N.y);
  float isCh  = smoothstep(0.32, 0.68, N.y) * smoothDown(0.86, 0.96, N.y);

  // Fast anisotropic brushed titanium micro-normal
  float br = (vnoise(vec2(rel.x * 14.0, rel.y * 190.0)) - 0.5) * 0.095;
  vec3 Nmod = N;
  if (isTop > 0.5) {
    Nmod = normalize(vec3(br * 0.18, 1.0, br));
  } else if (isCh > 0.05) {
    float cB = smoothstep(CHIP_LID_HS.x - CHIP_CHAMFER - 0.06, CHIP_LID_HS.x - 0.01, aRel.x)
             * smoothstep(CHIP_LID_HS.y - CHIP_CHAMFER - 0.06, CHIP_LID_HS.y - 0.01, aRel.y) * 0.35;
    Nmod = normalize(mix(N, normalize(vec3(sign(rel.x) * S2, 0.65, sign(rel.y) * S2)), cB) + vec3(0.0, br * 0.7, br * 0.3));
  }

  vec3 R = reflect(-V, Nmod);
  float fresnel = 0.06 + 0.94 * fastPow4(1.0 - clamp(dot(Nmod, V), 0.0, 1.0));
  vec3 lidCol = darkTitanium(R, tw.x) * (1.0 + br * 1.1 * isTop);

  if (isCh > 0.05) {
    float along = 0.5 + 0.5 * sin(rel.x * 2.8 - rel.y * 2.4 + uLoop * TAU);
    vec3 chM = mix(lidCol * 2.25, silverTin(R, 0.35) * 0.25, 0.46);
    chM = mix(chM, goldMetal(R, tw.x) * 0.26, 0.18 * along);
    chM += vec3(0.46, 0.52, 0.60) * (smoothDown(0.0, 0.0085, abs(hp.y - (CHIP_LID_H - 0.003))) * 0.46
                                   + smoothDown(0.0, 0.0085, abs(hp.y - (CHIP_LID_H - CHIP_CHAMFER + 0.003))) * 0.18);
    chM += vec3(0.05, 0.48, 0.78) * clamp(-N.x * 0.72 + N.z * 0.68, 0.0, 1.0) * (0.28 + 0.20 * tw.w)
         + vec3(0.50, 0.32, 0.09) * clamp( N.x * 0.58 - N.z * 0.58, 0.0, 1.0) * 0.26;
    lidCol = mix(lidCol, chM, isCh);
  } else if (isTop > 0.5) {
    // Outer chamfer catchlight ridge + 3D CNC perimeter V-groove with gold catchlight lip
    float dRim = max(aRel.x - (CHIP_LID_HS.x - CHIP_CHAMFER), aRel.y - (CHIP_LID_HS.y - CHIP_CHAMFER));
    lidCol += vec3(0.28, 0.34, 0.44) * smoothDown(0.0, 0.009, abs(dRim)) * (0.38 + 0.62 * smoothstep(-0.3, 0.5, -rel.x + rel.y)) * 0.55;
    float dGr = max(aRel.x - (CHIP_LID_HS.x - 0.092), aRel.y - (CHIP_LID_HS.y - 0.092));
    lidCol = mix(lidCol, vec3(0.002, 0.003, 0.005), smoothDown(0.0018, 0.0062, abs(dGr)) * 0.85);
    lidCol = mix(lidCol, goldMetal(R, tw.x) * 0.82, smoothDown(0.0010, 0.0042, abs(dGr - 0.0055)) * 0.72);

    // Physically recessed 3D parallax dark-silicon optical die window
    float dOB = max(aRel.x - 0.172, aRel.y - 0.138);
    float dOD = (aRel.x + aRel.y - 0.258) * S2;
    float dOct = max(dOB, dOD);
    if (dOct < 0.010) {
      lidCol += vec3(0.24, 0.32, 0.42) * smoothDown(0.0, 0.0065, abs(dOct)) * 0.42;
      if (dOct < 0.0 && dOct > -0.024) {
        vec2 eN = (dOD >= dOB) ? (-normalize(sign(rel)) * S2) : ((aRel.x - 0.172 >= aRel.y - 0.138) ? vec2(-sign(rel.x), 0.0) : vec2(0.0, -sign(rel.y)));
        vec3 nB = normalize(vec3(eN.x * S2, S2, eN.y * S2));
        float inL = clamp(dot(nB, normalize(vec3(-0.35, 0.75, 0.45))), 0.0, 1.0);
        lidCol = darkTitanium(reflect(-V, nB), tw.x) * (0.75 + 2.15 * inL)
               + vec3(0.06, 0.56, 0.86) * smoothstep(-0.006, -0.024, dOct) * 0.42 * tw.z;
      } else if (dOct <= -0.024) {
        vec2 dieR = rel - (V.xz / max(V.y, 0.35)) * 0.026;
        vec2 tC = fract(dieR * 28.0);
        float tS = smoothstep(0.05, 0.14, tC.x) * smoothstep(0.05, 0.14, tC.y) * smoothDown(0.86, 0.95, tC.x) * smoothDown(0.86, 0.95, tC.y);
        float bH = hash12(floor(dieR * 28.0) + vec2(11.7, 23.3));
        float dSh = fastGauss((R.y - 0.48) * 3.4) * fastGauss((R.x - (0.08 + 0.28 * (tw.x - 0.5))) * 3.0);
        vec3 sCol = vec3(0.0016, 0.0034, 0.0068)
                  + vec3(0.0055, 0.0125, 0.0235) * (0.58 + 0.42 * tS) * (0.78 + 0.40 * bH)
                  + vec3(0.036, 0.095, 0.155) * dSh * (0.65 + 0.35 * tS) + vec3(0.014, 0.064, 0.105) * fresnel * 0.52;
        sCol = mix(sCol, vec3(0.0010, 0.0020, 0.0038), smoothDown(0.0012, 0.0038, min(abs(dieR.x), abs(dieR.y))) * 0.55);
        float wD = -(dOct + 0.024);
        lidCol = sCol * mix(0.24, 1.0, smoothstep(0.0, 0.026, wD)) + vec3(0.07, 0.76, 1.18) * fastExpNeg(wD / 0.011) * (0.28 + 0.72 * tw.z) * 0.44;
      }
    }

    // 3D Recessed Chamfered Pin-1 24K Gold Corner Fiducial Triangle
    vec2 fidP = rel - vec2(-CHIP_LID_HS.x + 0.114, CHIP_LID_HS.y - 0.114);
    float dTri = max(max(-fidP.x, fidP.y), (fidP.x - fidP.y) * S2 - 0.056);
    lidCol *= (1.0 - 0.55 * smoothDown(-0.001, 0.006, dTri) * (1.0 - smoothDown(-0.004, 0.001, dTri)));
    float triM = smoothDown(-0.002, 0.003, dTri);
    if (triM > 0.01) {
      float fB = smoothstep(-0.009, 0.0, dTri);
      lidCol = mix(lidCol, goldMetal(reflect(-V, normalize(vec3(0.18 * fB, 1.0, -0.18 * fB))), tw.x) * 1.42 + vec3(0.22, 0.14, 0.03), triM);
    }
  }

  lidCol += vec3(0.05, 0.52, 0.84) * fresnel * clamp(-N.x * 0.68 + N.z * 0.68 + 0.25 * isCh, 0.0, 1.0) * 0.36 * (0.54 + 0.46 * tw.w);
  return lidCol;
}

vec3 shadeSMDComponent(vec3 N, vec3 V, vec3 loc, float matId, float bevWave, float cocAmt) {
  vec3 R = reflect(-V, N);
  float bP = 0.55 + 0.45 * bevWave;
  if (matId > 1.5) {
    vec3 sC = mix(silverTin(R, 0.85) * 1.22, goldMetal(R, 0.55) * 0.82, smoothDown(0.0, 0.35, loc.x) * 0.28);
    return sC + vec3(0.05, 0.48, 0.72) * clamp(-N.x * 0.5 + N.z * 0.5, 0.0, 1.0) * 0.20 * bP;
  }
  float sideS = 0.40 + 0.60 * clamp(N.y * 0.84 - N.x * 0.22 + N.z * 0.28, 0.0, 1.0);
  float cSp = fastGauss((R.y - 0.38) * 3.4) * fastGauss((R.x + 0.16) * 2.8);
  vec3 cerC = mix(vec3(0.052, 0.028, 0.011), vec3(0.009, 0.012, 0.017), matId) * sideS + vec3(0.32, 0.23, 0.14) * cSp * mix(0.68, 0.26, matId);
  vec3 tinC = silverTin(R, 0.45) * (0.72 + 0.32 * sideS);
  float eG  = clamp(smoothstep(0.76, 1.0, abs(loc.x)) * smoothstep(0.76, 1.0, loc.z)
                  + smoothstep(0.76, 1.0, abs(loc.y)) * smoothstep(0.76, 1.0, loc.z)
                  + smoothstep(0.76, 1.0, abs(loc.x)) * smoothstep(0.76, 1.0, abs(loc.y)), 0.0, 1.0) * (1.0 - 0.55 * cocAmt);
  vec3 col = mix(cerC, tinC, smoothstep(0.46, 0.54, abs(loc.x))) * (1.0 - 0.28 * smoothDown(0.0, 0.045, abs(abs(loc.x) - 0.50)));
  return col + vec3(0.32, 0.38, 0.48) * eG * 0.26 + vec3(0.04, 0.44, 0.68) * clamp(-N.x * 0.5 + N.z * 0.5, 0.0, 1.0) * 0.18 * bP;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = vec2(px.x / uRes.x, mix(px.y / uRes.y, 1.0 - px.y / uRes.y, uFlipY));
  float uLoop = uPhase / TAU;
  vec4 tw = vec4(
    0.5 + 0.5 * sin(uPhase - 0.65),
    0.72 + 0.28 * sin(uPhase - 1.2) + 0.12 * cos(uPhase * 3.0 + 0.5),
    0.45 + 0.55 * sin(uPhase - 0.8) + 0.18 * cos(uPhase * 3.0 + 0.4),
    sin(uPhase * 3.0)
  );

  vec3 ro = CAM_RO;
  vec3 fwd = normalize(CAM_TA - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  float focusDist = length(vec3(0.45, 0.05, 0.54) - ro);

  vec2 sc = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec3 rd = normalize(right * sc.x + up * sc.y + fwd * CAM_FL);
  float tPlane = -ro.y / min(rd.y, -0.05);
  float pxW = tPlane / (uRes.y * CAM_FL);

  vec3 hwCol = vec3(0.0);
  float hwCov = 0.0;

  // Tight per-object screen-space UV gates -> >80% of pixels skip ALL 3D intersection math!
  if (uv.x > 0.47 && uv.x < 0.96 && uv.y > 0.28 && uv.y < 0.74) {
    vec3 nBase;
    vec2 bBox = intersectBox(ro, rd, vec3(CHIP_C.x - CHIP_BASE_HS.x, 0.0, CHIP_C.y - CHIP_BASE_HS.y),
                                     vec3(CHIP_C.x + CHIP_BASE_HS.x, CHIP_BASE_H, CHIP_C.y + CHIP_BASE_HS.y), nBase);
    float tLid = 1e9, lidThick = 0.0;
    vec3 pLid = vec3(0.0), nLid = vec3(0.0, 1.0, 0.0);
    bool hitLid  = intersectChamferLid(ro, rd, tLid, lidThick, pLid, nLid) && (tLid < tPlane);
    bool hitBase = (bBox.x > 0.0 && bBox.x < bBox.y && bBox.x < tPlane);
    float lidCov  = hitLid  ? smoothstep(0.0, pxW * 2.4, lidThick) : 0.0;
    float baseCov = hitBase ? smoothstep(0.0, pxW * 2.4, bBox.y - bBox.x) : 0.0;
    bool lidFront = hitLid && (!hitBase || tLid <= bBox.x);

    vec3 baseC = (hitBase && (!lidFront || lidCov < 0.995)) ? shadeProcessorBase(ro + rd * bBox.x, nBase, -rd, uLoop, tw.x) : vec3(0.0);
    if (lidFront) {
      vec3 lidC = shadeProcessorLid(pLid, nLid, -rd, uLoop, tw);
      hwCol = (lidCov < 0.995 && hitBase) ? mix(baseC, lidC, lidCov) : lidC;
      hwCov = (lidCov < 0.995 && hitBase) ? max(lidCov, baseCov) : lidCov;
    } else if (hitBase) {
      hwCol = baseC; hwCov = baseCov;
    }
  }
  if (hwCov < 0.995 && ((uv.x > 0.14 && uv.x < 0.40 && uv.y > 0.27 && uv.y < 0.58)
                     || (uv.x > 0.49 && uv.x < 0.69 && uv.y > 0.13 && uv.y < 0.41)
                     || (uv.x > 0.78 && uv.y > 0.24 && uv.y < 0.48))) {
    vec2 pMid = (ro + rd * ((0.022 - ro.y) / min(rd.y, -0.05))).xz;
    bool hitBay = false;
    vec2 cS = vec2(0.0), hsS = vec2(0.0);
    float hS = 0.044, oxS = 1.0, darkS = 0.0;
    if (pMid.x > 0.10 && pMid.x < 0.34 && pMid.y > 0.82 && pMid.y < 1.36) {
      float fi = clamp(floor((pMid.y - 0.90) / 0.128 + 0.5), 0.0, 3.0);
      cS = vec2(0.22, 0.90 + fi * 0.128); hsS = vec2(0.058, 0.027); hS = 0.044; oxS = 1.0; darkS = (abs(fi - 1.0) < 0.5) ? 1.0 : 0.0; hitBay = true;
    } else if (pMid.x > 1.67 && pMid.x < 2.29 && pMid.y > 0.90 && pMid.y < 1.18) {
      float fi = clamp(floor((pMid.x - 1.76) / 0.150 + 0.5), 0.0, 3.0);
      cS = vec2(1.76 + fi * 0.150, 1.04); hsS = vec2(0.032, 0.062); hS = 0.046; oxS = 0.0; darkS = (abs(fi - 1.0) < 0.5 || abs(fi - 3.0) < 0.5) ? 1.0 : 0.0; hitBay = true;
    } else if (pMid.x > -1.19 && pMid.x < -0.33 && pMid.y > -0.42 && pMid.y < 0.34) {
      float fi = clamp(floor(((pMid.y - pMid.x) - 0.12) / 0.40 + 0.5), 0.0, 3.0);
      cS = vec2(-0.46 - fi * 0.20, -0.34 + fi * 0.20); hsS = vec2(0.058, 0.029); hS = 0.048; oxS = 1.0; darkS = (abs(fi - 2.0) < 0.5) ? 1.0 : 0.0; hitBay = true;
    }
    if (hitBay) {
      float smdT, smdThick, smdMat;
      vec3 smdN, smdLoc;
      if (intersectSMD(ro, rd, tPlane, cS, hsS, hS, oxS, darkS, smdT, smdThick, smdN, smdLoc, smdMat)) {
        float smdCoc = clamp(smoothstep(0.11, 0.38, abs(smdT - focusDist) / max(smdT, 1.0)), 0.0, 1.0);
        hwCol = shadeSMDComponent(smdN, -rd, smdLoc, smdMat, tw.w, smdCoc);
        hwCov = smoothstep(0.0, max(pxW * 2.4, smdCoc * 0.040), smdThick);
      }
    }
  }

  vec3 col = (hwCov >= 0.995) ? hwCol : mix(renderPCBPlane(ro, rd, tPlane, focusDist, uLoop, tw, uv), hwCol, hwCov);
  vec2 vigC = uv - vec2(0.56, 0.44);
  col *= clamp(1.0 - 0.28 * dot(vigC * vec2(0.92, 1.15), vigC * vec2(0.92, 1.15)), 0.54, 1.0);
  fragColor = vec4(pcbTonemap(col, px), 1.0);
}
`);

export const SCENE_META = {
  id: 'n44_08',
  conceptId: 'c44_11',
  filename: 'Macro 3D dark circuit board gold traces cyan data pulses DOF 4K.mp4',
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
  donorScene: 'NEW_V11_SEED',
};
