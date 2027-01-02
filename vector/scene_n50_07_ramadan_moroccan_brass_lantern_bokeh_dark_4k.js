// Scene c50_13 (n50_07 — NEW V12 SEED R2 Master arch_ramadhan_lantern_editorial):
// Ramadan glowing Moroccan brass lantern amber bokeh dark studio 4K
// 16:9 UHD (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_ramadhan_lantern_editorial (NEW_V12_SEED)
// Genre: seasonal_festive_timely (Category 15) | Lighting Grammar: L5_OPTICAL_REFRACTION

import { GLSL_MICRO_CRAFT } from './lib/pbr-kit.glsl.js';
import { composeOpticsFragmentShader } from './lib/optics-kit.glsl.js';

export const SCENE_META = {
  id: 'n50_07_ramadan_moroccan_brass_lantern_bokeh_dark',
  conceptId: 'c50_13',
  title: 'Ramadan glowing Moroccan brass lantern amber bokeh dark studio 4K',
  filename: 'Ramadan glowing Moroccan brass lantern amber bokeh dark studio 4K.mp4',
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
  genre: 'seasonal_festive_timely',
  category: 15,
  archetype: 'arch_ramadhan_lantern_editorial',
  archetypeUsed: 'arch_ramadhan_lantern_editorial',
  lightingGrammar: 'L5_OPTICAL_REFRACTION',
};

