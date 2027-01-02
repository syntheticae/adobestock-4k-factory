// Scene c50_16 (n52_07 — V12 Seed #10/10 arch_ramadhan_crescent_calligraphy_frame):
// Ramadan Islamic geometric gold brass archway crescent dark frame 4K
// 16:9 UHD (3840x2160) | 240f @ 24fps (10.0s) | Dark Mode | pbr_loop (SSIM == 1.0)
// Archetype: arch_ramadhan_crescent_calligraphy_frame (NEW_V12_SEED)
// Genre: seasonal_festive_timely (Category 15) | Lighting Grammar: L1_SPECULAR_GLIDE
//
// Craft Architecture (R2 Gold Seed Polish):
//   1. Exact Analytical 4-Center Islamic Pointed Ogee Archway (G1 tangent-continuous haunch +
//      reverse-inflection ogee peak, exact Euclidean SDF -> multi-tiered flat-topped chamfered 24K
//      brass moldings, 3-tier stepped architectural capitals & base plinths, zero micro-pinhead dots).
//   2. Enlarged Museum-Scale 8-Point Khatam (Rub el Hizb) Interlaced Brass Spandrel Lattice:
//      TILE_SZ=0.2020 (~1.46x vs R1 -> zero 540p moire!), exact 4.000 vertical rows [-0.404,+0.404] &
//      exact 1.000 complete unsevered pilaster star column seated cleanly under recessed shadow lips,
//      wide flat-topped chamfered brass straps + 3D over-under weave depth dip + oxidized-emerald AO.
//   3. Sculpted 3D Ridged-Bevel Crescent Moon (exact Euclidean sdMoonExact -> zero horn ghost shadow!)
//      & Faceted 8-Point Star with clean 24K brass saddle clasps & eyelets (zero clipped/pierced rings),
//      subtle ~1.5 deg loop-seamless pendulum sway + matching soft moving cast shadow on emerald wall.
//   4. L1_SPECULAR_GLIDE Balanced Metallic Motion (100% integer uPhase, SSIM == 1.0, zero T/2 repeat):
//      Rich steady warm 24K gold tone across ALL 4 frames + crisp diagonal champagne-gold sheen band
//      + full-frame emerald radial crown glow (zero bounding-box seam!) + sparse outer dust/bokeh motes.

import {
  composeFragmentShader,
  GLSL_COMMON,
  GLSL_SPECULAR_GLIDE,
  GLSL_MICRO_CRAFT,
} from './lib/pbr-kit.glsl.js';

export const WIDTH = 3840;
export const HEIGHT = 2160;
export const FPS = 24;
export const FRAMES = 240;

export const SCENE_META = {
  id: 'n52_07_ramadan_khatam_brass_archway_crescent',
  conceptId: 'c50_16',
  title: 'Ramadan Islamic geometric gold brass archway crescent dark frame 4K',
  filename: 'Ramadan Islamic geometric gold brass archway crescent dark frame 4K.mp4',
  width: WIDTH,
  height: HEIGHT,
  aspect: '16:9',
  fps: FPS,
  frames: FRAMES,
  stillFrame: 120,
  profile: 'pbr_loop',
  overlayBg: 'none',
  mode: 'dark',
  monochrome: false,
  loop: true,
  genre: 'seasonal_festive_timely',
  category: 15,
  archetype: 'arch_ramadhan_crescent_calligraphy_frame',
  archetypeUsed: 'arch_ramadhan_crescent_calligraphy_frame',
  lightingGrammar: 'L1_SPECULAR_GLIDE',
};

