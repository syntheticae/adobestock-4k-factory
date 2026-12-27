// Scene n30_08 (NonAI_030 — Concept c30_16, Native 16:9 3840x2160):
// Clean warm ivory ceramic kinetic architectural louvers daylight 4K
// Native 16:9 3840x2160 | 24fps | 240 frames (10.0s, SSIM == 1.000000) | Light Mode | highkey_corporate
// Archetype: arch_kinetic_architecture | Donor: scene_n24_05_midnight_bronze_kinetic_louvers_gold_4k.js
// Lighting Grammar: L7_HIGHKEY_SOFTBOX (overhead gallery studio softbox daylight pan + vertical falloff + cavity GI, ZERO gobo sunbeams)
//
// Clone-Mutate Anti-Similarity Matrix (6/6 Axes Mutated vs n24_05_midnight_bronze_kinetic_louvers_gold_4k.js):
//   1. silhouette_layout: Mirrored & redesigned from n24_05's left-anchored 2-tier transomed coffer bay to a
//      RIGHT-ANCHORED full-height continuous architectural kinetic louver aperture (x >= 43.2%) framed seamlessly
//      within monolithic warm-ivory plaster via a true recessed warm-stone vertical shadow-gap reveal at x ~ 43%
//      plus crisp narrow top soffit head-track and bottom plinth-track reveals (y = +-0.456, right bay ONLY!),
//      opening a spotless warm-ivory matte plaster gallery sanctuary on the LEFT (--copy-box 0.05,0.40,0.14,0.86).
//   2. commercial_subject: Contemporary high-key architectural warm-ivory ceramic gallery facade & daylight
//      corporate editorial backdrop (replacing dark penthouse anodized bronze/gold atrium).
//   3. palette_polarity: Dark midnight espresso-bronze + 24K molten gold -> High-key dominant warm alabaster /
//      bisque ivory ceramic (#EFE8DD..#E2D7C6) broad louver faces, gallery wall, & soffit fascia paired with
//      understated desaturated pale mineral celadon-stone side-return cheeks & cool stone-mist recessed cavities
//      (non-monochrome refined warm-vs-cool harmony, ymin >= 115, ymax <= 242, clip252 == 0%, zero baby-blue).
//   4. lighting_grammar: Stripped L6_ARCHITECTURAL_SUNBEAM (GLSL_SKYLIGHT / evalPureSunShaft) completely -> pure
//      L7_HIGHKEY_SOFTBOX overhead gallery softbox daylight (~68.8-deg constant-Z studio arc + vertical height
//      luminance falloff + warm ivory floor/inter-fin GI bounce + seamless 3-fin feathered occlusion).
//   5. micro_material: Monolithic slip-cast unglazed warm bisque ceramic broad faces (Oren-Nayar scatter + Nyquist
//      3-octave isotropic mineral tooth, dy/dx <= 1.15) transitioning via a C1-continuous rounded ceramic bullnose
//      into muted matte-satin mineral celadon-stone side cheeks (zero stepped seams, selective 4x edge AA).
//   6. motion_kinematics: Asymmetric 1x traveling parametric louver rotation wave (6 deg -> 78 deg -> 6 deg via
//      sin(idx * 0.62 - ph) + 0.25 * cos(idx * 1.10 - ph), zero T/2 repetition) coupled with sweeping overhead
//      studio softbox pan beating the high-key motion floor (dYAVG >= 10, dYMAX >= 50).

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n30_08',
  title: 'Clean warm ivory ceramic kinetic architectural louvers daylight 4K',
  filename: 'Clean warm ivory ceramic kinetic architectural louvers daylight 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  frames: FRAMES,
  aspect: '16:9',
  profile: 'pbr_loop',
  mode: 'light',
  loop: true,
  monochrome: false,
  genre: 'highkey_corporate',
  archetype: 'arch_kinetic_architecture',
  archetypeUsed: 'arch_kinetic_architecture',
  lightingGrammar: 'L7_HIGHKEY_SOFTBOX',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_MICRO_CRAFT],
  `
// 16:9 height-normalized coordinates: uv.x in [-0.88889, +0.88889], uv.y in [-0.50000, +0.50000] (+uv.y = top)
// Left alabaster plaster gallery sanctuary: uv.x in [-0.88889 .. -0.1280] (x in [0.000 .. 0.428])
// Copy-box [0.05, 0.40, 0.14, 0.86] -> uv.x in [-0.8000 .. -0.1778], uv.y in [-0.3600 .. +0.3600]
// Right recessed architectural louver aperture: uv.x >= -0.1280, |uv.y| < 0.4560

const float REVEAL_X0    = -0.1260; // Crisp rounded plaster right arris of left warm-ivory gallery wall (x = 42.91%)
const float BAY_X0       = -0.1140; // End of true recessed warm-stone vertical shadow-gap kerf (~26px, x = 43.59%)

// Subtle Top Soffit Head-Track & Bottom Plinth-Track Reveals (strictly inside right louver bay uv.x >= REVEAL_X0!)
const float SOFFIT_Y     =  0.4560; // Monolithic warm-ivory architectural header soffit & base plinth fascia edge (4.4%)
const float TRACK_GAP    =  0.0115; // ~24.8px recessed warm-stone pivot shadow-track channel matching vertical reveal width!
const float BLADE_Y_MAX  =  SOFFIT_Y - TRACK_GAP; // 0.4445 -> tall continuous vertical ceramic louver fins seat into track!

// Continuous 10-Fin Vertical Ceramic Kinetic Louver Array (ZERO horizontal transom bar!)
const float BAY_ORIG_X   = -0.1060; // Fin centers: cX = -0.055, +0.047, ..., +0.863 (10 tall ceramic louver fins)
const float BLADE_PITCH  =  0.1020; // ~220.3px architectural louver pitch at 4K
const float BLADE_HALF_W =  0.0480; // ~207.4px chord -> closed 6 deg projHW=0.0487 (~10px seam); open 78 deg=0.0190 (~63% open!)
const float BLADE_HALF_T =  0.0092; // ~39.7px full ceramic slab thickness -> sculpted C1 rounded ceramic bullnose edge
const float MAX_FIN_IDX  =  9.5;    // 10 uninterrupted vertical ceramic fins (idx = 0..9)
const float CAVITY_Z     = -0.0860; // Deep softly tinted stone-mist recessed architectural backing wall

// Fast polynomial power helpers (zero pow() hotspots on CPU SwiftShader)
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float schlick5(float omV) { float x2 = omV * omV; return x2 * x2 * omV; }

float finCenterX(float idx) {
  return BAY_ORIG_X + (idx + 0.5) * BLADE_PITCH;
}

// Single-lookup 2D value noise with exact analytic C1 derivatives (zero chatter, fast SwiftShader ALU)
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
  vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
  return vec3(val - 0.5, grad);
}

// Nyquist-clamped 3-octave fine isotropic unglazed ceramic / limestone mineral tooth (dy/dx ~ 1.0, hf4k > hf1080 > hf540)
vec3 fineCeramicTooth(vec2 wp, float pxStep, float foreshortenCos) {
  float f1x = nyquistBrushFreq(290.0,  pxStep, foreshortenCos, 0.16);
  float f2x = nyquistBrushFreq(620.0,  pxStep, foreshortenCos, 0.25);
  float f3x = nyquistBrushFreq(1160.0, pxStep, foreshortenCos, 0.31);
  float f3y = nyquistBrushFreq(1160.0, pxStep, 1.0,            0.31);

  vec3 m1 = vnoiseD(vec2(wp.x * f1x, wp.y * 290.0));
  vec3 m2 = vnoiseD(vec2(wp.x * f2x + 17.3, wp.y * 620.0 + 9.1));
  vec3 m3 = vnoiseD(vec2(wp.x * f3x + 41.7, wp.y * f3y   + 23.4));

  float w3 = clamp((min(f3x, f3y) - 360.0) / 720.0, 0.16, 1.0);
  float val = m1.x * 0.20 + m2.x * 0.44 + m3.x * (0.36 * w3);
  vec2 grad = vec2(
    m1.y * 0.15 + m2.y * 0.44 + m3.y * (0.41 * w3),
    m1.z * 0.15 + m2.z * 0.44 + m3.z * (0.41 * w3)
  );
  return vec3(val, grad);
}

// Asymmetric 1x Traveling Parametric Louver Rotation Wave (6.0 deg closed -> 78.0 deg wide open, exact SSIM == 1.0!)
// Continuous float input idx also enables C-infinity smooth open-wave evaluation across backing cavities (zero seams!)
float finAngle(float idx) {
  float ph   = uPhase - 1.35;
  float wRaw = sin(idx * 0.62 - ph) + 0.25 * cos(idx * 1.10 - ph);
  float w01  = clamp(0.5 + 0.42 * wRaw, 0.0, 1.0);
  float wShp = mix(w01, w01 * w01 * (3.0 - 2.0 * w01), 0.22);
  return mix(0.105, 1.361, wShp);
}

// Exact Closed-Form O(1) 2D Ray-OBB Horizontal Cross-Section Intersection for Single Vertical Ceramic Fin
bool intersectCeramicFin(float x, float idx, float theta,
                         out float hitZ, out float lxHit, out float lzHit,
                         out float isSideReturn, out float edgeDistX, out float ridgeDistX) {
  if (idx < 0.0 || idx > MAX_FIN_IDX) return false;
  float cX = finCenterX(idx);
  float dx = x - cX;

  float ct = cos(theta);
  float st = sin(theta);

  float projHW = BLADE_HALF_W * ct + BLADE_HALF_T * abs(st);
  edgeDistX = projHW - abs(dx);
  if (edgeDistX < 0.0) return false;

  float zMin = -1e5;
  float zMax =  1e5;
  float nMaxType = 0.0;

  float invCt = 1.0 / max(ct, 1e-4);
  float zA = (-dx * st - BLADE_HALF_T) * invCt;
  float zB = (-dx * st + BLADE_HALF_T) * invCt;
  zMin = max(zMin, min(zA, zB));
  zMax = min(zMax, max(zA, zB));

  float absSt = abs(st);
  if (absSt > 1e-4) {
    float zC = (dx * ct - BLADE_HALF_W) / st;
    float zD = (dx * ct + BLADE_HALF_W) / st;
    float sLo = min(zC, zD);
    float sHi = max(zC, zD);
    if (sHi < zMax) {
      zMax = sHi;
      nMaxType = 1.0;
    }
    zMin = max(zMin, sLo);
  } else {
    if (abs(dx) > BLADE_HALF_W) return false;
  }

  if (zMin > zMax) return false;

  float ridgeX = -BLADE_HALF_W * ct + BLADE_HALF_T * st;
  ridgeDistX   = dx - ridgeX;

  hitZ         = zMax;
  lxHit        = dx * ct - hitZ * st;
  lzHit        = dx * st + hitZ * ct;
  isSideReturn = (nMaxType > 0.5) ? 1.0 : 0.0;
  return true;
}

// Seamless O(1) 3-Fin Neighborhood Ray-OBB Query (checks idx0 and closest neighbor -> guaranteed zero cell clipping!)
bool queryFinNeighborhood(float x, out float hitIdx, out float hitTheta, out float hitZ,
                          out float lxHit, out float lzHit, out float isSideReturn,
                          out float edgeDistX, out float ridgeDistX) {
  float idx0 = floor((x - BAY_ORIG_X) / BLADE_PITCH);
  float cX0  = finCenterX(idx0);
  float idx1 = (x >= cX0) ? (idx0 + 1.0) : (idx0 - 1.0);

  bool  hBest = false;
  float bIdx = idx0, bTh = 0.0, bZ = -1e4, bLx = 0.0, bLz = 0.0, bS = 0.0, bE = 1.0, bR = 1.0;

  if (idx0 >= 0.0 && idx0 <= MAX_FIN_IDX) {
    float th0 = finAngle(idx0);
    float z0, lx0, lz0, s0, e0, r0;
    if (intersectCeramicFin(x, idx0, th0, z0, lx0, lz0, s0, e0, r0)) {
      hBest = true; bIdx = idx0; bTh = th0; bZ = z0; bLx = lx0; bLz = lz0; bS = s0; bE = e0; bR = r0;
    }
  }
  if (idx1 >= 0.0 && idx1 <= MAX_FIN_IDX) {
    float th1 = finAngle(idx1);
    float z1, lx1, lz1, s1, e1, r1;
    if (intersectCeramicFin(x, idx1, th1, z1, lx1, lz1, s1, e1, r1) && (!hBest || z1 > bZ)) {
      hBest = true; bIdx = idx1; bTh = th1; bZ = z1; bLx = lx1; bLz = lz1; bS = s1; bE = e1; bR = r1;
    }
  }

  hitIdx = bIdx; hitTheta = bTh; hitZ = hBest ? bZ : CAVITY_Z;
  lxHit = bLx; lzHit = bLz; isSideReturn = bS; edgeDistX = bE; ridgeDistX = bR;
  return hBest;
}

// Seamless Symmetric 3-Fin Softbox Inter-Fin & Cavity Occlusion (k in [-1..+1] -> ZERO cell-boundary or sign-flip seam!)
// Overhead gallery softbox penumbra softens gently downward along uv.y for believable 3D architectural daylight depth!
float softboxFinOcclusion(float xHit, float yHit, float zHit, float skipIdx, vec3 Lkey) {
  float vis = 1.0;
  vec2 rd = normalize(vec2(Lkey.x, Lkey.z));
  if (rd.y < 0.12) return 1.0;

  float baseIdx   = floor((xHit - BAY_ORIG_X) / BLADE_PITCH);
  float vertSoft  = 1.0 + 0.35 * smoothstep(0.45, -0.45, yHit);

  for (int k = -1; k <= 1; k++) {
    float nIdx = baseIdx + float(k);
    if (nIdx < 0.0 || nIdx > MAX_FIN_IDX || abs(nIdx - skipIdx) < 0.1) continue;
    float cX = finCenterX(nIdx);
    if (abs(xHit - cX) > BLADE_PITCH * 1.35) continue;

    float th = finAngle(nIdx);
    float ct = cos(th), st = sin(th);

    vec2 ro  = vec2(xHit - cX, zHit);
    vec2 roL = vec2(ro.x * ct - ro.y * st, ro.x * st + ro.y * ct);
    vec2 rdL = vec2(rd.x * ct - rd.y * st, rd.x * st + rd.y * ct);

    vec2 invR = 1.0 / (abs(rdL) + vec2(1e-5)) * sign(rdL + vec2(1e-7));
    vec2 t1   = (-vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 t2   = ( vec2(BLADE_HALF_W, BLADE_HALF_T) - roL) * invR;
    vec2 tLo  = min(t1, t2);
    vec2 tHi  = max(t1, t2);
    float tEnter = max(tLo.x, tLo.y);
    float tExit  = min(tHi.x, tHi.y);

    if (tExit > 0.002 && tExit > tEnter) {
      float pen     = (0.012 + max(tEnter, 0.0) * 0.24) * vertSoft;
      float penDist = tExit - max(tEnter, 0.0);
      float occ     = smoothstep(0.0, pen, penDist);
      vis = min(vis, 1.0 - occ * 0.72);
    }
  }
  return vis;
}

// L7_HIGHKEY_SOFTBOX: Overhead Gallery Studio Daylight Pool with True 3D Vertical Height Falloff (ZERO gobo bars!)
float studioSoftboxPool(vec2 uv) {
  float sPh = sin(uPhase);
  float cPh = cos(uPhase);

  // Broad sweeping overhead studio gallery softbox pool (smooth 1x loop, zero hard edges, zero window slats!)
  vec2 boxCenter = vec2(-0.02 + 0.56 * sPh, 0.34 + 0.12 * cPh);
  vec2 dBox      = (uv - boxCenter) * vec2(0.86, 1.15);
  float mainPool = exp(-dot(dBox, dBox) * 1.22);

  // Counter-balanced broad secondary architectural skylight fill preserving tight 4-frame parity
  vec2 fillCenter = vec2(-0.28 - 0.38 * sPh, 0.16 - 0.09 * cPh);
  vec2 dFill      = (uv - fillCenter) * vec2(0.80, 1.04);
  float fillPool  = exp(-dot(dFill, dFill) * 0.85);

  // Real 3D overhead studio ceiling-kiss falloff + gentle gallery floor warm bounce lift near bottom
  float inBayMask       = smoothstep(-0.22, -0.06, uv.x);
  float vertSlope       = mix(0.32, 0.44, inBayMask);
  float overheadFalloff = (1.0 - vertSlope * 0.68) + vertSlope * smoothstep(-0.46, 0.42, uv.y);
  float floorBounceLift = 0.052 * smoothstep(-0.12, -0.46, uv.y);
  return (0.50 + 0.60 * mainPool + 0.16 * fillPool) * (overheadFalloff + floorBounceLift);
}

// Broad Diffused Architectural Studio Softbox Environment Reflection (warm studio ceiling + soft cool-neutral fill)
vec3 studioSoftboxEnv(vec3 R, vec3 Lkey, float softVis) {
  float keyBox  = exp(-sq2((R.x - Lkey.x * 0.74) * 1.95) - sq2((R.y - Lkey.y * 0.72 - 0.14) * 2.15));
  float topDiff = 0.32 + 0.56 * smoothstep(-0.48, 0.58, R.y);
  float rimFill = exp(-sq2((R.x + Lkey.x * 0.56) * 2.20) - sq2((R.y + 0.18) * 2.10));

  vec3 ambSky   = vec3(0.35, 0.37, 0.39) * topDiff;
  vec3 warmBox  = vec3(1.14, 1.05, 0.92) * (keyBox * 0.84 + topDiff * 0.18) * (0.42 + 0.58 * softVis);
  vec3 coolFill = vec3(0.36, 0.40, 0.43) * rimFill * 0.30;
  return ambSky + warmBox + coolFill;
}

// Oren-Nayar Matte Bisque Ceramic & Understated Matte-Satin Glaze Shared PBR Evaluator
vec3 evalCeramicPBR(vec3 N, vec3 Nmacro, vec3 V, vec3 Lkey, vec3 Lfill,
                    vec3 albedo, float satinAmt, float softVis, float softPool, float contactAO) {
  float ndl = max(dot(N, Lkey), 0.0);
  float ndv = max(dot(N, V), 0.001);
  vec3  H   = normalize(Lkey + V);
  float ndh = max(dot(N, H), 0.0);
  float ndhM = max(dot(Nmacro, H), 0.0);

  // Oren-Nayar powdery matte diffuse scatter for authentic unglazed architectural ceramic
  const float sigma2 = 0.30;
  const float orenA  = 1.0 - 0.5 * (sigma2 / (sigma2 + 0.33));
  const float orenB  = 0.45 * (sigma2 / (sigma2 + 0.09));
  float orenKey  = ndl * (orenA + orenB * max(0.0, 1.0 - ndl * ndv) * 0.45);
  float wrapKey  = clamp((dot(N, Lkey) + 0.09) / 1.09, 0.0, 1.0);
  float diffKey  = mix(orenKey, wrapKey, 0.16);
  float wrapFill = clamp((dot(N, Lfill) + 0.42) / 1.42, 0.0, 1.0);

  // Warm gallery daylight key + subtle cool-neutral architectural fill + clean overhead ambient
  vec3 keyLight  = vec3(1.13, 1.04, 0.90) * diffKey * softPool * softVis;
  vec3 fillLight = vec3(0.24, 0.27, 0.30) * wrapFill * (0.48 + 0.52 * softVis);
  vec3 ambLight  = vec3(0.18, 0.188, 0.198) * (0.70 + 0.30 * N.y);

  // Subtle dielectric ceramic Fresnel + understated matte-satin glaze sheen (ZERO glossy plastic!)
  float fresnel  = 0.036 + 0.964 * schlick5(1.0 - ndv);
  vec3  envRefl  = studioSoftboxEnv(reflect(-V, N), Lkey, softVis);
  float glossP   = mix(sq8(ndh) * 0.055, sq8(ndhM) * sq4(ndhM) * 0.14 + sq8(ndh) * 0.10, satinAmt);
  vec3  specCol  = vec3(1.10, 1.05, 0.96) * glossP * softPool * softVis
                 + envRefl * fresnel * mix(0.10, 0.28, satinAmt);

  return (albedo * (ambLight + keyLight + fillLight) + specCol) * contactAO;
}

// Shade Monolithic Recessed Desaturated Stone-Mist Architectural Back-Wall Cavity (100% C-infinity smooth -> ZERO vertical seams!)
vec3 shadeStoneMistCavity(vec2 uv, vec3 tooth, float finOcc, float softPool, vec3 Lkey, vec3 Lfill, vec3 V) {
  // Continuous float blade-wave coordinate (NO floor() or fract() jumps anywhere across the open cavity!)
  float contIdx  = clamp((uv.x - BAY_ORIG_X) / BLADE_PITCH - 0.5, 0.0, 9.0);
  float openAmt  = smoothstep(0.16, 1.25, finAngle(contIdx));

  // Monolithic matte architectural mineral-stone recessed backing plaster (zero discontinuous cell steps!)
  float plasterMacro = 0.018 * sin(uv.x * 5.2 + uv.y * 2.1);
  vec3  Ncav = normalize(vec3(plasterMacro + tooth.y * 0.052, tooth.z * 0.048, 1.0));

  // Subtle desaturated cool mineral celadon-slate / architectural stone-mist recess (refined contrast vs warm ivory, ZERO baby-blue!)
  vec3 mistAlb = vec3(0.200, 0.258, 0.275) * (1.0 + tooth.x * 0.048);

  // Crisp architectural aperture perimeter AO (left warm-stone reveal + top soffit track + bottom plinth track)
  float dLeft    = max(uv.x - BAY_X0, 0.0);
  float dTopBot  = max(SOFFIT_Y - abs(uv.y), 0.0);
  float periAO   = (1.0 - exp(-dLeft * 55.0) * 0.13) * (1.0 - exp(-dTopBot * 45.0) * 0.15);

  float cavVis   = clamp(finOcc * (0.56 + 0.44 * openAmt), 0.44, 1.0);
  float cavAO    = (0.85 + 0.15 * openAmt) * periAO;

  vec3 col = evalCeramicPBR(Ncav, vec3(0.0, 0.0, 1.0), V, Lkey, Lfill, mistAlb, 0.06, cavVis, softPool * 0.90, cavAO);

  // Rich warm alabaster indirect bounce glow reflected off opposing rotated ivory ceramic blades + gallery floor bounce!
  float floorKiss  = 1.0 + 0.34 * smoothstep(-0.08, -0.44, uv.y);
  vec3  warmBounce = vec3(0.084, 0.075, 0.063) * (0.50 + 0.50 * openAmt) * (0.72 + 0.28 * softPool) * floorKiss * periAO;
  return col + warmBounce;
}

// Shade Monolithic Warm Alabaster/Bisque Ivory Ceramic Louver Fin with C1 Continuous Rounded Ceramic Bullnose!
// Broad face & front bullnose = dominant warm alabaster ivory (#EFE8DD..#E2D7C6); muted mineral celadon-stone strictly on side-return cheek!
vec3 shadeCeramicFin(vec2 uv, float idx, float theta, float lx, float lz,
                     float isSideReturn, vec3 tooth, float finOcc, float softPool,
                     vec3 Lkey, vec3 Lfill, vec3 V) {
  float ct = cos(theta);
  float st = sin(theta);

  vec2 nFront = vec2( st,  ct);
  vec2 nSide  = vec2(-ct,  st);
  vec2 nCham  = normalize(nFront + nSide); // Exact shared C1 ridge tangent normal!

  float bladeVar = 0.97 + 0.06 * hash12(vec2(idx * 9.7 + 2.3, 5.1));
  // Subtle artisanal kiln mineral warmth & vertical studio gallery illumination progression along blade height
  float kilnVert = 1.0 + 0.018 * sin(uv.y * 2.6 + idx * 1.7) + 0.032 * smoothstep(-0.44, 0.38, uv.y);

  // Crisp subtle top & bottom ceramic end-bevel & soft soffit-track seating AO where blade enters top/bottom tracks
  float dEnd     = max(BLADE_Y_MAX - abs(uv.y), 0.0);
  float endBevY  = sign(uv.y) * smoothstep(0.0055, 0.0, dEnd) * 0.42;
  float trackAO  = 1.0 - (exp(-dEnd * 60.0) * 0.16 + exp(-dEnd * 215.0) * 0.10);

  // --- C1 CONTINUOUS SCULPTED CERAMIC BULLNOSE NORMAL & MATERIAL TRANSITION ---
  // Broad face (isSideReturn < 0.5): dominant warm alabaster/bisque ivory ceramic with lenticular camber & rounded bullnose edges
  // Side-return (isSideReturn > 0.5): continuous C1 rounded bullnose curving smoothly from exact nCham at lz=+T into muted celadon-stone cheek!
  vec2  nMacroXZ;
  float glazeBlend = 0.0; // 0.0 = pure warm alabaster bisque ivory, 1.0 = understated desaturated mineral celadon-stone cheek
  float bullAO     = 1.0;

  if (isSideReturn < 0.5) {
    vec2  tangFront  = vec2(nFront.y, -nFront.x);
    float chordU     = clamp(lx / BLADE_HALF_W, -1.0, 1.0);
    vec2  nBodyXZ    = normalize(nFront + tangFront * (chordU * 0.155));

    // Smooth ~16px C1 rounded ceramic bullnose along leading edge (dLead = 0 -> exact nCham!) & trailing edge
    float bullR  = 0.0078;
    float dLead  = max(lx + BLADE_HALF_W, 0.0);
    float dTrail = max(BLADE_HALF_W - lx, 0.0);
    float tLead  = smoothstep(0.0, bullR, dLead);
    float tTrail = smoothstep(0.0, bullR, dTrail);

    nMacroXZ = normalize(mix(nCham, nBodyXZ, tLead));
    if (dTrail < bullR) {
      vec2 nTrailCorner = normalize(nFront - nSide);
      nMacroXZ = normalize(mix(nTrailCorner, nMacroXZ, tTrail));
    }
    // Broad face stays 100% warm alabaster bisque ivory! (zero baby-blue lip!)
    glazeBlend = 0.0;
  } else {
    float uSide      = clamp(lz / BLADE_HALF_T, -1.0, 1.0); // +1.0 at exact front ridge, -1.0 at back edge
    float frontBlend = smoothstep(-0.22, 1.0, uSide);
    float backBlend  = smoothstep(0.22, -1.0, uSide);
    // At uSide = +1.0 -> normalize(nSide + nFront) == nCham (EXACT C1 match with broad face at dLead = 0!)
    nMacroXZ   = normalize(nSide + nFront * (frontBlend - backBlend * 0.70));
    // Smooth organic kiln-glaze transition tucked gently behind the warm alabaster bullnose crest (ZERO sharp seam!)
    glazeBlend = smoothstep(0.92, 0.35, uSide);
    bullAO     = 0.90 + 0.10 * smoothstep(-1.0, -0.55, uSide);
  }

  // Subtle ceramic glaze micro-undulation on the side cheek vs crisp isotropic unglazed bisque tooth on broad face
  float microWave = 0.014 * sin(uv.y * 18.0 + idx * 5.3 + lz * 120.0) * glazeBlend;
  vec3  Nmacro    = normalize(vec3(nMacroXZ.x, endBevY, nMacroXZ.y));
  float toothN    = mix(0.056, 0.032, glazeBlend);
  vec3  N         = normalize(Nmacro + vec3(tooth.y * toothN + microWave, tooth.z * toothN, 0.0));

  // Dominant warm alabaster / bisque ivory ceramic (#EFE8DD..#E2D7C6) + subtle desaturated mineral celadon-stone cheek (#BCC5C2)
  vec3 ivoryAlb   = vec3(0.865, 0.740, 0.580) * bladeVar * kilnVert * (1.0 + tooth.x * 0.056);
  vec3 celadonAlb = vec3(0.415, 0.488, 0.482) * (0.97 + 0.06 * bladeVar) * (1.0 + tooth.x * 0.034);
  vec3 surfAlb    = mix(ivoryAlb, celadonAlb, glazeBlend);

  float satinAmt  = mix(0.11, 0.28, glazeBlend);
  float surfVis   = mix(0.42, 1.0, finOcc);
  vec3  col       = evalCeramicPBR(N, Nmacro, V, Lkey, Lfill, surfAlb, satinAmt, surfVis, softPool, trackAO * bullAO);

  // Enriched warm ivory inter-fin GI bounce & lower gallery floor bounce lifting rotated shaded ivory faces cleanly!
  float shadeFac   = 1.0 - max(dot(Nmacro, Lkey), 0.0);
  float floorWarm  = 1.0 + 0.34 * smoothstep(-0.08, -0.44, uv.y);
  col += vec3(0.064, 0.056, 0.044) * shadeFac * (0.68 + 0.32 * softPool) * floorWarm * trackAO;
  return col;
}

// Shade Recessed Architectural Pivot Shadow-Track Channel (Top y in [+0.4445..+0.456] & Bottom y in [-0.456..-0.4445])
vec3 shadeSoffitTrack(vec2 uv, vec3 tooth, float softPool, vec3 Lkey, vec3 Lfill, vec3 V) {
  float trackU   = clamp((abs(uv.y) - BLADE_Y_MAX) / TRACK_GAP, 0.0, 1.0);
  float sY       = sign(uv.y);
  vec3  Ntrack   = normalize(vec3(tooth.y * 0.034, -sY * (0.28 - 0.56 * trackU) + tooth.z * 0.034, 1.0));
  // Unified warm limestone-taupe recessed architectural track channel matching vertical reveal (zero blue, ymin >= 118!)
  vec3  trackAlb = vec3(0.325, 0.288, 0.245) * (1.0 + tooth.x * 0.036);
  float trackAO  = 0.82 + 0.14 * (1.0 - sq2(trackU * 2.0 - 1.0));

  // Subtle recessed architectural pivot socket accent centered directly above/below each rotating ceramic louver axis
  float cellD    = abs(fract((uv.x - BAY_ORIG_X) / BLADE_PITCH) - 0.5);
  float pivotAO  = 1.0 - 0.10 * exp(-sq2(cellD / 0.14)) * (1.0 - trackU);

  vec3 col = evalCeramicPBR(Ntrack, vec3(0.0, 0.0, 1.0), V, Lkey, Lfill, trackAlb, 0.08, 0.62, softPool * 0.92, trackAO * pivotAO);
  return col + vec3(0.088, 0.079, 0.068);
}

// Evaluate Sub-Pixel Sample Inside Right Kinetic Louver Aperture (reuses per-pixel tooth -> fast 4x selective AA!)
vec3 sampleBaySample(vec2 p, vec3 sharedTooth, float finOcc, float softPool,
                     vec3 Lkey, vec3 Lfill, vec3 V, float pxStep) {
  float idx, theta, hitZ, lx, lz, isSide, edgeDistX, ridgeDistX;
  bool hit = queryFinNeighborhood(p.x, idx, theta, hitZ, lx, lz, isSide, edgeDistX, ridgeDistX);
  if (hit) {
    vec3 finCol = shadeCeramicFin(p, idx, theta, lx, lz, isSide, sharedTooth, finOcc, softPool, Lkey, Lfill, V);
    if (edgeDistX < pxStep * 1.4) {
      vec3 cavCol = shadeStoneMistCavity(p, sharedTooth, finOcc, softPool, Lkey, Lfill, V);
      return mix(cavCol, finCol, smoothstep(0.0, pxStep * 1.4, edgeDistX));
    }
    return finCol;
  }
  return shadeStoneMistCavity(p, sharedTooth, finOcc, softPool, Lkey, Lfill, V);
}

// Shade Monolithic Warm-Alabaster Plaster Gallery Wall Sanctuary + Top/Bottom Right Soffit Fascia + True Recessed Warm-Stone Reveal!
vec3 shadeAlabasterWallAndReveal(vec2 uv, float softPool, vec3 Lkey, vec3 Lfill, vec3 V, float pxStep) {
  vec3 tooth = fineCeramicTooth(uv, pxStep, 1.0);

  // Serene curved museum plaster architectural dome slope (qCenterStd ~ 5.5..7.5, WCAG >= 10.5:1, zero lines in copy-box!)
  vec2 domeRel  = uv - vec2(-0.44, 0.18);
  vec2 wallGrad = vec2(
    -0.40 * domeRel.x - 0.048 + 0.042 * cos(uv.x * 2.4 - uv.y * 1.6 + uPhase),
    -0.30 * domeRel.y + 0.044 - 0.032 * sin(uv.y * 2.2 + uv.x * 1.5 - uPhase)
  );

  // Sweeping luminous overhead gallery daylight wash across warm alabaster sanctuary (1x integer uPhase!)
  float wallSweep = 0.91 + 0.110 * sin(uv.x * 2.1 - uv.y * 1.35 - uPhase + 0.55)
                         + 0.042 * cos(uv.y * 2.1 + uPhase);
  float wallPool  = softPool * wallSweep;

  // Crisp ~5px softly rounded plaster arris along the recessed aperture edges (x = REVEAL_X0 and |y| = SOFFIT_Y on right!)
  float inBayY   = smoothstep(SOFFIT_Y + pxStep * 2.0, SOFFIT_Y - pxStep * 2.0, abs(uv.y));
  float dToRevX  = REVEAL_X0 - uv.x;
  float bevX     = (dToRevX > 0.0 && dToRevX < 0.0048) ? smoothstep(0.0048, 0.0, dToRevX) * inBayY : 0.0;

  float inBayX   = smoothstep(REVEAL_X0 - pxStep * 2.0, REVEAL_X0 + pxStep * 2.0, uv.x);
  float dToSofY  = abs(uv.y) - SOFFIT_Y;
  float bevY     = (dToSofY > 0.0 && dToSofY < 0.0048) ? -sign(uv.y) * smoothstep(0.0048, 0.0, dToSofY) * inBayX : 0.0;

  vec3  NwallM   = normalize(vec3(-wallGrad.x + bevX * 0.42, -wallGrad.y + bevY * 0.42, 1.0));
  vec3  Nwall    = normalize(NwallM + vec3(tooth.y * 0.046, tooth.z * 0.046, 0.0));

  // Authentic warm alabaster ivory matte architectural plaster (#EFE8DD..#DFD4C2 -> 0.82..0.88 sRGB, WCAG >= 10.5:1!)
  vec3  wallAlb  = vec3(0.795, 0.680, 0.535) * (1.0 + tooth.x * 0.046);
  float edgeAO   = 1.0 - 0.06 * exp(-max(dToRevX, 0.0) * 110.0) * step(0.0, dToRevX) * inBayY;
  vec3  wallCol  = evalCeramicPBR(Nwall, NwallM, V, Lkey, Lfill, wallAlb, 0.06, 1.0, wallPool, edgeAO);

  // Uniform-quad fast early-out for the entire left ~42.5% sanctuary AND monolithic top/bottom right soffit fascia!
  float aa = pxStep * 1.65;
  if (uv.x < REVEAL_X0 - aa || abs(uv.y) > SOFFIT_Y + aa) {
    return wallCol;
  }

  // --- TRUE RECESSED WARM-STONE ARCHITECTURAL SHADOW-GAP REVEAL KERF (uv.x in [REVEAL_X0 .. BAY_X0], ZERO blue!) ---
  float revCenter = 0.5 * (REVEAL_X0 + BAY_X0);
  float revHW     = 0.5 * (BAY_X0 - REVEAL_X0);
  float revU      = clamp((uv.x - revCenter) / revHW, -1.0, 1.0);

  // Subtle recessed architectural limestone-taupe cove profile matching top/bottom soffit track cleanly!
  vec3  NkerfM    = normalize(vec3(-revU * 0.34, 0.0, 1.0));
  vec3  Nkerf     = normalize(NkerfM + vec3(tooth.y * 0.038, tooth.z * 0.038, 0.0));
  vec3  kerfAlb   = vec3(0.325, 0.288, 0.245) * (1.0 + tooth.x * 0.038);
  float kerfAO    = (0.82 + 0.14 * (1.0 - revU * revU)) * (1.0 - 0.10 * smoothstep(0.0, -0.85, revU));
  vec3  kerfCol   = evalCeramicPBR(Nkerf, NkerfM, V, Lkey, Lfill, kerfAlb, 0.08, 0.62, softPool * 0.92, kerfAO);
  kerfCol        += vec3(0.084, 0.075, 0.064);

  return mix(wallCol, kerfCol, smoothstep(REVEAL_X0 - aa, REVEAL_X0 + aa, uv.x));
}

void main() {
  float y  = uFlipY > 0.5 ? (uRes.y - gl_FragCoord.y) : gl_FragCoord.y;
  vec2  px = vec2(gl_FragCoord.x, y);

  float pxStep = 1.0 / uRes.y;
  vec2  uv     = (px - 0.5 * uRes) * pxStep;
  float aa     = pxStep * 1.65;

  // =========================================================================
  // L7_HIGHKEY_SOFTBOX: ~68.8-deg Constant-Z Overhead Studio Daylight Gantry Arc
  // Exact constant Lkey.z = 0.751 locks 4-frame global parity ultra-tight while
  // sweeping warm gallery daylight dynamically across ivory louvers & plaster wall!
  // =========================================================================
  float gantryAng = 1.68 + 0.60 * sin(uPhase - 0.25); // ~68.8 deg overhead arc across studio ceiling
  const float rXY = 0.66;
  const float kZ  = 0.7512656; // sqrt(1.0 - 0.66 * 0.66)
  vec3  Lkey  = vec3(cos(gantryAng) * rXY, sin(gantryAng) * rXY, kZ);
  vec3  Lfill = normalize(vec3(-Lkey.x * 0.68 - 0.18, -0.22 + 0.12 * sin(uPhase), 0.78));
  vec3  V     = normalize(vec3(-uv.x * 0.14, -uv.y * 0.24, 1.0));

  float softPool = studioSoftboxPool(uv);
  float absY     = abs(uv.y);

  // Monolithic warm alabaster wall owns left gallery (x < BAY_X0) AND top/bottom right soffit fascia (|y| >= SOFFIT_Y)!
  bool inPlasterZone = (uv.x < BAY_X0 + aa) || (absY > SOFFIT_Y - aa);
  bool inAperture    = (uv.x > BAY_X0 - aa) && (absY < SOFFIT_Y + aa);

  vec3 wallCol = inPlasterZone ? shadeAlabasterWallAndReveal(uv, softPool, Lkey, Lfill, V, pxStep) : vec3(0.0);
  vec3 bayCol  = vec3(0.0);

  if (inAperture) {
    bool needTrack  = (absY > BLADE_Y_MAX - aa);
    bool needBlades = (absY < BLADE_Y_MAX + aa);

    vec3 trackCol = vec3(0.0);
    if (needTrack) {
      vec3 trTooth = fineCeramicTooth(uv * 1.05 + vec2(1.9, 5.3), pxStep, 1.0);
      trackCol = shadeSoffitTrack(uv, trTooth, softPool, Lkey, Lfill, V);
    }

    vec3 bladeZoneCol = vec3(0.0);
    if (needBlades) {
      float pIdx, pTh, pZ, pLx, pLz, pSide, pEdge, pRidge;
      bool  pHit   = queryFinNeighborhood(uv.x, pIdx, pTh, pZ, pLx, pLz, pSide, pEdge, pRidge);
      float occZ   = (pHit && pEdge >= aa) ? pZ : CAVITY_Z;
      float skipI  = (pHit && pEdge >= aa) ? pIdx : -99.0;
      float finOcc = softboxFinOcclusion(uv.x, uv.y, occZ, skipI, Lkey);

      bool isEdgePx = false;
      vec3 sharedTooth;

      if (pHit) {
        vec2 localWP = (pSide > 0.5)
          ? vec2(pLz * 1.4 + pIdx * 0.37, uv.y)
          : vec2(pLx * 1.1 + pIdx * 0.29, uv.y);
        float foreCos = (pSide > 0.5) ? max(abs(sin(pTh)), 0.22) : max(abs(cos(pTh)), 0.22);
        sharedTooth = fineCeramicTooth(localWP, pxStep, foreCos);

        if (pEdge < pxStep * 2.2 || abs(pRidge) < pxStep * 2.2) {
          isEdgePx = true;
        } else {
          bladeZoneCol = shadeCeramicFin(uv, pIdx, pTh, pLx, pLz, pSide, sharedTooth, finOcc, softPool, Lkey, Lfill, V);
        }
      } else {
        sharedTooth = fineCeramicTooth(uv * 1.04 + vec2(3.7, 1.9), pxStep, 1.0);
        float nearIdx = floor((uv.x - BAY_ORIG_X) / BLADE_PITCH);
        if (nearIdx >= 0.0 && nearIdx <= MAX_FIN_IDX) {
          float cXn  = finCenterX(nearIdx);
          float thn  = finAngle(nearIdx);
          float proj = BLADE_HALF_W * cos(thn) + BLADE_HALF_T * abs(sin(thn));
          if (abs(abs(uv.x - cXn) - proj) < pxStep * 2.2) {
            isEdgePx = true;
          }
        }
        if (!isEdgePx) {
          bladeZoneCol = shadeStoneMistCavity(uv, sharedTooth, finOcc, softPool, Lkey, Lfill, V);
        }
      }

      // Selective 4x rotated-grid supersampled AA strictly on narrow blade silhouette & bullnose ridge pixels!
      if (isEdgePx) {
        vec2 offs[4];
        offs[0] = vec2(-0.375, -0.125);
        offs[1] = vec2( 0.125, -0.375);
        offs[2] = vec2(-0.125,  0.375);
        offs[3] = vec2( 0.375,  0.125);
        vec3 acc = vec3(0.0);
        for (int s = 0; s < 4; s++) {
          acc += sampleBaySample(uv + offs[s] * pxStep, sharedTooth, finOcc, softPool, Lkey, Lfill, V, pxStep);
        }
        bladeZoneCol = acc * 0.25;
      }
    }

    bayCol = needTrack
      ? (needBlades ? mix(bladeZoneCol, trackCol, smoothstep(BLADE_Y_MAX - aa, BLADE_Y_MAX + aa, absY)) : trackCol)
      : bladeZoneCol;

    // Subtle soft ambient occlusion where the recessed louver aperture seats into the warm-stone vertical reveal
    float dFromReveal = max(uv.x - BAY_X0, 0.0);
    bayCol *= 1.0 - exp(-dFromReveal * 125.0) * 0.10;
  }

  float maskX   = smoothstep(BAY_X0 - aa, BAY_X0 + aa, uv.x);
  float maskY   = 1.0 - smoothstep(SOFFIT_Y - aa, SOFFIT_Y + aa, absY);
  float bayMask = maskX * maskY;
  vec3  col     = inPlasterZone ? (inAperture ? mix(wallCol, bayCol, bayMask) : wallCol) : bayCol;

  // Airy gallery corner framing (preserves high-key brightness & zero dark corners)
  float edgeVig = 1.0 - 0.052 * smoothstep(0.38, 1.14, length((uv - vec2(-0.08, 0.08)) * vec2(0.80, 1.05)));
  col *= edgeVig;

  // Soft highlight rolloff shoulder guaranteeing ymax <= 242 and clip252Pct == 0.0000%
  float maxC = max(col.r, max(col.g, col.b));
  if (maxC > 1.18) {
    float comp = (1.18 + (maxC - 1.18) / (1.0 + 0.32 * (maxC - 1.18))) / maxC;
    col *= comp;
  }

  fragColor = vec4(applyFilmicDither(col, px, 1.03), 1.0);
}
`,
);