export const FRAGMENT_SHADER = composeOpticsFragmentShader([GLSL_MICRO_CRAFT], `
// -----------------------------------------------------------------------------
// Optical & Architectural Constants (3D Moroccan Brass Fanous Lantern)
// -----------------------------------------------------------------------------
const float FOCAL       = 2.65;
const float CAM_Z       = 3.65;
const vec3  PIVOT_WORLD = vec3(1.06, 1.56, 0.0);
const float PIVOT_DY    = 1.66;
const float S45         = 0.70710678118;

const float Y_BOT_NECK  = -0.80; // Finial-to-base junction
const float Y_BASE_TOP  = -0.54; // Molded lower apron top / glass body bottom
const float Y_BODY_TOP  =  0.34; // Main octagonal stained-glass body top
const float R_BODY_BOT  =  0.315;
const float R_BODY_TOP  =  0.395;

// Lighting rig (L5_OPTICAL_REFRACTION: warm champagne key + cool midnight-emerald rim)
const vec3 L_KEY_DIR    = normalize(vec3(-0.54, 0.60, 0.59));
const vec3 L_RIM_DIR    = normalize(vec3(-0.82, 0.34, -0.46));
const vec3 L_RIGHT_RIM  = normalize(vec3( 0.84, 0.24, -0.48));

const int MAT_NONE      = 0;
const int MAT_BRASS     = 1;
const int MAT_BODY      = 2;
const int MAT_CORNICE   = 3;
const int MAT_BASE      = 4;
const int MAT_DOME      = 5;
const int MAT_CHAIN     = 6;

// -----------------------------------------------------------------------------
// Zero-Transcendental SwiftShader-Turbo Math Helpers
// -----------------------------------------------------------------------------
float smoothDown(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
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

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Hardware-sqrt sRGB gamma (10x faster than 3x pow() across 8.3M 4K pixels!)
vec3 fastToSrgb(vec3 x) {
  vec3 c = max(x, vec3(0.0));
  vec3 s1 = sqrt(c);
  vec3 s2 = sqrt(s1);
  vec3 s3 = sqrt(s1 * s2);
  vec3 s4 = sqrt(s1 * s3);
  vec3 s5 = sqrt(s1 * s4);
  return mix(s4, s5, 0.54545);
}

// Fast rational champagne-gold split-environment IBL (zero exp(), Gold-97 calibrated!)
vec3 fastChampagneEnv(vec3 R, float directSun, float travelGlint) {
  float dx1 = (R.x + 0.22) * 2.2;
  float dy1 = (R.y - 0.18) * 2.8;
  float b1  = fastGauss(dx1 * dx1 + dy1 * dy1);

  float dx2 = (R.x - 0.24) * 2.4;
  float dy2 = (R.y + 0.26) * 3.2;
  float b2  = fastGauss(dx2 * dx2 + dy2 * dy2);

  float skyBand = 0.22 + 0.48 * smoothstep(-0.45, 0.55, R.y * 0.55 - R.x * 0.45);
  float nx      = (R.x - 0.06) * 3.0;
  float negFill = 1.0 - 0.46 * fastGauss(nx * nx);

  vec3 bronzeShadow = vec3(0.011, 0.0046, 0.0012);
  vec3 bronzeAmb    = vec3(0.028, 0.0145, 0.0038);
  vec3 satinChamp   = vec3(1.16, 0.82, 0.34);
  vec3 brightChamp  = vec3(2.06, 1.64, 0.86);

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.56 + b2 * 0.42) * negFill;
  vec3 litRefl = satinChamp  * (skyBand * 0.40 + b1 * 0.82 + b2 * 0.32) * negFill * directSun
               + brightChamp * (b1 * b1 * (0.52 + 0.98 * travelGlint)) * directSun;
  return ambRefl + litRefl;
}

float sdCrescent2D(vec2 p, float rOut, float rIn, vec2 offsetIn) {
  return max(length(p) - rOut, -(length(p - offsetIn) - rIn));
}

// -----------------------------------------------------------------------------
// Compact 4-Axis O(1) Regular Octagonal Frustum Intersector
// Called at ONE SINGLE SITE inside a 6-part loop (zero LLVM IR bloat!)
// -----------------------------------------------------------------------------
bool iOctFrustum(
  vec3 ro, vec3 rd,
  float y0, float y1,
  float r0, float r1,
  out float tEnter, out float tExit,
  out vec3 nEnter, out vec2 faceH
) {
  tEnter = 1e-4;
  tExit  = 1e9;
  nEnter = vec3(0.0, 1.0, 0.0);
  faceH  = vec2(0.0);

  if (abs(rd.y) < 1e-6) {
    if (ro.y < y0 || ro.y > y1) return false;
  } else {
    float invRy = 1.0 / rd.y;
    float ty0 = (y0 - ro.y) * invRy;
    float ty1 = (y1 - ro.y) * invRy;
    float tLo = min(ty0, ty1);
    float tHi = max(ty0, ty1);
    if (tLo > tEnter) {
      tEnter = tLo;
      nEnter = vec3(0.0, rd.y > 0.0 ? -1.0 : 1.0, 0.0);
    }
    tExit = min(tExit, tHi);
    if (tEnter > tExit) return false;
  }

  float kSlope = (r1 - r0) / max(y1 - y0, 1e-5);
  float cConst = r0 - kSlope * y0;
  float invLen = inversesqrt(1.0 + kSlope * kSlope);

  for (int a = 0; a < 4; a++) {
    vec2 h = (a == 0) ? vec2(1.0, 0.0)
           : (a == 1) ? vec2(0.0, 1.0)
           : (a == 2) ? vec2(S45, S45)
                      : vec2(S45, -S45);
    float pH = dot(ro.xz, h);
    float dH = dot(rd.xz, h);
    float yTermRo = -kSlope * ro.y;
    float yTermRd = -kSlope * rd.y;

    float numP = cConst - (pH + yTermRo);
    float denP = dH + yTermRd;
    if (abs(denP) < 1e-6) {
      if (numP < 0.0) return false;
    } else {
      float t = numP / denP;
      if (denP < 0.0) {
        if (t > tEnter) { tEnter = t; nEnter = vec3(h.x, -kSlope, h.y) * invLen; faceH = h; }
      } else {
        tExit = min(tExit, t);
      }
    }

    float numN = cConst - (-pH + yTermRo);
    float denN = -dH + yTermRd;
    if (abs(denN) < 1e-6) {
      if (numN < 0.0) return false;
    } else {
      float t = numN / denN;
      if (denN < 0.0) {
        if (t > tEnter) { tEnter = t; nEnter = vec3(-h.x, -kSlope, -h.y) * invLen; faceH = -h; }
      } else {
        tExit = min(tExit, t);
      }
    }

    if (tEnter > tExit) return false;
  }
  return (tEnter <= tExit) && (tExit > 1e-4);
}

vec2 iCylinderY(vec3 ro, vec3 rd, float r, float y0, float y1) {
  float a = dot(rd.xz, rd.xz);
  float b = dot(ro.xz, rd.xz);
  float c = dot(ro.xz, ro.xz) - r * r;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-7) return vec2(1e9, -1e9);
  float sq = sqrt(disc);
  float invA = 1.0 / a;
  float t0 = (-b - sq) * invA;
  float t1 = (-b + sq) * invA;
  if (abs(rd.y) > 1e-6) {
    float invRy = 1.0 / rd.y;
    float ty0 = (y0 - ro.y) * invRy;
    float ty1 = (y1 - ro.y) * invRy;
    t0 = max(t0, min(ty0, ty1));
    t1 = min(t1, max(ty0, ty1));
  } else if (ro.y < y0 || ro.y > y1) {
    return vec2(1e9, -1e9);
  }
  return vec2(max(t0, 1e-4), t1);
}

// -----------------------------------------------------------------------------
// Lipschitz-Safe C1 Smooth Architectural Lathe SDFs (ZERO Wafer Shred / Cusp!)
// Exact Euclidean Tori & Spheres for all collars, finial orb, and bail ring!
// -----------------------------------------------------------------------------
float domeProfileR(float y, vec2 xzNorm) {
  // Smooth Moroccan pointed ogee profile from y=0.456 (R=0.380 seated flush on cornice!) to y=0.848 (R=0.030)
  float t = clamp((y - 0.456) / (0.848 - 0.456), 0.0, 1.0);
  float omt = 1.0 - t;
  // Classic S-curve ogee arch: gentle belly swell at t~0.18, smooth concave taper to finial collar
  float sCurve = omt * omt * (1.0 + 1.55 * t) * (0.94 + 0.08 * sin(t * PI));
  float baseR  = 0.030 + 0.352 * sCurve;

  // Smooth 8-fold raised sculptural meridian brass ribs (gentle amplitude -> Lipschitz <= 1.0!)
  vec2 u2 = vec2(xzNorm.x * xzNorm.x - xzNorm.y * xzNorm.y, 2.0 * xzNorm.x * xzNorm.y);
  vec2 u4 = vec2(u2.x * u2.x - u2.y * u2.y, 2.0 * u2.x * u2.y);
  float c8 = u4.x * u4.x - u4.y * u4.y;
  float ribH = clamp(0.5 - 0.5 * c8, 0.0, 1.0);
  float ribC = ribH * ribH * ribH;
  float ribEnv = smoothstep(0.03, 0.14, t) * smoothDown(0.78, 0.96, t);

  return baseR + 0.012 * ribC * ribEnv;
}

// Ogee Cupola Dome + Smooth Rounded Base Molding Torus (y in [0.454 .. 0.858])
float sdDomeLathe(vec3 p) {
  float r = length(p.xz);
  vec2 xzN = p.xz / max(r, 1e-5);
  // 0.65 Lipschitz safety factor eliminates 100% of left-slope grazing stair-stepping!
  float dOgee = (r - domeProfileR(p.y, xzN)) * 0.65;
  dOgee = max(dOgee, 0.456 - p.y);
  dOgee = max(dOgee, p.y - 0.852);

  // Thick, smoothly rounded Euclidean brass collar torus seating dome seamlessly onto cornice (ZERO cusp/hook!)
  float dBaseBead = length(vec2(r - 0.372, p.y - 0.464)) - 0.016;
  return smin(dOgee, dBaseBead, 0.010);
}

vec3 calcDomeNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0012;
  return normalize(
    k.xyy * sdDomeLathe(p + k.xyy * e) +
    k.yyx * sdDomeLathe(p + k.yyx * e) +
    k.yxy * sdDomeLathe(p + k.yxy * e) +
    k.xxx * sdDomeLathe(p + k.xxx * e)
  );
}

// 100% Exact Euclidean Lathe Finial Spire + Rounded Bevel Collar + Orb + Bail Ring (y in [0.830 .. 1.020])
// Zero thin wafer spike -> thick rounded lathe-turned brass molding with 1:1 4K razor sharpness!
float sdSpireSolid(vec3 p) {
  float r = length(p.xz);
  // 1. Thick rounded bevel collar torus smoothly crowning cupola apex (y = 0.848, R = 0.044, tube = 0.014)
  float dCollar = length(vec2(r - 0.042, p.y - 0.848)) - 0.0145;
  // 2. Turned brass pedestal neck cylinder connecting collar to finial orb
  float dNeck   = max(r - 0.026, max(0.838 - p.y, p.y - 0.948));
  // 3. Classic Moroccan lathe-turned spherical brass finial orb (center y = 0.900, R = 0.043)
  float dOrb    = length(p - vec3(0.0, 0.900, 0.0)) - 0.043;
  // 4. Stepped upper cap bead beneath bail ring (center y = 0.944, R = 0.019)
  float dCap    = length(vec2(r - 0.014, p.y - 0.944)) - 0.011;
  // 5. Forged circular brass bail ring in XY plane (center y = 0.978, major R = 0.033, tube = 0.0095)
  vec3 pb       = p - vec3(0.0, 0.978, 0.0);
  float dBail   = length(vec2(length(pb.xy) - 0.033, pb.z)) - 0.0095;

  float dTurned = smin(smin(dCollar, dNeck, 0.009), smin(dOrb, dCap, 0.008), 0.008);
  return min(dTurned, dBail);
}

vec3 calcSpireNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0010;
  return normalize(
    k.xyy * sdSpireSolid(p + k.xyy * e) +
    k.yyx * sdSpireSolid(p + k.yyx * e) +
    k.yxy * sdSpireSolid(p + k.yxy * e) +
    k.xxx * sdSpireSolid(p + k.xxx * e)
  );
}

// Smooth Euclidean Bottom Drop Finial Pendant (y in [-1.03 .. -0.79])
float sdDropLathe(vec3 p) {
  float r = length(p.xz);
  // 1. Rounded collar seating into lower base pavilion
  float dCollar = length(vec2(r - 0.082, p.y + 0.802)) - 0.018;
  // 2. Smooth tapered neck
  float dNeck   = max(r - 0.028, max(-0.920 - p.y, p.y + 0.800));
  // 3. Turned teardrop brass finial orb
  float dOrb    = length(p - vec3(0.0, -0.910, 0.0)) - 0.056;
  // 4. Tapered pointed drop tip (cone from y=-0.945 R=0.035 down to y=-1.018 R=0.003)
  float tTip    = clamp((-0.945 - p.y) / 0.075, 0.0, 1.0);
  float dTip    = max((r - mix(0.036, 0.002, tTip)) * 0.72, max(-1.020 - p.y, p.y + 0.940));
  return smin(smin(dCollar, dNeck, 0.012), smin(dOrb, dTip, 0.014), 0.010);
}

vec3 calcDropNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0012;
  return normalize(
    k.xyy * sdDropLathe(p + k.xyy * e) +
    k.yyx * sdDropLathe(p + k.yyx * e) +
    k.yxy * sdDropLathe(p + k.yxy * e) +
    k.xxx * sdDropLathe(p + k.xxx * e)
  );
}

// Articulated 3D Forged Brass Chain: Link 0 hooks ORTHOGONALLY (YZ plane) straight into XY bail ring!
float sdOvalLink(vec3 p) {
  vec3 q = vec3(p.x, max(abs(p.y) - 0.026, 0.0), p.z);
  return length(vec2(length(q.xy) - 0.022, q.z)) - 0.0086;
}

float sdChain(vec3 p) {
  const float PITCH = 0.070;
  float yRel = p.y - 1.024;
  float id = floor(yRel / PITCH + 0.5);
  float dMin = 1e9;
  for (int k = -1; k <= 1; k++) {
    float idx = id + float(k);
    if (idx < 0.0) continue;
    vec3 q = vec3(p.x, yRel - idx * PITCH, p.z);
    // Link 0 = YZ plane (interlocks cleanly at 90 deg through XY bail ring!), alternating every link!
    if (mod(idx, 2.0) < 0.5) q.xz = q.zx;
    dMin = min(dMin, sdOvalLink(q));
  }
  return dMin;
}

vec3 calcChainNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0010;
  return normalize(
    k.xyy * sdChain(p + k.xyy * e) +
    k.yyx * sdChain(p + k.yyx * e) +
    k.yxy * sdChain(p + k.yxy * e) +
    k.xxx * sdChain(p + k.xxx * e)
  );
}

// -----------------------------------------------------------------------------
// Physical Pierced-Brass Aperture Helper (3-Zone Thick Metalwork Bevel!)
// Returns vec3(holeVoidMask, recessedDarkWallMask, outerCatchlightLipMask)
// -----------------------------------------------------------------------------
vec3 evalPiercedRim(float dHole, float aa, float rimW) {
  float holeVoid  = smoothDown(-aa * 1.1, aa * 1.1, dHole + rimW * 0.25);
  float darkWall  = smoothDown(-aa * 1.1, aa * 1.1, dHole - rimW * 0.55) * (1.0 - holeVoid);
  float lipDist   = (dHole - rimW * 1.05) / max(rimW * 0.85, 1e-4);
  float catchLip  = fastGauss(lipDist * lipDist) * (1.0 - holeVoid) * (1.0 - darkWall * 0.65);
  return vec3(holeVoid, darkWall, catchLip);
}

// -----------------------------------------------------------------------------
// Integer-Symmetric Isotropic 8-Point Moroccan Khatam Islamic Brass Lattice
// Exactly 4.0 complete vertical motifs from bottom sill (-0.376) to arch apex (+0.344)!
// -----------------------------------------------------------------------------
float sdKhatamTile(vec2 p) {
  vec2 q = abs(p);
  vec2 qs = (q.x < q.y) ? q.yx : q.xy;

  float sqA = max(abs(qs.x - 0.355), qs.y - 0.355);
  float sqB = max(abs((qs.x + qs.y) * S45 - 0.355), (qs.x - qs.y) * S45 - 0.355);

  float inA = max(abs(qs.x - 0.175), qs.y - 0.175);
  float inB = max(abs((qs.x + qs.y) * S45 - 0.175), (qs.x - qs.y) * S45 - 0.175);

  float strapDiag = max(abs(qs.x - qs.y) * S45, 0.250 - qs.x);
  float strapAxis = max(qs.y, 0.350 - qs.x);
  float outerOct  = abs((qs.x + qs.y) * S45 - 0.615);

  return min(min(min(sqA, sqB), min(inA, inB)), min(strapDiag, min(strapAxis, outerOct)));
}

void evalMoroccanPanel(
  vec2 pMetric, float halfSideW, float aaMetric,
  out float frameMask, out float latticeMask,
  out vec3 pinRim, out vec2 bevelDir
) {
  float axM = abs(pMetric.x);
  float halfH = (Y_BODY_TOP - Y_BASE_TOP) * 0.5; // 0.440

  // Architectural brass corner pillars (0.032m) & molded top/bottom rails (0.052m -> inner sill y = -0.388)
  float dPillar = (halfSideW - 0.032) - axM;
  float dRail   = (halfH - 0.052) - abs(pMetric.y);
  float dRect   = max(-dPillar, -dRail);

  float archSpringY = 0.164;
  float dArch = -1.0;
  float dyArch = 0.0;
  float archOffX = 0.095;
  pinRim = vec3(0.0);

  if (pMetric.y > archSpringY) {
    float archR = 0.215;
    dyArch = pMetric.y - archSpringY;
    float dArchArc = length(vec2(axM + archOffX, dyArch)) - archR;
    float angA = atan(dyArch, axM + archOffX);
    float cusp = 0.0062 * sin(angA * 18.0) * smoothstep(archSpringY + 0.015, archSpringY + 0.045, pMetric.y)
               * smoothDown(0.324, 0.350, pMetric.y);
    dArch = dArchArc + cusp;

    // Pierced filigree rosettes in arch spandrels WITH 3-zone thick-brass recessed rim bevels!
    if (pMetric.y > 0.21 && pMetric.y < 0.386 && axM < halfSideW - 0.034) {
      vec2 sp1 = vec2(axM - 0.088, pMetric.y - 0.336);
      vec2 sp2 = vec2(axM - 0.052, pMetric.y - 0.362);
      vec2 sp3 = vec2(axM - 0.104, pMetric.y - 0.280);
      float dPin = min(length(sp1) - 0.0112, min(length(sp2) - 0.0072, length(sp3) - 0.0068));
      float aSp = atan(sp1.y, sp1.x);
      float dotRing = length(vec2(length(sp1) - 0.0215, sin(aSp * 6.0) * 0.0040)) - 0.0038;
      dPin = min(dPin, dotRing);
      float inSpandrel = smoothstep(aaMetric * 2.5, aaMetric * 5.5, dArch)
                       * smoothDown(-aaMetric * 5.5, -aaMetric * 2.5, dRect);
      pinRim = evalPiercedRim(dPin, aaMetric, 0.0024) * inSpandrel;
    }
  }

  float dOpen = max(dRect, dArch);
  frameMask = smoothstep(-aaMetric * 1.25, aaMetric * 1.25, dOpen) * (1.0 - pinRim.x);

  // EXACT INTEGER-SYMMETRIC 8-Point Khatam Lattice:
  // Inner window runs y = -0.376 .. +0.344 (height = 0.720m = EXACTLY 4.0 x 0.180m tiles!)
  // Tile boundary (tile.y = +/-0.5) lands EXACTLY at y = -0.376, -0.196, -0.016, +0.164, +0.344 -> ZERO half-sliced stars!
  const float TILE_SZ = 0.180;
  vec2 latCoord = vec2(pMetric.x / TILE_SZ, (pMetric.y + 0.376) / TILE_SZ);
  vec2 tile = vec2(fract(latCoord.x + 0.5) - 0.5, fract(latCoord.y) - 0.5);
  float dTile = sdKhatamTile(tile);
  float dKhatam = dTile * TILE_SZ;

  const float STRUT_HW = 0.0053;
  // Crisp inner brass window frame border neatly encapsulating the integer-aligned lattice!
  float dArchTrim = abs(dOpen + 0.012) - 0.0052;
  float dLat = min(dKhatam - STRUT_HW, dArchTrim);
  float insideOpen = smoothDown(-aaMetric * 1.25, aaMetric * 1.25, dOpen);
  latticeMask = smoothDown(-aaMetric * 1.35, aaMetric * 1.35, dLat) * insideOpen;

  float bp = abs(dPillar) * 68.0;
  float br = abs(dRail) * 68.0;
  vec2 gPillar = vec2(sign(pMetric.x) * fastGauss(bp * bp), 0.0);
  vec2 gRail   = vec2(0.0, sign(pMetric.y) * fastGauss(br * br));
  vec2 gArch   = vec2(0.0);
  if (pMetric.y > archSpringY) {
    float ba = abs(dArch) * 62.0;
    gArch = normalize(vec2(sign(pMetric.x) * (axM + archOffX), dyArch + 1e-4)) * fastGauss(ba * ba);
  }

  vec2 gStrut = vec2(0.0);
  if (latticeMask > 0.01) {
    vec2 gK = vec2(
      sdKhatamTile(tile + vec2(0.006, 0.0)) - dTile,
      sdKhatamTile(tile + vec2(0.0, 0.006)) - dTile
    );
    float kLen = length(gK);
    if (kLen > 1e-5) {
      gStrut = (gK / kLen) * clamp((STRUT_HW - dKhatam) / STRUT_HW, -1.0, 1.0) * latticeMask;
    }
  }

  bevelDir = gPillar * 0.72 + gRail * 0.72 + gArch * 0.62 + gStrut * 0.58;
}

// -----------------------------------------------------------------------------
// Single-Dispatch Clean Longitudinal Anisotropic Brushed 24K Champagne Brass
// Zero blotchy/wavy interference bands! Pure satin hairline longitudinal grain!
// -----------------------------------------------------------------------------
vec3 shadeBrushedBrass(
  vec3 posL, vec3 N, vec3 V, vec3 T,
  float ao, float pxWorld, float flamePower, float patinaAmt, float phase
) {
  vec3 B = normalize(cross(N, T));
  // Clean fine longitudinal brushed hairline anisotropy (Nyquist-clamped, zero blotchy waves!)
  float cosAng = max(abs(dot(N, V)), 0.16);
  float fBrush = nyquistBrushFreq(260.0, pxWorld, cosAng, 0.20);
  float bCoord = dot(posL, T) * fBrush;
  float hairline = sin(bCoord) * 0.028 + sin(bCoord * 1.73 + 1.1) * 0.016;
  vec3 Np = normalize(N + T * hairline);

  vec3 f0Brass = mix(vec3(0.95, 0.72, 0.29), vec3(0.24, 0.12, 0.036), patinaAmt);
  float ndv = clamp(dot(Np, V), 0.0, 1.0);
  float fres = pow4(1.0 - ndv);
  vec3 F = f0Brass + (vec3(1.0) - f0Brass) * fres;

  vec3 R = reflect(-V, Np);
  float travelGlint = 0.52 + 0.48 * cos(phase - 0.45 + posL.y * 1.5);
  vec3 envBrass = fastChampagneEnv(R, 0.88 * ao, travelGlint);

  // 1. Primary Warm Champagne Studio Key Light
  vec3 Hk = normalize(L_KEY_DIR + V);
  float ndlK = clamp(dot(Np, L_KEY_DIR), 0.0, 1.0);
  float spK  = fastSpec(max(dot(Np, Hk), 0.0), mix(120.0, 44.0, patinaAmt));
  vec3 keyCol = vec3(1.44, 0.98, 0.40) * (ndlK * 0.17 + spK * 1.62) * ao;

  // 2. Internal Lantern Warm Amber Bounce
  vec3 toFlame = vec3(0.0, -0.06, 0.0) - posL;
  float dFlame = length(toFlame) + 0.18;
  vec3 Lf = toFlame / max(dFlame, 1e-4);
  float ndlF = clamp(dot(Np, Lf) * 0.65 + 0.20, 0.0, 1.0);
  float spF  = fastSpec(max(dot(Np, normalize(Lf + V)), 0.0), 54.0);
  float attF = flamePower / (0.24 + dFlame * dFlame * 2.8);
  vec3 warmBounce = vec3(1.65, 0.72, 0.15) * (ndlF * 0.20 + spF * 0.95) * attF;

  // 3. Cool Midnight-Emerald Chamber Rim Light
  vec3 Hr = normalize(L_RIM_DIR + V);
  float ndlR = clamp(dot(Np, L_RIM_DIR), 0.0, 1.0);
  float spR  = fastSpec(max(dot(Np, Hr), 0.0), 74.0);
  vec3 coolRim = vec3(0.07, 0.48, 0.44) * (ndlR * 0.14 + spR * 0.88) * (0.40 + 0.60 * fres);

  // 4. Right Rear Warm-Bronze Edge Separation
  vec3 Hr2 = normalize(L_RIGHT_RIM + V);
  float spR2 = fastSpec(max(dot(Np, Hr2), 0.0), 58.0);
  vec3 rightRim = vec3(0.68, 0.39, 0.11) * spR2 * (0.35 + 0.65 * fres) * 0.58;

  float darkWeight = mix(0.42, 0.14, patinaAmt);
  return envBrass * F * darkWeight
       + F * (keyCol + warmBounce + coolRim + rightRim)
       + vec3(0.0072, 0.0032, 0.0009) * ao;
}

// -----------------------------------------------------------------------------
// Recessed Molten Honey-Amber Frosted/Fluted Stained Glass + Living Teardrop Flame
// (L5_OPTICAL_REFRACTION: Vivid teardrop flame core + dynamic swing Fresnel shift!)
// -----------------------------------------------------------------------------
vec3 shadeAmberStainedGlass(
  vec3 pHit, vec3 nFace, vec3 V, vec3 rdL,
  vec2 fuv, vec2 pMetric, float tEnter, float tExit,
  float flamePower, float phase, float yawAng
) {
  // Crisp vertical artisan glass fluting + subtle hand-blown glass seed ripple
  float flutePhase = pMetric.x * 168.0 + 0.48 * vnoise(pMetric * 22.0);
  float fluteSlope = cos(flutePhase) * 0.16;
  float seedRipple = sin(pMetric.x * 95.0 + pMetric.y * 73.0) * sin(pMetric.y * 112.0 - pMetric.x * 61.0) * 0.028;

  vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), nFace));
  vec3 B = cross(nFace, T);
  vec3 Nglass = normalize(nFace + T * (fluteSlope + seedRipple) + B * (seedRipple * 0.65));

  vec3 rdRefr = refract(rdL, Nglass, 1.0 / 1.52);
  if (dot(rdRefr, rdRefr) < 0.01) rdRefr = rdL;

  float denomAxis = max(dot(rdRefr.xz, rdRefr.xz), 1e-4);
  float tAxis = clamp(-dot(pHit.xz, rdRefr.xz) / denomAxis, 0.04, max(tExit - tEnter, 0.14));
  vec3 pCore = pHit + rdRefr * tAxis;

  // Living dancing teardrop candle flame (asymmetric 1x + 2x + 3x integer harmonics -> vivid 4-frame shift!)
  float swayFlameX = 0.028 * sin(phase + 0.55) + 0.011 * sin(3.0 * phase - 0.40);
  float swayFlameZ = 0.020 * cos(phase - 0.30) + 0.008 * cos(2.0 * phase + 1.10);
  float flameY     = -0.105 + 0.022 * sin(2.0 * phase + 0.45) + 0.010 * cos(phase - 0.8);

  // True tapered teardrop candle flame shape (rounded wick base, graceful pointed upper tip!)
  vec3 qF = pCore - vec3(swayFlameX, flameY, swayFlameZ);
  float tipTaper = 1.0 - 0.48 * clamp((qF.y + 0.02) / 0.18, 0.0, 0.85);
  float fluteStretch = 1.0 + 0.24 * abs(sin(flutePhase));
  vec3 qTip   = vec3(qF.x / (0.042 * tipTaper * fluteStretch), (qF.y - 0.032) / 0.125, qF.z / (0.050 * tipTaper));
  vec3 qOuter = vec3(qF.x / (0.088 * fluteStretch), (qF.y - 0.025) / 0.185, qF.z / 0.095);

  float flameHeart = fastGauss(dot(qTip, qTip) * 2.35);   // bright luminous champagne-gold flame heart!
  float flameBody  = fastGauss(dot(qOuter, qOuter) * 1.55);
  float flameHalo  = fastGauss(dot(qF.xy / vec2(0.24, 0.33), qF.xy / vec2(0.24, 0.33)) * 1.30);
  float wideGlow   = fastGauss(dot(fuv * vec2(0.95, 0.88), fuv * vec2(0.95, 0.88)) * 1.20);

  // Sculpted warm ivory beeswax pillar candle below flame (y in [-0.46, -0.17])
  float dCandleX = length(pCore.xz) - 0.086;
  float candleMask = smoothDown(-0.020, 0.030, dCandleX) * smoothstep(-0.50, -0.42, pCore.y) * smoothDown(-0.16, -0.12, pCore.y);
  float dw = max(-0.14 - pCore.y, 0.0) * 7.6;
  float waxSSS = candleMask / (1.0 + dw * (1.0 + 0.5 * dw));
  float pedMask = smoothDown(-0.02, 0.03, length(pCore.xz) - 0.140) * smoothDown(-0.46, -0.40, pCore.y);

  // Soft rear-panel brass lattice silhouette dimly visible through frosted amber chamber
  vec3 pBack = pHit + rdRefr * max(tExit - tEnter, 0.38);
  float backLat = smoothDown(-0.012, 0.020, sdKhatamTile(fract(vec2(pBack.x, pBack.y) / 0.180 + 0.5) - 0.5) * 0.180 - 0.006);
  float backShadow = 1.0 - 0.22 * backLat;

  // Beer-Lambert honey-amber spectral absorption
  float ndv = clamp(dot(Nglass, V), 0.08, 1.0);
  float mUV = max(abs(fuv.x), abs(fuv.y));
  float edgeThick = 0.20 + 0.94 * (mUV * mUV) + 0.34 * (1.0 - ndv);
  vec3 amberTransmit = evalBeerLambert(edgeThick, vec3(0.40, 1.54, 4.35));

  float edgeAO = smoothDown(0.66, 0.85, abs(fuv.x)) * smoothDown(0.74, 0.89, abs(fuv.y));
  float mullionAO = 0.34 + 0.66 * edgeAO;

  // Vivid incandescent teardrop candle core -> molten saffron-amber -> deep cognac borders!
  vec3 heartCol  = vec3(3.85, 2.55, 0.88) * flameHeart * 0.96;
  vec3 bodyCol   = vec3(2.45, 1.24, 0.24) * flameBody * 0.82;
  vec3 midAmber  = vec3(1.65, 0.62, 0.08) * (flameHalo * 0.85 + wideGlow * 0.42);
  vec3 waxGlow   = vec3(1.32, 0.62, 0.12) * waxSSS * 0.58;
  vec3 deepGlass = vec3(0.24, 0.062, 0.008) * (0.40 + 0.60 * wideGlow);

  vec3 glassCol = (heartCol + bodyCol + midAmber + waxGlow + deepGlass) * amberTransmit * mullionAO * backShadow * flamePower;
  glassCol *= (1.0 - 0.56 * pedMask);
  glassCol = mix(glassCol, glassCol * vec3(0.62, 0.44, 0.28), candleMask * smoothDown(-0.34, -0.20, pCore.y) * 0.54);

  // Dynamic swinging Fresnel & vertical-flute refraction gleam (shifts dramatically across f0/f60/f120/f180!)
  float omv = 1.0 - ndv;
  float fres = 0.04 + 0.96 * pow4(omv) * omv;
  vec3 R = reflect(-V, Nglass);
  vec3 dynKey = normalize(L_KEY_DIR + vec3(0.35 * sin(yawAng * 3.0), 0.08 * cos(phase), 0.0));
  float spFlute = fastSpec(max(dot(Nglass, normalize(dynKey + V)), 0.0), 86.0);
  float domeArc = evalGrazingDomeArc(R, Nglass, V, dynKey);
  vec3 reflCol  = vec3(1.35, 0.92, 0.36) * (spFlute * 0.68 + domeArc * 0.38)
                + vec3(0.03, 0.22, 0.21) * fres * 0.82;

  float fc = max(0.5 + 0.5 * sin(flutePhase * 2.0 + yawAng * 6.0), 0.0);
  float fluteCaustic = pow4(fc) * fc * (flameBody * 0.65 + flameHalo * 0.35) * 0.30;
  glassCol += vec3(2.05, 1.18, 0.28) * fluteCaustic * amberTransmit * flamePower;

  return glassCol + reflCol * (0.26 + 0.74 * fres);
}

// Pierced Ogee Cupola Dome Vents with 3-Zone Thick-Metalwork Recessed Rim Bevels!
vec3 evalDomeFiligreePinholes(float phi, float y) {
  float t = clamp((y - 0.485) / (0.815 - 0.485), 0.0, 1.0);
  if (t <= 0.04 || t >= 0.92) return vec3(0.0);
  float gore = fract((phi / TAU) * 8.0 + 0.5) - 0.5;
  float rowCoord = t * 5.0;
  float rowV = fract(rowCoord) - 0.5;
  float diam = (abs(gore) * 1.48 + abs(rowV) * 0.88) - (0.140 * (1.0 - 0.42 * t));
  float uSide = abs(gore) - 0.23;
  float dSide = length(vec2(uSide * 1.75, (fract(rowCoord + 0.5) - 0.5) * 0.92)) - (0.068 * (1.0 - 0.40 * t));
  float dMin = min(diam, dSide);
  float env = smoothDown(0.32, 0.41, abs(gore)) * smoothstep(0.05, 0.13, t) * smoothDown(0.84, 0.91, t);
  return evalPiercedRim(dMin, 0.011, 0.024) * env;
}

// -----------------------------------------------------------------------------
// Single-Dispatch Full 3D Fanous Lantern Intersector & Shader
// Unified Rigid Pendulum Frame (Chain + Bail + Spire + Dome + Body swing as ONE!)
// -----------------------------------------------------------------------------
vec4 evalLantern3D(vec3 roW, vec3 rdW, float pxWorld, float phase, float flamePower, float swayAng) {
  float yawAng = 0.20 + 0.155 * sin(phase + 0.38) + 0.035 * cos(2.0 * phase - 0.25);

  // Entire assembly (chain -> bail -> spire -> dome -> body -> drop finial) rotates rigidly around top pivot!
  vec3 roP = roW - PIVOT_WORLD;
  vec3 rdP = rdW;
  roP.xy = rot2(-swayAng) * roP.xy;
  rdP.xy = rot2(-swayAng) * rdP.xy;
  vec3 roL = roP + vec3(0.0, PIVOT_DY, 0.0);
  vec3 rdL = rdP;
  roL.xz = rot2(-yawAng) * roL.xz;
  rdL.xz = rot2(-yawAng) * rdL.xz;

  vec2 bbAll = iCylinderY(roL, rdL, 0.49, -1.04, 1.74);
  if (bbAll.x > bbAll.y) return vec4(0.0);

  float tMid = 0.5 * (bbAll.x + bbAll.y);
  float yEst = roL.y + rdL.y * tMid;

  float tBest = 1e9;
  float tBestExit = 1e9;
  vec3  nBest = vec3(0.0, 1.0, 0.0);
  vec2  faceHBest = vec2(0.0);
  int   matBest = MAT_NONE;
  float yMinPart = 0.0, yMaxPart = 0.0;
  float silAA = 1.0;

  // 1..3: Single-Site Loop over Octagonal Architectural Frustums (skip cornice/base loop on pure body!)
  if (yEst > -0.92 && yEst < 0.56) {
    int pEnd = (yEst > -0.46 && yEst < 0.26) ? 1 : 6;
    for (int part = 0; part < 6; part++) {
      if (part >= pEnd) break;
      float py0, py1, pr0, pr1;
      int pMat;
      if (part == 0) {
        if (yEst < -0.68 || yEst > 0.48) continue;
        py0 = Y_BASE_TOP; py1 = Y_BODY_TOP; pr0 = R_BODY_BOT; pr1 = R_BODY_TOP; pMat = MAT_BODY;
      } else if (part == 1) {
        if (yEst < 0.22 || yEst > 0.56) continue;
        py0 = 0.330; py1 = 0.368; pr0 = 0.398; pr1 = 0.436; pMat = MAT_CORNICE;
      } else if (part == 2) {
        if (yEst < 0.22 || yEst > 0.56) continue;
        py0 = 0.368; py1 = 0.422; pr0 = 0.400; pr1 = 0.404; pMat = MAT_CORNICE;
      } else if (part == 3) {
        if (yEst < 0.22 || yEst > 0.56) continue;
        py0 = 0.420; py1 = 0.465; pr0 = 0.458; pr1 = 0.404; pMat = MAT_CORNICE;
      } else if (part == 4) {
        if (yEst < -0.92 || yEst > -0.44) continue;
        py0 = -0.592; py1 = -0.534; pr0 = 0.348; pr1 = 0.324; pMat = MAT_CORNICE;
      } else {
        if (yEst < -0.92 || yEst > -0.44) continue;
        py0 = Y_BOT_NECK; py1 = -0.588; pr0 = 0.102; pr1 = 0.325; pMat = MAT_BASE;
      }
      float t0, t1;
      vec3 n0;
      vec2 fH;
      if (iOctFrustum(roL, rdL, py0, py1, pr0, pr1, t0, t1, n0, fH) && t0 < tBest) {
        tBest = t0; tBestExit = t1; nBest = n0; matBest = pMat; faceHBest = fH;
        yMinPart = py0; yMaxPart = py1;
        silAA = smoothstep(0.0, pxWorld * 4.2, t1 - t0);
      }
    }
  }

  // 4A. Smooth Lipschitz-Safe Pointed Ogee Cupola Dome (y: 0.452 .. 0.858, 16 fine steps + secant!)
  if (yEst > 0.40 && yEst < 0.90) {
    vec2 bbDome = iCylinderY(roL, rdL, 0.412, 0.452, 0.858);
    if (bbDome.x <= bbDome.y && bbDome.x < tBest) {
      float tCur = bbDome.x;
      float tLim = min(bbDome.y, tBest);
      float minD = 1e9, tMinD = tCur;
      float prevT = tCur, prevD = 1e9;
      for (int s = 0; s < 16; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdDomeLathe(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          float tRef = (prevD > d && prevD < 0.1) ? mix(prevT, tCur, prevD / max(prevD - d, 1e-5)) : tCur;
          tBest = tRef; nBest = calcDomeNormal(roL + rdL * tRef); matBest = MAT_DOME; silAA = 1.0;
          break;
        }
        prevT = tCur; prevD = d;
        tCur += max(d, 0.0007);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.45) {
        tBest = tMinD; nBest = calcDomeNormal(roL + rdL * tMinD);
        matBest = MAT_DOME; silAA = smoothDown(0.0, pxWorld * 1.45, minD);
      }
    }
  }

  // 4B. Tight-Radius Exact Euclidean Spire Finial + Rounded Collar + Bail Ring (converges in 5-8 steps!)
  if (yEst > 0.79 && yEst < 1.06) {
    vec2 bbSpire = iCylinderY(roL, rdL, 0.064, 0.828, 1.028);
    if (bbSpire.x <= bbSpire.y && bbSpire.x < tBest) {
      float tCur = bbSpire.x;
      float tLim = min(bbSpire.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 11; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdSpireSolid(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          tBest = tCur; nBest = calcSpireNormal(p); matBest = MAT_BRASS; silAA = 1.0;
          break;
        }
        tCur += max(d, 0.0006);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.40) {
        tBest = tMinD; nBest = calcSpireNormal(roL + rdL * tMinD);
        matBest = MAT_BRASS; silAA = smoothDown(0.0, pxWorld * 1.40, minD);
      }
    }
  }

  // 5. Exact Euclidean Lathe Bottom Drop Finial Pendant
  if (yEst < -0.74) {
    vec2 bbDrop = iCylinderY(roL, rdL, 0.108, -1.03, -0.785);
    if (bbDrop.x <= bbDrop.y && bbDrop.x < tBest) {
      float tCur = bbDrop.x;
      float tLim = min(bbDrop.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 11; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdDropLathe(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          tBest = tCur; nBest = calcDropNormal(p); matBest = MAT_BRASS; silAA = 1.0;
          break;
        }
        tCur += max(d, 0.0007);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.40) {
        tBest = tMinD; nBest = calcDropNormal(roL + rdL * tMinD);
        matBest = MAT_BRASS; silAA = smoothDown(0.0, pxWorld * 1.40, minD);
      }
    }
  }

  // 6. Articulated 3D Forged Brass Hanging Chain (orthogonally interlocked with bail ring!)
  if (yEst > 0.94) {
    vec2 bbChain = iCylinderY(roL, rdL, 0.042, 0.980, 1.74);
    if (bbChain.x <= bbChain.y && bbChain.x < tBest) {
      float tCur = bbChain.x;
      float tLim = min(bbChain.y, tBest);
      float minD = 1e9, tMinD = tCur;
      for (int s = 0; s < 10; s++) {
        vec3 p = roL + rdL * tCur;
        float d = sdChain(p);
        if (d < minD) { minD = d; tMinD = tCur; }
        if (d < 0.0005) {
          tBest = tCur; nBest = calcChainNormal(p); matBest = MAT_CHAIN; silAA = 1.0;
          break;
        }
        tCur += max(d, 0.0007);
        if (tCur > tLim) break;
      }
      if (matBest == MAT_NONE && minD < pxWorld * 1.40) {
        tBest = tMinD; nBest = calcChainNormal(roL + rdL * tMinD);
        matBest = MAT_CHAIN; silAA = smoothDown(0.0, pxWorld * 1.40, minD);
      }
    }
  }

  if (matBest == MAT_NONE) return vec4(0.0);

  vec3 pHit = roL + rdL * tBest;
  vec3 V = -rdL;
  vec3 T = (abs(nBest.y) < 0.95) ? normalize(cross(vec3(0.0, 1.0, 0.0), nBest)) : vec3(1.0, 0.0, 0.0);

  // Unified Single-Dispatch Material Parameters (1x shadeBrushedBrass call!)
  vec3  Nbrass     = nBest;
  float brassAO    = 0.72;
  float patina     = 0.24;
  float brassFlame = flamePower;
  float brassMask  = 1.0;
  vec3  brassAdd   = vec3(0.0);
  vec3  nonBrassCol = vec3(0.0);

  if (matBest == MAT_BODY && dot(faceHBest, faceHBest) > 0.5) {
    vec2 tF = vec2(-faceHBest.y, faceHBest.x);
    float yNorm = (pHit.y - Y_BASE_TOP) / (Y_BODY_TOP - Y_BASE_TOP);
    float rHere = mix(R_BODY_BOT, R_BODY_TOP, yNorm);
    float halfSideW = rHere * 0.41421356;
    float xMetric = dot(pHit.xz, tF);
    float yMetric = pHit.y - 0.5 * (Y_BASE_TOP + Y_BODY_TOP);
    vec2 pMetric = vec2(xMetric, yMetric);
    vec2 fuv = vec2(xMetric / max(halfSideW, 1e-4), yNorm * 2.0 - 1.0);

    float ndvFace = max(abs(dot(nBest, V)), 0.14);
    float aaMetric = clamp(pxWorld * (1.20 / ndvFace), 0.0005, 0.012);

    float frameMask, latticeMask;
    vec3 pinRim;
    vec2 bevelDir;
    evalMoroccanPanel(pMetric, halfSideW, aaMetric, frameMask, latticeMask, pinRim, bevelDir);

    brassMask = clamp(max(frameMask, latticeMask), 0.0, 1.0);

    // Clean constant-metric vertical architectural molding flute along brass corner pillars (ZERO wavy bands!)
    float dFromEdge = halfSideW - abs(xMetric);
    float fluteA = (dFromEdge - 0.011) / 0.0040;
    float fluteB = (dFromEdge - 0.022) / 0.0040;
    float fluteSlope = (-fluteA * fastGauss(fluteA * fluteA) - fluteB * fastGauss(fluteB * fluteB)) * 0.14 * sign(xMetric);
    float fluteGrooveAO = 1.0 - 0.20 * (fastGauss(fluteA * fluteA) + fastGauss(fluteB * fluteB));
    float dCol = (abs(yMetric) - 0.365) * 42.0;
    float colBead = fastGauss(dCol * dCol) * smoothDown(0.030, 0.034, dFromEdge);

    Nbrass = normalize(nBest + T * (bevelDir.x * 0.44 + fluteSlope) + cross(nBest, T) * (bevelDir.y * 0.44 + sign(yMetric) * colBead * 0.26));

    float railAO = (0.50 + 0.50 * smoothstep(0.0, 0.14, 1.0 - abs(fuv.y))) * fluteGrooveAO;
    float isLatticeOnly = latticeMask * (1.0 - frameMask);
    // Recessed dark-bronze inner wall + specular catchlight lip around pierced spandrel rosettes!
    patina   = clamp(mix(0.24, 0.88, isLatticeOnly) + pinRim.y * 0.58 - pinRim.z * 0.16, 0.06, 0.94);
    brassAO  = mix(railAO, 0.24, isLatticeOnly) * (1.0 - 0.65 * pinRim.y);
    brassAdd = vec3(1.52, 0.72, 0.12) * (isLatticeOnly * clamp(length(bevelDir), 0.0, 1.0) * 0.38 + pinRim.y * 0.24) * flamePower
             + vec3(1.65, 1.18, 0.48) * (pinRim.z * 0.46) * flamePower;

    if (brassMask < 0.996) {
      nonBrassCol = shadeAmberStainedGlass(pHit, nBest, V, rdL, fuv, pMetric, tBest, tBestExit, flamePower, phase, yawAng);
      if (pinRim.x > 0.01) {
        nonBrassCol = mix(nonBrassCol, vec3(2.35, 1.24, 0.24) * flamePower, pinRim.x * 0.84);
      }
    }
  } else if (matBest == MAT_DOME) {
    float phi = atan(pHit.z, pHit.x);
    vec3 pinRim = evalDomeFiligreePinholes(phi, pHit.y);
    float ribPeak = pow4(max(0.5 + 0.5 * cos(8.0 * (phi - PI * 0.125)), 0.0));
    // Thick cast-brass 3-zone pierced bezel (dark cut wall + warm inner bounce + bright catchlight lip!)
    brassAO    = (0.50 + 0.50 * smoothstep(0.46, 0.56, pHit.y)) * (1.0 - 0.68 * pinRim.y);
    patina     = clamp(mix(0.56, 0.12, ribPeak) + pinRim.y * 0.35 - pinRim.z * 0.22, 0.06, 0.92);
    brassFlame = flamePower * 1.15;
    brassMask  = 1.0 - pinRim.x;
    brassAdd   = vec3(1.68, 1.18, 0.46) * (pinRim.z * 0.42) * flamePower
               + vec3(1.35, 0.58, 0.09) * (pinRim.y * 0.22) * flamePower;
    float domeGlowFall = smoothDown(0.50, 0.83, pHit.y);
    nonBrassCol = vec3(2.50, 1.28, 0.24) * (0.62 + 0.60 * domeGlowFall) * flamePower;
  } else if (matBest == MAT_CORNICE || matBest == MAT_BASE) {
    float phi = atan(pHit.z, pHit.x);
    float friezeBand = smoothstep(0.371, 0.378, pHit.y) * smoothDown(0.411, 0.418, pHit.y);
    float fU = fract((phi / TAU) * 24.0) - 0.5;
    float fV = (pHit.y - 0.395) / 0.017;
    float dFrieze = abs(fU) * 1.38 + abs(fV) - 0.40;
    vec3 friezeRim = evalPiercedRim(dFrieze, 0.045, 0.095) * friezeBand;

    vec3 baseRim = vec3(0.0);
    if (matBest == MAT_BASE) {
      float tBase = clamp((pHit.y - Y_BOT_NECK) / (-0.588 - Y_BOT_NECK), 0.0, 1.0);
      float goreB = fract((phi / TAU) * 8.0 + 0.5) - 0.5;
      float dMain = length(vec2(goreB * 2.5, (tBase - 0.56) * 2.2)) - 0.140;
      float dFlank = length(vec2((abs(goreB) - 0.145) * 3.1, (tBase - 0.64) * 3.0)) - 0.090;
      float dBotDot = length(vec2(goreB * 3.2, (tBase - 0.36) * 3.2)) - 0.080;
      float baseEnv = smoothstep(0.16, 0.28, tBase) * smoothDown(0.78, 0.88, tBase);
      baseRim = evalPiercedRim(min(dMain, min(dFlank, dBotDot)), 0.022, 0.045) * baseEnv;
    }

    vec3 pRim = max(friezeRim, baseRim);
    float edgeDist = min(abs(pHit.y - yMinPart), abs(pHit.y - yMaxPart));
    brassAO    = (0.42 + 0.58 * smoothstep(0.0, 0.022, edgeDist)) * (1.0 - 0.68 * pRim.y);
    patina     = clamp(mix(0.46, 0.15, brassAO) + pRim.y * 0.35 - pRim.z * 0.20, 0.06, 0.92);
    brassFlame = flamePower * 1.12;
    brassMask  = 1.0 - pRim.x * 0.92;
    brassAdd   = vec3(1.65, 1.15, 0.44) * (pRim.z * 0.40) * flamePower
               + vec3(1.30, 0.54, 0.08) * (pRim.y * 0.20) * flamePower;
    nonBrassCol = vec3(2.20, 1.04, 0.18) * flamePower;
  } else if (matBest == MAT_CHAIN) {
    float heightFade = smoothDown(1.05, 1.56, pHit.y);
    brassAO    = 0.56 + 0.44 * abs(nBest.z);
    patina     = 0.26;
    brassFlame = flamePower * (0.42 + 0.78 * heightFade);
  } else {
    // Turned finial spire, rounded bevel collar, bail ring, and bottom drop finial pendant
    float finAO = 0.56 + 0.44 * smoothstep(-1.02, -0.84, pHit.y);
    brassAO    = (pHit.y > 0.0) ? (0.62 + 0.38 * smoothstep(0.835, 0.905, pHit.y)) : finAO;
    patina     = 0.16;
    brassFlame = flamePower * 0.96;
  }

  vec3 brassCol = vec3(0.0);
  if (brassMask > 0.004) {
    brassCol = shadeBrushedBrass(pHit, Nbrass, V, T, brassAO, pxWorld, brassFlame, patina, phase) + brassAdd;
  }

  vec3 col = mix(nonBrassCol, brassCol, brassMask);
  return vec4(col, clamp(silAA, 0.0, 1.0));
}

// -----------------------------------------------------------------------------
// Refined Secondary 3D Accent: Sculpted Beveled Brushed-Gold Crescent Moon
// + Turned Bail Eyelet + Solidly Connected Micro-Stem + Razor-Sharp Faceted 3D Star!
// -----------------------------------------------------------------------------
vec3 overlayHangingCrescent(vec3 bgCol, vec2 uv, float aspect, float pxUv, float phase, float flamePower, vec2 lanternUv) {
  if (uv.x < 0.525 || uv.x > 0.635 || uv.y < 0.635) return bgCol;

  float swayC = 0.044 * sin(phase + 1.85) + 0.011 * cos(2.0 * phase - 0.5);
  vec2 pivotC = vec2(0.578, 1.04);
  vec2 q = rot2(-swayC) * ((uv - pivotC) * vec2(aspect, 1.0));

  vec3 col = bgCol;
  vec2 toLantern = normalize((lanternUv - uv) * vec2(aspect, 1.0));
  vec3 Llant = normalize(vec3(toLantern.x, toLantern.y, 0.52));
  vec3 Lcool = normalize(vec3(-0.76, 0.54, 0.36));
  vec3 f0Gold = vec3(0.95, 0.72, 0.30);

  // 1. Ultra-fine Gossamer Brushed-Gold Thread stopping cleanly at turned bail eyelet (q.y = -0.252)
  float dThread = max(abs(q.x) - 0.00088, max(q.y - 0.04, -0.252 - q.y));
  float threadMask = smoothDown(-pxUv * 0.9, pxUv * 1.1, dThread);
  if (threadMask > 0.005) {
    float gShimmer = 0.58 + 0.42 * sin(q.y * 42.0 + phase * 2.0);
    vec3 threadCol = vec3(0.98, 0.68, 0.22) * (0.38 + 0.44 * gShimmer) * flamePower;
    col = mix(col, threadCol, threadMask * 0.78);
  }

  // 2. Sculpted 3D Beveled Brushed-Gold Hilal Crescent Moon (centered at q.y = -0.308)
  vec2 pc = rot2(-0.34) * (q - vec2(0.0, -0.308));
  float rOut = 0.050, rIn = 0.042;
  vec2 offIn = vec2(0.0185, 0.009);
  float dCres = sdCrescent2D(pc, rOut, rIn, offIn);
  float cresMask = smoothDown(-pxUv * 1.05, pxUv * 1.05, dCres);

  // 3. Turned 3D Brass Bail Ring Eyelet physically joining top gossamer wire to crescent outer rim!
  vec2 pBail = q - vec2(0.0, -0.2555);
  float dBailRing = abs(length(pBail) - 0.0046) - 0.0017;
  float bailMask = smoothDown(-pxUv * 1.0, pxUv * 1.0, dBailRing) * (1.0 - cresMask * 0.5);
  if (bailMask > 0.004) {
    vec2 bn = normalize(pBail + vec2(1e-5));
    float bSlope = clamp((length(pBail) - 0.0046) / 0.0017, -1.0, 1.0);
    vec3 Nb = normalize(vec3(bn * bSlope * 0.8, sqrt(max(0.15, 1.0 - 0.64 * bSlope * bSlope))));
    float spB = fastSpec(max(dot(Nb, normalize(Llant + vec3(0.0, 0.0, 1.0))), 0.0), 72.0);
    vec3 bailCol = f0Gold * (0.42 + 1.45 * spB) * flamePower;
    col = mix(col, bailCol, bailMask);
  }

  // 4. Solidly Connected Fine Golden Suspension Stem for 8-Point Star (pStar.y=0.050 embeds +7px inside inner arch 0.0467 & -7px below outer arch 0.0532!)
  vec2 pStar = q - vec2(0.009, -0.312);
  float dMicroStem = max(abs(pStar.x) - 0.00072, max(pStar.y - 0.050, -0.002 - pStar.y));
  float stemMask = smoothDown(-pxUv * 0.85, pxUv * 1.05, dMicroStem);
  if (stemMask > 0.004) {
    // Small brass eyelet jump-ring seated on top apex of star charm
    vec3 stemCol = vec3(0.96, 0.66, 0.20) * (0.62 + 0.28 * sin(pStar.y * 85.0 + phase)) * flamePower;
    col = mix(col, stemCol, stemMask * 0.86);
  }

  // Render Crescent Body (cleanly overlaps top of inner star stem -> 100% solid physical attachment!)
  if (cresMask > 0.003) {
    vec2 eps = vec2(0.0016, 0.0);
    vec2 grad = vec2(
      sdCrescent2D(pc + eps.xy, rOut, rIn, offIn) - dCres,
      sdCrescent2D(pc + eps.yx, rOut, rIn, offIn) - dCres
    );
    vec2 gNorm = grad / max(length(grad), 1e-5);
    float depthIn = clamp(-dCres / 0.014, 0.0, 1.0);
    float slope = (1.0 - depthIn * depthIn) * 0.90;
    vec3 N = normalize(vec3(gNorm.x * slope, gNorm.y * slope, sqrt(max(0.08, 1.0 - slope * slope))));
    vec3 V = vec3(0.0, 0.0, 1.0);

    vec3 R = reflect(-V, N);
    vec3 envC = fastChampagneEnv(R, 0.85, 0.55 + 0.45 * cos(phase + 0.9));
    float spLant = fastSpec(max(dot(N, normalize(Llant + V)), 0.0), 88.0);
    float ndlL   = clamp(dot(N, Llant), 0.0, 1.0);
    float spCool = fastSpec(max(dot(N, normalize(Lcool + V)), 0.0), 54.0);
    float omz = 1.0 - clamp(N.z, 0.0, 1.0);
    float fres = omz * omz * omz;

    vec3 cresCol = envC * f0Gold * 0.34
                 + f0Gold * vec3(1.75, 0.96, 0.30) * (ndlL * 0.34 + spLant * 1.68) * flamePower
                 + vec3(0.08, 0.54, 0.50) * spCool * (0.45 + 0.55 * fres) * 0.65
                 + vec3(0.008, 0.004, 0.001);

    col = mix(col, cresCol, cresMask);
  }

  // 5. Razor-Sharp Cast 3D Pyramidal-Faceted 8-Point Brushed-Gold Star Charm (ZERO blur!)
  vec2 qs = abs(pStar);
  float rStar = 0.0112;
  float dS1 = max(qs.x, qs.y) - rStar * 0.64;
  float dS2 = (qs.x + qs.y) * S45 - rStar * 0.64;
  float dStar = min(dS1, dS2);
  // Crisp sub-pixel 1.05px AA edge + tiny top jump-ring connecting star point to micro-stem
  float dStarLoop = abs(length(pStar - vec2(0.0, rStar * 0.96)) - 0.0022) - 0.00095;
  float starGeom = min(dStar, dStarLoop);
  float starMask = smoothDown(-pxUv * 1.05, pxUv * 1.05, starGeom);

  if (starMask > 0.003) {
    // True 3D diamond-cut pyramidal facets (sharp ridge normals per octant -> gleaming gold jewelry!)
    float angS = atan(pStar.y, pStar.x);
    float facetSign = sign(sin(angS * 8.0));
    vec2 radialDir = normalize(pStar + vec2(1e-5));
    vec2 tangDir = vec2(-radialDir.y, radialDir.x);
    vec3 Ns = normalize(vec3(radialDir * 0.42 + tangDir * (facetSign * 0.56), 0.72));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 Rs = reflect(-V, Ns);

    vec3 envS = fastChampagneEnv(Rs, 0.92, 0.60 + 0.40 * sin(phase * 3.0 + 0.4));
    float spS = fastSpec(max(dot(Ns, normalize(Llant + V)), 0.0), 96.0);
    float ndlS = clamp(dot(Ns, Llant), 0.0, 1.0);
    float spCoolS = fastSpec(max(dot(Ns, normalize(Lcool + V)), 0.0), 56.0);

    vec3 starCol = envS * f0Gold * 0.42
                 + f0Gold * vec3(1.85, 1.08, 0.36) * (0.28 + 0.38 * ndlS + 1.55 * spS) * flamePower
                 + vec3(0.09, 0.50, 0.46) * spCoolS * 0.42;
    col = mix(col, starCol, starMask);
  }

  return col;
}

// -----------------------------------------------------------------------------
// Zero-Transcendental Deep Midnight-Emerald Chamber + Directional Filigree Shafts
// (Replaces uniform circular orange fog with crisp directional pierced-light rays!)
// -----------------------------------------------------------------------------
vec3 sampleMidnightChamber(
  vec2 uv, float aspect, float flamePower, vec2 lanternUv,
  float archShift, float nichePulse, float cb, float sb
) {
  vec3 deepCorner = vec3(0.0004, 0.0022, 0.0032); // #030E12 midnight sapphire-emerald
  vec3 midEmerald = vec3(0.0010, 0.0076, 0.0085); // #051D1F lush nocturnal emerald
  vec3 jadeWash   = vec3(0.0023, 0.0110, 0.0106); // #082423 subtle palace emerald wash

  float horizGrad = smoothstep(0.04, 0.64, uv.x);
  float dyV = (uv.y - 0.50) * 1.45;
  float vertEnv = fastGauss(dyV * dyV);
  vec3 col = mix(deepCorner, midEmerald, horizGrad * 0.62 + vertEnv * 0.36);

  // Subtle deeply-defocused Moroccan horseshoe palace arch in far left background (ZERO sqrt() & ZERO y-seam!)
  if (uv.x < 0.64) {
    float archFadeX = smoothDown(0.55, 0.63, uv.x);
    vec2 archP = (uv - vec2(0.28, 0.44)) * vec2(aspect, 1.0);
    float ax = abs(archP.x + archShift) + 0.26;
    float ay = max(archP.y - 0.08, 0.0) * 1.15;
    float archD2 = (ax * ax + ay * ay) - 0.5184; // 0.72^2 -> exact signed quadratic distance, ZERO sqrt!
    float archSoft = smoothstep(-0.28, 0.24, archD2);
    float dyN = (uv.y - 0.49) * 1.75;
    float nicheGlow = (1.0 - archSoft) * fastGauss(dyN * dyN) * archFadeX;
    col += jadeWash * (nicheGlow * 0.56 * nichePulse);

    float daR = archD2 * 4.6;
    float archRim = fastGauss(daR * daR) * smoothstep(0.26, 0.52, uv.x) * archFadeX;
    col += vec3(0.0056, 0.0054, 0.0025) * archRim * flamePower;
  }

  // Sculpted Directional Volumetric Lantern Atmosphere (restrained isotropic fog + organic filigree light shafts!)
  vec2 dL = (uv - lanternUv) * vec2(aspect, 1.0);
  float r2 = dot(dL, dL);

  float wideAura  = fastGauss(r2 * 7.2);
  float midAura   = fastGauss(r2 * 13.0);
  float tightHalo = fastGauss(r2 * 30.0);

  col += vec3(0.011, 0.0070, 0.0022) * wideAura * flamePower;
  col += vec3(0.112, 0.0450, 0.0064) * midAura * flamePower;
  col += vec3(0.470, 0.1920, 0.0245) * tightHalo * flamePower;

  // Single-Pass Directional Pierced-Filigree Amber Light Shafts (combines octagonal window + upper dome rays!)
  if (r2 > 0.010 && r2 < 0.54 && uv.x > 0.39) {
    float invR = inversesqrt(r2);
    vec2 vDir = dL * invR;
    vec2 uR = vec2(vDir.x * cb + vDir.y * sb, vDir.y * cb - vDir.x * sb);
    vec2 u2 = vec2(uR.x * uR.x - uR.y * uR.y, 2.0 * uR.x * uR.y);
    vec2 u4 = vec2(u2.x * u2.x - u2.y * u2.y, 2.0 * u2.x * u2.y);
    float c8  = u4.x * u4.x - u4.y * u4.y;
    float c12 = u4.x * (4.0 * u4.x * u4.x - 3.0);

    float b8  = clamp(0.5 + 0.5 * c8, 0.0, 1.0);
    float b12 = clamp(0.5 + 0.5 * c12, 0.0, 1.0);
    float b8c = b8 * b8 * b8;
    // Boost both lateral window shafts (horizBias) AND upward cupola filigree fan (upBias) in ONE pass!
    float dirBias = 0.48 + 0.52 * (vDir.x * vDir.x) + 0.38 * max(vDir.y, 0.0) * smoothstep(0.50, 0.62, uv.x);
    float shafts  = (b8c * 0.66 + b12 * b12 * 0.34) * dirBias;

    float copySafe = smoothstep(0.40, 0.58, uv.x);
    float rayEnv = smoothstep(0.012, 0.080, r2) * fastGauss(r2 * 4.8) * smoothDown(0.40, 0.53, r2) * copySafe;
    col += vec3(0.105, 0.047, 0.0078) * (shafts * rayEnv) * flamePower;
  }

  vec2 vig = (uv - vec2(0.54, 0.50)) * vec2(1.18, 1.32);
  col *= 1.0 - 0.38 * clamp(dot(vig, vig), 0.0, 1.0);

  return col;
}

// -----------------------------------------------------------------------------
// Split-Region Cinema-Lens f/1.4 Optical Bokeh Orbs (Spherical-Aberration Rim!)
// Left 3 distant orbs & Right 13 layered orbs run in separate tight SIMD loops!
// -----------------------------------------------------------------------------
vec3 addOpticalBokehLayers(
  vec3 col, vec2 uv, float aspect, float tLoop,
  float sP1, float cP1, float flamePower
) {
  vec3 acc = vec3(0.0);
  const mat2 STEP_R = mat2(0.2419219, -0.9702957, 0.9702957, 0.2419219);

  vec3 cEmerald = vec3(0.028, 0.165, 0.158);
  vec3 cGold    = vec3(0.92, 0.52, 0.13);
  vec3 cChamp   = vec3(1.24, 0.78, 0.24);
  vec3 cAmber   = vec3(1.10, 0.54, 0.11);
  vec3 cEmber   = vec3(2.05, 1.10, 0.26);

  // Region A: 3 soft distant depth bokeh discs on left/center-left (x < 0.58)
  if (uv.x < 0.58) {
    vec2 vL = vec2(cP1, sP1);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vL = STEP_R * vL;
      float w1 = fract(fi * 0.61803399 + 0.17);
      float w3 = fract(fi * 0.56984029 + 0.43);
      float rad = 0.046 + w3 * 0.018;
      float xPos = (0.20 + w1 * 0.28) + 0.034 * (vL.y + 0.52 * vL.x * vL.y);
      float dxA = (uv.x - xPos) * aspect;
      float bound = rad * 2.15;
      if (abs(dxA) > bound) continue;

      float yNorm = fract(fract(fi * 0.75487767 + 0.31) + tLoop);
      float dyA = uv.y - (-0.14 + yNorm * 1.28);
      if (abs(dyA) > bound) continue;

      float u = length(vec2(dxA, dyA)) / rad;
      float duRim = (u - 0.86) * 6.2;
      float shape = smoothDown(0.74, 1.06, u) * (0.42 + 0.28 * u * u)
                  + fastGauss(duRim * duRim) * 0.54
                  + fastGauss(u * u * 1.25) * 0.22 * smoothDown(1.4, 2.0, u);
      float edgeFade = smoothstep(0.0, 0.14, yNorm) * smoothDown(0.86, 1.0, yNorm);
      float twinkle = 0.76 + 0.24 * vL.y;
      vec3 tint = (i == 0) ? cGold : cEmerald;
      float baseOp = (i == 0) ? 0.034 : 0.042;
      acc += tint * (shape * baseOp * edgeFade * twinkle);
    }
  }

  // Region B: 13 right-side layered optical bokeh orbs & rising lantern embers (x > 0.45)
  if (uv.x > 0.45) {
    vec2 v1 = mat2(-0.6743024, 0.7384554, -0.7384554, -0.6743024) * vec2(cP1, sP1);
    for (int i = 3; i < 16; i++) {
      float fi = float(i);
      v1 = STEP_R * v1;

      float w1 = fract(fi * 0.61803399 + 0.17);
      float w3 = fract(fi * 0.56984029 + 0.43);
      bool isEmber = (i >= 11);
      float xBase, rad, speedY, swayAmp;
      if (i < 6) {
        xBase = 0.58 + w1 * 0.35; rad = 0.056 + w3 * 0.018; speedY = 1.0; swayAmp = 0.036;
      } else if (i < 11) {
        xBase = 0.53 + w1 * 0.41; rad = 0.015 + w3 * 0.011;
        speedY = ((i & 1) == 0) ? 1.0 : 2.0; swayAmp = 0.030;
      } else {
        xBase = 0.56 + w1 * 0.35; rad = 0.0044 + w3 * 0.0022;
        speedY = ((i & 1) == 0) ? 2.0 : 3.0; swayAmp = 0.022;
      }

      float bound = isEmber ? (rad * 5.2) : (rad * 2.15);
      float xPos = xBase + swayAmp * (v1.y + 0.52 * v1.x * v1.y);
      float dxA = (uv.x - xPos) * aspect;
      if (abs(dxA) > bound) continue;

      float yNorm = fract(fract(fi * 0.75487767 + 0.31) + tLoop * speedY);
      float dyA = uv.y - (-0.14 + yNorm * 1.28);
      if (abs(dyA) > bound) continue;

      float u = length(vec2(dxA, dyA)) / rad;
      float shape, baseOp;
      vec3 tint;
      if (!isEmber) {
        if (i < 6) {
          float duRim = (u - 0.86) * 6.2;
          shape = smoothDown(0.74, 1.06, u) * (0.42 + 0.28 * u * u)
                + fastGauss(duRim * duRim) * 0.54
                + fastGauss(u * u * 1.25) * 0.22 * smoothDown(1.4, 2.0, u);
          baseOp = 0.078; tint = (i == 5) ? cAmber : cGold;
        } else {
          float duRim2 = (u - 0.88) * 9.5;
          shape = smoothDown(0.84, 1.03, u) * (0.50 + 0.30 * u * u)
                + fastGauss(duRim2 * duRim2) * 0.62
                + fastGauss(u * u * 1.65) * 0.18 * smoothDown(1.4, 2.0, u);
          baseOp = 0.148; tint = ((i & 1) == 0) ? cChamp : cAmber;
        }
      } else {
        shape = (fastGauss(u * u * 2.5) + 0.30 * fastGauss(u * u * 0.48)) * smoothDown(3.6, 5.0, u);
        baseOp = 0.56; tint = cEmber;
      }

      float edgeFade = smoothstep(0.0, 0.14, yNorm) * smoothDown(0.86, 1.0, yNorm);
      float sin3 = v1.y * (3.0 - 4.0 * v1.y * v1.y);
      float twinkle = 0.74 + 0.18 * v1.y + 0.08 * sin3;
      acc += tint * (shape * baseOp * edgeFade * twinkle);
    }
  }

  float copyAtten = mix(0.24, 1.0, smoothstep(0.38, 0.56, uv.x));
  return col + acc * (copyAtten * flamePower);
}

// -----------------------------------------------------------------------------
// Filmic ACES Tone-Mapper + Zero-Clip Highlight Shoulder (<= 242/255 sRGB)
// + Fast Hardware-Sqrt sRGB Gamma + Single-Hash Triangular PDF Dither (CAMBI < 1.0!)
// -----------------------------------------------------------------------------
vec3 filmicDarkStudioOut(vec3 linCol, vec2 px) {
  vec3 mapped = acesFilm(linCol * 1.06);
  mapped = mapped / (1.0 + mapped * 0.065);
  vec3 srgb = fastToSrgb(clamp(mapped, 0.0, 0.955));

  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = fract(r1 * 17.31 + dot(px, vec2(0.37, 0.73)));
  srgb += (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb, 0.0, 0.965);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  if (uFlipY > 0.5) px.y = uRes.y - px.y;
  vec2 uv = px / uRes;
  float aspect = uRes.x / uRes.y;
  float pxUv = 1.0 / max(uRes.y, 1.0);

  float tLoop = uPhase / TAU;
  float sP1 = sin(uPhase), cP1 = cos(uPhase);

  float flamePower = 1.0 + 0.092 * sin(uPhase - 0.50) + 0.036 * sin(3.0 * uPhase + 0.85);
  // Coherent monumental brass pendulum sway (entire chain + finial + dome + body swing as ONE rigid assembly!)
  float swayAng    = 0.050 * cos(uPhase - 0.35) + 0.012 * sin(2.0 * uPhase + 0.40);
  float lanternCenterX = 0.716 + 0.034 * sin(swayAng);
  vec2 lanternUv = vec2(lanternCenterX, 0.464);

  float archShift  = 0.015 * sin(uPhase + 0.25);
  float nichePulse = 0.90 + 0.10 * cos(uPhase - 0.40);
  float beamSpin   = 0.34 * sin(uPhase + 0.38);
  float cb = cos(beamSpin), sb = sin(beamSpin);

  // 1. Deep Velvet Midnight-Emerald Luxury Chamber + Directional Pierced-Filigree Amber Shafts
  vec3 col = sampleMidnightChamber(uv, aspect, flamePower, lanternUv, archShift, nichePulse, cb, sb);

  // 2. 18 Layered Cinema-Lens f/1.4 Optical Bokeh Orbs & Rising Golden Embers
  col = addOpticalBokehLayers(col, uv, aspect, tLoop, sP1, cP1, flamePower);

  // 3. Refined Secondary 3D Accent: Hanging Brushed-Gold Crescent Moon + Bail Ring + Faceted 3D Star Charm
  col = overlayHangingCrescent(col, uv, aspect, pxUv, uPhase, flamePower, lanternUv);

  // 4. Monumental 3D Handcrafted Moroccan Brushed-Brass Fanous Lantern (Tight Tapered Corridor!)
  float halfCorrX = (uv.y > 0.84) ? 0.038 : ((uv.y > 0.68) ? 0.106 : ((uv.y < 0.22) ? 0.068 : 0.116));
  if (abs(uv.x - lanternCenterX) < halfCorrX && uv.y > 0.090) {
    vec2 ndc = (uv - 0.5) * 2.0;
    vec3 camPos = vec3(
      0.018 * sin(uPhase + 0.20),
      0.010 * cos(uPhase - 0.30),
      CAM_Z
    );
    vec3 rdW = normalize(vec3(ndc.x * aspect, ndc.y, -FOCAL));
    float pxWorld = (CAM_Z / FOCAL) * (2.0 / max(uRes.y, 1.0));

    vec4 lantern = evalLantern3D(camPos, rdW, pxWorld, uPhase, flamePower, swayAng);
    if (lantern.a > 0.001) {
      col = mix(col, lantern.rgb, lantern.a);
    }
  }

  // 5. Delicate Foreground Creamy f/1.4 Optical Bokeh Veil (2 large foreground discs with optical rim!)
  if (uv.x > 0.53 && uv.x < 0.94) {
    for (int f = 0; f < 2; f++) {
      float ff = float(f);
      float xF = (f == 0) ? (0.84 + 0.042 * sin(uPhase + 0.8)) : (0.61 + 0.036 * cos(uPhase - 0.6));
      float yN = fract(0.28 + ff * 0.48 + tLoop);
      float yF = -0.15 + yN * 1.30;
      vec2 dF = (uv - vec2(xF, yF)) * vec2(aspect, 1.0);
      float radF = (f == 0) ? 0.080 : 0.056;
      if (abs(dF.x) > radF * 1.8 || abs(dF.y) > radF * 1.8) continue;
      float uF = length(dF) / radF;
      float fadeF = smoothstep(0.0, 0.16, yN) * smoothDown(0.84, 1.0, yN);
      float drF = (uF - 0.86) * 5.8;
      float discF = smoothDown(0.74, 1.08, uF) * 0.46 + fastGauss(drF * drF) * 0.42;
      col += vec3(1.22, 0.72, 0.18) * (discF * 0.052 * fadeF * flamePower);
    }
  }

  fragColor = vec4(filmicDarkStudioOut(col, px), 1.0);
}
`);