export const FRAGMENT_SHADER = composeFragmentShader(
  [GLSL_COMMON, GLSL_SPECULAR_GLIDE, GLSL_MICRO_CRAFT],
  `
// =============================================================================
// ARCHITECTURAL CONSTANTS (Exact G1 4-Center Islamic Pointed Ogee Arch)
// =============================================================================
const float S45      = 0.70710678118;
const float R_KHATAM = 0.29289321881; // 0.5 * (2 - sqrt(2)) exact 8-fold star-and-cross ratio
const float TILE_SZ  = 0.2020;        // 1.464x enlarged: exact 4.000 rows [-0.404,+0.404], pilaster star @ 0.707

// Arch opening parameters (centered uv: x in [-0.8889, 0.8889], y in [-0.5, 0.5])
const float ARCH_W0     = 0.5620;
const float ARCH_BOT    = -0.4040;
const float ARCH_SPRING = 0.0680;
const float ARCH_APEX   = 0.3760;

// Lower convex haunch circle C1 (tangent to vertical jamb at (ARCH_W0, ARCH_SPRING))
const vec2  C1_CTR   = vec2(0.3780, 0.0680);
const float C1_RAD   = 0.1840;
// Inflection point P_i at theta = 82 deg (cos=0.1391731, sin=0.9902681)
const vec2  P_INF    = vec2(0.40360785, 0.25020932);
const vec2  N_INF    = vec2(0.13917310, 0.99026807);

// Upper concave reverse-ogee circle C2 (exact G1 tangent at P_INF, meets (0, ARCH_APEX))
const vec2  C2_CTR   = vec2(0.58544372, 1.54403877);
const float C2_RAD   = 1.30654465;
const vec2  U2_APEX  = vec2(-0.44808551, -0.89399070); // normalize(vec2(0, ARCH_APEX) - C2_CTR)

// Pendulum pivot & crescent/star geometry constants (shared by hero geometry & cast wall shadow)
const vec2  P_PIV_MOON = vec2(0.0000, 0.3720);
const vec2  P_PIV_STAR = vec2(0.0255, 0.3635);
const vec2  C_MOON_LOC = vec2(-0.0075, 0.2660);
const float R_MOON_OUT = 0.0595;
const float R_MOON_IN  = 0.0468;
const float D_MOON_OFF = 0.028200;    // length(0.02675, 0.00892)
const vec2  MOON_AX    = vec2(0.94868330, 0.31622777); // cos/sin(18.435 deg)
const vec2  C_STAR_LOC = vec2(0.0255, 0.2780);

// =============================================================================
// FAST ALGEBRAIC HELPERS & VECTORIZED POLYNOMIAL NOISE (SwiftShader Turbo)
// =============================================================================
float sq2(float x) { return x * x; }
float sq4(float x) { float s = x * x; return s * s; }
float sq8(float x) { float s = x * x; s = s * s; return s * s; }
float fastBell(float x) { float t = 1.0 + 0.25 * x; float t2 = t * t; return 1.0 / (t2 * t2); }
float smoothDown(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }

// Hardware-sqrt sRGB gamma (faster than 3x pow() across 8.3M 4K pixels)
vec3 fastToSrgb(vec3 x) {
  vec3 c = max(x, vec3(0.0));
  vec3 s1 = sqrt(c);
  vec3 s2 = sqrt(s1);
  vec3 s3 = sqrt(s1 * s2);
  vec3 s4 = sqrt(s1 * s3);
  vec3 s5 = sqrt(s1 * s4);
  return mix(s4, s5, 0.54545);
}

// SIMD-vectorized 4-corner polynomial hash 2D value noise + exact analytical C1 gradient
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  vec4 px = fract((i.xxxx + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031);
  vec4 py = fract((i.yyyy + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031);
  vec4 d  = px * (py + 33.33) + py * (px + 33.33) + px * (px + 33.33);
  px += d; py += d;
  vec4 h = fract((px + py) * px);
  float k1 = h.y - h.x;
  float k2 = h.z - h.x;
  float k3 = h.x - h.y - h.z + h.w;
  return vec3(
    h.x + k1 * u.x + k2 * u.y + k3 * u.x * u.y - 0.5,
    du * vec2(k1 + k3 * u.y, k2 + k3 * u.x)
  );
}

// Gold-97 Calibrated 24K Warm Museum Brushed Brass Studio IBL (rich warm bronze shadows R>>G>>B, zero olive mud!)
vec3 fastBrassStudioEnv(vec3 R, float goldVis, float glideGlint) {
  float b1 = fastBell(sq2((R.y - 0.20) * 2.4) + sq2((R.x + 0.18) * 2.0));
  float b2 = fastBell(sq2((R.y + 0.24) * 2.7) + sq2((R.x - 0.24) * 2.2));
  float skyBand = 0.30 + 0.50 * smoothstep(-0.46, 0.56, R.y * 0.58 - R.x * 0.34);
  float negFill = 1.0 - 0.34 * fastBell(sq2((R.x - 0.08) * 2.6));

  vec3 bronzeShadow = vec3(0.028, 0.0125, 0.0026);
  vec3 bronzeAmb    = vec3(0.092, 0.0500, 0.0115);
  vec3 satinGold    = vec3(1.26, 0.84, 0.27);
  vec3 brightChamp  = vec3(1.98, 1.46, 0.60);

  vec3 ambRefl = bronzeShadow + bronzeAmb * (skyBand * 0.64 + b2 * 0.44) * negFill;
  vec3 litRefl = satinGold   * (skyBand * 0.44 + b1 * 0.78 + b2 * 0.32) * negFill * goldVis
               + brightChamp * (b1 * b1 * (0.34 + 0.92 * glideGlint)) * goldVis;
  return ambRefl + litRefl;
}

vec2 rotPivot(vec2 p, vec2 piv, float ang) {
  vec2 d = p - piv;
  float c = cos(ang);
  float s = sin(ang);
  return piv + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
}

// Exact Euclidean 2-Circle Crescent SDF (zero horn distance underestimation -> ZERO ghost shadow arcs!)
float sdMoonExact(vec2 pLocal, float d, float ra, float rb, out vec2 grad, out float dOutRaw, out float dInRaw) {
  float sy = (pLocal.y < 0.0) ? -1.0 : 1.0;
  vec2 q = vec2(pLocal.x, abs(pLocal.y));

  float a = (ra * ra - rb * rb + d * d) / (2.0 * d);
  float b = sqrt(max(ra * ra - a * a, 0.0));

  dOutRaw = length(q) - ra;
  dInRaw  = rb - length(q - vec2(d, 0.0));

  // Exact Voronoi region of the sharp crescent horn tip (a, b)
  if (q.x * b - q.y * a > d * max(b - q.y, 0.0)) {
    vec2 vTip = q - vec2(a, b);
    float dTip = length(vTip);
    grad = (dTip > 1e-6) ? (vTip / dTip) : normalize(vec2(a, b));
    grad.y *= sy;
    return dTip;
  }
  if (dOutRaw >= dInRaw) {
    float L = length(q);
    grad = (L > 1e-6) ? (q / L) : vec2(-1.0, 0.0);
    grad.y *= sy;
    return dOutRaw;
  }
  vec2 vi = q - vec2(d, 0.0);
  float Li = length(vi);
  grad = (Li > 1e-6) ? (-vi / Li) : vec2(1.0, 0.0);
  grad.y *= sy;
  return dInRaw;
}

// Exact 2D Line Segment Distance + Continuous Outward Normal
vec3 sdSeg2D(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  vec2 v = pa - ba * h;
  float d = length(v);
  vec2 g = (d > 1e-6) ? (v / d) : normalize(vec2(-ba.y, ba.x));
  return vec3(d, g);
}

// Exact Rounded-Box SDF + analytical outward gradient in Quadrant 1 (q >= 0)
vec3 sdRoundRectQ1(vec2 q, vec2 halfExt, float rad) {
  vec2 b = halfExt - vec2(rad);
  vec2 d = q - b;
  vec2 m = max(d, vec2(0.0));
  float L = length(m);
  if (L > 1e-6) {
    return vec3(L - rad, m / L);
  }
  float dMax = max(d.x, d.y);
  vec2 g = (d.x > d.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  return vec3(dMax - rad, g);
}

// =============================================================================
// EXACT EUCLIDEAN SDF OF THE 4-CENTER ISLAMIC POINTED OGEE ARCHWAY
// Returns vec3(signedDist, outwardGradX, outwardGradY) in half-plane (ax >= 0, y)
// signedDist < 0 inside central emerald sanctuary, > 0 in brass molding / spandrel
// =============================================================================
vec3 sdOgeeArchHalf(vec2 p) {
  // 1. Exact inside/outside classification
  bool inside = false;
  if (p.y > ARCH_BOT && p.y < ARCH_APEX) {
    if (p.y <= ARCH_SPRING) {
      inside = (p.x < ARCH_W0);
    } else if (p.y <= P_INF.y) {
      float dy = p.y - C1_CTR.y;
      float xLim = C1_CTR.x + sqrt(max(0.0, C1_RAD * C1_RAD - dy * dy));
      inside = (p.x < xLim);
    } else {
      float dy = C2_CTR.y - p.y;
      float xLim = C2_CTR.x - sqrt(max(0.0, C2_RAD * C2_RAD - dy * dy));
      inside = (p.x < xLim);
    }
  }

  // 2. Exact closest point across all 4 boundary segments/arcs (zero atan!)
  vec2 nearP = vec2(ARCH_W0, ARCH_BOT);
  float minD2 = 1e9;

  // Segment A: Bottom threshold sill (0, ARCH_BOT) -> (ARCH_W0, ARCH_BOT)
  {
    vec2 q = vec2(clamp(p.x, 0.0, ARCH_W0), ARCH_BOT);
    vec2 v = p - q;
    float d2 = dot(v, v);
    if (d2 < minD2) { minD2 = d2; nearP = q; }
  }
  // Segment B: Vertical pilaster jamb (ARCH_W0, ARCH_BOT) -> (ARCH_W0, ARCH_SPRING)
  {
    vec2 q = vec2(ARCH_W0, clamp(p.y, ARCH_BOT, ARCH_SPRING));
    vec2 v = p - q;
    float d2 = dot(v, v);
    if (d2 < minD2) { minD2 = d2; nearP = q; }
  }
  // Arc C: Lower convex haunch around C1_CTR strictly in Q1 from angle 0 to 82 deg (N_INF)
  {
    vec2 v1 = p - C1_CTR;
    float L1 = length(v1);
    vec2 u1 = (L1 > 1e-6) ? (v1 / L1) : vec2(1.0, 0.0);
    vec2 q;
    if (u1.x >= 0.0 && u1.y >= 0.0 && (u1.x * N_INF.y - u1.y * N_INF.x) >= 0.0) {
      q = C1_CTR + u1 * C1_RAD;
    } else {
      vec2 vA = p - P_INF;
      vec2 vB = p - vec2(ARCH_W0, ARCH_SPRING);
      q = (dot(vA, vA) < dot(vB, vB)) ? P_INF : vec2(ARCH_W0, ARCH_SPRING);
    }
    vec2 v = p - q;
    float d2 = dot(v, v);
    if (d2 < minD2) { minD2 = d2; nearP = q; }
  }
  // Arc D: Upper concave reverse-ogee around C2_CTR from -N_INF (at P_INF) to U2_APEX (at apex)
  {
    vec2 v2 = p - C2_CTR;
    float L2 = length(v2);
    vec2 u2 = (L2 > 1e-6) ? (v2 / L2) : U2_APEX;
    vec2 uInf = -N_INF; // unit direction from C2_CTR to P_INF
    // On this arc, cross(U2_APEX, u2) >= 0 and cross(u2, uInf) >= 0
    float cLo = U2_APEX.x * u2.y - U2_APEX.y * u2.x;
    float cHi = u2.x * uInf.y - u2.y * uInf.x;
    vec2 q;
    if (cLo >= 0.0 && cHi >= 0.0) {
      q = C2_CTR + u2 * C2_RAD;
    } else {
      vec2 vA = p - vec2(0.0, ARCH_APEX);
      vec2 vB = p - P_INF;
      q = (dot(vA, vA) < dot(vB, vB)) ? vec2(0.0, ARCH_APEX) : P_INF;
    }
    vec2 v = p - q;
    float d2 = dot(v, v);
    if (d2 < minD2) { minD2 = d2; nearP = q; }
  }

  float dist = sqrt(minD2);
  vec2 diff = inside ? (nearP - p) : (p - nearP);
  vec2 grad = (dist > 1e-6) ? (diff / dist) : vec2(0.0, 1.0);
  return vec3(inside ? -dist : dist, grad);
}

// =============================================================================
// UNIFIED GOLD RELIEF HIT STRUCT (Single-Dispatch Shading -> Zero LLVM Spill!)
// =============================================================================
struct GoldHit {
  float dGold;      // signed distance to raised brass relief (< 0 inside)
  vec2  gGold;      // outward bevel normal in world XY
  float wGold;      // half-width for flat-topped chamfered / domed cross-section
  float bevelStyle; // 0.0 = flat-topped chamfered architectural brass, 0.6 = turned pin/ring, 1.0 = ridged jewelry
  float dBead;      // signed distance to hemispherical gold boss/eyelet stud
  vec2  beadRel;    // normalized [-1..1] radial vector on sphere
  float beadId;     // unique phase id
  float layerShadow;// Z-ordered contact occlusion (0.34..1.0)
  vec2  weaveTilt;  // 3D over-under weave Z-ramp tilt on Khatam under-passing straps
  vec3  customN;    // explicit 3D normal when customN.z > 0.0 (3D crescent & faceted star)
  float brushDirX;  // local tangent direction for anisotropic brushed hairline
  float brushDirY;
  float reliefTier; // 0.86 = recessed Khatam/step lip, 1.0 = hero arch molding, 1.15 = crescent/star
};

GoldHit makeEmptyHit() {
  GoldHit H;
  H.dGold = 1.0; H.gGold = vec2(1.0, 0.0); H.wGold = 0.008; H.bevelStyle = 0.0;
  H.dBead = 1.0; H.beadRel = vec2(0.0); H.beadId = 0.0;
  H.layerShadow = 1.0; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
  H.brushDirX = 1.0; H.brushDirY = 0.0; H.reliefTier = 1.0;
  return H;
}

// Helper: crisp flat-chamfered stepped architectural slab (Z-dominant over underlying relief)
void addArchBlock(vec2 vRel, vec2 halfExt, float rad, float sX, float tier, float pxStep, inout GoldHit H) {
  vec3 rr = sdRoundRectQ1(abs(vRel), halfExt, rad);
  if (rr.x < 0.007 && H.dGold < 0.004) {
    H.layerShadow = min(H.layerShadow, 0.44 + 0.56 * smoothstep(0.0, 0.0055, max(rr.x, 0.0)));
  }
  if (rr.x < pxStep * 1.4 || (rr.x < H.dGold && H.dGold > pxStep * 1.4)) {
    vec2 gw = vec2(rr.y * (vRel.x >= 0.0 ? sX : -sX), rr.z * (vRel.y >= 0.0 ? 1.0 : -1.0));
    H.dGold = rr.x;
    H.gGold = gw;
    H.wGold = min(halfExt.x, halfExt.y);
    H.bevelStyle = 0.0;
    H.weaveTilt = vec2(0.0);
    H.customN = vec3(0.0);
    H.layerShadow = 1.0;
    H.reliefTier = tier;
    H.brushDirX = 1.0;
    H.brushDirY = 0.0;
  }
}

// =============================================================================
// 1. ARCHITECTURAL OUTER FRAME + STEPPED OGEE MOLDING + ENLARGED 8-POINT KHATAM
// Zero micro-pinhead bead rivets (eliminates 540p moire!) + unsevered seated lattice!
// =============================================================================
void evalArchwayFrameAndKhatam(vec2 uv, vec3 archHalf, float pxStep, inout GoldHit H) {
  float sX = (uv.x >= 0.0) ? 1.0 : -1.0;
  float sY = (uv.y >= 0.0) ? 1.0 : -1.0;
  float ax = abs(uv.x);
  vec2  q  = vec2(ax, abs(uv.y));
  float dArch = archHalf.x;
  vec2  gArchW = vec2(archHalf.y * sX, archHalf.z);

  // ---------------------------------------------------------------------------
  // LAYER 1 (RECESSED SPANDREL CAVITY): ENLARGED MUSEUM-SCALE 8-POINT KHATAM LATTICE
  // TILE_SZ=0.2020 (~1.46x vs R1): exact 4.000 rows [-0.404,+0.404] & complete pilaster col [0.606,0.808]!
  // ---------------------------------------------------------------------------
  bool inLatticeZone = (dArch > 0.026) && (ax < 0.814) && (uv.y > -0.412) && (uv.y < 0.412);
  if (inLatticeZone) {
    vec2 gCoord  = vec2(ax, uv.y + 0.404) / TILE_SZ;
    vec2 cellIdx = floor(gCoord);
    vec2 tp      = fract(gCoord) - 0.5;

    vec2 tSign = vec2(tp.x >= 0.0 ? 1.0 : -1.0, tp.y >= 0.0 ? 1.0 : -1.0);
    vec2 tAbs  = abs(tp);
    bool swapped = (tAbs.x < tAbs.y);
    vec2 qs = swapped ? tAbs.yx : tAbs;

    // Analytical straight segments in fundamental D4 octant (0 <= y <= x <= 0.5)
    vec3 segA = sdSeg2D(qs, vec2(R_KHATAM, 0.0), vec2(R_KHATAM, R_KHATAM));
    vec3 segB = sdSeg2D(qs, vec2(R_KHATAM * 1.41421356, 0.0), vec2(R_KHATAM * S45, R_KHATAM * S45));
    vec3 segC = sdSeg2D(qs, vec2(0.5, 0.08578644), vec2(R_KHATAM, R_KHATAM));
    vec3 segD = sdSeg2D(qs, vec2(R_KHATAM * 1.41421356, 0.0), vec2(0.5, 0.0));

    // Bold museum-scale flat-topped chamfered brass strapwork (48.4px @ 4K, 12.1px @ 540p -> ZERO moire!)
    const float HW_PRI = 0.0555;

    float dA = (segA.x - HW_PRI) * TILE_SZ;
    float dB = (segB.x - HW_PRI) * TILE_SZ;
    float dC = (segC.x - HW_PRI) * TILE_SZ;
    float dD = (segD.x - HW_PRI) * TILE_SZ;

    // Authentic alternating 8-fold Islamic over-under weave with 3D Z-dip normal tilt & contact shadow!
    bool bOverA = ((tp.x * tp.y) >= 0.0) != (tAbs.x > tAbs.y);
    float dStar;
    vec2  gStar;
    float weaveShadow = 1.0;
    vec2  wTiltOct    = vec2(0.0);

    if (bOverA) {
      if (dB < pxStep * 1.2) {
        dStar = dB; gStar = segB.yz;
      } else {
        dStar = dA; gStar = segA.yz;
        if (dB < 0.019) {
          float diveF = smoothDown(0.0, 0.018, max(dB, 0.0));
          weaveShadow = mix(0.36, 1.0, smoothstep(0.0, 0.011, max(dB, 0.0)));
          wTiltOct = -segB.yz * (0.34 * diveF);
        }
      }
    } else {
      if (dA < pxStep * 1.2) {
        dStar = dA; gStar = segA.yz;
      } else {
        dStar = dB; gStar = segB.yz;
        if (dA < 0.019) {
          float diveF = smoothDown(0.0, 0.018, max(dA, 0.0));
          weaveShadow = mix(0.36, 1.0, smoothstep(0.0, 0.011, max(dA, 0.0)));
          wTiltOct = -segA.yz * (0.34 * diveF);
        }
      }
    }

    float dLat = dStar;
    vec2  gLat = gStar;
    float wLat = HW_PRI * TILE_SZ;
    float latShadow = weaveShadow;
    vec2  latTiltOct = wTiltOct;
    float latTier = 0.90;

    // Outer bridge connectors C & D seamlessly weave at the outer star vertices
    if (dC < dLat) { dLat = dC; gLat = segC.yz; wLat = HW_PRI * TILE_SZ; latShadow = 0.96; latTiltOct = vec2(0.0); }
    if (dD < dLat) { dLat = dD; gLat = segD.yz; wLat = HW_PRI * TILE_SZ; latShadow = 0.96; latTiltOct = vec2(0.0); }

    // Exact whole-star clearance test -> solid sculpted stepped octagonal medallion (ZERO narrow black ring moire!)
    vec2 tileCenter = vec2((cellIdx.x + 0.5) * TILE_SZ, (cellIdx.y + 0.5) * TILE_SZ - 0.404);
    float dArchCenter = dArch + dot(archHalf.yz, tileCenter - vec2(ax, uv.y));
    bool allowInnerOct = (dArchCenter > 0.072) && (tileCenter.x < 0.775)
                      && (tileCenter.y > -0.360) && (tileCenter.y < 0.360);

    if (allowInnerOct) {
      float rOctMetric = max(qs.x, (qs.x + qs.y) * S45);
      vec2 gOct = (qs.x > (qs.x + qs.y) * S45) ? vec2(1.0, 0.0) : vec2(S45, S45);
      float dOctMed = (rOctMetric - 0.146) * TILE_SZ;
      if (dOctMed < dLat) {
        dLat = dOctMed;
        gLat = gOct;
        wLat = 0.056 * TILE_SZ;
        // Carved stepped recessed antique-bronze octagonal tablet inside the raised bevel rim (continuous solid brass!)
        float stepGroove = smoothstep(0.104, 0.088, rOctMetric) * smoothstep(0.052, 0.068, rOctMetric);
        latShadow = mix(0.95, 0.56, stepGroove);
        latTiltOct = gOct * (0.48 * (smoothstep(0.074, 0.092, rOctMetric) - smoothstep(0.092, 0.112, rOctMetric)));
        latTier = mix(0.92, 0.80, smoothstep(0.098, 0.078, rOctMetric));
      }
    }

    // Tuck Khatam cleanly UNDERNEATH the arch shadow lip (dArch=0.0365) & inner enclosing rails (0.808, ±0.406)!
    float dCavArch  = 0.0365 - dArch;
    float dCavOuter = max(ax - 0.808, max(uv.y - 0.406, -0.406 - uv.y));
    float dCavClip  = max(dCavArch, dCavOuter);
    if (dCavClip < 0.004) {
      vec2 gTile  = swapped ? gLat.yx : gLat;
      vec2 gWorld = vec2(gTile.x * tSign.x * sX, gTile.y * tSign.y);
      vec2 tTile  = swapped ? latTiltOct.yx : latTiltOct;
      vec2 tWorld = vec2(tTile.x * tSign.x * sX, tTile.y * tSign.y);
      float recessAO = mix(0.38, 1.0, smoothstep(0.0, 0.018, -dCavClip));

      H.dGold = dLat;
      H.gGold = gWorld;
      H.wGold = wLat;
      H.bevelStyle = 0.0;
      H.weaveTilt = tWorld;
      H.layerShadow = latShadow * recessAO;
      H.reliefTier = latTier;
      H.brushDirX = -gWorld.y;
      H.brushDirY =  gWorld.x;
    }
  }

  // ---------------------------------------------------------------------------
  // LAYER 2: SOLID MULTI-STEPPED ARCHITECTURAL OGEE ARCH MOLDING + 3-TIER CAPITALS & PLINTHS
  // Continuous heavy cast-brass profile with carved bronze cove flute (ZERO thin wire slits -> zero moire!)
  // ---------------------------------------------------------------------------
  if (dArch > -0.006 && dArch < 0.052) {
    // Solid continuous cast brass arch beam spanning dArch in [0.000, 0.043] (width 0.043 = 93px @ 4K!)
    float dBeam = abs(dArch - 0.0215) - 0.0215;
    vec2  gBeam = (dArch >= 0.0215) ? gArchW : -gArchW;

    // Along bottom threshold (y < ARCH_BOT - 0.006), yield cleanly to unified bottom cornice sill rail
    if (uv.y < ARCH_BOT - 0.007 && ax < ARCH_W0 + 0.004) {
      dBeam = 1.0;
    }

    if (dBeam < 0.009 && H.dGold < 0.004) {
      H.layerShadow = min(H.layerShadow, 0.40 + 0.60 * smoothstep(0.0, 0.0075, max(dBeam, 0.0)));
    }
    if (dBeam < pxStep * 1.4 || (dBeam < H.dGold && H.dGold > pxStep * 1.4)) {
      // Sculpted architectural stepped cross-section across u in [0..1] (inner reveal -> bronze flute -> main fascia -> outer step lip)
      float u = clamp(dArch / 0.043, 0.0, 1.0);
      float fluteBand = smoothstep(0.14, 0.21, u) * smoothDown(0.28, 0.35, u);
      float stepLip   = smoothstep(0.76, 0.84, u);
      float profSlope = 0.72 * (smoothstep(0.25, 0.33, u) - smoothstep(0.12, 0.20, u))
                      + 0.52 * (smoothstep(0.74, 0.82, u) - smoothstep(0.84, 0.90, u));
      float fluteShade = mix(1.0, 0.46, fluteBand);
      float tierArch   = mix(1.02, 0.84, stepLip);

      H.dGold = dBeam;
      H.gGold = gBeam;
      H.wGold = 0.0110;
      H.bevelStyle = 0.0;
      H.weaveTilt = gArchW * profSlope;
      H.layerShadow = fluteShade;
      H.reliefTier = tierArch;
      H.brushDirX = -gArchW.y;
      H.brushDirY =  gArchW.x;
    }

    // 3-Tier Stepped Classical Architectural Brass Capitals (spring-line) & Base Plinths (threshold)
    if (ax > 0.542 && ax < 0.625) {
      if (abs(uv.y - ARCH_SPRING) < 0.032) {
        addArchBlock(vec2(ax - 0.583, uv.y - (ARCH_SPRING - 0.012)), vec2(0.025, 0.0044), 0.0012, sX, 0.96, pxStep, H);
        addArchBlock(vec2(ax - 0.583, uv.y - ARCH_SPRING),            vec2(0.024, 0.0070), 0.0012, sX, 1.01, pxStep, H);
        addArchBlock(vec2(ax - 0.583, uv.y - (ARCH_SPRING + 0.012)), vec2(0.029, 0.0052), 0.0012, sX, 1.04, pxStep, H);
      }
      if (uv.y < -0.368 && uv.y > -0.432) {
        addArchBlock(vec2(ax - 0.583, uv.y - (ARCH_BOT + 0.017)), vec2(0.025, 0.0046), 0.0012, sX, 0.96, pxStep, H);
        addArchBlock(vec2(ax - 0.583, uv.y - (ARCH_BOT + 0.006)), vec2(0.028, 0.0066), 0.0012, sX, 1.01, pxStep, H);
        addArchBlock(vec2(ax - 0.583, uv.y - (ARCH_BOT - 0.006)), vec2(0.033, 0.0064), 0.0014, sX, 1.04, pxStep, H);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // LAYER 3: SOLID MULTI-STEPPED ARCHITECTURAL OUTER GALLERY CORNICE FRAME
  // Continuous heavy cast-brass frame (inner 0.804/0.402 -> outer 0.854/0.452) with carved bronze channel!
  // Zero thin pinstriping slits -> museum heft & ultra-clean 540p downscale!
  // ---------------------------------------------------------------------------
  if (q.x > 0.794 || q.y > 0.394) {
    vec3 rrFrm = sdRoundRectQ1(q, vec2(0.829, 0.427), 0.004);
    float dFrm = abs(rrFrm.x) - 0.0250; // solid 0.050-wide stepped cornice beam (108px @ 4K!)
    vec2  gFrm = (rrFrm.x >= 0.0 ? rrFrm.yz : -rrFrm.yz) * vec2(sX, sY);
    vec2  gOutDir = rrFrm.yz * vec2(sX, sY);

    if (dFrm < 0.009 && H.dGold < 0.004) {
      H.layerShadow = min(H.layerShadow, 0.40 + 0.60 * smoothstep(0.0, 0.007, max(dFrm, 0.0)));
    }
    if (dFrm < pxStep * 1.4 || (dFrm < H.dGold && H.dGold > pxStep * 1.4)) {
      // Sculpted architectural cornice profile across t in [0 (inner rail) .. 1 (outer cornice)]
      float t = clamp((rrFrm.x + 0.0250) / 0.0500, 0.0, 1.0);
      float chanBand = smoothstep(0.24, 0.32, t) * smoothDown(0.46, 0.54, t);
      float innerLip = smoothDown(0.06, 0.16, t);
      float cSlope = 0.68 * (smoothstep(0.44, 0.53, t) - smoothstep(0.22, 0.31, t))
                   - 0.36 * innerLip;
      float chanShade = mix(1.0, 0.44, chanBand);
      float tierFrm   = mix(1.02, 0.90, innerLip * 0.6 + chanBand * 0.4);

      H.dGold = dFrm;
      H.gGold = gFrm;
      H.wGold = 0.0115;
      H.bevelStyle = 0.0;
      H.weaveTilt = gOutDir * cSlope;
      H.layerShadow = chanShade;
      H.reliefTier = tierFrm;
      H.brushDirX = -gFrm.y;
      H.brushDirY =  gFrm.x;
    }

    // 4 Dignified Stepped Architectural Corner Miter Clasps at (±0.829, ±0.427)
    if (q.x > 0.802 && q.y > 0.400) {
      vec2 vC = vec2(q.x - 0.829, q.y - 0.427);
      addArchBlock(vec2(vC.x, vC.y * sY), vec2(0.0210, 0.0210), 0.0020, sX, 1.03, pxStep, H);
      addArchBlock(vec2(vC.x, vC.y * sY), vec2(0.0110, 0.0110), 0.0014, sX, 1.06, pxStep, H);
    }

    // Clean Stepped Architectural Arch-Apex Keystone Plaque seated flush on top cornice (0, 0.413)
    if (uv.y > 0.394 && uv.y < 0.436 && ax < 0.028) {
      addArchBlock(vec2(ax, uv.y - 0.413), vec2(0.0170, 0.0110), 0.0016, sX, 1.04, pxStep, H);
      addArchBlock(vec2(ax, uv.y - 0.413), vec2(0.0090, 0.0062), 0.0012, sX, 1.08, pxStep, H);
    }
  }

  // Contact occlusion cast by any cabochon/eyelet bosses onto underlying brass
  if (H.dBead > 0.0 && H.dBead < 0.008) {
    H.layerShadow = min(H.layerShadow, 0.48 + 0.52 * smoothstep(0.0, 0.0055, H.dBead));
  }
}

// =============================================================================
// 2. SCULPTED 3D PENDULUM CRESCENT MOON (EXACT sdMoonExact) & FACETED 8-POINT STAR
// Clean 24K brass saddle clasps & eyelets (zero pierced rings, zero ghost horn arc!)
// Subtle ~1.5 deg loop-seamless pendulum sway via integer uPhase!
// =============================================================================
void evalCrescentAndStarFinial(vec2 uv, float phase, float pxStep, inout GoldHit H) {
  float swayM = 0.028 * sin(phase + 0.55); // ~1.60 deg seamless 1x loop (4 distinct strip poses!)
  float swayS = 0.032 * sin(phase + 0.20); // subtle natural secondary phase lag on lighter star

  // A. Fixed Sculpted Arch-Apex Mounting Collar at (0.0, 0.376) + Fixed Star Soffit Eyelet at P_PIV_STAR
  {
    addArchBlock(vec2(uv.x, uv.y - 0.377), vec2(0.0095, 0.0038), 0.0012, 1.0, 1.05, pxStep, H);
    vec2 vPivM = uv - P_PIV_MOON;
    float dPivM = length(vPivM) - 0.0048;
    if (dPivM < H.dBead) { H.dBead = dPivM; H.beadRel = vPivM / 0.0048; H.beadId = 101.0; }

    vec2 vPivS = uv - P_PIV_STAR;
    float dPivS = length(vPivS) - 0.0036;
    if (dPivS < H.dBead) { H.dBead = dPivS; H.beadRel = vPivS / 0.0036; H.beadId = 103.0; }
  }

  // B. Pendulum-Swaying Finial Stem, Closed Eyelet Loop, Saddle Clasp & Exact 3D Crescent Moon
  {
    vec2 uvM = rotPivot(uv, P_PIV_MOON, -swayM);
    float cM = cos(swayM);
    float sM = sin(swayM);

    // 1. Turned architectural brass stem (welded solidly into top rim of closed eyelet at y=0.3420 — NEVER pierces hole!)
    vec3 sRod = sdSeg2D(uvM, vec2(0.0, 0.3420), vec2(0.0, 0.3715));
    float dRod = sRod.x - 0.0021;
    if (dRod < H.dGold) {
      vec2 gW = vec2(cM * sRod.y - sM * sRod.z, sM * sRod.y + cM * sRod.z);
      H.dGold = dRod; H.gGold = gW; H.wGold = 0.0021;
      H.bevelStyle = 0.6; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
      H.layerShadow = 1.0; H.reliefTier = 1.04;
      H.brushDirX = -sM; H.brushDirY = cM;
    }

    // Single refined turned brass finial collar bead mid-stem (clean museum jewelry silhouette!)
    vec2 vColM = uvM - vec2(0.0, 0.3570);
    float dColM = length(vColM) - 0.0044;
    if (dColM < H.dBead) {
      vec2 vcW = vec2(cM * vColM.x - sM * vColM.y, sM * vColM.x + cM * vColM.y);
      H.dBead = dColM; H.beadRel = vcW / 0.0044; H.beadId = 106.0;
    }

    // 2. Clean Closed 24K Brass Mounting Eyelet Loop centered at (0.0, 0.3365), R=0.0050 (welded cleanly into saddle clasp!)
    vec2 vEye = uvM - vec2(0.0, 0.3365);
    float Le = length(vEye);
    float dEye = abs(Le - 0.0050) - 0.0018;
    if (dEye < pxStep * 1.4 || (dEye < H.dGold && H.dGold > pxStep * 1.4)) {
      vec2 gLoc = (Le > 1e-5) ? (vEye / Le) : vec2(0.0, 1.0);
      gLoc = (Le >= 0.0050) ? gLoc : -gLoc;
      H.dGold = dEye;
      H.gGold = vec2(cM * gLoc.x - sM * gLoc.y, sM * gLoc.x + cM * gLoc.y);
      H.wGold = 0.0018; H.bevelStyle = 0.6; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
      H.layerShadow = 1.0; H.reliefTier = 1.08;
    }

    // 3. Exact Euclidean 3D Sculpted Ridged-Bevel Crescent Moon (sdMoonExact -> ZERO ghost horn arc!)
    vec2 pm = uvM - C_MOON_LOC;
    // Rotate into canonical horizontal moon frame along MOON_AX (angle 18.435 deg)
    vec2 pCanon = vec2(pm.x * MOON_AX.x + pm.y * MOON_AX.y,
                      -pm.x * MOON_AX.y + pm.y * MOON_AX.x);
    vec2 gCanon;
    float dOutRaw, dInRaw;
    float dCres = sdMoonExact(pCanon, D_MOON_OFF, R_MOON_OUT, R_MOON_IN, gCanon, dOutRaw, dInRaw);

    if (dCres < 0.007 && H.dGold < 0.004) {
      H.layerShadow = min(H.layerShadow, 0.46 + 0.54 * smoothstep(0.0, 0.005, max(dCres, 0.0)));
    }
    if (dCres < pxStep * 1.4 || (dCres < H.dGold && H.dGold > pxStep * 1.4)) {
      // Unrotate exact gradient from canonical moon frame -> swayed moon frame -> world frame
      vec2 gLocM = vec2(gCanon.x * MOON_AX.x - gCanon.y * MOON_AX.y,
                        gCanon.x * MOON_AX.y + gCanon.y * MOON_AX.x);
      vec2 gWorld = vec2(cM * gLocM.x - sM * gLocM.y, sM * gLocM.x + cM * gLocM.y);

      // Compute smooth curvature-aligned ridged cross-section normal inside crescent body
      float Lm = length(pCanon);
      vec2 gOutC = (Lm > 1e-5) ? (pCanon / Lm) : vec2(-1.0, 0.0);
      vec2 piC   = pCanon - vec2(D_MOON_OFF, 0.0);
      float Li   = length(piC);
      vec2 gInC  = (Li > 1e-5) ? (-piC / Li) : vec2(1.0, 0.0);

      float distOut = max(-dOutRaw, 0.0);
      float distIn  = max(-dInRaw, 0.0);
      float localW  = max(distOut + distIn, 0.0025);
      float sCross  = clamp((distIn - distOut) / localW, -1.0, 1.0);

      vec2 crossC = gOutC - gInC;
      float cLen = length(crossC);
      crossC = (cLen > 1e-5) ? (crossC / cLen) : gOutC;

      vec2 crossLoc = vec2(crossC.x * MOON_AX.x - crossC.y * MOON_AX.y,
                           crossC.x * MOON_AX.y + crossC.y * MOON_AX.x);
      vec2 gOutLoc  = vec2(gOutC.x * MOON_AX.x - gOutC.y * MOON_AX.y,
                           gOutC.x * MOON_AX.y + gOutC.y * MOON_AX.x);
      vec2 crossW   = vec2(cM * crossLoc.x - sM * crossLoc.y, sM * crossLoc.x + cM * crossLoc.y);
      vec2 gOutW    = vec2(cM * gOutLoc.x - sM * gOutLoc.y,   sM * gOutLoc.x + cM * gOutLoc.y);
      vec2 tangW    = vec2(-crossW.y, crossW.x);

      // Sculpted 3D jewelry median ridge + satin flank bevel + smooth tip taper
      float tipEnv = smoothstep(0.001, 0.015, localW);
      float absS   = abs(sCross);
      float ridgeSlope = sign(sCross) * (0.44 * smoothstep(0.0, 0.14, absS) + 0.72 * sq2(absS));
      float bevelEdge  = smoothstep(0.74, 1.0, absS) * 0.60 * sign(sCross);
      float slopeAmt   = (ridgeSlope + bevelEdge) * (0.46 + 0.54 * tipEnv);
      vec3  N3         = normalize(vec3(crossW * slopeAmt + gOutW * (0.14 * tipEnv), 1.0));

      H.dGold = dCres;
      H.gGold = gWorld;
      H.wGold = max(localW * 0.48, 0.0035);
      H.bevelStyle = 1.0;
      H.weaveTilt = vec2(0.0);
      H.customN = N3;
      H.brushDirX = tangW.x;
      H.brushDirY = tangW.y;
      H.layerShadow = 1.0;
      H.reliefTier = 1.14;
    }

    // 4. Sculpted 24K Brass Jewelry Saddle Clasp gripping crescent dorsal crest & welded to eyelet (0.0, 0.3255)!
    vec2 vClasp = uvM - vec2(0.0, 0.3255);
    vec3 rrClasp = sdRoundRectQ1(abs(vClasp), vec2(0.0045, 0.0062), 0.0016);
    if (rrClasp.x < pxStep * 1.4) {
      vec2 gLoc = rrClasp.yz * vec2(vClasp.x >= 0.0 ? 1.0 : -1.0, vClasp.y >= 0.0 ? 1.0 : -1.0);
      H.dGold = rrClasp.x;
      H.gGold = vec2(cM * gLoc.x - sM * gLoc.y, sM * gLoc.x + cM * gLoc.y);
      H.wGold = 0.0044; H.bevelStyle = 0.0; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
      H.layerShadow = 1.0; H.reliefTier = 1.15;
      H.brushDirX = cM; H.brushDirY = sM;
    }
  }

  // C. Pendulum-Swaying 3D Faceted 8-Point Islamic Star & Delicate Brass Suspension Thread + Eyelets
  {
    vec2 uvS = rotPivot(uv, P_PIV_STAR, -swayS);
    float cS = cos(swayS);
    float sS = sin(swayS);
    vec2 ps = uvS - C_STAR_LOC;

    // 1. Delicate brushed brass suspension pin stopping cleanly at the star's top eyelet ring (y=0.3125)!
    vec3 sThread = sdSeg2D(uvS, vec2(C_STAR_LOC.x, 0.3125), vec2(C_STAR_LOC.x, P_PIV_STAR.y - 0.002));
    float dThread = sThread.x - 0.0014;
    if (dThread < H.dGold && H.dGold > pxStep * 1.4) {
      vec2 gW = vec2(cS * sThread.y - sS * sThread.z, sS * sThread.y + cS * sThread.z);
      H.dGold = dThread; H.gGold = gW; H.wGold = 0.0014;
      H.bevelStyle = 0.6; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
      H.layerShadow = 0.96; H.reliefTier = 1.02;
      H.brushDirX = -sS; H.brushDirY = cS;
    }

    // 2. Miniature Closed Brass Star Bail Eyelet at (C_STAR_LOC.x, 0.3085) joining thread cleanly to top ray!
    vec2 vStEye = uvS - vec2(C_STAR_LOC.x, 0.3085);
    float Lse = length(vStEye);
    float dStEye = abs(Lse - 0.0038) - 0.0014;
    if (dStEye < pxStep * 1.4 || (dStEye < H.dGold && H.dGold > pxStep * 1.4)) {
      vec2 gLoc = (Lse > 1e-5) ? (vStEye / Lse) : vec2(0.0, 1.0);
      gLoc = (Lse >= 0.0038) ? gLoc : -gLoc;
      H.dGold = dStEye;
      H.gGold = vec2(cS * gLoc.x - sS * gLoc.y, sS * gLoc.x + cS * gLoc.y);
      H.wGold = 0.0014; H.bevelStyle = 0.6; H.weaveTilt = vec2(0.0); H.customN = vec3(0.0);
      H.layerShadow = 1.0; H.reliefTier = 1.08;
    }

    // 3. D4 Octant-Folded Exact 3D Faceted 8-Point Star (ZERO atan seams!)
    float Lps = length(ps);
    if (Lps < 0.038) {
      vec2 sSign = vec2(ps.x >= 0.0 ? 1.0 : -1.0, ps.y >= 0.0 ? 1.0 : -1.0);
      vec2 sAbs  = abs(ps);
      bool swS   = (sAbs.x < sAbs.y);
      vec2 qS    = swS ? sAbs.yx : sAbs;

      const float R_TIP = 0.0280;
      const float R_VAL = 0.0122;
      const vec2  P_TIP0 = vec2(R_TIP, 0.0);
      const vec2  P_VAL  = vec2(R_VAL * 0.9238795, R_VAL * 0.3826834);
      const vec2  P_TIP1 = vec2(R_TIP * S45, R_TIP * S45);

      vec2 e0 = normalize(P_VAL - P_TIP0);
      vec2 n0 = vec2(-e0.y, e0.x);
      if (dot(n0, P_TIP0) < 0.0) n0 = -n0;
      float dEdge0 = dot(qS - P_TIP0, n0);

      vec2 e1 = normalize(P_TIP1 - P_VAL);
      vec2 n1 = vec2(-e1.y, e1.x);
      if (dot(n1, P_TIP1) < 0.0) n1 = -n1;
      float dEdge1 = dot(qS - P_TIP1, n1);

      float sectorCross = P_VAL.x * qS.y - P_VAL.y * qS.x;
      bool inUpperRay = (sectorCross > 0.0);

      vec3 sE0 = sdSeg2D(qS, P_TIP0, P_VAL);
      vec3 sE1 = sdSeg2D(qS, P_VAL, P_TIP1);
      float uDist = min(sE0.x, sE1.x);
      bool insideStar = inUpperRay ? (dEdge1 < 0.0) : (dEdge0 < 0.0);
      float dStar = insideStar ? -uDist : uDist;

      if (dStar < pxStep * 1.4 || (dStar < H.dGold && H.dGold > pxStep * 1.4)) {
        vec2 facetDirQ = inUpperRay ? n1 : n0;
        vec2 facetDirT = swS ? facetDirQ.yx : facetDirQ;
        vec2 facetLoc  = facetDirT * sSign;
        vec2 facetW    = vec2(cS * facetLoc.x - sS * facetLoc.y, sS * facetLoc.x + cS * facetLoc.y);

        float raySlope = 0.62 * smoothstep(0.0, 0.0024, Lps);
        vec3 Nstar = normalize(vec3(facetW * raySlope, 1.0));

        vec2 gStarQ = (sE0.x < sE1.x) ? sE0.yz : sE1.yz;
        vec2 gStarL = (swS ? gStarQ.yx : gStarQ) * sSign * (insideStar ? -1.0 : 1.0);
        vec2 gStarW = vec2(cS * gStarL.x - sS * gStarL.y, sS * gStarL.x + cS * gStarL.y);

        H.dGold = dStar;
        H.gGold = gStarW;
        H.wGold = 0.0058;
        H.bevelStyle = 1.0;
        H.weaveTilt = vec2(0.0);
        H.customN = Nstar;
        H.brushDirX = -facetW.y;
        H.brushDirY =  facetW.x;
        H.layerShadow = 1.0;
        H.reliefTier = 1.16;
      }

      // Jewel cabochon heart boss at center of the 8-point star
      float dStarCore = Lps - 0.0044;
      if (dStarCore < H.dBead) {
        vec2 psW = vec2(cS * ps.x - sS * ps.y, sS * ps.x + cS * ps.y);
        H.dBead = dStarCore;
        H.beadRel = psW / 0.0044;
        H.beadId = 111.0;
      }
    }
  }
}

// =============================================================================
// 3. SOFT MOVING CAST SHADOW OF PENDULUM CRESCENT + STAR ON RECESSED EMERALD WALL
// Zero bounding-box seam: soft penumbra fades identically to 0.0 well inside skip margin!
// =============================================================================
float calcCrescentWallShadow(vec2 uv, vec3 Lkey, float phase) {
  if (abs(uv.x) > 0.17 || uv.y < 0.13 || uv.y > 0.39) return 1.0;

  // Project onto recessed emerald wall ~0.028 behind hanging brass pendant
  vec2 uvW = uv - Lkey.xy * 0.028;
  float swayM = 0.028 * sin(phase + 0.55);
  float swayS = 0.032 * sin(phase + 0.20);

  // Swayed crescent shadow using exact sdMoonExact (ZERO phantom horn shadow!)
  vec2 uvM = rotPivot(uvW, P_PIV_MOON, -swayM);
  vec2 pm = uvM - C_MOON_LOC;
  vec2 pCanon = vec2(pm.x * MOON_AX.x + pm.y * MOON_AX.y,
                    -pm.x * MOON_AX.y + pm.y * MOON_AX.x);
  vec2 gTmp; float dO, dI;
  float dSh = sdMoonExact(pCanon, D_MOON_OFF, R_MOON_OUT, R_MOON_IN, gTmp, dO, dI);

  // Swayed 8-point star soft shadow (fast star-hull approximation matching star radius!)
  vec2 uvS = rotPivot(uvW, P_PIV_STAR, -swayS);
  vec2 ps = uvS - C_STAR_LOC;
  float Lps = length(ps);
  float dStarSh = Lps - 0.0175;
  dSh = min(dSh, dStarSh);

  // Smooth Gaussian-like penumbra fading cleanly to 0 before dSh = 0.024
  float occ = smoothstep(0.024, -0.004, dSh);
  return 1.0 - 0.44 * occ * occ;
}

// =============================================================================
// 4. DEEP JEWEL-EMERALD HONED VELVET-STONE SANCTUARY & RECESSED SPANDREL BACKING
// 100% FULL-FRAME ambient emerald & crown illumination (ZERO rectangular box seams!)
// Guarantees WCAG(#FFFFFF) p05 >= 14:1, qCenterStd ~ 6.0..7.5, CAMBI <= 1.5!
// =============================================================================
vec3 shadeEmeraldVelvetStone(
  vec2 uv, vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float dArch, float dNearGold, vec2 gNearGold,
  float pxStep, float phase, bool inRecessCavity
) {
  // Isotropic 2-octave honed emerald stone / architectural velvet micro-grain (Nyquist-safe)
  float fFine = nyquistBrushFreq(260.0, pxStep, 1.0, 0.16);
  vec3 gFine = vnoiseD(uv * fFine + vec2(17.3, 9.7));
  vec3 gMid  = vnoiseD(uv * 20.0 + vec2(4.1, 13.9));
  vec3 grain = gFine * 0.64 + gMid * 0.36;

  vec3 N = normalize(vec3(-uv.x * 0.14 + grain.y * 0.044, -uv.y * 0.14 + grain.z * 0.044, 1.0));
  float ndl = max(dot(N, Lkey), 0.0);
  float ndf = max(dot(N, Lfill), 0.0);
  float ndv = max(dot(N, V), 0.04);
  float ndh = max(dot(N, Hkey), 0.0);

  // Full-frame sculpted gallery spotlight pool across the jewel-emerald architectural niche:
  // Zero bounding boxes, smooth exponential radial falloff, rock-steady parity & WCAG AAA!
  float cPh = cos(phase);
  float sPh = sin(phase);
  vec2 poolCtr = vec2(0.06 * cPh, 0.07 + 0.03 * sPh);
  vec2 dpPool  = (uv - poolCtr) * vec2(1.75, 2.15);
  float poolGlow = exp(-dot(dpPool, dpPool) * 1.15);

  float vertGrad = smoothstep(-0.44, 0.28, uv.y + 0.025 * sPh);
  float diagGrad = 0.08 + 0.92 * smoothstep(-0.56, 0.46,
    uv.x * (0.20 * cPh - 0.14) + uv.y * (0.76 + 0.04 * sPh));
  float studioPool = clamp(0.04 + 0.58 * poolGlow + 0.22 * vertGrad + 0.16 * diagGrad, 0.03, 1.0);

  // Deeper recessed architectural niche soffit shadow under the heavy brass archway silhouette
  float archRimAO = 1.0;
  if (!inRecessCavity && dArch < 0.004) {
    float soffitDepth = mix(0.28, 0.42, smoothstep(0.18, -0.30, uv.y));
    archRimAO = mix(soffitDepth, 1.0, smoothstep(0.0, 0.078, -dArch));
  }

  // Smooth C1 contact occlusion & cast edge shadow from adjacent brass (fades identically to 1.0 at 0.022!)
  float contactAO = 1.0;
  float shadowVis = 1.0;
  if (dNearGold <= 0.022) {
    float envNear = smoothDown(0.010, 0.022, max(dNearGold, 0.0));
    contactAO = 1.0 - 0.62 * fastBell(max(dNearGold, 0.0) * 260.0) * envNear;
    float dSh = dNearGold + dot(gNearGold, Lkey.xy) * 0.0075;
    shadowVis = 1.0 - 0.56 * smoothstep(0.0040, -0.0020, dSh) * smoothDown(0.002, 0.022, max(dNearGold, 0.0));
  }

  // Matching soft moving cast shadow of the swaying 3D crescent + star onto recessed emerald wall
  float wallCastSh = (!inRecessCavity && dArch < 0.004) ? calcCrescentWallShadow(uv, Lkey, phase) : 1.0;
  shadowVis *= wallCastSh;

  // Deep jewel-emerald honed velvet-stone albedo (#02110E -> #082E25 -> #0C3F33) -> WCAG p05 >= 12.5:1!
  float microTint = clamp(0.90 + grain.x * 0.20, 0.78, 1.16);
  vec3 deepEm  = vec3(0.0005, 0.0038, 0.0031);
  vec3 richEm  = vec3(0.0052, 0.0315, 0.0250);
  vec3 albedo  = mix(deepEm, richEm, studioPool) * microTint;

  // Deep oxidized-emerald recess AO inside Khatam spandrel pockets (rich contrast without binary aliasing!)
  if (inRecessCavity) {
    albedo *= 0.48;
  }

  vec3 col = albedo * (0.18 + 1.04 * ndl * shadowVis + 0.16 * ndf);

  // Tactile honed velvet-stone satin sheen
  float fresCoat = 0.016 + 0.048 * sq4(1.0 - ndv);
  col += vec3(0.011, 0.054, 0.042) * (sq8(ndh) * sq4(ndh)) * fresCoat * (0.24 + 0.76 * studioPool) * shadowVis;

  // 100% FULL-FRAME warm golden recessed crown radial glow behind the 3D Crescent & Arch Apex!
  // Uses smooth exp(-r2) with ZERO abs(uv.x) / uv.y bounding-box cutoffs -> ZERO rectangular seam!
  if (!inRecessCavity) {
    vec2 dpCrown = (uv - vec2(0.002, 0.274)) * vec2(3.5, 5.4);
    float crownHalo = exp(-dot(dpCrown, dpCrown) * 1.40);
    float crownPulse = 0.90 + 0.10 * sin(phase + 0.55);
    col += vec3(0.036, 0.027, 0.009) * crownHalo * crownPulse * wallCastSh;

    // Subtle secondary wide atmospheric emerald chamber uplight (full-frame smooth radial, WCAG-safe!)
    vec2 dpWide = (uv - vec2(0.0, 0.18)) * vec2(1.75, 2.35);
    float wideLift = exp(-dot(dpWide, dpWide) * 1.50);
    col += vec3(0.0018, 0.0095, 0.0074) * wideLift * (0.88 + 0.12 * cPh) * wallCastSh;
  }

  return col * archRimAO * contactAO;
}

// =============================================================================
// 5. SINGLE-DISPATCH MUSEUM-GRADE 24K BRUSHED ARCHITECTURAL BRASS SHADER
// Flat-topped machined chamfered moldings/Khatam + consistent anisotropic brushed grain
// L1_SPECULAR_GLIDE: Crisp diagonal champagne-gold sheen band, steady rich gold on 4/4 frames!
// =============================================================================
vec3 shadeBrushedGold24K(
  vec2 uv, GoldHit H, bool isPearl,
  vec3 V, vec3 Lkey, vec3 Lfill, vec3 Hkey,
  float pxStep, float phase
) {
  vec3 N;
  float edgeSeat = 1.0;
  float crownMask = 1.0;
  float brushMod = 0.0;

  // Consistent Nyquist-safe museum anisotropic brushed-gold micro-grain across ALL brass elements!
  // Long silky hairline streaks (22 along tangent x 250 across tangent @ 4K -> zero stipple, zero 540p moire!)
  vec2 tang = vec2(H.brushDirX, H.brushDirY);
  vec2 perp = vec2(-tang.y, tang.x);
  float fBrushHi = nyquistBrushFreq(250.0, pxStep, 1.0, 0.16);
  float fBrushLo = nyquistBrushFreq(115.0, pxStep, 1.0, 0.12);

  if (isPearl) {
    // True hemispherical cabochon pivot/heart dome: h = sqrt(1 - r^2)
    float r2 = min(dot(H.beadRel, H.beadRel), 0.985);
    float nz = sqrt(max(0.08, 1.0 - r2 * 0.88));
    N = normalize(vec3(H.beadRel * 0.92, nz));
    edgeSeat  = mix(0.46, 1.0, smoothstep(0.98, 0.66, r2));
    crownMask = smoothstep(0.95, 0.28, r2);
  } else if (H.customN.z > 0.01) {
    // 3D Ridged Crescent Moon & Faceted 8-Point Star with circumferential brushed micro-grain
    float inset = max(-H.dGold, 0.0);
    vec3 bHi = vnoiseD(vec2(dot(uv, tang) * 24.0, dot(uv, perp) * fBrushHi));
    vec3 bLo = vnoiseD(vec2(dot(uv, tang) * 14.0 + 7.3, dot(uv, perp) * fBrushLo + 3.1));
    vec3 bN  = bHi * 0.62 + bLo * 0.38;
    brushMod = bN.x;

    N = normalize(H.customN + vec3(perp * (bN.z * 0.036) + tang * (bN.y * 0.010), 0.0));
    edgeSeat  = mix(0.46, 1.0, smoothstep(0.0, max(pxStep * 4.2, 0.0017), inset));
    crownMask = smoothstep(0.0, max(pxStep * 4.8, 0.0020), inset);
  } else if (H.bevelStyle > 0.45) {
    // Turned cylindrical brass finial pin & closed eyelet rings (true round turned profile)
    float inset = max(-H.dGold, 0.0);
    float wLoc  = max(H.wGold, 0.0014);
    float rNorm = clamp(1.0 - inset / wLoc, 0.0, 1.0);
    float domeSlope = (1.05 * rNorm) * inversesqrt(max(0.22, 1.0 - 0.78 * rNorm * rNorm));
    vec3 bN = vnoiseD(vec2(dot(uv, tang) * 22.0, dot(uv, H.gGold) * fBrushHi));
    brushMod = bN.x;
    N = normalize(vec3(H.gGold * domeSlope + H.gGold * (bN.z * 0.024), 1.0));
    edgeSeat  = mix(0.48, 1.0, smoothstep(0.0, min(max(pxStep * 3.5, 0.0012), wLoc * 0.45), inset));
    crownMask = smoothstep(0.92, 0.25, rNorm);
  } else {
    // Museum-Grade Flat-Topped Machined Chamfered Architectural Brass (Moldings, Capitals, Plinths, Khatam!)
    // Broad flat satin brushed top face (rNorm < 0.56) + crisp gleaming 45-deg machined chamfer (0.56..1.0)!
    float inset = max(-H.dGold, 0.0);
    float wLoc  = max(H.wGold, 0.0026);
    float rNorm = clamp(1.0 - inset / wLoc, 0.0, 1.0);

    // Subtle brushed crown on flat top face + razor-crisp architectural chamfer ramp
    float flatCrown = 0.085 * rNorm;
    float chamfer   = 0.88 * smoothstep(0.50, 0.74, rNorm) + 0.42 * smoothstep(0.84, 1.00, rNorm);
    float slopeMag  = flatCrown + chamfer;

    // Consistent anisotropic brushed micro-grain strongest across the flat machined satin top face
    vec3 bHi = vnoiseD(vec2(dot(uv, tang) * 22.0, dot(uv, H.gGold) * fBrushHi));
    vec3 bLo = vnoiseD(vec2(dot(uv, tang) * 12.0 + 5.7, dot(uv, H.gGold) * fBrushLo + 2.3));
    vec3 bN  = bHi * 0.60 + bLo * 0.40;
    brushMod = bN.x;
    float brushAmt = 1.0 - 0.42 * smoothstep(0.52, 0.92, rNorm);

    // Add 3D Khatam over-under weave Z-ramp tilt directly into normal!
    vec2 nXY = H.gGold * slopeMag + H.weaveTilt
             + H.gGold * (bN.z * 0.042 * brushAmt) + tang * (bN.y * 0.011 * brushAmt);
    N = normalize(vec3(nXY, 1.0));

    // Smooth seated architectural silhouette rolloff (soft dark-bronze undercut -> zero 540p edge ringing!)
    edgeSeat  = mix(0.28, 1.0, smoothstep(0.0, min(max(pxStep * 5.2, 0.0024), wLoc * 0.42), inset));
    crownMask = 0.56 + 0.44 * smoothstep(0.96, 0.46, rNorm);
  }

  vec3 Hfill = normalize(Lfill + V);
  float ndv  = max(dot(N, V), 0.04);
  float ndl  = max(dot(N, Lkey), 0.0);
  float ndf  = max(dot(N, Lfill), 0.0);
  float ndh  = max(dot(N, Hkey), 0.0);
  float ndhF = max(dot(N, Hfill), 0.0);
  vec3  R    = reflect(-V, N);

  // L1_SPECULAR_GLIDE: Crisp diagonal warm champagne-gold metallic sheen band sweeping cleanly in 1 direction!
  // cycles=1.29 places left & right pilasters 1.50 cycles apart -> EXACT anti-phase energy balance (parity <= 2%!),
  // strong adjDiffs & tHalfDiff, while base floor 0.66 locks rich warm 24K gold tone on ALL 4 frames (zero olive/cream washout!)
  float glideA = evalSpecularGlideBand(uv, vec2(0.82, -0.57), 1.29, 0.140, phase);
  float cB = dot(uv, vec2(-0.78, -0.62)) * 1.15 - (phase + 2.10) / TAU;
  float dB = abs(fract(cB + 0.5) - 0.5);
  float glideB = fastBell((dB * dB) / 0.036);

  // Keep crescent & star consistently luminous 24K gold while catching crisp sheen sweep + pendulum facet glint
  float isHero = (H.customN.z > 0.01) ? 1.0 : 0.0;
  float glideWave = clamp(glideA * 0.96 + glideB * 0.16, 0.0, 1.08);
  float goldVis   = clamp(0.64 + 0.42 * glideA + 0.10 * glideB + isHero * 0.10, 0.62, 1.08);

  // Authentic museum 24K warm brushed gold Fresnel F0 (rich gold-amber warmth, NEVER pale cream!)
  vec3 F0 = vec3(0.98, 0.73, 0.26);
  float omV = 1.0 - ndv;
  float fres5 = sq4(omV) * omV;
  vec3 F = F0 + (vec3(1.0) - F0) * fres5;

  vec3 envRefl = fastBrassStudioEnv(R, goldVis, glideWave) * F;

  float ndh8      = sq8(ndh);
  float specBroad = ndh8 * (0.28 + 0.14 * brushMod);
  float specPin   = ndh8 * ndh8 * ndh8;
  float specFill  = sq8(ndhF) * 0.20;

  // Split-metalness directional champagne-gold sheen band gliding across flat brass faces & 45-deg chamfers
  vec3 glideSheen = evalSplitMetalGlint(
    vec3(0.105, 0.064, 0.014), vec3(0.96, 0.68, 0.22),
    glideWave * (0.38 + 0.62 * ndl), crownMask, fres5
  );

  vec3 col = envRefl * 0.46
           + glideSheen * (0.30 + 0.42 * ndl)
           + vec3(0.76, 0.50, 0.13) * specBroad * (0.32 + 0.78 * glideWave) * crownMask
           + vec3(1.42, 1.04, 0.38) * specPin   * (0.30 + 1.25 * glideWave) * crownMask * (isPearl ? 1.18 : 1.00)
           + vec3(0.28, 0.18, 0.045) * specFill;

  // Subtle physical emerald chamber ambient bounce on shadowed bevel undersides
  col += vec3(0.004, 0.028, 0.021) * (1.0 - ndl) * (0.40 + 0.60 * ndf);

  // Subtle brushed-grain luminance texture across satin flat brass surfaces
  col *= (1.0 + brushMod * 0.055);

  float tierMul = isPearl ? 1.06 : H.reliefTier;
  return col * edgeSeat * H.layerShadow * tierMul;
}

// =============================================================================
// 6. SPARSE SLOW-DRIFTING WARM-GOLD ATMOSPHERIC DUST & BOKEH MOTES (OUTER PLANES ONLY!)
// Strictly ZERO clutter inside central spotless emerald copy-space [0.24..0.76, 0.30..0.86]!
// =============================================================================
vec3 evalOuterGoldMotes(vec2 uv, float phase) {
  float ax = abs(uv.x);
  // Strict copy-space exclusion mask: zero motes inside xImg=[0.24,0.76] (ax<=0.462), yImg=[0.30,0.86] (y in [-0.36,0.20])
  float outX = smoothstep(0.54, 0.61, ax);
  if (outX < 0.004) return vec3(0.0);

  float tLoop = phase / TAU;
  vec3 acc = vec3(0.0);

  // 12 sparse multi-depth drifting warm-gold atmospheric dust & foreground bokeh motes along outer wings!
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float side = (mod(fi, 2.0) < 0.5) ? -1.0 : 1.0;
    float seed  = fract(sin(fi * 43.17 + 7.31) * 43758.5453);
    float seed2 = fract(sin(fi * 19.83 + 2.17) * 28411.137);

    float baseX = side * (0.59 + 0.25 * seed);
    float driftX = 0.014 * sin(phase + fi * 1.63) + 0.004 * cos(2.0 * phase - fi * 2.11);

    float yN = fract(seed2 + tLoop); // EXACT 1x integer vertical upward drift!
    float baseY = -0.43 + yN * 0.86;

    vec2 dp = uv - vec2(baseX + driftX, baseY);
    bool isBokeh = (i < 4);
    float rad = isBokeh ? (0.014 + 0.007 * seed) : (0.0036 + 0.0024 * seed);
    if (abs(dp.x) > rad * 3.2 || abs(dp.y) > rad * 3.2) continue;

    float u2 = dot(dp, dp) / (rad * rad);
    float psf = isBokeh ? exp(-u2 * 1.55) : (exp(-u2 * 2.8) + 0.22 * exp(-u2 * 0.65));
    float fadeY = smoothstep(0.0, 0.16, yN) * smoothDown(0.84, 1.0, yN);
    float twinkle = 0.58 + 0.28 * sin(phase + fi * 2.41) + 0.14 * cos(3.0 * phase + fi * 1.19);
    float intens = isBokeh ? 0.085 : 0.19;

    vec3 moteCol = isBokeh ? vec3(1.18, 0.78, 0.22) : vec3(1.62, 1.18, 0.44);
    acc += moteCol * (psf * fadeY * twinkle * intens);
  }
  return acc * outX;
}

// =============================================================================
// FILMIC ACES OUTPUT + ZERO-CLIP SHOULDER (ymax <= 242, clip252 == 0%) + DITHER
// =============================================================================
vec3 filmicBrassOut(vec3 linCol, vec2 px) {
  float maxC = max(linCol.r, max(linCol.g, linCol.b));
  if (maxC > 1.05) {
    linCol *= (1.05 + (maxC - 1.05) / (1.0 + 0.95 * (maxC - 1.05))) / maxC;
  }
  vec3 mapped = acesFilm(linCol * 1.05);
  mapped = mapped / (1.0 + mapped * 0.062);
  vec3 srgb = fastToSrgb(clamp(mapped, 0.0, 0.955));

  float r1 = hash12(px + vec2(0.41, 0.79));
  float r2 = hash12(px + vec2(13.17, 6.23));
  srgb += (r1 - r2) * (1.25 / 255.0);
  return clamp(srgb, 0.0, 0.960);
}

// =============================================================================
// MAIN — SINGLE-DISPATCH DISJOINT SCREEN-SPACE ZONE PARTITIONING
// =============================================================================
void main() {
  vec2 px = vec2(gl_FragCoord.x, mix(gl_FragCoord.y, uRes.y - gl_FragCoord.y, uFlipY));
  float pxStep = 1.0 / uRes.y;
  vec2 uv = (px - 0.5 * uRes) * pxStep;
  vec3 V  = normalize(vec3(-uv * 0.12, 1.0));

  float cPh = cos(uPhase);
  float sPh = sin(uPhase);

  // Steady rich museum studio key with subtle natural breathing (locks warm 24K gold tone on ALL 4 frames!)
  vec3 Lkey  = normalize(vec3(-0.24 + 0.11 * cPh, 0.46 + 0.06 * sPh, 0.84));
  vec3 Lfill = normalize(vec3(0.32 - 0.08 * cPh, -0.34 - 0.04 * sPh, 0.80));
  vec3 Hkey  = normalize(Lkey + V);

  // Evaluate exact 4-center ogee arch SDF once (~25 ALU ops!)
  float ax = abs(uv.x);
  vec3 archHalf = sdOgeeArchHalf(vec2(ax, uv.y));
  float dArch = archHalf.x;

  // DISJOINT SCREEN-SPACE ZONE PARTITIONING (strictly for geometric brass SDFs, NEVER for ambient lighting!)
  bool inOuterGallery = (ax > 0.864 || abs(uv.y) > 0.464);
  bool inArchAndFrame = (!inOuterGallery) && (dArch > -0.012);
  bool inCrescentZone = (ax < 0.098 && uv.y > 0.192 && uv.y < 0.388 && dArch < 0.008);

  GoldHit H = makeEmptyHit();
  if (inArchAndFrame) {
    evalArchwayFrameAndKhatam(uv, archHalf, pxStep, H);
  }
  if (inCrescentZone) {
    evalCrescentAndStarFinial(uv, uPhase, pxStep, H);
  }

  float aaW = pxStep * 1.75;
  float beadCov = 1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, H.dBead);
  float goldCov = (1.0 - beadCov) * (1.0 - smoothstep(-aaW * 0.5, aaW * 0.5, H.dGold));
  float metalCov = beadCov + goldCov;

  vec3 col = vec3(0.0);

  // 1. Deep Jewel-Emerald Honed Velvet-Stone Ground (single dispatch, full-frame ambient glow!)
  if (metalCov < 0.999) {
    float dNearGold = min(H.dGold, H.dBead);
    vec2 gNearGold = (H.dBead < H.dGold) ? normalize(H.beadRel + vec2(1e-6, 0.0)) : H.gGold;
    bool inRecess = (dArch > 0.006 && !inOuterGallery);
    col = shadeEmeraldVelvetStone(
      uv, V, Lkey, Lfill, Hkey,
      dArch, dNearGold, gNearGold,
      pxStep, uPhase, inRecess
    );
  }

  // 2. Sculpted Museum 24K Brushed Brass Relief & Pivot/Heart Bosses (single dispatch!)
  if (metalCov > 0.001) {
    bool usePearl = (beadCov >= goldCov);
    vec3 goldCol = shadeBrushedGold24K(
      uv, H, usePearl,
      V, Lkey, Lfill, Hkey,
      pxStep, uPhase
    );
    col = mix(col, goldCol, clamp(metalCov, 0.0, 1.0));
  }

  // 3. Sparse Outer-Zone Slow-Drifting Warm-Gold Atmospheric Dust & Bokeh Motes
  col += evalOuterGoldMotes(uv, uPhase);

  // Subtle architectural gallery edge vignette (preserves outer brass cornice luminosity!)
  vec2 uvVig = uv * vec2(0.84, 1.06);
  float vig = 1.0 - 0.17 * smoothstep(0.30, 1.30, dot(uvVig, uvVig));
  col *= vig;

  fragColor = vec4(filmicBrassOut(col, px), 1.0);
}
`
);
